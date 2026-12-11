import { useState } from 'react'
import { CourseDirectory } from './CourseNavigation'
import { useLanguage } from './Language'
import {
  TOEIC_PARTS,
  TOEIC_SECTIONS,
  toeicHash,
  toeicSectionById,
} from './toeic/toeicNavigation'
import {
  formatMmSs,
  loadToeicState,
  recordPracticeResult,
  saveMockCompletion,
  saveToeicState,
  toggleLessonComplete,
} from './toeic/toeicState'
import ToeicOverview from './toeic/ToeicOverview'
import ToeicStudyLessonView from './toeic/ToeicStudyLessonView'
import ToeicPracticeRunner from './toeic/ToeicPracticeRunner'
import ToeicMockEngine from './toeic/ToeicMockEngine'
import { ALL_TOEIC_STUDY_LESSONS, getStudyLessonById, getStudyLessons } from './toeic/study/index'
import { ALL_TOEIC_PRACTICE_TASKS, getPracticeTaskById, getPracticeTasks } from './toeic/practice/index'
import { getMockLauncherById, TOEIC_MOCK_LAUNCHERS } from './toeic/mocks/index'
import './toeic/toeic.css'

function countTaskItems(task) {
  if (task.kind === 'part1' || task.kind === 'part2' || task.kind === 'part5') {
    return task.items?.length || 0
  }
  if (task.kind === 'part6') return task.blanks?.length || 0
  return task.questions?.length || 0
}

function formatLessonPartMeta(lesson, ja) {
  if (lesson.part === 0) return ja ? '基礎スキル' : 'Core Skills'
  return `Part ${lesson.part}`
}

function formatMockMode(mode, ja) {
  if (mode === 'listening') return ja ? 'リスニング' : 'Listening'
  if (mode === 'reading') return ja ? 'リーディング' : 'Reading'
  return ja ? '全200問' : 'Full Exam'
}

function ToeicHome({ state, language }) {
  const ja = language === 'ja'
  const completedCount = state.completedLessons.length
  const practicedCount = Object.keys(state.practiceHistory).length
  const mockCount = state.mockAttempts.length
  const hasStarted = completedCount > 0 || practicedCount > 0 || mockCount > 0

  const progressSegments = []
  if (completedCount > 0) {
    progressSegments.push(
      ja
        ? `学習レッスン ${completedCount}/${ALL_TOEIC_STUDY_LESSONS.length} 完了`
        : `${completedCount}/${ALL_TOEIC_STUDY_LESSONS.length} lessons completed`,
    )
  }
  if (practicedCount > 0) {
    progressSegments.push(
      ja
        ? `演習セット ${practicedCount}/${ALL_TOEIC_PRACTICE_TASKS.length} 記録`
        : `${practicedCount}/${ALL_TOEIC_PRACTICE_TASKS.length} practice sets completed`,
    )
  }
  if (mockCount > 0) {
    progressSegments.push(
      ja ? `模試 ${mockCount} 回受験` : `${mockCount} mock ${mockCount === 1 ? 'attempt' : 'attempts'}`,
    )
  }

  return (
    <>
      <header className="tc-masthead">
        <h1>TOEIC Listening &amp; Reading</h1>
        <p className="tc-masthead-sub">
          {ja
            ? '全200問 · 120分 · 職場と日常の実践リスニング＆リーディング'
            : '200 questions · 120 minutes · Workplace Listening & Reading'}
        </p>
        {hasStarted && (
          <p className="tc-progress-line">{progressSegments.join(' · ')}</p>
        )}
      </header>

      <CourseDirectory
        label="TOEIC course sections"
        items={TOEIC_SECTIONS.map((section) => ({
          id: section.id,
          title: ja ? section.jaTitle : section.title,
          icon: section.icon,
          tone: 'blue',
          summary: ja ? section.jaSummary : section.summary,
          href: toeicHash(section.id),
        }))}
      />
    </>
  )
}

