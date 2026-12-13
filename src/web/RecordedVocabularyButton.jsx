import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { loadRecordingGroup, recordedClip, vocabularyRecordingGroup } from './recordedCourseAudio'
import { prepareAudioURL, recordedSpeechPosition, speak, stopSpeech } from './social-fluency/lib/speech'
import { canWarmPronunciation, pronunciationIntent } from './pronunciationAudio'
import './recorded-speech.css'

const VocabularyTopic = createContext(null)
let mostRecentRequest = 0

export function VocabularyAudioScope({ topic, children }) {
  useEffect(() => {
    stopSpeech()
    if (topic) void loadRecordingGroup(vocabularyRecordingGroup(topic))
    return stopSpeech
  }, [topic])

  return <VocabularyTopic.Provider value={topic}>{children}</VocabularyTopic.Provider>
}

export default function RecordedVocabularyButton({
  text, topic: explicitTopic, japanese = false, rate = 1, className = '',
}) {
  const scope = useContext(VocabularyTopic)
  const topic = explicitTopic ?? scope
  const group = vocabularyRecordingGroup(topic ?? 0)
  const id = `${group}:${text}`
  const [phase, setPhase] = useState('idle')
  const request = useRef(0)
  const resume = useRef(0)
  const cancel = useRef(null)
  const warm = useRef(null)

  function release() {
    warm.current?.dispose?.()
    warm.current = null
  }

  function prepare() {
    if (!topic || warm.current || !canWarmPronunciation()) return
    const intent = {}
    warm.current = intent
    const buffer = () => {
      if (warm.current !== intent) return
      const clip = recordedClip(group, text)
      if (clip) intent.dispose = prepareAudioURL(clip.url)
    }
    if (recordedClip(group, text)) buffer()
    else void loadRecordingGroup(group).then(buffer)
  }

  useEffect(() => {
    resume.current = 0
    setPhase('idle')
    return () => {
      request.current = 0
      release()
      cancel.current?.()
      cancel.current = null
    }
  }, [id])

  function play(event) {
    event.stopPropagation()
    if (phase === 'playing' || phase === 'loading') {
      resume.current = recordedSpeechPosition(id)
      request.current = 0
      cancel.current?.()
      setPhase(resume.current > 0 ? 'paused' : 'idle')
      return
    }

    const attempt = ++mostRecentRequest
    request.current = attempt
    stopSpeech()
    setPhase('loading')
    const load = () => {
      if (request.current !== attempt || mostRecentRequest !== attempt) {
        if (request.current === attempt) setPhase('idle')
        return
      }
      const clip = recordedClip(group, text)
      if (!clip) {
        setPhase('pending')
        return
      }
      const stillCurrent = callback => () => { if (request.current === attempt) callback() }
      cancel.current = speak(text, {
        recordingId: id,
        audioUrl: clip.url,
        rate,
        startAt: resume.current,
        onStart: stillCurrent(() => setPhase('playing')),
        onEnd: stillCurrent(() => {
          resume.current = 0
          setPhase('idle')
        }),
        onCancel: stillCurrent(() => {
          resume.current = 0
          setPhase('idle')
        }),
        onError: stillCurrent(() => setPhase('error')),
      })
    }
    if (recordedClip(group, text)) load()
    else void loadRecordingGroup(group).then(load)
  }

  const isPlaying = phase === 'playing'
  const isLoading = phase === 'loading'
  const title = isPlaying
    ? (japanese ? '発音を一時停止する' : 'Pause pronunciation')
    : (japanese ? 'アメリカ英語の発音を聞く' : 'Hear American English pronunciation')
  return (
    <>
      <button
        type="button"
        className={`artico-speak ${className}${isLoading ? ' is-loading' : ''}${isPlaying ? ' is-playing' : ''}`}
        title={title}
        aria-label={title + ': ' + text}
        aria-busy={isLoading}
        onClick={play}
        {...pronunciationIntent(prepare)}
        onPointerLeave={release}
        onBlur={release}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {isPlaying
            ? <path d="M9 5v14m6-14v14" />
            : <path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12" />}
        </svg>
      </button>
      {phase === 'pending' && (
        <span className="artico-speak-status" role="status">
          {japanese ? 'この発音音声は準備中です。' : 'This recording is being prepared.'}
        </span>
      )}
      {phase === 'error' && (
        <span className="artico-speak-status is-error" role="status">
          {japanese ? '音声を再生できませんでした。' : 'The recording could not play. Tap to retry.'}
        </span>
      )}
    </>
  )
}
