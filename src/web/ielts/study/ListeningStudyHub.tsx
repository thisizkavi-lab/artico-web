import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../../Language'
import { REF_ART_SVG } from '../ref/refArtSvg.js'
import { formatRefTime, RefAudioBar, useRefAudioClip } from '../ref/RefAudioPlayer.jsx'
import { IconAudioLines, IconCheck, IconLightbulb, IconPlay, IconVolume2 } from '../ref/RefIcons.jsx'
import { LISTENING_STUDY_AUDIO_META } from './data/listeningAudioMeta'
import { LISTENING_WALKTHROUGHS } from './data/listeningReadingWalkthroughs'
import { PART_PLAYBOOKS } from './data/skillMethods'
import { getStudyV3Ui } from './studyI18n'
import { resolveStudyAudioUrl } from './StudyPrimitives'
import { VisualMethodCards } from './VisualMethodCards'
import type { TextAnnotation, WalkthroughQuestion } from './types'
import './ielts-study-v3.css'

interface ExamPaperMeta {
  rubric: string
  instruction: string
  limit?: string
  sheetTitle: string
  sheetSub?: string
  layout: 'form' | 'mixed' | 'mcq' | 'notes'
}

const EXAM_PAPER_META: Record<number, ExamPaperMeta> = {
  1: {
    rubric: 'Questions 1-4',
    instruction: 'Complete the form below.',
    limit: 'Write ONE WORD AND/OR A NUMBER for each answer.',
    sheetTitle: 'CLIFTON OBSERVATORY SOCIETY',
    sheetSub: 'Membership & Star Party Booking Form',
    layout: 'form',
  },
  2: {
    rubric: 'Questions 1-4',
    instruction: 'Choose the correct letter, A, B or C (Q1-3) and complete the note (Q4).',
    limit: 'Write ONE NUMBER for Question 4.',
    sheetTitle: 'HARBOUR BOTANICAL GLASSHOUSE',
    sheetSub: 'Visitor Orientation',
    layout: 'mixed',
  },
  3: {
    rubric: 'Questions 1-4',
    instruction: 'Choose the correct letter, A, B or C.',
    sheetTitle: 'BIODEGRADABLE ACOUSTIC PANELS',
    sheetSub: 'Tutorial Discussion',
    layout: 'mcq',
  },
  4: {
    rubric: 'Questions 1-4',
    instruction: 'Complete the notes below.',
    limit: 'Write ONE WORD ONLY for each answer.',
    sheetTitle: 'THE CURSUS PUBLICUS RELAY NETWORK',
    sheetSub: 'Lecture Notes',
    layout: 'notes',
  },
}

interface ParsedMcq {
  stem: string
  options: Array<{ letter: string; text: string }>
}

function parseMcqPrompt(prompt: string): ParsedMcq | null {
  const m = prompt.match(/^([\s\S]*?)\s*\((A:\s*[\s\S]+)\)\s*$/)
  if (!m) return null
  const stem = m[1].trim()
  const rawOpts = m[2].split(/\s*\/\s*(?=[A-Z]:\s*)/)
  const options = rawOpts
    .map((part) => {
      const om = part.match(/^([A-Z]):\s*([\s\S]+)$/)
      if (!om) return null
      return { letter: om[1].trim(), text: om[2].trim() }
    })
    .filter((o): o is { letter: string; text: string } => Boolean(o))
  if (options.length < 2) return null
  return { stem, options }
}

interface ParsedBlank {
  label: string
  before: string
  after: string
}

function parseBlankPrompt(prompt: string): ParsedBlank {
  const colonIdx = prompt.indexOf(':')
  let label = ''
  let body = prompt
  if (colonIdx > 0 && colonIdx < prompt.indexOf('____')) {
    label = prompt.slice(0, colonIdx).trim()
    body = prompt.slice(colonIdx + 1).trim()
  }
  const blankIdx = body.indexOf('____')
  if (blankIdx < 0) {
    return { label, before: body, after: '' }
  }
  return {
    label,
    before: body.slice(0, blankIdx),
    after: body.slice(blankIdx + 4),
  }
}

function mapTagToInk(tag: TextAnnotation['tag']): 'rejected' | 'cue' | 'answer' {
  if (tag === 'trap') return 'rejected'
  if (tag === 'ans') return 'answer'
  return 'cue'
}

