import {
  groupForSocialRecording,
  isRecordingGroupComplete,
  loadRecordingGroup,
  recordedClip,
} from '../../recordedCourseAudio';

export interface SpeakOptions {
  speakerIndex?: number;
  slot?: number;
  slow?: boolean;
  rate?: number;
  audioUrl?: string;
  recordingId?: string;
  /** A practice card can keep its one buffered recording between plays. */
  replay?: { element?: HTMLAudioElement; url?: string };
  startAt?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onCancel?: () => void;
  onError?: () => void;
  onProgress?: (seconds: number, duration: number) => void;
}

export type SequenceStepInput =
  | string
  | {
      text: string;
      speakerIndex?: number;
      slot?: number;
      slow?: boolean;
      rate?: number;
      recordingId?: string;
      startAt?: number;
      pauseAfterMs?: number;
      muteAndPauseMs?: number;
    };

export interface SpeakSequenceOptions {
  slow?: boolean;
  rate?: number;
  gapMs?: number;
  onStep?: (index: number, isShadowGap: boolean) => void;
  onItemStart?: (index: number, isShadowGap: boolean) => void;
  onItemEnd?: (index: number) => void;
  onProgress?: (index: number, seconds: number, duration: number) => void;
  onEnd?: () => void;
  onDone?: () => void;
}

interface SpeakerProfile {
  voice: SpeechSynthesisVoice | undefined;
  pitch: number;
  baseRate: number;
}

const NOVELTY_VOICES = [
  'albert',
  'bad news',
  'bahh',
  'bells',
  'boing',
  'bubbles',
  'cellos',
  'good news',
  'jester',
  'organ',
  'superstar',
  'trinoids',
  'whisper',
  'wobble',
  'zarvox',
  'deranged',
  'hysterical',
  'pipe organ',
  'princess',
  'junior',
  'ralph',
  'kathy',
];

const SLOT_PREFERENCES: readonly (readonly string[])[] = [
  ['samantha', 'ava', 'aria', 'jenny', 'emma', 'allison', 'google us english'],
  ['evan', 'andrew', 'guy', 'davis', 'nathan', 'alex', 'tom', 'aaron'],
  ['allison', 'zoe', 'nicky', 'susan', 'michelle', 'ava', 'samantha'],
  ['tom', 'nathan', 'brian', 'christopher', 'aaron', 'fred', 'alex'],
  ['zoe', 'susan', 'jenny', 'eric', 'roger', 'emma', 'allison'],
];

const SLOT_PITCHES: readonly number[] = [1.0, 0.93, 1.05, 0.88, 1.02];
const SLOT_RATES: readonly number[] = [0.97, 0.95, 0.98, 0.94, 0.97];

export interface LiveSpeechSyncSnapshot {
  /** True ONLY while recorded audio wave or TTS utterance is actively emitting sound */
  isSpeaking: boolean;
  /** Exact linear [0..1] progress within the active clip/utterance, or null */
  progress: number | null;
  /** Real-time [0..1] voice waveform energy when Web Audio analyser is active, or null */
  energy: number | null;
  recordingId?: string;
}

let profiles: SpeakerProfile[] = [];
let activeToken = 0;
let activeTimer: number | null = null;
let activeAudio: HTMLAudioElement | null = null;
let activeAudioPlaying = false;
// Each mounted conversation holds one warm line until playback consumes it.
// Opening a second scene must not evict the first scene's recording.
const preparedAudio = new Map<string, HTMLAudioElement>();
let activeRecordingId: string | undefined;
let activeCancel: (() => void) | undefined;
let browserVoicesObserved = false;

// Optional non-blocking Web Audio RMS analyser (attached only when AudioContext is running)
let sharedAudioCtx: AudioContext | null = null;
let sharedAnalyser: AnalyserNode | null = null;
let analyserPcmBuf: Uint8Array<ArrayBuffer> | null = null;
let connectedAudioEl: HTMLAudioElement | null = null;

