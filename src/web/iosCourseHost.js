// The app builds these same course views with Vite's ios mode.
export const isArticoIOS = import.meta.env?.MODE === 'ios'

export function nativeNavigation() {
  if (typeof window !== 'undefined' && window.__ARTICO_DEMO_SANDBOX__) return undefined
  return isArticoIOS ? window.webkit?.messageHandlers?.articoNavigation : undefined
}

export function triggerIOSHaptic(style = 'light') {
  try {
    nativeNavigation()?.postMessage({ kind: 'haptic', style })
  } catch {
    // Non-iOS or disconnected message handler: ignore cleanly.
  }
}

let chromeHideLocks = 0
let chromeScrimLocks = 0

export function setIOSChromeHidden(hidden, { scrim = false } = {}) {
  if (!isArticoIOS) return
  chromeHideLocks = Math.max(0, chromeHideLocks + (hidden ? 1 : -1))
  if (scrim) {
    chromeScrimLocks = Math.max(0, chromeScrimLocks + (hidden ? 1 : -1))
  }
  try {
    nativeNavigation()?.postMessage({
      kind: 'chrome',
      hidden: chromeHideLocks > 0,
      scrim: chromeScrimLocks > 0,
    })
  } catch {
    // Ignore outside iOS shell.
  }
}

export function updateIOSNowPlaying({ title = '', subtitle = 'artico', playing = false } = {}) {
  if (!isArticoIOS) return
  try {
    nativeNavigation()?.postMessage({ kind: 'nowPlaying', title, subtitle, playing: Boolean(playing) })
  } catch {
    // Ignore outside iOS shell.
  }
}

export function subscribeIOSMediaCommand(handler) {
  if (!isArticoIOS || typeof window === 'undefined') return () => {}
  const listener = (event) => {
    const command = event?.detail?.command
    if (command) handler(command)
  }
  window.addEventListener('artico:native-media-command', listener)
  return () => window.removeEventListener('artico:native-media-command', listener)
}

export function requestIOSReminders(payload) {
  if (!isArticoIOS) return false
  try {
    nativeNavigation()?.postMessage({ kind: 'reminders', ...payload })
    return true
  } catch {
    return false
  }
}

export function subscribeIOSReminders(handler) {
  if (!isArticoIOS || typeof window === 'undefined') return () => {}
  const listener = (event) => {
    if (event?.detail) handler(event.detail)
  }
  window.addEventListener('artico:native-reminders', listener)
  return () => window.removeEventListener('artico:native-reminders', listener)
}

export function subscribeIOSAppReturn(handler) {
  if (!isArticoIOS || typeof window === 'undefined') return () => {}
  const listener = (event) => {
    handler(event?.detail ?? { kind: 'foreground' })
  }
  window.addEventListener('artico:app-return', listener)
  return () => window.removeEventListener('artico:app-return', listener)
}

export function isIOSPadSidebar() {
  return isArticoIOS && typeof document !== 'undefined' && document.documentElement.dataset.iosSidebar === '1'
}

export function subscribeIOSLayout(handler) {
  if (!isArticoIOS || typeof window === 'undefined') return () => {}
  const listener = (event) => {
    const padSidebar = typeof event?.detail?.padSidebar === 'boolean'
      ? event.detail.padSidebar
      : isIOSPadSidebar()
    handler(padSidebar)
  }
  window.addEventListener('artico:ios-layout', listener)
  return () => window.removeEventListener('artico:ios-layout', listener)
}
