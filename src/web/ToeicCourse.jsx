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
  checkToeicAccess,
  getActiveToeicAccountId,
  setActiveToeicAccountId,
} from './toeic/entitlement'
import {
  getAllMockCatalog,
  getAllPracticeCatalog,
  loadMockLauncherPayload,
  loadPracticeTaskPayload,
} from './toeic/bankLoader'
import { getStudyLessonById, getStudyLessons } from './toeic/study/index'
import { getPracticeTaskById } from './toeic/practice/index'
import { getMockLauncherById } from './toeic/mocks/index'
import ToeicOverview from './toeic/ToeicOverview'
import ToeicStudyLessonView from './toeic/ToeicStudyLessonView'
import ToeicPracticeRunner from './toeic/ToeicPracticeRunner'
import ToeicMockEngine from './toeic/ToeicMockEngine'
import ToeicReviewHub from './toeic/ToeicReviewHub'
import ToeicEtsFooter from './toeic/components/ToeicEtsFooter'
import ToeicIcon from './toeic/components/ToeicIcons'
import './toeic/toeic.css'

const HERO_SKILLS = {
  1: ['An action or a finished arrangement?', '動作中か、完了した状態か？'],
  2: ['When a question is the answer', '質問で返す自然な応答'],
  3: ['Following two or three speakers', '会話の流れと最終決定'],
  4: ['Catching mid-talk updates', 'アナウンスの変更点をつかむ'],
  5: ['Reading the whole sentence frame', '文全体の骨格で品詞を決める'],
  6: ['Clues before and after the gap', '空欄の前後のつながりを読む'],
  7: ['Connecting clues across documents', '複数文書の手がかりを照合する'],
}

