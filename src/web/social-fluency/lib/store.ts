import { useMemo, useSyncExternalStore } from 'react';
import { TOTAL_LESSONS, type PhraseRating, type SupportLang } from '../types/course';
import { isSupportLang } from './i18n';
import { learnerStorage } from '../../account/learnerStorage';

export const STORAGE_KEY = 'artico-web-en:v5';
const LEGACY_V3_STORAGE_KEY = 'artico-web-en:v3';
const LEGACY_STORAGE_KEY = 'artico-web-en:v2';

export interface LearnerStoreState {
  supportLang: SupportLang;
  visitedLessons: number[];
  practicedLessons: number[];
  lastLesson: number | null;
  savedPhraseIds: string[];
  phraseRatings: Record<string, PhraseRating>;
  practiceSelectedByLesson: Record<number, string[]>;
}

export interface LearnerStoreActions {
  setSupportLang: (lang: SupportLang) => void;
  markVisited: (lessonNumber: number) => void;
  markLessonVisited: (lessonNumber: number) => void;
  markPracticed: (lessonNumber: number) => void;
  markLessonPracticed: (lessonNumber: number) => void;
  setLastLesson: (lessonNumber: number) => void;
  setPhraseRating: (phraseId: string, rating: PhraseRating | null) => void;
  ratePhrase: (phraseId: string, rating: PhraseRating | null) => void;
  toggleSavedPhrase: (phraseId: string) => void;
  isPhraseSaved: (phraseId: string) => boolean;
  getPracticeSelected: (lessonNumber: number, starterIds?: string[]) => string[];
  setPracticeSelected: (lessonNumber: number, phraseIds: string[]) => void;
  setLessonSelectedIds: (lessonNumber: number, phraseIds: string[]) => void;
}

export type LearnerStoreHook = LearnerStoreState &
  LearnerStoreActions & {
    store: LearnerStoreState;
    state: LearnerStoreState;
    actions: LearnerStoreActions;
  };

const DEFAULT_STATE: LearnerStoreState = {
  supportLang: 'en',
  visitedLessons: [],
  practicedLessons: [],
  lastLesson: null,
  savedPhraseIds: [],
  phraseRatings: {},
  practiceSelectedByLesson: {},
};

function sanitizeLessonNumbers(raw: unknown): number[] {
  if (!Array.isArray(raw)) return [];
  const unique = new Set<number>();
  for (const item of raw) {
    if (
      typeof item === 'number' &&
      Number.isInteger(item) &&
      item >= 1 &&
      item <= TOTAL_LESSONS
    ) {
      unique.add(item);
    }
  }
  return Array.from(unique).sort((a, b) => a - b);
}

function sanitizeStringArray(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (typeof item === 'string' && item.trim().length > 0 && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

function isPhraseRating(val: unknown): val is PhraseRating {
  return val === 'needs-work' || val === 'practicing' || val === 'comfortable';
}

function sanitizeRatings(raw: unknown): Record<string, PhraseRating> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, PhraseRating> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (k && isPhraseRating(v)) {
      out[k] = v;
    }
  }
  return out;
}

function sanitizeSelectedByLesson(raw: unknown): Record<number, string[]> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<number, string[]> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const num = Number.parseInt(k, 10);
    if (Number.isInteger(num) && num >= 1 && num <= TOTAL_LESSONS && Array.isArray(v)) {
      out[num] = sanitizeStringArray(v);
    }
  }
  return out;
}

