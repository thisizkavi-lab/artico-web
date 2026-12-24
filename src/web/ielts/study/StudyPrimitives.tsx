import React, { useEffect, useRef, useState } from 'react'
import { IconCheck, IconClock, IconPause, IconRotateCcw, IconVolume2 } from '../ref/RefIcons.jsx'
import { VisualMethodCards } from './VisualMethodCards'
import type { AnnotatedParagraph, CriterionTag, LexiconHighlight, MethodStep, TextAnnotation } from './types'
import type { StudyV3Ui } from './studyI18n'

export function resolveStudyAudioUrl(audioId: string): string {
  const base =
    (typeof import.meta !== 'undefined' &&
      (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    './'
  const prefix = base.endsWith('/') ? base : `${base}/`
  return `${prefix}audio/ielts-study-v3/${audioId}.mp3`
}

export function StudyAudioPill({
  audioId,
  label,
  pauseLabel,
}: {
  audioId?: string
  label: string
  pauseLabel: string
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setPlaying(false)
    setFailed(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    return () => {
      audioRef.current?.pause()
    }
  }, [audioId])

  if (!audioId || failed) return null

  const toggle = () => {
    const src = resolveStudyAudioUrl(audioId)
    const el = audioRef.current || (audioRef.current = new Audio())
    if (playing) {
      el.pause()
      setPlaying(false)
      return
    }
    if (el.src !== new URL(src, window.location.href).href) {
      el.src = src
    }
    el.onended = () => setPlaying(false)
    el.onerror = () => {
      setPlaying(false)
      setFailed(true)
    }
    el.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false))
  }

  return (
    <button
      type="button"
      className={`is3-audio-pill${playing ? ' is-playing' : ''}`}
      aria-pressed={playing}
      onClick={toggle}
    >
      {playing ? <IconPause size={14} /> : <IconVolume2 size={14} />}
      <span>{playing ? pauseLabel : label}</span>
    </button>
  )
}

export function AnnotatedInlineText({
  text,
  annotations,
  showMarks,
  activeKey,
  onSelectAnnotation,
  keyPrefix = '',
}: {
  text: string
  annotations?: TextAnnotation[]
  showMarks: boolean
  activeKey: string | null
  onSelectAnnotation: (key: string, ann: TextAnnotation) => void
  keyPrefix?: string
}) {
  if (!showMarks || !annotations || annotations.length === 0) {
    return <>{text}</>
  }

  const nodes: React.ReactNode[] = []
  let cursor = 0

  annotations.forEach((ann, idx) => {
    const pos = text.indexOf(ann.phrase, cursor)
    if (pos < 0) return
    if (pos > cursor) {
      nodes.push(<React.Fragment key={`t-${idx}`}>{text.slice(cursor, pos)}</React.Fragment>)
    }
    const key = `${keyPrefix}${idx}`
    const isActive = activeKey === key
    nodes.push(
      <mark
        key={key}
        role="button"
        tabIndex={0}
        className={`is3-mark is-tag-${ann.tag}${isActive ? ' is-active' : ''}`}
        aria-pressed={isActive}
        onClick={(e) => {
          e.stopPropagation()
          onSelectAnnotation(key, ann)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            e.stopPropagation()
            onSelectAnnotation(key, ann)
          }
        }}
      >
        {ann.phrase}
      </mark>,
    )
    cursor = pos + ann.phrase.length
  })

  if (cursor < text.length) {
    nodes.push(<React.Fragment key="tail">{text.slice(cursor)}</React.Fragment>)
  }
  return <>{nodes}</>
}

export function AnnotatedParagraphList({
  paragraphs,
  ui,
  defaultShowMarks = true,
}: {
  paragraphs: AnnotatedParagraph[]
  ui: StudyV3Ui
  defaultShowMarks?: boolean
}) {
  const [showMarks, setShowMarks] = useState(defaultShowMarks)
  const [selected, setSelected] = useState<{ key: string; ann: TextAnnotation } | null>(() => {
    for (let p = 0; p < paragraphs.length; p++) {
      if (paragraphs[p].annotations.length > 0) {
        return { key: `${p}-0`, ann: paragraphs[p].annotations[0] }
      }
    }
    return null
  })

  useEffect(() => {
    for (let p = 0; p < paragraphs.length; p++) {
      if (paragraphs[p].annotations.length > 0) {
        setSelected({ key: `${p}-0`, ann: paragraphs[p].annotations[0] })
        return
      }
    }
    setSelected(null)
  }, [paragraphs])

  const wordCount = paragraphs
    .map((p) => p.text.trim())
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length

  const usedTags = Array.from(
    new Set(paragraphs.flatMap((p) => p.annotations.map((a) => a.tag))),
  ) as CriterionTag[]

  return (
    <div className="is3-model-box">
      <div className="is3-model-toolbar">
        <div className="is3-model-meta">
          <span className="is3-word-badge">
            {wordCount} {ui.wordsLabel}
          </span>
          {showMarks && usedTags.length > 0 && (
            <div className="is3-legend" aria-label="Annotation criteria">
              {usedTags.map((tag) => (
                <span key={tag} className={`is3-legend-chip is-tag-${tag}`}>
                  {ui.tags[tag]}
                </span>
              ))}
            </div>
          )}
        </div>
        <button
          type="button"
          className="is3-toggle-btn"
          aria-pressed={showMarks}
          onClick={() => setShowMarks((v) => !v)}
        >
          {showMarks ? ui.showAnnotations : ui.hideAnnotations}
        </button>
      </div>

      <div className="is3-paragraphs" lang="en">
        {paragraphs.map((para, pIdx) => (
          <div key={`${para.role}-${pIdx}`} className="is3-para-row">
            <span className="is3-para-role">{para.role}</span>
            <p className="is3-para-text">
              <AnnotatedInlineText
                text={para.text}
                annotations={para.annotations}
                showMarks={showMarks}
                activeKey={selected?.key ?? null}
                keyPrefix={`${pIdx}-`}
                onSelectAnnotation={(key, ann) => setSelected({ key, ann })}
              />
            </p>
          </div>
        ))}
      </div>

      {showMarks && selected && (
        <aside className={`is3-inspector is-tag-${selected.ann.tag}`} aria-live="polite">
          <div className="is3-inspector-head">
            <span className={`is3-legend-chip is-tag-${selected.ann.tag}`}>
              {ui.tags[selected.ann.tag]}
            </span>
            <strong lang="en">&ldquo;{selected.ann.phrase}&rdquo;</strong>
          </div>
          <p>{selected.ann.note}</p>
        </aside>
      )}
      {showMarks && !selected && <p className="is3-hint">{ui.tapHighlightHint}</p>}
    </div>
  )
}

