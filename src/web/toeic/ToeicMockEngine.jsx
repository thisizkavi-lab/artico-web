import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { isReviewRecordingHeld } from './reviewRecordings'
import ToeicReviewAudioNotice from './components/ToeicReviewAudioNotice'
import ToeicIcon from './components/ToeicIcons'
import ToeicWaveformPlayer from './components/ToeicWaveformPlayer'
import ToeicGraphicCard from './components/ToeicGraphicCard'
import {
  ETS_PART_DIRECTIONS,
  EtsBookletFooter,
  EtsDirectionsBox,
  EtsDocument,
  EtsQuestionItem,
  EtsReferenceLine,
} from './components/ToeicEtsBooklet'
import { formatMmSs } from './toeicState'
import { toeicHash, toeicPartByNumber } from './toeicNavigation'

const FULL_READING_LIMIT_SECONDS = 75 * 60
const DIAGNOSTIC_READING_LIMIT_SECONDS = 15 * 60
const PART5_PER_PAGE = 6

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
  const p5 = reading.part5 || []
  for (let i = 0; i < p5.length; i += PART5_PER_PAGE) {
    const chunk = p5.slice(i, i + PART5_PER_PAGE)
    steps.push({
      id: `r-p5-${chunk[0].number}-${chunk[chunk.length - 1].number}`,
      part: 5,
      kind: 'part5page',
      range: [chunk[0].number, chunk[chunk.length - 1].number],
      data: { items: chunk },
    })
  }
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
  if (step.kind === 'part5page') return step.data.items || []
  if (step.kind === 'part6') return step.data.blanks || []
  return step.data.questions || []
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
  const sheetListRef = useRef(null)
  const activeSheetRowRef = useRef(null)
  const saveCheckpointRef = useRef(onSaveCheckpoint)
  saveCheckpointRef.current = onSaveCheckpoint

  const stepsList = stage === 'listening' ? listeningSteps : stage === 'reading' ? readingSteps : []
  const safeStepIdx = Math.min(stepIdx, Math.max(0, stepsList.length - 1))
  const currentStep = stepsList[safeStepIdx] || null
  const activeQuestions = useMemo(() => stepQuestions(currentStep), [currentStep])
  const activeNumberSet = useMemo(() => new Set(activeQuestions.map((q) => q.number)), [activeQuestions])
  const firstActiveNumber = activeQuestions[0]?.number ?? null
  const nextListeningAudio =
    stage === 'listening' && safeStepIdx + 1 < listeningSteps.length ? listeningSteps[safeStepIdx + 1]?.data?.audioSrc || null : null

  // Map each question number in Reading to its step index so clicking any row on the OMR sheet jumps straight there
  const readingStepByQuestion = useMemo(() => {
    const map = new Map()
    readingSteps.forEach((step, idx) => {
      for (const q of stepQuestions(step)) map.set(q.number, idx)
    })
    return map
  }, [readingSteps])

  const allSectionQuestions = useMemo(
    () => stepsList.flatMap((s) => stepQuestions(s).map((q) => ({ number: q.number, part: s.part }))),
    [stepsList],
  )

  const part2Block = useMemo(() => {
    if (!currentStep || currentStep.kind !== 'part2') return []
    const p2Items = form.listening?.part2 || []
    const idxInP2 = p2Items.findIndex((x) => x.number === currentStep.data.number)
    const blockStart = Math.floor(Math.max(0, idxInP2) / 10) * 10
    return p2Items.slice(blockStart, blockStart + 10)
  }, [currentStep, form.listening])

  const sheetParts = useMemo(() => {
    const groups = []
    for (const q of allSectionQuestions) {
      const last = groups[groups.length - 1]
      if (!last || last.part !== q.part) groups.push({ part: q.part, items: [q] })
      else last.items.push(q)
    }
    return groups
  }, [allSectionQuestions])

  // Auto-scroll the active OMR row smoothly into center when changing steps
  useEffect(() => {
    const list = sheetListRef.current
    const row = activeSheetRowRef.current
    if (!list || !row) return
    const listRect = list.getBoundingClientRect()
    const rowRect = row.getBoundingClientRect()
    const delta = (rowRect.top - listRect.top) - list.clientHeight / 2 + rowRect.height / 2
    list.scrollTop = Math.max(0, list.scrollTop + delta)
  }, [firstActiveNumber, stage])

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
      stepIdx: safeStepIdx,
      answers,
      listeningElapsed,
      readingDeadlineMs,
      readingPartSeconds,
      interruptions,
    })
  }, [answers, form.id, interruptions, launcherId, listeningElapsed, mode, readingDeadlineMs, readingPartSeconds, safeStepIdx, stage])

  useEffect(() => {
    if (stage !== 'listening') return undefined
    const id = window.setInterval(() => setListeningElapsed((p) => p + 1), 1000)
    const onVis = () => {
      if (document.hidden) {
        setInterruptions((prev) => [...prev, { at: new Date().toISOString(), reason: 'tab-hidden', stepIdx: safeStepIdx }])
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [stage, safeStepIdx])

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
    setListeningElapsed(savedCheckpoint.listeningElapsed || 0)
    setReadingPartSeconds(savedCheckpoint.readingPartSeconds || { 5: 0, 6: 0, 7: 0 })
    setInterruptions([...(savedCheckpoint.interruptions || []), { at: new Date().toISOString(), reason: 'resumed', stepIdx: savedCheckpoint.stepIdx || 0 }])
    if (savedCheckpoint.stage === 'reading') {
      const clampedIdx = Math.min(savedCheckpoint.stepIdx || 0, Math.max(0, readingSteps.length - 1))
      setStepIdx(clampedIdx)
      const dl = savedCheckpoint.readingDeadlineMs || Date.now() + readingLimitSeconds * 1000
      setReadingDeadlineMs(dl)
      setReadingSecondsLeft(Math.max(0, Math.ceil((dl - Date.now()) / 1000)))
      setStage('reading')
    } else if (savedCheckpoint.stage === 'transition') {
      setStepIdx(0)
      setStage('transition')
    } else {
      const clampedIdx = Math.min(savedCheckpoint.stepIdx || 0, Math.max(0, listeningSteps.length - 1))
      setStepIdx(clampedIdx)
      setStage('listening')
    }
  }

  const nextListening = useCallback(() => {
    window.clearTimeout(autoAdvanceRef.current)
    if (safeStepIdx < listeningSteps.length - 1) setStepIdx(safeStepIdx + 1)
    else if (mode === 'listening') finishExam()
    else setStage('transition')
  }, [finishExam, listeningSteps.length, mode, safeStepIdx])

  const beginReading = () => {
    setStepIdx(0)
    setReadingDeadlineMs(Date.now() + readingLimitSeconds * 1000)
    setReadingSecondsLeft(readingLimitSeconds)
    setStage('reading')
  }

  // SETUP SCREEN (Official ETS Test Book Cover layout)
  if (stage === 'setup') {
    const lCount = listeningSteps.reduce((n, s) => n + stepQuestions(s).length, 0)
    const rCount = readingSteps.reduce((n, s) => n + stepQuestions(s).length, 0)
    return (
      <div>
        <button type="button" className="back" onClick={onExit}>
          <ToeicIcon name="chevron-left" />
          <span>{ja ? '模擬試験' : 'Mock tests'}</span>
        </button>

        <section className="ets-cover-card" aria-label={form.title}>
          <div className="ets-cover-top">
            <div>
              <div className="ets-cover-form">{form.code || form.id.toUpperCase()}</div>
              <h1 className="ets-cover-title">
                {ja ? form.jaTitle || form.title : form.title}
              </h1>
            </div>
            <div className="ets-cover-icons" aria-hidden="true">
              {mode !== 'reading' && (
                <span className="ets-cover-icon-box">
                  <ToeicIcon name="headphones" />
                </span>
              )}
              {mode !== 'reading' && mode !== 'listening' && <b>+</b>}
              {mode !== 'listening' && (
                <span className="ets-cover-icon-box">
                  <ToeicIcon name="book-open" />
                </span>
              )}
            </div>
          </div>

          <div className="ets-cover-grid">
            {mode !== 'reading' && (
              <div className="ets-cover-sec">
                <strong>LISTENING TEST</strong>
                <span>
                  {lCount} questions · Parts 1-4 · {isDiagnostic ? '~10 min' : '~45 min'}
                </span>
              </div>
            )}
            {mode !== 'listening' && (
              <div className="ets-cover-sec">
                <strong>READING TEST</strong>
                <span>
                  {rCount} questions · Parts 5-7 · {Math.round(readingLimitSeconds / 60)} min
                </span>
              </div>
            )}
          </div>

          {exposedInfo && mode === 'full' && (
            <p className="miss sm" style={{ marginBottom: 12 }}>
              {ja
                ? `注意: このフォームは以前にセクション模試 (${exposedInfo.via}) で使用済みです。`
                : `Note: This form was previously opened in a section mock (${exposedInfo.via}).`}
            </p>
          )}

          <p className="ets-cover-rules">
            {ja
              ? 'リスニング音声は1回のみ再生されます。リーディングは1つの制限時間をPart 5-7で共有し、解答用紙の番号から自由に問題へ戻れます。'
              : 'Each Listening recording plays once with no replay. Reading shares one clock across Parts 5-7 and lets you jump back to any question from the answer sheet.'}
          </p>

          {mode !== 'reading' && listeningSteps.some((step) => isReviewRecordingHeld(step.data?.audioSrc)) && (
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
              <span>{ja ? 'テストを開始' : 'Start test'}</span>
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
        </section>
      </div>
    )
  }

  // TRANSITION
  if (stage === 'transition') {
    return (
      <section className="ets-cover-card">
        <div className="ets-section-head">END OF LISTENING TEST</div>
        <p className="ets-cover-rules" style={{ marginTop: 10 }}>
          {ja
            ? `リスニングの解答は確定しました。準備ができたら ${Math.round(readingLimitSeconds / 60)} 分のリーディング（Part 5-7）を開始してください。`
            : `Your Listening answers are locked. Turn to Part 5 to begin the ${Math.round(readingLimitSeconds / 60)}-minute Reading test.`}
        </p>
        <div className="studyFoot">
          <button type="button" className="action" onClick={beginReading}>
            <span>{ja ? 'リーディングを開始' : 'Turn to Part 5'}</span>
            <ToeicIcon name="arrow-right" />
          </button>
        </div>
      </section>
    )
  }

  // ACTIVE EXAM (.mockBar + .bookDesk.ets-desk)
  if ((stage === 'listening' || stage === 'reading') && currentStep) {
    const isListening = stage === 'listening'
    const partMeta = toeicPartByNumber(currentStep.part)
    const isFirstStepOfPart = safeStepIdx === 0 || stepsList[safeStepIdx - 1]?.part !== currentStep.part
    const isFirstStepOfSection = safeStepIdx === 0
    const isLastStepOfSection = safeStepIdx === stepsList.length - 1

    const bookletPageNum = isListening ? safeStepIdx + 2 : listeningSteps.length + safeStepIdx + 2

    return (
      <div>
        {nextListeningAudio && !isReviewRecordingHeld(nextListeningAudio) && (
          <audio src={nextListeningAudio} preload="auto" style={{ display: 'none' }} />
        )}

        <div className="mockBar split">
          <div>
            <small>
              {isListening ? 'Listening Test' : 'Reading Test'} · Page {safeStepIdx + 1} / {stepsList.length}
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

        <div className="bookDesk ets-desk">
          <section className={`booklet ets-booklet p${currentStep.part} zeroMark`} aria-label="Test booklet">
            {isFirstStepOfPart ? (
              <EtsDirectionsBox
                part={currentStep.part}
                sectionStart={isFirstStepOfSection ? (isListening ? 'listening' : 'reading') : null}
                directions={form.directions?.[String(currentStep.part)] || ETS_PART_DIRECTIONS[currentStep.part]}
              />
            ) : (
              <div className="ets-part-kicker">PART {currentStep.part}</div>
            )}

            {currentStep.kind === 'part1' && (
              <div className="ets-p1-stack">
                <div className="ets-p1-item">
                  <b className="ets-p1-num">{currentStep.data.number}.</b>
                  <div>
                    <img
                      className="ets-p1-photo"
                      src={currentStep.data.photo.src}
                      alt={currentStep.data.photo.alt}
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep.kind === 'part2' && (
              <div className="ets-p2-list" lang="en">
                {part2Block.map((it) => {
                  const isActive = it.number === currentStep.data.number
                  return (
                    <div key={it.number} className={`ets-p2-row${isActive ? ' is-active' : ''}`}>
                      <b>{it.number}.</b>
                      <span>Mark your answer on your answer sheet.</span>
                    </div>
                  )
                })}
              </div>
            )}

            {currentStep.kind === 'part34' && (
              currentStep.data.graphic ? (
                <div className="ets-p34-with-graphic">
                  <ToeicGraphicCard graphic={currentStep.data.graphic} showBridge={false} language={language} />
                  <div className="ets-q-stack">
                    {currentStep.data.questions.map((q) => (
                      <EtsQuestionItem key={q.number} number={q.number} prompt={q.prompt} options={q.options} />
                    ))}
                    <div className="ets-set-rule" aria-hidden="true" />
                  </div>
                </div>
              ) : (
                <div className="ets-q-stack">
                  {currentStep.data.questions.map((q) => (
                    <EtsQuestionItem key={q.number} number={q.number} prompt={q.prompt} options={q.options} />
                  ))}
                  <div className="ets-set-rule" aria-hidden="true" />
                </div>
              )
            )}

            {currentStep.kind === 'part5page' && (
              <div className="ets-q-grid-2">
                {currentStep.data.items.map((item) => (
                  <EtsQuestionItem
                    key={item.number}
                    number={item.number}
                    sentence={item.sentence}
                    options={item.options}
                  />
                ))}
              </div>
            )}

            {currentStep.kind === 'part6' && (
              <div>
                <EtsReferenceLine range={currentStep.range} docs={[currentStep.data.doc]} />
                <EtsDocument doc={currentStep.data.doc} isPart6={true} blanks={currentStep.data.blanks} />
                <div className="ets-q-grid-2">
                  {currentStep.data.blanks.map((b) => (
                    <EtsQuestionItem key={b.number} number={b.number} options={b.options} />
                  ))}
                </div>
              </div>
            )}

            {currentStep.kind === 'part7' && (
              currentStep.data.docs.length === 1 ? (
                <div className="ets-p7-single">
                  <EtsReferenceLine range={currentStep.range} docs={currentStep.data.docs} />
                  <EtsDocument doc={currentStep.data.docs[0]} />
                  <div className="ets-q-grid-2">
                    {currentStep.data.questions.map((q) => (
                      <EtsQuestionItem key={q.number} number={q.number} prompt={q.prompt} options={q.options} />
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <EtsReferenceLine range={currentStep.range} docs={currentStep.data.docs} />
                  <div className="ets-p7-spread">
                    <div>
                      {currentStep.data.docs.map((doc) => (
                        <EtsDocument key={doc.id} doc={doc} />
                      ))}
                    </div>
                    <div className="ets-q-stack">
                      {currentStep.data.questions.map((q) => (
                        <EtsQuestionItem key={q.number} number={q.number} prompt={q.prompt} options={q.options} />
                      ))}
                    </div>
                  </div>
                </div>
              )
            )}

            <EtsBookletFooter
              pageNumber={bookletPageNum}
              showPrev={!isListening && safeStepIdx > 0}
              onPrev={() => setStepIdx(Math.max(0, safeStepIdx - 1))}
              showGoOn={true}
              onGoOn={
                isListening
                  ? nextListening
                  : !isLastStepOfSection
                    ? () => setStepIdx(safeStepIdx + 1)
                    : finishExam
              }
              goOnLabel={
                !isLastStepOfSection
                  ? 'GO ON TO THE NEXT PAGE'
                  : isListening
                    ? (mode === 'listening' ? 'FINISH LISTENING' : 'TURN TO PART 5')
                    : 'SUBMIT TEST'
              }
              endBanner={isLastStepOfSection ? (isListening ? 'listening' : 'reading') : null}
            />
          </section>

          <section className="sheet ets-sheet" aria-label="Answer sheet">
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

            <div className="ets-sheet-head">
              <h3>{ja ? '解答用紙' : 'Answer Sheet'}</h3>
              <span>
                {allSectionQuestions.filter((q) => Boolean(answers[q.number])).length} / {allSectionQuestions.length}
              </span>
            </div>

            <div ref={sheetListRef} className="bubblesheet">
              {sheetParts.map((group) => (
                <div key={group.part}>
                  <div className="ets-sheet-part">PART {group.part}</div>
                  {group.items.map((q) => {
                    const letters = q.part === 2 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D']
                    const isCurrent = activeNumberSet.has(q.number)
                    const isFirstCurrent = q.number === firstActiveNumber
                    const canJump = !isListening && readingStepByQuestion.has(q.number)
                    const canMark = !isListening || isCurrent
                    return (
                      <div
                        key={q.number}
                        ref={isFirstCurrent ? activeSheetRowRef : undefined}
                        className={`sheetRow${isCurrent ? ' current' : ''}`}
                        role="group"
                        aria-label={`Question ${q.number}`}
                      >
                        <button
                          type="button"
                          className="sheetRowNum"
                          disabled={!canJump}
                          onClick={() => {
                            if (canJump) setStepIdx(readingStepByQuestion.get(q.number))
                          }}
                          title={canJump ? `Jump to Question ${q.number}` : undefined}
                        >
                          {q.number}
                        </button>
                        {letters.map((l) => (
                          <button
                            key={l}
                            type="button"
                            className="oval"
                            disabled={!canMark}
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
              ))}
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

  // RESULTS (honest raw counts only)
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
