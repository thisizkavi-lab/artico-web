import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './Language'
import { useAccount } from './account/AccountContext'
import './course-access.css'

const MODAL_COPY = {
  en: {
    titleLanding: 'Start learning with artico',
    titleGate: 'Sign in to continue',
    subLanding: 'Sign in to sync your progress across devices, or take a guided tour first.',
    subGate: 'You will return right to the lesson you chose.',
    google: 'Continue with Google',
    emailBtn: 'Continue with email',
    emailHint: 'for invited learners',
    tour: 'Take a tour first',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    signInEmail: 'Sign in',
    back: 'Back to sign-in options',
    invalidCreds: 'Incorrect email or password. Invited learners can use the link sent to them first.',
    close: 'Close sign-in window',
  },
  ja: {
    titleLanding: 'artico で学び始める',
    titleGate: 'サインインして続ける',
    subLanding: '進捗を保存して学習を始めるか、まずはツアーで体験できます。',
    subGate: '選んだレッスンにそのまま戻ります。',
    google: 'Google で続ける',
    emailBtn: 'メールで続ける',
    emailHint: '招待された学習者向け',
    tour: 'まずはツアーを見る',
    emailLabel: 'メールアドレス',
    passwordLabel: 'パスワード',
    signInEmail: 'サインイン',
    back: '他のサインイン方法に戻る',
    invalidCreds: 'メールアドレスまたはパスワードが正しくありません。',
    close: '閉じる',
  },
  ne: {
    titleLanding: 'artico बाट सिक्न सुरु गर्नुहोस्',
    titleGate: 'जारी राख्न साइन इन गर्नुहोस्',
    subLanding: 'प्रगति सुरक्षित गर्न साइन इन गर्नुहोस्, वा पहिले टुर हेर्नुहोस्।',
    subGate: 'साइन इनपछि तपाईं यही पाठमा फर्कनुहुनेछ।',
    google: 'Google मार्फत जारी राख्नुहोस्',
    emailBtn: 'इमेल मार्फत जारी राख्नुहोस्',
    emailHint: 'निमन्त्रणा पाएका सिकारुका लागि',
    tour: 'पहिले टुर हेर्नुहोस्',
    emailLabel: 'इमेल',
    passwordLabel: 'पासवर्ड',
    signInEmail: 'साइन इन',
    back: 'साइन इन विकल्पमा फर्कनुहोस्',
    invalidCreds: 'इमेल वा पासवर्ड मिलेन।',
    close: 'बन्द गर्नुहोस्',
  },
  zh: {
    titleLanding: '开始使用 artico 学习',
    titleGate: '登录以继续',
    subLanding: '登录以跨设备同步进度，或先体验课程导览。',
    subGate: '登录后将直接返回您选择的课程。',
    google: '使用 Google 继续',
    emailBtn: '使用邮箱继续',
    emailHint: '受邀学员专用',
    tour: '先体验导览',
    emailLabel: '邮箱',
    passwordLabel: '密码',
    signInEmail: '登录',
    back: '返回其他登录方式',
    invalidCreds: '邮箱或密码不正确。',
    close: '关闭',
  },
  ko: {
    titleLanding: 'artico와 함께 학습 시작하기',
    titleGate: '계속하려면 로그인하세요',
    subLanding: '로그인하여 학습 진도를 저장하거나 먼저 둘러보기를 시작하세요.',
    subGate: '로그인 후 선택한 레슨으로 바로 돌아갑니다.',
    google: 'Google로 계속하기',
    emailBtn: '이메일로 계속하기',
    emailHint: '초대받은 학습자용',
    tour: '먼저 둘러보기',
    emailLabel: '이메일',
    passwordLabel: '비밀번호',
    signInEmail: '로그인',
    back: '로그인 옵션으로 돌아가기',
    invalidCreds: '이메일 또는 비밀번호가 올바르지 않습니다.',
    close: '닫기',
  },
}

export function GoogleLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" width="19" height="19">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.91c1.7-1.57 2.69-3.88 2.69-6.62Z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.81 5.96-2.18l-2.91-2.26c-.81.54-1.84.86-3.05.86a5.4 5.4 0 0 1-5.08-3.73H.91v2.33A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.92 10.69a5.41 5.41 0 0 1 0-3.38V4.98H.91a9 9 0 0 0 0 8.04Z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58A8.65 8.65 0 0 0 9 0 9 9 0 0 0 .91 4.98l3.01 2.33A5.4 5.4 0 0 1 9 3.58Z" />
    </svg>
  )
}

export default function SignInModal() {
  const { activeLanguage } = useLanguage()
  const copy = MODAL_COPY[activeLanguage] ?? MODAL_COPY.en
  const { modal, busy, notice, closeSignInModal, signInWithGoogle, signInWithEmail, startTour } = useAccount()
  const [emailMode, setEmailMode] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!modal) {
      setEmailMode(false)
      setEmail('')
      setPassword('')
      setError('')
      return
    }
    const onKey = (e) => {
      if (e.key === 'Escape') closeSignInModal()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [modal, closeSignInModal])

  if (!modal) return null

  async function submitEmail(e) {
    e.preventDefault()
    setError('')
    const res = await signInWithEmail(email.trim(), password, modal.returnTo)
    if (!res?.ok) setError(copy.invalidCreds)
  }

  return (
    <div
      className="ac-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSignInModal()
      }}
    >
      <div
        ref={dialogRef}
        className="ac-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ac-signin-title"
        lang={activeLanguage}
      >
        <button
          type="button"
          className="ac-modal-close"
          aria-label={copy.close}
          onClick={closeSignInModal}
        >
          ×
        </button>

        <p className="ac-modal-wordmark">
          artico<span className="artico-wordmark-dot" aria-hidden="true">.</span>
        </p>
        <h2 id="ac-signin-title" className="ac-modal-title">
          {modal.showTour ? copy.titleLanding : copy.titleGate}
        </h2>
        <p className="ac-modal-sub">
          {modal.showTour ? copy.subLanding : copy.subGate}
        </p>

        {!emailMode ? (
          <div className="ac-stack">
            <button
              type="button"
              className="ac-google"
              disabled={busy}
              onClick={() => signInWithGoogle(modal.returnTo)}
            >
              <GoogleLogo />
              <span>{copy.google}</span>
            </button>

            <button
              type="button"
              className="ac-secondary-btn"
              disabled={busy}
              onClick={() => {
                setError('')
                setEmailMode(true)
              }}
            >
              <span>{copy.emailBtn}</span>
              <small>({copy.emailHint})</small>
            </button>

            {modal.showTour && (
              <button
                type="button"
                className="ac-tour-btn"
                disabled={busy}
                onClick={startTour}
              >
                {copy.tour}
              </button>
            )}
          </div>
        ) : (
          <form className="ac-email-form" onSubmit={submitEmail}>
            <div className="ac-field">
              <label htmlFor="ac-email-input">{copy.emailLabel}</label>
              <input
                id="ac-email-input"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoFocus
              />
            </div>
            <div className="ac-field">
              <label htmlFor="ac-password-input">{copy.passwordLabel}</label>
              <input
                id="ac-password-input"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && <p className="ac-error" role="alert">{error}</p>}
            <button type="submit" className="ac-primary-btn" disabled={busy}>
              {copy.signInEmail}
            </button>
            <button
              type="button"
              className="ac-tour-btn"
              disabled={busy}
              onClick={() => {
                setError('')
                setEmailMode(false)
              }}
            >
              {copy.back}
            </button>
          </form>
        )}

        {notice && <p className="ac-notice" role="status">{notice}</p>}
      </div>
    </div>
  )
}
