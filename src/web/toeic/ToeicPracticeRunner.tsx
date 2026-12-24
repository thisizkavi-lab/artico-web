import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type {
  ItemOutcome,
  PracticeCatalogItem,
  PracticeClauseChunk,
  PracticeRecordPayload,
  ReviewSnapshot,
  ToeicMark,
  ToeicOption,
  ToeicPartMeta,
  ToeicPracticeGroup,
  ToeicPracticeTask,
  ToeicQuestion,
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
  EtsDirectionsBox,
  EtsDocument,
  EtsQuestionItem,
  EtsReferenceLine,
} from './components/ToeicEtsBooklet'
import { toeicHash, toeicPartByNumber } from './toeicNavigation'

export const ORIGINAL_PART_DIRECTIONS = ETS_PART_DIRECTIONS

interface WaveformPlayerHandle {
  playSegment: (startSec: number, endSec?: number | null) => void
  playOnce?: () => void
  pause?: () => void
}

interface FlatEntry {
  readonly item: ToeicQuestion
  readonly group: ToeicPracticeGroup | null
  readonly groupIdx: number
  readonly flatIdx: number
}

function cleanPracticeSetTitle(raw = ''): string {
  return String(raw)
    .replace(/^Part\s+\d+\s+(?:Drill|Set)\s*:\s*/i, '')
    .replace(/^Part\s+\d+\s+演習\s*[:：]\s*/, '')
    .trim()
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

function buildCompactSnapshot(
  task: ToeicPracticeTask,
  it: ToeicQuestion,
  group: ToeicPracticeGroup | null = null,
): ReviewSnapshot {
  const opts = (it.options || []).map((o: ToeicOption) => ({
    key: o.key,
    text: o.text,
    trapTag: o.trapTag || o.aspectTag || '',
    jaTrapTag: o.jaTrapTag || o.jaAspectTag || '',
    explain: o.explain || '',
    jaExplain: o.jaExplain || '',
    explainMarks: Array.isArray(o.explainMarks) ? o.explainMarks : undefined,
    jaExplainMarks: Array.isArray(o.jaExplainMarks) ? o.jaExplainMarks : undefined,
  }))
  return {
    kind: task.kind,
    part: task.part,
    prompt: it.prompt || '',
    sentence: it.sentence || '',
    promptText: it.promptText || '',
    audioSrc: it.audioSrc || group?.audioSrc || '',
    photoSrc: it.photo?.src || '',
    photoAlt: it.photo?.alt || '',
    chunks: Array.isArray(it.chunks) ? it.chunks.slice(0, 8) : [],
    l1Trap: it.l1Trap || '',
    jaL1Trap: it.jaL1Trap || '',
    l1TrapMarks: Array.isArray(it.l1TrapMarks) ? it.l1TrapMarks : undefined,
    jaL1TrapMarks: Array.isArray(it.jaL1TrapMarks) ? it.jaL1TrapMarks : undefined,
    skillTag: it.skillTag || it.errorTag || '',
    jaSkillTag: it.jaSkillTag || '',
    options: opts,
  }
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

export interface ToeicPracticeRunnerProps {
  task: ToeicPracticeTask
  partTasks?: readonly PracticeCatalogItem[]
  onRecordResult?: (payload: PracticeRecordPayload) => void
  nextTask?: PracticeCatalogItem | null
  language?: string
}

export default function ToeicPracticeRunner({
  task,
  partTasks = [],
  onRecordResult,
  nextTask = null,
  language = 'en',
}: ToeicPracticeRunnerProps): React.ReactElement {
  const ja = language === 'ja'
  const audioQueueRef = useRef<HTMLAudioElement | null>(null)
  const reviewPlayerRefs = useRef<Record<number, WaveformPlayerHandle | null>>({})
  const [answers, setAnswers] = useState<Record<string | number, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [audioStatus, setAudioStatus] = useState<'idle' | 'playing' | 'done'>('idle')
  const [playingTrackIdx, setPlayingTrackIdx] = useState(0)
  const [reviewPhotoBw, setReviewPhotoBw] = useState(false)
  const [showMarks, setShowMarks] = useState(true)
  const submittedRef = useRef(false)

  // Normalize single-group legacy tasks and multi-group authentic exam sets seamlessly
  const part34Groups = useMemo<readonly ToeicPracticeGroup[]>(() => {
    if (task.kind !== 'part34') return []
    return Array.isArray(task.groups) && task.groups.length > 0 ? task.groups : [task]
  }, [task])

  const part6Groups = useMemo<readonly ToeicPracticeGroup[]>(() => {
    if (task.kind !== 'part6') return []
    return Array.isArray(task.groups) && task.groups.length > 0 ? task.groups : [task]
  }, [task])

  const part7Groups = useMemo<readonly ToeicPracticeGroup[]>(() => {
    if (task.kind !== 'part7') return []
    return Array.isArray(task.groups) && task.groups.length > 0 ? task.groups : [task]
  }, [task])

  const flatEntries = useMemo<FlatEntry[]>(() => {
    if (task.kind === 'part1' || task.kind === 'part2' || task.kind === 'part5') {
      return (task.items || []).map((item, idx) => ({ item, group: null, groupIdx: 0, flatIdx: idx }))
    }
    if (task.kind === 'part34') {
      const out: FlatEntry[] = []
      part34Groups.forEach((g, gi) => {
        for (const q of g.questions || []) out.push({ item: q, group: g, groupIdx: gi, flatIdx: out.length })
      })
      return out
    }
    if (task.kind === 'part6') {
      const out: FlatEntry[] = []
      part6Groups.forEach((g, gi) => {
        for (const b of g.blanks || []) out.push({ item: b, group: g, groupIdx: gi, flatIdx: out.length })
      })
      return out
    }
    const out: FlatEntry[] = []
    part7Groups.forEach((g, gi) => {
      for (const q of g.questions || []) out.push({ item: q, group: g, groupIdx: gi, flatIdx: out.length })
    })
    return out
  }, [part34Groups, part6Groups, part7Groups, task])

  const items = useMemo(() => flatEntries.map((e) => e.item), [flatEntries])

  const audioClips = useMemo(() => {
    if (task.kind === 'part1' || task.kind === 'part2') {
      return (task.items || []).map((it) => it.audioSrc).filter((src): src is string => Boolean(src))
    }
    if (task.kind === 'part34') {
      return part34Groups.map((g) => g.audioSrc).filter((src): src is string => Boolean(src))
    }
    return []
  }, [part34Groups, task])

  const audioHeld = audioClips.some(isReviewRecordingHeld)

  const totalAudioSec = useMemo(() => {
    let sum = 0
    for (const src of audioClips) {
      sum += findAudioTiming(src)?.duration || (task.kind === 'part34' ? 38 : 16)
    }
    return Math.round(sum)
  }, [audioClips, task.kind])

  useEffect(() => {
    if (submitted) return undefined
    const id = window.setInterval(() => setElapsed((prev) => prev + 1), 1000)
    return () => window.clearInterval(id)
  }, [submitted])

  const handleMark = useCallback(
    (key: string | number, letter: string) => {
      if (submitted) return
      setAnswers((prev) => ({ ...prev, [key]: letter }))
    },
    [submitted],
  )

  const finalize = useCallback(() => {
    if (submittedRef.current) return
    submittedRef.current = true
    if (audioQueueRef.current) audioQueueRef.current.pause()
    let correct = 0
    const outcomes: ItemOutcome[] = []
    for (let i = 0; i < flatEntries.length; i += 1) {
      const { item: it, group } = flatEntries[i]
      const key = it.id ?? it.number ?? i + 1
      const picked = answers[key] || ''
      const ok = picked === it.correctKey
      if (ok) correct += 1
      outcomes.push({
        itemId: it.itemId || `${task.id}-${key}`,
        sourceKind: 'practice',
        sourceId: task.id,
        part: task.part,
        section: task.section,
        skill: it.patternId || it.skill || it.errorTag || it.skillTag || `part-${task.part}`,
        promptPreview: it.prompt || it.sentence || it.promptText || task.title,
        userChoice: picked,
        correctKey: it.correctKey,
        remedialLessonId: it.remedialLessonId || task.remedialLessonId || null,
        snapshot: !ok ? buildCompactSnapshot(task, it, group) : null,
        ok,
      })
    }
    setSubmitted(true)
    onRecordResult?.({
      taskId: task.id,
      correct,
      total: flatEntries.length,
      seconds: elapsed,
      mode: 'untimed',
      outcomes,
    })
  }, [answers, elapsed, flatEntries, onRecordResult, task])

  const startSinglePlay = (): void => {
    if (audioHeld || audioStatus !== 'idle' || audioClips.length === 0) return
    setAudioStatus('playing')
    setPlayingTrackIdx(0)
    window.setTimeout(() => {
      audioQueueRef.current?.play().catch(() => {})
    }, 60)
  }

  const handleClipEnded = (): void => {
    if (playingTrackIdx + 1 < audioClips.length) {
      const next = playingTrackIdx + 1
      setPlayingTrackIdx(next)
      const pauseMs = task.kind === 'part34' ? 1400 : 900
      window.setTimeout(() => {
        audioQueueRef.current?.play().catch(() => {})
      }, pauseMs)
    } else {
      setAudioStatus('done')
    }
  }

  const handleReset = (): void => {
    submittedRef.current = false
    setAnswers({})
    setSubmitted(false)
    setElapsed(0)
    setAudioStatus('idle')
    setPlayingTrackIdx(0)
    setReviewPhotoBw(false)
  }

  const answeredCount = items.filter((it, idx) => Boolean(answers[it.id ?? it.number ?? idx + 1])).length
  const correctCount = submitted
    ? items.filter((it, idx) => answers[it.id ?? it.number ?? idx + 1] === it.correctKey).length
    : 0
  const partMeta = toeicPartByNumber(task.part) as ToeicPartMeta
  const partSetsHref = toeicHash(task.section, { mode: 'practice', part: task.part })
  const currentSetIdx = Math.max(
    0,
    partTasks.findIndex((t) => t.id === task.id),
  )
  const cleanTitle = cleanPracticeSetTitle(ja && task.jaTitle ? task.jaTitle : task.title)

  const renderReviewItem = (
    it: ToeicQuestion,
    idx: number,
    groupIdx = 0,
    groupTurns: readonly ToeicTurn[] = [],
  ): React.ReactElement => {
    const key = it.id ?? it.number ?? idx + 1
    const num = it.number ?? idx + 1
    const user = answers[key]
    const missed = user !== it.correctKey
    const correctOpt = it.options.find((o) => o.key === it.correctKey)
    const rawSkill = ja
      ? it.jaSkillTag || localizeToeicTag(it.skillTag || it.errorTag || '', true)
      : it.skillTag || it.errorTag
    const evidenceTurnObj =
      typeof it.evidenceTurn === 'number' && groupTurns[it.evidenceTurn] ? groupTurns[it.evidenceTurn] : null
    const primary = pickLocalizedTextAndMarks(
      ja,
      correctOpt?.explain,
      correctOpt?.jaExplain,
      correctOpt?.explainMarks,
      correctOpt?.jaExplainMarks,
    )
    const l1 = pickLocalizedTextAndMarks(ja, it.l1Trap, it.jaL1Trap, it.l1TrapMarks, it.jaL1TrapMarks)

    return (
      <div key={key} className={`ansReview${missed ? ' is-missed' : ''}`}>
        <div className="split">
          <div className="line">
            <b>{num}.</b>
            <Verdict chosen={user} correctKey={it.correctKey} ja={ja} />
            {rawSkill && <span className="tc-rev-pattern-pill">{rawSkill}</span>}
          </div>
          {evidenceTurnObj && typeof evidenceTurnObj.start === 'number' && (
            <button
              type="button"
              className="tc-rev-jump-btn"
              onClick={() => reviewPlayerRefs.current[groupIdx]?.playSegment(evidenceTurnObj.start as number, evidenceTurnObj.end)}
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

        {task.kind === 'part1' && it.photo && (
          <img
            className={`tablePhoto${reviewPhotoBw ? ' is-exam-bw' : ''}`}
            src={it.photo.src}
            alt={it.photo.alt}
          />
        )}
        {(task.kind === 'part1' || task.kind === 'part2') && it.audioSrc && (
          <ToeicWaveformPlayer src={it.audioSrc} language={language} />
        )}
        {(it.promptText || it.prompt || it.sentence) && (
          <p className="tc-rev-stem" lang="en">{it.promptText || it.prompt || it.sentence}</p>
        )}

        {task.kind === 'part5' && <Part5ClauseSkeleton chunks={it.chunks} ja={ja} />}

        <div className="solution">
          <b>{it.correctKey}</b> &nbsp; <span lang="en">{correctOpt?.text}</span>
        </div>
        {correctOpt?.explain && (
          <p lang="en">
            <ToeicAnnotatedText text={correctOpt.explain} marks={correctOpt.explainMarks} active={showMarks} />
          </p>
        )}
        {ja && correctOpt?.jaExplain && (
          <p className="tc-support-sub" lang="ja">
            <ToeicAnnotatedText text={correctOpt.jaExplain} marks={correctOpt.jaExplainMarks} active={showMarks} />
          </p>
        )}

        {(it.l1Trap || (ja && it.jaL1Trap)) && (
          <div className="tc-rev-l1">
            <strong lang="en">Key note</strong>
            <div>
              {it.l1Trap && (
                <p style={{ margin: 0 }} lang="en">
                  <ToeicAnnotatedText text={it.l1Trap} marks={it.l1TrapMarks} active={showMarks} />
                </p>
              )}
              {ja && it.jaL1Trap && (
                <p className="tc-support-sub" style={{ margin: it.l1Trap ? '4px 0 0' : 0 }} lang="ja">
                  <ToeicAnnotatedText text={it.jaL1Trap} marks={it.jaL1TrapMarks} active={showMarks} />
                </p>
              )}
            </div>
          </div>
        )}

        <details className="fold" open={missed}>
          <summary>
            <span>{ja ? 'すべての選択肢を比較する' : 'Compare all choices'}</span>
            <ToeicIcon name="chevron-down" />
          </summary>
          <div>
            {it.options.map((o) => {
              const rawTag = o.trapTag || o.aspectTag || ''
              const localizedTag = ja ? o.jaTrapTag || o.jaAspectTag || localizeToeicTag(rawTag, true) : rawTag
              const isKey = o.key === it.correctKey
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
      <div className="tcc-runner-bar">
        <a href={partSetsHref} className="tcc-back-btn">
          <ToeicIcon name="chevron-left" />
          <span>{ja ? `Part ${task.part} セット一覧` : `Part ${task.part} sets`}</span>
        </a>
        {partTasks.length > 0 && (
          <span className="tcc-runner-set-num">
            {ja
              ? `セット ${currentSetIdx + 1} / ${partTasks.length}`
              : `Set ${currentSetIdx + 1} of ${partTasks.length}`}
          </span>
        )}
      </div>

      <div className="lead">
        <div>
          <h1>
            {ja ? `Part ${task.part} · セット ${currentSetIdx + 1}` : `Part ${task.part} · Set ${currentSetIdx + 1}`}
          </h1>
          <p>{cleanTitle || (ja ? partMeta.jaName : partMeta.name)}</p>
        </div>
      </div>

      {!submitted ? (
        /* Official ETS Test Booklet (.bookDesk.ets-desk) + OMR Bubble Sheet (.sheet.ets-sheet) */
        <div className="bookDesk ets-desk">
          <section className={`booklet ets-booklet p${task.part}${task.section === 'reading' ? ' zeroMark' : ''}`} aria-label="Test booklet">
            <EtsDirectionsBox
              part={task.part}
              directions={task.directions || ORIGINAL_PART_DIRECTIONS[task.part]}
            />

            {task.kind === 'part1' && (
              <div className="ets-p1-stack">
                {(task.items || []).map((it, idx) => (
                  <div
                    key={it.id ?? idx}
                    className={`ets-p1-item${audioStatus === 'playing' && playingTrackIdx === idx ? ' is-active-group' : ''}`}
                  >
                    <b className="ets-p1-num">{it.number}.</b>
                    <div>
                      {it.photo && <img className="ets-p1-photo" src={it.photo.src} alt={it.photo.alt} />}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {task.kind === 'part2' && (
              <div className="ets-p2-list" lang="en">
                {(task.items || []).map((it, idx) => (
                  <div
                    key={it.id ?? idx}
                    className={`ets-p2-row${audioStatus === 'playing' && playingTrackIdx === idx ? ' is-active' : ''}`}
                  >
                    <b>{it.number}.</b>
                    <span>Mark your answer on your answer sheet.</span>
                  </div>
                ))}
              </div>
            )}

            {task.kind === 'part34' && (
              <div className="ets-multi-groups">
                {part34Groups.map((g, gi) => {
                  const firstNum = g.questions?.[0]?.number
                  const lastNum = g.questions?.[g.questions.length - 1]?.number
                  const isActiveGroup = audioStatus === 'playing' && playingTrackIdx === gi
                  return (
                    <div
                      key={g.id || `p34-${gi}`}
                      className={`ets-group-block${isActiveGroup ? ' is-active-group' : ''}`}
                    >
                      {part34Groups.length > 1 && firstNum != null && (
                        <p className="ets-ref-line" lang="en">
                          <b>Questions {firstNum}-{lastNum}</b> refer to the following {task.part === 3 ? 'conversation' : 'talk'}
                          {g.graphic ? ' and graphic' : ''}.
                        </p>
                      )}
                      {g.graphic ? (
                        <div className="ets-p34-with-graphic">
                          <ToeicGraphicCard graphic={g.graphic} showBridge={false} language={language} />
                          <div className="ets-q-stack">
                            {(g.questions || []).map((q) => (
                              <EtsQuestionItem key={q.number} number={q.number} prompt={q.prompt} options={q.options} />
                            ))}
                            <div className="ets-set-rule" aria-hidden="true" />
                          </div>
                        </div>
                      ) : (
                        <div className="ets-q-stack">
                          {(g.questions || []).map((q) => (
                            <EtsQuestionItem key={q.number} number={q.number} prompt={q.prompt} options={q.options} />
                          ))}
                          <div className="ets-set-rule" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}

            {task.kind === 'part5' && (
              <div className="ets-q-grid-2">
                {(task.items || []).map((it) => (
                  <EtsQuestionItem
                    key={it.id ?? it.number}
                    number={it.number}
                    sentence={it.sentence}
                    options={it.options}
                  />
                ))}
              </div>
            )}

            {task.kind === 'part6' && (
              <div className="ets-multi-groups">
                {part6Groups.map((g, gi) => (
                  <div key={g.id || `p6-${gi}`} className="ets-group-block">
                    <EtsReferenceLine
                      range={[g.blanks?.[0]?.number, g.blanks?.[g.blanks.length - 1]?.number]}
                      docs={[g.doc]}
                    />
                    <EtsDocument doc={g.doc} isPart6={true} blanks={g.blanks} showMarks={false} />
                    <div className="ets-q-grid-2">
                      {(g.blanks || []).map((b) => (
                        <EtsQuestionItem key={b.number} number={b.number} options={b.options} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {task.kind === 'part7' && (
              <div className="ets-multi-groups">
                {part7Groups.map((g, gi) => {
                  const docs = g.docs || []
                  const qs = g.questions || []
                  return (
                    <div key={g.id || `p7-${gi}`} className="ets-group-block">
                      {docs.length === 1 ? (
                        <div className="ets-p7-single">
                          <EtsReferenceLine range={[qs[0]?.number, qs[qs.length - 1]?.number]} docs={docs} />
                          <EtsDocument doc={docs[0]} />
                          <div className="ets-q-grid-2">
                            {qs.map((q) => (
                              <EtsQuestionItem key={q.number} number={q.number} prompt={q.prompt} options={q.options} />
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div>
                          <EtsReferenceLine range={[qs[0]?.number, qs[qs.length - 1]?.number]} docs={docs} />
                          <div className="ets-p7-spread">
                            <div>
                              {docs.map((doc, di) => (
                                <EtsDocument key={doc.id || di} doc={doc} />
                              ))}
                            </div>
                            <div className="ets-q-stack">
                              {qs.map((q) => (
                                <EtsQuestionItem key={q.number} number={q.number} prompt={q.prompt} options={q.options} />
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </section>

          {/* Right Sticky Optical-Scan Answer Sheet (.sheet.ets-sheet) */}
          <section className="sheet ets-sheet" aria-label="Answer sheet">
            {audioHeld && <ToeicReviewAudioNotice language={language} />}
            {!audioHeld && audioClips.length > 0 && (
              <div className="lockPlay">
                <audio
                  ref={audioQueueRef}
                  src={audioClips[playingTrackIdx]}
                  preload="auto"
                  onEnded={handleClipEnded}
                />
                <button
                  type="button"
                  className="action"
                  disabled={audioStatus !== 'idle'}
                  onClick={startSinglePlay}
                >
                  <ToeicIcon name={audioStatus === 'playing' ? 'audio-lines' : audioStatus === 'done' ? 'check' : 'play'} />
                  <span>
                    {audioStatus === 'playing'
                      ? (ja ? `再生中 (${playingTrackIdx + 1}/${audioClips.length})` : `Playing (${playingTrackIdx + 1}/${audioClips.length})`)
                      : audioStatus === 'done'
                        ? (ja ? '再生済み' : 'Recording finished')
                        : (ja ? '音声を再生' : 'Play recording')}
                  </span>
                </button>
                <small>
                  {audioStatus === 'idle'
                    ? `${Math.floor(totalAudioSec / 60)}:${String(totalAudioSec % 60).padStart(2, '0')} · ${ja ? '1回のみ' : 'One play'}`
                    : ''}
                </small>
              </div>
            )}

            <div className="ets-sheet-head">
              <h3>{ja ? '解答用紙' : 'Answer Sheet'}</h3>
              <span>
                {answeredCount} / {items.length}
              </span>
            </div>

            <div className="bubblesheet">
              <div className="ets-sheet-part">PART {task.part}</div>
              {items.map((it, idx) => {
                const key = it.id ?? it.number ?? idx + 1
                const num = it.number ?? idx + 1
                const letters = task.part === 2 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D']
                return (
                  <div key={key} className="sheetRow" role="group" aria-label={`Question ${num}`}>
                    <button type="button" className="sheetRowNum" disabled>
                      {num}
                    </button>
                    {letters.map((l) => (
                      <button
                        key={l}
                        type="button"
                        className="oval"
                        aria-pressed={answers[key] === l}
                        aria-label={`${num} ${l}`}
                        onClick={() => handleMark(key, l)}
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
              disabled={answeredCount === 0}
              onClick={finalize}
            >
              <span>{ja ? '答え合わせ' : 'Check answers'}</span>
              <ToeicIcon name="arrow-right" />
            </button>
          </section>
        </div>
      ) : (
        /* High-Signal Scannable Review with Audio-Turn Jumps, Clause Skeleton & Evidence Highlights */
        <div>
          <div className="split late">
            <h2>
              {ja ? '解説' : 'Review'} &nbsp; <span className="graded">{correctCount} / {items.length}</span>
            </h2>
            <div className="line">
              <ToeicAnnotationsBar
                showMarks={showMarks}
                onToggle={() => setShowMarks((v) => !v)}
                language={language}
              />
              {task.kind === 'part1' && (
                <button
                  type="button"
                  className="bare"
                  aria-pressed={reviewPhotoBw}
                  onClick={() => setReviewPhotoBw((v) => !v)}
                >
                  <span>{reviewPhotoBw ? (ja ? 'カラー表示' : 'Color view') : (ja ? '本番の白黒表示' : 'Exam B&W view')}</span>
                </button>
              )}
              <button type="button" className="bare" onClick={handleReset}>
                <ToeicIcon name="rotate-ccw" />
                <span>{ja ? 'もう一度' : 'Try again'}</span>
              </button>
            </div>
          </div>

          {task.kind === 'part34' && part34Groups.map((g, gi) => {
            const groupTurns = resolveTurnTimes(g.turns || [], g.audioSrc)
            return (
              <div key={g.id || `rev-p34-${gi}`} className="tc-rev-group">
                {part34Groups.length > 1 && (
                  <h3 className="tc-rev-group-title">
                    {ja
                      ? `${task.part === 3 ? '会話' : 'トーク'} ${gi + 1} (Q${g.questions?.[0]?.number}-${g.questions?.[g.questions.length - 1]?.number})`
                      : `${task.part === 3 ? 'Conversation' : 'Talk'} ${gi + 1} (Q${g.questions?.[0]?.number}-${g.questions?.[g.questions.length - 1]?.number})`}
                  </h3>
                )}
                {g.audioSrc && (
                  <ToeicWaveformPlayer
                    ref={(el: WaveformPlayerHandle | null) => {
                      reviewPlayerRefs.current[gi] = el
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
                {(g.questions || []).map((q, qi) => renderReviewItem(q, qi, gi, groupTurns))}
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
                              reviewPlayerRefs.current[gi]?.playSegment(turn.start, turn.end)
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

          {task.kind === 'part6' && part6Groups.map((g, gi) => (
            <div key={g.id || `rev-p6-${gi}`} className="tc-rev-group">
              {part6Groups.length > 1 && (
                <h3 className="tc-rev-group-title">
                  {ja
                    ? `文書 ${gi + 1} (Q${g.blanks?.[0]?.number}-${g.blanks?.[g.blanks.length - 1]?.number})`
                    : `Passage ${gi + 1} (Q${g.blanks?.[0]?.number}-${g.blanks?.[g.blanks.length - 1]?.number})`}
                </h3>
              )}
              <details className="fold" open={part6Groups.length === 1}>
                <summary>
                  <span>{ja ? '本文を確認する' : 'Review the text'}</span>
                  <ToeicIcon name="chevron-down" />
                </summary>
                <div>
                  <EtsDocument doc={g.doc} isPart6={true} blanks={g.blanks} showMarks={showMarks} />
                </div>
              </details>
              {(g.blanks || []).map((b, bi) => renderReviewItem(b, bi, gi))}
            </div>
          ))}

          {task.kind === 'part7' && part7Groups.map((g, gi) => {
            const groupHighlights = (g.questions || []).flatMap((q) =>
              Array.isArray(q.evidence) ? q.evidence : q.evidence ? [q.evidence] : [],
            )
            return (
              <div key={g.id || `rev-p7-${gi}`} className="tc-rev-group">
                {part7Groups.length > 1 && (
                  <h3 className="tc-rev-group-title">
                    {ja
                      ? `パッセージ ${gi + 1} (Q${g.questions?.[0]?.number}-${g.questions?.[g.questions.length - 1]?.number})`
                      : `Passage Set ${gi + 1} (Q${g.questions?.[0]?.number}-${g.questions?.[g.questions.length - 1]?.number})`}
                  </h3>
                )}
                <details className="fold">
                  <summary>
                    <span>{ja ? '根拠ハイライト付きで本文を確認する' : 'Review documents with highlighted evidence'}</span>
                    <ToeicIcon name="chevron-down" />
                  </summary>
                  <div>
                    {(g.docs || []).map((doc, di) => (
                      <EtsDocument key={doc.id || di} doc={doc} highlights={groupHighlights} showMarks={showMarks} />
                    ))}
                  </div>
                </details>
                {(g.questions || []).map((q, qi) => renderReviewItem(q, qi, gi))}
              </div>
            )
          })}

          {(task.kind === 'part1' || task.kind === 'part2' || task.kind === 'part5') &&
            items.map((it, idx) => renderReviewItem(it, idx, 0))}

          <div className="split studyFoot">
            <a href={partSetsHref} className="back">
              <ToeicIcon name="chevron-left" />
              <span>{ja ? `Part ${task.part} セット一覧` : `Part ${task.part} sets`}</span>
            </a>
            {nextTask ? (
              <a href={toeicHash(nextTask.section, { mode: 'practice', part: nextTask.part, task: nextTask.id })} className="action">
                <span>{ja ? '次のセットへ' : 'Next set'}</span>
                <ToeicIcon name="arrow-right" />
              </a>
            ) : (
              <a href={partSetsHref} className="action">
                <span>{ja ? `Part ${task.part} に戻る` : `All Part ${task.part} sets`}</span>
                <ToeicIcon name="arrow-right" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
