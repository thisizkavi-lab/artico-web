import {
  loadRecordingGroup,
  recordedClip,
  recordedSceneBundleUrl,
} from '../../recordedCourseAudio';
import {
  getSceneAmbienceEnabled,
  getSharedSceneAudioContext,
} from './sceneAmbience';
import {
  registerDecodedEnvelopeFromBuffer,
  registerExternalSpeechClock,
  sampleDecodedEnvelopeAt,
  stopSpeech,
  type LiveSpeechSyncSnapshot,
} from './speech';

export interface SeamlessTurnSpec {
  id: string;
  spokenText: string;
  /** 'left' | 'right' | 'center' for subtle ±10% cinema spatial staging. */
  side?: 'left' | 'right' | 'center';
}

export interface SpeechBounds {
  trimStartSample: number;
  trimEndSample: number;
  trimStartSec: number;
  trimEndSec: number;
}

export interface StitchTurnInput {
  id: string;
  spokenText: string;
  side?: 'left' | 'right' | 'center';
  pcm: Float32Array;
  sourceDurationSec: number;
}

export interface StitchedTurnSegment {
  turnIndex: number;
  turnId: string;
  masterStartSec: number;
  masterEndSec: number;
  durationSec: number;
  sourceTrimStartSec: number;
  sourceDurationSec: number;
}

export interface StitchedSceneSamples {
  left: Float32Array;
  right: Float32Array;
  sampleRate: number;
  totalDurationSec: number;
  segments: StitchedTurnSegment[];
}

export interface MasterClockMatch {
  turnIndex: number;
  turnId: string;
  activeSpeaking: boolean;
  turnLocalSec: number;
  sourceTimeSec: number;
  turnProgress: number;
}

export interface SeamlessPlaybackCallbacks {
  onReady?: (segments: readonly StitchedTurnSegment[], totalDurationSec: number) => void;
  onTurnChange?: (turnIndex: number) => void;
  onSpeakingChange?: (speaking: boolean) => void;
  onProgress?: (
    masterTimeSec: number,
    totalDurationSec: number,
    turnIndex: number,
    turnProgress: number,
  ) => void;
  onComplete?: () => void;
  onCancel?: () => void;
}

