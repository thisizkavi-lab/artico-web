import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLanguage } from './Language'
import { useAccount } from './account/AccountContext'
import Glyph from './Glyph'
import './course-access.css'

const MODAL_COPY = {
  en: {
    titleLanding: 'Start learning with artico',
    titleGate: 'Sign up to continue',
    titleSignIn: 'Welcome back',
    subLanding: 'All open courses are free. Sign in to save your progress across devices.',
    subGate: 'Sign in to save your progress and pick up right where you left off.',
    subSignIn: 'Sign in to save your progress and pick up where you left off.',
    google: 'Continue with Google',
    emailBtn: 'Continue with email',
    or: 'or',
    tour: 'Continue without signing in',
    tabSignUp: 'Create account',
    tabSignIn: 'Sign in',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    passwordHint: 'At least 8 characters',
    createAccount: 'Create account',
    signInEmail: 'Sign in',
    forgotLink: 'Forgot password?',
    resetTitle: 'Reset password',
    resetHint: 'Enter your email and we’ll send a reset link.',
    resetAction: 'Send reset link',
    resetSent: 'If an account exists for that email, a reset link is on the way.',
    confirmSent: 'Check your email to confirm your account, then sign in.',
    back: 'Back to options',
    backSignIn: 'Back to sign in',
    invalidCreds: 'Incorrect email or password. Please check and try again.',
    emailNotConfirmed: 'Please confirm your email address first, then sign in.',
    emailExists: 'An account with this email already exists. Try signing in instead.',
    weakPassword: 'Please choose a password of at least 8 characters.',
    invalidEmail: 'Please enter a valid email address.',
    signupFailed: 'Could not create your account right now. Please try again.',
    terms: 'Terms',
    privacy: 'Privacy',
    close: 'Close sign-in window',
  },
  ja: {
    titleLanding: 'artico で学び始める',
    titleGate: 'サインアップして続ける',
    titleSignIn: 'おかえりなさい',
    subLanding: '公開中のコースはすべて無料です。ログインすると進捗を保存できます。',
    subGate: 'ログインして進捗を保存しながら続けられます。',
    subSignIn: 'サインインして前回の続きから学習できます。',
    google: 'Google で続ける',
    emailBtn: 'メールで続ける',
    or: 'または',
    tour: 'ログインせずに続ける',
    tabSignUp: 'アカウント作成',
    tabSignIn: 'サインイン',
    emailLabel: 'メールアドレス',
    passwordLabel: 'パスワード',
    passwordHint: '8文字以上',
    createAccount: 'アカウントを作成',
    signInEmail: 'サインイン',
    forgotLink: 'パスワードをお忘れですか？',
    resetTitle: 'パスワードを再設定',
    resetHint: '登録メールアドレス宛に再設定リンクをお送りします。',
    resetAction: '再設定リンクを送る',
    resetSent: '該当するアカウントがある場合、再設定リンクを送信しました。',
    confirmSent: '確認メールを送信しました。メール内のリンクを開いてからサインインしてください。',
    back: '他の方法に戻る',
    backSignIn: 'サインインに戻る',
    invalidCreds: 'メールアドレスまたはパスワードが正しくありません。',
    emailNotConfirmed: '先に確認メールのリンクを開いてからサインインしてください。',
    emailExists: 'このメールアドレスはすでに登録されています。サインインをお試しください。',
    weakPassword: 'パスワードは8文字以上で入力してください。',
    invalidEmail: '有効なメールアドレスを入力してください。',
    signupFailed: '現在アカウントを作成できませんでした。少し時間をおいてお試しください。',
    terms: '利用規約',
    privacy: 'プライバシー',
    close: '閉じる',
  },
  ne: {
    titleLanding: 'artico बाट सिक्न सुरु गर्नुहोस्',
    titleGate: 'जारी राख्न साइन अप गर्नुहोस्',
    titleSignIn: 'फेरि स्वागत छ',
    subLanding: 'खुला भएका सबै पाठ्यक्रम निःशुल्क छन्। प्रगति सुरक्षित गर्न साइन इन गर्नुहोस्।',
    subGate: 'प्रगति सुरक्षित गर्न साइन इन गर्नुहोस्।',
    subSignIn: 'छाडेको ठाउँबाटै जारी राख्न साइन इन गर्नुहोस्।',
    google: 'Google मार्फत जारी राख्नुहोस्',
    emailBtn: 'इमेल मार्फत जारी राख्नुहोस्',
    or: 'वा',
    tour: 'साइन इन नगरी जारी राख्नुहोस्',
    tabSignUp: 'खाता खोल्नुहोस्',
    tabSignIn: 'साइन इन',
    emailLabel: 'इमेल',
    passwordLabel: 'पासवर्ड',
    passwordHint: 'कम्तीमा ८ अक्षर',
    createAccount: 'खाता खोल्नुहोस्',
    signInEmail: 'साइन इन गर्नुहोस्',
    forgotLink: 'पासवर्ड बिर्सनुभयो?',
    resetTitle: 'पासवर्ड रिसेट',
    resetHint: 'आफ्नो इमेल लेख्नुहोस्, हामी रिसेट लिङ्क पठाउनेछौं।',
    resetAction: 'रिसेट लिङ्क पठाउनुहोस्',
    resetSent: 'त्यो इमेलमा खाता छ भने, रिसेट लिङ्क पठाइएको छ।',
    confirmSent: 'खाता पुष्टि गर्न आफ्नो इमेल जाँच गर्नुहोस्, त्यसपछि साइन इन गर्नुहोस्।',
    back: 'विकल्पमा फर्कनुहोस्',
    backSignIn: 'साइन इनमा फर्कनुहोस्',
    invalidCreds: 'इमेल वा पासवर्ड मिलेन। कृपया फेरि जाँच गर्नुहोस्।',
    emailNotConfirmed: 'कृपया पहिले इमेल पुष्टि गर्नुहोस्, त्यसपछि साइन इन गर्नुहोस्।',
    emailExists: 'यो इमेलमा पहिले नै खाता छ। कृपया साइन इन गर्नुहोस्।',
    weakPassword: 'पासवर्ड कम्तीमा ८ अक्षरको हुनुपर्छ।',
    invalidEmail: 'कृपया सही इमेल ठेगाना लेख्नुहोस्।',
    signupFailed: 'अहिले खाता खोल्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
    terms: 'सर्तहरू',
    privacy: 'गोपनीयता',
    close: 'बन्द गर्नुहोस्',
  },
  zh: {
    titleLanding: '开始使用 artico 学习',
    titleGate: '注册以继续',
    titleSignIn: '欢迎回来',
    subLanding: '已开放课程全部免费。登录即可跨设备保存学习进度。',
    subGate: '登录即可保存进度并继续学习。',
    subSignIn: '登录以接着上次的进度继续学习。',
    google: '使用 Google 继续',
    emailBtn: '使用邮箱继续',
    or: '或',
    tour: '不登录直接浏览',
    tabSignUp: '创建账号',
    tabSignIn: '登录',
    emailLabel: '邮箱',
    passwordLabel: '密码',
    passwordHint: '至少 8 位字符',
    createAccount: '创建账号',
    signInEmail: '登录',
    forgotLink: '忘记密码？',
    resetTitle: '重置密码',
    resetHint: '输入您的邮箱，我们将发送密码重置链接。',
    resetAction: '发送重置链接',
    resetSent: '如果该邮箱已注册，重置链接已发送至您的收件箱。',
    confirmSent: '请前往邮箱点击确认链接，然后返回登录。',
    back: '返回其他方式',
    backSignIn: '返回登录',
    invalidCreds: '邮箱或密码不正确，请重试。',
    emailNotConfirmed: '请先在邮箱中确认账号后再登录。',
    emailExists: '该邮箱已注册，请直接登录。',
    weakPassword: '密码长度需至少 8 位字符。',
    invalidEmail: '请输入有效的邮箱地址。',
    signupFailed: '暂时无法创建账号，请稍后再试。',
    terms: '服务条款',
    privacy: '隐私政策',
    close: '关闭',
  },
  ko: {
    titleLanding: 'artico와 함께 학습 시작하기',
    titleGate: '가입하고 계속하기',
    titleSignIn: '다시 오신 것을 환영해요',
    subLanding: '공개된 모든 코스는 무료입니다. 로그인하면 학습 진도를 저장할 수 있어요.',
    subGate: '로그인하고 학습 진도를 저장하세요.',
    subSignIn: '로그인하고 이전 학습을 이어서 진행하세요.',
    google: 'Google로 계속하기',
    emailBtn: '이메일로 계속하기',
    or: '또는',
    tour: '로그인 없이 계속하기',
    tabSignUp: '계정 만들기',
    tabSignIn: '로그인',
    emailLabel: '이메일',
    passwordLabel: '비밀번호',
    passwordHint: '8자 이상',
    createAccount: '계정 만들기',
    signInEmail: '로그인',
    forgotLink: '비밀번호를 잊으셨나요?',
    resetTitle: '비밀번호 재설정',
    resetHint: '이메일을 입력하시면 재설정 링크를 보내드려요.',
    resetAction: '재설정 링크 보내기',
    resetSent: '해당 이메일로 가입된 계정이 있다면 재설정 링크가 발송되었습니다.',
    confirmSent: '이메일에서 인증 링크를 확인한 뒤 로그인해 주세요.',
    back: '다른 방법으로 돌아가기',
    backSignIn: '로그인으로 돌아가기',
    invalidCreds: '이메일 또는 비밀번호가 올바르지 않습니다.',
    emailNotConfirmed: '먼저 이메일 인증을 완료한 뒤 로그인해 주세요.',
    emailExists: '이미 가입된 이메일입니다. 로그인해 주세요.',
    weakPassword: '비밀번호는 8자 이상이어야 합니다.',
    invalidEmail: '유효한 이메일 주소를 입력해 주세요.',
    signupFailed: '지금은 계정을 만들 수 없습니다. 잠시 후 다시 시도해 주세요.',
    terms: '이용약관',
    privacy: '개인정보처리방침',
    close: '닫기',
  },
}

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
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
  const {
    modal,
    busy,
    notice,
    closeSignInModal,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    requestPasswordReset,
    startTour,
  } = useAccount()
  // 'options' | 'signup' | 'signin' | 'reset'
  const [step, setStep] = useState('options')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!modal) {
      setStep('options')
      setEmail('')
      setPassword('')
      setError('')
      setInfo('')
      return
    }
    const onKey = (e) => {
      if (e.key === 'Escape') closeSignInModal()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [modal, closeSignInModal])

  if (!modal) return null

  const activeTheme =
    (typeof document !== 'undefined' &&
      document.querySelector('.aw-app')?.getAttribute('data-theme')) ||
    'paper'

  const defaultEmailStep = modal.initialIntent === 'signin' ? 'signin' : 'signup'

  async function submitEmail(e) {
    e.preventDefault()
    setError('')
    setInfo('')
    const cleanEmail = email.trim()
    if (step === 'reset') {
      const res = await requestPasswordReset(cleanEmail)
      if (!res?.ok) {
        setError(copy.invalidEmail)
        return
      }
      setInfo(copy.resetSent)
      return
    }
    if (step === 'signup') {
      if (password.length < 8) {
        setError(copy.weakPassword)
        return
      }
      const res = await signUpWithEmail(cleanEmail, password, '', modal.returnTo)
      if (!res?.ok) {
        if (res?.code === 'email_already_registered') {
          setError(copy.emailExists)
          setStep('signin')
        } else if (res?.code === 'weak_password') {
          setError(copy.weakPassword)
        } else if (res?.code === 'invalid_email') {
          setError(copy.invalidEmail)
        } else {
          setError(copy.signupFailed)
        }
        return
      }
      if (res.needsEmailConfirmation) {
        setInfo(copy.confirmSent)
        setPassword('')
        setStep('signin')
      }
      return
    }
    const res = await signInWithEmail(cleanEmail, password, modal.returnTo)
    if (!res?.ok) {
      setError(res?.code === 'email_not_confirmed' ? copy.emailNotConfirmed : copy.invalidCreds)
    }
  }

  const portalHost =
    typeof document !== 'undefined'
      ? document.querySelector('.aw-app') ?? document.body
      : null

  const heading =
    step === 'reset'
      ? copy.resetTitle
      : modal.showTour
        ? copy.titleLanding
        : modal.initialIntent === 'signin'
          ? copy.titleSignIn
          : copy.titleGate

  const subtitle =
    step === 'reset'
      ? copy.resetHint
      : modal.showTour
        ? copy.subLanding
        : modal.initialIntent === 'signin'
          ? copy.subSignIn
          : copy.subGate

  const modalNode = (
    <div
      className="ac-modal-backdrop"
      data-theme={activeTheme}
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
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </button>

        <div className="ac-modal-head">
          <p className="ac-modal-wordmark">
            artico<span className="artico-wordmark-dot" aria-hidden="true">.</span>
          </p>
          <h2 id="ac-signin-title" className="ac-modal-title">
            {heading}
          </h2>
          <p className="ac-modal-sub">{subtitle}</p>
        </div>

        {step === 'options' ? (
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
              className="ac-email-btn"
              disabled={busy}
              onClick={() => {
                setError('')
                setInfo('')
                setStep(defaultEmailStep)
              }}
            >
              <MailIcon />
              <span>{copy.emailBtn}</span>
            </button>

            {modal.showTour && (
              <>
                <div className="ac-or-divider" aria-hidden="true">
                  <span>{copy.or}</span>
                </div>
                <button
                  type="button"
                  className="ac-tour-btn"
                  disabled={busy}
                  onClick={startTour}
                >
                  {copy.tour}
                </button>
              </>
            )}
          </div>
        ) : (
          <form className="ac-email-form" onSubmit={submitEmail}>
            {step !== 'reset' && (
              <div className="ac-auth-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={step === 'signup'}
                  className={step === 'signup' ? 'is-active' : ''}
                  onClick={() => {
                    setError('')
                    setInfo('')
                    setStep('signup')
                  }}
                >
                  {copy.tabSignUp}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={step === 'signin'}
                  className={step === 'signin' ? 'is-active' : ''}
                  onClick={() => {
                    setError('')
                    setInfo('')
                    setStep('signin')
                  }}
                >
                  {copy.tabSignIn}
                </button>
              </div>
            )}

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

            {step !== 'reset' && (
              <div className="ac-field">
                <div className="ac-field-row">
                  <label htmlFor="ac-password-input">{copy.passwordLabel}</label>
                  {step === 'signin' && (
                    <button
                      type="button"
                      className="ac-text-link"
                      onClick={() => {
                        setError('')
                        setInfo('')
                        setStep('reset')
                      }}
                    >
                      {copy.forgotLink}
                    </button>
                  )}
                </div>
                <input
                  id="ac-password-input"
                  type="password"
                  autoComplete={step === 'signup' ? 'new-password' : 'current-password'}
                  minLength={step === 'signup' ? 8 : undefined}
                  placeholder={step === 'signup' ? copy.passwordHint : undefined}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            )}

            {error && <p className="ac-error" role="alert">{error}</p>}
            {info && <p className="ac-success-box" role="status">{info}</p>}

            <button type="submit" className="ac-primary-btn" disabled={busy}>
              {step === 'reset'
                ? copy.resetAction
                : step === 'signup'
                  ? copy.createAccount
                  : copy.signInEmail}
            </button>

            <button
              type="button"
              className="ac-tour-btn"
              disabled={busy}
              onClick={() => {
                setError('')
                setInfo('')
                setStep(step === 'reset' ? 'signin' : 'options')
              }}
            >
              <Glyph name="back" size={15} />
              <span>{step === 'reset' ? copy.backSignIn : copy.back}</span>
            </button>
          </form>
        )}

        {notice && <p className="ac-notice" role="status">{notice}</p>}

        <p className="ac-legal-note">
          <a href="#/terms" onClick={closeSignInModal}>{copy.terms}</a>
          <span aria-hidden="true">·</span>
          <a href="#/privacy" onClick={closeSignInModal}>{copy.privacy}</a>
        </p>
      </div>
    </div>
  )

  return portalHost ? createPortal(modalNode, portalHost) : modalNode
}
