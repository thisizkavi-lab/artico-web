/**
 * Artico FSRS-4.5 Neuroscience Spaced Repetition Engine
 *
 * Implements the DSR (Difficulty, Stability, Retrievability) memory model
 * for serious spoken-language learners — zero gamification, zero streaks.
 *
 * All dates are local calendar keys (`YYYY-MM-DD`) so DST boundaries never
 * drift a review window by a day.
 */

export type FsrsRating = 1 | 2 | 3 | 4; // 1=Again, 2=Hard, 3=Good, 4=Easy

export type LegacyPhraseRating = 'needs-work' | 'practicing' | 'comfortable';

export interface FsrsCard {
  id: string;
  lesson: number;
  stability: number; // S: days until recall probability drops to 90%
  difficulty: number; // D: 1.0 (effortless) .. 10.0 (demanding)
  reps: number; // delayed or initial review ratings completed
  lapses: number; // times rated Again after prior learning
  last: string; // YYYY-MM-DD last interacted
  due: string; // YYYY-MM-DD next optimal recall date
  enrolledAt: string; // YYYY-MM-DD when learner enrolled this phrase
  lastRating: FsrsRating | 0; // 0 = enrolled via selection, not yet rated
}

export interface FsrsPaceProfile {
  status: 'calibrating' | 'reinforcing' | 'steady' | 'fast';
  multiplier: number; // interval pacing factor in [0.85, 1.22]
  retentionRate: number | null; // 0..1 when calibrated, else null
  reviewedCount: number;
}

export interface FsrsRatingPreview {
  rating: FsrsRating;
  intervalDays: number;
  due: string;
  nextStability: number;
}

export interface MemoryForecastDay {
  day: string;
  offsetDays: number;
  count: number;
  estimatedMinutes: number;
  lessons: number[];
}

export interface MemorySummary {
  enrolledCount: number;
  dueTodayCount: number;
  strongCount: number; // stability >= 14d
  consolidatingCount: number; // 0 < stability < 14d
  avgStabilityDays: number;
  nextDueDay: string | null;
  nextDueCount: number;
  dueLessons: number[];
  pace: FsrsPaceProfile;
}

// FSRS-4.5 canonical weights (empirically fitted across millions of recall logs)
const W = [
  0.40255, 1.18385, 3.173, 15.69105, // w0..w3 initial stability anchors
  7.1949, 0.5345, 1.4604, 0.0046,    // w4..w7 initial difficulty & mean reversion
  1.54575, 0.1192, 1.01925,          // w8..w10 recall stability gain
  1.9395, 0.11, 0.29605, 2.2698,     // w11..w14 lapse post-forgetting stability
  0.2315, 2.9898,                    // w15 hard penalty, w16 easy bonus
] as const;

const FSRS_FACTOR = 19 / 81;
const FSRS_DECAY = -0.5;
const MAX_INTERVAL_DAYS = 180;
const DAY_MS = 86_400_000;

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function localDayKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function isValidDayKey(key: unknown): key is string {
  if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const d = new Date(`${key}T12:00:00`);
  return !Number.isNaN(d.getTime()) && localDayKey(d) === key;
}

export function shiftDayKey(key: string, deltaDays: number): string {
  const d = new Date(`${key}T12:00:00`);
  d.setDate(d.getDate() + deltaDays);
  return localDayKey(d);
}

export function diffDayKeys(fromKey: string, toKey: string): number {
  const a = new Date(`${fromKey}T12:00:00`).getTime();
  const b = new Date(`${toKey}T12:00:00`).getTime();
  return Math.round((b - a) / DAY_MS);
}

export function lessonNumberFromPhraseId(id: string): number | null {
  const m = /^l([1-9]|[1-9]\d|1[0-3]\d|14[0-5])-[a-zA-Z0-9_-]{1,80}$/.exec(id);
  return m ? Number(m[1]) : null;
}

export function isSchedulablePhraseId(id: unknown): id is string {
  return typeof id === 'string' && lessonNumberFromPhraseId(id) !== null;
}

export function legacyRatingToFsrs(rating: LegacyPhraseRating): FsrsRating {
  if (rating === 'needs-work') return 1;
  if (rating === 'practicing') return 2;
  return 3;
}

