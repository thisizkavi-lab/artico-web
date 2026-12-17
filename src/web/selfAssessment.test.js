import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyLearning, parseRoute, sanitizeLearning } from './learning.js'
import {
  SELF_ASSESSMENT_KEY,
  QUESTIONS,
  evaluateSelfAssessment,
  localizedQuestions,
  parseSelfAssessment,
  saveSelfAssessment,
  selfAssessmentCopy,
} from './selfAssessmentModel.js'

test('self-assessment defines 6 four-choice reflection questions localized across all 5 languages', () => {
  assert.equal(QUESTIONS.length, 6)
  for (const lang of ['en', 'ja', 'ne', 'zh', 'ko']) {
    const copy = selfAssessmentCopy(lang)
    assert.ok(copy.pageTitle.length > 0)
    assert.ok(copy.homeSubtitle.length > 0)
    const qs = localizedQuestions(lang)
    assert.equal(qs.length, 6)
    for (const q of qs) {
      assert.equal(q.options.length, 4)
      for (const opt of q.options) {
        assert.ok(opt.text.length > 0)
      }
    }
  }
})

test('evaluateSelfAssessment maps reflections cleanly to Level Zero, Social Fluency, and Application', () => {
  const pickAll = (idx) => Object.fromEntries(QUESTIONS.map((q) => [q.id, q.options[idx].id]))

  const levelZero = evaluateSelfAssessment(pickAll(0), 'en')
  assert.equal(levelZero.trackId, 'foundation')
  assert.equal(levelZero.track.primaryHref, '#/courses?foundation')
  assert.equal(levelZero.dimensions.length, 4)

  const socialStart = evaluateSelfAssessment(pickAll(1), 'en')
  assert.equal(socialStart.trackId, 'socialStart')
  assert.equal(socialStart.track.primaryHref, '#/lesson/01/study')

  const socialFlow = evaluateSelfAssessment(pickAll(2), 'en')
  assert.equal(socialFlow.trackId, 'socialFlow')
  assert.equal(socialFlow.track.primaryHref, '#/courses?social')

  const application = evaluateSelfAssessment(pickAll(3), 'en')
  assert.equal(application.trackId, 'application')
  assert.equal(application.track.primaryHref, '#/courses?application')
})

test('saveSelfAssessment and parseSelfAssessment persist history safely and reject corrupt input', () => {
  assert.equal(SELF_ASSESSMENT_KEY, 'home-self-assessment')
  const firstAnswers = Object.fromEntries(QUESTIONS.map((q) => [q.id, q.options[1].id]))
  const secondAnswers = Object.fromEntries(QUESTIONS.map((q) => [q.id, q.options[2].id]))

  const raw1 = saveSelfAssessment(null, firstAnswers, '2026-12-10')
  const parsed1 = parseSelfAssessment(raw1)
  assert.equal(parsed1.trackId, 'socialStart')
  assert.deepEqual(parsed1.history, [{ date: '2026-12-10', trackId: 'socialStart' }])

  // Same-day retake updates that day cleanly without duplicates
  const rawSameDay = saveSelfAssessment(raw1, secondAnswers, '2026-12-10')
  assert.deepEqual(parseSelfAssessment(rawSameDay).history, [
    { date: '2026-12-10', trackId: 'socialFlow' },
  ])

  // Later-day retake appends to reflection history
  const rawLater = saveSelfAssessment(raw1, secondAnswers, '2026-12-17')
  assert.deepEqual(parseSelfAssessment(rawLater).history, [
    { date: '2026-12-10', trackId: 'socialStart' },
    { date: '2026-12-17', trackId: 'socialFlow' },
  ])

  assert.equal(parseSelfAssessment('not json'), null)
  assert.equal(parseSelfAssessment('{"v":1,"answers":{}}'), null)
  assert.equal(parseSelfAssessment('x'.repeat(5000)), null)

  // Route parsing & sanitizeLearning storage round-trip
  assert.deepEqual(parseRoute('#/self-assessment'), {
    path: '/self-assessment',
    page: 'self-assessment',
  })
  const sanitized = sanitizeLearning({
    ...emptyLearning,
    responses: { [SELF_ASSESSMENT_KEY]: rawLater },
  })
  assert.equal(sanitized.responses[SELF_ASSESSMENT_KEY], rawLater)
})