function normalizeSpokenText(raw: string): string {
  return raw
    .replace(/\*\([^)]*\)\*/g, '')
    .replace(/[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Finds tight, natural speech boundaries on a decoded mono PCM clip:
 * strips MP3 encoder priming silence and trailing digital-zero padding
 * while preserving 25ms pre-breath/plosive onset and 55ms vocal release.
 */
export function detectSpeechBounds(pcm: Float32Array, sampleRate: number): SpeechBounds {
  const len = pcm.length;
  if (len === 0 || sampleRate <= 0) {
    return { trimStartSample: 0, trimEndSample: 0, trimStartSec: 0, trimEndSec: 0 };
  }

  const win = Math.max(32, Math.round(sampleRate * 0.005)); // 5ms RMS windows
  const numWins = Math.max(1, Math.floor(len / win));
  const rms = new Float32Array(numWins);
  let peakRms = 0;

  for (let w = 0; w < numWins; w++) {
    const start = w * win;
    const end = Math.min(len, start + win);
    let sumSq = 0;
    for (let i = start; i < end; i++) {
      const s = pcm[i]!;
      sumSq += s * s;
    }
    const r = Math.sqrt(sumSq / Math.max(1, end - start));
    rms[w] = r;
    if (r > peakRms) peakRms = r;
  }

  // Catch soft fricatives (/s/, /f/, /h/) and breaths (~ -36dB below peak)
  const threshold = Math.max(0.004, peakRms * 0.015);
  let firstWin = -1;
  let lastWin = -1;
  for (let w = 0; w < numWins; w++) {
    if (rms[w]! >= threshold) {
      if (firstWin < 0) firstWin = w;
      lastWin = w;
    }
  }

  if (firstWin < 0 || lastWin < firstWin) {
    return {
      trimStartSample: 0,
      trimEndSample: len,
      trimStartSec: 0,
      trimEndSec: len / sampleRate,
    };
  }

  const prePad = Math.round(sampleRate * 0.025);
  const postPad = Math.round(sampleRate * 0.055);
  const trimStartSample = Math.max(0, firstWin * win - prePad);
  const trimEndSample = Math.min(len, (lastWin + 1) * win + postPad);

  if (trimEndSample - trimStartSample < Math.round(sampleRate * 0.12)) {
    return {
      trimStartSample: 0,
      trimEndSample: len,
      trimStartSec: 0,
      trimEndSec: len / sampleRate,
    };
  }

  return {
    trimStartSample,
    trimEndSample,
    trimStartSec: trimStartSample / sampleRate,
    trimEndSec: trimEndSample / sampleRate,
  };
}

/**
 * Natural human turn-taking cadence between trimmed slices.
 * Because slices already include ~80ms combined pre/post breath pads, adding
 * 125–185ms yields an authentic ~205–265ms conversational handoff.
 */
export function computeNaturalTurnGapSec(prevSpokenText: string, nextSpokenText: string): number {
  const prev = prevSpokenText.trim();
  const next = nextSpokenText.trim();
  const prevWords = prev ? prev.split(/\s+/).length : 0;
  const nextWords = next ? next.split(/\s+/).length : 0;

  if (nextWords > 0 && nextWords <= 4) {
    // Quick, natural pickup ("Yeah, go for it!", "Sure thing!", "No worries!")
    return prev.endsWith('?') ? 0.145 : 0.125;
  }
  if (prev.endsWith('?') || prevWords >= 14) {
    return 0.185;
  }
  return 0.150;
}

/**
 * Parses the compact binary scene bundle served by /api/artico/media/scene/:group/:sceneId:
 * [u32be headerLen][UTF-8 JSON { turns: [{ id, byteLength }] }][raw MP3 slices]
 */
export function parsePackedSceneBundle(buffer: ArrayBuffer): Map<string, ArrayBuffer> | null {
  if (!buffer || buffer.byteLength < 8) return null;
  const view = new DataView(buffer);
  const headerLen = view.getUint32(0, false);
  if (headerLen <= 2 || 4 + headerLen > buffer.byteLength) return null;

  try {
    const headerJson = new TextDecoder().decode(new Uint8Array(buffer, 4, headerLen));
    const parsed = JSON.parse(headerJson) as {
      turns?: Array<{ id?: string; byteLength?: number }>;
    };
    if (!Array.isArray(parsed?.turns) || parsed.turns.length === 0) return null;

    const map = new Map<string, ArrayBuffer>();
    let cursor = 4 + headerLen;
    for (const item of parsed.turns) {
      const id = item?.id;
      const len = Number(item?.byteLength);
      if (typeof id !== 'string' || !Number.isInteger(len) || len <= 0) return null;
      if (cursor + len > buffer.byteLength) return null;
      // Copy each MP3 slice into its own ArrayBuffer so decodeAudioData can safely detach it.
      map.set(id, buffer.slice(cursor, cursor + len));
      cursor += len;
    }
    return map;
  } catch {
    return null;
  }
}

/**
 * Stitches all turns of a conversation into ONE continuous, click-free stereo master
 * waveform with raised-cosine micro-fades, subtle ±10% cinema spatial staging,
 * natural turn-taking cadence, and exact source-time offsets for lip-sync lock.
 */
export function stitchSceneSamples(
  turns: readonly StitchTurnInput[],
  sampleRate: number,
): StitchedSceneSamples {
  const prepared = turns.map((turn, idx) => {
    const bounds = detectSpeechBounds(turn.pcm, sampleRate);
    const sliceLen = Math.max(1, bounds.trimEndSample - bounds.trimStartSample);
    const gapSec =
      idx + 1 < turns.length
        ? computeNaturalTurnGapSec(turn.spokenText, turns[idx + 1]!.spokenText)
        : 0;
    return {
      turn,
      bounds,
      sliceLen,
      gapSamples: Math.round(gapSec * sampleRate),
    };
  });

  // Gentle 120ms tail runway at the end so room reflections decay naturally without truncation.
  const tailRunwaySamples = Math.round(sampleRate * 0.12);
  let totalSamples = tailRunwaySamples;
  for (const item of prepared) {
    totalSamples += item.sliceLen + item.gapSamples;
  }

  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);
  const segments: StitchedTurnSegment[] = [];

  const fadeInLen = Math.round(sampleRate * 0.012);  // 12ms raised-cosine fade-in
  const fadeOutLen = Math.round(sampleRate * 0.030); // 30ms raised-cosine fade-out

  let cursor = 0;
  for (let idx = 0; idx < prepared.length; idx++) {
    const { turn, bounds, sliceLen, gapSamples } = prepared[idx]!;
    const pan = turn.side === 'left' ? -0.10 : turn.side === 'right' ? 0.10 : 0;
    // Constant-power pan normalized to unity at center (~0.995..1.000 loudness match)
    const angle = ((pan + 1) * Math.PI) * 0.25;
    const gainL = Math.cos(angle) * Math.SQRT2 * 0.99;
    const gainR = Math.sin(angle) * Math.SQRT2 * 0.99;

    const effFadeIn = Math.min(fadeInLen, Math.floor(sliceLen * 0.25));
    const effFadeOut = Math.min(fadeOutLen, Math.floor(sliceLen * 0.35));

    const src = turn.pcm;
    const srcStart = bounds.trimStartSample;

    for (let i = 0; i < sliceLen; i++) {
      let env = 1;
      if (i < effFadeIn) {
        env = 0.5 * (1 - Math.cos((Math.PI * i) / effFadeIn));
      } else if (i >= sliceLen - effFadeOut) {
        const rem = sliceLen - 1 - i;
        env = 0.5 * (1 - Math.cos((Math.PI * rem) / Math.max(1, effFadeOut)));
      }
      const sample = (src[srcStart + i] ?? 0) * env;
      const dst = cursor + i;
      left[dst] = left[dst]! + sample * gainL;
      right[dst] = right[dst]! + sample * gainR;
    }

    const masterStartSec = cursor / sampleRate;
    const durationSec = sliceLen / sampleRate;
    segments.push({
      turnIndex: idx,
      turnId: turn.id,
      masterStartSec,
      masterEndSec: masterStartSec + durationSec,
      durationSec,
      sourceTrimStartSec: bounds.trimStartSec,
      sourceDurationSec: turn.sourceDurationSec,
    });

    cursor += sliceLen + gapSamples;
  }

  return {
    left,
    right,
    sampleRate,
    totalDurationSec: totalSamples / sampleRate,
    segments,
  };
}

/**
 * Resolves the exact active turn and original-clip viseme timestamp from a
 * continuous master timeline position.
 */
export function resolveMasterClockTurn(
  segments: readonly StitchedTurnSegment[],
  masterTimeSec: number,
): MasterClockMatch | null {
  if (segments.length === 0) return null;
  const t = Math.max(0, masterTimeSec);

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i]!;
    if (t <= seg.masterEndSec) {
      const local = Math.max(0, t - seg.masterStartSec);
      const speaking = t >= seg.masterStartSec && t <= seg.masterEndSec;
      return {
        turnIndex: seg.turnIndex,
        turnId: seg.turnId,
        activeSpeaking: speaking,
        turnLocalSec: local,
        sourceTimeSec: seg.sourceTrimStartSec + local,
        turnProgress: seg.durationSec > 0 ? Math.min(1, local / seg.durationSec) : 1,
      };
    }
    const next = segments[i + 1];
    if (next && t < next.masterStartSec) {
      // Natural inter-turn breath between Turn i and Turn i+1: hold Turn i cleanly with closed mouth.
      return {
        turnIndex: seg.turnIndex,
        turnId: seg.turnId,
        activeSpeaking: false,
        turnLocalSec: seg.durationSec,
        sourceTimeSec: seg.sourceTrimStartSec + seg.durationSec,
        turnProgress: 1,
      };
    }
  }

  const last = segments[segments.length - 1]!;
  return {
    turnIndex: last.turnIndex,
    turnId: last.turnId,
    activeSpeaking: false,
    turnLocalSec: last.durationSec,
    sourceTimeSec: last.sourceTrimStartSec + last.durationSec,
    turnProgress: 1,
  };
}

