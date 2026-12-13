import {
  TOTAL_LESSONS,
  type LessonData,
  type ManifestData,
  type ManifestLessonMeta,
  type ManifestSubunitMeta,
  type ManifestUnitMeta,
  type SearchEntry,
  type UnitRoman,
} from '../types/course';

let manifestCache: ManifestData | null = null;
let manifestPromise: Promise<ManifestData> | null = null;

const lessonCache = new Map<number, LessonData>();
const lessonInflight = new Map<number, Promise<LessonData>>();
const queuedLessons = new Set<number>();
const LESSON_CACHE_LIMIT = 8;

let searchIndexCache: SearchEntry[] | null = null;
let searchIndexPromise: Promise<SearchEntry[]> | null = null;

export const DATA_SCHEMA_VERSION = '27';
const RETRY_DELAYS_MS: readonly number[] = [150, 400];

function buildDataUrl(relativePath: string): string {
  const metaEnv = (import.meta as unknown as { env?: { BASE_URL?: string } }).env;
  const base = (metaEnv?.BASE_URL ?? '/').replace(/\/$/, '');
  const clean = relativePath.replace(/^\//, '');
  const sep = clean.includes('?') ? '&' : '?';
  return `${base}/social-fluency/${clean}${sep}v=${DATA_SCHEMA_VERSION}`;
}

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => {
    globalThis.setTimeout(resolve, ms);
  });
}

function isValidManifestData(manifest: ManifestData): boolean {
  return (
    Boolean(manifest) &&
    typeof manifest === 'object' &&
    Array.isArray(manifest.units) &&
    manifest.totalLessons === TOTAL_LESSONS
  );
}

function isValidLessonData(lesson: LessonData): boolean {
  return (
    Boolean(lesson) &&
    typeof lesson === 'object' &&
    Boolean(lesson.sectionZero) &&
    Array.isArray(lesson.sections) &&
    Array.isArray(lesson.practicePhrases)
  );
}

async function fetchJsonWithRetry<T>(
  url: string,
  label: string,
  validate?: (val: T) => boolean
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt += 1) {
    const delayMs = attempt > 0 ? RETRY_DELAYS_MS[attempt - 1] : undefined;
    if (delayMs !== undefined) {
      await waitMs(delayMs);
    }

    try {
      const res = await fetch(url, attempt > 0 ? { cache: 'reload' } : undefined);
      if (!res.ok) {
        throw new Error(`Could not load ${label} (HTTP ${res.status})`);
      }
      const data = (await res.json()) as T;
      if (validate && !validate(data)) {
        throw new Error(`Invalid schema while loading ${label}`);
      }
      return data;
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error(`Could not load ${label}`);
}

function scheduleIdle(task: () => void): void {
  if (typeof window === 'undefined') return;
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(task, { timeout: 1500 });
  } else {
    window.setTimeout(task, 260);
  }
}

export async function fetchManifest(): Promise<ManifestData> {
  if (manifestCache) return manifestCache;
  if (manifestPromise) return manifestPromise;

  manifestPromise = fetchJsonWithRetry<ManifestData>(
    buildDataUrl('manifest.json'),
    'course manifest',
    isValidManifestData
  )
    .then((data) => {
      manifestCache = data;
      return data;
    })
    .catch((err) => {
      manifestPromise = null;
      throw err;
    });

  return manifestPromise;
}

export function getCachedLesson(lessonNumber: number): LessonData | undefined {
  return lessonCache.get(lessonNumber);
}

export async function loadLessonData(lessonNumber: number): Promise<LessonData> {
  const cached = lessonCache.get(lessonNumber);
  if (cached) {
    lessonCache.delete(lessonNumber);
    lessonCache.set(lessonNumber, cached);
    return cached;
  }

  const existing = lessonInflight.get(lessonNumber);
  if (existing) return existing;

  const req = fetchJsonWithRetry<LessonData>(
    buildDataUrl(`lessons/lesson-${lessonNumber}.json`),
    `Lesson ${lessonNumber}`,
    isValidLessonData
  )
    .then((lesson) => {
      lessonCache.set(lessonNumber, lesson);
      if (lessonCache.size > LESSON_CACHE_LIMIT) {
        const oldest = lessonCache.keys().next().value;
        if (oldest !== undefined) lessonCache.delete(oldest);
      }
      lessonInflight.delete(lessonNumber);
      return lesson;
    })
    .catch((err) => {
      lessonInflight.delete(lessonNumber);
      throw err;
    });

  lessonInflight.set(lessonNumber, req);
  return req;
}

export function prefetchLesson(lessonNumber: number, totalLessons = TOTAL_LESSONS): void {
  if (lessonNumber < 1 || lessonNumber > totalLessons) return;
  if (lessonCache.has(lessonNumber) || lessonInflight.has(lessonNumber) || queuedLessons.has(lessonNumber)) return;

  // Give this lesson's recordings the connection on metered or slow links.
  const connection = (globalThis.navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  } | undefined)?.connection;
  if (connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '')) return;

  queuedLessons.add(lessonNumber);
  scheduleIdle(() => {
    queuedLessons.delete(lessonNumber);
    if (lessonCache.has(lessonNumber) || lessonInflight.has(lessonNumber)) return;
    void loadLessonData(lessonNumber).catch(() => {
      /* background idle prefetch errors are safely ignored */
    });
  });
}

export async function fetchLesson(lessonNumber: number): Promise<LessonData> {
  const lesson = await loadLessonData(lessonNumber);
  const maxLessons = manifestCache?.totalLessons ?? TOTAL_LESSONS;
  if (lessonNumber + 1 <= maxLessons) {
    prefetchLesson(lessonNumber + 1, maxLessons);
  }
  return lesson;
}

export function findSubunitInManifest(
  manifest: ManifestData,
  unitRoman: UnitRoman,
  subunitLetter: string
): { unit: ManifestUnitMeta; subunit: ManifestSubunitMeta } | undefined {
  const unit = manifest.units.find((u) => u.roman === unitRoman);
  if (!unit) return undefined;
  const target = subunitLetter.toUpperCase();
  const subunit = unit.subunits.find((s) => s.letter.toUpperCase() === target);
  if (!subunit) return undefined;
  return { unit, subunit };
}

export function findLessonInManifest(
  manifest: ManifestData,
  lessonNumber: number
): {
  unit: ManifestUnitMeta;
  subunit: ManifestSubunitMeta;
  lesson: ManifestLessonMeta;
} | undefined {
  for (const unit of manifest.units) {
    if (lessonNumber < unit.lessonStart || lessonNumber > unit.lessonEnd) continue;
    for (const subunit of unit.subunits) {
      if (lessonNumber < subunit.lessonStart || lessonNumber > subunit.lessonEnd) continue;
      const lesson = subunit.lessons.find((l) => l.lessonNumber === lessonNumber);
      if (lesson) {
        return { unit, subunit, lesson };
      }
    }
  }
  return undefined;
}

export async function fetchSearchIndex(): Promise<SearchEntry[]> {
  if (searchIndexCache) return searchIndexCache;
  if (searchIndexPromise) return searchIndexPromise;

  searchIndexPromise = fetchJsonWithRetry<SearchEntry[]>(
    buildDataUrl('search-index.json'),
    'search index',
    (entries) => Array.isArray(entries)
  )
    .then((entries) => {
      searchIndexCache = entries;
      return entries;
    })
    .catch((err) => {
      searchIndexPromise = null;
      throw err;
    });

  return searchIndexPromise;
}
