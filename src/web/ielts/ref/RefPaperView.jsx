/**
 * Shared full-set Paper renderer for Listening & Reading Practice, Guided Exam,
 * and Timed Simulation.
 * Supports reference papers and unified Artico v2 sets seamlessly:
 * gap-fill, radio choices, multi-select checkboxes, selects/headings, maps/visuals,
 * flagging, unanswered confirmation, mobile Read text / Questions toggle,
 * and Review opening directly on the earliest missed item with evidence replay.
 */
import React, { useEffect, useRef, useState } from 'react'
import { REF_ART_SVG } from './refArtSvg.js'
import { REF_TRANSCRIPT_LINES } from './refAudioManifest.js'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import { primaryRefAnswer } from './data/refPapersData.js'
import {
  getUnifiedListeningSets,
  getUnifiedReadingSets,
  isUnifiedAnswerCorrect,
} from './data/refUnifiedBank.js'
import { formatRefTime, RefAudioBar, useRefAudioClip } from './RefAudioPlayer.jsx'
import { useRefNotebook } from './RefNotebook.jsx'
import { refPartPracticeHref } from './refRoutes.js'
import {
  IconArrowLeft,
  IconArrowRight,
  IconBookmark,
  IconCheck,
  IconFlag,
  IconPause,
  IconRotateCcw,
  IconVolume2,
} from './RefIcons.jsx'

const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix']

function proofRange(q) {
  if (q.proof == null) return [0, 0]
  return Array.isArray(q.proof) ? q.proof : [q.proof, q.proof]
}

function PaperLocationMap({ value, choose }) {
  return (
    <div className="garden location-map">
      <img
        src={REF_ART_SVG.gardenMap}
        alt="A lies west of the fountain. C is north. The cafe, B and the lake lie to the east."
      />
      {[
        [145, 126],
        [405, 126],
        [260, 50],
      ].map(([x, y], idx) => {
        const letter = 'ABC'[idx]
        return (
          <button
            key={letter}
            type="button"
            aria-label={`Location ${letter}`}
            aria-pressed={value === letter}
            style={{ left: `${x / 5.2}%`, top: `${y / 3.2}%` }}
            onClick={() => choose(letter)}
          >
            {letter}
          </button>
        )
      })}
    </div>
  )
}

export function RefPaperArticle({ paper, focus }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const mark = el.querySelector('mark')
    if (mark) {
      el.scrollTop = mark.offsetTop - el.clientHeight * 0.26
    } else {
      el.scrollTop = 0
    }
  }, [focus, paper])

  return (
    <article className="set-article" ref={ref} tabIndex={0}>
      <h2>{paper.title}</h2>
      {paper.visual && (
        <div style={{ marginBottom: 18 }}>
          <IeltsVisual visual={paper.visual} />
        </div>
      )}
      {paper.paragraphs.map((para, idx) => {
        const matchIdx = focus ? para.indexOf(focus) : -1
        return (
          <p key={idx}>
            <b>{'ABCDEFGHIJ'[idx] || String(idx + 1)}</b>
            {matchIdx < 0 ? (
              para
            ) : (
              <>
                {para.slice(0, matchIdx)}
                <mark>{focus}</mark>
                {para.slice(matchIdx + focus.length)}
              </>
            )}
          </p>
        )
      })}
    </article>
  )
}

function PaperField({ q, value, onChange, compact = false, disabled = false }) {
  const { options, multiOptions, kind, selectCount, text, n } = q

  if (kind === 'multi' && Array.isArray(multiOptions)) {
    const selected = String(value || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const maxPick = selectCount || 2
    const toggle = (letter) => {
      if (disabled) return
      const next = selected.includes(letter)
        ? selected.filter((x) => x !== letter)
        : selected.length < maxPick
          ? [...selected, letter]
          : [...selected.slice(1), letter]
      onChange(next.join(','))
    }
    return (
      <div className="test-field">
        <div>{text}</div>
        <div className="radio-set" role="group" aria-label={`Question ${n}`}>
          {multiOptions.map((opt) => {
            const letter = opt.trim().slice(0, 1).toUpperCase()
            const checked = selected.includes(letter)
            return (
              <label key={opt}>
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={disabled}
                  onChange={() => toggle(letter)}
                />
                {opt}
              </label>
            )
          })}
        </div>
      </div>
    )
  }

  const [before, after] = text.split('_____')
  const inputEl = (
    <input
      aria-label={`Answer ${n}`}
      autoComplete="off"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      spellCheck={false}
      disabled={disabled}
    />
  )

  return (
    <div className="test-field">
      <div>
        {before}
        {!options && after != null && inputEl}
        {after}
        {!options && after == null && <> {inputEl}</>}
      </div>
      {options &&
        (options.length > 5 || compact ? (
          <select
            aria-label={`Answer ${n}`}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
          >
            <option value="">Select...</option>
            {options.map((opt, idx) => (
              <option key={opt} value={opt}>
                {options.length > 5 && !/^[A-Z0-9ivx]+[.)]\s/i.test(opt) ? `${ROMAN[idx] || idx + 1} · ` : ''}
                {opt}
              </option>
            ))}
          </select>
        ) : (
          <div
            className={`radio-set ${options.join('').length < 32 ? 'short' : ''}`}
            role="radiogroup"
            aria-label={`Question ${n}`}
          >
            {options.map((opt) => (
              <label key={opt}>
                <input
                  name={`item${n}`}
                  type="radio"
                  value={opt}
                  checked={value === opt}
                  onChange={() => onChange(opt)}
                  disabled={disabled}
                />
                {opt}
              </label>
            ))}
          </div>
        ))}
    </div>
  )
}

