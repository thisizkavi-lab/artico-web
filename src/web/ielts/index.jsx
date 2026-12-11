/**
 * Single Unified Entry Controller for Artico IELTS v2.
 *
 * Replaces all 5 fragmented legacy IELTS shells with one calm, consistent,
 * fully persistent application supporting:
 * - Overview (Module 0: 8 crisp units + interactive Band Calculator, Rubric Matrix, CD Screen Tour, Plan)
 * - Listening, Reading, Writing, Speaking (Study with embedded labs + Full-Length Practice)
 * - Guided Tests (4 unseen annotated X-Ray walkthroughs)
 * - Mock Tests (4 unseen full 40L/40R/2W/3S CD-IELTS forms + single-skill sittings)
 * - Searchable Language & Criteria Bank + Persistent My Attempts Dashboard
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
import { IeltsShell } from './components/IeltsShell.jsx'
import { IeltsHome } from './components/IeltsHome.jsx'
import { OverviewModule } from './components/OverviewModule.jsx'
import { StudyLessonView } from './components/StudyLessonView.jsx'
import { PracticeRunner } from './components/PracticeRunner.jsx'
import { GuidedTestRunner } from './components/GuidedTestRunner.jsx'
import { CdiMockSimulator } from './components/CdiMockSimulator.jsx'
import { LanguageReference } from './components/LanguageReference.jsx'
import { AttemptsHistory } from './components/AttemptsHistory.jsx'
import './ielts.css'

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
        replayRange: [Math.max(0, Number((refLine.start - 1.2).toFixed(1))), Number((refLine.end + 1.2).toFixed(1))],
      }
    }
    return q
  })
  return { transcript: nextTranscript, questions: nextQuestions }
}

function useIeltsV2Store() {
  const [store, setStore] = useState(() => {
    try { return loadIeltsV2(window.localStorage) } catch { return emptyIeltsStore() }
  })
  const latest = useRef(store)
  latest.current = store

  useEffect(() => {
    const flush = () => {
      try { saveIeltsV2(window.localStorage, latest.current) } catch { /* ignore blocked storage */ }
    }
    const receive = (event) => {
      if (event.key !== IELTS_V2_STORAGE_KEY) return
      try {
        const incoming = sanitiseIeltsV2(JSON.parse(event.newValue))
        latest.current = incoming
        setStore(incoming)
      } catch { /* ignore corrupt cross-tab payload */ }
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
    try { saveIeltsV2(window.localStorage, next) } catch { /* ignore blocked storage */ }
    setStore(next)
  }, [])

  return { store, update }
}

const SKILL_META = {
  listening: {
    title: 'Listening',
    subtitle: 'Parts 1 to 4 walkthroughs, real distractor replay labs, maps, multi-select, and multi-accent full drills.',
  },
  reading: {
    title: 'Reading',
    subtitle: 'All 11 official question types, In-Order vs. Out-of-Order map, paraphrase bridges, and full exam-length passages.',
  },
  writing: {
    title: 'Writing',
    subtitle: 'Complete Task 1 visual/letter structures, all 5 Task 2 essay archetypes, and full-length Band 6 vs. Band 8+ models.',
  },
  speaking: {
    title: 'Speaking',
    subtitle: 'Part 1 rhythm, Part 2 60-second prep and full 2-minute models, Part 3 societal analysis, and voice recording.',
  },
}

