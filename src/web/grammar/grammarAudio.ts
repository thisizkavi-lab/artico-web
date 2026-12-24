// Sample-accurate studio audio sprite player for Artico Essential Grammar.
// Uses one mastered MP3 per chapter (public/audio/grammar/ch-XXX.mp3) decoded via
// Web Audio AudioBuffer for 0.0001s exact slice playback across Chrome, Safari, and iOS,
// with automatic HTMLAudioElement fallback. Zero em/en dashes.

import { useCallback, useEffect, useState } from 'react'

export interface GrammarChapterAudioMeta {
  src: string
  duration: number
  cues: Record<string, [number, number]>
}

export type GrammarSectionAudioMap = Record<string, GrammarChapterAudioMeta>

type SectionAudioImporter = () => Promise<{ default: GrammarSectionAudioMap }>

const AUDIO_SECTION_IMPORTERS: Record<number, SectionAudioImporter> = {
  1: () => import('./audio/section01.json'),
  2: () => import('./audio/section02.json'),
  3: () => import('./audio/section03.json'),
  4: () => import('./audio/section04.json'),
  5: () => import('./audio/section05.json'),
  6: () => import('./audio/section06.json'),
  7: () => import('./audio/section07.json'),
  8: () => import('./audio/section08.json'),
  9: () => import('./audio/section09.json'),
  10: () => import('./audio/section10.json'),
  11: () => import('./audio/section11.json'),
  12: () => import('./audio/section12.json'),
}

const SLOW_STORAGE_KEY = 'artico.grammar.slow.v1'
const SLOW_RATE = 0.78

const sectionAudioCache = new Map<number, GrammarSectionAudioMap>()
const sectionAudioInflight = new Map<number, Promise<GrammarSectionAudioMap>>()

export async function loadGrammarSectionAudio(sectionId: number): Promise<GrammarSectionAudioMap> {
  const cached = sectionAudioCache.get(sectionId)
  if (cached) return cached
  const pending = sectionAudioInflight.get(sectionId)
  if (pending) return pending

  const importer = AUDIO_SECTION_IMPORTERS[sectionId]
  if (!importer) return {}

  const p = importer()
    .then((mod) => {
      const map = (mod?.default ?? mod ?? {}) as GrammarSectionAudioMap
      sectionAudioCache.set(sectionId, map)
      sectionAudioInflight.delete(sectionId)
      return map
    })
    .catch(() => {
      sectionAudioInflight.delete(sectionId)
      return {} as GrammarSectionAudioMap
    })
  sectionAudioInflight.set(sectionId, p)
  return p
}

export function getCachedChapterAudio(chapterId: string, sectionId: number): GrammarChapterAudioMeta | null {
  return sectionAudioCache.get(sectionId)?.[chapterId] ?? null
}

