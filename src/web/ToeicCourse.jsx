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
import ToeicStudyLessonView from './toeic/ToeicStudyLessonView'
import ToeicPracticeRunner from './toeic/ToeicPracticeRunner'
import ToeicMockEngine from './toeic/ToeicMockEngine'
import ToeicGuidedWalkthrough from './toeic/ToeicGuidedWalkthrough'
import ToeicReviewHub from './toeic/ToeicReviewHub'
import { ToeicChapterShell } from './toeic/components/ToeicChapterShell'
import ToeicIcon from './toeic/components/ToeicIcons'
import { REF_ART_SVG } from './ielts/ref/refArtSvg.js'
import './toeic/toeic.css'
import './toeic/toeic-cards.css'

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

function LockedNotice({ language, onBackHref }) {
  const ja = language === 'ja'
  return (
    <div className="callout late">
      <h2>{ja ? '会員向けコンテンツです' : 'Included in full access'}</h2>
      <p>
        {ja
          ? 'この演習・模擬試験は公開プレビューの対象外です。無料プレビューでは「TOEIC のすべて」「Part 1 学習レッスン1」「30問診断チェック (Diagnostic 30)」をお試しいただけます。'
          : 'This lesson, practice set, or mock exam is not included in the public preview. Free preview includes Everything about TOEIC, Part 1 Study Lesson 1, and Diagnostic 30.'}
      </p>
      <div className="studyFoot">
        <a className="action" href={toeicHash('mocks', { form: 'diagnostic-30' })}>
          <span>{ja ? 'Diagnostic 30 を試す' : 'Try Diagnostic 30'}</span>
          <ToeicIcon name="arrow-right" />
        </a>
        <a className="bare" href={toeicHash('listening', { mode: 'study', lesson: 'l1-photo-aspect' })}>
          <span>{ja ? 'Part 1 レッスン1' : 'Part 1 Study Lesson 1'}</span>
        </a>
        <a className="bare" href={toeicHash('overview')}>
          <span>{ja ? 'TOEIC のすべて' : 'Everything about TOEIC'}</span>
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
  const { activeLanguage } = useLanguage()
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
            <ToeicIcon name="arrow-right" className="tc-hub-arrow" />
          </div>
          <img alt="" src={REF_ART_SVG.skillListening} />
        </a>

        <a className="tc-hub-card tc-skill-tile is-reading" href={toeicHash('reading')}>
          <div>
            <h2>{ja ? 'リーディング' : 'Reading'}</h2>
            <ToeicIcon name="arrow-right" className="tc-hub-arrow" />
          </div>
          <img alt="" src={REF_ART_SVG.skillReading} />
        </a>
      </div>

      <a className="tc-hub-card tc-hub-row" href={toeicHash('mocks')}>
        <ToeicIcon name="clipboard-check" className="tc-hub-icon" />
        <strong>{ja ? '模擬試験' : 'Mock tests'}</strong>
        <span>{ja ? 'レベル診断・ガイド付き・本番模試' : 'Level check, guided & full tests'}</span>
        <ToeicIcon name="arrow-right" className="tc-hub-arrow" />
      </a>

      {(() => {
        const foundationCopy = {
          en: { aria: 'Grammar and vocabulary foundations', gTitle: 'Grammar', gSub: 'Essential + TOEIC', vTitle: 'Vocabulary', vSub: 'Core + Business' },
          ja: { aria: '文法と語彙', gTitle: '文法', gSub: '基礎文法 + TOEIC文法', vTitle: '語彙', vSub: '基本語彙 + ビジネス語彙' },
          ne: { aria: 'व्याकरण र शब्दभण्डार', gTitle: 'व्याकरण', gSub: 'आधारभूत + TOEIC', vTitle: 'शब्दभण्डार', vSub: 'मूल + व्यावसायिक' },
          zh: { aria: '语法与词汇基础', gTitle: '语法', gSub: '核心语法 + TOEIC语法', vTitle: '词汇', vSub: '核心词汇 + 商务词汇' },
          ko: { aria: '문법과 어휘 기초', gTitle: '문법', gSub: '핵심 문법 + TOEIC 문법', vTitle: '어휘', vSub: '기초 어휘 + 비즈니스 어휘' },
        }[activeLanguage] || { aria: 'Grammar and vocabulary foundations', gTitle: 'Grammar', gSub: 'Essential + TOEIC', vTitle: 'Vocabulary', vSub: 'Core + Business' }
        return (
          <div className="tc-foundation-grid" aria-label={foundationCopy.aria}>
            <a className="tc-hub-card tc-hub-row tc-foundation-card" href="#/grammar?from=toeic">
              <ToeicIcon name="notebook" className="tc-hub-icon" />
              <div className="tc-foundation-copy">
                <strong>{foundationCopy.gTitle}</strong>
                <span>{foundationCopy.gSub}</span>
              </div>
              <ToeicIcon name="arrow-right" className="tc-hub-arrow" />
            </a>

            <a className="tc-hub-card tc-hub-row tc-foundation-card" href="#/lesson/146/study?from=toeic">
              <ToeicIcon name="book-open" className="tc-hub-icon" />
              <div className="tc-foundation-copy">
                <strong>{foundationCopy.vTitle}</strong>
                <span>{foundationCopy.vSub}</span>
              </div>
              <ToeicIcon name="arrow-right" className="tc-hub-arrow" />
            </a>
          </div>
        )
      })()}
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

  const targetTaskId = route.task || null

  const [loadedTask, setLoadedTask] = useState(() => (targetTaskId ? getPracticeTaskById(targetTaskId) : null))
  const [settledTaskId, setSettledTaskId] = useState(() =>
    targetTaskId && (isDraftPractice(targetTaskId) || getPracticeTaskById(targetTaskId)) ? targetTaskId : null,
  )

  useEffect(() => {
    let cancelled = false
    if (!targetTaskId || isDraftPractice(targetTaskId)) {
      setLoadedTask(null)
      setSettledTaskId(targetTaskId || null)
      return undefined
    }
    const syncFound = getPracticeTaskById(targetTaskId)
    if (syncFound) {
      setLoadedTask(syncFound)
      setSettledTaskId(targetTaskId)
      return undefined
    }
    loadPracticeTaskPayload(targetTaskId)
      .then((res) => {
        if (!cancelled) {
          setLoadedTask(res)
          setSettledTaskId(targetTaskId)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedTask(null)
          setSettledTaskId(targetTaskId)
        }
      })
    return () => {
      cancelled = true
    }
  }, [targetTaskId])

  const loadingTask = Boolean(targetTaskId && !isDraftPractice(targetTaskId) && settledTaskId !== targetTaskId)

  // Direct legacy Study Lesson deep link (when ?lesson= is explicitly given)
  if (activeMode === 'study' && route.lesson) {
    const lesson = getStudyLessonById(route.lesson)
    if (lesson && lesson.labType) {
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
    return (
      <LockedNotice
        language={language}
        onBackHref={toeicHash(section, { mode: 'study', part: lesson?.part ?? selectedPart })}
      />
    )
  }

  // Direct Practice Booklet (when ?task= is chosen from inside a Part)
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
    return <LockedNotice language={language} onBackHref={toeicHash(section, { mode: 'practice', part: selectedPart })} />
  }

  // Clean TypeScript Part Shell:
  // - Entrance (selectedPart === null): About row + Square Part cards (no Study | Practice toggle)
  // - Inside a Part: Stationary Study | Practice + Focus Mode Theater + Scroll view / Practice set picker
  return (
    <ToeicChapterShell
      section={section}
      selectedPart={selectedPart}
      activeMode={activeMode}
      practiceHistory={state.practiceHistory}
      language={language}
    />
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
  const targetFormId = isGuided ? 'mock-form-01' : route.form || null
  const [loadedLauncher, setLoadedLauncher] = useState(() =>
    targetFormId ? getMockLauncherById(targetFormId) : null,
  )
  const [settledFormId, setSettledFormId] = useState(() =>
    targetFormId && ((!isGuided && isDraftMock(targetFormId)) || getMockLauncherById(targetFormId))
      ? targetFormId
      : null,
  )

  useEffect(() => {
    let cancelled = false
    if (!targetFormId || (!isGuided && isDraftMock(targetFormId))) {
      setLoadedLauncher(null)
      setSettledFormId(targetFormId || null)
      return undefined
    }
    const syncFound = getMockLauncherById(targetFormId)
    if (syncFound) {
      setLoadedLauncher(syncFound)
      setSettledFormId(targetFormId)
      return undefined
    }
    loadMockLauncherPayload(targetFormId)
      .then((res) => {
        if (!cancelled) {
          setLoadedLauncher(res)
          setSettledFormId(targetFormId)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedLauncher(null)
          setSettledFormId(targetFormId)
        }
      })
    return () => {
      cancelled = true
    }
  }, [targetFormId, isGuided])

  const loadingForm = Boolean(
    targetFormId && (isGuided || !isDraftMock(targetFormId)) && settledFormId !== targetFormId,
  )

  if (isGuided) {
    if (loadingForm) return <p className="mute late">{ja ? '読み込み中...' : 'Loading guided test...'}</p>
    if (loadedLauncher?.form) {
      return <ToeicGuidedWalkthrough form={loadedLauncher.form} language={language} />
    }
    return <LockedNotice language={language} onBackHref={toeicHash('mocks')} />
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
    return <LockedNotice language={language} onBackHref={toeicHash('mocks')} />
  }

  const liveMocks = catalog.filter((launcher) => !isDraftMock(launcher.id))
  const diagnosticLauncher = liveMocks.find((l) => l.mode === 'diagnostic') || null

  // Group full & section mock launchers into clean ordered exams: Test 1, Test 2, Test 3
  const examGroups = useMemo(() => {
    const order = ['mock-form-01', 'mock-form-02', 'mock-form-03']
    const byParent = new Map()
    for (const item of liveMocks) {
      if (item.mode === 'diagnostic') continue
      const key = item.parentFormId || item.formId || item.id
      if (!byParent.has(key)) byParent.set(key, { parentFormId: key, full: null, listening: null, reading: null })
      const grp = byParent.get(key)
      if (item.mode === 'listening') grp.listening = item
      else if (item.mode === 'reading') grp.reading = item
      else grp.full = item
    }
    const sortedKeys = [
      ...order.filter((k) => byParent.has(k)),
      ...Array.from(byParent.keys()).filter((k) => !order.includes(k)),
    ]
    return sortedKeys.map((key, idx) => {
      const grp = byParent.get(key)
      const num = idx + 1
      const attempts = (state.mockAttempts || []).filter((a) => a.formId === key)
      return {
        ...grp,
        num,
        badge: ja ? `模試 ${num}` : `Test ${num}`,
        title: ja ? `本番模試 ${num}` : `Mock Test ${num}`,
        latestAttempt: attempts[0] || null,
      }
    })
  }, [liveMocks, state.mockAttempts, ja])

  const diagDone = Boolean(state.diagnostic?.completedAt)

  return (
    <section className="tc-index-page tcc-mocks-page" aria-label="TOEIC Mock Tests">
      <div className="split tcc-mocks-head">
        <div>
          <h1 className="tc-mocks-h1">{ja ? '模擬試験' : 'Mock tests'}</h1>
          <p className="tc-mocks-sub">
            {ja
              ? '実力チェックから本番形式のフル模試まで、目的に合わせて選べます。'
              : 'Start with a quick level check, try a guided walkthrough, or sit a full timed exam.'}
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

      <div className="tcc-mock-featured-grid">
        {diagnosticLauncher && (
          <article className="tcc-mock-feature-card is-highlight">
            <div className="tcc-mock-feature-top">
              <span className="tcc-test-badge">
                {ja ? '30問 · 約20分' : '30 questions · ~20 min'}
              </span>
              {diagDone && (
                <span className="tcc-mock-done-pill">
                  {ja ? '完了' : 'Completed'}
                </span>
              )}
            </div>
            <h2>{ja ? '30問レベル診断' : 'Quick Level Check'}</h2>
            <p>
              {ja
                ? '全7パートから30問を体験し、現在の目安スコアと優先すべき弱点パートを約20分で確認します。'
                : 'Sample all 7 parts in about 20 minutes to find your weak areas and starting score.'}
            </p>
            <div className="tcc-handoff-actions">
              <a href={toeicHash('mocks', { form: diagnosticLauncher.id })} className="action">
                <span>{ja ? 'レベル診断を始める' : 'Start level check'}</span>
                <ToeicIcon name="arrow-right" />
              </a>
            </div>
          </article>
        )}

        <article className="tcc-mock-feature-card">
          <div className="tcc-mock-feature-top">
            <span className="tcc-test-badge is-quiet">
              {ja ? '自分のペース' : 'Self-paced'}
            </span>
          </div>
          <h2>{ja ? 'ガイド付き模試' : 'Guided Test'}</h2>
          <p>
            {ja
              ? '全7パートを音声の一時停止・聞き直し、ヒントと根拠解説付きでじっくり体験します。'
              : 'Walk through all 7 parts with replayable audio, coaching hints, and annotated evidence.'}
          </p>
          <div className="tcc-handoff-actions">
            <a href={toeicHash('mocks', { form: 'guided-walkthrough' })} className="tcc-mock-secondary-btn">
              <span>{ja ? 'ガイド付き模試を始める' : 'Start guided test'}</span>
              <ToeicIcon name="arrow-right" />
            </a>
          </div>
        </article>
      </div>

      <div className="tcc-section-bar">
        <h2>{ja ? '本番形式の模擬試験' : 'Full mock tests'}</h2>
        <span>
          {ja
            ? `全${examGroups.length}回 · 各200問 (約2時間)`
            : `${examGroups.length} separate exams · 200 questions each`}
        </span>
      </div>

      <ol className="tcc-mock-exam-list" aria-label={ja ? '本番形式の模擬試験一覧' : 'Full mock tests'}>
        {examGroups.map((exam) => (
          <li key={exam.parentFormId} className="tcc-mock-exam-card">
            <div className="tcc-mock-exam-info">
              <div className="tcc-mock-exam-title-row">
                <span className="tcc-test-badge">{exam.badge}</span>
                <h3>{exam.title}</h3>
                {exam.latestAttempt && (
                  <span className="tcc-mock-done-pill">
                    {ja ? '受験済み' : 'Taken'}
                  </span>
                )}
              </div>
              <p className="tcc-mock-exam-meta">
                {ja
                  ? '全7パート · 200問 (L約45分 + R75分) · セクション単体でも受験可能'
                  : 'Parts 1 to 7 · 200 questions (~45m Listening + 75m Reading)'}
              </p>
            </div>

            <div className="tcc-mock-exam-actions">
              {exam.full && (
                <a href={toeicHash('mocks', { form: exam.full.id })} className="tcc-mock-pill-primary">
                  <span>{ja ? 'フル受験 (200問)' : 'Full test'}</span>
                  <ToeicIcon name="arrow-right" />
                </a>
              )}
              {exam.listening && (
                <a href={toeicHash('mocks', { form: exam.listening.id })} className="tcc-mock-pill-sub">
                  <span>{ja ? 'リスニングのみ' : 'Listening'}</span>
                  <small>{ja ? '約45分' : '~45m'}</small>
                </a>
              )}
              {exam.reading && (
                <a href={toeicHash('mocks', { form: exam.reading.id })} className="tcc-mock-pill-sub">
                  <span>{ja ? 'リーディングのみ' : 'Reading'}</span>
                  <small>{ja ? '75分' : '75m'}</small>
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      {state.mockAttempts.length > 0 && (
        <details className="fold">
          <summary>
            <span>{ja ? `過去の模試記録 (${state.mockAttempts.length})` : `Past attempts (${state.mockAttempts.length})`}</span>
            <ToeicIcon name="chevron-down" />
          </summary>
          <div>
            {state.mockAttempts.slice(0, 12).map((item, idx) => (
              <div key={`${item.id || 'attempt'}-${idx}`} className="choice-line">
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
        const latest = typeof window !== 'undefined' && window.localStorage ? loadToeicState() : prev
        const next = updater(latest)
        saveToeicState(next)
        return next
      })
    },
    [],
  )

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const onStorage = (e) => {
      if (!e.key || e.key === 'artico.toeic.workbook.v1') {
        setState(loadToeicState())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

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
          onRecordReviewOutcome={(item, ok, picked) =>
            updateState((prev) =>
              recordItemOutcomes(prev, [
                {
                  itemId: item.itemId,
                  sourceKind: item.sourceKind,
                  sourceId: item.sourceId,
                  part: item.part,
                  section: item.section,
                  skill: item.skill,
                  promptPreview: item.promptPreview,
                  userChoice: picked,
                  correctKey: item.correctKey,
                  remedialLessonId: item.remedialLessonId,
                  snapshot: item.snapshot,
                  ok,
                },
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
