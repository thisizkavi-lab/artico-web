/**
 * Artico IELTS Simulation Indicative Scoring & Diagnostic Engine
 * Uses official IELTS average raw-to-band benchmarks with explicit equating caveats.
 * NEVER fabricates official band scores for Writing or Speaking.
 */

import { isQuestionCorrect } from '../ieltsState.js'

// Official indicative average raw score tables (/40)
// Source: IELTS Scoring in Detail (ielts.org): actual form cutoffs vary slightly via equating.
const LISTENING_TABLE = [
  [39, '9.0'], [37, '8.5'], [35, '8.0'], [32, '7.5'], [30, '7.0'],
  [26, '6.5'], [23, '6.0'], [18, '5.5'], [16, '5.0'], [13, '4.5'], [10, '4.0'],
]

const ACADEMIC_READING_TABLE = [
  [39, '9.0'], [37, '8.5'], [35, '8.0'], [33, '7.5'], [30, '7.0'],
  [27, '6.5'], [23, '6.0'], [19, '5.5'], [15, '5.0'], [13, '4.5'], [10, '4.0'],
]

const GT_READING_TABLE = [
  [40, '9.0'], [39, '8.5'], [37, '8.0'], [36, '7.5'], [34, '7.0'],
  [32, '6.5'], [30, '6.0'], [27, '5.5'], [23, '5.0'], [19, '4.5'], [15, '4.0'],
]

export function indicativeBandRange(rawScore, kind) {
  const table = kind === 'listening'
    ? LISTENING_TABLE
    : kind === 'gt-reading'
    ? GT_READING_TABLE
    : ACADEMIC_READING_TABLE

  for (let i = 0; i < table.length; i++) {
    const [minRaw, band] = table[i]
    if (rawScore >= minRaw) {
      const lowerBand = i < table.length - 1 ? table[i + 1][1] : band
      return {
        indicative: band,
        rangeLabel: rawScore === minRaw && rawScore < 40 && i < table.length - 1
          ? `Approx. Band ${lowerBand} to ${band}`
          : `Approx. Band ${band}`,
        caveat:
          'Indicative estimate from published average raw benchmarks. Official IELTS test forms use psychometric equating, so exact cutoffs vary by 1 to 2 marks across live test versions. This simulation does not certify a band.',
      }
    }
  }
  return {
    indicative: '< 4.0',
    rangeLabel: 'Below Band 4.0 indicative range',
    caveat:
      'Indicative estimate only. Use the error breakdown below to target specific Study lessons before retrying an unfamiliar form.',
  }
}

export function gradeSimulationSection(questions, answers) {
  const results = questions.map((q) => ({
    ...q,
    entered: answers[q.id] ?? '',
    correct: isQuestionCorrect(q, answers[q.id]),
  }))
  const correctCount = results.filter((r) => r.correct).length
  const unansweredCount = results.filter((r) => !String(r.entered).trim()).length

  // Aggregate missed questions by remedial Study unit for targeted diagnosis
  const repairMap = new Map()
  for (const r of results) {
    if (!r.correct && r.remedialUnit) {
      const existing = repairMap.get(r.remedialUnit) || {
        unitId: r.remedialUnit,
        count: 0,
        errorTags: new Set(),
        questionNums: [],
      }
      existing.count += 1
      if (r.errorTag) existing.errorTags.add(r.errorTag)
      existing.questionNums.push(r.num)
      repairMap.set(r.remedialUnit, existing)
    }
  }

  const repairs = Array.from(repairMap.values())
    .sort((a, b) => b.count - a.count)
    .map((entry) => ({
      unitId: entry.unitId,
      count: entry.count,
      errorTags: Array.from(entry.errorTags),
      questionNums: entry.questionNums,
    }))

  return {
    results,
    total: questions.length,
    correctCount,
    unansweredCount,
    repairs,
  }
}

export const WRITING_CRITERIA_CHECKLIST = {
  academicT1: [
    { code: 'TA', label: 'Clear, data-free Overview', check: 'Did I summarise the main trends, extremes, or stages in a clear overview without inventing external causes?' },
    { code: 'TA', label: 'Accurate Selective Data', check: 'Did I report units accurately (distinguishing percentage points from relative increases) and avoid listing every single cell mechanically?' },
    { code: 'CC', label: 'Logical Grouping', check: 'Did I group related categories or time phases into logical paragraphs rather than writing one undifferentiated block?' },
    { code: 'LR', label: 'Precision Over Flair', check: 'Did I use natural comparative and trend vocabulary accurately rather than forced dramatic synonyms?' },
    { code: 'GRA', label: 'Tense & Number Control', check: 'Did my tenses match the time span cleanly and stay free of frequent article/agreement slips?' },
  ],
  gtT1: [
    { code: 'TA', label: 'Immediate Purpose & All Bullets', check: 'Did I state my reason for writing in Sentence 1 and extend every single bullet point (including dual obligations)?' },
    { code: 'TA', label: 'Consistent Register', check: 'Does my tone stay consistent from salutation to sign-off (Formal: Dear Sir or Madam / Yours faithfully; Semi-formal: Dear Ms X / Yours sincerely; Informal: warm natural contractions)?' },
    { code: 'CC', label: 'Clear Paragraph Functions', check: 'Does each paragraph serve one transparent communicative job with natural transitions?' },
    { code: 'LR', label: 'Natural Functional Phrasing', check: 'Did I avoid register clashes (slang in formal letters or stiff legalese in letters to friends)?' },
    { code: 'GRA', label: 'Polite Modality & Accuracy', check: 'Did I use accurate indirect requests, conditionals, and tense shifts across past events and future requests?' },
  ],
  task2: [
    { code: 'TR', label: 'Every Command Answered', check: 'Did I fulfil every obligation of the prompt (e.g., both views + my own clear position throughout, not hidden until the final sentence)?' },
    { code: 'TR', label: 'Explicit Causal Mechanisms', check: 'Did I develop fewer ideas deeply (Claim → Mechanism → Plausible Example) rather than listing superficial points?' },
    { code: 'CC', label: 'Referential Cohesion', check: 'Did I chain ideas through referencing ("this shift", "such policies") rather than stacking mechanical front-linkers ("Firstly / Furthermore / Moreover")?' },
    { code: 'LR', label: 'Authentic Collocations', check: 'Did I use topic-accurate vocabulary and avoid memorised clichés ("every coin has two sides", "hot topic")?' },
    { code: 'GRA', label: 'Controlled Complex Structures', check: 'Did I vary clause structures (concessions, conditionals, relative clauses) accurately without punctuation splices?' },
  ],
}

export const SPEAKING_CRITERIA_CHECKLIST = [
  { code: 'FC', label: 'Clause-Boundary Fluency', check: 'Did my pauses occur mostly while selecting ideas at clause boundaries rather than mid-phrase while searching for basic words?' },
  { code: 'LR', label: 'Natural Precision', check: 'Did I use concrete, natural topic vocabulary and measured hedging ("tends to", "in many cases") instead of forced idioms?' },
  { code: 'GRA', label: 'Flexible Tense & Complex Control', check: 'Did I control past/present/future shifts in Part 2 and concessions/conditionals in Part 3 without frequent breakdown?' },
  { code: 'P', label: 'Listener Impact & Chunking', check: 'Were my breath groups, contrastive stress, and word-final consonants clear enough to follow effortlessly (regardless of accent)?' },
]