export function RefNumberStrip({ paper, answers, flags = [], focus, select, review }) {
  return (
    <nav className="number-strip" aria-label="Question navigator">
      {paper.items.map((item) => {
        const correct = review ? isUnifiedAnswerCorrect(item, answers[item.n]) : false
        const answered = Boolean(answers[item.n]?.trim())
        const cls = review
          ? correct
            ? 'correct'
            : 'incorrect'
          : answered
            ? 'answered'
            : ''
        const flagged = flags.includes(item.n)
        return (
          <button
            key={item.n}
            type="button"
            className={cls}
            onClick={() => select(item.n)}
            aria-current={item.n === focus ? 'step' : undefined}
            aria-label={`Question ${item.n}${flagged ? ', flagged' : ''}${
              review ? (correct ? ', correct' : ', incorrect') : answered ? ', answered' : ''
            }`}
          >
            {item.n}
            {flagged && <i />}
          </button>
        )
      })}
    </nav>
  )
}

export function useRefPaperResponses() {
  const [values, setValues] = useState({})
  const [flags, setFlags] = useState([])
  return {
    values,
    flags,
    set: (n, val) => setValues((prev) => ({ ...prev, [n]: val })),
    flag: (n) =>
      setFlags((prev) => (prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n])),
    clear() {
      setValues({})
      setFlags([])
    },
  }
}

