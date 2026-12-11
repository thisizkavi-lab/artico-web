import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseRoute } from './learning.js'
import { TOEIC_PARTS, TOEIC_SECTIONS, toeicHash, toeicPath } from './toeic/toeicNavigation.js'
import {
  TOEIC_STORAGE_KEY,
  emptyToeicState,
  iibcLevelForScore,
  indicativeSectionBand,
  recordPracticeResult,
  sanitiseToeicState,
  saveMockCompletion,
  toggleLessonComplete,
} from './toeic/toeicState.js'
import {
  ALL_TOEIC_STUDY_LESSONS,
  LISTENING_STUDY_LESSONS,
  READING_STUDY_LESSONS,
  getStudyLessonById,
} from './toeic/study/index.js'
import {
  ALL_TOEIC_PRACTICE_TASKS,
  getPracticeTaskById,
} from './toeic/practice/index.js'
import { MOCK_FORM_01, TOEIC_MOCK_LAUNCHERS } from './toeic/mocks/index.js'

const ROOT = new URL('../../', import.meta.url)
const PUBLIC_DIR = new URL('../../public/', import.meta.url)
const TIMINGS = JSON.parse(
  readFileSync(new URL('./toeic/audioTimings.generated.json', import.meta.url), 'utf8'),
)
const TIMING_BY_OUT = new Map(Object.values(TIMINGS).map((entry) => [entry.out, entry]))

function assertPublicAsset(relPath, context) {
  assert.ok(relPath && typeof relPath === 'string', `${context}: missing asset path`)
  const normalized = relPath.replace(/^\/+/, '')
  assert.ok(existsSync(new URL(normalized, PUBLIC_DIR)), `${context}: missing public file ${normalized}`)
}

function assertAudioSynced(relPath, expectedTurns, context) {
  assertPublicAsset(relPath, context)
  const normalized = relPath.replace(/^\/+/, '')
  const timing = TIMING_BY_OUT.get(normalized)
  assert.ok(timing, `${context}: missing timing metadata in audioTimings.generated.json for ${normalized}`)
  assert.ok(timing.duration > 3, `${context}: suspiciously short audio duration (${timing.duration}s)`)
  if (typeof expectedTurns === 'number') {
    assert.equal(
      timing.timings.length,
      expectedTurns,
      `${context}: turn timing count (${timing.timings.length}) !== turns.length (${expectedTurns})`,
    )
  }
}

function collectDocText(docs) {
  const chunks = []
  for (const doc of docs) {
    if (doc.title) chunks.push(doc.title)
    if (doc.subtitle) chunks.push(doc.subtitle)
    if (Array.isArray(doc.meta)) {
      for (const [, v] of doc.meta) chunks.push(String(v))
    }
    if (Array.isArray(doc.paragraphs)) chunks.push(...doc.paragraphs)
    if (Array.isArray(doc.bullets)) chunks.push(...doc.bullets)
    if (doc.footerNote) chunks.push(doc.footerNote)
    if (doc.table?.rows) {
      for (const row of doc.table.rows) chunks.push(...row.map(String))
    }
    if (Array.isArray(doc.messages)) {
      for (const m of doc.messages) chunks.push(m.text)
    }
  }
  return chunks.join('\n').toLowerCase()
}

test('TOEIC routes resolve cleanly with section-scoped part filters and preserve IELTS compatibility', () => {
  assert.equal(TOEIC_SECTIONS.length, 4)
  assert.equal(TOEIC_PARTS.length, 7)
  assert.equal(TOEIC_PARTS.reduce((acc, p) => acc + p.count, 0), 200)

  assert.equal(parseRoute('#/application/tests/toeic').path, '/application/tests/toeic/home')
  const lStudy = parseRoute(toeicHash('listening', { mode: 'study', part: 3, lesson: 'l3-intention-graphics' }))
  assert.equal(lStudy.exam, 'toeic')
  assert.equal(lStudy.area, 'listening')
  assert.equal(lStudy.mode, 'study')
  assert.equal(lStudy.part, 3)
  assert.equal(lStudy.lesson, 'l3-intention-graphics')

  // Reject cross-section part filters cleanly
  assert.equal(parseRoute('#/application/tests/toeic/listening?part=5').part, undefined)
  assert.equal(parseRoute('#/application/tests/toeic/reading?part=2').part, undefined)
  assert.equal(parseRoute('#/application/tests/toeic/overview?part=1').part, undefined)

  // Deep mock route
  const mockRoute = parseRoute(toeicHash('mocks', { form: 'mock-form-01' }))
  assert.equal(mockRoute.form, 'mock-form-01')
  assert.equal(toeicPath('mocks', { form: 'mock-form-01' }), '/application/tests/toeic/mocks?form=mock-form-01')
})