interface LiveTtsSyncState {
  active: boolean;
  token: number;
  textLen: number;
  charIndex: number;
  startedAtMs: number;
  boundaryAtMs: number;
  estDurationMs: number;
  recordingId?: string;
}

const liveTtsSync: LiveTtsSyncState = {
  active: false,
  token: -1,
  textLen: 0,
  charIndex: 0,
  startedAtMs: 0,
  boundaryAtMs: 0,
  estDurationMs: 1500,
  recordingId: undefined,
};

function tryAttachAudioAnalyser(audio: HTMLAudioElement): void {
  if (typeof window === 'undefined') return;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new Ctx();
      sharedAnalyser = sharedAudioCtx.createAnalyser();
      sharedAnalyser.fftSize = 256;
      sharedAnalyser.smoothingTimeConstant = 0.5;
      analyserPcmBuf = new Uint8Array(new ArrayBuffer(sharedAnalyser.fftSize));
      sharedAnalyser.connect(sharedAudioCtx.destination);
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume().then(() => {
        if (
          sharedAudioCtx?.state === 'running' &&
          activeAudio === audio &&
          connectedAudioEl !== audio &&
          sharedAnalyser
        ) {
          try {
            const src = sharedAudioCtx.createMediaElementSource(audio);
            src.connect(sharedAnalyser);
            connectedAudioEl = audio;
          } catch {
            /* ignore if media element already bound or unsupported */
          }
        }
      }).catch(() => {});
      return;
    }
    if (
      sharedAudioCtx.state === 'running' &&
      connectedAudioEl !== audio &&
      sharedAnalyser
    ) {
      const src = sharedAudioCtx.createMediaElementSource(audio);
      src.connect(sharedAnalyser);
      connectedAudioEl = audio;
    }
  } catch {
    /* graceful fallback to hardware currentTime clock */
  }
}

function sampleAnalyserEnergy(): number | null {
  if (
    !sharedAudioCtx ||
    sharedAudioCtx.state !== 'running' ||
    !sharedAnalyser ||
    !analyserPcmBuf ||
    !activeAudio ||
    connectedAudioEl !== activeAudio
  ) {
    return null;
  }
  try {
    sharedAnalyser.getByteTimeDomainData(analyserPcmBuf);
    let sumSq = 0;
    for (let i = 0; i < analyserPcmBuf.length; i++) {
      const centered = (analyserPcmBuf[i]! - 128) / 128;
      sumSq += centered * centered;
    }
    const rms = Math.sqrt(sumSq / analyserPcmBuf.length);
    // Noise gate below 0.012 so room tone / MP3 padding stays completely closed (0)
    if (rms < 0.012) return 0;
    return Math.min(1, (rms - 0.012) / 0.13);
  } catch {
    return null;
  }
}

/**
 * Zero-lag 60fps speech synchronization snapshot read directly inside
 * requestAnimationFrame loops (both Stage3DWorld lip-sync and PhrasesInActionPlayer).
 */
