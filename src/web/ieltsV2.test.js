import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

import {
  computeWritingBand,
  countWords,
  gradeObjectiveQuestions,
  isQuestionCorrect,
  rawToBand,
  roundCriteriaScore,
  roundIeltsOverall,
  TRAP_CATALOG,
} from './ielts/ieltsScoring.js'
import {
  emptyIeltsStore,
  IELTS_V2_STORAGE_KEY,
  loadIeltsV2,
  sanitiseIeltsV2,
  saveIeltsV2,
} from './ielts/ieltsStorage.js'
import { resolveIeltsAudioUrl } from './ielts/ieltsAudio.js'
import { OVERVIEW_LESSONS } from './ielts/data/overviewCurriculum.js'
import { LISTENING_LESSONS } from './ielts/data/listeningCurriculum.js'
import { READING_LESSONS } from './ielts/data/readingCurriculum.js'
import { WRITING_LESSONS } from './ielts/data/writingCurriculum.js'
import { SPEAKING_LESSONS } from './ielts/data/speakingCurriculum.js'
import { LISTENING_PRACTICE_TASKS } from './ielts/data/listeningPracticeBank.js'
import { READING_PRACTICE_TASKS } from './ielts/data/readingPracticeBank.js'
import { WRITING_PRACTICE_TASKS } from './ielts/data/writingPracticeBank.js'
import { SPEAKING_PRACTICE_TASKS } from './ielts/data/speakingPracticeBank.js'
import { GUIDED_TEST_SETS } from './ielts/data/guidedTestsData.js'
import { MOCK_EXAM_FORMS } from './ielts/data/mockFormsData.js'
import { AUDIO_TIMINGS_V2 } from './ielts/data/audioTimingsV2.js'
import {
  COLLOCATION_PATTERNS,
  GRAMMAR_REPAIRS,
  LANGUAGE_BANK_TABS,
  PRECISION_CONCEPTS,
  REGISTER_GUIDE,
  SPEAKING_DISCOURSE_FRAMES,
  TASK1_VISUAL_FRAMES,
} from './ielts/data/languageBank.js'

const ALL_STUDY_LESSONS = [
  ...OVERVIEW_LESSONS,
  ...LISTENING_LESSONS,
  ...READING_LESSONS,
  ...WRITING_LESSONS,
  ...SPEAKING_LESSONS,
]
const STUDY_UNIT_IDS = new Set(ALL_STUDY_LESSONS.map((u) => u.id))

