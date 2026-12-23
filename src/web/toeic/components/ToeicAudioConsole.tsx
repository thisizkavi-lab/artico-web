import { useEffect, useMemo, useRef, useState } from 'react'
import { isReviewRecordingHeld } from '../reviewRecordings'
import { formatMmSs } from '../toeicState'
import type { AudioTimingRecord, ToeicLanguage, ToeicTurn } from '../types/toeic'
import ToeicReviewAudioNotice from './ToeicReviewAudioNotice'
import audioTimings from '../audioTimings.generated.json'

const SPEEDS = [0.85, 1, 1.15] as const

interface HydratedTurn extends ToeicTurn {
  readonly note?: string
  readonly jaNote?: string
  readonly connectedSpeech?: string
}

function findTimingRecord(src?: string | null): AudioTimingRecord | null {
  if (!src) return null
  const normalized = String(src).replace(/^\/+/, '')
  const map = audioTimings as Record<string, AudioTimingRecord>
  for (const record of Object.values(map)) {
    if (record && record.out === normalized) return record
  }
  return null
}

export interface ToeicAudioConsoleProps {
  readonly src?: string | null
  readonly title?: string
  readonly accents?: readonly string[]
  readonly turns?: readonly HydratedTurn[]
  readonly singlePlay?: boolean
  readonly allowTranscript?: boolean
  readonly defaultTranscriptOpen?: boolean
  readonly language?: ToeicLanguage | string
  readonly onPlayStart?: () => void
  readonly onEnded?: () => void
}

