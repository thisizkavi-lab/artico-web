import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import {
  displayNoteTitle,
  filterNotes,
  hasNoteContent,
  NOTE_COLORS,
  type NoteColor,
  type StudyNote,
} from './notesModel'
import { colorName, formatNoteCount, formatNoteTime, notesCopy, type NotesCopy } from './notesStrings'
import {
  deleteStudyNote,
  openNoteInFloatingWidget,
  restoreStudyNote,
  saveStudyNote,
  setStudyNoteColor,
  togglePinStudyNote,
  updateNotesWidget,
  useNotes,
  useNotesWidgetPrefs,
} from './notesStore'
import { NotesIcon } from './NotesIcons'
import './notes.css'

function NoteCard({
  note,
  labels,
  lang,
  onOpen,
  onDelete,
}: {
  note: StudyNote
  labels: NotesCopy
  lang: string
  onOpen: (note: StudyNote) => void
  onDelete: (id: string) => void
}) {
  const isUntitled = !note.title.trim()
  return (
    <article
      className="mn-card"
      data-note-color={note.color}
      tabIndex={0}
      role="button"
      aria-label={displayNoteTitle(note.title, labels.untitled)}
      onClick={() => onOpen(note)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(note)
        }
      }}
    >
      <div className="mn-card-head">
        <h3 className={'mn-card-title' + (isUntitled ? ' is-untitled' : '')}>
          {displayNoteTitle(note.title, labels.untitled)}
        </h3>
        <button
          type="button"
          className={'fn-icon-btn mn-card-pin' + (note.pinned ? ' is-pinned' : '')}
          aria-label={note.pinned ? labels.unpin : labels.pin}
          aria-pressed={note.pinned}
          title={note.pinned ? labels.unpin : labels.pin}
          onClick={(e) => {
            e.stopPropagation()
            togglePinStudyNote(note.id)
          }}
        >
          <NotesIcon name={note.pinned ? 'pinFilled' : 'pin'} size={15} />
        </button>
      </div>

      {note.body.trim() && <p className="mn-card-body">{note.body}</p>}

      <div className="mn-card-meta">
        {note.sourcePath && note.sourceLabel ? (
          <a
            href={note.sourcePath}
            className="mn-source-chip"
            title={`${labels.fromLesson}: ${note.sourceLabel}`}
            onClick={(e) => e.stopPropagation()}
          >
            <span>{note.sourceLabel}</span>
          </a>
        ) : (
          <time className="mn-card-time" dateTime={new Date(note.updatedAt).toISOString()}>
            {formatNoteTime(note.updatedAt, lang)}
          </time>
        )}

        <div className="mn-card-actions" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="fn-icon-btn"
            aria-label={labels.openInWidget}
            title={labels.openInWidget}
            onClick={() => openNoteInFloatingWidget(note.id)}
          >
            <NotesIcon name="notepad" size={14} />
          </button>
          <button
            type="button"
            className="fn-icon-btn"
            aria-label={labels.deleteNote}
            title={labels.deleteNote}
            onClick={() => onDelete(note.id)}
          >
            <NotesIcon name="trash" size={14} />
          </button>
        </div>
      </div>
    </article>
  )
}

