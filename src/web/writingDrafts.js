// Writing drafts, worksheets, snapshots, freewrites, and portfolio backups are stored locally.
// Every piece has a validated ID; no draft text is ever transmitted to a server.

export const WRITING_DRAFT_PREFIX = 'artico.web.writing.draft.v1.'
export const WRITING_DRAFT_LIMIT = 40000

export const WRITING_WORKSHEET_PREFIX = 'artico.web.writing.worksheet.v1.'
export const WRITING_STYLE_PREFIX = 'artico.web.writing.style.v1.'
export const WRITING_SNAPSHOTS_PREFIX = 'artico.web.writing.snapshots.v1.'
export const WRITING_CHECKLIST_PREFIX = 'artico.web.writing.checklist.v1.'
export const WRITING_FREEWRITES_KEY = 'artico.web.writing.freewrites.v1'
export const WRITING_META_KEY = 'artico.web.writing.meta.v1'
export const WRITING_PROJECT_TITLE_PREFIX = 'artico.web.writing.projectTitle.v1.'
export const WRITING_SNAPSHOT_LIMIT = 15

const LEGACY_PROMPT_RE = /^c(?:0[1-9]|1[0-4])-\d{3}$/
const EXPANSION_PROMPT_RE = /^x(?:0[1-9]|1[0-2])-\d{3}$/
const FREEWRITE_ID_RE = /^free-[a-z0-9-]{2,64}$/
const EXPRESSION_EXERCISE_RE = /^exp-(?:0[1-9]|1[0-5])$/
const CREATIVE_EXERCISE_RE = /^crv-(?:0[1-9]|1\d|20)$/
const WORKSHOP_STAGE_RE = /^cw-[a-z0-9-]{2,64}$/
const PROJECT_SLUG_RE = /^[a-z0-9-]{2,64}$/

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

function validId(id) {
  if (typeof id !== 'string' || FORBIDDEN_KEYS.has(id)) return false
  return (
    LEGACY_PROMPT_RE.test(id) ||
    EXPANSION_PROMPT_RE.test(id) ||
    FREEWRITE_ID_RE.test(id) ||
    EXPRESSION_EXERCISE_RE.test(id) ||
    CREATIVE_EXERCISE_RE.test(id) ||
    WORKSHOP_STAGE_RE.test(id)
  )
}

function validProjectSlug(slug) {
  return typeof slug === 'string' && !FORBIDDEN_KEYS.has(slug) && PROJECT_SLUG_RE.test(slug)
}

export function isValidWritingId(id) {
  return validId(id)
}

function resolveStorage(storage) {
  if (storage !== undefined) return storage
  try {
    return typeof window !== 'undefined' ? window.localStorage : null
  } catch {
    return null
  }
}

function safeGet(storage, key) {
  const store = resolveStorage(storage)
  if (!store || typeof store.getItem !== 'function') return null
  try {
    return store.getItem(key)
  } catch {
    return null
  }
}

function safeSet(storage, key, value) {
  const store = resolveStorage(storage)
  if (!store || typeof store.setItem !== 'function') return false
  try {
    store.setItem(key, value)
    return true
  } catch {
    return false
  }
}

function safeRemove(storage, key) {
  const store = resolveStorage(storage)
  if (!store || typeof store.removeItem !== 'function') return false
  try {
    store.removeItem(key)
    return true
  } catch {
    return false
  }
}

function parseJsonObject(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null
  try {
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed
    return null
  } catch {
    return null
  }
}

function parseJsonArray(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : null
  } catch {
    return null
  }
}

function randomSlugPart(len = 4) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  let out = ''
  for (let i = 0; i < len; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)]
  }
  return out
}

// ---------------------------------------------------------------------------
// Core Draft API (100% backward-compatible with existing Artico callers/tests)
// ---------------------------------------------------------------------------

export function readWritingDraft(storage, id) {
  if (!validId(id)) return ''
  const value = safeGet(storage, WRITING_DRAFT_PREFIX + id)
  return typeof value === 'string' ? value.slice(0, WRITING_DRAFT_LIMIT) : ''
}

export function saveWritingDraft(storage, id, text) {
  if (!validId(id) || typeof text !== 'string' || text.length > WRITING_DRAFT_LIMIT) return false
  if (text.trim()) return safeSet(storage, WRITING_DRAFT_PREFIX + id, text)
  return safeRemove(storage, WRITING_DRAFT_PREFIX + id)
}

