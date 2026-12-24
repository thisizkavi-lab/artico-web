import { lazy, Suspense, useEffect, useState } from 'react'
import { useLanguage } from './Language'
import { emptyLearning, isGuidePath, parseRoute } from './learning'
import { prepareFirstScreen } from './prepareRoute'
import { savedApplicationCourse } from './breadcrumbPaths'
import { isApplicationTrackReleased } from './applicationTracks'
import { useAccount } from './account/AccountContext'
import { foundationSteps } from './content'
import { isArticoIOS } from './iosCourseHost'
import { useLearnerStore } from './social-fluency/lib/store'
import { resumePath } from './social-fluency/lib/resume.js'
import { asDate, duePhrases, endOfPlan, PLAN_KEY, readPlan, readReviews } from './planner/schedule'
import { prioritizeDueCards, shiftDayKey, summarizeMemory } from './planner/fsrs'
import { MemoryForecastCard } from './planner/MemoryForecastCard'
import { words } from './planner/words'

const MemoryFocusReview = lazy(() =>
  import('./planner/MemoryFocusReview').then((m) => ({ default: m.MemoryFocusReview })),
)
import { lessonTitle, prettyDate, spanTime } from './planner/shared'
import { activityKey, currentHomePlan, homeCopy, homeStudyAction, previouslyOpened, vocabularyHref } from './homeOverview'
import { homeClock, homeGreeting, readGreetingClock, saveGreetingDay } from './homeGreeting'
import PathArtwork from './PathArtwork'
import HomeDeskArtwork from './HomeDeskArtwork'
import Glyph from './Glyph'
import {
  SELF_ASSESSMENT_KEY,
  localizedTrack,
  parseSelfAssessment,
  selfAssessmentCopy,
} from './selfAssessmentModel'
import { useNotes } from './notes/notesStore'
import { notesCopy } from './notes/notesStrings'
import { NotesIcon } from './notes/NotesIcons'
import './home.css'

const orientationHref = '#/foundation/orientation/study'
const courseShortcuts = [
  ['foundation', 'Level Zero'],
  ['social', 'Social Fluency'],
  ['application', 'Application'],
]

function lastActivity(path, lang, language, t, isAdmin = false) {
  if (!path || isGuidePath(path)) return null
  const route = parseRoute('#' + path)
  const mode = t(['practice', 'chunks', 'whole'].includes(route.view) ? 'Practice' : 'Study')
  const activity = { route, key: activityKey(route), href: '#' + resumePath(path) }
  switch (route.page) {
    case 'lesson':
      return { ...activity, art: 'social', title: lessonTitle(route.id, lang),
        detail: [t('Social Fluency'), t('Lesson {id}', { id: route.id }), mode] }
    case 'foundation': {
      const item = foundationSteps.find(step => step.id === route.id)
      return item && { ...activity, art: 'foundation', title: language === 'ja' ? item.ja : t(item.en),
        detail: [t('Level Zero'), mode] }
    }
    case 'vocabulary':
      return { ...activity, art: 'social', title: t('Vocabulary'), detail: [t('Social Fluency'), route.topic] }
    case 'other-half':
      return isArticoIOS ? null : { ...activity, art: 'social', title: t('The Other Half of English'),
        detail: [t('Social Fluency'), route.chapter, mode] }
    case 'application': {
      const course = (isAdmin || isApplicationTrackReleased(route.id)) ? savedApplicationCourse(path, {t, language}) : null
      return course ? { ...activity, art: 'application', title: course.title, detail: [t('Application'), course.detail] } : null
    }
    default: return null
  }
}

function prefetchHref(href) {
  if (!href || typeof window === 'undefined') return
  prepareFirstScreen(parseRoute(href))
}

function DeskLink({ href, icon, art, title, detail, count, primary = false }) {
  return <a
    className={primary ? 'ah-row ah-row--primary' : 'ah-row'}
    href={href}
    onMouseEnter={() => prefetchHref(href)}
    onFocus={() => prefetchHref(href)}
  >
    {art ? <HomeDeskArtwork kind={art} /> : <span className={'ah-symbol ah-symbol--' + icon}><Glyph name={icon} size={21} /></span>}
    <span className="ah-row-copy"><strong>{title}</strong>{detail && <span>{detail}</span>}</span>
    {count != null && <span className="ah-count">{count}</span>}
    <Glyph name="chevronRight" size={17} />
  </a>
}

