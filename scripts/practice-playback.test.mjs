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

test('practice and other recorded sequences preload one clip ahead and reuse the last few lines', async t => {
  const vite = await createServer({
    appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error'
  })
  t.after(() => vite.close())
  const { speak, speakSequence, stopSpeech, prepareAudioURL } = await vite.ssrLoadModule('/src/web/social-fluency/lib/speech.ts')
  const { createPracticePlayback, preparePracticeRecording } = await vite.ssrLoadModule('/src/web/social-fluency/lib/practicePlayback.ts')
  const loaded = [], contexts = [], sources = []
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
  class Context {
    constructor() { contexts.push(this) }
    state = 'running'
    createAnalyser() { return { connect() {} } }
    createMediaElementSource(audio) {
      const src = { audio, connect() { this.live = true }, disconnect() { this.live = false } }
      sources.push(src)
      return src
    }
    async resume() { this.state = 'running' }
  }
  const globals = {
    window: { AudioContext: Context, setTimeout, clearTimeout },
    document: { hidden: false }, Audio: Clip,
  }
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => original ? Object.defineProperty(globalThis, key, original) : delete globalThis[key])
  }
  const ready = () => new Promise(resolve => setImmediate(resolve))
  const clips = {}
  const step = (text, i) => {
    const recordingId = `l1-step-${i}`
    clips[recordingId] = [text, `clips/aa/${String(i).padStart(24, 'a')}-bbbbbbbbbbbb.mp3`, 2]
    return { text, recordingId }
  }
  const steps = ['one', 'two', 'three'].map(step)
  clips['practice-l1-vocab'] = ['hello', 'clips/aa/aaaaaaaaaaaaaaaaaaaaaaaa-bbbbbbbbbbbb.mp3', 1]
  t.mock.method(globalThis, 'fetch', async () => ({
    ok: true, json: async () => ({ schema: 1, complete: true, clips }),
  }))

  let cancelled = 0
  speak('one', { recordingId: steps[0].recordingId, onCancel: () => cancelled++ })
  stopSpeech()
  await ready()
  assert.equal(cancelled, 1, 'interrupting an index request resets its controls')
  assert.equal(loaded.length, 0)

  const leavePicker = preparePracticeRecording({
    id: 'l1-vocab', practiceKind: 'vocab', spokenText: 'long example', vocabWordSpoken: 'hello',
  })
  await ready()
  assert.equal(loaded.length, 1)
  leavePicker()
  const start = () => createPracticePlayback('practice-l1-vocab', 'hello', () => {}).toggleListen(true)
  start()
  await ready()
  assert.ok(loaded[0].src, 'first Listen owns the buffered picker clip')
  assert.equal(loaded[0].plays, 1)
  loaded[0].currentTime = 1
  loaded[0].onended()
  start()
  assert.equal(loaded[0].plays, 2, 'Back reuses the recording even across card components')
  assert.equal(loaded[0].currentTime, 0)
  stopSpeech()

  const secondPlaying = new Promise(resolve => {
    speakSequence(steps, { gapMs: 0, onItemStart: idx => { if (idx === 1) resolve() } })
  })
  await ready()
  assert.equal(loaded.length, 3)
  assert.equal(loaded[1].plays, 1)
  assert.equal(loaded[2].plays, 0, 'the next recording is ready but still silent')
  loaded[1].onended()
  await secondPlaying
  await ready()
  assert.equal(loaded[2].plays, 1)
  assert.equal(loaded.length, 4)
  stopSpeech()
  assert.equal(loaded[3].src, '', 'cancel releases the next line')

  const leaveA = prepareAudioURL('/word.mp3')
  const leaveB = prepareAudioURL('/word.mp3')
  leaveA()
  leaveA()
  assert.ok(loaded[4].src, 'cleanup leaves other controls with a shared clip intact')
  speak('word', { audioUrl: '/word.mp3' })
  leaveB()
  assert.equal(loaded[4].plays, 1)
  assert.equal(contexts.length, 0, 'no Web Audio graph for ordinary pronunciation')

  const scene = () => speak('Hello!', { audioUrl: '/scene.mp3', analyse: true })
  scene()
  assert.equal(sources.length, 1)
  assert.equal(sources[0].live, true)
  stopSpeech()
  assert.equal(sources[0].live, false)
  scene()
  assert.equal(sources.length, 1, 'one Web Audio binding per media element')
  assert.equal(sources[0].live, true)
  assert.equal(loaded[5].plays, 2)
  contexts[0].state = 'suspended'
  scene()
  assert.equal(loaded[6].plays, 1, 'a suspended audio graph cannot mute the next line')
  assert.equal(sources[0].live, false)
  stopSpeech()
  for (let i = 0; i < 5; i++) speak('word', { audioUrl: `/word-${i}.mp3` })
  speak('word', { audioUrl: '/word.mp3' })
  assert.equal(loaded[4].plays, 1, 'old recordings are evicted')
  stopSpeech()
})

