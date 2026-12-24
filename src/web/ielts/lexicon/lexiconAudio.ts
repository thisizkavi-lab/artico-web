// Sample-accurate studio audio sprite player for Artico IELTS Specialized Lexicon.
// Uses Web Audio AudioBuffer for exact 0ms-latency cue playback across Chrome, Safari,
// and iOS, with seeked-safe HTMLAudioElement fallback (and Web Speech only for arbitrary
// un-recorded dictionary search lookups).

import { useCallback, useEffect, useState } from 'react'
import type { ChapterAudioTrack } from './types'

const SLOW_RATE = 0.85

function resolvePublicAudioUrl(relSrc: string): string {
  const clean = relSrc.replace(/^\/+/, '')
  const base =
    (typeof import.meta !== 'undefined' &&
      (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    './'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}${clean}`
}

class IeltsLexiconSpriteEngine {
  private ctx: AudioContext | null = null
  private bufferCache = new Map<string, AudioBuffer>()
  private bufferInflight = new Map<string, Promise<AudioBuffer | null>>()
  private currentSource: AudioBufferSourceNode | null = null
  private fallbackEl: HTMLAudioElement | null = null
  private rafId: number | null = null
  private playToken = 0
  private activeId: string | null = null
  private listeners = new Set<() => void>()

  getActiveId(): string | null {
    return this.activeId
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  private emit(nextId: string | null) {
    if (this.activeId === nextId) return
    this.activeId = nextId
    for (const fn of this.listeners) fn()
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (this.ctx) return this.ctx
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    try {
      this.ctx = new Ctor()
      return this.ctx
    } catch {
      return null
    }
  }

  private clearRaf() {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId)
      this.rafId = null
    }
  }

  stop() {
    this.playToken += 1
    this.clearRaf()
    if (this.currentSource) {
      try {
        this.currentSource.onended = null
        this.currentSource.stop()
        this.currentSource.disconnect()
      } catch {
        // already stopped
      }
      this.currentSource = null
    }
    if (this.fallbackEl) {
      try {
        this.fallbackEl.pause()
      } catch {
        // ignore
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel()
      } catch {
        // ignore
      }
    }
    this.emit(null)
  }

  preload(src: string): Promise<AudioBuffer | null> {
    if (typeof window === 'undefined') return Promise.resolve(null)
    const existing = this.bufferCache.get(src)
    if (existing) return Promise.resolve(existing)
    const inflight = this.bufferInflight.get(src)
    if (inflight) return inflight

    const ctx = this.getAudioContext()
    if (!ctx) return Promise.resolve(null)

    const url = resolvePublicAudioUrl(src)
    const p = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.arrayBuffer()
      })
      .then((arr) => ctx.decodeAudioData(arr))
      .then((buf) => {
        if (this.bufferCache.size >= 8) {
          const oldest = this.bufferCache.keys().next().value
          if (oldest) this.bufferCache.delete(oldest)
        }
        this.bufferCache.set(src, buf)
        this.bufferInflight.delete(src)
        return buf
      })
      .catch(() => {
        this.bufferInflight.delete(src)
        return null
      })

    this.bufferInflight.set(src, p)
    return p
  }

  private speakFallback(id: string, text: string | undefined, slow: boolean, token: number) {
    if (token !== this.playToken) return
    if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.emit(null)
      return
    }
    try {
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(text)
      utter.lang = 'en-GB'
      utter.rate = slow ? 0.84 : 0.98
      this.emit(id)
      utter.onend = () => {
        if (token === this.playToken) this.emit(null)
      }
      utter.onerror = () => {
        if (token === this.playToken) this.emit(null)
      }
      window.speechSynthesis.speak(utter)
    } catch {
      if (token === this.playToken) this.emit(null)
    }
  }

  private playHtmlFallback(
    src: string,
    startSec: number,
    endSec: number,
    slow: boolean,
    cueId: string,
    fallbackText: string | undefined,
    token: number,
  ) {
    if (token !== this.playToken || typeof window === 'undefined') return
    const url = resolvePublicAudioUrl(src)
    let el = this.fallbackEl
    if (!el) {
      el = new Audio()
      el.preload = 'auto'
      this.fallbackEl = el
    }
    if (!el.src.endsWith(url.replace(/^\.\//, ''))) {
      el.src = url
    }
    el.playbackRate = slow ? SLOW_RATE : 1

    const runWatch = () => {
      if (token !== this.playToken || !el) return
      const watch = () => {
        if (token !== this.playToken || !el) return
        if (el.paused || (!el.seeking && el.currentTime >= endSec - 0.015)) {
          el.pause()
          this.clearRaf()
          this.emit(null)
          return
        }
        this.rafId = window.requestAnimationFrame(watch)
      }
      this.rafId = window.requestAnimationFrame(watch)
    }

    const seekAndPlay = () => {
      if (token !== this.playToken || !el) return
      const onSeeked = () => {
        el?.removeEventListener('seeked', onSeeked)
        if (token !== this.playToken || !el) return
        el.play()
          .then(runWatch)
          .catch(() => this.speakFallback(cueId, fallbackText, slow, token))
      }
      if (Math.abs(el.currentTime - startSec) < 0.03) {
        el.play()
          .then(runWatch)
          .catch(() => this.speakFallback(cueId, fallbackText, slow, token))
      } else {
        el.addEventListener('seeked', onSeeked, { once: true })
        try {
          el.currentTime = startSec
        } catch {
          el.removeEventListener('seeked', onSeeked)
          this.speakFallback(cueId, fallbackText, slow, token)
        }
      }
    }

    if (el.readyState >= 1) {
      seekAndPlay()
    } else {
      el.addEventListener('loadedmetadata', seekAndPlay, { once: true })
      el.load()
    }
  }

  async playCue(
    track: ChapterAudioTrack | null | undefined,
    cueId: string,
    slow: boolean,
    fallbackText?: string,
  ): Promise<void> {
    if (this.activeId === cueId) {
      this.stop()
      return
    }
    this.stop()
    const token = ++this.playToken

    const range = track?.cues?.[cueId]
    if (!track?.src || !range) {
      this.speakFallback(cueId, fallbackText, slow, token)
      return
    }

    // Unlock AudioContext synchronously inside the user gesture before awaiting fetch/decode
    const ctx = this.getAudioContext()
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {})
    }

    this.emit(cueId)

    const startSec = Math.max(0, range[0] / 1000 - 0.015)
    const endSec = range[1] / 1000 + 0.03
    const durSec = Math.max(0.08, endSec - startSec)

    const buf = await this.preload(track.src)
    if (token !== this.playToken) return

    if (ctx && buf) {
      try {
        if (ctx.state === 'suspended') {
          await ctx.resume()
        }
        if (token !== this.playToken) return
        const safeOffset = Math.min(startSec, Math.max(0, buf.duration - 0.05))
        const safeDur = Math.min(durSec, Math.max(0.05, buf.duration - safeOffset))
        const source = ctx.createBufferSource()
        source.buffer = buf
        source.playbackRate.value = slow ? SLOW_RATE : 1
        source.connect(ctx.destination)
        source.onended = () => {
          if (this.currentSource === source) {
            this.currentSource = null
          }
          if (token === this.playToken) {
            this.emit(null)
          }
        }
        this.currentSource = source
        source.start(0, safeOffset, safeDur)
        return
      } catch {
        // Fall through to HTMLAudioElement fallback
      }
    }

    this.playHtmlFallback(track.src, startSec, endSec, slow, cueId, fallbackText, token)
  }

  speakText(id: string, text: string, slow: boolean) {
    if (this.activeId === id) {
      this.stop()
      return
    }
    this.stop()
    const token = ++this.playToken
    this.speakFallback(id, text, slow, token)
  }
}

const engine = new IeltsLexiconSpriteEngine()

export function useLexiconAudio(chapterTrack?: ChapterAudioTrack | null) {
  const [activeId, setActiveId] = useState<string | null>(() => engine.getActiveId())
  const [slow, setSlow] = useState(false)

  useEffect(() => engine.subscribe(() => setActiveId(engine.getActiveId())), [])

  // Preload chapter MP3 buffer as soon as the chapter opens so first tap plays in 0ms
  useEffect(() => {
    if (chapterTrack?.src) {
      void engine.preload(chapterTrack.src)
    }
    return () => {
      engine.stop()
    }
  }, [chapterTrack?.src])

  const playCue = useCallback(
    (cueId: string, fallbackText?: string) => {
      void engine.playCue(chapterTrack, cueId, slow, fallbackText)
    },
    [chapterTrack, slow],
  )

  const playTrackCue = useCallback(
    (track: ChapterAudioTrack | null | undefined, cueId: string, fallbackText?: string) => {
      void engine.playCue(track, cueId, slow, fallbackText)
    },
    [slow],
  )

  const speakText = useCallback(
    (id: string, text: string) => {
      engine.speakText(id, text, slow)
    },
    [slow],
  )

  const stop = useCallback(() => {
    engine.stop()
  }, [])

  return {
    activeId,
    slow,
    toggleSlow: () => setSlow((v) => !v),
    playCue,
    playTrackCue,
    speakText,
    stop,
  }
}

export type LexiconAudioController = ReturnType<typeof useLexiconAudio>
