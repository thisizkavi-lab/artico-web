// Browser-owned voice take recorder for Business English spoken mouth-movement drills.
// Works across Chrome, Safari, and Edge with zero server uploads.

export type BusinessVoiceStatus =
  | 'idle'
  | 'micRequest'
  | 'recording'
  | 'playing'
  | 'micDenied'
  | 'micUnavailable'
  | 'failed'

export interface BusinessVoiceState {
  status: BusinessVoiceStatus
  hasClip: boolean
}

export const EMPTY_VOICE_STATE: BusinessVoiceState = { status: 'idle', hasClip: false }

function stopStream(stream: MediaStream): void {
  stream.getTracks().forEach((track) => track.stop())
}

export function createBusinessVoice(
  stopNative: () => void,
  onChange: (state: BusinessVoiceState) => void,
) {
  let status: BusinessVoiceStatus = 'idle'
  let generation = 0
  let activeTake: { recorder: MediaRecorder; stream: MediaStream } | undefined
  let clipUrl: string | undefined
  let playback: HTMLAudioElement | undefined
  let msgTimer: number | undefined

  const publish = (next: BusinessVoiceStatus) => {
    if (typeof window !== 'undefined') window.clearTimeout(msgTimer)
    status = next
    onChange({ status, hasClip: Boolean(clipUrl) })
  }

  const fail = (errStatus: BusinessVoiceStatus) => {
    publish(errStatus)
    if (typeof window !== 'undefined') {
      msgTimer = window.setTimeout(() => publish('idle'), 3200)
    }
  }

  const dropClip = () => {
    if (clipUrl) URL.revokeObjectURL(clipUrl)
    clipUrl = undefined
  }

  const endPlayback = () => {
    if (!playback) return
    playback.onended = playback.onerror = null
    playback.pause()
    playback.removeAttribute('src')
    playback = undefined
  }

  const finishRecording = () => {
    const cur = activeTake
    if (!cur) return
    activeTake = undefined
    try {
      if (cur.recorder.state !== 'inactive') cur.recorder.stop()
    } catch {
      generation += 1
      fail('failed')
    } finally {
      stopStream(cur.stream)
    }
  }

  const interrupt = () => {
    if (status === 'idle') return
    if (status === 'micRequest') generation += 1
    endPlayback()
    if (status === 'recording') {
      finishRecording()
      return
    }
    publish('idle')
  }

  const clear = () => {
    generation += 1
    endPlayback()
    finishRecording()
    dropClip()
    publish('idle')
  }

  const toggleRecord = async () => {
    if (status === 'recording' || status === 'micRequest') {
      interrupt()
      return
    }
    stopNative()
    endPlayback()
    const run = ++generation
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      fail('micUnavailable')
      return
    }
    publish('micRequest')
    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch (err) {
      if (run !== generation) return
      const name = (err as DOMException)?.name
      fail(name === 'NotAllowedError' || name === 'SecurityError' ? 'micDenied' : 'micUnavailable')
      return
    }
    if (run !== generation) {
      stopStream(stream)
      return
    }
    try {
      const recorder = new MediaRecorder(stream)
      const chunks: Blob[] = []
      recorder.ondataavailable = (ev) => {
        if (run === generation && ev.data.size > 0) chunks.push(ev.data)
      }
      recorder.onerror = () => {
        if (run !== generation) return
        generation += 1
        finishRecording()
        fail('failed')
      }
      recorder.onstop = () => {
        if (run !== generation) return
        if (activeTake) {
          activeTake = undefined
          stopStream(stream)
        }
        if (!chunks.length) {
          fail('failed')
          return
        }
        try {
          const blob = new Blob(chunks, { type: recorder.mimeType || chunks[0].type })
          const nextUrl = URL.createObjectURL(blob)
          dropClip()
          clipUrl = nextUrl
          publish('idle')
        } catch {
          fail('failed')
        }
      }
      recorder.start()
      activeTake = { recorder, stream }
      publish('recording')
    } catch {
      generation += 1
      stopStream(stream)
      fail('micUnavailable')
    }
  }

  const togglePlayback = () => {
    if (playback) {
      interrupt()
      return
    }
    if (!clipUrl || status === 'recording' || status === 'micRequest') return
    stopNative()
    try {
      const audio = new Audio(clipUrl)
      playback = audio
      const onError = () => {
        if (playback !== audio) return
        endPlayback()
        fail('failed')
      }
      audio.onended = () => {
        if (playback === audio) interrupt()
      }
      audio.onerror = onError
      publish('playing')
      audio.play().catch(onError)
    } catch {
      endPlayback()
      fail('failed')
    }
  }

  return { toggleRecord, togglePlayback, interrupt, clear }
}
