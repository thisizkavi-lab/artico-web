import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './Language'
import './reading/reading.css'
import {
  READING_STORAGE_KEY,
  loadReadingState,
  saveReadingState,
} from './reading/readingStore'
import { ELEMENTARY_STORIES, ELEMENTARY_STORY_BY_ID } from './reading/data/elementaryIndex'
import { INTERMEDIATE_BY_ID, INTERMEDIATE_ITEMS } from './reading/data/intermediateData'
import { ADVANCED_BY_ID, ADVANCED_WORKS } from './reading/data/advancedData'
import {
  AdvancedLibrary,
  ElementaryLibrary,
  IntermediateLibrary,
  ReadingHome,
  SavedWordsView,
} from './reading/ReadingLibrary'
import { InteractiveText, WordPopover } from './reading/InteractiveText'
import ElementaryReader from './reading/ElementaryReader'
import IntermediateReader from './reading/IntermediateReader'
import AdvancedReader from './reading/AdvancedReader'
import ReadingCourseShell from './reading/course/ReadingCourseShell'
import { UNIT_BY_ID } from './reading/course/readingCourseData'

export {
  ReadingHome,
  ElementaryLibrary,
  IntermediateLibrary,
  AdvancedLibrary,
  SavedWordsView,
  InteractiveText,
  WordPopover,
}

function useLegacyReadingStore() {
  const [state, setState] = useState(loadReadingState)
  const ref = useRef(state)

  const update = (updater) => {
    const next = updater(ref.current)
    ref.current = next
    setState(next)
    saveReadingState(next)
  }

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== READING_STORAGE_KEY) return
      const fresh = loadReadingState()
      ref.current = fresh
      setState(fresh)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return { state, update }
}

export default function ReadingCourse({ route }) {
  const { language } = useLanguage()
  const lang = language === 'ja' ? 'ja' : 'en'
  const { state, update } = useLegacyReadingStore()

  // Preserve deep-linked legacy Reading items cleanly if visited directly
  const itemId = route?.text || null
  const stage = route?.stage || null
  const isNewCourseUnit = Boolean(itemId && UNIT_BY_ID[itemId])

  if (itemId && !isNewCourseUnit) {
    const savePosition = (entry, page = 0, totalPages = 1) => {
      update((prev) => ({
        ...prev,
        positions: { ...prev.positions, [entry.id]: { page, updatedAt: Date.now() } },
        last: { stage: entry.stage, id: entry.id, title: entry.title, page, totalPages },
      }))
    }
    const markComplete = (id) => {
      update((prev) => ({ ...prev, read: { ...prev.read, [id]: true }, done: { ...prev.done, [id]: true } }))
    }
    const toggleSaveWord = (normKey, payload) => {
      update((prev) => {
        const nextSaved = { ...prev.saved }
        if (nextSaved[normKey]) delete nextSaved[normKey]
        else nextSaved[normKey] = payload
        return { ...prev, saved: nextSaved }
      })
    }
    const updatePrefs = (patch) => {
      update((prev) => ({ ...prev, prefs: { ...prev.prefs, ...patch } }))
    }

    if (stage === 'elementary' && ELEMENTARY_STORY_BY_ID[itemId]) {
      const story = ELEMENTARY_STORY_BY_ID[itemId]
      const idx = ELEMENTARY_STORIES.findIndex((s) => s.id === story.id)
      const nextStory = idx >= 0 && idx < ELEMENTARY_STORIES.length - 1 ? ELEMENTARY_STORIES[idx + 1] : null
      return (
        <ElementaryReader
          story={story}
          nextStory={nextStory}
          lang={lang}
          store={state}
          onSavePosition={savePosition}
          onMarkComplete={markComplete}
          onToggleSaveWord={toggleSaveWord}
          onUpdatePrefs={updatePrefs}
        />
      )
    }

    if (stage === 'intermediate' && INTERMEDIATE_BY_ID[itemId]) {
      const item = INTERMEDIATE_BY_ID[itemId]
      const idx = INTERMEDIATE_ITEMS.findIndex((i) => i.id === item.id)
      const nextItem = idx >= 0 && idx < INTERMEDIATE_ITEMS.length - 1 ? INTERMEDIATE_ITEMS[idx + 1] : null
      return (
        <IntermediateReader
          item={item}
          nextItem={nextItem}
          lang={lang}
          store={state}
          onSavePosition={savePosition}
          onMarkComplete={markComplete}
          onToggleSaveWord={toggleSaveWord}
          onUpdatePrefs={updatePrefs}
        />
      )
    }

    if (stage === 'advanced' && ADVANCED_BY_ID[itemId]) {
      const work = ADVANCED_BY_ID[itemId]
      const idx = ADVANCED_WORKS.findIndex((w) => w.id === work.id)
      const nextWork = idx >= 0 && idx < ADVANCED_WORKS.length - 1 ? ADVANCED_WORKS[idx + 1] : null
      return (
        <AdvancedReader
          work={work}
          nextWork={nextWork}
          lang={lang}
          store={state}
          onSavePosition={savePosition}
          onMarkComplete={markComplete}
          onToggleSaveWord={toggleSaveWord}
          onUpdatePrefs={updatePrefs}
        />
      )
    }
  }

  return <ReadingCourseShell route={route} />
}
