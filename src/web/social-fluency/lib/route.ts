import { useEffect, useState } from 'react';
import { TOTAL_LESSONS, type UnitRoman } from '../types/course';

export type LessonMode = 'study' | 'practice';

export type AppRoute =
  | { view: 'directory'; unit?: UnitRoman }
  | { view: 'orientation' }
  | { view: 'lesson'; lessonNumber: number; mode: LessonMode; lineId: string | null };

const VALID_UNITS: readonly UnitRoman[] = ['I', 'II', 'III', 'IV', 'V'];

export function isValidUnitRoman(val: unknown): val is UnitRoman {
  return typeof val === 'string' && (VALID_UNITS as readonly string[]).includes(val);
}

export function parseHash(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '');
  const qIndex = cleaned.indexOf('?');
  const pathPart = qIndex >= 0 ? cleaned.slice(0, qIndex) : cleaned;
  const queryPart = qIndex >= 0 ? cleaned.slice(qIndex + 1) : '';
  const parts = pathPart.split('/').filter(Boolean);

  if (parts.length === 0) {
    return { view: 'directory' };
  }

  const head = parts[0]?.toLowerCase();

  if (head === 'orientation') {
    return { view: 'orientation' };
  }

  if (head === 'courses') {
    return { view: 'directory' };
  }

  if (head === 'unit') {
    const unitRaw = parts[1]?.toUpperCase();
    if (isValidUnitRoman(unitRaw)) {
      return { view: 'directory', unit: unitRaw };
    }
    return { view: 'directory' };
  }

  if (head === 'lesson' && parts[1] && /^\d+$/.test(parts[1])) {
    const num = Number.parseInt(parts[1], 10);
    if (Number.isInteger(num) && num >= 1 && num <= TOTAL_LESSONS) {
      const modeRaw = parts[2]?.toLowerCase();
      const mode: LessonMode = modeRaw === 'practice' ? 'practice' : 'study';
      const params = new URLSearchParams(queryPart);
      const lineRaw = params.get('line')?.trim() ?? '';
      return {
        view: 'lesson',
        lessonNumber: num,
        mode,
        lineId: lineRaw.length > 0 ? lineRaw : null,
      };
    }
  }

  return { view: 'directory' };
}

export function canonicalHashForRoute(route: AppRoute): string {
  if (route.view === 'orientation') {
    return '#/orientation';
  }
  if (route.view === 'directory') {
    return route.unit ? `#/unit/${route.unit}` : '#/';
  }
  return route.mode === 'practice'
    ? lessonPracticeHref(route.lessonNumber, route.lineId)
    : lessonStudyHref(route.lessonNumber, route.lineId);
}

export function directoryHref(unit?: UnitRoman): string {
  return unit ? `#/courses?social&unit=${unit}` : '#/courses?social';
}

export const unitMapHref = directoryHref;

export function orientationHref(): string {
  return '#/foundation/orientation/study';
}

export function lessonStudyHref(lessonNumber: number, lineId?: string | null): string {
  if (lineId && lineId.trim().length > 0) {
    return `#/lesson/${lessonNumber}/study?line=${encodeURIComponent(lineId.trim())}`;
  }
  return `#/lesson/${lessonNumber}/study`;
}

export function lessonPracticeHref(lessonNumber: number, lineId?: string | null): string {
  if (lineId && lineId.trim().length > 0) {
    return `#/lesson/${lessonNumber}/practice?line=${encodeURIComponent(lineId.trim())}`;
  }
  return `#/lesson/${lessonNumber}/practice`;
}

export function navigate(hash: string): void {
  if (typeof window === 'undefined') return;
  const normalized = hash.startsWith('#')
    ? hash
    : `#${hash.startsWith('/') ? '' : '/'}${hash}`;
  if (window.location.hash === normalized) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = normalized;
  }
}

export function scrollViewportToTop(): void {
  if (typeof window === 'undefined') return;
  const viewport = document.getElementById('aw-content');
  if (viewport) {
    viewport.scrollTo({ top: 0 });
  }
  window.scrollTo(0, 0);
}

export function syncDocumentTitle(route: AppRoute, lessonTitle?: string): void {
  if (typeof document === 'undefined') return;
  if (route.view === 'orientation') {
    document.title = 'Orientation · artico Social Fluency';
    return;
  }
  if (route.view === 'directory') {
    document.title = route.unit
      ? `${route.unit} · artico Social Fluency`
      : `artico · Social Fluency · ${TOTAL_LESSONS} Lessons`;
    return;
  }
  const prefix = route.mode === 'practice' ? 'Practice · ' : '';
  document.title = lessonTitle
    ? `${prefix}Lesson ${route.lessonNumber} · ${lessonTitle} · artico`
    : `${prefix}Lesson ${route.lessonNumber} · artico`;
}

function normalizeBrowserHashIfNeeded(route: AppRoute): void {
  if (typeof window === 'undefined') return;
  if (
    route.view === 'lesson' ||
    (route.view === 'directory' &&
      !route.unit &&
      /^#\/?lesson\b/i.test(window.location.hash))
  ) {
    const canonical = canonicalHashForRoute(route);
    if (window.location.hash !== canonical) {
      window.history.replaceState(null, '', canonical);
    }
  }
}

export function useAppRoute(): AppRoute {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return { view: 'directory' };
    const initial = parseHash(window.location.hash);
    normalizeBrowserHashIfNeeded(initial);
    return initial;
  });

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHash(window.location.hash);
      normalizeBrowserHashIfNeeded(next);
      setRoute(next);
      const keepScrollForLine = next.view === 'lesson' && next.lineId !== null;
      if (!keepScrollForLine) {
        scrollViewportToTop();
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return route;
}
