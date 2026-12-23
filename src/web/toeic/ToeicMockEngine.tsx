import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type {
  ActiveMockCheckpoint,
  ExposedFormRecord,
  ItemOutcome,
  MockAttemptReport,
  MockInterruption,
  PartStat,
  PracticeClauseChunk,
  ToeicMark,
  ToeicMockForm,
  ToeicMockMode,
  ToeicMockSetPart34,
  ToeicMockSetPart6,
  ToeicMockSetPart7,
  ToeicOption,
  ToeicPartMeta,
  ToeicQuestion,
  ToeicSectionId,
  ToeicTurn,
} from './types/toeic'
import { isReviewRecordingHeld } from './reviewRecordings'
import ToeicReviewAudioNotice from './components/ToeicReviewAudioNotice'
import ToeicIcon from './components/ToeicIcons'
import { ToeicAnnotatedText, ToeicAnnotationsBar } from './components/ToeicAnnotatedText'
import ToeicWaveformPlayer, { findAudioTiming } from './components/ToeicWaveformPlayer'
import ToeicGraphicCard from './components/ToeicGraphicCard'
import { localizeToeicTag } from './tagLabels'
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

interface WaveformPlayerHandle {
  playSegment: (startSec: number, endSec?: number | null) => void
  playOnce?: () => void
  pause?: () => void
}

type MockStep =
  | { id: string; part: 1; kind: 'part1'; range: readonly [number, number]; data: ToeicQuestion }
  | { id: string; part: 2; kind: 'part2'; range: readonly [number, number]; data: ToeicQuestion }
  | { id: string; part: 3 | 4; kind: 'part34'; range: readonly [number, number]; data: ToeicMockSetPart34 }
  | { id: string; part: 5; kind: 'part5page'; range: readonly [number, number]; data: { items: readonly ToeicQuestion[] } }
  | { id: string; part: 6; kind: 'part6'; range: readonly [number, number]; data: ToeicMockSetPart6 }
  | { id: string; part: 7; kind: 'part7'; range: readonly [number, number]; data: ToeicMockSetPart7 }

interface FlattenedQuestion extends ToeicQuestion {
  readonly number: number
  readonly section: ToeicSectionId
  readonly part: number
  readonly set?: ToeicMockSetPart34 | ToeicMockSetPart6 | ToeicMockSetPart7
}