// ---------------------------------------------------------------------------
// Runtime Web Audio Engine (caches, shared acoustic room glue, live clock)
// ---------------------------------------------------------------------------

interface StitchedSceneAsset {
  sceneKey: string;
  masterBuffer: AudioBuffer;
  segments: StitchedTurnSegment[];
  totalDurationSec: number;
  turnUrls: Map<string, string>;
}

const MAX_RAW_BUNDLES = 8;
const MAX_STITCHED_SCENES = 4;

const rawScenePromises = new Map<string, Promise<Map<string, ArrayBuffer> | null>>();
const stitchedSceneCache = new Map<string, StitchedSceneAsset>();
const stitchedScenePending = new Map<string, Promise<StitchedSceneAsset | null>>();

interface RoomGlueBus {
  ctx: AudioContext;
  input: GainNode;
  roomToneBuffer: AudioBuffer;
}

let cachedRoomBus: RoomGlueBus | null = null;

/**
 * Builds a subtle, zero-coloration 85ms small-room early-reflection stereo bus
 * plus a whisper-quiet (-58 dB) warm room-air buffer so both speakers feel recorded
 * together in ONE physical space — even when Scene Ambience is switched off.
 */
function ensureRoomGlueBus(ctx: AudioContext): RoomGlueBus {
  if (cachedRoomBus && cachedRoomBus.ctx === ctx) return cachedRoomBus;

  const sr = ctx.sampleRate;
  const input = ctx.createGain();
  input.gain.value = 1.0;

  const dryGain = ctx.createGain();
  dryGain.gain.value = 0.97;

  // Gentle transparent safety glue bus
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -6;
  comp.knee.value = 10;
  comp.ratio.value = 1.6;
  comp.attack.value = 0.008;
  comp.release.value = 0.12;

  input.connect(dryGain);
  dryGain.connect(comp);

  // Subtle 85ms stereo early-reflection impulse response (low-passed ~3 kHz)
  try {
    const irLen = Math.max(256, Math.round(sr * 0.085));
    const irBuf = ctx.createBuffer(2, irLen, sr);
    const taps: ReadonlyArray<[number, number, number]> = [
      [0.011, 0.42, 0.31],
      [0.019, 0.27, 0.36],
      [0.029, 0.22, 0.18],
      [0.041, 0.14, 0.17],
      [0.058, 0.09, 0.08],
    ];
    let seed = 0x2f6e2b1d;
    const nextRand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return ((seed >>> 16) / 32768) - 1;
    };

    for (let ch = 0; ch < 2; ch++) {
      const data = irBuf.getChannelData(ch);
      for (const [sec, gL, gR] of taps) {
        const idx = Math.min(irLen - 1, Math.round(sec * sr));
        data[idx] = (data[idx] ?? 0) + (ch === 0 ? gL : gR);
      }
      // Sparse velvet-noise diffuse tail decaying cleanly to zero
      let lp = 0;
      const lpAlpha = 0.32;
      for (let i = Math.round(sr * 0.014); i < irLen; i++) {
        const frac = i / irLen;
        const decay = Math.pow(1 - frac, 2.6) * 0.048;
        const raw = nextRand() * decay;
        lp = lp + lpAlpha * (raw - lp);
        data[i] = (data[i] ?? 0) + lp;
      }
    }

    const convolver = ctx.createConvolver();
    convolver.normalize = false;
    convolver.buffer = irBuf;

    const wetFilter = ctx.createBiquadFilter();
    wetFilter.type = 'lowpass';
    wetFilter.frequency.value = 3100;

    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.068; // ~ -23.3 dB transparent acoustic cohesion

    input.connect(convolver);
    convolver.connect(wetFilter);
    wetFilter.connect(wetGain);
    wetGain.connect(comp);
  } catch {
    /* keep dry bus if convolver is unavailable */
  }

  comp.connect(ctx.destination);

  // 2-second seamlessly looping ultra-subtle warm room-air floor (-58 dB) for ambience-OFF mode
  const toneLen = Math.max(sr, Math.round(sr * 2));
  const roomToneBuffer = ctx.createBuffer(2, toneLen, sr);
  let tSeed = 0x71a3c9e5;
  const tRand = () => {
    tSeed = (Math.imul(tSeed, 1664525) + 1013904223) >>> 0;
    return ((tSeed >>> 16) / 32768) - 1;
  };
  for (let ch = 0; ch < 2; ch++) {
    const out = roomToneBuffer.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < toneLen; i++) {
      const white = tRand();
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      out[i] = (b0 + b1 + b2) * 0.018;
    }
    // Cross-fade loop seam over 40ms so loop wrap is completely inaudible
    const xfade = Math.round(sr * 0.04);
    for (let i = 0; i < xfade; i++) {
      const a = i / xfade;
      out[i] = out[i]! * a + out[toneLen - xfade + i]! * (1 - a);
    }
  }

  cachedRoomBus = { ctx, input, roomToneBuffer };
  return cachedRoomBus;
}

