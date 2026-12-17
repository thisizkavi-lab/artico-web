import assert from 'node:assert/strict'
import { test } from 'node:test'
import { anchoredPosition, DEFAULT_CLOCK, idleTimer, normalizeClock, parseDuration, pointAt, remainingTimerMs, transitionTimer } from './clockModel.js'
import { clockCopy, clockFormat } from './clockStrings.js'

test('clock is opt-in, and saved preferences are sanitized', () => {
  assert.deepEqual(normalizeClock(null), DEFAULT_CLOCK)
  assert.deepEqual(normalizeClock({ enabled: 1, face: 'analogue', x: -22, y: 12, chime: 'true', folded: true }),
    { enabled: false, face: 'analogue', x: 0, y: 1, chime: false, folded: true })
  assert.deepEqual(normalizeClock({ x: NaN, y: Infinity }), DEFAULT_CLOCK)
})

test('clock duration accepts localized digits and rejects invalid or empty time', () => {
  for (const [m, s, n] of [['२', '०१', 121], ['００', '０２', 2], ['٩٩', '٥٩', 5999], ['', '1', 1], ['0', '0', null],
    ['00', '60', null], ['-1', '5', null], ['1e', '', null], ['100', '0', null]]) assert.equal(parseDuration(m, s), n)
})

test('timer counts from the deadline and completes exactly once despite a delayed clock tick', () => {
  const run = transitionTimer(idleTimer(), { type: 'start', seconds: 10 }, 1000)
  assert.equal(run.deadline, 11000)
  assert.equal(remainingTimerMs(run, 4500), 6500)
  assert.equal(transitionTimer(run, { type: 'tick' }, 10999), run)
  const done = transitionTimer(run, { type: 'tick' }, 13001)
  assert.equal(done.status, 'complete')
  assert.equal(remainingTimerMs(done, 13001), 0)
  assert.equal(transitionTimer(done, { type: 'tick' }, 22001), done)
  assert.equal(transitionTimer(done, { type: 'start', seconds: 5 }, 22001).id, run.id + 1)
})

test('pause, resume and reset preserve exactly the remaining interval', () => {
  const run = transitionTimer(idleTimer(), { type: 'start', seconds: 5 }, 1000)
  const paused = transitionTimer(run, { type: 'pause' }, 2345)
  assert.equal(paused.status, 'paused')
  assert.equal(remainingTimerMs(paused, 40000), 3655)
  const resumed = transitionTimer(paused, { type: 'start', seconds: 1 }, 6000)
  assert.equal(resumed.deadline, 9655)
  assert.equal(resumed.id, run.id)
  assert.equal(resumed.durationMs, run.durationMs)
  const reset = transitionTimer(resumed, { type: 'reset' }, 7000)
  assert.equal(reset.status, 'idle')
  assert.equal(reset.deadline, 0)
  assert.equal(reset.id, run.id)
})

test('drag stays in bounds, including visual viewport offsets and an occupied bottom bar', () => {
  const viewport = { left: 10, top: 4, width: 350, height: 560 }
  const size = { width: 262, height: 260 }
  const rightBottom = anchoredPosition(viewport, size, { x: 1, y: 1 })
  assert.equal(rightBottom.x + size.width, 352)
  assert.equal(rightBottom.y + size.height, 556)
  assert.deepEqual(pointAt(rightBottom, -500, 1000), { x: 0, y: 1 })
  const pinned = anchoredPosition(viewport, { width: 350, height: 580 }, { x: 1, y: 1 })
  assert.equal(pinned.x, 18)
  assert.equal(pinned.y, 12)
  assert.deepEqual(pointAt(pinned, 100, 100, {x: .3, y: .6}), {x: .3, y: .6})
})

test('the five support languages supply all clock strings and formatted digits', () => {
  const keys = Object.keys(clockCopy('en'))
  for (const lang of ['en', 'ja', 'ko', 'ne', 'zh']) {
    const copy = clockCopy(lang)
    assert.deepEqual(Object.keys(copy), keys)
    assert.ok(keys.every(key => typeof copy[key] === 'string' && copy[key].trim()))
    assert.ok(clockFormat(lang).countdown(61).includes(':'))
    assert.ok(clockFormat(lang).time(new Date(2026, 11, 16, 10, 23)))
  }
  assert.equal(clockFormat('ne').countdown(61), '०१:०१')
})
