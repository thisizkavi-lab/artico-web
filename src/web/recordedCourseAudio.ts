type ClipEntry = [transcript: string, asset: string, seconds: number];

interface RecordingGroup {
  schema: 1;
  complete: boolean;
  clips: Record<string, ClipEntry>;
  scenes?: Record<string, { ambienceId?: string }>;
}

export interface RecordedClip {
  url: string;
  seconds: number;
}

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
  const current = groups.get(group);
  if (current?.complete) return Promise.resolve(current);
  const pending = loadingGroups.get(group);
  if (pending) return pending;

  const request = fetch(`${base}index/${group}.json`)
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

export function recordedClip(group: string, key: string, transcript?: string): RecordedClip | null {
  const entry = groups.get(group)?.clips[key];
  if (!Array.isArray(entry) || (transcript !== undefined && transcript !== entry[0])) return null;
  const [, asset, seconds] = entry;
  if (!/^clips\/[a-f0-9]{2}\/[a-f0-9]{24}-[a-f0-9]{12}\.mp3$/.test(asset)) return null;
  return { url: base + asset, seconds };
}

const SAFE_AMBIENCE_ID = /^[a-z0-9][a-z0-9_-]{0,63}$/;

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