function Today({ today, action, nextReview, memorySummary, plan, planOverview, assessment, lang, copy, t, w }) {
  const { upcoming, lesson, isToday } = planOverview ?? {}
  const planTime = upcoming
    ? [isToday ? w.day : prettyDate(upcoming.key, lang), upcoming.time, spanTime(upcoming.minutes, w)].join(' · ')
    : copy.noSession
  const planDetail = !plan ? t('Choose a goal and a time to study.')
    : !lesson ? copy.planDone
    : endOfPlan(plan) < today ? w.over
    : planTime
  const todayDate = new Intl.DateTimeFormat(lang, { weekday: 'short', month: 'short', day: 'numeric' }).format(asDate(today))
  const detail = action.lesson ? lessonTitle(action.lesson, lang) : copy.topics
  const assessmentCopy = selfAssessmentCopy(lang)
  const assessmentDetail = assessment
    ? `${localizedTrack(assessment.trackId, lang).name} · ${prettyDate(assessment.date, lang)}`
    : assessmentCopy.homeSubtitle
  const reviewEstMin = action.kind === 'review' ? Math.max(1, Math.round((action.count * 35) / 60)) : 0
  const reviewLessonHint = memorySummary?.dueLessons?.[0]
    ? lessonTitle(memorySummary.dueLessons[0], lang)
    : null
  const reviewDetail = action.kind === 'review'
    ? [reviewLessonHint, `~${reviewEstMin} ${w.minutes}`].filter(Boolean).join(' · ') || w.due
    : w.due
  const nextCountSuffix = memorySummary?.nextDueCount > 0 ? ` · ${memorySummary.nextDueCount}` : ''
  return <section className="ah-today" aria-labelledby="ah-today-title" data-study-next={action.kind}>
    <div className="ah-today-head">
      <h2 id="ah-today-title">{w.day}</h2><time dateTime={today}>{todayDate}</time>
    </div>
    {action.kind === 'review'
      ? <DeskLink primary href={action.href} icon="repeat" title={w.reviewNow} detail={reviewDetail} count={action.count} />
      : <DeskLink primary href={action.href} icon={action.kind === 'practice' ? 'headphones' : 'book'}
          title={action.kind === 'plan' ? copy.plannedLesson : action.kind === 'practice' ? copy.sayOne : copy.wordRound}
          detail={detail} />}
    <DeskLink href="#/progress" icon="calendar"
      title={plan ? t('Study plan and progress') : t('Make a study plan')} detail={planDetail} />
    <DeskLink href="#/self-assessment" icon="reflect"
      title={assessmentCopy.pageTitle} detail={assessmentDetail} />
    {action.kind !== 'review' && nextReview && <p className="ah-next-review">
      <Glyph name="check" size={15} />{w.later} <time dateTime={nextReview}>{prettyDate(nextReview, lang)}</time>{nextCountSuffix}
    </p>}
  </section>
}

function Explore({ copy, t }) {
  return <section className="ah-explore" aria-labelledby="ah-explore-title">
    <div className="ah-section-head"><h2 id="ah-explore-title">{copy.explore}</h2></div>
    <ul className="ah-course-links">
      {courseShortcuts.map(([id, title]) =>
        <li key={id}><a
          href={'#/courses?' + id}
          onMouseEnter={() => prefetchHref('#/courses?' + id)}
          onFocus={() => prefetchHref('#/courses?' + id)}
        >
          <span>{t(title)}</span><Glyph name="chevronRight" size={15} />
        </a></li>)}
    </ul>
  </section>
}

