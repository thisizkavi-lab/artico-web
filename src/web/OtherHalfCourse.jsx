import { useEffect } from 'react'
import { CONVERSATION_PRINCIPLES } from './ConversationPrinciples'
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

export default function OtherHalfCourse({ route }) {
  const chapter = route?.chapter || null
  const section = route?.section || null

  useEffect(() => {
    if (chapter === 'introduction') {
      const el = document.getElementById('deeper-reading')
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' })
    } else if (section === 'worlds') {
      const el = document.getElementById('course-map')
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
  }, [chapter, section])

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

  return <OhStartHereView />
}
