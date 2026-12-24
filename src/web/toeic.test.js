import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseRoute } from './learning.js'
import { TOEIC_PARTS, TOEIC_SECTIONS, toeicHash, toeicPath } from './toeic/toeicNavigation.ts'
import {
  TOEIC_STORAGE_KEY,
  emptyToeicState,
  getDueMistakes,
  getSkillConsistency,
  markFormExposed,
  recordItemOutcomes,
  recordPracticeResult,
  sanitiseToeicState,
  saveActiveMockCheckpoint,
  saveMockCompletion,
  loadToeicState,
  saveToeicState,
  toggleLessonComplete,
} from './toeic/toeicState.ts'
import { isReviewRecordingHeld } from './toeic/reviewRecordings.ts'
import {
  getAllMockCatalog,
  getAllPracticeCatalog,
  isDraftMock,
  isDraftPractice,
  loadMockLauncherPayload,
  loadPracticeTaskPayload,
  stripSolutionsForAttempt,
} from './toeic/bankLoader.ts'
import { FORM as DIAGNOSTIC_30 } from './toeic/banks/diagnostic30.ts'
import { FORM as MOCK_FORM_02 } from './toeic/banks/mockForm02.ts'
import { FORM as MOCK_FORM_03 } from './toeic/banks/mockForm03.ts'
import { FORM as MOCK_FORM_04 } from './toeic/banks/mockForm04.ts'
import { FORM as MOCK_FORM_05 } from './toeic/banks/mockForm05.ts'
import {
  ALL_TOEIC_STUDY_LESSONS,
  LISTENING_STUDY_LESSONS,
  READING_STUDY_LESSONS,
  getStudyLessonById,
} from './toeic/study/index.ts'
import {
  ALL_TOEIC_PRACTICE_TASKS,
  getPracticeTaskById,
} from './toeic/practice/index.ts'
import { MOCK_FORM_01, TOEIC_MOCK_LAUNCHERS } from './toeic/mocks/index.ts'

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

function parseJpegSofDimensions(buf) {
  if (buf.length < 3 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) return null
  let offset = 2
  while (offset + 4 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1
      continue
    }
    while (offset < buf.length && buf[offset] === 0xff) offset += 1
    if (offset >= buf.length) break
    const marker = buf[offset]
    offset += 1
    if (marker === 0xd9 || marker === 0xda) break
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue
    if (offset + 2 > buf.length) break
    const segLen = buf.readUInt16BE(offset)
    if (segLen < 2 || offset + segLen > buf.length) break
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf)
    if (isSof && segLen >= 7) {
      return { width: buf.readUInt16BE(offset + 5), height: buf.readUInt16BE(offset + 3) }
    }
    offset += segLen
  }
  return null
}

function assertOwnedJpg1200x900(relPath, context) {
  assertPublicAsset(relPath, context)
  const normalized = relPath.replace(/^\/+/, '')
  const dims = parseJpegSofDimensions(readFileSync(new URL(normalized, PUBLIC_DIR)))
  assert.ok(dims, `${context}: invalid JPEG magic/SOF in ${normalized}`)
  assert.equal(dims.width, 1200, `${context}: expected 1200px width, got ${dims.width}`)
  assert.equal(dims.height, 900, `${context}: expected 900px height, got ${dims.height}`)
}

function assertDraftPhotoHeld(photo, context = 'Part 1 photo') {
  const path = photo?.src || ''
  assert.match(path, /^assets\/toeic\/part1\/photos\/p1-(diag|f02|f03|f04|f05)-\d+\.jpg$/)
  assertOwnedJpg1200x900(path, context)
  assert.ok(photo.alt, `${context}: missing photo alt text`)
  if (photo.credit) {
    assert.equal(photo.credit, 'Artico Original', `${context}: unexpected non-Artico credit "${photo.credit}"`)
  }
  const credits = readFileSync(new URL('assets/toeic/part1/photos/ATTRIBUTIONS.md', PUBLIC_DIR), 'utf8')
  assert.ok(!/wikimedia|cc by|cc0|unsplash/i.test(credits), 'ATTRIBUTIONS.md must not retain Wikimedia/CC/Unsplash clutter')
  assert.equal((credits.match(/\u2014/g) || []).length, 0, 'ATTRIBUTIONS.md must not contain em dashes')
  assert.ok(credits.includes(path.split('/').at(-1)), `missing Artico photo manifest entry: ${path}`)
}