function makeSceneCacheKey(group: string, sceneId: string, turns: readonly SeamlessTurnSpec[]): string {
  return `${group}:${sceneId}:${turns.map((t) => `${t.id}:${t.side ?? 'c'}`).join(',')}`;
}

function evictOldest<K, V>(map: Map<K, V>, maxSize: number): void {
  while (map.size > maxSize) {
    const oldest = map.keys().next().value;
    if (oldest === undefined) break;
    map.delete(oldest);
  }
}

async function fetchRawSceneBuffers(
  group: string,
  sceneId: string,
  turns: readonly SeamlessTurnSpec[],
): Promise<Map<string, ArrayBuffer> | null> {
  if (typeof fetch !== 'function' || turns.length === 0) return null;

  const key = `${group}:${sceneId}`;
  const existing = rawScenePromises.get(key);
  if (existing) return existing;

  const job = (async (): Promise<Map<string, ArrayBuffer> | null> => {
    try {
      const bundleUrl = recordedSceneBundleUrl(group, sceneId);
      if (bundleUrl) {
        const res = await fetch(bundleUrl, { credentials: 'same-origin' });
        if (res.ok) {
          const packed = await res.arrayBuffer();
          const parsed = parsePackedSceneBundle(packed);
          if (parsed && turns.every((t) => parsed.has(t.id))) {
            return parsed;
          }
        }
      }

      // Public / free lesson / GitHub Pages (or fallback if bundle misses a turn):
      // fetch all turn MP3s in parallel straight from CDN / proxy.
      await loadRecordingGroup(group);
      const map = new Map<string, ArrayBuffer>();
      const results = await Promise.all(
        turns.map(async (turn) => {
          const clip = recordedClip(group, turn.id, normalizeSpokenText(turn.spokenText));
          if (!clip) return null;
          const res = await fetch(
            clip.url,
            clip.url.startsWith('/api/') ? { credentials: 'same-origin' } : undefined,
          );
          if (!res.ok) return null;
          const buf = await res.arrayBuffer();
          return [turn.id, buf] as const;
        }),
      );
      for (const pair of results) {
        if (!pair) return null;
        map.set(pair[0], pair[1]);
      }
      return map;
    } catch {
      return null;
    }
  })().then((result) => {
    if (!result) rawScenePromises.delete(key);
    return result;
  });

  rawScenePromises.set(key, job);
  evictOldest(rawScenePromises, MAX_RAW_BUNDLES);
  return job;
}

