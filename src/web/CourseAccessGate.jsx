import { useLanguage } from './Language'
import { useAccount } from './account/AccountContext'
import { GoogleLogo } from './SignInModal'
import './course-access.css'

const GATE_COPY = {
  en: {
    locked: 'Locked lesson',
    signInPrompt: 'Sign in to check your access. You will stay on this exact lesson and return here right after signing in.',
    signInGoogle: 'Continue with Google',
    signInEmail: 'Continue with email (for invited learners)',
    socialOfferTitle: 'Unlock Social Fluency',
    socialOfferBody: 'One-time purchase unlocks all 145 Social Fluency chapters, studio audio, interactive scenes, and all 78 Vocabulary lessons. Application Layer courses are separate.',
    taxNote: 'one-time · tax exclusive',
    sandboxNote: 'Stripe Sandbox test mode — no real charge.',
    buySocial: 'Buy Social Fluency',
    checkoutSetupPending: 'Sandbox checkout is ready once the test secret key is active in Supabase Secrets.',
    appSeparateTitle: 'Separate course · Application Layer',
    appSeparateBody: 'Application Layer courses (Reading, IELTS, TOEIC, Writing, Jobs, Presentations, Academic, Ideas, and The Other Half) are separate from Social Fluency. Purchasing Social Fluency does not unlock Application Layer.',
    appAlreadyOwnSocial: 'Your Social Fluency access is active — Application Layer is separate and available to approved beta testers.',
    backOutline: 'Back to course outline',
    tryFreeChapter: 'Open free Chapter 01 (Greetings)',
    tryFreeLesson: 'Open free Lesson 01',
    refreshStatus: 'Refresh access status',
  },
  ja: {
    locked: 'ロックされたレッスン',
    signInPrompt: 'アクセス権限を確認するにはサインインしてください。サインイン後、このレッスンにそのまま戻ります。',
    signInGoogle: 'Google で続ける',
    signInEmail: 'メールで続ける（招待された学習者向け）',
    socialOfferTitle: '日常会話コース（Social Fluency）を解放',
    socialOfferBody: '買い切りで全145章・スタジオ音声・全78語彙レッスンが解放されます。実践コース（Application）は別コースです。',
    taxNote: '買い切り・税別',
    sandboxNote: 'Stripe Sandbox テストモード（実際の課金は発生しません）。',
    buySocial: 'Social Fluency を購入',
    checkoutSetupPending: 'Sandbox テスト決済はシークレットキー設定後に有効になります。',
    appSeparateTitle: '別コース · Application Layer',
    appSeparateBody: 'Application Layer（リーディング、IELTS、TOEIC、ライティング、仕事、プレゼン、学術、アイデアなど）は Social Fluency とは別コースです。Social Fluency の購入では解放されません。',
    appAlreadyOwnSocial: 'Social Fluency は利用可能ですが、Application Layer は別コースです。',
    backOutline: 'コース概要に戻る',
    tryFreeChapter: '無料の第1章（Greetings）を開く',
    tryFreeLesson: '無料のレッスン1を開く',
    refreshStatus: 'アクセス状態を再確認',
  },
  ne: {
    locked: 'बन्द पाठ',
    signInPrompt: 'पहुँच जाँच्न साइन इन गर्नुहोस्। साइन इनपछि तपाईं यही पाठमा फर्कनुहुनेछ।',
    signInGoogle: 'Google मार्फत जारी राख्नुहोस्',
    signInEmail: 'इमेल मार्फत जारी राख्नुहोस् (निमन्त्रणा पाएका लागि)',
    socialOfferTitle: 'Social Fluency खोल्नुहोस्',
    socialOfferBody: 'एकपटकको भुक्तानीले सबै १४५ अध्याय र ७८ शब्दभण्डार पाठ खुल्छन्। Application Layer अलग पाठ्यक्रम हो।',
    taxNote: 'एकपटक · कर बाहेक',
    sandboxNote: 'Stripe Sandbox परीक्षण मोड — वास्तविक रकम काटिँदैन।',
    buySocial: 'Social Fluency किन्नुहोस्',
    checkoutSetupPending: 'Sandbox परीक्षण भुक्तानी कुञ्जी सेट भएपछि सक्रिय हुनेछ।',
    appSeparateTitle: 'अलग पाठ्यक्रम · Application Layer',
    appSeparateBody: 'Application Layer का पाठ्यक्रमहरू Social Fluency भन्दा अलग छन्। Social Fluency किन्दा Application Layer खुल्दैन।',
    appAlreadyOwnSocial: 'तपाईंको Social Fluency सक्रिय छ — Application Layer अलग पाठ्यक्रम हो।',
    backOutline: 'पाठ्यक्रम सूचीमा फर्कनुहोस्',
    tryFreeChapter: 'निःशुल्क अध्याय ०१ खोल्नुहोस्',
    tryFreeLesson: 'निःशुल्क पाठ ०१ खोल्नुहोस्',
    refreshStatus: 'पहुँच पुन: जाँच्नुहोस्',
  },
  zh: {
    locked: '已锁定课程',
    signInPrompt: '请登录以检查您的课程权限，登录后将直接返回本课。',
    signInGoogle: '使用 Google 继续',
    signInEmail: '使用邮箱继续（受邀学员）',
    socialOfferTitle: '解锁 Social Fluency',
    socialOfferBody: '一次性购买即可解锁全部 145 章日常对话与 78 节词汇课。Application Layer 为独立课程。',
    taxNote: '一次性购买 · 不含税',
    sandboxNote: 'Stripe Sandbox 测试模式 — 不会产生真实扣款。',
    buySocial: '购买 Social Fluency',
    checkoutSetupPending: '配置 Sandbox 密钥后即可启用测试结账。',
    appSeparateTitle: '独立课程 · Application Layer',
    appSeparateBody: 'Application Layer（阅读、IELTS、TOEIC、写作、求职、演讲等）与 Social Fluency 分开提供，购买 Social Fluency 不会解锁本模块。',
    appAlreadyOwnSocial: '您已拥有 Social Fluency，Application Layer 为独立课程。',
    backOutline: '返回课程大纲',
    tryFreeChapter: '打开免费第 01 章（Greetings）',
    tryFreeLesson: '打开免费第 01 课',
    refreshStatus: '刷新权限状态',
  },
  ko: {
    locked: '잠긴 레슨',
    signInPrompt: '이용 권한을 확인하려면 로그인하세요. 로그인 후 이 레슨으로 바로 돌아옵니다.',
    signInGoogle: 'Google로 계속하기',
    signInEmail: '이메일로 계속하기 (초대받은 학습자용)',
    socialOfferTitle: 'Social Fluency 잠금 해제',
    socialOfferBody: '일회성 결제로 145개 챕터 전체와 78개 어휘 레슨이 열립니다. Application Layer는 별도 과정입니다.',
    taxNote: '일회성 · 세금 별도',
    sandboxNote: 'Stripe Sandbox 테스트 모드 — 실제 결제는 이루어지지 않습니다.',
    buySocial: 'Social Fluency 구매',
    checkoutSetupPending: 'Sandbox 테스트 키 설정 후 결제가 활성화됩니다.',
    appSeparateTitle: '별도 과정 · Application Layer',
    appSeparateBody: 'Application Layer 과정은 Social Fluency와 별도입니다. Social Fluency를 구매해도 Application Layer는 열리지 않습니다.',
    appAlreadyOwnSocial: 'Social Fluency 권한은 활성화되어 있습니다. Application Layer는 별도 과정입니다.',
    backOutline: '코스 개요로 돌아가기',
    tryFreeChapter: '무료 챕터 01 열기',
    tryFreeLesson: '무료 레슨 01 열기',
    refreshStatus: '권한 상태 새로고침',
  },
}

