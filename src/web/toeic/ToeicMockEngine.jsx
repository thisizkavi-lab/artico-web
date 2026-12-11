import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Part1PhotoStudio from './components/Part1PhotoStudio'
import Part2ResponseLab from './components/Part2ResponseLab'
import ToeicAudioConsole from './components/ToeicAudioConsole'
import ToeicGraphicCard from './components/ToeicGraphicCard'
import Part5SentenceParser from './components/Part5SentenceParser'
import Part6CohesionDesk from './components/Part6CohesionDesk'
import RealisticDocumentCard from './components/RealisticDocumentCard'
import ToeicOmrSheet from './components/ToeicOmrSheet'
import {
  formatMmSs,
  iibcLevelForScore,
  indicativeSectionBand,
} from './toeicState'
import { toeicHash } from './toeicNavigation'
import { getStudyLessonById } from './study/index'

const READING_LIMIT_SECONDS = 75 * 60

const KEY_TO_CHOICE = {
  a: 'A',
  A: 'A',
  '1': 'A',
  b: 'B',
  B: 'B',
  '2': 'B',
  c: 'C',
  C: 'C',
  '3': 'C',
  d: 'D',
  D: 'D',
  '4': 'D',
}

function buildListeningSteps(listening) {
  const steps = []
  for (const item of listening.part1) {
    steps.push({ id: `l-q${item.number}`, part: 1, kind: 'part1', range: [item.number, item.number], data: item })
  }
  for (const item of listening.part2) {
    steps.push({ id: `l-q${item.number}`, part: 2, kind: 'part2', range: [item.number, item.number], data: item })
  }
  for (const set of listening.part3) {
    steps.push({ id: set.id, part: 3, kind: 'part34', range: set.range, data: set })
  }
  for (const set of listening.part4) {
    steps.push({ id: set.id, part: 4, kind: 'part34', range: set.range, data: set })
  }
  return steps
}

function buildReadingSteps(reading) {
  const steps = []
  for (const item of reading.part5) {
    steps.push({ id: `r-q${item.number}`, part: 5, kind: 'part5', range: [item.number, item.number], data: item })
  }
  for (const set of reading.part6) {
    steps.push({ id: set.id, part: 6, kind: 'part6', range: set.range, data: set })
  }
  for (const set of reading.part7) {
    steps.push({ id: set.id, part: 7, kind: 'part7', range: set.range, data: set })
  }
  return steps
}

function flattenQuestionMap(listening, reading) {
  const map = new Map()
  if (listening) {
    for (const q of listening.part1) map.set(q.number, { ...q, section: 'listening', part: 1 })
    for (const q of listening.part2) map.set(q.number, { ...q, section: 'listening', part: 2 })
    for (const s of listening.part3) {
      for (const q of s.questions) map.set(q.number, { ...q, section: 'listening', part: 3, set: s })
    }
    for (const s of listening.part4) {
      for (const q of s.questions) map.set(q.number, { ...q, section: 'listening', part: 4, set: s })
    }
  }
  if (reading) {
    for (const q of reading.part5) map.set(q.number, { ...q, section: 'reading', part: 5 })
    for (const s of reading.part6) {
      for (const b of s.blanks) map.set(b.number, { ...b, section: 'reading', part: 6, set: s })
    }
    for (const s of reading.part7) {
      for (const q of s.questions) map.set(q.number, { ...q, section: 'reading', part: 7, set: s })
    }
  }
  return map
}

function stepQuestionList(step) {
  if (!step) return []
  if (step.kind === 'part1' || step.kind === 'part2' || step.kind === 'part5') {
    return [step.data]
  }
  if (step.kind === 'part6') return step.data.blanks || []
  return step.data.questions || []
}