test('Complete 25-lesson Study curriculum (12 Listening + 13 Reading) has valid audio, photos, keys, and Practice links', () => {
  assert.equal(LISTENING_STUDY_LESSONS.length, 12)
  assert.equal(READING_STUDY_LESSONS.length, 13)
  assert.equal(ALL_TOEIC_STUDY_LESSONS.length, 25)
  assert.equal(new Set(ALL_TOEIC_STUDY_LESSONS.map((l) => l.id)).size, 25)

  for (const lesson of LISTENING_STUDY_LESSONS) {
    assert.ok(lesson.title && lesson.jaTitle && lesson.summary && lesson.jaSummary, `${lesson.id}: missing EN/JA copy`)
    assert.ok(lesson.officialNote && lesson.l1Trap && lesson.principles?.length >= 2, `${lesson.id}: missing pedagogy`)
    if (lesson.practiceTaskId) {
      const linked = getPracticeTaskById(lesson.practiceTaskId)
      assert.ok(linked && linked.section === 'listening', `${lesson.id}: invalid listening practiceTaskId ${lesson.practiceTaskId}`)
    }
    if (lesson.labType === 'part1') {
      assert.ok(lesson.items.length >= 2, `${lesson.id}: part1 items`)
      for (const item of lesson.items) {
        assertPublicAsset(item.photo.src, `${lesson.id}/${item.id}`)
        assertAudioSynced(item.audioSrc, undefined, `${lesson.id}/${item.id}`)
        assert.equal(item.options.length, 4)
        assert.ok(item.options.some((o) => o.key === item.correctKey))
      }
    } else if (lesson.labType === 'part2') {
      assert.ok(lesson.items.length >= 3, `${lesson.id}: part2 items`)
      for (const item of lesson.items) {
        assertAudioSynced(item.audioSrc, undefined, `${lesson.id}/${item.id}`)
        assert.equal(item.options.length, 3, `${lesson.id}/${item.id}: Part 2 must have 3 options A-C`)
        assert.ok(item.options.some((o) => o.key === item.correctKey))
      }
    } else if (lesson.labType === 'part34') {
      assertAudioSynced(lesson.audioSrc, lesson.turns.length, lesson.id)
      assert.equal(lesson.questions.length, 3)
      for (const q of lesson.questions) {
        assert.equal(q.options.length, 4)
        assert.ok(q.options.some((o) => o.key === q.correctKey))
      }
    }
  }

  for (const lesson of READING_STUDY_LESSONS) {
    assert.ok(lesson.title && lesson.jaTitle && lesson.summary && lesson.jaSummary, `${lesson.id}: missing EN/JA copy`)
    if (lesson.practiceTaskId) {
      const linked = getPracticeTaskById(lesson.practiceTaskId)
      assert.ok(linked && linked.section === 'reading', `${lesson.id}: invalid reading practiceTaskId ${lesson.practiceTaskId}`)
    }
    if (lesson.labType === 'part5') {
      assert.ok(lesson.items.length >= 2)
      for (const item of lesson.items) {
        assert.equal(item.options.length, 4)
        assert.ok(item.options.some((o) => o.key === item.correctKey))
      }
    } else if (lesson.labType === 'part6') {
      assert.equal(lesson.blanks.length, 4)
      assert.equal(lesson.blanks.filter((b) => b.isInsertion).length, 1, `${lesson.id}: Part 6 must have 1 insertion`)
    } else if (lesson.labType === 'part7') {
      const corpus = collectDocText(lesson.docs)
      for (const q of lesson.questions) {
        assert.equal(q.options.length, 4)
        assert.ok(q.options.some((o) => o.key === q.correctKey))
        for (const ev of q.evidence || []) {
          assert.ok(corpus.includes(ev.toLowerCase()), `${lesson.id} Q${q.number}: missing evidence "${ev}"`)
        }
      }
    }
  }
})

