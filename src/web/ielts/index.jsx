/**
 * Unified Entry Controller for Artico IELTS.
 *
 * Delivers the calm pure-white Artico IELTS learning sequence:
 * - Home entrance (Academic / General Training switch, Everything about IELTS, 4 skill tiles, Mock tests)
 * - Everything about IELTS (4-chapter exploration space + band average calculator, no Study/Practice switch)
 * - Skill Entrance -> Part Introduction -> Worked Example -> Practice Set -> Review -> Next Part Intro
 * - Real-time Three.js 3D Speaking Studio (Study observed interview + Practice/Mock candidate's seat)
 * - 17-step Interactive Guided Test + 4-section Timed Simulated Test
 * - Browser-local Notebook drawer with audio excerpt replay
 *
 * Preserves full backward compatibility with direct bookmarks (?unit=, ?task=, ?set=, ?form=, ?attempt=),
 * existing saved progress, Language Bank, and My Attempts.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { OVERVIEW_LESSONS } from './data/overviewCurriculum.js'
import { LISTENING_LESSONS } from './data/listeningCurriculum.js'
import { READING_LESSONS } from './data/readingCurriculum.js'
import { WRITING_LESSONS } from './data/writingCurriculum.js'
import { SPEAKING_LESSONS } from './data/speakingCurriculum.js'
import { LISTENING_PRACTICE_TASKS } from './data/listeningPracticeBank.js'
import { READING_PRACTICE_TASKS } from './data/readingPracticeBank.js'
import { WRITING_PRACTICE_TASKS } from './data/writingPracticeBank.js'
import { SPEAKING_PRACTICE_TASKS } from './data/speakingPracticeBank.js'
import { GUIDED_TEST_SETS } from './data/guidedTestsData.js'
import { MOCK_EXAM_FORMS } from './data/mockFormsData.js'
import { AUDIO_TIMINGS_V2 } from './data/audioTimingsV2.js'
import {
  emptyIeltsStore,
  IELTS_V2_STORAGE_KEY,
  loadIeltsV2,
  sanitiseIeltsV2,
  saveIeltsV2,
} from './ieltsStorage.js'
import { OverviewModule } from './components/OverviewModule.jsx'
import { StudyLessonView } from './components/StudyLessonView.jsx'
import { PracticeRunner } from './components/PracticeRunner.jsx'
import { GuidedTestRunner } from './components/GuidedTestRunner.jsx'
import { CdiMockSimulator } from './components/CdiMockSimulator.jsx'
import { LanguageReference } from './components/LanguageReference.jsx'
import { AttemptsHistory } from './components/AttemptsHistory.jsx'
import { getSkillMeta, REF_OVERVIEW_TOPICS } from './ref/data/refGuideData.js'
import { RefNotebookButton, RefNotebookProvider } from './ref/RefNotebook.jsx'
import { RefHomeView } from './ref/RefHomeView.jsx'
import { RefOverviewView } from './ref/RefOverviewView.jsx'
import {
  RefLessonFoot,
  RefLessonNav,
  RefPartIntro,
  RefSkillEntrance,
} from './ref/RefSkillGuide.jsx'
import { RefListeningView } from './ref/RefListeningView.jsx'
import { RefReadingView } from './ref/RefReadingView.jsx'
import { RefWritingView } from './ref/RefWritingView.jsx'
import { RefSpeakingView } from './ref/RefSpeakingView.jsx'
import { RefPracticePaperPage } from './ref/RefPaperView.jsx'
import { RefGuidedWalkthrough } from './ref/RefGuidedWalkthrough.jsx'
import { RefMocksHub, RefSimulatedTest } from './ref/RefMocksView.jsx'
import {
  refHomeHref,
  refMocksHubHref,
  refOverviewHref,
  refSkillHref,
} from './ref/refRoutes.js'
import { IconChevronRight } from './ref/RefIcons.jsx'
import './ielts.css'
import './ielts-vd.css'
import './ref/ielts-ref.css'

function hydrateTranscriptAndRanges(audioPath, transcript, questions) {
  const meta = AUDIO_TIMINGS_V2[audioPath]
  if (!meta || !Array.isArray(transcript)) return { transcript, questions }
  const nextTranscript = transcript.map((line) => {
    const t = meta.lines?.[line.id]
    return t ? { ...line, start: t.start, end: t.end } : line
  })
  const byId = Object.fromEntries(nextTranscript.map((l) => [l.id, l]))
  const nextQuestions = (questions || []).map((q) => {
    const refLine = byId[q.paragraph]
    if (refLine && typeof refLine.start === 'number' && typeof refLine.end === 'number') {
      return {
        ...q,
        replayRange: [
          Math.max(0, Number((refLine.start - 1.2).toFixed(1))),
          Number((refLine.end + 1.2).toFixed(1)),
        ],
      }
    }
    return q
  })
  return { transcript: nextTranscript, questions: nextQuestions }
}

function useIeltsV2Store() {
  const [store, setStore] = useState(() => {
    try {
      return loadIeltsV2(window.localStorage)
    } catch {
      return emptyIeltsStore()
    }
  })
  const latest = useRef(store)
  latest.current = store

  useEffect(() => {
    const flush = () => {
      try {
        saveIeltsV2(window.localStorage, latest.current)
      } catch {
        /* ignore blocked storage */
      }
    }
    const receive = (event) => {
      if (event.key !== IELTS_V2_STORAGE_KEY) return
      try {
        const incoming = sanitiseIeltsV2(JSON.parse(event.newValue))
        latest.current = incoming
        setStore(incoming)
      } catch {
        /* ignore corrupt cross-tab payload */
      }
    }
    window.addEventListener('pagehide', flush)
    window.addEventListener('storage', receive)
    return () => {
      window.removeEventListener('pagehide', flush)
      window.removeEventListener('storage', receive)
    }
  }, [])

  const update = useCallback((updater) => {
    // Commit before changing the hash so active sittings never vanish across navigation.
    const current = latest.current
    const next = updater(current)
    latest.current = next
    try {
      saveIeltsV2(window.localStorage, next)
    } catch {
      /* ignore blocked storage */
    }
    setStore(next)
  }, [])

  return { store, update }
}