export function fsrsRatingToLegacy(rating: FsrsRating): LegacyPhraseRating {
  if (rating === 1) return 'needs-work';
  if (rating === 2) return 'practicing';
  return 'comfortable';
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function round2(val: number): number {
  return Math.round(val * 100) / 100;
}

/**
 * Live probability of successful recall (0..1) on the FSRS power-law curve.
 * At `elapsedDays === stability`, retrievability is exactly 0.90 (90%).
 */
export function retrievability(elapsedDays: number, stability: number): number {
  if (elapsedDays <= 0) return 1;
  const safeS = Math.max(0.25, stability);
  return clamp(Math.pow(1 + (FSRS_FACTOR * elapsedDays) / safeS, FSRS_DECAY), 0.01, 1);
}

/**
 * Live recall probability of a card on a given calendar day.
 */
export function cardRetrievability(card: FsrsCard, today: string = localDayKey()): number {
  const elapsed = Math.max(0, diffDayKeys(card.last, today));
  return retrievability(elapsed, card.stability);
}

function initialDifficulty(rating: FsrsRating): number {
  return clamp(W[4] - Math.exp(W[5] * (rating - 1)) + 1, 1, 10);
}

/**
 * Initial spoken-language stability after first practice encounter.
 * - Again (1): 0.6d -> Tomorrow (1d)
 * - Hard (2):  1.1d -> Tomorrow (1d)
 * - Good (3):  1.6d -> Tomorrow (1d, first sleep consolidation)
 * - Easy (4):  3.5d -> 3 days (fast learner skips Day-1 check)
 */
function initialStability(rating: FsrsRating): number {
  switch (rating) {
    case 1:
      return 0.6;
    case 2:
      return 1.1;
    case 3:
      return 1.6;
    case 4:
      return 3.5;
  }
}

function nextDifficulty(d: number, rating: FsrsRating): number {
  const d0Good = initialDifficulty(3);
  const delta = -W[6] * (rating - 3);
  const linear = d + delta * ((10 - d) / 9);
  const reverted = W[7] * d0Good + (1 - W[7]) * linear;
  return clamp(reverted, 1, 10);
}

function stabilityAfterRecall(
  d: number,
  s: number,
  r: number,
  rating: 2 | 3 | 4
): number {
  const hardPenalty = rating === 2 ? W[15] : 1;
  const easyBonus = rating === 4 ? W[16] : 1;
  // Note: when r == 1 (very early review), ensure a tiny conservative floor if needed
  const rClamped = clamp(r, 0.05, 0.98);
  const gain =
    Math.exp(W[8]) *
    (11 - d) *
    Math.pow(Math.max(0.4, s), -W[9]) *
    (Math.exp(W[10] * (1 - rClamped)) - 1) *
    hardPenalty *
    easyBonus;
  return clamp(s * (1 + Math.max(0.05, gain)), 0.5, MAX_INTERVAL_DAYS);
}

function stabilityAfterLapse(d: number, s: number, r: number): number {
  const rClamped = clamp(r, 0.05, 0.99);
  const next =
    W[11] *
    Math.pow(d, -W[12]) *
    (Math.pow(Math.max(0.5, s) + 1, W[13]) - 1) *
    Math.exp(W[14] * (1 - rClamped));
  return clamp(Math.min(next, Math.max(0.5, s * 0.65)), 0.5, 14);
}

function stabilityToIntervalDays(
  stability: number,
  rating: FsrsRating,
  paceMultiplier: number,
  isInitial: boolean
): number {
  if (rating === 1) return 1;
  const paced = stability * clamp(paceMultiplier, 0.85, 1.22);
  if (isInitial) {
    if (rating === 4) return clamp(Math.round(paced), 3, 7);
    return 1; // Day-1 sleep consolidation for first-time Good/Hard
  }
  const rounded = Math.round(paced);
  if (rating === 2) return clamp(Math.max(1, rounded), 1, MAX_INTERVAL_DAYS);
  if (rating === 3) return clamp(Math.max(2, rounded), 2, MAX_INTERVAL_DAYS);
  return clamp(Math.max(4, rounded), 4, MAX_INTERVAL_DAYS);
}

/**
 * Calibrate adaptive pacing from the learner's real memory deck.
 * Serious-learner friendly: never punishes missed days, gently widens
 * intervals when recall is consistently effortless, tightens gently if hard.
 */
export function computePaceProfile(
  cards: Record<string, FsrsCard>
): FsrsPaceProfile {
  const list = Object.values(cards);
  let totalReviews = 0;
  let totalLapses = 0;
  let easyOrHighStability = 0;

  for (const c of list) {
    if (c.reps > 0) {
      totalReviews += c.reps;
      totalLapses += c.lapses;
      if (c.lastRating === 4 || c.stability >= 10) {
        easyOrHighStability += 1;
      }
    }
  }

  if (totalReviews < 5) {
    return {
      status: 'calibrating',
      multiplier: 1.0,
      retentionRate: null,
      reviewedCount: totalReviews,
    };
  }

  const retentionRate = clamp(1 - totalLapses / Math.max(1, totalReviews), 0, 1);
  // Smooth with a small Bayesian prior toward 0.88 target retention
  const smoothed = (totalReviews - totalLapses + 4 * 0.88) / (totalReviews + 4);
  const easyRatio = easyOrHighStability / Math.max(1, list.length);

  if (smoothed < 0.78) {
    return {
      status: 'reinforcing',
      multiplier: round2(clamp(0.86 + (smoothed - 0.6) * 0.4, 0.85, 0.94)),
      retentionRate: round2(retentionRate),
      reviewedCount: totalReviews,
    };
  }

  if (smoothed >= 0.93 && easyRatio >= 0.35) {
    return {
      status: 'fast',
      multiplier: round2(clamp(1.1 + (smoothed - 0.93) * 1.4, 1.1, 1.22)),
      retentionRate: round2(retentionRate),
      reviewedCount: totalReviews,
    };
  }

  return {
    status: 'steady',
    multiplier: round2(clamp(0.96 + (smoothed - 0.82) * 0.8, 0.96, 1.08)),
    retentionRate: round2(retentionRate),
    reviewedCount: totalReviews,
  };
}

/**
 * Compute the next FSRS card state for a given rating on `today`.
 * Protects against same-day artificial inflation while allowing an honest
 * lapse (`Again`) or first-time rating of an enrolled card to apply immediately.
 */
export function reviewFsrsCard(
  prior: FsrsCard | null | undefined,
  id: string,
  lesson: number,
  rating: FsrsRating,
  today: string = localDayKey(),
  paceMultiplier: number = 1.0
): FsrsCard {
  const isFirstRating = !prior || prior.reps === 0;

  // Same-day repeat guard: if already rated today, update difficulty & rating
  // honestly without multiplying stability repeatedly in one sitting.
  if (prior && prior.reps > 0 && prior.last === today) {
    const updatedD = round2(nextDifficulty(prior.difficulty, rating));
    if (rating === 1) {
      return {
        ...prior,
        difficulty: updatedD,
        stability: round2(Math.min(prior.stability, 0.8)),
        lapses: prior.lastRating === 1 ? prior.lapses : prior.lapses + 1,
        due: shiftDayKey(today, 1),
        lastRating: 1,
      };
    }
    const baseS =
      prior.reps === 1
        ? initialStability(rating)
        : prior.stability;
    const interval = stabilityToIntervalDays(
      baseS,
      rating,
      paceMultiplier,
      prior.reps === 1
    );
    return {
      ...prior,
      difficulty: updatedD,
      stability: round2(baseS),
      due: shiftDayKey(today, interval),
      lastRating: rating,
    };
  }

  if (isFirstRating) {
    const daysSinceEnroll = prior ? Math.max(0, diffDayKeys(prior.enrolledAt, today)) : 0;
    const isDelayedFirstCheck = Boolean(prior && daysSinceEnroll >= 1);
    if (isDelayedFirstCheck) {
      // Learner enrolled the phrase earlier and returned after at least 1 sleep cycle
      const d = initialDifficulty(rating);
      const delayedS =
        rating === 1 ? 0.8 : rating === 2 ? 2.0 : rating === 3 ? 3.8 : 7.5;
      const interval = stabilityToIntervalDays(delayedS, rating, paceMultiplier, false);
      return {
        id,
        lesson,
        stability: round2(delayedS),
        difficulty: round2(d),
        reps: 1,
        lapses: rating === 1 ? 1 : 0,
        last: today,
        due: shiftDayKey(today, interval),
        enrolledAt: prior!.enrolledAt,
        lastRating: rating,
      };
    }
    const s = initialStability(rating);
    const d = initialDifficulty(rating);
    const interval = stabilityToIntervalDays(s, rating, paceMultiplier, true);
    return {
      id,
      lesson,
      stability: round2(s),
      difficulty: round2(d),
      reps: 1,
      lapses: rating === 1 ? 1 : 0,
      last: today,
      due: shiftDayKey(today, interval),
      enrolledAt: prior?.enrolledAt ?? today,
      lastRating: rating,
    };
  }

  const elapsed = Math.max(1, diffDayKeys(prior.last, today));
  const r = retrievability(elapsed, prior.stability);
  const nextD = nextDifficulty(prior.difficulty, rating);

  let nextS: number;
  let nextLapses = prior.lapses;

  if (rating === 1) {
    nextS = stabilityAfterLapse(nextD, prior.stability, r);
    nextLapses += 1;
  } else {
    nextS = stabilityAfterRecall(nextD, prior.stability, r, rating);
    // Ensure Good always beats Hard and Easy always beats Good even on early preview reviews
    if (rating === 3) {
      nextS = Math.max(nextS, prior.stability * 1.45);
    } else if (rating === 4) {
      nextS = Math.max(nextS, prior.stability * 2.1);
    }
  }

  const interval = stabilityToIntervalDays(nextS, rating, paceMultiplier, false);

  return {
    id,
    lesson,
    stability: round2(nextS),
    difficulty: round2(nextD),
    reps: prior.reps + 1,
    lapses: nextLapses,
    last: today,
    due: shiftDayKey(today, interval),
    enrolledAt: prior.enrolledAt,
    lastRating: rating,
  };
}

/**
 * Preview exact intervals for all 4 buttons (Again / Hard / Good / Easy)
 * on the current review card so learners see transparent scheduling.
 */
export function previewFsrsRatings(
  prior: FsrsCard | null | undefined,
  id: string,
  lesson: number,
  today: string = localDayKey(),
  paceMultiplier: number = 1.0
): Record<FsrsRating, FsrsRatingPreview> {
  const ratings: FsrsRating[] = [1, 2, 3, 4];
  const out = {} as Record<FsrsRating, FsrsRatingPreview>;

  // If previewing an enrolled card early (e.g. prototype "Preview tomorrow's review"),
  // compute preview against the effective review date (`max(today, prior.due)` if reps===0
  // or `today` when actually due) so intervals clearly separate.
  const effectiveDay =
    prior && prior.last === today && prior.reps > 0
      ? shiftDayKey(today, 1)
      : today;

  const isDelayedReview =
    Boolean(prior && (prior.reps > 0 || diffDayKeys(prior.enrolledAt, effectiveDay) >= 1));

  let prevDays = 0;
  for (const rating of ratings) {
    const next = reviewFsrsCard(prior, id, lesson, rating, effectiveDay, paceMultiplier);
    let days = Math.max(1, diffDayKeys(effectiveDay, next.due));
    // Guarantee clean monotonic display (Again < Hard < Good < Easy) on delayed reviews
    if (isDelayedReview) {
      if (rating === 2) days = Math.max(2, days);
      if (rating === 3) days = Math.max(prevDays + 1, days);
      if (rating === 4) days = Math.max(prevDays + 2, days);
    }
    prevDays = days;
    out[rating] = {
      rating,
      intervalDays: days,
      due: shiftDayKey(effectiveDay, days),
      nextStability: next.stability,
    };
  }
  return out;
}

/**
 * Explicitly enroll learner-selected phrases (never auto-enrolls untouched chapters).
 * Newly selected phrases schedule a Day-1 consolidation recall for tomorrow.
 */
export function createEnrolledCard(
  id: string,
  lesson: number,
  today: string = localDayKey()
): FsrsCard {
  return {
    id,
    lesson,
    stability: 1.5,
    difficulty: 5.0,
    reps: 0,
    lapses: 0,
    last: today,
    due: shiftDayKey(today, 1),
    enrolledAt: today,
    lastRating: 0,
  };
}

/**
 * Sanitize persisted FSRS cards from localStorage or Supabase cloud sync.
 */
export function sanitizeFsrsCards(raw: unknown): Record<string, FsrsCard> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, FsrsCard> = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!isSchedulablePhraseId(key) || !val || typeof val !== 'object') continue;
    const rec = val as Partial<FsrsCard>;
    const lesson = lessonNumberFromPhraseId(key);
    if (!lesson) continue;
    if (!isValidDayKey(rec.last) || !isValidDayKey(rec.due)) continue;
    const stability =
      typeof rec.stability === 'number' && Number.isFinite(rec.stability)
        ? clamp(rec.stability, 0.3, MAX_INTERVAL_DAYS)
        : 1.5;
    const difficulty =
      typeof rec.difficulty === 'number' && Number.isFinite(rec.difficulty)
        ? clamp(rec.difficulty, 1, 10)
        : 5.0;
    const reps =
      typeof rec.reps === 'number' && Number.isInteger(rec.reps) && rec.reps >= 0
        ? rec.reps
        : 0;
    const lapses =
      typeof rec.lapses === 'number' && Number.isInteger(rec.lapses) && rec.lapses >= 0
        ? rec.lapses
        : 0;
    const lastRating =
      rec.lastRating === 0 ||
      rec.lastRating === 1 ||
      rec.lastRating === 2 ||
      rec.lastRating === 3 ||
      rec.lastRating === 4
        ? rec.lastRating
        : 0;
    const enrolledAt = isValidDayKey(rec.enrolledAt) ? rec.enrolledAt : rec.last;

    out[key] = {
      id: key,
      lesson,
      stability: round2(stability),
      difficulty: round2(difficulty),
      reps,
      lapses,
      last: rec.last,
      due: rec.due,
      enrolledAt,
      lastRating,
    };
  }
  return out;
}