export function CourseLock({ label }) {
  return (
    <svg
      className="ac-lock"
      viewBox="0 0 24 24"
      role="img"
      aria-label={label || 'Locked'}
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2" />
      <rect x="4.5" y="10" width="15" height="11" rx="3" />
    </svg>
  )
}

export default function CourseAccessGate({
  courseId = 'social-fluency',
  eyebrow,
  title,
  returnTo,
  outlineHref = '#/courses?social',
  freeHref = '#/lesson/01/study',
}) {
  const { activeLanguage } = useLanguage()
  const copy = GATE_COPY[activeLanguage] ?? GATE_COPY.en
  const {
    user,
    busy,
    notice,
    canStudySocial,
    offer,
    openSignInModal,
    signInWithGoogle,
    buySocialFluency,
    refresh,
  } = useAccount()

  const target = returnTo || (typeof window !== 'undefined' ? window.location.hash : '#/lesson/02/study')
  const amount = offer?.amountJpy || 11800
  const formattedPrice = new Intl.NumberFormat(activeLanguage || 'en', {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  }).format(amount)

  const isSocial = courseId === 'social-fluency'

  return (
    <section className="aw-page ac-lesson" lang={activeLanguage}>
      <header className="aw-heading">
        <p className="aw-eyebrow">
          <CourseLock label={copy.locked} /> {eyebrow || (isSocial ? 'Social Fluency' : 'Application Layer')}
        </p>
        <h1>{title}</h1>
      </header>

      <div className="ac-gate-card">
        <span className="ac-gate-badge">
          <CourseLock label={copy.locked} /> {copy.locked}
        </span>

        {!user ? (
          <>
            <p>{copy.signInPrompt}</p>
            <div className="ac-stack">
              <button
                type="button"
                className="ac-google"
                disabled={busy}
                onClick={() => signInWithGoogle(target)}
              >
                <GoogleLogo />
                <span>{copy.signInGoogle}</span>
              </button>
              <button
                type="button"
                className="ac-secondary-btn"
                disabled={busy}
                onClick={() => openSignInModal(target, { showTour: false })}
              >
                {copy.signInEmail}
              </button>
            </div>
          </>
        ) : isSocial ? (
          <>
            <h2>{copy.socialOfferTitle}</h2>
            <p>{copy.socialOfferBody}</p>
            <div className="ac-gate-price">
              <strong>{formattedPrice}</strong>
              <span>({copy.taxNote})</span>
            </div>
            {offer?.sandbox && <p className="ac-sandbox">{copy.sandboxNote}</p>}
            <div className="ac-gate-actions">
              {offer?.checkoutEnabled ? (
                <button
                  type="button"
                  className="ac-primary-btn"
                  disabled={busy}
                  onClick={() => buySocialFluency(target)}
                >
                  {copy.buySocial} · {formattedPrice}
                </button>
              ) : (
                <p className="ac-notice" role="status">{copy.checkoutSetupPending}</p>
              )}
              <button
                type="button"
                className="ac-secondary-btn"
                style={{ width: 'auto' }}
                disabled={busy}
                onClick={() => refresh()}
              >
                {copy.refreshStatus}
              </button>
            </div>
          </>
        ) : (
          <>
            <h2>{copy.appSeparateTitle}</h2>
            <p>{copy.appSeparateBody}</p>
            {canStudySocial && <p className="ac-notice" role="status">{copy.appAlreadyOwnSocial}</p>}
          </>
        )}

        {notice && <p className="ac-notice" role="status">{notice}</p>}
      </div>

      <div className="ac-gate-actions" style={{ marginTop: 18 }}>
        <a className="ac-back-to-course" href={outlineHref}>← {copy.backOutline}</a>
        {freeHref && (
          <a className="ac-back-to-course" href={freeHref}>
            {isSocial ? copy.tryFreeChapter : copy.tryFreeLesson} →
          </a>
        )}
      </div>
    </section>
  )
}
