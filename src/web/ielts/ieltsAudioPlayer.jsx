/**
 * Crisp SVG Waveform Audio Player for Artico IELTS Visual Direction.
 *
 * Matches the calm, uncluttered waveform bar across Study labs, Practice
 * attempts, Practice review, Guided Tests, and the CD-IELTS Mock Simulator:
 * - Cobalt circle play/pause control (#285BC0)
 * - Full-width vertical-stroke SVG waveform (#C9D3E3 base + #285BC0 sweep)
 * - Click-to-seek when unlocked, single-play lock in exam mode, and 1-click
 *   micro-window replay via `replayWindow`.
 */
import React, { useEffect, useId, useRef, useState } from 'react'
import { formatAudioTime, resolveIeltsAudioUrl } from './ieltsAudio.js'

export const WAVEFORM_PATH =
  'M3 17V23M8 13V27M13 8V32M18 14V26M23 5V35M28 11V29M33 16V24M38 9V31M43 4V36M48 12V28M53 15V25M58 7V33M63 10V30M68 14V26M73 17V23M78 12V28M83 6V34M88 9V31M93 15V25M98 18V22M103 13V27M108 5V35M113 8V32M118 14V26M123 11V29M128 16V24M133 7V33M138 12V28M143 4V36M148 10V30M153 15V25M158 8V32M163 13V27M168 17V23M173 9V31M178 12V28M183 16V24M188 14V26M193 18V22'

export function WaveformBar({
  playing,
  progress,
  timeLabel,
  large = false,
  locked = false,
  disabled = false,
  onToggle,
  onSeek,
}) {
  const waveId = useId()
  const rightInset = Math.max(0, Math.min(100, (1 - progress) * 100))

  const handleWaveClick = (e) => {
    if (locked || !onSeek) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width) return
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    onSeek(ratio)
  }

  return (
    <div className="vd-audio-bar">
      <button
        type="button"
        className={`vd-play-btn${large ? ' is-lg' : ''}`}
        onClick={onToggle}
        disabled={disabled}
        aria-label={playing ? 'Pause recording' : 'Play recording'}
      >
        {playing ? (
          <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M3 1v12M11 1v12" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 1l9 5-9 5z" fill="#ffffff" />
          </svg>
        )}
      </button>

      <div
        className={`vd-wf${large ? ' is-lg' : ''}${locked ? ' is-locked' : ''}`}
        role="slider"
        aria-label="Audio waveform"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        tabIndex={locked ? -1 : 0}
        onClick={handleWaveClick}
        onKeyDown={(e) => {
          if (locked || !onSeek) return
          if (e.key === 'ArrowRight') onSeek(Math.min(1, progress + 0.08))
          if (e.key === 'ArrowLeft') onSeek(Math.max(0, progress - 0.08))
        }}
      >
        <svg
          viewBox="0 0 200 40"
          preserveAspectRatio="none"
          aria-hidden="true"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <defs>
            <path id={waveId} vectorEffect="non-scaling-stroke" d={WAVEFORM_PATH} />
          </defs>
          <use href={`#${waveId}`} stroke="#C9D3E3" />
        </svg>
        <svg
          viewBox="0 0 200 40"
          preserveAspectRatio="none"
          aria-hidden="true"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ clipPath: `inset(0 ${rightInset.toFixed(2)}% 0 0)` }}
        >
          <use href={`#${waveId}`} stroke="#285BC0" />
        </svg>
      </div>

      {timeLabel && <span className="vd-audio-time">{timeLabel}</span>}
    </div>
  )
}

export function IeltsAudioPlayer({
  src,
  title,
  accentNote,
  examLocked = false,
  alreadyPlayed = false,
  compact = false,
  statusLabel,
  onStarted,
  onEnded,
  onTimeUpdate,
  replayWindow = null,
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
  const timeText = statusLabel
    ? statusLabel
    : examLocked
      ? finished
        ? 'Played once'
        : playing
          ? `Playing · ${formatAudioTime(current)}`
          : 'Plays once'
      : duration > 0
        ? `${formatAudioTime(current)} / ${formatAudioTime(duration)}`
        : '0:00'

  return (
    <div
      className={compact ? 'vd-cd' : `ie2-audio${examLocked ? ' is-exam-locked' : ''}`}
      style={compact ? { padding: '16px 22px' } : { borderRadius: 16, borderColor: '#E2E7EE', padding: '16px 22px' }}
    >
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

      {!compact && (title || accentNote) && (
        <div className="ie2-audio-head" style={{ marginBottom: 12 }}>
          <div>
            {title && <strong className="ie2-audio-title" style={{ fontSize: 14 }}>{title}</strong>}
            {accentNote && <span className="ie2-audio-meta">{accentNote}</span>}
          </div>
          {examLocked && (
            <span className="vd-k">
              {finished ? 'Played once' : playing ? 'Playing · once' : 'Plays once'}
            </span>
          )}
        </div>
      )}

      <WaveformBar
        playing={playing}
        progress={progress}
        timeLabel={timeText}
        locked={examLocked}
        disabled={examLocked && (started || finished)}
        onToggle={togglePlay}
        onSeek={seekToRatio}
      />

      {error && (
        <p className="ie2-audio-error" role="alert">
          Audio playback could not start. Check device audio permissions or reload the page.
        </p>
      )}
    </div>
  )
}
