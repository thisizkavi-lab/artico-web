// Pure data model, normalization, and viewport anchoring for Artico My Notes.

export const NOTES_STORAGE_KEY = 'artico.notes.v1'
export const NOTES_WIDGET_KEY = 'artico.notes-widget.v1'

export type NoteColor = 'default' | 'sand' | 'sage' | 'mist' | 'blush'

export const NOTE_COLORS: readonly NoteColor[] = ['default', 'sand', 'sage', 'mist', 'blush'] as const

export interface StudyNote {
  id: string
  title: string
  body: string
  color: NoteColor
  pinned: boolean
  sourcePath?: string
  sourceLabel?: string
  createdAt: number
  updatedAt: number
}

export interface NotesWidgetPrefs {
  enabled: boolean
  folded: boolean
  activeNoteId: string | null
  x: number
  y: number
}

export const DEFAULT_NOTES_WIDGET: Readonly<NotesWidgetPrefs> = Object.freeze({
  enabled: true,
  folded: true,
  activeNoteId: null,
  x: 1,
  y: 0.86,
})

const MAX_TITLE_LEN = 200
const MAX_BODY_LEN = 25000
const MAX_NOTES = 500

function clampUnit(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(1, Math.max(0, value))
    : fallback
}

export function isNoteColor(value: unknown): value is NoteColor {
  return typeof value === 'string' && (NOTE_COLORS as readonly string[]).includes(value)
}

export function hasNoteContent(title: string, body: string): boolean {
  return title.trim().length > 0 || body.trim().length > 0
}

export function displayNoteTitle(title: string, untitledLabel: string): string {
  const trimmed = title.trim()
  return trimmed.length > 0 ? trimmed : untitledLabel
}

export function generateNoteId(now = Date.now()): string {
  const rand = Math.random().toString(36).slice(2, 8)
  return `note-${now.toString(36)}-${rand}`
}

export function normalizeNote(raw: unknown): StudyNote | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  if (typeof r.id !== 'string' || !r.id.trim()) return null
  const title = typeof r.title === 'string' ? r.title.slice(0, MAX_TITLE_LEN) : ''
  const body = typeof r.body === 'string' ? r.body.slice(0, MAX_BODY_LEN) : ''
  if (!hasNoteContent(title, body)) return null
  const createdAt = typeof r.createdAt === 'number' && Number.isFinite(r.createdAt) ? r.createdAt : Date.now()
  const updatedAt = typeof r.updatedAt === 'number' && Number.isFinite(r.updatedAt) ? r.updatedAt : createdAt
  const sourcePath =
    typeof r.sourcePath === 'string' && r.sourcePath.startsWith('#/') && r.sourcePath.length <= 320
      ? r.sourcePath
      : undefined
  const sourceLabel =
    sourcePath && typeof r.sourceLabel === 'string' && r.sourceLabel.trim().length > 0
      ? r.sourceLabel.trim().slice(0, 120)
      : undefined
  return {
    id: r.id.trim().slice(0, 80),
    title,
    body,
    color: isNoteColor(r.color) ? r.color : 'default',
    pinned: r.pinned === true,
    ...(sourcePath ? { sourcePath } : {}),
    ...(sourceLabel ? { sourceLabel } : {}),
    createdAt,
    updatedAt,
  }
}

export function normalizeNotesList(raw: unknown): StudyNote[] {
  if (!Array.isArray(raw)) return []
  const seen = new Set<string>()
  const out: StudyNote[] = []
  for (const item of raw) {
    const note = normalizeNote(item)
    if (!note || seen.has(note.id)) continue
    seen.add(note.id)
    out.push(note)
    if (out.length >= MAX_NOTES) break
  }
  return sortNotes(out)
}

export function sortNotes(notes: readonly StudyNote[]): StudyNote[] {
  return [...notes].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
    return b.updatedAt - a.updatedAt
  })
}