function ReviewQuestionRow({ q, picked, language }) {
  const ja = language === 'ja'
  const isCorrect = picked === q.correctKey
  return (
    <div className="tc-review-q">
      <div className="tc-review-q-head">
        <div className="tc-item-meta">
          <strong>Q{q.number} · Part {q.part}</strong>
          <span className={isCorrect ? 'tc-review-status-ok' : 'tc-review-status-err'}>
            {isCorrect
              ? (ja ? `正解 (${q.correctKey})` : `Correct (${q.correctKey})`)
              : `${ja ? '選択' : 'Yours'}: ${picked || '-'} · ${ja ? '正解' : 'Answer'}: ${q.correctKey}`}
          </span>
          {q.skillTag && <span>· {ja ? q.jaSkillTag || q.skillTag : q.skillTag}</span>}
        </div>
        {q.remedialLessonId && (
          <a
            className="tc-btn tc-btn-sm"
            href={toeicHash(q.section, { mode: 'study', lesson: q.remedialLessonId })}
          >
            {ja ? '関連レッスン →' : 'Study Lesson →'}
          </a>
        )}
      </div>

      {q.promptText && (
        <p className="tc-q-prompt" lang="en">{q.promptText}</p>
      )}
      {q.sentence && (
        <p className="tc-sentence-prompt" lang="en">{q.sentence}</p>
      )}
      {q.prompt && (
        <p className="tc-q-prompt" lang="en">{q.prompt}</p>
      )}

      <div className="tc-options">
        {q.options.map((opt) => {
          const cls = `tc-option tc-option-static${opt.key === q.correctKey ? ' is-correct' : ''}${picked === opt.key && opt.key !== q.correctKey ? ' is-wrong' : ''}`
          return (
            <div key={opt.key} className={cls}>
              <span className="tc-option-key">{opt.key}</span>
              <span className="tc-option-body">
                <span
                  lang="en"
                  className={opt.key === q.correctKey ? 'tc-option-text-strong' : undefined}
                >
                  {opt.text}
                </span>
                <span className="tc-option-explain">
                  {ja ? opt.jaExplain || opt.explain : opt.explain}
                </span>
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function formatSetTypeLabel(setType, ja) {
  if (setType === 'double') return ja ? 'ダブル文書' : 'Double Passage'
  if (setType === 'triple') return ja ? 'トリプル文書' : 'Triple Passage'
  return ja ? 'シングル文書' : 'Single Passage'
}

function Part7ReviewItem({ set, matchingQuestions, answers, language }) {
  const ja = language === 'ja'
  const [docIdx, setDocIdx] = useState(0)
  const rangeLabel = `Q${set.range[0]}-Q${set.range[1]}`
  const evidence = useMemo(
    () => matchingQuestions.flatMap((item) => item.evidence || []),
    [matchingQuestions],
  )
  return (
    <article className="tc-review-item">
      <div className="tc-review-q-head">
        <div className="tc-item-meta">
          <strong>Part 7 · {formatSetTypeLabel(set.setType, ja)} · {rangeLabel}</strong>
        </div>
        {set.docs.length > 1 && (
          <div
            className="tc-filter-row"
            role="tablist"
            aria-label={ja ? `文書切り替え ${rangeLabel}` : `Review documents ${rangeLabel}`}
          >
            {set.docs.map((doc, idx) => (
              <button
                key={doc.id}
                type="button"
                role="tab"
                aria-selected={docIdx === idx}
                className={`tc-part-tab${docIdx === idx ? ' is-active' : ''}`}
                onClick={() => setDocIdx(idx)}
              >
                {doc.tabLabel || `Doc ${idx + 1}`}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="tc-stimulus-split">
        <RealisticDocumentCard
          doc={set.docs[docIdx] || set.docs[0]}
          evidenceHighlights={evidence}
          allowHighlights={true}
          zeroMarkExam={false}
        />
        <div className="tc-review-q-list">
          {matchingQuestions.map((q) => (
            <ReviewQuestionRow key={q.number} q={q} picked={answers[q.number]} language={language} />
          ))}
        </div>
      </div>
    </article>
  )
}

export default function ToeicMockEngine({
  form,
  mode = 'full',
  onComplete,
  onExit,
  language = 'en',
}) {
  const ja = language === 'ja'
  const listeningSteps = useMemo(() => (form.listening ? buildListeningSteps(form.listening) : []), [form.listening])
  const readingSteps = useMemo(() => (form.reading ? buildReadingSteps(form.reading) : []), [form.reading])
  const questionMap = useMemo(() => flattenQuestionMap(form.listening, form.reading), [form.listening, form.reading])

  const [stage, setStage] = useState(() => (mode === 'reading' ? 'reading' : 'listening'))
  const [timerStarted, setTimerStarted] = useState(false)
  const [stepIdx, setStepIdx] = useState(0)
  const [subIdx, setSubIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [activeDocIdx, setActiveDocIdx] = useState(0)
  const [omrOpen, setOmrOpen] = useState(true)
  const [confirmSubmit, setConfirmSubmit] = useState(false)
  const [finalReport, setFinalReport] = useState(null)

  const finishedRef = useRef(false)

  const [listeningElapsed, setListeningElapsed] = useState(0)
  const [readingSecondsLeft, setReadingSecondsLeft] = useState(READING_LIMIT_SECONDS)
  const [readingPartSeconds, setReadingPartSeconds] = useState({ 5: 0, 6: 0, 7: 0 })
  const [reviewPartFilter, setReviewPartFilter] = useState('all')
  const [reviewOnlyMissed, setReviewOnlyMissed] = useState(false)

  const currentStep =
    stage === 'listening'
      ? listeningSteps[stepIdx]
      : stage === 'reading'
        ? readingSteps[stepIdx]
        : null

  const activeQuestions = useMemo(() => stepQuestionList(currentStep), [currentStep])

  const currentReadingPartRef = useRef(5)
  useEffect(() => {
    if (stage === 'reading' && currentStep) {
      currentReadingPartRef.current = currentStep.part
    }
  }, [stage, currentStep])

  useEffect(() => {
    if (stage !== 'listening' || !timerStarted) return undefined
    const id = window.setInterval(() => {
      setListeningElapsed((prev) => prev + 1)
    }, 1000)
    return () => window.clearInterval(id)
  }, [stage, timerStarted])

  useEffect(() => {
    if (stage !== 'reading' || !timerStarted) return undefined
    const id = window.setInterval(() => {
      setReadingSecondsLeft((prev) => Math.max(0, prev - 1))
      const activePart = currentReadingPartRef.current
      if (activePart === 5 || activePart === 6 || activePart === 7) {
        setReadingPartSeconds((prev) => ({ ...prev, [activePart]: (prev[activePart] || 0) + 1 }))
      }
    }, 1000)
    return () => window.clearInterval(id)
  }, [stage, timerStarted])

  const buildDiagnosticReportSnapshot = useCallback(() => {
    const partStats = {}
    for (const p of [1, 2, 3, 4, 5, 6, 7]) {
      partStats[p] = { part: p, correct: 0, total: 0, answered: 0 }
    }
    const remedialCounts = {}
    let rawL = 0
    let totalL = 0
    let rawR = 0
    let totalR = 0

    for (const [num, meta] of questionMap.entries()) {
      if (mode === 'listening' && meta.section !== 'listening') continue
      if (mode === 'reading' && meta.section !== 'reading') continue
      const picked = answers[num]
      const ok = picked === meta.correctKey
      partStats[meta.part].total += 1
      if (picked) partStats[meta.part].answered += 1
      if (ok) partStats[meta.part].correct += 1
      else if (meta.remedialLessonId) {
        remedialCounts[meta.remedialLessonId] = (remedialCounts[meta.remedialLessonId] || 0) + 1
      }
      if (meta.section === 'listening') {
        totalL += 1
        if (ok) rawL += 1
      } else {
        totalR += 1
        if (ok) rawR += 1
      }
    }

    const lBand = totalL > 0 ? indicativeSectionBand(rawL, totalL, 'listening') : null
    const rBand = totalR > 0 ? indicativeSectionBand(rawR, totalR, 'reading') : null
    const totalLow = (lBand?.low || 0) + (rBand?.low || 0)
    const totalHigh = (lBand?.high || 0) + (rBand?.high || 0)
    const topRemedials = Object.entries(remedialCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lessonId, missed]) => ({ lessonId, missed }))

    return {
      id: `${form.id}-${mode}-${Date.now()}`,
      formId: form.id,
      formTitle: form.title,
      jaFormTitle: form.jaTitle,
      mode,
      completedAt: new Date().toISOString(),
      rawL,
      totalL,
      rawR,
      totalR,
      lBand,
      rBand,
      totalLow,
      totalHigh,
      partStats,
      listeningElapsed,
      readingPartSeconds: { ...readingPartSeconds },
      readingUsed: READING_LIMIT_SECONDS - readingSecondsLeft,
      topRemedials,
    }
  }, [answers, form.id, form.jaTitle, form.title, listeningElapsed, mode, questionMap, readingPartSeconds, readingSecondsLeft])

  const finishExam = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    const report = buildDiagnosticReportSnapshot()
    setFinalReport(report)
    setConfirmSubmit(false)
    setStage('review')
    onComplete?.(report)
  }, [buildDiagnosticReportSnapshot, onComplete])

  useEffect(() => {
    if (stage === 'reading' && readingSecondsLeft === 0) {
      finishExam()
    }
  }, [stage, readingSecondsLeft, finishExam])

  const setAnswer = useCallback((qNum, letter) => {
    if (stage !== 'listening' && stage !== 'reading') return
    setTimerStarted(true)
    setAnswers((prev) => ({ ...prev, [qNum]: letter }))
  }, [stage])

  // Keyboard A-D / 1-4 answer selection + Arrow navigation during active exam
  useEffect(() => {
    if ((stage !== 'listening' && stage !== 'reading') || !activeQuestions.length) return undefined

    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target
      if (
        target &&
        (target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable ||
          (target.tagName === 'INPUT' && target.type !== 'button' && target.type !== 'radio'))
      ) {
        return
      }

      if (event.key === 'ArrowDown' || event.key === 'j') {
        if (activeQuestions.length > 1) {
          event.preventDefault()
          setSubIdx((prev) => Math.min(activeQuestions.length - 1, prev + 1))
        }
        return
      }
      if (event.key === 'ArrowUp' || event.key === 'k') {
        if (activeQuestions.length > 1) {
          event.preventDefault()
          setSubIdx((prev) => Math.max(0, prev - 1))
        }
        return
      }

      if (stage === 'reading' && event.key === 'ArrowRight') {
        if (stepIdx < readingSteps.length - 1) {
          event.preventDefault()
          setStepIdx((prev) => prev + 1)
          setSubIdx(0)
          setActiveDocIdx(0)
          setConfirmSubmit(false)
        }
        return
      }
      if (stage === 'reading' && event.key === 'ArrowLeft') {
        if (stepIdx > 0) {
          event.preventDefault()
          setStepIdx((prev) => Math.max(0, prev - 1))
          setSubIdx(0)
          setActiveDocIdx(0)
          setConfirmSubmit(false)
        }
        return
      }

      const mappedChoice = KEY_TO_CHOICE[event.key]
      if (!mappedChoice) return
      const safeSub = Math.min(subIdx, activeQuestions.length - 1)
      const q = activeQuestions[safeSub]
      if (!q) return
      const isValidOption = q.options?.some((opt) => opt.key === mappedChoice)
      if (!isValidOption) return

      event.preventDefault()
      setAnswer(q.number, mappedChoice)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeQuestions, readingSteps.length, setAnswer, stage, stepIdx, subIdx])

  const startExam = () => {
    finishedRef.current = false
    setFinalReport(null)
    setConfirmSubmit(false)
    setReviewPartFilter('all')
    setReviewOnlyMissed(false)
    setAnswers({})
    setStepIdx(0)
    setSubIdx(0)
    setActiveDocIdx(0)
    setListeningElapsed(0)
    setReadingSecondsLeft(READING_LIMIT_SECONDS)
    setReadingPartSeconds({ 5: 0, 6: 0, 7: 0 })
    setTimerStarted(true)
    setStage(mode === 'reading' ? 'reading' : 'listening')
  }

  const handleNextListeningStep = () => {
    setTimerStarted(true)
    setConfirmSubmit(false)
    setSubIdx(0)
    if (stepIdx < listeningSteps.length - 1) {
      setStepIdx((prev) => prev + 1)
    } else if (mode === 'listening') {
      finishExam()
    } else {
      setStage('transition')
    }
  }

  const beginReadingSection = () => {
    setConfirmSubmit(false)
    setStepIdx(0)
    setSubIdx(0)
    setActiveDocIdx(0)
    setTimerStarted(true)
    setStage('reading')
  }

  const jumpToReadingQuestion = (qNum) => {
    if (stage !== 'reading') return
    setTimerStarted(true)
    const idx = readingSteps.findIndex((s) => qNum >= s.range[0] && qNum <= s.range[1])
    if (idx >= 0) {
      const targetStep = readingSteps[idx]
      const list = stepQuestionList(targetStep)
      const qPos = list.findIndex((item) => item.number === qNum)
      setStepIdx(idx)
      setSubIdx(qPos >= 0 ? qPos : 0)
      setActiveDocIdx(0)
      setConfirmSubmit(false)
    }
  }

  // TRANSITION SCREEN BETWEEN LISTENING & READING
  if (stage === 'transition') {
    const lAnswered = Object.keys(answers).filter((k) => Number(k) <= 100).length
    return (
      <div className="tc-surface-panel tc-panel-pad">
        <p className="tc-page-meta">
          {ja ? 'リスニング完了 · セクション切り替え' : 'Listening Complete · Next Section'}
        </p>
        <h2 className="tc-section-title">
          {ja ? 'リーディングセクション (Q101-Q200 · 75分)' : 'Proceed to Reading Section (Q101-Q200 · 75:00)'}
        </h2>
        <p className="tc-page-lead">
          {ja
            ? `リスニング100問（回答済み ${lAnswered}/100）を確定しました。本番と同様にリスニングへ戻ることはできません。準備ができたら75分タイマーを開始してください。`
            : `Your Listening answers (${lAnswered}/100 marked) are now locked. When ready, start the 75-minute Reading section across Parts 5, 6, and 7.`}
        </p>
        <button type="button" className="tc-btn tc-btn-primary" onClick={beginReadingSection}>
          {ja ? '75分リーディングを開始 →' : 'Start 75:00 Reading →'}
        </button>
      </div>
    )
  }

  // ACTIVE LISTENING OR READING EXAM SCREEN
  if ((stage === 'listening' || stage === 'reading') && currentStep) {
    const isListening = stage === 'listening'
    const stepsList = isListening ? listeningSteps : readingSteps
    const sectionStart = isListening ? 1 : 101
    const sectionEnd = isListening ? 100 : 200
    const safeSubIdx = Math.min(subIdx, Math.max(0, activeQuestions.length - 1))
    const activeQuestionNum = activeQuestions[safeSubIdx]?.number ?? currentStep.range[0]

    return (
      <div>
        {/* Sticky Exam Control Bar */}
        <div className="tc-exam-bar" role="region" aria-label="Exam status bar">
          <div className="tc-exam-bar-group">
            <strong className="tc-exam-title">
              {form.code} · {isListening ? `Listening Part ${currentStep.part}` : `Reading Part ${currentStep.part}`}
            </strong>
            <span className="tc-exam-step">
              Q{currentStep.range[0]}{currentStep.range[1] !== currentStep.range[0] ? `-Q${currentStep.range[1]}` : ''}
              {' '}({stepIdx + 1}/{stepsList.length})
            </span>
          </div>

          <div className="tc-exam-bar-group">
            <span
              className={`tc-exam-clock${!isListening && readingSecondsLeft < 300 ? ' is-urgent' : ''}`}
              aria-live="off"
            >
              {isListening
                ? `${ja ? '経過' : 'L'} ${formatMmSs(listeningElapsed)}`
                : `${ja ? '残り' : 'R'} ${formatMmSs(readingSecondsLeft)}`}
            </span>
            {!timerStarted && (
              <button
                type="button"
                className="tc-btn tc-btn-primary tc-btn-sm"
                onClick={() => setTimerStarted(true)}
              >
                {ja ? '開始' : 'Start'}
              </button>
            )}
            <button
              type="button"
              className="tc-btn tc-btn-sm"
              aria-expanded={omrOpen}
              onClick={() => setOmrOpen((prev) => !prev)}
            >
              {omrOpen ? (ja ? 'OMRを隠す' : 'Hide OMR') : (ja ? 'OMRを表示' : 'Show OMR')}
            </button>

            {confirmSubmit ? (
              <div className="tc-action-row">
                <button
                  type="button"
                  className="tc-btn tc-btn-primary tc-btn-sm"
                  onClick={() => {
                    setConfirmSubmit(false)
                    if (isListening && mode === 'full') setStage('transition')
                    else finishExam()
                  }}
                >
                  {isListening && mode === 'full'
                    ? (ja ? 'Rへ進む' : 'Confirm Reading')
                    : (ja ? '採点する' : 'Confirm Submit')}
                </button>
                <button
                  type="button"
                  className="tc-btn tc-btn-sm"
                  onClick={() => setConfirmSubmit(false)}
                >
                  {ja ? '戻る' : 'Cancel'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="tc-btn tc-btn-sm"
                onClick={() => setConfirmSubmit(true)}
              >
                {isListening && mode === 'full'
                  ? (ja ? 'L終了 → Rへ' : 'End L → Reading')
                  : (ja ? '提出して採点' : 'Submit Exam')}
              </button>
            )}
            <button type="button" className="tc-btn tc-btn-sm" onClick={onExit}>
              {ja ? '一覧へ' : 'Exit'}
            </button>
          </div>
        </div>

        {/* Subbar: Rule Note + Keyboard Shortcut + Reading Part Timers */}
        <div className="tc-exam-subbar">
          <span>
            {isListening
              ? (ja ? '1回再生 · A-D / 1-4 キー対応' : 'Single-play audio · Keys A-D or 1-4')
              : (ja ? '書き込み禁止モード · A-D / 1-4 で選択 · ←/→ で移動' : 'No-mark mode · Keys A-D or 1-4 · ←/→ to move')}
          </span>
          {!isListening && (
            <span>
              P5 {formatMmSs(readingPartSeconds[5])} · P6 {formatMmSs(readingPartSeconds[6])} · P7 {formatMmSs(readingPartSeconds[7])}
            </span>
          )}
        </div>

        {/* Spacious Exam Canvas + Slim 244px Right-Hand OMR Bubble Rail */}
        <div className={`tc-exam-layout${omrOpen ? '' : ' is-omr-closed'}`}>
          <div className="tc-exam-canvas tc-zero-mark">
            {currentStep.kind === 'part1' && (
              <Part1PhotoStudio
                key={currentStep.id}
                questionNumber={currentStep.data.number}
                photo={currentStep.data.photo}
                audioSrc={currentStep.data.audioSrc}
                accents={currentStep.data.accents}
                options={currentStep.data.options}
                correctKey={currentStep.data.correctKey}
                mode="exam"
                singlePlay={true}
                selectedKey={answers[currentStep.data.number] ?? null}
                onSelect={(choice) => setAnswer(currentStep.data.number, choice)}
                onPlayStart={() => setTimerStarted(true)}
                showFeedback={false}
                language={language}
              />
            )}

            {currentStep.kind === 'part2' && (
              <Part2ResponseLab
                key={currentStep.id}
                questionNumber={currentStep.data.number}
                audioSrc={currentStep.data.audioSrc}
                accents={currentStep.data.accents}
                promptText={currentStep.data.promptText}
                options={currentStep.data.options}
                correctKey={currentStep.data.correctKey}
                mode="exam"
                singlePlay={true}
                selectedKey={answers[currentStep.data.number] ?? null}
                onSelect={(choice) => setAnswer(currentStep.data.number, choice)}
                onPlayStart={() => setTimerStarted(true)}
                showFeedback={false}
                language={language}
              />
            )}

            {currentStep.kind === 'part34' && (
              <div className="tc-stack">
                <ToeicAudioConsole
                  key={currentStep.id}
                  src={currentStep.data.audioSrc}
                  title={`Part ${currentStep.part} · Q${currentStep.range[0]}-Q${currentStep.range[1]}`}
                  accents={currentStep.data.accents}
                  turns={currentStep.data.turns}
                  singlePlay={true}
                  allowTranscript={false}
                  language={language}
                  onPlayStart={() => setTimerStarted(true)}
                />
                <div className={currentStep.data.graphic ? 'tc-stimulus-split' : ''}>
                  {currentStep.data.graphic && (
                    <ToeicGraphicCard graphic={currentStep.data.graphic} showBridge={false} language={language} />
                  )}
                  <div className="tc-q-stack">
                    {currentStep.data.questions.map((q, qIdx) => (
                      <div
                        key={q.number}
                        className={`tc-q-block${safeSubIdx === qIdx ? ' is-focused' : ''}`}
                        onClick={() => setSubIdx(qIdx)}
                      >
                        <div className="tc-q-head">
                          <div className="tc-item-meta">
                            <strong>Q{q.number}</strong>
                          </div>
                        </div>
                        <p className="tc-q-prompt" lang="en">{q.prompt}</p>
                        <div className="tc-options" role="radiogroup" aria-label={`Question ${q.number}`}>
                          {q.options.map((opt) => (
                            <button
                              key={opt.key}
                              type="button"
                              role="radio"
                              aria-checked={answers[q.number] === opt.key}
                              className={`tc-option${answers[q.number] === opt.key ? ' is-selected' : ''}`}
                              onClick={() => {
                                setSubIdx(qIdx)
                                setAnswer(q.number, opt.key)
                              }}
                            >
                              <span className="tc-option-key">{opt.key}</span>
                              <span className="tc-option-body" lang="en">{opt.text}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep.kind === 'part5' && (
              <Part5SentenceParser
                key={currentStep.id}
                questionNumber={currentStep.data.number}
                sentence={currentStep.data.sentence}
                options={currentStep.data.options}
                correctKey={currentStep.data.correctKey}
                mode="exam"
                selectedKey={answers[currentStep.data.number] ?? null}
                onSelect={(choice) => setAnswer(currentStep.data.number, choice)}
                showFeedback={false}
                language={language}
              />
            )}

            {currentStep.kind === 'part6' && (
              <Part6CohesionDesk
                key={currentStep.id}
                doc={currentStep.data.doc}
                blanks={currentStep.data.blanks}
                answers={answers}
                activeBlankNumber={activeQuestionNum}
                onActiveBlankChange={(blankNum) => {
                  const bIdx = currentStep.data.blanks.findIndex((b) => b.number === blankNum)
                  if (bIdx >= 0) setSubIdx(bIdx)
                }}
                onSelect={(blankNum, choice) => {
                  const bIdx = currentStep.data.blanks.findIndex((b) => b.number === blankNum)
                  if (bIdx >= 0) setSubIdx(bIdx)
                  setAnswer(blankNum, choice)
                }}
                showFeedback={false}
                mode="exam"
                zeroMarkExam={true}
                language={language}
              />
            )}

            {currentStep.kind === 'part7' && (
              <div className="tc-stimulus-split">
                <div>
                  {currentStep.data.docs.length > 1 && (
                    <div className="tc-doc-tabs" role="tablist" aria-label="Mock passage documents">
                      {currentStep.data.docs.map((doc, idx) => (
                        <button
                          key={doc.id}
                          type="button"
                          role="tab"
                          aria-selected={activeDocIdx === idx}
                          className={`tc-part-tab${activeDocIdx === idx ? ' is-active' : ''}`}
                          onClick={() => setActiveDocIdx(idx)}
                        >
                          {doc.tabLabel || `Doc ${idx + 1}`}
                        </button>
                      ))}
                    </div>
                  )}
                  <RealisticDocumentCard
                    doc={currentStep.data.docs[activeDocIdx] || currentStep.data.docs[0]}
                    allowHighlights={false}
                    zeroMarkExam={true}
                  />
                </div>

                <div className="tc-q-stack">
                  {currentStep.data.questions.map((q, qIdx) => (
                    <div
                      key={q.number}
                      className={`tc-q-block${safeSubIdx === qIdx ? ' is-focused' : ''}`}
                      onClick={() => setSubIdx(qIdx)}
                    >
                      <div className="tc-q-head">
                        <div className="tc-item-meta">
                          <strong>Q{q.number}</strong>
                        </div>
                      </div>
                      <p className="tc-q-prompt" lang="en">{q.prompt}</p>
                      <div className="tc-options" role="radiogroup" aria-label={`Question ${q.number}`}>
                        {q.options.map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            role="radio"
                            aria-checked={answers[q.number] === opt.key}
                            className={`tc-option${answers[q.number] === opt.key ? ' is-selected' : ''}`}
                            onClick={() => {
                              setSubIdx(qIdx)
                              setAnswer(q.number, opt.key)
                            }}
                          >
                            <span className="tc-option-key">{opt.key}</span>
                            <span className="tc-option-body" lang="en">{opt.text}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step Navigation Footer */}
            <div className="tc-exam-nav">
              {!isListening ? (
                <button
                  type="button"
                  className="tc-btn"
                  disabled={stepIdx === 0}
                  onClick={() => {
                    setStepIdx((prev) => Math.max(0, prev - 1))
                    setSubIdx(0)
                    setActiveDocIdx(0)
                    setConfirmSubmit(false)
                  }}
                >
                  ← {ja ? '前へ' : 'Previous'}
                </button>
              ) : (
                <span className="tc-section-hint">
                  {ja ? 'リスニングは前の問題へ戻れません' : 'Listening moves forward only'}
                </span>
              )}

              {isListening ? (
                <button type="button" className="tc-btn tc-btn-primary" onClick={handleNextListeningStep}>
                  {stepIdx < listeningSteps.length - 1
                    ? (ja ? '次の問題へ →' : 'Next Item →')
                    : mode === 'full'
                      ? (ja ? 'リスニング完了 → リーディングへ →' : 'Finish Listening → Reading →')
                      : (ja ? 'リスニング模試を提出 →' : 'Submit Listening Mock →')}
                </button>
              ) : stepIdx < readingSteps.length - 1 ? (
                <button
                  type="button"
                  className="tc-btn tc-btn-primary"
                  onClick={() => {
                    setStepIdx((prev) => prev + 1)
                    setSubIdx(0)
                    setActiveDocIdx(0)
                    setConfirmSubmit(false)
                  }}
                >
                  {ja ? '次へ →' : 'Next →'}
                </button>
              ) : (
                <button type="button" className="tc-btn tc-btn-primary" onClick={finishExam}>
                  {ja ? '全問提出して結果を見る →' : 'Submit Exam & View Results →'}
                </button>
              )}
            </div>
          </div>

          {omrOpen && (
            <ToeicOmrSheet
              variant="rail"
              startNumber={sectionStart}
              endNumber={sectionEnd}
              answers={answers}
              currentNumber={activeQuestionNum}
              currentRange={currentStep.range}
              onSelect={(qNum, letter) => {
                const pos = activeQuestions.findIndex((item) => item.number === qNum)
                if (pos >= 0) setSubIdx(pos)
                setAnswer(qNum, letter)
              }}
              onJump={isListening ? undefined : jumpToReadingQuestion}
              lockedNavigation={isListening}
              language={language}
            />
          )}
        </div>
      </div>
    )
  }

  // POST-EXAM REVIEW SCREEN (Flattened, Zero Nested Cards)
  const report = finalReport
  if (!report) return null
  const activeParts = mode === 'listening' ? [1, 2, 3, 4] : mode === 'reading' ? [5, 6, 7] : [1, 2, 3, 4, 5, 6, 7]
  const combinedMid = Math.round((report.totalLow + report.totalHigh) / 2)
  const iibcBadge = mode === 'full' ? iibcLevelForScore(combinedMid) : null
  const reviewKeyMap = {}
  for (const [num, meta] of questionMap.entries()) reviewKeyMap[num] = meta.correctKey

  const matchesFilter = (q) => {
    if (mode === 'listening' && q.section !== 'listening') return false
    if (mode === 'reading' && q.section !== 'reading') return false
    if (reviewPartFilter !== 'all' && q.part !== Number(reviewPartFilter)) return false
    if (reviewOnlyMissed && answers[q.number] === q.correctKey) return false
    return true
  }

  const reviewBlocks = []
  if (mode !== 'reading' && form.listening) {
    for (const q of form.listening.part1) {
      const full = questionMap.get(q.number)
      if (matchesFilter(full)) reviewBlocks.push({ id: `rev-p1-${q.number}`, kind: 'part1', q: full })
    }
    for (const q of form.listening.part2) {
      const full = questionMap.get(q.number)
      if (matchesFilter(full)) reviewBlocks.push({ id: `rev-p2-${q.number}`, kind: 'part2', q: full })
    }
    for (const set of [...form.listening.part3, ...form.listening.part4]) {
      const matching = set.questions.map((q) => questionMap.get(q.number)).filter(matchesFilter)
      if (matching.length > 0) reviewBlocks.push({ id: `rev-${set.id}`, kind: 'part34', set, questions: matching })
    }
  }
  if (mode !== 'listening' && form.reading) {
    for (const q of form.reading.part5) {
      const full = questionMap.get(q.number)
      if (matchesFilter(full)) reviewBlocks.push({ id: `rev-p5-${q.number}`, kind: 'part5', q: full })
    }
    for (const set of form.reading.part6) {
      const matching = set.blanks.map((b) => questionMap.get(b.number)).filter(matchesFilter)
      if (matching.length > 0) reviewBlocks.push({ id: `rev-${set.id}`, kind: 'part6', set, questions: matching })
    }
    for (const set of form.reading.part7) {
      const matching = set.questions.map((q) => questionMap.get(q.number)).filter(matchesFilter)
      if (matching.length > 0) reviewBlocks.push({ id: `rev-${set.id}`, kind: 'part7', set, questions: matching })
    }
  }

  return (
    <div>
      <header className="tc-page-head">
        <p className="tc-page-meta">
          {form.code} · {ja ? '採点結果と全問レビュー' : 'Score Summary & Full Answer Review'}
        </p>
        <h1>
          {mode === 'full'
            ? `${ja ? '総合正答数' : 'Raw Score'}: ${report.rawL + report.rawR} / ${report.totalL + report.totalR}`
            : mode === 'listening'
              ? `Listening: ${report.rawL} / ${report.totalL}`
              : `Reading: ${report.rawR} / ${report.totalR}`}
        </h1>

        <div className="tc-score-strip">
          {report.lBand && (
            <span>
              <strong>Listening {report.rawL}/{report.totalL}</strong> · {ja ? '参考スコア帯' : 'Estimated Score Range'} {report.lBand.low}-{report.lBand.high} ({report.lBand.cefr})
            </span>
          )}
          {report.rBand && (
            <span>
              <strong>Reading {report.rawR}/{report.totalR}</strong> · {ja ? '参考スコア帯' : 'Estimated Score Range'} {report.rBand.low}-{report.rBand.high} ({report.rBand.cefr})
            </span>
          )}
          {mode === 'full' && (
            <span>
              <strong>{ja ? '参考スコア帯' : 'Estimated Score Range'}: {report.totalLow}-{report.totalHigh}</strong> · {ja ? iibcBadge.jaLabel : iibcBadge.label}
            </span>
          )}
        </div>
      </header>

      {/* Part-by-Part Accuracy & Reading Pacing Breakdown */}
      <section className="tc-section-first">
        <div className="tc-hairline-cols-2">
          <div>
            <h2 className="tc-section-title">
              {ja ? 'パート別正答率' : 'Accuracy by Part'}
            </h2>
            <div>
              {activeParts.map((p) => {
                const st = report.partStats[p]
                const pct = st.total ? Math.round((st.correct / st.total) * 100) : 0
                return (
                  <div key={p} className="tc-meter-row">
                    <strong>Part {p}</strong>
                    <div className="tc-meter-track">
                      <div className="tc-meter-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="tc-meter-val">
                      {st.correct}/{st.total} ({pct}%)
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="tc-col-rule">
            <h2 className="tc-section-title">
              {ja ? '時間配分と復習レッスン' : 'Reading Pace & Review Points'}
            </h2>
            {mode !== 'listening' && (
              <div>
                {[
                  { label: 'Part 5 (30 Qs)', actual: report.readingPartSeconds[5], targetMin: 10 },
                  { label: 'Part 6 (16 Qs)', actual: report.readingPartSeconds[6], targetMin: 8 },
                  { label: 'Part 7 (54 Qs)', actual: report.readingPartSeconds[7], targetMin: 57 },
                ].map((row) => (
                  <div key={row.label} className="tc-ledger-row">
                    <span>{row.label}</span>
                    <span className="tc-ledger-val">
                      <strong>{formatMmSs(row.actual)}</strong> / {row.targetMin}:00
                    </span>
                  </div>
                ))}
              </div>
            )}

            {report.topRemedials.length > 0 ? (
              <div className="tc-inline-note">
                <span className="tc-note-label">
                  {ja ? '優先して復習したいレッスン' : 'Recommended Study Lessons'}
                </span>
                <div className="tc-remedial-list">
                  {report.topRemedials.map(({ lessonId, missed }) => {
                    const sec = lessonId.startsWith('l') ? 'listening' : 'reading'
                    const lessonMeta = getStudyLessonById(lessonId)
                    const label = lessonMeta
                      ? (ja ? lessonMeta.jaTitle || lessonMeta.title : lessonMeta.title)
                      : (ja ? '学習レッスン' : 'Study Lesson')
                    return (
                      <a
                        key={lessonId}
                        className="tc-remedial-link"
                        href={toeicHash(sec, { mode: 'study', lesson: lessonId })}
                      >
                        <span>{label}</span>
                        <span className="tc-remedial-missed">{missed} {ja ? '問ミス' : 'missed'} →</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            ) : (
              <p className="tc-note-copy">
                {ja ? '全問正解です。' : 'All questions answered correctly.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Collapsible Full OMR Answer Key */}
      <section className="tc-section">
        <details className="tc-omr-disclosure">
          <summary>
            {ja ? 'マークシート正誤一覧を開く' : 'Inspect Full OMR Bubble Sheet'}
          </summary>
          <ToeicOmrSheet
            variant="summary"
            startNumber={mode === 'reading' ? 101 : 1}
            endNumber={mode === 'listening' ? 100 : 200}
            answers={answers}
            reviewKeys={reviewKeyMap}
            lockedNavigation={true}
            language={language}
          />
        </details>
      </section>

      {/* Flattened Question-by-Question Review */}
      <section className="tc-section">
        <div className="tc-section-head">
          <h2 className="tc-section-title">
            {ja ? '全問題の解説・音声リプレイ・根拠確認' : 'Question-by-Question Review'}
          </h2>
          <div className="tc-filter-row">
            <button
              type="button"
              className={`tc-part-tab${reviewPartFilter === 'all' ? ' is-active' : ''}`}
              onClick={() => setReviewPartFilter('all')}
            >
              {ja ? '全パート' : 'All'}
            </button>
            {activeParts.map((p) => (
              <button
                key={p}
                type="button"
                className={`tc-part-tab${reviewPartFilter === String(p) ? ' is-active' : ''}`}
                onClick={() => setReviewPartFilter(String(p))}
              >
                P{p}
              </button>
            ))}
            <button
              type="button"
              className={`tc-part-tab${reviewOnlyMissed ? ' is-active' : ''}`}
              aria-pressed={reviewOnlyMissed}
              onClick={() => setReviewOnlyMissed((prev) => !prev)}
            >
              {ja ? '誤答のみ' : 'Missed only'}
            </button>
          </div>
        </div>

        <div className="tc-review-list">
          {reviewBlocks.map((block) => {
            if (block.kind === 'part1') {
              return (
                <article key={block.id} className="tc-review-item">
                  <div className="tc-stimulus-split">
                    <div className="tc-stack">
                      <figure className="tc-photo-figure">
                        <div className="tc-photo-frame">
                          <img src={block.q.photo.src} alt={block.q.photo.alt} loading="lazy" />
                        </div>
                      </figure>
                      <ToeicAudioConsole
                        key={`rev-p1-${block.q.number}`}
                        src={block.q.audioSrc}
                        title={`Q${block.q.number} Part 1 Audio`}
                        accents={block.q.accents || []}
                        singlePlay={false}
                        allowTranscript={false}
                        language={language}
                      />
                    </div>
                    <ReviewQuestionRow q={block.q} picked={answers[block.q.number]} language={language} />
                  </div>
                </article>
              )
            }
            if (block.kind === 'part2') {
              return (
                <article key={block.id} className="tc-review-item">
                  <ToeicAudioConsole
                    key={`rev-p2-${block.q.number}`}
                    src={block.q.audioSrc}
                    title={`Q${block.q.number} Part 2 Audio`}
                    accents={block.q.accents || []}
                    singlePlay={false}
                    allowTranscript={false}
                    language={language}
                  />
                  <ReviewQuestionRow q={block.q} picked={answers[block.q.number]} language={language} />
                </article>
              )
            }
            if (block.kind === 'part34') {
              return (
                <article key={block.id} className="tc-review-item">
                  <ToeicAudioConsole
                    key={`rev-${block.set.id}`}
                    src={block.set.audioSrc}
                    title={`Part ${block.set.part} · Q${block.set.range[0]}-Q${block.set.range[1]} Audio`}
                    accents={block.set.accents || []}
                    turns={block.set.turns || []}
                    singlePlay={false}
                    allowTranscript={true}
                    defaultTranscriptOpen={false}
                    language={language}
                  />
                  <div className={block.set.graphic ? 'tc-stimulus-split' : ''}>
                    {block.set.graphic && (
                      <ToeicGraphicCard graphic={block.set.graphic} showBridge={true} language={language} />
                    )}
                    <div className="tc-review-q-list">
                      {block.questions.map((q) => (
                        <ReviewQuestionRow key={q.number} q={q} picked={answers[q.number]} language={language} />
                      ))}
                    </div>
                  </div>
                </article>
              )
            }
            if (block.kind === 'part5') {
              return (
                <article key={block.id} className="tc-review-item">
                  <ReviewQuestionRow q={block.q} picked={answers[block.q.number]} language={language} />
                </article>
              )
            }
            if (block.kind === 'part6') {
              return (
                <article key={block.id} className="tc-review-item">
                  <div className="tc-review-q-head">
                    <div className="tc-item-meta">
                      <strong>Part 6 · Q{block.set.range[0]}-Q{block.set.range[1]}</strong>
                    </div>
                  </div>
                  <Part6CohesionDesk
                    key={`rev-${block.set.id}`}
                    doc={block.set.doc}
                    blanks={block.set.blanks}
                    answers={answers}
                    showFeedback={true}
                    mode="study"
                    zeroMarkExam={false}
                    language={language}
                  />
                </article>
              )
            }
            if (block.kind === 'part7') {
              return (
                <Part7ReviewItem
                  key={block.id}
                  set={block.set}
                  matchingQuestions={block.questions}
                  answers={answers}
                  language={language}
                />
              )
            }
            return null
          })}
        </div>

        <div className="tc-footer-bar">
          <div className="tc-action-row">
            <button type="button" className="tc-btn tc-btn-primary" onClick={startExam}>
              {ja ? 'もう一度受験する' : 'Retake This Mock'}
            </button>
            <button type="button" className="tc-btn" onClick={onExit}>
              {ja ? '模試一覧へ戻る' : 'Back to Mock Tests'}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