export default function IeltsCourseV2({ route }) {
  const { store, update } = useIeltsV2Store()
  const track = route.track || store.track || 'academic'

  // Sync URL ?track= parameter into persistent store
  useEffect(() => {
    if (route.track && route.track !== store.track) {
      update((prev) => ({ ...prev, track: route.track }))
    }
  }, [route.track, store.track, update])

  const handleChangeTrack = useCallback((nextTrack) => {
    update((prev) => ({ ...prev, track: nextTrack }))
    if (typeof window !== 'undefined' && window.location.hash.includes('track=')) {
      window.location.hash = window.location.hash.replace(/track=(?:academic|gt)/, `track=${nextTrack}`)
    }
  }, [update])

  const handleMarkDone = useCallback((unitId) => {
    update((prev) => ({
      ...prev,
      completedLessons: { ...prev.completedLessons, [unitId]: Date.now() },
    }))
  }, [update])

  const handleSavePlan = useCallback((plan) => {
    update((prev) => ({ ...prev, plan }))
  }, [update])

  const handleStartPractice = useCallback((attempt) => {
    update((prev) => ({ ...prev, practiceAttempts: [...prev.practiceAttempts, attempt] }))
  }, [update])

  const handleUpdatePractice = useCallback((attemptId, patch) => {
    update((prev) => ({
      ...prev,
      practiceAttempts: prev.practiceAttempts.map((a) =>
        a.id === attemptId ? { ...a, ...patch } : a
      ),
    }))
  }, [update])

  const handleFinishPractice = useCallback((attemptId, scoreSummary) => {
    update((prev) => ({
      ...prev,
      practiceAttempts: prev.practiceAttempts.map((a) =>
        a.id === attemptId
          ? { ...a, status: 'completed', completedAt: Date.now(), pausedAt: null, scoreSummary }
          : a
      ),
    }))
  }, [update])

  const handleSaveGuided = useCallback((setId, data) => {
    update((prev) => ({
      ...prev,
      guidedAttempts: { ...prev.guidedAttempts, [setId]: data },
    }))
  }, [update])

  const handleStartMock = useCallback((attempt) => {
    update((prev) => ({ ...prev, mockAttempts: [...prev.mockAttempts, attempt] }))
  }, [update])

  const handleUpdateMock = useCallback((attemptId, patch) => {
    update((prev) => ({
      ...prev,
      mockAttempts: prev.mockAttempts.map((m) =>
        m.id === attemptId ? { ...m, ...patch } : m
      ),
    }))
  }, [update])

  const handleCompleteMock = useCallback((attemptId, report) => {
    update((prev) => ({
      ...prev,
      mockAttempts: prev.mockAttempts.map((m) =>
        m.id === attemptId
          ? { ...m, status: 'completed', stage: 'report', completedAt: Date.now(), report }
          : m
      ),
    }))
  }, [update])

  const handleDeleteAttempt = useCallback((kind, id) => {
    update((prev) =>
      kind === 'mock'
        ? { ...prev, mockAttempts: prev.mockAttempts.filter((m) => m.id !== id) }
        : { ...prev, practiceAttempts: prev.practiceAttempts.filter((a) => a.id !== id) }
    )
  }, [update])

  // Hydrate Listening Study, Listening Practice, and Guided Tests with exact generated timestamps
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

  const counts = useMemo(() => ({
    overviewIds: OVERVIEW_LESSONS.map((l) => l.id),
    listeningIds: LISTENING_LESSONS.map((l) => l.id),
    readingIds: READING_LESSONS.filter((l) => l.track === 'shared' || l.track === track).map((l) => l.id),
    writingIds: WRITING_LESSONS.filter((l) => l.track === 'shared' || l.track === track).map((l) => l.id),
    speakingIds: SPEAKING_LESSONS.map((l) => l.id),
    listeningDrills: LISTENING_PRACTICE_TASKS.length,
    readingDrills: READING_PRACTICE_TASKS.filter((t) => t.track === track).length,
    writingDrills: WRITING_PRACTICE_TASKS.filter((t) => t.track === 'shared' || t.track === track).length,
    speakingDrills: SPEAKING_PRACTICE_TASKS.length,
    guidedSets: GUIDED_TEST_SETS.filter((s) => s.track === track).length,
    mockForms: MOCK_EXAM_FORMS.filter((f) => f.track === track).length,
  }), [track])

  const renderArea = () => {
    const area = route.area || 'home'

    if (area === 'home') {
      return <IeltsHome store={store} track={track} mode={route.view === 'practice' ? 'practice' : 'study'} counts={counts} />
    }

    if (area === 'overview') {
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

    if (area === 'language') {
      return <LanguageReference initialTab={route.tab || 'concepts'} />
    }

    if (area === 'attempts') {
      return <AttemptsHistory store={store} onDeleteAttempt={handleDeleteAttempt} />
    }

    if (area === 'guided') {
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

    if (area === 'mock' || area === 'mocks' || area === 'simulation') {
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

    if (['listening', 'reading', 'writing', 'speaking'].includes(area)) {
      const meta = SKILL_META[area]
      const lessonMap = {
        listening: listeningLessonsHydrated,
        reading: READING_LESSONS,
        writing: WRITING_LESSONS,
        speaking: SPEAKING_LESSONS,
      }
      const practiceMap = {
        listening: listeningPracticeHydrated,
        reading: READING_PRACTICE_TASKS,
        writing: WRITING_PRACTICE_TASKS,
        speaking: SPEAKING_PRACTICE_TASKS,
      }

      if (route.view === 'practice' || route.task) {
        return (
          <PracticeRunner
            skill={area}
            skillTitle={meta.title}
            skillSubtitle={meta.subtitle}
            tasks={practiceMap[area]}
            track={track}
            route={route}
            store={store}
            studyHref={`#/application/tests/ielts/${area}/study?track=${track}`}
            onStartAttempt={handleStartPractice}
            onUpdateAttempt={handleUpdatePractice}
            onFinishAttempt={handleFinishPractice}
          />
        )
      }

      return (
        <StudyLessonView
          skill={area}
          skillTitle={meta.title}
          skillSubtitle={meta.subtitle}
          lessons={lessonMap[area]}
          activeUnitId={route.unit || route.lesson}
          track={track}
          store={store}
          onMarkDone={handleMarkDone}
          practiceHref={`#/application/tests/ielts/${area}/practice?track=${track}`}
        />
      )
    }

    return <IeltsHome store={store} track={track} counts={counts} />
  }

  return (
    <IeltsShell route={route} store={store} onChangeTrack={handleChangeTrack}>
      {renderArea()}
    </IeltsShell>
  )
}
