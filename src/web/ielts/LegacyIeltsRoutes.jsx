/**
 * Lazily loaded fallback routes for legacy IELTS bookmarks (?unit=, ?task=,
 * ?form=, ?attempt=, ?set= on Guided), Language Bank, and My Attempts.
 * Keeps ~1.1 MB of legacy v2 curriculum/practice banks out of the main IELTS chunk.
 */
import React, { useMemo } from 'react'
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
import { OverviewModule } from './components/OverviewModule.jsx'
import { StudyLessonView } from './components/StudyLessonView.jsx'
import { PracticeRunner } from './components/PracticeRunner.jsx'
import { GuidedTestRunner } from './components/GuidedTestRunner.jsx'
import { CdiMockSimulator } from './components/CdiMockSimulator.jsx'
import { LanguageReference } from './components/LanguageReference.jsx'
import { AttemptsHistory } from './components/AttemptsHistory.jsx'
import { refSkillHref } from './ref/refRoutes.js'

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

export default function LegacyIeltsRoutes({
  area,
  route,
  track,
  store,
  handlers,
}) {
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

  if (area === 'overview') {
    return (
      <OverviewModule
        route={route}
        store={store}
        track={track}
        lessons={OVERVIEW_LESSONS}
        onMarkDone={handlers.handleMarkDone}
        onSavePlan={handlers.handleSavePlan}
      />
    )
  }

  if (area === 'language') {
    return <LanguageReference initialTab={route.tab || 'concepts'} />
  }

  if (area === 'attempts') {
    return <AttemptsHistory store={store} onDeleteAttempt={handlers.handleDeleteAttempt} />
  }

  if (area === 'guided') {
    return (
      <GuidedTestRunner
        sets={guidedSetsHydrated}
        track={track}
        route={route}
        store={store}
        onSaveGuided={handlers.handleSaveGuided}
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
        onStartMock={handlers.handleStartMock}
        onUpdateMock={handlers.handleUpdateMock}
        onCompleteMock={handlers.handleCompleteMock}
      />
    )
  }

  const legacyMeta = LEGACY_SKILL_META[area]
  if (!legacyMeta) return null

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
        onStartAttempt={handlers.handleStartPractice}
        onUpdateAttempt={handlers.handleUpdatePractice}
        onFinishAttempt={handlers.handleFinishPractice}
      />
    )
  }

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
        onMarkDone={handlers.handleMarkDone}
        practiceHref={refSkillHref(area, 'practice', { track })}
      />
    )
  }

  return null
}
