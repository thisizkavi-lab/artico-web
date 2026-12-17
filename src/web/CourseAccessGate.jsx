import { useLanguage } from './Language'
import { useAccount } from './account/AccountContext'
import PathArtwork from './PathArtwork'
import './course-access.css'

const GATE_COPY = {
  en: {
    locked: 'Locked lesson',
    signInPrompt: 'Create an account or sign in to continue. You’ll return right to this lesson afterward.',
    signUpContinue: 'Sign up to continue',
    socialVisionTitle: 'Speak comfortably in everyday life.',
    socialVisionBody:
      'From first hellos and small talk to asking for help, sharing opinions, and handling awkward moments — guided step by step from listening to speaking out loud.',
    socialPoints: [
      '145 everyday chapters — greetings, work, friendships, and nuance',
      'Studio voices, animated scenes, shadowing, and scene rehearsal',
      '78 Everyday Vocabulary topics included',
    ],
    courseName: 'Social Fluency',
    oneTimeNote: 'One-time · tax exclusive',
    buySocial: 'Get Social Fluency',
    checkoutUnavailable: 'Checkout is temporarily unavailable. Please try again shortly.',
    appTitle: 'Application Layer',
    appBody:
      'Prepare for exams, interviews, reading, and writing with structured guidance built for real-world English. This course is available separately.',
    backOutline: 'Course outline',
    tryFreeChapter: 'Try Chapter 01 free',
    tryFreeLesson: 'Open free Lesson 01',
  },
  ja: {
    locked: 'ロックされたレッスン',
    signInPrompt: 'アカウントを作成またはサインインして続けましょう。完了後、このレッスンに戻ります。',
    signUpContinue: 'サインアップして続ける',
    socialVisionTitle: '毎日の会話を、自分の言葉で自然に。',
    socialVisionBody:
      '最初の挨拶や雑談から、助けを求めること、意見を伝えること、気まずい場面の切り返しまで。聞いて、声に出して、実際の会話につなげるステップ設計です。',
    socialPoints: [
      '全145章の日常シーン — 挨拶・職場・友人関係・ニュアンスまで',
      'スタジオ音声・アニメーション場面・シャドーイング・掛け合いリハーサル',
      'テーマ別語彙78レッスンを含む',
    ],
    courseName: 'Social Fluency',
    oneTimeNote: '買い切り · 税別',
    buySocial: 'Social Fluency をはじめる',
    checkoutUnavailable: '現在お支払いページを開けません。少し時間をおいてお試しください。',
    appTitle: '実践コース（Application Layer）',
    appBody:
      '試験対策や面接、読解・ライティングなど目的に合わせて深く学ぶコースです。こちらは個別にご案内しています。',
    backOutline: 'コース概要',
    tryFreeChapter: '第1章を無料で試す',
    tryFreeLesson: '無料レッスン1を開く',
  },
  ne: {
    locked: 'बन्द पाठ',
    signInPrompt: 'जारी राख्न खाता खोल्नुहोस् वा साइन इन गर्नुहोस्। त्यसपछि तपाईं यही पाठमा फर्कनुहुनेछ।',
    signUpContinue: 'जारी राख्न साइन अप गर्नुहोस्',
    socialVisionTitle: 'दैनिक कुराकानीमा ढुक्क भएर बोल्नुहोस्।',
    socialVisionBody:
      'पहिलो हाई हेल्लो र सामान्य गफगाफदेखि मद्दत माग्ने, आफ्नो विचार राख्ने र असहज पल सम्हाल्नेसम्म — सुन्दै र बोल्दै चरणबद्ध मार्गदर्शनसहित।',
    socialPoints: [
      '१४५ दैनिक अध्याय — हाई हेल्लो, काम, मित्रता र व्यवहारिक सूक्ष्मता',
      'स्टुडियो आवाज, एनिमेटेड दृश्य, स्याडोइङ र दृश्य रिहर्सल',
      '७८ दैनिक शब्दभण्डार विषयहरू समेत',
    ],
    courseName: 'Social Fluency',
    oneTimeNote: 'एकपटक · कर बाहेक',
    buySocial: 'Social Fluency लिनुहोस्',
    checkoutUnavailable: 'अहिले भुक्तानी सुरु गर्न सकिएन। कृपया केही बेरमा फेरि प्रयास गर्नुहोस्।',
    appTitle: 'Application Layer',
    appBody:
      'परीक्षा, अन्तर्वार्ता, पठन र लेखनका लागि तयार गरिएको व्यावहारिक पाठ्यक्रम हो। यो अलग रूपमा उपलब्ध छ।',
    backOutline: 'पाठ्यक्रम सूची',
    tryFreeChapter: 'निःशुल्क अध्याय ०१ हेर्नुहोस्',
    tryFreeLesson: 'निःशुल्क पाठ ०१ खोल्नुहोस्',
  },
  zh: {
    locked: '已锁定课程',
    signInPrompt: '注册或登录以继续学习，完成后将直接返回本课。',
    signUpContinue: '注册以继续',
    socialVisionTitle: '在日常对话里，从容说出你想说的话。',
    socialVisionBody:
      '从随口问候、轻松寒暄，到开口求助、表达看法与化解尴尬——从听到跟读再到场景对练，一步步带你自然开口。',
    socialPoints: [
      '145 节日常情景课——涵盖寒暄、职场、朋友相处与语气分寸',
      '录音室原声、动画场景、跟读练习与角色排练室',
      '包含 78 节日常主题词汇课',
    ],
    courseName: 'Social Fluency',
    oneTimeNote: '一次性购买 · 不含税',
    buySocial: '获取 Social Fluency',
    checkoutUnavailable: '结账暂时不可用，请稍后再试。',
    appTitle: '实际应用（Application Layer）',
    appBody:
      '面向考试、面试、阅读与写作的进阶实战课程，与日常会话分开提供。',
    backOutline: '课程大纲',
    tryFreeChapter: '免费试看第 01 章',
    tryFreeLesson: '打开免费第 01 课',
  },
  ko: {
    locked: '잠긴 레슨',
    signInPrompt: '계정을 만들거나 로그인하여 이어서 학습하세요. 완료 후 이 레슨으로 바로 돌아옵니다.',
    signUpContinue: '가입하고 계속하기',
    socialVisionTitle: '일상 속 대화를 내 말로 편하게 이어가세요.',
    socialVisionBody:
      '가벼운 인사와 스몰톡부터 도움 요청하기, 내 생각 전하기, 어색한 순간 넘기기까지 — 듣기에서 소리 내어 말하기까지 차근차근 안내합니다.',
    socialPoints: [
      '145개 일상 챕터 — 인사, 직장, 친구 관계와 미묘한 뉘앙스까지',
      '스튜디오 음성, 애니메이션 장면, 쉐도잉, 장면 리허설',
      '78개 일상 주제 어휘 레슨 포함',
    ],
    courseName: 'Social Fluency',
    oneTimeNote: '일회성 · 세금 별도',
    buySocial: 'Social Fluency 시작하기',
    checkoutUnavailable: '지금은 결제 페이지를 열 수 없습니다. 잠시 후 다시 시도해 주세요.',
    appTitle: 'Application Layer',
    appBody:
      '시험 준비, 면접, 읽기, 쓰기를 위한 실전 과정입니다. 별도로 제공됩니다.',
    backOutline: '코스 개요',
    tryFreeChapter: '챕터 01 무료 체험',
    tryFreeLesson: '무료 레슨 01 열기',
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

function SubtleCheck() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.2 8.4 6.4 11.5 12.8 4.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
    offer,
    openSignInModal,
    buySocialFluency,
  } = useAccount()

  const target = returnTo || (typeof window !== 'undefined' ? window.location.hash : '#/lesson/02/study')
  const amount = offer?.amountJpy || 11800
  const formattedPrice = new Intl.NumberFormat(activeLanguage || 'en', {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  }).format(amount)

  const isSocial = courseId === 'social-fluency'
  const showSocialOffer = Boolean(user && isSocial)

  return (
    <section className="ac-gate-stage" lang={activeLanguage} aria-label={title || copy.locked}>
      <div className={`ac-gate-wrap${showSocialOffer ? ' is-editorial-offer' : ''}`}>
        <div className="ac-gate-sheet">
          <header className="ac-gate-head">
            {showSocialOffer ? (
              <div className="ac-gate-art" aria-hidden="true">
                <PathArtwork name="social" />
              </div>
            ) : (
              <div className="ac-gate-emblem" aria-hidden="true">
                <CourseLock label={copy.locked} size={18} />
              </div>
            )}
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
                    className="ac-primary-btn ac-gate-btn ac-gate-cta"
                    disabled={busy}
                    onClick={() => openSignInModal(target, { showTour: false })}
                  >
                    <span>{copy.signUpContinue}</span>
                    <span className="ac-btn-arrow" aria-hidden="true">→</span>
                  </button>
                </div>
              </>
            ) : isSocial ? (
              <div className="ac-offer-story">
                <h2 className="ac-offer-vision-title">{copy.socialVisionTitle}</h2>
                <p className="ac-offer-vision-body">{copy.socialVisionBody}</p>

                <ul className="ac-offer-points">
                  {copy.socialPoints.map((point) => (
                    <li key={point}>
                      <span className="ac-offer-point-icon" aria-hidden="true">
                        <SubtleCheck />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="ac-offer-checkout">
                  <div className="ac-offer-price-row">
                    <span className="ac-offer-course-label">{copy.courseName}</span>
                    <div className="ac-offer-price-meta">
                      <strong>{formattedPrice}</strong>
                      <span>{copy.oneTimeNote}</span>
                    </div>
                  </div>

                  {offer?.checkoutEnabled ? (
                    <button
                      type="button"
                      className="ac-primary-btn ac-gate-btn ac-gate-cta"
                      disabled={busy}
                      onClick={() => buySocialFluency(target)}
                    >
                      <span>{copy.buySocial}</span>
                      <span className="ac-btn-arrow" aria-hidden="true">→</span>
                    </button>
                  ) : (
                    <p className="ac-notice" role="status">{copy.checkoutUnavailable}</p>
                  )}
                </div>
              </div>
            ) : (
              <>
                <h2 className="ac-gate-subhead">{copy.appTitle}</h2>
                <p className="ac-gate-copy">{copy.appBody}</p>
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
          <a className="ac-gate-foot-accent" href={freeHref}>
            <span>{isSocial ? copy.tryFreeChapter : copy.tryFreeLesson}</span>
            <span aria-hidden="true">→</span>
          </a>
        </nav>
      </div>
    </section>
  )
}