export function listWritingDraftIds(storage, promptIds) {
  const ids = new Set()
  if (!Array.isArray(promptIds)) return ids
  for (const id of promptIds) {
    if (readWritingDraft(storage, id).trim()) ids.add(id)
  }
  return ids
}

export function writingWordCount(text) {
  const trimmed = typeof text === 'string' ? text.trim() : ''
  return trimmed ? trimmed.split(/\s+/u).length : 0
}

// ---------------------------------------------------------------------------
// Worksheet Notes (artico.web.writing.worksheet.v1.<id>)
// ---------------------------------------------------------------------------

function sanitizeWorksheetNotes(notesObj) {
  if (!notesObj || typeof notesObj !== 'object' || Array.isArray(notesObj)) return null
  const clean = {}
  let hasContent = false
  for (const [key, val] of Object.entries(notesObj)) {
    if (!/^[a-zA-Z0-9_-]{1,40}$/.test(key) || FORBIDDEN_KEYS.has(key)) continue
    if (typeof val === 'string') {
      const clipped = val.slice(0, 4000)
      if (clipped.trim()) hasContent = true
      clean[key] = clipped
    } else if (typeof val === 'boolean') {
      if (val) hasContent = true
      clean[key] = val
    } else if (Array.isArray(val)) {
      const items = val
        .filter((item) => typeof item === 'string' && item.trim())
        .map((item) => item.trim().slice(0, 120))
        .slice(0, 12)
      if (items.length > 0) hasContent = true
      clean[key] = items
    }
  }
  return { clean, hasContent }
}

export function readWorksheetNotes(storage, id) {
  if (!validId(id)) return {}
  const parsed = parseJsonObject(safeGet(storage, WRITING_WORKSHEET_PREFIX + id))
  if (!parsed) return {}
  const sanitized = sanitizeWorksheetNotes(parsed)
  return sanitized ? sanitized.clean : {}
}

export function saveWorksheetNotes(storage, id, notesObj) {
  if (!validId(id)) return false
  const sanitized = sanitizeWorksheetNotes(notesObj)
  if (!sanitized) return false
  if (!sanitized.hasContent) return safeRemove(storage, WRITING_WORKSHEET_PREFIX + id)
  return safeSet(storage, WRITING_WORKSHEET_PREFIX + id, JSON.stringify(sanitized.clean))
}

// ---------------------------------------------------------------------------
// Selected Writing Style (artico.web.writing.style.v1.<id>)
// ---------------------------------------------------------------------------

export function readWritingStyle(storage, id) {
  if (!validId(id)) return ''
  const value = safeGet(storage, WRITING_STYLE_PREFIX + id)
  return typeof value === 'string' ? value.trim().slice(0, 80) : ''
}

export function saveWritingStyle(storage, id, style) {
  if (!validId(id) || typeof style !== 'string' || style.length > 80) return false
  const trimmed = style.trim()
  if (!trimmed) return safeRemove(storage, WRITING_STYLE_PREFIX + id)
  return safeSet(storage, WRITING_STYLE_PREFIX + id, trimmed)
}

// ---------------------------------------------------------------------------
// Voice Self-Reflection Checklist (artico.web.writing.checklist.v1.<id>)
// ---------------------------------------------------------------------------

const CHECKLIST_STATES = new Set(['unchecked', 'solid', 'revisit'])

export function readVoiceChecklist(storage, id) {
  if (!validId(id)) return {}
  const parsed = parseJsonObject(safeGet(storage, WRITING_CHECKLIST_PREFIX + id))
  if (!parsed) return {}
  const clean = {}
  for (const [key, val] of Object.entries(parsed)) {
    if (!/^[a-z0-9-]{2,48}$/.test(key) || FORBIDDEN_KEYS.has(key)) continue
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      const state = CHECKLIST_STATES.has(val.state) ? val.state : 'unchecked'
      const note = typeof val.note === 'string' ? val.note.slice(0, 400) : ''
      clean[key] = { state, note }
    }
  }
  return clean
}

