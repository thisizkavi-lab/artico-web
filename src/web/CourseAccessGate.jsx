import { useLanguage } from './Language'
import { useAccount } from './account/AccountContext'
import { GoogleLogo } from './SignInModal'
import './course-access.css'

const GATE_COPY = {
  en: {
    locked: 'Locked lesson',
    signInPrompt: 'Sign in to check your access. You’ll return right to this lesson afterward.',
    signInGoogle: 'Continue with Google',
    signInEmail: 'Continue with email',
    signInEmailHint: 'invited learners',
    socialOfferTitle: 'Unlock Social Fluency',
    socialOfferBody: 'One-time access to all 145 Social Fluency chapters, studio audio, animated scenes, and 78 Vocabulary lessons.',
    socialSeparateNote: 'Application Layer courses are separate.',
    taxNote: 'one-time · tax exclusive',
    sandboxNote: 'Test mode — no real charge',
    buySocial: 'Buy Social Fluency',
    checkoutSetupPending: 'Sandbox checkout is ready once the test secret key is active in Supabase Secrets.',
    appSeparateTitle: 'Separate course · Application Layer',
    appSeparateBody: 'Reading, IELTS, TOEIC, Writing, Jobs, Presentations, Academic, Ideas, and The Other Half are separate from Social Fluency. Purchasing Social Fluency does not unlock Application Layer.',
    appAlreadyOwnSocial: 'Your Social Fluency access is active — Application Layer is available separately.',
    backOutline: 'Course outline',
    tryFreeChapter: 'Try Chapter 01 free',
    tryFreeLesson: 'Open free Lesson 01',
    refreshStatus: 'Refresh access status',
  },
  ja: {
    locked: 'ロックされたレッスン',
    signInPrompt: 'アクセス権限を確認するにはサインインしてください。完了後、このレッスンに戻ります。',
    signInGoogle: 'Google で続ける',
    signInEmail: 'メールで続ける',
    signInEmailHint: '招待された学習者向け',
    socialOfferTitle: 'Social Fluency を解放',
    socialOfferBody: '買い切りで全145章・スタジオ音声・アニメーション・全78語彙レッスンが利用できます。',
    socialSeparateNote: '実践コース（Application Layer）は別コースです。',
    taxNote: '買い切り・税別',
    sandboxNote: 'テストモード（実際の課金は発生しません）',
    buySocial: 'Social Fluency を購入',
    checkoutSetupPending: 'Sandbox テスト決済はシークレットキー設定後に有効になります。',
    appSeparateTitle: '別コース · Application Layer',
    appSeparateBody: 'リーディング、IELTS、TOEIC、ライティング、仕事、プレゼン、学術、アイデアなどは Social Fluency とは別コースです。Social Fluency の購入では解放されません。',
    appAlreadyOwnSocial: 'Social Fluency は利用可能ですが、Application Layer は別コースです。',
    backOutline: 'コース概要',
    tryFreeChapter: '第1章を無料で試す',
    tryFreeLesson: '無料レッスン1を開く',
    refreshStatus: 'アクセス状態を再確認',
  },
  ne: {
    locked: 'बन्द पाठ',
    signInPrompt: 'पहुँच जाँच्न साइन इन गर्नुहोस्। साइन इनपछि तपाईं यही पाठमा फर्कनुहुनेछ।',
    signInGoogle: 'Google मार्फत जारी राख्नुहोस्',
    signInEmail: 'इमेल मार्फत जारी राख्नुहोस्',
    signInEmailHint: 'निमन्त्रणा पाएका लागि',
    socialOfferTitle: 'Social Fluency खोल्नुहोस्',
    socialOfferBody: 'एकपटकको भुक्तानीले सबै १४५ अध्याय र ७८ शब्दभण्डार पाठ खुल्छन्।',
    socialSeparateNote: 'Application Layer अलग पाठ्यक्रम हो।',
    taxNote: 'एकपटक · कर बाहेक',
    sandboxNote: 'परीक्षण मोड — वास्तविक रकम काटिँदैन',
    buySocial: 'Social Fluency किन्नुहोस्',
    checkoutSetupPending: 'Sandbox परीक्षण भुक्तानी कुञ्जी सेट भएपछि सक्रिय हुनेछ।',
    appSeparateTitle: 'अलग पाठ्यक्रम · Application Layer',
    appSeparateBody: 'Application Layer का पाठ्यक्रमहरू Social Fluency भन्दा अलग छन्। Social Fluency किन्दा Application Layer खुल्दैन।',
    appAlreadyOwnSocial: 'तपाईंको Social Fluency सक्रिय छ — Application Layer अलग पाठ्यक्रम हो।',
    backOutline: 'पाठ्यक्रम सूची',
    tryFreeChapter: 'निःशुल्क अध्याय ०१ हेर्नुहोस्',
    tryFreeLesson: 'निःशुल्क पाठ ०१ खोल्नुहोस्',
    refreshStatus: 'पहुँच पुन: जाँच्नुहोस्',
  },
  zh: {
    locked: '已锁定课程',
    signInPrompt: '请登录以检查您的课程权限，登录后将直接返回本课。',
    signInGoogle: '使用 Google 继续',
    signInEmail: '使用邮箱继续',
    signInEmailHint: '受邀学员',
    socialOfferTitle: '解锁 Social Fluency',
    socialOfferBody: '一次性购买即可解锁全部 145 章日常对话、工作室音频与 78 节词汇课。',
    socialSeparateNote: 'Application Layer 为独立课程。',
    taxNote: '一次性购买 · 不含税',
    sandboxNote: '测试模式 — 不会产生真实扣款',
    buySocial: '购买 Social Fluency',
    checkoutSetupPending: '配置 Sandbox 密钥后即可启用测试结账。',
    appSeparateTitle: '独立课程 · Application Layer',
    appSeparateBody: '阅读、IELTS、TOEIC、写作、求职、演讲等属于 Application Layer，与 Social Fluency 分开提供，购买 Social Fluency 不会解锁本模块。',
    appAlreadyOwnSocial: '您已拥有 Social Fluency，Application Layer 为独立课程。',
    backOutline: '课程大纲',
    tryFreeChapter: '免费试看第 01 章',
    tryFreeLesson: '打开免费第 01 课',
    refreshStatus: '刷新权限状态',
  },
  ko: {
    locked: '잠긴 레슨',
    signInPrompt: '이용 권한을 확인하려면 로그인하세요. 로그인 후 이 레슨으로 바로 돌아옵니다.',
    signInGoogle: 'Google로 계속하기',
    signInEmail: '이메일로 계속하기',
    signInEmailHint: '초대받은 학습자',
    socialOfferTitle: 'Social Fluency 잠금 해제',
    socialOfferBody: '일회성 결제로 145개 챕터 전체와 스튜디오 음성, 78개 어휘 레슨이 열립니다.',
    socialSeparateNote: 'Application Layer는 별도 과정입니다.',
    taxNote: '일회성 · 세금 별도',
    sandboxNote: '테스트 모드 — 실제 결제 없음',
    buySocial: 'Social Fluency 구매',
    checkoutSetupPending: 'Sandbox 테스트 키 설정 후 결제가 활성화됩니다.',
    appSeparateTitle: '별도 과정 · Application Layer',
    appSeparateBody: 'Application Layer 과정은 Social Fluency와 별도입니다. Social Fluency를 구매해도 Application Layer는 열리지 않습니다.',
    appAlreadyOwnSocial: 'Social Fluency 권한은 활성화되어 있습니다. Application Layer는 별도 과정입니다.',
    backOutline: '코스 개요',
    tryFreeChapter: '챕터 01 무료 체험',
    tryFreeLesson: '무료 레슨 01 열기',
    refreshStatus: '권한 상태 새로고침',
  },
}

