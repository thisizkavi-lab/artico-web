import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import {
  anchoredWidgetPosition,
  DEFAULT_NOTES_WIDGET,
  displayNoteTitle,
  hasNoteContent,
  NOTE_COLORS,
  widgetPointAt,
  type NoteColor,
  type NotesWidgetPrefs,
  type ViewportRect,
} from './notesModel'
import { colorName, formatNoteTime, notesCopy } from './notesStrings'
import {
  saveStudyNote,
  updateNotesWidget,
  useNotes,
  useNotesWidgetPrefs,
} from './notesStore'
import { NotesIcon } from './NotesIcons'
import './notes.css'

export function FloatingNotesSettings() {
  const { activeLanguage } = useLanguage()
  const labels = useMemo(() => notesCopy(activeLanguage), [activeLanguage])
  const prefs = useNotesWidgetPrefs()

  return (
    <fieldset className="fn-settings">
      <legend>{labels.floatingNotepad}</legend>
      <label className="fn-setting-line">
        <NotesIcon name="notepad" size={16} />
        <span>{labels.showWidget}</span>
        <input
          type="checkbox"
          checked={prefs.enabled}
          onChange={(e) => updateNotesWidget({ enabled: e.target.checked })}
        />
      </label>
      <p>{labels.settingsHint}</p>
    </fieldset>
  )
}

function readViewport(host: HTMLElement): ViewportRect {
  const vv = window.visualViewport
  const left = vv?.offsetLeft ?? 0
  const top = vv?.offsetTop ?? 0
  const width = vv?.width ?? window.innerWidth
  const height = vv?.height ?? window.innerHeight
  const nav = host.closest('.aw-app')?.querySelector('.aw-mobile-nav')
  const rect = nav?.getBoundingClientRect()
  const visibleBottom =
    rect &&
    rect.height > 0 &&
    rect.top > top + height * 0.45 &&
    rect.top < top + height &&
    rect.bottom > top + height - 12
  return { left, top, width, height: visibleBottom ? Math.min(height, rect.top - top) : height }
}