/**
 * Prioritize due cards by optimal forgetting edge (lowest live Retrievability first),
 * gently interleaving chapters so multi-chapter reviews stay engaging and varied.
 */
export function prioritizeDueCards(
  cards: Record<string, FsrsCard>,
  today: string = localDayKey(),
  options?: { maxCount?: number; lessonFilter?: number; includeUpcoming?: boolean }
): FsrsCard[] {
  const list = Object.values(cards).filter((c) => {
    if (options?.lessonFilter !== undefined && c.lesson !== options.lessonFilter) {
      return false;
    }
    return options?.includeUpcoming ? true : c.due <= today;
  });

  // Sort by: actually due first, then lowest live retrievability (forgetting edge),
  // then higher difficulty / lapses, then earliest due date.
  const scored = list.sort((a, b) => {
    const aDue = a.due <= today ? 0 : 1;
    const bDue = b.due <= today ? 0 : 1;
    if (aDue !== bDue) return aDue - bDue;
    const rDiff = cardRetrievability(a, today) - cardRetrievability(b, today);
    if (Math.abs(rDiff) > 0.015) return rDiff;
    if (a.due !== b.due) return a.due.localeCompare(b.due);
    return b.difficulty - a.difficulty || a.id.localeCompare(b.id);
  });

  // Gentle round-robin chapter interleaving when multiple chapters are present
  const buckets = new Map<number, FsrsCard[]>();
  for (const c of scored) {
    const arr = buckets.get(c.lesson) ?? [];
    arr.push(c);
    buckets.set(c.lesson, arr);
  }
  const interleaved: FsrsCard[] = [];
  const queues = Array.from(buckets.values());
  let remaining = scored.length;
  while (remaining > 0) {
    for (const q of queues) {
      const next = q.shift();
      if (next) {
        interleaved.push(next);
        remaining -= 1;
      }
    }
  }

  return options?.maxCount ? interleaved.slice(0, options.maxCount) : interleaved;
}

