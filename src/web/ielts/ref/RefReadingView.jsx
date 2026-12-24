/**
 * Reading Worked Examples & Shorter Practice Drills (Academic Passages 1-3 & GT Sections 1-3).
 * Features sentence-by-sentence manual Highlight mode independent of teacher evidence spans,
 * TFNG / Headings / Note Completion / YNNG decision cards, counter-reasoning notes,
 * and Notebook quote capture.
 */
import React, { useEffect, useRef, useState } from 'react'
import { REF_READING_DATA } from './data/refReadingData.js'
import { useRefNotebook } from './RefNotebook.jsx'
import {
  IconAlertCircle,
  IconArrowDown,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUp,
  IconCheck,
  IconHighlighter,
  IconNotebook,
  IconRotateCcw,
  IconX,
} from './RefIcons.jsx'

const { xM: ACADEMIC_SERIES, IM: GT_SERIES, vM: FAMILY_META, VM: PRACTICE_PROMPTS } = REF_READING_DATA

function SentenceSpan({ text, evidence, highlightMode, marked, toggle }) {
  const idx = evidence ? text.indexOf(evidence) : -1
  const content =
    idx < 0 ? (
      text
    ) : (
      <>
        {text.slice(0, idx)}
        <mark>{evidence}</mark>
        {text.slice(idx + evidence.length)}
      </>
    )

  if (highlightMode) {
    return (
      <button
        type="button"
        className="reading-sentence"
        aria-pressed={marked}
        onClick={toggle}
      >
        {content}
      </button>
    )
  }
  return <span className={marked ? 'reading-marked' : ''}>{content}</span>
}

function ReadingExtractCard({ item, evidence, hasGap, jumpBack, articleRef }) {
  const [highlightMode, setHighlightMode] = useState(false)
  const [marked, setMarked] = useState([])

  useEffect(() => {
    setHighlightMode(false)
    setMarked([])
  }, [item.title])

  function toggleSentence(id) {
    setMarked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <article
      ref={articleRef}
      tabIndex={-1}
      className={`reading-page sheet${hasGap ? ' reading-gap' : ''}`}
    >
      <div className="reading-tools">
        <span className="eyebrow">Extract</span>
        {marked.length > 0 && (
          <button type="button" onClick={() => setMarked([])}>
            Clear marks
          </button>
        )}
        <button
          type="button"
          aria-pressed={highlightMode}
          onClick={() => setHighlightMode((v) => !v)}
        >
          <IconHighlighter size={16} />
          {highlightMode ? 'Done' : 'Highlight'}
        </button>
      </div>

      {highlightMode && <small>Tap a sentence to mark it. Tap again to undo.</small>}

      <h3>{item.title}</h3>
      {item.paragraphs.map((para, pIdx) => (
        <p key={pIdx}>
          <b>{'ABC'[pIdx]}</b>
          {para.split(/(?<=\.) /).map((sentence, sIdx) => {
            const id = `${pIdx}-${sIdx}`
            return (
              <React.Fragment key={id}>
                {sIdx > 0 ? ' ' : ''}
                <SentenceSpan
                  text={sentence}
                  evidence={evidence}
                  highlightMode={highlightMode}
                  marked={marked.includes(id)}
                  toggle={() => toggleSentence(id)}
                />
              </React.Fragment>
            )
          })}
        </p>
      ))}

      <button type="button" className="reading-jump" onClick={jumpBack}>
        Question <IconArrowDown size={16} />
      </button>
    </article>
  )
}

function focusCenter(el) {
  if (!el) return
  el.focus?.({ preventScroll: true })
  el.scrollIntoView?.({ block: 'center' })
}

