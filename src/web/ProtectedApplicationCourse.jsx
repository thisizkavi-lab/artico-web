import { useLanguage } from './Language'
import { useAccount } from './account/AccountContext'
import { classifyApplicationRoute } from './account/accessPolicy'
import CourseAccessGate, { CourseLock } from './CourseAccessGate'
import EnglishTestsDirectory from './EnglishTestsDirectory'
import outlines from './publicCourseOutlines.json'
import './application.css'
import './course-access.css'

function FreePreviewLesson({ outline, ja }) {
  const preview = outline.freePreview
  return (
    <div className="aw-page ap-page">
      <a className="ap-back" href={outline.id === 'ielts' || outline.id === 'toeic' ? `#/application/tests/${outline.id}` : `#/application/${outline.id}`}>
        ← {ja ? `${outline.jaTitle || outline.title} の概要に戻る` : `Back to ${outline.title} outline`}
      </a>
      <header className="ap-header">
        <p className="ap-eyebrow">{outline.eyebrow} · FREE SAMPLE</p>
        <h1 lang="en">{preview.title}</h1>
        {preview.subtitle && <p>{preview.subtitle}</p>}
      </header>

      <div className="ac-free-preview-body">
        {preview.kind === 'reading' && Array.isArray(preview.pages) ? (
          preview.pages.map((page, idx) => (
            <article key={idx} className="ac-free-preview-card">
              {page.heading && <h3>{page.heading}</h3>}
              <p lang="en">{page.text}</p>
              {ja && page.ja && <p className="ac-sandbox" lang="ja">{page.ja}</p>}
            </article>
          ))
        ) : (
          <article className="ac-free-preview-card">
            <h3>{ja ? 'このレッスンで学ぶこと' : 'What you learn in Lesson 01'}</h3>
            <ul>
              {(preview.highlights || []).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </article>
        )}
      </div>

      <a className="ac-back-to-course" href={outline.id === 'ielts' || outline.id === 'toeic' ? `#/application/tests/${outline.id}` : `#/application/${outline.id}`}>
        ← {ja ? '全カリキュラムを見る' : 'See full course outline'}
      </a>
    </div>
  )
}

function PublicOutlineView({ outline, ja, unlocked }) {
  const backHref = outline.id === 'ielts' || outline.id === 'toeic'
    ? '#/application/tests'
    : '#/courses?application'

  return (
    <div className="aw-page ap-page">
      <a className="ap-back" href={backHref}>
        ← {outline.id === 'ielts' || outline.id === 'toeic'
          ? (ja ? '英語試験一覧' : 'English Tests')
          : (ja ? 'すべての実践コース' : 'All Application courses')}
      </a>
      <header className="ap-header">
        <p className="ap-eyebrow">{outline.eyebrow}</p>
        <h1 lang="en">{outline.title}</h1>
        <p>{ja ? (outline.jaSummary || outline.summary) : outline.summary}</p>
      </header>

      {outline.freeRoute && (
        <div className="ac-gate-actions" style={{ marginBottom: 18 }}>
          <a className="ac-primary-btn" style={{ textDecoration: 'none' }} href={outline.freeRoute}>
            {ja ? '無料レッスン1を開く' : 'Open free Lesson 01'} →
          </a>
        </div>
      )}

      <div className="ac-outline-sections">
        {(outline.sections || []).map((sec) => (
          <section key={sec.id} className="ac-outline-section">
            <h2>{ja && sec.jaTitle ? sec.jaTitle : sec.title}</h2>
            {sec.description && <p>{sec.description}</p>}
            <ul className="ac-outline-list">
              {(sec.items || []).map((item) => {
                const isOpen = item.free || unlocked
                return (
                  <li key={item.id} className="ac-outline-item">
                    <a href={item.href}>
                      <span className="ac-outline-num">{item.number}</span>
                      <span className="ac-outline-copy">
                        <strong lang="en">{item.title}</strong>
                        {item.description && <small>{item.description}</small>}
                      </span>
                      {item.free ? (
                        <span className="ac-free-pill">{ja ? '無料' : 'FREE'}</span>
                      ) : !isOpen ? (
                        <CourseLock />
                      ) : (
                        <span aria-hidden="true">→</span>
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

export default function ProtectedApplicationCourse({ route }) {
  const { language } = useLanguage()
  const ja = language === 'ja'
  const { canStudyApplication } = useAccount()

  if (route.id === 'tests' && !route.exam) {
    return <EnglishTestsDirectory />
  }

  const classified = classifyApplicationRoute(route, outlines)
  if (classified.kind === 'directory' || !classified.outline) {
    return <EnglishTestsDirectory />
  }

  const { outline } = classified
  if (classified.kind === 'outline') {
    return <PublicOutlineView outline={outline} ja={ja} unlocked={canStudyApplication} />
  }
  if (classified.kind === 'free') {
    return <FreePreviewLesson outline={outline} ja={ja} />
  }

  const outlineHref = outline.id === 'ielts' || outline.id === 'toeic'
    ? `#/application/tests/${outline.id}`
    : `#/application/${outline.id}`

  if (canStudyApplication) {
    return (
      <section className="aw-page ac-lesson">
        <header className="aw-heading">
          <p className="aw-eyebrow">{outline.title} · Application Layer Beta</p>
          <h1>{classified.lessonTitle || outline.title}</h1>
        </header>
        <div className="ac-gate-card">
          <h2>{ja ? 'Application Layer ベータアクセスが有効です' : 'Application Layer beta access is active'}</h2>
          <p>
            {ja
              ? 'このアカウントには Application Layer へのアクセス権が付与されています。教材ファイルは公開ビルドから分離されており、サーバー配信の準備が整い次第そのまま利用できます。'
              : 'Your account holds an active Application Layer entitlement. Paid Application course modules are kept out of public static files on this preview while Social Fluency checkout and playback are verified.'}
          </p>
        </div>
        <div className="ac-gate-actions" style={{ marginTop: 18 }}>
          <a className="ac-back-to-course" href={outlineHref}>← {ja ? 'コース概要に戻る' : 'Back to course outline'}</a>
          {outline.freeRoute && (
            <a className="ac-back-to-course" href={outline.freeRoute}>
              {ja ? '無料レッスン1を開く' : 'Open free Lesson 01'} →
            </a>
          )}
        </div>
      </section>
    )
  }

  return (
    <CourseAccessGate
      courseId="application"
      eyebrow={`${outline.title} · Application Layer`}
      title={classified.lessonTitle || outline.title}
      returnTo={'#' + (route.path || '')}
      outlineHref={outlineHref}
      freeHref={outline.freeRoute}
    />
  )
}
