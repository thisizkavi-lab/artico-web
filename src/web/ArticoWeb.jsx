import { breadcrumbItems, savedApplicationCourse } from './breadcrumbPaths'
import Breadcrumbs from './Breadcrumbs.jsx'
import { LanguageSelector, useLanguage } from './Language'
import { Component, lazy, startTransition, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { runInterviewsRouteTransition } from './interviews/interviewsNavigation'
import { Button, Icon } from './components'
import ProfileDialog, { Account, ProfilePortrait, usePreferences } from './ProfileDialog'
import { ORIENTATION_RESPONSE_KEY } from './orientationProfile'
import { prepareFirstScreen } from './prepareRoute'
import { resolveAccountPortrait } from './profileIdentity'
import { foundationSteps } from './content'
import { findSocialLessonMeta } from './social-fluency/catalog'
import { socialChapterTitle } from './social-fluency/navigationLabels'
import { loadLearning, parseRoute, shouldResetRouteScrollToTop, STORAGE_KEY, toggleSaved, visit } from './learning'
import { useAccount } from './account/AccountContext'
import { learnerStorage } from './account/learnerStorage'
import { isFreeSocialChapter, isFreeVocabularyTopic, requiredCourseForRoute } from './account/accessPolicy'
import CourseAccessGate from './CourseAccessGate'
import { vocabularyTopicTitle } from './vocabularyTopicTitles'
import { canOpenApplicationTrack, isApplicationTrackReleased } from './applicationTracks'
import {
  loadApplication, loadConnect, loadFoundation, loadGuide, loadHome, loadIeltsCourse, loadLibrary, loadOtherHalf,
  loadProgress, loadSelfAssessment, loadSocialFluency, loadToeicCourse, loadVocabulary,
} from './screenLoaders'
import './english-shell.css'

const SELF_ASSESSMENT_TITLES = {
  en: 'Self-assessment',
  ja: '自己チェック',
  ne: 'आत्म-मूल्याङ्कन',
  zh: '自我评估',
  ko: '자가 점검',
}

const GUIDE_TITLES = {
  en: 'Visual Guide',
  ja: 'ビジュアルガイド',
  zh: '可视化指南',
  ko: '비주얼 가이드',
  ne: 'दृश्य गाइड',
}

const SAVE_PROGRESS_SIGNIN_COPY = {
  en: { full: 'Sign in to save progress', short: 'Sign in' },
  ja: { full: 'ログインして進捗を保存', short: 'ログイン' },
  ne: { full: 'प्रगति सुरक्षित गर्न साइन इन', short: 'साइन इन' },
  zh: { full: '登录以保存进度', short: '登录' },
  ko: { full: '로그인하여 진도 저장', short: '로그인' },
}
import { getLearningStage } from './pathway'
import { isStaleAssetFailure, shouldRefreshStaleAssets } from './routeRecovery.js'
import {
  isArticoIOS,
  isIOSPadSidebar,
  nativeNavigation,
  subscribeIOSAppReturn,
  subscribeIOSLayout,
  triggerIOSHaptic,
} from './iosCourseHost'
import { useLearnerStore } from './social-fluency/lib/store'
import { duePhrases, readReviews } from './planner/schedule'
import { localDayKey, prioritizeDueCards, shiftDayKey, summarizeMemory } from './planner/fsrs'

// Route-level chunks: old devices do not parse Home, Progress and the course
// directory when opening a vocabulary lesson directly.
const webScreens = import.meta.env.MODE === 'ios' ? null : {
  Home: lazy(loadHome),
  Connect: lazy(loadConnect),
  Guide: lazy(loadGuide),
  Courses: lazy(() => loadLibrary().then(mod => ({ default: mod.Courses }))),
  Progress: lazy(loadProgress),
  SelfAssessment: lazy(loadSelfAssessment),
  PracticeLibrary: lazy(() => loadLibrary().then(mod => ({ default: mod.PracticeLibrary }))),
  Saved: lazy(() => loadLibrary().then(mod => ({ default: mod.Saved }))),
}

const Foundation = lazy(loadFoundation)
const Application = import.meta.env.MODE === 'ios' ? null : lazy(loadApplication)
const IeltsCourse = lazy(loadIeltsCourse)
const ToeicCourse = lazy(loadToeicCourse)
const Vocabulary = lazy(loadVocabulary)
const OtherHalfCourse = import.meta.env.MODE === 'ios' ? null : lazy(loadOtherHalf)
const SocialFluencyLesson = lazy(loadSocialFluency)
const OnboardingModal = lazy(() => import('./OnboardingModal'))
const ReturnReviewPrompt = lazy(() => import('./ReturnReviewPrompt'))
const MemoryFocusReview = lazy(() =>
  import('./planner/MemoryFocusReview').then((m) => ({ default: m.MemoryFocusReview }))
)
const FloatingClock = lazy(() => import('./floating-clock/FloatingClock'))
const FloatingNotes = lazy(() => import('./notes/FloatingNotes'))
const MyNotesPage = lazy(() => import('./notes/MyNotesPage'))
const EnglishTestsDirectory = lazy(() => import('./EnglishTestsDirectory'))
const LegalPage = lazy(() => import('./LegalPage'))
const GrammarCourse = lazy(() => import('./grammar/GrammarCourse'))

function prefetchHash(href) {
  if (!href || typeof window === 'undefined') return
  const parsed = parseRoute(href)
  prepareFirstScreen(parsed)
}
const destinations = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'courses', label: 'Learn', icon: 'book' },
]
const mobileDestinations = [
  ...destinations,
  { id: 'account', label: 'Account', icon: 'user' },
]