export function getLiveSpeechSync(includeEnergy = true): LiveSpeechSyncSnapshot {
  if (activeAudio !== null) {
    const dur = activeAudio.duration;
    const cur = activeAudio.currentTime;
    const isPlayingNow =
      activeAudioPlaying &&
      !activeAudio.paused &&
      !activeAudio.ended &&
      activeAudio.readyState >= 2;
    const progress =
      isPlayingNow && Number.isFinite(dur) && dur > 0.05
        ? Math.min(1, Math.max(0, cur / dur))
        : null;
    const energy = isPlayingNow && includeEnergy ? sampleAnalyserEnergy() : null;
    return {
      isSpeaking: isPlayingNow,
      progress,
      energy,
      recordingId: activeRecordingId,
    };
  }

  if (liveTtsSync.active) {
    const now =
      typeof performance !== 'undefined' ? performance.now() : Date.now();
    const totalChars = Math.max(1, liveTtsSync.textLen);
    const baseFrac = Math.min(0.98, liveTtsSync.charIndex / totalChars);
    const sinceBoundaryMs = Math.max(0, now - liveTtsSync.boundaryAtMs);
    const charRatePerMs = totalChars / Math.max(600, liveTtsSync.estDurationMs);
    const interpFrac = Math.min(
      0.99,
      baseFrac + (sinceBoundaryMs * charRatePerMs) / totalChars
    );
    return {
      isSpeaking: true,
      progress: interpFrac,
      energy: null,
      recordingId: liveTtsSync.recordingId,
    };
  }

  return {
    isSpeaking: false,
    progress: null,
    energy: null,
    recordingId: undefined,
  };
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function scoreVoice(v: SpeechSynthesisVoice, preferred: readonly string[]): number {
  const lower = v.name.toLowerCase();
  let points = 0;
  const idx = preferred.findIndex((p) => lower.includes(p));
  if (idx >= 0) {
    points += 120 - idx * 8;
  }
  if (/premium|enhanced|natural|neural|siri/.test(lower)) {
    points += 45;
  }
  if (v.localService) {
    points += 12;
  }
  if (v.lang.replace('_', '-').toLowerCase() === 'en-us') {
    points += 20;
  }
  return points;
}

function buildProfiles(): void {
  if (!isSpeechSupported()) return;
  const allVoices = window.speechSynthesis.getVoices();
  if (allVoices.length === 0) return;

  const cleanUs = allVoices.filter((v) => {
    const lower = v.name.toLowerCase();
    const langNorm = v.lang.replace('_', '-').toLowerCase();
    return (
      langNorm.startsWith('en-us') && !NOVELTY_VOICES.some((nov) => lower.includes(nov))
    );
  });

  const cleanEn = allVoices.filter((v) => {
    const lower = v.name.toLowerCase();
    const langNorm = v.lang.replace('_', '-').toLowerCase();
    return langNorm.startsWith('en') && !NOVELTY_VOICES.some((nov) => lower.includes(nov));
  });

  const pool = cleanUs.length > 0 ? cleanUs : cleanEn.length > 0 ? cleanEn : allVoices;
  const usedNames = new Set<string>();
  const built: SpeakerProfile[] = [];

  for (let slot = 0; slot < 5; slot += 1) {
    const prefs = SLOT_PREFERENCES[slot] ?? SLOT_PREFERENCES[0]!;
    const ranked = [...pool].sort((a, b) => scoreVoice(b, prefs) - scoreVoice(a, prefs));
    const unusedChoice = ranked.find((v) => !usedNames.has(v.name));
    const chosen = unusedChoice ?? ranked[slot % Math.max(1, ranked.length)];
    if (chosen) {
      usedNames.add(chosen.name);
    }
    built.push({
      voice: chosen,
      pitch: SLOT_PITCHES[slot] ?? 1.0,
      baseRate: SLOT_RATES[slot] ?? 0.97,
    });
  }

  profiles = built;
}

function clearPendingAsync(): void {
  if (activeTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(activeTimer);
    activeTimer = null;
  }
  activeAudioPlaying = false;
  liveTtsSync.active = false;
  if (activeAudio !== null) {
    const previous = activeAudio;
    activeAudio = null;
    activeRecordingId = undefined;
    previous.onended = null;
    previous.onerror = null;
    previous.onplaying = null;
    previous.onpause = null;
    previous.onloadedmetadata = null;
    previous.ontimeupdate = null;
    try {
      previous.pause();
    } catch {
      /* ignore audio cleanup errors */
    }
  }
  const cancel = activeCancel;
  activeCancel = undefined;
  cancel?.();
}

export function stopSpeech(): void {
  activeToken += 1;
  clearPendingAsync();
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* ignore speech cancel errors */
    }
  }
}

