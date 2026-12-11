/**
 * Interactive Waveform & Distractor Micro-Replay Audio Player for Artico IELTS v2.
 *
 * Supports single-play exam lock for CD-IELTS mocks and 1-click 5-8s micro-window
 * replay for Listening Study & Guided Trap Autopsies.
 */
import React, { useEffect, useRef, useState } from 'react'
import { formatAudioTime, resolveIeltsAudioUrl } from './ieltsAudio.js'

const WAVE_BARS = [
  28, 44, 62, 48, 76, 84, 54, 40, 70, 92, 60, 46, 80, 68, 52, 86, 74, 42, 64, 88,
  56, 48, 78, 94, 66, 50, 72, 60, 82, 54, 44, 76, 86, 58, 46, 68, 90, 52, 38, 62,
]

export function IeltsAudioPlayer({
  src,
  title,
  accentNote,
  examLocked = false,
  alreadyPlayed = false,
  onStarted,
  onEnded,
  onTimeUpdate,
  replayWindow = null, // { start, end, nonce } triggers instant micro-replay
}) {
  const audioRef = useRef(null)
  const stopAtRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const [started, setStarted] = useState(alreadyPlayed)
  const [finished, setFinished] = useState(alreadyPlayed)
  const [error, setError] = useState(false)

  const resolvedUrl = resolveIeltsAudioUrl(src)

  useEffect(() => {
    setPlaying(false)
    setCurrent(0)
    setDuration(0)
    setStarted(alreadyPlayed)
    setFinished(alreadyPlayed)
    setError(false)
    stopAtRef.current = null
  }, [resolvedUrl, alreadyPlayed])

  useEffect(() => {
    if (!replayWindow || examLocked) return
    const el = audioRef.current
    if (!el) return
    const startSec = Math.max(0, Number(replayWindow.start) || 0)
    const endSec = Number(replayWindow.end)
    stopAtRef.current = Number.isFinite(endSec) && endSec > startSec ? endSec : null
    try {
      el.currentTime = startSec
      const playPromise = el.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => setError(true))
      }
    } catch {
      setError(true)
    }
  }, [replayWindow?.nonce, replayWindow?.start, replayWindow?.end, examLocked])

  const togglePlay = () => {
    const el = audioRef.current
    if (!el) return
    if (examLocked && (started || finished)) return
    stopAtRef.current = null
    if (playing) {
      if (examLocked) return
      el.pause()
      return
    }
    const p = el.play()
    if (p && typeof p.catch === 'function') {
      p.catch(() => setError(true))
    }
  }

  const seekToRatio = (ratio) => {
    if (examLocked) return
    const el = audioRef.current
    if (!el || !duration) return
    stopAtRef.current = null
    el.currentTime = Math.max(0, Math.min(duration, ratio * duration))
    setCurrent(el.currentTime)
  }

  const progress = duration > 0 ? Math.min(1, current / duration) : 0

  return (
    <div className={`ie2-audio${examLocked ? ' is-exam-locked' : ''}`}>
      <audio
        ref={audioRef}
        src={resolvedUrl}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onPlay={() => {
          setPlaying(true)
          setError(false)
          if (!started) {
            setStarted(true)
            onStarted?.()
          }
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime
          setCurrent(t)
          onTimeUpdate?.(t)
          if (stopAtRef.current !== null && t >= stopAtRef.current) {
            stopAtRef.current = null
            e.currentTarget.pause()
          }
        }}
        onEnded={() => {
          setPlaying(false)
          setFinished(true)
          stopAtRef.current = null
          onEnded?.()
        }}
        onError={() => setError(true)}
      />

      <div className="ie2-audio-head">
        <div>
          {title && <strong className="ie2-audio-title">{title}</strong>}
          {accentNote && <span className="ie2-audio-meta">{accentNote}</span>}
        </div>
        {examLocked && (
          <span className="ie2-badge-lock">
            {finished ? 'Recording played once' : playing ? 'Single-play exam lock active' : 'Plays once only'}
          </span>
        )}
      </div>

      <div className="ie2-audio-controls">
        <button
          type="button"
          className="ie2-audio-play"
          onClick={togglePlay}
          disabled={examLocked && (started || finished)}
          aria-label={playing ? 'Pause recording' : 'Play recording'}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <polygon points="7,5 19,12 7,19" />
            </svg>
          )}
        </button>

        <div className="ie2-audio-wave" role="group" aria-label="Audio progress">
          {WAVE_BARS.map((heightPct, i) => {
            const barRatio = (i + 0.5) / WAVE_BARS.length
            const isPast = barRatio <= progress
            return (
              <button
                key={i}
                type="button"
                className={`ie2-wave-bar${isPast ? ' is-past' : ''}`}
                style={{ height: `${Math.round(heightPct * 0.42)}px` }}
                disabled={examLocked}
                onClick={() => seekToRatio(barRatio)}
                aria-label={`Jump to ${Math.round(barRatio * 100)}%`}
              />
            )
          })}
        </div>

        <span className="ie2-audio-time">
          {formatAudioTime(current)} / {formatAudioTime(duration)}
        </span>
      </div>

      {error && (
        <p className="ie2-audio-error" role="alert">
          Audio playback could not start. Check device audio permissions or reload the page.
        </p>
      )}
    </div>
  )
}
