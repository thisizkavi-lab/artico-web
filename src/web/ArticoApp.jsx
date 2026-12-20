import { lazy, startTransition, Suspense, useEffect, useLayoutEffect, useState } from 'react'
import { useLanguage } from './Language'
import { parseRoute, shouldShowLanding } from './learning'
import { isArticoIOS } from './iosCourseHost'
import { useAccount } from './account/AccountContext'
import { isProtectedMode, requiredCourseForRoute } from './account/accessPolicy'
import { prepareFirstScreen, prepareLesson } from './prepareRoute'
import './english-shell.css'

const loadLearningApp = () => import('./ArticoWeb')
const loadLanding = () => import('./Landing')
const loadInvitePage = () => import('./InvitePage')
const LearningApp = lazy(loadLearningApp)
const Landing = lazy(loadLanding)
const SignInModal = lazy(() => import('./SignInModal'))
const InvitePage = lazy(loadInvitePage)

function parseInviteToken(hash) {
  const clean = String(hash || '').replace(/^#/, '').split('?')[0]
  const m = /^\/invite\/([A-Za-z0-9_-]{16,128})\/?$/.exec(clean)
  return m ? m[1] : null
}

// An explicit app URL always opens that screen, including after a reload.
if (typeof window !== 'undefined') {
  const { hash } = window.location
  if (parseInviteToken(hash)) {
    void loadInvitePage().catch(() => {})
  } else if (shouldShowLanding(hash)) {
    void loadLanding().catch(() => {})
  } else {
    void loadLearningApp().catch(() => {})
    const route = parseRoute(hash)
    if (!isProtectedMode() || !requiredCourseForRoute(route)) {
      prepareFirstScreen(route)
    }
  }
}

function readEntry() {
  const inviteToken = parseInviteToken(window.location.hash)
  return {
    inviteToken,
    landing: !inviteToken && !isArticoIOS && shouldShowLanding(window.location.hash),
  }
}

function readLoadingTheme() {
  try { return JSON.parse(window.localStorage.getItem('artico.preferences.v1'))?.theme || 'paper' }
  catch { return 'paper' }
}

export default function ArticoApp() {
  const [entry, setEntry] = useState(readEntry)
  const { enabled, canStudySocial, canStudyApplication, modal } = useAccount()
  const { t } = useLanguage()

  useEffect(() => {
    const change = () => {
      const next = readEntry()
      if (entry.landing === next.landing && entry.inviteToken === next.inviteToken) return
      if (!next.landing && !next.inviteToken) {
        const route = parseRoute(window.location.hash)
        const req = enabled ? requiredCourseForRoute(route) : null
        const allowed = !req || (req === 'social-fluency' ? canStudySocial : canStudyApplication)
        if (allowed) prepareFirstScreen(route)
      }
      startTransition(() => setEntry(next))
    }
    window.addEventListener('hashchange', change)
    window.addEventListener('popstate', change)
    return () => {
      window.removeEventListener('hashchange', change)
      window.removeEventListener('popstate', change)
    }
  }, [entry.landing, entry.inviteToken, enabled, canStudySocial, canStudyApplication])

  useLayoutEffect(() => {
    delete document.documentElement.dataset.articoBoot
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [entry.landing, entry.inviteToken])

  const modalNode = modal ? (
    <Suspense fallback={null}>
      <SignInModal />
    </Suspense>
  ) : null

  const fallbackScreen = (
    <div className="aw-app is-english-pilot al-loading" data-theme={readLoadingTheme()} role="status">
      {t('Loading your lesson…')}
    </div>
  )

  if (entry.inviteToken) {
    return (
      <>
        <Suspense fallback={fallbackScreen}>
          <InvitePage token={entry.inviteToken} />
        </Suspense>
        {modalNode}
      </>
    )
  }

  if (entry.landing) {
    return (
      <>
        <Suspense fallback={fallbackScreen}>
          <Landing />
        </Suspense>
        {modalNode}
      </>
    )
  }

  return (
    <>
      <Suspense fallback={fallbackScreen}>
        <LearningApp prepareRoute={prepareLesson} />
      </Suspense>
      {modalNode}
    </>
  )
}
