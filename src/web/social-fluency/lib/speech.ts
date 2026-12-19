import {
  groupForSocialRecording,
  isRecordingGroupComplete,
  loadRecordingGroup,
  recordedClip,
} from '../../recordedCourseAudio';
import type { VoiceGender } from '../../voicePreference';

export interface SpeakOptions {
  speakerIndex?: number;
  slot?: number;
  voiceGender?: VoiceGender;
  slow?: boolean;
  rate?: number;
  audioUrl?: string;
  /** Same transcript in the original release, if a new voice file cannot be loaded. */
  fallbackUrl?: string;
  recordingId?: string;
  /** Only a speaking 3D character needs a waveform for lip sync. */
  analyse?: boolean;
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
      voiceGender?: VoiceGender;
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
  ['samantha', 'ava', 'aria', 'jenny', 'emma', 'allison', 'flo', 'shelley', 'google us english'],
  ['evan', 'andrew', 'guy', 'davis', 'nathan', 'alex', 'tom', 'aaron', 'reed', 'eddy', 'daniel'],
  ['allison', 'zoe', 'nicky', 'susan', 'michelle', 'ava', 'samantha', 'karen'],
  ['tom', 'nathan', 'brian', 'christopher', 'aaron', 'fred', 'alex', 'reed'],
  ['zoe', 'susan', 'jenny', 'eric', 'roger', 'emma', 'allison', 'flo'],
];

const SLOT_PITCHES: readonly number[] = [1.0, 0.93, 1.05, 0.88, 1.02];
const SLOT_RATES: readonly number[] = [0.97, 0.95, 0.98, 0.94, 0.97];

export interface LiveSpeechSyncSnapshot {
  /** True ONLY while recorded audio wave or TTS utterance is actively emitting sound */
  isSpeaking: boolean;
  /** Exact linear [0..1] progress within the active clip/utterance, or null */
  progress: number | null;
  /** Speech-trimmed [0..1] progress mapped across actual voiced bounds [voiceStartSec .. voiceEndSec] */
  speechProgress?: number | null;
  /** Real-time [0..1] voice waveform syllable energy, or null */
  energy: number | null;
  /** True when a sharp consonant/word-boundary dip occurs inside the current 12fps step */
  consonantDip?: boolean;
  /** Real-time [0..1] high-frequency sibilant/fricative ratio ('s', 'f', 'th'), or null */
  fricative?: number | null;
  recordingId?: string;
  /** Exact recorded audio playback head in seconds, when an HTMLAudioElement is active */
  currentTimeSec?: number;
  /** Active HTMLAudioElement playbackRate (e.g. 1.0 normal, 0.78 slow mode) */
  playbackRate?: number;
}

export interface DecodedClipEnvelope {
  norm: Float32Array;
  zcr: Float32Array;
  valley: Float32Array;
  binHz: number;
  voiceStartSec: number;
  voiceEndSec: number;
}

export interface ExternalSpeechClock {
  getSync: (includeEnergy: boolean) => LiveSpeechSyncSnapshot | null;
  stop: () => void;
  getPosition: (recordingId: string) => number;
}

let profiles: SpeakerProfile[] = [];
let activeToken = 0;
let activeTimer: number | null = null;
let activeAudio: HTMLAudioElement | null = null;
let activeAudioUrl: string | undefined;
let activeAudioPlaying = false;
let externalSpeechClock: ExternalSpeechClock | null = null;
let stoppingExternalClock = false;

export function registerExternalSpeechClock(clock: ExternalSpeechClock | null): void {
  externalSpeechClock = clock;
}
const decodedEnvelopes = new Map<string, DecodedClipEnvelope>();
const pendingEnvelopeUrls = new Set<string>();
const MAX_ENVELOPES = 40;
// Keep a small window of recent recordings for pause, replay, and Back.
// Upcoming clips have their own slots so repeating a line never evicts the next one.
const recentAudio = new Map<string, HTMLAudioElement>();
const preparedAudio = new Map<string, { audio: HTMLAudioElement; owners: number }>();
const MAX_RECENT = 4;
const MAX_PREPARED = 4;
let releaseSequenceClip: (() => void) | undefined;
let activeRecordingId: string | undefined;
let activeCancel: (() => void) | undefined;
let browserVoicesObserved = false;