export function RefPaperForm({ paper, responses, focusOverride, onFocusChange, highlightProof }) {
  const { values, set, flags, flag } = responses
  const [localFocus, setLocalFocus] = useState(paper.start)
  const focus = focusOverride ?? localFocus
  const setFocus = (n) => {
    setLocalFocus(n)
    onFocusChange?.(n)
  }

  const [showTextMobile, setShowTextMobile] = useState(false)
  const rootRef = useRef(null)
  const isReading = Boolean(paper.paragraphs)
  const answeredCount = paper.items.filter((q) => values[q.n]?.trim()).length

  useEffect(() => {
    setLocalFocus(paper.start)
    setShowTextMobile(false)
  }, [paper.start, paper.title])

  function jumpToQuestion(n) {
    setFocus(n)
    setShowTextMobile(false)
    requestAnimationFrame(() => {
      const row = rootRef.current?.querySelector(`[data-question="${n}"]`)
      row?.querySelector('input,select')?.focus({ preventScroll: true })
      row?.scrollIntoView({ block: 'center', behavior: 'instant' })
    })
  }

  return (
    <div className={`paper ${isReading ? 'read-paper' : 'heard-paper'}`} ref={rootRef}>
      <div className="paper-tools">
        <span>
          {answeredCount} of {paper.items.length} answered
        </span>
        {isReading && (
          <button
            type="button"
            className="text-link mobile-switch"
            onClick={() => setShowTextMobile((v) => !v)}
          >
            {showTextMobile ? 'Questions' : 'Read text'}
          </button>
        )}
        <RefNumberStrip
          paper={paper}
          answers={values}
          flags={flags}
          focus={focus}
          select={jumpToQuestion}
        />
      </div>

      <div className={`paper-content ${showTextMobile ? 'on-text' : ''}`}>
        {isReading ? <RefPaperArticle paper={paper} focus={highlightProof} /> : null}
        <div className="set-questions" tabIndex={0} key={paper.id || paper.start}>
          {!isReading && paper.visual && (
            <div style={{ marginBottom: 20 }}>
              <IeltsVisual visual={paper.visual} />
            </div>
          )}
          {paper.groups.map((group, gIdx) => {
            const first = group.questions[0].n
            const last = group.questions[group.questions.length - 1].n
            const activeMapQ = focus >= first && focus <= last ? focus : first
            return (
              <section key={gIdx}>
                <h3>
                  {first === last ? `Question ${first}` : `Questions ${first}-${last}`}
                </h3>
                <p>{group.direction}</p>
                {group.headings && (
                  <div className="heading-list">
                    {group.questions[0].options.map((heading, hIdx) => (
                      <p key={heading}>
                        <b>{ROMAN[hIdx]}</b>
                        {heading}
                      </p>
                    ))}
                  </div>
                )}
                {group.map && (
                  <>
                    <PaperLocationMap
                      value={values[activeMapQ]}
                      choose={(letter) => {
                        setFocus(activeMapQ)
                        set(activeMapQ, letter)
                      }}
                    />
                    <p>Tap a location for question {activeMapQ}, or choose a letter below.</p>
                  </>
                )}
                {group.questions.map((q) => {
                  const isFlagged = flags.includes(q.n)
                  return (
                    <div
                      key={q.n}
                      className={`paper-row ${focus === q.n ? 'selected' : ''}`}
                      onClick={() => setFocus(q.n)}
                      onFocus={() => setFocus(q.n)}
                      data-question={q.n}
                    >
                      <b>{q.n}</b>
                      <PaperField
                        q={q}
                        value={values[q.n]}
                        onChange={(val) => set(q.n, val)}
                      />
                      <button
                        type="button"
                        className="paper-flag"
                        aria-label={`Flag question ${q.n}`}
                        aria-pressed={isFlagged}
                        onClick={() => flag(q.n)}
                      >
                        <IconFlag size={16} fill={isFlagged ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  )
                })}
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function AudioEvidencePanel({ paper, q, saveAudio }) {
  const [fromLine, toLine] = proofRange(q)
  const clip = useRefAudioClip(paper.audio)
  const openNotebook = useRefNotebook()
  const lines =
    typeof paper.audio === 'string'
      ? REF_TRANSCRIPT_LINES[paper.audio] || []
      : paper.audio?.script || []
  const quote = lines
    .slice(fromLine, toLine + 1)
    .map((entry) => entry[1])
    .join(' ')
  const startSec = clip.track.lines?.[fromLine]?.start ?? 0

  return (
    <div className="line-proof">
      <button
        type="button"
        className="text-link"
        onClick={() => (clip.playing ? clip.stop() : clip.segment(fromLine, toLine))}
      >
        {clip.playing ? <IconPause size={17} /> : <IconVolume2 size={17} />}{' '}
        {clip.playing ? 'Pause' : 'Replay evidence'} · {formatRefTime(startSec)}
      </button>
      {quote && <blockquote>{quote}</blockquote>}
      {saveAudio && openNotebook && typeof paper.audio === 'string' && quote && (
        <button
          type="button"
          className="text-link"
          onClick={() => openNotebook(quote, { id: paper.audio, first: fromLine, last: toLine })}
        >
          <IconBookmark size={16} />
          Save excerpt
        </button>
      )}
      {clip.problem && <p role="alert">{clip.problem}</p>}
    </div>
  )
}

export function RefPaperReview({ paper, answers, retry }) {
  const correctCount = paper.items.filter((q) => isUnifiedAnswerCorrect(q, answers[q.n])).length
  const [focus, setFocus] = useState(
    () => paper.items.find((q) => !isUnifiedAnswerCorrect(q, answers[q.n]))?.n || paper.start
  )

  useEffect(() => {
    setFocus(paper.items.find((q) => !isUnifiedAnswerCorrect(q, answers[q.n]))?.n || paper.start)
  }, [paper])

  const item = paper.items.find((q) => q.n === focus) || paper.items[0]
  const given = answers[item.n]
  const isCorrect = isUnifiedAnswerCorrect(item, given)
  const lastN = paper.items[paper.items.length - 1].n

  return (
    <section className="review-answers">
      <div className="paper-tools">
        <strong>
          {correctCount} of {paper.items.length} correct
        </strong>
        <RefNumberStrip
          paper={paper}
          answers={answers}
          focus={focus}
          select={setFocus}
          review
        />
        {retry && (
          <button type="button" className="text-link" onClick={retry}>
            <IconRotateCcw size={15} />
            Try again
          </button>
        )}
      </div>

      <div className={paper.audio ? 'review-only' : 'spread'}>
        {paper.paragraphs && <RefPaperArticle paper={paper} focus={item.proof} />}
        <article className="proof-panel" key={item.n}>
          <h3>
            {item.n}. {item.text}
          </h3>
          <div className="given-answer">
            {isCorrect ? (
              <>
                <IconCheck size={18} /> {given}
              </>
            ) : (
              <>
                {given?.trim() ? <del>{given}</del> : <small>Unanswered</small>}{' '}
                <IconArrowRight size={16} /> {primaryRefAnswer(item)}
              </>
            )}
          </div>
          {paper.audio && <AudioEvidencePanel paper={paper} q={item} saveAudio={Boolean(retry)} />}
          {item.reason && <p>{item.reason}</p>}
          <nav className="review-nav">
            <button
              type="button"
              className="text-link"
              disabled={focus === paper.start}
              onClick={() => setFocus(focus - 1)}
            >
              <IconArrowLeft size={16} /> Previous
            </button>
            <button
              type="button"
              className="text-link"
              disabled={focus === lastN}
              onClick={() => setFocus(focus + 1)}
            >
              Next answer <IconArrowRight size={16} />
            </button>
          </nav>
        </article>
      </div>
    </section>
  )
}

function PaperAudioPlayer({ audioSource }) {
  const clip = useRefAudioClip(audioSource)
  return <RefAudioBar clip={clip} />
}

export function RefPracticePaperPage({ skill, part, track }) {
  const isGt = track === 'gt'
  const sets =
    skill === 'listening'
      ? getUnifiedListeningSets(part)
      : getUnifiedReadingSets(part, isGt)

  const [setIdx, setSetIdx] = useState(0)
  const responses = useRefPaperResponses()
  const [reviewing, setReviewing] = useState(false)
  const [confirmUnanswered, setConfirmUnanswered] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    setSetIdx(0)
    responses.clear()
    setReviewing(false)
    setConfirmUnanswered(false)
  }, [skill, part, isGt])

  const paper = sets[setIdx] || sets[0]
  if (!paper) return null

  const unansweredCount = paper.items.filter((q) => !responses.values[q.n]?.trim()).length

  function selectSet(nextIdx) {
    setSetIdx(nextIdx)
    responses.clear()
    setReviewing(false)
    setConfirmUnanswered(false)
  }

  function handleSubmit() {
    if (unansweredCount > 0 && !confirmUnanswered) {
      setConfirmUnanswered(true)
      return
    }
    setConfirmUnanswered(false)
    setReviewing(true)
    rootRef.current?.scrollIntoView?.()
  }

  function handleRetry() {
    responses.clear()
    setReviewing(false)
    setConfirmUnanswered(false)
    rootRef.current?.scrollIntoView?.()
  }

  return (
    <section className="set-page" ref={rootRef}>
      {sets.length > 1 && (
        <nav className="ie2-ref-cat-strip" aria-label="Practice sets">
          {sets.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={idx === setIdx}
              onClick={() => selectSet(idx)}
            >
              <span>Set {s.setNumber}</span>
              <small>{s.category}</small>
            </button>
          ))}
        </nav>
      )}

      <header>
        <div>
          <p>
            Set {paper.setNumber || 1} · {paper.items.length} questions
            {paper.formats ? ` · ${paper.formats}` : ''}
          </p>
          <h2>{paper.title}</h2>
        </div>
        {!reviewing && paper.isRefCore && (
          <a className="text-link" href={refPartPracticeHref(skill, part, track, true)}>
            Short exercise <IconArrowRight size={15} />
          </a>
        )}
      </header>

      {reviewing ? (
        <RefPaperReview paper={paper} answers={responses.values} retry={handleRetry} />
      ) : (
        <>
          {paper.audio && <PaperAudioPlayer key={`audio-${paper.id}`} audioSource={paper.audio} />}
          <RefPaperForm key={`form-${paper.id}`} paper={paper} responses={responses} />
          <footer className="set-submit">
            {confirmUnanswered && (
              <>
                <span role="status">{unansweredCount} unanswered. Check anyway?</span>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setConfirmUnanswered(false)}
                >
                  Go back
                </button>
              </>
            )}
            <button
              type="button"
              className="primary"
              onClick={handleSubmit}
              disabled={unansweredCount === paper.items.length}
            >
              {confirmUnanswered ? 'Check now' : 'Check answers'} <IconArrowRight size={17} />
            </button>
          </footer>
        </>
      )}
    </section>
  )
}
