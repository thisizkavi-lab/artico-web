import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { isReviewRecordingHeld } from '../reviewRecordings'
import ToeicReviewAudioNotice from './ToeicReviewAudioNotice'
import ToeicIcon from './ToeicIcons'
import audioTimings from '../audioTimings.generated.json'

const SPEEDS = [1, 0.8, 1.15]

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0')
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0))
  return `${Math.floor(s / 60)}:${pad2(s % 60)}`
}

export function findAudioTiming(src) {
  if (!src) return null
  const normalized = String(src).replace(/^\/+/, '')
  for (const record of Object.values(audioTimings)) {
    if (record && record.out === normalized) return record
  }
  return null
}

function buildWaveformBars(seedStr, count = 56) {
  let seed = 2166136261
  const str = String(seedStr || 'toeic')
  for (let i = 0; i < str.length; i += 1) {
    seed ^= str.charCodeAt(i)
    seed = Math.imul(seed, 16777619)
  }
  const bars = []
  for (let i = 0; i < count; i += 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const norm = (seed % 1000) / 1000
    const env = Math.sin(((i + 0.5) / count) * Math.PI) * 0.4 + 0.6
    bars.push(Math.max(18, Math.min(96, Math.round((20 + norm * 76) * env))))
  }
  return bars
}

