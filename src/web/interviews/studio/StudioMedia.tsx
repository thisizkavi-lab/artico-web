// One local rehearsal session. The dedicated DOM island keeps recording alive when React
// re-renders a cue card. Never requests camera or microphone until explicit user action.

import { useEffect, useRef } from 'react'

export interface StudioMediaProps {
  japanese: boolean
  question: string
  sessionKey: string
  audioSrc?: string
  followUp?: string
  followUpAudioSrc?: string
}

function mountStudioMedia(host: HTMLElement, s: StudioMediaProps): () => void {
  const t = (en: string, ja: string) => (s.japanese ? ja : en)
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, label = '') => {
    const n = document.createElement(tag)
    n.className = cls
    if (label) n.textContent = label
    return n
  }
  const glyphs: Record<string, string> = {
    hear: 'M11 4 6 8H3v8h3l5 4z M15 9c2 1.5 2 4.5 0 6 M18 6c4 3 4 9 0 12',
    mic: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z M5 11a7 7 0 0 0 14 0 M12 18v4 M8 22h8',
    cam: 'M3 6h12v12H3z M15 10l6-3v10l-6-3z',
    stop: 'M6.5 6.5h11v11h-11z',
    again: 'M4 10a8 8 0 1 1 1.8 7.5 M4 4v6h6',
  }
  const icon = (v: string) => {
    const n = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n.setAttribute('viewBox', '0 0 24 24')
    n.setAttribute('width', '18')
    n.setAttribute('height', '18')
    n.setAttribute('aria-hidden', 'true')
    n.setAttribute('fill', 'none')
    n.setAttribute('stroke', 'currentColor')
    n.setAttribute('stroke-width', '1.7')
    n.setAttribute('stroke-linecap', 'round')
    n.setAttribute('stroke-linejoin', 'round')
    const p = document.createElementNS(n.namespaceURI, 'path')
    p.setAttribute('d', glyphs[v])
    n.append(p)
    return n
  }
  const button = (cls: string) => {
    const b = el('button', cls)
    b.type = 'button'
    return b
  }
  const label = (b: HTMLButtonElement, g: string, text: string) => {
    const key = g + '|' + text
    if (b.dataset.label === key) return
    b.dataset.label = key
    b.replaceChildren(icon(g), el('span', 'ars-control-label', text))
  }

  const roomEl = host.closest<HTMLElement>('.ars-room, [data-studio-room]')
  const followText = (s.followUp || '').trim()
  const canFollow = Boolean(followText) && followText.toLowerCase() !== s.question.trim().toLowerCase()
  let onFollow = false
  let sawFollow = false
  let previousCue = false
  const wording = () => (onFollow ? followText : s.question)

  const bar = el('div', 'ars-media-bar')
  const prompt = button('ars-media-prompt')
  const rec = button('ars-media-record')
  const cam = button('ars-media-camera')
  bar.append(prompt, rec, cam)

  const follow = button('ars-follow-switch')
  follow.hidden = !canFollow
  follow.setAttribute('aria-controls', 'ars-active-prompt')

  const clock = el('span', 'ars-media-clock')
  clock.setAttribute('aria-live', 'off')
  clock.hidden = true
  bar.append(clock)

  const status = el('p', 'ars-media-status')
  status.setAttribute('role', 'status')
  status.setAttribute('aria-live', 'polite')

  const frame = roomEl?.querySelector<HTMLElement>('.ars-stage-frame')
  const provided = frame?.querySelector<HTMLElement>('.ars-self-pane')
  const providedSelf = provided?.querySelector<HTMLVideoElement>('video[data-ars-self-video], video.ars-self-video')
  const ownsPane = !provided || !providedSelf
  const preview = (!ownsPane && provided) || el('div', 'ars-media-preview ars-self-pane')
  preview.hidden = true
  const self = (!ownsPane && providedSelf) || el('video', 'ars-self-video')
  self.autoplay = true
  self.muted = true
  self.playsInline = true
  self.style.transform = 'scaleX(-1)'
  self.setAttribute('aria-label', t('Your camera preview', '自分の映像'))
  if (ownsPane) preview.append(self, el('span', 'ars-preview-caption', t('You', 'あなた')))

  const take = el('div', 'ars-media-take')
  take.hidden = true
  const takeTitle = el('strong', 'ars-take-title')
  const audio = el('audio', 'ars-take-audio')
  audio.controls = true
  audio.preload = 'metadata'
  audio.setAttribute('aria-label', t('Listen to your take', '録音を聴く'))
  const save = el('a', 'ars-take-download', t('Download take', 'テイクをダウンロード'))
  take.append(takeTitle, audio, save)

  const privacy = el(
    'p',
    'ars-media-privacy',
    t('Takes stay in this tab. Download one to keep it.', 'テイクはこのタブ内だけに保存されます。残したいものはダウンロードしてください。'),
  )
  const include = el('label', 'ars-media-include')
  const mode = el('select', 'ars-media-mode')
  const videoOpt = el('option', '', t('Camera + microphone', 'カメラとマイク'))
  videoOpt.value = 'video'
  const audioOpt = el('option', '', t('Audio only', '音声のみ'))
  audioOpt.value = 'audio'
  mode.append(videoOpt, audioOpt)
  mode.value = 'video'
  mode.setAttribute('aria-label', t('Recording mode', '収録モード'))
  include.append(mode)

  const movie = el('video', 'ars-take-video')
  movie.controls = true
  movie.playsInline = true
  movie.preload = 'metadata'
  movie.hidden = true
  movie.setAttribute('aria-label', t('Watch your take', '自分のテイクを再生'))
  take.insertBefore(movie, save)
  bar.append(include)

  host.replaceChildren(bar, status, take, follow, privacy)
  if (frame) {
    cam.classList.add('ars-stage-camera')
    preview.classList.add('ars-stage-self')
    if (ownsPane) frame.append(preview)
    frame.append(cam, movie)
  } else {
    host.insertBefore(preview, take)
  }

  let videoArmed = false
  let ownedVideo: MediaStreamTrack | null = null
  let lastWasVideo = false
  const stopOwnedVideo = () => {
    ownedVideo?.stop()
    ownedVideo = null
  }
  let live = true
  let heard = false
  let promptOn = false
  let voiceGen = 0
  let micGen = 0
  let camGen = 0
  let count = 0
  let blobUrl = ''
  let promptAudio: HTMLAudioElement | null = null
  let utter: SpeechSynthesisUtterance | null = null
  let camera: MediaStream | null = null
  let mic: MediaStream | null = null
  let recorder: MediaRecorder | null = null
  let cameraWait = false
  let micState: 'off' | 'pending' | 'recording' | 'ending' = 'off'
  let tick = 0
  let started = 0
  let duration = 0

  const fmt = (n: number) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}`
  const report = (str: string) => {
    if (live) status.textContent = str
  }
  const activeSpeech = (b: boolean) => {
    const room = host.closest<
      HTMLElement & { __articoPrompt?: { speaking: boolean; audio: HTMLAudioElement | null; question: string } }
    >('[data-studio-room], .ars-room')
    const detail = { speaking: b, audio: b ? promptAudio : null, question: wording() }
    if (room) {
      room.setAttribute('data-speaking', String(b))
      if (b) room.__articoPrompt = detail
      else delete room.__articoPrompt
    }
    host.dispatchEvent(new CustomEvent('artico-interviewer-speaking', { bubbles: true, detail }))
  }
  const stopTracks = (a: MediaStream | null) => a?.getTracks().forEach((tr) => tr.stop())
  const clearClock = () => {
    window.clearInterval(tick)
    tick = 0
    clock.hidden = true
  }

  const paint = () => {
    follow.hidden = !canFollow || Boolean(blobUrl)
    follow.disabled = micState !== 'off'
    follow.setAttribute('aria-pressed', String(onFollow))
    const followLabel = onFollow
      ? t('Back to the first question', '最初の質問に戻る')
      : sawFollow
        ? t('Return to the follow-up', '追加の質問に戻る')
        : t('Try a follow-up', '追加の質問に挑戦')
    if (follow.textContent !== followLabel) follow.textContent = followLabel

    prompt.disabled = micState !== 'off'
    prompt.setAttribute('aria-pressed', String(promptOn))
    label(
      prompt,
      promptOn ? 'stop' : 'hear',
      promptOn ? t('Stop question', '質問を停止') : heard ? t('Replay question', '質問をもう一度聴く') : t('Hear question', '質問を聴く'),
    )
    label(
      rec,
      micState === 'recording' ? 'stop' : blobUrl ? 'again' : mode.value === 'video' ? 'cam' : 'mic',
      micState === 'recording'
        ? t('Stop recording', '録音を停止')
        : micState === 'pending'
          ? t('Cancel request', '許可リクエストを取り消す')
          : micState === 'ending'
            ? t('Finishing…', '録音の処理中…')
            : blobUrl
              ? t('Try again', 'もう一度')
              : mode.value === 'video'
                ? t('Record video', '動画を収録')
                : t('Record audio', '音声を録音'),
    )
    rec.dataset.state = micState
    rec.setAttribute('aria-pressed', String(micState === 'recording'))
    rec.disabled = micState === 'ending' || cameraWait

    label(
      cam,
      'cam',
      cameraWait ? t('Cancel camera request', 'カメラの要求を取り消す') : camera ? t('Camera off', 'カメラを切る') : t('My camera', '自分のカメラ'),
    )
    cam.setAttribute('aria-pressed', String(Boolean(camera)))
    preview.hidden = !camera
    frame?.setAttribute('data-self-camera', camera ? 'on' : 'off')
    frame?.setAttribute('data-split', String(Boolean(camera)))
    prompt.hidden = Boolean(blobUrl)
    include.hidden = Boolean(blobUrl)
    cam.hidden = Boolean(blobUrl)
    mode.disabled = micState !== 'off'
    cam.disabled = micState === 'pending' || micState === 'ending'
  }

  function stopPrompt() {
    voiceGen++
    if (promptAudio) {
      promptAudio.onplaying = null
      promptAudio.onended = null
      promptAudio.onerror = null
      promptAudio.pause()
      promptAudio = null
    }
    if (utter) {
      utter.onstart = null
      utter.onend = null
      utter.onerror = null
      window.speechSynthesis?.cancel()
      utter = null
    }
    activeSpeech(false)
    promptOn = false
    paint()
  }

  function safeSrc(src: string | undefined): string | undefined {
    if (!src) return undefined
    if (/^data:audio\//i.test(src) || src.startsWith('blob:')) return src
    try {
      const url = new URL(src, location.href)
      if (url.origin === location.origin && ['https:', 'http:', 'file:'].includes(url.protocol)) return url.href
    } catch {
      return undefined
    }
    return undefined
  }

  const voiceUnavailable = () =>
    report(
      t(
        'Voice playback isn’t available here. The question above is still yours to practise.',
        'この環境では質問の音声を再生できません。上に表示された質問で練習できます。',
      ),
    )

  function startVoice(gen: number) {
    if (!live || gen !== voiceGen) return
    const syn = window.speechSynthesis
    const v = syn?.getVoices().filter((voice) => voice.localService && /^en(?:-|$)/i.test(voice.lang))
    if (!v?.length || typeof SpeechSynthesisUtterance === 'undefined') {
      stopPrompt()
      voiceUnavailable()
      return
    }
    try {
      const u = new SpeechSynthesisUtterance(wording())
      utter = u
      u.voice = v.find((voice) => /^en-(US|GB)$/i.test(voice.lang)) || v[0]
      u.lang = u.voice.lang
      u.rate = 0.97
      u.onstart = () => {
        if (live && gen === voiceGen) {
          heard = true
          activeSpeech(true)
          paint()
        }
      }
      u.onend = () => {
        if (live && gen === voiceGen) {
          stopPrompt()
          report(t('Your turn.', 'あなたの番です。'))
        }
      }
      u.onerror = () => {
        if (live && gen === voiceGen) {
          stopPrompt()
          voiceUnavailable()
        }
      }
      promptOn = true
      paint()
      syn.speak(u)
    } catch {
      stopPrompt()
      voiceUnavailable()
    }
  }

  function hear() {
    if (promptOn) {
      stopPrompt()
      return
    }
    if (micState !== 'off') return
    audio.pause()
    movie.pause()
    report('')
    stopPrompt()
    const gen = voiceGen
    const src = safeSrc(onFollow ? s.followUpAudioSrc : s.audioSrc)
    if (!src) {
      startVoice(gen)
      return
    }
    const a = new Audio()
    promptAudio = a
    promptOn = true
    paint()
    let failed = false
    const fallback = () => {
      if (failed || !live || gen !== voiceGen) return
      failed = true
      a.onerror = null
      a.onplaying = null
      a.onended = null
      a.pause()
      promptAudio = null
      startVoice(gen)
    }
    a.onplaying = () => {
      if (live && gen === voiceGen) {
        heard = true
        activeSpeech(true)
        paint()
      }
    }
    a.onended = () => {
      if (live && gen === voiceGen) {
        stopPrompt()
        report(t('Your turn.', 'あなたの番です。'))
      }
    }
    a.onerror = fallback
    a.src = src
    try {
      void a.play().catch(fallback)
    } catch {
      fallback()
    }
  }

  function deviceError(e: unknown, which: 'mic' | 'cam') {
    const kind = which === 'mic' ? t('microphone', 'マイク') : t('camera', 'カメラ')
    const name = e && typeof e === 'object' && 'name' in e ? (e as { name: string }).name : ''
    const fallback = t('You can still practise without it.', '機器を使わずに練習できます。')
    if (name === 'NotAllowedError' || name === 'SecurityError') {
      return (
        t(
          `No ${kind} access. Allow it in your browser or try a standalone browser tab. `,
          `${kind}の利用が許可されていません。ブラウザーの設定を確認するか、別のタブで開いてください。`,
        ) + fallback
      )
    }
    if (name === 'NotFoundError') {
      return t(`No ${kind} was found. `, `${kind}が見つかりません。`) + fallback
    }
    return (
      t(
        `The ${kind} could not start. Check the device or try another browser. `,
        `${kind}を開始できませんでした。接続とブラウザーを確認してください。`,
      ) + fallback
    )
  }

  function closePreview() {
    stopTracks(camera)
    camera = null
    self.srcObject = null
  }

  function dropCamera() {
    camGen++
    cameraWait = false
    if (videoArmed && micState === 'pending') {
      micGen++
      micState = 'off'
    }
    if (videoArmed && micState === 'recording') endMic()
    closePreview()
    paint()
  }

  function showPreview(stream: MediaStream) {
    camera = stream
    self.srcObject = stream
    paint()
    const active = stream
    for (const track of stream.getVideoTracks()) {
      track.addEventListener(
        'ended',
        () => {
          if (live && camera === active) {
            dropCamera()
            report(t('Camera disconnected.', 'カメラの接続が切れました。'))
          }
        },
        { once: true },
      )
    }
    return self.play()
  }

  mode.onchange = () => {
    if (mode.value === 'audio' && camera) dropCamera()
    report('')
    paint()
  }

  async function toggleCam() {
    if (camera || cameraWait) {
      dropCamera()
      report('')
      return
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      report(deviceError(null, 'cam'))
      return
    }
    const g = ++camGen
    cameraWait = true
    paint()
    report('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
      if (!live || g !== camGen) {
        stopTracks(stream)
        return
      }
      cameraWait = false
      await showPreview(stream)
    } catch (e) {
      if (live && g === camGen) {
        dropCamera()
        report(deviceError(e, 'cam'))
      }
    }
  }

  const endMic = () => {
    if (!recorder || micState !== 'recording') return
    duration = (performance.now() - started) / 1000
    micState = 'ending'
    clearClock()
    paint()
    if (recorder.state !== 'inactive') {
      try {
        recorder.stop()
      } catch {
        stopTracks(mic)
        stopOwnedVideo()
        closePreview()
        mic = null
        recorder = null
        micState = 'off'
        paint()
        report(t('This take could not be finished. Try again.', '録音を完了できませんでした。もう一度お試しください。'))
      }
    }
  }

  function discardTake() {
    const previous = blobUrl
    blobUrl = ''
    for (const p of [audio, movie]) {
      p.pause()
      p.removeAttribute('src')
      p.load()
      p.hidden = true
    }
    save.removeAttribute('href')
    save.removeAttribute('download')
    take.hidden = true
    frame?.removeAttribute('data-playback')
    if (previous) URL.revokeObjectURL(previous)
  }

  function freshTake(blob: Blob) {
    const old = blobUrl
    blobUrl = URL.createObjectURL(blob)
    count++
    lastWasVideo = blob.type.startsWith('video/')
    const player = lastWasVideo ? movie : audio
    const other = lastWasVideo ? audio : movie
    other.pause()
    other.removeAttribute('src')
    other.load()
    other.hidden = true
    player.pause()
    player.src = blobUrl
    player.hidden = false
    player.load()
    if (old) URL.revokeObjectURL(old)
    takeTitle.textContent = `${t('Take ', 'テイク ')}${count} · ${fmt(duration)}`
    save.href = blobUrl
    const ext = blob.type.includes('mp4') ? (lastWasVideo ? 'mp4' : 'm4a') : blob.type.includes('ogg') ? 'ogg' : 'webm'
    save.download = `Artico - ${s.sessionKey.replace(/[^a-z0-9_-]/gi, '-').slice(0, 50)} - take ${count}${onFollow ? ' - follow-up' : ''}.${ext}`
    take.hidden = false
    frame?.setAttribute('data-playback', lastWasVideo ? 'video' : 'audio')
  }

  async function record() {
    if (micState === 'pending') {
      micGen++
      micState = 'off'
      paint()
      report('')
      return
    }
    if (micState === 'recording') {
      endMic()
      return
    }
    if (micState !== 'off') return
    if (blobUrl) {
      discardTake()
      paint()
      report(t('Take cleared. Record again when you’re ready.', 'テイクを消去しました。準備ができたら、もう一度収録してください。'))
      return
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      report(
        t(
          'Recording is unavailable here. Open this page in a standalone browser, or practise without recording.',
          'ここでは録音できません。別のブラウザーで開くか、録音せずに練習してください。',
        ),
      )
      return
    }
    stopPrompt()
    audio.pause()
    movie.pause()
    report('')
    videoArmed = mode.value === 'video'
    const hadPreview = Boolean(camera)
    micState = 'pending'
    paint()
    const g = ++micGen
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: videoArmed && !hadPreview ? { facingMode: 'user' } : false,
        audio: { echoCancellation: true },
      })
      if (!live || g !== micGen) {
        stopTracks(stream)
        return
      }
      mic = stream
      if (!stream.getAudioTracks().some((tr) => tr.readyState === 'live')) {
        throw new DOMException('No microphone', 'NotFoundError')
      }
      if (videoArmed && !hadPreview) {
        const tracks = stream.getVideoTracks()
        if (!tracks.some((tr) => tr.readyState === 'live')) {
          throw new DOMException('No camera', 'NotFoundError')
        }
        void showPreview(new MediaStream(tracks)).catch(() => {
          if (live && g === micGen) {
            report(t('Your self-view could not play here.', 'この環境では自分の映像を表示できません。'))
          }
        })
      }
      const types = videoArmed
        ? ['video/mp4;codecs=avc1.42001f,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp8,opus', 'video/webm']
        : ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus']
      const mime = types.find((m) => MediaRecorder.isTypeSupported?.(m))
      let source: MediaStream = stream
      if (videoArmed) {
        const vt = camera?.getVideoTracks().find((tr) => tr.readyState === 'live')
        if (!vt) throw new DOMException('Camera stopped', 'NotReadableError')
        ownedVideo = vt.clone()
        source = new MediaStream([...stream.getAudioTracks(), ownedVideo])
      }
      const r = new MediaRecorder(source, mime ? { mimeType: mime } : undefined)
      let failed = false
      let capacity = false
      let bytes = 0
      const chunks: Blob[] = []
      recorder = r
      r.ondataavailable = (e) => {
        if (live && g === micGen && e.data.size) {
          chunks.push(e.data)
          bytes += e.data.size
          if (bytes >= 128 * 1024 * 1024 && micState === 'recording') {
            capacity = true
            endMic()
          }
        }
      }
      r.onerror = () => {
        if (live && g === micGen) {
          failed = true
          report(t('The recording was interrupted. Try another take.', '録音が中断されました。もう一度お試しください。'))
          if (micState === 'recording') endMic()
        }
      }
      r.onstop = () => {
        if (!live || g !== micGen) return
        if (micState === 'recording') duration = (performance.now() - started) / 1000
        recorder = null
        mic = null
        stopTracks(stream)
        stopOwnedVideo()
        closePreview()
        clearClock()
        micState = 'off'
        try {
          if (!failed && chunks.length) {
            freshTake(new Blob(chunks, { type: r.mimeType || chunks[0].type || (videoArmed ? 'video/webm' : 'audio/webm') }))
            report(
              capacity
                ? t(
                    'The take reached this tab’s 128 MB recording limit. You can download it now.',
                    'このタブの収録上限（128 MB）に達しました。テイクをダウンロードできます。',
                  )
                : t('Your take is ready.', 'テイクを再生できます。'),
            )
          } else if (!failed) {
            report(t('No audio was captured. Try a longer take.', '音声が録音されませんでした。少し長めにお試しください。'))
          }
        } catch {
          report(t('This take could not be played back. Try another browser.', 'この録音を再生できません。別のブラウザーでお試しください。'))
        }
        paint()
      }
      r.start(1000)
      started = performance.now()
      duration = 0
      micState = 'recording'
      clock.hidden = false
      clock.textContent = '0:00'
      paint()
      tick = window.setInterval(() => {
        clock.textContent = fmt((performance.now() - started) / 1000)
      }, 250)
      stream.getAudioTracks().forEach((tr) =>
        tr.addEventListener('ended', () => {
          if (live && g === micGen) endMic()
        }, { once: true }),
      )
    } catch (e) {
      if (live && g === micGen) {
        stopTracks(mic)
        stopOwnedVideo()
        closePreview()
        mic = null
        recorder = null
        clearClock()
        micState = 'off'
        paint()
        report(
          videoArmed
            ? t(
                'Camera and microphone are needed for video. Allow both, then retry, or choose Audio only.',
                '動画の収録にはカメラとマイクが必要です。両方を許可して再試行するか、「音声のみ」を選んでください。',
              )
            : deviceError(e, 'mic'),
        )
      }
    }
  }

  follow.onclick = () => {
    if (!canFollow || !live || micState !== 'off' || blobUrl) return
    stopPrompt()
    heard = false
    report('')
    onFollow = !onFollow
    if (onFollow) sawFollow = true
    const display = roomEl?.querySelector<HTMLElement>('.ars-caption p')
    const legend = roomEl?.querySelector<HTMLElement>('.ars-caption-label')
    const pad = roomEl?.querySelector<HTMLDetailsElement>('details.ars-pad')
    if (display) display.textContent = wording()
    if (legend) legend.textContent = onFollow ? t('Follow-up question', '追加の質問') : t('Your question', '今回の質問')
    if (pad) {
      if (onFollow) {
        previousCue = pad.open
        pad.open = false
      } else {
        pad.open = previousCue
      }
    }
    if (roomEl) roomEl.dataset.promptMode = onFollow ? 'follow-up' : 'original'
    paint()
    if (onFollow) hear()
  }

  prompt.onclick = hear
  cam.onclick = () => {
    void toggleCam()
  }
  rec.onclick = () => {
    void record()
  }
  audio.onplay = () => {
    if (micState !== 'off') {
      audio.pause()
      return
    }
    if (promptOn) stopPrompt()
  }
  audio.onerror = () => {
    if (live && audio.getAttribute('src')) {
      report(
        t(
          'Audio playback is unavailable here. Download the take to listen in another player.',
          'ここでは再生できません。録音を保存して別のプレーヤーでお聴きください。',
        ),
      )
    }
  }
  movie.onplay = () => {
    if (micState !== 'off') {
      movie.pause()
      return
    }
    if (promptOn) stopPrompt()
  }
  movie.onerror = () => {
    if (live && movie.getAttribute('src')) {
      report(
        t(
          'Video playback is unavailable here. Download the take to watch it in another player.',
          'ここでは映像を再生できません。テイクを保存して別のプレーヤーでご覧ください。',
        ),
      )
    }
  }
  paint()

  function dispose() {
    if (!live) return
    live = false
    micGen++
    camGen++
    stopPrompt()
    clearClock()
    if (recorder) {
      recorder.ondataavailable = null
      recorder.onstop = null
      recorder.onerror = null
      if (recorder.state !== 'inactive') {
        try { recorder.stop() } catch { /* ignore */ }
      }
    }
    recorder = null
    stopTracks(mic)
    stopOwnedVideo()
    stopTracks(camera)
    mic = null
    camera = null
    self.srcObject = null
    audio.pause()
    audio.onerror = null
    audio.removeAttribute('src')
    audio.load()
    if (blobUrl) {
      URL.revokeObjectURL(blobUrl)
      blobUrl = ''
    }
    movie.pause()
    movie.onerror = null
    movie.removeAttribute('src')
    movie.load()
    cam.remove()
    movie.remove()
    frame?.removeAttribute('data-playback')
    if (ownsPane) preview.remove()
    else preview.hidden = true
    frame?.removeAttribute('data-self-camera')
    frame?.removeAttribute('data-split')
    host.replaceChildren()
    window.removeEventListener('pagehide', pageHide)
  }

  function pageHide(e: PageTransitionEvent) {
    if (!e.persisted) {
      dispose()
      return
    }
    stopPrompt()
    micGen++
    camGen++
    cameraWait = false
    clearClock()
    if (recorder) {
      recorder.ondataavailable = null
      recorder.onstop = null
      recorder.onerror = null
      if (recorder.state !== 'inactive') {
        try { recorder.stop() } catch { /* ignore */ }
      }
    }
    recorder = null
    stopTracks(mic)
    mic = null
    stopOwnedVideo()
    closePreview()
    micState = 'off'
    discardTake()
    count = 0
    report('')
    paint()
  }

  window.addEventListener('pagehide', pageHide)
  return dispose
}

export default function StudioMedia(props: StudioMediaProps) {
  const hostRef = useRef<HTMLElement | null>(null)
  const { japanese, question, sessionKey, audioSrc, followUp, followUpAudioSrc } = props

  useEffect(() => {
    const node = hostRef.current
    if (!node) return undefined
    return mountStudioMedia(node, { japanese, question, sessionKey, audioSrc, followUp, followUpAudioSrc })
  }, [japanese, question, sessionKey, audioSrc, followUp, followUpAudioSrc])

  return (
    <section
      ref={hostRef}
      className="ars-media"
      aria-label={japanese ? '音声とカメラ' : 'Audio and camera'}
    />
  )
}