function AccessGateNotice({ access, language, onBackHref }) {
  const ja = language === 'ja'
  return (
    <div className="callout late">
      <h3>{ja ? '有料プラン対象コンテンツ' : 'Included in the full course'}</h3>
      <p>{ja ? access.jaMessage : access.message}</p>
      <div className="studyFoot">
        <a className="action" href={toeicHash('listening', { mode: 'study', lesson: 'l2-indirect-responses' })}>
          <span>{ja ? '無料サンプル (Part 2)' : 'Try Part 2 sample'}</span>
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

function ToeicHome({ state, language }) {
  const ja = language === 'ja'
  const [homeMode, setHomeMode] = useState('study')
  const completedSet = useMemo(() => new Set(state.completedLessons), [state.completedLessons])
  const allPractice = useMemo(() => getAllPracticeCatalog(), [])

  const resumePart =
    state.lastVisited?.part && state.lastVisited.part >= 1 && state.lastVisited.part <= 7
      ? state.lastVisited.part
      : 2
  const resumeMeta = toeicPartByNumber(resumePart)
  const resumeHeroTitle =
    homeMode === 'study'
      ? (ja ? HERO_SKILLS[resumePart][1] : HERO_SKILLS[resumePart][0])
      : (ja ? resumeMeta.jaName : resumeMeta.name)

  const renderSection = (title, parts, iconName) => (
    <section>
      <h2>
        <ToeicIcon name={iconName} />
        <span>{title}</span>
      </h2>
      {parts.map((p) => {
        const partLessons = getStudyLessons(p.section, p.number)
        const partPractice = allPractice.filter((t) => t.part === p.number)
        const done =
          homeMode === 'study'
            ? partLessons.length > 0 && partLessons.every((l) => completedSet.has(l.id))
            : partPractice.length > 0 && partPractice.some((t) => Boolean(state.practiceHistory[t.id]))

        return (
          <a
            key={p.number}
            href={toeicHash(p.section, { mode: homeMode, part: p.number })}
            className={`partRow${p.number === resumePart ? ' here' : ''}`}
          >
            <span className="number">{String(p.number).padStart(2, '0')}</span>
            <span>{ja ? p.jaName : p.name}</span>
            {done && <ToeicIcon name="check" className="done" />}
            <ToeicIcon name="chevron-right" />
          </a>
        )
      })}
    </section>
  )

  return (
    <div>
      {/* Exact Course-overview.jpg header */}
      <div className="split homeTitle">
        <h1>TOEIC Listening &amp; Reading</h1>
        <a href={toeicHash('overview')} className="bare">
          <ToeicIcon name="book-open" />
          <span>{ja ? 'テストガイド' : 'Test guide'}</span>
        </a>
      </div>

      {/* Exact Course-overview.jpg ice-blue hero with Office-conversation.svg */}
      <section className="hero">
        <div className="intro">
          <div className="line">
            <ToeicIcon name={resumePart < 5 ? 'headphones' : 'book-open'} />
            <span>{resumePart < 5 ? 'Listening' : 'Reading'}</span>
            <i />
            <span>Part {resumePart}</span>
          </div>
          <h2>{resumeHeroTitle}</h2>
          <a href={toeicHash(resumeMeta.section, { mode: homeMode, part: resumePart })} className="action">
            <span>
              {homeMode === 'study'
                ? (ja ? 'レッスンを続ける' : 'Continue lesson')
                : (ja ? '練習を始める' : 'Start practice')}
            </span>
            <ToeicIcon name="arrow-right" />
          </a>
        </div>
        <figure aria-hidden="true">
          <img src="assets/toeic/office-conversation.svg" alt="" />
        </figure>
      </section>

      {/* Exact Course-overview.jpg mode strip */}
      <div className="modes homeModes">
        <nav className="tabs" aria-label="Lesson mode">
          <button
            type="button"
            role="tab"
            aria-selected={homeMode === 'study'}
            onClick={() => setHomeMode('study')}
          >
            <ToeicIcon name="book-open" />
            <span>Study</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={homeMode === 'practice'}
            onClick={() => setHomeMode('practice')}
          >
            <ToeicIcon name="headphones" />
            <span>Practice</span>
          </button>
        </nav>

        <a href={toeicHash('mocks')} className="bare">
          <ToeicIcon name="clock-3" />
          <span>{ja ? '模擬試験' : 'Mock tests'}</span>
          <ToeicIcon name="chevron-right" />
        </a>
      </div>

      {/* Exact Course-overview.jpg clean 2-column 7-part directory */}
      <div className="parts">
        {renderSection('Listening', TOEIC_PARTS.filter((p) => p.section === 'listening'), 'headphones')}
        {renderSection('Reading', TOEIC_PARTS.filter((p) => p.section === 'reading'), 'book-open')}
      </div>
    </div>
  )
}

function SkillSectionView({
  section,
  route,
  state,
  accountId,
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
      return partTasks[0]?.id || null
    }
    return null
  }, [activeMode, route.task, section, selectedPart])

  const [loadedTask, setLoadedTask] = useState(() => (targetTaskId ? getPracticeTaskById(targetTaskId) : null))
  const [loadingTask, setLoadingTask] = useState(false)

  useEffect(() => {
    let cancelled = false
    if (!targetTaskId) {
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
      const access = checkToeicAccess('lesson', lesson.id, accountId)
      if (!access.allowed) {
        return <AccessGateNotice access={access} language={language} onBackHref={toeicHash('home')} />
      }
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
    const access = checkToeicAccess('practice', targetTaskId, accountId)
    if (!access.allowed) {
      return <AccessGateNotice access={access} language={language} onBackHref={toeicHash('home')} />
    }
    if (loadingTask) {
      return <p className="mute late">{ja ? '読み込み中...' : 'Loading practice set...'}</p>
    }
    if (loadedTask) {
      const partTasks = getAllPracticeCatalog(section, loadedTask.part)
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

  // Section overview fallback (when visiting /listening or /reading directly with no ?part=)
  const sectionParts = TOEIC_PARTS.filter((p) => p.section === section)
  const sectionMeta = toeicSectionById(section)
  return (
    <div>
      <a href={toeicHash('home')} className="back">
        <ToeicIcon name="chevron-left" />
        <span>TOEIC</span>
      </a>
      <h1 className="late">{sectionMeta.title}</h1>
      <p className="mute sm" style={{ marginTop: 6 }}>{ja ? sectionMeta.jaSummary : sectionMeta.summary}</p>
      <div className="modes homeModes">
        <nav className="tabs" aria-label="Lesson mode">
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
      <div style={{ marginTop: 18 }}>
        {sectionParts.map((p) => (
          <a
            key={p.number}
            href={toeicHash(section, { mode: activeMode, part: p.number })}
            className="partRow"
          >
            <span className="number">{String(p.number).padStart(2, '0')}</span>
            <span>Part {p.number}: {p.name}</span>
            <ToeicIcon name="chevron-right" />
          </a>
        ))}
      </div>
    </div>
  )
}

function MocksHubView({
  route,
  state,
  accountId,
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
  const [loadedLauncher, setLoadedLauncher] = useState(() => (route.form ? getMockLauncherById(route.form) : null))
  const [loadingForm, setLoadingForm] = useState(false)

  useEffect(() => {
    let cancelled = false
    if (!route.form) {
      setLoadedLauncher(null)
      return undefined
    }
    const syncFound = getMockLauncherById(route.form)
    if (syncFound) {
      setLoadedLauncher(syncFound)
      return undefined
    }
    setLoadingForm(true)
    loadMockLauncherPayload(route.form)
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
  }, [route.form])

  if (route.form) {
    const access = checkToeicAccess('mock', route.form, accountId)
    if (!access.allowed) {
      return <AccessGateNotice access={access} language={language} onBackHref={toeicHash('mocks')} />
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

  return (
    <div>
      <a href={toeicHash('home')} className="back">
        <ToeicIcon name="chevron-left" />
        <span>TOEIC</span>
      </a>

      <div className="split late">
        <h1>Mock Tests</h1>
        <a href={toeicHash('home', { task: 'review' })} className="bare">
          <span>{ja ? `間違いノート (${dueCount})` : `Review (${dueCount})`}</span>
          <ToeicIcon name="chevron-right" />
        </a>
      </div>

      <p className="late">
        {ja
          ? '日本の公開テストと同じ条件で受験します。結果は素点（正答数とパート別内訳）で表示されます。'
          : 'Practice under Japan public paper test conditions. Each recording plays once and results report exact raw counts.'}
      </p>

      {/* Exact Prototype .testList hairline list */}
      <section className="testList">
        {catalog.map((launcher) => {
          const isPrimary = launcher.mode === 'full' || launcher.mode === 'diagnostic'
          return (
            <div key={launcher.id} className="split testLine">
              <div>
                <h2>{ja ? launcher.jaTitle : launcher.title}</h2>
                <p className="mute sm">{ja ? launcher.jaSummary : launcher.summary}</p>
              </div>
              <a
                href={toeicHash('mocks', { form: launcher.id })}
                className={`action${isPrimary ? '' : ' ghost'}`}
              >
                <span>{ja ? '開始' : 'Start'}</span>
                <ToeicIcon name="arrow-right" />
              </a>
            </div>
          )
        })}
      </section>

      {state.activeMock && (
        <a href={toeicHash('mocks', { form: state.activeMock.launcherId || state.activeMock.formId })} className="bare">
          <span>{ja ? '途中の模試を再開する' : 'Resume current test'}</span>
          <ToeicIcon name="arrow-right" />
        </a>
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

      <div className="late callout">
        <h3>{ja ? '模試について' : 'During the test'}</h3>
        <p>
          {ja
            ? '各リスニング音声は1回のみ再生されます。リーディングでは問題用紙への書き込みを無効化し、制限時間終了で自動的に提出されます。'
            : 'Each recording plays once with no pause or replay. Reading runs on a single deadline clock across Parts 5-7 and submits automatically when time expires.'}
        </p>
        <a href={toeicHash('overview')} className="bare">
          <ToeicIcon name="book-open" />
          <span>{ja ? 'テストガイド' : 'Test guide'}</span>
        </a>
      </div>
    </div>
  )
}

export default function ToeicCourse({ route }) {
  const { language } = useLanguage()
  const ja = language === 'ja'
  const [accountId, setAccountId] = useState(() => getActiveToeicAccountId())
  const [state, setState] = useState(() => loadToeicState(getActiveToeicAccountId()))

  const area = route.area === 'home' || TOEIC_SECTIONS.some((item) => item.id === route.area) ? route.area : 'home'
  const sectionMeta = toeicSectionById(area)

  const updateState = useCallback(
    (updater) => {
      setState((prev) => {
        const next = updater(prev)
        saveToeicState(next, accountId)
        return next
      })
    },
    [accountId],
  )

  const handleSwitchAccount = (nextId) => {
    setActiveToeicAccountId(nextId)
    setAccountId(nextId)
    setState(loadToeicState(nextId))
  }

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

      {area === 'home' && !showReviewHub && <ToeicHome state={state} language={language} />}

      {area === 'overview' && <ToeicOverview language={language} />}

      {(area === 'listening' || area === 'reading') && (
        <SkillSectionView
          key={area}
          section={area}
          route={route}
          state={state}
          accountId={accountId}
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
          accountId={accountId}
          onSaveCheckpoint={handleSaveCheckpoint}
          onClearCheckpoint={handleClearCheckpoint}
          onCompleteMock={handleCompleteMock}
          onCompleteDiagnostic={handleCompleteDiagnostic}
          onSkipDiagnostic={handleSkipDiagnostic}
          language={language}
        />
      )}

      <ToeicEtsFooter
        language={language}
        showAccountTools={area === 'overview'}
        accountId={accountId}
        onSwitchAccount={handleSwitchAccount}
      />
    </div>
  )
}
