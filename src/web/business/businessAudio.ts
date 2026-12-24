// Sample-accurate studio audio sprite player for Artico Business English.
// Supports 3 mouth-movement speeds (0.75x / 0.85x / 1.0x), auto-loop shadowing gaps,
// and multi-turn live conversation playback with Web Audio + HTMLAudio fallback.

import { useCallback, useEffect, useState } from 'react'
import manifestData from './audio/manifest.json'

export interface BusinessAudioPack {
  src: string
  duration: number
  cues: Record<string, [number, number]>
}

export type BusinessAudioManifest = Record<string, BusinessAudioPack>
export type BusinessPlaybackRate = 0.75 | 0.85 | 1

const MANIFEST = manifestData as BusinessAudioManifest
const RATE_STORAGE_KEY = 'artico.business.rate.v2'

function resolvePublicAudioUrl(relSrc: string): string {
  const clean = relSrc.replace(/^\/+/, '')
  const base =
    (typeof import.meta !== 'undefined' &&
      (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    './'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}${clean}`
}

function findCue(cueId: string): { packId: string; pack: BusinessAudioPack; range: [number, number] } | null {
  for (const [packId, pack] of Object.entries(MANIFEST)) {
    const range = pack?.cues?.[cueId]
    if (range && range.length === 2) return { packId, pack, range }
  }
  return null
}

function readRatePref(): BusinessPlaybackRate {
  if (typeof window === 'undefined') return 1
  try {
    const raw = window.sessionStorage.getItem(RATE_STORAGE_KEY)
    if (raw === '0.75') return 0.75
    if (raw === '0.85') return 0.85
  } catch {
    // ignore
  }
  return 1
}

function writeRatePref(rate: BusinessPlaybackRate): void {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(RATE_STORAGE_KEY, String(rate))
  } catch {
    // ignore
  }
}

interface PlaybackSnapshot {
  activeCueId: string | null
  activeGroupId: string | null
  loopingCueId: string | null
  loadingCueId: string | null
}

class BusinessSpriteEngine {
  private ctx: AudioContext | null = null
  private bufferCache = new Map<string, AudioBuffer>()
  private inflight = new Map<string, Promise<AudioBuffer | null>>()
  private currentSource: AudioBufferSourceNode | null = null
  private fallbackEl: HTMLAudioElement | null = null
  private timers: number[] = []
  private token = 0
  private listeners = new Set<() => void>()
  private snapshot: PlaybackSnapshot = {
    activeCueId: null,
    activeGroupId: null,
    loopingCueId: null,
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

  private clearTimers() {
    for (const id of this.timers) window.clearTimeout(id)
    this.timers = []
  }

  private getCtx(): AudioContext | null {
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

  stop() {
    this.token += 1
    this.clearTimers()
    if (this.currentSource) {
      try {
        this.currentSource.onended = null
        this.currentSource.stop()
        this.currentSource.disconnect()
      } catch {
        // ignore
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
      this.snapshot.activeCueId ||
      this.snapshot.activeGroupId ||
      this.snapshot.loopingCueId ||
      this.snapshot.loadingCueId
    ) {
      this.emit({
        activeCueId: null,
        activeGroupId: null,
        loopingCueId: null,
        loadingCueId: null,
      })
    }
  }

  private async loadBuffer(packId: string, src: string): Promise<AudioBuffer | null> {
    const cached = this.bufferCache.get(packId)
    if (cached) return cached
    const pending = this.inflight.get(packId)
    if (pending) return pending

    const ctx = this.getCtx()
    if (!ctx) return null

    const req = fetch(resolvePublicAudioUrl(src))
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.arrayBuffer()
      })
      .then((buf) => ctx.decodeAudioData(buf))
      .then((decoded) => {
        this.bufferCache.set(packId, decoded)
        this.inflight.delete(packId)
        return decoded
      })
      .catch(() => {
        this.inflight.delete(packId)
        return null
      })

    this.inflight.set(packId, req)
    return req
  }

  private async playSingleInternal(
    cueId: string,
    rate: number,
    myToken: number,
    groupId: string | null,
    loopingCueId: string | null,
    onFinished: () => void,
  ): Promise<void> {
    const found = findCue(cueId)
    if (!found || this.token !== myToken) {
      onFinished()
      return
    }

    this.emit({ activeCueId: null, activeGroupId: groupId, loopingCueId, loadingCueId: cueId })
    const buffer = await this.loadBuffer(found.packId, found.pack.src)
    if (this.token !== myToken) return

    const [startSec, endSec] = found.range
    const sliceDur = Math.max(0.08, endSec - startSec)

    if (buffer && this.ctx) {
      try {
        if (this.ctx.state === 'suspended') await this.ctx.resume()
        if (this.token !== myToken) return
        const src = this.ctx.createBufferSource()
        src.buffer = buffer
        src.playbackRate.value = rate
        src.connect(this.ctx.destination)
        this.currentSource = src
        this.emit({ activeCueId: cueId, activeGroupId: groupId, loopingCueId, loadingCueId: null })
        src.onended = () => {
          if (this.token !== myToken) return
          this.currentSource = null
          onFinished()
        }
        src.start(0, startSec, sliceDur)
        return
      } catch {
        // fall through to HTMLAudioElement
      }
    }

    try {
      const el = this.fallbackEl ?? new Audio()
      this.fallbackEl = el
      const url = resolvePublicAudioUrl(found.pack.src)
      if (el.src !== new URL(url, window.location.href).href) {
        el.src = url
      }
      el.playbackRate = rate
      el.currentTime = startSec
      await el.play()
      if (this.token !== myToken) return
      this.emit({ activeCueId: cueId, activeGroupId: groupId, loopingCueId, loadingCueId: null })
      const ms = Math.ceil((sliceDur / rate) * 1000) + 40
      const tid = window.setTimeout(() => {
        if (this.token !== myToken) return
        try {
          el.pause()
        } catch {
          // ignore
        }
        onFinished()
      }, ms)
      this.timers.push(tid)
    } catch {
      if (this.token === myToken) {
        this.emit({ activeCueId: null, activeGroupId: null, loopingCueId: null, loadingCueId: null })
      }
    }
  }

  async playCue(cueId: string, rate: number): Promise<void> {
    if (this.snapshot.activeCueId === cueId && !this.snapshot.activeGroupId && !this.snapshot.loopingCueId) {
      this.stop()
      return
    }
    if (!findCue(cueId)) return
    this.stop()
    const myToken = this.token
    await this.playSingleInternal(cueId, rate, myToken, null, null, () => {
      if (this.token !== myToken) return
      this.emit({ activeCueId: null, activeGroupId: null, loopingCueId: null, loadingCueId: null })
    })
  }

  async toggleLoopCue(cueId: string, rate: number, shadowGapMs = 1800): Promise<void> {
    if (this.snapshot.loopingCueId === cueId) {
      this.stop()
      return
    }
    if (!findCue(cueId)) return
    this.stop()
    const myToken = this.token

    const cycle = () => {
      if (this.token !== myToken) return
      void this.playSingleInternal(cueId, rate, myToken, null, cueId, () => {
        if (this.token !== myToken) return
        // Brief breathing gap so learner can shadow out loud before next loop
        this.emit({ activeCueId: null, activeGroupId: null, loopingCueId: cueId, loadingCueId: null })
        const tid = window.setTimeout(cycle, shadowGapMs)
        this.timers.push(tid)
      })
    }

    cycle()
  }

  async playSequence(
    groupId: string,
    cueIds: string[],
    rate: number,
    pauseMsByIdx: Record<number, number> = {},
  ): Promise<void> {
    if (this.snapshot.activeGroupId === groupId) {
      this.stop()
      return
    }
    const valid = cueIds.filter((id) => Boolean(findCue(id)))
    if (!valid.length) return

    this.stop()
    const myToken = this.token

    const playAt = (idx: number) => {
      if (this.token !== myToken) return
      if (idx >= valid.length) {
        this.emit({ activeCueId: null, activeGroupId: null, loopingCueId: null, loadingCueId: null })
        return
      }
      const cueId = valid[idx]
      const gapMs = pauseMsByIdx[idx] ?? 420
      void this.playSingleInternal(cueId, rate, myToken, groupId, null, () => {
        if (this.token !== myToken) return
        const tid = window.setTimeout(() => playAt(idx + 1), gapMs)
        this.timers.push(tid)
      })
    }

    playAt(0)
  }
}

const engine = new BusinessSpriteEngine()

export interface UseBusinessAudioResult {
  slow: boolean
  rate: BusinessPlaybackRate
  activeCueId: string | null
  activeGroupId: string | null
  loopingCueId: string | null
  loadingCueId: string | null
  hasCue: (cueId?: string) => boolean
  hasAnyAudio: boolean
  setRate: (next: BusinessPlaybackRate) => void
  toggleSlow: () => void
  playCue: (cueId?: string) => void
  toggleLoopCue: (cueId?: string, shadowGapMs?: number) => void
  playSequence: (groupId: string, cueIds: string[], pauseMsByIdx?: Record<number, number>) => void
  stop: () => void
}

export function useBusinessAudio(): UseBusinessAudioResult {
  const [rate, setRateState] = useState<BusinessPlaybackRate>(readRatePref)
  const [snap, setSnap] = useState<PlaybackSnapshot>(() => engine.getSnapshot())

  useEffect(() => engine.subscribe(() => setSnap(engine.getSnapshot())), [])
  useEffect(() => () => engine.stop(), [])

  const hasAnyAudio = Object.values(MANIFEST).some((pack) => Object.keys(pack?.cues ?? {}).length > 0)
  const hasCue = useCallback((cueId?: string) => Boolean(cueId && findCue(cueId)), [])

  const setRate = useCallback((next: BusinessPlaybackRate) => {
    setRateState(next)
    writeRatePref(next)
  }, [])

  const toggleSlow = useCallback(() => {
    setRateState((prev) => {
      const next: BusinessPlaybackRate = prev === 1 ? 0.75 : 1
      writeRatePref(next)
      return next
    })
  }, [])

  const playCue = useCallback(
    (cueId?: string) => {
      if (!cueId) return
      void engine.playCue(cueId, rate)
    },
    [rate],
  )

  const toggleLoopCue = useCallback(
    (cueId?: string, shadowGapMs = 1800) => {
      if (!cueId) return
      void engine.toggleLoopCue(cueId, rate, shadowGapMs)
    },
    [rate],
  )

  const playSequence = useCallback(
    (groupId: string, cueIds: string[], pauseMsByIdx?: Record<number, number>) => {
      void engine.playSequence(groupId, cueIds, rate, pauseMsByIdx)
    },
    [rate],
  )

  const stop = useCallback(() => engine.stop(), [])

  return {
    slow: rate < 1,
    rate,
    activeCueId: snap.activeCueId,
    activeGroupId: snap.activeGroupId,
    loopingCueId: snap.loopingCueId,
    loadingCueId: snap.loadingCueId,
    hasCue,
    hasAnyAudio,
    setRate,
    toggleSlow,
    playCue,
    toggleLoopCue,
    playSequence,
    stop,
  }
}