export function saveVoiceChecklist(storage, id, checklistObj) {
  if (!validId(id) || !checklistObj || typeof checklistObj !== 'object' || Array.isArray(checklistObj)) {
    return false
  }
  const clean = {}
  let hasContent = false
  for (const [key, val] of Object.entries(checklistObj)) {
    if (!/^[a-z0-9-]{2,48}$/.test(key) || FORBIDDEN_KEYS.has(key)) continue
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      const state = CHECKLIST_STATES.has(val.state) ? val.state : 'unchecked'
      const note = typeof val.note === 'string' ? val.note.slice(0, 400) : ''
      if (state !== 'unchecked' || note.trim()) hasContent = true
      clean[key] = { state, note }
    }
  }
  if (!hasContent) return safeRemove(storage, WRITING_CHECKLIST_PREFIX + id)
  return safeSet(storage, WRITING_CHECKLIST_PREFIX + id, JSON.stringify(clean))
}

// ---------------------------------------------------------------------------
// Revision Snapshots (up to 15 per piece under artico.web.writing.snapshots.v1.<id>)
// ---------------------------------------------------------------------------

function normalizeSnapshotRecord(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  if (typeof raw.id !== 'string' || !raw.id.trim() || typeof raw.text !== 'string') return null
  const text = raw.text.slice(0, WRITING_DRAFT_LIMIT)
  const label = typeof raw.label === 'string' && raw.label.trim()
    ? raw.label.trim().slice(0, 120)
    : 'Saved revision'
  const savedAt = typeof raw.savedAt === 'string' && raw.savedAt.trim()
    ? raw.savedAt
    : new Date().toISOString()
  const words = Number.isFinite(Number(raw.words))
    ? Math.max(0, Math.floor(Number(raw.words)))
    : writingWordCount(text)
  return {
    id: raw.id.trim().slice(0, 80),
    label,
    savedAt,
    text,
    words,
  }
}

export function readSnapshots(storage, id) {
  if (!validId(id)) return []
  const arr = parseJsonArray(safeGet(storage, WRITING_SNAPSHOTS_PREFIX + id))
  if (!arr) return []
  return arr
    .map(normalizeSnapshotRecord)
    .filter(Boolean)
    .slice(0, WRITING_SNAPSHOT_LIMIT)
}

export function saveSnapshot(storage, id, text, label = '') {
  if (!validId(id) || typeof text !== 'string' || !text.trim() || text.length > WRITING_DRAFT_LIMIT) {
    return null
  }
  const existing = readSnapshots(storage, id)
  const cleanLabel = typeof label === 'string' && label.trim()
    ? label.trim().slice(0, 120)
    : `Revision ${existing.length + 1}`
  const snapshot = {
    id: `snap-${Date.now()}-${randomSlugPart(4)}`,
    label: cleanLabel,
    savedAt: new Date().toISOString(),
    text,
    words: writingWordCount(text),
  }
  const next = [snapshot, ...existing].slice(0, WRITING_SNAPSHOT_LIMIT)
  const ok = safeSet(storage, WRITING_SNAPSHOTS_PREFIX + id, JSON.stringify(next))
  return ok ? snapshot : null
}

export function deleteSnapshot(storage, id, snapshotId) {
  if (!validId(id) || typeof snapshotId !== 'string' || !snapshotId.trim()) return false
  const existing = readSnapshots(storage, id)
  const next = existing.filter((item) => item.id !== snapshotId)
  if (next.length === existing.length) return false
  if (next.length === 0) return safeRemove(storage, WRITING_SNAPSHOTS_PREFIX + id)
  return safeSet(storage, WRITING_SNAPSHOTS_PREFIX + id, JSON.stringify(next))
}

// ---------------------------------------------------------------------------
// Free-Writing Desk Index (artico.web.writing.freewrites.v1)
// ---------------------------------------------------------------------------

function normalizeFreewriteRecord(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  if (typeof raw.id !== 'string' || !FREEWRITE_ID_RE.test(raw.id)) return null
  const title = typeof raw.title === 'string' && raw.title.trim()
    ? raw.title.trim().slice(0, 120)
    : 'Untitled piece'
  const createdAt = typeof raw.createdAt === 'string' && raw.createdAt.trim()
    ? raw.createdAt
    : new Date().toISOString()
  const updatedAt = typeof raw.updatedAt === 'string' && raw.updatedAt.trim()
    ? raw.updatedAt
    : createdAt
  return { id: raw.id, title, createdAt, updatedAt }
}