export function CourseLock({ label, size = 16 }) {
  return (
    <svg
      className="ac-lock"
      viewBox="0 0 24 24"
      role="img"
      aria-label={label || 'Locked'}
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 10V7a5 5 0 0 1 10 0v3M12 14.5v2" />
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
    <section className="ac-gate-stage" lang={activeLanguage} aria-label={title || copy.locked}>
      <div className="ac-gate-wrap">
        <div className="ac-gate-sheet">
          <header className="ac-gate-head">
            <div className="ac-gate-emblem" aria-hidden="true">
              <CourseLock label={copy.locked} size={18} />
            </div>
            <p className="ac-gate-eyebrow">
              {eyebrow || (isSocial ? 'Social Fluency' : 'Application Layer')}
            </p>
            <h1 className="ac-gate-title">{title}</h1>
          </header>

          <hr className="ac-gate-divider" />

          <div className="ac-gate-body">
            {!user ? (
              <>
                <p className="ac-gate-copy">{copy.signInPrompt}</p>
                <div className="ac-gate-btn-stack">
                  <button
                    type="button"
                    className="ac-google ac-gate-btn"
                    disabled={busy}
                    onClick={() => signInWithGoogle(target)}
                  >
                    <GoogleLogo />
                    <span>{copy.signInGoogle}</span>
                  </button>
                  <button
                    type="button"
                    className="ac-gate-ghost-btn"
                    disabled={busy}
                    onClick={() => openSignInModal(target, { showTour: false })}
                  >
                    <span>{copy.signInEmail}</span>
                    <small>{copy.signInEmailHint}</small>
                  </button>
                </div>
              </>
            ) : isSocial ? (
              <>
                <h2 className="ac-gate-subhead">{copy.socialOfferTitle}</h2>
                <p className="ac-gate-copy">
                  {copy.socialOfferBody} {copy.socialSeparateNote}
                </p>
                <div className="ac-gate-offer-box">
                  <div className="ac-gate-price">
                    <strong>{formattedPrice}</strong>
                    <span>{copy.taxNote}</span>
                  </div>
                  {offer?.sandbox && <p className="ac-sandbox">{copy.sandboxNote}</p>}
                </div>
                <div className="ac-gate-btn-stack">
                  {offer?.checkoutEnabled ? (
                    <button
                      type="button"
                      className="ac-primary-btn ac-gate-btn"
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
                    className="ac-gate-text-btn"
                    disabled={busy}
                    onClick={() => refresh()}
                  >
                    {copy.refreshStatus}
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 className="ac-gate-subhead">{copy.appSeparateTitle}</h2>
                <p className="ac-gate-copy">{copy.appSeparateBody}</p>
                {canStudySocial && (
                  <p className="ac-notice" role="status">{copy.appAlreadyOwnSocial}</p>
                )}
              </>
            )}

            {notice && <p className="ac-notice" role="status">{notice}</p>}
          </div>
        </div>

        <nav className="ac-gate-footer" aria-label={copy.backOutline}>
          <a className="ac-gate-foot-muted" href={outlineHref}>
            <span aria-hidden="true">←</span>
            <span>{copy.backOutline}</span>
          </a>
          {freeHref && (
            <a className="ac-gate-foot-accent" href={freeHref}>
              <span>{isSocial ? copy.tryFreeChapter : copy.tryFreeLesson}</span>
              <span aria-hidden="true">→</span>
            </a>
          )}
        </nav>
      </div>
    </section>
  )
}