const LEGACY_SKILL_META = {
  listening: {
    title: 'Listening',
    subtitle: 'Parts 1 to 4 walkthroughs, distractor replay labs, maps, and full drills.',
  },
  reading: {
    title: 'Reading',
    subtitle: 'All 11 official question types, paraphrase bridges, and exam-length passages.',
  },
  writing: {
    title: 'Writing',
    subtitle: 'Task 1 visual and letter structures, Task 2 essay archetypes, and annotated models.',
  },
  speaking: {
    title: 'Speaking',
    subtitle: 'Part 1 rhythm, Part 2 prep and long turn models, Part 3 discussion, and voice recording.',
  },
}

const SKILL_CONTENT_VIEW = {
  listening: RefListeningView,
  reading: RefReadingView,
  writing: RefWritingView,
  speaking: RefSpeakingView,
}

export default function IeltsCourseV2({ route }) {
  const { store, update } = useIeltsV2Store()
  const track = route.track || store.track || 'academic'
  const isGt = track === 'gt'

  useEffect(() => {
    if (route.track && route.track !== store.track) {
      update((prev) => ({ ...prev, track: route.track }))
    }
  }, [route.track, store.track, update])

  const handleChangeTrack = useCallback(
    (nextTrack) => {
      update((prev) => ({ ...prev, track: nextTrack }))
      if (typeof window !== 'undefined' && window.location.hash.includes('track=')) {
        window.location.hash = window.location.hash.replace(
          /track=(?:academic|gt)/,
          `track=${nextTrack}`
        )
      }
    },
    [update]
  )

  const handleMarkDone = useCallback(
    (unitId) => {
      update((prev) => ({
        ...prev,
        completedLessons: { ...prev.completedLessons, [unitId]: Date.now() },
      }))
    },
    [update]
  )

  const handleSavePlan = useCallback(
    (plan) => {
      update((prev) => ({ ...prev, plan }))
    },
    [update]
  )

  const handleStartPractice = useCallback(
    (attempt) => {
      update((prev) => ({ ...prev, practiceAttempts: [...prev.practiceAttempts, attempt] }))
    },
    [update]
  )

  const handleUpdatePractice = useCallback(
    (attemptId, patch) => {
      update((prev) => ({
        ...prev,
        practiceAttempts: prev.practiceAttempts.map((a) =>
          a.id === attemptId ? { ...a, ...patch } : a
        ),
      }))
    },
    [update]
  )

  const handleFinishPractice = useCallback(
    (attemptId, scoreSummary) => {
      update((prev) => ({
        ...prev,
        practiceAttempts: prev.practiceAttempts.map((a) =>
          a.id === attemptId
            ? { ...a, status: 'completed', completedAt: Date.now(), pausedAt: null, scoreSummary }
            : a
        ),
      }))
    },
    [update]
  )

  const handleSaveGuided = useCallback(
    (setId, data) => {
      update((prev) => ({
        ...prev,
        guidedAttempts: { ...prev.guidedAttempts, [setId]: data },
      }))
    },
    [update]
  )

  const handleStartMock = useCallback(
    (attempt) => {
      update((prev) => ({ ...prev, mockAttempts: [...prev.mockAttempts, attempt] }))
    },
    [update]
  )

  const handleUpdateMock = useCallback(
    (attemptId, patch) => {
      update((prev) => ({
        ...prev,
        mockAttempts: prev.mockAttempts.map((m) =>
          m.id === attemptId ? { ...m, ...patch } : m
        ),
      }))
    },
    [update]
  )

  const handleCompleteMock = useCallback(
    (attemptId, report) => {
      update((prev) => ({
        ...prev,
        mockAttempts: prev.mockAttempts.map((m) =>
          m.id === attemptId
            ? { ...m, status: 'completed', stage: 'report', completedAt: Date.now(), report }
            : m
        ),
      }))
    },
    [update]
  )

  const handleDeleteAttempt = useCallback(
    (kind, id) => {
      update((prev) =>
        kind === 'mock'
          ? { ...prev, mockAttempts: prev.mockAttempts.filter((m) => m.id !== id) }
          : { ...prev, practiceAttempts: prev.practiceAttempts.filter((a) => a.id !== id) }
      )
    },
    [update]
  )

  const listeningLessonsHydrated = useMemo(
    () =>
      LISTENING_LESSONS.map((lesson) => {
        if (!lesson.workedLab?.audio) return lesson
        const { transcript, questions } = hydrateTranscriptAndRanges(
          lesson.workedLab.audio,
          lesson.workedLab.transcript,
          lesson.workedLab.questions
        )
        return { ...lesson, workedLab: { ...lesson.workedLab, transcript, questions } }
      }),
    []
  )

  const listeningPracticeHydrated = useMemo(
    () =>
      LISTENING_PRACTICE_TASKS.map((task) => {
        const { transcript, questions } = hydrateTranscriptAndRanges(
          task.audio,
          task.transcript,
          task.questions
        )
        return { ...task, transcript, questions }
      }),
    []
  )

  const guidedSetsHydrated = useMemo(
    () =>
      GUIDED_TEST_SETS.map((set) => {
        if (!set.listening?.audio) return set
        const { transcript, questions } = hydrateTranscriptAndRanges(
          set.listening.audio,
          set.listening.transcript,
          set.listening.questions
        )
        return { ...set, listening: { ...set.listening, transcript, questions } }
      }),
    []
  )

  const area = route.area || 'home'
  const isSkill = ['listening', 'reading', 'writing', 'speaking'].includes(area)
  const skillMeta = isSkill ? getSkillMeta(area, isGt) : null
  const clampedPart =
    skillMeta && route.part
      ? Math.max(1, Math.min(skillMeta.parts.length, Number(route.part)))
      : null

  // Compute clean page title and quiet inner IELTS breadcrumb
  let pageTitle = 'IELTS'
  let crumbNode = null
  if (area === 'overview') {
    const chIdx = Math.max(0, Math.min(REF_OVERVIEW_TOPICS.length - 1, (route.part || 1) - 1))
    pageTitle = route.unit || route.lesson ? 'Everything about IELTS' : REF_OVERVIEW_TOPICS[chIdx]
    crumbNode = route.unit || route.lesson ? (
      <a href={refOverviewHref(1, track)}>Overview</a>
    ) : (
      <strong>Overview</strong>
    )
  } else if (isSkill && skillMeta) {
    const isPractice = route.view === 'practice' || Boolean(route.task)
    pageTitle = clampedPart
      ? `${skillMeta.name} · ${skillMeta.unit} ${clampedPart}${isPractice ? ' practice' : ''}`
      : skillMeta.name
    crumbNode =
      clampedPart || route.unit || route.lesson || route.task ? (
        <a href={refSkillHref(area, isPractice ? 'practice' : 'study', { track })}>
          {skillMeta.name}
        </a>
      ) : (
        <strong>{skillMeta.name}</strong>
      )
  } else if (area === 'guided') {
    pageTitle = 'Guided test'
    crumbNode = <a href={refMocksHubHref(track)}>Mock tests</a>
  } else if (area === 'simulation') {
    pageTitle = 'Simulated test'
    crumbNode = <a href={refMocksHubHref(track)}>Mock tests</a>
  } else if (area === 'mock' || area === 'mocks') {
    pageTitle = 'Mock tests'
    crumbNode = <strong>Mock tests</strong>
  } else if (area === 'language') {
    pageTitle = 'Language Bank'
    crumbNode = <strong>Language Bank</strong>
  } else if (area === 'attempts') {
    pageTitle = 'My Attempts'
    crumbNode = <strong>My Attempts</strong>
  }

  // Reset scroll cleanly when navigating between IELTS pages
  useEffect(() => {
    const vp = typeof document !== 'undefined' ? document.getElementById('aw-content') : null
    if (vp) vp.scrollTop = 0
    else if (typeof window !== 'undefined') window.scrollTo(0, 0)
  }, [route.path])

  const hideNotebookInSim = area === 'simulation' && !route.form && !route.attempt

  const renderContent = () => {
    if (area === 'home') {
      return (
        <RefHomeView
          track={track}
          mode={route.view === 'practice' ? 'practice' : 'study'}
          onChangeTrack={handleChangeTrack}
        />
      )
    }

    if (area === 'overview') {
      if (route.unit || route.lesson) {
        return (
          <OverviewModule
            route={route}
            store={store}
            track={track}
            onMarkDone={handleMarkDone}
            onSavePlan={handleSavePlan}
          />
        )
      }
      return (
        <RefOverviewView
          chapter={route.part || 1}
          track={track}
          onChangeTrack={handleChangeTrack}
        />
      )
    }

    if (area === 'language') {
      return <LanguageReference initialTab={route.tab || 'concepts'} />
    }

    if (area === 'attempts') {
      return <AttemptsHistory store={store} onDeleteAttempt={handleDeleteAttempt} />
    }

    if (area === 'guided') {
      if (route.set) {
        return (
          <GuidedTestRunner
            sets={guidedSetsHydrated}
            track={track}
            route={route}
            store={store}
            onSaveGuided={handleSaveGuided}
          />
        )
      }
      return <RefGuidedWalkthrough track={track} />
    }

    if (area === 'mock' || area === 'mocks') {
      if (route.form || route.attempt) {
        return (
          <CdiMockSimulator
            forms={MOCK_EXAM_FORMS}
            track={track}
            route={route}
            store={store}
            onStartMock={handleStartMock}
            onUpdateMock={handleUpdateMock}
            onCompleteMock={handleCompleteMock}
          />
        )
      }
      return <RefMocksHub track={track} />
    }

    if (area === 'simulation') {
      if (route.form || route.attempt) {
        return (
          <CdiMockSimulator
            forms={MOCK_EXAM_FORMS}
            track={track}
            route={route}
            store={store}
            onStartMock={handleStartMock}
            onUpdateMock={handleUpdateMock}
            onCompleteMock={handleCompleteMock}
          />
        )
      }
      return <RefSimulatedTest track={track} setId={route.set} />
    }

    if (isSkill) {
      const legacyMeta = LEGACY_SKILL_META[area]
      const lessonMap = {
        listening: listeningLessonsHydrated,
        reading: READING_LESSONS.filter((l) => l.track === 'shared' || l.track === track),
        writing: WRITING_LESSONS.filter((l) => l.track === 'shared' || l.track === track),
        speaking: SPEAKING_LESSONS,
      }
      const practiceMap = {
        listening: listeningPracticeHydrated,
        reading: READING_PRACTICE_TASKS.filter((t) => t.track === track),
        writing: WRITING_PRACTICE_TASKS.filter((t) => t.track === 'shared' || t.track === track),
        speaking: SPEAKING_PRACTICE_TASKS,
      }

      // Direct legacy Practice task bookmark (?task=...) or saved attempt (?attempt=...)
      if (route.task || route.attempt) {
        return (
          <PracticeRunner
            skill={area}
            skillTitle={legacyMeta.title}
            skillSubtitle={legacyMeta.subtitle}
            tasks={
              area === 'listening'
                ? listeningPracticeHydrated
                : area === 'reading'
                  ? READING_PRACTICE_TASKS
                  : area === 'writing'
                    ? WRITING_PRACTICE_TASKS
                    : SPEAKING_PRACTICE_TASKS
            }
            track={track}
            route={route}
            store={store}
            studyHref={refSkillHref(area, 'study', { track })}
            onStartAttempt={handleStartPractice}
            onUpdateAttempt={handleUpdatePractice}
            onFinishAttempt={handleFinishPractice}
          />
        )
      }

      // Direct legacy Study unit bookmark (?unit=... or ?lesson=...)
      if (route.unit || route.lesson) {
        return (
          <StudyLessonView
            skill={area}
            skillTitle={legacyMeta.title}
            skillSubtitle={legacyMeta.subtitle}
            lessons={
              area === 'listening'
                ? listeningLessonsHydrated
                : area === 'reading'
                  ? READING_LESSONS
                  : area === 'writing'
                    ? WRITING_LESSONS
                    : SPEAKING_LESSONS
            }
            activeUnitId={route.unit || route.lesson}
            track={track}
            store={store}
            onMarkDone={handleMarkDone}
            practiceHref={refSkillHref(area, 'practice', { track })}
          />
        )
      }

      // Skill Entrance (Study or Practice) when no part is selected
      if (!clampedPart) {
        return (
          <RefSkillEntrance
            skill={area}
            practice={route.view === 'practice'}
            track={track}
          />
        )
      }

      // Part Introduction, Worked Example, or Practice Set
      const isPractice = route.view === 'practice'
      const isIntro = !isPractice && route.tab === 'intro'
      const isShortDrill = isPractice && route.tab === 'short'
      const SkillBody = SKILL_CONTENT_VIEW[area]

      return (
        <>
          <RefLessonNav
            skill={area}
            mode={isPractice ? 'practice' : 'study'}
            part={clampedPart}
            track={track}
            isIntro={isIntro}
          />
          {isIntro ? (
            <RefPartIntro skill={area} part={clampedPart} track={track} />
          ) : (
            <>
              {isPractice && (area === 'listening' || area === 'reading') && !isShortDrill ? (
                <RefPracticePaperPage skill={area} part={clampedPart} track={track} />
              ) : (
                <SkillBody part={clampedPart} practice={isPractice} track={track} />
              )}
              <RefLessonFoot
                skill={area}
                mode={isPractice ? 'practice' : 'study'}
                part={clampedPart}
                track={track}
                isShortDrill={isShortDrill}
              />
            </>
          )}
        </>
      )
    }

    return (
      <RefHomeView
        track={track}
        onChangeTrack={handleChangeTrack}
        store={store}
      />
    )
  }

  return (
    <div className="ie2-root">
      <div className="ie2-ref">
        <RefNotebookProvider
          title={pageTitle}
          routeHref={`#${route.path}`}
          track={track}
          onChangeTrack={handleChangeTrack}
        >
          <div className="ie2-ref-bar">
            <div className="ie2-ref-bar-inner">
              <nav className="ie2-ref-crumbs" aria-label="IELTS breadcrumb">
                <a href={refHomeHref(track)}>IELTS</a>
                {crumbNode && (
                  <>
                    <IconChevronRight size={15} />
                    {crumbNode}
                  </>
                )}
              </nav>
              <div className="ie2-ref-bar-actions">
                {!hideNotebookInSim && <RefNotebookButton />}
              </div>
            </div>
          </div>

          <div className="ie2-ref-main" key={`${route.path}-${track}`}>
            {renderContent()}
          </div>
        </RefNotebookProvider>
      </div>
    </div>
  )
}