function useWidgetViewport(hostRef: React.RefObject<HTMLElement | null>) {
  const [geo, setGeo] = useState<(ViewportRect & { w: number; h: number }) | null>(null)
  useLayoutEffect(() => {
    const node = hostRef.current
    if (!node) return
    const nav = node.closest('.aw-app')?.querySelector('.aw-mobile-nav')
    function measure() {
      if (!node) return
      const viewport = readViewport(node)
      const next = { ...viewport, w: node.offsetWidth, h: node.offsetHeight }
      setGeo((old) =>
        old &&
        Math.abs(old.left - next.left) < 0.5 &&
        Math.abs(old.top - next.top) < 0.5 &&
        Math.abs(old.width - next.width) < 0.5 &&
        Math.abs(old.height - next.height) < 0.5 &&
        Math.abs(old.w - next.w) < 0.5 &&
        Math.abs(old.h - next.h) < 0.5
          ? old
          : next,
      )
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(node)
    if (nav) resize.observe(nav)
    window.addEventListener('resize', measure)
    window.visualViewport?.addEventListener('resize', measure)
    window.visualViewport?.addEventListener('scroll', measure)
    return () => {
      resize.disconnect()
      window.removeEventListener('resize', measure)
      window.visualViewport?.removeEventListener('resize', measure)
      window.visualViewport?.removeEventListener('scroll', measure)
    }
  }, [hostRef])
  return geo
}

interface FloatingNotesProps {
  currentPath?: string
  currentLabel?: string
  isOnNotesPage?: boolean
}

function VisibleFloatingNotes({
  prefs,
  currentPath,
  currentLabel,
}: {
  prefs: NotesWidgetPrefs
  currentPath?: string
  currentLabel?: string
}) {
  const { activeLanguage } = useLanguage()
  const labels = useMemo(() => notesCopy(activeLanguage), [activeLanguage])
  const notes = useNotes()

  const activeNote = useMemo(
    () => (prefs.activeNoteId ? notes.find((n) => n.id === prefs.activeNoteId) ?? null : null),
    [notes, prefs.activeNoteId],
  )

  const [draftId, setDraftId] = useState<string | null>(() => activeNote?.id ?? null)
  const [title, setTitle] = useState<string>(() => activeNote?.title ?? '')
  const [body, setBody] = useState<string>(() => activeNote?.body ?? '')
  const [color, setColor] = useState<NoteColor>(() => activeNote?.color ?? 'default')
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>(() =>
    activeNote ? 'saved' : 'idle',
  )
  const [showList, setShowList] = useState(false)
  const [showPalette, setShowPalette] = useState(false)
  const [moving, setMoving] = useState<{ x: number; y: number } | null>(null)

  const rootRef = useRef<HTMLElement | null>(null)
  const gripRef = useRef<HTMLButtonElement | null>(null)
  const bodyRef = useRef<HTMLTextAreaElement | null>(null)
  const dragRef = useRef<{
    id: number
    x: number
    y: number
    fromX: number
    fromY: number
    destination: { x: number; y: number } | null
  } | null>(null)
  const suppressClickRef = useRef(false)
  const dirtyRef = useRef(false)
  const saveTimerRef = useRef<number | null>(null)

  const latestRef = useRef({
    draftId,
    title,
    body,
    color,
    currentPath,
    currentLabel,
  })
  latestRef.current = { draftId, title, body, color, currentPath, currentLabel }

  const loadNoteIntoEditor = useCallback((noteId: string | null) => {
    const found = noteId ? notes.find((n) => n.id === noteId) ?? null : null
    dirtyRef.current = false
    setDraftId(found?.id ?? null)
    setTitle(found?.title ?? '')
    setBody(found?.body ?? '')
    setColor(found?.color ?? 'default')
    setSaveState(found ? 'saved' : 'idle')
  }, [notes])

  // Keep editor synced when an external action opens a specific note in the widget.
  useEffect(() => {
    if (dirtyRef.current) return
    if (prefs.activeNoteId !== draftId) {
      loadNoteIntoEditor(prefs.activeNoteId)
    } else if (activeNote) {
      if (activeNote.title !== title) setTitle(activeNote.title)
      if (activeNote.body !== body) setBody(activeNote.body)
      if (activeNote.color !== color) setColor(activeNote.color)
    }
  }, [prefs.activeNoteId, activeNote, draftId, title, body, color, loadNoteIntoEditor])

  const flushSave = useCallback(() => {
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current)
      saveTimerRef.current = null
    }
    const cur = latestRef.current
    if (!dirtyRef.current) return cur.draftId
    dirtyRef.current = false
    if (!hasNoteContent(cur.title, cur.body)) {
      if (cur.draftId) {
        saveStudyNote({ id: cur.draftId, title: '', body: '', color: cur.color })
        setDraftId(null)
        updateNotesWidget({ activeNoteId: null })
      }
      setSaveState('idle')
      return null
    }
    const isLessonContext =
      cur.currentPath &&
      cur.currentPath.startsWith('#/') &&
      !cur.currentPath.startsWith('#/home') &&
      !cur.currentPath.startsWith('#/notes') &&
      !cur.currentPath.startsWith('#/account')

    const saved = saveStudyNote({
      id: cur.draftId ?? undefined,
      title: cur.title,
      body: cur.body,
      color: cur.color,
      ...(isLessonContext ? { sourcePath: cur.currentPath, sourceLabel: cur.currentLabel } : {}),
    })
    if (saved) {
      setDraftId(saved.id)
      if (prefs.activeNoteId !== saved.id) {
        updateNotesWidget({ activeNoteId: saved.id })
      }
      setSaveState('saved')
      return saved.id
    }
    setSaveState('idle')
    return null
  }, [prefs.activeNoteId])

  const scheduleAutoSave = useCallback(() => {
    dirtyRef.current = true
    setSaveState('saving')
    if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current)
    saveTimerRef.current = window.setTimeout(() => {
      saveTimerRef.current = null
      flushSave()
    }, 320)
  }, [flushSave])

  // Flush pending edits if user refreshes or closes the tab.
  useEffect(() => {
    const onPageHide = () => {
      flushSave()
    }
    window.addEventListener('pagehide', onPageHide)
    return () => {
      window.removeEventListener('pagehide', onPageHide)
      flushSave()
    }
  }, [flushSave])

  const geo = useWidgetViewport(rootRef)
  const point = moving || prefs
  const pos = geo ? anchoredWidgetPosition(geo, { width: geo.w, height: geo.h }, point) : null

  function pointerDown(e: React.PointerEvent<HTMLElement>) {
    if (e.button !== 0 || !pos || (e.pointerType === 'touch' && !e.isPrimary)) return
    suppressClickRef.current = false
    dragRef.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      fromX: pos.x,
      fromY: pos.y,
      destination: null,
    }
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  function pointerMove(e: React.PointerEvent<HTMLElement>) {
    const d = dragRef.current
    if (!d || d.id !== e.pointerId || !pos) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!d.destination && Math.hypot(dx, dy) < 5) return
    d.destination = widgetPointAt(pos, d.fromX + dx, d.fromY + dy, point)
    suppressClickRef.current = true
    setMoving(d.destination)
  }

  function pointerEnd(e: React.PointerEvent<HTMLElement>) {
    const d = dragRef.current
    if (!d || d.id !== e.pointerId) return
    dragRef.current = null
    if (d.destination) updateNotesWidget(d.destination)
    setMoving(null)
  }

  function handleMoveKeys(e: React.KeyboardEvent<HTMLElement>) {
    const dx = ({ ArrowLeft: -1, ArrowRight: 1 } as Record<string, number>)[e.key] || 0
    const dy = ({ ArrowUp: -1, ArrowDown: 1 } as Record<string, number>)[e.key] || 0
    if (pos && (dx || dy)) {
      e.preventDefault()
      e.stopPropagation()
      const step = e.shiftKey ? 48 : 16
      updateNotesWidget(widgetPointAt(pos, pos.x + step * dx, pos.y + step * dy, point))
    }
    if (e.key === 'Home') {
      e.preventDefault()
      updateNotesWidget({ x: DEFAULT_NOTES_WIDGET.x, y: DEFAULT_NOTES_WIDGET.y })
    }
    if (prefs.folded && (e.key === 'Enter' || e.key === ' ')) {
      suppressClickRef.current = false
    }
  }

  function handleToggleOpen() {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    if (!prefs.folded) {
      flushSave()
      setShowList(false)
      setShowPalette(false)
      updateNotesWidget({ folded: true })
    } else {
      updateNotesWidget({ folded: false })
      requestAnimationFrame(() => bodyRef.current?.focus({ preventScroll: true }))
    }
  }

  function handleNewNote() {
    flushSave()
    dirtyRef.current = false
    setDraftId(null)
    setTitle('')
    setBody('')
    setColor('default')
    setSaveState('idle')
    setShowList(false)
    setShowPalette(false)
    updateNotesWidget({ activeNoteId: null })
    requestAnimationFrame(() => bodyRef.current?.focus({ preventScroll: true }))
  }

  function handleSelectRecent(noteId: string) {
    flushSave()
    loadNoteIntoEditor(noteId)
    setShowList(false)
    setShowPalette(false)
    updateNotesWidget({ activeNoteId: noteId })
    requestAnimationFrame(() => bodyRef.current?.focus({ preventScroll: true }))
  }

  function handleDone() {
    flushSave()
    setShowList(false)
    setShowPalette(false)
    updateNotesWidget({ folded: true })
    requestAnimationFrame(() => gripRef.current?.focus({ preventScroll: true }))
  }

  function handleHide() {
    flushSave()
    setShowList(false)
    setShowPalette(false)
    updateNotesWidget({ enabled: false })
  }

  function handlePickColor(nextColor: NoteColor) {
    setColor(nextColor)
    setShowPalette(false)
    if (hasNoteContent(title, body)) {
      dirtyRef.current = true
      latestRef.current.color = nextColor
      flushSave()
    }
  }

  const gripHandlers = {
    onPointerDown: pointerDown,
    onPointerMove: pointerMove,
    onPointerUp: pointerEnd,
    onPointerCancel: pointerEnd,
    onLostPointerCapture: pointerEnd,
    onKeyDown: handleMoveKeys,
  }

  const statusText =
    saveState === 'saving'
      ? labels.saving
      : saveState === 'saved'
        ? title.trim()
          ? labels.saved
          : labels.savedUntitled
        : ''

  const hasActiveDraft = hasNoteContent(title, body)

  return (
    <section
      ref={rootRef}
      className={'fn-widget' + (prefs.folded ? ' fn-is-folded' : ' fn-is-open')}
      data-note-color={prefs.folded ? 'default' : color}
      data-notes-dragging={moving ? '' : undefined}
      aria-label={labels.floatingNotepad}
      style={
        pos && geo
          ? ({
              left: geo.left + 12 + point.x * Math.max(0, geo.width - 24),
              top: geo.top + 12 + point.y * Math.max(0, geo.height - 24),
              transform: `translate(${-point.x * 100}%, ${-point.y * 100}%)`,
              '--fn-max-w': Math.max(0, geo.width - 24) + 'px',
              '--fn-max-h': Math.max(0, geo.height - 24) + 'px',
            } as React.CSSProperties)
          : { visibility: 'hidden' }
      }
      onKeyDown={(e) => {
        if (e.key === 'Escape' && !prefs.folded && !e.defaultPrevented) {
          e.preventDefault()
          e.stopPropagation()
          if (showPalette) {
            setShowPalette(false)
          } else if (showList) {
            setShowList(false)
          } else {
            handleDone()
          }
        }
      }}
    >
      {prefs.folded ? (
        <button
          ref={gripRef}
          type="button"
          className="fn-grip fn-pill"
          {...gripHandlers}
          onClick={handleToggleOpen}
          aria-label={`${labels.openWidget} · ${labels.moveWidget}`}
          aria-expanded="false"
          title={labels.openWidget}
        >
          <span className="fn-pill-glyph">
            <NotesIcon name="notepad" size={19} />
            {hasActiveDraft && <i className="fn-pill-dot" aria-hidden="true" />}
          </span>
        </button>
      ) : (
        <>
          <header className="fn-bar">
            <div className="fn-bar-left">
              <button
                ref={gripRef}
                type="button"
                className="fn-grip fn-icon-btn"
                {...gripHandlers}
                aria-label={labels.moveWidget}
                title={labels.moveWidget}
              >
                <NotesIcon name="grip" size={16} />
              </button>
              <button
                type="button"
                className="fn-icon-btn fn-list-toggle"
                aria-pressed={showList}
                aria-label={showList ? labels.backToEditor : labels.recentNotes}
                title={showList ? labels.backToEditor : labels.recentNotes}
                onClick={() => {
                  flushSave()
                  setShowPalette(false)
                  setShowList((v) => !v)
                }}
              >
                <NotesIcon name={showList ? 'arrowLeft' : 'list'} size={16} />
                {!showList && notes.length > 0 && (
                  <span className="fn-list-count">{notes.length}</span>
                )}
              </button>
            </div>
            <div
              className="fn-drag-spacer fn-grip"
              onPointerDown={pointerDown}
              onPointerMove={pointerMove}
              onPointerUp={pointerEnd}
              onPointerCancel={pointerEnd}
              onLostPointerCapture={pointerEnd}
            />
            <div className="fn-bar-actions">
              <button
                type="button"
                className="fn-icon-btn"
                aria-label={labels.newNote}
                title={labels.newNote}
                onClick={handleNewNote}
              >
                <NotesIcon name="plus" size={16} />
              </button>
              <a
                href="#/notes"
                className="fn-icon-btn"
                aria-label={labels.allNotes}
                title={labels.allNotes}
                onClick={() => flushSave()}
              >
                <NotesIcon name="external" size={15} />
              </a>
              <button
                type="button"
                className="fn-icon-btn"
                aria-label={labels.minimize}
                title={labels.minimize}
                onClick={handleDone}
              >
                <NotesIcon name="minimize" size={16} />
              </button>
              <button
                type="button"
                className="fn-icon-btn"
                aria-label={labels.hideWidget}
                title={labels.hideWidget}
                onClick={handleHide}
              >
                <NotesIcon name="close" size={15} />
              </button>
            </div>
          </header>

          {showList ? (
            <div className="fn-recent-view">
              <div className="fn-recent-head">
                <span>{labels.recentNotes}</span>
                <button type="button" className="fn-text-btn" onClick={handleNewNote}>
                  <NotesIcon name="plus" size={14} />
                  <span>{labels.newNote}</span>
                </button>
              </div>
              {notes.length === 0 ? (
                <p className="fn-recent-empty">{labels.emptyTitle}</p>
              ) : (
                <ul className="fn-recent-list">
                  {notes.slice(0, 20).map((note) => {
                    const isUntitled = !note.title.trim()
                    const isCurrent = note.id === draftId
                    return (
                      <li key={note.id}>
                        <button
                          type="button"
                          className={'fn-recent-item' + (isCurrent ? ' is-current' : '')}
                          data-note-color={note.color}
                          onClick={() => handleSelectRecent(note.id)}
                        >
                          <span className="fn-recent-row">
                            <strong className={isUntitled ? 'is-untitled' : undefined}>
                              {displayNoteTitle(note.title, labels.untitled)}
                            </strong>
                            <time dateTime={new Date(note.updatedAt).toISOString()}>
                              {formatNoteTime(note.updatedAt, activeLanguage)}
                            </time>
                          </span>
                          {note.body.trim() && (
                            <span className="fn-recent-snippet">{note.body.trim()}</span>
                          )}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
              <a
                href="#/notes"
                className="fn-recent-all"
                onClick={() => flushSave()}
              >
                <span>{labels.allNotes}</span>
                <NotesIcon name="arrowUpRight" size={14} />
              </a>
            </div>
          ) : (
            <>
              <div className="fn-editor">
                <input
                  type="text"
                  className="fn-title-input"
                  value={title}
                  placeholder={labels.titlePlaceholder}
                  aria-label={labels.titlePlaceholder}
                  maxLength={200}
                  onChange={(e) => {
                    setTitle(e.target.value)
                    scheduleAutoSave()
                  }}
                  onBlur={() => flushSave()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      bodyRef.current?.focus()
                    }
                  }}
                />
                <textarea
                  ref={bodyRef}
                  className="fn-body-input"
                  value={body}
                  placeholder={labels.bodyPlaceholder}
                  aria-label={labels.bodyPlaceholder}
                  rows={6}
                  onChange={(e) => {
                    setBody(e.target.value)
                    scheduleAutoSave()
                  }}
                  onBlur={() => flushSave()}
                />
              </div>

              {showPalette && (
                <div className="fn-palette-row" role="group" aria-label={labels.colorLabel}>
                  {NOTE_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={'fn-swatch' + (color === c ? ' is-selected' : '')}
                      data-swatch-color={c}
                      aria-label={colorName(c, labels)}
                      aria-pressed={color === c}
                      title={colorName(c, labels)}
                      onClick={() => handlePickColor(c)}
                    >
                      {color === c && <NotesIcon name="check" size={12} />}
                    </button>
                  ))}
                </div>
              )}

              <footer className="fn-foot">
                <div className="fn-foot-left">
                  <button
                    type="button"
                    className="fn-icon-btn fn-palette-btn"
                    aria-label={labels.colorLabel}
                    aria-expanded={showPalette}
                    title={labels.colorLabel}
                    onClick={() => setShowPalette((v) => !v)}
                  >
                    <NotesIcon name="palette" size={15} />
                  </button>
                  {statusText && (
                    <span className="fn-status" role="status" aria-live="polite">
                      {statusText}
                    </span>
                  )}
                </div>
                <button type="button" className="fn-done-btn" onClick={handleDone}>
                  {labels.done}
                </button>
              </footer>
            </>
          )}
        </>
      )}
    </section>
  )
}

export default function FloatingNotes({
  currentPath,
  currentLabel,
  isOnNotesPage = false,
}: FloatingNotesProps) {
  const prefs = useNotesWidgetPrefs()
  if (!prefs.enabled || isOnNotesPage) return null
  return (
    <VisibleFloatingNotes
      prefs={prefs}
      currentPath={currentPath}
      currentLabel={currentLabel}
    />
  )
}