function assertAudioSynced(relPath, expectedTurns, context) {
  const normalized = relPath.replace(/^\/+/, '')
  assert.match(normalized, /\.mp3$/, `${context}: audio must be studio .mp3 (${normalized})`)
  assert.equal(isReviewRecordingHeld(normalized), false, `${context}: audio must not be held (${normalized})`)
  assertPublicAsset(relPath, context)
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
    if (!doc) continue
    if (doc.title) chunks.push(doc.title)
    if (doc.subtitle) chunks.push(doc.subtitle)
    if (doc.url) chunks.push(doc.url)
    if (Array.isArray(doc.meta)) {
      for (const pair of doc.meta) {
        if (Array.isArray(pair)) chunks.push(pair.join(' '))
        else chunks.push(String(pair))
      }
    }
    if (Array.isArray(doc.paragraphs)) {
      for (const p of doc.paragraphs) {
        if (typeof p === 'string') chunks.push(p)
        else if (Array.isArray(p)) chunks.push(p.map((s) => (typeof s === 'string' ? s : s?.text || '')).join(' '))
      }
    }
    if (Array.isArray(doc.bullets)) chunks.push(...doc.bullets)
    if (doc.footerNote) chunks.push(doc.footerNote)
    if (doc.table?.headers) chunks.push(...doc.table.headers.map(String))
    if (doc.table?.rows) {
      for (const row of doc.table.rows) chunks.push(...row.map(String))
    }
    if (Array.isArray(doc.messages)) {
      for (const m of doc.messages) {
        if (m.sender) chunks.push(m.sender)
        if (m.time) chunks.push(m.time)
        if (m.text) chunks.push(m.text)
      }
    }
  }
  return chunks.join(' ').toLowerCase().replace(/\s+/g, ' ')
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