export function listFreewrites(storage) {
  const arr = parseJsonArray(safeGet(storage, WRITING_FREEWRITES_KEY))
  if (!arr) return []
  const seen = new Set()
  const items = []
  for (const raw of arr) {
    const rec = normalizeFreewriteRecord(raw)
    if (rec && !seen.has(rec.id)) {
      seen.add(rec.id)
      items.push(rec)
    }
  }
  items.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))
  return items
}

export function createFreewrite(storage, title = '') {
  const now = new Date()
  const y = now.getUTCFullYear()
  const m = String(now.getUTCMonth() + 1).padStart(2, '0')
  const d = String(now.getUTCDate()).padStart(2, '0')
  const stamp = now.getTime().toString(36)
  const id = `free-${y}${m}${d}-${stamp}-${randomSlugPart(4)}`
  const cleanTitle = typeof title === 'string' && title.trim()
    ? title.trim().slice(0, 120)
    : 'Untitled piece'
  const iso = now.toISOString()
  const record = { id, title: cleanTitle, createdAt: iso, updatedAt: iso }
  const existing = listFreewrites(storage)
  const next = [record, ...existing]
  const ok = safeSet(storage, WRITING_FREEWRITES_KEY, JSON.stringify(next))
  return ok ? record : null
}

export function renameFreewrite(storage, id, title) {
  if (typeof id !== 'string' || !FREEWRITE_ID_RE.test(id)) return null
  const cleanTitle = typeof title === 'string' ? title.trim().slice(0, 120) : ''
  if (!cleanTitle) return null
  const existing = listFreewrites(storage)
  let updated = null
  const next = existing.map((item) => {
    if (item.id !== id) return item
    updated = { ...item, title: cleanTitle, updatedAt: new Date().toISOString() }
    return updated
  })
  if (!updated) return null
  const ok = safeSet(storage, WRITING_FREEWRITES_KEY, JSON.stringify(next))
  return ok ? updated : null
}

export function deleteFreewrite(storage, id) {
  if (typeof id !== 'string' || !FREEWRITE_ID_RE.test(id)) return false
  const existing = listFreewrites(storage)
  const next = existing.filter((item) => item.id !== id)
  const indexOk = next.length > 0
    ? safeSet(storage, WRITING_FREEWRITES_KEY, JSON.stringify(next))
    : safeRemove(storage, WRITING_FREEWRITES_KEY)
  safeRemove(storage, WRITING_DRAFT_PREFIX + id)
  safeRemove(storage, WRITING_WORKSHEET_PREFIX + id)
  safeRemove(storage, WRITING_STYLE_PREFIX + id)
  safeRemove(storage, WRITING_SNAPSHOTS_PREFIX + id)
  safeRemove(storage, WRITING_CHECKLIST_PREFIX + id)
  return indexOk
}

// ---------------------------------------------------------------------------
// Recent Activity Meta (artico.web.writing.meta.v1)
// ---------------------------------------------------------------------------

const ALLOWED_STREAMS = new Set(['prompt', 'freewrite', 'expression', 'creative', 'workshop'])

export function readWritingMeta(storage) {
  const parsed = parseJsonObject(safeGet(storage, WRITING_META_KEY))
  if (!parsed) return null
  const lastId = typeof parsed.lastId === 'string' && validId(parsed.lastId) ? parsed.lastId : ''
  const rawStream = typeof parsed.lastStream === 'string'
    ? parsed.lastStream
    : typeof parsed.lastType === 'string'
      ? parsed.lastType
      : ''
  const lastStream = ALLOWED_STREAMS.has(rawStream) ? rawStream : ''
  const lastTitle = typeof parsed.lastTitle === 'string' ? parsed.lastTitle.trim().slice(0, 160) : ''
  const updatedAt = typeof parsed.updatedAt === 'string' ? parsed.updatedAt : ''
  if (!lastId && !lastStream && !lastTitle) return null
  return { lastId, lastStream, lastTitle, updatedAt }
}

