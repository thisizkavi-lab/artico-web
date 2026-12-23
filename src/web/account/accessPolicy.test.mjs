import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  classifyApplicationRoute,
  isFreeInkBlock,
  isFreeSocialChapter,
  isFreeVocabularyTopic,
  isPublicAudioGroup,
  requiredCourseForRoute,
} from './accessPolicy.js'

const outlines = JSON.parse(readFileSync(new URL('../publicCourseOutlines.json', import.meta.url), 'utf8'))

test('Free vs locked Social Fluency chapters: only Chapter 01 (Greetings) is free', () => {
  assert.equal(isFreeSocialChapter(1), true)
  assert.equal(isFreeSocialChapter('01'), true)
  assert.equal(isFreeSocialChapter(2), false)
  assert.equal(isFreeSocialChapter(145), false)
  assert.equal(requiredCourseForRoute({ page: 'lesson', id: '01', lessonNumber: 1 }), null)
  assert.equal(requiredCourseForRoute({ page: 'lesson', id: '02', lessonNumber: 2 }), 'social-fluency')
  assert.equal(requiredCourseForRoute({ page: 'lesson', id: '145', lessonNumber: 145 }), 'social-fluency')
})

test('Free vs locked Vocabulary topics: first 4 chapters (01-04) and directory outline are free', () => {
  assert.equal(requiredCourseForRoute({ page: 'vocabulary', topic: null }), null)
  for (const n of [1, 2, 3, 4]) {
    assert.equal(isFreeVocabularyTopic(n), true)
    assert.equal(requiredCourseForRoute({ page: 'vocabulary', topic: String(n).padStart(2, '0') }), null)
  }
  for (const n of [5, 6, 38, 78]) {
    assert.equal(isFreeVocabularyTopic(n), false)
    assert.equal(requiredCourseForRoute({ page: 'vocabulary', topic: String(n).padStart(2, '0') }), 'social-fluency')
  }
})

test('Audio groups & InkStage blocks only mark free scope as public', () => {
  for (const g of ['lesson-001', 'vocab-01', 'vocab-02', 'vocab-03', 'vocab-04']) {
    assert.equal(isPublicAudioGroup(g), true)
  }
  for (const g of ['lesson-002', 'lesson-145', 'vocab-05', 'vocab-78']) {
    assert.equal(isPublicAudioGroup(g), false)
  }
  assert.equal(isFreeInkBlock('l1-conv-1'), true)
  assert.equal(isFreeInkBlock('l1-conv-2'), true)
  assert.equal(isFreeInkBlock('l2-conv-1'), false)
  assert.equal(isFreeInkBlock('l10-conv-1'), false)
})

test('Tour & catalog routes stay publicly browsable without bouncing to landing', () => {
  for (const page of ['home', 'courses', 'foundation', 'progress', 'self-assessment', 'saved', 'practice', 'account', 'invite']) {
    assert.equal(requiredCourseForRoute({ page }), null)
  }
})

test('IELTS exposes canonical GitHub Pages hubs, overview, skill entrances, and mocks catalog, while gating lessons & exams', () => {
  // Open hubs & outlines
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'home', path: '/application/tests/ielts/home/study' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'listening', view: 'study', path: '/application/tests/ielts/listening/study' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'reading', view: 'practice', path: '/application/tests/ielts/reading/practice' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'mock', view: 'practice', path: '/application/tests/ielts/mock/practice' }, outlines).kind, 'outline')
  // Free Everything about IELTS (all 4 chapters)
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'overview', part: 1, path: '/application/tests/ielts/overview/study?part=1' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'overview', part: 4, path: '/application/tests/ielts/overview/study?part=4' }, outlines).kind, 'free')
  // Locked actual lessons, practice papers, guided, simulation, language bank
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'listening', view: 'study', part: 1, path: '/application/tests/ielts/listening/study?part=1' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'writing', view: 'practice', part: 2, path: '/application/tests/ielts/writing/practice?part=2' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'guided', view: 'study', path: '/application/tests/ielts/guided/study' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'simulation', view: 'practice', path: '/application/tests/ielts/simulation/practice' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', area: 'language', view: 'study', path: '/application/tests/ielts/language/study' }, outlines).kind, 'locked')
})