/**
 * Quietly warms the network cache for an entire conversation scene WITHOUT creating
 * an AudioContext before a user gesture. On Vercel protected mode this is 1 HTTP request.
 */
export function preloadSeamlessScene(
  sceneId: string,
  group: string | null,
  turns: readonly SeamlessTurnSpec[],
): void {
  if (!group || !sceneId || turns.length === 0 || typeof window === 'undefined') return;
  void fetchRawSceneBuffers(group, sceneId, turns).catch(() => {});
}

function resampleMonoLinear(src: Float32Array, fromRate: number, toRate: number): Float32Array {
  if (fromRate === toRate || src.length === 0) return src;
  const outLen = Math.max(1, Math.round((src.length * toRate) / fromRate));
  const out = new Float32Array(outLen);
  const ratio = fromRate / toRate;
  for (let i = 0; i < outLen; i++) {
    const pos = i * ratio;
    const i0 = Math.floor(pos);
    const i1 = Math.min(src.length - 1, i0 + 1);
    const frac = pos - i0;
    out[i] = src[i0]! * (1 - frac) + src[i1]! * frac;
  }
  return out;
}

async function ensureStitchedScene(
  ctx: AudioContext,
  sceneId: string,
  group: string,
  turns: readonly SeamlessTurnSpec[],
): Promise<StitchedSceneAsset | null> {
  const sceneKey = makeSceneCacheKey(group, sceneId, turns);
  const cached = stitchedSceneCache.get(sceneKey);
  if (cached && cached.masterBuffer.sampleRate === ctx.sampleRate) {
    return cached;
  }

  const inflight = stitchedScenePending.get(sceneKey);
  if (inflight) return inflight;

  const job = (async (): Promise<StitchedSceneAsset | null> => {
    try {
      const [rawMap] = await Promise.all([
        fetchRawSceneBuffers(group, sceneId, turns),
        loadRecordingGroup(group),
      ]);
      if (!rawMap) return null;

      // Decode all turn MP3s in parallel (~10-18ms total in C++ audio decoder threads)
      const decoded = await Promise.all(
        turns.map(async (turn) => {
          const raw = rawMap.get(turn.id);
          if (!raw) return null;
          // Clone ArrayBuffer so cached raw bytes stay intact if AudioContext ever resets.
          const audioBuf = await ctx.decodeAudioData(raw.slice(0));
          const clip = recordedClip(group, turn.id, normalizeSpokenText(turn.spokenText));
          if (clip?.url) {
            registerDecodedEnvelopeFromBuffer(clip.url, audioBuf);
          }
          return { turn, audioBuf, url: clip?.url ?? '' };
        }),
      );
      if (decoded.some((d) => !d)) return null;

      const targetRate = ctx.sampleRate;
      const stitchInputs: StitchTurnInput[] = [];
      const turnUrls = new Map<string, string>();
      for (const item of decoded) {
        const d = item!;
        const rawPcm = d.audioBuf.getChannelData(0);
        const pcm =
          d.audioBuf.sampleRate === targetRate
            ? rawPcm
            : resampleMonoLinear(rawPcm, d.audioBuf.sampleRate, targetRate);
        stitchInputs.push({
          id: d.turn.id,
          spokenText: d.turn.spokenText,
          side: d.turn.side,
          pcm,
          sourceDurationSec: d.audioBuf.duration,
        });
        if (d.url) turnUrls.set(d.turn.id, d.url);
      }

      const stitched = stitchSceneSamples(stitchInputs, targetRate);
      const masterBuffer = ctx.createBuffer(2, stitched.left.length, targetRate);
      masterBuffer.getChannelData(0).set(stitched.left);
      masterBuffer.getChannelData(1).set(stitched.right);

      const asset: StitchedSceneAsset = {
        sceneKey,
        masterBuffer,
        segments: stitched.segments,
        totalDurationSec: stitched.totalDurationSec,
        turnUrls,
      };
      stitchedSceneCache.set(sceneKey, asset);
      evictOldest(stitchedSceneCache, MAX_STITCHED_SCENES);
      return asset;
    } catch {
      return null;
    } finally {
      stitchedScenePending.delete(sceneKey);
    }
  })();

  stitchedScenePending.set(sceneKey, job);
  return job;
}

