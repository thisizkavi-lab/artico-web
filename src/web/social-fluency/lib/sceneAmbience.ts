import { useCallback, useSyncExternalStore } from 'react';

const PREFS_STORAGE_KEY = 'artico.preferences.v1';
const PREFS_EVENT = 'artico:preferences-change';

const FADE_IN_SECONDS = 0.4;
const FADE_OUT_SECONDS = 0.6;
// Ambient MP3 beds are pre-mastered at -28 dB relative to -16 LUFS speech.
const TARGET_GAIN = 1.0;

interface ActiveBed {
  url: string;
  source: AudioBufferSourceNode;
  gain: GainNode;
  fadingOut: boolean;
  stopTimer: number | null;
}

let audioCtx: AudioContext | null = null;
let desiredUrl: string | null = null;
let activeBed: ActiveBed | null = null;
let requestToken = 0;

const rawFetchCache = new Map<string, Promise<ArrayBuffer | null>>();
const decodedBufferCache = new Map<string, Promise<AudioBuffer | null>>();

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (audioCtx) return audioCtx;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    audioCtx = new Ctor();
    return audioCtx;
  } catch {
    return null;
  }
}

/**
 * Shared singleton Web Audio context used by both continuous scene ambience
 * and the seamless stitched conversation engine so both run on one hardware clock.
 */
export function getSharedSceneAudioContext(): AudioContext | null {
  return getAudioContext();
}

export function getSceneAmbienceEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return true;
    const parsed = JSON.parse(raw) as { sceneAmbience?: unknown };
    return parsed?.sceneAmbience !== false;
  } catch {
    return true;
  }
}

function subscribeSceneAmbience(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === PREFS_STORAGE_KEY || event.key === null) listener();
  };
  const onCustom = () => listener();
  window.addEventListener('storage', onStorage);
  window.addEventListener(PREFS_EVENT, onCustom);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(PREFS_EVENT, onCustom);
  };
}

function fetchRawAudio(url: string): Promise<ArrayBuffer | null> {
  const existing = rawFetchCache.get(url);
  if (existing) return existing;

  const pending = fetch(url)
    .then(async (res) => (res.ok ? await res.arrayBuffer() : null))
    .catch(() => null);

  rawFetchCache.set(url, pending);
  return pending;
}

function decodeAmbienceBuffer(
  ctx: AudioContext,
  url: string
): Promise<AudioBuffer | null> {
  const existing = decodedBufferCache.get(url);
  if (existing) return existing;

  const pending = fetchRawAudio(url)
    .then(async (raw) => {
      if (!raw) return null;
      // Copy buffer so decodeAudioData can safely detach its ArrayBuffer.
      return await ctx.decodeAudioData(raw.slice(0));
    })
    .catch(() => null);

  decodedBufferCache.set(url, pending);
  return pending;
}

function disposeBed(bed: ActiveBed): void {
  if (bed.stopTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(bed.stopTimer);
    bed.stopTimer = null;
  }
  try {
    bed.source.stop();
  } catch {
    /* already stopped */
  }
  try {
    bed.source.disconnect();
  } catch {
    /* already disconnected */
  }
  try {
    bed.gain.disconnect();
  } catch {
    /* already disconnected */
  }
}

function fadeOutBed(bed: ActiveBed): void {
  if (bed.fadingOut) return;
  bed.fadingOut = true;
  if (bed.stopTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(bed.stopTimer);
    bed.stopTimer = null;
  }

  const ctx = audioCtx;
  if (!ctx || ctx.state === 'closed') {
    disposeBed(bed);
    return;
  }

  try {
    const now = ctx.currentTime;
    const currentGain = Math.max(0.0001, bed.gain.gain.value);
    bed.gain.gain.cancelScheduledValues(now);
    bed.gain.gain.setValueAtTime(currentGain, now);
    bed.gain.gain.linearRampToValueAtTime(0.0001, now + FADE_OUT_SECONDS);
  } catch {
    disposeBed(bed);
    return;
  }

  if (typeof window !== 'undefined') {
    bed.stopTimer = window.setTimeout(() => {
      bed.stopTimer = null;
      disposeBed(bed);
    }, Math.round(FADE_OUT_SECONDS * 1000) + 50);
  } else {
    disposeBed(bed);
  }
}

