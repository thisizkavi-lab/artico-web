import { ApplicationCourseHeader, CourseLinks, CourseOutline } from './ApplicationCourseHeader'
import { useEffect, useId } from 'react'
import { scrollCourseTop } from './CourseNavigation'
import { useLanguage } from './Language'
import {
  ACADEMIC_LESSONS,
  ACADEMIC_PARTS,
  getAcademicLesson,
  getPartLessons,
  resolveLegacyLessonId,
} from './academic/curriculum/index.js'
import {
  ACADEMIC_PUBLISHING_STANDARDS,
  ACADEMIC_SCHOLARLY_BIBLIOGRAPHY,
  ACADEMIC_VERIFIED_PAPERS,
} from './academic/sourceRegistry.js'
import AcademicLessonStudio, { isLessonCompleted } from './academic/AcademicLessonStudio.jsx'
import AcademicLanguageStudio from './academic/AcademicLanguageStudio.jsx'
import AcademicWorkshopStudio from './academic/AcademicWorkshopStudio.jsx'
import AcademicSourceRegistry from './academic/AcademicSourceRegistry.jsx'
import './academic/academic.css'

export { ACADEMIC_PARTS, ACADEMIC_LESSONS }

function collectSourceLinks() {
  const urls = new Set()
  for (const paper of ACADEMIC_VERIFIED_PAPERS) {
    if (paper?.url) urls.add(paper.url)
  }
  if (ACADEMIC_PUBLISHING_STANDARDS.equatorHubUrl) {
    urls.add(ACADEMIC_PUBLISHING_STANDARDS.equatorHubUrl)
  }
  for (const guideline of ACADEMIC_PUBLISHING_STANDARDS.reportingGuidelines || []) {
    if (guideline?.url) urls.add(guideline.url)
  }
  const ethics = ACADEMIC_PUBLISHING_STANDARDS.ethics || {}
  if (ethics.icmjeAuthorship?.url) urls.add(ethics.icmjeAuthorship.url)
  if (ethics.creditRoles?.url) urls.add(ethics.creditRoles.url)
  if (ethics.creditRoles?.standardUrl) urls.add(ethics.creditRoles.standardUrl)
  if (ethics.copeCorePractices?.url) urls.add(ethics.copeCorePractices.url)
  if (ethics.declarationOfHelsinki2024?.url) urls.add(ethics.declarationOfHelsinki2024.url)
  if (ethics.oriMisconduct?.url) urls.add(ethics.oriMisconduct.url)
  for (const policy of ACADEMIC_PUBLISHING_STANDARDS.aiPolicies || []) {
    if (policy?.url) urls.add(policy.url)
  }
  for (const entry of ACADEMIC_SCHOLARLY_BIBLIOGRAPHY) {
    if (entry?.url) urls.add(entry.url)
  }
  return Array.from(urls)
}

export const sourceLinks = collectSourceLinks()

function parseStageProp(rawStage) {
  if (Number.isInteger(rawStage) && rawStage >= 1) return rawStage
  if (typeof rawStage !== 'string') return null
  const cleaned = rawStage.trim().replace(/^s/i, '')
  const parsed = Number.parseInt(cleaned, 10)
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : null
}

function resolveDocumentTitle(route, resolvedLesson, isJa) {
  const section = route?.section || 'home'
  if (section === 'lesson' && resolvedLesson) {
    if (isJa) {
      const modeLabel = route?.mode === 'practice' ? '実践' : '学ぶ'
      const lessonTitle = resolvedLesson.jaTitle || resolvedLesson.title
      return `レッスン ${resolvedLesson.id}: ${lessonTitle} (${modeLabel}) | Artico 学術・研究ライティング`
    }
    const modeLabel = route?.mode === 'practice' ? 'Practice' : 'Study'
    return `Lesson ${resolvedLesson.id}: ${resolvedLesson.title} (${modeLabel}) | Artico Academic Writing`
  }
  if (section === 'language') {
    return isJa
      ? 'アカデミック英語スタジオ | Artico 学術・研究ライティング'
      : 'Academic Language Studio | Artico Academic & Research Writing'
  }
  if (section === 'workshops') {
    return isJa
      ? '長編ライティング・ワークショップ | Artico 学術・研究ライティング'
      : 'Longitudinal Writing Workshops | Artico Academic & Research Writing'
  }
  if (section === 'sources') {
    return isJa
      ? '検証済み論文・動画・出版基準レジストリ | Artico 学術・研究ライティング'
      : 'Verified Source, Papers & Video Registry | Artico Academic & Research Writing'
  }
  return isJa
    ? '学術・研究ライティング | Artico'
    : 'Academic & Research Writing | Artico'
}