function RefStyleAnnotatedLine({
  text,
  annotations,
  showMarks,
  onSelect,
}: {
  text: string
  annotations?: TextAnnotation[]
  showMarks: boolean
  onSelect?: (ann: TextAnnotation) => void
}) {
  if (!showMarks || !annotations || annotations.length === 0) return <>{text}</>
  const nodes: React.ReactNode[] = []
  let cursor = 0
  annotations.forEach((ann, idx) => {
    const pos = text.indexOf(ann.phrase, cursor)
    if (pos < 0) return
    if (pos > cursor) nodes.push(<React.Fragment key={`t-${idx}`}>{text.slice(cursor, pos)}</React.Fragment>)
    const inkKind = mapTagToInk(ann.tag)
    nodes.push(
      <mark
        key={`m-${idx}`}
        className={`ink-${inkKind}`}
        title={ann.note}
        onClick={(e) => {
          if (onSelect) {
            e.stopPropagation()
            onSelect(ann)
          }
        }}
      >
        {ann.phrase}
      </mark>,
    )
    cursor = pos + ann.phrase.length
  })
  if (cursor < text.length) nodes.push(<React.Fragment key="tail">{text.slice(cursor)}</React.Fragment>)
  return <>{nodes}</>
}

export function ListeningMethodCard({ part }: { part: number }) {
  const { activeLanguage } = useLanguage()
  const ui = useMemo(() => getStudyV3Ui(activeLanguage), [activeLanguage])
  const playbook = useMemo(
    () => PART_PLAYBOOKS.find((p) => p.skill === 'listening' && p.part === part),
    [part],
  )
  if (!playbook) return null
  return (
    <VisualMethodCards
      title={ui.howToTacklePart}
      timing={playbook.timing}
      steps={playbook.steps}
      skill="listening"
    />
  )
}