test('Complete 22-set Practice bank spans all 7 Parts with valid assets, keys, and same-section Study links', () => {
  assert.equal(ALL_TOEIC_PRACTICE_TASKS.length, 22)
  assert.equal(new Set(ALL_TOEIC_PRACTICE_TASKS.map((t) => t.id)).size, 22)

  const partsCovered = new Set(ALL_TOEIC_PRACTICE_TASKS.map((t) => t.part))
  for (const p of [1, 2, 3, 4, 5, 6, 7]) {
    assert.ok(partsCovered.has(p), `Missing practice tasks for Part ${p}`)
  }

  for (const task of ALL_TOEIC_PRACTICE_TASKS) {
    const studyTarget = getStudyLessonById(task.remedialLessonId)
    assert.ok(studyTarget, `${task.id}: invalid remedialLessonId ${task.remedialLessonId}`)
    const expectedPrefix = task.section === 'listening' ? 'l' : 'r'
    assert.ok(studyTarget.id.startsWith(expectedPrefix), `${task.id}: cross-section remedial link ${studyTarget.id}`)

    if (task.kind === 'part1') {
      for (const item of task.items) {
        assertPublicAsset(item.photo.src, `${task.id}/${item.id}`)
        assertAudioSynced(item.audioSrc, undefined, `${task.id}/${item.id}`)
        assert.equal(item.options.length, 4)
        assert.ok(item.options.some((o) => o.key === item.correctKey))
      }
    } else if (task.kind === 'part2') {
      for (const item of task.items) {
        assertAudioSynced(item.audioSrc, undefined, `${task.id}/${item.id}`)
        assert.equal(item.options.length, 3, `${task.id}/${item.id}: Part 2 must have 3 options A-C`)
        assert.ok(item.options.some((o) => o.key === item.correctKey))
      }
    } else if (task.kind === 'part34') {
      assertAudioSynced(task.audioSrc, task.turns.length, task.id)
      assert.equal(task.questions.length, 3)
      for (const q of task.questions) {
        assert.equal(q.options.length, 4)
        assert.ok(q.options.some((o) => o.key === q.correctKey))
      }
    } else if (task.kind === 'part5') {
      for (const item of task.items) {
        assert.equal(item.options.length, 4)
        assert.ok(item.options.some((o) => o.key === item.correctKey))
      }
    } else if (task.kind === 'part6') {
      assert.equal(task.blanks.length, 4)
      assert.equal(task.blanks.filter((b) => b.isInsertion).length, 1)
    } else if (task.kind === 'part7') {
      const corpus = collectDocText(task.docs)
      for (const q of task.questions) {
        assert.equal(q.options.length, 4)
        assert.ok(q.options.some((o) => o.key === q.correctKey))
        for (const ev of q.evidence || []) {
          assert.ok(corpus.includes(ev.toLowerCase()), `${task.id} Q${q.number}: missing evidence "${ev}"`)
        }
      }
    }
  }
})