export default function Home({ learning = emptyLearning, name = '' }) {
  const { t, language, activeLanguage: lang } = useLanguage()
  const { isAdmin } = useAccount()
  const w = words(lang)
  const copy = homeCopy(lang)
  const practice = useLearnerStore()
  const notes = useNotes()
  const noteLabels = notesCopy(lang)
  const [clock, setClock] = useState(readGreetingClock)
  const [memoryReview, setMemoryReview] = useState(null)
  const { day: today, period, visit } = clock
  useEffect(() => {
    const tick = () => {
      const date = new Date()
      setClock(previous => homeClock(date, previous))
    }
    const onVisibility = () => {
      if (document.visibilityState === 'visible') tick()
    }
    const timer = setInterval(tick, 60000)
    window.addEventListener('focus', tick)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', tick)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])
  useEffect(() => saveGreetingDay(visit), [visit])
  const reviews = readReviews()
  const due = duePhrases(reviews, practice, learning.saved, today)
  const memorySummary = summarizeMemory(practice.memoryCards ?? {}, today)
  const legacyNext = Object.values(reviews).map(record => record.due).sort()[0] ?? null
  const nextReview = due.length
    ? null
    : [memorySummary.nextDueDay, legacyNext].filter(Boolean).sort()[0] ?? null
  const plan = readPlan(learning.responses?.[PLAN_KEY])
  const planOverview = currentHomePlan(plan, today)
  const assessment = parseSelfAssessment(learning.responses?.[SELF_ASSESSMENT_KEY])
  const describe = (path) => lastActivity(path, lang, language, t, isAdmin)
  const last = describe(learning.last)
  const guide = isGuidePath(learning.last)
  const todayAction = homeStudyAction({ due, plan: planOverview, featured: last, practicedLesson: practice.lastLesson })
  const hasEarlierActivity = previouslyOpened(learning, describe, last, todayAction.href).length > 0
  const firstVisit = !last && !guide && !plan && !due.length && !nextReview &&
    !learning.saved.length && !hasEarlierActivity && !practice.lastLesson
  const card = last || (firstVisit
    ? { art:'orientation', href:orientationHref, title:t('Orientation'),
        description:t('Find your starting point and see how Study and Practice fit together.'), action:t('Take the tour') }
    : { art:'orientation', href:'#/courses', title:t('Pick your starting point.'),
        description:t('Choose a course that fits your goals.'), action:t('Browse courses') })
  const greeting = homeGreeting({ lang, name, period, firstVisit, afterBreak: visit.afterBreak })
  // When the only other available shortcut leads to the day's suggestion or
  // the resume card, don't give the learner a second link to that same screen.
  const showVocabulary = card.href !== vocabularyHref && todayAction.href !== vocabularyHref
  const showTools = !firstVisit || showVocabulary || learning.saved.length > 0
  const openMemoryReview = (previewTomorrow) => {
    const cards = practice.memoryCards ?? {}
    const reviewDay = previewTomorrow ? shiftDayKey(today, 1) : today
    const prioritized = prioritizeDueCards(cards, reviewDay, {
      maxCount: 12,
      includeUpcoming: previewTomorrow,
    }).map(c => c.id)
    if (prioritized.length === 0) return
    setMemoryReview({
      phraseIds: prioritized,
      reviewDay,
      previewMode: previewTomorrow,
    })
  }
  return (
    <div className="aw-page aw-library-page ah-page ah-home" lang={lang}>
      {memoryReview && (
        <Suspense fallback={null}>
          <MemoryFocusReview
            phraseIds={memoryReview.phraseIds}
            reviewDay={memoryReview.reviewDay}
            previewMode={memoryReview.previewMode}
            lang={lang}
            onClose={() => setMemoryReview(null)}
          />
        </Suspense>
      )}
      <header className="path-heading ah-home-head">
        <h1>
          {greeting.before}{greeting.name && <bdi dir="auto">{greeting.name}</bdi>}{greeting.after}
        </h1>
        <a
          className="ah-notes-btn"
          href="#/notes"
          onMouseEnter={() => prefetchHref('#/notes')}
          onFocus={() => prefetchHref('#/notes')}
        >
          <NotesIcon name="notepad" size={16} />
          <span>{noteLabels.myNotes}</span>
          {notes.length > 0 && <span className="ah-notes-badge">{notes.length}</span>}
        </a>
      </header>
      <div className="ah-dashboard">
        <a
          className={'ah-feature ah-option--' + card.art}
          href={card.href}
          onMouseEnter={() => prefetchHref(card.href)}
          onFocus={() => prefetchHref(card.href)}
        >
          <div className="ah-feature-copy">
            {card.detail && <p className="ah-context">{card.detail.filter(Boolean).join(' · ')}</p>}
            <h2>{card.title}</h2>
            {card.description && <p className="ah-description">{card.description}</p>}
            <span className="ah-action">{card.action || t('Continue learning')}<Glyph name="arrow" /></span>
          </div>
          <span className="ah-art" aria-hidden="true"><PathArtwork animated name={card.art} /></span>
        </a>
        <Today action={todayAction} {...{ today, nextReview, memorySummary, plan, planOverview, assessment, lang, copy, t, w }} />
      </div>
      <div className="ah-memory-band">
        <MemoryForecastCard
          cards={practice.memoryCards ?? {}}
          today={today}
          lang={lang}
          onStartReview={memorySummary.dueTodayCount > 0 ? () => openMemoryReview(false) : undefined}
          onPreviewTomorrow={memorySummary.enrolledCount > 0 ? () => openMemoryReview(true) : undefined}
        />
      </div>
      <div className="ah-shelf">
        {showTools && <section aria-labelledby="ah-tools-title">
          <div className="ah-section-head"><h2 id="ah-tools-title">{copy.toolkit}</h2></div>
          <div className="ah-rows">
            {!firstVisit && <DeskLink href={guide ? '#' + learning.last : orientationHref} art="orientation"
              title={t('Orientation')} detail={guide ? t('Continue the tour') : t('How artico works')} />}
            {showVocabulary && <DeskLink href={vocabularyHref} art="words" title={t('Vocabulary')} detail={copy.topics} />}
            <DeskLink href="#/grammar" icon="book" title="Essential Grammar" detail="175 visual chapters · Notes & worksheets" />
            {learning.saved.length > 0 && <DeskLink href="#/saved" art="saved"
              title={t('Saved phrases')} count={learning.saved.length} />}
            {!isArticoIOS && <DeskLink href="#/connect" art="connect"
              title={t('Artico Connect')} detail={t('Discussion with other learners')} />}
          </div>
        </section>}
        <Explore copy={copy} t={t} />
      </div>
    </div>
  )
}