export function saveWritingMeta(storage, meta) {
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) return false
  const lastId = typeof meta.lastId === 'string' && validId(meta.lastId) ? meta.lastId : ''
  const rawStream = typeof meta.lastStream === 'string'
    ? meta.lastStream
    : typeof meta.lastType === 'string'
      ? meta.lastType
      : ''
  const lastStream = ALLOWED_STREAMS.has(rawStream) ? rawStream : ''
  const lastTitle = typeof meta.lastTitle === 'string' ? meta.lastTitle.trim().slice(0, 160) : ''
  const updatedAt = typeof meta.updatedAt === 'string' && meta.updatedAt.trim()
    ? meta.updatedAt
    : new Date().toISOString()
  if (!lastId && !lastStream) return false
  return safeSet(
    storage,
    WRITING_META_KEY,
    JSON.stringify({ lastId, lastStream, lastTitle, updatedAt }),
  )
}

// ---------------------------------------------------------------------------
// Longitudinal Workshop Project Titles (artico.web.writing.projectTitle.v1.<slug>)
// ---------------------------------------------------------------------------

export function readProjectTitle(storage, projectSlug) {
  if (!validProjectSlug(projectSlug)) return ''
  const value = safeGet(storage, WRITING_PROJECT_TITLE_PREFIX + projectSlug)
  return typeof value === 'string' ? value.trim().slice(0, 160) : ''
}

export function saveProjectTitle(storage, projectSlug, title) {
  if (!validProjectSlug(projectSlug) || typeof title !== 'string' || title.length > 160) return false
  const trimmed = title.trim()
  if (!trimmed) return safeRemove(storage, WRITING_PROJECT_TITLE_PREFIX + projectSlug)
  return safeSet(storage, WRITING_PROJECT_TITLE_PREFIX + projectSlug, trimmed)
}

// ---------------------------------------------------------------------------
// Full Portfolio Backup & Restore (JSON Bundle)
// ---------------------------------------------------------------------------

function collectKnownIds(storage, allPromptIds = []) {
  const ids = new Set()
  const projectSlugs = new Set()

  if (Array.isArray(allPromptIds)) {
    for (const id of allPromptIds) {
      if (validId(id)) ids.add(id)
    }
  }

  for (let i = 1; i <= 15; i += 1) {
    ids.add(`exp-${String(i).padStart(2, '0')}`)
  }
  for (let i = 1; i <= 20; i += 1) {
    ids.add(`crv-${String(i).padStart(2, '0')}`)
  }

  for (const fw of listFreewrites(storage)) {
    ids.add(fw.id)
  }

  const store = resolveStorage(storage)
  if (store && typeof store.length === 'number' && typeof store.key === 'function') {
    try {
      for (let i = 0; i < store.length; i += 1) {
        const key = store.key(i)
        if (typeof key !== 'string') continue
        for (const prefix of [
          WRITING_DRAFT_PREFIX,
          WRITING_WORKSHEET_PREFIX,
          WRITING_STYLE_PREFIX,
          WRITING_SNAPSHOTS_PREFIX,
          WRITING_CHECKLIST_PREFIX,
        ]) {
          if (key.startsWith(prefix)) {
            const candidate = key.slice(prefix.length)
            if (validId(candidate)) ids.add(candidate)
          }
        }
        if (key.startsWith(WRITING_PROJECT_TITLE_PREFIX)) {
          const slug = key.slice(WRITING_PROJECT_TITLE_PREFIX.length)
          if (validProjectSlug(slug)) projectSlugs.add(slug)
        }
      }
    } catch {
      // Ignore storage enumeration failure in restricted environments.
    }
  }

  return { ids, projectSlugs }
}

export function exportWritingBundle(storage, allPromptIds = []) {
  const { ids, projectSlugs } = collectKnownIds(storage, allPromptIds)
  const drafts = {}
  const worksheets = {}
  const styles = {}
  const snapshots = {}
  const checklists = {}
  const projectTitles = {}

  for (const id of ids) {
    const draft = readWritingDraft(storage, id)
    if (draft.trim()) drafts[id] = draft

    const notes = readWorksheetNotes(storage, id)
    if (Object.keys(notes).length > 0) worksheets[id] = notes

    const style = readWritingStyle(storage, id)
    if (style) styles[id] = style

    const snaps = readSnapshots(storage, id)
    if (snaps.length > 0) snapshots[id] = snaps

    const checklist = readVoiceChecklist(storage, id)
    if (Object.keys(checklist).length > 0) checklists[id] = checklist
  }

  for (const slug of projectSlugs) {
    const title = readProjectTitle(storage, slug)
    if (title) projectTitles[slug] = title
  }

  const bundle = {
    schema: 'artico.writing.portfolio.bundle',
    version: 1,
    exportedAt: new Date().toISOString(),
    freewrites: listFreewrites(storage),
    meta: readWritingMeta(storage),
    projectTitles,
    drafts,
    worksheets,
    styles,
    snapshots,
    checklists,
  }

  return JSON.stringify(bundle, null, 2)
}