/**
 * Build a 7-day Memory Forecast starting on `today`.
 * Overdue cards accumulate cleanly into day 0 (`today`) without panic UI.
 */
export function buildMemoryForecast(
  cards: Record<string, FsrsCard>,
  today: string = localDayKey(),
  days: number = 7,
  lessonFilter?: number
): MemoryForecastDay[] {
  const result: MemoryForecastDay[] = Array.from({ length: days }, (_, offsetDays) => ({
    day: shiftDayKey(today, offsetDays),
    offsetDays,
    count: 0,
    estimatedMinutes: 0,
    lessons: [],
  }));

  const lessonSets: Array<Set<number>> = result.map(() => new Set<number>());

  for (const card of Object.values(cards)) {
    if (lessonFilter !== undefined && card.lesson !== lessonFilter) continue;
    const delta = diffDayKeys(today, card.due);
    if (delta <= 0) {
      result[0].count += 1;
      lessonSets[0].add(card.lesson);
    } else if (delta < days) {
      result[delta].count += 1;
      lessonSets[delta].add(card.lesson);
    }
  }

  for (let i = 0; i < result.length; i += 1) {
    result[i].lessons = Array.from(lessonSets[i]).sort((a, b) => a - b);
    // ~35 seconds per spoken retrieval card (minimum 1 min if >= 1 card)
    result[i].estimatedMinutes =
      result[i].count > 0 ? Math.max(1, Math.round((result[i].count * 35) / 60)) : 0;
  }

  return result;
}

