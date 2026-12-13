import { useCallback, useEffect, useRef, useState } from 'react'
import { createPronunciationCache } from './pronunciationAudio'

const root = `${import.meta.env?.BASE_URL ?? '/'}audio/alphabet/ga-v1/`
const letterUrl = letter => /^[A-Za-z]$/.test(letter) ? root + letter.toLowerCase() + '.mp3' : null

export function useLetterAudio() {
  const [playing, setPlaying] = useState(null)
  const [error, setError] = useState(false)
  const [clips] = useState(createPronunciationCache)
  const current = useRef(null)

  const prepare = useCallback(letter => clips.prepare(letterUrl(letter)), [clips])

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
    const clip = clips.get(letterUrl(letter))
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
  }, [clips, stop])

  useEffect(() => {
    const pause = () => { if (document.hidden) stop() }
    document.addEventListener('visibilitychange', pause)
    return () => {
      document.removeEventListener('visibilitychange', pause)
      stop()
      clips.clear()
    }
  }, [clips, stop])

  return { play, playing, error, stop, prepare }
}
