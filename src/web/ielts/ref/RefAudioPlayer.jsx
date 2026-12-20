/**
 * Shared waveform audio hook and bar for Artico IELTS.
 * Accepts either a reference clip ID string (e.g. "booking", "set1") OR a unified
 * track object `{ id, src, duration, lines, peaks, script }` so all Artico v2
 * `.m4a` recordings run natively in the exact same waveform player with exact
 * evidence-range replay.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { getRefAudioTrack, REF_TRANSCRIPT_LINES } from './refAudioManifest.js'
import { IconPause, IconPlay, IconRepeat, IconRotateCcw } from './RefIcons.jsx'

export function formatRefTime(seconds) {
  const safe = Math.max(0, Number(seconds) || 0)
  return `${Math.floor(safe / 60)}:${String(Math.floor(safe % 60)).padStart(2, '0')}`
}

function resolveTrackAndScript(source) {
  if (!source) {
    return {
      id: '',
      track: { duration: 1, lines: [], peaks: [], src: '' },
      script: [],
    }
  }
  if (typeof source === 'string') {
    const t = getRefAudioTrack(source)
    return {
      id: source,
      track: t || { duration: 1, lines: [], peaks: [], src: '' },
      script: REF_TRANSCRIPT_LINES[source] || [],
    }
  }
  return {
    id: source.id || source.src || 'custom',
    track: {
      duration: source.duration || 1,
      lines: source.lines || [],
      peaks: source.peaks || [],
      src: source.src || '',
    },
    script: source.script || [],
  }
}

export function useRefAudioClip(source, interactive = true) {
  const { id, track, script } = useMemo(() => resolveTrackAndScript(source), [source])
  const audio = useMemo(() => {
    if (typeof Audio === 'undefined' || !track?.src) return null
    const el = new Audio()
    el.preload = 'none'
    el.src = track.src
    return el
  }, [track?.src])

  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [problem, setProblem] = useState('')
  const [speed, setSpeedState] = useState(1)
  const [loop, setLoop] = useState(false)
  const [excerpt, setExcerpt] = useState(null)

  const clipRef = useRef(null)
  const rafRef = useRef(null)

  function startPlay() {
    if (!audio) return
    setProblem('')
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('artico-playback', { detail: audio }))
    }
    audio.play().catch((err) => {
      if (err && err.name !== 'AbortError') {
        setProblem('Audio paused. Press play to try again.')
      }
    })
  }

  function clearExcerpt() {
    clipRef.current = null
    setExcerpt(null)
    setLoop(false)
  }

  function seek(seconds) {
    clearExcerpt()
    if (audio) audio.currentTime = seconds
    setPosition(seconds)
  }

  function segment(fromLine, toLine = fromLine, repeat = false) {
    if (!interactive || !track?.lines?.[fromLine] || !track?.lines?.[toLine]) return
    const start = track.lines[fromLine].start
    const end = track.lines[toLine].end
    clipRef.current = { start, end, repeat }
    setExcerpt({ start, end })
    setLoop(repeat)
    if (audio) audio.currentTime = start
    setPosition(start)
    startPlay()
  }

  useEffect(() => {
    if (!interactive || !audio || typeof window === 'undefined') return undefined
    const pauseOther = (event) => {
      if (event.detail !== audio) audio.pause()
    }
    window.addEventListener('artico-notebook', pauseOther)
    window.addEventListener('artico-playback', pauseOther)
    return () => {
      window.removeEventListener('artico-notebook', pauseOther)
      window.removeEventListener('artico-playback', pauseOther)
    }
  }, [interactive, audio])

  useEffect(() => {
    if (!audio || !track) return undefined
    setPlaying(false)
    setPosition(0)
    setExcerpt(null)
    setLoop(false)
    clipRef.current = null

    const sync = () => {
      const range = clipRef.current
      if (range && audio.currentTime >= range.end) {
        if (range.repeat) {
          audio.currentTime = range.start
        } else {
          audio.pause()
          audio.currentTime = range.end
          clipRef.current = null
          setLoop(false)
        }
      }
      setPosition(audio.currentTime)
    }
    const tick = () => {
      sync()
      if (!audio.paused) rafRef.current = requestAnimationFrame(tick)
    }
    audio.onplay = () => {
      setPlaying(true)
      cancelAnimationFrame(rafRef.current)
      tick()
    }
    audio.onpause = () => {
      setPlaying(false)
      cancelAnimationFrame(rafRef.current)
    }
    audio.ontimeupdate = sync
    audio.onended = () => {
      clearExcerpt()
      setPosition(track.duration)
    }
    return () => {
      cancelAnimationFrame(rafRef.current)
      audio.onplay = null
      audio.onpause = null
      audio.ontimeupdate = null
      audio.onended = null
      audio.pause()
    }
  }, [audio, track?.duration])

  const index = useMemo(() => {
    if (!track?.lines?.length) return -1
    return track.lines.findIndex(
      (line, idx) =>
        position >= (idx === 0 ? 0 : line.start) &&
        position < (track.lines[idx + 1]?.start ?? track.duration)
    )
  }, [track, position])

  function toggle() {
    if (!audio || !track) return
    if (audio.paused) {
      if (audio.ended || audio.currentTime >= track.duration - 0.05) seek(0)
      if (!clipRef.current) setExcerpt(null)
      startPlay()
    } else {
      audio.pause()
    }
  }

  function toggleLoop() {
    if (loop) {
      clearExcerpt()
      return
    }
    if (excerpt) {
      clipRef.current = { ...excerpt, repeat: true }
      if (audio?.paused) audio.currentTime = excerpt.start
      setLoop(true)
      startPlay()
    } else {
      const target = Math.max(0, index)
      segment(target, target, true)
    }
  }

  function setSpeed(next) {
    if (audio) audio.playbackRate = next
    setSpeedState(next)
  }

  function stop() {
    audio?.pause()
  }

  return {
    id,
    track,
    script,
    playing,
    position,
    index,
    seek,
    segment,
    toggle,
    loop,
    toggleLoop,
    problem,
    speed,
    setSpeed,
    excerpt,
    stop,
  }
}

export function RefAudioBar({ clip, locked = false }) {
  const { track, position, excerpt } = clip
  const duration = track.duration || 1
  const percent = Math.min(100, Math.max(0, (position / duration) * 100))

  const compact = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(max-width: 670px)').matches
  }, [])

  const pathD = useMemo(() => {
    const step = compact ? 4 : 2
    const peaks = track.peaks || []
    let d = ''
    for (let i = 0; i < peaks.length; i += step) {
      const slice = peaks.slice(i, i + step)
      const h = Math.max(1.4, Math.max(...slice, 0) * 22)
      d += `M${(i / step) * 5 + 2.5} ${24 - h}v${2 * h}`
    }
    return d
  }, [track, compact])

  const waveform = (
    <svg
      viewBox={`0 0 ${compact ? 350 : 700} 48`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={pathD} stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )

  return (
    <div className="audio-frame">
      <div className="audio-row">
        <button
          type="button"
          className="play-circle"
          aria-label={clip.playing ? 'Pause audio' : 'Play audio'}
          onClick={clip.toggle}
        >
          {clip.playing ? <IconPause size={21} fill="currentColor" /> : <IconPlay size={21} fill="currentColor" />}
        </button>

        {!locked && (
          <button
            type="button"
            className="icon-btn jump-back"
            title="Back 5 seconds"
            aria-label="Back 5 seconds"
            onClick={() => clip.seek(Math.max(0, position - 5))}
          >
            <IconRotateCcw size={24} />
            <small>5</small>
          </button>
        )}

        <div className="wave-group">
          <div className="wave-meter">
            {excerpt && (
              <span
                className="clip-range"
                style={{
                  left: `${(excerpt.start / duration) * 100}%`,
                  width: `${((excerpt.end - excerpt.start) / duration) * 100}%`,
                }}
              />
            )}
            {waveform}
            <div
              className="played-wave"
              style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
            >
              {waveform}
            </div>
            <i style={{ left: `${percent}%` }} />
            {!locked && (
              <input
                type="range"
                min="0"
                max={duration}
                step="0.01"
                value={position}
                aria-label="Seek audio"
                aria-valuetext={formatRefTime(position)}
                onChange={(e) => clip.seek(Number(e.target.value))}
              />
            )}
          </div>
          <span className="audio-time">
            {formatRefTime(position)} <span>/ {formatRefTime(duration)}</span>
          </span>
        </div>

        {!locked && (
          <>
            <button
              type="button"
              className="icon-btn loop-btn"
              title="Repeat this phrase"
              aria-label="Repeat this phrase"
              aria-pressed={clip.loop}
              onClick={clip.toggleLoop}
            >
              <IconRepeat size={20} />
            </button>
            <select
              aria-label="Playback speed"
              value={clip.speed}
              onChange={(e) => clip.setSpeed(Number(e.target.value))}
            >
              {[0.65, 0.8, 1, 1.2, 1.5].map((rate) => (
                <option key={rate} value={rate}>
                  {rate}x
                </option>
              ))}
            </select>
          </>
        )}
      </div>
      {clip.problem && <p role="alert">{clip.problem}</p>}
    </div>
  )
}