const ToeicWaveformPlayer = forwardRef(function ToeicWaveformPlayer(
  {
    src,
    singlePlay = false,
    autoPlay = false,
    language = 'en',
    onPlayStart,
    onEnded,
    onTimeUpdate,
    onPlaybackError,
  },
  ref,
) {
  const ja = language === 'ja'
  const audioRef = useRef(null)
  const stopAtRef = useRef(null)
  const timingRecord = useMemo(() => findAudioTiming(src), [src])
  const bars = useMemo(() => buildWaveformBars(src, 56), [src])

  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(() => timingRecord?.duration || 0)
  const [rateIdx, setRateIdx] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const [finishedOnce, setFinishedOnce] = useState(false)

  const rate = singlePlay ? 1 : SPEEDS[rateIdx]

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = rate
  }, [rate])

  useEffect(() => {
    if (timingRecord?.duration) setDuration(timingRecord.duration)
  }, [timingRecord])

  const safePlay = () => {
    const el = audioRef.current
    if (!el) return
    const p = el.play()
    if (p && typeof p.then === 'function') {
      p.then(() => setPlaying(true)).catch(() => {
        setPlaying(false)
        onPlaybackError?.('autoplay-blocked')
      })
    } else {
      setPlaying(true)
    }
  }

  useEffect(() => {
    if (!autoPlay || !src) return undefined
    const id = window.setTimeout(() => safePlay(), 140)
    return () => window.clearTimeout(id)
  }, [autoPlay, src])

  useImperativeHandle(ref, () => ({
    playSegment(startSec, endSec) {
      const el = audioRef.current
      if (!el || singlePlay) return
      stopAtRef.current = typeof endSec === 'number' ? endSec : null
      el.currentTime = Math.max(0, Number(startSec) || 0)
      setCurrentTime(el.currentTime)
      safePlay()
    },
    playOnce() {
      if (playing || finishedOnce) return
      safePlay()
    },
    pause() {
      if (!audioRef.current || singlePlay) return
      stopAtRef.current = null
      audioRef.current.pause()
      setPlaying(false)
    },
  }))

  const handleToggle = () => {
    const el = audioRef.current
    if (!el) return
    if (singlePlay && (playing || finishedOnce)) return
    stopAtRef.current = null
    if (playing) {
      el.pause()
      setPlaying(false)
    } else {
      safePlay()
    }
  }

  const handleRestart = () => {
    const el = audioRef.current
    if (!el || singlePlay) return
    stopAtRef.current = null
    el.currentTime = 0
    setCurrentTime(0)
    safePlay()
  }

  const handleScrub = (event) => {
    const el = audioRef.current
    if (!el || singlePlay || !duration) return
    const rect = event.currentTarget.getBoundingClientRect()
    const frac = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    stopAtRef.current = null
    el.currentTime = frac * duration
    setCurrentTime(el.currentTime)
  }

  const handleTime = (e) => {
    const now = e.currentTarget.currentTime || 0
    setCurrentTime(now)
    onTimeUpdate?.(now)
    if (stopAtRef.current !== null && now >= stopAtRef.current) {
      e.currentTarget.pause()
      stopAtRef.current = null
      setPlaying(false)
    }
  }

  if (isReviewRecordingHeld(src)) return <ToeicReviewAudioNotice language={language} />

  const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0

  if (singlePlay) {
    return (
      <div className="lockPlay">
        <audio
          ref={audioRef}
          src={src}
          preload="auto"
          onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && setDuration(e.currentTarget.duration)}
          onPlay={() => {
            setPlaying(true)
            if (!hasStarted) {
              setHasStarted(true)
              onPlayStart?.()
            }
          }}
          onPause={() => setPlaying(false)}
          onTimeUpdate={handleTime}
          onEnded={() => {
            setPlaying(false)
            setFinishedOnce(true)
            onEnded?.()
          }}
          onError={() => {
            setPlaying(false)
            onPlaybackError?.('load-error')
          }}
        />
        <button
          type="button"
          className="action"
          disabled={playing || finishedOnce}
          onClick={handleToggle}
        >
          <ToeicIcon name={playing ? 'audio-lines' : finishedOnce ? 'check' : 'play'} />
          <span>
            {playing
              ? (ja ? '再生中' : 'Playing')
              : finishedOnce
                ? (ja ? '再生済み' : 'Recording finished')
                : (ja ? '音声を再生' : 'Play recording')}
          </span>
        </button>
        <small>
          {playing
            ? `${fmtTime(currentTime)} / ${fmtTime(duration)}`
            : finishedOnce
              ? ''
              : `${fmtTime(duration)} · ${ja ? '1回のみ' : 'One play'}`}
        </small>
      </div>
    )
  }

  return (
    <div className="audioRow">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && setDuration(e.currentTarget.duration)}
        onPlay={() => {
          setPlaying(true)
          if (!hasStarted) {
            setHasStarted(true)
            onPlayStart?.()
          }
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={handleTime}
        onEnded={() => {
          stopAtRef.current = null
          setPlaying(false)
          setFinishedOnce(true)
          onEnded?.()
        }}
        onError={() => {
          setPlaying(false)
          onPlaybackError?.('load-error')
        }}
      />
      <button
        type="button"
        className="play"
        aria-label={playing ? (ja ? '一時停止' : 'Pause') : (ja ? '再生' : 'Play')}
        onClick={handleToggle}
      >
        <ToeicIcon name={playing ? 'pause' : 'play'} className={playing ? '' : 'playIcon'} />
      </button>

      <div
        className="waveWrap"
        role="slider"
        tabIndex={0}
        aria-label={ja ? '再生位置' : 'Audio progress'}
        aria-valuemin={0}
        aria-valuemax={Math.round(duration || 100)}
        aria-valuenow={Math.round(currentTime)}
        onClick={handleScrub}
      >
        {bars.map((h, i) => (
          <span
            key={i}
            className={`waveBar${(i + 0.5) / bars.length <= progress ? ' on' : ''}`}
            style={{ height: `${Math.round((h / 100) * 32)}px` }}
          />
        ))}
      </div>

      <span className="time">
        {fmtTime(currentTime)} / {fmtTime(duration)}
      </span>

      <button
        type="button"
        className="speed"
        aria-label={ja ? '再生速度' : 'Playback speed'}
        onClick={() => setRateIdx((prev) => (prev + 1) % SPEEDS.length)}
      >
        {rate}×
      </button>

      <button
        type="button"
        className="round"
        aria-label={ja ? '最初から再生' : 'Restart'}
        title={ja ? '最初から再生' : 'Restart'}
        onClick={handleRestart}
      >
        <ToeicIcon name="rotate-ccw" />
      </button>
    </div>
  )
})

export default ToeicWaveformPlayer