function fmtShortTime(sec: number | null | undefined): string {
  const s = Math.max(0, Math.floor(Number(sec) || 0))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

function resolveTurnTimes(turns: readonly ToeicTurn[] = [], audioSrc = ''): ToeicTurn[] {
  const timingRec = findAudioTiming(audioSrc)
  const synced = Array.isArray(timingRec?.timings) ? timingRec.timings : []
  return turns.map((turn, idx) => {
    const t = synced[idx]
    return {
      ...turn,
      start: typeof t?.start === 'number' ? t.start : typeof turn.start === 'number' ? turn.start : null,
      end: typeof t?.end === 'number' ? t.end : typeof turn.end === 'number' ? turn.end : null,
    }
  })
}

function pickLocalizedTextAndMarks(
  ja: boolean,
  enText?: string,
  jaText?: string,
  enMarks?: readonly ToeicMark[],
  jaMarks?: readonly ToeicMark[],
): { text: string; marks: readonly ToeicMark[] | undefined } {
  if (ja) {
    if (jaText) return { text: jaText, marks: jaMarks }
    return { text: enText || '', marks: enMarks }
  }
  if (enText) return { text: enText, marks: enMarks }
  return { text: jaText || '', marks: jaMarks }
}

function playSoundCheckChime(): boolean {
  try {
    const win = window as Window & { webkitAudioContext?: typeof AudioContext }
    const AudioCtx = window.AudioContext || win.webkitAudioContext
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

function buildListeningSteps(listening?: ToeicMockForm['listening']): MockStep[] {
  if (!listening) return []
  const steps: MockStep[] = []
  for (const item of listening.part1 || []) {
    const num = item.number ?? 1
    steps.push({ id: `l-q${num}`, part: 1, kind: 'part1', range: [num, num], data: item })
  }
  for (const item of listening.part2 || []) {
    const num = item.number ?? 7
    steps.push({ id: `l-q${num}`, part: 2, kind: 'part2', range: [num, num], data: item })
  }
  for (const set of listening.part3 || []) steps.push({ id: set.id, part: 3, kind: 'part34', range: set.range, data: set })
  for (const set of listening.part4 || []) steps.push({ id: set.id, part: 4, kind: 'part34', range: set.range, data: set })
  return steps
}

function buildReadingSteps(reading?: ToeicMockForm['reading']): MockStep[] {
  if (!reading) return []
  const steps: MockStep[] = []
  const p5 = reading.part5 || []
  for (let i = 0; i < p5.length; i += PART5_PER_PAGE) {
    const chunk = p5.slice(i, i + PART5_PER_PAGE)
    const first = chunk[0]?.number ?? 101
    const last = chunk[chunk.length - 1]?.number ?? first
    steps.push({
      id: `r-p5-${first}-${last}`,
      part: 5,
      kind: 'part5page',
      range: [first, last],
      data: { items: chunk },
    })
  }
  for (const set of reading.part6 || []) steps.push({ id: set.id, part: 6, kind: 'part6', range: set.range, data: set })
  for (const set of reading.part7 || []) steps.push({ id: set.id, part: 7, kind: 'part7', range: set.range, data: set })
  return steps
}

function flattenQuestionMap(
  listening?: ToeicMockForm['listening'],
  reading?: ToeicMockForm['reading'],
): Map<number, FlattenedQuestion> {
  const map = new Map<number, FlattenedQuestion>()
  if (listening) {
    for (const q of listening.part1 || []) {
      if (q.number != null) map.set(q.number, { ...q, number: q.number, section: 'listening', part: 1 })
    }
    for (const q of listening.part2 || []) {
      if (q.number != null) map.set(q.number, { ...q, number: q.number, section: 'listening', part: 2 })
    }
    for (const s of listening.part3 || []) {
      for (const q of s.questions || []) {
        if (q.number != null) map.set(q.number, { ...q, number: q.number, section: 'listening', part: 3, set: s })
      }
    }
    for (const s of listening.part4 || []) {
      for (const q of s.questions || []) {
        if (q.number != null) map.set(q.number, { ...q, number: q.number, section: 'listening', part: 4, set: s })
      }
    }
  }
  if (reading) {
    for (const q of reading.part5 || []) {
      if (q.number != null) map.set(q.number, { ...q, number: q.number, section: 'reading', part: 5 })
    }
    for (const s of reading.part6 || []) {
      for (const b of s.blanks || []) {
        if (b.number != null) map.set(b.number, { ...b, number: b.number, section: 'reading', part: 6, set: s })
      }
    }
    for (const s of reading.part7 || []) {
      for (const q of s.questions || []) {
        if (q.number != null) map.set(q.number, { ...q, number: q.number, section: 'reading', part: 7, set: s })
      }
    }
  }
  return map
}

function stepQuestions(step: MockStep | null): readonly ToeicQuestion[] {
  if (!step) return []
  if (step.kind === 'part1' || step.kind === 'part2') return [step.data]
  if (step.kind === 'part5page') return step.data.items || []
  if (step.kind === 'part6') return step.data.blanks || []
  return step.data.questions || []
}

function Verdict({ chosen, correctKey, ja }: { chosen?: string; correctKey: string; ja: boolean }): React.ReactElement {
  const gotIt = chosen === correctKey
  return (
    <span className="verdict">
      {chosen && !gotIt && <span className="miss">{ja ? `選択 ${chosen}` : `You chose ${chosen}`}</span>}
      <span className="graded">
        {gotIt ? (
          <>
            <ToeicIcon name="check" />
            {ja ? `${correctKey} 正解` : `${correctKey} is correct`}
          </>
        ) : (
          ja ? `正解 ${correctKey}` : `Correct answer ${correctKey}`
        )}
      </span>
    </span>
  )
}

function Part5ClauseSkeleton({ chunks = [], ja }: { chunks?: readonly PracticeClauseChunk[]; ja: boolean }): React.ReactElement | null {
  if (!Array.isArray(chunks) || chunks.length === 0) return null
  return (
    <div className="tc-rev-skeleton" aria-label={ja ? '文の構造' : 'Sentence structure'}>
      {chunks.map((chunk, i) => (
        <div key={`${chunk.text}-${i}`} className={`tc-rev-chunk is-${chunk.role || 'part'}`}>
          <span className="tc-rev-chunk-role">
            {ja ? chunk.jaLabel || chunk.label : chunk.label}
          </span>
          <span className="tc-rev-chunk-text" lang="en">{chunk.text}</span>
        </div>
      ))}
    </div>
  )
}

export interface ToeicMockEngineProps {
  form: ToeicMockForm
  launcherId?: string | null
  mode?: ToeicMockMode
  exposedInfo?: ExposedFormRecord | null
  savedCheckpoint?: ActiveMockCheckpoint | null
  onSaveCheckpoint?: (checkpoint: ActiveMockCheckpoint) => void
  onClearCheckpoint?: () => void
  onComplete?: (report: MockAttemptReport, outcomes: readonly ItemOutcome[]) => void
  onSkipDiagnostic?: (() => void) | null
  onExit?: () => void
  language?: string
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
}: ToeicMockEngineProps): React.ReactElement | null {
  const ja = language === 'ja'
  const isDiagnostic = mode === 'diagnostic'
  const readingLimitSeconds = isDiagnostic ? DIAGNOSTIC_READING_LIMIT_SECONDS : FULL_READING_LIMIT_SECONDS
  const listeningSteps = useMemo(() => buildListeningSteps(form.listening), [form.listening])
  const readingSteps = useMemo(() => buildReadingSteps(form.reading), [form.reading])
  const questionMap = useMemo(() => flattenQuestionMap(form.listening, form.reading), [form.listening, form.reading])
  const hasCheckpoint = Boolean(
    savedCheckpoint && (savedCheckpoint.launcherId === (launcherId || form.id) || savedCheckpoint.formId === form.id),
  )

  const [stage, setStage] = useState<'setup' | 'listening' | 'transition' | 'reading' | 'review'>('setup')
  const [soundChecked, setSoundChecked] = useState(false)
  const [stepIdx, setStepIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [listeningElapsed, setListeningElapsed] = useState(0)
  const [readingDeadlineMs, setReadingDeadlineMs] = useState<number | null>(null)
  const [readingSecondsLeft, setReadingSecondsLeft] = useState(readingLimitSeconds)
  const [readingPartSeconds, setReadingPartSeconds] = useState<Record<number, number>>({ 5: 0, 6: 0, 7: 0 })
  const [interruptions, setInterruptions] = useState<MockInterruption[]>([])
  const [finalReport, setFinalReport] = useState<MockAttemptReport | null>(null)
  const [showMarks, setShowMarks] = useState(true)
  const [reviewPhotoBw, setReviewPhotoBw] = useState(false)

  const finishedRef = useRef(false)
  const autoAdvanceRef = useRef<number | undefined>(undefined)
  const readingPartRef = useRef<number>(5)
  const sheetListRef = useRef<HTMLDivElement | null>(null)
  const activeSheetRowRef = useRef<HTMLDivElement | null>(null)
  const reviewPlayerRefs = useRef<Record<string, WaveformPlayerHandle | null>>({})
  const saveCheckpointRef = useRef(onSaveCheckpoint)
  saveCheckpointRef.current = onSaveCheckpoint

  const stepsList = stage === 'listening' ? listeningSteps : stage === 'reading' ? readingSteps : []
  const safeStepIdx = Math.min(stepIdx, Math.max(0, stepsList.length - 1))
  const currentStep = stepsList[safeStepIdx] || null
  const activeQuestions = useMemo(() => stepQuestions(currentStep), [currentStep])
  const activeNumberSet = useMemo(
    () => new Set(activeQuestions.map((q) => q.number).filter((n): n is number => n != null)),
    [activeQuestions],
  )
  const firstActiveNumber = activeQuestions[0]?.number ?? null
  const nextListeningAudio = useMemo(() => {
    if (stage !== 'listening' || safeStepIdx + 1 >= listeningSteps.length) return null
    const nextStep = listeningSteps[safeStepIdx + 1]
    if (nextStep && (nextStep.kind === 'part1' || nextStep.kind === 'part2' || nextStep.kind === 'part34')) {
      return nextStep.data.audioSrc || null
    }
    return null
  }, [listeningSteps, safeStepIdx, stage])

  // Map each question number in Reading to its step index so clicking any row on the OMR sheet jumps straight there
  const readingStepByQuestion = useMemo(() => {
    const map = new Map<number, number>()
    readingSteps.forEach((step, idx) => {
      for (const q of stepQuestions(step)) {
        if (q.number != null) map.set(q.number, idx)
      }
    })
    return map
  }, [readingSteps])

  const allSectionQuestions = useMemo(
    () =>
      stepsList.flatMap((s) =>
        stepQuestions(s)
          .filter((q): q is ToeicQuestion & { number: number } => q.number != null)
          .map((q) => ({ number: q.number, part: s.part })),
      ),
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
    const groups: { part: number; items: { number: number; part: number }[] }[] = []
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

  const buildReport = useCallback((): { report: MockAttemptReport; outcomes: ItemOutcome[] } => {
    const partStats: Record<number, { part: number; correct: number; total: number; answered: number }> = {}
    for (const p of [1, 2, 3, 4, 5, 6, 7]) partStats[p] = { part: p, correct: 0, total: 0, answered: 0 }
    const outcomes: ItemOutcome[] = []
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
      const setAudioSrc = meta.set && 'audioSrc' in meta.set ? meta.set.audioSrc : ''
      outcomes.push({
        itemId: meta.id || `${form.id}-q${num}`,
        sourceKind: isDiagnostic ? 'diagnostic' : 'mock',
        sourceId: form.id,
        part: meta.part,
        section: meta.section,
        skill: meta.patternId || meta.skill || `part-${meta.part}`,
        promptPreview: meta.prompt || meta.sentence || meta.promptText || `${form.title} Q${num}`,
        userChoice: picked,
        correctKey: meta.correctKey,
        remedialLessonId: meta.remedialLessonId || null,
        snapshot: !ok && Array.isArray(meta.options)
          ? {
              kind: meta.part === 1 ? 'part1' : meta.part === 2 ? 'part2' : meta.part === 5 ? 'part5' : `part${meta.part}`,
              part: meta.part,
              prompt: meta.prompt || '',
              sentence: meta.sentence || '',
              promptText: meta.promptText || '',
              audioSrc: meta.audioSrc || setAudioSrc || '',
              photoSrc: meta.photo?.src || '',
              photoAlt: meta.photo?.alt || '',
              chunks: Array.isArray(meta.chunks) ? meta.chunks.slice(0, 8) : [],
              l1Trap: meta.l1Trap || '',
              jaL1Trap: meta.jaL1Trap || '',
              l1TrapMarks: Array.isArray(meta.l1TrapMarks) ? meta.l1TrapMarks : undefined,
              jaL1TrapMarks: Array.isArray(meta.jaL1TrapMarks) ? meta.jaL1TrapMarks : undefined,
              skillTag: meta.skillTag || meta.errorTag || '',
              jaSkillTag: meta.jaSkillTag || '',
              options: meta.options.map((o: ToeicOption) => ({
                key: o.key,
                text: o.text,
                trapTag: o.trapTag || o.aspectTag || '',
                jaTrapTag: o.jaTrapTag || o.jaAspectTag || '',
                explain: o.explain || '',
                jaExplain: o.jaExplain || '',
                explainMarks: Array.isArray(o.explainMarks) ? o.explainMarks : undefined,
                jaExplainMarks: Array.isArray(o.jaExplainMarks) ? o.jaExplainMarks : undefined,
              })),
            }
          : null,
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
        partStats: partStats as Readonly<Record<string, PartStat>>,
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

  const startFresh = (): void => {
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

  const resumeSaved = (): void => {
    if (!hasCheckpoint || !savedCheckpoint) {
      startFresh()
      return
    }
    finishedRef.current = false
    setAnswers(savedCheckpoint.answers || {})
    setListeningElapsed(savedCheckpoint.listeningElapsed || 0)
    setReadingPartSeconds(savedCheckpoint.readingPartSeconds || { 5: 0, 6: 0, 7: 0 })
    setInterruptions([
      ...(savedCheckpoint.interruptions || []),
      { at: new Date().toISOString(), reason: 'resumed', stepIdx: savedCheckpoint.stepIdx || 0 },
    ])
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

  const beginReading = (): void => {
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

          {mode !== 'reading' && listeningSteps.some((step) => {
            const src = step.kind === 'part1' || step.kind === 'part2' || step.kind === 'part34' ? step.data.audioSrc : undefined
            return Boolean(src && isReviewRecordingHeld(src))
          }) && (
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
    const partMeta = toeicPartByNumber(currentStep.part) as ToeicPartMeta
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

            {currentStep.kind === 'part1' && currentStep.data.photo && (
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
                      {currentStep.data.docs.map((doc, di) => (
                        <EtsDocument key={doc.id || di} doc={doc} />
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
            {isListening &&
              (currentStep.kind === 'part1' || currentStep.kind === 'part2' || currentStep.kind === 'part34') &&
              currentStep.data.audioSrc && (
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
                            if (canJump) {
                              const nextIdx = readingStepByQuestion.get(q.number)
                              if (typeof nextIdx === 'number') setStepIdx(nextIdx)
                            }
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

  // RESULTS (Honest raw counts + Full-parity annotated review across Parts 1-7)
  const report = finalReport
  if (!report) return null
  const activeParts = [1, 2, 3, 4, 5, 6, 7].filter((p) => (report.partStats[p]?.total || 0) > 0)

  const renderMockReviewItem = (
    q: ToeicQuestion,
    partNum: number,
    setKey: string | null = null,
    groupTurns: readonly ToeicTurn[] = [],
  ): React.ReactElement => {
    const num = q.number ?? 0
    const user = num ? answers[num] : undefined
    const missed = user !== q.correctKey
    const correctOpt = q.options.find((o) => o.key === q.correctKey)
    const rawSkill = ja
      ? q.jaSkillTag || localizeToeicTag(q.skillTag || q.errorTag || '', true)
      : q.skillTag || q.errorTag
    const evidenceTurnObj =
      typeof q.evidenceTurn === 'number' && groupTurns[q.evidenceTurn] ? groupTurns[q.evidenceTurn] : null
    const primary = pickLocalizedTextAndMarks(
      ja,
      correctOpt?.explain,
      correctOpt?.jaExplain,
      correctOpt?.explainMarks,
      correctOpt?.jaExplainMarks,
    )
    const l1 = pickLocalizedTextAndMarks(ja, q.l1Trap, q.jaL1Trap, q.l1TrapMarks, q.jaL1TrapMarks)
    const cohesion = pickLocalizedTextAndMarks(
      ja,
      q.cohesionNote,
      q.jaCohesionNote,
      q.cohesionNoteMarks,
      q.jaCohesionNoteMarks,
    )

    return (
      <div key={q.id ?? num} className={`ansReview${missed ? ' is-missed' : ''}`}>
        <div className="split">
          <div className="line">
            <b>{num}.</b>
            <Verdict chosen={user} correctKey={q.correctKey} ja={ja} />
            {rawSkill && <span className="tc-rev-pattern-pill">{rawSkill}</span>}
          </div>
          {setKey && evidenceTurnObj && typeof evidenceTurnObj.start === 'number' && (
            <button
              type="button"
              className="tc-rev-jump-btn"
              onClick={() => reviewPlayerRefs.current[setKey]?.playSegment(evidenceTurnObj.start as number, evidenceTurnObj.end)}
            >
              <ToeicIcon name="play" />
              <span>
                {ja
                  ? `根拠音声 (${fmtShortTime(evidenceTurnObj.start)})`
                  : `Play evidence (${fmtShortTime(evidenceTurnObj.start)})`}
              </span>
            </button>
          )}
        </div>

        {partNum === 1 && q.photo && (
          <img
            className={`tablePhoto${reviewPhotoBw ? ' is-exam-bw' : ''}`}
            src={q.photo.src}
            alt={q.photo.alt}
          />
        )}
        {(partNum === 1 || partNum === 2) && q.audioSrc && (
          <ToeicWaveformPlayer src={q.audioSrc} language={language} />
        )}
        {(q.promptText || q.prompt || q.sentence) && (
          <p className="tc-rev-stem" lang="en">{q.promptText || q.prompt || q.sentence}</p>
        )}

        {partNum === 5 && <Part5ClauseSkeleton chunks={q.chunks} ja={ja} />}

        <div className="solution">
          <b>{q.correctKey}</b> &nbsp; <span lang="en">{correctOpt?.text}</span>
        </div>
        {primary.text && (
          <p>
            <ToeicAnnotatedText text={primary.text} marks={primary.marks} active={showMarks} />
          </p>
        )}
        {partNum === 6 && cohesion.text && (
          <p className="mute sm">
            <ToeicAnnotatedText text={cohesion.text} marks={cohesion.marks} active={showMarks} />
          </p>
        )}

        {l1.text && (
          <div className="tc-rev-l1">
            <strong>{ja ? 'ポイント / L1注意' : 'Key note'}</strong>
            <span>
              <ToeicAnnotatedText text={l1.text} marks={l1.marks} active={showMarks} />
            </span>
          </div>
        )}

        <details className="fold" open={missed}>
          <summary>
            <span>{ja ? 'すべての選択肢を比較する' : 'Compare all choices'}</span>
            <ToeicIcon name="chevron-down" />
          </summary>
          <div>
            {q.options.map((o) => {
              const rawTag = o.trapTag || o.aspectTag || ''
              const localizedTag = ja ? o.jaTrapTag || o.jaAspectTag || localizeToeicTag(rawTag, true) : rawTag
              const isKey = o.key === q.correctKey
              const wasPickedWrong = !isKey && user === o.key
              const optExp = pickLocalizedTextAndMarks(ja, o.explain, o.jaExplain, o.explainMarks, o.jaExplainMarks)
              return (
                <div
                  key={o.key}
                  className={`choice-line${isKey ? ' good' : ''}${wasPickedWrong ? ' is-picked-wrong' : ''}`}
                >
                  <span className="tag">{o.key}</span>
                  <div>
                    <div className="tc-rev-choice-head">
                      <strong lang="en">{o.text}</strong>
                      {localizedTag && !isKey && (
                        <span className="tc-rev-trap-chip">{localizedTag}</span>
                      )}
                    </div>
                    {optExp.text && (
                      <p>
                        <ToeicAnnotatedText text={optExp.text} marks={optExp.marks} active={showMarks} />
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </details>
      </div>
    )
  }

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

      <div className="split late">
        <h2>{ja ? 'パート別解説' : 'Part-by-part review'}</h2>
        <div className="line">
          <ToeicAnnotationsBar
            showMarks={showMarks}
            onToggle={() => setShowMarks((v) => !v)}
            language={language}
          />
          {activeParts.includes(1) && (
            <button
              type="button"
              className="bare"
              aria-pressed={reviewPhotoBw}
              onClick={() => setReviewPhotoBw((v) => !v)}
            >
              <span>{reviewPhotoBw ? (ja ? 'カラー表示' : 'Color view') : (ja ? '本番の白黒表示' : 'Exam B&W view')}</span>
            </button>
          )}
        </div>
      </div>

      {activeParts.map((p) => {
        const st = report.partStats[p]
        const partMeta = toeicPartByNumber(p) as ToeicPartMeta
        return (
          <details key={p} className="fold">
            <summary>
              <span>
                Part {p} · {ja ? partMeta.jaName : partMeta.name} &nbsp;&nbsp; {st.correct} / {st.total}
              </span>
              <ToeicIcon name="chevron-down" />
            </summary>
            <div>
              {p === 1 && (form.listening?.part1 || []).map((q) => renderMockReviewItem(q, 1))}

              {p === 2 && (form.listening?.part2 || []).map((q) => renderMockReviewItem(q, 2))}

              {(p === 3 || p === 4) &&
                ((p === 3 ? form.listening?.part3 : form.listening?.part4) || []).map((g, gi) => {
                  const setKey = `p${p}-${g.id || gi}`
                  const groupTurns = resolveTurnTimes(g.turns || [], g.audioSrc)
                  return (
                    <div key={setKey} className="tc-rev-group">
                      <h3 className="tc-rev-group-title">
                        {ja
                          ? `${p === 3 ? '会話' : 'トーク'} ${gi + 1} (Q${g.range?.[0]}-${g.range?.[1]})`
                          : `${p === 3 ? 'Conversation' : 'Talk'} ${gi + 1} (Q${g.range?.[0]}-${g.range?.[1]})`}
                      </h3>
                      {g.audioSrc && (
                        <ToeicWaveformPlayer
                          ref={(el: WaveformPlayerHandle | null) => {
                            reviewPlayerRefs.current[setKey] = el
                          }}
                          src={g.audioSrc}
                          language={language}
                        />
                      )}
                      {g.graphic && (
                        <div className="late">
                          <ToeicGraphicCard graphic={g.graphic} showBridge={true} language={language} />
                        </div>
                      )}
                      {(g.questions || []).map((q) => renderMockReviewItem(q, p, setKey, groupTurns))}
                      {groupTurns.length > 0 && (
                        <details className="fold">
                          <summary>
                            <span>{ja ? 'スクリプトを見る（クリックで該当箇所を再生）' : 'Read transcript (tap any line to play)'}</span>
                            <ToeicIcon name="chevron-down" />
                          </summary>
                          <div>
                            {groupTurns.map((turn, ti) => (
                              <button
                                key={ti}
                                type="button"
                                className="audioLine tc-rev-turn-btn"
                                onClick={() => {
                                  if (typeof turn.start === 'number') {
                                    reviewPlayerRefs.current[setKey]?.playSegment(turn.start, turn.end)
                                  }
                                }}
                              >
                                <span className="tc-rev-turn-meta">
                                  <strong>{turn.speaker}</strong>
                                  {turn.accent && <small>{turn.accent}</small>}
                                  {typeof turn.start === 'number' && <small>{fmtShortTime(turn.start)}</small>}
                                </span>
                                <span lang="en">{turn.text}</span>
                              </button>
                            ))}
                          </div>
                        </details>
                      )}
                    </div>
                  )
                })}

              {p === 5 && (form.reading?.part5 || []).map((q) => renderMockReviewItem(q, 5))}

              {p === 6 &&
                (form.reading?.part6 || []).map((g, gi) => (
                  <div key={g.id || `rev-p6-${gi}`} className="tc-rev-group">
                    <h3 className="tc-rev-group-title">
                      {ja
                        ? `文書 ${gi + 1} (Q${g.range?.[0]}-${g.range?.[1]})`
                        : `Passage ${gi + 1} (Q${g.range?.[0]}-${g.range?.[1]})`}
                    </h3>
                    <details className="fold">
                      <summary>
                        <span>{ja ? '本文を確認する' : 'Review the text'}</span>
                        <ToeicIcon name="chevron-down" />
                      </summary>
                      <div>
                        <EtsDocument doc={g.doc} isPart6={true} blanks={g.blanks} showMarks={showMarks} />
                      </div>
                    </details>
                    {(g.blanks || []).map((b) => renderMockReviewItem(b, 6))}
                  </div>
                ))}

              {p === 7 &&
                (form.reading?.part7 || []).map((g, gi) => {
                  const groupHighlights = (g.questions || []).flatMap((q) =>
                    Array.isArray(q.evidence) ? q.evidence : q.evidence ? [q.evidence] : [],
                  )
                  return (
                    <div key={g.id || `rev-p7-${gi}`} className="tc-rev-group">
                      <h3 className="tc-rev-group-title">
                        {ja
                          ? `パッセージ ${gi + 1} (Q${g.range?.[0]}-${g.range?.[1]})`
                          : `Passage Set ${gi + 1} (Q${g.range?.[0]}-${g.range?.[1]})`}
                      </h3>
                      <details className="fold">
                        <summary>
                          <span>{ja ? '根拠ハイライト付きで本文を確認する' : 'Review documents with highlighted evidence'}</span>
                          <ToeicIcon name="chevron-down" />
                        </summary>
                        <div>
                          {(g.docs || []).map((doc, di) => (
                            <EtsDocument
                              key={doc.id || di}
                              doc={doc}
                              highlights={groupHighlights}
                              showMarks={showMarks}
                            />
                          ))}
                        </div>
                      </details>
                      {(g.questions || []).map((q) => renderMockReviewItem(q, 7))}
                    </div>
                  )
                })}

              <a href={toeicHash(partMeta.section, { mode: 'study', part: p })} className="bare" style={{ marginTop: 12 }}>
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
