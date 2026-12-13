import { useCallback, useEffect, useRef, useState } from 'react'

const root = `${import.meta.env?.BASE_URL ?? '/'}audio/alphabet/ga-v1/`

export function useLetterAudio() {
  const [playing, setPlaying] = useState(null)
  const [error, setError] = useState(false)
  const clips = useRef(new Map())
  const current = useRef(null)

  const prepare = useCallback((letter) => {
    const key = letter?.toUpperCase()
    if (!/^[A-Z]$/.test(key) || typeof Audio === 'undefined') return null
    const cache = clips.current
    const cached = cache.get(key)
    if (cached && !cached.error) return cached
    const clip = new Audio()
    clip.preload = 'auto'
    clip.src = root + key.toLowerCase() + '.mp3'
    cache.set(key, clip)
    return clip
  }, [])

  const stop = useCallback(() => {
    const clip = current.current
    if (clip) {
      clip.onended = clip.onerror = null
      clip.pause()
      current.current = null
    }
    setPlaying(null)
    setError(false)
  }, [])

  const play = useCallback((letter) => {
    stop()
    const clip = prepare(letter)
    if (!clip) {
      setError(true)
      return
    }
    current.current = clip
    const failed = () => {
      // Ignore a delayed rejection after the learner has already tapped another letter.
      if (clip.onerror !== failed) return
      stop()
      setError(true)
    }
    clip.onerror = failed
    clip.onended = stop
    setPlaying(letter.toUpperCase())
    try {
      if (clip.currentTime) clip.currentTime = 0
      clip.play().catch(failed)
    } catch {
      failed()
    }
  }, [prepare, stop])

  useEffect(() => {
    const cache = clips.current
    const pause = () => { if (document.hidden) stop() }
    document.addEventListener('visibilitychange', pause)
    return () => {
      document.removeEventListener('visibilitychange', pause)
      stop()
      cache.clear()
    }
  }, [stop])

  return { play, playing, error, stop, prepare }
}
