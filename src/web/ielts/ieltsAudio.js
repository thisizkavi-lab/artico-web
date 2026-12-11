/**
 * BASE_URL-Safe Audio URL & Time Formatting Utilities for Artico IELTS v2.
 *
 * Guarantees zero 404s in both Vite dev (`/`) and GitHub Pages (`/artico-web/`).
 * Pure JS (no JSX) so Node test runners and SSR modules can import it cleanly.
 */

export function resolveIeltsAudioUrl(relPath) {
  if (!relPath) return ''
  if (/^https?:\/\//i.test(relPath) || relPath.startsWith('blob:') || relPath.startsWith('data:')) {
    return relPath
  }
  const base = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/'
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  const cleanRel = String(relPath).replace(/^\/+/, '')
  return `${cleanBase}${cleanRel}`
}

export function formatAudioTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}