// Active continuous playback handle
interface ActiveSeamlessPlayback {
  sessionId: number;
  ctx: AudioContext;
  asset: StitchedSceneAsset;
  source: AudioBufferSourceNode;
  sourceGain: GainNode;
  roomToneSource: AudioBufferSourceNode | null;
  roomToneGain: GainNode | null;
  startedAtCtxSec: number;
  startOffsetMasterSec: number;
  endMasterSec: number;
  singleTurnIndex: number | null;
  rafId: number | null;
  lastTurnIndex: number;
  lastSpeaking: boolean;
  ended: boolean;
  onCancel?: () => void;
}

let activePlayback: ActiveSeamlessPlayback | null = null;
let sessionCounter = 0;

function computeCurrentMasterTime(pb: ActiveSeamlessPlayback): number {
  const elapsed = Math.max(0, pb.ctx.currentTime - pb.startedAtCtxSec);
  return Math.min(pb.endMasterSec, pb.startOffsetMasterSec + elapsed);
}

function teardownPlayback(pb: ActiveSeamlessPlayback, notifyCancel: boolean): void {
  if (pb.ended) return;
  pb.ended = true;

  if (pb.rafId !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(pb.rafId);
    pb.rafId = null;
  }

  const now = pb.ctx.currentTime;
  try {
    // 18ms click-free fade-out on pause/stop
    pb.sourceGain.gain.cancelScheduledValues(now);
    pb.sourceGain.gain.setValueAtTime(Math.max(0.0001, pb.sourceGain.gain.value), now);
    pb.sourceGain.gain.linearRampToValueAtTime(0.0001, now + 0.018);
    pb.source.onended = null;
    pb.source.stop(now + 0.022);
  } catch {
    try { pb.source.stop(); } catch { /* already stopped */ }
  }

  if (pb.roomToneSource && pb.roomToneGain) {
    try {
      pb.roomToneGain.gain.cancelScheduledValues(now);
      pb.roomToneGain.gain.setValueAtTime(Math.max(0.0001, pb.roomToneGain.gain.value), now);
      pb.roomToneGain.gain.linearRampToValueAtTime(0.0001, now + 0.06);
      pb.roomToneSource.stop(now + 0.07);
    } catch {
      try { pb.roomToneSource.stop(); } catch { /* already stopped */ }
    }
  }

  if (activePlayback === pb) {
    activePlayback = null;
    registerExternalSpeechClock(null);
  }

  if (notifyCancel) {
    pb.onCancel?.();
  }
}

export function stopSeamlessScene(): void {
  sessionCounter += 1;
  if (activePlayback) {
    teardownPlayback(activePlayback, false);
  }
}

export function getSeamlessMasterPosition(sceneId: string, group: string | null, turns: readonly SeamlessTurnSpec[]): number {
  if (!activePlayback || !group) return 0;
  const key = makeSceneCacheKey(group, sceneId, turns);
  if (activePlayback.asset.sceneKey !== key) return 0;
  return computeCurrentMasterTime(activePlayback);
}