export function RefReadingView({ part, practice = false, track = 'academic' }) {
  const isGt = track === 'gt'
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(['', '', ''])
  const [checked, setChecked] = useState(false)
  const openNotebook = useRefNotebook()
  const articleRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    setStep(0)
    setAnswers(['', '', ''])
    setChecked(false)
  }, [part, practice, isGt])

  const series = isGt ? GT_SERIES : ACADEMIC_SERIES
  const entry = series[part - 1]
  if (!entry) return null

  const { family, examples } = entry
  const item = examples[practice ? 1 : 0]
  const [heading, intro, defaultChoices] = FAMILY_META[family]
  const [claim, rawKey, evidenceQuote, explanation] = item.tasks[step]
  const choices = item.choices ?? defaultChoices
  const expected = item.choices ? item.choices[rawKey] : rawKey
  const showSolution = !practice || checked
  const isMissing = rawKey === 'Not Given'

  const isStepCorrect = (idx) => {
    const k = item.tasks[idx][1]
    const target = item.choices ? item.choices[k] : k
    return answers[idx].trim().toLowerCase() === target.toLowerCase()
  }

  const verdict = isMissing ? 'missing' : ['False', 'No'].includes(rawKey) ? 'against' : 'for'
  const allFilled = answers.every((a) => a.trim())
  const setCurrentAnswer = (val) => setAnswers((prev) => prev.map((x, idx) => (idx === step ? val : x)))
  const firstBlank = answers.findIndex((a) => !a.trim())
  const paraIndex = item.paragraphs.findIndex((p) => p.includes(evidenceQuote))
  const paraLetter = 'ABC'[Math.max(0, paraIndex)]

  function resetAll() {
    setChecked(false)
    setAnswers(['', '', ''])
    setStep(0)
  }

  return (
    <section className="reading">
      <header className="lesson-intro">
        <h2>{practice && family === 'completion' ? 'Complete the notes' : heading}</h2>
        <p>
          {practice
            ? PRACTICE_PROMPTS[family]
            : isGt && family === 'facts'
              ? 'Read each claim carefully. Is it supported, contradicted or left open by the notice?'
              : intro}
        </p>
        {!practice && <button type="button" className="text-link part-mobile-jump"
          onClick={() => focusCenter(panelRef.current)}>
          Go to the question <IconArrowDown size={16} />
        </button>}
      </header>

      <div className="reading-layout spread" data-verdict={verdict}>
        <ReadingExtractCard
          item={item}
          evidence={showSolution ? evidenceQuote : null}
          hasGap={isMissing}
          articleRef={articleRef}
          jumpBack={() => focusCenter(panelRef.current)}
        />

        <div className="reading-panel" ref={panelRef} tabIndex={-1}>
          <div className="reading-progress">
            <span className="eyebrow">
              {checked ? 'Review' : practice ? 'Questions' : 'Worked examples'}
            </span>
            <div>
              {item.tasks.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Question ${idx + 1}${
                    checked
                      ? isStepCorrect(idx)
                        ? ', correct'
                        : ', incorrect'
                      : answers[idx]
                        ? ', answered'
                        : ''
                  }`}
                  className={
                    checked
                      ? isStepCorrect(idx)
                        ? 'correct'
                        : 'incorrect'
                      : answers[idx]
                        ? 'answered'
                        : ''
                  }
                  aria-current={step === idx ? 'step' : undefined}
                  onClick={() => setStep(idx)}
                >
                  {idx + 1}
                  {checked && (isStepCorrect(idx) ? <IconCheck size={14} /> : <IconX size={14} />)}
                </button>
              ))}
            </div>
          </div>

          <div className="reading-question" key={`${step}-${checked}`}>
            <h3>{claim}</h3>

            {choices && (
              <div className={`reading-options${item.choices ? ' reading-list' : ''}`}>
                {choices.map((choice, cIdx) => {
                  const picked = answers[step] === choice
                  const isExpected = showSolution && choice === expected
                  const inner = (
                    <>
                      {item.choices && <span>{['i', 'ii', 'iii', 'iv'][cIdx]}</span>}
                      {choice}
                      {isExpected && <IconCheck size={17} />}
                      {checked && picked && !isExpected && <IconX size={17} />}
                    </>
                  )
                  return checked ? (
                    <span
                      key={choice}
                      className={isExpected ? 'solution' : picked ? 'error' : ''}
                    >
                      {inner}
                    </span>
                  ) : (
                    <button
                      key={choice}
                      type="button"
                      className={isExpected ? 'solution' : showSolution && picked ? 'explore' : ''}
                      aria-pressed={showSolution ? (answers[step] ? picked : isExpected) : picked}
                      onClick={() => setCurrentAnswer(showSolution && picked ? '' : choice)}
                    >
                      {inner}
                    </button>
                  )
                })}
              </div>
            )}

            {!choices &&
              (showSolution ? (
                <p>
                  <strong className="reading-word">{expected}</strong>
                </p>
              ) : (
                <input
                  aria-label="One word answer"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="One word"
                  value={answers[step]}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                />
              ))}

            {!practice && choices && answers[step] && answers[step] !== expected && (
              <p className="note reading-counter" role="status">
                <strong>Why not {answers[step]}? </strong>
                {item.choices
                  ? 'Check the whole paragraph. The main point must account for the details that follow.'
                  : isMissing
                    ? 'The passage gives context but leaves the crucial detail open. Neither side can be supported.'
                    : answers[step] === 'Not Given'
                      ? 'The text addresses the claim directly, so the information is present.'
                      : verdict === 'for'
                        ? 'A change in wording can leave the meaning intact. Compare the phrases below.'
                        : 'The subject is the same, but the meaning is reversed. Compare the phrases below.'}
              </p>
            )}

            {checked && (
              <p
                role="status"
                className={`reading-result ${isStepCorrect(step) ? 'correct' : 'incorrect'}`}
              >
                {isStepCorrect(step) ? <IconCheck size={17} /> : <IconX size={17} />}{' '}
                {isStepCorrect(step) ? 'Correct' : `Your answer - ${answers[step]}`}
              </p>
            )}

            {showSolution && (
              <div className="reading-reason">
                <div className="reading-source">
                  <strong>
                    {isMissing ? <IconAlertCircle size={17} /> : null}
                    {isMissing ? 'What we know' : 'Evidence'} · Paragraph {paraLetter}
                  </strong>
                  {openNotebook && (
                    <button
                      type="button"
                      aria-label="Save passage quote to notebook"
                      title="Save quote to notebook"
                      onClick={() => openNotebook(evidenceQuote)}
                    >
                      <IconNotebook size={18} />
                    </button>
                  )}
                </div>
                <blockquote>"{evidenceQuote}"</blockquote>
                <p>{explanation}</p>
              </div>
            )}
          </div>

          <div className="reading-controls">
            <button
              type="button"
              className="reading-jump"
              onClick={() =>
                focusCenter(
                  (showSolution && articleRef.current?.querySelector('mark')) || articleRef.current
                )
              }
            >
              <IconArrowUp size={16} />
              Text
            </button>
            {step > 0 && (
              <button type="button" className="text-link" onClick={() => setStep(step - 1)}>
                <IconArrowLeft size={16} />
                Back
              </button>
            )}
            {practice && !checked && allFilled ? (
              <button
                type="button"
                className="primary"
                onClick={() => {
                  setChecked(true)
                  setStep(0)
                }}
              >
                Check answers <IconCheck size={16} />
              </button>
            ) : step < 2 || (practice && !checked) ? (
              <button
                type="button"
                className="primary"
                onClick={() => setStep(step < 2 ? step + 1 : Math.max(0, firstBlank))}
              >
                {step === 2 ? 'Unanswered' : practice ? 'Next question' : 'Next example'}{' '}
                <IconArrowRight size={16} />
              </button>
            ) : (
              <button type="button" className="secondary" onClick={resetAll}>
                <IconRotateCcw size={16} />
                {practice ? 'Try again' : 'Start over'}
              </button>
            )}
          </div>
        </div>
      </div>

      {!practice && (family === 'facts' || family === 'views') && (
        <aside className="iec-study-callout" aria-label="Negation Test for False vs Not Given">
          <h3>{family === 'facts' ? 'True / False / Not Given: The 3-Second Negation Test' : 'Yes / No / Not Given: Writer View vs. Cited Voices'}</h3>
          <p>
            {family === 'facts'
              ? 'Mentally write the exact opposite of the statement. If the passage clearly proves that opposite, pick FALSE. If the passage proves neither the statement nor its opposite, pick NOT GIVEN. Watch extreme qualifiers (only, always, all) clashing with hedged passage wording (often, some, mostly).'
              : 'YES / NO / NOT GIVEN tests only the author\'s own claims and attitudes, never a critic or researcher quoted in the passage. Check reporting verbs carefully: "critics argue" signals a cited view; "this seems unfair" signals the writer\'s stance.'}
          </p>
        </aside>
      )}
    </section>
  )
}
