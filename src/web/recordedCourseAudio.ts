import type { VoiceGender } from './voicePreference';
import {
  getProtoRecordedClip,
  isPragmaticProtoEnabled,
  loadPragmaticProtoAudio,
} from './social-fluency/lib/pragmaticPrototype';
import { isProtectedMode, isPublicAudioGroup } from './account/accessPolicy.js';

type ClipEntry = [transcript: string, asset: string, seconds: number];

export interface SceneEntry {
  id?: string;
  ambienceId?: string;
  [key: string]: unknown;
}

interface RecordingGroup {
  schema: 1;
  complete: boolean;
  clips: Record<string, ClipEntry>;
  scenes?: Record<string, SceneEntry>;
}

export interface RecordedClip {
  url: string;
  seconds: number;
  fallbackUrl?: string;
}

const SAFE_AMBIENCE_ID = /^[a-z0-9][a-z0-9_-]{0,63}$/;

const base = `${import.meta.env?.BASE_URL ?? '/'}audio/artico-course/v1/`;
const groups = new Map<string, RecordingGroup>();
const loadingGroups = new Map<string, Promise<RecordingGroup | null>>();

export function vocabularyRecordingGroup(topic: number): string {
  return `vocab-${String(topic).padStart(2, '0')}`;
}

export function socialRecordingGroup(lesson: number): string {
  return `lesson-${String(lesson).padStart(3, '0')}`;
}

export function groupForSocialRecording(recordingId: string): string | null {
  const match = /^(?:practice-|quiz-)?l(\d+)-/.exec(recordingId);
  return match ? socialRecordingGroup(Number(match[1])) : null;
}

export function loadRecordingGroup(group: string): Promise<RecordingGroup | null> {
  if (isPragmaticProtoEnabled()) {
    void loadPragmaticProtoAudio();
  }
  const current = groups.get(group);
  if (current?.complete) return Promise.resolve(current);
  const pending = loadingGroups.get(group);
  if (pending) return pending;

  const isPrivateGroup = isProtectedMode() && !isPublicAudioGroup(group);
  const indexUrl = isPrivateGroup
    ? `/api/artico/content/audio-index/${encodeURIComponent(group)}`
    : `${base}index/${group}.json`;

  const request = fetch(indexUrl, isPrivateGroup ? { credentials: 'same-origin' } : undefined)
    .then(async (response) => response.ok ? await response.json() : null)
    .then((value: RecordingGroup | null) => {
      if (value?.schema === 1 && value.clips && typeof value.clips === 'object') {
        groups.set(group, value);
        return value;
      }
      return current ?? null;
    })
    .catch(() => current ?? null)
    .finally(() => loadingGroups.delete(group));
  loadingGroups.set(group, request);
  return request;
}

export function isRecordingGroupComplete(group: string): boolean {
  return groups.get(group)?.complete === true;
}

export function recordedClip(
  group: string,
  key: string,
  transcript?: string,
  voiceGender?: VoiceGender
): RecordedClip | null {
  const protoOverride = getProtoRecordedClip(key, transcript);
  if (protoOverride) return protoOverride;
  const clips = groups.get(group)?.clips;
  if (!clips) return null;

  const isPrivateGroup = isProtectedMode() && !isPublicAudioGroup(group);
  const clipUrl = (asset: string) =>
    isPrivateGroup ? `/api/artico/media/clip/${encodeURIComponent(group)}/${asset}` : base + asset;

  const lookup = (clipKey: string): RecordedClip | null => {
    const entry = clips[clipKey];
    if (!Array.isArray(entry) || (transcript !== undefined && transcript !== entry[0])) return null;
    const [, asset, seconds] = entry;
    if (typeof asset !== 'string' || !Number.isFinite(seconds) || seconds <= 0) return null;
    if (!/^clips\/[a-f0-9]{2}\/[a-f0-9]{24}-[a-f0-9]{12}\.mp3$/.test(asset)) return null;
    return { url: clipUrl(asset), seconds };
  };

  const original = lookup(key);
  // Only teaching clips have variants. Timed conversations and emails retain
  // their cast recordings even if a preference is accidentally passed in.
  if (!voiceGender || /^l\d+-c\d+-/.test(key)) return original;
  // Vocabulary callers use the word as the key and do not pass a transcript.
  // A mislabelled variant must never substitute a different word or sentence.
  if (transcript === undefined && (!original || clips[key]?.[0] !== clips[`${key}__${voiceGender}`]?.[0])) {
    return original;
  }
  const selected = lookup(`${key}__${voiceGender}`);
  if (!selected) return original;
  return original && selected.url !== original.url
    ? { ...selected, fallbackUrl: original.url }
    : selected;
}

export function recordedSceneAmbienceId(group: string, sceneId: string): string | null {
  const raw = groups.get(group)?.scenes?.[sceneId]?.ambienceId;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return SAFE_AMBIENCE_ID.test(trimmed) ? trimmed : null;
}

export function recordedSceneAmbienceUrl(group: string, sceneId: string): string | null {
  const ambienceId = recordedSceneAmbienceId(group, sceneId);
  return ambienceId ? `${base}ambience/${ambienceId}.mp3` : null;
}

/**
 * Returns the one-shot binary scene-audio bundle endpoint for protected Vercel
 * lessons so all turns of a conversation download in a single entitlement check.
 * Returns null for public/static groups where clips load directly from the CDN.
 */
export function recordedSceneBundleUrl(group: string, sceneId: string): string | null {
  if (!isProtectedMode() || isPublicAudioGroup(group)) return null;
  if (!/^lesson-\d{3}$/.test(group) || !/^l\d+-conv-\d+$/.test(sceneId)) return null;
  return `/api/artico/media/scene/${encodeURIComponent(group)}/${encodeURIComponent(sceneId)}`;
}