export function getSeamlessTurnStartSec(
  sceneId: string,
  group: string | null,
  turns: readonly SeamlessTurnSpec[],
  turnIndex: number,
): number {
  if (!group) return 0;
  const asset = stitchedSceneCache.get(makeSceneCacheKey(group, sceneId, turns));
  return asset?.segments[turnIndex]?.masterStartSec ?? 0;
}

function attachClockForPlayback(pb: ActiveSeamlessPlayback): void {
  registerExternalSpeechClock({
    getSync: (includeEnergy: boolean): LiveSpeechSyncSnapshot | null => {
      if (activePlayback !== pb || pb.ended) return null;
      const masterTime = computeCurrentMasterTime(pb);
      const match = resolveMasterClockTurn(pb.asset.segments, masterTime);
      if (!match) return null;

      if (match.activeSpeaking && includeEnergy) {
        const url = pb.asset.turnUrls.get(match.turnId);
        const env = sampleDecodedEnvelopeAt(url, match.sourceTimeSec);
        if (env) {
          return {
            isSpeaking: true,
            progress: match.turnProgress,
            speechProgress: env.speechProgress,
            energy: env.energy,
            consonantDip: env.consonantDip,
            fricative: env.fricative,
            recordingId: match.turnId,
            currentTimeSec: match.sourceTimeSec,
            playbackRate: 1,
          };
        }
      }

      return {
        isSpeaking: match.activeSpeaking,
        progress: match.turnProgress,
        speechProgress: match.turnProgress,
        energy: null,
        recordingId: match.turnId,
        currentTimeSec: match.sourceTimeSec,
        playbackRate: 1,
      };
    },
    stop: () => {
      // Called externally by stopSpeech() when another player takes over the audio channel.
      if (activePlayback === pb) {
        sessionCounter += 1;
        teardownPlayback(pb, true);
      }
    },
    getPosition: (recordingId: string): number => {
      if (activePlayback !== pb || pb.ended) return 0;
      const masterTime = computeCurrentMasterTime(pb);
      const match = resolveMasterClockTurn(pb.asset.segments, masterTime);
      return match?.turnId === recordingId ? match.sourceTimeSec : 0;
    },
  });
}

