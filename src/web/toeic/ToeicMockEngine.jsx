import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { isReviewRecordingHeld } from './reviewRecordings'
import ToeicReviewAudioNotice from './components/ToeicReviewAudioNotice'
import ToeicIcon from './components/ToeicIcons'
import ToeicWaveformPlayer from './components/ToeicWaveformPlayer'
import ToeicGraphicCard from './components/ToeicGraphicCard'
import { ORIGINAL_PART_DIRECTIONS } from './ToeicPracticeRunner'
import { formatMmSs } from './toeicState'
import { toeicHash, toeicPartByNumber } from './toeicNavigation'

const FULL_READING_LIMIT_SECONDS = 75 * 60
const DIAGNOSTIC_READING_LIMIT_SECONDS = 15 * 60

function playSoundCheckChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return false
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(523.25, ctx.currentTime)
    osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.14)
    gain.gain.setValueAtTime(0.08, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.36)
    return true
  } catch {
    return false
  }
}

function buildListeningSteps(listening) {
  if (!listening) return []
  const steps = []
  for (const item of listening.part1 || []) steps.push({ id: `l-q${item.number}`, part: 1, kind: 'part1', range: [item.number, item.number], data: item })
  for (const item of listening.part2 || []) steps.push({ id: `l-q${item.number}`, part: 2, kind: 'part2', range: [item.number, item.number], data: item })
  for (const set of listening.part3 || []) steps.push({ id: set.id, part: 3, kind: 'part34', range: set.range, data: set })
  for (const set of listening.part4 || []) steps.push({ id: set.id, part: 4, kind: 'part34', range: set.range, data: set })
  return steps
}

function buildReadingSteps(reading) {
  if (!reading) return []
  const steps = []
  for (const item of reading.part5 || []) steps.push({ id: `r-q${item.number}`, part: 5, kind: 'part5', range: [item.number, item.number], data: item })
  for (const set of reading.part6 || []) steps.push({ id: set.id, part: 6, kind: 'part6', range: set.range, data: set })
  for (const set of reading.part7 || []) steps.push({ id: set.id, part: 7, kind: 'part7', range: set.range, data: set })
  return steps
}

function flattenQuestionMap(listening, reading) {
  const map = new Map()
  if (listening) {
    for (const q of listening.part1 || []) map.set(q.number, { ...q, section: 'listening', part: 1 })
    for (const q of listening.part2 || []) map.set(q.number, { ...q, section: 'listening', part: 2 })
    for (const s of listening.part3 || []) for (const q of s.questions || []) map.set(q.number, { ...q, section: 'listening', part: 3, set: s })
    for (const s of listening.part4 || []) for (const q of s.questions || []) map.set(q.number, { ...q, section: 'listening', part: 4, set: s })
  }
  if (reading) {
    for (const q of reading.part5 || []) map.set(q.number, { ...q, section: 'reading', part: 5 })
    for (const s of reading.part6 || []) for (const b of s.blanks || []) map.set(b.number, { ...b, section: 'reading', part: 6, set: s })
    for (const s of reading.part7 || []) for (const q of s.questions || []) map.set(q.number, { ...q, section: 'reading', part: 7, set: s })
  }
  return map
}

function stepQuestions(step) {
  if (!step) return []
  if (step.kind === 'part1' || step.kind === 'part2' || step.kind === 'part5') return [step.data]
  if (step.kind === 'part6') return step.data.blanks || []
  return step.data.questions || []
}

