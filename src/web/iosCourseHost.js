// The app builds these same course views with Vite's ios mode.
export const isArticoIOS = import.meta.env?.MODE === 'ios'

export function nativeNavigation() {
  return isArticoIOS ? window.webkit?.messageHandlers?.articoNavigation : undefined
}
