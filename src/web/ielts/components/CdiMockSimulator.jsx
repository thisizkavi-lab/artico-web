/**
 * Pixel-Faithful, Persistent IELTS on Computer (CD-IELTS) Exam Simulator.
 *
 * Key upgrades over legacy simulator:
 * 1. Full persistence in store.mockAttempts (survives reload & remedial Study navigation).
 * 2. Authentic 30-second Listening preview countdowns before Parts 1-4 + 2-minute final review.
 * 3. Real text-selection Highlighting in Reading, Display Contrast & Text Size settings.
 * 4. Complete support for ALL Listening & Reading formats (incl. Multi-Select, Maps, Word-Bank,
 *    Matching Headings, Sentence Endings) and SVG Task 1 visuals in Writing.
 * 5. Speaking examiner audio + 3 independent recording slots (Part 1, Part 2, Part 3).
 * 6. Persistent Post-Exam Trap Diagnostic mapping every missed mark to its Study lesson.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { IeltsAudioPlayer } from '../ieltsAudioPlayer.jsx'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import {
  countWords,
  formatTimer,
  gradeObjectiveQuestions,
  rawToBand,
} from '../ieltsScoring.js'
import { makeId } from '../ieltsStorage.js'
import { ObjectiveQuestionCard, renderParagraphWithMarks } from './PracticeRunner.jsx'

function SpeakingSimPartRecorder({ label, partKey, audioSrc, recUrl, onRecorded }) {
  const [recording, setRecording] = useState(false)
  const [sec, setSec] = useState(0)
  const [err, setErr] = useState('')
  const mediaRef = useRef(null)
  const chunksRef = useRef([])
  const timerRef = useRef(null)

  useEffect(() => () => {
    if (timerRef.current) window.clearInterval(timerRef.current)
  }, [])

  const start = async () => {
    setErr('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream)
      chunksRef.current = []
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data) }
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        onRecorded(partKey, URL.createObjectURL(blob))
      }
      mediaRef.current = mr
      mr.start()
      setSec(0)
      setRecording(true)
      timerRef.current = window.setInterval(() => setSec((s) => s + 1), 1000)
    } catch {
      setErr('Microphone unavailable. Speak aloud with the timer to rehearse.')
    }
  }

  const stop = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    setRecording(false)
    mediaRef.current?.stop()
  }

  return (
    <div className="ie2-recorder" style={{ marginTop: 10 }}>
      {audioSrc && (
        <div style={{ width: '100%' }}>
          <IeltsAudioPlayer src={audioSrc} title={`${label} Examiner Prompts`} accentNote="Play examiner prompts and respond aloud" />
        </div>
      )}
      {!recording ? (
        <button type="button" className="ie2-btn-secondary" onClick={start}>
          Record {label} response
        </button>
      ) : (
        <button type="button" className="ie2-btn" style={{ background: '#b04340', borderColor: '#b04340' }} onClick={stop}>
          Stop {label} ({formatTimer(sec)})
        </button>
      )}
      <span className="ie2-shared-note">No audio is uploaded; saved locally during this session.</span>
      {err && <span className="ie2-audio-error">{err}</span>}
      {recUrl && <audio controls src={recUrl} style={{ width: '100%', marginTop: 6 }} />}
    </div>
  )
}

export function CdiMockSimulator({
  forms,
  track,
  route,
  store,
  onStartMock,
  onUpdateMock,
  onCompleteMock,
}) {
  const trackForms = useMemo(() => forms.filter((f) => f.track === track), [forms, track])
  const activeAttempt = route.attempt
    ? store.mockAttempts.find((m) => m.id === route.attempt)
    : null
  const activeForm = activeAttempt
    ? forms.find((f) => f.id === activeAttempt.formId)
    : route.form
      ? forms.find((f) => f.id === route.form)
      : null

  const [contrast, setContrast] = useState('light')
  const [textLg, setTextLg] = useState(false)
  const [navOpen, setNavOpen] = useState(true)
  const [nowMs, setNowMs] = useState(Date.now())

  // Listening part progression & 30s authentic preview countdown
  const [lPartIdx, setLPartIdx] = useState(0)
  const [lPhase, setLPhase] = useState('preview') // 'preview' | 'playing' | 'review'
  const [previewLeft, setPreviewLeft] = useState(30)
  const [reviewLeft, setReviewLeft] = useState(120)

  // Reading & Writing local tab state
  const [rPassageIdx, setRPassageIdx] = useState(0)
  const [wTaskIdx, setWTaskIdx] = useState(0)

  // Speaking 3 independent recording slots (Part 2 never overwrites Part 1!)
  const [spRecs, setSpRecs] = useState({ part1: null, part2: null, part3: null })
  const [spPrepLeft, setSpPrepLeft] = useState(60)
  const [spPrepOn, setSpPrepOn] = useState(false)

  // Clock tick for Reading / Writing exam countdown
  useEffect(() => {
    if (!activeAttempt || activeAttempt.status !== 'active') return
    const id = window.setInterval(() => setNowMs(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [activeAttempt?.id, activeAttempt?.status])

  // 30-second Listening preview countdown
  useEffect(() => {
    if (!activeAttempt || activeAttempt.status !== 'active' || activeAttempt.stage !== 'listening' || lPhase !== 'preview') return
    const id = window.setInterval(() => {
      setPreviewLeft((s) => {
        if (s <= 1) {
          setLPhase('playing')
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [activeAttempt?.id, activeAttempt?.status, activeAttempt?.stage, lPhase, lPartIdx])

  // 2-minute Listening final review countdown
  useEffect(() => {
    if (!activeAttempt || activeAttempt.status !== 'active' || activeAttempt.stage !== 'listening' || lPhase !== 'review') return
    const id = window.setInterval(() => {
      setReviewLeft((s) => (s <= 1 ? 0 : s - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [activeAttempt?.id, activeAttempt?.status, activeAttempt?.stage, lPhase])

  // Speaking Part 2 60s prep clock
  useEffect(() => {
    if (!spPrepOn) return
    const id = window.setInterval(() => {
      setSpPrepLeft((s) => (s <= 1 ? (setSpPrepOn(false), 0) : s - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [spPrepOn])

  const launchSitting = (form, sitting) => {
    const id = makeId('sim')
    const now = Date.now()
    const firstStage = sitting === 'full' ? 'listening' : sitting
    const stageDeadline =
      firstStage === 'reading' || firstStage === 'writing'
        ? now + 60 * 60 * 1000
        : null
    onStartMock({
      id,
      formId: form.id,
      formTitle: form.title,
      track: form.track,
      sitting,
      status: 'active',
      stage: firstStage,
      startedAt: now,
      completedAt: null,
      stageDeadline,
      listeningAnswers: {},
      readingAnswers: {},
      writingAnswers: {},
      speakingNotes: {},
      speakingAudit: {},
      flags: [],
      highlights: [],
      listeningPlayedParts: [],
      report: null,
    })
    setLPartIdx(0)
    setLPhase('preview')
    setPreviewLeft(30)
    setReviewLeft(120)
    setRPassageIdx(0)
    setWTaskIdx(0)
    window.location.hash = `#/application/tests/ielts/simulation/practice?form=${form.id}&attempt=${id}&track=${form.track}`
  }

  // MOCK HUB (Zero duplicate track switch; respects global Academic / GT toggle)
  if (!activeAttempt || !activeForm) {
    const activeRuns = [...store.mockAttempts].reverse().filter((m) => m.track === track)
    return (
      <div className="ie2-wrap">
        <header className="ie2-skill-head">
          <div>
            <h1>CD-IELTS Mock Tests</h1>
            <p>
              Authentic IELTS on Computer simulations ({track === 'gt' ? 'General Training' : 'Academic'} track). Every sitting saves automatically to My Attempts and generates a full Trap Diagnostic.
            </p>
          </div>
          <a href={`#/application/tests/ielts/guided/study?track=${track}`} className="ie2-btn-secondary">
            Need hints first? Open Guided Tests
          </a>
        </header>

        <div style={{ display: 'grid', gap: 16 }}>
          {trackForms.map((form) => (
            <section key={form.id} className="ie2-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap', marginBottom: 12 }}>
                <div>
                  <span className="ie2-check-label">{form.badge}</span>
                  <h2 style={{ margin: '2px 0 4px', fontSize: 20 }}>{form.title}</h2>
                  <p className="ie2-shared-note" style={{ margin: 0 }}>{form.subtitle}</p>
                </div>
                <button type="button" className="ie2-btn" onClick={() => launchSitting(form, 'full')}>
                  Start Full 4-Skill Exam
                </button>
              </div>

              <div className="ie2-filter-row" style={{ marginBottom: 0 }}>
                <button type="button" className="ie2-btn-secondary" onClick={() => launchSitting(form, 'listening')}>
                  Listening Only (40 Qs · 30m + 2m)
                </button>
                <button type="button" className="ie2-btn-secondary" onClick={() => launchSitting(form, 'reading')}>
                  Reading Only (40 Qs · 60m)
                </button>
                <button type="button" className="ie2-btn-secondary" onClick={() => launchSitting(form, 'writing')}>
                  Writing Only (2 Tasks · 60m)
                </button>
                <button type="button" className="ie2-btn-secondary" onClick={() => launchSitting(form, 'speaking')}>
                  Speaking Only (3 Parts · 12m)
                </button>
              </div>
            </section>
          ))}
        </div>

        {activeRuns.length > 0 && (
          <section className="ie2-card" style={{ marginTop: 18 }}>
            <h2 style={{ margin: '0 0 10px', fontSize: 16 }}>Recent {track === 'gt' ? 'General Training' : 'Academic'} Mock Sittings</h2>
            <div className="ie2-task-list">
              {activeRuns.slice(0, 6).map((run) => (
                <a
                  key={run.id}
                  href={`#/application/tests/ielts/simulation/practice?form=${run.formId}&attempt=${run.id}&track=${run.track}`}
                  className="ie2-task-row"
                >
                  <div>
                    <strong>{run.formTitle} · {run.sitting === 'full' ? 'Full 4-Skill' : run.sitting}</strong>
                    <div className="ie2-task-meta">
                      <span>{run.status === 'completed' ? 'Completed' : `In progress (${run.stage})`}</span>
                      {run.report?.listening && <span>L: {run.report.listening.correctCount}/40 (Band {run.report.listening.bandInfo?.formatted})</span>}
                      {run.report?.reading && <span>R: {run.report.reading.correctCount}/40 (Band {run.report.reading.bandInfo?.formatted})</span>}
                    </div>
                  </div>
                  <span className="ie2-btn-ghost">{run.status === 'completed' ? 'View report' : 'Resume'} &rarr;</span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    )
  }

  // HELPER: Finalize entire mock & compute persistent Trap Diagnostic Report
  const finishExamAndBuildReport = (latestAttempt = activeAttempt) => {
    const includeL = latestAttempt.sitting === 'full' || latestAttempt.sitting === 'listening'
    const includeR = latestAttempt.sitting === 'full' || latestAttempt.sitting === 'reading'
    const includeW = latestAttempt.sitting === 'full' || latestAttempt.sitting === 'writing'
    const includeS = latestAttempt.sitting === 'full' || latestAttempt.sitting === 'speaking'

    const lAllQs = activeForm.listening.parts.flatMap((p) => p.questions)
    const rAllQs = activeForm.reading.passages.flatMap((p) => p.questions)
    const rScale = activeForm.track === 'gt' ? 'gt-reading' : 'academic-reading'

    const lReport = includeL
      ? gradeObjectiveQuestions(lAllQs, latestAttempt.listeningAnswers, 'listening')
      : null
    const rReport = includeR
      ? gradeObjectiveQuestions(rAllQs, latestAttempt.readingAnswers, rScale)
      : null
    const wReport = includeW
      ? activeForm.writing.tasks.map((t) => ({
          id: t.id,
          title: t.title,
          minWords: t.minWords,
          words: countWords(latestAttempt.writingAnswers[t.id] || ''),
        }))
      : null

    const combinedTraps = [
      ...(lReport?.traps || []),
      ...(rReport?.traps || []),
    ].sort((a, b) => b.count - a.count)

    const report = {
      listening: lReport ? {
        correctCount: lReport.correctCount,
        total: lReport.total,
        bandInfo: lReport.bandInfo || rawToBand(lReport.correctCount, 'listening'),
        traps: lReport.traps,
      } : null,
      reading: rReport ? {
        correctCount: rReport.correctCount,
        total: rReport.total,
        bandInfo: rReport.bandInfo || rawToBand(rReport.correctCount, rScale),
        traps: rReport.traps,
      } : null,
      writing: wReport,
      speakingCompleted: includeS,
      combinedTraps,
    }
    onCompleteMock(latestAttempt.id, report)
  }

  const advanceStage = () => {
    const order = activeAttempt.sitting === 'full'
      ? ['listening', 'reading', 'writing', 'speaking']
      : [activeAttempt.sitting]
    const idx = order.indexOf(activeAttempt.stage)
    if (idx === -1 || idx === order.length - 1) {
      finishExamAndBuildReport(activeAttempt)
      return
    }
    const nextStage = order[idx + 1]
    const nextDeadline =
      nextStage === 'reading' || nextStage === 'writing'
        ? Date.now() + 60 * 60 * 1000
        : null
    onUpdateMock(activeAttempt.id, { stage: nextStage, stageDeadline: nextDeadline })
    setRPassageIdx(0)
    setWTaskIdx(0)
  }

  // COMPLETED DIAGNOSTIC REPORT (100% persistent!)
  if (activeAttempt.status === 'completed' && activeAttempt.report) {
    const rep = activeAttempt.report
    const lAllQs = activeForm.listening.parts.flatMap((p) => p.questions)
    const rAllQs = activeForm.reading.passages.flatMap((p) => p.questions)
    const lDetailed = rep.listening ? gradeObjectiveQuestions(lAllQs, activeAttempt.listeningAnswers, 'listening') : null
    const rDetailed = rep.reading ? gradeObjectiveQuestions(rAllQs, activeAttempt.readingAnswers, activeForm.track === 'gt' ? 'gt-reading' : 'academic-reading') : null

    return (
      <div className="ie2-wrap">
        <div className="ie2-cdi-bar">
          <div>
            <strong>{activeForm.title} · Persistent Diagnostic Report</strong>
            <div className="ie2-shared-note">
              Saved on this device. Clicking any Study link below keeps this report and your essays intact in My Attempts.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <a href="#/application/tests/ielts/attempts/practice" className="ie2-btn-secondary">My Attempts</a>
            <a href={`#/application/tests/ielts/mock/practice?track=${activeForm.track}`} className="ie2-btn">All Mock Tests</a>
          </div>
        </div>

        <div className="ie2-hub-grid" style={{ marginBottom: 18 }}>
          {rep.listening && (
            <div className="ie2-card">
              <p className="ie2-check-label">Listening Result</p>
              <div style={{ fontSize: 28, fontWeight: 750, color: '#285bc0' }}>
                Band {rep.listening.bandInfo.formatted}
              </div>
              <p className="ie2-shared-note" style={{ margin: '4px 0 0' }}>
                {rep.listening.correctCount} / {rep.listening.total} correct · {rep.listening.bandInfo.rangeNote}
              </p>
            </div>
          )}
          {rep.reading && (
            <div className="ie2-card">
              <p className="ie2-check-label">{activeForm.track === 'gt' ? 'GT Reading Result' : 'Academic Reading Result'}</p>
              <div style={{ fontSize: 28, fontWeight: 750, color: '#285bc0' }}>
                Band {rep.reading.bandInfo.formatted}
              </div>
              <p className="ie2-shared-note" style={{ margin: '4px 0 0' }}>
                {rep.reading.correctCount} / {rep.reading.total} correct · {rep.reading.bandInfo.rangeNote}
              </p>
            </div>
          )}
        </div>

        {rep.combinedTraps.length > 0 && (
          <section className="ie2-card">
            <h2>Top Marks Lost by Trap Category</h2>
            <p className="ie2-shared-note" style={{ marginBottom: 12 }}>
              Repair these exact patterns in Study mode before sitting your next unseen mock form.
            </p>
            <div className="ie2-task-list">
              {rep.combinedTraps.map((t) => (
                <div key={t.trapType} className="ie2-task-row">
                  <div>
                    <strong>{t.label} ({t.count} missed)</strong>
                    <div className="ie2-task-meta"><span>{t.summary}</span></div>
                  </div>
                  {t.studyUnit && (
                    <a
                      href={`#/application/tests/ielts/${t.skill}/study?unit=${t.studyUnit}`}
                      className="ie2-btn-secondary"
                    >
                      Open Study lesson &rarr;
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {lDetailed && (
          <section className="ie2-card">
            <h2>Listening Item Review ({lDetailed.correctCount}/{lDetailed.total})</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {lDetailed.items.filter((i) => !i.correct).slice(0, 20).map((q) => (
                <div key={q.id} className="ie2-rationale is-wrong" style={{ marginTop: 0 }}>
                  <strong>Q{q.num}:</strong> You entered "{q.entered || '(blank)'}" · Key: <strong>{q.answer}</strong>. {q.why}
                </div>
              ))}
              {lDetailed.correctCount === lDetailed.total && (
                <div className="ie2-rationale is-correct">Perfect 40/40 on Listening.</div>
              )}
            </div>
          </section>
        )}

        {rDetailed && (
          <section className="ie2-card">
            <h2>Reading Item Review ({rDetailed.correctCount}/{rDetailed.total})</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {rDetailed.items.filter((i) => !i.correct).slice(0, 20).map((q) => (
                <div key={q.id} className="ie2-rationale is-wrong" style={{ marginTop: 0 }}>
                  <strong>Q{q.num} (Para {q.paragraph}):</strong> You entered "{q.entered || '(blank)'}" · Key: <strong>{q.answer}</strong>. {q.why}
                </div>
              ))}
              {rDetailed.correctCount === rDetailed.total && (
                <div className="ie2-rationale is-correct">Perfect 40/40 on Reading.</div>
              )}
            </div>
          </section>
        )}

        {rep.writing && (
          <section className="ie2-card">
            <h2>Writing Responses &amp; Band 8 Reference Models</h2>
            {activeForm.writing.tasks.map((t) => (
              <div key={t.id} style={{ borderTop: '1px solid #e2e7ef', paddingTop: 14, marginTop: 14 }}>
                <h3 style={{ margin: '0 0 8px' }}>{t.title} ({countWords(activeAttempt.writingAnswers[t.id] || '')} words written · target {t.minWords}+)</h3>
                <div className="ie2-diff-grid">
                  <div className="ie2-diff-col">
                    <h4>Your Saved Response</h4>
                    <p style={{ whiteSpace: 'pre-line', fontSize: 13.5 }}>
                      {activeAttempt.writingAnswers[t.id] || '(No text entered)'}
                    </p>
                  </div>
                  <div className="ie2-diff-col is-strong">
                    <h4>Band 8.0+ Reference Model</h4>
                    <p style={{ whiteSpace: 'pre-line', fontSize: 13.5 }}>{t.band8Reference}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    )
  }

  // ACTIVE CD-IELTS SIMULATOR SCREEN
  const stageRemainingSec = activeAttempt.stageDeadline
    ? Math.max(0, Math.ceil((activeAttempt.stageDeadline - nowMs) / 1000))
    : null
  const isClockRed =
    (activeAttempt.stage === 'listening' && lPhase === 'review' && reviewLeft <= 60) ||
    (stageRemainingSec !== null && stageRemainingSec <= 600)

  const toggleFlag = (qid) => {
    const has = activeAttempt.flags.includes(qid)
    const flags = has ? activeAttempt.flags.filter((f) => f !== qid) : [...activeAttempt.flags, qid]
    onUpdateMock(activeAttempt.id, { flags })
  }

  const handleSelectHighlight = (passageId, paragraphId) => {
    const sel = window.getSelection?.()?.toString().trim()
    if (!sel || sel.length < 3 || sel.length > 320) return
    const next = [
      ...(activeAttempt.highlights || []),
      { id: makeId('hl'), passageId, paragraphId, text: sel, note: '' },
    ]
    onUpdateMock(activeAttempt.id, { highlights: next })
    window.getSelection?.()?.removeAllRanges()
  }

  const shellClass = `ie2-cdi-shell${contrast === 'dark' ? ' contrast-dark' : contrast === 'yellow' ? ' contrast-yellow' : ''}${textLg ? ' text-lg' : ''}`

  return (
    <div className={shellClass}>
      <div className="ie2-cdi-bar">
        <div>
          <strong>{activeForm.title} · {activeAttempt.stage.toUpperCase()}</strong>
          <div className="ie2-shared-note">
            No teaching hints · Exam rules active · Progress auto-saved on this device
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="ie2-chip" onClick={() => setContrast((c) => c === 'light' ? 'dark' : c === 'dark' ? 'yellow' : 'light')}>
            Contrast: {contrast}
          </button>
          <button type="button" className="ie2-chip" onClick={() => setTextLg((v) => !v)}>
            Text: {textLg ? 'Large' : 'Standard'}
          </button>
          {activeAttempt.stage === 'listening' && (
            <span className={`ie2-clock${isClockRed ? ' is-warn' : ''}`}>
              {lPhase === 'preview' ? `Preview ${formatTimer(previewLeft)}` : lPhase === 'review' ? `Review ${formatTimer(reviewLeft)}` : `Part ${lPartIdx + 1} Live`}
            </span>
          )}
          {stageRemainingSec !== null && (
            <span className={`ie2-clock${isClockRed ? ' is-warn' : ''}`}>
              {formatTimer(stageRemainingSec)}
            </span>
          )}
          <button type="button" className="ie2-btn" onClick={advanceStage}>
            {activeAttempt.sitting === 'full' && activeAttempt.stage !== 'speaking'
              ? 'Complete section & continue'
              : 'Submit exam & view report'}
          </button>
        </div>
      </div>

      {/* STAGE 1: LISTENING (4 Parts, 30s Preview, Single-Play Lock, 2-Min Review) */}
      {activeAttempt.stage === 'listening' && (() => {
        const part = activeForm.listening.parts[lPartIdx]
        const alreadyPlayed = activeAttempt.listeningPlayedParts.includes(part.id)
        return (
          <div>
            <div className="ie2-filter-row">
              {activeForm.listening.parts.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`ie2-chip${idx === lPartIdx ? ' is-active' : ''}`}
                  onClick={() => { setLPartIdx(idx); setLPhase('playing') }}
                >
                  Part {idx + 1} (Q{idx * 10 + 1}-{idx * 10 + 10})
                </button>
              ))}
            </div>

            {lPhase === 'preview' && (
              <div className="ie2-card" style={{ marginBottom: 14, borderColor: '#bfd2f2', background: '#f4f8ff' }}>
                <strong>30-Second Preview Period: {part.title}</strong>
                <p style={{ margin: '4px 0 10px', fontSize: 13.5 }}>
                  Scan Questions {lPartIdx * 10 + 1} to {lPartIdx * 10 + 10} below, check word limits, and predict answer types before audio starts.
                </p>
                <button type="button" className="ie2-btn" onClick={() => setLPhase('playing')}>
                  Start Part {lPartIdx + 1} audio now ({previewLeft}s)
                </button>
              </div>
            )}

            {lPhase === 'review' && (
              <div className="ie2-card" style={{ marginBottom: 14, borderColor: '#b7d7c5', background: '#f2faf5' }}>
                <strong>Final 2-Minute Computer Review ({formatTimer(reviewLeft)})</strong>
                <p style={{ margin: '4px 0 0', fontSize: 13.5 }}>
                  All 4 recordings are complete. Check spelling, plural -s endings, and word limits across Q1-Q40 before advancing.
                </p>
              </div>
            )}

            {lPhase !== 'review' && (
              <IeltsAudioPlayer
                src={part.audio}
                title={`Part ${lPartIdx + 1}: ${part.title}`}
                accentNote={part.accentNote || 'Single-play exam lock active'}
                examLocked={true}
                alreadyPlayed={alreadyPlayed}
                onStarted={() => {
                  setLPhase('playing')
                  if (!alreadyPlayed) {
                    onUpdateMock(activeAttempt.id, {
                      listeningPlayedParts: [...activeAttempt.listeningPlayedParts, part.id],
                    })
                  }
                }}
                onEnded={() => {
                  if (lPartIdx < activeForm.listening.parts.length - 1) {
                    setLPartIdx((i) => i + 1)
                    setPreviewLeft(30)
                    setLPhase('preview')
                  } else {
                    setReviewLeft(120)
                    setLPhase('review')
                  }
                }}
              />
            )}

            {part.visual && <IeltsVisual visual={part.visual} />}
            <p className="ie2-shared-note" style={{ marginBottom: 12 }}>{part.instructions}</p>

            <div style={{ display: 'grid', gap: 12 }}>
              {part.questions.map((q) => (
                <ObjectiveQuestionCard
                  key={q.id}
                  question={q}
                  value={activeAttempt.listeningAnswers[q.id] || ''}
                  onChange={(val) => onUpdateMock(activeAttempt.id, {
                    listeningAnswers: { ...activeAttempt.listeningAnswers, [q.id]: val },
                  })}
                  disabled={false}
                  flagged={activeAttempt.flags.includes(q.id)}
                  onToggleFlag={toggleFlag}
                  reviewMode={false}
                />
              ))}
            </div>

            <div className="ie2-cdi-nav">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
                <button type="button" className="ie2-btn-ghost" onClick={() => setNavOpen((v) => !v)}>
                  {navOpen ? 'Hide' : 'Show'} Q1-40 Navigator
                </button>
                <span>Answered {Object.values(activeAttempt.listeningAnswers).filter(Boolean).length} / 40</span>
              </div>
              {navOpen && (
                <div className="ie2-nav-tiles">
                  {activeForm.listening.parts.flatMap((p, pi) =>
                    p.questions.map((q) => (
                      <button
                        key={q.id}
                        type="button"
                        className={`ie2-qtile${activeAttempt.listeningAnswers[q.id] ? ' is-answered' : ''}${activeAttempt.flags.includes(q.id) ? ' is-flagged' : ''}`}
                        onClick={() => {
                          setLPartIdx(pi)
                          window.setTimeout(() => document.getElementById(`q-${q.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 40)
                        }}
                      >
                        {q.num}
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )
      })()}

      {/* STAGE 2: READING (Split Screen, Highlighting, All 11 Types, 1-40 Nav) */}
      {activeAttempt.stage === 'reading' && (() => {
        const pass = activeForm.reading.passages[rPassageIdx]
        return (
          <div>
            <div className="ie2-filter-row">
              {activeForm.reading.passages.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`ie2-chip${idx === rPassageIdx ? ' is-active' : ''}`}
                  onClick={() => setRPassageIdx(idx)}
                >
                  {activeForm.track === 'gt' ? `Section ${idx + 1}` : `Passage ${idx + 1}`}: {p.title}
                </button>
              ))}
            </div>

            <div className="ie2-split-workspace">
              <div className="ie2-pane">
                <h2 style={{ margin: '0 0 8px' }}>{pass.title}</h2>
                {pass.subtitle && <p className="ie2-shared-note" style={{ marginBottom: 12 }}>{pass.subtitle}</p>}
                {pass.visual && <IeltsVisual visual={pass.visual} />}
                {pass.paragraphs.map((para) => {
                  const hls = (activeAttempt.highlights || []).filter(
                    (h) => h.passageId === pass.id && h.paragraphId === para.id
                  )
                  return (
                    <div key={para.id} className="ie2-passage-para">
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span className="ie2-para-id">{para.id}</span>
                        <button
                          type="button"
                          className="ie2-btn-ghost"
                          style={{ fontSize: 11 }}
                          onClick={() => handleSelectHighlight(pass.id, para.id)}
                        >
                          Highlight selection
                        </button>
                      </div>
                      {renderParagraphWithMarks(para.text, hls, '')}
                    </div>
                  )
                })}
              </div>

              <div className="ie2-pane" style={{ display: 'grid', gap: 12 }}>
                {pass.headingBank && (
                  <div className="ie2-ref-row" style={{ background: '#fafbfd' }}>
                    <strong>List of Headings</strong>
                    {pass.headingBank.map((h) => <p key={h.letter}><strong>{h.letter}.</strong> {h.text}</p>)}
                  </div>
                )}
                {pass.featureBank && (
                  <div className="ie2-ref-row" style={{ background: '#fafbfd' }}>
                    <strong>List of Features</strong>
                    {pass.featureBank.map((f) => <p key={f.letter}><strong>{f.letter}.</strong> {f.label}</p>)}
                  </div>
                )}
                {pass.endingsBank && (
                  <div className="ie2-ref-row" style={{ background: '#fafbfd' }}>
                    <strong>List of Sentence Endings</strong>
                    {pass.endingsBank.map((e) => <p key={e.letter}><strong>{e.letter}.</strong> {e.text}</p>)}
                  </div>
                )}
                {pass.wordBank && (
                  <div className="ie2-ref-row" style={{ background: '#fafbfd' }}>
                    <strong>Summary Word Bank</strong>
                    <div className="ie2-filter-row" style={{ marginTop: 6, marginBottom: 0 }}>
                      {pass.wordBank.map((w) => <span key={w.letter} className="ie2-chip"><strong>{w.letter}</strong> {w.word}</span>)}
                    </div>
                  </div>
                )}
                {pass.questions.map((q) => (
                  <ObjectiveQuestionCard
                    key={q.id}
                    question={q}
                    value={activeAttempt.readingAnswers[q.id] || ''}
                    onChange={(val) => onUpdateMock(activeAttempt.id, {
                      readingAnswers: { ...activeAttempt.readingAnswers, [q.id]: val },
                    })}
                    disabled={false}
                    flagged={activeAttempt.flags.includes(q.id)}
                    onToggleFlag={toggleFlag}
                    reviewMode={false}
                  />
                ))}
              </div>
            </div>

            <div className="ie2-cdi-nav">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
                <button type="button" className="ie2-btn-ghost" onClick={() => setNavOpen((v) => !v)}>
                  {navOpen ? 'Hide' : 'Show'} Q1-40 Navigator (Square = normal · Circle = flagged)
                </button>
                <span>Answered {Object.values(activeAttempt.readingAnswers).filter(Boolean).length} / 40</span>
              </div>
              {navOpen && (
                <div className="ie2-nav-tiles">
                  {activeForm.reading.passages.flatMap((p, pi) =>
                    p.questions.map((q) => (
                      <button
                        key={q.id}
                        type="button"
                        className={`ie2-qtile${activeAttempt.readingAnswers[q.id] ? ' is-answered' : ''}${activeAttempt.flags.includes(q.id) ? ' is-flagged' : ''}`}
                        onClick={() => {
                          setRPassageIdx(pi)
                          window.setTimeout(() => document.getElementById(`q-${q.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 40)
                        }}
                      >
                        {q.num}
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )
      })()}

      {/* STAGE 3: WRITING (Shared 60-Min Clock, Visuals, Spellcheck OFF) */}
      {activeAttempt.stage === 'writing' && (() => {
        const wTask = activeForm.writing.tasks[wTaskIdx]
        const text = activeAttempt.writingAnswers[wTask.id] || ''
        const words = countWords(text)
        return (
          <div>
            <div className="ie2-filter-row">
              {activeForm.writing.tasks.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  className={`ie2-chip${idx === wTaskIdx ? ' is-active' : ''}`}
                  onClick={() => setWTaskIdx(idx)}
                >
                  Task {idx + 1} ({countWords(activeAttempt.writingAnswers[t.id] || '')} / {t.minWords}+ words)
                </button>
              ))}
            </div>
            <div className="ie2-split-workspace">
              <div className="ie2-pane">
                <p className="ie2-check-label">{wTask.title} · {wTask.weightNote}</p>
                <p style={{ fontSize: 15, lineHeight: 1.75 }}>{wTask.prompt}</p>
                {wTask.visual && <IeltsVisual visual={wTask.visual} />}
              </div>
              <div className="ie2-pane">
                <p className="ie2-check-label">CD-IELTS Editor (Spellcheck disabled)</p>
                <textarea
                  className="ie2-editor"
                  style={{ minHeight: 360 }}
                  spellCheck={false}
                  autoCorrect="off"
                  autoCapitalize="off"
                  value={text}
                  onChange={(e) => onUpdateMock(activeAttempt.id, {
                    writingAnswers: { ...activeAttempt.writingAnswers, [wTask.id]: e.target.value },
                  })}
                  placeholder={`Write at least ${wTask.minWords} words...`}
                />
                <div className="ie2-word-strip">
                  <span>Word count: <strong>{words}</strong> (minimum {wTask.minWords})</span>
                  <span>Shared 60-minute clock across both tasks</span>
                </div>
              </div>
            </div>
          </div>
        )
      })()}

      {/* STAGE 4: SPEAKING (3-Part Examiner Audio + 3 Separate Persistent Recordings) */}
      {activeAttempt.stage === 'speaking' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <section className="ie2-card">
            <p className="ie2-check-label">Part 1 · Interview (4-5 minutes)</p>
            <ol className="ie2-bullets">
              {activeForm.speaking.part1.questions.map((q) => <li key={q}>{q}</li>)}
            </ol>
            <SpeakingSimPartRecorder
              label="Part 1"
              partKey="part1"
              audioSrc={activeForm.speaking.part1.audio}
              recUrl={spRecs.part1}
              onRecorded={(k, url) => setSpRecs((prev) => ({ ...prev, [k]: url }))}
            />
          </section>

          <section className="ie2-card">
            <p className="ie2-check-label">Part 2 · Individual Long Turn (1 min prep + 1-2 min monologue)</p>
            <p className="ie2-q-prompt">{activeForm.speaking.part2.topic}</p>
            <ul className="ie2-bullets">
              {activeForm.speaking.part2.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', margin: '10px 0' }}>
              <span className="ie2-clock">Prep 00:{String(spPrepLeft).padStart(2, '0')}</span>
              <button type="button" className="ie2-btn-secondary" onClick={() => setSpPrepOn((v) => !v)}>
                {spPrepOn ? 'Pause prep' : 'Start 1-min prep'}
              </button>
            </div>
            <textarea
              className="ie2-editor"
              style={{ minHeight: 84 }}
              value={activeAttempt.speakingNotes.part2 || ''}
              onChange={(e) => onUpdateMock(activeAttempt.id, {
                speakingNotes: { ...activeAttempt.speakingNotes, part2: e.target.value },
              })}
              placeholder="Cue-card keywords..."
            />
            <SpeakingSimPartRecorder
              label="Part 2"
              partKey="part2"
              audioSrc={activeForm.speaking.part2.audio}
              recUrl={spRecs.part2}
              onRecorded={(k, url) => setSpRecs((prev) => ({ ...prev, [k]: url }))}
            />
          </section>

          <section className="ie2-card">
            <p className="ie2-check-label">Part 3 · Abstract Two-Way Discussion (4-5 minutes)</p>
            <ol className="ie2-bullets">
              {activeForm.speaking.part3.questions.map((q) => <li key={q}>{q}</li>)}
            </ol>
            <SpeakingSimPartRecorder
              label="Part 3"
              partKey="part3"
              audioSrc={activeForm.speaking.part3.audio}
              recUrl={spRecs.part3}
              onRecorded={(k, url) => setSpRecs((prev) => ({ ...prev, [k]: url }))}
            />
          </section>
        </div>
      )}
    </div>
  )
}