export function ListeningWalkthroughCard({ part }: { part: number }) {
  const walkthrough = useMemo(
    () => LISTENING_WALKTHROUGHS.find((w) => w.part === part),
    [part],
  )
  const paperMeta = EXAM_PAPER_META[part] ?? EXAM_PAPER_META[1]

  const audioSource = useMemo(() => {
    if (!walkthrough) return null
    const meta = LISTENING_STUDY_AUDIO_META[walkthrough.audioId]
    if (!meta) return null
    return {
      id: walkthrough.audioId,
      src: resolveStudyAudioUrl(walkthrough.audioId),
      duration: meta.duration,
      peaks: meta.peaks,
      lines: meta.lines,
      script: walkthrough.transcript.map((t) => [t.speaker, t.text]),
    }
  }, [walkthrough])

  const clip = useRefAudioClip(audioSource, true)

  const [showMarks, setShowMarks] = useState(true)
  const [focusedItemIdx, setFocusedItemIdx] = useState(0)
  const [manualTurnIdx, setManualTurnIdx] = useState(0)
  const [selectedAnn, setSelectedAnn] = useState<TextAnnotation | null>(null)

  const transcriptRef = useRef<HTMLDivElement | null>(null)
  const rowRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    setShowMarks(true)
    setFocusedItemIdx(0)
    setManualTurnIdx(0)
    setSelectedAnn(null)
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = 0
    }
  }, [part, walkthrough?.id])

  // Map each question item to the transcript turn that contains its cue/answer
  const itemTurnIndex = useMemo(() => {
    if (!walkthrough) return []
    return walkthrough.items.map((item) => {
      const idx = walkthrough.transcript.findIndex(
        (t) => t.text.includes(item.cuePhrase) || t.text.toLowerCase().includes(item.answer.toLowerCase()),
      )
      return idx >= 0 ? idx : 0
    })
  }, [walkthrough])

  const uniqueSpeakers = useMemo(() => {
    if (!walkthrough) return []
    return Array.from(new Set(walkthrough.transcript.map((t) => t.speaker)))
  }, [walkthrough])

  const isDialogue = uniqueSpeakers.length > 1
  const focusedItem = walkthrough?.items[focusedItemIdx] ?? null
  const activeTurnIdx =
    clip.playing || clip.position > 0 ? Math.max(0, clip.index) : manualTurnIdx

  // Auto-sync right-hand question focus as audio playback advances through turns
  useEffect(() => {
    if (!clip.playing && clip.position <= 0) return
    const qIdx = itemTurnIndex.findIndex((turnIdx) => turnIdx === clip.index)
    if (qIdx >= 0) {
      setFocusedItemIdx(qIdx)
      setSelectedAnn(null)
    }
  }, [clip.index, clip.playing, clip.position, itemTurnIndex])

  // Smoothly scroll transcript upward so the currently active turn glides into view
  useEffect(() => {
    const container = transcriptRef.current
    const row = rowRefs.current[activeTurnIdx]
    if (!container || !row) return
    if (activeTurnIdx === 0 && clip.position === 0 && !clip.playing) {
      container.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const containerRect = container.getBoundingClientRect()
    const rowRect = row.getBoundingClientRect()
    const rowTopInScroll = rowRect.top - containerRect.top + container.scrollTop
    const targetTop = Math.max(0, rowTopInScroll - Math.round(container.clientHeight * 0.14))
    container.scrollTo({ top: targetTop, behavior: 'smooth' })
  }, [activeTurnIdx, clip.playing, clip.position])

  if (!walkthrough) return null

  const focusQuestion = (idx: number) => {
    setFocusedItemIdx(idx)
    setSelectedAnn(null)
    const targetTurn = itemTurnIndex[idx]
    if (targetTurn >= 0) {
      setManualTurnIdx(targetTurn)
      clip.segment(targetTurn, targetTurn)
    }
  }

  const focusLine = (lineIdx: number) => {
    setManualTurnIdx(lineIdx)
    const qIdx = itemTurnIndex.findIndex((t) => t === lineIdx)
    if (qIdx >= 0) {
      setFocusedItemIdx(qIdx)
      setSelectedAnn(null)
    }
    clip.segment(lineIdx, lineIdx)
  }

  const renderExamItem = (item: WalkthroughQuestion, idx: number) => {
    const isFocused = focusedItemIdx === idx
    const mcq = parseMcqPrompt(item.prompt)

    if (mcq) {
      return (
        <div
          key={item.number}
          className={`is3-exam-mcq${isFocused ? ' is-focused' : ''}`}
          onClick={() => focusQuestion(idx)}
        >
          <div className="is3-exam-mcq-head">
            <span className="is3-exam-qnum">{item.number}</span>
            <p className="is3-exam-mcq-stem" lang="en">{mcq.stem}</p>
            <span className="is3-exam-play-icon" aria-hidden="true">
              <IconVolume2 size={14} />
            </span>
          </div>
          <div className="is3-exam-mcq-opts">
            {mcq.options.map((opt) => {
              const isAnswer = item.answer.trim().toUpperCase() === opt.letter
              return (
                <button
                  key={opt.letter}
                  type="button"
                  className={`is3-exam-opt${isAnswer ? ' is-correct' : ''}`}
                  aria-pressed={isAnswer}
                  onClick={(e) => {
                    e.stopPropagation()
                    focusQuestion(idx)
                  }}
                >
                  <span className="is3-exam-opt-letter">{opt.letter}</span>
                  <span className="is3-exam-opt-text" lang="en">{opt.text}</span>
                  {isAnswer && <IconCheck size={14} className="is3-exam-opt-mark" />}
                </button>
              )
            })}
          </div>
        </div>
      )
    }

    const parsed = parseBlankPrompt(item.prompt)

    if (paperMeta.layout === 'form') {
      return (
        <div
          key={item.number}
          className={`is3-exam-form-row${isFocused ? ' is-focused' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => focusQuestion(idx)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              focusQuestion(idx)
            }
          }}
        >
          <span className="is3-exam-form-label" lang="en">{parsed.label || `Item ${item.number}`}</span>
          <span className="is3-exam-form-value" lang="en">
            {parsed.before}
            <span className="is3-exam-gap-wrap is-filled">
              <span className="is3-exam-qnum">{item.number}</span>
              <strong className="is3-exam-ans-inline">{item.answer}</strong>
            </span>
            {parsed.after}
          </span>
          <span className="is3-exam-play-icon" aria-hidden="true">
            <IconVolume2 size={14} />
          </span>
        </div>
      )
    }

    return (
      <div
        key={item.number}
        className={`is3-exam-note-row${isFocused ? ' is-focused' : ''}`}
        role="button"
        tabIndex={0}
        onClick={() => focusQuestion(idx)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            focusQuestion(idx)
          }
        }}
      >
        <div className="is3-exam-note-head">
          {parsed.label && <strong className="is3-exam-note-subhead" lang="en">{parsed.label}</strong>}
          <span className="is3-exam-play-icon" aria-hidden="true">
            <IconVolume2 size={14} />
          </span>
        </div>
        <p className="is3-exam-note-line" lang="en">
          <span className="is3-exam-bullet" aria-hidden="true">&bull;</span>
          <span>
            {parsed.before}
            <span className="is3-exam-gap-wrap is-filled">
              <span className="is3-exam-qnum">{item.number}</span>
              <strong className="is3-exam-ans-inline">{item.answer}</strong>
            </span>
            {parsed.after}
          </span>
        </p>
      </div>
    )
  }

  return (
    <section className="iec-card is3-walk-card listen" aria-label={walkthrough.title}>
      <header className="is3-walk-header">
        <h2>{walkthrough.title}</h2>
        <span className="is3-walk-accent">{walkthrough.accent}</span>
      </header>

      {audioSource && <RefAudioBar clip={clip} />}

      {/* Compact single-card spread: Live auto-scrolling transcript LEFT, Authentic IELTS Exam Paper RIGHT */}
      <div className="spread listen-body is3-listen-spread">
        <section className="listen-script is3-live-script">
          <div className="script-heading">
            <h3>Listen closely</h3>
            {audioSource && (
              <button
                type="button"
                className="clip-play"
                onClick={() => {
                  setManualTurnIdx(0)
                  clip.segment(0, walkthrough.transcript.length - 1)
                }}
              >
                <IconPlay size={13} fill="currentColor" />
                Replay all
              </button>
            )}
          </div>

          <div className="speech-lines is3-live-lines" ref={transcriptRef}>
            {walkthrough.transcript.map((turn, lineIdx) => {
              const isActive = activeTurnIdx === lineIdx
              const showHeader =
                lineIdx === 0 || walkthrough.transcript[lineIdx - 1].speaker !== turn.speaker
              const speakerIdx = uniqueSpeakers.indexOf(turn.speaker)
              const stamp = formatRefTime(clip.track.lines?.[lineIdx]?.start ?? 0)

              return (
                <div
                  key={lineIdx}
                  ref={(el) => {
                    rowRefs.current[lineIdx] = el
                  }}
                  className={`speech-row is3-live-row${isActive ? ' active' : ''}${showHeader ? ' turn' : ''}`}
                >
                  {showHeader && (
                    <div className="speaker-label">
                      {isDialogue && (
                        <img
                          src={
                            speakerIdx === 0
                              ? REF_ART_SVG.avatarReceptionist
                              : REF_ART_SVG.avatarCaller
                          }
                          alt=""
                        />
                      )}
                      {turn.speaker}
                    </div>
                  )}

                  <button
                    type="button"
                    className="utterance"
                    onClick={() => focusLine(lineIdx)}
                  >
                    <span className="listen-stamp">
                      {clip.playing && clip.index === lineIdx ? <IconAudioLines size={15} /> : stamp}
                    </span>
                    <span lang="en">
                      <RefStyleAnnotatedLine
                        text={turn.text}
                        annotations={turn.annotations}
                        showMarks={showMarks}
                        onSelect={(ann) => setSelectedAnn(ann)}
                      />
                    </span>
                  </button>
                </div>
              )
            })}
          </div>

          <div className="script-actions is3-script-actions">
            <button
              type="button"
              onClick={() => setShowMarks((v) => !v)}
              aria-pressed={showMarks}
            >
              <span className="slider-dot" />
              Annotations
            </button>
            <div className="part-marks-key" aria-label="Highlight key">
              <span className="part-key-item">
                <span className="part-key-swatch ink-rejected" aria-hidden="true" />
                Distractor
              </span>
              <span className="part-key-item">
                <span className="part-key-swatch ink-cue" aria-hidden="true" />
                Cue
              </span>
              <span className="part-key-item">
                <span className="part-key-swatch ink-answer" aria-hidden="true" />
                Answer
              </span>
            </div>
          </div>
        </section>

        <aside className="is3-exam-aside" aria-label="Worked example questions">
          <div className="is3-exam-paper">
            <header className="is3-exam-rubric">
              <div className="is3-exam-rubric-line">
                <strong>{paperMeta.rubric}</strong>
                <span>{paperMeta.instruction}</span>
              </div>
              {paperMeta.limit && <p className="is3-exam-limit">{paperMeta.limit}</p>}
            </header>

            <div className="is3-exam-box">
              <div className="is3-exam-box-head">
                <h3>{paperMeta.sheetTitle}</h3>
                {paperMeta.sheetSub && <span>{paperMeta.sheetSub}</span>}
              </div>

              <div className={`is3-exam-body is-layout-${paperMeta.layout}`}>
                {walkthrough.items.map((item, idx) => renderExamItem(item, idx))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {selectedAnn ? (
        <div className="is3-exam-explain" aria-live="polite">
          <div className="is3-exam-explain-row">
            <IconLightbulb size={15} className="is3-exam-explain-icon" />
            <p>
              <strong lang="en">&ldquo;{selectedAnn.phrase}&rdquo;</strong> {selectedAnn.note}
            </p>
          </div>
        </div>
      ) : (
        focusedItem && (
          <div className="is3-exam-explain" aria-live="polite">
            <div className="is3-exam-explain-row">
              <IconLightbulb size={15} className="is3-exam-explain-icon" />
              <p>
                <strong>
                  Q{focusedItem.number} · {focusedItem.answer}:
                </strong>{' '}
                {focusedItem.why}{' '}
                <span className="is3-exam-explain-trap">
                  <em>Trap:</em> {focusedItem.distractor}
                </span>
              </p>
            </div>
          </div>
        )
      )}
    </section>
  )
}

export function ListeningStudyHub({ part }: { part: number }) {
  return (
    <div className="is3-hub">
      <ListeningMethodCard part={part} />
      <ListeningWalkthroughCard part={part} />
    </div>
  )
}