const THEME_META_COLORS = {
  paper: '#f6f4ef',
  mist: '#e9f0fa',
  sage: '#e8f1eb',
  ink: '#111620',
  sand: '#f0e6d5',
  lilac: '#eee7f6',
}

function warmSocialFluency() {
  void loadSocialFluency().catch(() => {
    // Opening the lesson handles a failed import through the route boundary.
  })
}

function readLearning() {
  try {
    return loadLearning(learnerStorage(window.localStorage))
  } catch {
    return loadLearning({ getItem: () => null })
  }
}
function learnerRoute(hash) {
  const route = parseRoute(hash)
  if (!isArticoIOS) return route
  if (route.page === 'application') {
    if (isApplicationTrackReleased(route.id)) return route
    return parseRoute('#/courses?application')
  }
  if (route.page === 'other-half') return parseRoute('#/courses?social')
  return route
}

function useRoute(beforeChange) {
  const [route, setRoute] = useState(() => learnerRoute(window.location.hash))
  const currentRoute = useRef(route)
  const beforeChangeRef = useRef(beforeChange)
  const parseRef = useRef(learnerRoute)
  beforeChangeRef.current = beforeChange
  parseRef.current = learnerRoute
  useEffect(() => {
    const change = () => {
      const next = parseRef.current(window.location.hash)
      if (next.path === currentRoute.current.path) return
      const previous = currentRoute.current
      beforeChangeRef.current(previous)
      currentRoute.current = next
      runInterviewsRouteTransition(
        previous,
        next,
        () => flushSync(() => setRoute(next)),
        () => startTransition(() => setRoute(next)),
        () => currentRoute.current.path === next.path,
      )
    }
    window.addEventListener('hashchange', change)
    window.addEventListener('popstate', change)
    return () => {
      window.removeEventListener('hashchange', change)
      window.removeEventListener('popstate', change)
    }
  }, [])
  return route
}
const RELOAD_MARKER = 'artico.stale-assets-reload-at'
const SIDEBAR_COLLAPSED_KEY = 'artico.sidebar-collapsed.v1'

function readInitialSidebarCollapsed() {
  if (typeof window === 'undefined') return false
  if (window.__ARTICO_DEMO_SANDBOX__) return false
  try {
    const saved = window.localStorage.getItem(SIDEBAR_COLLAPSED_KEY)
    if (saved === '1') return true
    if (saved === '0') return false
  } catch {
    // Ignore blocked storage
  }
  return window.innerWidth > 760 && window.innerWidth <= 1040
}
class LearningBoundary extends Component {
  state = { failed: false, staleAssets: false }
  static getDerivedStateFromError(error) {
    return { failed: true, staleAssets: isStaleAssetFailure(error) }
  }
  componentDidCatch(error, info) {
    // Keep the real exception visible for debugging genuine render failures.
    console.error('Artico page error:', error, info?.componentStack ?? '')
    if (!isStaleAssetFailure(error)) return
    try {
      const lastReload = window.sessionStorage.getItem(RELOAD_MARKER)
      if (shouldRefreshStaleAssets(error, lastReload)) {
        window.sessionStorage.setItem(RELOAD_MARKER, String(Date.now()))
        // Reload the new build; preserve the URL/hash and local learning data.
        window.location.reload()
      }
    } catch {
      // Blocked session storage: leave the manual reload action available.
    }
  }
  render() {
    if (this.state.failed)
      return (
        <div className="aw-page aw-empty">
          <h1>{this.props.t(this.state.staleAssets
            ? 'artico was updated while this page was open.'
            : 'This page could not be loaded.')}</h1>
          {this.state.staleAssets && <p>{this.props.t('Reload to open the newest version. Your saved learning stays on this device.')}</p>}
          <Button onClick={() => window.location.reload()}>{this.props.t(this.state.staleAssets ? 'Reload latest version' : 'Try again')}</Button>
        </div>
      )
    return this.props.children
  }
}

