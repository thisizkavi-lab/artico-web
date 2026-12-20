import React, { useCallback, useEffect, useRef, useState } from 'react'
import ToeicIcon from './ToeicIcons'

export function toeicAssetUrl(relPath) {
  const base = (import.meta.env && import.meta.env.BASE_URL) || '/'
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  return `${cleanBase}${String(relPath || '').replace(/^\/+/, '')}`
}

export function fmtGuideTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0))
  const m = Math.floor(s / 60)
  const rem = String(s % 60).padStart(2, '0')
  return `${m}:${rem}`
}

/**
 * Renders inline semantic annotations (trap, cue, answer) inside TOEIC quotes,
 * exam lines, answer explanations, and reading extracts using ordered verbatim matching.
 */
export function ToeicAnnotatedText({ text, marks, active = true }) {
  if (!active || !marks || !marks.length || !text) return text
  const nodes = []
  let cursor = 0
  for (const [phrase, kind] of marks) {
    if (!phrase) continue
    const idx = text.indexOf(phrase, cursor)
    if (idx < 0) continue
    if (idx > cursor) nodes.push(text.slice(cursor, idx))
    nodes.push(
      <mark key={`${idx}-${kind}`} className={`tc-ink-${kind}`}>
        {phrase}
      </mark>,
    )
    cursor = idx + phrase.length
  }
  if (cursor < text.length) nodes.push(text.slice(cursor))
  return <>{nodes}</>
}

/**
 * Minimal annotation key + toggle switch shared across TOEIC Overview, Listening & Reading guides.
 */
export function ToeicAnnotationsBar({ showMarks, onToggle, language = 'en', labels }) {
  const ja = language === 'ja'
  const items = labels || [
    { kind: 'trap', label: ja ? 'ひっかけ' : 'Trap' },
    { kind: 'cue', label: ja ? '手がかり' : 'Clue' },
    { kind: 'answer', label: ja ? '根拠・正解' : 'Answer' },
  ]
  return (
    <div className="tc-guide-marks-bar">
      <div className={`tc-guide-marks-key${showMarks ? '' : ' is-muted'}`} aria-label={ja ? '注釈の凡例' : 'Annotation key'}>
        {items.map((item) => (
          <span key={item.kind} className="tc-guide-key-item">
            <span className={`tc-guide-swatch tc-ink-${item.kind}`} aria-hidden="true" />
            {item.label}
          </span>
        ))}
      </div>
      <button
        type="button"
        className="tc-guide-marks-toggle"
        aria-pressed={showMarks}
        onClick={onToggle}
      >
        <span className="tc-guide-switch-dot" aria-hidden="true" />
        <span>{ja ? '注釈' : 'Annotations'}</span>
      </button>
    </div>
  )
}

/**
 * Manages single-track audio playback with 60fps currentTime syncing and
 * click-to-play segment seeking (IELTS-style live transcript highlighting).
 */
