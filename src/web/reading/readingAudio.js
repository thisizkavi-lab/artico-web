/**
 * General American English reading speech & synchronized word-boundary engine.
 * Supports:
 * - Instant single-word / phrase pronunciation (normal & slow 0.72x)
 * - Context-specific spoken override (e.g. "read" past tense → "red", "tear" → "tare")
 * - Full sentence or passage narration with real-time word-index tracking via
 *   Web Speech API `onboundary` PLUS automatic monotonic timing fallback when
 *   a browser voice does not emit boundary events.
 */

import { stopSpeech as stopGlobalSpeech } from '../social-fluency/lib/speech'

const PREFERRED_US_VOICES = [
  'samantha',
  'ava',
  'allison',
  'aria',
  'jenny',
  'emma',
  'nicky',
  'evan',
  'nathan',
  'alex',
  'google us english',
]

const NOVELTY = [
  'albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos',
  'good news', 'jester', 'organ', 'superstar', 'trinoids', 'whisper',
  'wobble', 'zarvox', 'deranged', 'hysterical', 'princess', 'junior', 'ralph',
]

let cachedVoice = null
let activeRunId = 0
let fallbackTimers = []

function isSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

function pickAmericanVoice() {
  if (!isSupported()) return null
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return cachedVoice

  const candidates = voices.filter((v) => {
    const lang = v.lang.replace('_', '-').toLowerCase()
    const name = v.name.toLowerCase()
    return lang.startsWith('en-us') && !NOVELTY.some((bad) => name.includes(bad))
  })
  const pool = candidates.length
    ? candidates
    : voices.filter((v) => v.lang.toLowerCase().startsWith('en') && !NOVELTY.some((b) => v.name.toLowerCase().includes(b)))

  if (!pool.length) return null

  const ranked = [...pool].sort((a, b) => {
    const score = (v) => {
      const lower = v.name.toLowerCase()
      let pts = 0
      const idx = PREFERRED_US_VOICES.findIndex((p) => lower.includes(p))
      if (idx >= 0) pts += 120 - idx * 8
      if (/premium|enhanced|natural|neural|siri/.test(lower)) pts += 45
      if (v.localService) pts += 10
      if (v.lang.replace('_', '-').toLowerCase() === 'en-us') pts += 20
      return pts
    }
    return score(b) - score(a)
  })
  cachedVoice = ranked[0] || null
  return cachedVoice
}

if (isSupported()) {
  pickAmericanVoice()
  window.speechSynthesis.addEventListener?.('voiceschanged', pickAmericanVoice)
}

function clearTimers() {
  for (const id of fallbackTimers) {
    if (typeof window !== 'undefined') window.clearTimeout(id)
  }
  fallbackTimers = []
}

export function stopReadingAudio() {
  activeRunId += 1
  clearTimers()
  stopGlobalSpeech()
  if (isSupported()) {
    try {
      window.speechSynthesis.cancel()
    } catch {
      /* ignore */
    }
  }
}

/**
 * Pronounce a single word or short expression cleanly in American English.
 * Accepts optional `spokenHint` for heteronyms (e.g. "red" for past-tense "read").
 */
export function pronounceWord(word, { rate = 0.92, spokenHint, onEnd } = {}) {
  const spoken = String(spokenHint || word || '').trim()
  if (!spoken || !isSupported()) {
    onEnd?.()
    return
  }
  stopReadingAudio()
  const runId = activeRunId
  const u = new SpeechSynthesisUtterance(spoken)
  u.lang = 'en-US'
  const voice = pickAmericanVoice()
  if (voice) u.voice = voice
  u.rate = rate
  u.onend = () => {
    if (activeRunId === runId) onEnd?.()
  }
  u.onerror = () => {
    if (activeRunId === runId) onEnd?.()
  }
  window.speechSynthesis.speak(u)
}

/**
 * Build word-offset spans for a string so `onboundary(charIndex)` maps cleanly
 * to the exact word token index rendered in InteractiveText.
 */
export function tokenizeWordsWithOffsets(text) {
  const tokens = []
  const rx = /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu
  let match
  while ((match = rx.exec(text)) !== null) {
    tokens.push({
      word: match[0],
      start: match.index,
      end: match.index + match[0].length,
      index: tokens.length,
    })
  }
  return tokens
}

/**
 * Narrate a sentence or passage with live word-index highlighting.
 * Uses native `utterance.onboundary` when fired by the speech engine, and smoothly
 * falls back to weighted word-duration timers if no boundary fires within 450ms.
 */
export function narratePassage(text, { rate = 0.95, onWordIndex, onStart, onEnd } = {}) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean || !isSupported()) {
    onEnd?.()
    return () => {}
  }

  stopReadingAudio()
  const runId = activeRunId
  const spans = tokenizeWordsWithOffsets(clean)
  const u = new SpeechSynthesisUtterance(clean)
  u.lang = 'en-US'
  const voice = pickAmericanVoice()
  if (voice) u.voice = voice
  u.rate = Math.max(0.65, Math.min(1.25, rate))

  let receivedNativeBoundary = false

  u.onstart = () => {
    if (activeRunId !== runId) return
    onStart?.()
    if (spans.length > 0) onWordIndex?.(0)

    // Schedule fallback progression only if native boundary events never arrive
    const watchdog = window.setTimeout(() => {
      if (activeRunId !== runId || receivedNativeBoundary || spans.length <= 1) return
      const msPerChar = 66 / u.rate
      let elapsed = 0
      for (let i = 1; i < spans.length; i += 1) {
        const prevWord = spans[i - 1].word
        const gapAfter = clean.slice(spans[i - 1].end, spans[i].start)
        const pauseBonus = /[.!?]/.test(gapAfter) ? 310 / u.rate : /[,;:]/.test(gapAfter) ? 150 / u.rate : 0
        elapsed += Math.max(155, prevWord.length * msPerChar + 65) + pauseBonus
        const tid = window.setTimeout(() => {
          if (activeRunId === runId && !receivedNativeBoundary) {
            onWordIndex?.(i)
          }
        }, Math.max(20, elapsed - 360))
        fallbackTimers.push(tid)
      }
    }, 450)
    fallbackTimers.push(watchdog)
  }

  u.onboundary = (event) => {
    if (activeRunId !== runId) return
    if (event.name && event.name !== 'word') return
    receivedNativeBoundary = true
    const pos = event.charIndex ?? 0
    // Find closest span covering or immediately following pos
    let found = -1
    for (let i = 0; i < spans.length; i += 1) {
      if (pos >= spans[i].start && pos <= spans[i].end) {
        found = i
        break
      }
      if (spans[i].start > pos) {
        found = i
        break
      }
    }
    if (found >= 0) onWordIndex?.(found)
  }

  const finish = () => {
    if (activeRunId !== runId) return
    clearTimers()
    onWordIndex?.(-1)
    onEnd?.()
  }

  u.onend = finish
  u.onerror = finish
  window.speechSynthesis.speak(u)

  return () => {
    if (activeRunId === runId) {
      stopReadingAudio()
      onWordIndex?.(-1)
      onEnd?.()
    }
  }
}
