import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLanguage } from './Language'
import { TOEIC_PARTS, TOEIC_SECTIONS, toeicHash, toeicPartByNumber, toeicSectionById } from './toeic/toeicNavigation'
import {
  clearActiveMockCheckpoint,
  getDueMistakes,
  loadToeicState,
  recordItemOutcomes,
  recordLastVisited,
  recordPracticeResult,
  saveActiveMockCheckpoint,
  saveDiagnosticResult,
  saveMockCompletion,
  saveToeicState,
  skipDiagnostic,
  toggleBookmark,
  toggleLessonComplete,
} from './toeic/toeicState'
import {
  getAllMockCatalog,
  getAllPracticeCatalog,
  isDraftPractice,
  isDraftMock,
  loadMockLauncherPayload,
  loadPracticeTaskPayload,
} from './toeic/bankLoader'
import { getStudyLessonById, getStudyLessons } from './toeic/study/index'
import { getPracticeTaskById } from './toeic/practice/index'
import { getMockLauncherById } from './toeic/mocks/index'
import ToeicOverview from './toeic/ToeicOverview'
import ToeicListeningGuide from './toeic/ToeicListeningGuide'
import ToeicReadingGuide from './toeic/ToeicReadingGuide'
import ToeicStudyLessonView from './toeic/ToeicStudyLessonView'
import ToeicPracticeRunner from './toeic/ToeicPracticeRunner'
import ToeicMockEngine from './toeic/ToeicMockEngine'
import ToeicGuidedWalkthrough from './toeic/ToeicGuidedWalkthrough'
import ToeicReviewHub from './toeic/ToeicReviewHub'
import ToeicIcon from './toeic/components/ToeicIcons'
import { REF_ART_SVG } from './ielts/ref/refArtSvg.js'
import './toeic/toeic.css'

function DraftNotice({ language, onBackHref }) {
  const ja = language === 'ja'
  return (
    <div className="callout late">
      <h2>{ja ? 'この教材は準備中です' : 'Not available yet'}</h2>
      <p>{ja ? '公開に向けて確認中です。すでに公開されている問題は引き続き利用できます。' : 'This material is still being prepared. The existing Study and Practice sets and Mock Form 01 are available.'}</p>
      <div className="studyFoot">
        <a className="action" href={toeicHash('listening', { mode: 'study', lesson: 'l2-indirect-responses' })}>
          <span>{ja ? 'Part 2 を学習する' : 'Study Part 2'}</span>
          <ToeicIcon name="arrow-right" />
        </a>
        {onBackHref && (
          <a className="bare" href={onBackHref}>
            <span>{ja ? '戻る' : 'Back'}</span>
          </a>
        )}
      </div>
    </div>
  )
}

function ToeicHome({ language }) {
  const ja = language === 'ja'

  return (
    <div className="tc-home-hub">
      <div className="tc-home-title">
        <h1 aria-label="TOEIC Listening & Reading">TOEIC</h1>
        <span className="tc-home-sub">Listening &amp; Reading</span>
      </div>

      <a className="tc-hub-card tc-hub-row" href={toeicHash('overview')}>
        <ToeicIcon name="compass" className="tc-hub-icon" />
        <strong>{ja ? 'TOEIC のすべて' : 'Everything about TOEIC'}</strong>
        <ToeicIcon name="arrow-right" className="tc-hub-arrow" />
      </a>

      <div className="tc-skill-grid">
        <a className="tc-hub-card tc-skill-tile is-listening" href={toeicHash('listening')}>
          <div>
            <h2>{ja ? 'リスニング' : 'Listening'}</h2>
            <p className="tc-skill-meta">{ja ? 'Part 1-4 · 100問' : 'Parts 1-4 · 100 Qs'}</p>
            <ToeicIcon name="arrow-right" className="tc-hub-arrow" />
          </div>
          <img alt="" src={REF_ART_SVG.skillListening} />
        </a>

        <a className="tc-hub-card tc-skill-tile is-reading" href={toeicHash('reading')}>
          <div>
            <h2>{ja ? 'リーディング' : 'Reading'}</h2>
            <p className="tc-skill-meta">{ja ? 'Part 5-7 · 100問' : 'Parts 5-7 · 100 Qs'}</p>
            <ToeicIcon name="arrow-right" className="tc-hub-arrow" />
          </div>
          <img alt="" src={REF_ART_SVG.skillReading} />
        </a>
      </div>

      <a className="tc-hub-card tc-hub-row" href={toeicHash('mocks')}>
        <ToeicIcon name="clipboard-check" className="tc-hub-icon" />
        <strong>{ja ? '模擬試験' : 'Mock tests'}</strong>
        <span>{ja ? 'ガイド付き・本番模試' : 'Guided & simulated'}</span>
        <ToeicIcon name="arrow-right" className="tc-hub-arrow" />
      </a>
    </div>
  )
}

