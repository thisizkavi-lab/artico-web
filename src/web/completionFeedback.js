// Lightweight tactile completion audio and reduced-motion helpers.
// Synthesizes warm harmonic chimes scaled to milestone tier (chapter / part / course / graduation).

import { triggerIOSHaptic } from './iosCourseHost'

let sharedCtx = null

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true
  if (typeof document !== 'undefined' && document.querySelector('[data-motion="reduced"]')) {
    return true
  }
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
}

const TIER_NOTES = {
  chapter: {
    duration: 1.05,
    peak: 0.18,
    notes: [
      { freq: 523.25, delay: 0.0, dur: 0.42, gain: 0.55 },
      { freq: 659.25, delay: 0.075, dur: 0.45, gain: 0.62 },
      { freq: 783.99, delay: 0.15, dur: 0.52, gain: 0.68 },
      { freq: 1046.5, delay: 0.23, dur: 0.75, gain: 0.85 },
    ],
  },
  part: {
    duration: 1.45,
    peak: 0.2,
    notes: [
      { freq: 523.25, delay: 0.0, dur: 0.48, gain: 0.52 },
      { freq: 659.25, delay: 0.07, dur: 0.5, gain: 0.58 },
      { freq: 783.99, delay: 0.14, dur: 0.56, gain: 0.64 },
      { freq: 987.77, delay: 0.21, dur: 0.64, gain: 0.68 },
      { freq: 1046.5, delay: 0.29, dur: 0.95, gain: 0.88 },
      { freq: 523.25, delay: 0.29, dur: 0.95, gain: 0.42 },
    ],
  },
  course: {
    duration: 1.7,
    peak: 0.21,
    notes: [
      { freq: 392.0, delay: 0.0, dur: 0.45, gain: 0.48 },
      { freq: 523.25, delay: 0.07, dur: 0.52, gain: 0.56 },
      { freq: 659.25, delay: 0.14, dur: 0.58, gain: 0.62 },
      { freq: 783.99, delay: 0.21, dur: 0.66, gain: 0.68 },
      { freq: 1046.5, delay: 0.3, dur: 1.1, gain: 0.9 },
      { freq: 1318.5, delay: 0.38, dur: 1.15, gain: 0.72 },
      { freq: 523.25, delay: 0.3, dur: 1.1, gain: 0.44 },
    ],
  },
  graduation: {
    duration: 2.0,
    peak: 0.22,
    notes: [
      { freq: 392.0, delay: 0.0, dur: 0.5, gain: 0.48 },
      { freq: 523.25, delay: 0.08, dur: 0.55, gain: 0.56 },
      { freq: 659.25, delay: 0.16, dur: 0.6, gain: 0.64 },
      { freq: 783.99, delay: 0.24, dur: 0.68, gain: 0.7 },
      { freq: 1046.5, delay: 0.34, dur: 1.25, gain: 0.9 },
      { freq: 1318.5, delay: 0.42, dur: 1.25, gain: 0.78 },
      { freq: 1567.98, delay: 0.52, dur: 1.35, gain: 0.74 },
      { freq: 523.25, delay: 0.34, dur: 1.35, gain: 0.46 },
    ],
  },
}

export function playCompletionChime(tier = 'chapter') {
  if (typeof window === 'undefined') return false
  triggerIOSHaptic('success')
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return false

  const spec = TIER_NOTES[tier] ?? TIER_NOTES.chapter

  try {
    const ctx = sharedCtx && sharedCtx.state !== 'closed' ? sharedCtx : new AudioCtx()
    sharedCtx = ctx
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {})
    }

    const now = ctx.currentTime + 0.015
    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, now)
    master.gain.linearRampToValueAtTime(spec.peak, now + 0.025)
    master.gain.setValueAtTime(spec.peak, now + spec.duration * 0.4)
    master.gain.exponentialRampToValueAtTime(0.0001, now + spec.duration)

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(tier === 'graduation' ? 3800 : 3200, now)
    filter.Q.setValueAtTime(0.65, now)

    filter.connect(master)
    master.connect(ctx.destination)

    for (const note of spec.notes) {
      const start = now + note.delay
      const end = start + note.dur

      const osc = ctx.createOscillator()
      const env = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(note.freq, start)

      env.gain.setValueAtTime(0.0001, start)
      env.gain.linearRampToValueAtTime(note.gain, start + 0.012)
      env.gain.exponentialRampToValueAtTime(0.0001, end)

      osc.connect(env)
      env.connect(filter)
      osc.start(start)
      osc.stop(end + 0.02)

      const overtone = ctx.createOscillator()
      const overEnv = ctx.createGain()
      overtone.type = 'triangle'
      overtone.frequency.setValueAtTime(note.freq * 2, start)

      overEnv.gain.setValueAtTime(0.0001, start)
      overEnv.gain.linearRampToValueAtTime(note.gain * 0.16, start + 0.01)
      overEnv.gain.exponentialRampToValueAtTime(0.0001, start + note.dur * 0.52)

      overtone.connect(overEnv)
      overEnv.connect(filter)
      overtone.start(start)
      overtone.stop(start + note.dur * 0.55)
    }

    return true
  } catch {
    return false
  }
}