test('practice voice owns the microphone and recording only for the current card', async t => {
  const vite = await createServer({
    appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error'
  })
  t.after(() => vite.close())
  const { createPracticeVoice } = await vite.ssrLoadModule('/src/web/social-fluency/lib/practiceVoice.ts')

  let state, recorder, audio, expire
  const stops = t.mock.fn(), stopNative = t.mock.fn()
  const stream = { getTracks: () => [{ stop: stops }, { stop: stops }] }
  const mediaDevices = { getUserMedia: t.mock.fn(async () => stream) }
  class Recorder {
    state = 'inactive'
    start() { this.state = 'recording'; recorder = this }
    stop() { this.state = 'inactive' }
    // The browser delivers these after stop(), possibly on a different card.
    flush() {
      this.ondataavailable?.({ data: new Blob(['voice'], { type: 'audio/webm' }) })
      this.onstop?.()
    }
  }
  class Clip {
    constructor(src) { audio = this; this.src = src }
    async play() { this.paused = false }
    pause() { this.paused = true }
    removeAttribute(key) { if (key === 'src') this.src = '' }
  }
  const globals = {
    window: { setTimeout(fn) { expire = fn }, clearTimeout() { expire = undefined } },
    navigator: { mediaDevices }, MediaRecorder: Recorder, Audio: Clip,
  }
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value })
    t.after(() => original ? Object.defineProperty(globalThis, key, original) : delete globalThis[key])
  }
  const blobs = [], revoked = []
  t.mock.method(URL, 'createObjectURL', blob => 'blob:take-' + blobs.push(blob))
  t.mock.method(URL, 'revokeObjectURL', url => revoked.push(url))
  const voice = createPracticeVoice(stopNative, next => { state = next })

  await voice.toggleRecord()
  assert.equal(stopNative.mock.callCount(), 1)
  assert.deepEqual(mediaDevices.getUserMedia.mock.calls[0].arguments, [{ audio: true }])
  assert.equal(state.status, 'recordingVoice')
  await voice.toggleRecord()
  assert.equal(stops.mock.callCount(), 2, 'release every mic track before encoding finishes')
  recorder.flush()
  assert.equal(await blobs[0].text(), 'voice')
  assert.deepEqual(state, { status: 'idle', hasClip: true })
  voice.togglePlayback()
  assert.equal(stopNative.mock.callCount(), 2)
  assert.equal(audio.src, 'blob:take-1')
  assert.equal(state.status, 'playingVoice')
  audio.onended()
  assert.deepEqual(state, { status: 'idle', hasClip: true })
  voice.togglePlayback()
  voice.interrupt()
  assert.equal(audio.paused, true)
  assert.equal(state.hasClip, true, 'switching back to Listen keeps the take')

  await voice.toggleRecord()
  await voice.toggleRecord()
  voice.togglePlayback()
  assert.equal(audio.paused, true, 'do not replay the old clip while encoding the replacement')
  recorder.flush()
  assert.deepEqual(revoked, ['blob:take-1'])
  voice.togglePlayback()
  assert.equal(audio.src, 'blob:take-2')
  voice.clear()
  assert.equal(audio.paused, true)
  assert.deepEqual(revoked, ['blob:take-1', 'blob:take-2'])
  assert.deepEqual(state, { status: 'idle', hasClip: false })

  await voice.toggleRecord()
  voice.clear()
  assert.equal(recorder.state, 'inactive')
  recorder.flush()
  assert.equal(blobs.length, 2, 'leaving a card discards late recorder events')

  let grant
  mediaDevices.getUserMedia = () => new Promise(resolve => { grant = resolve })
  const pending = voice.toggleRecord()
  assert.equal(state.status, 'micRequest')
  voice.clear()
  const before = stops.mock.callCount()
  grant(stream)
  await pending
  assert.equal(stops.mock.callCount(), before + 2, 'a stale permission grant never keeps the mic open')
  assert.deepEqual(state, { status: 'idle', hasClip: false })

  mediaDevices.getUserMedia = async () => { throw new DOMException('Denied', 'NotAllowedError') }
  await voice.toggleRecord()
  assert.equal(state.status, 'micDenied')
  expire()
  assert.equal(state.status, 'idle')
  globalThis.MediaRecorder = undefined
  await voice.toggleRecord()
  assert.equal(state.status, 'micUnavailable')
  voice.clear()
  assert.equal(expire, undefined, 'leaving a card cancels its temporary message')
})