export default function ToeicAudioConsole({
  src,
  title,
  accents = [],
  turns = [],
  singlePlay = false,
  allowTranscript = true,
  defaultTranscriptOpen = false,
  language = 'en',
  onPlayStart,
  onEnded,
}: ToeicAudioConsoleProps) {
  const ja = language === 'ja'
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const timingRecord = useMemo(() => findTimingRecord(src), [src])

  const hydratedTurns: readonly HydratedTurn[] = useMemo(() => {
    if (!turns.length) return []
    const generated = timingRecord?.timings
    if (!Array.isArray(generated) || generated.length !== turns.length) return turns
    return turns.map((turn, idx) => ({
      ...turn,
      start: generated[idx].start,
      end: generated[idx].end,
    }))
  }, [turns, timingRecord])

  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(() => timingRecord?.duration || 0)
  const [rate, setRate] = useState<number>(1)
  const [hasStarted, setHasStarted] = useState(false)
  const [finishedOnce, setFinishedOnce] = useState(false)
  const [transcriptOpen, setTranscriptOpen] = useState(defaultTranscriptOpen)
  const [showNotes, setShowNotes] = useState(false)
  const [audioError, setAudioError] = useState(false)

  useEffect(() => {
    const el = audioRef.current
    if (!el) return
    el.playbackRate = singlePlay ? 1 : rate
  }, [rate, singlePlay])

  useEffect(() => {
    const el = audioRef.current
    if (el && Number.isFinite(el.duration) && el.duration > 0) {
      setDuration(el.duration)
    } else if (timingRecord?.duration) {
      setDuration(timingRecord.duration)
    }
  }, [src, timingRecord])

  const syncDuration = (el: HTMLAudioElement | null) => {
    if (el && Number.isFinite(el.duration) && el.duration > 0) {
      setDuration(el.duration)
    }
  }

  const handleTogglePlay = () => {
    const el = audioRef.current
    if (!el) return
    if (singlePlay && (playing || finishedOnce)) return
    if (playing) {
      el.pause()
      setPlaying(false)
    } else {
      setAudioError(false)
      const promise = el.play()
      if (promise && typeof promise.then === 'function') {
        promise
          .then(() => {
            setPlaying(true)
          })
          .catch(() => {
            setPlaying(false)
            setAudioError(true)
          })
      } else {
        setPlaying(true)
      }
    }
  }

  const handleRewind = () => {
    const el = audioRef.current
    if (!el || singlePlay) return
    el.currentTime = Math.max(0, el.currentTime - 5)
    setCurrentTime(el.currentTime)
  }

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const el = audioRef.current
    if (!el || singlePlay) return
    const next = Number(event.target.value)
    el.currentTime = next
    setCurrentTime(next)
  }

  const handleJumpToTurn = (seconds?: number | null) => {
    const el = audioRef.current
    if (!el || singlePlay || typeof seconds !== 'number') return
    setAudioError(false)
    el.currentTime = seconds
    setCurrentTime(seconds)
    const promise = el.play()
    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => setPlaying(true))
        .catch(() => {
          setPlaying(false)
          setAudioError(true)
        })
    } else {
      setPlaying(true)
    }
  }

  if (isReviewRecordingHeld(src)) return <ToeicReviewAudioNotice language={language} />

  const playDisabled = singlePlay && (playing || finishedOnce)
  const metaParts: string[] = []
  if (accents.length > 0) metaParts.push(accents.join(' · '))
  if (singlePlay) metaParts.push(ja ? '1回再生' : 'Single play')

  return (
    <div className="tc-audio-box" aria-label={title || 'TOEIC Listening Audio'}>
      <audio
        ref={audioRef}
        src={src || undefined}
        preload="metadata"
        onLoadedMetadata={(e) => syncDuration(e.currentTarget)}
        onDurationChange={(e) => syncDuration(e.currentTarget)}
        onCanPlay={(e) => syncDuration(e.currentTarget)}
        onPlay={() => {
          setPlaying(true)
          if (!hasStarted) {
            setHasStarted(true)
            onPlayStart?.()
          }
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onEnded={() => {
          setPlaying(false)
          setFinishedOnce(true)
          onEnded?.()
        }}
        onError={() => {
          setPlaying(false)
          setAudioError(true)
        }}
      />

      <div className="tc-audio-head">
        <strong className="tc-audio-title">
          {title || (ja ? 'リスニング音声' : 'Listening Track')}
        </strong>
        {metaParts.length > 0 && (
          <span className="tc-audio-meta">{metaParts.join(' · ')}</span>
        )}
      </div>

      <div className="tc-audio-controls">
        <button
          type="button"
          className="tc-btn tc-btn-primary tc-btn-sm"
          onClick={handleTogglePlay}
          disabled={playDisabled}
        >
          {playing
            ? (singlePlay ? (ja ? '再生中...' : 'Playing...') : (ja ? '一時停止' : 'Pause'))
            : finishedOnce && singlePlay
              ? (ja ? '再生済み' : 'Played')
              : (ja ? '再生' : 'Play')}
        </button>

        {!singlePlay && (
          <button
            type="button"
            className="tc-btn tc-btn-sm"
            onClick={handleRewind}
            aria-label={ja ? '5秒戻る' : 'Rewind 5 seconds'}
          >
            -5s
          </button>
        )}

        <div className="tc-audio-progress">
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.2}
            value={Math.min(currentTime, duration || 100)}
            onChange={handleSeek}
            disabled={singlePlay || !duration}
            aria-label={ja ? '再生位置' : 'Audio playback position'}
          />
          <span className="tc-audio-time">
            {formatMmSs(currentTime)} / {duration ? formatMmSs(duration) : '--:--'}
          </span>
        </div>

        {!singlePlay && (
          <div className="tc-speed-group" role="group" aria-label={ja ? '再生速度' : 'Playback speed'}>
            {SPEEDS.map((speed) => (
              <button
                key={speed}
                type="button"
                className={rate === speed ? 'is-active' : ''}
                aria-pressed={rate === speed}
                onClick={() => setRate(speed)}
              >
                {speed}x
              </button>
            ))}
          </div>
        )}

        {allowTranscript && !singlePlay && hydratedTurns.length > 0 && (
          <button
            type="button"
            className="tc-btn tc-btn-sm"
            aria-expanded={transcriptOpen}
            onClick={() => setTranscriptOpen((prev) => !prev)}
          >
            {transcriptOpen
              ? (ja ? 'スクリプトを隠す' : 'Hide script')
              : (ja ? 'スクリプト' : 'Transcript')}
          </button>
        )}
      </div>

      {audioError && (
        <p className="tc-audio-error">
          {ja
            ? '音声を再生できませんでした。もう一度再生ボタンを押すか、音声設定をご確認ください。'
            : 'Audio could not start automatically. Click Play again or check browser audio settings.'}
        </p>
      )}

      {allowTranscript && !singlePlay && transcriptOpen && hydratedTurns.length > 0 && (
        <div className="tc-transcript">
          <div className="tc-transcript-bar">
            <span className="tc-audio-meta">
              {ja ? 'セリフをクリックするとその位置から再生します' : 'Click any line to play from that turn'}
            </span>
            {hydratedTurns.some((t) => t.note || t.jaNote || t.connectedSpeech) && (
              <button
                type="button"
                className="tc-btn tc-btn-sm"
                aria-pressed={showNotes}
                onClick={() => setShowNotes((prev) => !prev)}
              >
                {showNotes
                  ? (ja ? '音声メモを隠す' : 'Hide notes')
                  : (ja ? '音声メモ' : 'Listening notes')}
              </button>
            )}
          </div>
          {hydratedTurns.map((turn, idx) => {
            const active =
              typeof turn.start === 'number' &&
              typeof turn.end === 'number' &&
              currentTime >= turn.start &&
              currentTime <= turn.end
            return (
              <div
                key={`${turn.speaker}-${idx}`}
                className={`tc-turn${typeof turn.start === 'number' ? ' is-clickable' : ''}${active ? ' is-current' : ''}`}
                onClick={() => handleJumpToTurn(turn.start)}
                role={typeof turn.start === 'number' ? 'button' : undefined}
                tabIndex={typeof turn.start === 'number' ? 0 : undefined}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && typeof turn.start === 'number') {
                    e.preventDefault()
                    handleJumpToTurn(turn.start)
                  }
                }}
              >
                <span className="tc-turn-speaker">
                  {turn.speaker}
                  {turn.accent ? ` (${turn.accent})` : ''}
                </span>
                <div>
                  <p className="tc-turn-text" lang="en">{turn.text}</p>
                  {showNotes && (turn.connectedSpeech || turn.note || turn.jaNote) && (
                    <span className="tc-turn-note">
                      {turn.connectedSpeech ? `[Sound] ${turn.connectedSpeech} ` : ''}
                      {ja ? turn.jaNote || turn.note : turn.note || turn.jaNote}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