function CourseOverviewHub({ learning, update, invalidLessonRequested }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const goalInputId = useId()

  const responses = learning?.responses || {}
  const storedGoal = responses['application-academic-goal'] || ''
  const storedLocation = responses['application-academic-location'] || ''

  const resumeLessonId = resolveLegacyLessonId(storedLocation)
  const resumeLesson = resumeLessonId ? getAcademicLesson(resumeLessonId) : null

  const completedCount = ACADEMIC_LESSONS.filter((lesson) => isLessonCompleted(lesson, responses)).length
  const overviewLesson = resumeLesson || ACADEMIC_LESSONS[0]

  const handleGoalChange = (value) => {
    if (typeof update !== 'function') return
    update((prev) => ({
      ...prev,
      responses: {
        ...(prev?.responses || {}),
        'application-academic-goal': value,
      },
    }))
  }

  return (
    <div className="aw2-page aw2-stack ac-home">
      <ApplicationCourseHeader
        trackId="academic"
        primary={resumeLesson
          ? { href: `#/application/academic/lesson/${resumeLesson.id}/study`,
              label: isJa ? `レッスン${Number(resumeLesson.id)}の続きへ` : `Resume lesson ${Number(resumeLesson.id)}` }
          : { href: '#/application/academic/lesson/01/study', label: isJa ? 'レッスン1を始める' : 'Start lesson 1' }}
        detail={isJa ? overviewLesson.jaTitle || overviewLesson.title : overviewLesson.title}
      />

      {invalidLessonRequested && (
        <div className="aw2-callout aw2-callout-amber" role="status">
          <strong className="aw2-callout-title">
            {isJa ? '指定されたレッスンが見つかりません' : 'Requested Lesson Not Found'}
          </strong>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            {isJa
              ? '下の10パート・32レッスンのカリキュラム一覧から学習したいレッスンを選んでください。'
              : 'Select any lesson from the 10-Part / 32-Lesson Curriculum Map below to begin or continue.'}
          </p>
        </div>
      )}

      <div className="ac-course-plan">
        <CourseOutline
          jump={{ id: "academic-tools", label: isJa ? '研究執筆のツール' : 'Writing and research tools' }}
          title={isJa ? 'カリキュラム' : 'Course outline'}
          detail={isJa
            ? `全${ACADEMIC_PARTS.length}部・${ACADEMIC_LESSONS.length}レッスン`
            : `${ACADEMIC_PARTS.length} parts · ${ACADEMIC_LESSONS.length} lessons`}
          groups={ACADEMIC_PARTS.map((part) => {
            const lessons = getPartLessons(part.id)
            const practiced = lessons.filter((lesson) => isLessonCompleted(lesson, responses)).length
            return {
              id: part.id,
              title: isJa ? part.jaTitle : part.title,
              open: lessons.some((lesson) => lesson.id === overviewLesson.id),
              description: <>{isJa ? part.jaSummary : part.summary}<br />{isJa ? part.jaOutcome : part.outcome}</>,
              detail: practiced > 0
                ? (isJa ? `${practiced}/${lessons.length}件練習済み` : `${practiced}/${lessons.length} practiced`)
                : (isJa ? `${lessons.length}課` : `${lessons.length} lessons`),
              items: lessons.map((lesson) => ({
                number: lesson.id,
                title: isJa ? lesson.jaTitle || lesson.title : lesson.title,
                description: isJa ? lesson.jaSubtitle || lesson.subtitle : lesson.subtitle,
                detail: [
                  lesson.estMinutes && (isJa ? `${lesson.estMinutes}分` : `${lesson.estMinutes} min`),
                  isLessonCompleted(lesson, responses) && (isJa ? '練習済み' : 'Practiced'),
                ].filter(Boolean).join(' · '),
                href: `#/application/academic/lesson/${lesson.id}/study`,
                secondary: { href: `#/application/academic/lesson/${lesson.id}/practice`, label: isJa ? '実践' : 'Practice' },
              })),
            }
          })}
        />
        <CourseLinks id="academic-tools" title={isJa ? '研究執筆のツール' : 'Writing and research tools'} items={[
          { href: '#/application/academic/language', title: isJa ? '学術英語の表現' : 'Academic Language Studio',
            description: isJa ? '主張を支える動詞や、根拠に合った言い回しを選びます。' : 'Find the right reporting verb or phrase for the claim you want to make.' },
          { href: '#/application/academic/workshops', title: isJa ? '論文執筆ワークショップ' : 'Manuscript workshops',
            description: isJa ? '研究データから論文の各セクションを組み立てます。' : 'Draft a paper section by section using a simulated research dataset.' },
          { href: '#/application/academic/sources', title: isJa ? '論文と参考資料' : 'Papers and references',
            description: isJa ? '公開論文や大学講義、執筆・出版ガイドラインを参照します。' : 'Browse open papers, university lectures, and publishing guidelines.' },
        ]} />
      </div>
      <details className="ac-options">
        <summary>{isJa ? '執筆目標と進捗' : 'My writing goal and progress'}</summary>
        <div className="ac-goal">
          <label htmlFor={goalInputId}>{isJa ? '今取り組んでいる執筆目標' : 'What are you working on?'}</label>
          <input id={goalInputId} className="aw2-input" type="text" maxLength={300}
            value={storedGoal} onChange={(event) => handleGoalChange(event.target.value)}
            placeholder={isJa ? '例：最初の論文のMethodsを書く' : 'e.g., Draft the methods section of my first paper'} />
          <label>
            {isJa ? `${ACADEMIC_LESSONS.length}レッスン中${completedCount}件練習済み` : `${completedCount} of ${ACADEMIC_LESSONS.length} lessons practiced`}
            <progress value={completedCount} max={ACADEMIC_LESSONS.length} />
          </label>
        </div>
      </details>

      <footer className="aw2-colophon">
        {isJa
          ? '下書きはこのブラウザ内に保存されます。実例論文は検証済み CC BY 4.0 オープンアクセス本文、ワークショップのデータセットは練習用の模擬事例です。'
          : 'Drafts save locally in this browser. Published exemplars draw from verified CC BY 4.0 full texts; workshop datasets are simulated for practice.'}
      </footer>
    </div>
  )
}

