import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMemoryForecast,
  cardRetrievability,
  computePaceProfile,
  createEnrolledCard,
  diffDayKeys,
  formatIntervalDays,
  previewFsrsRatings,
  prioritizeDueCards,
  retrievability,
  reviewFsrsCard,
  sanitizeFsrsCards,
  shiftDayKey,
  summarizeMemory,
} from '../src/web/planner/fsrs.ts';

const DAY0 = '2026-12-19';

test('FSRS power-law forgetting curve hits 90% recall exactly at elapsed == stability', () => {
  assert.equal(retrievability(0, 5), 1);
  const atS = retrievability(7, 7);
  assert.ok(Math.abs(atS - 0.9) < 0.001, `expected ~0.90, got ${atS}`);
  assert.ok(retrievability(14, 7) < retrievability(7, 7));
});

test('FSRS adapts to learner pace: Good consolidates Day 1 -> ~3-4d -> ~10-14d, Easy skips faster, Again resets safely', () => {
  // Average learner rating Good
  let c = reviewFsrsCard(null, 'l1-st-1', 1, 3, DAY0);
  assert.equal(c.due, shiftDayKey(DAY0, 1)); // Day-1 sleep consolidation
  assert.equal(c.reps, 1);

  // Same-day repeat must NOT artificially push card weeks out
  const sameDay = reviewFsrsCard(c, 'l1-st-1', 1, 3, DAY0);
  assert.equal(sameDay.due, shiftDayKey(DAY0, 1));
  assert.equal(sameDay.reps, 1);

  // Review 1 on Day 1 (Good)
  c = reviewFsrsCard(c, 'l1-st-1', 1, 3, c.due);
  const gap1 = diffDayKeys(c.last, c.due);
  assert.ok(gap1 >= 3 && gap1 <= 7, `expected 3..7d after Day-1 Good, got ${gap1}d`);

  // Review 2 on due date (Good)
  c = reviewFsrsCard(c, 'l1-st-1', 1, 3, c.due);
  const gap2 = diffDayKeys(c.last, c.due);
  assert.ok(gap2 > gap1, `interval should expand: ${gap2} > ${gap1}`);

  // Fast learner rating Easy skips Day-1 and expands much faster
  let fast = reviewFsrsCard(null, 'l1-st-2', 1, 4, DAY0);
  assert.ok(diffDayKeys(DAY0, fast.due) >= 3, 'Easy on Day 0 should skip Day-1');
  fast = reviewFsrsCard(fast, 'l1-st-2', 1, 4, fast.due);
  assert.ok(diffDayKeys(fast.last, fast.due) >= 10, 'Second Easy should jump well past 10d');

  // Lapse (Again) returns tomorrow, increments lapses, and raises difficulty
  const beforeD = c.difficulty;
  const lapsed = reviewFsrsCard(c, 'l1-st-1', 1, 1, c.due);
  assert.equal(lapsed.due, shiftDayKey(lapsed.last, 1));
  assert.equal(lapsed.lapses, 1);
  assert.ok(lapsed.difficulty > beforeD);
});

test('Delayed successful recall (coming back late and remembering) earns stronger stability', () => {
  const initial = reviewFsrsCard(null, 'l1-st-1', 1, 3, DAY0);
  const onTimeDay = initial.due; // +1d
  const lateDay = shiftDayKey(DAY0, 4); // +4d

  const onTime = reviewFsrsCard(initial, 'l1-st-1', 1, 3, onTimeDay);
  const late = reviewFsrsCard(initial, 'l1-st-1', 1, 3, lateDay);
  assert.ok(
    late.stability > onTime.stability,
    `expected late recall stability (${late.stability}) > on-time (${onTime.stability})`
  );
});