/**
 * Summarize overall memory state for Home briefing & Progress dashboard.
 */
export function summarizeMemory(
  cards: Record<string, FsrsCard>,
  today: string = localDayKey(),
  lessonFilter?: number
): MemorySummary {
  const filtered = Object.values(cards).filter(
    (c) => lessonFilter === undefined || c.lesson === lessonFilter
  );

  let dueTodayCount = 0;
  let strongCount = 0;
  let consolidatingCount = 0;
  let stabilitySum = 0;
  const dueLessonSet = new Set<number>();
  let nextDueDay: string | null = null;

  for (const card of filtered) {
    stabilitySum += card.stability;
    if (card.stability >= 14) strongCount += 1;
    else consolidatingCount += 1;

    if (card.due <= today) {
      dueTodayCount += 1;
      dueLessonSet.add(card.lesson);
    } else if (!nextDueDay || card.due < nextDueDay) {
      nextDueDay = card.due;
    }
  }

  const nextDueCount = nextDueDay
    ? filtered.filter((c) => c.due === nextDueDay).length
    : 0;

  return {
    enrolledCount: filtered.length,
    dueTodayCount,
    strongCount,
    consolidatingCount,
    avgStabilityDays:
      filtered.length > 0 ? round2(stabilitySum / filtered.length) : 0,
    nextDueDay,
    nextDueCount,
    dueLessons: Array.from(dueLessonSet).sort((a, b) => a - b),
    pace: computePaceProfile(cards),
  };
}

/**
 * Format an interval in days cleanly in all 5 Artico explanation languages.
 */
export function formatIntervalDays(days: number, lang: string = 'en'): string {
  const d = Math.max(1, Math.round(days));
  switch (lang) {
    case 'ja':
      if (d === 1) return '明日';
      if (d < 30) return `${d}日後`;
      return `${Math.round(d / 30)}ヶ月後`;
    case 'ne':
      if (d === 1) return 'भोलि';
      if (d < 30) return `${d} दिन`;
      return `${Math.round(d / 30)} महिना`;
    case 'zh':
      if (d === 1) return '明天';
      if (d < 30) return `${d}天后`;
      return `${Math.round(d / 30)}个月后`;
    case 'ko':
      if (d === 1) return '내일';
      if (d < 30) return `${d}일 후`;
      return `${Math.round(d / 30)}개월 후`;
    default:
      if (d === 1) return 'Tomorrow';
      if (d < 14) return `${d}d`;
      if (d < 30) return `${Math.round(d / 7)}w`;
      return `${Math.round(d / 30)}mo`;
  }
}