export function importWritingBundle(storage, jsonString) {
  let parsed = null
  if (typeof jsonString === 'string') {
    parsed = parseJsonObject(jsonString)
  } else if (jsonString && typeof jsonString === 'object' && !Array.isArray(jsonString)) {
    parsed = jsonString
  }

  if (!parsed || parsed.schema !== 'artico.writing.portfolio.bundle') {
    return {
      ok: false,
      error: 'Invalid backup file format. Expected an artico Writing portfolio JSON bundle.',
      importedDrafts: 0,
      importedSnapshots: 0,
      importedFreewrites: 0,
      importedWorksheets: 0,
      importedProjectTitles: 0,
    }
  }

  let importedDrafts = 0
  let importedSnapshots = 0
  let importedFreewrites = 0
  let importedWorksheets = 0
  let importedProjectTitles = 0

  if (parsed.drafts && typeof parsed.drafts === 'object' && !Array.isArray(parsed.drafts)) {
    for (const [id, text] of Object.entries(parsed.drafts)) {
      if (validId(id) && typeof text === 'string' && text.trim() && text.length <= WRITING_DRAFT_LIMIT) {
        if (saveWritingDraft(storage, id, text)) importedDrafts += 1
      }
    }
  }

  if (parsed.worksheets && typeof parsed.worksheets === 'object' && !Array.isArray(parsed.worksheets)) {
    for (const [id, notes] of Object.entries(parsed.worksheets)) {
      if (validId(id) && saveWorksheetNotes(storage, id, notes)) {
        importedWorksheets += 1
      }
    }
  }

  if (parsed.styles && typeof parsed.styles === 'object' && !Array.isArray(parsed.styles)) {
    for (const [id, style] of Object.entries(parsed.styles)) {
      if (validId(id) && typeof style === 'string') {
        saveWritingStyle(storage, id, style)
      }
    }
  }

  if (parsed.checklists && typeof parsed.checklists === 'object' && !Array.isArray(parsed.checklists)) {
    for (const [id, checklist] of Object.entries(parsed.checklists)) {
      if (validId(id)) {
        saveVoiceChecklist(storage, id, checklist)
      }
    }
  }

  if (parsed.snapshots && typeof parsed.snapshots === 'object' && !Array.isArray(parsed.snapshots)) {
    for (const [id, snapList] of Object.entries(parsed.snapshots)) {
      if (!validId(id) || !Array.isArray(snapList)) continue
      const existing = readSnapshots(storage, id)
      const byId = new Map(existing.map((s) => [s.id, s]))
      let added = 0
      for (const rawSnap of snapList) {
        const clean = normalizeSnapshotRecord(rawSnap)
        if (clean && !byId.has(clean.id)) {
          byId.set(clean.id, clean)
          added += 1
        }
      }
      if (added > 0) {
        const merged = Array.from(byId.values())
          .sort((a, b) => String(b.savedAt).localeCompare(String(a.savedAt)))
          .slice(0, WRITING_SNAPSHOT_LIMIT)
        if (safeSet(storage, WRITING_SNAPSHOTS_PREFIX + id, JSON.stringify(merged))) {
          importedSnapshots += added
        }
      }
    }
  }

  if (Array.isArray(parsed.freewrites)) {
    const existing = listFreewrites(storage)
    const byId = new Map(existing.map((f) => [f.id, f]))
    for (const rawFw of parsed.freewrites) {
      const clean = normalizeFreewriteRecord(rawFw)
      if (clean && !byId.has(clean.id)) {
        byId.set(clean.id, clean)
        importedFreewrites += 1
      }
    }
    if (byId.size > 0) {
      const merged = Array.from(byId.values()).sort((a, b) =>
        String(b.updatedAt).localeCompare(String(a.updatedAt)),
      )
      safeSet(storage, WRITING_FREEWRITES_KEY, JSON.stringify(merged))
    }
  }

  if (
    parsed.projectTitles &&
    typeof parsed.projectTitles === 'object' &&
    !Array.isArray(parsed.projectTitles)
  ) {
    for (const [slug, title] of Object.entries(parsed.projectTitles)) {
      if (validProjectSlug(slug) && typeof title === 'string' && title.trim()) {
        if (saveProjectTitle(storage, slug, title)) importedProjectTitles += 1
      }
    }
  }

  if (parsed.meta && typeof parsed.meta === 'object') {
    saveWritingMeta(storage, parsed.meta)
  }

  return {
    ok: true,
    importedDrafts,
    importedSnapshots,
    importedFreewrites,
    importedWorksheets,
    importedProjectTitles,
  }
}