test('previewFsrsRatings produces monotonic transparent intervals across all 4 buttons', () => {
  const day1 = reviewFsrsCard(null, 'l1-st-1', 1, 3, DAY0);
  const previews = previewFsrsRatings(day1, 'l1-st-1', 1, shiftDayKey(DAY0, 1));
  assert.equal(previews[1].intervalDays, 1);
  assert.ok(previews[2].intervalDays >= 2);
  assert.ok(previews[3].intervalDays > previews[2].intervalDays);
  assert.ok(previews[4].intervalDays > previews[3].intervalDays);

  // Enrolled card returning on Day 1 (first sleep consolidation) shows distinct intervals
  const enrolled = createEnrolledCard('l1-st-2', 1, DAY0);
  const day1Preview = previewFsrsRatings(enrolled, 'l1-st-2', 1, shiftDayKey(DAY0, 1));
  assert.equal(day1Preview[1].intervalDays, 1);
  assert.equal(day1Preview[2].intervalDays, 2);
  assert.ok(day1Preview[3].intervalDays >= 3);
  assert.ok(day1Preview[4].intervalDays >= 7);

  assert.equal(formatIntervalDays(1, 'en'), 'Tomorrow');
  assert.equal(formatIntervalDays(1, 'ja'), '明日');
  assert.equal(formatIntervalDays(5, 'ja'), '5日後');
});

test('prioritizeDueCards orders by lowest retrievability first and interleaves chapters', () => {
  const c1 = { ...createEnrolledCard('l1-st-1', 1, '2026-12-10'), last: '2026-12-10', due: '2026-12-15', stability: 3 };
  const c2 = { ...createEnrolledCard('l1-st-2', 1, '2026-12-14'), last: '2026-12-14', due: '2026-12-18', stability: 6 };
  const c3 = { ...createEnrolledCard('l2-p-1', 2, '2026-12-12'), last: '2026-12-12', due: '2026-12-17', stability: 4 };
  const future = { ...createEnrolledCard('l1-st-6', 1, DAY0), due: shiftDayKey(DAY0, 4) };

  const deck = { 'l1-st-1': c1, 'l1-st-2': c2, 'l2-p-1': c3, 'l1-st-6': future };
  const queue = prioritizeDueCards(deck, DAY0);
  assert.equal(queue.length, 3);
  assert.equal(queue[0].id, 'l1-st-1'); // lowest R
  assert.equal(queue[1].id, 'l2-p-1'); // interleaved chapter 2 before second chapter 1 card
  assert.equal(queue[2].id, 'l1-st-2');
  assert.ok(cardRetrievability(c1, DAY0) < cardRetrievability(c2, DAY0));
});

test('7-day memory forecast, summary, pace profile, and sanitizer handle real decks cleanly', () => {
  const cards = {
    'l1-st-1': { ...createEnrolledCard('l1-st-1', 1, '2026-12-15'), reps: 3, lastRating: 3, due: DAY0, stability: 15 },
    'l1-st-2': { ...createEnrolledCard('l1-st-2', 1, '2026-12-18'), reps: 2, lastRating: 4, due: shiftDayKey(DAY0, 1), stability: 6 },
    'l1-st-6': { ...createEnrolledCard('l1-st-6', 1, '2026-12-18'), reps: 2, lastRating: 3, due: shiftDayKey(DAY0, 3), stability: 4 },
  };
  const forecast = buildMemoryForecast(cards, DAY0, 7);
  assert.equal(forecast.length, 7);
  assert.equal(forecast[0].count, 1);
  assert.equal(forecast[1].count, 1);
  assert.equal(forecast[3].count, 1);

  const summary = summarizeMemory(cards, DAY0);
  assert.equal(summary.enrolledCount, 3);
  assert.equal(summary.dueTodayCount, 1);
  assert.equal(summary.strongCount, 1);
  assert.equal(summary.nextDueDay, shiftDayKey(DAY0, 1));
  assert.equal(computePaceProfile(cards).status, 'fast');

  const cleaned = sanitizeFsrsCards({
    ...cards,
    'invalid-id': { due: DAY0, last: DAY0 },
    'l1-bad-date': { due: '2026-99-99', last: DAY0 },
  });
  assert.equal(Object.keys(cleaned).length, 3);
});
