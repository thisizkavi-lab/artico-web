import { CONVERSATION_PRINCIPLES } from './ConversationPrinciples'
import OtherHalfEssay from './other-half/OtherHalfEssay'
import {
  OhAdultReferenceView,
  OhChapterBookView,
  OhFoundation01View,
  OhFoundation02View,
  OhOriginalRefDetailView,
  OhSlangDictionaryView,
  OhSourceArchiveHubView,
  OhStartHereView,
} from './other-half/OhBookViews'
import './other-half/oh-book.css'
import './other-half/oh-guide.css'

export default function OtherHalfCourse({ route }) {
  const chapter = route?.chapter || null
  const section = route?.section || null

  if (route?.pathLesson) return <OtherHalfEssay route={route} />
  if (chapter === 'introduction') {
    return <OhStartHereView focusIntro />
  }

  if (chapter) {
    const num = Number(chapter)
    if (num >= 1 && num <= 13) {
      return <OhChapterBookView key={num + (route.mode || 'study')} chapterNum={num} mode={route.mode || 'study'} />
    }
  }

  if (section === 'unspoken') {
    return <OhFoundation01View />
  }

  if (section === 'habits' && CONVERSATION_PRINCIPLES.length > 0) {
    return <OhFoundation02View />
  }

  if (section === 'slang') {
    return <OhSlangDictionaryView />
  }

  if (section === 'adult') {
    return <OhAdultReferenceView />
  }

  if (section === 'reference') {
    return <OhSourceArchiveHubView />
  }

  if (section && /^ref-(?:0[1-9]|1[1-3])$/.test(section)) {
    return <OhOriginalRefDetailView refId={section} />
  }

  if (section === 'opening') return <OhStartHereView />

  return <OtherHalfEssay route={route} />
}
