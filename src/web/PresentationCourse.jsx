import { ApplicationCourseHeader, CourseLinks, CourseOutline } from './ApplicationCourseHeader'
import { useEffect, useRef } from 'react'
import { useLanguage } from './Language'
import {
  PRESENTATION_LESSONS,
  PRESENTATION_MODULES,
  getModuleLessons,
  getPresentationLesson,
} from './presentations/curriculum/index.js'
import {
  PRESENTATION_SCHOLARLY_SOURCES,
} from './presentations/videoRegistry.js'
import PresentationLessonStudio from './presentations/PresentationLessonStudio.jsx'
import PresentationCases from './presentations/PresentationCases.jsx'
import PresentationWorkshop from './presentations/PresentationWorkshop.jsx'
import PresentationRegistry from './presentations/PresentationRegistry.jsx'
import './presentations/presentations.css'

const ROOT = '#/application/presentations'
const CONTEXT_KEY = 'application-presentations-context'
const GOAL_KEY = 'application-presentations-course-goal'
const VALID_CONTEXTS = new Set(['custom', 'science', 'lab', 'defense', 'business', 'product', 'teaching', 'proposal', 'toast'])

export const sourceLinks = PRESENTATION_SCHOLARLY_SOURCES.map((s) => s.url)

function doneKey(id) {
  return `application-presentations-done-${id}`
}

function pathFor(id, mode = 'study') {
  return `${ROOT}/${id}/${mode}`
}

