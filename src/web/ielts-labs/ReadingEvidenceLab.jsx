/**
 * Reading Evidence Lab
 * Split-pane IELTS Reading laboratory:
 * - Left pane: Passage in crisp clinical sans-serif with live evidence-span highlighting
 * - Right pane: TFNG / YNNG / Matching Headings / Summary Completion items
 * - Post-attempt Evidence Debugger: Paraphrase Bridge, Logic Proof, Distractor Failure
 */

import React, { useRef, useState } from 'react'

function norm(val) {
  return String(val ?? '')
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:]+$/g, '')
    .replace(/\s+/g, ' ')
}

function checkReadingItem(item, entered) {
  const clean = norm(entered)
  if (!clean) return false
  if (item.maxWords) {
    const wc = clean.split(/\s+/).filter(Boolean).length
    if (wc > item.maxWords) return false
  }
  const accepted = (item.acceptedAnswers || [item.answer]).map(norm)
  return accepted.includes(clean)
}

function highlightEvidence(text, quote) {
  if (!quote) return text
  const idx = text.toLowerCase().indexOf(quote.toLowerCase())
  if (idx === -1) return text
  return (
    <>
      {text.slice(0, idx)}
      <mark className="il-ev-span">{text.slice(idx, idx + quote.length)}</mark>
      {text.slice(idx + quote.length)}
    </>
  )
}

export default function ReadingEvidenceLab({ lab }) {
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  const [activeEvidence, setActiveEvidence] = useState(null)
  const [mobilePane, setMobilePane] = useState('passage')
  const passageRef = useRef(null)

  const locateEvidence = (item, switchMobile = true) => {
    setActiveEvidence({ paragraphId: item.paragraphId, quote: item.evidenceQuote, questionId: item.id })
    if (switchMobile) setMobilePane('passage')
    requestAnimationFrame(() => {
      const target = passageRef.current?.querySelector(`[data-il-para="${item.paragraphId}"]`)
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
  }

  const score = checked
    ? lab.questions.filter((q) => checkReadingItem(q, answers[q.id])).length
    : 0

  return (
    <section className="il-lab il-lab-reading" aria-label={lab.title}>
      <header className="il-lab-head">
        <div>
          <div className="il-lab-kicker">Reading Evidence Lab</div>
          <h4 className="il-lab-title">{lab.title}</h4>
          <p className="il-lab-subtitle">{lab.subtitle}</p>
        </div>
        <span className="il-provenance-pill">{lab.taskTypeLabel}</span>
      </header>

      <div className="il-lab-body">
        <div className="il-mobile-switch" role="group" aria-label="Switch reading pane">
          <button
            type="button"
            className={`il-chip ${mobilePane === 'passage' ? 'il-active' : ''}`}
            aria-pressed={mobilePane === 'passage'}
            onClick={() => setMobilePane('passage')}
          >
            Passage
          </button>
          <button
            type="button"
            className={`il-chip ${mobilePane === 'questions' ? 'il-active' : ''}`}
            aria-pressed={mobilePane === 'questions'}
            onClick={() => setMobilePane('questions')}
          >
            Questions ({lab.questions.length})
          </button>
        </div>

        <div className="il-reading-split">
          <div
            ref={passageRef}
            role="region"
            className={`il-passage-pane ${mobilePane !== 'passage' ? 'il-hide-sm' : ''}`}
            aria-label="Reading passage"
          >
            <h5 className="il-passage-title">{lab.passageTitle}</h5>
            {lab.paragraphs.map((p) => {
              const isFocus = activeEvidence?.paragraphId === p.id
              return (
                <p
                  key={p.id}
                  data-il-para={p.id}
                  className={`il-passage-para ${isFocus ? 'il-para-focus' : ''}`}
                >
                  <span className="il-para-badge">{p.label}</span>
                  {isFocus ? highlightEvidence(p.text, activeEvidence.quote) : p.text}
                </p>
              )
            })}
          </div>

          <div className={mobilePane !== 'questions' ? 'il-hide-sm' : ''}>
            {lab.instruction && (
              <div className="il-note-strip il-note-strip-top">
                {lab.instruction}
              </div>
            )}

            <div className="il-questions-grid">
              {lab.questions.map((q, idx) => {
                const val = answers[q.id] ?? ''
                const ok = checked ? checkReadingItem(q, val) : false
                return (
                  <div
                    key={q.id}
                    className={`il-q-card ${checked ? (ok ? 'il-q-correct' : 'il-q-wrong') : ''}`}
                  >
                    <div className="il-q-head">
                      <p className="il-q-prompt">
                        {idx + 1}. {q.prompt}
                      </p>
                      {q.limitLabel && <span className="il-limit-badge">{q.limitLabel}</span>}
                    </div>

                    {q.kind === 'gap' ? (
                      <input
                        type="text"
                        className="il-gap-input"
                        value={val}
                        spellCheck={false}
                        autoComplete="off"
                        placeholder={q.placeholder || 'Type words from the passage'}
                        aria-label={`Question ${idx + 1}: ${q.prompt}`}
                        onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      />
                    ) : (
                      <div className="il-radio-list" role="radiogroup" aria-label={q.prompt}>
                        {q.options.map((opt) => (
                          <label key={opt} className="il-radio-opt">
                            <input
                              type="radio"
                              name={`${lab.id}-${q.id}`}
                              checked={val === opt}
                              onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    )}

                    {checked && (
                      <div className="il-debugger-card">
                        <div className="il-debugger-head">
                          <span className={`il-feedback-verdict ${ok ? 'il-verdict-ok' : 'il-verdict-fix'}`}>
                            {ok ? 'Verified.' : `Key: ${q.answer}.`}
                          </span>
                          <button
                            type="button"
                            className="il-turn-jump"
                            onClick={() => locateEvidence(q)}
                          >
                            Highlight in Paragraph {q.paragraphLabel}
                          </button>
                        </div>
                        <div className="il-bridge-row">
                          <span>
                            <strong className="il-bridge-label">Paraphrase bridge: </strong>
                            {q.paraphraseBridge}
                          </span>
                          <span>
                            <strong className="il-bridge-label">Logic proof: </strong>
                            {q.logicProof}
                          </span>
                          {q.distractorTrap && (
                            <span>
                              <strong className="il-bridge-label">Distractor check: </strong>
                              {q.distractorTrap}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="il-chip-row">
              <button
                type="button"
                className="il-btn"
                onClick={() => {
                  setChecked(true)
                  if (lab.questions[0]) locateEvidence(lab.questions[0], false)
                }}
              >
                {checked
                  ? `Evidence checked (${score} / ${lab.questions.length})`
                  : 'Check answers and inspect evidence'}
              </button>
              {checked && (
                <button
                  type="button"
                  className="il-btn il-btn-secondary"
                  onClick={() => {
                    setAnswers({})
                    setChecked(false)
                    setActiveEvidence(null)
                  }}
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
