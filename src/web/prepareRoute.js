import { loadRecordingGroup, socialRecordingGroup } from './recordedCourseAudio'
import { loadLessonData } from './social-fluency/lib/data'
import {
  loadApplication, loadFoundation, loadHome, loadLibrary, loadOtherHalf,
  loadProgress, loadSelfAssessment, loadSocialFluency, loadVocabulary,
} from './screenLoaders'

const screens = {
  courses: loadLibrary,
  saved: loadLibrary,
  practice: loadLibrary,
  home: loadHome,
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
  prepareLesson(route)
}