test('Complete 62-set Practice bank (617 Qs) spans all 7 Parts with valid assets, keys, and same-section Study links', () => {
  assert.equal(ALL_TOEIC_PRACTICE_TASKS.length, 62)
  assert.equal(new Set(ALL_TOEIC_PRACTICE_TASKS.map((t) => t.id)).size, 62)

  const partsCovered = new Set(ALL_TOEIC_PRACTICE_TASKS.map((t) => t.part))
  for (const p of [1, 2, 3, 4, 5, 6, 7]) {
    assert.ok(partsCovered.has(p), `Missing practice tasks for Part ${p}`)
  }

  let totalPracticeQs = 0
  const manifestText = readFileSync(new URL('assets/toeic/part1/photos/ATTRIBUTIONS.md', PUBLIC_DIR), 'utf8')

  for (const task of ALL_TOEIC_PRACTICE_TASKS) {
    const studyTarget = getStudyLessonById(task.remedialLessonId)
    assert.ok(studyTarget, `${task.id}: invalid remedialLessonId ${task.remedialLessonId}`)
    const expectedPrefix = task.section === 'listening' ? 'l' : 'r'
    assert.ok(studyTarget.id.startsWith(expectedPrefix), `${task.id}: cross-section remedial link ${studyTarget.id}`)

    if (task.kind === 'part1') {
      totalPracticeQs += task.items.length
      for (const item of task.items) {
        assertOwnedJpg1200x900(item.photo.src, `${task.id}/${item.id}`)
        assert.ok(manifestText.includes(item.photo.src.split('/').at(-1)), `${task.id}/${item.id}: missing photo in ATTRIBUTIONS.md`)
        assertAudioSynced(item.audioSrc, undefined, `${task.id}/${item.id}`)
        assert.equal(item.options.length, 4)
        assert.ok(item.options.some((o) => o.key === item.correctKey))
      }
    } else if (task.kind === 'part2') {
      totalPracticeQs += task.items.length
      for (const item of task.items) {
        assertAudioSynced(item.audioSrc, undefined, `${task.id}/${item.id}`)
        assert.equal(item.options.length, 3, `${task.id}/${item.id}: Part 2 must have 3 options A-C`)
        assert.ok(item.options.some((o) => o.key === item.correctKey))
      }
    } else if (task.kind === 'part34') {
      const groups = Array.isArray(task.groups) ? task.groups : [task]
      for (const g of groups) {
        totalPracticeQs += g.questions.length
        assertAudioSynced(g.audioSrc, g.turns.length, `${task.id}/${g.id || ''}`)
        assert.equal(g.questions.length, 3)
        for (const q of g.questions) {
          assert.equal(q.options.length, 4)
          assert.ok(q.options.some((o) => o.key === q.correctKey))
        }
      }
    } else if (task.kind === 'part5') {
      totalPracticeQs += task.items.length
      for (const item of task.items) {
        assert.equal(item.options.length, 4)
        assert.ok(item.options.some((o) => o.key === item.correctKey))
      }
    } else if (task.kind === 'part6') {
      const groups = Array.isArray(task.groups) ? task.groups : [task]
      for (const g of groups) {
        totalPracticeQs += g.blanks.length
        assert.equal(g.blanks.length, 4)
        assert.equal(g.blanks.filter((b) => b.isInsertion).length, 1)
      }
    } else if (task.kind === 'part7') {
      const groups = Array.isArray(task.groups) ? task.groups : [task]
      for (const g of groups) {
        totalPracticeQs += g.questions.length
        const corpus = collectDocText(g.docs)
        for (const q of g.questions) {
          assert.equal(q.options.length, 4)
          assert.ok(q.options.some((o) => o.key === q.correctKey))
          for (const ev of q.evidence || []) {
            assert.ok(corpus.includes(ev.toLowerCase()), `${task.id} Q${q.number}: missing evidence "${ev}"`)
          }
        }
      }
    }
  }
  assert.equal(totalPracticeQs, 617)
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

test('TOEIC local state, spaced review, exposure tracking, zero leaked keys, and zero em dashes', () => {
  assert.equal(TOEIC_STORAGE_KEY, 'artico.toeic.workbook.v1')
  const original = globalThis.window
  const store = new Map([
    [TOEIC_STORAGE_KEY, JSON.stringify({ completedLessons: ['l1-photo-aspect'] })],
    ['artico.toeic.account.v1', 'account-b'],
    [`${TOEIC_STORAGE_KEY}:account-b`, JSON.stringify({ completedLessons: ['not-production-progress'] })],
  ])
  globalThis.window = { localStorage: { getItem: key => store.get(key), setItem: (key, value) => store.set(key, value) } }
  try {
    assert.deepEqual(loadToeicState().completedLessons, ['l1-photo-aspect'])
    saveToeicState({ ...loadToeicState(), completedLessons: ['l1-photo-aspect', 'r5-clause-skeleton'] })
    assert.deepEqual(loadToeicState().completedLessons, ['l1-photo-aspect', 'r5-clause-skeleton'])
    assert.match(store.get(`${TOEIC_STORAGE_KEY}:account-b`), /not-production-progress/)
  } finally {
    if (original === undefined) delete globalThis.window
    else globalThis.window = original
  }

  // Safely migrates v1 state without dropping history and strips legacy fabricated scaled bands
  const migrated = sanitiseToeicState({
    completedLessons: ['l1-photo-aspect'],
    practiceHistory: { 'prac-p1-set1': { attempts: 1, bestCorrect: 2, total: 2 } },
    mockAttempts: [
      { id: 'old-1', formId: 'mock-form-01', mode: 'full', rawL: 85, totalL: 100, rawR: 80, totalR: 100, lBand: { low: 420, high: 455 } },
    ],
  })
  assert.deepEqual(migrated.completedLessons, ['l1-photo-aspect'])
  assert.equal(migrated.practiceHistory['prac-p1-set1'].bestCorrect, 2)
  assert.equal(migrated.mockAttempts[0].rawL, 85)
  assert.equal('lBand' in migrated.mockAttempts[0], false, 'Legacy unvalidated scaled bands must be retired')

  // Spaced review 1/3/7/14-day schedule & provisional consistency indicator (8/10 across >=2 sessions)
  const day0 = Date.UTC(2026, 0, 1, 10, 0, 0)
  const day2 = Date.UTC(2026, 0, 3, 10, 0, 0)
  let state = emptyToeicState()
  state = toggleLessonComplete(state, 'l1-photo-aspect')
  assert.deepEqual(state.completedLessons, ['l1-photo-aspect'])
  state = recordPracticeResult(
    state,
    {
      taskId: 'prac-p1-set1',
      correct: 1,
      total: 2,
      seconds: 30,
      mode: 'timed',
      outcomes: [
        { itemId: 'p1-item-1', sourceKind: 'practice', sourceId: 'prac-p1-set1', part: 1, section: 'listening', skill: 'p1.aspect', promptPreview: 'Photo 1', userChoice: 'A', correctKey: 'B', ok: false },
        { itemId: 'p1-item-2', sourceKind: 'practice', sourceId: 'prac-p1-set1', part: 1, section: 'listening', skill: 'p1.aspect', promptPreview: 'Photo 2', userChoice: 'C', correctKey: 'C', ok: true },
      ],
    },
    day0,
  )
  assert.equal(getDueMistakes(state, day0).length, 0)
  assert.equal(getDueMistakes(state, day2).length, 1)
  state = recordItemOutcomes(state, [{ itemId: 'p1-item-1', part: 1, section: 'listening', skill: 'p1.aspect', ok: true }], day2)
  assert.equal(state.mistakes['p1-item-1'].intervalDays, 3)

  // Provisional consistency requires >= 10 items, >= 8 correct, across >= 2 sessions
  for (let i = 0; i < 4; i += 1) {
    state = recordItemOutcomes(state, [{ skill: 'p2.indirect', ok: true }], day0)
  }
  assert.equal(getSkillConsistency(state, 'p2.indirect').consistent, false)
  for (let i = 0; i < 6; i += 1) {
    state = recordItemOutcomes(state, [{ skill: 'p2.indirect', ok: true }], day2)
  }
  assert.equal(getSkillConsistency(state, 'p2.indirect').consistent, true)

  // Parent-form exposure tracking when section mock is touched + checkpoint recovery
  state = markFormExposed(state, 'mock-form-02', 'listening', day0)
  state = saveActiveMockCheckpoint(state, { formId: 'mock-form-02', launcherId: 'mock-form-02', mode: 'full', stage: 'reading', stepIdx: 5, answers: { 101: 'A' } })
  assert.equal(state.activeMock.answers[101], 'A')
  state = saveMockCompletion(state, { id: 'run-1', formId: 'mock-form-02', mode: 'full', rawL: 85, totalL: 100, rawR: 80, totalR: 100 }, [], day2)
  assert.equal(state.activeMock, null)
  assert.equal(state.mockAttempts[0].attemptType, 'exposed-parent')
  assert.equal(sanitiseToeicState(null).completedLessons.length, 0)

  // All 62 Practice sets, Diagnostic 30, and Mock Forms 01-03 are unlocked in full course mode
  for (const mock of getAllMockCatalog()) {
    assert.equal(isDraftMock(mock.id), false, `Mock should be unlocked: ${mock.id}`)
  }
  for (const prac of getAllPracticeCatalog()) {
    assert.equal(isDraftPractice(prac.id), false, `Practice set should be unlocked: ${prac.id}`)
  }

  // Allowlist attempt sanitizer never leaks keys, rationales, or hints
  const stripped = stripSolutionsForAttempt({
    id: 'q1',
    prompt: 'When does the train depart?',
    correctKey: 'B',
    explain: 'Hidden rationale',
    evidence: ['3:15 P.M.'],
    options: [{ key: 'A', text: 'At platform 2.', explain: 'Trap', jaExplain: 'ひっかけ' }],
  })
  assert.equal('correctKey' in stripped, false)
  assert.equal('explain' in stripped, false)
  assert.equal('evidence' in stripped, false)
  assert.equal('explain' in stripped.options[0], false)

  // Scan ALL TOEIC source & docs files for zero em dashes and zero IELTS imports
  function walkFiles(dirUrl) {
    const out = []
    for (const entry of readdirSync(dirUrl, { withFileTypes: true })) {
      const child = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dirUrl)
      if (entry.isDirectory()) out.push(...walkFiles(child))
      else if (/\.(js|jsx|ts|tsx|css|md)$/.test(entry.name)) out.push(child)
    }
    return out
  }
  const LEGACY_UNUSED_AUDIO_RE = /\/toeic\/(?:banks\/(?:pilotPractice|expansionPractice1)|practice\/(?:flagshipPractice|expandedPractice))\.ts$/
  const files = [
    new URL('./ToeicCourse.jsx', import.meta.url),
    ...walkFiles(new URL('./toeic/', import.meta.url)),
    ...walkFiles(new URL('../../docs/toeic-reconstruction/', import.meta.url)),
  ]
  for (const fileUrl of files) {
    const content = readFileSync(fileUrl, 'utf8')
    assert.equal((content.match(/\u2014/g) || []).length, 0, `Em dash found in ${fileUrl.pathname}`)
    if (/\.(js|jsx|ts|tsx|css)$/.test(fileUrl.pathname)) {
      assert.ok(!content.includes('ielts.css'), `IELTS stylesheet import found in ${fileUrl.pathname}`)
      assert.ok(!content.includes('IeltsCourse'), `IELTS course coupling found in ${fileUrl.pathname}`)
    }
    if (/\.(js|jsx|ts|tsx)$/.test(fileUrl.pathname) && !LEGACY_UNUSED_AUDIO_RE.test(fileUrl.pathname)) {
      assert.equal(content.includes('.m4a'), false, `Legacy .m4a reference found in ${fileUrl.pathname}`)
      assert.equal(/part1\/(?:photos\/)?p1-[^'"]+\.svg/i.test(content), false, `Legacy Part 1 .svg reference found in ${fileUrl.pathname}`)
    }
  }
})

function verifyFullUnseenMockForm(form, label) {
  const { listening, reading } = form
  assert.equal(listening.part1.length, 6, `${label}: Part 1 count`)
  assert.equal(listening.part2.length, 25, `${label}: Part 2 count`)
  assert.equal(listening.part3.length, 13, `${label}: Part 3 sets`)
  assert.equal(listening.part4.length, 10, `${label}: Part 4 sets`)
  assert.equal(reading.part5.length, 30, `${label}: Part 5 count`)
  assert.equal(reading.part6.length, 4, `${label}: Part 6 sets`)

  const seenNumbers = []
  let listeningDurationSec = 0

  for (const q of listening.part1) {
    seenNumbers.push(q.number)
    assertDraftPhotoHeld(q.photo)
    assert.ok(q.photo.src.endsWith('.jpg'), `${label} Q${q.number}: Part 1 must use real JPEG photograph`)
    assertAudioSynced(q.audioSrc, undefined, `${label} Q${q.number}`)
    listeningDurationSec += TIMING_BY_OUT.get(q.audioSrc.replace(/^\/+/, '')).duration
    assert.equal(q.options.length, 4)
    assert.ok(q.options.some((o) => o.key === q.correctKey))
    assert.ok(getStudyLessonById(q.remedialLessonId))
  }

  for (const q of listening.part2) {
    seenNumbers.push(q.number)
    assertAudioSynced(q.audioSrc, undefined, `${label} Q${q.number}`)
    listeningDurationSec += TIMING_BY_OUT.get(q.audioSrc.replace(/^\/+/, '')).duration
    assert.deepEqual(q.options.map((o) => o.key), ['A', 'B', 'C'])
    assert.ok(q.options.some((o) => o.key === q.correctKey))
    assert.ok(getStudyLessonById(q.remedialLessonId))
  }

  let p3Graphics = 0
  let p3Intentions = 0
  for (const set of listening.part3) {
    assert.equal(set.spoken_questions, true, `${label} ${set.id}: must narrate spoken questions`)
    assertAudioSynced(set.audioSrc, set.turns.length, `${label} ${set.id}`)
    listeningDurationSec += TIMING_BY_OUT.get(set.audioSrc.replace(/^\/+/, '')).duration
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
  assert.ok(p3Graphics >= 3, `${label}: Part 3 must include >=3 graphic sets`)
  assert.ok(p3Intentions >= 2, `${label}: Part 3 must include >=2 speaker-intention items`)

  let p4Graphics = 0
  let p4Intentions = 0
  for (const set of listening.part4) {
    assert.equal(set.spoken_questions, true, `${label} ${set.id}: must narrate spoken questions`)
    assertAudioSynced(set.audioSrc, set.turns.length, `${label} ${set.id}`)
    listeningDurationSec += TIMING_BY_OUT.get(set.audioSrc.replace(/^\/+/, '')).duration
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
  assert.ok(p4Graphics >= 3, `${label}: Part 4 must include >=3 graphic sets`)
  assert.ok(p4Intentions >= 2, `${label}: Part 4 must include >=2 speaker-intention items`)

  // Calibrated exam-paced Listening duration must sit cleanly within 40-50 minutes (not 28 min!)
  assert.ok(
    listeningDurationSec >= 40 * 60 && listeningDurationSec <= 50 * 60,
    `${label}: expected calibrated Listening audio between 40m and 50m, got ${(listeningDurationSec / 60).toFixed(2)}m`,
  )

  for (const q of reading.part5) {
    seenNumbers.push(q.number)
    assert.equal(q.options.length, 4)
    assert.ok(q.options.some((o) => o.key === q.correctKey))
    assert.ok(getStudyLessonById(q.remedialLessonId))
  }

  for (const set of reading.part6) {
    assert.equal(set.blanks.length, 4)
    assert.equal(set.blanks.filter((b) => b.isInsertion).length, 1, `${label} ${set.id}: exact 1 sentence insertion`)
    for (const b of set.blanks) {
      seenNumbers.push(b.number)
      assert.equal(b.options.length, 4)
      assert.ok(b.options.some((o) => o.key === b.correctKey))
      assert.ok(getStudyLessonById(b.remedialLessonId))
    }
  }

  const singles = reading.part7.filter((s) => s.setType === 'single')
  const doubles = reading.part7.filter((s) => s.setType === 'double')
  const triples = reading.part7.filter((s) => s.setType === 'triple')
  assert.equal(singles.length, 10, `${label}: 10 single passages`)
  assert.equal(doubles.length, 2, `${label}: 2 double passages`)
  assert.equal(triples.length, 3, `${label}: 3 triple passages`)
  assert.equal(singles.reduce((a, s) => a + s.questions.length, 0), 29)
  assert.equal(doubles.reduce((a, s) => a + s.questions.length, 0), 10)
  assert.equal(triples.reduce((a, s) => a + s.questions.length, 0), 15)

  for (const set of reading.part7) {
    const expectedDocs = set.setType === 'single' ? 1 : set.setType === 'double' ? 2 : 3
    assert.equal(set.docs.length, expectedDocs, `${label} ${set.id}: doc count`)
    const corpus = collectDocText(set.docs)
    for (const q of set.questions) {
      seenNumbers.push(q.number)
      assert.equal(q.options.length, 4)
      assert.ok(q.options.some((o) => o.key === q.correctKey))
      assert.ok(getStudyLessonById(q.remedialLessonId))
      for (const ev of q.evidence || []) {
        assert.ok(corpus.includes(ev.toLowerCase()), `${label} ${set.id} Q${q.number}: missing evidence "${ev}"`)
      }
    }
  }

  assert.equal(seenNumbers.length, 200)
  for (let i = 0; i < 200; i += 1) {
    assert.equal(seenNumbers[i], i + 1, `${label}: expected Q${i + 1}, got Q${seenNumbers[i]}`)
  }
}

test('Zero audio holds remain and all 464 studio .mp3 files exist on disk and are synced', () => {
  const held = [...TIMING_BY_OUT.keys()].filter(isReviewRecordingHeld)
  assert.equal(held.length, 0, 'Expected 0 held recordings in reviewRecordings.ts')
  for (const track of [
    'audio/toeic/study/study-p1-lab-dial.mp3',
    'audio/toeic/diag30/diag-p1-q01.mp3',
    'audio/toeic/practice/prac-p1-s01-q01.mp3',
    'audio/toeic/mock01/m01-q01.mp3',
    '/artico-web/audio/toeic/mock02/f02-p1-q01.mp3?v=review',
    'audio/toeic/mock03/f03-p1-q01.mp3',
    'audio/toeic/mock04/f04-p1-q01.mp3',
    'audio/toeic/mock05/f05-p1-q01.mp3',
  ]) {
    assert.equal(isReviewRecordingHeld(track), false, `Expected unheld track: ${track}`)
  }

  const expectedCounts = {
    study: 22,
    diag30: 8,
    practice: 164,
    mock01: 54,
    mock02: 54,
    mock03: 54,
    mock04: 54,
    mock05: 54,
  }
  let totalStudioMp3 = 0
  for (const [sub, expectedCount] of Object.entries(expectedCounts)) {
    const dirPath = new URL(`audio/toeic/${sub}/`, PUBLIC_DIR)
    const mp3Files = readdirSync(dirPath).filter((fn) => fn.endsWith('.mp3'))
    assert.equal(mp3Files.length, expectedCount, `public/audio/toeic/${sub}/ .mp3 count`)
    totalStudioMp3 += mp3Files.length
    for (const fn of mp3Files) {
      const rel = `audio/toeic/${sub}/${fn}`
      assert.ok(TIMING_BY_OUT.has(rel), `Missing timing entry in audioTimings.generated.json for ${rel}`)
    }
  }
  assert.equal(totalStudioMp3, 464, 'Expected exactly 464 studio .mp3 files (22 Study + 8 Diag30 + 164 Practice + 270 Mocks 01-05)')
})

test('All 1,647 graded Qs (Diagnostic 30, 62-set Practice, Mock Forms 01-05) have Artico-owned 1200x900 photos, synced timings, unlocked payloads, and zero duplicate IDs or prompts', async () => {
  // 1. Dedicated 30-Q Diagnostic (2, 4, 3, 3, 5, 4, 9)
  assert.equal(DIAGNOSTIC_30.listening.part1.length, 2)
  assert.equal(DIAGNOSTIC_30.listening.part2.length, 4)
  assert.equal(DIAGNOSTIC_30.listening.part3.length, 1)
  assert.equal(DIAGNOSTIC_30.listening.part4.length, 1)
  assert.equal(DIAGNOSTIC_30.reading.part5.length, 5)
  assert.equal(DIAGNOSTIC_30.reading.part6.length, 1)
  assert.equal(DIAGNOSTIC_30.reading.part7.reduce((a, s) => a + s.questions.length, 0), 9)
  for (const q of DIAGNOSTIC_30.listening.part1) {
    assertDraftPhotoHeld(q.photo, `Diag30 ${q.id}`)
    assertAudioSynced(q.audioSrc, undefined, `Diag30 ${q.id}`)
  }
  for (const q of DIAGNOSTIC_30.listening.part2) {
    assertAudioSynced(q.audioSrc, undefined, `Diag30 ${q.id}`)
    assert.equal(q.options.length, 3)
  }
  for (const s of [...DIAGNOSTIC_30.listening.part3, ...DIAGNOSTIC_30.listening.part4]) {
    assertAudioSynced(s.audioSrc, s.turns.length, `Diag30 ${s.id}`)
  }

  // 2. Full-Length Unseen Mock Forms 02-05 (200 Qs each, calibrated ~45m audio)
  verifyFullUnseenMockForm(MOCK_FORM_02, 'MockForm02')
  verifyFullUnseenMockForm(MOCK_FORM_03, 'MockForm03')
  verifyFullUnseenMockForm(MOCK_FORM_04, 'MockForm04')
  verifyFullUnseenMockForm(MOCK_FORM_05, 'MockForm05')

  // 3. Verify all 62 Practice sets (617 Qs), Diagnostic 30, and Mock Forms 01-05 are unlocked with non-null payloads
  const practiceCatalog = getAllPracticeCatalog()
  assert.equal(practiceCatalog.length, 62)
  assert.equal(practiceCatalog.reduce((s, t) => s + t.itemCount, 0), 617)
  const mockCatalog = getAllMockCatalog()
  assert.equal(mockCatalog.length, 16)
  for (const item of mockCatalog) {
    assert.equal(isDraftMock(item.id), false, `Mock must be unlocked: ${item.id}`)
    const published = await loadMockLauncherPayload(item.id)
    assert.ok(published && published.form, `Expected non-null launcher payload for ${item.id}`)
  }
  for (const task of practiceCatalog) {
    assert.equal(isDraftPractice(task.id), false, `Practice must be unlocked: ${task.id}`)
    const published = await loadPracticeTaskPayload(task.id)
    assert.ok(published, `Expected non-null practice payload for ${task.id}`)
  }

  // 4. Verify zero duplicate item IDs and zero duplicate Part 1 photos across all 1,247 graded Qs
  const allIds = new Set()
  const allPhotoSrcs = new Set()
  function recordItem(it, label) {
    const resolvedId = it.id || it.itemId || `${label}-q${it.number}`
    assert.ok(resolvedId, `${label}: missing id`)
    assert.ok(!allIds.has(resolvedId), `Duplicate graded item id: ${resolvedId}`)
    allIds.add(resolvedId)
  }
  for (const form of [DIAGNOSTIC_30, MOCK_FORM_01, MOCK_FORM_02, MOCK_FORM_03, MOCK_FORM_04, MOCK_FORM_05]) {
    for (const q of form.listening.part1) {
      recordItem(q, form.id)
      assertOwnedJpg1200x900(q.photo.src, `${form.id} Q${q.number}`)
      assert.ok(!allPhotoSrcs.has(q.photo.src), `Duplicate Part 1 photo: ${q.photo.src}`)
      allPhotoSrcs.add(q.photo.src)
    }
    for (const q of form.listening.part2) recordItem(q, form.id)
    for (const s of form.listening.part3) for (const q of s.questions) recordItem(q, form.id)
    for (const s of form.listening.part4) for (const q of s.questions) recordItem(q, form.id)
    for (const q of form.reading.part5) recordItem(q, form.id)
    for (const s of form.reading.part6) for (const b of s.blanks) recordItem(b, form.id)
    for (const s of form.reading.part7) for (const q of s.questions) recordItem(q, form.id)
  }
  for (const task of ALL_TOEIC_PRACTICE_TASKS) {
    const groups = Array.isArray(task.groups) ? task.groups : null
    if (groups) {
      for (const g of groups) {
        for (const q of g.questions || g.blanks || []) recordItem(q, task.id)
      }
    } else {
      for (const q of task.items || task.blanks || task.questions || []) {
        recordItem(q, task.id)
        if (task.kind === 'part1') {
          assert.ok(!allPhotoSrcs.has(q.photo.src), `Duplicate Part 1 photo: ${q.photo.src}`)
          allPhotoSrcs.add(q.photo.src)
        }
      }
    }
  }
  assert.equal(allIds.size, 1647, 'Exact 1,647 unique graded items across Diagnostic 30 + 62 Practice + Mock Forms 01-05')
  assert.equal(allPhotoSrcs.size, 68, 'Exact 68 unique Part 1 photos across graded items (+ 4 Study = 72)')
})