function PaperDocCompact({ doc }) {
  if (!doc) return null
  return (
    <div className={`paperDoc${doc.meta?.length ? ' order' : ''}`} lang="en">
      {doc.meta?.length > 0 && (
        <div className="from">
          {doc.meta.map(([k, v]) => (
            <div key={k}>
              <b>{k}:</b> {v}
            </div>
          ))}
        </div>
      )}
      {doc.title && <h3 style={{ fontSize: 16, marginBottom: 6 }}>{doc.title}</h3>}
      {doc.subtitle && <p className="sm mute" style={{ marginTop: 0 }}>{doc.subtitle}</p>}
      {doc.genre === 'chat' && Array.isArray(doc.messages) ? (
        doc.messages.map((m, i) => (
          <p key={i}>
            <b>{m.sender} ({m.time}):</b> {m.text}
          </p>
        ))
      ) : (
        <>
          {doc.paragraphs?.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {doc.table && (
            <table>
              <thead>
                <tr>
                  {doc.table.headers.map((h) => <th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {doc.table.rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((c, ci) => <td key={ci}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {doc.bullets?.map((b, i) => <p key={i}>· {b}</p>)}
          {doc.footerNote && <p style={{ fontSize: 13 }}>{doc.footerNote}</p>}
        </>
      )}
    </div>
  )
}

export default function ToeicMockEngine({
  form,
  launcherId = null,
  mode = 'full',
  exposedInfo = null,
  savedCheckpoint = null,
  onSaveCheckpoint,
  onClearCheckpoint,
  onComplete,
  onSkipDiagnostic = null,
  onExit,
  language = 'en',
}) {
  const ja = language === 'ja'
  const isDiagnostic = mode === 'diagnostic'
  const readingLimitSeconds = isDiagnostic ? DIAGNOSTIC_READING_LIMIT_SECONDS : FULL_READING_LIMIT_SECONDS
  const listeningSteps = useMemo(() => buildListeningSteps(form.listening), [form.listening])
  const readingSteps = useMemo(() => buildReadingSteps(form.reading), [form.reading])
  const questionMap = useMemo(() => flattenQuestionMap(form.listening, form.reading), [form.listening, form.reading])
  const hasCheckpoint = Boolean(
    savedCheckpoint && (savedCheckpoint.launcherId === (launcherId || form.id) || savedCheckpoint.formId === form.id),
  )

  const [stage, setStage] = useState('setup')
  const [soundChecked, setSoundChecked] = useState(false)
  const [stepIdx, setStepIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [listeningElapsed, setListeningElapsed] = useState(0)
  const [readingDeadlineMs, setReadingDeadlineMs] = useState(null)
  const [readingSecondsLeft, setReadingSecondsLeft] = useState(readingLimitSeconds)
  const [readingPartSeconds, setReadingPartSeconds] = useState({ 5: 0, 6: 0, 7: 0 })
  const [interruptions, setInterruptions] = useState([])
  const [finalReport, setFinalReport] = useState(null)

  const finishedRef = useRef(false)
  const autoAdvanceRef = useRef(null)
  const readingPartRef = useRef(5)
  const saveCheckpointRef = useRef(onSaveCheckpoint)
  saveCheckpointRef.current = onSaveCheckpoint

  const currentStep = stage === 'listening' ? listeningSteps[stepIdx] : stage === 'reading' ? readingSteps[stepIdx] : null
  const activeQuestions = useMemo(() => stepQuestions(currentStep), [currentStep])
  const nextListeningAudio =
    stage === 'listening' && stepIdx + 1 < listeningSteps.length ? listeningSteps[stepIdx + 1]?.data?.audioSrc || null : null

  useEffect(() => {
    if (stage === 'reading' && currentStep) readingPartRef.current = currentStep.part
  }, [stage, currentStep])

  useEffect(() => {
    if (stage !== 'listening' && stage !== 'reading' && stage !== 'transition') return
    saveCheckpointRef.current?.({
      id: `${form.id}-${mode}`,
      formId: form.id,
      launcherId: launcherId || form.id,
      mode,
      stage,
      stepIdx,
      answers,
      listeningElapsed,
      readingDeadlineMs,
      readingPartSeconds,
      interruptions,
    })
  }, [answers, form.id, interruptions, launcherId, listeningElapsed, mode, readingDeadlineMs, readingPartSeconds, stage, stepIdx])

  useEffect(() => {
    if (stage !== 'listening') return undefined
    const id = window.setInterval(() => setListeningElapsed((p) => p + 1), 1000)
    const onVis = () => {
      if (document.hidden) {
        setInterruptions((prev) => [...prev, { at: new Date().toISOString(), reason: 'tab-hidden', stepIdx }])
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [stage, stepIdx])

  const buildReport = useCallback(() => {
    const partStats = {}
    for (const p of [1, 2, 3, 4, 5, 6, 7]) partStats[p] = { part: p, correct: 0, total: 0, answered: 0 }
    const outcomes = []
    let rawL = 0
    let totalL = 0
    let omissionsL = 0
    let rawR = 0
    let totalR = 0
    let omissionsR = 0

    for (const [num, meta] of questionMap.entries()) {
      if (mode === 'listening' && meta.section !== 'listening') continue
      if (mode === 'reading' && meta.section !== 'reading') continue
      const picked = answers[num] || ''
      const ok = picked === meta.correctKey
      partStats[meta.part].total += 1
      if (picked) partStats[meta.part].answered += 1
      if (ok) partStats[meta.part].correct += 1
      if (meta.section === 'listening') {
        totalL += 1
        if (ok) rawL += 1
        if (!picked) omissionsL += 1
      } else {
        totalR += 1
        if (ok) rawR += 1
        if (!picked) omissionsR += 1
      }
      outcomes.push({
        itemId: meta.id || `${form.id}-q${num}`,
        sourceKind: isDiagnostic ? 'diagnostic' : 'mock',
        sourceId: form.id,
        part: meta.part,
        section: meta.section,
        skill: meta.skill || `part-${meta.part}`,
        promptPreview: meta.prompt || meta.sentence || meta.promptText || `${form.title} Q${num}`,
        userChoice: picked,
        correctKey: meta.correctKey,
        remedialLessonId: meta.remedialLessonId || null,
        ok,
      })
    }

    let recommendedPart = 2
    let lowestRate = 2
    for (const p of [1, 2, 3, 4, 5, 6, 7]) {
      const st = partStats[p]
      if (st.total > 0 && st.correct / st.total < lowestRate) {
        lowestRate = st.correct / st.total
        recommendedPart = p
      }
    }

    return {
      report: {
        id: `${form.id}-${mode}-${Date.now()}`,
        formId: form.id,
        parentFormId: form.id.replace(/-(listening|reading)$/, ''),
        formTitle: form.title,
        jaFormTitle: form.jaTitle || form.title,
        mode,
        completedAt: new Date().toISOString(),
        rawL,
        totalL,
        omissionsL,
        rawR,
        totalR,
        omissionsR,
        partStats,
        listeningElapsed,
        readingPartSeconds: { ...readingPartSeconds },
        readingUsed: Math.max(0, readingLimitSeconds - readingSecondsLeft),
        interruptions,
        recommendedPart,
      },
      outcomes,
    }
  }, [answers, form.id, form.jaTitle, form.title, interruptions, isDiagnostic, listeningElapsed, mode, questionMap, readingLimitSeconds, readingPartSeconds, readingSecondsLeft])

  const finishExam = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    window.clearTimeout(autoAdvanceRef.current)
    const { report, outcomes } = buildReport()
    setFinalReport(report)
    setStage('review')
    onClearCheckpoint?.()
    onComplete?.(report, outcomes)
  }, [buildReport, onClearCheckpoint, onComplete])

  useEffect(() => {
    if (stage !== 'reading' || !readingDeadlineMs) return undefined
    let lastMs = Date.now()
    const sync = () => {
      const now = Date.now()
      const left = Math.max(0, Math.ceil((readingDeadlineMs - now) / 1000))
      setReadingSecondsLeft(left)
      const dt = Math.max(0, Math.min(5, Math.round((now - lastMs) / 1000)))
      if (dt > 0) {
        lastMs = now
        const p = readingPartRef.current
        setReadingPartSeconds((prev) => ({ ...prev, [p]: (prev[p] || 0) + dt }))
      }
      if (left <= 0) finishExam()
    }
    sync()
    const id = window.setInterval(sync, 1000)
    return () => window.clearInterval(id)
  }, [finishExam, readingDeadlineMs, stage])

  const startFresh = () => {
    finishedRef.current = false
    setFinalReport(null)
    setAnswers({})
    setStepIdx(0)
    setListeningElapsed(0)
    setReadingPartSeconds({ 5: 0, 6: 0, 7: 0 })
    setInterruptions([])
    if (mode === 'reading') {
      setReadingDeadlineMs(Date.now() + readingLimitSeconds * 1000)
      setReadingSecondsLeft(readingLimitSeconds)
      setStage('reading')
    } else {
      setReadingDeadlineMs(null)
      setStage('listening')
    }
  }

  const resumeSaved = () => {
    if (!hasCheckpoint) return startFresh()
    finishedRef.current = false
    setAnswers(savedCheckpoint.answers || {})
    setStepIdx(savedCheckpoint.stepIdx || 0)
    setListeningElapsed(savedCheckpoint.listeningElapsed || 0)
    setReadingPartSeconds(savedCheckpoint.readingPartSeconds || { 5: 0, 6: 0, 7: 0 })
    setInterruptions([...(savedCheckpoint.interruptions || []), { at: new Date().toISOString(), reason: 'resumed', stepIdx: savedCheckpoint.stepIdx || 0 }])
    if (savedCheckpoint.stage === 'reading') {
      const dl = savedCheckpoint.readingDeadlineMs || Date.now() + readingLimitSeconds * 1000
      setReadingDeadlineMs(dl)
      setReadingSecondsLeft(Math.max(0, Math.ceil((dl - Date.now()) / 1000)))
      setStage('reading')
    } else if (savedCheckpoint.stage === 'transition') {
      setStage('transition')
    } else {
      setStage('listening')
    }
  }

  const nextListening = useCallback(() => {
    window.clearTimeout(autoAdvanceRef.current)
    if (stepIdx < listeningSteps.length - 1) setStepIdx((i) => i + 1)
    else if (mode === 'listening') finishExam()
    else setStage('transition')
  }, [finishExam, listeningSteps.length, mode, stepIdx])

  const beginReading = () => {
    setStepIdx(0)
    setReadingDeadlineMs(Date.now() + readingLimitSeconds * 1000)
    setReadingSecondsLeft(readingLimitSeconds)
    setStage('reading')
  }

  // SETUP SCREEN (calm prototype style)
  if (stage === 'setup') {
    const lCount = listeningSteps.reduce((n, s) => n + stepQuestions(s).length, 0)
    const rCount = readingSteps.reduce((n, s) => n + stepQuestions(s).length, 0)
    return (
      <div>
        <button type="button" className="back" onClick={onExit}>
          <ToeicIcon name="chevron-left" />
          <span>{ja ? '模擬試験' : 'Mock tests'}</span>
        </button>

        <h1 className="late">{ja ? form.jaTitle || form.title : form.title}</h1>
        <p className="late mute">
          {mode !== 'reading' ? `Listening ${lCount} Qs` : ''}
          {mode !== 'reading' && mode !== 'listening' ? ' · ' : ''}
          {mode !== 'listening' ? `Reading ${rCount} Qs (${Math.round(readingLimitSeconds / 60)} min)` : ''}
        </p>

        {exposedInfo && mode === 'full' && (
          <p className="late miss">
            {ja
              ? `注意: このフォームは以前にセクション模試 (${exposedInfo.via}) で使用済みです。`
              : `Note: This form was previously opened in a section mock (${exposedInfo.via}).`}
          </p>
        )}

        <div className="callout late">
          <h3>{ja ? '開始前チェック' : 'Before you begin'}</h3>
          <p>
            {ja
              ? 'リスニング音声は1回のみ再生されます。リーディングでは問題用紙に書き込まず、時間終了で自動提出されます。結果は素点（正答数・無回答数・パート別）で報告します。'
              : 'Each Listening recording plays once with no replay. Reading shares one deadline clock across Parts 5-7 and submits automatically at 00:00. Results report exact raw counts only.'}
          </p>
          {mode !== 'reading' && listeningSteps.some(step => isReviewRecordingHeld(step.data?.audioSrc)) && (
            <ToeicReviewAudioNotice language={language} />
          )}
          <div className="studyFoot">
            {mode !== 'reading' && (
              <button
                type="button"
                className="action ghost"
                onClick={() => {
                  playSoundCheckChime()
                  setSoundChecked(true)
                }}
              >
                <ToeicIcon name="volume-2" />
                <span>{soundChecked ? (ja ? '音声確認済み' : 'Sound checked') : (ja ? 'サウンドチェック' : 'Sound check')}</span>
              </button>
            )}
            <button type="button" className="action" onClick={startFresh}>
              <span>{ja ? '開始する' : 'Start test'}</span>
              <ToeicIcon name="arrow-right" />
            </button>
            {hasCheckpoint && (
              <button type="button" className="bare" onClick={resumeSaved}>
                <span>{ja ? '前回の途中から再開' : 'Resume unfinished attempt'}</span>
              </button>
            )}
            {isDiagnostic && onSkipDiagnostic && (
              <button type="button" className="bare" onClick={onSkipDiagnostic}>
                <span>{ja ? 'スキップする' : 'Skip'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // TRANSITION
  if (stage === 'transition') {
    return (
      <div className="callout late">
        <h2>{ja ? 'リスニング終了 · リーディングへ' : 'Listening complete · Reading next'}</h2>
        <p>
          {ja
            ? `リスニングの解答は確定しました。準備ができたら ${Math.round(readingLimitSeconds / 60)} 分のリーディングを開始してください。`
            : `Your Listening answers are locked. Start the ${Math.round(readingLimitSeconds / 60)}-minute Reading section when ready.`}
        </p>
        <div className="studyFoot">
          <button type="button" className="action" onClick={beginReading}>
            <span>{ja ? 'リーディングを開始' : 'Start Reading'}</span>
            <ToeicIcon name="arrow-right" />
          </button>
        </div>
      </div>
    )
  }

  // ACTIVE EXAM (.mockBar + .bookDesk)
  if ((stage === 'listening' || stage === 'reading') && currentStep) {
    const isListening = stage === 'listening'
    const stepsList = isListening ? listeningSteps : readingSteps
    const partMeta = toeicPartByNumber(currentStep.part)
    const allSectionQuestions = stepsList.flatMap((s) => stepQuestions(s).map((q) => ({ number: q.number, part: s.part })))

    return (
      <div>
        {nextListeningAudio && !isReviewRecordingHeld(nextListeningAudio) && <audio src={nextListeningAudio} preload="auto" style={{ display: 'none' }} />}

        <div className="mockBar split">
          <div>
            <small>
              {isListening ? 'Listening' : 'Reading'} · {stepIdx + 1} / {stepsList.length}
            </small>
            <h2>
              Part {currentStep.part} · {ja ? partMeta.jaName : partMeta.name}
            </h2>
          </div>
          <div className="line">
            <ToeicIcon name="timer" />
            <span>{isListening ? formatMmSs(listeningElapsed) : formatMmSs(readingSecondsLeft)}</span>
            <button type="button" className="round" aria-label="Exit test" onClick={onExit}>
              <ToeicIcon name="x" />
            </button>
          </div>
        </div>

        <div className="bookDesk">
          <section className={`booklet p${currentStep.part} zeroMark`} aria-label="Test booklet">
            <div className="directions" lang="en">
              <b>PART {currentStep.part}</b>
              <p>
                <b>Directions</b> &nbsp;{form.directions?.[String(currentStep.part)] || ORIGINAL_PART_DIRECTIONS[currentStep.part]}
              </p>
            </div>

            {currentStep.kind === 'part1' && (
              <div className="item">
                <b>{currentStep.data.number}.</b>
                <img className="bookPhoto" src={currentStep.data.photo.src} alt={currentStep.data.photo.alt} />
              </div>
            )}

            {currentStep.kind === 'part2' && (
              <div className="spoken" lang="en">
                <b>{currentStep.data.number}.</b>
                <span>Mark your choice on the answer sheet.</span>
              </div>
            )}

            {currentStep.kind === 'part34' && (
              <div>
                {currentStep.data.graphic && (
                  <div style={{ marginBottom: 16 }}>
                    <ToeicGraphicCard graphic={currentStep.data.graphic} showBridge={false} language={language} />
                  </div>
                )}
                <div className={`bookColumns p${currentStep.part}`}>
                  {currentStep.data.questions.map((q) => (
                    <div key={q.number} className="item" lang="en">
                      <b>{q.number}.</b>
                      <div>
                        <div>{q.prompt}</div>
                        {q.options.map((o) => (
                          <div key={o.key} className="printOption">
                            <span>({o.key})</span>
                            <span>{o.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStep.kind === 'part5' && (
              <div className="item" lang="en">
                <b>{currentStep.data.number}.</b>
                <div>
                  <div>{currentStep.data.sentence}</div>
                  {currentStep.data.options.map((o) => (
                    <div key={o.key} className="printOption">
                      <span>({o.key})</span>
                      <span>{o.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStep.kind === 'part6' && (
              <div>
                <p className="ref" lang="en">
                  <b>Questions {currentStep.range[0]}-{currentStep.range[1]}</b> refer to the following document.
                </p>
                <div className="paperDoc order" lang="en">
                  {currentStep.data.doc.meta?.length > 0 && (
                    <div className="from">
                      {currentStep.data.doc.meta.map(([k, v]) => (
                        <div key={k}><b>{k}:</b> {v}</div>
                      ))}
                    </div>
                  )}
                  {currentStep.data.doc.paragraphs.map((para, pi) => (
                    <p key={pi}>
                      {para.map((seg, si) =>
                        typeof seg === 'string' ? seg : seg.blank ? <span key={si} className="gap">-------<small>{seg.blank}.</small></span> : seg.text || '',
                      )}
                    </p>
                  ))}
                </div>
                <div className="bookColumns p6">
                  {currentStep.data.blanks.map((b) => (
                    <div key={b.number} className="item" lang="en">
                      <b>{b.number}.</b>
                      <div>
                        {b.options.map((o) => (
                          <div key={o.key} className="printOption">
                            <span>({o.key})</span>
                            <span>{o.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStep.kind === 'part7' && (
              <div className="spread">
                <div>
                  <p className="ref" lang="en">
                    <b>Questions {currentStep.range[0]}-{currentStep.range[1]}</b> refer to the following {currentStep.data.docs.length > 1 ? 'documents' : 'document'}.
                  </p>
                  {currentStep.data.docs.map((doc) => (
                    <PaperDocCompact key={doc.id} doc={doc} />
                  ))}
                </div>
                <div className="bookColumns p7">
                  {currentStep.data.questions.map((q) => (
                    <div key={q.number} className="item" lang="en">
                      <b>{q.number}.</b>
                      <div>
                        <div>{q.prompt}</div>
                        {q.options.map((o) => (
                          <div key={o.key} className="printOption">
                            <span>({o.key})</span>
                            <span>{o.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="split studyFoot">
              {!isListening ? (
                <button type="button" className="bare" disabled={stepIdx === 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))}>
                  <ToeicIcon name="chevron-left" />
                  <span>{ja ? '前へ' : 'Previous'}</span>
                </button>
              ) : (
                <span className="sm mute">{ja ? 'リスニングは前へ戻れません' : 'Listening moves forward only'}</span>
              )}

              {isListening ? (
                <button type="button" className="bare" onClick={nextListening}>
                  <span>{stepIdx < listeningSteps.length - 1 ? (ja ? '次へ' : 'Next') : (ja ? 'リーディングへ' : 'Finish Listening')}</span>
                  <ToeicIcon name="chevron-right" />
                </button>
              ) : stepIdx < readingSteps.length - 1 ? (
                <button type="button" className="bare" onClick={() => setStepIdx((i) => i + 1)}>
                  <span>{ja ? '次へ' : 'Next'}</span>
                  <ToeicIcon name="chevron-right" />
                </button>
              ) : (
                <button type="button" className="bare" onClick={finishExam}>
                  <span>{ja ? '提出する' : 'Submit test'}</span>
                  <ToeicIcon name="arrow-right" />
                </button>
              )}
            </div>
          </section>

          <section className="sheet" aria-label="Answer sheet">
            {isListening && currentStep.data.audioSrc && (
              <ToeicWaveformPlayer
                key={currentStep.id}
                src={currentStep.data.audioSrc}
                singlePlay={true}
                autoPlay={true}
                language={language}
                onEnded={() => {
                  autoAdvanceRef.current = window.setTimeout(() => nextListening(), 2200)
                }}
              />
            )}

            <div className="sheetTitle">
              <h3>{ja ? '解答用紙' : 'Answer sheet'}</h3>
              <span className="sm mute">
                {allSectionQuestions.filter((q) => Boolean(answers[q.number])).length} / {allSectionQuestions.length}
              </span>
            </div>

            <div className="bubblesheet">
              {activeQuestions.map((q) => {
                const letters = currentStep.part === 2 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D']
                return (
                  <div key={q.number} className="sheetRow current" role="group" aria-label={`Question ${q.number}`}>
                    <b>{q.number}</b>
                    {letters.map((l) => (
                      <button
                        key={l}
                        type="button"
                        className="oval"
                        aria-pressed={answers[q.number] === l}
                        aria-label={`${q.number} ${l}`}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.number]: l }))}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              className="action gradeBtn"
              onClick={() => {
                if (isListening && (mode === 'full' || isDiagnostic)) setStage('transition')
                else finishExam()
              }}
            >
              <span>
                {isListening && (mode === 'full' || isDiagnostic)
                  ? (ja ? 'リーディングへ' : 'Reading section')
                  : (ja ? '提出して採点' : 'Submit test')}
              </span>
              <ToeicIcon name="arrow-right" />
            </button>
          </section>
        </div>
      </div>
    )
  }

  // RESULTS (Exact Prototype results() flat folds - honest raw counts only!)
  const report = finalReport
  if (!report) return null
  const activeParts = [1, 2, 3, 4, 5, 6, 7].filter((p) => report.partStats[p]?.total > 0)

  return (
    <div>
      <button type="button" className="back" onClick={onExit}>
        <ToeicIcon name="chevron-left" />
        <span>{ja ? '模擬試験' : 'Mock tests'}</span>
      </button>

      <h1 className="late">{ja ? '採点結果（素点）' : 'Your results'}</h1>
      <div className="split late">
        <h2>
          {report.rawL + report.rawR} / {report.totalL + report.totalR} {ja ? '正解' : 'correct'}
        </h2>
        <div className="line">
          <ToeicIcon name="timer" />
          <span>{formatMmSs(report.listeningElapsed + report.readingUsed)}</span>
        </div>
      </div>
      <p className="mute sm late">
        {report.totalL > 0 ? `Listening ${report.rawL}/${report.totalL} (${report.omissionsL} blank)` : ''}
        {report.totalL > 0 && report.totalR > 0 ? ' · ' : ''}
        {report.totalR > 0 ? `Reading ${report.rawR}/${report.totalR} (${report.omissionsR} blank)` : ''}
        {report.interruptions.length > 0 ? ` · ${report.interruptions.length} interruptions logged` : ''}
      </p>
      <p className="mute sm" style={{ marginTop: 4 }}>
        {ja
          ? 'Articoでは正確な素点のみを表示します。パートを開いて全問の解説を確認できます。'
          : 'Artico reports raw counts only (official 10-990 scores are equated by ETS). Open any part below to review answers.'}
      </p>

      {activeParts.map((p) => {
        const st = report.partStats[p]
        const partMeta = toeicPartByNumber(p)
        const partItems = Array.from(questionMap.values()).filter((q) => q.part === p)
        return (
          <details key={p} className="fold">
            <summary>
              <span>
                Part {p} · {ja ? partMeta.jaName : partMeta.name} &nbsp;&nbsp; {st.correct} / {st.total}
              </span>
              <ToeicIcon name="chevron-down" />
            </summary>
            <div>
              {partItems.map((q) => {
                const user = answers[q.number]
                const correctOpt = q.options.find((o) => o.key === q.correctKey)
                return (
                  <div key={q.number} className="ansReview">
                    <div className="line">
                      <b>{q.number}.</b>
                      <span className="verdict">
                        {user && user !== q.correctKey && <span className="miss">{ja ? `選択 ${user}` : `You chose ${user}`}</span>}
                        <span className="graded">{user === q.correctKey ? `${q.correctKey} ✓` : `${ja ? '正解' : 'Correct'} ${q.correctKey}`}</span>
                      </span>
                    </div>
                    {(q.promptText || q.prompt || q.sentence) && <p lang="en">{q.promptText || q.prompt || q.sentence}</p>}
                    <div className="solution">
                      <b>{q.correctKey}</b> &nbsp; <span lang="en">{correctOpt?.text}</span>
                    </div>
                    <p>{ja ? correctOpt?.jaExplain || correctOpt?.explain : correctOpt?.explain}</p>
                  </div>
                )
              })}
              <a href={toeicHash(partMeta.section, { mode: 'study', part: p })} className="bare">
                <span>{ja ? `Part ${p} を復習する` : `Study Part ${p}`}</span>
                <ToeicIcon name="arrow-right" />
              </a>
            </div>
          </details>
        )
      })}
    </div>
  )
}
