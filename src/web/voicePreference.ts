import { useCallback, useSyncExternalStore } from 'react';
import { learnerStorage } from './account/learnerStorage.js';

export type VoiceGender = 'female' | 'male';

const PREFS_STORAGE_KEY = 'artico.preferences.v1';
const PREFS_EVENT = 'artico:preferences-change';

function isVoiceGender(value: unknown): value is VoiceGender {
  return value === 'female' || value === 'male';
}

export function oppositeVoiceGender(gender: VoiceGender): VoiceGender {
  return gender === 'male' ? 'female' : 'male';
}

// A learner can choose their voice before any lesson has mounted. Keep a
// tab-local override only if writing the shared Account preferences failed.
let sessionVoice: VoiceGender | undefined;
function rememberSessionVoice(event: Event) {
  const detail = (event as CustomEvent).detail;
  if (!isVoiceGender(detail?.voiceGender)) return;
  sessionVoice = detail.persistent === false ? detail.voiceGender : undefined;
}
function resetSessionVoice(event: StorageEvent) {
  if (event.key === PREFS_STORAGE_KEY || event.key === null) sessionVoice = undefined;
}

if (typeof window !== 'undefined') {
  window.addEventListener?.(PREFS_EVENT, rememberSessionVoice);
  window.addEventListener?.('storage', resetSessionVoice);
  import.meta.hot?.dispose(() => {
    window.removeEventListener?.(PREFS_EVENT, rememberSessionVoice);
    window.removeEventListener?.('storage', resetSessionVoice);
  });
}

export function getLearnerVoiceGender(): VoiceGender {
  if (typeof window === 'undefined') return 'female';
  if (sessionVoice) return sessionVoice;
  try {
    const raw = learnerStorage(window.localStorage).getItem(PREFS_STORAGE_KEY);
    if (!raw) return 'female';
    const parsed = JSON.parse(raw) as { voiceGender?: unknown };
    return isVoiceGender(parsed?.voiceGender) ? parsed.voiceGender : 'female';
  } catch {
    return 'female';
  }
}

export function setLearnerVoiceGender(gender: VoiceGender): void {
  if (typeof window === 'undefined' || !isVoiceGender(gender)) return;
  let persistent = false;
  try {
    const store = learnerStorage(window.localStorage);
    const raw = store.getItem(PREFS_STORAGE_KEY);
    const prev = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    if (prev.voiceGender === gender && !sessionVoice) return;
    store.setItem(
      PREFS_STORAGE_KEY,
      JSON.stringify({ ...prev, voiceGender: gender })
    );
    persistent = true;
  } catch {
    // The same preference remains available until this tab closes.
  }
  window.dispatchEvent(new CustomEvent(PREFS_EVENT, { detail: { voiceGender: gender, persistent } }));
}

export function resolveRoleVoiceGender(
  role: 'you' | 'partner',
  learnerGender: VoiceGender = getLearnerVoiceGender()
): VoiceGender {
  return role === 'you' ? learnerGender : oppositeVoiceGender(learnerGender);
}

function subscribeVoicePreference(listener: () => void): () => void {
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

export function useLearnerVoiceGender(): [VoiceGender, (next: VoiceGender) => void] {
  const gender = useSyncExternalStore(
    subscribeVoicePreference,
    getLearnerVoiceGender,
    () => 'female' as VoiceGender
  );
  const update = useCallback((next: VoiceGender) => {
    setLearnerVoiceGender(next);
  }, []);
  return [gender, update];
}
