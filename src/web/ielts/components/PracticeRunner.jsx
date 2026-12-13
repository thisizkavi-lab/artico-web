/**
 * Unified Practice Runner for Artico IELTS Visual Direction.
 *
 * Keeps the same serene 2-column workspace (264px white left rail with Study/Practice
 * toggle + Part/Passage/Task set tree with cobalt active dot) across Listening,
 * Reading, Writing, and Speaking:
 * - Listening Attempt (Artboard 06): waveform player, grouped form & radio cards,
 *   circular 1-10 navigator, and Check answers bar.
 * - Listening Review (Artboard 05): compact correct rows + expanded missed rows
 *   with exact transcript clip and 1-click "Hear it · 0:21" timestamp replay.
 * - Writing Practice (Artboard 02): Newsreader prompt heading with highlighted
 *   instruction clauses, 3-column inline planning strip, Newsreader essay editor
 *   with integrated word bar & tabular timer, and post-submit Band 8 model.
 * - Reading & Speaking Practice: consistent editorial typography, persistent left
 *   rail, text highlighting, evidence jump, and live voice recording.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { IeltsAudioPlayer } from '../ieltsAudioPlayer.jsx'
import { formatAudioTime } from '../ieltsAudio.js'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import {
  countWords,
  formatTimer,
  gradeObjectiveQuestions,
  isQuestionCorrect,
} from '../ieltsScoring.js'
import { computeClockSeconds, makeId } from '../ieltsStorage.js'

export function renderParagraphWithMarks(text, highlights = [], evidenceQuote = '') {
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
          <span className="vd-k">Select {cap} letters.</span>
        </div>
      )
    }

    if (['tfng', 'ynng', 'mcq'].includes(question.kind) && Array.isArray(question.options)) {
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
                    ? { borderColor: '#246B4B', background: '#EAF5EE', color: '#246B4B' }
                    : value === opt
                      ? { borderColor: '#B04743', background: '#FCEEEE', color: '#B04743' }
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
          <div className="vd-k" style={{ marginTop: 4 }}>{question.limitHint}</div>
        )}
      </div>
    )
  }

  return (
    <div id={`q-${question.id}`} className="vd-cd" style={{ padding: '18px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
        <p className="ie2-q-prompt" style={{ margin: 0, fontSize: 15.5, fontWeight: 500, color: '#182230' }}>
          <strong style={{ color: '#285BC0', marginRight: 6 }}>{question.num}.</strong>
          {question.prompt}
        </p>
        {!reviewMode && onToggleFlag && (
          <button
            type="button"
            className="ie2-btn-secondary"
            style={{ padding: '4px 10px', fontSize: 12, flexShrink: 0 }}
            onClick={() => onToggleFlag(question.id)}
          >
            {flagged ? 'Flagged' : 'Flag'}
          </button>
        )}
      </div>

      {renderControl()}

      {reviewMode && (
        <div className={`ie2-rationale ${isOk ? 'is-correct' : 'is-wrong'}`}>
          <div>
            <strong>{isOk ? 'Correct.' : `Answer: ${question.answer}.`}</strong> {question.why}
          </div>
          {question.paraphraseBridge && (
            <div style={{ marginTop: 5 }}><strong>Paraphrase:</strong> {question.paraphraseBridge}</div>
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
                Hear it · {formatAudioTime(question.replayRange[0])}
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

function getPracticeGroupInfo(task, skill, track) {
  if (skill === 'listening') {
    const num = Number(task.partNumber || String(task.part || '').replace(/\D+/g, '') || 1)
    return { key: `p-${num}`, order: num, label: `Part ${num}` }
  }
  if (skill === 'reading') {
    const num = Number(task.part || 1)
    return { key: `r-${num}`, order: num, label: `${track === 'gt' ? 'Section' : 'Passage'} ${num}` }
  }
  if (skill === 'writing') {
    const num = Number(task.part || 2)
    return { key: `w-${num}`, order: num, label: `Task ${num}` }
  }
  const num = Number(task.part || 1)
  return { key: `s-${num}`, order: num, label: `Part ${num}` }
}

function shortTaskTitle(title, maxLen = 30) {
  const clean = String(title || '').replace(/^Formal (Complaint|Request): /i, '').replace(/^Semi-Formal [^:]+: /i, '').replace(/^Informal [^:]+: /i, '')
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1).trim()}…` : clean
}

function renderWritingPromptHighlighted(promptText) {
  const text = String(promptText || '')
  const patterns = [
    { re: /(Discuss both views?)/i, num: 1 },
    { re: /(give your (?:own )?opinion)/i, num: 2 },
    { re: /(To what extent do you agree or disagree\??)/i, num: 1 },
    { re: /(Do the advantages of [^?.]+ outweigh the disadvantages\??)/i, num: 1 },
    { re: /(What are the (?:main )?(?:causes|reasons|problems)[^?.]*\??)/i, num: 1 },
    { re: /(What (?:measures|solutions|steps)[^?.]*\??)/i, num: 2 },
    { re: /(Summarise the information by selecting and reporting the main features)/i, num: 1 },
    { re: /(make comparisons where relevant)/i, num: 2 },
  ]
  const hits = []
  for (const p of patterns) {
    const m = p.re.exec(text)
    if (m && !hits.some((h) => m.index < h.end && m.index + m[0].length > h.start)) {
      hits.push({ start: m.index, end: m.index + m[0].length, num: p.num })
    }
  }
  if (!hits.length) return text
  hits.sort((a, b) => a.start - b.start)
  const nodes = []
  let cursor = 0
  hits.forEach((h, i) => {
    if (h.start > cursor) nodes.push(<React.Fragment key={`t-${i}`}>{text.slice(cursor, h.start)}</React.Fragment>)
    nodes.push(
      <React.Fragment key={`h-${i}`}>
        <span className="vd-pr-hi">{text.slice(h.start, h.end)}</span>
        <sup className="vd-sup">{h.num}</sup>
      </React.Fragment>
    )
    cursor = h.end
  })
  if (cursor < text.length) nodes.push(<React.Fragment key="tail">{text.slice(cursor)}</React.Fragment>)
  return nodes
}

function getWritingPlanSlots(task) {
  const arch = String(task.archetype || '').toLowerCase()
  if (task.part === 1 && task.track === 'gt') {
    return [
      { key: 'plan1', num: '1', label: 'Purpose & opening', placeholder: 'Why you are writing (tone & context)' },
      { key: 'plan2', num: '2', label: 'Key details', placeholder: 'Cover all three bullet points clearly' },
      { key: 'plan3', num: '3', label: 'Requested action', placeholder: 'Next step and appropriate sign-off' },
    ]
  }
  if (task.part === 1) {
    return [
      { key: 'plan1', num: '1', label: 'Overall trend', placeholder: 'Main shift or highest vs. lowest pattern' },
      { key: 'plan2', num: '2', label: 'Body 1 grouping', placeholder: 'First logical group of key figures' },
      { key: 'plan3', num: '2', label: 'Body 2 comparison', placeholder: 'Contrasting group or notable exception' },
    ]
  }
  if (arch.includes('discuss')) {
    return [
      { key: 'plan1', num: '1', label: 'First view', placeholder: 'Main reason supporting the first side' },
      { key: 'plan2', num: '1', label: 'Second view', placeholder: 'Main reason supporting the other side' },
      { key: 'plan3', num: '2', label: 'Your opinion', placeholder: 'Your clear position throughout the essay' },
    ]
  }
  if (arch.includes('problem')) {
    return [
      { key: 'plan1', num: '1', label: 'Core cause', placeholder: 'Root reason behind the problem' },
      { key: 'plan2', num: '2', label: 'Primary solution', placeholder: 'Practical action + who acts' },
      { key: 'plan3', num: '2', label: 'Second solution', placeholder: 'Supporting measure + expected effect' },
    ]
  }
  if (arch.includes('advantage')) {
    return [
      { key: 'plan1', num: '1', label: 'Main advantage', placeholder: 'Strongest benefit + concrete example' },
      { key: 'plan2', num: '1', label: 'Main disadvantage', placeholder: 'Key drawback or unintended risk' },
      { key: 'plan3', num: '2', label: 'Overall balance', placeholder: 'Which side outweighs and why' },
    ]
  }
  return [
    { key: 'plan1', num: '1', label: 'Your position', placeholder: 'Clear stance you will hold to the end' },
    { key: 'plan2', num: '1', label: 'Supporting reason', placeholder: 'Core argument + concrete example' },
    { key: 'plan3', num: '2', label: 'Counter & nuance', placeholder: 'Acknowledge the other side briefly' },
  ]
}

function cleanFormLabel(promptText) {
  return String(promptText || '')
    .replace(/:\s*_{3,}\s*$/, '')
    .replace(/\s+_{3,}\s*$/, '')
    .replace(/_{3,}/g, '___')
    .trim()
}

function highlightEvidenceText(lineText, answer, tags = []) {
  const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '')
  const ansNorm = norm(answer)
  const confirmedTags = (tags || []).filter((t) => t.type === 'confirmed' && t.phrase)

  // Prefer the exact answer string, then the confirmed tag whose phrase or note best matches this question's answer
  const rankedTags = [...confirmedTags].sort((a, b) => {
    const score = (t) => {
      if (!ansNorm) return 0
      const pNorm = norm(t.phrase)
      const nNorm = norm(t.note)
      if (pNorm === ansNorm) return 4
      if (nNorm.includes(ansNorm)) return 3
      if (pNorm.includes(ansNorm) || ansNorm.includes(pNorm)) return 2
      return 0
    }
    return score(b) - score(a)
  })

  const candidates = []
  if (answer) candidates.push(String(answer))
  for (const t of rankedTags) candidates.push(t.phrase)

  const lower = String(lineText || '').toLowerCase()
  for (const phrase of candidates) {
    const idx = lower.indexOf(phrase.toLowerCase())
    if (idx !== -1) {
      return (
        <>
          {lineText.slice(0, idx)}
          <span className="vd-ok">{lineText.slice(idx, idx + phrase.length)}</span>
          {lineText.slice(idx + phrase.length)}
        </>
      )
    }
  }
  return lineText
}

function SpeakingPracticeWorkspace({ task, attempt, onUpdateAttempt, onFinishAttempt, onReset }) {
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
      setMicError('Microphone access is unavailable in this browser. Speak aloud with the timer and compare against the Band 8 model.')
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

  const isCompleted = attempt.status === 'completed'
  const notes = attempt.answers?.notes || ''

  return (
    <div>
      {task.part === 2 && task.cueCard && (
        <section className="vd-cd">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
            <span className="vd-k"><b style={{ color: '#182230' }}>Part 2 Cue Card</b> · 1 minute to prepare, speak for 2 minutes</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="vd-k" style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 600, color: '#182230' }}>
                0:{String(prepLeft).padStart(2, '0')}
              </span>
              <button type="button" className="vd-btn-outline" style={{ padding: '7px 14px', fontSize: 13 }} onClick={() => setPrepRunning((r) => !r)}>
                {prepRunning ? 'Pause prep' : prepLeft < 60 ? 'Resume prep' : 'Start 60s prep'}
              </button>
              <button type="button" className="vd-k" style={{ border: 0, background: 'none', textDecoration: 'underline' }} onClick={() => { setPrepRunning(false); setPrepLeft(60) }}>
                Reset
              </button>
            </div>
          </div>

          <p className="vd-pr" style={{ fontSize: 23, margin: '0 0 12px' }}>{task.cueCard.topic}</p>
          <p className="vd-k" style={{ marginBottom: 8 }}>You should say:</p>
          <ul className="ie2-bullets" style={{ marginBottom: 16 }}>
            {task.cueCard.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>

          <textarea
            className="vd-ed-area"
            style={{ minHeight: 92, fontSize: 15, fontFamily: 'Inter, sans-serif', border: '1px solid #E2E7EE', borderRadius: 10, padding: '12px 14px' }}
            spellCheck={false}
            value={notes}
            onChange={(e) => onUpdateAttempt({ answers: { ...attempt.answers, notes: e.target.value } })}
            placeholder="Jot 4-5 keyword anchors during your 60-second prep..."
          />
        </section>
      )}

      {Array.isArray(task.turns) && task.turns.length > 0 && (
        <section className="vd-cd">
          <div className="vd-k" style={{ marginBottom: 14 }}>
            <b style={{ color: '#182230' }}>Examiner prompts</b> · Play each question, pause, and answer aloud
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            {task.turns.map((turn, idx) => (
              <div key={turn.id} style={{ paddingTop: idx === 0 ? 0 : 16, borderTop: idx === 0 ? 0 : '1px solid #E2E7EE' }}>
                <p style={{ margin: '0 0 10px', fontSize: 16.5, fontWeight: 500, color: '#182230' }}>
                  <span style={{ color: '#285BC0', marginRight: 8 }}>{idx + 1}</span>
                  {turn.question}
                </p>
                {turn.examinerAudio && <IeltsAudioPlayer src={turn.examinerAudio} compact />}
                {isCompleted && (
                  <div className="ie2-diff-grid" style={{ marginTop: 12 }}>
                    <div className="ie2-diff-col is-weak">
                      <h4>Band 6.0 reply</h4>
                      <p style={{ margin: 0, fontSize: 13.8 }}>{turn.band6Contrast}</p>
                    </div>
                    <div className="ie2-diff-col is-strong">
                      <h4>Band 8.0+ model</h4>
                      <p style={{ margin: 0, fontSize: 13.8 }}>{turn.band8Model}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="vd-cd" style={{ marginTop: 20 }}>
        <div className="vd-k" style={{ marginBottom: 12 }}>Voice self-check</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={recording ? 'vd-btn-outline' : 'vd-btn'}
            onClick={recording ? stopRec : startRec}
          >
            {recording ? `Stop recording (${formatTimer(recSec)})` : 'Record your answer'}
          </button>
          {recUrl && <audio controls src={recUrl} style={{ height: 36 }} />}
          {!isCompleted ? (
            <button
              type="button"
              className="vd-btn-outline"
              style={{ marginLeft: 'auto' }}
              onClick={() => onFinishAttempt({ completedTurns: task.turns?.length || 1 })}
            >
              Finish &amp; reveal Band 8 models
            </button>
          ) : (
            <button
              type="button"
              className="vd-btn-outline"
              style={{ marginLeft: 'auto' }}
              onClick={onReset}
            >
              Practice again
            </button>
          )}
        </div>
        {micError && <p className="vd-k" style={{ marginTop: 10 }}>{micError}</p>}
      </section>

      {isCompleted && task.part === 2 && task.cueCard && (
        <section className="vd-cd" style={{ marginTop: 20 }}>
          <div className="vd-k" style={{ marginBottom: 12 }}><b style={{ color: '#182230' }}>Band 8.0+ spoken model</b></div>
          {task.cueCard.modelAudio && <div style={{ marginBottom: 14 }}><IeltsAudioPlayer src={task.cueCard.modelAudio} compact /></div>}
          <div className="ie2-diff-grid">
            <div className="ie2-diff-col is-weak">
              <h4>Typical Band 6.0 stumble</h4>
              <p style={{ fontSize: 14, margin: 0 }}>{task.cueCard.band6Contrast}</p>
            </div>
            <div className="ie2-diff-col is-strong">
              <h4>Band 8.0+ model transcript</h4>
              <p style={{ fontSize: 14, margin: 0, whiteSpace: 'pre-line' }}>{task.cueCard.modelTranscript}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export function PracticeRunner({
  skill,
  skillTitle,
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

  const activeTask = useMemo(() => {
    if (route.task) {
      return visibleTasks.find((t) => t.id === route.task) || tasks.find((t) => t.id === route.task) || visibleTasks[0]
    }
    return visibleTasks[0]
  }, [route.task, visibleTasks, tasks])

  const activeGroupInfo = activeTask ? getPracticeGroupInfo(activeTask, skill, track) : null

  const groups = useMemo(() => {
    const map = new Map()
    visibleTasks.forEach((t) => {
      const g = getPracticeGroupInfo(t, skill, track)
      if (!map.has(g.key)) map.set(g.key, { ...g, items: [] })
      map.get(g.key).items.push(t)
    })
    return Array.from(map.values()).sort((a, b) => a.order - b.order)
  }, [visibleTasks, skill, track])

  const [openGroupKey, setOpenGroupKey] = useState(activeGroupInfo?.key || groups[0]?.key || '')
  const [nowMs, setNowMs] = useState(Date.now())
  const [focusPara, setFocusPara] = useState(null)
  const [focusQuote, setFocusQuote] = useState('')
  const [replayWin, setReplayWin] = useState(null)
  const [focusedQId, setFocusedQId] = useState(null)
  const [expandedReviewIds, setExpandedReviewIds] = useState({})
  const [listeningPlayed, setListeningPlayed] = useState(false)

  useEffect(() => {
    if (activeGroupInfo?.key) setOpenGroupKey(activeGroupInfo.key)
    setFocusPara(null)
    setFocusQuote('')
    setReplayWin(null)
    setFocusedQId(activeTask?.questions?.[0]?.id || null)
    setExpandedReviewIds({})
    setListeningPlayed(false)
  }, [activeTask?.id, activeGroupInfo?.key])

  // Find explicit route attempt or latest attempt for this task
  const activeAttempt = useMemo(() => {
    if (!activeTask) return null
    if (route.attempt) {
      const explicit = store.practiceAttempts.find((a) => a.id === route.attempt)
      if (explicit) return explicit
    }
    const matching = [...store.practiceAttempts].reverse().filter((a) => a.taskId === activeTask.id)
    return matching[0] || null
  }, [route.attempt, store.practiceAttempts, activeTask])

  // Seamless auto-created working attempt so opening Practice immediately shows the calm workspace
  const ensureAttempt = (initialAnswers = {}) => {
    if (activeAttempt && activeAttempt.status === 'active') return activeAttempt
    const id = makeId('pr')
    const now = Date.now()
    const durationSec = (activeTask.minutes || 20) * 60
    const nextAttempt = {
      id,
      taskId: activeTask.id,
      skill: activeTask.skill || skill,
      title: activeTask.title,
      track: activeTask.track,
      timed: true,
      status: 'active',
      startedAt: now,
      completedAt: null,
      durationSec,
      deadline: now + durationSec * 1000,
      pausedAt: null,
      pausedTotal: 0,
      answers: initialAnswers,
      flags: [],
      highlights: [],
      reflection: '',
      scoreSummary: null,
    }
    onStartAttempt(nextAttempt)
    return nextAttempt
  }

  const updateAnswer = (patchAnswers) => {
    if (!activeAttempt || activeAttempt.status === 'completed') {
      ensureAttempt(patchAnswers)
      return
    }
    onUpdateAttempt(activeAttempt.id, {
      answers: { ...(activeAttempt.answers || {}), ...patchAnswers },
    })
  }

  const startFreshAttempt = (seedAnswers = {}) => {
    const id = makeId('pr')
    const now = Date.now()
    const durationSec = (activeTask.minutes || 20) * 60
    onStartAttempt({
      id,
      taskId: activeTask.id,
      skill: activeTask.skill || skill,
      title: activeTask.title,
      track: activeTask.track,
      timed: true,
      status: 'active',
      startedAt: now,
      completedAt: null,
      durationSec,
      deadline: now + durationSec * 1000,
      pausedAt: null,
      pausedTotal: 0,
      answers: seedAnswers,
      flags: [],
      highlights: [],
      reflection: '',
      scoreSummary: null,
    })
    window.location.hash = `#/application/tests/ielts/${skill}/practice?task=${activeTask.id}&attempt=${id}&track=${track}`
  }

  useEffect(() => {
    if (!activeAttempt || activeAttempt.status !== 'active' || activeAttempt.pausedAt) return
    const id = window.setInterval(() => setNowMs(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [activeAttempt?.id, activeAttempt?.status, activeAttempt?.pausedAt])

  if (!activeTask) return null

  const isCompleted = activeAttempt?.status === 'completed'
  const workingAnswers = activeAttempt?.answers || {}
  const workingFlags = activeAttempt?.flags || []
  const workingHighlights = activeAttempt?.highlights || []
  const clockSec = activeAttempt
    ? computeClockSeconds(activeAttempt, nowMs)
    : (activeTask.minutes || 20) * 60

  const currentIdx = visibleTasks.findIndex((t) => t.id === activeTask.id)
  const nextTask = currentIdx >= 0 && currentIdx < visibleTasks.length - 1 ? visibleTasks[currentIdx + 1] : null
  const groupTasks = groups.find((g) => g.key === activeGroupInfo?.key)?.items || []
  const setNumberInGroup = Math.max(1, groupTasks.findIndex((t) => t.id === activeTask.id) + 1)

  const togglePause = () => {
    const target = activeAttempt && activeAttempt.status === 'active' ? activeAttempt : ensureAttempt({})
    const now = Date.now()
    if (target.pausedAt) {
      const delta = Math.max(0, now - target.pausedAt)
      onUpdateAttempt(target.id, {
        pausedAt: null,
        pausedTotal: (target.pausedTotal || 0) + delta,
        deadline: target.deadline ? target.deadline + delta : null,
      })
    } else {
      onUpdateAttempt(target.id, { pausedAt: now })
    }
  }

  const handleToggleFlag = (qid) => {
    const target = activeAttempt && activeAttempt.status === 'active' ? activeAttempt : ensureAttempt({})
    const has = (target.flags || []).includes(qid)
    const flags = has ? target.flags.filter((f) => f !== qid) : [...(target.flags || []), qid]
    onUpdateAttempt(target.id, { flags })
  }

  const handleHighlightSelection = (paragraphId) => {
    const sel = window.getSelection?.()?.toString().trim()
    if (!sel || sel.length < 3 || sel.length > 350) return
    const target = activeAttempt && activeAttempt.status === 'active' ? activeAttempt : ensureAttempt({})
    const next = [
      ...(target.highlights || []),
      { id: makeId('hl'), passageId: activeTask.id, paragraphId, text: sel, note: '' },
    ]
    onUpdateAttempt(target.id, { highlights: next })
    window.getSelection?.()?.removeAllRanges()
  }

  const handleSubmit = () => {
    const target = activeAttempt && activeAttempt.status === 'active' ? activeAttempt : ensureAttempt(workingAnswers)
    if (skill === 'writing') {
      onFinishAttempt(target.id, { wordCount: countWords(target.answers?.essay || '') })
    } else if (skill === 'speaking') {
      onFinishAttempt(target.id, { completedTurns: activeTask.turns?.length || 1 })
    } else {
      const graded = gradeObjectiveQuestions(activeTask.questions || [], target.answers || {})
      onFinishAttempt(target.id, {
        correctCount: graded.correctCount,
        total: graded.total,
        accuracyPct: graded.accuracyPct,
        traps: graded.traps,
      })
    }
  }

  const renderLeftRail = () => (
    <nav className="vd-rail" aria-label={`${skillTitle} practice sets`}>
      <div className="vd-rail-sticky">
        <div className="vd-sw" role="tablist" aria-label={`${skillTitle} mode`}>
          <a href={studyHref}>Study</a>
          <a
            href={`#/application/tests/ielts/${skill}/practice?task=${activeTask.id}&track=${track}`}
            className="is-on"
            aria-current="page"
          >
            Practice
          </a>
        </div>

        {groups.map((grp) => {
          const isExpanded = openGroupKey === grp.key || grp.key === activeGroupInfo?.key
          return (
            <div key={grp.key}>
              <button
                type="button"
                className={`vd-part-btn${isExpanded ? ' is-active' : ''}`}
                aria-expanded={isExpanded}
                onClick={() => {
                  setOpenGroupKey(grp.key)
                  if (grp.key !== activeGroupInfo?.key && grp.items[0]) {
                    window.location.hash = `#/application/tests/ielts/${skill}/practice?task=${grp.items[0].id}&track=${track}`
                  }
                }}
              >
                <span>{grp.label}</span>
              </button>
              {isExpanded && (
                <ul className="vd-tree">
                  {grp.items.map((t, idx) => {
                    const isActive = t.id === activeTask.id
                    const hasDone = store.practiceAttempts.some(
                      (a) => a.taskId === t.id && a.status === 'completed'
                    )
                    return (
                      <li key={t.id}>
                        <a
                          href={`#/application/tests/ielts/${skill}/practice?task=${t.id}&track=${track}`}
                          className={isActive ? 'is-current' : ''}
                          aria-current={isActive ? 'page' : undefined}
                        >
                          <span>Set {idx + 1} · {shortTaskTitle(t.title, 24)}</span>
                          {hasDone && <span className="vd-tree-check" aria-label="Completed">✓</span>}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </nav>
  )

  const renderBreadcrumb = () => (
    <div className="vd-crumb">
      <a href="#/application/tests">English Tests</a>
      <span aria-hidden="true">›</span>
      <a href={`#/application/tests/ielts/home/study?track=${track}`}>IELTS</a>
      <span aria-hidden="true">›</span>
      <span>{skillTitle}</span>
      {activeGroupInfo && (
        <>
          <span aria-hidden="true">›</span>
          <span>{activeGroupInfo.label}</span>
        </>
      )}
    </div>
  )

  /* ========================================================================
     1. WRITING PRACTICE WORKSPACE (Artboard 02)
     ======================================================================== */
  if (skill === 'writing') {
    const essay = workingAnswers.essay || ''
    const words = countWords(essay)
    const minWords = activeTask.minWords || (activeTask.part === 1 ? 150 : 250)
    const pct = Math.min(100, Math.round((words / minWords) * 100))
    const planSlots = getWritingPlanSlots(activeTask)

    return (
      <div className="vd-shell">
        {renderLeftRail()}
        <main className="vd-main">
          {renderBreadcrumb()}
          <h1 className="vd-pr">{renderWritingPromptHighlighted(activeTask.prompt)}</h1>
          <p className="vd-k" style={{ marginTop: 8 }}>
            Recommended time: {activeTask.minutes} min · Target at least {minWords} words
          </p>

          {activeTask.visual && (
            <section className="vd-cd" style={{ marginTop: 18 }}>
              <IeltsVisual visual={activeTask.visual} />
            </section>
          )}

          <div className="vd-g3">
            {planSlots.map((slot) => (
              <div key={slot.key}>
                <label htmlFor={`plan-${slot.key}`}>
                  <b style={{ color: '#285BC0', marginRight: 6 }}>{slot.num}</b>
                  {slot.label}
                </label>
                <input
                  id={`plan-${slot.key}`}
                  type="text"
                  spellCheck={false}
                  disabled={isCompleted}
                  value={workingAnswers[slot.key] || ''}
                  placeholder={slot.placeholder}
                  onChange={(e) => updateAnswer({ [slot.key]: e.target.value })}
                />
              </div>
            ))}
          </div>

          <section className="vd-cd" style={{ padding: '30px 36px' }}>
            <textarea
              className="vd-ed-area"
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              disabled={isCompleted || Boolean(activeAttempt?.pausedAt)}
              value={essay}
              onChange={(e) => updateAnswer({ essay: e.target.value })}
              placeholder={`Write your ${activeTask.part === 1 ? 'Task 1 response' : 'Task 2 essay'} here (minimum ${minWords} words)...`}
            />

            <div className="vd-bar">
              <strong style={{ fontSize: 15, color: '#182230' }}>{words} words</strong>
              <span className="vd-k">{minWords} minimum</span>
              <div className="vd-pg" aria-hidden="true">
                <i className={words >= minWords ? 'is-met' : ''} style={{ width: `${pct}%` }} />
              </div>
              <span className="vd-k" style={{ marginLeft: 'auto', fontVariantNumeric: 'tabular-nums' }}>
                {isCompleted ? 'Submitted' : `${formatTimer(clockSec)} left`}
              </span>
              {!isCompleted ? (
                <>
                  <button
                    type="button"
                    className="vd-btn-outline"
                    style={{ padding: '9px 14px', fontSize: 13.5 }}
                    onClick={togglePause}
                  >
                    {activeAttempt?.pausedAt ? 'Resume' : 'Pause'}
                  </button>
                  <button type="button" className="vd-btn" style={{ padding: '10px 18px' }} onClick={handleSubmit}>
                    Submit
                  </button>
                </>
              ) : (
                <button type="button" className="vd-btn-outline" style={{ padding: '10px 18px' }} onClick={() => startFreshAttempt({})}>
                  Write again
                </button>
              )}
            </div>
          </section>

          <p className="vd-k" style={{ margin: '14px 0 0' }}>
            No automatic band score. A model response opens after you submit.
          </p>

          {isCompleted && activeTask.band8Model && (
            <section className="vd-cd" style={{ marginTop: 24, padding: '28px 32px' }}>
              <div className="vd-k" style={{ marginBottom: 6 }}>Model response · {activeTask.band8Model.wordCount} words</div>
              <h2 style={{ fontFamily: 'Newsreader, Georgia, serif', fontWeight: 500, fontSize: 24, margin: '0 0 18px', color: '#182230' }}>
                Band 8.0+ annotated model
              </h2>

              {activeTask.band6Pitfall && (
                <div className="ie2-diff-col is-weak" style={{ marginBottom: 18 }}>
                  <h4>{activeTask.band6Pitfall.label}</h4>
                  <p style={{ fontSize: 14 }}>{activeTask.band6Pitfall.excerpt}</p>
                  <p style={{ margin: '6px 0 0', fontSize: 13.5 }}>
                    <strong>Why it stalls at Band 6.0:</strong> {activeTask.band6Pitfall.whyBand6}
                  </p>
                </div>
              )}

              <div style={{ display: 'grid', gap: 14 }}>
                {activeTask.band8Model.paragraphs.map((p, idx) => (
                  <div key={idx} style={{ padding: '14px 18px', borderLeft: '3px solid #246B4B', background: '#F8F9FB', borderRadius: '0 10px 10px 0' }}>
                    <strong style={{ display: 'block', fontSize: 13, color: '#246B4B', marginBottom: 6 }}>{p.role || p.label}</strong>
                    <p style={{ margin: '0 0 8px', fontFamily: 'Newsreader, Georgia, serif', fontSize: 18, lineHeight: 1.7, color: '#182230' }}>
                      {p.text}
                    </p>
                    {(p.note || p.examinerNote) && (
                      <p className="vd-k" style={{ margin: 0 }}>{p.note || p.examinerNote}</p>
                    )}
                  </div>
                ))}
              </div>

              {Array.isArray(activeTask.selfAudit) && activeTask.selfAudit.length > 0 && (
                <div style={{ marginTop: 20, paddingTop: 18, borderTop: '1px solid #E2E7EE' }}>
                  <div className="vd-k" style={{ marginBottom: 10 }}><b style={{ color: '#182230' }}>Self-audit checklist</b></div>
                  <ul className="ie2-bullets" style={{ margin: 0 }}>
                    {activeTask.selfAudit.map((item) => (
                      <li key={item.criterion}><strong>{item.criterion}:</strong> {item.check}</li>
                    ))}
                  </ul>
                </div>
              )}

              {nextTask && (
                <div className="vd-nx">
                  <span className="vd-k">Compare your structure, then try the next prompt.</span>
                  <a
                    href={`#/application/tests/ielts/writing/practice?task=${nextTask.id}&track=${track}`}
                    className="vd-btn"
                  >
                    Next set &rarr;
                  </a>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    )
  }

  /* ========================================================================
     2. SPEAKING PRACTICE WORKSPACE
     ======================================================================== */
  if (skill === 'speaking') {
    const speakingAttempt = activeAttempt || { status: 'active', answers: {} }
    return (
      <div className="vd-shell">
        {renderLeftRail()}
        <main className="vd-main is-narrow">
          {renderBreadcrumb()}
          <h1 className="vd-h1">Set {setNumberInGroup} · {activeTask.title}</h1>
          <p className="vd-lead">Answer naturally out loud first, then open the Band 8 model to compare structure and phrasing.</p>
          <SpeakingPracticeWorkspace
            task={activeTask}
            attempt={speakingAttempt}
            onUpdateAttempt={(patch) => {
              const target = activeAttempt && activeAttempt.status === 'active' ? activeAttempt : ensureAttempt({})
              onUpdateAttempt(target.id, patch)
            }}
            onFinishAttempt={(summary) => {
              const target = activeAttempt && activeAttempt.status === 'active' ? activeAttempt : ensureAttempt({})
              onFinishAttempt(target.id, summary)
            }}
            onReset={() => startFreshAttempt({})}
          />
        </main>
      </div>
    )
  }

  /* ========================================================================
     3. LISTENING PRACTICE ATTEMPT (Artboard 06) & REVIEW (Artboard 05)
     ======================================================================== */
  if (skill === 'listening') {
    const questions = activeTask.questions || []
    const transcriptById = Object.fromEntries((activeTask.transcript || []).map((l) => [l.id, l]))

    // REVIEW SCREEN (Artboard 05)
    if (isCompleted) {
      const graded = gradeObjectiveQuestions(questions, workingAnswers)
      const missedList = questions.filter((q) => !isQuestionCorrect(q, workingAnswers[q.id]))
      const retryMissed = () => {
        const keepCorrect = {}
        questions.forEach((q) => {
          if (isQuestionCorrect(q, workingAnswers[q.id])) {
            keepCorrect[q.id] = workingAnswers[q.id]
          }
        })
        startFreshAttempt(missedList.length > 0 ? keepCorrect : {})
      }

      return (
        <div className="vd-shell">
          {renderLeftRail()}
          <main className="vd-main is-narrow">
            {renderBreadcrumb()}
            <h1 className="vd-h1">Set {setNumberInGroup} · Review</h1>
            <p className="vd-lead">
              {graded.correctCount} of {graded.total} correct.{' '}
              {missedList.length > 0
                ? `Hear the ${missedList.length === 1 ? 'one' : missedList.length} you missed, in context.`
                : 'Every answer confirmed in context.'}
            </p>

            {activeTask.audio && (
              <IeltsAudioPlayer
                src={activeTask.audio}
                compact
                replayWindow={replayWin}
              />
            )}

            <div style={{ marginTop: 24 }}>
              {questions.map((q) => {
                const userVal = workingAnswers[q.id] || ''
                const ok = isQuestionCorrect(q, userVal)
                const refLine = transcriptById[q.paragraph]
                const isOpen = !ok || Boolean(expandedReviewIds[q.id])
                const replayStart = Array.isArray(q.replayRange)
                  ? q.replayRange[0]
                  : typeof refLine?.start === 'number'
                    ? Math.max(0, refLine.start - 0.5)
                    : null
                const replayEnd = Array.isArray(q.replayRange)
                  ? q.replayRange[1]
                  : typeof refLine?.end === 'number'
                    ? refLine.end + 0.6
                    : null

                return (
                  <div key={q.id} className="vd-rw">
                    <span className="vd-rw-num">{q.num}</span>
                    <div>
                      <p
                        className="vd-rw-title"
                        style={{ cursor: ok ? 'pointer' : 'default' }}
                        onClick={() => ok && setExpandedReviewIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                      >
                        {cleanFormLabel(q.prompt)}
                      </p>
                      {ok ? (
                        <span className="vd-k">{userVal || q.answer}</span>
                      ) : (
                        <span className="vd-k">
                          You wrote <span className="vd-x">{userVal || '(blank)'}</span> · Answer{' '}
                          <b style={{ color: '#182230' }}>{q.answer}</b>
                        </span>
                      )}

                      {isOpen && (
                        <>
                          {refLine && (
                            <div className="vd-ev">
                              <span className="vd-k" style={{ marginRight: 8 }}>{refLine.speaker}</span>
                              {highlightEvidenceText(refLine.text, q.answer, refLine.tags)}
                              <small>{q.why}</small>
                            </div>
                          )}
                          {!refLine && q.why && (
                            <div className="vd-ev">
                              <small style={{ marginTop: 0 }}>{q.why}</small>
                            </div>
                          )}
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                            {replayStart !== null && (
                              <button
                                type="button"
                                className="vd-hr"
                                onClick={() =>
                                  setReplayWin({
                                    start: replayStart,
                                    end: replayEnd ?? replayStart + 8,
                                    nonce: Date.now(),
                                  })
                                }
                              >
                                <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
                                  <path d="M2 1l9 5-9 5z" fill="#285BC0" />
                                </svg>
                                Hear it · {formatAudioTime(replayStart)}
                              </button>
                            )}
                            {!ok && q.remedialUnit && (
                              <a
                                href={`#/application/tests/ielts/listening/study?unit=${q.remedialUnit}&track=${track}`}
                                className="vd-k"
                                style={{ marginTop: 10, color: '#285BC0', fontWeight: 500 }}
                              >
                                Study this pattern &rarr;
                              </a>
                            )}
                          </div>
                        </>
                      )}
                    </div>

                    {ok ? (
                      <span className="vd-st" style={{ color: '#246B4B' }}>
                        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                          <circle cx="9" cy="9" r="9" fill="#EAF5EE" />
                          <path d="M5 9.5l3 3 5-6" fill="none" stroke="#246B4B" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        Correct
                      </span>
                    ) : (
                      <span className="vd-st" style={{ color: '#B04743' }}>
                        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                          <circle cx="9" cy="9" r="9" fill="#FCEEEE" />
                          <path d="M6 6l6 6M12 6l-6 6" stroke="#B04743" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        Missed
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="vd-nx">
              <button type="button" className="vd-btn-outline" onClick={retryMissed}>
                {missedList.length > 0
                  ? `Retry the ${missedList.length} missed`
                  : 'Practice this set again'}
              </button>
              {nextTask ? (
                <a
                  href={`#/application/tests/ielts/listening/practice?task=${nextTask.id}&track=${track}`}
                  className="vd-btn"
                >
                  Next set &rarr;
                </a>
              ) : (
                <a href={`#/application/tests/ielts/mock/practice?track=${track}`} className="vd-btn">
                  Try a full mock test &rarr;
                </a>
              )}
            </div>
          </main>
        </div>
      )
    }

    // ATTEMPT SCREEN (Artboard 06): Group consecutive gap/short questions into clean form cards
    const blocks = []
    for (const q of questions) {
      const isFormLike = !Array.isArray(q.options) || q.options.length === 0
      const prev = blocks[blocks.length - 1]
      if (isFormLike && prev && prev.type === 'form') {
        prev.items.push(q)
      } else if (isFormLike) {
        blocks.push({ type: 'form', items: [q] })
      } else {
        blocks.push({ type: 'choice', items: [q] })
      }
    }

    const answeredCount = questions.filter((q) => Boolean(String(workingAnswers[q.id] || '').trim())).length

    return (
      <div className="vd-shell">
        {renderLeftRail()}
        <main className="vd-main is-narrow">
          {renderBreadcrumb()}
          <h1 className="vd-h1" style={{ marginBottom: 22 }}>
            Set {setNumberInGroup} · {activeTask.title}
          </h1>

          {activeTask.audio && (
            <IeltsAudioPlayer
              src={activeTask.audio}
              compact
              statusLabel={listeningPlayed ? 'Played · once' : 'Plays · once'}
              onStarted={() => {
                setListeningPlayed(true)
                ensureAttempt(workingAnswers)
              }}
              onEnded={() => setListeningPlayed(true)}
            />
          )}

          {activeTask.visual && (
            <section className="vd-cd" style={{ marginTop: 20 }}>
              <IeltsVisual visual={activeTask.visual} />
            </section>
          )}

          {blocks.map((block, bIdx) => {
            if (block.type === 'form') {
              const firstNum = block.items[0].num
              const lastNum = block.items[block.items.length - 1].num
              const rangeLabel = firstNum === lastNum ? `Question ${firstNum}` : `Questions ${firstNum}-${lastNum}`
              const hint = block.items[0].limitHint || activeTask.instruction || 'Complete the form below.'
              return (
                <section key={`b-${bIdx}`} className="vd-cd" style={{ marginTop: 20 }}>
                  <div className="vd-k" style={{ marginBottom: 14 }}>
                    <b style={{ color: '#182230' }}>{rangeLabel}</b> · {hint}
                  </div>
                  {block.items.map((q) => (
                    <div key={q.id} id={`q-${q.id}`} className="vd-q">
                      <span className="vd-q-num">{q.num}</span>
                      <label htmlFor={`in-${q.id}`}>{cleanFormLabel(q.prompt)}</label>
                      <input
                        id={`in-${q.id}`}
                        type="text"
                        spellCheck={false}
                        autoComplete="off"
                        value={workingAnswers[q.id] || ''}
                        onFocus={() => setFocusedQId(q.id)}
                        onChange={(e) => updateAnswer({ [q.id]: e.target.value })}
                        placeholder="Type answer"
                      />
                    </div>
                  ))}
                </section>
              )
            }

            const q = block.items[0]
            const val = workingAnswers[q.id] || ''
            const isMulti = q.kind === 'multi'
            const selectedMulti = isMulti ? String(val).split(',').filter(Boolean) : []
            const cap = q.selectCount || 2

            return (
              <section key={`b-${bIdx}`} id={`q-${q.id}`} className="vd-cd" style={{ marginTop: 20 }}>
                <div className="vd-k">
                  <b style={{ color: '#182230' }}>Question {q.num}</b> ·{' '}
                  {isMulti ? `Choose ${cap} letters.` : 'Choose the correct letter.'}
                </div>
                <p style={{ fontSize: 17, margin: '12px 0 6px', color: '#182230' }}>{q.prompt}</p>
                {(q.options || []).map((opt) => {
                  const cleanLetter = opt.trim().slice(0, 1).toUpperCase()
                  const hasPrefix = /^[A-H][.):]\s+/.test(opt.trim())
                  const bodyText = hasPrefix ? opt.trim().replace(/^[A-H][.):]\s+/, '') : opt
                  const isSelected = isMulti ? selectedMulti.includes(cleanLetter) : val === opt

                  const handlePick = () => {
                    setFocusedQId(q.id)
                    if (isMulti) {
                      const next = isSelected
                        ? selectedMulti.filter((x) => x !== cleanLetter)
                        : [...selectedMulti, cleanLetter].slice(-cap)
                      updateAnswer({ [q.id]: next.sort().join(',') })
                    } else {
                      updateAnswer({ [q.id]: opt })
                    }
                  }

                  return (
                    <label key={opt} className={`vd-o${isSelected ? ' is-sel' : ''}`}>
                      <input
                        type={isMulti ? 'checkbox' : 'radio'}
                        name={`q-${q.id}`}
                        checked={isSelected}
                        onChange={handlePick}
                      />
                      {hasPrefix && <b>{cleanLetter}</b>}
                      <span>{bodyText}</span>
                    </label>
                  )
                })}
              </section>
            )
          })}

          <div className="vd-ft">
            <div>
              <div className="vd-nv" role="navigation" aria-label="Question navigator">
                {questions.map((q) => {
                  const answered = Boolean(String(workingAnswers[q.id] || '').trim())
                  const isNow = focusedQId === q.id
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={isNow ? 'is-now' : answered ? 'is-done' : ''}
                      onClick={() => {
                        setFocusedQId(q.id)
                        document.getElementById(`q-${q.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                      }}
                    >
                      {q.num}
                    </button>
                  )
                })}
              </div>
              <div className="vd-k" style={{ marginTop: 8 }}>
                {answeredCount} of {questions.length} answered
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <button
                type="button"
                className="vd-btn"
                disabled={answeredCount === 0 && !listeningPlayed}
                onClick={handleSubmit}
              >
                Check answers
              </button>
              <div className="vd-k" style={{ marginTop: 8 }}>
                {answeredCount === 0 && !listeningPlayed
                  ? 'Play the recording or enter an answer to check.'
                  : 'Review missed items with instant audio replay.'}
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  /* ========================================================================
     4. READING PRACTICE WORKSPACE (Persistent Left Rail + Calm Editorial Split)
     ======================================================================== */
  const questions = activeTask.questions || []
  const graded = isCompleted ? gradeObjectiveQuestions(questions, workingAnswers) : null
  const answeredCount = questions.filter((q) => Boolean(String(workingAnswers[q.id] || '').trim())).length

  return (
    <div className="vd-shell">
      {renderLeftRail()}
      <main className="vd-main" style={{ maxWidth: 1220 }}>
        {renderBreadcrumb()}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
          <div>
            <h1 className="vd-h1" style={{ marginBottom: 6 }}>
              {isCompleted ? `Set ${setNumberInGroup} · Review` : activeTask.title}
            </h1>
            <p className="vd-k" style={{ margin: 0 }}>
              {isCompleted && graded
                ? `${graded.correctCount} of ${graded.total} correct (${graded.accuracyPct}%). Click any evidence link to spotlight the exact sentence.`
                : `Recommended time: ${activeTask.minutes} min · ${activeTask.wordCountNote || 'Exam-length passage'} · ${questions.length} questions · Select text to highlight`}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="vd-k" style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 600, color: '#182230' }}>
              {isCompleted ? 'Completed' : `${formatTimer(clockSec)} left`}
            </span>
            {!isCompleted ? (
              <>
                <button type="button" className="vd-btn-outline" style={{ padding: '8px 14px', fontSize: 13.5 }} onClick={togglePause}>
                  {activeAttempt?.pausedAt ? 'Resume' : 'Pause'}
                </button>
                <button type="button" className="vd-btn" style={{ padding: '9px 18px', fontSize: 14 }} onClick={handleSubmit}>
                  Check answers
                </button>
              </>
            ) : (
              <button type="button" className="vd-btn-outline" style={{ padding: '9px 16px', fontSize: 14 }} onClick={() => startFreshAttempt({})}>
                Retry passage
              </button>
            )}
          </div>
        </div>

        <div className="ie2-split-workspace">
          <section className="vd-cd" style={{ padding: '30px 34px', maxHeight: '76vh', overflowY: 'auto' }}>
            {activeTask.subtitle && <p className="vd-k" style={{ margin: '0 0 16px' }}>{activeTask.subtitle}</p>}
            {activeTask.visual && <div style={{ marginBottom: 16 }}><IeltsVisual visual={activeTask.visual} /></div>}
            {(activeTask.passage || []).map((para) => {
              const paraHls = workingHighlights.filter((h) => h.paragraphId === para.id)
              return (
                <div
                  key={para.id}
                  id={`para-${para.id}`}
                  className={`ie2-passage-para${focusPara === para.id ? ' is-evidence-focus' : ''}`}
                  style={{ fontFamily: 'Newsreader, Georgia, serif', fontSize: 19, lineHeight: 1.78, color: '#182230' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4, fontFamily: 'Inter, sans-serif' }}>
                    <span className="vd-k" style={{ fontWeight: 600 }}>
                      {para.id}{para.heading ? ` · ${para.heading}` : ''}
                    </span>
                    <button
                      type="button"
                      className="ie2-btn-ghost"
                      style={{ fontSize: 12 }}
                      onClick={() => handleHighlightSelection(para.id)}
                    >
                      Highlight selection
                    </button>
                  </div>
                  {renderParagraphWithMarks(para.text, paraHls, focusPara === para.id ? focusQuote : '')}
                </div>
              )
            })}
          </section>

          <section style={{ maxHeight: '76vh', overflowY: 'auto', paddingRight: 4, display: 'grid', gap: 14, alignContent: 'start' }}>
            {Array.isArray(activeTask.headingBank) && activeTask.headingBank.length > 0 && (
              <div className="vd-cd" style={{ padding: '16px 20px' }}>
                <div className="vd-k" style={{ marginBottom: 8 }}><b style={{ color: '#182230' }}>List of Headings</b></div>
                {activeTask.headingBank.map((h) => (
                  <p key={h.letter} style={{ margin: '4px 0', fontSize: 14 }}><b style={{ color: '#285BC0' }}>{h.letter}.</b> {h.text}</p>
                ))}
              </div>
            )}
            {Array.isArray(activeTask.featureBank) && activeTask.featureBank.length > 0 && (
              <div className="vd-cd" style={{ padding: '16px 20px' }}>
                <div className="vd-k" style={{ marginBottom: 8 }}><b style={{ color: '#182230' }}>List of Features</b></div>
                {activeTask.featureBank.map((f) => (
                  <p key={f.letter} style={{ margin: '4px 0', fontSize: 14 }}><b style={{ color: '#285BC0' }}>{f.letter}.</b> {f.label}</p>
                ))}
              </div>
            )}
            {Array.isArray(activeTask.endingsBank) && activeTask.endingsBank.length > 0 && (
              <div className="vd-cd" style={{ padding: '16px 20px' }}>
                <div className="vd-k" style={{ marginBottom: 8 }}><b style={{ color: '#182230' }}>Sentence Endings</b></div>
                {activeTask.endingsBank.map((e) => (
                  <p key={e.letter} style={{ margin: '4px 0', fontSize: 14 }}><b style={{ color: '#285BC0' }}>{e.letter}.</b> {e.text}</p>
                ))}
              </div>
            )}
            {Array.isArray(activeTask.wordBank) && activeTask.wordBank.length > 0 && (
              <div className="vd-cd" style={{ padding: '16px 20px' }}>
                <div className="vd-k" style={{ marginBottom: 8 }}><b style={{ color: '#182230' }}>Word Bank</b></div>
                <div className="ie2-filter-row" style={{ marginBottom: 0 }}>
                  {activeTask.wordBank.map((w) => (
                    <span key={w.letter} className="ie2-chip"><strong>{w.letter}</strong> {w.word}</span>
                  ))}
                </div>
              </div>
            )}

            {questions.map((q) => (
              <ObjectiveQuestionCard
                key={q.id}
                question={q}
                value={workingAnswers[q.id] || ''}
                onChange={(val) => {
                  setFocusedQId(q.id)
                  updateAnswer({ [q.id]: val })
                }}
                disabled={isCompleted || Boolean(activeAttempt?.pausedAt)}
                flagged={workingFlags.includes(q.id)}
                onToggleFlag={handleToggleFlag}
                reviewMode={isCompleted}
                onInspectEvidence={(item) => {
                  setFocusPara(item.paragraph)
                  setFocusQuote(item.evidenceQuote || '')
                  document.getElementById(`para-${item.paragraph}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }}
              />
            ))}
          </section>
        </div>

        <div className="vd-ft">
          <div>
            <div className="vd-nv" role="navigation" aria-label="Reading question navigator">
              {questions.map((q) => {
                const answered = Boolean(String(workingAnswers[q.id] || '').trim())
                const isNow = focusedQId === q.id
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={isNow ? 'is-now' : answered ? 'is-done' : ''}
                    onClick={() => {
                      setFocusedQId(q.id)
                      document.getElementById(`q-${q.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                    }}
                  >
                    {q.num}
                  </button>
                )
              })}
            </div>
            <div className="vd-k" style={{ marginTop: 8 }}>{answeredCount} of {questions.length} answered</div>
          </div>

          {isCompleted && nextTask && (
            <a
              href={`#/application/tests/ielts/reading/practice?task=${nextTask.id}&track=${track}`}
              className="vd-btn"
            >
              Next passage &rarr;
            </a>
          )}
        </div>
      </main>
    </div>
  )
}
