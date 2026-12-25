import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import { isProtectedMode } from './accessPolicy'
import { hydrateCloudProgress, selectLearner } from './learnerStorage'
import { reloadLearnerState } from '../social-fluency/lib/store'

const API = '/api/artico'
const IDENTITY_SYNC_KEY = 'artico.account.sync.v1'
const BOOT_CACHE_KEY = 'artico.account.boot.v1'

function readBootCache() {
  for (const store of [
    (() => { try { return window.sessionStorage } catch { return null } })(),
    (() => { try { return window.localStorage } catch { return null } })(),
  ]) {
    if (!store) continue
    try {
      const raw = store.getItem(BOOT_CACHE_KEY)
      if (!raw) continue
      const parsed = JSON.parse(raw)
      if (!parsed || typeof parsed !== 'object' || !parsed.data) continue
      if (Date.now() - Number(parsed.at || 0) > 15 * 60 * 1000) continue
      return parsed.data
    } catch {
      // Ignore corrupt or blocked storage
    }
  }
  return null
}

function writeBootCache(data) {
  const payload = JSON.stringify({ at: Date.now(), data })
  try { window.sessionStorage.setItem(BOOT_CACHE_KEY, payload) } catch { /* private mode */ }
  try { window.localStorage.setItem(BOOT_CACHE_KEY, payload) } catch { /* private mode */ }
}

function clearBootCache() {
  try { window.sessionStorage.removeItem(BOOT_CACHE_KEY) } catch { /* private mode */ }
  try { window.localStorage.removeItem(BOOT_CACHE_KEY) } catch { /* private mode */ }
}

const NOTICES = {
  en: {
    signin_cancel: 'Sign-in was cancelled. You are still on the same page.',
    signin_error: 'Could not complete sign-in. Please try again.',
    checkout_cancel: 'Checkout was cancelled. No charge was made.',
    checkout_paid: 'Purchase verified! Social Fluency is now unlocked for your account.',
    checkout_pending: 'Confirming your payment with Stripe…',
    checkout_error: 'Could not verify payment status. Refresh to check again.',
    action_error: 'Something went wrong. Please try again.',
  },
  ja: {
    signin_cancel: 'サインインをキャンセルしました。このページのまま続けられます。',
    signin_error: 'サインインを完了できませんでした。もう一度お試しください。',
    checkout_cancel: '決済をキャンセルしました。料金は発生していません。',
    checkout_paid: 'お支払いを確認しました。日常会話コースがご利用いただけます。',
    checkout_pending: 'Stripeでお支払いを確認しています…',
    checkout_error: 'お支払い状況を確認できませんでした。再読み込みしてお試しください。',
    action_error: 'エラーが発生しました。もう一度お試しください。',
  },
  ne: {
    signin_cancel: 'साइन इन रद्द गरियो। तपाईं यही पृष्ठमा हुनुहुन्छ।',
    signin_error: 'साइन इन पूरा हुन सकेन। कृपया फेरि प्रयास गर्नुहोस्।',
    checkout_cancel: 'भुक्तानी रद्द गरियो। कुनै शुल्क काटिएको छैन।',
    checkout_paid: 'भुक्तानी पुष्टि भयो! Social Fluency अब तपाईंको खातामा खुलेको छ।',
    checkout_pending: 'Stripe सँग भुक्तानी पुष्टि हुँदैछ…',
    checkout_error: 'भुक्तानी स्थिति जाँच्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
    action_error: 'केही गडबडी भयो। कृपया फेरि प्रयास गर्नुहोस्।',
  },
  zh: {
    signin_cancel: '已取消登录，您仍停留在当前页面。',
    signin_error: '无法完成登录，请重试。',
    checkout_cancel: '已取消结账，未产生任何费用。',
    checkout_paid: '付款已验证！您的账号现已解锁 Social Fluency。',
    checkout_pending: '正在向 Stripe 确认付款…',
    checkout_error: '无法验证付款状态，请刷新重试。',
    action_error: '操作失败，请重试。',
  },
  ko: {
    signin_cancel: '로그인이 취소되었습니다. 현재 페이지에 그대로 있습니다.',
    signin_error: '로그인을 완료할 수 없습니다. 다시 시도해 주세요.',
    checkout_cancel: '결제가 취소되었습니다. 요금은 청구되지 않았습니다.',
    checkout_paid: '결제가 확인되었습니다! 계정에 Social Fluency가 열렸습니다.',
    checkout_pending: 'Stripe에서 결제를 확인하고 있습니다…',
    checkout_error: '결제 상태를 확인할 수 없습니다. 새로고침해 주세요.',
    action_error: '문제가 발생했습니다. 다시 시도해 주세요.',
  },
}