// Optional non-blocking Web Audio RMS analyser (attached only when AudioContext is running)
let sharedAudioCtx: AudioContext | null = null;
let sharedAnalyser: AnalyserNode | null = null;
let analyserPcmBuf: Uint8Array<ArrayBuffer> | null = null;
let connectedAudioEl: HTMLAudioElement | null = null;
const sources = new WeakMap<HTMLAudioElement, MediaElementAudioSourceNode>();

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
    // Don't change output devices in the middle of a syllable. If Web Audio
    // isn't ready, this line uses native output and the next can analyse.
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume().catch(() => {});
      return;
    }
    if (
      sharedAudioCtx.state === 'running' &&
      connectedAudioEl !== audio &&
      sharedAnalyser
    ) {
      // An element can be bound to a MediaElementSource only once.
      const src = sources.get(audio) ?? sharedAudioCtx.createMediaElementSource(audio);
      sources.set(audio, src);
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

function computeDecodedEnvelope(audioBuf: AudioBuffer): DecodedClipEnvelope {
  const sr = audioBuf.sampleRate || 22050;
  const pcm = audioBuf.getChannelData(0);
  const binHz = 48;
  const hop = Math.max(64, Math.floor(sr / binHz));
  const n = Math.max(1, Math.floor(pcm.length / hop));
  const rms = new Float32Array(n);
  const zcr = new Float32Array(n);
  const voicedList: number[] = [];

  for (let i = 0; i < n; i++) {
    const start = i * hop;
    const end = start + hop;
    let sumSq = 0;
    let crossings = 0;
    let prevNeg = pcm[start]! < 0;
    for (let j = start; j < end; j++) {
      const s = pcm[j]!;
      sumSq += s * s;
      const neg = s < 0;
      if (neg !== prevNeg) {
        crossings++;
        prevNeg = neg;
      }
    }
    const r = Math.sqrt(sumSq / hop);
    rms[i] = r;
    if (r > 0.008) voicedList.push(r);
    const zcRate = crossings / hop;
    zcr[i] = Math.max(0, Math.min(1, (zcRate - 0.09) / 0.28));
  }

  voicedList.sort((a, b) => a - b);
  const p92 =
    voicedList.length > 4
      ? voicedList[Math.min(voicedList.length - 1, Math.floor(voicedList.length * 0.92))]!
      : 0.08;
  const gate = Math.max(0.007, p92 * 0.08);
  const denom = Math.max(0.02, p92 - gate);

  const norm = new Float32Array(n);
  let firstActive = -1;
  let lastActive = -1;
  for (let i = 0; i < n; i++) {
    const v = Math.max(0, Math.min(1, (rms[i]! - gate) / denom));
    norm[i] = v;
    if (v > 0.085) {
      if (firstActive < 0) firstActive = i;
      lastActive = i;
    }
  }

  const valley = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let nearPeak = 0.12;
    const k0 = Math.max(0, i - 4);
    const k1 = Math.min(n - 1, i + 4);
    for (let k = k0; k <= k1; k++) {
      if (norm[k]! > nearPeak) nearPeak = norm[k]!;
    }
    valley[i] = norm[i]! / nearPeak;
  }

  return {
    norm,
    zcr,
    valley,
    binHz,
    voiceStartSec: firstActive >= 0 ? firstActive / binHz : 0,
    voiceEndSec: lastActive >= 0 ? (lastActive + 1) / binHz : n / binHz,
  };
}

/** Reuse an already-decoded Web Audio buffer for lip-sync without fetching the MP3 a second time. */
export function registerDecodedEnvelopeFromBuffer(url: string, audioBuf: AudioBuffer): void {
  if (!url || decodedEnvelopes.has(url)) return;
  if (decodedEnvelopes.size >= MAX_ENVELOPES) {
    const oldest = decodedEnvelopes.keys().next().value;
    if (oldest) decodedEnvelopes.delete(oldest);
  }
  decodedEnvelopes.set(url, computeDecodedEnvelope(audioBuf));
}

export function ensureDecodedEnvelope(url: string): void {
  if (
    !url ||
    typeof window === 'undefined' ||
    typeof fetch === 'undefined' ||
    decodedEnvelopes.has(url) ||
    pendingEnvelopeUrls.has(url)
  ) {
    return;
  }
  const OffCtx =
    window.OfflineAudioContext ||
    (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext })
      .webkitOfflineAudioContext;
  if (!OffCtx) return;

  pendingEnvelopeUrls.add(url);
  void fetch(url)
    .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject()))
    .then((buf) => {
      const ctx = new OffCtx(1, 1, 22050);
      return ctx.decodeAudioData(buf);
    })
    .then((audioBuf) => {
      registerDecodedEnvelopeFromBuffer(url, audioBuf);
    })
    .catch(() => {})
    .finally(() => {
      pendingEnvelopeUrls.delete(url);
    });
}