function NoteEditorModal({
  note,
  labels,
  lang,
  onClose,
  onDelete,
}: {
  note: StudyNote
  labels: NotesCopy
  lang: string
  onClose: () => void
  onDelete: (id: string) => void
}) {
  const [title, setTitle] = useState(note.title)
  const [body, setBody] = useState(note.body)
  const [color, setColor] = useState<NoteColor>(note.color)
  const [pinned, setPinned] = useState(note.pinned)
  const [copied, setCopied] = useState(false)
  const dirtyRef = useRef(false)
  const timerRef = useRef<number | null>(null)
  const bodyRef = useRef<HTMLTextAreaElement | null>(null)

  const latestRef = useRef({ id: note.id, title, body, color, pinned })
  latestRef.current = { id: note.id, title, body, color, pinned }

  const flush = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (!dirtyRef.current) return
    dirtyRef.current = false
    const cur = latestRef.current
    saveStudyNote({
      id: cur.id,
      title: cur.title,
      body: cur.body,
      color: cur.color,
      pinned: cur.pinned,
    })
  }, [])

  const scheduleSave = useCallback(() => {
    dirtyRef.current = true
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      flush()
    }, 300)
  }, [flush])

  useEffect(() => {
    bodyRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        flush()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      flush()
    }
  }, [flush, onClose])

  const handleClose = () => {
    flush()
    onClose()
  }

  const handleCopy = async () => {
    const text = [title.trim(), body.trim()].filter(Boolean).join('\n\n')
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div
      className="mn-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={displayNoteTitle(title, labels.untitled)}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div className="mn-modal" data-note-color={color}>
        <div className="mn-modal-head">
          <input
            type="text"
            className="mn-modal-title"
            value={title}
            placeholder={labels.titlePlaceholder}
            aria-label={labels.titlePlaceholder}
            maxLength={200}
            onChange={(e) => {
              setTitle(e.target.value)
              scheduleSave()
            }}
            onBlur={flush}
          />
          <button
            type="button"
            className={'fn-icon-btn' + (pinned ? ' mn-card-pin is-pinned' : '')}
            aria-label={pinned ? labels.unpin : labels.pin}
            aria-pressed={pinned}
            title={pinned ? labels.unpin : labels.pin}
            onClick={() => {
              const next = !pinned
              setPinned(next)
              togglePinStudyNote(note.id)
            }}
          >
            <NotesIcon name={pinned ? 'pinFilled' : 'pin'} size={17} />
          </button>
          <button
            type="button"
            className="fn-icon-btn"
            aria-label={labels.close}
            title={labels.close}
            onClick={handleClose}
          >
            <NotesIcon name="close" size={17} />
          </button>
        </div>

        <textarea
          ref={bodyRef}
          className="mn-modal-body"
          value={body}
          placeholder={labels.bodyPlaceholder}
          aria-label={labels.bodyPlaceholder}
          onChange={(e) => {
            setBody(e.target.value)
            scheduleSave()
          }}
          onBlur={flush}
        />

        <div className="mn-modal-source">
          <div>
            {note.sourcePath && note.sourceLabel && (
              <a href={note.sourcePath} className="mn-source-chip" onClick={handleClose}>
                <span>{note.sourceLabel}</span>
                <NotesIcon name="arrowUpRight" size={12} />
              </a>
            )}
          </div>
          <time dateTime={new Date(note.updatedAt).toISOString()}>
            {formatNoteTime(note.updatedAt, lang)}
          </time>
        </div>

        <footer className="mn-modal-foot">
          <div className="mn-modal-tools">
            <div className="mn-swatches" role="group" aria-label={labels.colorLabel}>
              {NOTE_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={'fn-swatch' + (color === c ? ' is-selected' : '')}
                  data-swatch-color={c}
                  aria-label={colorName(c, labels)}
                  aria-pressed={color === c}
                  title={colorName(c, labels)}
                  onClick={() => {
                    setColor(c)
                    setStudyNoteColor(note.id, c)
                  }}
                >
                  {color === c && <NotesIcon name="check" size={12} />}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="fn-icon-btn"
              aria-label={copied ? labels.copied : labels.copy}
              title={copied ? labels.copied : labels.copy}
              onClick={handleCopy}
            >
              <NotesIcon name={copied ? 'check' : 'copy'} size={15} />
            </button>
            <button
              type="button"
              className="fn-icon-btn"
              aria-label={labels.deleteNote}
              title={labels.deleteNote}
              onClick={() => {
                dirtyRef.current = false
                onDelete(note.id)
                onClose()
              }}
            >
              <NotesIcon name="trash" size={15} />
            </button>
          </div>
          <button type="button" className="fn-done-btn" onClick={handleClose}>
            {labels.done}
          </button>
        </footer>
      </div>
    </div>
  )
}