test('Full-Length 200-Q Mock Exam Form 01 matches exact post-2016 ETS blueprint (Q1-Q200) with all 54 audio tracks synced', () => {
  assert.equal(TOEIC_MOCK_LAUNCHERS.length, 3)
  const { listening, reading } = MOCK_FORM_01

  // Exact official counts
  assert.equal(listening.part1.length, 6)
  assert.equal(listening.part2.length, 25)
  assert.equal(listening.part3.length, 13)
  assert.equal(listening.part4.length, 10)
  assert.equal(reading.part5.length, 30)
  assert.equal(reading.part6.length, 4)

  const seenNumbers = []

  // Part 1: Q1-Q6
  for (const q of listening.part1) {
    seenNumbers.push(q.number)
    assertPublicAsset(q.photo.src, `Mock01 Q${q.number}`)
    assertAudioSynced(q.audioSrc, undefined, `Mock01 Q${q.number}`)
    assert.equal(q.options.length, 4)
    assert.ok(q.options.some((o) => o.key === q.correctKey))
    assert.ok(getStudyLessonById(q.remedialLessonId))
  }

  // Part 2: Q7-Q31 (strictly 3 options A-C!)
  for (const q of listening.part2) {
    seenNumbers.push(q.number)
    assertAudioSynced(q.audioSrc, undefined, `Mock01 Q${q.number}`)
    assert.deepEqual(q.options.map((o) => o.key), ['A', 'B', 'C'])
    assert.ok(q.options.some((o) => o.key === q.correctKey))
    assert.ok(getStudyLessonById(q.remedialLessonId))
  }

  // Part 3: Q32-Q70 (13 sets x 3 Qs = 39)
  let p3Graphics = 0
  let p3Intentions = 0
  for (const set of listening.part3) {
    assertAudioSynced(set.audioSrc, set.turns.length, set.id)
    assert.equal(set.questions.length, 3)
    if (set.graphic) p3Graphics += 1
    for (const q of set.questions) {
      seenNumbers.push(q.number)
      if (q.isIntention) p3Intentions += 1
      assert.equal(q.options.length, 4)
      assert.ok(q.options.some((o) => o.key === q.correctKey))
      assert.ok(getStudyLessonById(q.remedialLessonId))
    }
  }
  assert.ok(p3Graphics >= 3, 'Part 3 must include at least 3 graphic sets')
  assert.ok(p3Intentions >= 2, 'Part 3 must include at least 2 speaker-intention items')

  // Part 4: Q71-Q100 (10 sets x 3 Qs = 30)
  let p4Graphics = 0
  let p4Intentions = 0
  for (const set of listening.part4) {
    assertAudioSynced(set.audioSrc, set.turns.length, set.id)
    assert.equal(set.questions.length, 3)
    if (set.graphic) p4Graphics += 1
    for (const q of set.questions) {
      seenNumbers.push(q.number)
      if (q.isIntention) p4Intentions += 1
      assert.equal(q.options.length, 4)
      assert.ok(q.options.some((o) => o.key === q.correctKey))
      assert.ok(getStudyLessonById(q.remedialLessonId))
    }
  }
  assert.ok(p4Graphics >= 3, 'Part 4 must include at least 3 graphic sets')
  assert.ok(p4Intentions >= 2, 'Part 4 must include at least 2 speaker-intention items')

  // Part 5: Q101-Q130
  for (const q of reading.part5) {
    seenNumbers.push(q.number)
    assert.equal(q.options.length, 4)
    assert.ok(q.options.some((o) => o.key === q.correctKey))
    assert.ok(getStudyLessonById(q.remedialLessonId))
  }

  // Part 6: Q131-Q146 (4 sets x 4 blanks, 1 insertion per set)
  for (const set of reading.part6) {
    assert.equal(set.blanks.length, 4)
    assert.equal(set.blanks.filter((b) => b.isInsertion).length, 1, `${set.id}: exact 1 sentence insertion`)
    for (const b of set.blanks) {
      seenNumbers.push(b.number)
      assert.equal(b.options.length, 4)
      assert.ok(b.options.some((o) => o.key === b.correctKey))
      assert.ok(getStudyLessonById(b.remedialLessonId))
    }
  }

  // Part 7: Q147-Q200 (10 Single = 29 Qs, 2 Double = 10 Qs, 3 Triple = 15 Qs)
  const singles = reading.part7.filter((s) => s.setType === 'single')
  const doubles = reading.part7.filter((s) => s.setType === 'double')
  const triples = reading.part7.filter((s) => s.setType === 'triple')
  assert.equal(singles.length, 10)
  assert.equal(doubles.length, 2)
  assert.equal(triples.length, 3)
  assert.equal(singles.reduce((a, s) => a + s.questions.length, 0), 29)
  assert.equal(doubles.reduce((a, s) => a + s.questions.length, 0), 10)
  assert.equal(triples.reduce((a, s) => a + s.questions.length, 0), 15)

  for (const set of reading.part7) {
    const expectedDocs = set.setType === 'single' ? 1 : set.setType === 'double' ? 2 : 3
    assert.equal(set.docs.length, expectedDocs, `${set.id}: document count mismatch`)
    const corpus = collectDocText(set.docs)
    for (const q of set.questions) {
      seenNumbers.push(q.number)
      assert.equal(q.options.length, 4)
      assert.ok(q.options.some((o) => o.key === q.correctKey))
      assert.ok(getStudyLessonById(q.remedialLessonId))
      for (const ev of q.evidence || []) {
        assert.ok(corpus.includes(ev.toLowerCase()), `${set.id} Q${q.number}: evidence missing "${ev}"`)
      }
    }
  }

  // Exact sequential 1..200 verification
  assert.equal(seenNumbers.length, 200)
  for (let i = 0; i < 200; i += 1) {
    assert.equal(seenNumbers[i], i + 1, `Expected Q${i + 1} at index ${i}, got Q${seenNumbers[i]}`)
  }
})

