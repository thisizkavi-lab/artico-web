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

export {
  ReadingHome,
  ElementaryLibrary,
  IntermediateLibrary,
  AdvancedLibrary,
  SavedWordsView,
  InteractiveText,
  WordPopover,
}

function useReadingStore() {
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

function resolveStageFromRoute(route) {
  if (route?.stage) return route.stage
  const col = route?.collection
  if (col === 'saved') return 'saved'
  if (col === 'short' || col === 'stories') return 'elementary'
  if (col === 'everyday' || col === 'media') return 'intermediate'
  if (col === 'ideas' || col === 'literature') return 'advanced'
  return 'home'
}

export default function ReadingCourse({ route }) {
  const { language } = useLanguage()
  const lang = language === 'ja' ? 'ja' : 'en'
  const { state, update } = useReadingStore()

  const stage = resolveStageFromRoute(route)
  const itemId = route?.text || null

  const savePosition = (entry, page = 0, totalPages = 1) => {
    update((prev) => ({
      ...prev,
      positions: {
        ...prev.positions,
        [entry.id]: { page, updatedAt: Date.now() },
      },
      last: {
        stage: entry.stage,
        id: entry.id,
        title: entry.title,
        page,
        totalPages,
      },
    }))
  }

  const markComplete = (id) => {
    update((prev) => ({
      ...prev,
      read: { ...prev.read, [id]: true },
      done: { ...prev.done, [id]: true },
    }))
  }

  const toggleSaveWord = (normKey, payload) => {
    update((prev) => {
      const nextSaved = { ...prev.saved }
      if (nextSaved[normKey]) delete nextSaved[normKey]
      else nextSaved[normKey] = payload
      return { ...prev, saved: nextSaved }
    })
  }

  const removeSavedWord = (normKey) => {
    update((prev) => {
      const nextSaved = { ...prev.saved }
      delete nextSaved[normKey]
      return { ...prev, saved: nextSaved }
    })
  }

  const updatePrefs = (patch) => {
    update((prev) => ({
      ...prev,
      prefs: { ...prev.prefs, ...patch },
    }))
  }

  if (stage === 'saved') {
    return <SavedWordsView lang={lang} store={state} onRemoveWord={removeSavedWord} />
  }

  if (stage === 'elementary') {
    const story = itemId ? ELEMENTARY_STORY_BY_ID[itemId] : null
    if (story) {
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
    return <ElementaryLibrary lang={lang} store={state} />
  }

  if (stage === 'intermediate') {
    const item = itemId ? INTERMEDIATE_BY_ID[itemId] : null
    if (item) {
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
    return <IntermediateLibrary lang={lang} store={state} />
  }

  if (stage === 'advanced') {
    const work = itemId ? ADVANCED_BY_ID[itemId] : null
    if (work) {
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
    return <AdvancedLibrary lang={lang} store={state} />
  }

  return <ReadingHome lang={lang} store={state} />
}
