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

test('scene openings and the next speaker stay buffered independently of playback and 3D', async (t) => {
  const vite = await createServer({
    appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error'
  })
  t.after(() => vite.close())
  const { speak, prepareRecordedSpeech, stopSpeech } = await vite.ssrLoadModule('/src/web/social-fluency/lib/speech.ts')
  const { readFileSync } = await import('node:fs')
  const manifest = JSON.parse(readFileSync(new URL('../public/audio/artico-course/v1/index/lesson-001.json', import.meta.url), 'utf8'))
  const loaded = []
  class Clip {
    constructor() { loaded.push(this) }
    readyState = 4
    currentTime = 0
    duration = 2
    plays = 0
    async play() { this.plays++; this.onplaying() }
    pause() {}
    removeAttribute(key) { if (key === 'src') this.src = '' }
    load() {}
  }
  const original = Object.getOwnPropertyDescriptor(globalThis, 'Audio')
  Object.defineProperty(globalThis, 'Audio', { configurable: true, value: Clip })
  t.after(() => original ? Object.defineProperty(globalThis, 'Audio', original) : delete globalThis.Audio)
  const fetch = t.mock.method(globalThis, 'fetch', async () => ({ ok: true, json: async () => manifest }))
  const ready = () => new Promise(resolve => setImmediate(resolve))
  const prepare = id => prepareRecordedSpeech(id, manifest.clips[id][0])
  const play = (id, startAt = 0) => speak(manifest.clips[id][0], { recordingId: id, startAt })

  const releaseFirst = prepare('l1-c1-t1')
  const releaseSecond = prepare('l1-c2-t1')
  const cancelEarly = prepare('l1-c1-t4')
  cancelEarly()
  await ready()
  assert.equal(fetch.mock.callCount(), 1)
  assert.equal(loaded.length, 2)
  const [first, second] = loaded
  assert.equal(first.preload, 'auto')
  play('l1-c1-t1')
  releaseFirst()
  assert.equal(first.plays, 1, 'tap uses the ready clip synchronously')
  assert.ok(first.src, 'slot cleanup cannot interrupt a consumed clip')

  const releaseReply = prepare('l1-c1-t2')
  await ready()
  const reply = loaded[2]
  assert.ok(reply, 'the next line can load while the current speaker is audible')
  first.onended()
  play('l1-c1-t2')
  releaseReply()
  assert.equal(reply.plays, 1)
  stopSpeech()
  play('l1-c2-t1', 0.5)
  releaseSecond()
  assert.equal(loaded.length, 3, 'unrelated playback preserved the second scene’s opening')
  assert.equal(second.currentTime, 0.5, 'resume seeks even after metadata arrived')
  stopSpeech()

  const releaseUnused = prepare('l1-c1-t3')
  await ready()
  releaseUnused()
  assert.equal(loaded[3].src, '', 'unmount detaches unused clips')
  const releaseFailed = prepare('l1-c1-t4')
  await ready()
  loaded[4].error = new Error('temporary preload failure')
  play('l1-c1-t4')
  assert.equal(loaded[5].plays, 1, 'a failed preload is retried on demand')
  releaseFailed()
  stopSpeech()
})