export default function AcademicCourse({ route, learning, update }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const safeLearning = learning || { responses: {} }
  const safeUpdate = typeof update === 'function' ? update : () => {}
  const section = route?.section || 'home'

  const resolvedLesson = section === 'lesson' ? getAcademicLesson(route?.lesson) : null
  const invalidLessonRequested =
    Boolean(route?.invalidLesson) || (section === 'lesson' && !resolvedLesson)

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = resolveDocumentTitle(route, resolvedLesson, isJa)
    }
  }, [route?.path, section, route?.lesson, route?.mode, route?.fn, route?.tab, route?.case, route?.stage, resolvedLesson, language])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      scrollCourseTop()
    }
  }, [section, route?.lesson, route?.mode, route?.fn, route?.tab])

  if (section === 'lesson' && resolvedLesson) {
    return (
      <AcademicLessonStudio
        lesson={resolvedLesson}
        mode={route?.mode === 'practice' ? 'practice' : 'study'}
        learning={safeLearning}
        update={safeUpdate}
      />
    )
  }

  if (section === 'language') {
    return (
      <AcademicLanguageStudio
        initialFunctionId={route?.fn}
        initialTab={route?.tab}
      />
    )
  }

  if (section === 'workshops') {
    return (
      <AcademicWorkshopStudio
        initialCase={route?.case || ''}
        initialStage={parseStageProp(route?.stage)}
        learning={safeLearning}
        update={safeUpdate}
        onSelectWorkshop={(slug, step) => {
          if (typeof window !== 'undefined') {
            window.location.hash =
              '#/application/academic/workshops?case=' +
              encodeURIComponent(slug) +
              '&stage=' +
              encodeURIComponent(String(step))
          }
        }}
      />
    )
  }

  if (section === 'sources') {
    return (
      <AcademicSourceRegistry
        initialTab={route?.tab}
      />
    )
  }

  return (
    <CourseOverviewHub
      learning={safeLearning}
      update={safeUpdate}
      invalidLessonRequested={invalidLessonRequested}
    />
  )
}