export default function ArticoWeb({ screens = webScreens, prepareRoute }) {
  const { Home, Connect = webScreens?.Connect, Guide = webScreens?.Guide, Courses, Progress, SelfAssessment, PracticeLibrary, Saved } = screens
  const { t, language, activeLanguage } = useLanguage()
  const { enabled: accountsEnabled, loading: accountLoading, user, isAdmin, canStudySocial, canStudyApplication, notice: accountNotice, openSignInModal } = useAccount()
  const mainRef = useRef(null)
  const directoryPositions = useRef({})
  const route = useRoute((outgoing) => {
    const viewport = mainRef.current
    if (scrollTimer.current) {
      clearTimeout(scrollTimer.current)
      scrollTimer.current = null
    }
    if (!viewport) return
    if (
      (outgoing.page === 'vocabulary' && !outgoing.topic) ||
      (outgoing.page === 'courses' && String(outgoing.path || '').includes('?'))
    ) {
      directoryPositions.current[outgoing.path] = viewport.scrollTop
    }
    // Stop any section-jump animation before replacing the page. Capture the
    // outgoing position before React changes its height or the browser clamps it.
    viewport.scrollTo({ top: viewport.scrollTop, behavior: 'instant' })
  })
  const [learning, update] = useState(readLearning)
  const [storageAvailable, setStorageAvailable] = useState(true)
  const [modal, setModal] = useState(false)
  const [iosPadSidebar, setIosPadSidebar] = useState(isIOSPadSidebar)
  useEffect(() => {
    if (!isArticoIOS) return undefined
    setIosPadSidebar(isIOSPadSidebar())
    return subscribeIOSLayout((padSidebar) => setIosPadSidebar(Boolean(padSidebar)))
  }, [])
  const hasSidebar = !isArticoIOS || iosPadSidebar
  const [sidebarCollapsed, setSidebarCollapsed] = useState(readInitialSidebarCollapsed)
  const toggleSidebar = useCallback(() => {
    if (isArticoIOS) triggerIOSHaptic('selection')
    setSidebarCollapsed((previous) => {
      const next = !previous
      try {
        window.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, next ? '1' : '0')
      } catch {
        // Ignore blocked storage
      }
      return next
    })
  }, [])
  useEffect(() => {
    if (!hasSidebar) return undefined
    const onKeyDown = (event) => {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return
      if (String(event.key).toLowerCase() !== 'b') return
      const target = event.target
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return
      event.preventDefault()
      toggleSidebar()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [hasSidebar, toggleSidebar])
  const [onboardingPreview, setOnboardingPreview] = useState(() =>
    typeof window !== 'undefined' &&
    Boolean(window.location?.search) &&
    new URLSearchParams(window.location.search).get('onboarding') === '1'
  )
  const preferences = usePreferences()
  const practiceStore = useLearnerStore()
  const accountPortrait = resolveAccountPortrait({
    avatar: preferences.avatar,
    customPhoto: preferences.customPhoto,
    learningRole: preferences.learningRole,
    googlePhoto: user?.avatar,
    name: preferences.name,
    accountName: user?.name,
  })
  const hasTopPortrait = Boolean(accountPortrait.photoUrl || accountPortrait.avatar)
  const orientationAnswers = learning.responses?.[ORIENTATION_RESPONSE_KEY]
  const [toast, setToast] = useState('')
  const [returnReviewOffer, setReturnReviewOffer] = useState(null)
  const [globalMemoryReview, setGlobalMemoryReview] = useState(null)
  const contentRef = useRef(null)
  const learningRef = useRef(learning)
  const practiceRef = useRef(practiceStore)
  const preferencesRef = useRef(preferences)
  const modalRef = useRef(modal)
  const globalReviewRef = useRef(globalMemoryReview)
  const onboardingVisibleRef = useRef(false)
  const didInitialReturnCheck = useRef(false)
  const previousBookmarks = useRef(learning.saved)
  const scrollTimer = useRef(null)
  const prevRoutePathRef = useRef(route.path)
  const prevRouteRef = useRef(route)
  learningRef.current = learning
  practiceRef.current = practiceStore
  preferencesRef.current = preferences
  modalRef.current = modal
  globalReviewRef.current = globalMemoryReview
  onboardingVisibleRef.current = (!preferences.onboardingDone || onboardingPreview) && !accountNotice

  const offerReturnReview = useCallback(() => {
    if (!isArticoIOS) return
    if (!preferencesRef.current.onboardingDone || onboardingVisibleRef.current) return
    if (modalRef.current || globalReviewRef.current) return
    if (prevRouteRef.current?.path === '/progress?review') return

    const today = localDayKey()
    const practice = practiceRef.current
    const cards = practice?.memoryCards ?? {}
    const memorySummary = summarizeMemory(cards, today)
    if (memorySummary.dueTodayCount > 0) {
      setReturnReviewOffer({
        mode: 'due',
        kind: 'fsrs',
        count: memorySummary.dueTodayCount,
        reviewDay: today,
        previewMode: false,
      })
      return
    }
    const legacyDue = duePhrases(readReviews(), practice, learningRef.current.saved, today)
    if (legacyDue.length > 0) {
      setReturnReviewOffer({
        mode: 'due',
        kind: 'legacy',
        count: legacyDue.length,
      })
      return
    }
    if (memorySummary.enrolledCount > 0) {
      const tomorrow = shiftDayKey(today, 1)
      const count = Math.min(memorySummary.enrolledCount, 12)
      setReturnReviewOffer({
        mode: 'upcoming',
        kind: 'fsrs',
        count,
        reviewDay: tomorrow,
        previewMode: true,
      })
      return
    }
    const savedCount = learningRef.current.saved?.length ?? 0
    if (savedCount > 0) {
      setReturnReviewOffer({
        mode: 'saved',
        kind: 'saved',
        count: savedCount,
      })
    }
  }, [])

  useEffect(() => {
    if (!isArticoIOS) return
    if (!didInitialReturnCheck.current) {
      didInitialReturnCheck.current = true
      if (preferencesRef.current.onboardingDone && !onboardingVisibleRef.current) {
        const timer = window.setTimeout(() => offerReturnReview(), 180)
        return () => window.clearTimeout(timer)
      }
    }
  }, [offerReturnReview])

  useEffect(() => {
    if (!isArticoIOS) return undefined
    return subscribeIOSAppReturn(() => {
      offerReturnReview()
    })
  }, [offerReturnReview])

  const startReturnReview = useCallback(() => {
    const offer = returnReviewOffer
    setReturnReviewOffer(null)
    if (!offer) return
    if (offer.kind === 'fsrs') {
      const cards = practiceRef.current?.memoryCards ?? {}
      const phraseIds = prioritizeDueCards(cards, offer.reviewDay, {
        maxCount: 12,
        includeUpcoming: offer.previewMode,
      }).map((c) => c.id)
      if (phraseIds.length > 0) {
        setGlobalMemoryReview({
          phraseIds,
          reviewDay: offer.reviewDay,
          previewMode: offer.previewMode,
        })
        return
      }
    }
    if (offer.kind === 'saved') {
      window.location.hash = '#/saved'
      return
    }
    window.location.hash = '#/progress?review'
  }, [returnReviewOffer])
  const notify = (message) => setToast(message)
  const save = useCallback((item) => {
    triggerIOSHaptic('light')
    update((previous) => {
      const id = typeof item === 'string' ? item : item.id
      const saved = toggleSaved(previous.saved, id)
      const savedDetails = { ...previous.savedDetails }
      if (!saved.includes(id)) delete savedDetails[id]
      else if (typeof item !== 'string')
        savedDetails[id] = { id, en: item.en, ja: item.ja ?? '', chapter: item.chapter }
      return { ...previous, saved, savedDetails }
    })
  }, [])
  useEffect(() => {
    const changedBookmarks = previousBookmarks.current !== learning.saved
    previousBookmarks.current = learning.saved
    try {
      learnerStorage(window.localStorage).setItem(STORAGE_KEY, JSON.stringify(learning))
      setStorageAvailable(true)
    } catch {
      setStorageAvailable(false)
      if (changedBookmarks)
        setToast(t(isArticoIOS
          ? "Device storage is unavailable right now. Your progress may not be saved."
          : "Browser storage is unavailable. Your progress will be lost when you close this tab."))
    }
  }, [learning, t])
  const requiredCourse = accountsEnabled ? requiredCourseForRoute(route) : null
  const routeLocked = Boolean(
    requiredCourse &&
      (requiredCourse === 'social-fluency' ? !canStudySocial : !canStudyApplication),
  )
  useLayoutEffect(() => {
    if (!routeLocked) prepareRoute?.(route)
    if (scrollTimer.current) {
      clearTimeout(scrollTimer.current)
      scrollTimer.current = null
    }
    update((previous) => {
      const nextBase = routeLocked ? previous : visit(previous, route.path)
      if (!routeLocked && ['lesson', 'foundation'].includes(route.page)) {
        // Keep the route key in `positions` at 0 so "previously opened" history
        // still tracks visited lessons while re-opening always starts at the top.
        if (nextBase.positions[route.path] !== 0) {
          return {
            ...nextBase,
            positions: { ...nextBase.positions, [route.path]: 0 },
          }
        }
      }
      return nextBase
    })
    const viewport = mainRef.current
    const prevRoute = prevRouteRef.current
    const prevBase = prevRoutePathRef.current.split('?')[0]
    const nextBase = route.path.split('?')[0]
    prevRoutePathRef.current = route.path
    prevRouteRef.current = route
    if (route.page === 'lesson' && route.line) return undefined
    if (
      route.id === 'writing' &&
      prevBase === nextBase &&
      ['/application/writing/lab', '/application/writing/workshops', '/application/writing/portfolio'].includes(nextBase)
    ) {
      return undefined
    }
    const routeChanged = prevRoute !== route
    const resetToTop = shouldResetRouteScrollToTop(route)
    if (
      routeChanged &&
      resetToTop &&
      typeof document !== 'undefined' &&
      document.activeElement instanceof HTMLElement &&
      viewport?.contains(document.activeElement)
    ) {
      document.activeElement.blur()
    }
    const target = resetToTop ? 0 : (directoryPositions.current[route.path] ?? 0)
    const applyScroll = (top) => {
      if (!viewport) return
      if (typeof viewport.scrollTo === 'function') {
        viewport.scrollTo({ top, left: 0, behavior: 'instant' })
      }
      viewport.scrollTop = top
      if (top === 0 && typeof window !== 'undefined' && window.scrollY > 0) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      }
    }
    let restoring = true
    const observer = new ResizeObserver(() => {
      if (!restoring) return
      applyScroll(target)
      if (target > 0 && Math.abs(viewport.scrollTop - target) < 1) stopRestoring()
    })
    const stopRestoring = () => {
      restoring = false
      observer.disconnect()
      viewport.removeEventListener('wheel', stopRestoring)
      viewport.removeEventListener('touchstart', stopRestoring)
      viewport.removeEventListener('pointerdown', stopRestoring)
      viewport.removeEventListener('keydown', stopRestoring)
    }
    applyScroll(target)
    let topResetTimer = null
    let topResetRaf = null
    if (resetToTop) {
      topResetRaf = window.requestAnimationFrame(() => {
        if (restoring) applyScroll(0)
      })
      if (contentRef.current) observer.observe(contentRef.current)
      viewport.addEventListener('wheel', stopRestoring, { passive: true })
      viewport.addEventListener('touchstart', stopRestoring, { passive: true })
      viewport.addEventListener('pointerdown', stopRestoring, { passive: true })
      viewport.addEventListener('keydown', stopRestoring)
      topResetTimer = window.setTimeout(stopRestoring, 1200)
    } else if (Math.abs(viewport.scrollTop - target) >= 1) {
      if (contentRef.current) observer.observe(contentRef.current)
      viewport.addEventListener('wheel', stopRestoring, { passive: true })
      viewport.addEventListener('touchstart', stopRestoring, { passive: true })
      viewport.addEventListener('pointerdown', stopRestoring, { passive: true })
      viewport.addEventListener('keydown', stopRestoring)
    } else stopRestoring()
    return () => {
      if (topResetRaf) window.cancelAnimationFrame(topResetRaf)
      if (topResetTimer) window.clearTimeout(topResetTimer)
      stopRestoring()
    }
  }, [route.path, prepareRoute])
  useEffect(() => {
    if (route.page === 'application') {
      if (route.id === 'writing') return
      const location = breadcrumbItems(route, { language, t }).slice(2).map(item => item.label).join(' · ')
      document.title = `${location || (language === 'ja' ? '実践' : 'Application')} · artico`
      return
    }
    if (route.path === '/courses?application') {
      document.title = `${t('Application')} · artico`
      return
    }
    if (route.page === 'vocabulary') {
      const lesson = route.topic ? (language === 'ja' ? `レッスン${Number(route.topic)} · ` : `Lesson ${Number(route.topic)} · `) : ''
      document.title = `${lesson}${language === 'ja' ? '語彙' : 'Vocabulary'} · artico`
      return
    }
    if (route.page === 'other-half') {
      const base = language === 'ja' ? '英語のもう半分' : 'The Other Half of English'
      document.title = `${base} · artico`
      return
    }
    if (route.page === 'self-assessment') {
      document.title = `${SELF_ASSESSMENT_TITLES[activeLanguage] ?? SELF_ASSESSMENT_TITLES.en} · artico`
      return
    }
    if (route.page === 'guide') {
      document.title = `${GUIDE_TITLES[activeLanguage] ?? GUIDE_TITLES.en} · artico`
      return
    }
    const foundation = foundationSteps.find((step) => step.id === route.id)
    const pageName = {
      home: 'Home',
      account: 'Account',
      connect: 'Artico Connect',
      privacy: language === 'ja' ? 'プライバシーポリシー' : 'Privacy Policy',
      terms: language === 'ja' ? '利用規約' : 'Terms of Service',
      courses: 'Learn',
      grammar: 'Essential Grammar',
      practice: 'Practice',
      progress: 'Your progress',
      saved: 'Saved phrases',
      notes: ({ en: 'My Notes', ja: 'マイノート', ko: '내 노트', ne: 'मेरा नोटहरू', zh: '我的笔记' }[activeLanguage] ?? 'My Notes'),
    }[route.page]
    const chapterTitle = route.page === 'lesson' ? socialChapterTitle(route.id, activeLanguage) : null
    const foundationTitle = foundation && (language === 'ja' ? foundation.ja : t(foundation.en))
    document.title = `${chapterTitle ?? foundationTitle ?? t(pageName ?? 'Courses')} · artico`
  }, [route.path, language, activeLanguage, t])
  useEffect(() => () => clearTimeout(scrollTimer.current), [])
  useEffect(() => {
    if (!toast) return
    const timeout = setTimeout(() => setToast(''), 6500)
    return () => clearTimeout(timeout)
  }, [toast])
  const recordScroll = (event) => {
    if (
      (route.page === 'vocabulary' && !route.topic) ||
      (route.page === 'courses' && String(route.path || '').includes('?'))
    ) {
      directoryPositions.current[route.path] = event.currentTarget.scrollTop
    }
  }
  const guide = route.page === 'foundation' && ['orientation', 'how-it-works'].includes(route.id)
  const activeNav = guide || ['home', 'connect', 'guide', 'progress', 'self-assessment', 'saved', 'notes'].includes(route.page)
    ? 'home'
    : ['account', 'privacy', 'terms'].includes(route.page) ? 'account' : 'courses'
  // The phone tab owns settings at narrow widths. Close an open desktop
  // overlay when navigating back, following a link or changing devices.
  useEffect(() => setModal(false), [route.path])
  const host = nativeNavigation()
  useEffect(() => {
    const color = THEME_META_COLORS[preferences.theme] || THEME_META_COLORS.paper
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  }, [preferences.theme])
  useEffect(() => {
    host?.postMessage({
      selected: activeNav,
      path: route.path,
      home: t('Home'),
      courses: t('Learn'),
      account: t('Account'),
      theme: preferences.theme,
    })
  }, [activeNav, host, route.path, t, preferences.theme])
  const chapterId = learning.last?.match(/^\/lesson\/(\d+)/)?.[1]
  const lastChapter = findSocialLessonMeta(chapterId)
  const lastStage = getLearningStage(learning.last)
  const savedCourse = learning.last && canOpenApplicationTrack(parseRoute('#' + learning.last).id, { isAdmin })
    ? savedApplicationCourse(learning.last, { language, t })
    : null
  const lastFoundation = foundationSteps.find((step) =>
    learning.last?.startsWith(`/foundation/${step.id}/`),
  )
  const currentFoundation = foundationSteps.find((step) => step.id === route.id)
  const foundationTitle = currentFoundation && (language === 'ja' ? currentFoundation.ja : t(currentFoundation.en))
  let screen
  if (route.page === 'home') screen = <Home learning={learning} name={preferences.name} />
  else if (route.page === 'account')
    screen = <Account preferences={preferences} storageAvailable={storageAvailable} orientationAnswers={orientationAnswers} />
  else if (route.page === 'courses')
    screen = <Courses learning={learning} route={route} key={route.path}
      onBrowseSocial={isArticoIOS ? warmSocialFluency : undefined} />
  else if (route.page === 'vocabulary') {
    const topicNum = route.topic ? Number(route.topic) : null
    if (accountsEnabled && topicNum && !isFreeVocabularyTopic(topicNum) && !canStudySocial && accountLoading) {
      screen = <div className="aw-page" role="status">{t('Loading the chapter…')}</div>
    } else if (accountsEnabled && topicNum && !isFreeVocabularyTopic(topicNum) && !canStudySocial) {
      const topicTitle = vocabularyTopicTitle(topicNum, activeLanguage) || `Vocabulary Topic ${route.topic}`
      screen = (
        <CourseAccessGate
          courseId="social-fluency"
          eyebrow={`Vocabulary · Lesson ${route.topic}`}
          title={topicTitle}
          returnTo={'#' + route.path}
          outlineHref="#/lesson/146/study"
          freeHref="#/lesson/146/study/01"
        />
      )
    } else {
      screen = <Suspense fallback={<div className="aw-page" role="status">{t('Loading the chapter…')}</div>}><Vocabulary route={route} learning={learning} save={save} /></Suspense>
    }
  } else if (route.page === 'other-half') {
    if (accountsEnabled) {
      screen = (
        <Suspense fallback={<div className="aw-page" role="status">{t('Loading your lesson…')}</div>}>
          <Application route={{ ...route, page: 'application', id: 'other-half' }} learning={learning} update={update} />
        </Suspense>
      )
    } else {
      screen = <Suspense fallback={<div className="aw-page" role="status">{t('Loading your lesson…')}</div>}><OtherHalfCourse route={route} /></Suspense>
    }
  } else if (route.page === 'application')
    screen = isArticoIOS && route.id === 'tests'
      ? (
        <Suspense fallback={<div className="aw-page" role="status">{t('Loading the chapter…')}</div>}>
          {!route.exam
            ? <EnglishTestsDirectory />
            : route.exam === 'toeic'
              ? <ToeicCourse route={route} />
              : <IeltsCourse route={route} />}
        </Suspense>
      )
      : (
        <Suspense fallback={<div className="aw-page" role="status">{t('Loading the chapter…')}</div>}>
          <Application route={route} learning={learning} update={update} />
        </Suspense>
      )
  else if (route.page === 'grammar')
    screen = (
      <Suspense fallback={<div className="aw-page" role="status">{t('Loading your lesson…')}</div>}>
        <GrammarCourse route={route} />
      </Suspense>
    )
  else if (route.page === 'practice') screen = <PracticeLibrary learning={learning} />
  else if (route.page === 'progress') screen = <Progress key={route.path} learning={learning} update={update} reviewDue={route.path === '/progress?review'} />
  else if (route.page === 'connect' && Connect) screen = <Connect />
  else if (route.page === 'guide' && Guide) screen = <Guide route={route} />
  else if (route.page === 'privacy' || route.page === 'terms') screen = <LegalPage kind={route.page} />
  else if (route.page === 'self-assessment') screen = <SelfAssessment learning={learning} update={update} />
  else if (route.page === 'saved')
    screen = <Saved learning={learning} save={save} notify={notify} />
  else if (route.page === 'notes')
    screen = <MyNotesPage />
  else if (route.page === 'foundation')
    screen = <Foundation key={route.path} route={route} learning={learning} update={update} />
  else if (route.page === 'lesson') {
    if (accountsEnabled && !isFreeSocialChapter(route.lessonNumber) && !canStudySocial && accountLoading) {
      screen = <div className="aw-page" role="status">{t('Loading the chapter…')}</div>
    } else if (accountsEnabled && !isFreeSocialChapter(route.lessonNumber) && !canStudySocial) {
      const chapTitle = socialChapterTitle(route.lessonNumber, activeLanguage || language) || `Chapter ${route.id}`
      screen = (
        <CourseAccessGate
          courseId="social-fluency"
          eyebrow={`Social Fluency · Chapter ${route.id}`}
          title={chapTitle}
          returnTo={'#' + route.path}
          outlineHref="#/courses?social"
          freeHref="#/lesson/01/study"
        />
      )
    } else {
      screen = (
        <Suspense
          fallback={
            <div className="aw-page" role="status"> {t("Loading the chapter…")} </div>
          }
        >
          <SocialFluencyLesson
            key={`${route.id}-${route.view}`}
            route={route}
            save={save}
          />
        </Suspense>
      )
    }
  } else {
    screen = <Home learning={learning} name={preferences.name} />
  }
  return (
    <div
      className={
        'aw-app is-english-pilot' +
        (isArticoIOS ? ' is-artico-ios' : '') +
        (hasSidebar && sidebarCollapsed ? ' is-sidebar-collapsed' : '')
      }
      data-language={language}
      data-support-lang={activeLanguage}
      data-theme={preferences.theme}
      data-motion={preferences.reduceMotion ? 'reduced' : 'system'}
      data-sidebar={hasSidebar ? (sidebarCollapsed ? 'collapsed' : 'expanded') : undefined}
    >
      <a
        className="aw-skip"
        href="#aw-content"
        onClick={(event) => {
          event.preventDefault()
          mainRef.current.focus()
        }}
      > {t("Skip to content")} </a>
      <aside id="aw-sidebar" className="aw-sidebar" aria-label={t("Main navigation")}>
        <a className="aw-wordmark artico-wordmark" href="#/home" aria-label={t("Home")} title={sidebarCollapsed ? 'artico' : undefined}>
          <span className="aw-wordmark-head">a</span>
          <span className="aw-wordmark-tail" aria-hidden={sidebarCollapsed || undefined}>rtico</span>
          <span className="artico-wordmark-dot" aria-hidden="true">.</span>
        </a>
        <nav className="aw-destinations" aria-label={t("Main navigation")}>
          {destinations.map((destination) => (
            <a
              key={destination.id}
              href={`#/${destination.id}`}
              className={activeNav === destination.id ? 'is-active' : ''}
              aria-current={activeNav === destination.id ? 'page' : undefined}
              aria-label={t(destination.label)}
              data-tooltip={t(destination.label)}
              onPointerEnter={() => prefetchHash(`#/${destination.id}`)}
              onFocus={() => prefetchHash(`#/${destination.id}`)}
            >
              <Icon name={destination.icon} />
              <span className="aw-nav-label">{t(destination.label)}</span>
            </a>
          ))}
        </nav>
        <div className="aw-sidebar-secondary" aria-hidden={sidebarCollapsed || undefined}>
          {route.exam === 'ielts' ? (
            <nav className="aw-ielts-rail" aria-label="IELTS course navigation">
              <p className="aw-my-course">IELTS COURSE</p>
              {[
                { id: 'home', label: 'Course Hub', href: '#/application/tests/ielts/home/study' },
                { id: 'overview', label: 'Everything about IELTS', href: '#/application/tests/ielts/overview/study' },
                { id: 'listening', label: 'Listening', href: '#/application/tests/ielts/listening/study' },
                { id: 'reading', label: 'Reading', href: '#/application/tests/ielts/reading/study' },
                { id: 'writing', label: 'Writing', href: '#/application/tests/ielts/writing/study' },
                { id: 'speaking', label: 'Speaking', href: '#/application/tests/ielts/speaking/study' },
                { id: 'mock', label: 'Mock Tests', href: '#/application/tests/ielts/mock/practice' },
                { id: 'language', label: 'Language Bank', href: '#/application/tests/ielts/language/study' },
                { id: 'attempts', label: 'My Attempts', href: '#/application/tests/ielts/attempts/practice' },
              ].map((item) => {
                const isCurrent =
                  route.area === item.id ||
                  (item.id === 'mock' && ['simulation', 'mocks', 'guided'].includes(route.area))
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`aw-ielts-rail-link${isCurrent ? ' is-current' : ''}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    tabIndex={sidebarCollapsed ? -1 : undefined}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>
          ) : route.exam === 'toeic' ? (
            <nav className="aw-ielts-rail" aria-label="TOEIC course navigation">
              <p className="aw-my-course">TOEIC COURSE</p>
              {[
                { id: 'home', label: 'Course Hub', href: '#/application/tests/toeic/home' },
                { id: 'overview', label: 'Everything about TOEIC', href: '#/application/tests/toeic/overview' },
                { id: 'listening', label: 'Listening', href: '#/application/tests/toeic/listening' },
                { id: 'reading', label: 'Reading', href: '#/application/tests/toeic/reading' },
                { id: 'mocks', label: 'Mock Tests', href: '#/application/tests/toeic/mocks' },
              ].map((item) => {
                const isCurrent = (route.area || 'home') === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`aw-ielts-rail-link${isCurrent ? ' is-current' : ''}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    tabIndex={sidebarCollapsed ? -1 : undefined}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>
          ) : route.page !== 'courses' && (savedCourse || (lastStage && lastStage.id !== 'orientation')) && (
            <>
              <div className="aw-divider" />
              <p className="aw-my-course">{t("MY COURSE")}</p>
              <a
                className="aw-course-name"
                href={savedCourse?.href ?? '#' + lastStage.overview}
                tabIndex={sidebarCollapsed ? -1 : undefined}
                onPointerEnter={() => prefetchHash(savedCourse?.href ?? '#' + lastStage.overview)}
                onFocus={() => prefetchHash(savedCourse?.href ?? '#' + lastStage.overview)}
              >
                {savedCourse?.title ?? t(lastStage.title)}
              </a>
              <p className="aw-course-status">
                {savedCourse ? savedCourse.detail || t('Application')
                  : lastChapter
                  ? `${t('Chapter {id}', { id: lastChapter.id })} · ${learning.last.includes('/practice') ? t("Practice") : t("Study")}`
                  : lastFoundation
                    ? `${language === 'ja' ? lastFoundation.ja : t(lastFoundation.en)} · ${/\/(practice|chunks|whole)(\/|$)/.test(learning.last) ? t("Practice") : t("Study")}`
                    : t("Start at your own pace.")}
              </p>
            </>
          )}
        </div>
      </aside>
      <div className="aw-main">
        <header className="aw-topbar">
          {hasSidebar && (
            <button
              type="button"
              className={`aw-sidebar-toggle${sidebarCollapsed ? ' is-collapsed' : ''}`}
              aria-label={t(sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar')}
              aria-expanded={!sidebarCollapsed}
              aria-controls="aw-sidebar"
              title={t(sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar')}
              onClick={toggleSidebar}
            >
              <svg
                className="aw-sidebar-toggle-icon"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2.5" y="3.5" width="15" height="13" rx="3" />
                <rect
                  className="aw-sidebar-toggle-pane"
                  x="3.3"
                  y="4.3"
                  width="4.4"
                  height="11.4"
                  rx="2.1"
                  stroke="none"
                  fill="currentColor"
                />
                <line className="aw-sidebar-toggle-divider" x1="8" y1="3.8" x2="8" y2="16.2" />
              </svg>
            </button>
          )}
          <Breadcrumbs route={route} language={language} activeLanguage={activeLanguage} t={t} stageTitle={getLearningStage(route.path)?.title} foundationTitle={foundationTitle} />
          <LanguageSelector />
          {accountsEnabled && !accountLoading && !user && (
            <button
              type="button"
              className="aw-signin-pill"
              onClick={() => openSignInModal('#' + (route.path || '/home'), { showTour: false, initialIntent: 'signin' })}
            >
              <span className="aw-signin-pill-full">
                {(SAVE_PROGRESS_SIGNIN_COPY[activeLanguage] ?? SAVE_PROGRESS_SIGNIN_COPY.en).full}
              </span>
              <span className="aw-signin-pill-short">
                {(SAVE_PROGRESS_SIGNIN_COPY[activeLanguage] ?? SAVE_PROGRESS_SIGNIN_COPY.en).short}
              </span>
            </button>
          )}
          {hasSidebar && route.page !== 'account' && <button type="button" className={
            'aw-icon-button aw-account-opener' +
            (hasTopPortrait ? ' has-portrait' : accountPortrait.initials ? ' ap-initials' : '')
          }
            aria-label={t("Account")} aria-haspopup="dialog" onClick={() => setModal(true)}>
            {hasTopPortrait ? (
              <ProfilePortrait
                photoUrl={accountPortrait.photoUrl}
                avatar={accountPortrait.avatar}
                initials={accountPortrait.initials}
                size={32}
              />
            ) : accountPortrait.initials || <Icon name="user" />}
          </button>}
        </header>
        <main
          ref={mainRef}
          id="aw-content"
          tabIndex={-1}
          className="aw-viewport"
          data-study-sheet={['foundation', 'lesson', 'vocabulary', 'application', 'other-half', 'grammar'].includes(route.page) ? '' : undefined}
          onScroll={recordScroll}
        >
          <div ref={contentRef}>
            <LearningBoundary key={route.exam === 'ielts' ? 'ielts' : route.path} t={t}><Suspense fallback={<div className="aw-page" role="status">{t('Loading your lesson…')}</div>}>{screen}</Suspense></LearningBoundary>
          </div>
        </main>
        {!host && <nav className="aw-mobile-nav" aria-label={t("Mobile navigation")}>
          {mobileDestinations.map((destination) => (
            <a
              key={destination.id}
              href={`#/${destination.id}`}
              className={activeNav === destination.id ? 'is-active' : ''}
              aria-current={activeNav === destination.id ? 'page' : undefined}
            >
              {destination.id === 'account' && hasTopPortrait ? (
                <ProfilePortrait
                  photoUrl={accountPortrait.photoUrl}
                  avatar={accountPortrait.avatar}
                  initials={accountPortrait.initials}
                  size={22}
                />
              ) : (
                <Icon name={destination.icon} />
              )}
              <span>{t(destination.label)}</span>
            </a>
          ))}
        </nav>}
      </div>
      {toast && (
        <div className="aw-toast" role="status">
          <span>{toast}</span>
          <button type="button" aria-label={t("Dismiss message")} onClick={() => setToast('')}>
            ×
          </button>
        </div>
      )}
      {!isArticoIOS && (
        <Suspense fallback={null}>
          <FloatingClock />
        </Suspense>
      )}
      <Suspense fallback={null}>
        <FloatingNotes
          currentPath={'#' + route.path}
          currentLabel={breadcrumbItems(route, {
            language,
            activeLanguage,
            t,
            stageTitle: getLearningStage(route.path)?.title,
            foundationTitle,
          }).slice(-2).map((item) => item.label).join(' · ')}
          isOnNotesPage={route.page === 'notes'}
        />
      </Suspense>
      {modal && (
        <ProfileDialog preferences={preferences} storageAvailable={storageAvailable} orientationAnswers={orientationAnswers}
          onClose={() => setModal(false)} />
      )}
      {(!preferences.onboardingDone || onboardingPreview) && !accountNotice && (
        <Suspense fallback={null}>
          <OnboardingModal
            preferences={preferences}
            suggestOrientation={
              !orientationAnswers &&
              !['lesson', 'vocabulary', 'application', 'other-half'].includes(route.page) &&
              !(route.page === 'foundation' && route.id !== 'orientation')
            }
            alreadyOnOrientation={route.page === 'foundation' && route.id === 'orientation'}
            onComplete={({ startOrientation }) => {
              setOnboardingPreview(false)
              if (typeof window !== 'undefined' && window.location?.href) {
                const url = new URL(window.location.href)
                if (url.searchParams.has('onboarding')) {
                  url.searchParams.delete('onboarding')
                  window.history.replaceState(null, '', url.toString())
                }
              }
              if (startOrientation && !(route.page === 'foundation' && route.id === 'orientation')) {
                window.location.hash = '#/foundation/orientation/study'
              }
            }}
          />
        </Suspense>
      )}
      {isArticoIOS && returnReviewOffer && preferences.onboardingDone && !onboardingPreview && !accountNotice && !globalMemoryReview && (
        <Suspense fallback={null}>
          <ReturnReviewPrompt
            mode={returnReviewOffer.mode}
            count={returnReviewOffer.count}
            lang={activeLanguage}
            onReview={startReturnReview}
            onSkip={() => setReturnReviewOffer(null)}
          />
        </Suspense>
      )}
      {globalMemoryReview && (
        <Suspense fallback={null}>
          <MemoryFocusReview
            phraseIds={globalMemoryReview.phraseIds}
            reviewDay={globalMemoryReview.reviewDay}
            previewMode={globalMemoryReview.previewMode}
            lang={activeLanguage}
            onClose={() => setGlobalMemoryReview(null)}
          />
        </Suspense>
      )}
    </div>
  )
}
