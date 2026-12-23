import { lazy, Suspense, useState } from 'react'
import { useLanguage } from './Language'
import { applicationTrack, applicationResponseKey } from './applicationTracks'
import EnglishTestsDirectory from './EnglishTestsDirectory'
import CourseAccessGate from './CourseAccessGate'
import Glyph from './Glyph'
import { useAccount } from './account/AccountContext'
import { getApplicationGate, isProtectedMode } from './account/accessPolicy'
import { loadIeltsCourse, loadOtherHalf, loadToeicCourse } from './screenLoaders'
import outlines from './publicCourseOutlines.json'
import './application.css'
import './course-access.css'

const OtherHalfCourse = lazy(loadOtherHalf)
const IeltsCourse = lazy(loadIeltsCourse)
const ToeicCourse = lazy(loadToeicCourse)
const ReadingCourse = lazy(() => import('./ReadingCourse'))
const IdeasCourse = lazy(() => import('./IdeasCourse'))
const InterviewsCourse = lazy(() => import('./interviews/InterviewsCourse'))
const PresentationCourse = lazy(() => import('./PresentationCourse'))
const AcademicCourse = lazy(() => import('./AcademicCourse'))
const WritingStudio = lazy(() => import('./WritingStudio'))

function TrackExercise({ track, language, learning, update }) {
  const ja = language === 'ja'
  const [selected, setSelected] = useState(0)
  const task = track.tasks[selected]
  const key = applicationResponseKey(track.id, selected)
  const draft = learning.responses?.[key] ?? ''
  const changes = (value) => update(prev => ({
    ...prev, responses:{ ...prev.responses, [key]:value },
  }))
  const steps = ja ? task.checkpointsJa : task.checkpointsEn

  return (
    <div className="aw-page ap-page">
      <a className="ap-back" href="#/courses?application">← {ja ? 'すべての目的' : 'All application tracks'}</a>
      <header className="ap-header">
        <p className="ap-eyebrow">APPLICATION / {track.en.toUpperCase()}</p>
        <h1 lang="en">{track.en}</h1>
        <p>{ja ? track.jaSummary : track.enSummary}</p>
      </header>

      <div className="ap-exercise-tabs" role="group" aria-label={ja ? '練習を選ぶ' : 'Choose an exercise'}>
        {track.tasks.map((option,i) =>
          <button key={option.en} type="button" className={selected===i ? 'is-selected' : ''}
            aria-pressed={selected===i} onClick={() => setSelected(i)}>
            {String(i+1).padStart(2,'0')} · {ja ? option.ja : option.en}
          </button>
        )}
      </div>

      <section className="ap-exercise" aria-label={ja ? task.ja : task.en}>
        <span className="ap-mode">
          {task.kind === 'speaking' ? (ja ? '話す練習' : 'Speaking') :
           task.kind === 'reading' ? (ja ? '読む練習' : 'Reading') :
           (ja ? '書く練習' : 'Writing')}
        </span>
        <h2>{ja ? task.ja : task.en}</h2>
        <p className="ap-prompt">{ja ? task.promptJa : task.promptEn}</p>
        <div className="ap-example">
          <span>{task.kind==='reading' ? (ja ? '読む文章' : 'Read this passage') : (ja ? '使える表現' : 'Try this language')}</span>
          <p lang="en">{task.example}</p>
        </div>
        <h3>{ja ? '練習するときのポイント' : 'What to practise'}</h3>
        <ul className="ap-checklist">
          {steps.map(step => <li key={step}>{step}</li>)}
        </ul>
        <label className="ap-draft-label" htmlFor={'ap-draft-'+key}>
          {ja ? '自分の答え・話すときのメモ' : 'Your answer or speaking notes'}
        </label>
        <textarea id={'ap-draft-'+key} className="ap-draft"
          placeholder={ja ? 'ここに自分の言葉で書いてみましょう。声に出して練習するだけでも大丈夫です。' :
            'Try it in your own words. For speaking tasks, a short outline is enough.'}
          value={draft} onChange={e=>changes(e.target.value)} maxLength={1900} rows={5}/>
        <small className="ap-storage">
          {ja ? '入力した内容は、この端末に自動保存されます。' : 'Your notes are saved on this device as you type.'}
        </small>
      </section>
      <a href="#/courses?application" className="ap-back ap-back-bottom">
        ← {ja ? '別の目的を選ぶ' : 'Choose another goal'}
      </a>
    </div>
  )
}

