import { useEffect, useRef, useState } from 'react'
import { stopSpeech } from './social-fluency/lib/speech'
import { chooseAtlasVoice } from './vocabularyAtlasMedia'

export function useAtlasSpeech() {
  const [playing, setPlaying] = useState('')
  const [message, setMessage] = useState('')
  const section = useRef(null)
  const request = useRef(null)

  function end() {
    if (!request.current) return
    const current = request.current
    request.current = null
    current.utterance.onstart = current.utterance.onend = current.utterance.onerror = null
    window.clearTimeout(current.timer)
    try { current.engine.cancel() } catch {}
  }

  function stop() {
    end()
    setPlaying('')
    setMessage('')
  }

  useEffect(() => {
    // Some browsers populate their installed voices after the first read.
    try { window.speechSynthesis?.getVoices() } catch {}
    const lesson = section.current?.closest('.vl-detail-page')
    const interrupt = event => {
      if (event.target.closest?.('button.artico-speak:not(.vl-world-device-audio)')) stop()
    }
    lesson?.addEventListener('click', interrupt, true)
    return () => {
      lesson?.removeEventListener('click', interrupt, true)
      end()
    }
  }, [])

  function toggle(key, text) {
    if (request.current?.key === key) {
      stop()
      return
    }
    stop()
    const engine = window.speechSynthesis
    if (!engine || typeof window.SpeechSynthesisUtterance !== 'function') {
      setMessage('unavailableAudio')
      return
    }
    try {
      const voice = chooseAtlasVoice(engine.getVoices())
      if (!voice) {
        setMessage('unavailableAudio')
        return
      }
      stopSpeech()
      engine.cancel()
      const utterance = new window.SpeechSynthesisUtterance(text)
      utterance.voice = voice
      utterance.lang = voice.lang.replace('_','-')
      utterance.rate = .93
      const current = { key, engine, utterance, timer: 0 }
      request.current = current
      setPlaying(key)
      function finish(error) {
        if (request.current !== current) return
        window.clearTimeout(current.timer)
        request.current = null
        setPlaying('')
        if (error) setMessage('failedAudio')
      }
      utterance.onstart = () => {
        window.clearTimeout(current.timer)
        current.timer = window.setTimeout(() => { end(); setPlaying(''); setMessage('failedAudio') }, 30000)
      }
      utterance.onend = () => finish(false)
      utterance.onerror = event => finish(!['interrupted','canceled'].includes(event.error))
      current.timer = window.setTimeout(() => { end(); setPlaying(''); setMessage('failedAudio') }, 2500)
      engine.speak(utterance)
    } catch {
      end()
      setPlaying('')
      setMessage('failedAudio')
    }
  }
  return { section, playing, message, toggle, stop }
}

export default function VocabularyAtlasSpeak({ playing, onClick, label }) {
  return <button
    type="button"
    className={'artico-speak vl-world-audio vl-world-device-audio'+(playing?' is-playing':'')}
    title={label}
    aria-label={label}
    onClick={onClick}
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {playing ? <rect x="7" y="7" width="10" height="10" rx="2" />
        : <path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12" />}
    </svg>
  </button>
}
