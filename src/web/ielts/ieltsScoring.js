/**
 * Single Canonical 2025/2026 IELTS Scoring, Grading & Trap Diagnostic Engine.
 *
 * Reconciles official ielts.org / Cambridge conversion benchmarks, Writing 1/3 + 2/3
 * weighting, strict 4-criteria rounding vs. overall .25/.75 round-up rules, and
 * trap-category diagnostic aggregation across Practice, Guided, and Mock modes.
 */

export const BAND_TABLES = {
  listening: [
    { min: 39, max: 40, band: 9.0 },
    { min: 37, max: 38, band: 8.5 },
    { min: 35, max: 36, band: 8.0 },
    { min: 32, max: 34, band: 7.5 },
    { min: 30, max: 31, band: 7.0 },
    { min: 26, max: 29, band: 6.5 },
    { min: 23, max: 25, band: 6.0 },
    { min: 18, max: 22, band: 5.5 },
    { min: 16, max: 17, band: 5.0 },
    { min: 13, max: 15, band: 4.5 },
    { min: 10, max: 12, band: 4.0 },
    { min: 0, max: 9, band: 3.5 },
  ],
  'academic-reading': [
    { min: 39, max: 40, band: 9.0 },
    { min: 37, max: 38, band: 8.5 },
    { min: 35, max: 36, band: 8.0 },
    { min: 33, max: 34, band: 7.5 },
    { min: 30, max: 32, band: 7.0 },
    { min: 27, max: 29, band: 6.5 },
    { min: 23, max: 26, band: 6.0 },
    { min: 19, max: 22, band: 5.5 },
    { min: 15, max: 18, band: 5.0 },
    { min: 13, max: 14, band: 4.5 },
    { min: 10, max: 12, band: 4.0 },
    { min: 0, max: 9, band: 3.5 },
  ],
  'gt-reading': [
    { min: 40, max: 40, band: 9.0 },
    { min: 39, max: 39, band: 8.5 },
    { min: 37, max: 38, band: 8.0 },
    { min: 36, max: 36, band: 7.5 },
    { min: 34, max: 35, band: 7.0 },
    { min: 32, max: 33, band: 6.5 },
    { min: 30, max: 31, band: 6.0 },
    { min: 27, max: 29, band: 5.5 },
    { min: 23, max: 26, band: 5.0 },
    { min: 19, max: 22, band: 4.5 },
    { min: 15, max: 18, band: 4.0 },
    { min: 0, max: 14, band: 3.5 },
  ],
}

export const TRAP_CATALOG = {
  'l-self-correction': {
    label: 'Self-Correction / Changed Mind',
    skill: 'listening',
    studyUnit: 'l-03',
    summary: 'Speaker states an initial detail, then revises it after a pivot cue.',
  },
  'l-time-shift': {
    label: 'Past vs. Present vs. Future Shift',
    skill: 'listening',
    studyUnit: 'l-03',
    summary: 'Audio mentions what used to happen or is planned later rather than the current fact asked.',
  },
  'l-spelling-number': {
    label: 'Spelling, Plural or Word Limit',
    skill: 'listening',
    studyUnit: 'l-02',
    summary: 'Lost mark due to spelling accuracy, missed plural -s, or exceeding the word/number cap.',
  },
  'l-map-orientation': {
    label: 'Map Orientation & Spatial Anchor',
    skill: 'listening',
    studyUnit: 'l-04',
    summary: 'Lost position relative to the entrance anchor, compass direction, or opposite vs. adjacent.',
  },
  'l-speaker-veto': {
    label: 'Part 3 Speaker Veto / Agreement',
    skill: 'listening',
    studyUnit: 'l-06',
    summary: 'Picked an early proposal that another speaker politely rejected before reaching consensus.',
  },
  'l-paraphrase-signpost': {
    label: 'Paraphrase Gap / Lecture Signpost',
    skill: 'listening',
    studyUnit: 'l-07',
    summary: 'Waited for exact question wording instead of tracking synonym phrasing or lecture signposts.',
  },
  'r-false-vs-ng': {
    label: 'False vs. Not Given Boundary',
    skill: 'reading',
    studyUnit: 'r-03',
    summary: 'Confused an unstated claim or missing comparison (Not Given) with a direct contradiction (False).',
  },
  'r-qualifier-scope': {
    label: 'Extreme Qualifier / Scope Shift',
    skill: 'reading',
    studyUnit: 'r-03',
    summary: 'Missed an absolute word (only, always, all) clashing with hedged passage language (often, some).',
  },
  'r-writer-vs-cited': {
    label: 'Writer View vs. Cited Voice',
    skill: 'reading',
    studyUnit: 'r-04',
    summary: 'Attributed a quoted critic or researcher opinion to the writer.',
  },
  'r-detail-vs-heading': {
    label: 'Matching Headings Detail Decoy',
    skill: 'reading',
    studyUnit: 'r-05',
    summary: 'Chose a heading matching one minor sentence instead of the paragraph-wide main aim.',
  },
  'r-nonlinear-scan': {
    label: 'Out-of-Order Paragraph / Feature Match',
    skill: 'reading',
    studyUnit: 'r-06',
    summary: 'Assumed sequential passage order on a non-linear matching task.',
  },
  'r-wordbank-grammar': {
    label: 'Completion Grammar Fit / Word Bank',
    skill: 'reading',
    studyUnit: 'r-07',
    summary: 'Missed grammatical slot fit, adjacent-word duplication, or synonym mapping from a word bank.',
  },
  'r-mcq-decoy': {
    label: 'Keyword-Spotting MCQ Decoy',
    skill: 'reading',
    studyUnit: 'r-08',
    summary: 'Selected a distractor containing verbatim words from the passage rather than the paraphrased truth.',
  },
}