test('TOEIC exposes canonical GitHub Pages hub, overview, section outlines, mocks catalog, and Free Part 1 Lesson 1, while gating Parts 2-7 & exams', () => {
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'home', path: '/application/tests/toeic/home' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'listening', path: '/application/tests/toeic/listening' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'mocks', path: '/application/tests/toeic/mocks' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'overview', path: '/application/tests/toeic/overview' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'listening', mode: 'study', part: 1, path: '/application/tests/toeic/listening?mode=study&part=1' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'listening', mode: 'study', lesson: 'l1-photo-aspect', path: '/application/tests/toeic/listening?mode=study&lesson=l1-photo-aspect' }, outlines).kind, 'free')
  // Locked
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'listening', mode: 'study', part: 2, path: '/application/tests/toeic/listening?mode=study&part=2' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'listening', mode: 'practice', part: 1, path: '/application/tests/toeic/listening?mode=practice&part=1' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'reading', mode: 'study', part: 5, path: '/application/tests/toeic/reading?mode=study&part=5' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'mocks', form: 'mock-form-01', path: '/application/tests/toeic/mocks?form=mock-form-01' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'home', task: 'review', path: '/application/tests/toeic/home?task=review' }, outlines).kind, 'locked')
})

test('Reading, Jobs, Presentations, Academic, Writing, Ideas, and Other Half open hubs + Lesson 1 and gate locked lessons separately from Social Fluency', () => {
  // Outlines
  assert.equal(classifyApplicationRoute({ id: 'reading', path: '/application/reading' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'reading', stage: 'elementary', path: '/application/reading/elementary' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'interviews', section: 'home', path: '/application/interviews' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'presentations', path: '/application/presentations' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'academic', section: 'home', path: '/application/academic' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'writing', section: 'home', path: '/application/writing' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'writing', section: 'expression', path: '/application/writing/expression' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'ideas', path: '/application/ideas' }, outlines).kind, 'outline')

  // Free Lesson 1 / Story 1 / Opening Essay
  assert.equal(classifyApplicationRoute({ id: 'reading', stage: 'elementary', text: 'lion-and-mouse', path: '/application/reading/elementary/lion-and-mouse' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'interviews', section: 'home', panel: 'about', path: '/application/interviews?panel=about' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', area: 'listening', part: 0, path: '/application/tests/toeic/listening?part=0' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'presentations', lesson: '01', mode: 'study', path: '/application/presentations/01/study' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'academic', section: 'lesson', lesson: '01', mode: 'study', path: '/application/academic/lesson/01/study' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'writing', section: 'expression', lesson: '01', mode: 'study', path: '/application/writing/expression/01/study' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'ideas', lesson: '01', mode: 'study', path: '/application/ideas/01/study' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'other-half', path: '/other-half' }, outlines).kind, 'free')

  // Locked lessons stay gated under 'application'
  assert.equal(classifyApplicationRoute({ id: 'reading', stage: 'elementary', text: 'omusubi-kororin', path: '/application/reading/elementary/omusubi-kororin' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'reading', stage: 'intermediate', text: 'some-story', path: '/application/reading/intermediate/some-story' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'interviews', section: 'resume', path: '/application/interviews/resume' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'presentations', lesson: '02', mode: 'study', path: '/application/presentations/02/study' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'academic', section: 'lesson', lesson: '02', mode: 'study', path: '/application/academic/lesson/02/study' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'writing', section: 'lab', path: '/application/writing/lab' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'ideas', lesson: '02', mode: 'study', path: '/application/ideas/02/study' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'other-half', chapter: '02', path: '/other-half/02/study' }, outlines).kind, 'locked')
  assert.equal(requiredCourseForRoute({ page: 'other-half', chapter: '02' }), 'application')
  assert.equal(requiredCourseForRoute({ page: 'other-half', section: 'slang' }), 'application')
  assert.equal(requiredCourseForRoute({ page: 'other-half' }), null)
})