export function upsertNoteInList(
  notes: readonly StudyNote[],
  draft: {
    id?: string
    title: string
    body: string
    color?: NoteColor
    pinned?: boolean
    sourcePath?: string
    sourceLabel?: string
  },
  now = Date.now(),
): { notes: StudyNote[]; savedNote: StudyNote | null } {
  const cleanTitle = draft.title.slice(0, MAX_TITLE_LEN)
  const cleanBody = draft.body.slice(0, MAX_BODY_LEN)
  const existing = draft.id ? notes.find((n) => n.id === draft.id) : undefined

  if (!hasNoteContent(cleanTitle, cleanBody)) {
    if (existing) {
      return {
        notes: notes.filter((n) => n.id !== existing.id),
        savedNote: null,
      }
    }
    return { notes: [...notes], savedNote: null }
  }

  if (existing) {
    const unchanged =
      existing.title === cleanTitle &&
      existing.body === cleanBody &&
      (draft.color === undefined || existing.color === draft.color) &&
      (draft.pinned === undefined || existing.pinned === draft.pinned)
    if (unchanged) {
      return { notes: [...notes], savedNote: existing }
    }
    const updated: StudyNote = {
      ...existing,
      title: cleanTitle,
      body: cleanBody,
      color: draft.color && isNoteColor(draft.color) ? draft.color : existing.color,
      pinned: draft.pinned !== undefined ? draft.pinned : existing.pinned,
      updatedAt: now,
    }
    const next = sortNotes(notes.map((n) => (n.id === existing.id ? updated : n)))
    return { notes: next, savedNote: updated }
  }

  const created: StudyNote = {
    id: draft.id || generateNoteId(now),
    title: cleanTitle,
    body: cleanBody,
    color: draft.color && isNoteColor(draft.color) ? draft.color : 'default',
    pinned: draft.pinned === true,
    ...(draft.sourcePath && draft.sourcePath.startsWith('#/') ? { sourcePath: draft.sourcePath } : {}),
    ...(draft.sourcePath && draft.sourceLabel ? { sourceLabel: draft.sourceLabel.slice(0, 120) } : {}),
    createdAt: now,
    updatedAt: now,
  }
  const next = sortNotes([created, ...notes]).slice(0, MAX_NOTES)
  return { notes: next, savedNote: created }
}

export function filterNotes(notes: readonly StudyNote[], query: string, untitledLabel: string): StudyNote[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return [...notes]
  return notes.filter((note) => {
    const titleText = displayNoteTitle(note.title, untitledLabel).toLowerCase()
    return (
      titleText.includes(needle) ||
      note.body.toLowerCase().includes(needle) ||
      (note.sourceLabel ? note.sourceLabel.toLowerCase().includes(needle) : false)
    )
  })
}

export function normalizeWidgetPrefs(raw: unknown): NotesWidgetPrefs {
  const v = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : null
  return {
    enabled: typeof v?.enabled === 'boolean' ? v.enabled : DEFAULT_NOTES_WIDGET.enabled,
    folded: typeof v?.folded === 'boolean' ? v.folded : DEFAULT_NOTES_WIDGET.folded,
    activeNoteId: typeof v?.activeNoteId === 'string' && v.activeNoteId.trim() ? v.activeNoteId : null,
    x: clampUnit(v?.x, DEFAULT_NOTES_WIDGET.x),
    y: clampUnit(v?.y, DEFAULT_NOTES_WIDGET.y),
  }
}

export interface ViewportRect {
  left: number
  top: number
  width: number
  height: number
}

export interface WidgetBounds {
  left: number
  top: number
  rangeX: number
  rangeY: number
  x: number
  y: number
}

const fit = (value: number, extent: number) => Math.max(0, Math.min(value, extent))

export function anchoredWidgetPosition(
  view: ViewportRect,
  size: { width: number; height: number },
  point: { x: number; y: number },
  gap = 12,
): WidgetBounds {
  const rangeX = Math.max(0, view.width - size.width - gap * 2)
  const rangeY = Math.max(0, view.height - size.height - gap * 2)
  return {
    left: view.left + gap,
    top: view.top + gap,
    rangeX,
    rangeY,
    x: view.left + gap + point.x * rangeX,
    y: view.top + gap + point.y * rangeY,
  }
}

export function widgetPointAt(
  bounds: WidgetBounds,
  x: number,
  y: number,
  previous: { x: number; y: number } = DEFAULT_NOTES_WIDGET,
): { x: number; y: number } {
  return {
    x: bounds.rangeX ? fit(x - bounds.left, bounds.rangeX) / bounds.rangeX : previous.x,
    y: bounds.rangeY ? fit(y - bounds.top, bounds.rangeY) / bounds.rangeY : previous.y,
  }
}
