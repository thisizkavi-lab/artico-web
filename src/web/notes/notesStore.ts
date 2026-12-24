import { useSyncExternalStore } from 'react'
import { getActiveLearnerId } from '../account/learnerStorage'
import {
  DEFAULT_NOTES_WIDGET,
  NOTES_STORAGE_KEY,
  NOTES_WIDGET_KEY,
  normalizeNotesList,
  normalizeWidgetPrefs,
  sortNotes,
  upsertNoteInList,
  type NoteColor,
  type NotesWidgetPrefs,
  type StudyNote,
} from './notesModel'

function scopedKey(base: string): string {
  const userId = getActiveLearnerId()
  return userId ? `${base}::${userId}` : base
}

function safeReadNotes(): StudyNote[] {
  if (typeof window === 'undefined') return []
  try {
    const key = scopedKey(NOTES_STORAGE_KEY)
    let raw = window.localStorage.getItem(key)
    if (!raw && key !== NOTES_STORAGE_KEY) {
      // Carry over guest notes on first sign-in seamlessly.
      const guest = window.localStorage.getItem(NOTES_STORAGE_KEY)
      if (guest) {
        try {
          window.localStorage.setItem(key, guest)
        } catch {
          // Ignore quota errors
        }
        raw = guest
      }
    }
    return raw ? normalizeNotesList(JSON.parse(raw)) : []
  } catch {
    return []
  }
}

function safeReadWidget(): NotesWidgetPrefs {
  if (typeof window === 'undefined') return DEFAULT_NOTES_WIDGET
  try {
    const key = scopedKey(NOTES_WIDGET_KEY)
    const raw = window.localStorage.getItem(key) ?? window.localStorage.getItem(NOTES_WIDGET_KEY)
    return raw ? normalizeWidgetPrefs(JSON.parse(raw)) : DEFAULT_NOTES_WIDGET
  } catch {
    return DEFAULT_NOTES_WIDGET
  }
}

let cachedLearner: string | null = getActiveLearnerId()
let notesCache: StudyNote[] = safeReadNotes()
let widgetCache: NotesWidgetPrefs = safeReadWidget()
let storageListenerAttached = false

const noteWatchers = new Set<() => void>()
const widgetWatchers = new Set<() => void>()

function ensureLearnerFresh(): void {
  const current = getActiveLearnerId()
  if (current !== cachedLearner) {
    cachedLearner = current
    notesCache = safeReadNotes()
    widgetCache = safeReadWidget()
  }
}

function emitNotes(): void {
  noteWatchers.forEach((fn) => fn())
}

function emitWidget(): void {
  widgetWatchers.forEach((fn) => fn())
}

function handleExternalStorage(event: StorageEvent): void {
  const notesKey = scopedKey(NOTES_STORAGE_KEY)
  const widgetKey = scopedKey(NOTES_WIDGET_KEY)
  if (event.key === null || event.key === notesKey || event.key === NOTES_STORAGE_KEY) {
    notesCache = safeReadNotes()
    emitNotes()
  }
  if (event.key === null || event.key === widgetKey || event.key === NOTES_WIDGET_KEY) {
    widgetCache = safeReadWidget()
    emitWidget()
  }
}

function attachStorageListener(): void {
  if (storageListenerAttached || typeof window === 'undefined') return
  window.addEventListener('storage', handleExternalStorage)
  storageListenerAttached = true
}

function detachStorageListenerIfUnused(): void {
  if (!storageListenerAttached || typeof window === 'undefined') return
  if (noteWatchers.size === 0 && widgetWatchers.size === 0) {
    window.removeEventListener('storage', handleExternalStorage)
    storageListenerAttached = false
  }
}

function writeNotes(next: StudyNote[]): void {
  notesCache = next
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(scopedKey(NOTES_STORAGE_KEY), JSON.stringify(next))
    } catch {
      // Guest or private browsing: keep in-memory cache working for this visit.
    }
  }
  emitNotes()
}

function writeWidget(next: NotesWidgetPrefs): void {
  widgetCache = next
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(scopedKey(NOTES_WIDGET_KEY), JSON.stringify(next))
    } catch {
      // Non-fatal
    }
  }
  emitWidget()
}

export function subscribeNotes(fn: () => void): () => void {
  attachStorageListener()
  noteWatchers.add(fn)
  return () => {
    noteWatchers.delete(fn)
    detachStorageListenerIfUnused()
  }
}

export function subscribeNotesWidget(fn: () => void): () => void {
  attachStorageListener()
  widgetWatchers.add(fn)
  return () => {
    widgetWatchers.delete(fn)
    detachStorageListenerIfUnused()
  }
}

const EMPTY_NOTES: StudyNote[] = []

export function useNotes(): StudyNote[] {
  return useSyncExternalStore(
    subscribeNotes,
    () => {
      ensureLearnerFresh()
      return notesCache
    },
    () => EMPTY_NOTES,
  )
}

export function useNotesWidgetPrefs(): NotesWidgetPrefs {
  return useSyncExternalStore(
    subscribeNotesWidget,
    () => {
      ensureLearnerFresh()
      return widgetCache
    },
    () => DEFAULT_NOTES_WIDGET,
  )
}

export function updateNotesWidget(patch: Partial<NotesWidgetPrefs>): NotesWidgetPrefs {
  ensureLearnerFresh()
  const next = normalizeWidgetPrefs({ ...widgetCache, ...patch })
  writeWidget(next)
  return next
}

export function saveStudyNote(draft: {
  id?: string
  title: string
  body: string
  color?: NoteColor
  pinned?: boolean
  sourcePath?: string
  sourceLabel?: string
}): StudyNote | null {
  ensureLearnerFresh()
  const { notes, savedNote } = upsertNoteInList(notesCache, draft, Date.now())
  writeNotes(notes)
  return savedNote
}

export function deleteStudyNote(id: string): StudyNote | null {
  ensureLearnerFresh()
  const target = notesCache.find((n) => n.id === id) ?? null
  if (!target) return null
  writeNotes(notesCache.filter((n) => n.id !== id))
  if (widgetCache.activeNoteId === id) {
    writeWidget({ ...widgetCache, activeNoteId: null })
  }
  return target
}

export function restoreStudyNote(note: StudyNote): void {
  ensureLearnerFresh()
  if (notesCache.some((n) => n.id === note.id)) return
  writeNotes(sortNotes([note, ...notesCache]))
}

export function togglePinStudyNote(id: string): void {
  ensureLearnerFresh()
  const target = notesCache.find((n) => n.id === id)
  if (!target) return
  const next = sortNotes(
    notesCache.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)),
  )
  writeNotes(next)
}

export function setStudyNoteColor(id: string, color: NoteColor): void {
  ensureLearnerFresh()
  const target = notesCache.find((n) => n.id === id)
  if (!target || target.color === color) return
  const next = sortNotes(
    notesCache.map((n) => (n.id === id ? { ...n, color, updatedAt: Date.now() } : n)),
  )
  writeNotes(next)
}

export function openNoteInFloatingWidget(id: string | null): void {
  updateNotesWidget({ enabled: true, folded: false, activeNoteId: id })
}
