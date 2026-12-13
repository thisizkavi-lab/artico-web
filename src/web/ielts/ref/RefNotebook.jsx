/**
 * Browser-local IELTS Notebook drawer.
 * Saves quotes, audio excerpt references, and notes with one-click replay and return links.
 * Stored under `artico.ielts.notebook.v1` so it stays completely separate from other courses.
 */
import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { useRefAudioClip } from './RefAudioPlayer.jsx'
import {
  IconExternalLink,
  IconNotebook,
  IconPlay,
  IconPlus,
  IconSquare,
  IconTrash,
  IconX,
} from './RefIcons.jsx'

export const IELTS_NOTEBOOK_KEY = 'artico.ielts.notebook.v1'

function loadNotes() {
  try {
    if (typeof window === 'undefined') return []
    const raw = window.localStorage.getItem(IELTS_NOTEBOOK_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveNotes(notes) {
  try {
    if (typeof window === 'undefined') return false
    window.localStorage.setItem(IELTS_NOTEBOOK_KEY, JSON.stringify(notes))
    return true
  } catch {
    return false
  }
}

const NotebookContext = createContext(null)

export function useRefNotebook() {
  return useContext(NotebookContext)
}

function SavedAudioReplay({ line }) {
  const clip = useRefAudioClip(line.id)
  return (
    <button
      type="button"
      className="text-link"
      onClick={() => (clip.playing ? clip.stop() : clip.segment(line.first, line.last))}
    >
      {clip.playing ? (
        <>
          <IconSquare size={14} fill="currentColor" />
          Stop
        </>
      ) : (
        <>
          <IconPlay size={14} fill="currentColor" />
          Replay line
        </>
      )}
    </button>
  )
}

export function RefNotebookProvider({ children, title, routeHref, track, onChangeTrack }) {
  const [notes, setNotes] = useState(() => loadNotes())
  const [draft, setDraft] = useState(null)
  const [persisted, setPersisted] = useState(true)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const dialogRef = useRef(null)
  const openerRef = useRef(null)

  useEffect(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close()
    }
  }, [routeHref])

  function commitNotes(next) {
    setNotes(next)
    setPersisted(saveNotes(next))
  }

  function openNotebook(quote = '', line = null) {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('artico-notebook'))
    }
    openerRef.current = typeof document !== 'undefined' ? document.activeElement : null
    setConfirmDeleteId(null)
    setDraft({ quote, line, comment: '' })
    if (dialogRef.current && typeof dialogRef.current.showModal === 'function') {
      dialogRef.current.showModal()
      dialogRef.current.scrollTop = 0
    }
  }

  function jumpToNote(entry) {
    dialogRef.current?.close()
    if (entry.track && onChangeTrack) {
      onChangeTrack(entry.track === 'gt' || entry.track === true ? 'gt' : 'academic')
    }
    if (entry.route && typeof window !== 'undefined') {
      const targetHash = entry.route.startsWith('#') ? entry.route : `#${entry.route}`
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash
      }
    }
  }

  return (
    <NotebookContext.Provider value={openNotebook}>
      {children}
      <dialog
        className="notebook"
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close()
        }}
        onClose={() => {
          setDraft(null)
          openerRef.current?.focus?.({ preventScroll: true })
        }}
      >
        <div className="notebook-page">
          <div className="spread-buttons">
            <h2>Notebook</h2>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close notebook"
              onClick={() => dialogRef.current?.close()}
            >
              <IconX size={21} />
            </button>
          </div>

          {draft && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!draft.comment.trim() && !draft.quote) return
                commitNotes([
                  {
                    ...draft,
                    title,
                    route: routeHref,
                    track,
                    id: Date.now(),
                  },
                  ...notes,
                ])
                setDraft({ ...draft, comment: '', quote: '', line: null })
              }}
            >
              <strong>{title}</strong>
              {draft.quote && <blockquote>"{draft.quote}"</blockquote>}
              <textarea
                autoFocus
                aria-label="Write a note"
                placeholder="What would you like to remember?"
                value={draft.comment}
                onChange={(e) => setDraft({ ...draft, comment: e.target.value })}
              />
              <div className="spread-buttons">
                <small>{persisted ? 'Saved in this browser' : 'Saved for this session only'}</small>
                <button
                  type="submit"
                  className="primary"
                  disabled={!draft.comment.trim() && !draft.quote}
                >
                  <IconPlus size={17} />
                  Save note
                </button>
              </div>
            </form>
          )}

          {draft &&
            notes.map((entry) => (
              <div className="notebook-entry" key={entry.id}>
                <div className="spread-buttons">
                  <button
                    type="button"
                    onClick={() => jumpToNote(entry)}
                    className="text-link"
                  >
                    <IconExternalLink size={16} />
                    {entry.title}
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Delete note"
                    onClick={() => setConfirmDeleteId(entry.id)}
                  >
                    <IconTrash size={17} />
                  </button>
                </div>
                {entry.quote && <blockquote>"{entry.quote}"</blockquote>}
                {entry.comment && <p>{entry.comment}</p>}
                {entry.line?.id && <SavedAudioReplay line={entry.line} />}
                {confirmDeleteId === entry.id && (
                  <div className="spread-buttons">
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => setConfirmDeleteId(null)}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => {
                        commitNotes(notes.filter((n) => n.id !== confirmDeleteId))
                        setConfirmDeleteId(null)
                      }}
                    >
                      Delete note
                    </button>
                  </div>
                )}
              </div>
            ))}
        </div>
      </dialog>
    </NotebookContext.Provider>
  )
}

export function RefNotebookButton() {
  const open = useRefNotebook()
  return (
    <button
      type="button"
      className="notebook-btn"
      aria-label="Notebook"
      onClick={() => open?.()}
    >
      <IconNotebook size={19} />
      <span>Notebook</span>
    </button>
  )
}