export default function PresentationCourse({ route, learning, update }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const migratedRef = useRef(false)

  // Preserve and transparently migrate legacy blueprint fields once without resurrecting cleared drafts
  useEffect(() => {
    if (migratedRef.current) return
    const responses = learning?.responses || {}
    const legacyFields = {
      type: 'occasion',
      purpose: 'goal',
      background: 'narrative',
      explanation: 'language',
      contingency: 'fallback',
    }
    const casesToMigrate = ['science', 'business', 'product', 'teaching', 'proposal', 'toast', 'custom']
    const migration = {}
    for (const cId of casesToMigrate) {
      for (const [oldKey, newKey] of Object.entries(legacyFields)) {
        const value = responses[`application-presentations-blueprint-${cId}-${oldKey}`]
        const destination = `application-presentations-blueprint-${cId}-${newKey}`
        if (value && !Object.prototype.hasOwnProperty.call(responses, destination)) {
          migration[destination] = value
        }
      }
    }
    migratedRef.current = true
    if (Object.keys(migration).length > 0 && typeof update === 'function') {
      update((prev) => ({
        ...prev,
        responses: { ...(prev.responses || {}), ...migration },
      }))
    }
  }, [learning?.responses, update])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [route?.lesson, route?.mode])

  const savedContext = learning?.responses?.[CONTEXT_KEY]
  const caseId = VALID_CONTEXTS.has(savedContext) ? savedContext : 'science'
  const setCaseId = (value) => {
    if (!VALID_CONTEXTS.has(value) || typeof update !== 'function') return
    update((prev) => ({
      ...prev,
      responses: { ...(prev.responses || {}), [CONTEXT_KEY]: value },
    }))
  }

  const completedCount = PRESENTATION_LESSONS.filter(
    (l) => learning?.responses?.[doneKey(l.id)] === 'yes',
  ).length
  const nextIncompleteLesson =
    PRESENTATION_LESSONS.find((l) => learning?.responses?.[doneKey(l.id)] !== 'yes') ||
    PRESENTATION_LESSONS[0]

  const viewKey = route?.lesson || 'home'
  const activeLesson = getPresentationLesson(viewKey)
  const isRegistryView = viewKey === 'guide' || viewKey === 'registry'
  const isCasesView = viewKey === 'cases'
  const isWorkshopView = viewKey === 'blueprint'
  const isWide = Boolean(activeLesson) || isCasesView || isWorkshopView

  const isHome = !activeLesson && !isRegistryView && !isCasesView && !isWorkshopView
  const startLabel = completedCount === PRESENTATION_LESSONS.length
    ? (isJa ? 'レッスンを復習する' : 'Review lessons')
    : completedCount
      ? (isJa ? `レッスン${nextIncompleteLesson.id}に進む` : `Continue to lesson ${Number(nextIncompleteLesson.id)}`)
      : (isJa ? 'レッスン1を始める' : 'Start lesson 1')

  const navItems = [
    { id: 'home', href: ROOT, label: isJa ? 'コース概要' : 'Overview' },
    { id: 'cases', href: `${ROOT}/cases`, label: isJa ? 'ケーススタディ' : 'Case Studies' },
    { id: 'blueprint', href: `${ROOT}/blueprint`, label: isJa ? '発表設計・ルーブリック' : 'Blueprint & Rubric' },
    { id: 'guide', href: `${ROOT}/guide`, label: isJa ? 'ガイド・動画ライブラリ' : 'Guide & Video Library' },
  ]

  const activeNav = activeLesson
    ? 'home'
    : isRegistryView
      ? 'guide'
      : isCasesView
        ? 'cases'
        : isWorkshopView
          ? 'blueprint'
          : 'home'

  const courseGoalValue = learning?.responses?.[GOAL_KEY] || ''

  return (
    <div className={`pr2-page ${isHome ? 'ac-home' : isWide ? 'pr2-wide' : ''}`}>
      {!isHome && (
        <nav className="pr2-subnav" aria-label={isJa ? 'プレゼンテーションコース領域' : 'Presentation course workspaces'}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`pr2-pill ${activeNav === item.id ? 'is-active' : ''}`}
              aria-current={activeNav === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {activeLesson ? (
        <PresentationLessonStudio
          key={`${activeLesson.id}-${route?.mode || 'study'}`}
          lesson={activeLesson}
          mode={route?.mode === 'practice' ? 'practice' : 'study'}
          learning={learning}
          update={update}
        />
      ) : isCasesView ? (
        <PresentationCases
          onSelectCaseForBlueprint={(ctx) => {
            if (VALID_CONTEXTS.has(ctx)) setCaseId(ctx)
          }}
        />
      ) : isWorkshopView ? (
        <PresentationWorkshop
          learning={learning}
          update={update}
          caseId={caseId}
          setCaseId={setCaseId}
        />
      ) : isRegistryView ? (
        <PresentationRegistry learning={learning} update={update} />
      ) : (
        <div className="pr2-home-stack">
          <ApplicationCourseHeader
            trackId="presentations"
            primary={{ href: pathFor(nextIncompleteLesson.id, 'study'), label: startLabel }}
            detail={[isJa ? nextIncompleteLesson.jaTitle : nextIncompleteLesson.title,
              completedCount > 0 && (isJa
                ? `${PRESENTATION_LESSONS.length}レッスン中${completedCount}件完了`
                : `${completedCount} of ${PRESENTATION_LESSONS.length} lessons complete`),
            ].filter(Boolean).join(' · ')}
          />
          <div className="ac-course-plan">
            <CourseOutline
              jump={{ id: "presentation-tools", label: isJa ? '発表の準備' : 'Presentation tools' }}
              title={isJa ? 'カリキュラム' : 'Course outline'}
              detail={isJa
                ? `全${PRESENTATION_MODULES.length}モジュール・${PRESENTATION_LESSONS.length}レッスン`
                : `${PRESENTATION_MODULES.length} modules · ${PRESENTATION_LESSONS.length} lessons`}
              groups={PRESENTATION_MODULES.map((module) => {
                const lessons = getModuleLessons(module.id)
                const practiced = lessons.filter((lesson) => learning?.responses?.[doneKey(lesson.id)] === 'yes').length
                return {
                  id: module.id,
                  title: isJa ? module.jaTitle : module.title,
                  open: lessons.some((lesson) => lesson.id === nextIncompleteLesson.id),
                  description: isJa ? module.jaSummary : module.summary,
                  detail: practiced > 0
                    ? (isJa ? `${practiced}/${lessons.length}件完了` : `${practiced}/${lessons.length} complete`)
                    : (isJa ? `${lessons.length}課` : `${lessons.length} lessons`),
                  items: lessons.map((lesson) => ({
                    number: lesson.id,
                    title: isJa ? lesson.jaTitle : lesson.title,
                    description: isJa ? lesson.jaSummary : lesson.summary,
                    detail: [
                      isJa ? `${lesson.estimatedMinutes}分` : `${lesson.estimatedMinutes} min`,
                      learning?.responses?.[doneKey(lesson.id)] === 'yes' && (isJa ? '完了' : 'Complete'),
                    ].filter(Boolean).join(' · '),
                    href: pathFor(lesson.id, 'study'),
                    secondary: { href: pathFor(lesson.id, 'practice'), label: isJa ? '実践' : 'Practice' },
                  })),
                }
              })}
            />
            <CourseLinks id="presentation-tools" title={isJa ? '発表の準備' : 'Presentation tools'} items={[
              { href: ROOT + '/cases', title: isJa ? 'ケーススタディ' : 'Case studies',
                description: isJa ? '6つの発表を、資料選びから質疑応答までたどります。' : 'Follow six talks from source material to slides and audience questions.' },
              { href: ROOT + '/blueprint', title: isJa ? '発表設計ワークショップ' : 'Presentation workshop',
                description: isJa ? '自分の発表を組み立て、リハーサルのフィードバックを記録します。' : 'Build an outline for your own talk and record rehearsal feedback.' },
              { href: ROOT + '/guide', title: isJa ? '動画と参考文献' : 'Video and source library',
                description: isJa ? '発表例の動画と、その手法を支える研究を探します。' : 'Watch examples of delivery and explore the research behind them.' },
            ]} />
          </div>
          <details className="ac-options">
            <summary>{isJa ? '発表の学習目標' : 'My presentation goal'}</summary>
            <div className="pr2-field" style={{ marginBottom: 0 }}>
              <label htmlFor="pr2-course-goal">{isJa ? 'コース全体の学習目標' : 'My goal for this course'}</label>
              <textarea
                id="pr2-course-goal"
                className="pr2-textarea"
                rows={2}
                maxLength={4900}
                value={courseGoalValue}
                placeholder="e.g., Present my 12-minute conference paper clearly without rushing through error bars or losing non-specialist reviewers during Q&A..."
                onChange={(e) => {
                  const nextVal = e.target.value.slice(0, 4900)
                  update((prev) => ({
                    ...prev,
                    responses: { ...(prev.responses || {}), [GOAL_KEY]: nextVal },
                  }))
                }}
              />
            </div>
          </details>

          <footer className="pr2-fineprint">
            {isJa
              ? '演習メモ・発表設計・リハーサル記録はこのブラウザ内にローカル保存されます。'
              : 'Notes, outlines, and rehearsal checks are saved locally in this browser.'}
          </footer>
        </div>
      )}
    </div>
  )
}
