/**
 * Faithful Computer-Delivered IELTS (CD-IELTS) Examination Simulator
 * Supports:
 * - Form 01 (IELTS Academic) and Form 02 (IELTS General Training)
 * - Full Linked Sitting (Listening → Reading → Writing → Speaking Rehearsal)
 *   OR Individual 40-Question Full-Length Skill Mocks (Listening, Reading, Writing, Speaking)
 * - StrictMode-safe pure timers, single-play Listening lock + autoplay fallback + 2-min review,
 *   split-pane Reading with Highlight & Notes, spellCheck={false} Writing & scratchpads,
 *   persistent Speaking recording playback into the Post-Exam Criterion Audit, and full ARIA support.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SIM_FORM_ACADEMIC } from './simFormAcademic'
import { SIM_FORM_GT } from './simFormGt'
import {
  SPEAKING_CRITERIA_CHECKLIST,
  WRITING_CRITERIA_CHECKLIST,
  gradeSimulationSection,
  indicativeBandRange,
} from './simScoring'
import { formatClock, wordCount } from '../ieltsState'
import { ieltsStudyPath } from '../ieltsNavigation'
import { STUDY_UNIT_BY_ID } from '../ielts-study/units'
import './cdi-sim.css'

const FORMS = {
  academic: SIM_FORM_ACADEMIC,
  gt: SIM_FORM_GT,
}

function SimQuestionControl({ q, value, onChange }) {
  if (q.kind === 'gap') {
    return (
      <div className="ie-gap-wrap">
        {q.limitLabel && <span className="ie-limit-pill">{q.limitLabel}</span>}
        <input
          type="text"
          className="ie-gap-field"
          value={value}
          spellCheck={false}
          autoComplete="off"
          placeholder="Type answer"
          aria-label={`Question ${q.num}: ${q.text}`}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    )
  }
  if (q.kind === 'matching' || q.kind === 'heading') {
    return (
      <select
        className="cdi-select"
        value={value}
        aria-label={`Question ${q.num}: ${q.text}`}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select answer</option>
        {(q.options || []).map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    )
  }
  const opts = q.options || (q.kind === 'ynng' ? ['YES', 'NO', 'NOT GIVEN'] : ['TRUE', 'FALSE', 'NOT GIVEN'])
  return (
    <div className="ie-radio-group" role="radiogroup" aria-label={`Question ${q.num}: ${q.text}`}>
      {opts.map((opt) => (
        <label key={opt} className={`ie-opt-card ${value === opt ? 'ie-opt-checked' : ''}`}>
          <input
            type="radio"
            name={`cdi-q-${q.id}`}
            checked={value === opt}
            onChange={() => onChange(opt)}
          />
          <span>{opt}</span>
        </label>
      ))}
    </div>
  )
}

function SimSpeakingRecorder({ savedUrl, onRecorded }) {
  const recRef = useRef(null)
  const streamRef = useRef(null)
  const mountedRef = useRef(true)
  const [status, setStatus] = useState(savedUrl ? 'ready' : 'idle')
  const [err, setErr] = useState('')

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      if (recRef.current) {
        recRef.current.onstop = null
        if (recRef.current.state === 'recording') recRef.current.stop()
      }
      streamRef.current?.getTracks().forEach((t) => t.stop())
    }
  }, [])

  const toggle = async () => {
    if (status === 'recording') {
      recRef.current?.stop()
      return
    }
    setErr('')
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setErr('Recording is unavailable in this browser; practise aloud using the timers.')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!mountedRef.current) {
        stream.getTracks().forEach((t) => t.stop())
        return
      }
      streamRef.current = stream
      const rec = new MediaRecorder(stream)
      const chunks = []
      recRef.current = rec
      rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data) }
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        if (!mountedRef.current) return
        const nextUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))
        onRecorded(nextUrl)
        setStatus('ready')
      }
      rec.start()
      setStatus('recording')
    } catch {
      if (mountedRef.current) setErr('Microphone permission declined. Continue rehearsing aloud.')
    }
  }

  return (
    <div className="cdi-rec-box">
      <div className="cdi-rec-row">
        <button type="button" className="ie-button ie-button-secondary" onClick={toggle}>
          {status === 'recording' ? 'Stop local recording' : savedUrl ? 'Record new take' : 'Record Speaking take locally'}
        </button>
        <small className="cdi-rec-note">Audio stays on this device and is never uploaded.</small>
      </div>
      {err && <p className="ie-warning" role="alert">{err}</p>}
      {savedUrl && <audio controls src={savedUrl} />}
    </div>
  )
}

export default function CdiExamSimulator({ initialForm = 'academic', initialScope = 'full', onStageChange, onExit }) {
  const [formKey, setFormKey] = useState(initialForm)
  const form = FORMS[formKey] || SIM_FORM_ACADEMIC

  // Sequence of stages: 'briefing' | 'listening' | 'reading' | 'writing' | 'speaking' | 'report'
  const [stage, setStage] = useState('briefing')
  const [scope, setScope] = useState(initialScope)
  const [textSize, setTextSize] = useState('normal')
  const [highContrast, setHighContrast] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [scratchNotes, setScratchNotes] = useState('')

  const [lAnswers, setLAnswers] = useState({})
  const [rAnswers, setRAnswers] = useState({})
  const [wAnswers, setWAnswers] = useState({})
  const [flags, setFlags] = useState({})
  const [activeQNum, setActiveQNum] = useState(1)

  const [lPartIdx, setLPartIdx] = useState(0)
  const [lAudioStarted, setLAudioStarted] = useState(false)
  const [lAudioBlocked, setLAudioBlocked] = useState(false)
  const [lPartsDone, setLPartsDone] = useState({})
  const [lInReview, setLInReview] = useState(false)
  const [lReviewLeft, setLReviewLeft] = useState(120)
  const [lAudioPct, setLAudioPct] = useState(0)
  const audioRef = useRef(null)
  const lTransitionRef = useRef(null)

  const [rPassageIdx, setRPassageIdx] = useState(0)
  const [rSecondsLeft, setRSecondsLeft] = useState(3600)
  const [hlMode, setHlMode] = useState(false)
  const [hlParas, setHlParas] = useState({})

  const [wTaskIdx, setWTaskIdx] = useState(0)
  const [wSecondsLeft, setWSecondsLeft] = useState(3600)

  const [sPart, setSPart] = useState(1)
  const [sPrepLeft, setSPrepLeft] = useState(60)
  const [sTurnLeft, setSTurnLeft] = useState(120)
  const [sTimerPhase, setSTimerPhase] = useState('idle')
  const [sNotes, setSNotes] = useState('')
  const [speakingRecUrl, setSpeakingRecUrl] = useState(null)
  const speakingRecUrlRef = useRef(null)

  const [reviewTab, setReviewTab] = useState('summary')
  const [reviewEvidence, setReviewEvidence] = useState(null)
  const [selfChecks, setSelfChecks] = useState({})

  useEffect(() => {
    onStageChange?.(stage)
  }, [stage, onStageChange])

  const handleSpeakingRecorded = useCallback((nextUrl) => {
    if (speakingRecUrlRef.current) URL.revokeObjectURL(speakingRecUrlRef.current)
    speakingRecUrlRef.current = nextUrl
    setSpeakingRecUrl(nextUrl)
  }, [])

  useEffect(() => () => {
    if (lTransitionRef.current) clearTimeout(lTransitionRef.current)
    audioRef.current?.pause()
    if (speakingRecUrlRef.current) URL.revokeObjectURL(speakingRecUrlRef.current)
  }, [])

  const allLQuestions = useMemo(
    () => form.listening.parts.flatMap((p) => p.questions.map((q) => ({ ...q, partId: p.id, partNumber: p.partNumber }))),
    [form]
  )
  const allRQuestions = useMemo(
    () => form.reading.passages.flatMap((p, idx) => p.questions.map((q) => ({ ...q, passageId: p.id, passageIdx: idx }))),
    [form]
  )

  const clearListeningTimer = () => {
    if (lTransitionRef.current) {
      clearTimeout(lTransitionRef.current)
      lTransitionRef.current = null
    }
  }

  const startSitting = (chosenScope) => {
    clearListeningTimer()
    setScope(chosenScope)
    setLAnswers({})
    setRAnswers({})
    setWAnswers({})
    setFlags({})
    setScratchNotes('')
    setShowHelp(false)
    setShowNotes(false)
    setHlMode(false)
    setReviewEvidence(null)
    setSelfChecks({})
    setLPartIdx(0)
    setLAudioStarted(false)
    setLAudioBlocked(false)
    setLPartsDone({})
    setLInReview(false)
    setLReviewLeft(form.listening.reviewSeconds || 120)
    setLAudioPct(0)
    setRPassageIdx(0)
    setRSecondsLeft((form.reading.minutes || 60) * 60)
    setHlParas({})
    setWTaskIdx(0)
    setWSecondsLeft((form.writing.minutes || 60) * 60)
    setSPart(1)
    setSPrepLeft(60)
    setSTurnLeft(120)
    setSTimerPhase('idle')
    setSNotes('')
    setActiveQNum(1)
    setStage(chosenScope === 'full' ? 'listening' : chosenScope)
  }

  const finishCurrentStage = useCallback(() => {
    clearListeningTimer()
    audioRef.current?.pause()
    if (scope !== 'full') {
      setReviewTab('summary')
      setStage('report')
      return
    }
    if (stage === 'listening') {
      setActiveQNum(1)
      setRPassageIdx(0)
      setStage('reading')
    } else if (stage === 'reading') {
      setWTaskIdx(0)
      setStage('writing')
    } else if (stage === 'writing') {
      setSPart(1)
      setStage('speaking')
    } else {
      setReviewTab('summary')
      setStage('report')
    }
  }, [scope, stage])

  const finishRef = useRef(finishCurrentStage)
  finishRef.current = finishCurrentStage

  useEffect(() => {
    if (stage === 'listening' && lInReview) {
      const id = setInterval(() => setLReviewLeft((prev) => Math.max(0, prev - 1)), 1000)
      return () => clearInterval(id)
    }
    if (stage === 'reading') {
      const id = setInterval(() => setRSecondsLeft((prev) => Math.max(0, prev - 1)), 1000)
      return () => clearInterval(id)
    }
    if (stage === 'writing') {
      const id = setInterval(() => setWSecondsLeft((prev) => Math.max(0, prev - 1)), 1000)
      return () => clearInterval(id)
    }
  }, [stage, lInReview])

  useEffect(() => {
    if (stage === 'listening' && lInReview && lReviewLeft === 0) finishRef.current()
  }, [stage, lInReview, lReviewLeft])

  useEffect(() => {
    if (stage === 'reading' && rSecondsLeft === 0) finishRef.current()
  }, [stage, rSecondsLeft])

  useEffect(() => {
    if (stage === 'writing' && wSecondsLeft === 0) finishRef.current()
  }, [stage, wSecondsLeft])

  useEffect(() => {
    if (stage !== 'speaking' || sTimerPhase === 'idle') return
    const id = setInterval(() => {
      if (sTimerPhase === 'prep') setSPrepLeft((p) => Math.max(0, p - 1))
      else if (sTimerPhase === 'speak') setSTurnLeft((t) => Math.max(0, t - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [stage, sTimerPhase])

  useEffect(() => {
    if (stage === 'speaking' && sTimerPhase === 'prep' && sPrepLeft === 0) setSTimerPhase('speak')
  }, [stage, sTimerPhase, sPrepLeft])

  useEffect(() => {
    if (stage === 'speaking' && sTimerPhase === 'speak' && sTurnLeft === 0) setSTimerPhase('idle')
  }, [stage, sTimerPhase, sTurnLeft])

  const attemptAudioPlay = () => {
    const el = audioRef.current
    if (!el) return
    const p = el.play()
    if (p && typeof p.then === 'function') {
      p.then(() => setLAudioBlocked(false)).catch(() => setLAudioBlocked(true))
    }
  }

  const startListeningSequence = () => {
    clearListeningTimer()
    setLPartIdx(0)
    setActiveQNum(1)
    setLAudioPct(0)
    setLAudioStarted(true)
    setLAudioBlocked(false)
    setTimeout(() => attemptAudioPlay(), 60)
  }

  const handleListeningTrackEnded = () => {
    const curPart = form.listening.parts[lPartIdx]
    setLPartsDone((prev) => ({ ...prev, [curPart.id]: true }))
    setLAudioPct(100)
    if (lPartIdx < form.listening.parts.length - 1) {
      const nextIdx = lPartIdx + 1
      setLPartIdx(nextIdx)
      setLAudioPct(0)
      setActiveQNum(form.listening.parts[nextIdx].questions[0].num)
      clearListeningTimer()
      lTransitionRef.current = setTimeout(() => {
        attemptAudioPlay()
      }, 800)
    } else {
      setLInReview(true)
    }
  }

  const toggleFlag = (qId) => setFlags((prev) => ({ ...prev, [qId]: !prev[qId] }))

  const shellClass = `cdi-shell cdi-size-${textSize} ${highContrast ? 'cdi-contrast-high' : ''}`

  // =========================================================================
  // SCREEN 1: PRE-EXAM BRIEFING & FORM SELECTOR
  // =========================================================================
  if (stage === 'briefing') {
    const modeCards = [
      { id: 'full', title: 'Start Full Linked Simulation', desc: 'Listening (40 Q + 2m) → Reading (40 Q, 60m) → Writing (60m) → Speaking' },
      { id: 'listening', title: 'Listening 40-Q Full Mock', desc: 'Parts 1 to 4 · single-play lock + 2-minute review' },
      { id: 'reading', title: 'Reading 40-Q Full Mock', desc: `3 ${form.track === 'academic' ? 'passages' : 'GT sections'} · 60-minute clock · Highlight & Notes` },
      { id: 'writing', title: 'Writing 60-Min Full Mock', desc: 'Task 1 + Task 2 · shared 60-min clock · no spellcheck' },
      { id: 'speaking', title: 'Speaking 3-Part Rehearsal', desc: 'Part 1, Part 2 (1m prep + 2m), Part 3 · local recorder' },
    ]
    return (
      <section className="cdi-briefing" aria-label="Computer-Delivered IELTS Simulator Setup">
        {onExit && (
          <div>
            <button type="button" className="ie-button ie-button-secondary" onClick={onExit}>
              ← Back to Individual Skill Mocks
            </button>
          </div>
        )}
        <div className="cdi-form-grid">
          {Object.entries(FORMS).map(([key, item]) => (
            <div
              key={key}
              className={`cdi-briefing-card ${formKey === key ? 'cdi-selected' : ''}`}
            >
              <span className="ie-limit-pill">{item.track === 'academic' ? 'Academic Track' : 'General Training Track'}</span>
              <h3>{item.title}</h3>
              <p className="cdi-muted-copy">{item.subtitle}</p>
              <ul className="cdi-briefing-list">
                <li>Listening: 40 questions across 4 multi-accent recordings (single-play lock + 2-min review)</li>
                <li>Reading: 40 questions across 3 original {item.track === 'academic' ? 'Academic passages' : 'General Training sections'} (60 min)</li>
                <li>Writing: 2 tasks on one shared 60-minute clock with spellcheck disabled</li>
                <li>Speaking: 3-part live-examiner interview rehearsal with criterion self-review</li>
              </ul>
              <button
                type="button"
                className={`ie-button ${formKey === key ? '' : 'ie-button-secondary'}`}
                onClick={() => setFormKey(key)}
              >
                {formKey === key ? 'Selected form' : `Select ${item.track === 'academic' ? 'Academic Form 01' : 'GT Form 02'}`}
              </button>
            </div>
          ))}
        </div>

        <div className="cdi-briefing-card">
          <h3 className="cdi-sitting-title">
            Choose your exam sitting ({form.track === 'academic' ? 'Form 01 · Academic' : 'Form 02 · General Training'})
          </h3>
          <p className="cdi-muted-copy">
            Active simulations run without pause, teaching hints, spellcheck, or audio rewind. Speaking runs as a structured three-part human-examiner interview rehearsal.
          </p>
          <div className="cdi-mode-grid">
            {modeCards.map((card) => {
              const highlighted = card.id === scope
              return (
                <button
                  key={card.id}
                  type="button"
                  className={`cdi-mode-btn ${highlighted ? 'cdi-mode-active' : ''}`}
                  onClick={() => startSitting(card.id)}
                >
                  <strong>{card.title}</strong>
                  <span>{card.desc}</span>
                </button>
              )
            })}
          </div>
          <small className="cdi-caveat">
            Original artico simulation material. Indicative Listening and Reading band ranges follow published raw-mark tables and are not official test certificates.
          </small>
        </div>
      </section>
    )
  }

  // =========================================================================
  // SCREEN 2: POST-EXAM DIAGNOSTIC REPORT & EVIDENCE REVIEW
  // =========================================================================
  if (stage === 'report') {
    const lDone = scope === 'full' || scope === 'listening'
    const rDone = scope === 'full' || scope === 'reading'
    const wDone = scope === 'full' || scope === 'writing'
    const sDone = scope === 'full' || scope === 'speaking'

    const lGrade = lDone ? gradeSimulationSection(allLQuestions, lAnswers) : null
    const rGrade = rDone ? gradeSimulationSection(allRQuestions, rAnswers) : null
    const lBand = lGrade ? indicativeBandRange(lGrade.correctCount, 'listening') : null
    const rBand = rGrade ? indicativeBandRange(rGrade.correctCount, form.track === 'gt' ? 'gt-reading' : 'academic-reading') : null

    const combinedRepairs = [
      ...(lGrade?.repairs || []),
      ...(rGrade?.repairs || []),
    ].sort((a, b) => b.count - a.count)

    return (
      <section className={shellClass} aria-label="Simulation Diagnostic Report">
        <div className="cdi-report-hero">
          <div className="cdi-report-top">
            <div>
              <span className="ie-limit-pill">{form.title} · Completed</span>
              <h2 className="cdi-report-title">Post-Exam Evidence &amp; Diagnostic Report</h2>
            </div>
            <button
              type="button"
              className="ie-button ie-button-secondary"
              onClick={() => {
                setStage('briefing')
                onExit?.()
              }}
            >
              {onExit ? '← Back to Skill Mocks' : 'Return to Simulator Hub'}
            </button>
          </div>

          <div className="cdi-score-grid">
            {lGrade && (
              <div className="cdi-score-tile">
                <small className="cdi-tile-meta">Listening (40 items)</small>
                <strong>{lGrade.correctCount} / {lGrade.total}</strong>
                <div className="cdi-band-range">{lBand.rangeLabel}</div>
                <small className="cdi-tile-meta">{lGrade.unansweredCount} unanswered</small>
              </div>
            )}
            {rGrade && (
              <div className="cdi-score-tile">
                <small className="cdi-tile-meta">{form.track === 'gt' ? 'General Training Reading' : 'Academic Reading'} (40 items)</small>
                <strong>{rGrade.correctCount} / {rGrade.total}</strong>
                <div className="cdi-band-range">{rBand.rangeLabel}</div>
                <small className="cdi-tile-meta">{rGrade.unansweredCount} unanswered</small>
              </div>
            )}
            {wDone && (
              <div className="cdi-score-tile">
                <small className="cdi-tile-meta">Writing (2 tasks · self-review)</small>
                <strong>
                  {wordCount(wAnswers[form.writing.tasks[0].id])}w / {wordCount(wAnswers[form.writing.tasks[1].id])}w
                </strong>
                <div className="cdi-tile-meta">
                  Targets: 150+ / 250+ words · Criterion audit below
                </div>
              </div>
            )}
            {sDone && (
              <div className="cdi-score-tile">
                <small className="cdi-tile-meta">Speaking (3-part rehearsal)</small>
                <strong>3 Parts</strong>
                <div className="cdi-tile-meta">
                  Review your recording against the 4 public criteria below
                </div>
              </div>
            )}
          </div>
          <p className="cdi-caveat">
            {(lBand || rBand)?.caveat || 'Original artico simulation. Official Writing and Speaking bands are assessed by trained human IELTS examiners.'}
          </p>
        </div>

        <div className="cdi-report-body">
          <div className="cdi-part-tabs cdi-report-tabs" role="group" aria-label="Choose review section">
            <button type="button" className={`cdi-part-tab ${reviewTab === 'summary' ? 'cdi-active' : ''}`} onClick={() => setReviewTab('summary')}>Diagnostic Plan</button>
            {lGrade && <button type="button" className={`cdi-part-tab ${reviewTab === 'listening' ? 'cdi-active' : ''}`} onClick={() => setReviewTab('listening')}>Listening Review ({lGrade.correctCount}/40)</button>}
            {rGrade && <button type="button" className={`cdi-part-tab ${reviewTab === 'reading' ? 'cdi-active' : ''}`} onClick={() => setReviewTab('reading')}>Reading Review ({rGrade.correctCount}/40)</button>}
            {wDone && <button type="button" className={`cdi-part-tab ${reviewTab === 'writing' ? 'cdi-active' : ''}`} onClick={() => setReviewTab('writing')}>Writing Criterion Audit</button>}
            {sDone && <button type="button" className={`cdi-part-tab ${reviewTab === 'speaking' ? 'cdi-active' : ''}`} onClick={() => setReviewTab('speaking')}>Speaking Criterion Audit</button>}
          </div>

          {reviewTab === 'summary' && (
            <div>
              {combinedRepairs.length > 0 ? (
                <div className="cdi-repair-box">
                  <strong>Priority Study Lessons (Ranked by Missed Items)</strong>
                  <p className="cdi-repair-intro">
                    Review the underlying question mechanics before taking another full mock:
                  </p>
                  <ul className="cdi-repair-list">
                    {combinedRepairs.slice(0, 8).map((rep) => {
                      const unit = STUDY_UNIT_BY_ID[rep.unitId]
                      return (
                        <li key={rep.unitId}>
                          <div>
                            <strong>{unit ? unit.title : rep.unitId}</strong>
                            <div className="cdi-repair-meta">
                              {rep.count} item{rep.count > 1 ? 's' : ''} missed (Q{rep.questionNums.join(', Q')}) · {rep.errorTags.slice(0, 3).join(', ')}
                            </div>
                          </div>
                          {unit && (
                            <a className="ie-remedial-link" href={`#${ieltsStudyPath(unit.area, unit.id)}`}>
                              Open Study unit →
                            </a>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ) : (
                <p>No missed objective items recorded in this sitting. Review your Writing and Speaking criterion checklists before moving to an unseen form.</p>
              )}
            </div>
          )}

          {reviewTab === 'listening' && lGrade && (
            <div className="cdi-review-stack">
              {form.listening.parts.map((part) => (
                <details key={part.id} open={part.partNumber === 1} className="cdi-review-part">
                  <summary className="cdi-review-summary">{part.title} · Audio &amp; Transcript Available</summary>
                  <audio controls preload="none" src={`${import.meta.env.BASE_URL}${part.audio}`} className="cdi-review-audio" />
                  <div className="cdi-review-transcript">
                    {part.transcript.map((t) => (
                      <p key={t.id} className={`cdi-review-para ${reviewEvidence === t.id ? 'cdi-review-ev' : ''}`}>
                        <strong>{t.label}:</strong> {t.text}
                      </p>
                    ))}
                  </div>
                  {lGrade.results.filter((q) => q.partId === part.id).map((q) => {
                    const unit = STUDY_UNIT_BY_ID[q.remedialUnit]
                    return (
                      <div key={q.id} className="ie-question-review">
                        <div>
                          <strong>Q{q.num}. {q.text}</strong>
                          <span className={q.correct ? 'ie-correct' : 'ie-needs-review'}>{q.correct ? 'Correct' : 'Missed'}</span>
                        </div>
                        <p className="cdi-review-ans">
                          Your answer: <strong>{q.entered || 'Blank'}</strong> · Key: <strong>{q.acceptedAnswers?.length > 1 ? q.acceptedAnswers.join(' / ') : q.answer}</strong>
                        </p>
                        <p className="cdi-review-why">{q.why}</p>
                        <div className="ie-review-links">
                          <button type="button" className="ie-text-button" onClick={() => setReviewEvidence(q.paragraph)}>Highlight transcript evidence</button>
                          {q.errorTag && <span className="ie-error-tag">{q.errorTag}</span>}
                          {unit && <a className="ie-remedial-link" href={`#${ieltsStudyPath(unit.area, unit.id)}`}>Study: {unit.title} →</a>}
                        </div>
                      </div>
                    )
                  })}
                </details>
              ))}
            </div>
          )}

          {reviewTab === 'reading' && rGrade && (
            <div className="cdi-review-stack">
              {form.reading.passages.map((pass, idx) => (
                <details key={pass.id} open={idx === 0} className="cdi-review-part">
                  <summary className="cdi-review-summary">{pass.label}: {pass.title} ({pass.questionRange})</summary>
                  <div className="cdi-review-transcript">
                    {pass.paragraphs.map((p) => (
                      <p key={p.id} className={`cdi-review-para ${reviewEvidence === p.id ? 'cdi-review-ev' : ''}`}>
                        <strong>{p.label}</strong> {p.text}
                      </p>
                    ))}
                  </div>
                  {rGrade.results.filter((q) => q.passageId === pass.id).map((q) => {
                    const unit = STUDY_UNIT_BY_ID[q.remedialUnit]
                    return (
                      <div key={q.id} className="ie-question-review">
                        <div>
                          <strong>Q{q.num}. {q.text}</strong>
                          <span className={q.correct ? 'ie-correct' : 'ie-needs-review'}>{q.correct ? 'Correct' : 'Missed'}</span>
                        </div>
                        <p className="cdi-review-ans">
                          Your answer: <strong>{q.entered || 'Blank'}</strong> · Key: <strong>{q.acceptedAnswers?.length > 1 ? q.acceptedAnswers.join(' / ') : q.answer}</strong>
                        </p>
                        <p className="cdi-review-why">{q.why}</p>
                        <div className="ie-review-links">
                          <button type="button" className="ie-text-button" onClick={() => setReviewEvidence(q.paragraph)}>Highlight passage evidence</button>
                          {q.errorTag && <span className="ie-error-tag">{q.errorTag}</span>}
                          {unit && <a className="ie-remedial-link" href={`#${ieltsStudyPath(unit.area, unit.id)}`}>Study: {unit.title} →</a>}
                        </div>
                      </div>
                    )
                  })}
                </details>
              ))}
            </div>
          )}

          {reviewTab === 'writing' && wDone && (
            <div className="cdi-writing-stack">
              {form.writing.tasks.map((wt) => {
                const rubric = wt.taskNumber === 1
                  ? (form.track === 'gt' ? WRITING_CRITERIA_CHECKLIST.gtT1 : WRITING_CRITERIA_CHECKLIST.academicT1)
                  : WRITING_CRITERIA_CHECKLIST.task2
                const resp = wAnswers[wt.id] || ''
                return (
                  <div key={wt.id} className="cdi-briefing-card">
                    <h3>{wt.title} ({wordCount(resp)} words · target {wt.minimum}+)</h3>
                    <p className="cdi-muted-copy">{wt.review}</p>
                    <pre className="cdi-review-transcript cdi-writing-pre">
                      {resp || '(No response entered during simulation.)'}
                    </pre>
                    <div className="il-checklist">
                      {rubric.map((item, i) => {
                        const k = `${wt.id}-${i}`
                        return (
                          <label key={k} className="il-check-item">
                            <input type="checkbox" checked={Boolean(selfChecks[k])} onChange={(e) => setSelfChecks((p) => ({ ...p, [k]: e.target.checked }))} />
                            <span><span className="il-criterion-tag">{item.code}</span><strong>{item.label}:</strong> {item.check}</span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {reviewTab === 'speaking' && sDone && (
            <div className="cdi-briefing-card">
              <h3>Speaking 4-Criterion Self-Audit (May 2023+ Public Descriptors)</h3>
              <p className="cdi-muted-copy">
                Official IELTS Speaking is assessed live by a certified human examiner. Listen back to your local recording and evaluate each criterion:
              </p>
              {speakingRecUrl && (
                <div className="cdi-speaking-rec-wrap">
                  <strong className="cdi-speaking-rec-label">Recorded Speaking Take (local device):</strong>
                  <audio controls src={speakingRecUrl} className="cdi-speaking-rec-audio" />
                </div>
              )}
              <div className="il-checklist">
                {SPEAKING_CRITERIA_CHECKLIST.map((item, i) => {
                  const k = `sp-${i}`
                  return (
                    <label key={k} className="il-check-item">
                      <input type="checkbox" checked={Boolean(selfChecks[k])} onChange={(e) => setSelfChecks((p) => ({ ...p, [k]: e.target.checked }))} />
                      <span><span className="il-criterion-tag">{item.code}</span><strong>{item.label}:</strong> {item.check}</span>
                    </label>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    )
  }

  // =========================================================================
  // SCREEN 3: ACTIVE COMPUTER-DELIVERED IELTS EXAM INTERFACE
  // =========================================================================
  const activeSeconds = stage === 'listening'
    ? (lInReview ? lReviewLeft : null)
    : stage === 'reading'
    ? rSecondsLeft
    : stage === 'writing'
    ? wSecondsLeft
    : null

  const timerWarnClass = activeSeconds !== null
    ? activeSeconds <= 300
      ? 'cdi-warn-5'
      : activeSeconds <= 600
      ? 'cdi-warn-10'
      : ''
    : ''

  const currentLPart = form.listening.parts[lPartIdx]
  const currentRPassage = form.reading.passages[rPassageIdx]
  const currentWTask = form.writing.tasks[wTaskIdx]

  const navQuestions = stage === 'listening' ? allLQuestions : stage === 'reading' ? allRQuestions : []
  const navAnswers = stage === 'listening' ? lAnswers : rAnswers

  const jumpToQuestion = (q) => {
    setActiveQNum(q.num)
    if (stage === 'listening') {
      const targetIdx = form.listening.parts.findIndex((p) => p.id === q.partId)
      if (targetIdx >= 0 && lInReview) setLPartIdx(targetIdx)
    } else if (stage === 'reading') {
      setRPassageIdx(q.passageIdx)
    }
    requestAnimationFrame(() => {
      document.getElementById(`cdi-qcard-${q.num}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
  }

  return (
    <section className={shellClass} aria-label="Active Computer-Delivered IELTS Simulator">
      <header className="cdi-topbar">
        <div className="cdi-top-left">
          <span className="cdi-candidate-tag">
            Candidate: artico Practice · {form.track === 'academic' ? 'Form 01 Academic' : 'Form 02 GT'}
          </span>
          <span className="cdi-section-pill">
            {stage === 'listening'
              ? (lInReview ? 'Listening · 2-Min Final Review' : `Listening · Part ${currentLPart.partNumber} of 4`)
              : stage === 'reading'
              ? `Reading · ${currentRPassage.label}`
              : stage === 'writing'
              ? `Writing · Task ${currentWTask.taskNumber} of 2`
              : `Speaking · Part ${sPart} of 3`}
          </span>
        </div>

        <div className={`cdi-timer-badge ${timerWarnClass}`} role="timer" aria-label="Exam clock">
          {stage === 'listening'
            ? (lInReview ? `Review: ${formatClock(lReviewLeft)}` : lAudioStarted ? 'Single-Play Audio Active' : 'Ready to Start Audio')
            : stage === 'speaking'
            ? (sPart === 2 ? (sTimerPhase === 'prep' ? `Prep: ${formatClock(sPrepLeft)}` : `Turn: ${formatClock(sTurnLeft)}`) : 'Live-Examiner Pace')
            : formatClock(activeSeconds ?? 0)}
        </div>

        <div className="cdi-top-controls">
          <button
            type="button"
            className="cdi-ctrl-btn"
            onClick={() => setTextSize((s) => (s === 'normal' ? 'large' : s === 'large' ? 'xl' : 'normal'))}
          >
            Text: {textSize.toUpperCase()}
          </button>
          <button
            type="button"
            className={`cdi-ctrl-btn ${highContrast ? 'cdi-active' : ''}`}
            aria-pressed={highContrast}
            onClick={() => setHighContrast((v) => !v)}
          >
            High Contrast
          </button>
          {stage === 'reading' && (
            <button
              type="button"
              className={`cdi-ctrl-btn ${showNotes ? 'cdi-active' : ''}`}
              aria-pressed={showNotes}
              onClick={() => setShowNotes((v) => !v)}
            >
              Notes
            </button>
          )}
          <button
            type="button"
            className={`cdi-ctrl-btn ${showHelp ? 'cdi-active' : ''}`}
            aria-pressed={showHelp}
            onClick={() => setShowHelp((v) => !v)}
          >
            Help
          </button>
          <button
            type="button"
            className="cdi-ctrl-btn"
            onClick={() => {
              clearListeningTimer()
              audioRef.current?.pause()
              setStage('briefing')
              onExit?.()
            }}
          >
            Exit
          </button>
        </div>
      </header>

      {showHelp && (
        <div className="cdi-help-modal" role="note">
          <strong>CD-IELTS Exam Conditions:</strong> Active timers do not pause, and teaching hints and spellcheck remain disabled. In Listening, each recording plays once sequentially across Parts 1 to 4, followed automatically by the 2-minute final review countdown. Use the bottom 1–40 bar to jump to any question or review flagged items.
        </div>
      )}

      {showNotes && stage === 'reading' && (
        <div className="cdi-notes-drawer">
          <label htmlFor="cdi-scratch-notes" className="cdi-scratch-label">
            Personal Reading Scratchpad Notes (not graded · spellcheck off)
          </label>
          <textarea
            id="cdi-scratch-notes"
            spellCheck={false}
            autoCorrect="off"
            value={scratchNotes}
            onChange={(e) => setScratchNotes(e.target.value)}
            placeholder="Jot paragraph gist keywords or candidate heading matches…"
          />
        </div>
      )}

      {stage === 'listening' && (
        <>
          <div className="cdi-audio-lock-bar">
            <div className="cdi-audio-status">
              <strong>
                {lInReview
                  ? 'All four recordings finished. Authentic 2-minute CD-IELTS review window active.'
                  : `${currentLPart.title}: ${currentLPart.context}`}
              </strong>
              <span>
                {lInReview
                  ? 'Check spelling, plurals, word limits, and unanswered items across Parts 1 to 4 before time expires.'
                  : 'Single-play exam lock active: manual rewind and scrubbing are disabled during simulation.'}
              </span>
            </div>

            <audio
              ref={audioRef}
              src={`${import.meta.env.BASE_URL}${currentLPart.audio}`}
              onTimeUpdate={(e) => {
                const d = e.currentTarget.duration
                if (Number.isFinite(d) && d > 0) setLAudioPct((e.currentTarget.currentTime / d) * 100)
              }}
              onEnded={handleListeningTrackEnded}
              onError={() => setLAudioBlocked(true)}
            />

            {!lAudioStarted && !lInReview ? (
              <button type="button" className="ie-button" onClick={startListeningSequence}>
                Begin Listening Audio (Single Play · Parts 1–4)
              </button>
            ) : !lInReview ? (
              <div className="cdi-audio-live-wrap">
                <div
                  className="cdi-audio-progress-track"
                  role="progressbar"
                  aria-label={`Listening Part ${currentLPart.partNumber} audio progress`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(lAudioPct)}
                >
                  <div className="cdi-audio-progress-fill" style={{ width: `${Math.round(lAudioPct)}%` }} />
                </div>
                <span className="cdi-audio-pct">{Math.round(lAudioPct)}%</span>
                {lAudioBlocked && (
                  <button type="button" className="ie-button" onClick={attemptAudioPlay}>
                    Play Part {currentLPart.partNumber} Audio
                  </button>
                )}
              </div>
            ) : null}
          </div>

          <div className="cdi-subbar">
            <div className="cdi-part-tabs" role="group" aria-label="Listening parts">
              {form.listening.parts.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`cdi-part-tab ${lPartIdx === idx ? 'cdi-active' : ''}`}
                  disabled={lAudioStarted && !lInReview && lPartIdx !== idx}
                  onClick={() => setLPartIdx(idx)}
                >
                  Part {p.partNumber} (Q{p.questions[0].num}–{p.questions[p.questions.length - 1].num})
                  {lPartsDone[p.id] ? ' ✓' : ''}
                </button>
              ))}
            </div>
            {lInReview && (
              <button type="button" className="ie-button" onClick={finishCurrentStage}>
                {scope === 'full' ? 'Finish Listening → Proceed to Reading' : 'Submit Listening & View Report'}
              </button>
            )}
          </div>

          <div className="cdi-single-col">
            <h3 className="cdi-part-heading">{currentLPart.title}</h3>
            {currentLPart.questions.map((q) => (
              <div
                key={q.id}
                id={`cdi-qcard-${q.num}`}
                className={`cdi-q-card ${activeQNum === q.num ? 'cdi-q-current' : ''}`}
                onClick={() => setActiveQNum(q.num)}
              >
                <div className="cdi-q-head">
                  <span className="cdi-q-num">Question {q.num}</span>
                  <button
                    type="button"
                    className={`cdi-flag-btn ${flags[q.id] ? 'cdi-flagged' : ''}`}
                    aria-pressed={Boolean(flags[q.id])}
                    aria-label={`${flags[q.id] ? 'Remove flag on' : 'Flag'} question ${q.num} for review`}
                    onClick={(e) => { e.stopPropagation(); toggleFlag(q.id) }}
                  >
                    {flags[q.id] ? 'Flagged' : 'Flag for review'}
                  </button>
                </div>
                <p className="cdi-q-text">{q.text}</p>
                <SimQuestionControl
                  q={q}
                  value={lAnswers[q.id] ?? ''}
                  onChange={(val) => setLAnswers((prev) => ({ ...prev, [q.id]: val }))}
                />
              </div>
            ))}
          </div>
        </>
      )}

      {stage === 'reading' && (
        <>
          <div className="cdi-subbar">
            <div className="cdi-part-tabs" role="group" aria-label="Reading passages">
              {form.reading.passages.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`cdi-part-tab ${rPassageIdx === idx ? 'cdi-active' : ''}`}
                  onClick={() => {
                    setRPassageIdx(idx)
                    setActiveQNum(p.questions[0].num)
                  }}
                >
                  {p.label} ({p.questionRange})
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`ie-hl-toggle ${hlMode ? 'ie-active' : ''}`}
              aria-pressed={hlMode}
              onClick={() => setHlMode((v) => !v)}
            >
              {hlMode ? 'Highlight Mode: ON (click paragraph)' : 'Highlight Tool'}
            </button>
          </div>

          <div className="cdi-split">
            <div className="cdi-pane-left" role="region" aria-label="Reading passage">
              <h3 className="cdi-passage-title">{currentRPassage.title}</h3>
              {currentRPassage.paragraphs.map((p) => (
                <p
                  key={p.id}
                  onClick={() => { if (hlMode) setHlParas((prev) => ({ ...prev, [p.id]: !prev[p.id] })) }}
                  className={`cdi-passage-para ${hlMode ? 'cdi-hl-enabled' : ''} ${hlParas[p.id] ? 'cdi-para-hl' : ''}`}
                >
                  <span className="cdi-para-badge">{p.label}</span>
                  {p.text}
                </p>
              ))}
            </div>

            <div className="cdi-pane-right" role="region" aria-label="Reading questions">
              {currentRPassage.questions.map((q) => (
                <div
                  key={q.id}
                  id={`cdi-qcard-${q.num}`}
                  className={`cdi-q-card ${activeQNum === q.num ? 'cdi-q-current' : ''}`}
                  onClick={() => setActiveQNum(q.num)}
                >
                  <div className="cdi-q-head">
                    <span className="cdi-q-num">Question {q.num}</span>
                    <button
                      type="button"
                      className={`cdi-flag-btn ${flags[q.id] ? 'cdi-flagged' : ''}`}
                      aria-pressed={Boolean(flags[q.id])}
                      aria-label={`${flags[q.id] ? 'Remove flag on' : 'Flag'} question ${q.num} for review`}
                      onClick={(e) => { e.stopPropagation(); toggleFlag(q.id) }}
                    >
                      {flags[q.id] ? 'Flagged' : 'Flag for review'}
                    </button>
                  </div>
                  <p className="cdi-q-text">{q.text}</p>
                  <SimQuestionControl
                    q={q}
                    value={rAnswers[q.id] ?? ''}
                    onChange={(val) => setRAnswers((prev) => ({ ...prev, [q.id]: val }))}
                  />
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {stage === 'writing' && (
        <>
          <div className="cdi-subbar">
            <div className="cdi-part-tabs" role="group" aria-label="Writing tasks">
              {form.writing.tasks.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  className={`cdi-part-tab ${wTaskIdx === idx ? 'cdi-active' : ''}`}
                  onClick={() => setWTaskIdx(idx)}
                >
                  Task {t.taskNumber} ({wordCount(wAnswers[t.id])} words)
                </button>
              ))}
            </div>
            <button type="button" className="ie-button" onClick={finishCurrentStage}>
              {scope === 'full' ? 'Submit Writing → Proceed to Speaking' : 'Submit Writing & Audit'}
            </button>
          </div>

          <div className="cdi-split">
            <div className="cdi-pane-left" role="region" aria-label="Writing prompt">
              <h3 className="cdi-passage-title">{currentWTask.title}</h3>
              <p className="cdi-prompt-body">{currentWTask.prompt}</p>
              {currentWTask.table && (
                <div className="ie-table-wrap">
                  <table>
                    <caption>{currentWTask.table.caption}</caption>
                    <thead>
                      <tr>{currentWTask.table.headings.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {currentWTask.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, ci) => (ci === 0 ? <th key={ci} scope="row">{cell}</th> : <td key={ci}>{cell}</td>))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <p className="cdi-prompt-meta">
                Minimum length: {currentWTask.minimum} words. Task 2 carries twice the weight of Task 1 on the shared 60-minute clock.
              </p>
            </div>

            <div className="cdi-pane-right" role="region" aria-label="Writing response editor">
              <label htmlFor={`cdi-w-${currentWTask.id}`} className="cdi-editor-label">
                Task {currentWTask.taskNumber} Response (spellcheck disabled as in CD-IELTS)
              </label>
              <textarea
                id={`cdi-w-${currentWTask.id}`}
                className="cdi-writing-editor"
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="sentences"
                value={wAnswers[currentWTask.id] ?? ''}
                onChange={(e) => setWAnswers((prev) => ({ ...prev, [currentWTask.id]: e.target.value }))}
                placeholder={`Write your Task ${currentWTask.taskNumber} response here…`}
              />
              <p className="ie-wordcount">
                Word count: {wordCount(wAnswers[currentWTask.id])} words <span>(target {currentWTask.minimum}+)</span>
              </p>
            </div>
          </div>
        </>
      )}

      {stage === 'speaking' && (
        <>
          <div className="cdi-subbar">
            <div className="cdi-part-tabs" role="group" aria-label="Speaking parts">
              {[1, 2, 3].map((pNum) => (
                <button
                  key={pNum}
                  type="button"
                  className={`cdi-part-tab ${sPart === pNum ? 'cdi-active' : ''}`}
                  onClick={() => setSPart(pNum)}
                >
                  Part {pNum}
                </button>
              ))}
            </div>
            <button type="button" className="ie-button" onClick={finishCurrentStage}>
              Finish Simulation &amp; View Report
            </button>
          </div>

          <div className="cdi-single-col">
            <div className="cdi-speaking-banner">
              <strong>Human-Examiner Interview Format:</strong> Official IELTS Speaking is a live conversation with a certified examiner (in person or via Video-Call Speaking). Rehearse aloud through all three parts and optionally record locally for criterion self-review.
            </div>

            {sPart === 1 && (
              <div className="cdi-briefing-card">
                <h3>Part 1 · Familiar Interview ({form.speaking.part1.topic})</h3>
                <ol className="cdi-speaking-list">
                  {form.speaking.part1.questions.map((q) => <li key={q}>{q}</li>)}
                </ol>
                <button type="button" className="ie-button" onClick={() => setSPart(2)}>Move to Part 2 Cue Card →</button>
              </div>
            )}

            {sPart === 2 && (
              <div className="cdi-briefing-card">
                <h3>Part 2 · Individual Long Turn (1-min prep + up to 2-min speaking)</h3>
                <p className="cdi-part2-prompt">{form.speaking.part2.prompt}</p>
                <ul className="cdi-speaking-list">
                  {form.speaking.part2.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <div className="cdi-part2-controls">
                  <button
                    type="button"
                    className="ie-button"
                    onClick={() => {
                      setSPrepLeft(60)
                      setSTurnLeft(120)
                      setSTimerPhase('prep')
                    }}
                  >
                    Start 1-Min Prep → 2-Min Turn Clock
                  </button>
                  <span className="cdi-part2-status">
                    {sTimerPhase === 'prep'
                      ? `Preparation: ${formatClock(sPrepLeft)}`
                      : sTimerPhase === 'speak'
                      ? `Speak now: ${formatClock(sTurnLeft)}`
                      : 'Timer ready'}
                  </span>
                </div>
                <label htmlFor="cdi-speaking-prep-notes" className="cdi-prep-label">
                  Part 2 Keyword Preparation Notes (not graded)
                </label>
                <textarea
                  id="cdi-speaking-prep-notes"
                  className="cdi-prep-textarea"
                  rows={4}
                  spellCheck={false}
                  autoCorrect="off"
                  value={sNotes}
                  onChange={(e) => setSNotes(e.target.value)}
                  placeholder="Write 10 to 15 keyword cues (not full sentences)…"
                />
                <button type="button" className="ie-button ie-button-secondary" onClick={() => setSPart(3)}>Move to Part 3 Discussion →</button>
              </div>
            )}

            {sPart === 3 && (
              <div className="cdi-briefing-card">
                <h3>Part 3 · Abstract Two-Way Discussion ({form.speaking.part3.topic})</h3>
                <ol className="cdi-speaking-list">
                  {form.speaking.part3.questions.map((q) => <li key={q}>{q}</li>)}
                </ol>
              </div>
            )}

            <SimSpeakingRecorder savedUrl={speakingRecUrl} onRecorded={handleSpeakingRecorded} />
          </div>
        </>
      )}

      {(stage === 'listening' || stage === 'reading') && (
        <footer className="cdi-bottom-nav" aria-label="1 to 40 question navigator">
          <div className="cdi-nav-grid">
            {navQuestions.map((q) => {
              const isAns = Boolean(String(navAnswers[q.id] ?? '').trim())
              const isCur = activeQNum === q.num
              const isFlag = Boolean(flags[q.id])
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`cdi-nav-chip ${isAns ? 'cdi-answered' : ''} ${isCur ? 'cdi-current' : ''} ${isFlag ? 'cdi-flagged' : ''}`}
                  aria-label={`Question ${q.num}${isAns ? ', answered' : ', unanswered'}${isFlag ? ', flagged' : ''}`}
                  onClick={() => jumpToQuestion(q)}
                >
                  {q.num}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            className="ie-button"
            onClick={finishCurrentStage}
          >
            {stage === 'listening'
              ? (scope === 'full' ? 'Finish Listening → Reading' : 'Submit Listening')
              : (scope === 'full' ? 'Finish Reading → Writing' : 'Submit Reading')}
          </button>
        </footer>
      )}
    </section>
  )
}