async function startStitchedRange(
  sceneId: string,
  group: string,
  turns: readonly SeamlessTurnSpec[],
  options: {
    startOffsetMasterSec?: number;
    startTurnIndex?: number;
    singleTurnIndex?: number;
    callbacks: SeamlessPlaybackCallbacks;
  },
): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  const ctx = getSharedSceneAudioContext();
  if (!ctx) return false;

  // Claim the shared speech channel cleanly before starting
  sessionCounter += 1;
  const mySession = sessionCounter;
  if (activePlayback) {
    teardownPlayback(activePlayback, false);
  }
  stopSpeech();

  try {
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
  } catch {
    return false;
  }
  if (sessionCounter !== mySession) return true;

  const asset = await ensureStitchedScene(ctx, sceneId, group, turns);
  if (!asset || sessionCounter !== mySession) {
    return sessionCounter !== mySession;
  }

  options.callbacks.onReady?.(asset.segments, asset.totalDurationSec);

  const singleIdx = options.singleTurnIndex;
  let startSec = Math.max(0, options.startOffsetMasterSec ?? 0);
  if (
    singleIdx === undefined &&
    startSec <= 0 &&
    typeof options.startTurnIndex === 'number' &&
    options.startTurnIndex > 0
  ) {
    startSec = asset.segments[options.startTurnIndex]?.masterStartSec ?? 0;
  }
  let playDuration = asset.totalDurationSec - startSec;
  let endMasterSec = asset.totalDurationSec;

  if (typeof singleIdx === 'number') {
    const seg = asset.segments[singleIdx];
    if (!seg) return false;
    startSec = seg.masterStartSec;
    // Include 60ms trailing decay room for crisp single-turn finish
    playDuration = Math.min(asset.totalDurationSec - startSec, seg.durationSec + 0.06);
    endMasterSec = startSec + seg.durationSec;
  } else if (playDuration <= 0.05) {
    startSec = 0;
    playDuration = asset.totalDurationSec;
    endMasterSec = asset.totalDurationSec;
  }

  const bus = ensureRoomGlueBus(ctx);
  const source = ctx.createBufferSource();
  source.buffer = asset.masterBuffer;

  const sourceGain = ctx.createGain();
  const now = ctx.currentTime + 0.008; // tiny 8ms lookahead for glitch-free hardware sync
  sourceGain.gain.setValueAtTime(0.0001, now);
  sourceGain.gain.linearRampToValueAtTime(1.0, now + 0.012);

  source.connect(sourceGain);
  sourceGain.connect(bus.input);

  // When playing a full continuous conversation with Ambience OFF, add an ultra-subtle
  // continuous room-air floor (-58 dB) so the space between speakers never drops to digital zero.
  let roomToneSource: AudioBufferSourceNode | null = null;
  let roomToneGain: GainNode | null = null;
  if (singleIdx === undefined && !getSceneAmbienceEnabled()) {
    try {
      roomToneSource = ctx.createBufferSource();
      roomToneSource.buffer = bus.roomToneBuffer;
      roomToneSource.loop = true;
      roomToneGain = ctx.createGain();
      roomToneGain.gain.setValueAtTime(0.0001, now);
      roomToneGain.gain.linearRampToValueAtTime(0.06, now + 0.08);
      roomToneSource.connect(roomToneGain);
      roomToneGain.connect(ctx.destination);
      roomToneSource.start(now);
    } catch {
      roomToneSource = null;
      roomToneGain = null;
    }
  }

  const initialMatch = resolveMasterClockTurn(asset.segments, startSec);
  const pb: ActiveSeamlessPlayback = {
    sessionId: mySession,
    ctx,
    asset,
    source,
    sourceGain,
    roomToneSource,
    roomToneGain,
    startedAtCtxSec: now,
    startOffsetMasterSec: startSec,
    endMasterSec,
    singleTurnIndex: singleIdx ?? null,
    rafId: null,
    lastTurnIndex: initialMatch?.turnIndex ?? 0,
    lastSpeaking: false,
    ended: false,
    onCancel: options.callbacks.onCancel,
  };

  activePlayback = pb;
  attachClockForPlayback(pb);

  options.callbacks.onTurnChange?.(pb.lastTurnIndex);
  pb.lastSpeaking = true;
  options.callbacks.onSpeakingChange?.(true);

  const tick = () => {
    if (activePlayback !== pb || pb.ended) return;
    const masterTime = computeCurrentMasterTime(pb);
    const match = resolveMasterClockTurn(asset.segments, masterTime);
    if (match) {
      if (pb.singleTurnIndex === null && match.turnIndex !== pb.lastTurnIndex) {
        pb.lastTurnIndex = match.turnIndex;
        options.callbacks.onTurnChange?.(match.turnIndex);
      }
      if (match.activeSpeaking !== pb.lastSpeaking) {
        pb.lastSpeaking = match.activeSpeaking;
        options.callbacks.onSpeakingChange?.(match.activeSpeaking);
      }
      options.callbacks.onProgress?.(
        masterTime,
        asset.totalDurationSec,
        match.turnIndex,
        match.turnProgress,
      );
    }
    pb.rafId = window.requestAnimationFrame(tick);
  };

  source.onended = () => {
    if (activePlayback !== pb || pb.ended) return;
    teardownPlayback(pb, false);
    options.callbacks.onSpeakingChange?.(false);
    options.callbacks.onComplete?.();
  };

  try {
    source.start(now, startSec, playDuration);
    pb.rafId = window.requestAnimationFrame(tick);
    return true;
  } catch {
    teardownPlayback(pb, false);
    return false;
  }
}

/**
 * Plays an entire conversation as ONE seamless, continuous stitched Web Audio stream.
 * Returns false if Web Audio or any clip is unavailable so callers can fall back cleanly.
 */
export function playSeamlessScene(
  sceneId: string,
  group: string,
  turns: readonly SeamlessTurnSpec[],
  startOffsetMasterSec: number,
  callbacks: SeamlessPlaybackCallbacks,
  startTurnIndex = 0,
): Promise<boolean> {
  return startStitchedRange(sceneId, group, turns, {
    startOffsetMasterSec,
    startTurnIndex,
    callbacks,
  });
}

/**
 * Plays a single turn instantaneously from the pre-stitched scene buffer with zero
 * network/HTMLAudioElement warm-up latency.
 */
export function playSeamlessSingleTurn(
  sceneId: string,
  group: string,
  turns: readonly SeamlessTurnSpec[],
  turnIndex: number,
  callbacks: SeamlessPlaybackCallbacks,
): Promise<boolean> {
  return startStitchedRange(sceneId, group, turns, {
    singleTurnIndex: turnIndex,
    callbacks,
  });
}