function ApplicationBetaNotice({ classified, ja }) {
  const { outline } = classified
  return (
    <section className="ac-gate-stage">
      <div className="ac-gate-wrap">
        <div className="ac-gate-sheet">
          <header className="ac-gate-head">
            <p className="ac-gate-eyebrow">{outline.title} · Application Layer Beta</p>
            <h1 className="ac-gate-title">{classified.lessonTitle || outline.title}</h1>
          </header>
          <hr className="ac-gate-divider" />
          <div className="ac-gate-body">
            <h2 className="ac-gate-subhead">
              {ja ? 'Application Layer ベータアクセスが有効です' : 'Application Layer beta access is active'}
            </h2>
            <p className="ac-gate-copy">
              {ja
                ? 'このアカウントには Application Layer へのアクセス権が付与されています。有料パートの教材データは公開ビルドから分離されており、サーバー配信の準備が整い次第そのまま利用できます。'
                : 'Your account holds an active Application Layer entitlement. Paid Application exam and lesson banks are kept out of public static files on this preview while Social Fluency checkout and playback are verified.'}
            </p>
          </div>
        </div>
        <nav className="ac-gate-footer">
          <a className="ac-gate-foot-muted" href={classified.outlineHref}>
            <Glyph name="back" size={15} />
            <span>{ja ? 'コース概要' : 'Course hub'}</span>
          </a>
          {classified.freeHref && (
            <a className="ac-gate-foot-accent" href={classified.freeHref}>
              <span>{ja ? '無料レッスンを開く' : 'Open free sample'}</span>
              <Glyph name="arrow" size={15} />
            </a>
          )}
        </nav>
      </div>
    </section>
  )
}

export default function Application({ route, learning, update }) {
  const { language } = useLanguage()
  const { canStudyApplication } = useAccount()

  if (isProtectedMode()) {
    const gate = getApplicationGate(route, outlines)
    if (gate) {
      if (canStudyApplication) {
        return <ApplicationBetaNotice classified={gate} ja={language === 'ja'} />
      }
      return (
        <CourseAccessGate
          courseId="application"
          eyebrow={`${gate.outline.title} · Application Layer`}
          title={gate.lessonTitle || gate.outline.title}
          returnTo={'#' + (route.path || '')}
          outlineHref={gate.outlineHref}
          freeHref={gate.freeHref}
        />
      )
    }
  }

  if (route.id === 'other-half') {
    // On protected preview, map legacy /introduction directly onto the canonical OtherHalfEssay
    const safeRoute = isProtectedMode() && route.chapter === 'introduction'
      ? { ...route, chapter: null }
      : route
    return (
      <Suspense fallback={<div className="aw-page" role="status">Opening The Other Half of English…</div>}>
        <OtherHalfCourse route={safeRoute} />
      </Suspense>
    )
  }
  if (route.id === 'tests' && route.exam === 'toeic') return <Suspense fallback={<div className="aw-page" role="status">Loading TOEIC…</div>}><ToeicCourse route={route}/></Suspense>
  if (route.id === 'tests' && !route.exam) return <EnglishTestsDirectory />
  if (route.id === 'tests') return <Suspense fallback={<div className="aw-page" role="status">Loading English Tests…</div>}><IeltsCourse route={route}/></Suspense>
  if (route.id === 'ideas') return <Suspense fallback={<div className="aw-page" role="status">Loading Ideas &amp; Expression…</div>}><IdeasCourse route={route}/></Suspense>
  if (route.id === 'reading') return <Suspense fallback={<div className="aw-page ap-page" role="status">Opening reading library…</div>}><ReadingCourse route={route}/></Suspense>
  if (route.id === 'writing') return <Suspense fallback={<div className="aw-page" role="status">Loading Writing Studio...</div>}><WritingStudio route={route} /></Suspense>
  if (route.id === 'interviews') return <Suspense fallback={<div className="aw-page" role="status">Loading Interviews…</div>}><InterviewsCourse route={route} learning={learning} update={update} /></Suspense>
  if (route.id === 'academic') return <Suspense fallback={<div className="aw-page" role="status">Loading Academic &amp; Research Writing...</div>}><AcademicCourse route={route} learning={learning} update={update} /></Suspense>
  if (route.id === 'presentations') return <Suspense fallback={<div className="aw-page" role="status">Loading Presentations…</div>}><PresentationCourse route={route} learning={learning} update={update} /></Suspense>
  const track = applicationTrack(route.id)
  if (!track) return null
  return <TrackExercise key={track.id} track={track} language={language}
    learning={learning} update={update}/>
}
