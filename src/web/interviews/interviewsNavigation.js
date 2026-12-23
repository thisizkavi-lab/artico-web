// Routing URL builder and same-document View Transitions for Artico Interviews.

export const INTERVIEWS_HASH_BASE = '#/application/interviews'

export function interviewsHref(screen = 'home', pathway, family, panel) {
  const query = new URLSearchParams()
  if (pathway) query.set('pathway', pathway)
  if (family != null && family !== '') query.set('family', String(family))
  if (panel) query.set('panel', panel)
  const suffix = screen === 'home' ? '' : '/' + screen
  return INTERVIEWS_HASH_BASE + suffix + (query.size ? '?' + query : '')
}

export function interviewCourseGroup(pathwayId) {
  return pathwayId === 'job' || pathwayId === 'research' ? 'jobs' : 'academia'
}

export function interviewCourseLabel(pathwayId, ja = false) {
  return interviewCourseGroup(pathwayId) === 'jobs'
    ? ja ? '就職面接' : 'Job Interviews'
    : ja ? '進学・奨学金' : 'Admissions & Scholarships'
}

let activeTransition
let motionSequence = 0

function interviewTabGroup(route) {
  if (!route || route.page !== 'application' || route.id !== 'interviews') return null
  return route.section === 'space' || route.section === 'studio' ? 'space' : 'courses'
}

export function runInterviewsRouteTransition(previous, next, syncCommit, ordinaryCommit, isCurrent) {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    ordinaryCommit()
    return
  }
  const mine = ++motionSequence
  activeTransition?.skipTransition?.()
  activeTransition = undefined
  const root = document.documentElement
  root.classList.remove('artico-tab-motion')

  const from = interviewTabGroup(previous)
  const to = interviewTabGroup(next)
  const primaryDestination = !next?.panel && (next?.section === 'home' || next?.section === 'space')
  const mayAnimate =
    from &&
    to &&
    from !== to &&
    primaryDestination &&
    typeof document.startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !document.querySelector('.aw-app[data-motion="reduced"]')

  if (!mayAnimate || !document.querySelector('.artico-nav-tabs')) {
    root.dataset.articoTransition = 'instant'
    ordinaryCommit()
    return
  }

  root.classList.add('artico-tab-motion')
  root.dataset.articoTransition = 'pending'
  let tx
  try {
    tx = document.startViewTransition(() => {
      if (isCurrent()) syncCommit()
    })
  } catch {
    root.classList.remove('artico-tab-motion')
    root.dataset.articoTransition = 'fallback'
    if (isCurrent()) ordinaryCommit()
    return
  }
  activeTransition = tx
  let animationReady = false
  void tx.ready.then(
    () => {
      animationReady = true
      if (mine === motionSequence) root.dataset.articoTransition = 'animating'
    },
    () => undefined,
  )
  void tx.updateCallbackDone.catch(() => {
    if (isCurrent()) ordinaryCommit()
  })
  const finish = () => {
    if (mine === motionSequence) {
      activeTransition = undefined
      root.classList.remove('artico-tab-motion')
      root.dataset.articoTransition = animationReady ? 'complete' : 'skipped'
    }
  }
  void tx.finished.then(finish, finish)
}