export function sampleDecodedEnvelopeAt(
  url: string | undefined,
  timeSec: number
): {
  energy: number;
  consonantDip: boolean;
  fricative: number;
  speechProgress: number;
} | null {
  if (!url) return null;
  const env = decodedEnvelopes.get(url);
  if (!env) return null;
  const n = env.norm.length;
  const b0 = Math.max(0, Math.min(n - 1, Math.floor((timeSec - 0.015) * env.binHz)));
  const b1 = Math.max(b0 + 1, Math.min(n, Math.floor((timeSec + 0.045) * env.binHz) + 1));
  let maxE = 0;
  let minE = 1;
  let minV = 1;
  let maxZ = 0;
  for (let i = b0; i < b1; i++) {
    const e = env.norm[i]!;
    const v = env.valley[i]!;
    const z = env.zcr[i]!;
    if (e > maxE) maxE = e;
    if (e < minE) minE = e;
    if (v < minV) minV = v;
    if (z > maxZ) maxZ = z;
  }
  const energy = maxE;
  const consonantDip = minV < 0.38 && minE < 0.16;
  const span = Math.max(0.12, env.voiceEndSec - env.voiceStartSec);
  const speechProgress = Math.max(
    0,
    Math.min(1, (timeSec - env.voiceStartSec) / span)
  );
  return {
    energy,
    consonantDip,
    fricative: maxZ,
    speechProgress,
  };
}

/**
 * Zero-lag 60fps speech synchronization snapshot read directly inside
 * requestAnimationFrame loops (both Stage3DWorld lip-sync and PhrasesInActionPlayer).
 */
