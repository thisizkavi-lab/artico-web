import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'

test('Social Fluency practice repeats the current line without reloading it', async (t) => {
  const vite = await createServer({
    appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error'
  })
  t.after(() => vite.close())
  const { createPracticePlayback } = await vite.ssrLoadModule('/src/web/social-fluency/lib/practicePlayback.ts')

  let nextTimer = 0, now = 0, state
  const timers = new Map(), clips = []
  const browser = {
    setTimeout(fn, wait) {
      const id = ++nextTimer
      timers.set(id, { fn, at: now + wait })
      return id
    },
    clearTimeout(id) { timers.delete(id) }
  }
  const advance = ms => {
    now += ms
    for (const [id, timer] of timers) {
      if (timer.at <= now) {
        timers.delete(id)
        timer.fn()
      }
    }
  }
  const recordingId = 'practice-l6-test'
  const target = 'How do you feel about spicy food?'
  class Clip {
    constructor() { clips.push(this) }
    currentTime = 0
    duration = 2
    plays = 0
    async play() {
      this.plays++
      this.paused = false
      this.onplaying()
    }
    pause() { this.paused = true }
    finish() { this.currentTime = this.duration; this.onended() }
  }
  class Utterance { constructor(text) { this.text = text } }
  const globals = { window: browser, document: { hidden: false }, Audio: Clip, SpeechSynthesisUtterance: Utterance }
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => original ? Object.defineProperty(globalThis, key, original) : delete globalThis[key])
  }
  t.mock.method(performance, 'now', () => now)
  const fetch = t.mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    json: async () => ({
      schema: 1, complete: true,
      clips: { [recordingId]: [target, 'clips/aa/aaaaaaaaaaaaaaaaaaaaaaaa-bbbbbbbbbbbb.mp3', 2] }
    }),
  }))
  const player = createPracticePlayback(recordingId, target, next => { state = next })
  player.toggleListen(true)
  await new Promise(resolve => setImmediate(resolve))
  const first = clips[0]
  assert.equal(state.mode, 'listen')
  first.currentTime = 1
  player.toggleLoop()
  assert.equal(first.currentTime, 1, 'arming Loop does not cut off Listen')
  assert.equal(state.count, 1)
  first.finish()
  advance(239)
  assert.equal(first.plays, 1)
  advance(1)
  assert.equal(first.plays, 2)
  assert.equal(first.currentTime, 0)
  assert.equal(state.count, 2)
  assert.equal(clips.length, 1)
  assert.equal(fetch.mock.callCount(), 1)

  player.configure(1.25, true)
  assert.equal(first.playbackRate, 1.25)
  first.finish()
  assert.equal(state.yourTurn, true)
  advance(1799)
  assert.equal(first.plays, 2)
  advance(1)
  assert.equal(first.plays, 3, 'speaking gap is the recorded length at this speed + 200 ms')
  first.finish()
  advance(950)
  player.configure(2, true)
  advance(250)
  assert.equal(first.plays, 4, 'changing speed during the break credits elapsed time')
  first.finish()
  advance(500)
  player.configure(2, false)
  advance(0)
  assert.equal(first.plays, 5, 'unchecking speaking pause shortens the current break immediately')
  first.finish()
  player.toggleLoop()
  advance(5000)
  assert.equal(state.mode, 'idle')
  assert.equal(first.plays, 5)
  assert.equal(timers.size, 0)

  player.toggleLoop()
  const staleEnd = first.onended
  player.stop()
  assert.equal(first.paused, true)
  staleEnd()
  assert.equal(timers.size, 0)

  const missing = createPracticePlayback('practice-l6-missing', target, next => { state = next })
  missing.toggleLoop()
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(state.failed, true, 'a missing recording never loops silently')
  assert.equal(timers.size, 0)

  const device = createPracticePlayback('without-a-group', target, next => { state = next })
  device.toggleLoop()
  assert.equal(state.failed, true)
  assert.equal(timers.size, 0)

  const utterances = []
  browser.speechSynthesis = {
    cancel() {},
    getVoices: () => [],
    speak(utterance) {
      utterances.push(utterance)
      utterance.onstart()
    },
  }
  device.configure(0.75, true)
  device.toggleLoop()
  assert.equal(utterances[0].rate, 0.75)
  advance(1150)
  utterances[0].onend()
  advance(1349)
  assert.equal(utterances.length, 1, 'spoken fallback uses actual elapsed device speech')
  device.configure(1.25, true)
  advance(1)
  assert.equal(utterances[1].rate, 1.25)
  utterances[1].onerror()
  assert.equal(state.failed, true)
  assert.equal(timers.size, 0)
})