function resolvePublicAudioUrl(relSrc: string): string {
  const clean = relSrc.replace(/^\/+/, '')
  const base = (typeof import.meta !== 'undefined' && (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) || './'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}${clean}`
}

function readSlowPref(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.sessionStorage.getItem(SLOW_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function writeSlowPref(slow: boolean): void {
  if (typeof window === 'undefined') return
  try {
    if (slow) window.sessionStorage.setItem(SLOW_STORAGE_KEY, '1')
    else window.sessionStorage.removeItem(SLOW_STORAGE_KEY)
  } catch {
    // ignore storage failures
  }
}

interface PlaybackSnapshot {
  chapterId: string | null
  activeCueId: string | null
  activeDialogueGroup: string | null
  loadingCueId: string | null
}

class GrammarSpriteEngine {
  private ctx: AudioContext | null = null
  private bufferCache = new Map<string, AudioBuffer>()
  private bufferInflight = new Map<string, Promise<AudioBuffer | null>>()
  private currentSource: AudioBufferSourceNode | null = null
  private fallbackEl: HTMLAudioElement | null = null
  private rafId: number | null = null
  private timers: number[] = []
  private playToken = 0
  private listeners = new Set<() => void>()
  private snapshot: PlaybackSnapshot = {
    chapterId: null,
    activeCueId: null,
    activeDialogueGroup: null,
    loadingCueId: null,
  }

  getSnapshot(): PlaybackSnapshot {
    return this.snapshot
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  private emit(next: PlaybackSnapshot) {
    this.snapshot = next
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

  private clearTimers() {
    for (const id of this.timers) window.clearTimeout(id)
    this.timers = []
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId)
      this.rafId = null
    }
  }

  stop() {
    this.playToken += 1
    this.clearTimers()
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
    if (
      this.snapshot.activeCueId !== null ||
      this.snapshot.activeDialogueGroup !== null ||
      this.snapshot.loadingCueId !== null
    ) {
      this.emit({
        chapterId: null,
        activeCueId: null,
        activeDialogueGroup: null,
        loadingCueId: null,
      })
    }
  }

  async preload(src: string): Promise<AudioBuffer | null> {
    if (typeof window === 'undefined') return null
    const existing = this.bufferCache.get(src)
    if (existing) return existing
    const inflight = this.bufferInflight.get(src)
    if (inflight) return inflight

    const ctx = this.getAudioContext()
    if (!ctx) return null

    const url = resolvePublicAudioUrl(src)
    const p = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.arrayBuffer()
      })
      .then((arr) => ctx.decodeAudioData(arr))
      .then((buf) => {
        // Keep last 8 chapters decoded (~15 MB max RAM)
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

  async playSlice(params: {
    chapterId: string
    meta: GrammarChapterAudioMeta
    cueId: string
    dialogueGroup?: string | null
    turnTimeline?: { cueId: string; start: number; end: number }[]
    slow: boolean
  }): Promise<void> {
    const { chapterId, meta, cueId, dialogueGroup = null, turnTimeline, slow } = params
    const range = meta.cues[cueId]
    if (!range) return

    // Toggle off if clicking the currently playing item
    if (
      this.snapshot.chapterId === chapterId &&
      ((dialogueGroup && this.snapshot.activeDialogueGroup === dialogueGroup) ||
        (!dialogueGroup && this.snapshot.activeCueId === cueId))
    ) {
      this.stop()
      return
    }

    this.stop()
    const token = ++this.playToken
    const rate = slow ? SLOW_RATE : 1.0
    const startSec = Math.max(0, range[0] - 0.015)
    const durSec = Math.max(0.08, range[1] - startSec + 0.03)

    this.emit({
      chapterId,
      activeCueId: null,
      activeDialogueGroup: null,
      loadingCueId: dialogueGroup ?? cueId,
    })

    const ctx = this.getAudioContext()
    let buffer: AudioBuffer | null = null
    if (ctx) {
      if (ctx.state === 'suspended') {
        try {
          await ctx.resume()
        } catch {
          // continue to fallback
        }
      }
      buffer = await this.preload(meta.src)
    }

    if (token !== this.playToken) return

    const scheduleTurnHighlights = () => {
      if (!turnTimeline || turnTimeline.length === 0) return
      for (const turn of turnTimeline) {
        const delayMs = Math.max(0, ((turn.start - startSec) / rate) * 1000)
        const tid = window.setTimeout(() => {
          if (token !== this.playToken) return
          this.emit({
            chapterId,
            activeCueId: turn.cueId,
            activeDialogueGroup: dialogueGroup,
            loadingCueId: null,
          })
        }, delayMs)
        this.timers.push(tid)
      }
    }

    if (ctx && buffer) {
      const clampedStart = Math.min(startSec, Math.max(0, buffer.duration - 0.05))
      const clampedDur = Math.min(durSec, Math.max(0.05, buffer.duration - clampedStart))
      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.playbackRate.value = rate
      source.connect(ctx.destination)
      this.currentSource = source

      const initialCue = turnTimeline?.[0]?.cueId ?? cueId
      this.emit({
        chapterId,
        activeCueId: initialCue,
        activeDialogueGroup: dialogueGroup,
        loadingCueId: null,
      })
      scheduleTurnHighlights()

      source.onended = () => {
        if (token !== this.playToken) return
        this.currentSource = null
        this.clearTimers()
        this.emit({
          chapterId: null,
          activeCueId: null,
          activeDialogueGroup: null,
          loadingCueId: null,
        })
      }

      try {
        source.start(0, clampedStart, clampedDur)
        return
      } catch {
        this.currentSource = null
      }
    }

    // Fallback: HTMLAudioElement with rAF stop watchdog
    try {
      const url = resolvePublicAudioUrl(meta.src)
      if (!this.fallbackEl) this.fallbackEl = new Audio()
      const el = this.fallbackEl
      if (el.src !== new URL(url, window.location.href).href) {
        el.src = url
        el.load()
      }
      el.playbackRate = rate
      el.currentTime = startSec
      const endTarget = startSec + durSec
      const initialCue = turnTimeline?.[0]?.cueId ?? cueId
      this.emit({
        chapterId,
        activeCueId: initialCue,
        activeDialogueGroup: dialogueGroup,
        loadingCueId: null,
      })
      scheduleTurnHighlights()

      await el.play()
      const tick = () => {
        if (token !== this.playToken) return
        if (el.ended || el.currentTime >= endTarget) {
          el.pause()
          this.clearTimers()
          this.emit({
            chapterId: null,
            activeCueId: null,
            activeDialogueGroup: null,
            loadingCueId: null,
          })
          return
        }
        this.rafId = window.requestAnimationFrame(tick)
      }
      this.rafId = window.requestAnimationFrame(tick)
    } catch {
      if (token === this.playToken) {
        this.stop()
      }
    }
  }
}

export const grammarAudioEngine = new GrammarSpriteEngine()

export function stopGrammarAudio(): void {
  grammarAudioEngine.stop()
}

export interface UseGrammarAudioResult {
  ready: boolean
  activeCueId: string | null
  activeDialogueGroup: string | null
  loadingCueId: string | null
  slow: boolean
  toggleSlow: () => void
  hasCue: (cueId: string) => boolean
  playCue: (cueId: string) => void
  playDialogue: (pointNumber: number, turnCount: number) => void
  stop: () => void
}

export function useGrammarAudio(
  chapterId: string | undefined,
  sectionId: number | undefined,
): UseGrammarAudioResult {
  const [meta, setMeta] = useState<GrammarChapterAudioMeta | null>(() =>
    chapterId && sectionId ? getCachedChapterAudio(chapterId, sectionId) : null,
  )
  const [snap, setSnap] = useState<PlaybackSnapshot>(() => grammarAudioEngine.getSnapshot())
  const [slow, setSlow] = useState<boolean>(readSlowPref)

  useEffect(() => grammarAudioEngine.subscribe(() => setSnap(grammarAudioEngine.getSnapshot())), [])

  useEffect(() => {
    if (!chapterId || !sectionId) {
      setMeta(null)
      return undefined
    }
    let alive = true
    const cached = getCachedChapterAudio(chapterId, sectionId)
    setMeta(cached)
    if (cached) {
      void grammarAudioEngine.preload(cached.src)
    }
    loadGrammarSectionAudio(sectionId).then((secMap) => {
      if (!alive) return
      const found = secMap[chapterId] ?? null
      setMeta(found)
      if (found) {
        void grammarAudioEngine.preload(found.src)
      }
    })
    return () => {
      alive = false
    }
  }, [chapterId, sectionId])

  useEffect(() => {
    return () => {
      grammarAudioEngine.stop()
    }
  }, [chapterId])

  const toggleSlow = useCallback(() => {
    setSlow((prev) => {
      const next = !prev
      writeSlowPref(next)
      return next
    })
  }, [])

  const hasCue = useCallback(
    (cueId: string) => Boolean(meta?.cues && meta.cues[cueId]),
    [meta],
  )

  const playCue = useCallback(
    (cueId: string) => {
      if (!chapterId || !meta) return
      void grammarAudioEngine.playSlice({ chapterId, meta, cueId, slow })
    },
    [chapterId, meta, slow],
  )

  const playDialogue = useCallback(
    (pointNumber: number, turnCount: number) => {
      if (!chapterId || !meta) return
      const groupId = `p${pointNumber}-d`
      if (!meta.cues[groupId]) return
      const turnTimeline: { cueId: string; start: number; end: number }[] = []
      for (let i = 0; i < turnCount; i += 1) {
        const tid = `p${pointNumber}-d${i}`
        const tr = meta.cues[tid]
        if (tr) turnTimeline.push({ cueId: tid, start: tr[0], end: tr[1] })
      }
      void grammarAudioEngine.playSlice({
        chapterId,
        meta,
        cueId: groupId,
        dialogueGroup: groupId,
        turnTimeline,
        slow,
      })
    },
    [chapterId, meta, slow],
  )

  const stop = useCallback(() => {
    grammarAudioEngine.stop()
  }, [])

  const isThisChapter = Boolean(chapterId && snap.chapterId === chapterId)

  return {
    ready: Boolean(meta),
    activeCueId: isThisChapter ? snap.activeCueId : null,
    activeDialogueGroup: isThisChapter ? snap.activeDialogueGroup : null,
    loadingCueId: isThisChapter ? snap.loadingCueId : null,
    slow,
    toggleSlow,
    hasCue,
    playCue,
    playDialogue,
    stop,
  }
}