export function getLiveSpeechSync(includeEnergy = true): LiveSpeechSyncSnapshot {
  if (externalSpeechClock !== null) {
    const ext = externalSpeechClock.getSync(includeEnergy);
    if (ext) return ext;
  }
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

    if (isPlayingNow && includeEnergy) {
      const envSample = sampleDecodedEnvelopeAt(
        activeAudioUrl || activeAudio.currentSrc || activeAudio.src,
        cur
      );
      if (envSample) {
        return {
          isSpeaking: true,
          progress,
          speechProgress: envSample.speechProgress,
          energy: envSample.energy,
          consonantDip: envSample.consonantDip,
          fricative: envSample.fricative,
          recordingId: activeRecordingId,
          currentTimeSec: cur,
          playbackRate: activeAudio.playbackRate || 1,
        };
      }
    }

    const energy = isPlayingNow && includeEnergy ? sampleAnalyserEnergy() : null;
    return {
      isSpeaking: isPlayingNow,
      progress,
      speechProgress: progress,
      energy,
      recordingId: activeRecordingId,
      currentTimeSec: Number.isFinite(cur) ? cur : 0,
      playbackRate: activeAudio.playbackRate || 1,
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

function detachRecording(audio: HTMLAudioElement): void {
  activeAudioPlaying = false;
  activeAudio = null;
  activeRecordingId = undefined;
  audio.onended = null;
  audio.onerror = null;
  audio.onplaying = null;
  audio.onpause = null;
  audio.onloadedmetadata = null;
  audio.ontimeupdate = null;
  if (audio === connectedAudioEl) {
    sources.get(audio)?.disconnect();
    connectedAudioEl = null;
  }
}

function clearPendingAsync(): void {
  if (externalSpeechClock !== null && !stoppingExternalClock) {
    stoppingExternalClock = true;
    try {
      externalSpeechClock.stop();
    } finally {
      stoppingExternalClock = false;
    }
  }
  if (activeTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(activeTimer);
    activeTimer = null;
  }
  activeAudioPlaying = false;
  liveTtsSync.active = false;
  releaseSequenceClip?.();
  releaseSequenceClip = undefined;
  if (activeAudio !== null) {
    const previous = activeAudio;
    detachRecording(previous);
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
  if (browserVoicesObserved && isSpeechSupported()) {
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

/** Claim one shared, cancelable warm recording. Taking it for playback
 * transfers ownership, so a hover ending or a component unmount cannot stop it. */
export function prepareAudioURL(url: string): () => void {
  ensureDecodedEnvelope(url);
  const recent = recentAudio.get(url);
  if (!url || (recent && !recent.error)) return () => {};
  let slot = preparedAudio.get(url);
  if (!slot) {
    if (preparedAudio.size >= MAX_PREPARED) return () => {};
    slot = { audio: recordingElement(url), owners: 0 };
    preparedAudio.set(url, slot);
  }
  slot.owners++;
  let released = false;
  return () => {
    if (released || preparedAudio.get(url) !== slot) return;
    released = true;
    if (--slot.owners > 0) return;
    preparedAudio.delete(url);
    slot.audio.removeAttribute('src');
    slot.audio.load();
  };
}

export function prepareRecordedSpeech(
  id: string,
  text: string,
  voiceGender?: VoiceGender
): () => void {
  const group = groupForSocialRecording(id);
  if (!group) return () => {};
  let cancelled = false;
  let release: (() => void) | undefined;
  void loadRecordingGroup(group).then(() => {
    if (cancelled || activeRecordingId === id) return;
    const clip = recordedClip(group, id, normalizeSpokenText(text), voiceGender);
    if (clip) release = prepareAudioURL(clip.url);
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

function playRecording(url: string, token: number, opts: SpeakOptions, retry = true): void {
  let audio: HTMLAudioElement;
  const finish = (failed = false) => {
    if (activeToken !== token || activeAudio !== audio) return;
    detachRecording(audio);
    activeCancel = undefined;
    if (failed) recentAudio.delete(url);
    if (failed && opts.onError) opts.onError();
    else opts.onEnd?.();
  };
  try {
    const replay = opts.replay;
    const buffered = (replay?.url === url && replay.element) ||
      preparedAudio.get(url)?.audio || recentAudio.get(url);
    preparedAudio.delete(url);
    recentAudio.delete(url);
    // A bound element cannot switch back to native output if the browser
    // suspends its AudioContext between plays (e.g. after a tab switch).
    const reusable = buffered && !buffered.error &&
      (!sources.has(buffered) || (opts.analyse && sharedAudioCtx?.state === 'running'));
    audio = reusable ? buffered : recordingElement(url);
    if (audio.currentTime > 0 && !opts.startAt) audio.currentTime = 0;
    if (replay) {
      replay.url = url;
      replay.element = audio;
    }
    audio.playbackRate = opts.rate ?? (opts.slow ? 0.78 : 1);
  } catch {
    activeCancel = undefined;
    (opts.onError ?? opts.onEnd)?.();
    return;
  }
  activeAudio = audio;
  activeAudioUrl = url;
  ensureDecodedEnvelope(url);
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
    if (!startedNotified) {
      startedNotified = true;
      recentAudio.set(url, audio);
      if (recentAudio.size > MAX_RECENT) {
        recentAudio.delete(recentAudio.keys().next().value!);
      }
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
  const unavailable = () => {
    if (activeToken !== token || activeAudio !== audio) return;
    // Never restart a line after the learner has heard part of it. The base
    // file is safe only when the resolver verified the same transcript.
    if (!startedNotified && opts.fallbackUrl && opts.fallbackUrl !== url) {
      detachRecording(audio);
      playRecording(opts.fallbackUrl, token, { ...opts, fallbackUrl: undefined, startAt: 0 });
    } else if (retry && !startedNotified && audio.error?.code === 2) {
      detachRecording(audio);
      playRecording(url, token, opts, false);
    } else finish(true);
  };
  audio.onerror = () => audio.error?.code === 1 ? finish(true) : unavailable();
  if (opts.analyse) tryAttachAudioAnalyser(audio);
  try {
    void audio.play().catch((error) => {
      if (error?.name === 'NotSupportedError') unavailable();
      else finish(true);
    });
  } catch {
    finish(true);
  }
}

export function recordedSpeechPosition(recordingId: string): number {
  if (externalSpeechClock !== null) {
    const extPos = externalSpeechClock.getPosition(recordingId);
    if (extPos > 0) return extPos;
  }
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
    activeCancel = undefined;
    const clip = recordedClip(group, id, text, opts.voiceGender);
    if (clip) playRecording(clip.url, token, { ...opts, fallbackUrl: clip.fallbackUrl });
    else if (isRecordingGroupComplete(group) && !opts.voiceGender && !isSpeechSupported()) {
      (opts.onError ?? opts.onEnd)?.();
    } else playDevice();
  };
  if (recordedClip(group, id, text, opts.voiceGender)) play();
  else {
    // A different control may take the audio channel while the index is
    // still downloading. Let the interrupted control return to idle too.
    activeCancel = opts.onCancel;
    void loadRecordingGroup(group).then(play);
  }
}

export function speak(text: string, opts: SpeakOptions = {}): () => void {
  stopSpeech();
  const myToken = activeToken;
  const cleaned = normalizeSpokenText(text);
  const slot =
    opts.voiceGender === 'male'
      ? 1
      : opts.voiceGender === 'female'
        ? 0
        : (opts.speakerIndex ?? opts.slot ?? 0);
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
    releaseSequenceClip?.();
    releaseSequenceClip = undefined;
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

    const slot =
      normalized.voiceGender === 'male'
        ? 1
        : normalized.voiceGender === 'female'
          ? 0
          : (normalized.speakerIndex ?? normalized.slot ?? 0);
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

    const releaseCurrent = releaseSequenceClip;
    releaseSequenceClip = undefined;
    playWithRecording(cleaned, myToken, {
      recordingId: normalized.recordingId,
      voiceGender: normalized.voiceGender,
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
    releaseCurrent?.();
    // Fetch just one line ahead, while this phrase is playing. Don't make
    // the listener pay network latency on top of the intended speaking gap.
    const next = items[idx + 1];
    if (activeToken === myToken && typeof next === 'object' &&
        next.recordingId && !next.muteAndPauseMs) {
      releaseSequenceClip = prepareRecordedSpeech(next.recordingId, next.text, next.voiceGender);
    }
  };

  playStep(0);
  return cancelMine;
}