/**
 * Warms the HTTP cache for an ambient bed without creating an AudioContext
 * before a user gesture.
 */
export function preloadSceneAmbience(url: string | null | undefined): void {
  if (!url || typeof window === 'undefined' || !getSceneAmbienceEnabled()) return;
  void fetchRawAudio(url);
}

/**
 * Starts (or continues seamlessly) the looping Web Audio ambient bed for an
 * active conversation scene. Calling this again with the same URL while active
 * is a no-op so playback stays continuous across inter-turn gaps.
 */
export function startSceneAmbience(url: string | null | undefined): void {
  if (!url) {
    stopSceneAmbience();
    return;
  }

  desiredUrl = url;

  if (!getSceneAmbienceEnabled()) {
    if (activeBed) {
      const prev = activeBed;
      activeBed = null;
      fadeOutBed(prev);
    }
    return;
  }

  // Already playing this exact scene bed: keep it continuous across turn gaps.
  if (activeBed && activeBed.url === url) {
    if (!activeBed.fadingOut) return;
    // Reverse an in-flight fade-out smoothly back to unity gain.
    const ctx = getAudioContext();
    if (ctx) {
      if (activeBed.stopTimer !== null && typeof window !== 'undefined') {
        window.clearTimeout(activeBed.stopTimer);
        activeBed.stopTimer = null;
      }
      activeBed.fadingOut = false;
      const now = ctx.currentTime;
      const currentGain = Math.max(0.0001, activeBed.gain.gain.value);
      activeBed.gain.gain.cancelScheduledValues(now);
      activeBed.gain.gain.setValueAtTime(currentGain, now);
      activeBed.gain.gain.linearRampToValueAtTime(TARGET_GAIN, now + FADE_IN_SECONDS);
      return;
    }
  }

  if (activeBed && activeBed.url !== url) {
    const prev = activeBed;
    activeBed = null;
    fadeOutBed(prev);
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  const token = ++requestToken;

  const begin = async () => {
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
    } catch {
      return;
    }

    const buffer = await decodeAmbienceBuffer(ctx, url);
    if (!buffer) return;
    if (requestToken !== token || desiredUrl !== url || !getSceneAmbienceEnabled()) {
      return;
    }

    if (activeBed) {
      const prev = activeBed;
      activeBed = null;
      fadeOutBed(prev);
    }

    try {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const gain = ctx.createGain();
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(TARGET_GAIN, now + FADE_IN_SECONDS);

      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(now);

      activeBed = {
        url,
        source,
        gain,
        fadingOut: false,
        stopTimer: null,
      };
    } catch {
      /* ignore Web Audio start failures */
    }
  };

  void begin();
}

/**
 * Fades out the currently playing ambient bed over 600ms and clears the active
 * scene request.
 */
export function stopSceneAmbience(): void {
  desiredUrl = null;
  requestToken += 1;
  if (!activeBed) return;
  const prev = activeBed;
  activeBed = null;
  fadeOutBed(prev);
}

export function setSceneAmbienceEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    const prev = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    if ((prev.sceneAmbience !== false) !== enabled) {
      window.localStorage.setItem(
        PREFS_STORAGE_KEY,
        JSON.stringify({ ...prev, sceneAmbience: enabled })
      );
    }
  } catch {
    /* ignore storage quota failures */
  }

  if (!enabled) {
    requestToken += 1;
    if (activeBed) {
      const prev = activeBed;
      activeBed = null;
      fadeOutBed(prev);
    }
  } else if (desiredUrl) {
    startSceneAmbience(desiredUrl);
  }

  window.dispatchEvent(new CustomEvent(PREFS_EVENT, { detail: { sceneAmbience: enabled } }));
}

export function useSceneAmbienceEnabled(): [boolean, (next: boolean) => void] {
  const enabled = useSyncExternalStore(
    subscribeSceneAmbience,
    getSceneAmbienceEnabled,
    () => true
  );
  const update = useCallback((next: boolean) => {
    setSceneAmbienceEnabled(next);
  }, []);
  return [enabled, update];
}