export function useToeicGuideAudio() {
  const audioRef = useRef(null)
  const rafRef = useRef(0)
  const stopAtRef = useRef(null)
  const activeSrcRef = useRef('')

  const [playingId, setPlayingId] = useState(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [errorId, setErrorId] = useState(null)

  const cancelRaf = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
  }, [])

  const stop = useCallback(() => {
    cancelRaf()
    stopAtRef.current = null
    const el = audioRef.current
    if (el) {
      el.pause()
    }
    setPlayingId(null)
  }, [cancelRaf])

  const startLoop = useCallback((el) => {
    cancelRaf()
    const tick = () => {
      if (!el || el.paused || el.ended) return
      const now = el.currentTime || 0
      setCurrentTime(now)
      if (el.duration > 0) setDuration(el.duration)
      if (stopAtRef.current !== null && now >= stopAtRef.current) {
        el.pause()
        stopAtRef.current = null
        setPlayingId(null)
        return
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [cancelRaf])

  useEffect(() => () => {
    cancelRaf()
    const el = audioRef.current
    if (el) {
      el.pause()
      el.src = ''
    }
  }, [cancelRaf])

  const ensureAudio = useCallback((id, relSrc) => {
    let el = audioRef.current
    if (!el) {
      el = new Audio()
      audioRef.current = el
    }
    const url = toeicAssetUrl(relSrc)
    const isSameSrc = activeSrcRef.current === url && el.src
    if (!isSameSrc) {
      el.pause()
      el.src = url
      activeSrcRef.current = url
      setCurrentTime(0)
      setDuration(0)
    }
    el.onloadedmetadata = () => {
      if (el.duration > 0) setDuration(el.duration)
    }
    el.onended = () => {
      cancelRaf()
      stopAtRef.current = null
      setPlayingId(null)
      setCurrentTime(0)
    }
    el.onerror = () => {
      cancelRaf()
      stopAtRef.current = null
      setPlayingId(null)
      setErrorId(id)
    }
    return { el, isSameSrc }
  }, [cancelRaf])

  const toggle = useCallback((id, relSrc) => {
    setErrorId(null)
    if (playingId === id) {
      stop()
      return
    }
    const { el } = ensureAudio(id, relSrc)
    stopAtRef.current = null
    el.currentTime = 0
    setCurrentTime(0)
    setPlayingId(id)
    el.play()
      .then(() => startLoop(el))
      .catch(() => {
        setPlayingId(null)
        setErrorId(id)
      })
  }, [ensureAudio, playingId, startLoop, stop])

  const playSegment = useCallback((id, relSrc, startSec, endSec = null) => {
    setErrorId(null)
    const { el, isSameSrc } = ensureAudio(id, relSrc)
    stopAtRef.current = typeof endSec === 'number' ? endSec : null
    const startPlayback = () => {
      try {
        el.currentTime = Math.max(0, startSec)
      } catch {
        // Ignore seek errors before metadata is ready
      }
      setCurrentTime(Math.max(0, startSec))
      setPlayingId(id)
      el.play()
        .then(() => startLoop(el))
        .catch(() => {
          setPlayingId(null)
          setErrorId(id)
        })
    }
    if (isSameSrc || el.readyState >= 1) {
      startPlayback()
    } else {
      el.addEventListener('loadedmetadata', startPlayback, { once: true })
      el.load()
    }
  }, [ensureAudio, startLoop])

  const isLineActive = useCallback((id, start, end) => {
    if (playingId !== id) return false
    return currentTime >= start - 0.08 && currentTime <= end + 0.08
  }, [currentTime, playingId])

  const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0

  return {
    playingId,
    currentTime,
    duration,
    progress,
    errorId,
    toggle,
    playSegment,
    isLineActive,
    stop,
  }
}

export function ToeicAudioPill({ id, src, audio, label = 'Listen', pauseLabel = 'Pause' }) {
  const isPlaying = audio.playingId === id
  return (
    <button
      type="button"
      className="tc-guide-audio-pill"
      aria-pressed={isPlaying}
      onClick={() => audio.toggle(id, src)}
    >
      <ToeicIcon name={isPlaying ? 'pause' : 'volume-2'} />
      <span>{isPlaying ? pauseLabel : label}</span>
    </button>
  )
}

/**
 * Clean linear audio strip with Play/Pause button, subtle progress rail, and timestamp.
 */
export function ToeicAudioStrip({
  id,
  src,
  audio,
  fallbackDuration = 0,
  label = 'Play audio',
  pauseLabel = 'Pause',
  meta,
}) {
  const isPlaying = audio.playingId === id
  const total = isPlaying && audio.duration > 0 ? audio.duration : fallbackDuration
  const current = isPlaying ? audio.currentTime : 0
  const pct = isPlaying && total > 0 ? Math.min(100, (current / total) * 100) : 0

  return (
    <div className={`tc-audio-strip${isPlaying ? ' is-playing' : ''}`}>
      <button
        type="button"
        className="tc-audio-strip-btn"
        aria-pressed={isPlaying}
        onClick={() => audio.toggle(id, src)}
      >
        <ToeicIcon name={isPlaying ? 'pause' : 'play'} />
        <span>{isPlaying ? pauseLabel : label}</span>
      </button>
      <div className="tc-audio-strip-rail" aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
      </div>
      <span className="tc-audio-strip-time">
        {fmtGuideTime(current)} / {fmtGuideTime(total)}
      </span>
      {meta && <span className="tc-audio-strip-meta">{meta}</span>}
    </div>
  )
}
