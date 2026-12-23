import { lazy } from 'react'
import ArticoWeb from './ArticoWeb'
import { parseRoute } from './learning'
import { prepareFirstScreen, prepareLesson } from './prepareRoute'
import {
  loadConnect,
  loadHome,
  loadLibrary,
  loadProgress,
  loadSelfAssessment,
} from './screenLoaders'

// Warm only the active initial route in parallel with shell startup so iOS does
// not parse Home, Library, Progress, and Self-Assessment synchronously on boot.
if (typeof window !== 'undefined') {
  prepareFirstScreen(parseRoute(window.location.hash))
}

const screens = {
  Home: lazy(loadHome),
  Connect: lazy(loadConnect),
  Courses: lazy(() => loadLibrary().then((mod) => ({ default: mod.Courses }))),
  Progress: lazy(loadProgress),
  SelfAssessment: lazy(loadSelfAssessment),
  PracticeLibrary: lazy(() => loadLibrary().then((mod) => ({ default: mod.PracticeLibrary }))),
  Saved: lazy(() => loadLibrary().then((mod) => ({ default: mod.Saved }))),
}

export default function ArticoIOSEntry() {
  return <ArticoWeb screens={screens} prepareRoute={prepareLesson} />
}
