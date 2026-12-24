// Studio chapter-stitched MP3 cue playback + clean speech fallback for TOEIC Business Lexicon.
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ChapterAudioTrack } from './types'

export function useLexiconAudio(chapterTrack?: ChapterAudioTrack | null) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [slow, setSlow] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const stopAtRef = useRef<number | null>(null)

  const clearTimer = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    stopAtRef.current = null
  }, [])

  const stop = useCallback(() => {
    clearTimer()
    if (audioRef.current) {
      audioRef.current.pause()
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setActiveId(null)
  }, [clearTimer])

  // Reset audio element cleanly when switching chapters
  useEffect(() => {
    stop()
    if (audioRef.current) {
      audioRef.current.src = ''
      audioRef.current = null
    }
  }, [chapterTrack?.src, stop])

  useEffect(() => () => stop(), [stop])

  const speakFallback = useCallback(
    (id: string, text?: string) => {
      if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setActiveId(null)
        return
      }
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(text)
      utter.lang = 'en-US'
      utter.rate = slow ? 0.84 : 0.98
      setActiveId(id)
      utter.onend = () => setActiveId(null)
      utter.onerror = () => setActiveId(null)
      window.speechSynthesis.speak(utter)
    },
    [slow],
  )

  const playCue = useCallback(
    (cueId: string, fallbackText?: string) => {
      if (activeId === cueId) {
        stop()
        return
      }
      stop()

      const range = chapterTrack?.cues?.[cueId]
      if (!chapterTrack?.src || !range) {
        speakFallback(cueId, fallbackText)
        return
      }

      const [startMs, endMs] = range
      const startSec = Math.max(0, startMs / 1000)
      const endSec = endMs / 1000

      let el = audioRef.current
      if (!el || !el.src.endsWith(chapterTrack.src)) {
        el = new Audio(chapterTrack.src)
        el.preload = 'auto'
        audioRef.current = el
      }
      el.playbackRate = slow ? 0.85 : 1
      setActiveId(cueId)
      stopAtRef.current = endSec

      const startPlayback = () => {
        if (!el) return
        try {
          el.currentTime = startSec
        } catch {
          // Seek after metadata if needed
        }
        el.play()
          .then(() => {
            const watch = () => {
              if (!el || stopAtRef.current === null) return
              if (el.paused || el.currentTime >= stopAtRef.current - 0.015) {
                el.pause()
                clearTimer()
                setActiveId(null)
                return
              }
              rafRef.current = requestAnimationFrame(watch)
            }
            rafRef.current = requestAnimationFrame(watch)
          })
          .catch(() => {
            clearTimer()
            speakFallback(cueId, fallbackText)
          })
      }

      el.onerror = () => {
        clearTimer()
        speakFallback(cueId, fallbackText)
      }

      if (el.readyState >= 1) {
        startPlayback()
      } else {
        const onMeta = () => {
          el?.removeEventListener('loadedmetadata', onMeta)
          startPlayback()
        }
        el.addEventListener('loadedmetadata', onMeta)
        el.load()
      }
    },
    [activeId, chapterTrack, clearTimer, slow, speakFallback, stop],
  )

  const speakText = useCallback(
    (id: string, text: string) => {
      if (activeId === id) {
        stop()
        return
      }
      stop()
      speakFallback(id, text)
    },
    [activeId, speakFallback, stop],
  )

  return {
    activeId,
    slow,
    toggleSlow: () => setSlow((v) => !v),
    playCue,
    speakText,
    stop,
  }
}

export type LexiconAudioController = ReturnType<typeof useLexiconAudio>