export function CompactMethodSteps({
  title,
  timing,
  steps,
  skill,
}: {
  title: string
  timing?: string
  steps: MethodStep[]
  skill?: string
}) {
  return <VisualMethodCards title={title} timing={timing} steps={steps} skill={skill} />
}

export function LexiconStrip({
  title,
  items,
}: {
  title: string
  items: LexiconHighlight[]
}) {
  if (!items.length) return null
  return (
    <div className="is3-lex-block">
      <h4>{title}</h4>
      <ul className="is3-lex-grid">
        {items.map((item) => (
          <li key={item.phrase} className="is3-lex-item">
            <strong lang="en">{item.phrase}</strong>
            <span>{item.note}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function formatSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${m}:${String(r).padStart(2, '0')}`
}

export function TimedWritingScratchpad({
  storageKey,
  minutes,
  minWords,
  ui,
}: {
  storageKey: string
  minutes: number
  minWords: number
  ui: StudyV3Ui
}) {
  const [text, setText] = useState(() => {
    try {
      return typeof window !== 'undefined' ? window.localStorage.getItem(storageKey) || '' : ''
    } catch {
      return ''
    }
  })
  const [remaining, setRemaining] = useState(minutes * 60)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    try {
      setText(typeof window !== 'undefined' ? window.localStorage.getItem(storageKey) || '' : '')
    } catch {
      setText('')
    }
    setRemaining(minutes * 60)
    setRunning(false)
  }, [storageKey, minutes])

  useEffect(() => {
    if (!running) return undefined
    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  const words = text.trim() ? text.trim().split(/\s+/).length : 0

  const handleChange = (val: string) => {
    setText(val)
    try {
      window.localStorage.setItem(storageKey, val)
    } catch {
      // ignore blocked storage
    }
  }

  return (
    <div className="is3-scratchpad">
      <div className="is3-scratch-bar">
        <div className="is3-timer-group">
          <span className={`is3-timer-readout${remaining <= 120 && running ? ' is-low' : ''}`}>
            <IconClock size={15} />
            {formatSec(remaining)}
          </span>
          <button
            type="button"
            className="is3-mini-btn"
            onClick={() => setRunning((v) => !v)}
          >
            {running ? ui.pauseTimer : ui.startTimer}
          </button>
          <button
            type="button"
            className="is3-mini-btn is-ghost"
            onClick={() => {
              setRunning(false)
              setRemaining(minutes * 60)
            }}
            aria-label={ui.resetTimer}
          >
            <IconRotateCcw size={13} />
          </button>
        </div>
        <span className={`is3-word-count${words >= minWords ? ' is-reached' : ''}`}>
          {words} / {minWords}+ {ui.wordsLabel}
          {words >= minWords && <IconCheck size={14} />}
        </span>
      </div>
      <textarea
        className="is3-scratch-textarea"
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={ui.yourDraftPlaceholder}
        rows={7}
      />
    </div>
  )
}

export function SpeakingPracticeTimer({
  seconds,
  label,
  ui,
}: {
  seconds: number
  label: string
  ui: StudyV3Ui
}) {
  const [remaining, setRemaining] = useState(seconds)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    setRemaining(seconds)
    setRunning(false)
  }, [seconds])

  useEffect(() => {
    if (!running) return undefined
    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  return (
    <div className="is3-speak-timer">
      <span className={`is3-timer-readout${remaining === 0 ? ' is-done' : ''}`}>
        <IconClock size={14} />
        <strong>{label}</strong> · {formatSec(remaining)}
      </span>
      <button
        type="button"
        className="is3-mini-btn"
        onClick={() => {
          if (remaining === 0) setRemaining(seconds)
          setRunning((v) => !v)
        }}
      >
        {running ? ui.pauseTimer : ui.startTimer}
      </button>
      {remaining !== seconds && (
        <button
          type="button"
          className="is3-mini-btn is-ghost"
          aria-label={ui.resetTimer}
          onClick={() => {
            setRunning(false)
            setRemaining(seconds)
          }}
        >
          <IconRotateCcw size={13} />
        </button>
      )}
    </div>
  )
}