test('TOEIC isolated state, indicative scoring transparency, zero IELTS coupling, and zero em dashes', () => {
  assert.equal(TOEIC_STORAGE_KEY, 'artico.toeic.workbook.v1')
  let state = emptyToeicState()
  state = toggleLessonComplete(state, 'l1-photo-aspect')
  assert.deepEqual(state.completedLessons, ['l1-photo-aspect'])
  state = recordPracticeResult(state, { taskId: 'prac-p1-set1', correct: 2, total: 2, seconds: 30, mode: 'timed' })
  assert.equal(state.practiceHistory['prac-p1-set1'].bestCorrect, 2)
  state = saveMockCompletion(state, { id: 'run-1', formId: 'mock-form-01', mode: 'full', rawL: 85, totalL: 100, rawR: 80, totalR: 100 })
  assert.equal(state.mockAttempts.length, 1)
  assert.equal(sanitiseToeicState(null).completedLessons.length, 0)

  const perfectL = indicativeSectionBand(100, 100, 'listening')
  assert.equal(perfectL.cefr, 'C1')
  assert.ok(perfectL.low >= 485 && perfectL.high <= 495)
  const midR = indicativeSectionBand(60, 100, 'reading')
  assert.ok(midR.low >= 5 && midR.high <= 495 && midR.low <= midR.high)
  assert.equal(iibcLevelForScore(880).level, 'A')
  assert.equal(iibcLevelForScore(740).level, 'B')
  assert.equal(iibcLevelForScore(616).level, 'C')

  // Scan ALL TOEIC source & docs files for zero em dashes and zero IELTS imports
  function walkFiles(dirUrl) {
    const out = []
    for (const entry of readdirSync(dirUrl, { withFileTypes: true })) {
      const child = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dirUrl)
      if (entry.isDirectory()) out.push(...walkFiles(child))
      else if (/\.(js|jsx|css|md)$/.test(entry.name)) out.push(child)
    }
    return out
  }
  const files = [
    new URL('./ToeicCourse.jsx', import.meta.url),
    ...walkFiles(new URL('./toeic/', import.meta.url)),
    ...walkFiles(new URL('../../docs/toeic-reconstruction/', import.meta.url)),
  ]
  for (const fileUrl of files) {
    const content = readFileSync(fileUrl, 'utf8')
    assert.equal((content.match(/\u2014/g) || []).length, 0, `Em dash found in ${fileUrl.pathname}`)
    if (fileUrl.pathname.endsWith('.js') || fileUrl.pathname.endsWith('.jsx') || fileUrl.pathname.endsWith('.css')) {
      assert.ok(!content.includes('ielts.css'), `IELTS stylesheet import found in ${fileUrl.pathname}`)
      assert.ok(!content.includes('IeltsCourse'), `IELTS course coupling found in ${fileUrl.pathname}`)
    }
  }
})