const DEFAULT_ACCOUNT = {
  enabled: false,
  loading: false,
  busy: false,
  user: null,
  accountBadge: null,
  isAdmin: false,
  isBeta: false,
  openAccess: true,
  entitlements: [],
  socialFluencyStatus: 'free',
  applicationStatus: 'free',
  canStudySocial: true,
  canStudyApplication: true,
  offer: { courseId: 'social-fluency', amountJpy: 11800, currency: 'jpy', taxBehavior: 'exclusive', checkoutEnabled: false, sandbox: true },
  notice: '',
  clearNotice: () => {},
  modal: null,
  openSignInModal: () => {},
  closeSignInModal: () => {},
  refresh: async () => {},
  startTour: () => { window.location.hash = '#/home' },
  signInWithGoogle: async () => {},
  signInWithEmail: async () => ({ ok: false }),
  signUpWithEmail: async () => ({ ok: false }),
  requestPasswordReset: async () => ({ ok: false }),
  deleteAccount: async () => ({ ok: false }),
  signOut: async () => {},
  buySocialFluency: async () => {},
}

const AccountContext = createContext(DEFAULT_ACCOUNT)

export function useAccount() {
  return useContext(AccountContext)
}

async function apiFetch(path, body) {
  const res = await fetch(API + path, {
    method: body === undefined ? 'GET' : 'POST',
    credentials: 'same-origin',
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (res.status === 204) return null
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data?.error || `http_${res.status}`)
    err.status = res.status
    err.code = data?.error
    throw err
  }
  return data
}

function notifyOtherTabs() {
  try {
    window.localStorage.setItem(IDENTITY_SYNC_KEY, `${Date.now()}-${Math.random()}`)
  } catch { /* private mode */ }
}

export function getInitialAccountSnapshot() {
  if (!isProtectedMode()) return null

  const current = new URL(window.location.href)
  const signinFlag = current.searchParams.get('signin')
  const checkoutFlag = current.searchParams.get('checkout')
  let noticeKey = null
  if (signinFlag === 'cancel') noticeKey = 'signin_cancel'
  else if (signinFlag === 'error') noticeKey = 'signin_error'
  else if (checkoutFlag === 'cancel') noticeKey = 'checkout_cancel'
  else if (checkoutFlag === 'paid') noticeKey = 'checkout_paid'
  else if (checkoutFlag === 'pending') noticeKey = 'checkout_pending'
  else if (checkoutFlag === 'error') noticeKey = 'checkout_error'

  if (signinFlag || checkoutFlag) {
    clearBootCache()
    current.searchParams.delete('signin')
    current.searchParams.delete('checkout')
    window.history.replaceState(null, '', current.toString())
  }

  let storage = null
  try { storage = window.localStorage } catch { /* private mode */ }

  const cached = !signinFlag && !checkoutFlag ? readBootCache() : null
  const data = cached || {
    user: null,
    openAccess: true,
    entitlements: ['social-fluency', 'application'],
    socialFluencyStatus: 'free',
    applicationStatus: 'free',
    offer: DEFAULT_ACCOUNT.offer,
  }

  if (typeof document !== 'undefined') {
    const ents = Array.isArray(data.entitlements) ? data.entitlements : []
    const openAccess = data.openAccess !== false
    document.documentElement.dataset.articoSocialAccess =
      openAccess || (Boolean(data.user) && ents.includes('social-fluency')) ? 'open' : 'locked'
  }
  selectLearner(data.user?.id || null, storage)
  reloadLearnerState()

  return {
    data,
    noticeKey,
    signinFlag,
    fromCache: Boolean(cached),
    needsInitialFetch: true,
  }
}

