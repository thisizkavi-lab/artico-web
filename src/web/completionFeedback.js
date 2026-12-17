// Lightweight tactile completion audio and reduced-motion helpers.
// Synthesizes a warm, gentle ascending major chime via Web Audio with zero external files.

let sharedCtx = null

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true
  if (typeof document !== 'undefined' && document.querySelector('[data-motion="reduced"]')) {
    return true
  }
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
}

export function playCompletionChime() {
  if (typeof window === 'undefined') return false
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return false

  try {
    const ctx = sharedCtx && sharedCtx.state !== 'closed' ? sharedCtx : new AudioCtx()
    sharedCtx = ctx
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {})
    }

    const now = ctx.currentTime + 0.015
    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, now)
    master.gain.linearRampToValueAtTime(0.18, now + 0.025)
    master.gain.setValueAtTime(0.18, now + 0.35)
    master.gain.exponentialRampToValueAtTime(0.0001, now + 1.05)

    // Warm acoustic low-pass keeps harmonics velvety and never sharp
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(3200, now)
    filter.Q.setValueAtTime(0.65, now)

    filter.connect(master)
    master.connect(ctx.destination)

    // Warm ascending C-major arpeggio + octave resolution (C5 -> E5 -> G5 -> C6)
    const notes = [
      { freq: 523.25, delay: 0.0, dur: 0.42, gain: 0.55 },
      { freq: 659.25, delay: 0.075, dur: 0.45, gain: 0.62 },
      { freq: 783.99, delay: 0.15, dur: 0.52, gain: 0.68 },
      { freq: 1046.5, delay: 0.23, dur: 0.75, gain: 0.85 },
    ]

    for (const note of notes) {
      const start = now + note.delay
      const end = start + note.dur

      // Fundamental sine voice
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

      // Soft triangle overtone shimmer for bell-like warmth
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