// ---------------------------------------------------------------------------
// File Download & Safari-Safe Hidden Same-Origin Iframe Print Helpers
// ---------------------------------------------------------------------------

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function downloadTextFile(filename, content, mimeType = 'text/plain;charset=utf-8') {
  if (typeof document === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') {
    return false
  }
  try {
    const safeName = String(filename || 'writing-draft.txt').replace(/[\\/:*?"<>|]/g, '-')
    const blob = new Blob([String(content ?? '')], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = safeName
    link.rel = 'noopener'
    link.style.display = 'none'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.setTimeout(() => {
      try {
        URL.revokeObjectURL(url)
      } catch {
        // Ignore revoke failure.
      }
    }, 1000)
    return true
  } catch {
    return false
  }
}

export function printHtmlDocument(title, bodyHtml) {
  if (typeof document === 'undefined' || typeof window === 'undefined' || !document.body) {
    return false
  }
  try {
    const iframe = document.createElement('iframe')
    iframe.setAttribute('aria-hidden', 'true')
    iframe.setAttribute('title', 'Print document')
    iframe.style.position = 'fixed'
    iframe.style.right = '0'
    iframe.style.bottom = '0'
    iframe.style.width = '0'
    iframe.style.height = '0'
    iframe.style.border = '0'
    iframe.style.visibility = 'hidden'
    document.body.appendChild(iframe)

    const doc = iframe.contentDocument || iframe.contentWindow?.document
    if (!doc) {
      document.body.removeChild(iframe)
      return false
    }

    const safeTitle = escapeHtml(title || 'artico Writing')
    const markup = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${safeTitle}</title>
<style>
  @page { margin: 1in; }
  html, body {
    margin: 0;
    padding: 0;
    background: #ffffff;
    color: #1c2430;
    font-family: 'Literata', 'Newsreader', Georgia, 'Times New Roman', serif;
    font-size: 11.5pt;
    line-height: 1.72;
  }
  article, section { max-width: 66ch; margin: 0 auto; }
  h1 {
    font-size: 20pt;
    font-weight: 500;
    line-height: 1.25;
    margin: 0 0 0.45rem;
    color: #1c2430;
  }
  h2 {
    font-size: 13.5pt;
    font-weight: 600;
    margin: 1.4rem 0 0.45rem;
    color: #1c2430;
    page-break-after: avoid;
  }
  .print-meta {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 9pt;
    color: #526073;
    border-bottom: 1px solid #d6d1c6;
    padding-bottom: 0.7rem;
    margin-bottom: 1.35rem;
  }
  blockquote {
    margin: 0.9rem 0 1.2rem;
    padding: 0.55rem 0 0.55rem 0.95rem;
    border-left: 2.5px solid #284b8c;
    color: #364152;
    font-style: italic;
  }
  p { margin: 0 0 0.95rem; orphans: 3; widows: 3; }
  hr { border: 0; border-top: 1px solid #d6d1c6; margin: 1.5rem 0; }
</style>
</head>
<body>${String(bodyHtml ?? '')}</body>
</html>`

    doc.open()
    doc.write(markup)
    doc.close()

    const cleanup = () => {
      try {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe)
      } catch {
        // Ignore cleanup errors.
      }
    }

    const triggerPrint = () => {
      try {
        const win = iframe.contentWindow
        if (!win) {
          cleanup()
          return
        }
        win.addEventListener?.('afterprint', cleanup, { once: true })
        win.focus()
        win.print()
      } catch {
        cleanup()
      }
      window.setTimeout(cleanup, 60000)
    }

    window.setTimeout(triggerPrint, 60)
    return true
  } catch {
    return false
  }
}
