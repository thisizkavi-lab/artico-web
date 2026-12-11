/**
 * Unified Full-Exam-Caliber Practice Runner (Listening, Reading, Writing, Speaking).
 *
 * Supports ALL 6 official Listening question families, ALL 11 official Reading
 * question types, real text-selection Highlight & Notes, 5-8s Distractor Replay,
 * Evidence Auto-Scroll, full Band 6 vs Band 8 Writing models, and Speaking
 * multi-turn audio + live MediaRecorder playback.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { IeltsAudioPlayer } from '../ieltsAudioPlayer.jsx'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import {
  countWords,
  formatTimer,
  gradeObjectiveQuestions,
  isQuestionCorrect,
} from '../ieltsScoring.js'
import { computeClockSeconds, makeId } from '../ieltsStorage.js'

export function renderParagraphWithMarks(text, highlights = [], evidenceQuote = '') {
  // Build non-overlapping marked ranges (evidence takes priority over user highlight)
  const ranges = []
  if (evidenceQuote) {
    const idx = text.indexOf(evidenceQuote)
    if (idx !== -1) {
      ranges.push({ start: idx, end: idx + evidenceQuote.length, kind: 'evidence' })
    }
  }
  for (const hl of highlights) {
    if (!hl.text) continue
    const idx = text.indexOf(hl.text)
    if (idx !== -1) {
      const overlaps = ranges.some((r) => idx < r.end && idx + hl.text.length > r.start)
      if (!overlaps) {
        ranges.push({ start: idx, end: idx + hl.text.length, kind: 'hl', note: hl.note })
      }
    }
  }
  if (!ranges.length) return text
  ranges.sort((a, b) => a.start - b.start)
  const nodes = []
  let cursor = 0
  for (let i = 0; i < ranges.length; i++) {
    const r = ranges[i]
    if (r.start > cursor) nodes.push(<React.Fragment key={`t-${i}`}>{text.slice(cursor, r.start)}</React.Fragment>)
    nodes.push(
      <mark
        key={`m-${i}`}
        className={r.kind === 'evidence' ? 'ie2-evidence-mark' : 'ie2-hl-mark'}
        title={r.note || (r.kind === 'evidence' ? 'Exact passage evidence' : 'Your highlight')}
      >
        {text.slice(r.start, r.end)}
      </mark>
    )
    cursor = r.end
  }
  if (cursor < text.length) nodes.push(<React.Fragment key="tail">{text.slice(cursor)}</React.Fragment>)
  return nodes
}

export function ObjectiveQuestionCard({
  question,
  value,
  onChange,
  disabled,
  flagged,
  onToggleFlag,
  reviewMode,
  onInspectEvidence,
  onReplayDistractor,
}) {
  const isOk = reviewMode ? isQuestionCorrect(question, value) : null

  const renderControl = () => {
    if (question.kind === 'multi' && Array.isArray(question.options)) {
      const selected = String(value || '').split(',').filter(Boolean)
      const cap = question.selectCount || 2
      return (
        <div className="ie2-opt-list">
          {question.options.map((opt) => {
            const letter = opt.trim().slice(0, 1).toUpperCase()
            const isSel = selected.includes(letter)
            const expectedLetters = String(question.answer || '').split(',').map((s) => s.trim().toUpperCase())
            const isRightOpt = expectedLetters.includes(letter)
            const toggle = () => {
              if (disabled) return
              const next = isSel
                ? selected.filter((x) => x !== letter)
                : [...selected, letter].slice(-cap)
              onChange(next.sort().join(','))
            }
            return (
              <button
                key={opt}
                type="button"
                className={`ie2-opt${isSel ? ' is-selected' : ''}${reviewMode && isRightOpt ? ' is-correct' : ''}${reviewMode && isSel && !isRightOpt ? ' is-wrong' : ''}`}
                onClick={toggle}
                disabled={disabled}
              >
                <span>{opt}</span>
              </button>
            )
          })}
          <span className="ie2-shared-note">Select {cap} letters.</span>
        </div>
      )
    }

    if (
      ['tfng', 'ynng', 'mcq'].includes(question.kind) &&
      Array.isArray(question.options)
    ) {
      return (
        <div className="ie2-opt-list">
          {question.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`ie2-opt${value === opt ? ' is-selected' : ''}${reviewMode && opt === question.answer ? ' is-correct' : ''}${reviewMode && value === opt && opt !== question.answer ? ' is-wrong' : ''}`}
              onClick={() => !disabled && onChange(opt)}
              disabled={disabled}
            >
              <span>{opt}</span>
            </button>
          ))}
        </div>
      )
    }

    if (
      ['headings', 'matching', 'matching-info', 'matching-features', 'sentence-endings', 'wordbank', 'map'].includes(question.kind) &&
      Array.isArray(question.options)
    ) {
      return (
        <div className="ie2-filter-row" style={{ marginBottom: 0 }}>
          {question.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`ie2-chip${value === opt ? ' is-active' : ''}`}
              style={
                reviewMode
                  ? opt === question.answer
                    ? { borderColor: '#1f6645', background: '#eaf5ee', color: '#1f6645' }
                    : value === opt
                      ? { borderColor: '#b04340', background: '#fceeee', color: '#b04340' }
                      : undefined
                  : undefined
              }
              onClick={() => !disabled && onChange(opt)}
              disabled={disabled}
            >
              {opt}
            </button>
          ))}
        </div>
      )
    }

    // gap / table / flowchart / diagram / short
    return (
      <div>
        <input
          type="text"
          className="ie2-input"
          spellCheck={false}
          autoComplete="off"
          value={value || ''}
          disabled={disabled}
          placeholder={question.limitHint ? `Answer (${question.limitHint})` : 'Type your answer'}
          onChange={(e) => onChange(e.target.value)}
        />
        {question.limitHint && (
          <div className="ie2-shared-note" style={{ marginTop: 4 }}>{question.limitHint}</div>
        )}
      </div>
    )
  }

  return (
    <div id={`q-${question.id}`} className="ie2-card" style={{ padding: '14px 16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
        <p className="ie2-q-prompt" style={{ margin: 0, fontSize: 14.5 }}>
          <strong>{question.num}.</strong> {question.prompt}
        </p>
        {!reviewMode && onToggleFlag && (
          <button
            type="button"
            className="ie2-btn-secondary"
            style={{ padding: '4px 10px', fontSize: 11.5, flexShrink: 0 }}
            onClick={() => onToggleFlag(question.id)}
          >
            {flagged ? 'Flagged' : 'Review flag'}
          </button>
        )}
      </div>

      {renderControl()}

      {reviewMode && (
        <div className={`ie2-rationale ${isOk ? 'is-correct' : 'is-wrong'}`}>
          <div>
            <strong>{isOk ? 'Correct.' : `Correct answer: ${question.answer}.`}</strong> {question.why}
          </div>
          {question.paraphraseBridge && (
            <div style={{ marginTop: 5 }}><strong>Paraphrase bridge:</strong> {question.paraphraseBridge}</div>
          )}
          <div style={{ display: 'flex', gap: 12, marginTop: 6, flexWrap: 'wrap' }}>
            {onInspectEvidence && question.paragraph && (
              <button
                type="button"
                className="ie2-btn-ghost"
                style={{ paddingLeft: 0 }}
                onClick={() => onInspectEvidence(question)}
              >
                Show evidence in Paragraph {question.paragraph}
              </button>
            )}
            {onReplayDistractor && Array.isArray(question.replayRange) && (
              <button
                type="button"
                className="ie2-btn-ghost"
                style={{ paddingLeft: 0 }}
                onClick={() => onReplayDistractor(question)}
              >
                Replay distractor window ({Math.round(question.replayRange[0])}s-{Math.round(question.replayRange[1])}s)
              </button>
            )}
            {question.remedialUnit && (
              <a
                href={`#/application/tests/ielts/${question.remedialUnit.startsWith('l-') ? 'listening' : 'reading'}/study?unit=${question.remedialUnit}`}
                className="ie2-btn-ghost"
                style={{ paddingLeft: 0 }}
              >
                Study this pattern &rarr;
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function SpeakingPracticeWorkspace({ task, attempt, onUpdateAttempt, onFinishAttempt, onExit }) {
  const [prepLeft, setPrepLeft] = useState(60)
  const [prepRunning, setPrepRunning] = useState(false)
  const [recording, setRecording] = useState(false)
  const [recSec, setRecSec] = useState(0)
  const [recUrl, setRecUrl] = useState(null)
  const [micError, setMicError] = useState('')
  const mediaRef = useRef(null)
  const chunksRef = useRef([])
  const recTimerRef = useRef(null)

  useEffect(() => {
    if (!prepRunning) return
    const id = window.setInterval(() => {
      setPrepLeft((s) => (s <= 1 ? (setPrepRunning(false), 0) : s - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [prepRunning])

  useEffect(() => () => {
    if (recTimerRef.current) window.clearInterval(recTimerRef.current)
    if (recUrl) URL.revokeObjectURL(recUrl)
  }, [recUrl])

  const startRec = async () => {
    setMicError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream)
      chunksRef.current = []
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data) }
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        if (recUrl) URL.revokeObjectURL(recUrl)
        setRecUrl(URL.createObjectURL(blob))
      }
      mediaRef.current = mr
      mr.start()
      setRecSec(0)
      setRecording(true)
      recTimerRef.current = window.setInterval(() => setRecSec((s) => s + 1), 1000)
    } catch {
      setMicError('Microphone access is unavailable in this browser. You can still speak aloud with the timer and compare against the Band 8 model.')
    }
  }

  const stopRec = () => {
    if (recTimerRef.current) {
      window.clearInterval(recTimerRef.current)
      recTimerRef.current = null
    }
    setRecording(false)
    mediaRef.current?.stop()
  }

  const isDone = attempt.status === 'completed'
  const pacePct = Math.min(100, (recSec / 120) * 100)

  return (
    <div className="ie2-wrap">
      <div className="ie2-cdi-bar">
        <div>
          <strong>{task.title}</strong>
          <div className="ie2-shared-note">{task.partLabel} · No audio is uploaded; recordings stay on this device.</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="ie2-btn-secondary" onClick={onExit}>Back to Speaking Practice</button>
          {!isDone && (
            <button type="button" className="ie2-btn" onClick={() => onFinishAttempt({ completedSpeaking: true })}>
              Finish &amp; unlock Band 8 model
            </button>
          )}
        </div>
      </div>

      {task.examinerAudio && (
        <IeltsAudioPlayer
          src={task.examinerAudio}
          title="Examiner Questions Recording"
          accentNote="Listen and answer aloud at natural conversational pace"
        />
      )}

      {task.part === 2 && task.cueCard ? (
        <div className="ie2-card">
          <p className="ie2-check-label">Candidate Cue Card (1 min prep · 1-2 min talk)</p>
          <p className="ie2-q-prompt">{task.cueCard.topic}</p>
          <ul className="ie2-bullets">
            {task.cueCard.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', margin: '12px 0', flexWrap: 'wrap' }}>
            <span className="ie2-clock">Prep 00:{String(prepLeft).padStart(2, '0')}</span>
            <button type="button" className="ie2-btn-secondary" onClick={() => setPrepRunning((v) => !v)}>
              {prepRunning ? 'Pause prep' : 'Start 1-min prep'}
            </button>
            <button type="button" className="ie2-btn-ghost" onClick={() => { setPrepRunning(false); setPrepLeft(60) }}>Reset</button>
          </div>
          <textarea
            className="ie2-editor"
            style={{ minHeight: 110 }}
            value={attempt.answers.prepNotes || ''}
            onChange={(e) => onUpdateAttempt({ answers: { ...attempt.answers, prepNotes: e.target.value } })}
            placeholder="Write brief cue-card keywords during your 60-second preparation..."
          />
          {task.cueCard.roundingOff && (
            <div style={{ marginTop: 12 }}>
              <p className="ie2-check-label">Rounding-Off Examiner Follow-Ups (1-2 sentence replies)</p>
              <ul className="ie2-bullets">
                {task.cueCard.roundingOff.map((q) => <li key={q}>{q}</li>)}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="ie2-card">
          <p className="ie2-check-label">{task.part === 1 ? 'Part 1 Examiner Questions (20-30s per answer)' : 'Part 3 Analytical Follow-Up Questions (Societal Framing)'}</p>
          <div className="ie2-ref-list">
            {(task.questions || []).map((q, idx) => (
              <div key={q.id} className="ie2-ref-row">
                <strong>{idx + 1}. {q.prompt} {q.functionTag ? `(${q.functionTag})` : ''}</strong>
                {isDone && (
                  <div className="ie2-diff-grid" style={{ marginTop: 10 }}>
                    <div className="ie2-diff-col is-weak">
                      <h4>Band 6.0 Pitfall</h4>
                      <p style={{ margin: 0, fontSize: 13 }}>{q.band6Pitfall}</p>
                    </div>
                    <div className="ie2-diff-col is-strong">
                      <h4>Band 8.0+ Natural Reply</h4>
                      <p style={{ margin: 0, fontSize: 13 }}>{q.band8Model}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="ie2-card">
        <p className="ie2-check-label">Voice Recorder &amp; Pacing Monitor</p>
        <div className="ie2-recorder">
          {!recording ? (
            <button type="button" className="ie2-btn" onClick={startRec}>Start recording</button>
          ) : (
            <button type="button" className="ie2-btn" style={{ background: '#b04340', borderColor: '#b04340' }} onClick={stopRec}>
              Stop ({formatTimer(recSec)})
            </button>
          )}
          <span className="ie2-shared-note">
            {task.part === 2 ? 'Target window: 1:40 to 2:00 (green bar above 1:00)' : `Elapsed: ${formatTimer(recSec)}`}
          </span>
          {task.part === 2 && (
            <div className="ie2-pace-track">
              <div className={`ie2-pace-fill${recSec >= 60 ? ' is-zone' : ''}`} style={{ width: `${pacePct}%` }} />
            </div>
          )}
        </div>
        {micError && <p className="ie2-audio-error">{micError}</p>}
        {recUrl && (
          <div style={{ marginTop: 12 }}>
            <audio controls src={recUrl} style={{ width: '100%' }} />
          </div>
        )}
      </div>

      {isDone && task.part === 2 && task.cueCard && (
        <div className="ie2-card">
          <h2>Band 8.0+ Full-Length Spoken Model (~1:50)</h2>
          {task.modelAudio && (
            <IeltsAudioPlayer
              src={task.modelAudio}
              title="Band 8.0+ Model Monologue"
              accentNote="Natural pacing, clear timeline arc, and vivid specific detail"
            />
          )}
          <div className="ie2-diff-grid">
            <div className="ie2-diff-col is-weak">
              <h4>Typical Band 6.0 Stumble</h4>
              <p style={{ fontSize: 13.5 }}>{task.cueCard.band6Contrast}</p>
            </div>
            <div className="ie2-diff-col is-strong">
              <h4>Band 8.0+ Model Transcript</h4>
              <p style={{ fontSize: 13.5, whiteSpace: 'pre-line' }}>{task.cueCard.modelTranscript}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function PracticeRunner({
  skill,
  skillTitle,
  skillSubtitle,
  tasks,
  track,
  route,
  store,
  studyHref,
  onStartAttempt,
  onUpdateAttempt,
  onFinishAttempt,
}) {
  const visibleTasks = useMemo(
    () => tasks.filter((t) => t.track === 'shared' || t.track === track),
    [tasks, track]
  )

  const [partFilter, setPartFilter] = useState(route.part || 'all')
  const [setupTimed, setSetupTimed] = useState(true)
  const [nowMs, setNowMs] = useState(Date.now())
  const [focusPara, setFocusPara] = useState(null)
  const [focusQuote, setFocusQuote] = useState('')
  const [replayWin, setReplayWin] = useState(null)
  const [hlNoteDraft, setHlNoteDraft] = useState('')

  const activeTask = route.task ? visibleTasks.find((t) => t.id === route.task) || tasks.find((t) => t.id === route.task) : null
  const activeAttempt = route.attempt
    ? store.practiceAttempts.find((a) => a.id === route.attempt)
    : null

  useEffect(() => {
    if (!activeAttempt || activeAttempt.status !== 'active' || activeAttempt.pausedAt) return
    const id = window.setInterval(() => setNowMs(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [activeAttempt?.id, activeAttempt?.status, activeAttempt?.pausedAt])

  // Auto-submit if timed deadline passes
  useEffect(() => {
    if (!activeAttempt || !activeTask) return
    if (activeAttempt.status === 'active' && activeAttempt.deadline && !activeAttempt.pausedAt && nowMs >= activeAttempt.deadline) {
      const summary = activeTask.questions
        ? gradeObjectiveQuestions(activeTask.questions, activeAttempt.answers)
        : { wordCount: countWords(activeAttempt.answers.essay || '') }
      onFinishAttempt(activeAttempt.id, summary)
    }
  }, [nowMs, activeAttempt, activeTask, onFinishAttempt])

  // DIRECTORY VIEW
  if (!activeTask) {
    const parts = Array.from(new Set(visibleTasks.map((t) => t.part))).sort((a, b) => a - b)
    const filtered = partFilter === 'all' ? visibleTasks : visibleTasks.filter((t) => t.part === Number(partFilter))
    const partNoun = skill === 'writing' ? 'Task' : skill === 'reading' ? (track === 'gt' ? 'Section' : 'Passage') : 'Part'

    return (
      <div className="ie2-wrap">
        <header className="ie2-skill-head">
          <div>
            <h1>{skillTitle}</h1>
            <p>{skillSubtitle}</p>
          </div>
          <div className="ie2-mode-tabs">
            <a href={studyHref}>Study</a>
            <a href={`#/application/tests/ielts/${skill}/practice?track=${track}`} className="is-active" aria-current="page">
              Practice
            </a>
          </div>
        </header>

        <div className="ie2-filter-row" role="group" aria-label="Filter by part">
          <button type="button" className={`ie2-chip${partFilter === 'all' ? ' is-active' : ''}`} onClick={() => setPartFilter('all')}>
            All ({visibleTasks.length})
          </button>
          {parts.map((p) => (
            <button
              key={p}
              type="button"
              className={`ie2-chip${Number(partFilter) === p ? ' is-active' : ''}`}
              onClick={() => setPartFilter(p)}
            >
              {partNoun} {p}
            </button>
          ))}
        </div>

        <div className="ie2-task-list">
          {filtered.map((task) => {
            const latest = [...store.practiceAttempts].reverse().find((a) => a.taskId === task.id)
            const targetHref = latest && latest.status === 'active'
              ? `#/application/tests/ielts/${skill}/practice?task=${task.id}&attempt=${latest.id}&track=${track}`
              : `#/application/tests/ielts/${skill}/practice?task=${task.id}&track=${track}`
            return (
              <a key={task.id} href={targetHref} className="ie2-task-row">
                <div>
                  <strong>{task.title}</strong>
                  <div className="ie2-task-meta">
                    <span>{task.partLabel || task.archetype}</span>
                    {Array.isArray(task.questionTypes) && <span>{task.questionTypes.join(' · ')}</span>}
                    {task.questions && <span>{task.questions.length} questions</span>}
                    {task.minWords && <span>Minimum {task.minWords} words</span>}
                    <span>{task.minutes} min</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {latest && (
                    <span className={`ie2-status-pill ${latest.status === 'completed' ? 'is-done' : 'is-active'}`}>
                      {latest.status === 'completed'
                        ? latest.scoreSummary?.total
                          ? `${latest.scoreSummary.correctCount}/${latest.scoreSummary.total}`
                          : 'Completed'
                        : 'Resume'}
                    </span>
                  )}
                  <span className="ie2-btn-ghost">{latest?.status === 'active' ? 'Resume' : 'Open'} &rarr;</span>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    )
  }

  // TASK SETUP SCREEN (before attempt starts)
  if (!activeAttempt) {
    const previousRuns = [...store.practiceAttempts].reverse().filter((a) => a.taskId === activeTask.id)
    const handleLaunch = () => {
      const id = makeId('pr')
      const now = Date.now()
      const durationSec = setupTimed ? activeTask.minutes * 60 : 0
      onStartAttempt({
        id,
        taskId: activeTask.id,
        skill: activeTask.skill,
        title: activeTask.title,
        track: activeTask.track,
        timed: setupTimed,
        status: 'active',
        startedAt: now,
        completedAt: null,
        durationSec,
        deadline: durationSec ? now + durationSec * 1000 : null,
        pausedAt: null,
        pausedTotal: 0,
        answers: {},
        flags: [],
        highlights: [],
        reflection: '',
        scoreSummary: null,
      })
      window.location.hash = `#/application/tests/ielts/${skill}/practice?task=${activeTask.id}&attempt=${id}&track=${track}`
    }

    return (
      <div className="ie2-wrap-narrow">
        <div className="ie2-card">
          <p className="ie2-check-label">{activeTask.partLabel || activeTask.archetype}</p>
          <h1 style={{ margin: '0 0 8px', fontSize: 26 }}>{activeTask.title}</h1>
          <p className="ie2-article-lead" style={{ marginBottom: 16 }}>
            {activeTask.instructions || activeTask.subtitle || activeTask.prompt}
          </p>
          <div className="ie2-task-meta" style={{ marginBottom: 18 }}>
            <span>Recommended time: {activeTask.minutes} min</span>
            {activeTask.questions && <span>{activeTask.questions.length} exam-caliber questions</span>}
            {activeTask.minWords && <span>Target: at least {activeTask.minWords} words</span>}
            <span>No teaching hints until submission</span>
          </div>

          <div className="ie2-filter-row" style={{ marginBottom: 18 }}>
            <button type="button" className={`ie2-chip${setupTimed ? ' is-active' : ''}`} onClick={() => setSetupTimed(true)}>
              Exam Timed ({activeTask.minutes} min)
            </button>
            <button type="button" className={`ie2-chip${!setupTimed ? ' is-active' : ''}`} onClick={() => setSetupTimed(false)}>
              Untimed Focus Mode
            </button>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="ie2-btn" onClick={handleLaunch}>Start practice</button>
            <a href={`#/application/tests/ielts/${skill}/practice?track=${track}`} className="ie2-btn-secondary">
              Back to {skillTitle} Practice
            </a>
          </div>
        </div>

        {previousRuns.length > 0 && (
          <div className="ie2-card">
            <h2 style={{ margin: '0 0 10px', fontSize: 16 }}>Previous attempts on this task</h2>
            <div className="ie2-task-list">
              {previousRuns.map((run) => (
                <a
                  key={run.id}
                  href={`#/application/tests/ielts/${skill}/practice?task=${activeTask.id}&attempt=${run.id}&track=${track}`}
                  className="ie2-task-row"
                >
                  <div>
                    <strong>{run.status === 'completed' ? 'Completed run' : 'Paused attempt'}</strong>
                    <div className="ie2-task-meta">
                      <span>{run.timed ? 'Timed' : 'Untimed'}</span>
                      {run.scoreSummary?.total && <span>Score: {run.scoreSummary.correctCount}/{run.scoreSummary.total}</span>}
                    </div>
                  </div>
                  <span className="ie2-btn-ghost">{run.status === 'completed' ? 'Review' : 'Resume'} &rarr;</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  // SPEAKING PRACTICE WORKSPACE
  if (skill === 'speaking') {
    return (
      <SpeakingPracticeWorkspace
        task={activeTask}
        attempt={activeAttempt}
        onUpdateAttempt={(patch) => onUpdateAttempt(activeAttempt.id, patch)}
        onFinishAttempt={(summary) => onFinishAttempt(activeAttempt.id, summary)}
        onExit={() => { window.location.hash = `#/application/tests/ielts/speaking/practice?track=${track}` }}
      />
    )
  }

  const isCompleted = activeAttempt.status === 'completed'
  const clockSec = computeClockSeconds(activeAttempt, nowMs)
  const isClockWarn = activeAttempt.timed && !isCompleted && clockSec <= 300

  const togglePause = () => {
    if (isCompleted) return
    const now = Date.now()
    if (activeAttempt.pausedAt) {
      const delta = Math.max(0, now - activeAttempt.pausedAt)
      onUpdateAttempt(activeAttempt.id, {
        pausedAt: null,
        pausedTotal: (activeAttempt.pausedTotal || 0) + delta,
        deadline: activeAttempt.deadline ? activeAttempt.deadline + delta : null,
      })
    } else {
      onUpdateAttempt(activeAttempt.id, { pausedAt: now })
    }
  }

  const handleToggleFlag = (qid) => {
    const has = activeAttempt.flags.includes(qid)
    const flags = has ? activeAttempt.flags.filter((f) => f !== qid) : [...activeAttempt.flags, qid]
    onUpdateAttempt(activeAttempt.id, { flags })
  }

  const handleHighlightSelection = (paragraphId) => {
    const sel = window.getSelection?.()?.toString().trim()
    if (!sel || sel.length < 3 || sel.length > 350) return
    const next = [
      ...(activeAttempt.highlights || []),
      { id: makeId('hl'), passageId: activeTask.id, paragraphId, text: sel, note: hlNoteDraft.trim() },
    ]
    onUpdateAttempt(activeAttempt.id, { highlights: next })
    setHlNoteDraft('')
    window.getSelection?.()?.removeAllRanges()
  }

  const handleSubmit = () => {
    if (skill === 'writing') {
      onFinishAttempt(activeAttempt.id, { wordCount: countWords(activeAttempt.answers.essay || '') })
    } else {
      const graded = gradeObjectiveQuestions(activeTask.questions || [], activeAttempt.answers)
      onFinishAttempt(activeAttempt.id, {
        correctCount: graded.correctCount,
        total: graded.total,
        accuracyPct: graded.accuracyPct,
        traps: graded.traps,
      })
    }
  }

  // WRITING PRACTICE WORKSPACE
  if (skill === 'writing') {
    const essay = activeAttempt.answers.essay || ''
    const words = countWords(essay)
    return (
      <div className="ie2-cdi-shell">
        <div className="ie2-cdi-bar">
          <div>
            <strong>{activeTask.title}</strong>
            <div className="ie2-shared-note">{activeTask.archetype} · Minimum {activeTask.minWords} words · Spellcheck disabled</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className={`ie2-clock${isClockWarn ? ' is-warn' : ''}`}>{formatTimer(clockSec)}</span>
            {!isCompleted && (
              <>
                <button type="button" className="ie2-btn-secondary" onClick={togglePause}>
                  {activeAttempt.pausedAt ? 'Resume' : 'Pause'}
                </button>
                <button type="button" className="ie2-btn" onClick={handleSubmit}>Finish &amp; unlock Band 8 model</button>
              </>
            )}
            <a href={`#/application/tests/ielts/writing/practice?track=${track}`} className="ie2-btn-secondary">
              Save &amp; leave
            </a>
          </div>
        </div>

        <div className="ie2-split-workspace">
          <div className="ie2-pane">
            <p className="ie2-check-label">Exam Prompt</p>
            <p style={{ fontSize: 15, lineHeight: 1.75 }}>{activeTask.prompt}</p>
            {activeTask.visual && <IeltsVisual visual={activeTask.visual} />}
            {Array.isArray(activeTask.checklist || activeTask.planningChecklist) && (
              <div style={{ marginTop: 16 }}>
                <p className="ie2-check-label">Official Criteria Targets</p>
                <ul className="ie2-bullets">
                  {(activeTask.checklist || activeTask.planningChecklist).map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            )}
          </div>

          <div className="ie2-pane">
            <p className="ie2-check-label">Your Response (Saved automatically on this device)</p>
            <textarea
              className="ie2-editor"
              style={{ minHeight: 340 }}
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              disabled={isCompleted || Boolean(activeAttempt.pausedAt)}
              value={essay}
              onChange={(e) => onUpdateAttempt(activeAttempt.id, { answers: { ...activeAttempt.answers, essay: e.target.value } })}
              placeholder={`Write at least ${activeTask.minWords} words...`}
            />
            <div className="ie2-word-strip">
              <span>
                Words: <strong style={{ color: words >= activeTask.minWords ? '#1f6645' : '#182230' }}>{words}</strong> / {activeTask.minWords}+
              </span>
              <span>No teaching hints during timed writing</span>
            </div>
          </div>
        </div>

        {isCompleted && activeTask.band8Model && (
          <div className="ie2-card" style={{ marginTop: 18 }}>
            <h2>Band 8.0+ Annotated Model ({activeTask.band8Model.wordCount} words) &amp; Band 6 Pitfall</h2>
            {activeTask.band6Pitfall && (
              <div className="ie2-diff-col is-weak" style={{ marginBottom: 16 }}>
                <h4>{activeTask.band6Pitfall.label}</h4>
                <p style={{ fontSize: 13.8 }}>{activeTask.band6Pitfall.excerpt}</p>
                <p style={{ margin: '6px 0 0', fontSize: 13 }}><strong>Why it stalls at Band 6.0:</strong> {activeTask.band6Pitfall.whyBand6}</p>
              </div>
            )}
            <div className="ie2-ref-list">
              {activeTask.band8Model.paragraphs.map((p, idx) => (
                <div key={idx} className="ie2-ref-row" style={{ borderLeft: '3px solid #1f6645' }}>
                  <strong>{p.role || p.label}</strong>
                  <p style={{ color: '#182230', marginBottom: 6 }}>{p.text}</p>
                  {(p.note || p.examinerNote) && (
                    <p className="ie2-shared-note"><strong>Examiner note:</strong> {p.note || p.examinerNote}</p>
                  )}
                </div>
              ))}
            </div>
            {Array.isArray(activeTask.selfAudit) && activeTask.selfAudit.length > 0 && (
              <div className="ie2-method-box" style={{ marginTop: 14, marginBottom: 0 }}>
                <h3>Four-Criterion Self-Audit</h3>
                <ul className="ie2-bullets" style={{ margin: 0 }}>
                  {activeTask.selfAudit.map((item) => (
                    <li key={item.criterion}><strong>{item.criterion}:</strong> {item.check}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }

  // READING & LISTENING OBJECTIVE PRACTICE WORKSPACE
  const graded = isCompleted
    ? gradeObjectiveQuestions(activeTask.questions || [], activeAttempt.answers)
    : null

  return (
    <div className="ie2-cdi-shell">
      <div className="ie2-cdi-bar">
        <div>
          <strong>{activeTask.title}</strong>
          <div className="ie2-shared-note">
            {activeTask.partLabel} · {(activeTask.questions || []).length} questions · No teaching hints before submission
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className={`ie2-clock${isClockWarn ? ' is-warn' : ''}`}>{formatTimer(clockSec)}</span>
          {!isCompleted && (
            <>
              <button type="button" className="ie2-btn-secondary" onClick={togglePause}>
                {activeAttempt.pausedAt ? 'Resume' : 'Pause'}
              </button>
              <button type="button" className="ie2-btn" onClick={handleSubmit}>Finish &amp; mark</button>
            </>
          )}
          <a href={`#/application/tests/ielts/${skill}/practice?track=${track}`} className="ie2-btn-secondary">
            Save &amp; leave
          </a>
        </div>
      </div>

      {graded && (
        <div className="ie2-card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ margin: '0 0 4px' }}>Score: {graded.correctCount} / {graded.total} ({graded.accuracyPct}%)</h2>
              <p className="ie2-shared-note" style={{ margin: 0 }}>
                Review every item below. Click evidence or distractor replay buttons to inspect exact traps.
              </p>
            </div>
            <a href={`#/application/tests/ielts/${skill}/practice?track=${track}`} className="ie2-btn-secondary">
              Try another drill
            </a>
          </div>
          {graded.traps.length > 0 && (
            <div className="ie2-filter-row" style={{ marginTop: 12, marginBottom: 0 }}>
              {graded.traps.map((t) => (
                <a
                  key={t.trapType}
                  href={`#/application/tests/ielts/${t.skill}/study?unit=${t.studyUnit}`}
                  className="ie2-top-link"
                >
                  Missed {t.count}x: {t.label} &rarr; Study
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {skill === 'listening' ? (
        <div className="ie2-wrap-narrow" style={{ padding: 0 }}>
          {activeTask.audio && (
            <IeltsAudioPlayer
              src={activeTask.audio}
              title={activeTask.title}
              accentNote={activeTask.accentLabel || 'Multi-accent training audio (replay allowed in focused practice)'}
              replayWindow={replayWin}
            />
          )}
          {activeTask.visual && <IeltsVisual visual={activeTask.visual} />}
          <p className="ie2-shared-note" style={{ marginBottom: 12 }}>{activeTask.instructions}</p>

          <div style={{ display: 'grid', gap: 12 }}>
            {(activeTask.questions || []).map((q) => (
              <ObjectiveQuestionCard
                key={q.id}
                question={q}
                value={activeAttempt.answers[q.id] || ''}
                onChange={(val) => onUpdateAttempt(activeAttempt.id, { answers: { ...activeAttempt.answers, [q.id]: val } })}
                disabled={isCompleted || Boolean(activeAttempt.pausedAt)}
                flagged={activeAttempt.flags.includes(q.id)}
                onToggleFlag={handleToggleFlag}
                reviewMode={isCompleted}
                onReplayDistractor={(item) => setReplayWin({ start: item.replayRange[0], end: item.replayRange[1], nonce: Date.now() })}
              />
            ))}
          </div>

          {isCompleted && Array.isArray(activeTask.transcript) && (
            <div className="ie2-card" style={{ marginTop: 18 }}>
              <h2 style={{ margin: '0 0 10px' }}>Full Annotated Transcript</h2>
              <div className="ie2-transcript" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
                {activeTask.transcript.map((line) => (
                  <div key={line.id} className="ie2-tline">
                    <span className="ie2-tspeaker">{line.speaker}</span>
                    <div className="ie2-ttext">{line.text}</div>
                    {typeof line.start === 'number' && (
                      <button
                        type="button"
                        className="ie2-btn-ghost"
                        onClick={() => setReplayWin({ start: Math.max(0, line.start - 0.3), end: line.end + 0.4, nonce: Date.now() })}
                      >
                        Replay
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="ie2-split-workspace">
          <div className="ie2-pane">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
              <span className="ie2-check-label" style={{ margin: 0 }}>{activeTask.wordCountNote || 'Reading Passage'}</span>
              <span className="ie2-shared-note">Select any words, then click Highlight on a paragraph</span>
            </div>
            <h2 style={{ margin: '0 0 6px', fontSize: 20 }}>{activeTask.title}</h2>
            {activeTask.subtitle && <p className="ie2-shared-note" style={{ margin: '0 0 14px' }}>{activeTask.subtitle}</p>}
            {activeTask.visual && <IeltsVisual visual={activeTask.visual} />}
            {(activeTask.passage || []).map((para) => {
              const paraHls = (activeAttempt.highlights || []).filter((h) => h.paragraphId === para.id)
              return (
                <div
                  key={para.id}
                  id={`para-${para.id}`}
                  className={`ie2-passage-para${focusPara === para.id ? ' is-evidence-focus' : ''}`}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span className="ie2-para-id">
                      {para.id}{para.heading ? ` · ${para.heading}` : ''}
                    </span>
                    <button
                      type="button"
                      className="ie2-btn-ghost"
                      style={{ fontSize: 11 }}
                      onClick={() => handleHighlightSelection(para.id)}
                    >
                      Highlight selection
                    </button>
                  </div>
                  {renderParagraphWithMarks(
                    para.text,
                    paraHls,
                    focusPara === para.id ? focusQuote : ''
                  )}
                </div>
              )
            })}
          </div>

          <div className="ie2-pane">
            {Array.isArray(activeTask.headingBank) && activeTask.headingBank.length > 0 && (
              <div className="ie2-ref-row" style={{ marginBottom: 12, background: '#fafbfd' }}>
                <strong>List of Headings</strong>
                {activeTask.headingBank.map((h) => (
                  <p key={h.letter}><strong>{h.letter}.</strong> {h.text}</p>
                ))}
              </div>
            )}
            {Array.isArray(activeTask.featureBank) && activeTask.featureBank.length > 0 && (
              <div className="ie2-ref-row" style={{ marginBottom: 12, background: '#fafbfd' }}>
                <strong>List of Features / Researchers</strong>
                {activeTask.featureBank.map((f) => (
                  <p key={f.letter}><strong>{f.letter}.</strong> {f.label}</p>
                ))}
              </div>
            )}
            {Array.isArray(activeTask.endingsBank) && activeTask.endingsBank.length > 0 && (
              <div className="ie2-ref-row" style={{ marginBottom: 12, background: '#fafbfd' }}>
                <strong>List of Sentence Endings</strong>
                {activeTask.endingsBank.map((e) => (
                  <p key={e.letter}><strong>{e.letter}.</strong> {e.text}</p>
                ))}
              </div>
            )}
            {Array.isArray(activeTask.wordBank) && activeTask.wordBank.length > 0 && (
              <div className="ie2-ref-row" style={{ marginBottom: 12, background: '#fafbfd' }}>
                <strong>Summary Word Bank</strong>
                <div className="ie2-filter-row" style={{ marginTop: 6, marginBottom: 0 }}>
                  {activeTask.wordBank.map((w) => (
                    <span key={w.letter} className="ie2-chip"><strong>{w.letter}</strong> {w.word}</span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gap: 12 }}>
              {(activeTask.questions || []).map((q) => (
                <ObjectiveQuestionCard
                  key={q.id}
                  question={q}
                  value={activeAttempt.answers[q.id] || ''}
                  onChange={(val) => onUpdateAttempt(activeAttempt.id, { answers: { ...activeAttempt.answers, [q.id]: val } })}
                  disabled={isCompleted || Boolean(activeAttempt.pausedAt)}
                  flagged={activeAttempt.flags.includes(q.id)}
                  onToggleFlag={handleToggleFlag}
                  reviewMode={isCompleted}
                  onInspectEvidence={(item) => {
                    setFocusPara(item.paragraph)
                    setFocusQuote(item.evidenceQuote || '')
                    document.getElementById(`para-${item.paragraph}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Collapsible Bottom Question Strip */}
      <div className="ie2-cdi-nav">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
          <span>Square = normal · Circle = flagged for review</span>
          <span>
            Answered {(activeTask.questions || []).filter((q) => Boolean(activeAttempt.answers[q.id])).length} / {(activeTask.questions || []).length}
          </span>
        </div>
        <div className="ie2-nav-tiles">
          {(activeTask.questions || []).map((q) => {
            const answered = Boolean(activeAttempt.answers[q.id])
            const flagged = activeAttempt.flags.includes(q.id)
            return (
              <button
                key={q.id}
                type="button"
                className={`ie2-qtile${answered ? ' is-answered' : ''}${flagged ? ' is-flagged' : ''}`}
                onClick={() => document.getElementById(`q-${q.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
              >
                {q.num}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
