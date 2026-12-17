import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react'
import { useLanguage } from './Language'
import { parseRoute, shouldShowLanding } from './learning'
import { isArticoIOS } from './iosCourseHost'
import Landing from './Landing'
import { prepareFirstScreen, prepareLesson } from './prepareRoute'
import './english-shell.css'

const loadLearningApp = () => import('./ArticoWeb')
const LearningApp = lazy(loadLearningApp)

// An explicit app URL always opens that screen, including after a reload.
if (typeof window !== 'undefined') {
  const { hash } = window.location
  if (!shouldShowLanding(hash)) {
    void loadLearningApp().catch(() => {})
    prepareFirstScreen(parseRoute(hash))
  }
}

function readEntry() {
  return { landing: !isArticoIOS && shouldShowLanding(window.location.hash) }
}

function readLoadingTheme() {
  try { return JSON.parse(window.localStorage.getItem('artico.preferences.v1'))?.theme || 'paper' }
  catch { return 'paper' }
}

export default function ArticoApp() {
  const [entry, setEntry] = useState(readEntry)
  const { t } = useLanguage()
  useEffect(() => {
    const change = () => {
      const next = readEntry()
      if (entry.landing === next.landing) return
      if (!next.landing) prepareFirstScreen(parseRoute(window.location.hash))
      setEntry(next)
    }
    window.addEventListener('hashchange', change)
    window.addEventListener('popstate', change)
    return () => {
      window.removeEventListener('hashchange', change)
      window.removeEventListener('popstate', change)
    }
  }, [entry.landing])
  useLayoutEffect(() => {
    // The boot marker only colors the document before React's first render.
    delete document.documentElement.dataset.articoBoot
    // The landing page uses document scrolling; lessons keep their own viewport.
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [entry.landing])
  if (entry.landing) return <Landing />
  return (
    <Suspense fallback={<div className="aw-app is-english-pilot al-loading" data-theme={readLoadingTheme()} role="status">{t('Loading your lesson…')}</div>}>
      <LearningApp prepareRoute={prepareLesson} />
    </Suspense>
  )
}