function SkillSectionView({ section, route, state, onToggleLesson, onRecordPractice, language }) {
  const ja = language === 'ja'
  const activeMode = route.mode === 'practice' || route.task ? 'practice' : 'study'
  const allSectionLessons = getStudyLessons(section)
  const allSectionTasks = getPracticeTasks(section)

  const candidateLesson = route.lesson ? getStudyLessonById(route.lesson) : null
  const openLesson =
    candidateLesson && allSectionLessons.some((item) => item.id === candidateLesson.id)
      ? candidateLesson
      : null

  if (openLesson && activeMode === 'study') {
    const idx = allSectionLessons.findIndex((item) => item.id === openLesson.id)
    const nextLesson = idx >= 0 ? allSectionLessons[idx + 1] ?? null : null
    return (
      <ToeicStudyLessonView
        key={openLesson.id}
        lesson={openLesson}
        section={section}
        isCompleted={state.completedLessons.includes(openLesson.id)}
        onToggleComplete={onToggleLesson}
        nextLesson={nextLesson}
        language={language}
      />
    )
  }

  const candidateTask = route.task ? getPracticeTaskById(route.task) : null
  const openTask =
    candidateTask && allSectionTasks.some((item) => item.id === candidateTask.id)
      ? candidateTask
      : null

  if (openTask && activeMode === 'practice') {
    return (
      <ToeicPracticeRunner
        key={openTask.id}
        task={openTask}
        previousRecord={state.practiceHistory[openTask.id]}
        onRecordResult={onRecordPractice}
        language={language}
      />
    )
  }

  const sectionParts = TOEIC_PARTS.filter((p) => p.section === section)
  const hasFoundations = activeMode === 'study' && allSectionLessons.some((l) => l.part === 0)
  const validPart =
    route.part !== undefined &&
    ((route.part === 0 && hasFoundations) || sectionParts.some((p) => p.number === route.part))
      ? route.part
      : null

  const selectedPartMeta = validPart && validPart > 0
    ? sectionParts.find((p) => p.number === validPart)
    : null
  const lessons = getStudyLessons(section, validPart)
  const tasks = getPracticeTasks(section, validPart)

  return (
    <div>
      <header className="tc-page-head">
        <div className="tc-page-head-row">
          <div>
            <p className="tc-page-meta">
              {section === 'listening'
                ? (ja ? 'Parts 1-4 · 100問 · 約45分 · 米英加豪4か国発音' : 'Parts 1-4 · 100 questions · ~45 minutes · US, UK, CA & AU voices')
                : (ja ? 'Parts 5-7 · 100問 · 75分 · 短文・長文穴埋め・複数文書読解' : 'Parts 5-7 · 100 questions · 75 minutes · Sentences, texts & passages')}
            </p>
            <h1>
              {section === 'listening'
                ? (ja ? 'リスニング (Listening)' : 'Listening')
                : (ja ? 'リーディング (Reading)' : 'Reading')}
            </h1>
          </div>

          <nav className="tc-segmented" aria-label={ja ? '学習・演習の切り替え' : 'Switch Study or Practice'}>
            <a
              href={toeicHash(section, { mode: 'study' })}
              className={activeMode === 'study' ? 'is-active' : ''}
              aria-current={activeMode === 'study' ? 'page' : undefined}
            >
              {ja ? '学習' : 'Study'}
            </a>
            <a
              href={toeicHash(section, { mode: 'practice' })}
              className={activeMode === 'practice' ? 'is-active' : ''}
              aria-current={activeMode === 'practice' ? 'page' : undefined}
            >
              {ja ? '演習' : 'Practice'}
            </a>
          </nav>
        </div>
      </header>

      {/* Interactive Part Filter Strip with full Part names */}
      <div className="tc-filter-bar">
        <nav className="tc-filter-row" aria-label={ja ? 'パートで絞り込み' : 'Filter by Part'}>
          <a
            href={toeicHash(section, { mode: activeMode })}
            className={`tc-part-tab${validPart === null ? ' is-active' : ''}`}
          >
            {ja ? '全パート' : 'All Parts'}
          </a>
          {hasFoundations && (
            <a
              href={toeicHash(section, { mode: activeMode, part: 0 })}
              className={`tc-part-tab${validPart === 0 ? ' is-active' : ''}`}
            >
              {ja ? '基礎スキル' : 'Core Skills'}
            </a>
          )}
          {sectionParts.map((part) => (
            <a
              key={part.number}
              href={toeicHash(section, { mode: activeMode, part: part.number })}
              className={`tc-part-tab${validPart === part.number ? ' is-active' : ''}`}
            >
              Part {part.number}: {part.name}
            </a>
          ))}
        </nav>

        {selectedPartMeta && (
          <p className="tc-part-brief">
            {selectedPartMeta.range} ({selectedPartMeta.count} {ja ? '問' : 'questions'}) ·{' '}
            {ja ? selectedPartMeta.jaSummary : selectedPartMeta.summary}
          </p>
        )}
      </div>

      {/* Scannable Badge-Free Lesson / Practice Rows */}
      {activeMode === 'study' ? (
        <ul className="tc-row-list" aria-label={ja ? '学習レッスン一覧' : 'Study lessons'}>
          {lessons.map((lesson, index) => {
            const done = state.completedLessons.includes(lesson.id)
            return (
              <li key={lesson.id}>
                <a
                  className="tc-row-item"
                  href={toeicHash(section, { mode: 'study', lesson: lesson.id })}
                >
                  <span className="tc-row-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="tc-row-main">
                    <strong className="tc-row-title">
                      {ja ? lesson.jaTitle || lesson.title : lesson.title}
                    </strong>
                    <span className="tc-row-summary">
                      {ja ? lesson.jaSummary || lesson.summary : lesson.summary}
                    </span>
                    <span className="tc-row-sub">
                      {formatLessonPartMeta(lesson, ja)} · ~{lesson.minutes} {ja ? '分' : 'min'}
                    </span>
                  </span>
                  <span className="tc-row-end">
                    {done && <span className="tc-row-done">{ja ? '完了' : 'Done'}</span>}
                    <span className="tc-row-arrow" aria-hidden="true">→</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      ) : (
        <ul className="tc-row-list" aria-label={ja ? '演習セット一覧' : 'Practice sets'}>
          {tasks.map((task, index) => {
            const rec = state.practiceHistory[task.id]
            const count = countTaskItems(task)
            return (
              <li key={task.id}>
                <a
                  className="tc-row-item"
                  href={toeicHash(section, { mode: 'practice', task: task.id })}
                >
                  <span className="tc-row-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="tc-row-main">
                    <strong className="tc-row-title">
                      {ja ? task.jaTitle || task.title : task.title}
                    </strong>
                    <span className="tc-row-summary">
                      {ja ? task.jaSummary || task.summary : task.summary}
                    </span>
                    <span className="tc-row-sub">
                      Part {task.part} · {count} {ja ? '問' : 'questions'} ·{' '}
                      {ja ? `目安 ${formatMmSs(task.targetSeconds)}` : `${formatMmSs(task.targetSeconds)} pace`}
                    </span>
                  </span>
                  <span className="tc-row-end">
                    {rec ? (
                      <span className="tc-row-done">
                        {ja ? `最高 ${rec.bestCorrect}/${rec.total}` : `${rec.bestCorrect}/${rec.total} best`}
                      </span>
                    ) : (
                      <span>{ja ? '開始' : 'Start'}</span>
                    )}
                    <span className="tc-row-arrow" aria-hidden="true">→</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function MocksHubView({ route, state, onCompleteMock, language }) {
  const ja = language === 'ja'
  const activeLauncher = route.form ? getMockLauncherById(route.form) : null

  if (activeLauncher) {
    return (
      <ToeicMockEngine
        key={activeLauncher.id}
        form={activeLauncher.form}
        mode={activeLauncher.mode}
        onComplete={onCompleteMock}
        onExit={() => {
          window.location.hash = toeicHash('mocks')
        }}
        language={language}
      />
    )
  }

  return (
    <div>
      <header className="tc-page-head">
        <p className="tc-page-meta">
          {ja
            ? 'Form 01 · 1回再生リスニング · 75分リーディング · 書き込み禁止ルール対応'
            : 'Form 01 · Single-play Listening · 75-minute Reading · No booklet marking'}
        </p>
        <h1>Mock Tests</h1>
        <p className="tc-page-lead">
          {ja
            ? '日本の公開テストと同じ条件（リスニング100問の1回再生、リーディング100問の75分制限、問題用紙への書き込み禁止、Part 2の3択マークシート）で受験できます。全200問の通し受験またはセクション別模試を選択してください。'
            : 'Practice under Japan public test conditions: 100 single-play Listening questions, 100 Reading questions in 75 minutes, no highlighting during the test, and a right-hand OMR bubble rail.'}
        </p>
      </header>

      <section className="tc-section-first" aria-label={ja ? '模試の選択' : 'Available mock exams'}>
        <div className="tc-hairline-cols-3">
          {TOEIC_MOCK_LAUNCHERS.map((launcher) => (
            <div key={launcher.id} className="tc-launcher-card">
              <span className="tc-launcher-meta">
                {ja ? launcher.jaBadge || launcher.badge : launcher.badge}
              </span>
              <h2 className="tc-launcher-title">
                {ja ? launcher.jaTitle : launcher.title}
              </h2>
              <p className="tc-launcher-summary">
                {ja ? launcher.jaSummary : launcher.summary}
              </p>
              <div className="tc-launcher-foot">
                <a
                  className={`tc-btn tc-btn-block${launcher.mode === 'full' ? ' tc-btn-primary' : ''}`}
                  href={toeicHash('mocks', { form: launcher.id })}
                >
                  {ja ? '模試を開始 →' : 'Start Mock Exam →'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {state.mockAttempts.length > 0 && (
        <section className="tc-section">
          <div className="tc-section-head">
            <h2 className="tc-section-title">
              {ja ? '最近の模試記録' : 'Recent Mock Attempts'}
            </h2>
          </div>
          <div className="tc-table-wrap">
            <table className="tc-table">
              <thead>
                <tr>
                  <th>{ja ? '形式' : 'Exam'}</th>
                  <th>{ja ? '正答数' : 'Raw Score'}</th>
                  <th>{ja ? '参考スコア帯' : 'Estimated Score Range'}</th>
                  <th>{ja ? '受験日' : 'Date'}</th>
                </tr>
              </thead>
              <tbody>
                {state.mockAttempts.slice(0, 8).map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{ja && item.jaFormTitle ? item.jaFormTitle : item.formTitle}</strong>{' '}
                      ({formatMockMode(item.mode, ja)})
                    </td>
                    <td>
                      {item.totalL > 0 ? `L ${item.rawL}/${item.totalL}` : ''}
                      {item.totalL > 0 && item.totalR > 0 ? ' · ' : ''}
                      {item.totalR > 0 ? `R ${item.rawR}/${item.totalR}` : ''}
                    </td>
                    <td>
                      {item.mode === 'full'
                        ? `${item.totalLow}-${item.totalHigh}`
                        : item.lBand
                          ? `L ${item.lBand.low}-${item.lBand.high} (${item.lBand.cefr})`
                          : item.rBand
                            ? `R ${item.rBand.low}-${item.rBand.high} (${item.rBand.cefr})`
                            : '-'}
                    </td>
                    <td>{item.completedAt ? item.completedAt.slice(0, 10) : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  )
}

export default function ToeicCourse({ route }) {
  const { language } = useLanguage()
  const ja = language === 'ja'
  const [state, setState] = useState(() => loadToeicState())

  const area = TOEIC_SECTIONS.some((item) => item.id === route.area) ? route.area : 'home'
  const sectionMeta = toeicSectionById(area)
  const isWideMock = area === 'mocks' && Boolean(route.form && getMockLauncherById(route.form))

  const handleToggleLesson = (lessonId) => {
    setState((prev) => {
      const next = toggleLessonComplete(prev, lessonId)
      saveToeicState(next)
      return next
    })
  }

  const handleRecordPractice = (payload) => {
    setState((prev) => {
      const next = recordPracticeResult(prev, payload)
      saveToeicState(next)
      return next
    })
  }

  const handleCompleteMock = (report) => {
    setState((prev) => {
      const next = saveMockCompletion(prev, report)
      saveToeicState(next)
      return next
    })
  }

  return (
    <div className={`aw-page tc-page${area === 'home' ? ' cn-index' : ''}${isWideMock ? ' tc-page-wide' : ''}`} lang={ja ? 'ja' : 'en'}>
      {area !== 'home' && (
        <nav className="cn-sr-only" aria-label="TOEIC course breadcrumb">
          <a href="#/application/tests">English Tests</a>
          <a href={toeicHash('home')}>TOEIC L&amp;R</a>
          <span>{sectionMeta.title}</span>
        </nav>
      )}

      {area === 'home' && <ToeicHome state={state} language={language} />}
      {area === 'overview' && <ToeicOverview language={language} />}
      {(area === 'listening' || area === 'reading') && (
        <SkillSectionView
          key={area}
          section={area}
          route={route}
          state={state}
          onToggleLesson={handleToggleLesson}
          onRecordPractice={handleRecordPractice}
          language={language}
        />
      )}
      {area === 'mocks' && (
        <MocksHubView
          route={route}
          state={state}
          onCompleteMock={handleCompleteMock}
          language={language}
        />
      )}
    </div>
  )
}
