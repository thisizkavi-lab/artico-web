import { lazy } from 'react'
import ArticoWeb from './ArticoWeb'
import Home from './Home'
import Progress from './Progress'
import SelfAssessment from './SelfAssessment'
import { Courses, PracticeLibrary, Saved } from './Library'
import { loadConnect } from './screenLoaders'
import { loadRecordingGroup, socialRecordingGroup } from './recordedCourseAudio'
import { loadLessonData } from './social-fluency/lib/data'

const Connect = lazy(loadConnect)
const screens = { Home, Connect, Courses, Progress, SelfAssessment, PracticeLibrary, Saved }

function prepareRoute(route) {
  if (route.page !== 'lesson') return
  const lesson = Number(route.id)
  void loadLessonData(lesson).catch(() => {
    // The lesson screen owns error handling and retry.
  })
  void loadRecordingGroup(socialRecordingGroup(lesson))
}

export default function ArticoIOSEntry() {
  return <ArticoWeb screens={screens} prepareRoute={prepareRoute} />
}
