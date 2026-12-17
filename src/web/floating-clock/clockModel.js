export const CLOCK_KEY = 'artico.floating-clock.v1'
export const PRESETS = [300, 900, 1500]
export const DEFAULT_CLOCK = Object.freeze({
  enabled: false, face: 'digital', folded: false, chime: false,
  x: 1, y: 0.14,
})
const unit = (value, fallback) =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : fallback

export function normalizeClock(value) {
  return {
    enabled: value?.enabled === true,
    face: value?.face === 'analogue' ? 'analogue' : 'digital',
    folded: value?.folded === true,
    chime: value?.chime === true,
    x: unit(value?.x, DEFAULT_CLOCK.x),
    y: unit(value?.y, DEFAULT_CLOCK.y),
  }
}

// Accept localized numeral keys as well as ASCII. Intl formats display separately.
export function parseTimerPart(value) {
  const normalized = String(value).trim().replace(/[०-९０-９٠-٩۰-۹]/gu, digit => {
    const n = digit.codePointAt(0)
    return String(n >= 0xff10 ? n - 0xff10 : n >= 0x0966 ? n - 0x0966 : n >= 0x06f0 ? n - 0x06f0 : n - 0x0660)
  })
  return /^\d{0,2}$/.test(normalized) ? Number(normalized) : NaN
}

export function parseDuration(minutes, seconds) {
  const m = parseTimerPart(minutes), s = parseTimerPart(seconds)
  const amount = m * 60 + s
  return Number.isInteger(m) && Number.isInteger(s) && m <= 99 && s <= 59 && amount > 0 ? amount : null
}

export const idleTimer = () => ({ status: 'idle', deadline: 0, remainingMs: 0, durationMs: 0, id: 0 })

export function remainingTimerMs(timer, now) {
  return timer.status === 'running' ? Math.max(0, timer.deadline - now) : timer.remainingMs
}

export function transitionTimer(timer, command, now) {
  switch (command.type) {
    case 'start': {
      if (timer.status === 'running') return timer
      const paused = timer.status === 'paused'
      const ms = paused ? timer.remainingMs : command.seconds * 1000
      if (!Number.isFinite(ms) || ms <= 0 || ms > 5_999_000) return timer
      return {
        status: 'running', deadline: now + ms, remainingMs: ms,
        durationMs: paused ? timer.durationMs : ms,
        id: paused ? timer.id : timer.id + 1,
      }
    }
    case 'pause': {
      if (timer.status !== 'running') return timer
      const ms = remainingTimerMs(timer, now)
      return ms ? { ...timer, status: 'paused', deadline: 0, remainingMs: ms } : transitionTimer(timer, { type: 'tick' }, now)
    }
    case 'tick':
      return timer.status === 'running' && now >= timer.deadline
        ? { ...timer, status: 'complete', deadline: 0, remainingMs: 0 }
        : timer
    case 'reset':
      return { ...idleTimer(), id: timer.id }
    default:
      return timer
  }
}

const fit = (value, extent) => Math.max(0, Math.min(value, extent))
export function anchoredPosition(view, size, point, gap = 8) {
  const rangeX = Math.max(0, view.width - size.width - gap * 2)
  const rangeY = Math.max(0, view.height - size.height - gap * 2)
  return { left: view.left + gap, top: view.top + gap, rangeX, rangeY,
    x: view.left + gap + (point.x * rangeX), y: view.top + gap + (point.y * rangeY) }
}

export function pointAt(bounds, x, y, previous = DEFAULT_CLOCK) {
  return {
    x: bounds.rangeX ? fit(x - bounds.left, bounds.rangeX) / bounds.rangeX : previous.x,
    y: bounds.rangeY ? fit(y - bounds.top, bounds.rangeY) / bounds.rangeY : previous.y,
  }
}