export async function initializeAccount() {
  return getInitialAccountSnapshot()
}

export function AccountProvider({ initial, children }) {
  if (!initial) return children
  return <ConnectedAccountProvider initial={initial}>{children}</ConnectedAccountProvider>
}

function ConnectedAccountProvider({ initial, children }) {
  const { activeLanguage } = useLanguage()
  const [state, setState] = useState(initial.data)
  const [loading, setLoading] = useState(!initial.fromCache)
  const [noticeKey, setNoticeKey] = useState(initial.noticeKey)
  const [busy, setBusy] = useState(false)
  const [modal, setModal] = useState(null) // null | { returnTo, showTour }
  const userIdRef = useRef(initial.data.user?.id || null)
  const fromCacheRef = useRef(Boolean(initial.fromCache))
  const versionRef = useRef(0)

  const refresh = useCallback(async ({ isInitial = false } = {}) => {
    const seq = ++versionRef.current
    try {
      const next = await apiFetch('/me')
      if (versionRef.current !== seq) return next
      writeBootCache(next)
      const nextUid = next.user?.id || null
      if (isInitial && !fromCacheRef.current) {
        let storage = null
        try { storage = window.localStorage } catch { /* private mode */ }
        userIdRef.current = nextUid
        selectLearner(nextUid, storage)
        reloadLearnerState()
        if (initial.signinFlag === 'success') {
          if (next.user) notifyOtherTabs()
          else setNoticeKey('signin_error')
        }
        setState(next)
        setLoading(false)
        return next
      }
      if (nextUid !== userIdRef.current) {
        clearBootCache()
        // Account switched in another tab -> reload cleanly so per-account progress swaps safely
        window.location.reload()
        return next
      }
      setState(next)
      setLoading(false)
      return next
    } catch {
      if (isInitial) setLoading(false)
      return null
    }
  }, [initial.signinFlag])

  useEffect(() => {
    if (initial.needsInitialFetch || initial.fromCache) {
      void refresh({ isInitial: true }).then((fresh) => {
        try {
          if (fresh?.user?.id && window.localStorage) {
            void hydrateCloudProgress(fresh.user.id, window.localStorage)
              .then(() => reloadLearnerState())
              .catch(() => {})
          }
        } catch { /* private mode */ }
      })
    }
    const onStorage = (e) => {
      if (e.key === IDENTITY_SYNC_KEY) {
        clearBootCache()
        window.location.reload()
      }
    }
    const onVisible = () => {
      if (!document.hidden) void refresh()
    }
    window.addEventListener('storage', onStorage)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.removeEventListener('storage', onStorage)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [refresh])

  const openSignInModal = useCallback((returnTo, { showTour = false, initialIntent = 'signup' } = {}) => {
    setNoticeKey(null)
    setModal({
      returnTo: returnTo || window.location.hash || '#/home',
      showTour: Boolean(showTour),
      initialIntent: initialIntent === 'signin' ? 'signin' : 'signup',
    })
  }, [])

  const closeSignInModal = useCallback(() => {
    setModal(null)
  }, [])

  const startTour = useCallback(() => {
    setModal(null)
    window.location.hash = '#/home'
  }, [])

  const signInWithGoogle = useCallback(async (returnTo) => {
    if (busy) return
    setBusy(true)
    setNoticeKey(null)
    try {
      const target = returnTo || modal?.returnTo || window.location.hash || '#/home'
      const res = await apiFetch('/auth/google', { returnTo: target })
      clearBootCache()
      window.location.assign(res.url)
    } catch {
      setNoticeKey('signin_error')
      setBusy(false)
    }
  }, [busy, modal])

  const signInWithEmail = useCallback(async (email, password, returnTo) => {
    setBusy(true)
    setNoticeKey(null)
    try {
      await apiFetch('/auth/email-login', { email, password })
      clearBootCache()
      notifyOtherTabs()
      const target = returnTo || modal?.returnTo || window.location.hash || '#/home'
      setModal(null)
      if (target && target !== '#/landing') window.location.hash = target
      window.location.reload()
      return { ok: true }
    } catch (err) {
      setBusy(false)
      return { ok: false, code: err?.code || 'invalid_credentials' }
    }
  }, [modal])

  const signUpWithEmail = useCallback(async (email, password, name, returnTo) => {
    setBusy(true)
    setNoticeKey(null)
    try {
      const res = await apiFetch('/auth/email-signup', { email, password, name })
      if (res?.needsEmailConfirmation) {
        setBusy(false)
        return { ok: true, needsEmailConfirmation: true }
      }
      clearBootCache()
      notifyOtherTabs()
      const target = returnTo || modal?.returnTo || window.location.hash || '#/home'
      setModal(null)
      if (target && target !== '#/landing') window.location.hash = target
      window.location.reload()
      return { ok: true, needsEmailConfirmation: false }
    } catch (err) {
      setBusy(false)
      return { ok: false, code: err?.code || 'signup_failed' }
    }
  }, [modal])

  const requestPasswordReset = useCallback(async (email) => {
    setBusy(true)
    try {
      await apiFetch('/auth/password-reset', { email })
      setBusy(false)
      return { ok: true }
    } catch (err) {
      setBusy(false)
      return { ok: false, code: err?.code || 'invalid_email' }
    }
  }, [])

  const deleteAccount = useCallback(async () => {
    setBusy(true)
    try {
      await apiFetch('/account/delete', { confirm: 'DELETE' })
      clearBootCache()
      notifyOtherTabs()
      window.location.replace('/#/landing')
      return { ok: true }
    } catch (err) {
      setBusy(false)
      return { ok: false, code: err?.code || 'account_delete_failed' }
    }
  }, [])

  const signOut = useCallback(async () => {
    setBusy(true)
    clearBootCache()
    try {
      await apiFetch('/auth/logout', {})
    } catch { /* ignore */ }
    notifyOtherTabs()
    window.location.replace('/#/landing')
  }, [])

  const buySocialFluency = useCallback(async (returnTo) => {
    if (busy) return
    setBusy(true)
    setNoticeKey(null)
    try {
      const target = returnTo || window.location.hash || '#/lesson/02/study'
      const res = await apiFetch('/checkout/create', { courseId: 'social-fluency', returnTo: target })
      if (res?.status === 'checkout' && res.url) {
        clearBootCache()
        window.location.assign(res.url)
        return
      }
      await refresh()
      setBusy(false)
    } catch {
      setNoticeKey('action_error')
      setBusy(false)
    }
  }, [busy, refresh])

  const ents = Array.isArray(state.entitlements) ? state.entitlements : []
  const accountBadge = state.user?.badge || state.accountBadge || null
  const isAdmin = Boolean(state.user) && accountBadge === 'admin'
  const isBeta = Boolean(state.user) && accountBadge === 'beta'
  const openAccess = state.openAccess !== false
  const canStudySocial = openAccess || (Boolean(state.user) && (isAdmin || ents.includes('social-fluency')))
  const canStudyApplication = openAccess || (Boolean(state.user) && (isAdmin || ents.includes('application')))

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.articoSocialAccess = canStudySocial ? 'open' : 'locked'
    }
  }, [canStudySocial])

  const noticeMap = NOTICES[activeLanguage] ?? NOTICES.en

  const value = {
    enabled: true,
    loading,
    busy,
    user: state.user || null,
    accountBadge,
    isAdmin,
    isBeta,
    openAccess,
    entitlements: ents,
    socialFluencyStatus: state.socialFluencyStatus || (openAccess ? 'free' : 'signed_out'),
    applicationStatus: state.applicationStatus || (openAccess ? 'free' : 'signed_out'),
    canStudySocial,
    canStudyApplication,
    offer: state.offer || DEFAULT_ACCOUNT.offer,
    notice: noticeKey ? (noticeMap[noticeKey] || '') : '',
    clearNotice: () => setNoticeKey(null),
    modal,
    openSignInModal,
    closeSignInModal,
    refresh,
    startTour,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    requestPasswordReset,
    deleteAccount,
    signOut,
    buySocialFluency,
  }

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
}
