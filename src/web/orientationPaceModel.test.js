import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  COURSE_VOLUME,
  PACE_LIMITS,
  PACE_PRESETS,
  calculateFluencyPace,
  formatDailyDuration,
  formatDurationRange,
  formatShortDuration,
} from './orientationPaceModel.js'

test('curriculum counts match exact Social Fluency and Vocabulary catalogs', () => {
  assert.equal(COURSE_VOLUME.socialChapters, 145)
  assert.equal(COURSE_VOLUME.socialPhrases, 4913)
  assert.equal(COURSE_VOLUME.vocabTopics, 78)
  assert.equal(COURSE_VOLUME.vocabTerms, 4212)
  assert.equal(
    COURSE_VOLUME.socialPhrases + COURSE_VOLUME.vocabTerms,
    COURSE_VOLUME.totalItems,
  )
})

test('daily split always conserves total minutes and respects the sleep consolidation cap', () => {
  for (let mins = PACE_LIMITS.minMinutes; mins <= PACE_LIMITS.maxMinutes; mins += 15) {
    const res = calculateFluencyPace(mins, 'basics')
    assert.equal(
      res.newMinutes + res.reviewMinutes + res.immersionMinutes,
      mins,
      `split must sum to ${mins}`,
    )
    assert.ok(
      res.newMinutes + res.reviewMinutes <= PACE_LIMITS.sleepCapMinutes,
      `structured study must stay within sleep cap at ${mins}m`,
    )
    assert.ok(res.reviewMinutes >= res.newMinutes, `review must be >= new study at ${mins}m`)
    assert.ok(res.courseMonthsRange[1] > res.courseMonthsRange[0])
    assert.ok(res.fluencyMonthsRange[1] > res.fluencyMonthsRange[0])
    assert.ok(res.fluencyMonthsRange[0] > res.courseMonthsRange[0])
  }
})

test('more daily time never produces a longer timeline and sleep cap activates above 3h/day', () => {
  for (const level of ['basics', 'scratch']) {
    let prevCourseMax = Infinity
    let prevFluencyMax = Infinity
    for (let mins = PACE_LIMITS.minMinutes; mins <= PACE_LIMITS.maxMinutes; mins += 15) {
      const res = calculateFluencyPace(mins, level)
      assert.ok(
        res.courseMonthsRange[1] <= prevCourseMax,
        `course upper bound increased at ${mins}m (${level})`,
      )
      assert.ok(
        res.fluencyMonthsRange[1] <= prevFluencyMax,
        `fluency upper bound increased at ${mins}m (${level})`,
      )
      prevCourseMax = res.courseMonthsRange[1]
      prevFluencyMax = res.fluencyMonthsRange[1]
    }
  }

  const at3h = calculateFluencyPace(180, 'basics')
  const at5h = calculateFluencyPace(300, 'basics')
  assert.equal(at3h.hitsSleepCap, false)
  assert.equal(at5h.hitsSleepCap, true)
  assert.equal(at5h.tier, 'immersion')
  assert.ok(at5h.immersionMinutes >= 120, '5h/day channels 2h+ to real listening & speaking')
  assert.ok(
    at3h.courseMonthsRange[0] - at5h.courseMonthsRange[0] <= 3,
    'sleep cap prevents 5h/day from cutting course mastery in half vs 3h/day',
  )
})

test('starting from scratch takes longer than starting with school English', () => {
  for (const mins of PACE_PRESETS) {
    const basics = calculateFluencyPace(mins, 'basics')
    const scratch = calculateFluencyPace(mins, 'scratch')
    assert.ok(scratch.courseMonthsRange[1] > basics.courseMonthsRange[1])
    assert.ok(scratch.fluencyMonthsRange[1] > basics.fluencyMonthsRange[1])
  }
})

test('invalid inputs clamp safely to supported bounds', () => {
  assert.equal(calculateFluencyPace(0).dailyMinutes, PACE_LIMITS.minMinutes)
  assert.equal(calculateFluencyPace(999).dailyMinutes, PACE_LIMITS.maxMinutes)
  assert.equal(calculateFluencyPace(Number.NaN).dailyMinutes, PACE_LIMITS.defaultMinutes)
  assert.equal(calculateFluencyPace(120, 'unknown').startingLevel, 'basics')
})

test('duration and daily formatting work across all 5 languages without em dashes', () => {
  const langs = ['en', 'ja', 'zh', 'ko', 'ne']
  for (const lang of langs) {
    for (const mins of [15, 30, 60, 90, 120, 180, 300]) {
      const pace = calculateFluencyPace(mins, 'basics')
      const daily = formatDailyDuration(mins, lang)
      const short = formatShortDuration(mins, lang)
      const course = formatDurationRange(pace.courseMonthsRange, lang)
      const fluency = formatDurationRange(pace.fluencyMonthsRange, lang)
      for (const str of [daily, short, course, fluency]) {
        assert.ok(str.length > 0)
        assert.ok(!str.includes('\u2014'), `no em dash allowed in ${str}`)
      }
    }
  }
})

test('orientation pace files contain zero em dashes', () => {
  for (const rel of ['./orientationPaceModel.js', './OrientationPaceCalculator.jsx']) {
    const src = readFileSync(new URL(rel, import.meta.url), 'utf8')
    assert.ok(!src.includes('\u2014'), `em dash found in ${rel}`)
  }
})