export default function MyNotesPage() {
  const { activeLanguage } = useLanguage()
  const labels = useMemo(() => notesCopy(activeLanguage), [activeLanguage])
  const notes = useNotes()
  const widgetPrefs = useNotesWidgetPrefs()

  const [query, setQuery] = useState('')
  const [composerOpen, setComposerOpen] = useState(false)
  const [draftTitle, setDraftTitle] = useState('')
  const [draftBody, setDraftBody] = useState('')
  const [draftColor, setDraftColor] = useState<NoteColor>('default')
  const [draftPinned, setDraftPinned] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletedUndo, setDeletedUndo] = useState<StudyNote | null>(null)

  const composerRef = useRef<HTMLDivElement | null>(null)
  const composerBodyRef = useRef<HTMLTextAreaElement | null>(null)
  const undoTimerRef = useRef<number | null>(null)

  const commitComposer = useCallback(() => {
    if (hasNoteContent(draftTitle, draftBody)) {
      saveStudyNote({
        title: draftTitle,
        body: draftBody,
        color: draftColor,
        pinned: draftPinned,
      })
    }
    setDraftTitle('')
    setDraftBody('')
    setDraftColor('default')
    setDraftPinned(false)
    setComposerOpen(false)
  }, [draftTitle, draftBody, draftColor, draftPinned])

  // Clicking outside the Keep-style composer auto-saves cleanly.
  useEffect(() => {
    if (!composerOpen) return
    const onPointerDown = (e: PointerEvent) => {
      if (composerRef.current && !composerRef.current.contains(e.target as Node)) {
        commitComposer()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [composerOpen, commitComposer])

  useEffect(() => {
    return () => {
      if (undoTimerRef.current !== null) window.clearTimeout(undoTimerRef.current)
    }
  }, [])

  const handleDelete = useCallback((id: string) => {
    const removed = deleteStudyNote(id)
    if (!removed) return
    setDeletedUndo(removed)
    if (undoTimerRef.current !== null) window.clearTimeout(undoTimerRef.current)
    undoTimerRef.current = window.setTimeout(() => {
      undoTimerRef.current = null
      setDeletedUndo(null)
    }, 5500)
  }, [])

  const handleUndo = () => {
    if (!deletedUndo) return
    restoreStudyNote(deletedUndo)
    setDeletedUndo(null)
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current)
      undoTimerRef.current = null
    }
  }

  const filtered = useMemo(
    () => filterNotes(notes, query, labels.untitled),
    [notes, query, labels.untitled],
  )
  const pinnedNotes = useMemo(() => filtered.filter((n) => n.pinned), [filtered])
  const otherNotes = useMemo(() => filtered.filter((n) => !n.pinned), [filtered])
  const editingNote = useMemo(
    () => (editingId ? notes.find((n) => n.id === editingId) ?? null : null),
    [editingId, notes],
  )

  return (
    <div className="aw-page mn-page" lang={activeLanguage}>
      <header className="mn-head">
        <div className="mn-head-title">
          <h1>{labels.myNotes}</h1>
          {notes.length > 0 && (
            <span className="mn-count">{formatNoteCount(notes.length, activeLanguage)}</span>
          )}
        </div>

        <div className="mn-head-controls">
          {notes.length > 0 && (
            <div className="mn-search-wrap">
              <NotesIcon name="search" size={15} />
              <input
                type="search"
                className="mn-search"
                value={query}
                placeholder={labels.searchPlaceholder}
                aria-label={labels.searchPlaceholder}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="mn-search-clear"
                  aria-label={labels.clearSearch}
                  onClick={() => setQuery('')}
                >
                  <NotesIcon name="close" size={13} />
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            role="switch"
            className="mn-widget-switch"
            aria-checked={widgetPrefs.enabled}
            onClick={() => updateNotesWidget({ enabled: !widgetPrefs.enabled })}
          >
            <NotesIcon name="notepad" size={15} />
            <span>{labels.floatingNotepad}</span>
            <span className="mn-switch-pill" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        ref={composerRef}
        className={'mn-composer' + (composerOpen ? ' is-expanded' : '')}
        data-note-color={draftColor}
      >
        {!composerOpen ? (
          <button
            type="button"
            className="mn-composer-collapsed"
            onClick={() => {
              setComposerOpen(true)
              requestAnimationFrame(() => composerBodyRef.current?.focus())
            }}
          >
            <NotesIcon name="plus" size={17} />
            <span>{labels.bodyPlaceholder}</span>
          </button>
        ) : (
          <div
            className="mn-composer-open"
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault()
                commitComposer()
              }
            }}
          >
            <div className="mn-composer-top">
              <input
                type="text"
                className="mn-composer-title"
                value={draftTitle}
                placeholder={labels.titlePlaceholder}
                aria-label={labels.titlePlaceholder}
                maxLength={200}
                onChange={(e) => setDraftTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    composerBodyRef.current?.focus()
                  }
                }}
              />
              <button
                type="button"
                className={'fn-icon-btn' + (draftPinned ? ' mn-card-pin is-pinned' : '')}
                aria-label={draftPinned ? labels.unpin : labels.pin}
                aria-pressed={draftPinned}
                title={draftPinned ? labels.unpin : labels.pin}
                onClick={() => setDraftPinned((v) => !v)}
              >
                <NotesIcon name={draftPinned ? 'pinFilled' : 'pin'} size={16} />
              </button>
            </div>

            <textarea
              ref={composerBodyRef}
              className="mn-composer-body"
              value={draftBody}
              placeholder={labels.bodyPlaceholder}
              aria-label={labels.bodyPlaceholder}
              rows={3}
              onChange={(e) => setDraftBody(e.target.value)}
            />

            <div className="mn-composer-foot">
              <div className="mn-swatches" role="group" aria-label={labels.colorLabel}>
                {NOTE_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={'fn-swatch' + (draftColor === c ? ' is-selected' : '')}
                    data-swatch-color={c}
                    aria-label={colorName(c, labels)}
                    aria-pressed={draftColor === c}
                    title={colorName(c, labels)}
                    onClick={() => setDraftColor(c)}
                  >
                    {draftColor === c && <NotesIcon name="check" size={12} />}
                  </button>
                ))}
              </div>
              <button type="button" className="fn-done-btn" onClick={commitComposer}>
                {labels.done}
              </button>
            </div>
          </div>
        )}
      </div>

      {notes.length === 0 ? (
        <div className="mn-empty">
          <div className="mn-empty-glyph" aria-hidden="true">
            <NotesIcon name="notepad" size={22} />
          </div>
          <h2>{labels.emptyTitle}</h2>
          <p>{labels.emptyBody}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mn-empty">
          <h2>{labels.noSearchMatch}</h2>
          <button type="button" className="fn-done-btn" onClick={() => setQuery('')}>
            {labels.clearSearch}
          </button>
        </div>
      ) : (
        <>
          {pinnedNotes.length > 0 && (
            <section className="mn-section" aria-label={labels.pinnedSection}>
              <h2 className="mn-section-label">{labels.pinnedSection}</h2>
              <div className="mn-grid">
                {pinnedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    labels={labels}
                    lang={activeLanguage}
                    onOpen={(n) => setEditingId(n.id)}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </section>
          )}

          {otherNotes.length > 0 && (
            <section className="mn-section" aria-label={labels.othersSection}>
              {pinnedNotes.length > 0 && (
                <h2 className="mn-section-label">{labels.othersSection}</h2>
              )}
              <div className="mn-grid">
                {otherNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    labels={labels}
                    lang={activeLanguage}
                    onOpen={(n) => setEditingId(n.id)}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {editingNote && (
        <NoteEditorModal
          key={editingNote.id}
          note={editingNote}
          labels={labels}
          lang={activeLanguage}
          onClose={() => setEditingId(null)}
          onDelete={handleDelete}
        />
      )}

      {deletedUndo && (
        <div className="mn-undo-toast" role="status" aria-live="polite">
          <span>{labels.deletedToast}</span>
          <button type="button" className="mn-undo-btn" onClick={handleUndo}>
            {labels.undo}
          </button>
        </div>
      )}
    </div>
  )
}
