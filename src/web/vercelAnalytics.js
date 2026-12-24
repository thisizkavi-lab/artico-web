import { isArticoIOS } from './iosCourseHost.js'

const SCRIPT_SRC = '/_vercel/insights/script.js'
const SDK_NAME = '@vercel/analytics/react'
const SDK_VERSION = '2.0.1'

function cleanHash(hash) {
  return String(hash || '').replace(/^#/, '').trim()
}

export function normalizeAnalyticsLocation(hash, fallbackPathname = '/') {
  const raw = cleanHash(hash)
  if (!raw || raw === '/' || raw === '/landing' || raw.startsWith('/landing?')) {
    const basePath = String(fallbackPathname || '/').replace(/\/+$/, '') || '/'
    return { path: basePath, route: basePath }
  }

  const [rawPath, rawQuery = ''] = raw.split('?')
  const normalizedPath = ('/' + rawPath.replace(/^\/+/, '')).replace(/\/+$/, '') || '/'
  const params = new URLSearchParams(rawQuery)

  if (/^\/invite\/[^/]+/i.test(normalizedPath)) {
    return { path: '/invite', route: '/invite/[token]' }
  }

  if (normalizedPath === '/courses') {
    const tab = ['foundation', 'social', 'application'].find((key) => params.has(key))
    if (tab) {
      return { path: `/courses/${tab}`, route: `/courses/${tab}` }
    }
    return { path: '/courses', route: '/courses' }
  }

  const vocabMatch = /^\/lesson\/146\/study(?:\/(\d+))?$/i.exec(normalizedPath)
  if (vocabMatch) {
    return vocabMatch[1]
      ? { path: `/vocabulary/${vocabMatch[1]}`, route: '/vocabulary/[topic]' }
      : { path: '/vocabulary', route: '/vocabulary' }
  }

  const lessonMatch = /^\/lesson\/([^/]+)(?:\/([^/]+))?$/i.exec(normalizedPath)
  if (lessonMatch) {
    const view = lessonMatch[2] || 'study'
    return { path: `/lesson/${lessonMatch[1]}/${view}`, route: '/lesson/[id]/[view]' }
  }

  const foundationMatch = /^\/foundation\/([^/]+)(?:\/([^/]+))?$/i.exec(normalizedPath)
  if (foundationMatch) {
    const view = foundationMatch[2] || 'study'
    return { path: `/foundation/${foundationMatch[1]}/${view}`, route: '/foundation/[id]/[view]' }
  }

  const grammarMatch = /^\/grammar(?:\/([^/]+))?$/i.exec(normalizedPath)
  if (grammarMatch) {
    return grammarMatch[1]
      ? { path: `/grammar/${grammarMatch[1]}`, route: '/grammar/[chapter]' }
      : { path: '/grammar', route: '/grammar' }
  }

  const ieltsMatch = /^\/application\/tests\/ielts(?:\/([^/]+))?(?:\/([^/]+))?$/i.exec(normalizedPath)
  if (ieltsMatch) {
    const area = ieltsMatch[1] || 'home'
    const view = ieltsMatch[2] || 'study'
    const part = params.get('part')
    return part
      ? { path: `/application/tests/ielts/${area}/${view}/part-${part}`, route: '/application/tests/ielts/[area]/[view]/[part]' }
      : { path: `/application/tests/ielts/${area}/${view}`, route: '/application/tests/ielts/[area]/[view]' }
  }

  const toeicMatch = /^\/application\/tests\/toeic(?:\/([^/]+))?$/i.exec(normalizedPath)
  if (toeicMatch) {
    const area = toeicMatch[1] || 'home'
    const part = params.get('part')
    const mode = params.get('mode')
    if (part !== null && part !== '') {
      const suffix = mode ? `/${mode}/part-${part}` : `/part-${part}`
      return { path: `/application/tests/toeic/${area}${suffix}`, route: '/application/tests/toeic/[area]/[part]' }
    }
    return { path: `/application/tests/toeic/${area}`, route: '/application/tests/toeic/[area]' }
  }

  const appTrackMatch = /^\/application\/([^/]+)(?:\/.*)?$/i.exec(normalizedPath)
  if (appTrackMatch) {
    return { path: normalizedPath, route: `/application/${appTrackMatch[1]}` }
  }

  return { path: normalizedPath, route: normalizedPath }
}

export function sanitizeAnalyticsEvent(event) {
  if (!event || typeof event.url !== 'string') return event
  try {
    const url = new URL(event.url)
    if (url.hash && /invite\/[A-Za-z0-9_-]+/i.test(url.hash)) {
      url.hash = '#/invite'
    }
    if (/^\/invite\/[^/]+/i.test(url.pathname)) {
      url.pathname = '/invite'
    }
    for (const sensitive of ['token', 'code', 'state', 'email', 'access_token']) {
      url.searchParams.delete(sensitive)
    }
    return { ...event, url: url.href }
  } catch {
    return event
  }
}

export function shouldEnableVercelAnalytics() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  if (isArticoIOS) return false
  if (window.__ARTICO_DEMO_SANDBOX__) return false
  if (import.meta.env?.VITE_ARTICO_ACCOUNTS !== '1') return false
  if (/^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(window.location.hostname)) return false
  return true
}

let initialized = false

export function initVercelAnalytics() {
  if (initialized || !shouldEnableVercelAnalytics()) return
  initialized = true

  if (!window.va) {
    window.va = function vaQueue(...params) {
      if (!window.vaq) window.vaq = []
      window.vaq.push(params)
    }
  }

  window.va('beforeSend', sanitizeAnalyticsEvent)

  let lastPath = null
  const trackCurrentView = () => {
    const { path, route } = normalizeAnalyticsLocation(window.location.hash, window.location.pathname)
    if (path === lastPath) return
    lastPath = path
    window.va('pageview', { path, route })
  }

  trackCurrentView()
  window.addEventListener('hashchange', trackCurrentView)
  window.addEventListener('popstate', trackCurrentView)

  if (!document.head.querySelector(`script[src*="${SCRIPT_SRC}"]`)) {
    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.defer = true
    script.dataset.sdkn = SDK_NAME
    script.dataset.sdkv = SDK_VERSION
    script.dataset.disableAutoTrack = '1'
    document.head.appendChild(script)
  }
}