function normQuote(str) {
  return String(str ?? '')
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

function publicAudioExists(relPath) {
  assert.ok(typeof relPath === 'string' && relPath.length > 0, 'Audio path must be non-empty')
  assert.ok(!relPath.startsWith('/'), `Audio path must NOT have a leading slash: ${relPath}`)
  return existsSync(new URL('../../public/' + relPath, import.meta.url))
}

test('IELTS v2 official 2026 scoring, conversion tables, criteria rounding, and Writing 1/3+2/3 math', () => {
  // Raw-to-band benchmarks
  assert.equal(rawToBand(40, 'listening').band, 9.0)
  assert.equal(rawToBand(30, 'listening').band, 7.0)
  assert.equal(rawToBand(23, 'listening').band, 6.0)

  assert.equal(rawToBand(40, 'academic-reading').band, 9.0)
  assert.equal(rawToBand(30, 'academic-reading').band, 7.0)
  assert.equal(rawToBand(27, 'academic-reading').band, 6.5)

  assert.equal(rawToBand(40, 'gt-reading').band, 9.0)
  assert.equal(rawToBand(34, 'gt-reading').band, 7.0)
  assert.equal(rawToBand(30, 'gt-reading').band, 6.0)

  // Overall .25/.75 round-up rule
  assert.equal(roundIeltsOverall([6.5, 6.5, 6.0, 6.0]), 6.5) // 6.25 -> 6.5
  assert.equal(roundIeltsOverall([7.0, 7.0, 6.5, 6.5]), 7.0) // 6.75 -> 7.0
  assert.equal(roundIeltsOverall([6.5, 6.0, 6.0, 6.0]), 6.0) // 6.125 -> 6.0

  // Inside Writing/Speaking 4 criteria round DOWN on .25/.75 deficits
  assert.equal(roundCriteriaScore([7, 7, 7, 6]), 6.5) // 6.75 -> 6.5
  assert.equal(roundCriteriaScore([7, 7, 6, 6]), 6.5) // 6.5 -> 6.5
  assert.equal(roundCriteriaScore([7, 6, 6, 6]), 6.0) // 6.25 -> 6.0

  // Writing 1/3 Task 1 + 2/3 Task 2 weighting
  assert.equal(computeWritingBand(6.0, 7.0), 6.5) // 6.666 -> 6.5
  assert.equal(computeWritingBand(6.5, 7.5), 7.0) // 7.166 -> 7.0
  assert.equal(computeWritingBand(7.0, 8.0), 7.5) // 7.666 -> 7.5
  assert.equal(computeWritingBand(7.5, 7.5), 7.5)

  // Grading edge cases: multi-select order invariance & maxWords enforcement
  assert.equal(isQuestionCorrect({ kind: 'multi', answer: 'B,D' }, 'd, b'), true)
  assert.equal(isQuestionCorrect({ kind: 'multi', answer: 'B,D' }, 'B,C'), false)
  assert.equal(isQuestionCorrect({ kind: 'gap', maxWords: 1, answer: 'Whitfield' }, 'whitfield.'), true)
  assert.equal(isQuestionCorrect({ kind: 'gap', maxWords: 1, answer: 'Whitfield' }, 'Mr Whitfield'), false)

  // BASE_URL-safe audio URL resolver never starts with bare /audio when mounted under subpath
  assert.ok(resolveIeltsAudioUrl('audio/ielts/v2/lp-p1-1.mp3').endsWith('audio/ielts/v2/lp-p1-1.mp3'))
})

test('IELTS v2 storage persists track, plan, completed lessons, practice, guided, and mock attempts across reloads', () => {
  assert.notEqual(IELTS_V2_STORAGE_KEY, 'artico.web.learning.v1')
  assert.deepEqual(loadIeltsV2({ getItem() { throw new Error('blocked') } }), emptyIeltsStore())
  assert.deepEqual(loadIeltsV2({ getItem() { return '{corrupt' } }), emptyIeltsStore())
  assert.deepEqual(sanitiseIeltsV2({ version: 1 }), emptyIeltsStore())

  const mem = new Map()
  const storage = {
    getItem: (k) => mem.get(k) ?? null,
    setItem: (k, v) => mem.set(k, v),
  }
  const sample = {
    ...emptyIeltsStore(),
    track: 'gt',
    plan: { targetBand: '8.0', examDate: '2026-10-12', weeklyHours: '10', focusSkill: 'reading', note: 'Focus on GT Section 3' },
    completedLessons: { 'ov-01': 1700000001000, 'l-03': 1700000002000 },
    mockAttempts: [
      {
        id: 'mk-01',
        formId: 'form-gt-01',
        formTitle: 'CD-IELTS Mock Form 01 · General Training',
        track: 'gt',
        sitting: 'full',
        status: 'completed',
        stage: 'report',
        startedAt: 1700000000000,
        completedAt: 1700005000000,
        stageDeadline: null,
        listeningAnswers: { 'gt01-l1': 'Gallagher' },
        readingAnswers: { 'gt01-r1': 'TRUE' },
        writingAnswers: { 'gt01-w1': 'Dear Sir or Madam,' },
        speakingNotes: { p2: 'Keywords' },
        speakingAudit: {},
        flags: ['gt01-r1'],
        highlights: [{ id: 'hl-1', passageId: 's1', paragraphId: 'a', text: 'key evidence', note: 'check' }],
        listeningPlayedParts: ['p1'],
        report: { listening: { correctCount: 34, total: 40 } },
      },
    ],
  }
  saveIeltsV2(storage, sample)
  const restored = loadIeltsV2(storage)
  assert.equal(restored.track, 'gt')
  assert.equal(restored.plan.targetBand, '8.0')
  assert.equal(restored.completedLessons['l-03'], 1700000002000)
  assert.equal(restored.mockAttempts.length, 1)
  assert.equal(restored.mockAttempts[0].report.listening.correctCount, 34)
  assert.equal(restored.mockAttempts[0].highlights[0].text, 'key evidence')
})

test('IELTS v2 Study curriculum contains all 44 structured units across Module 0 and all 4 skills', () => {
  assert.equal(OVERVIEW_LESSONS.length, 8, 'Overview should have 8 lessons')
  assert.equal(LISTENING_LESSONS.length, 8, 'Listening should have 8 lessons')
  assert.equal(READING_LESSONS.length, 10, 'Reading should have 10 lessons (8 shared + 1 AC + 1 GT)')
  assert.equal(WRITING_LESSONS.length, 12, 'Writing should have 12 lessons (4 AC + 3 GT + 5 shared)')
  assert.equal(SPEAKING_LESSONS.length, 6, 'Speaking should have 6 lessons')
  assert.equal(ALL_STUDY_LESSONS.length, 44)
  assert.equal(STUDY_UNIT_IDS.size, 44, 'Every Study lesson ID must be unique')

  for (const unit of ALL_STUDY_LESSONS) {
    assert.ok(unit.title && (unit.summary || unit.lead), `${unit.id} missing title or summary/lead`)
    assert.ok(Array.isArray(unit.sections) && unit.sections.length >= 1, `${unit.id} must have structured sections`)
    assert.ok(
      (Array.isArray(unit.keyTakeaways) && unit.keyTakeaways.length >= 2) ||
        (unit.check && typeof unit.check.prompt === 'string') ||
        typeof unit.widget === 'string',
      `${unit.id} must have key takeaways, comprehension check, or interactive widget`
    )
  }

  for (const unit of LISTENING_LESSONS) {
    if (unit.workedLab?.audio) {
      assert.ok(publicAudioExists(unit.workedLab.audio), `Missing Listening Study audio: ${unit.workedLab.audio}`)
    }
  }
  for (const unit of SPEAKING_LESSONS) {
    if (unit.workedLab?.audio) {
      assert.ok(publicAudioExists(unit.workedLab.audio), `Missing Speaking Study audio: ${unit.workedLab.audio}`)
    }
  }

  // Searchable Language & Criteria Bank has all 6 sections populated
  assert.equal(LANGUAGE_BANK_TABS.length, 6)
  assert.ok(PRECISION_CONCEPTS.length >= 40)
  assert.ok(COLLOCATION_PATTERNS.length >= 50)
  assert.ok(TASK1_VISUAL_FRAMES.length >= 5)
  assert.ok(SPEAKING_DISCOURSE_FRAMES.length >= 4)
  assert.ok(GRAMMAR_REPAIRS.length >= 15)
  assert.ok(REGISTER_GUIDE.length >= 8)
})

test('IELTS v2 Practice Bank has full exam-length drills across all 4 skills with verified audio and evidence quotes', () => {
  // Listening: 8 sets, 80 questions, valid audio + transcript IDs
  assert.equal(LISTENING_PRACTICE_TASKS.length, 8)
  let listeningQCount = 0
  for (const task of LISTENING_PRACTICE_TASKS) {
    assert.ok(publicAudioExists(task.audio), `Missing Listening Practice audio: ${task.audio}`)
    assert.ok(AUDIO_TIMINGS_V2[task.audio]?.duration > 40, `Missing/short timing manifest for ${task.audio}`)
    const lineIds = new Set(task.transcript.map((l) => l.id))
    assert.equal(task.questions.length, 10, `${task.id} should have 10 questions`)
    listeningQCount += task.questions.length
    for (const q of task.questions) {
      assert.ok(lineIds.has(q.paragraph), `${task.id}/${q.id} missing transcript line ${q.paragraph}`)
      assert.ok(STUDY_UNIT_IDS.has(q.remedialUnit), `${task.id}/${q.id} invalid remedialUnit ${q.remedialUnit}`)
      assert.ok(TRAP_CATALOG[q.trapType], `${task.id}/${q.id} invalid trapType ${q.trapType}`)
    }
    const perfect = Object.fromEntries(task.questions.map((q) => [q.id, q.answer]))
    assert.equal(gradeObjectiveQuestions(task.questions, perfect).correctCount, 10, `${task.id} perfect grading failed`)
  }
  assert.equal(listeningQCount, 80)

  // Reading: 12 sets (6 AC + 6 GT), >= 750w AC passages, all 11 official types, 100% verbatim evidence quotes
  assert.equal(READING_PRACTICE_TASKS.length, 12)
  const acSets = READING_PRACTICE_TASKS.filter((t) => t.track === 'academic')
  const gtSets = READING_PRACTICE_TASKS.filter((t) => t.track === 'gt')
  assert.equal(acSets.length, 6)
  assert.equal(gtSets.length, 6)
  const seenKinds = new Set()
  for (const task of READING_PRACTICE_TASKS) {
    const totalWords = task.passage.reduce((sum, p) => sum + countWords(p.text), 0)
    if (task.track === 'academic') {
      assert.ok(totalWords >= 750, `${task.id} Academic passage too short (${totalWords}w)`)
    } else if (task.part === 3) {
      assert.ok(totalWords >= 700, `${task.id} GT Section 3 passage too short (${totalWords}w)`)
    }
    const paraById = Object.fromEntries(task.passage.map((p) => [p.id, p.text]))
    for (const q of task.questions) {
      seenKinds.add(q.kind)
      assert.ok(paraById[q.paragraph], `${task.id}/${q.id} missing paragraph ${q.paragraph}`)
      if (q.evidenceQuote) {
        assert.ok(
          normQuote(paraById[q.paragraph]).includes(normQuote(q.evidenceQuote)),
          `${task.id}/${q.id} evidenceQuote not verbatim in paragraph ${q.paragraph}: "${q.evidenceQuote}"`
        )
      }
      assert.ok(STUDY_UNIT_IDS.has(q.remedialUnit), `${task.id}/${q.id} invalid remedialUnit ${q.remedialUnit}`)
    }
    const perfect = Object.fromEntries(task.questions.map((q) => [q.id, q.answer]))
    assert.equal(gradeObjectiveQuestions(task.questions, perfect).correctCount, task.questions.length, `${task.id} perfect grading failed`)
  }
  for (const requiredKind of ['tfng', 'ynng', 'headings', 'matching-info', 'matching-features', 'sentence-endings', 'gap', 'wordbank', 'mcq', 'multi', 'short']) {
    assert.ok(seenKinds.has(requiredKind), `Reading practice bank missing official question kind: ${requiredKind}`)
  }

  // Writing: 24 prompts (8 AC T1 + 6 GT T1 + 10 T2), full exam-length Band 8 models
  assert.equal(WRITING_PRACTICE_TASKS.length, 24)
  const wAcT1 = WRITING_PRACTICE_TASKS.filter((t) => t.track === 'academic' && t.part === 1)
  const wGtT1 = WRITING_PRACTICE_TASKS.filter((t) => t.track === 'gt' && t.part === 1)
  const wT2 = WRITING_PRACTICE_TASKS.filter((t) => t.part === 2)
  assert.equal(wAcT1.length, 8)
  assert.equal(wGtT1.length, 6)
  assert.equal(wT2.length, 10)
  const modelWordCount = (model) => {
    if (typeof model === 'string') return countWords(model)
    if (model && Array.isArray(model.paragraphs)) {
      return countWords(model.paragraphs.map((p) => (typeof p === 'string' ? p : p.text || '')).join(' '))
    }
    return 0
  }
  for (const task of wAcT1) {
    assert.ok(task.visual && task.visual.kind, `${task.id} Academic Task 1 must include SVG visual spec`)
    assert.ok(modelWordCount(task.band8Model) >= 165, `${task.id} Band 8 model too short (${modelWordCount(task.band8Model)}w)`)
  }
  for (const task of wGtT1) {
    assert.ok(modelWordCount(task.band8Model) >= 165, `${task.id} GT Letter Band 8 model too short (${modelWordCount(task.band8Model)}w)`)
  }
  for (const task of wT2) {
    assert.ok(modelWordCount(task.band8Model) >= 260, `${task.id} Task 2 Band 8 model too short (${modelWordCount(task.band8Model)}w)`)
  }

  // Speaking: 20 sets (6 P1 + 8 P2 + 6 P3) with audio on disk and full ~1:50 Part 2 models
  assert.equal(SPEAKING_PRACTICE_TASKS.length, 20)
  for (const task of SPEAKING_PRACTICE_TASKS) {
    if (task.examinerAudio) assert.ok(publicAudioExists(task.examinerAudio), `Missing Speaking audio: ${task.examinerAudio}`)
    if (task.modelAudio) assert.ok(publicAudioExists(task.modelAudio), `Missing Speaking model audio: ${task.modelAudio}`)
    if (task.part === 2) {
      assert.ok(countWords(task.cueCard?.modelTranscript) >= 245, `${task.id} Part 2 model too short for ~1:50 delivery`)
    }
  }
})

test('IELTS v2 has 4 unseen Annotated Guided Tests with verified audio, quotes, and trap taxonomy', () => {
  assert.equal(GUIDED_TEST_SETS.length, 4)
  assert.equal(GUIDED_TEST_SETS.filter((s) => s.track === 'academic').length, 2)
  assert.equal(GUIDED_TEST_SETS.filter((s) => s.track === 'gt').length, 2)

  for (const set of GUIDED_TEST_SETS) {
    assert.ok(publicAudioExists(set.listening.audio), `Missing Guided Listening audio: ${set.listening.audio}`)
    assert.ok(publicAudioExists(set.speaking.modelAudio), `Missing Guided Speaking audio: ${set.speaking.modelAudio}`)
    assert.equal(set.listening.questions.length, 6)
    assert.equal(set.reading.questions.length, 6)

    const tIds = new Set(set.listening.transcript.map((l) => l.id))
    for (const q of set.listening.questions) {
      assert.ok(tIds.has(q.paragraph), `${set.id}/${q.id} missing transcript line ${q.paragraph}`)
      assert.ok(TRAP_CATALOG[q.trapType], `${set.id}/${q.id} invalid trapType ${q.trapType}`)
      assert.ok(STUDY_UNIT_IDS.has(q.remedialUnit), `${set.id}/${q.id} invalid remedialUnit ${q.remedialUnit}`)
      assert.ok(q.checkpoint && (q.trapAutopsy || q.autopsy), `${set.id}/${q.id} missing checkpoint or trapAutopsy`)
    }

    const rById = Object.fromEntries(set.reading.passage.map((p) => [p.id, p.text]))
    for (const q of set.reading.questions) {
      assert.ok(rById[q.paragraph], `${set.id}/${q.id} missing reading paragraph ${q.paragraph}`)
      assert.ok(
        normQuote(rById[q.paragraph]).includes(normQuote(q.evidenceQuote)),
        `${set.id}/${q.id} evidenceQuote not verbatim in paragraph ${q.paragraph}`
      )
      assert.ok(TRAP_CATALOG[q.trapType], `${set.id}/${q.id} invalid trapType ${q.trapType}`)
      assert.ok(STUDY_UNIT_IDS.has(q.remedialUnit), `${set.id}/${q.id} invalid remedialUnit ${q.remedialUnit}`)
    }
  }
})

test('IELTS v2 has 4 full unseen 40L/40R/2W/3S CD-IELTS Mock Forms with zero broken keys, audio, or links', () => {
  assert.equal(MOCK_EXAM_FORMS.length, 4)
  assert.equal(MOCK_EXAM_FORMS.filter((f) => f.track === 'academic').length, 2)
  assert.equal(MOCK_EXAM_FORMS.filter((f) => f.track === 'gt').length, 2)

  const seenPassageTitles = new Set()
  const seenWritingPrompts = new Set()

  for (const form of MOCK_EXAM_FORMS) {
    assert.equal(form.listening.reviewSeconds, 120)
    assert.equal(form.listening.parts.length, 4)
    const lQs = form.listening.parts.flatMap((part) => {
      assert.ok(publicAudioExists(part.audio), `Missing Mock Listening audio: ${part.audio}`)
      assert.equal(part.questions.length, 10, `${form.id} ${part.id} must have 10 questions`)
      const lineIds = new Set(part.transcript.map((t) => t.id))
      for (const q of part.questions) {
        assert.ok(lineIds.has(q.paragraph), `${form.id}/${q.id} missing transcript line ${q.paragraph}`)
        assert.ok(STUDY_UNIT_IDS.has(q.remedialUnit), `${form.id}/${q.id} invalid remedialUnit ${q.remedialUnit}`)
        assert.ok(TRAP_CATALOG[q.trapType], `${form.id}/${q.id} invalid trapType ${q.trapType}`)
      }
      return part.questions
    })
    assert.equal(lQs.length, 40)
    assert.deepEqual(lQs.map((q) => q.num), Array.from({ length: 40 }, (_, i) => i + 1))

    assert.equal(form.reading.passages.length, 3)
    const rQs = form.reading.passages.flatMap((pass) => {
      assert.ok(!seenPassageTitles.has(pass.title), `Duplicate Mock Reading passage title: ${pass.title}`)
      seenPassageTitles.add(pass.title)
      const paraIds = new Set(pass.paragraphs.map((p) => p.id))
      for (const q of pass.questions) {
        assert.ok(paraIds.has(q.paragraph), `${form.id}/${q.id} missing paragraph ${q.paragraph}`)
        assert.ok(STUDY_UNIT_IDS.has(q.remedialUnit), `${form.id}/${q.id} invalid remedialUnit ${q.remedialUnit}`)
        assert.ok(TRAP_CATALOG[q.trapType], `${form.id}/${q.id} invalid trapType ${q.trapType}`)
      }
      return pass.questions
    })
    assert.equal(rQs.length, 40)
    assert.deepEqual(rQs.map((q) => q.num), Array.from({ length: 40 }, (_, i) => i + 1))

    // Perfect 40/40 grading -> Band 9.0
    const perfectL = Object.fromEntries(lQs.map((q) => [q.id, q.answer]))
    const perfectR = Object.fromEntries(rQs.map((q) => [q.id, q.answer]))
    const lRes = gradeObjectiveQuestions(lQs, perfectL, 'listening')
    const rRes = gradeObjectiveQuestions(rQs, perfectR, form.track === 'gt' ? 'gt-reading' : 'academic-reading')
    assert.equal(lRes.correctCount, 40, `${form.id} perfect Listening failed`)
    assert.equal(lRes.bandInfo.band, 9.0)
    assert.equal(rRes.correctCount, 40, `${form.id} perfect Reading failed`)
    assert.equal(rRes.bandInfo.band, 9.0)

    // Writing & Speaking integrity
    assert.equal(form.writing.tasks.length, 2)
    assert.equal(form.writing.tasks[0].minWords, 150)
    assert.equal(form.writing.tasks[1].minWords, 250)
    assert.ok(!seenWritingPrompts.has(form.writing.tasks[1].prompt), `Duplicate Mock Task 2 prompt in ${form.id}`)
    seenWritingPrompts.add(form.writing.tasks[1].prompt)
    if (form.track === 'academic') {
      assert.ok(form.writing.tasks[0].visual, `${form.id} Academic Task 1 missing SVG visual`)
    }
    assert.ok(countWords(form.writing.tasks[0].band8Reference) >= 165, `${form.id} Task 1 Band 8 ref too short`)
    assert.ok(countWords(form.writing.tasks[1].band8Reference) >= 255, `${form.id} Task 2 Band 8 ref too short`)

    assert.ok(publicAudioExists(form.speaking.part1.audio), `Missing Mock Speaking P1 audio in ${form.id}`)
    assert.ok(publicAudioExists(form.speaking.part2.audio), `Missing Mock Speaking P2 audio in ${form.id}`)
    assert.ok(publicAudioExists(form.speaking.part3.audio), `Missing Mock Speaking P3 audio in ${form.id}`)
  }

  // Zero Task 2 prompt overlap between Practice Bank and Mock Forms
  for (const pTask of WRITING_PRACTICE_TASKS.filter((t) => t.part === 2)) {
    assert.ok(!seenWritingPrompts.has(pTask.prompt), `Practice Task 2 prompt recycled in Mock Form: ${pTask.id}`)
  }
})

test('Anti-slop prose & code hygiene audit across all IELTS v2 files', () => {
  const dirs = [
    new URL('./ielts/', import.meta.url),
    new URL('./ielts/components/', import.meta.url),
    new URL('./ielts/data/', import.meta.url),
    new URL('./ielts/data/mocks/', import.meta.url),
  ]
  const bannedPatterns = [
    { name: 'em dash', re: /\u2014/ },
    { name: 'en dash', re: /\u2013/ },
    { name: 'AI hype word', re: /\b(skyrocket|delve|tapestry|supercharge)\b/i },
    { name: 'cliche essay phrase', re: /in today['’]s modern era/i },
    { name: 'guaranteed band claim', re: /Your IELTS band is|Guaranteed Band 9/i },
    { name: 'cliche LLM surname', re: /\b(Lindqvist|Lindholm|Bellford)\b/ },
  ]
  let checkedFiles = 0
  for (const dirUrl of dirs) {
    for (const file of readdirSync(dirUrl)) {
      if (!file.endsWith('.js') && !file.endsWith('.jsx')) continue
      if (file === 'audioTimingsV2.js') continue
      const content = readFileSync(new URL(file, dirUrl), 'utf8')
      checkedFiles += 1
      for (const rule of bannedPatterns) {
        assert.doesNotMatch(content, rule.re, `Found banned ${rule.name} in ${file}`)
      }
    }
  }
  assert.ok(checkedFiles >= 25, `Expected >= 25 IELTS v2 source files audited, got ${checkedFiles}`)
})

// Every speaking model uses its own real recording timeline, not estimated turn lengths.
test('speaking studio turns match all five audio manifests, including the full Part 2 long turn', async () => {
  const { speakingTurns, turnAtTime, isTurnSpeaking, speakerSide } = await import('./ielts/speakingStudio.js')
  const units = SPEAKING_LESSONS.filter(u => u.workedLab?.audio)
  assert.equal(units.length, 5)
  for (const unit of units) {
    const lab = unit.workedLab
    const turns = speakingTurns(lab)
    assert.equal(turns.length, lab.audioScript.length)
    turns.forEach((turn, index) => {
      assert.ok(turn.end > turn.start, turn.id)
      assert.equal(turnAtTime(turns, turn.start), index)
      assert.equal(isTurnSpeaking(turn, turn.start), true)
      assert.equal(isTurnSpeaking(turn, turn.end), false)
      if (index > 0) assert.ok(turn.start >= turns[index - 1].end)
    })
  }
  assert.equal(speakerSide('Examiner'), 'left')
  assert.equal(speakerSide('Candidate B'), 'right')
  assert.ok(speakingTurns(SPEAKING_LESSONS.find(u => u.id === 's-04').workedLab)[0].end > 100)
})