export function loadLearnerState(): LearnerStoreState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const store = learnerStorage(window.localStorage);
    const v5Raw = store.getItem(STORAGE_KEY);
    if (!v5Raw) {
      const legacyRaw =
        store.getItem(LEGACY_V3_STORAGE_KEY) ??
        store.getItem(LEGACY_STORAGE_KEY);
      if (!legacyRaw) return DEFAULT_STATE;
      const legacyParsed = JSON.parse(legacyRaw) as Partial<LearnerStoreState>;
      return {
        ...DEFAULT_STATE,
        supportLang: isSupportLang(legacyParsed.supportLang)
          ? legacyParsed.supportLang
          : 'en',
      };
    }

    const parsed = JSON.parse(v5Raw) as Partial<LearnerStoreState>;
    const supportLang = isSupportLang(parsed.supportLang) ? parsed.supportLang : 'en';
    const lastLesson =
      typeof parsed.lastLesson === 'number' &&
      Number.isInteger(parsed.lastLesson) &&
      parsed.lastLesson >= 1 &&
      parsed.lastLesson <= TOTAL_LESSONS
        ? parsed.lastLesson
        : null;

    return {
      supportLang,
      visitedLessons: sanitizeLessonNumbers(parsed.visitedLessons),
      practicedLessons: sanitizeLessonNumbers(parsed.practicedLessons),
      lastLesson,
      savedPhraseIds: sanitizeStringArray(parsed.savedPhraseIds),
      phraseRatings: sanitizeRatings(parsed.phraseRatings),
      practiceSelectedByLesson: sanitizeSelectedByLesson(parsed.practiceSelectedByLesson),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

let currentState: LearnerStoreState = loadLearnerState();
const listeners = new Set<() => void>();

export function reloadLearnerState(): void {
  currentState = loadLearnerState();
  listeners.forEach((listener) => listener());
}

function persistAndNotify(next: LearnerStoreState): void {
  currentState = next;
  if (typeof window !== 'undefined') {
    try {
      learnerStorage(window.localStorage).setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore storage quota errors */
    }
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): LearnerStoreState {
  return currentState;
}

export function setSupportLang(lang: SupportLang): void {
  if (!isSupportLang(lang) || currentState.supportLang === lang) return;
  persistAndNotify({
    ...currentState,
    supportLang: lang,
  });
}

export function markVisited(lessonNumber: number): void {
  if (!Number.isInteger(lessonNumber) || lessonNumber < 1 || lessonNumber > TOTAL_LESSONS) return;
  const alreadyVisited = currentState.visitedLessons.includes(lessonNumber);
  const sameLast = currentState.lastLesson === lessonNumber;
  if (alreadyVisited && sameLast) return;

  const visitedLessons = alreadyVisited
    ? currentState.visitedLessons
    : [...currentState.visitedLessons, lessonNumber].sort((a, b) => a - b);

  persistAndNotify({
    ...currentState,
    visitedLessons,
    lastLesson: lessonNumber,
  });
}

export function markPracticed(lessonNumber: number): void {
  if (!Number.isInteger(lessonNumber) || lessonNumber < 1 || lessonNumber > TOTAL_LESSONS) return;
  const hasPracticed = currentState.practicedLessons.includes(lessonNumber);
  const hasVisited = currentState.visitedLessons.includes(lessonNumber);
  const sameLast = currentState.lastLesson === lessonNumber;
  if (hasPracticed && hasVisited && sameLast) return;

  const practicedLessons = hasPracticed
    ? currentState.practicedLessons
    : [...currentState.practicedLessons, lessonNumber].sort((a, b) => a - b);
  const visitedLessons = hasVisited
    ? currentState.visitedLessons
    : [...currentState.visitedLessons, lessonNumber].sort((a, b) => a - b);

  persistAndNotify({
    ...currentState,
    visitedLessons,
    practicedLessons,
    lastLesson: lessonNumber,
  });
}

export function setLastLesson(lessonNumber: number): void {
  if (!Number.isInteger(lessonNumber) || lessonNumber < 1 || lessonNumber > TOTAL_LESSONS) return;
  if (currentState.lastLesson === lessonNumber) return;
  persistAndNotify({
    ...currentState,
    lastLesson: lessonNumber,
  });
}

export function setPhraseRating(phraseId: string, rating: PhraseRating | null): void {
  if (!phraseId) return;
  if (rating === null) {
    if (!(phraseId in currentState.phraseRatings)) return;
    const nextRatings = { ...currentState.phraseRatings };
    delete nextRatings[phraseId];
    persistAndNotify({
      ...currentState,
      phraseRatings: nextRatings,
    });
    return;
  }
  if (currentState.phraseRatings[phraseId] === rating) return;
  persistAndNotify({
    ...currentState,
    phraseRatings: {
      ...currentState.phraseRatings,
      [phraseId]: rating,
    },
  });
}

export function toggleSavedPhrase(phraseId: string): void {
  if (!phraseId) return;
  const exists = currentState.savedPhraseIds.includes(phraseId);
  const savedPhraseIds = exists
    ? currentState.savedPhraseIds.filter((id) => id !== phraseId)
    : [...currentState.savedPhraseIds, phraseId];
  persistAndNotify({
    ...currentState,
    savedPhraseIds,
  });
}

export function setPracticeSelected(lessonNumber: number, phraseIds: string[]): void {
  if (!Number.isInteger(lessonNumber) || lessonNumber < 1 || lessonNumber > TOTAL_LESSONS) return;
  const cleaned = sanitizeStringArray(phraseIds);
  persistAndNotify({
    ...currentState,
    practiceSelectedByLesson: {
      ...currentState.practiceSelectedByLesson,
      [lessonNumber]: cleaned,
    },
  });
}

const STATIC_ACTIONS = {
  setSupportLang,
  markVisited,
  markLessonVisited: markVisited,
  markPracticed,
  markLessonPracticed: markPracticed,
  setLastLesson,
  setPhraseRating,
  ratePhrase: setPhraseRating,
  toggleSavedPhrase,
  setPracticeSelected,
  setLessonSelectedIds: setPracticeSelected,
};

export function useLearnerStore(): LearnerStoreHook {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_STATE);

  return useMemo<LearnerStoreHook>(() => {
    const isPhraseSaved = (phraseId: string) => snapshot.savedPhraseIds.includes(phraseId);
    const getPracticeSelected = (lessonNumber: number, starterIds: string[] = []) => {
      const stored = snapshot.practiceSelectedByLesson[lessonNumber];
      return stored !== undefined ? stored : starterIds;
    };

    const actions: LearnerStoreActions = {
      ...STATIC_ACTIONS,
      isPhraseSaved,
      getPracticeSelected,
    };

    return {
      ...snapshot,
      ...actions,
      store: snapshot,
      state: snapshot,
      actions,
    };
  }, [snapshot]);
}
