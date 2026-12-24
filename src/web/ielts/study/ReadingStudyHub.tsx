import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../../Language'
import { IconCheck, IconLightbulb } from '../ref/RefIcons.jsx'
import { READING_WALKTHROUGHS } from './data/listeningReadingWalkthroughs'
import { PART_PLAYBOOKS } from './data/skillMethods'
import { getStudyV3Ui } from './studyI18n'
import { VisualMethodCards } from './VisualMethodCards'
import type { ReadingWalkthrough, TextAnnotation, WalkthroughReadingItem } from './types'
import './ielts-study-v3.css'

function mapTagToInk(tag: TextAnnotation['tag']): 'rejected' | 'cue' | 'answer' {
  if (tag === 'trap') return 'rejected'
  if (tag === 'ans') return 'answer'
  return 'cue'
}

function ReadingAnnotatedText({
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
    if (pos > cursor) {
      nodes.push(<React.Fragment key={`t-${idx}`}>{text.slice(cursor, pos)}</React.Fragment>)
    }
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
  if (cursor < text.length) {
    nodes.push(<React.Fragment key="tail">{text.slice(cursor)}</React.Fragment>)
  }
  return <>{nodes}</>
}

function getReadingRubric(walkthrough: ReadingWalkthrough): {
  rubric: string
  instruction: string
  limit?: string
} {
  const formats = walkthrough.items.map((it) => it.format.toUpperCase())
  if (formats.every((f) => f.includes('TRUE / FALSE'))) {
    return {
      rubric: 'Questions 1-4',
      instruction: 'Do the following statements agree with the information given in the passage?',
      limit: 'Choose TRUE, FALSE, or NOT GIVEN.',
    }
  }
  if (formats.some((f) => f.includes('YES / NO'))) {
    return {
      rubric: 'Questions 1-4',
      instruction: 'Do the statements agree with the views of the writer (Q1-3), and answer Q4.',
      limit: 'Choose YES, NO, NOT GIVEN, or A-D.',
    }
  }
  if (formats.some((f) => f.includes('NO MORE THAN TWO WORDS'))) {
    return {
      rubric: 'Questions 1-4',
      instruction: 'Complete the notes below using words from the text.',
      limit: 'Write NO MORE THAN TWO WORDS for each answer.',
    }
  }
  if (formats.some((f) => f.includes('ONE WORD ONLY'))) {
    return {
      rubric: 'Questions 1-4',
      instruction: 'Match each paragraph heading (Q1-2) and complete the summary (Q3-4).',
      limit: 'Write ONE WORD ONLY for Questions 3-4.',
    }
  }
  return {
    rubric: 'Questions 1-4',
    instruction: 'Choose the correct heading (Q1-2) and the correct letter, A-D (Q3-4).',
  }
}

function splitBlank(prompt: string): { before: string; after: string } | null {
  const idx = prompt.indexOf('____')
  if (idx < 0) return null
  return { before: prompt.slice(0, idx), after: prompt.slice(idx + 4) }
}

function normalizeParaLabel(raw: string): string {
  return /^Paragraph\s+/i.test(raw) ? raw : `Paragraph ${raw}`
}

export function ReadingMethodCard({ part, track = 'academic' }: { part: number; track?: string }) {
  const isGt = track === 'gt'
  const { activeLanguage } = useLanguage()
  const ui = useMemo(() => getStudyV3Ui(activeLanguage), [activeLanguage])
  const playbook = useMemo(
    () =>
      PART_PLAYBOOKS.find(
        (p) => p.skill === (isGt ? 'reading-gt' : 'reading') && p.part === part,
      ),
    [isGt, part],
  )
  if (!playbook) return null
  return (
    <VisualMethodCards
      title={ui.howToTacklePart}
      timing={playbook.timing}
      steps={playbook.steps}
      skill={isGt ? 'reading-gt' : 'reading'}
    />
  )
}

export function ReadingWalkthroughCard({
  part,
  track = 'academic',
}: {
  part: number
  track?: string
}) {
  const isGt = track === 'gt'
  const walkthrough = useMemo(
    () =>
      READING_WALKTHROUGHS.find(
        (w) => w.track === (isGt ? 'gt' : 'academic') && w.part === part,
      ),
    [isGt, part],
  )

  const [showMarks, setShowMarks] = useState(true)
  const [focusedItemIdx, setFocusedItemIdx] = useState(0)
  const [activeParaIdx, setActiveParaIdx] = useState(0)
  const [selectedAnn, setSelectedAnn] = useState<TextAnnotation | null>(null)

  const passageRef = useRef<HTMLDivElement | null>(null)
  const paraRefs = useRef<Array<HTMLDivElement | null>>([])

  const itemParaIndex = useMemo(() => {
    if (!walkthrough) return []
    return walkthrough.items.map((item) => {
      const idx = walkthrough.paragraphs.findIndex((p) => p.label === item.paragraphLabel)
      return idx >= 0 ? idx : 0
    })
  }, [walkthrough])

  useEffect(() => {
    setShowMarks(true)
    setFocusedItemIdx(0)
    setActiveParaIdx(0)
    setSelectedAnn(null)
    if (passageRef.current) passageRef.current.scrollTop = 0
  }, [part, isGt, walkthrough?.id])

  // Smoothly scroll passage container to active paragraph
  useEffect(() => {
    const container = passageRef.current
    const el = paraRefs.current[activeParaIdx]
    if (!container || !el) return
    if (activeParaIdx === 0) {
      container.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const cRect = container.getBoundingClientRect()
    const eRect = el.getBoundingClientRect()
    const offset = eRect.top - cRect.top + container.scrollTop
    container.scrollTo({ top: Math.max(0, offset - 14), behavior: 'smooth' })
  }, [activeParaIdx])

  if (!walkthrough) return null

  const rubric = getReadingRubric(walkthrough)
  const focusedItem = walkthrough.items[focusedItemIdx] ?? null

  const selectQuestion = (idx: number) => {
    setFocusedItemIdx(idx)
    setSelectedAnn(null)
    const targetPara = itemParaIndex[idx] ?? 0
    setActiveParaIdx(targetPara)
  }

  const renderExamRow = (item: WalkthroughReadingItem, idx: number) => {
    const isFocused = focusedItemIdx === idx
    const blank = splitBlank(item.prompt)
    const isTfng =
      item.options &&
      item.options.length === 3 &&
      (item.options.includes('TRUE') || item.options.includes('YES'))

    // 1. TRUE/FALSE/NOT GIVEN or YES/NO/NOT GIVEN compact exam row
    if (isTfng && item.options) {
      return (
        <div
          key={item.number}
          className={`is3-exam-tfng-row${isFocused ? ' is-focused' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => selectQuestion(idx)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              selectQuestion(idx)
            }
          }}
        >
          <div className="is3-exam-tfng-top">
            <span className="is3-exam-qnum">{item.number}</span>
            <p className="is3-exam-tfng-stem" lang="en">{item.prompt}</p>
          </div>
          <div className="is3-exam-tfng-pills">
            {item.options.map((opt) => {
              const isAns = opt === item.answer
              return (
                <span key={opt} className={`is3-exam-tfng-pill${isAns ? ' is-correct' : ''}`}>
                  {opt}
                </span>
              )
            })}
            <span className="is3-exam-para-tag">{normalizeParaLabel(item.paragraphLabel)}</span>
          </div>
        </div>
      )
    }

    // 2. Summary / Note Completion with inline boxed numbered blank
    if (blank) {
      return (
        <div
          key={item.number}
          className={`is3-exam-note-row${isFocused ? ' is-focused' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => selectQuestion(idx)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              selectQuestion(idx)
            }
          }}
        >
          <p className="is3-exam-note-line" lang="en">
            <span className="is3-exam-bullet" aria-hidden="true">&bull;</span>
            <span>
              {blank.before}
              <span className="is3-exam-gap-wrap is-filled">
                <span className="is3-exam-qnum">{item.number}</span>
                <strong className="is3-exam-ans-inline">{item.answer}</strong>
              </span>
              {blank.after}
            </span>
          </p>
        </div>
      )
    }

    // 3. Matching Headings / Multiple Choice compact exam row
    return (
      <div
        key={item.number}
        className={`is3-exam-mcq${isFocused ? ' is-focused' : ''}`}
        role="button"
        tabIndex={0}
        onClick={() => selectQuestion(idx)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            selectQuestion(idx)
          }
        }}
      >
        <div className="is3-exam-mcq-head">
          <span className="is3-exam-qnum">{item.number}</span>
          <p className="is3-exam-mcq-stem" lang="en">{item.prompt}</p>
        </div>
        <div className="is3-exam-read-picked">
          <IconCheck size={14} className="is3-exam-opt-mark" />
          <strong lang="en">{item.answer}</strong>
        </div>
      </div>
    )
  }

  return (
    <section className="iec-card is3-walk-card is3-read-card" aria-label={walkthrough.title}>
      <header className="is3-walk-header">
        <h2>{walkthrough.title}</h2>
        <span className="is3-walk-accent">{walkthrough.formatFocus}</span>
      </header>

      <div className="spread listen-body is3-listen-spread">
        <section className="listen-script is3-live-script">
          <div className="script-heading">
            <h3>Read closely</h3>
            <div className="is3-para-jumps" role="group" aria-label="Jump to paragraph">
              {walkthrough.paragraphs.map((para, pIdx) => (
                <button
                  key={para.label}
                  type="button"
                  className={`is3-para-jump${activeParaIdx === pIdx ? ' is-active' : ''}`}
                  onClick={() => setActiveParaIdx(pIdx)}
                >
                  {para.label.replace(/^Paragraph\s+/i, '')}
                </button>
              ))}
            </div>
          </div>

          <div className="speech-lines is3-live-lines is3-read-lines" ref={passageRef}>
            {walkthrough.paragraphs.map((para, pIdx) => {
              const isActive = activeParaIdx === pIdx
              return (
                <div
                  key={para.label}
                  ref={(el) => {
                    paraRefs.current[pIdx] = el
                  }}
                  className={`is3-read-para${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveParaIdx(pIdx)}
                >
                  <span className="is3-read-para-label">{normalizeParaLabel(para.label)}</span>
                  <p lang="en">
                    <ReadingAnnotatedText
                      text={para.text}
                      annotations={para.annotations}
                      showMarks={showMarks}
                      onSelect={(ann) => {
                        setActiveParaIdx(pIdx)
                        setSelectedAnn(ann)
                      }}
                    />
                  </p>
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
                <strong>{rubric.rubric}</strong>
                <span>{rubric.instruction}</span>
              </div>
              {rubric.limit && <p className="is3-exam-limit">{rubric.limit}</p>}
            </header>

            <div className="is3-exam-box">
              <div className="is3-exam-body is-layout-reading">
                {walkthrough.items.map((item, idx) => renderExamRow(item, idx))}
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
                  Q{focusedItem.number} · {focusedItem.answer} ({normalizeParaLabel(focusedItem.paragraphLabel)}):
                </strong>{' '}
                {focusedItem.why}{' '}
                <span className="is3-exam-explain-trap">
                  <em>Trap:</em> {focusedItem.trapNote}
                </span>
              </p>
            </div>
          </div>
        )
      )}
    </section>
  )
}

export function ReadingStudyHub({ part, track = 'academic' }: { part: number; track?: string }) {
  return (
    <div className="is3-hub">
      <ReadingMethodCard part={part} track={track} />
      <ReadingWalkthroughCard part={part} track={track} />
    </div>
  )
}