export function rawToBand(rawScore, scale = 'listening') {
  const table = BAND_TABLES[scale] || BAND_TABLES.listening
  const clamped = Math.max(0, Math.min(40, Math.round(Number(rawScore) || 0)))
  const row = table.find((r) => clamped >= r.min && clamped <= r.max) || table[table.length - 1]
  return {
    raw: clamped,
    band: row.band,
    formatted: row.band.toFixed(1),
    rangeNote: 'Official scores can vary by +/-1 raw mark across equated test versions.',
  }
}

export function roundIeltsOverall(scores) {
  const valid = scores.map(Number).filter((n) => Number.isFinite(n) && n >= 0 && n <= 9)
  if (!valid.length) return 0
  const avg = valid.reduce((a, b) => a + b, 0) / valid.length
  return Math.round(avg * 2) / 2
}

/**
 * Inside Writing & Speaking, four criteria average down on 0.25/0.75 deficits
 * (e.g., 7,7,7,6 = 6.75 -> 6.5; 7,7,6,6 = 6.5 -> 6.5).
 */
export function roundCriteriaScore(fourCriteria) {
  const valid = fourCriteria.map(Number).filter((n) => Number.isFinite(n))
  if (!valid.length) return 0
  const avg = valid.reduce((a, b) => a + b, 0) / valid.length
  return Math.floor(avg * 2 + 1e-9) / 2
}

export function computeWritingBand(task1Band, task2Band) {
  const weighted = Number(task1Band) * (1 / 3) + Number(task2Band) * (2 / 3)
  return Math.floor(weighted * 2 + 1e-9) / 2
}

export function normaliseAnswer(value) {
  return String(value ?? '')
    .trim()
    .toUpperCase()
    .replace(/[.,!?;:]+$/g, '')
    .replace(/\s+/g, ' ')
}

export function normaliseMultiAnswer(value) {
  return String(value ?? '')
    .split(',')
    .map((p) => normaliseAnswer(p))
    .filter(Boolean)
    .sort()
    .join(',')
}

export function isQuestionCorrect(question, rawEntered) {
  if (!question) return false
  if (question.kind === 'multi') {
    const entered = normaliseMultiAnswer(rawEntered)
    const expected = normaliseMultiAnswer(question.answer)
    return Boolean(entered) && entered === expected
  }
  const entered = normaliseAnswer(rawEntered)
  if (!entered) return false
  if (question.maxWords && ['gap', 'short', 'table', 'flowchart', 'diagram'].includes(question.kind)) {
    const words = entered.split(/\s+/).filter(Boolean).length
    if (words > question.maxWords) return false
  }
  const accepted = Array.isArray(question.acceptedAnswers) && question.acceptedAnswers.length
    ? question.acceptedAnswers
    : [question.answer]
  return accepted.some((candidate) => normaliseAnswer(candidate) === entered)
}

export function gradeObjectiveQuestions(questions, answers = {}, scale = null) {
  const items = (questions ?? []).map((q) => {
    const entered = answers[q.id] ?? ''
    const correct = isQuestionCorrect(q, entered)
    return { ...q, entered, correct }
  })
  const correctCount = items.filter((i) => i.correct).length
  const total = items.length

  // Aggregate missed traps & remedial study units
  const trapCounts = {}
  const remedialCounts = {}
  for (const item of items) {
    if (item.correct) continue
    if (item.trapType) {
      trapCounts[item.trapType] = (trapCounts[item.trapType] || 0) + 1
    }
    if (item.remedialUnit) {
      remedialCounts[item.remedialUnit] = (remedialCounts[item.remedialUnit] || 0) + 1
    }
  }

  const traps = Object.entries(trapCounts)
    .map(([trapType, count]) => ({
      trapType,
      count,
      ...(TRAP_CATALOG[trapType] || {
        label: trapType,
        studyUnit: null,
        summary: 'Review this pattern in Study mode.',
      }),
    }))
    .sort((a, b) => b.count - a.count)

  const bandInfo = scale && total === 40 ? rawToBand(correctCount, scale) : null

  return {
    items,
    correctCount,
    total,
    accuracyPct: total ? Math.round((correctCount / total) * 100) : 0,
    bandInfo,
    traps,
    remedialCounts,
  }
}

export function countWords(text) {
  const cleaned = String(text ?? '').trim()
  if (!cleaned) return 0
  return cleaned.split(/\s+/).filter(Boolean).length
}

export function formatTimer(seconds) {
  const safe = Math.max(0, Math.floor(Number(seconds) || 0))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