function SkillSectionView({
  section,
  route,
  state,
  onToggleLesson,
  onToggleBookmark,
  onRecordPractice,
  language,
}) {
  const ja = language === 'ja'
  const activeMode = route.mode === 'practice' || route.task ? 'practice' : 'study'
  const selectedPart = route.part ?? null

  // Resolve target task when entering a part in Practice mode directly (just like the prototype!)
  const targetTaskId = useMemo(() => {
    if (route.task) return route.task
    if (activeMode === 'practice' && selectedPart && selectedPart >= 1) {
      const partTasks = getAllPracticeCatalog(section, selectedPart)
      return partTasks.find(task => !isDraftPractice(task.id))?.id || null
    }
    return null
  }, [activeMode, route.task, section, selectedPart])

  const [loadedTask, setLoadedTask] = useState(() => (targetTaskId ? getPracticeTaskById(targetTaskId) : null))
  const [loadingTask, setLoadingTask] = useState(false)

  useEffect(() => {
    let cancelled = false
    if (!targetTaskId || isDraftPractice(targetTaskId)) {
      setLoadedTask(null)
      return undefined
    }
    const syncFound = getPracticeTaskById(targetTaskId)
    if (syncFound) {
      setLoadedTask(syncFound)
      return undefined
    }
    setLoadingTask(true)
    loadPracticeTaskPayload(targetTaskId)
      .then((res) => {
        if (!cancelled) {
          setLoadedTask(res)
          setLoadingTask(false)
        }
      })
      .catch(() => {
        if (!cancelled) setLoadingTask(false)
      })
    return () => {
      cancelled = true
    }
  }, [targetTaskId])

  // Direct Study Lesson (when ?lesson= or ?part= is given)
  if (activeMode === 'study' && (route.lesson || selectedPart !== null)) {
    const partLessons = selectedPart !== null ? getStudyLessons(section, selectedPart) : []
    const lesson = route.lesson ? getStudyLessonById(route.lesson) : partLessons[0]
    if (lesson) {
      const samePartLessons = getStudyLessons(section, lesson.part)
      const allSecLessons = getStudyLessons(section)
      const idx = allSecLessons.findIndex((item) => item.id === lesson.id)
      const nextLesson = idx >= 0 && idx < allSecLessons.length - 1 ? allSecLessons[idx + 1] : null
      return (
        <ToeicStudyLessonView
          key={lesson.id}
          lesson={lesson}
          section={section}
          partLessons={samePartLessons}
          isCompleted={state.completedLessons.includes(lesson.id)}
          isBookmarked={state.bookmarks.includes(lesson.id)}
          onToggleComplete={onToggleLesson}
          onToggleBookmark={onToggleBookmark}
          nextLesson={nextLesson}
          language={language}
        />
      )
    }
  }

  // Direct Practice Booklet (when ?task= or ?part= is given)
  if (activeMode === 'practice' && targetTaskId) {
    if (isDraftPractice(targetTaskId)) {
      return <DraftNotice language={language} onBackHref={toeicHash(section, { mode: 'practice', part: selectedPart })} />
    }
    if (loadingTask) {
      return <p className="mute late">{ja ? '読み込み中...' : 'Loading practice set...'}</p>
    }
    if (loadedTask) {
      const partTasks = getAllPracticeCatalog(section, loadedTask.part).filter(task => !isDraftPractice(task.id))
      const pos = partTasks.findIndex((c) => c.id === loadedTask.id)
      const nextTask = pos >= 0 && pos < partTasks.length - 1 ? partTasks[pos + 1] : null
      return (
        <ToeicPracticeRunner
          key={loadedTask.id}
          task={loadedTask}
          partTasks={partTasks}
          onRecordResult={onRecordPractice}
          nextTask={nextTask}
          language={language}
        />
      )
    }
  }

  // IELTS-style Skill Entrance (Listening / Reading) with gliding Study | Practice slider
  const sectionParts = TOEIC_PARTS.filter((p) => p.section === section)
  const sectionMeta = toeicSectionById(section)
  const sectionPractice = useMemo(() => getAllPracticeCatalog(section), [section])

  return (
    <div className="tc-index-page">
      <div className={`tc-skill-header is-${section}`}>
        <div>
          <h1>{ja ? sectionMeta.jaTitle : sectionMeta.title}</h1>
          <nav className="tabs" aria-label="Lesson mode" data-mode={activeMode}>
            <a href={toeicHash(section, { mode: 'study' })} aria-current={activeMode === 'study' ? 'page' : undefined}>
              <ToeicIcon name="book-open" />
              <span>Study</span>
            </a>
            <a href={toeicHash(section, { mode: 'practice' })} aria-current={activeMode === 'practice' ? 'page' : undefined}>
              <ToeicIcon name="headphones" />
              <span>Practice</span>
            </a>
          </nav>
        </div>
        <img
          src={section === 'listening' ? REF_ART_SVG.skillListening : REF_ART_SVG.skillReading}
          alt=""
        />
      </div>

      {activeMode === 'study' ? (
        section === 'listening' ? (
          <ToeicListeningGuide language={language} />
        ) : (
          <ToeicReadingGuide language={language} />
        )
      ) : (
        <>
          <p className="tc-practice-lead">
            {section === 'listening'
              ? (ja
                  ? 'パートを選んで実践セットに取り組みます。音声を聞き、マークシートで解答して解説を確認しましょう。'
                  : 'Choose a part and open a practice set. Listen to the recordings, mark your answers and review the evidence.')
              : (ja
                  ? 'パートを選んで読解・文法セットに取り組みます。目標時間を意識して解き、すべての根拠を確認しましょう。'
                  : 'Choose a part and open a practice set. Work through realistic workplace items and verify every answer against the text.')}
          </p>

          <div className="tc-part-list">
            {sectionParts.map((p) => {
              const partTasks = sectionPractice.filter((t) => t.part === p.number && !isDraftPractice(t.id))
              const done =
                partTasks.length > 0 && partTasks.some((t) => Boolean(state.practiceHistory[t.id]))

              const desc = ja
                ? `${partTasks.length} セット · ${p.count}問構成 (${p.range})`
                : `${partTasks.length} ${partTasks.length === 1 ? 'set' : 'sets'} · ${p.count} exam questions (${p.range})`

              return (
                <a
                  key={p.number}
                  href={toeicHash(section, { mode: 'practice', part: p.number })}
                  className="tc-part-item"
                >
                  <span className="tc-part-num">Part {p.number}</span>
                  <div className="tc-part-copy">
                    <strong>{ja ? p.jaName : p.name}</strong>
                    <p>{desc}</p>
                  </div>
                  {done && <ToeicIcon name="check" className="tc-part-done" />}
                  <ToeicIcon name="chevron-right" className="tc-part-chev" />
                </a>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

function MocksHubView({
  route,
  state,
  onSaveCheckpoint,
  onClearCheckpoint,
  onCompleteMock,
  onCompleteDiagnostic,
  onSkipDiagnostic,
  language,
}) {
  const ja = language === 'ja'
  const catalog = useMemo(() => getAllMockCatalog(), [])
  const dueCount = useMemo(() => getDueMistakes(state).length, [state])
  const isGuided = route.form === 'guided-walkthrough'
  const [loadedLauncher, setLoadedLauncher] = useState(() => {
    if (isGuided) return getMockLauncherById('mock-form-01')
    return route.form ? getMockLauncherById(route.form) : null
  })
  const [loadingForm, setLoadingForm] = useState(false)

  useEffect(() => {
    let cancelled = false
    const targetId = isGuided ? 'mock-form-01' : route.form
    if (!targetId || (!isGuided && isDraftMock(targetId))) {
      setLoadedLauncher(null)
      return undefined
    }
    const syncFound = getMockLauncherById(targetId)
    if (syncFound) {
      setLoadedLauncher(syncFound)
      return undefined
    }
    setLoadingForm(true)
    loadMockLauncherPayload(targetId)
      .then((res) => {
        if (!cancelled) {
          setLoadedLauncher(res)
          setLoadingForm(false)
        }
      })
      .catch(() => {
        if (!cancelled) setLoadingForm(false)
      })
    return () => {
      cancelled = true
    }
  }, [route.form, isGuided])

  if (isGuided) {
    if (loadingForm) return <p className="mute late">{ja ? '読み込み中...' : 'Loading guided test...'}</p>
    if (loadedLauncher?.form) {
      return <ToeicGuidedWalkthrough form={loadedLauncher.form} language={language} />
    }
    return <DraftNotice language={language} onBackHref={toeicHash('mocks')} />
  }

  if (route.form) {
    if (isDraftMock(route.form)) {
      return <DraftNotice language={language} onBackHref={toeicHash('mocks')} />
    }
    if (loadingForm) return <p className="mute late">{ja ? '読み込み中...' : 'Loading exam form...'}</p>
    if (loadedLauncher) {
      const parentFormId = loadedLauncher.parentFormId || loadedLauncher.form.id
      const isDiag = loadedLauncher.mode === 'diagnostic'
      return (
        <ToeicMockEngine
          key={loadedLauncher.id}
          form={loadedLauncher.form}
          launcherId={loadedLauncher.id}
          mode={loadedLauncher.mode}
          exposedInfo={state.exposedForms[parentFormId] || null}
          savedCheckpoint={state.activeMock}
          onSaveCheckpoint={onSaveCheckpoint}
          onClearCheckpoint={onClearCheckpoint}
          onComplete={(report, outcomes) => {
            if (isDiag) onCompleteDiagnostic(report, outcomes)
            else onCompleteMock(report, outcomes)
          }}
          onSkipDiagnostic={
            isDiag
              ? () => {
                  onSkipDiagnostic()
                  window.location.hash = toeicHash('home')
                }
              : null
          }
          onExit={() => {
            window.location.hash = toeicHash('mocks')
          }}
          language={language}
        />
      )
    }
  }

  const liveMocks = catalog.filter((launcher) => !isDraftMock(launcher.id))
  const upcomingMocks = catalog.filter((launcher) => isDraftMock(launcher.id))

  return (
    <section className="tc-index-page tc-mocks-hub" aria-label="TOEIC Mock Tests">
      <div className="split">
        <div>
          <h1 className="tc-mocks-h1">{ja ? '模擬試験' : 'Mock tests'}</h1>
          <p className="tc-mocks-sub">
            {ja ? 'Listening & Reading · ガイド付き模試・本番模試' : 'Listening & Reading · Guided & simulated'}
          </p>
        </div>
        <a href={toeicHash('home', { task: 'review' })} className="bare">
          <span>{ja ? `間違いノート (${dueCount})` : `Review (${dueCount})`}</span>
          <ToeicIcon name="chevron-right" />
        </a>
      </div>

      {state.activeMock && !isDraftMock(state.activeMock.launcherId || state.activeMock.formId) && (
        <a
          href={toeicHash('mocks', { form: state.activeMock.launcherId || state.activeMock.formId })}
          className="tc-resume-pill"
        >
          <span>{ja ? '途中の模試を再開する' : 'Resume current test'}</span>
          <ToeicIcon name="arrow-right" />
        </a>
      )}

      <div className="tc-part-list tc-mocks-list">
        <a href={toeicHash('mocks', { form: 'guided-walkthrough' })} className="tc-part-item">
          <div className="tc-part-copy">
            <strong>{ja ? 'ガイド付き模試' : 'Guided test'}</strong>
            <p>
              {ja
                ? '全7パートを自分のペースで体験します。音声の一時停止・聞き直し、ヒントと根拠解説付き。'
                : 'Work through all 7 parts at your own pace with replayable audio, coaching hints and annotated evidence.'}
            </p>
          </div>
          <small className="tc-mock-meta">{ja ? '全7パート · ガイド付き' : 'Full exam · Guided'}</small>
          <ToeicIcon name="chevron-right" className="tc-part-chev" />
        </a>

        {liveMocks.map((launcher) => (
          <a
            key={launcher.id}
            href={toeicHash('mocks', { form: launcher.id })}
            className="tc-part-item"
          >
            <div className="tc-part-copy">
              <strong>{ja ? launcher.jaTitle : launcher.title}</strong>
              <p>{ja ? launcher.jaSummary : launcher.summary}</p>
            </div>
            <small className="tc-mock-meta">{ja ? launcher.jaBadge : launcher.badge}</small>
            <ToeicIcon name="chevron-right" className="tc-part-chev" />
          </a>
        ))}
      </div>

      {upcomingMocks.length > 0 && (
        <details className="fold tc-upcoming-mocks">
          <summary>
            <span>
              {ja
                ? `追加予定の未見模試 (${upcomingMocks.length})`
                : `Upcoming unseen forms (${upcomingMocks.length})`}
            </span>
            <ToeicIcon name="chevron-down" />
          </summary>
          <div className="tc-part-list">
            {upcomingMocks.map((launcher) => (
              <a
                key={launcher.id}
                href={toeicHash('mocks', { form: launcher.id })}
                className="tc-part-item is-upcoming"
              >
                <div className="tc-part-copy">
                  <strong>{ja ? launcher.jaTitle : launcher.title}</strong>
                  <p>{ja ? launcher.jaSummary : launcher.summary}</p>
                </div>
                <small className="tc-mock-meta">{ja ? '準備中' : 'Coming soon'}</small>
                <ToeicIcon name="chevron-right" className="tc-part-chev" />
              </a>
            ))}
          </div>
        </details>
      )}

      {state.mockAttempts.length > 0 && (
        <details className="fold">
          <summary>
            <span>{ja ? `過去の模試記録 (${state.mockAttempts.length})` : `Past attempts (${state.mockAttempts.length})`}</span>
            <ToeicIcon name="chevron-down" />
          </summary>
          <div>
            {state.mockAttempts.slice(0, 12).map((item) => (
              <div key={item.id} className="choice-line">
                <div>
                  <strong>{ja && item.jaFormTitle ? item.jaFormTitle : item.formTitle}</strong>
                  <p className="mute sm">
                    {item.totalL > 0 ? `L ${item.rawL}/${item.totalL}` : ''}
                    {item.totalL > 0 && item.totalR > 0 ? ' · ' : ''}
                    {item.totalR > 0 ? `R ${item.rawR}/${item.totalR}` : ''}
                    {' · '}
                    {item.completedAt ? item.completedAt.slice(0, 10) : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </details>
      )}
    </section>
  )
}

export default function ToeicCourse({ route }) {
  const { language } = useLanguage()
  const ja = language === 'ja'
  const [state, setState] = useState(loadToeicState)

  const area = route.area === 'home' || TOEIC_SECTIONS.some((item) => item.id === route.area) ? route.area : 'home'
  const sectionMeta = toeicSectionById(area)

  const updateState = useCallback(
    (updater) => {
      setState((prev) => {
        const next = updater(prev)
        saveToeicState(next)
        return next
      })
    },
    [],
  )

  useEffect(() => {
    if (area === 'listening' || area === 'reading') {
      updateState((prev) =>
        recordLastVisited(prev, {
          area,
          part: route.part ?? null,
          mode: route.mode || (route.task ? 'practice' : 'study'),
          lessonId: route.lesson || null,
          taskId: route.task || null,
        }),
      )
    }
  }, [area, route.lesson, route.mode, route.part, route.task, updateState])

  const handleSaveCheckpoint = useCallback((cp) => updateState((prev) => saveActiveMockCheckpoint(prev, cp)), [updateState])
  const handleClearCheckpoint = useCallback(() => updateState((prev) => clearActiveMockCheckpoint(prev)), [updateState])
  const handleCompleteMock = useCallback((report, outcomes) => updateState((prev) => saveMockCompletion(prev, report, outcomes)), [updateState])
  const handleCompleteDiagnostic = useCallback(
    (report, outcomes) => updateState((prev) => saveDiagnosticResult(prev, { ...report, outcomes })),
    [updateState],
  )
  const handleSkipDiagnostic = useCallback(() => updateState((prev) => skipDiagnostic(prev)), [updateState])

  const showReviewHub = area === 'home' && route.task === 'review'

  return (
    <div className="aw-page tc-page" lang={ja ? 'ja' : 'en'}>
      {area !== 'home' && (
        <nav className="cn-sr-only" aria-label="TOEIC course breadcrumb">
          <a href="#/application/tests">English Tests</a>
          <a href={toeicHash('home')}>TOEIC L&amp;R</a>
          <span>{sectionMeta.title}</span>
        </nav>
      )}

      {showReviewHub && (
        <ToeicReviewHub
          state={state}
          language={language}
          onMarkReviewed={(item) =>
            updateState((prev) =>
              recordItemOutcomes(prev, [
                { itemId: item.itemId, part: item.part, section: item.section, skill: item.skill, ok: true },
              ]),
            )
          }
        />
      )}

      {area === 'home' && !showReviewHub && <ToeicHome language={language} />}

      {area === 'overview' && <ToeicOverview language={language} />}

      {(area === 'listening' || area === 'reading') && (
        <SkillSectionView
          key={area}
          section={area}
          route={route}
          state={state}
          onToggleLesson={(lessonId) => updateState((prev) => toggleLessonComplete(prev, lessonId))}
          onToggleBookmark={(id) => updateState((prev) => toggleBookmark(prev, id))}
          onRecordPractice={(payload) => updateState((prev) => recordPracticeResult(prev, payload))}
          language={language}
        />
      )}

      {area === 'mocks' && (
        <MocksHubView
          route={route}
          state={state}
          onSaveCheckpoint={handleSaveCheckpoint}
          onClearCheckpoint={handleClearCheckpoint}
          onCompleteMock={handleCompleteMock}
          onCompleteDiagnostic={handleCompleteDiagnostic}
          onSkipDiagnostic={handleSkipDiagnostic}
          language={language}
        />
      )}
    </div>
  )
}
