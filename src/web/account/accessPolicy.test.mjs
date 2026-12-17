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
  for (const page of ['home', 'courses', 'foundation', 'progress', 'saved', 'practice', 'account', 'invite']) {
    assert.equal(requiredCourseForRoute({ page }), null)
  }
})

test('Application Layer courses expose public outlines & free Lesson 1, and gate locked lessons separately from Social Fluency', () => {
  // Outlines stay open
  assert.equal(classifyApplicationRoute({ id: 'reading', path: '/application/reading' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', path: '/application/tests/ielts' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', path: '/application/tests/toeic' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'other-half', path: '/application/other-half' }, outlines).kind, 'outline')
  assert.equal(classifyApplicationRoute({ id: 'interviews', path: '/application/interviews' }, outlines).kind, 'outline')

  // First lesson is free
  assert.equal(classifyApplicationRoute({ id: 'reading', path: `/application/reading/elementary/${outlines.reading.freeLessonId}` }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', path: '/application/tests/ielts/overview/study?part=1' }, outlines).kind, 'free')
  assert.equal(classifyApplicationRoute({ id: 'other-half', path: '/application/other-half/introduction' }, outlines).kind, 'free')

  // Locked lessons stay gated under 'application' (NEVER unlocked by Social Fluency)
  assert.equal(classifyApplicationRoute({ id: 'reading', path: '/application/reading/intermediate/some-story' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'ielts', path: '/application/tests/ielts/listening/study' }, outlines).kind, 'locked')
  assert.equal(classifyApplicationRoute({ id: 'tests', exam: 'toeic', path: '/application/tests/toeic/listening/part-2' }, outlines).kind, 'locked')
  assert.equal(requiredCourseForRoute({ page: 'other-half', chapter: '02' }), 'application')
})
