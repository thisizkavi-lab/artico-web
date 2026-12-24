import { loadRecordingGroup, socialRecordingGroup } from './recordedCourseAudio'
import { loadLessonData } from './social-fluency/lib/data'
import {
  loadApplication, loadConnect, loadFoundation, loadGuide, loadHome, loadIeltsCourse, loadLibrary,
  loadOtherHalf, loadProgress, loadSelfAssessment, loadSocialFluency, loadToeicCourse,
  loadVocabulary, loadNotes,
} from './screenLoaders'

const screens = {
  courses: loadLibrary,
  saved: loadLibrary,
  notes: loadNotes,
  practice: loadLibrary,
  home: loadHome,
  connect: loadConnect,
  guide: loadGuide,
  progress: loadProgress,
  'self-assessment': loadSelfAssessment,
  foundation: loadFoundation,
  lesson: loadSocialFluency,
  vocabulary: loadVocabulary,
  application: loadApplication,
  'other-half': loadOtherHalf,
}

export function prepareLesson(route) {
  if (route.page !== 'lesson') return
  const number = route.lessonNumber
  // Both loaders share in-flight requests with the mounted lesson. Its
  // existing retry screen handles failures, including an interrupted navigation.
  void loadLessonData(number).catch(() => {})
  void loadRecordingGroup(socialRecordingGroup(number))
}

export function prepareFirstScreen(route) {
  const load = screens[route.page]
  if (load) void load().catch(() => {})
  if (route.page === 'application' && route.id === 'tests') {
    if (route.exam === 'toeic') void loadToeicCourse().catch(() => {})
    else if (route.exam) {
      void loadIeltsCourse().catch(() => {})
      const needsLegacyIelts = Boolean(
        route.unit || route.lesson || route.task || route.form || route.attempt ||
        route.area === 'language' || route.area === 'attempts' ||
        (route.area === 'guided' && route.set)
      )
      if (import.meta.env?.MODE !== 'ios' && needsLegacyIelts) void import('./ielts/LegacyIeltsRoutes.jsx').catch(() => {})
    }
  }
  prepareLesson(route)
}