export function gapForSpoken(text: string, rate = 1): number {
  const scale = Math.max(0.55, Math.min(1.6, rate || 1));
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words <= 2) {
    return Math.max(680, Math.round(1050 / scale));
  }
  return Math.max(1000, Math.round((words * 380 + 620) / scale));
}

function normalizeSpokenText(raw: string): string {
  return raw
    .replace(/\*\([^)]*\)\*/g, '')
    .replace(/[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function recordingElement(url: string): HTMLAudioElement {
  const audio = new Audio();
  audio.crossOrigin = 'anonymous';
  audio.preload = 'auto';
  audio.src = url;
  return audio;
}

export function prepareRecordedSpeech(id: string, text: string): () => void {
  const group = groupForSocialRecording(id);
  if (!group) return () => {};
  let cancelled = false;
  let release: (() => void) | undefined;
  void loadRecordingGroup(group).then(() => {
    if (cancelled || activeRecordingId === id) return;
    const clip = recordedClip(group, id, normalizeSpokenText(text));
    if (!clip || preparedAudio.has(clip.url)) return;
    const element = recordingElement(clip.url);
    preparedAudio.set(clip.url, element);
    release = () => {
      if (preparedAudio.get(clip.url) !== element) return;
      preparedAudio.delete(clip.url);
      element.removeAttribute('src');
      element.load();
    };
  }).catch(() => {});

  return () => {
    cancelled = true;
    release?.();
  };
}

export function isRecordedSpeechStarting(): boolean {
  return activeAudio !== null && !activeAudio.paused && !activeAudioPlaying;
}

function createUtterance(
  text: string,
  speakerSlot: number,
  explicitRate?: number,
  slow?: boolean
): SpeechSynthesisUtterance {
  if (!browserVoicesObserved) {
    window.speechSynthesis.addEventListener?.('voiceschanged', buildProfiles);
    browserVoicesObserved = true;
  }
  if (profiles.length === 0) {
    buildProfiles();
  }
  const safeSlot = ((speakerSlot % 5) + 5) % 5;
  const profile = profiles[safeSlot];
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  if (profile?.voice) {
    u.voice = profile.voice;
  }
  u.pitch = profile?.pitch ?? (SLOT_PITCHES[safeSlot] ?? 1.0);
  if (typeof explicitRate === 'number' && explicitRate > 0) {
    u.rate = explicitRate;
  } else if (slow) {
    u.rate = 0.78;
  } else {
    u.rate = profile?.baseRate ?? (SLOT_RATES[safeSlot] ?? 0.97);
  }
  return u;
}

function playRecording(url: string, token: number, opts: SpeakOptions): void {
  const finish = (failed = false) => {
    if (activeToken !== token) return;
    activeAudioPlaying = false;
    activeAudio = null;
    activeRecordingId = undefined;
    activeCancel = undefined;
    if (failed && opts.onError) opts.onError();
    else opts.onEnd?.();
  };
  let audio: HTMLAudioElement;
  try {
    const replay = opts.replay;
    if (replay?.url === url && replay.element && !replay.element.error) {
      audio = replay.element;
      if (audio.currentTime > 0) audio.currentTime = 0;
    } else {
      const buffered = preparedAudio.get(url);
      preparedAudio.delete(url);
      audio = buffered && !buffered.error ? buffered : recordingElement(url);
    }
    if (replay) {
      replay.url = url;
      replay.element = audio;
    }
    audio.playbackRate = opts.rate ?? (opts.slow ? 0.78 : 1);
  } catch {
    finish(true);
    return;
  }
  activeAudio = audio;
  activeAudioPlaying = false;
  activeRecordingId = opts.recordingId;
  activeCancel = opts.onCancel;
  const resumeAt = opts.startAt ?? 0;
  if (resumeAt > 0) {
    const seek = () => {
      if (!Number.isFinite(audio.duration)) return;
      audio.currentTime = Math.max(0, Math.min(resumeAt, audio.duration - 0.01));
    };
    if (audio.readyState >= 1) seek();
    else audio.onloadedmetadata = seek;
  }
  let startedNotified = false;
  audio.onplaying = () => {
    if (activeAudio !== audio || activeToken !== token) return;
    activeAudioPlaying = true;
    // Practice has no lip sync. Keep its reusable element on the native audio path.
    if (!opts.replay) tryAttachAudioAnalyser(audio);
    if (!startedNotified) {
      startedNotified = true;
      opts.onStart?.();
    }
  };
  audio.onpause = () => {
    if (activeAudio === audio) {
      activeAudioPlaying = false;
    }
  };
  audio.ontimeupdate = () => {
    if (activeAudio === audio && Number.isFinite(audio.duration)) {
      opts.onProgress?.(audio.currentTime, audio.duration);
    }
  };
  audio.onended = () => {
    if (activeAudio === audio) finish();
  };
  audio.onerror = () => {
    if (activeAudio === audio) finish(true);
  };
  void audio.play().catch(() => {
    if (activeAudio === audio) finish(true);
  });
}

export function recordedSpeechPosition(recordingId: string): number {
  return activeRecordingId === recordingId ? activeAudio?.currentTime ?? 0 : 0;
}

function playWithRecording(
  text: string, token: number, opts: SpeakOptions, playDevice: () => void
): void {
  if (opts.audioUrl) {
    playRecording(opts.audioUrl, token, opts);
    return;
  }
  const id = opts.recordingId;
  const group = id && groupForSocialRecording(id);
  if (!id || !group) {
    playDevice();
    return;
  }
  const play = () => {
    if (activeToken !== token) return;
    const clip = recordedClip(group, id, text);
    if (clip) playRecording(clip.url, token, opts);
    else if (isRecordingGroupComplete(group)) {
      (opts.onError ?? opts.onEnd)?.();
    } else playDevice();
  };
  if (recordedClip(group, id, text)) play();
  else void loadRecordingGroup(group).then(play);
}

export function speak(text: string, opts: SpeakOptions = {}): () => void {
  stopSpeech();
  const myToken = activeToken;
  const cleaned = normalizeSpokenText(text);
  const slot = opts.speakerIndex ?? opts.slot ?? 0;
  const slow = opts.slow ?? false;
  const rate = opts.rate;
  const cancelMine = () => {
    if (activeToken === myToken) stopSpeech();
  };

  playWithRecording(cleaned, myToken, opts, () => {
    if (!cleaned || !isSpeechSupported()) {
      // A failed practice clip must not be treated as the end of a successful loop.
      if (opts.replay && opts.onError) {
        opts.onError();
        return;
      }
      opts.onStart?.();
      if (typeof window !== 'undefined' && opts.onEnd) {
        activeTimer = window.setTimeout(() => {
          if (activeToken === myToken) {
            activeTimer = null;
            opts.onEnd?.();
          }
        }, 80);
      }
      return;
    }
    const utterance = createUtterance(cleaned, slot, rate, slow);
    const estMs = gapForSpoken(cleaned, utterance.rate);
    let startedNotified = false;
    const markTtsStart = () => {
      if (activeToken !== myToken || startedNotified) return;
      startedNotified = true;
      const now =
        typeof performance !== 'undefined' ? performance.now() : Date.now();
      liveTtsSync.active = true;
      liveTtsSync.token = myToken;
      liveTtsSync.textLen = cleaned.length;
      liveTtsSync.charIndex = 0;
      liveTtsSync.startedAtMs = now;
      liveTtsSync.boundaryAtMs = now;
      liveTtsSync.estDurationMs = estMs;
      liveTtsSync.recordingId = opts.recordingId;
      opts.onStart?.();
    };
    utterance.onstart = () => {
      markTtsStart();
    };
    utterance.onboundary = (ev: SpeechSynthesisEvent) => {
      if (activeToken !== myToken) return;
      if (!startedNotified) markTtsStart();
      if (typeof ev.charIndex === 'number' && ev.charIndex >= 0) {
        const now =
          typeof performance !== 'undefined' ? performance.now() : Date.now();
        liveTtsSync.charIndex = ev.charIndex;
        liveTtsSync.boundaryAtMs = now;
        opts.onProgress?.(
          Math.min(cleaned.length, ev.charIndex),
          Math.max(1, cleaned.length)
        );
      }
    };
    utterance.onend = () => {
      if (activeToken !== myToken) return;
      liveTtsSync.active = false;
      opts.onEnd?.();
    };
    utterance.onerror = () => {
      if (activeToken !== myToken) return;
      liveTtsSync.active = false;
      (opts.onError ?? opts.onEnd)?.();
    };
    window.speechSynthesis.speak(utterance);
  });

  return cancelMine;
}

export const speakOne = speak;

export function speakSequence(
  items: SequenceStepInput[],
  opts?: SpeakSequenceOptions
): () => void {
  stopSpeech();
  const myToken = activeToken;
  const defaultSlow = opts?.slow ?? false;
  const defaultRate = opts?.rate;
  const gapMs = opts?.gapMs ?? 180;

  const notifyStep = (idx: number, isGap: boolean) => {
    opts?.onStep?.(idx, isGap);
    opts?.onItemStart?.(idx, isGap);
  };

  const notifyFinish = () => {
    opts?.onEnd?.();
    opts?.onDone?.();
  };

  const cancelMine = () => {
    if (activeToken === myToken) {
      stopSpeech();
    }
  };

  if (items.length === 0) {
    notifyFinish();
    return cancelMine;
  }

  const playStep = (idx: number): void => {
    if (activeToken !== myToken) return;
    if (idx >= items.length) {
      notifyFinish();
      return;
    }

    const rawItem = items[idx];
    if (rawItem === undefined) {
      notifyFinish();
      return;
    }

    const normalized =
      typeof rawItem === 'string'
        ? { text: rawItem }
        : rawItem;

    if (normalized.muteAndPauseMs && normalized.muteAndPauseMs > 0) {
      notifyStep(idx, true);
      activeTimer = window.setTimeout(() => {
        if (activeToken !== myToken) return;
        activeTimer = null;
        playStep(idx + 1);
      }, normalized.muteAndPauseMs);
      return;
    }

    const cleaned = normalizeSpokenText(normalized.text);
    notifyStep(idx, false);

    const stepDelayAfter = normalized.pauseAfterMs ?? gapMs;

    const slot = normalized.speakerIndex ?? normalized.slot ?? 0;
    const stepSlow = normalized.slow ?? defaultSlow;
    const stepRate = normalized.rate ?? defaultRate;

    let advanced = false;
    const advance = () => {
      if (advanced || activeToken !== myToken) return;
      advanced = true;
      opts?.onItemEnd?.(idx);
      if (idx + 1 < items.length) {
        activeTimer = window.setTimeout(() => {
          if (activeToken !== myToken) return;
          activeTimer = null;
          playStep(idx + 1);
        }, stepDelayAfter);
      } else {
        notifyFinish();
      }
    };

    playWithRecording(cleaned, myToken, {
      recordingId: normalized.recordingId,
      startAt: normalized.startAt,
      onProgress: (seconds, duration) => opts?.onProgress?.(idx, seconds, duration),
      rate: stepRate,
      slow: stepSlow,
      onEnd: advance,
    }, () => {
      if (!cleaned || !isSpeechSupported()) {
        advance();
        return;
      }
      const utterance = createUtterance(cleaned, slot, stepRate, stepSlow);
      utterance.onend = advance;
      utterance.onerror = advance;
      window.speechSynthesis.speak(utterance);
    });
  };

  playStep(0);
  return cancelMine;
}
