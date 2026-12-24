import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../../Language'
import { REF_ART_SVG } from '../ref/refArtSvg.js'
import { formatRefTime, RefAudioBar, useRefAudioClip } from '../ref/RefAudioPlayer.jsx'
import { IconLightbulb, IconPlay, IconVolume2 } from '../ref/RefIcons.jsx'
import { PART_PLAYBOOKS } from './data/skillMethods'
import { SPEAKING_STUDY_AUDIO_META } from './data/speakingAudioMeta'
import { SPEAKING_PART1_TOPICS } from './data/speakingPart1Models'
import { SPEAKING_PART2_CARDS } from './data/speakingPart2Models'
import { SPEAKING_PART3_SETS } from './data/speakingPart3Models'
import { getStudyV3Ui } from './studyI18n'
import {
  AnnotatedInlineText,
  CompactMethodSteps,
  resolveStudyAudioUrl,
  SpeakingPracticeTimer,
} from './StudyPrimitives'
import type { LexiconHighlight, SpeakingAnnotatedAnswer, TextAnnotation } from './types'
import './ielts-study-v3.css'

const PART2_BEAT_LABELS = ['Opening', 'Setting the scene', 'Key detail', 'Looking back']

function splitSpeakingSentences(text: string): string[] {
  const clean = text.trim().replace(/\s+/g, ' ')
  return clean
    .split(/(?<!\bMr)(?<!\bMrs)(?<!\bMs)(?<!\bDr)(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
}

interface SpokenChunk {
  text: string
  label?: string
  annotations: TextAnnotation[]
  keyPrefix: string
}

function mapAnnotationsToChunks(
  fullText: string,
  annotations: TextAnnotation[],
  chunks: Array<{ text: string; label?: string }>,
): SpokenChunk[] {
  const result: SpokenChunk[] = []
  let textCursor = 0
  let annCursor = 0

  chunks.forEach((chunk, cIdx) => {
    const startPos = fullText.indexOf(chunk.text, textCursor)
    const chunkStart = startPos >= 0 ? startPos : textCursor
    const chunkEnd = chunkStart + chunk.text.length
    textCursor = chunkEnd

    const chunkAnns: TextAnnotation[] = []
    let searchFrom = 0
    while (annCursor < annotations.length) {
      const ann = annotations[annCursor]
      const inChunk = chunk.text.indexOf(ann.phrase, searchFrom)
      if (inChunk >= 0) {
        chunkAnns.push(ann)
        searchFrom = inChunk + ann.phrase.length
        annCursor += 1
      } else {
        // Check if this annotation belongs to a later chunk
        const inFullLater = fullText.indexOf(ann.phrase, chunkEnd)
        if (inFullLater >= 0) break
        annCursor += 1
      }
    }

    result.push({
      text: chunk.text,
      label: chunk.label,
      annotations: chunkAnns,
      keyPrefix: `${cIdx}-`,
    })
  })

  return result
}

function CandidateAvatar({ gender }: { gender: 'F' | 'M' }) {
  if (gender === 'M') {
    return (
      <span className="is3-spk-avatar is-candidate" aria-hidden="true">
        <img src={REF_ART_SVG.avatarCaller} alt="" />
      </span>
    )
  }
  return (
    <span className="is3-spk-avatar is-candidate" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none">
        <circle cx="12" cy="8.5" r="3.6" fill="currentColor" opacity="0.88" />
        <path
          d="M5.5 19.5c.8-3.3 3.4-5 6.5-5s5.7 1.7 6.5 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}

function ExaminerAvatar() {
  return (
    <span className="is3-spk-avatar is-examiner" aria-hidden="true">
      <img src={REF_ART_SVG.avatarReceptionist} alt="" />
    </span>
  )
}

function CleanPhraseList({ items }: { items: LexiconHighlight[] }) {
  return (
    <ul className="is3-clean-phrases">
      {items.map((item) => (
        <li key={item.phrase}>
          <strong lang="en">{item.phrase}</strong>
          <span>{item.note}</span>
        </li>
      ))}
    </ul>
  )
}

function SpeakingQaStudio({
  title,
  accent,
  topics,
  timerSeconds,
}: {
  title: string
  accent: string
  topics: Array<{
    id: string
    label: string
    questions: Array<{
      id: string
      question: string
      hint: string
      model: SpeakingAnnotatedAnswer
    }>
  }>
  timerSeconds: number
}) {
  const { activeLanguage } = useLanguage()
  const ui = useMemo(() => getStudyV3Ui(activeLanguage), [activeLanguage])

  const [topicId, setTopicId] = useState(topics[0]?.id ?? '')
  const activeTopic = topics.find((t) => t.id === topicId) || topics[0]
  const [qIdx, setQIdx] = useState(0)
  const [rightTab, setRightTab] = useState<'model' | 'phrases'>('model')
  const [showMarks, setShowMarks] = useState(true)
  const [manualLine, setManualLine] = useState(0)
  const [selected, setSelected] = useState<{ key: string; ann: TextAnnotation } | null>(null)

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const rowRefs = useRef<Array<HTMLDivElement | null>>([])

  const activeQ = activeTopic?.questions[qIdx] || activeTopic?.questions[0]
  const audioId = activeQ?.model.audioId || ''
  const audioMeta = audioId ? SPEAKING_STUDY_AUDIO_META[audioId] : undefined

  const spokenChunks = useMemo(() => {
    if (!activeQ) return []
    const sentences = splitSpeakingSentences(activeQ.model.text)
    return mapAnnotationsToChunks(
      activeQ.model.text,
      activeQ.model.annotations,
      sentences.map((s) => ({ text: s })),
    )
  }, [activeQ])

  const audioSource = useMemo(() => {
    if (!audioId || !audioMeta || !activeQ) return null
    return {
      id: audioId,
      src: resolveStudyAudioUrl(audioId),
      duration: audioMeta.duration,
      peaks: audioMeta.peaks,
      lines: audioMeta.lines,
      script: [
        ['Examiner', activeQ.question],
        ...spokenChunks.map((c) => ['Candidate', c.text]),
      ],
    }
  }, [audioId, audioMeta, activeQ, spokenChunks])

  const clip = useRefAudioClip(audioSource, true)

  useEffect(() => {
    setQIdx(0)
    setRightTab('model')
  }, [topicId])

  useEffect(() => {
    setRightTab('model')
    setManualLine(0)
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    let firstSel: { key: string; ann: TextAnnotation } | null = null
    for (let i = 0; i < spokenChunks.length; i++) {
      if (spokenChunks[i].annotations.length > 0) {
        firstSel = { key: `${spokenChunks[i].keyPrefix}0`, ann: spokenChunks[i].annotations[0] }
        break
      }
    }
    setSelected(firstSel)
  }, [activeQ?.id, spokenChunks])

  const activeLineIdx =
    clip.playing || clip.position > 0 ? Math.max(0, clip.index) : manualLine

  useEffect(() => {
    if (rightTab !== 'model') return
    const container = scrollRef.current
    const row = rowRefs.current[activeLineIdx]
    if (!container || !row) return
    if (activeLineIdx === 0 && clip.position === 0 && !clip.playing) {
      container.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const cRect = container.getBoundingClientRect()
    const rRect = row.getBoundingClientRect()
    const rowTop = rRect.top - cRect.top + container.scrollTop
    const targetTop = Math.max(0, rowTop - Math.round(container.clientHeight * 0.2))
    container.scrollTo({ top: targetTop, behavior: 'smooth' })
  }, [activeLineIdx, clip.playing, clip.position, rightTab])

  if (!activeTopic || !activeQ) return null
  const wordCount = activeQ.model.text.trim().split(/\s+/).filter(Boolean).length
  const totalLines = audioMeta?.lines.length ?? spokenChunks.length + 1

  const playSegment = (fromIdx: number, toIdx = fromIdx) => {
    setManualLine(fromIdx)
    if (audioSource) {
      clip.segment(fromIdx, Math.min(toIdx, totalLines - 1))
    }
  }

  return (
    <section className="iec-card is3-walk-card is3-studio-card is3-spk-studio listen" aria-label={title}>
      <header className="is3-walk-header">
        <h2>{title}</h2>
        <span className="is3-walk-accent">{accent}</span>
      </header>

      <div className="is3-strip-scroll" role="group" aria-label="Choose speaking topic">
        {topics.map((t) => (
          <button
            key={t.id}
            type="button"
            className="is3-filter-pill is-compact"
            aria-pressed={t.id === activeTopic.id}
            onClick={() => setTopicId(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {audioSource && <RefAudioBar clip={clip} />}

      <div className="spread listen-body is3-listen-spread is3-open-spread">
        <section className="is3-open-col">
          <div className="is3-open-col-head">
            <h3>Questions</h3>
            <SpeakingPracticeTimer seconds={timerSeconds} label="Target" ui={ui} />
          </div>

          <div className="is3-spk-q-list">
            {activeTopic.questions.map((q, idx) => {
              const isFocused = idx === qIdx
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`is3-spk-q-row${isFocused ? ' is-focused' : ''}`}
                  aria-pressed={isFocused}
                  onClick={() => setQIdx(idx)}
                >
                  <span className="is3-exam-qnum">{idx + 1}</span>
                  <span className="is3-spk-q-copy">
                    <strong lang="en">{q.question}</strong>
                    {isFocused && <small>{q.hint}</small>}
                  </span>
                  <IconVolume2 size={14} className="is3-spk-q-audio-dot" aria-hidden="true" />
                </button>
              )
            })}
          </div>
        </section>

        <section className="is3-open-col is-right-col">
          <div className="is3-open-col-head">
            <div className="is3-mini-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'model'}
                className={rightTab === 'model' ? 'is-active' : ''}
                onClick={() => setRightTab('model')}
              >
                Spoken exchange
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'phrases'}
                className={rightTab === 'phrases' ? 'is-active' : ''}
                onClick={() => setRightTab('phrases')}
              >
                Phrases ({activeQ.model.phrases.length})
              </button>
            </div>

            {rightTab === 'model' && (
              <button
                type="button"
                className="is3-inline-toggle"
                aria-pressed={showMarks}
                onClick={() => setShowMarks((v) => !v)}
              >
                <span className="slider-dot" />
                Marks
              </button>
            )}
          </div>

          {rightTab === 'model' ? (
            <div className="is3-open-scroll is3-spk-flow" ref={scrollRef}>
              <div className="is3-spk-turn-head">
                <span className="is3-spk-who">
                  <ExaminerAvatar />
                  <strong>Examiner</strong> · British
                </span>
              </div>

              <div
                ref={(el) => {
                  rowRefs.current[0] = el
                }}
                role="button"
                tabIndex={0}
                className={`is3-spk-examiner-line${activeLineIdx === 0 ? ' is-active' : ''}`}
                onClick={() => playSegment(0, 0)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    playSegment(0, 0)
                  }
                }}
              >
                <span className="is3-spk-ts">{formatRefTime(audioMeta?.lines[0]?.start ?? 0)}</span>
                <p lang="en">{activeQ.question}</p>
              </div>

              <div className="is3-spk-turn-head">
                <span className="is3-spk-who">
                  <CandidateAvatar gender={audioMeta?.gender ?? 'F'} />
                  <strong>Candidate</strong> · {audioMeta?.accent ?? 'British'} · {wordCount} {ui.wordsLabel}
                </span>
                {audioSource && (
                  <button
                    type="button"
                    className="is3-spk-replay-link"
                    onClick={() => playSegment(1, totalLines - 1)}
                  >
                    <IconPlay size={11} fill="currentColor" />
                    Answer only
                  </button>
                )}
              </div>

              <div className="is3-spk-beats">
                {spokenChunks.map((chunk, sIdx) => {
                  const lineIdx = sIdx + 1
                  const isActive = activeLineIdx === lineIdx
                  const ts = audioMeta?.lines[lineIdx]?.start ?? 0
                  return (
                    <div
                      key={`${activeQ.id}-s-${sIdx}`}
                      ref={(el) => {
                        rowRefs.current[lineIdx] = el
                      }}
                      role="button"
                      tabIndex={0}
                      className={`is3-spk-beat${isActive ? ' is-active' : ''}`}
                      onClick={() => playSegment(lineIdx, lineIdx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          playSegment(lineIdx, lineIdx)
                        }
                      }}
                    >
                      <span className="is3-spk-ts">{formatRefTime(ts)}</span>
                      <div className="is3-spk-beat-body">
                        <p lang="en">
                          <AnnotatedInlineText
                            text={chunk.text}
                            annotations={chunk.annotations}
                            showMarks={showMarks}
                            activeKey={selected?.key ?? null}
                            keyPrefix={chunk.keyPrefix}
                            onSelectAnnotation={(key, ann) => setSelected({ key, ann })}
                          />
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="is3-open-scroll">
              <CleanPhraseList items={activeQ.model.phrases} />
            </div>
          )}
        </section>
      </div>

      {showMarks && selected && rightTab === 'model' && (
        <div className="is3-exam-explain" aria-live="polite">
          <div className="is3-exam-explain-row">
            <IconLightbulb size={15} className="is3-exam-explain-icon" />
            <p>
              <span className={`is3-legend-chip is-tag-${selected.ann.tag}`} style={{ marginRight: 6 }}>
                {ui.tags[selected.ann.tag]}
              </span>
              <strong lang="en">&ldquo;{selected.ann.phrase}&rdquo;</strong> {selected.ann.note}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

function SpeakingPart2Card() {
  const { activeLanguage } = useLanguage()
  const ui = useMemo(() => getStudyV3Ui(activeLanguage), [activeLanguage])

  const [cardId, setCardId] = useState(SPEAKING_PART2_CARDS[0]?.id ?? '')
  const [rightTab, setRightTab] = useState<'model' | 'notes' | 'phrases' | 'draft'>('model')
  const [showMarks, setShowMarks] = useState(true)
  const [manualBeat, setManualBeat] = useState(0)
  const [myNotes, setMyNotes] = useState('')

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const beatRefs = useRef<Array<HTMLDivElement | null>>([])

  const active =
    SPEAKING_PART2_CARDS.find((c) => c.id === cardId) || SPEAKING_PART2_CARDS[0]
  const audioId = active?.model.audioId || ''
  const audioMeta = audioId ? SPEAKING_STUDY_AUDIO_META[audioId] : undefined

  const spokenBeats = useMemo(() => {
    if (!active) return []
    const sentences = splitSpeakingSentences(active.model.text)
    const counts =
      audioMeta?.beatCounts && audioMeta.beatCounts.length > 0
        ? audioMeta.beatCounts
        : (() => {
            const n = sentences.length
            const base = Math.floor(n / 4)
            const rem = n % 4
            return [0, 1, 2, 3].map((i) => base + (i < rem ? 1 : 0))
          })()
    const rawBeats: Array<{ text: string; label: string }> = []
    let idx = 0
    counts.forEach((count, bIdx) => {
      const slice = sentences.slice(idx, idx + count)
      if (slice.length > 0) {
        rawBeats.push({
          text: slice.join(' '),
          label: PART2_BEAT_LABELS[bIdx] || `Part ${bIdx + 1}`,
        })
      }
      idx += count
    })
    return mapAnnotationsToChunks(active.model.text, active.model.annotations, rawBeats)
  }, [active, audioMeta])

  const [selected, setSelected] = useState<{ key: string; ann: TextAnnotation } | null>(null)

  const audioSource = useMemo(() => {
    if (!audioId || !audioMeta || !active) return null
    return {
      id: audioId,
      src: resolveStudyAudioUrl(audioId),
      duration: audioMeta.duration,
      peaks: audioMeta.peaks,
      lines: audioMeta.lines,
      script: spokenBeats.map((b) => ['Candidate', b.text]),
    }
  }, [audioId, audioMeta, active, spokenBeats])

  const clip = useRefAudioClip(audioSource, true)

  useEffect(() => {
    setMyNotes('')
    setRightTab('model')
    setManualBeat(0)
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    let firstSel: { key: string; ann: TextAnnotation } | null = null
    for (let i = 0; i < spokenBeats.length; i++) {
      if (spokenBeats[i].annotations.length > 0) {
        firstSel = { key: `${spokenBeats[i].keyPrefix}0`, ann: spokenBeats[i].annotations[0] }
        break
      }
    }
    setSelected(firstSel)
  }, [active?.id, spokenBeats])

  const activeBeatIdx =
    clip.playing || clip.position > 0 ? Math.max(0, clip.index) : manualBeat

  useEffect(() => {
    if (rightTab !== 'model') return
    const container = scrollRef.current
    const row = beatRefs.current[activeBeatIdx]
    if (!container || !row) return
    if (activeBeatIdx === 0 && clip.position === 0 && !clip.playing) {
      container.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const cRect = container.getBoundingClientRect()
    const rRect = row.getBoundingClientRect()
    const rowTop = rRect.top - cRect.top + container.scrollTop
    const targetTop = Math.max(0, rowTop - Math.round(container.clientHeight * 0.14))
    container.scrollTo({ top: targetTop, behavior: 'smooth' })
  }, [activeBeatIdx, clip.playing, clip.position, rightTab])

  if (!active) return null
  const wordCount = active.model.text.trim().split(/\s+/).filter(Boolean).length

  const playBeat = (idx: number) => {
    setManualBeat(idx)
    if (audioSource) {
      clip.segment(idx, idx)
    }
  }

  return (
    <section
      className="iec-card is3-walk-card is3-studio-card is3-spk-studio listen"
      aria-label="Curated Band 9 Part 2 Cue Cards"
    >
      <header className="is3-walk-header">
        <h2>Band 9 Part 2 Cue Cards</h2>
        <span className="is3-walk-accent">10 Archetypes · 1m Prep + 2m Talk</span>
      </header>

      <div className="is3-strip-scroll" role="group" aria-label="Choose Part 2 cue card">
        {SPEAKING_PART2_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            className="is3-filter-pill is-compact"
            aria-pressed={card.id === active.id}
            onClick={() => setCardId(card.id)}
          >
            {card.title}
          </button>
        ))}
      </div>

      {audioSource && <RefAudioBar clip={clip} />}

      <div className="spread listen-body is3-listen-spread is3-open-spread">
        <section className="is3-open-col">
          <div className="is3-open-col-head">
            <h3>Candidate Task Card</h3>
            <span className="is3-walk-accent">{active.archetype}</span>
          </div>

          <div className="is3-cuecard-pane">
            <div className="is3-exam-box is3-cue-box" lang="en">
              <p className="is3-compact-prompt">{active.prompt}</p>
              <ul className="is3-compact-bullets">
                {active.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="is3-compact-meta">
                <strong>{ui.roundingOff}:</strong> {active.roundingOff}
              </p>
            </div>
            <div className="is3-cue-timers">
              <SpeakingPracticeTimer seconds={60} label={ui.prepTimer} ui={ui} />
              <SpeakingPracticeTimer seconds={120} label={ui.speakTimer} ui={ui} />
            </div>
          </div>
        </section>

        <section className="is3-open-col is-right-col">
          <div className="is3-open-col-head">
            <div className="is3-mini-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'model'}
                className={rightTab === 'model' ? 'is-active' : ''}
                onClick={() => setRightTab('model')}
              >
                Talk
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'notes'}
                className={rightTab === 'notes' ? 'is-active' : ''}
                onClick={() => setRightTab('notes')}
              >
                1m Notes
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'phrases'}
                className={rightTab === 'phrases' ? 'is-active' : ''}
                onClick={() => setRightTab('phrases')}
              >
                Phrases
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'draft'}
                className={rightTab === 'draft' ? 'is-active' : ''}
                onClick={() => setRightTab('draft')}
              >
                Draft
              </button>
            </div>
            {rightTab === 'model' && (
              <button
                type="button"
                className="is3-inline-toggle"
                aria-pressed={showMarks}
                onClick={() => setShowMarks((v) => !v)}
              >
                <span className="slider-dot" />
                Marks
              </button>
            )}
          </div>

          {rightTab === 'model' && (
            <div className="is3-open-scroll is3-spk-flow" ref={scrollRef}>
              <div className="is3-spk-turn-head">
                <span className="is3-spk-who">
                  <CandidateAvatar gender={audioMeta?.gender ?? 'F'} />
                  <strong>Candidate</strong> · {audioMeta?.accent ?? 'British'} · {wordCount} {ui.wordsLabel}
                </span>
                {audioSource && (
                  <button
                    type="button"
                    className="is3-spk-replay-link"
                    onClick={() => {
                      setManualBeat(0)
                      clip.segment(0, spokenBeats.length - 1)
                    }}
                  >
                    <IconPlay size={11} fill="currentColor" />
                    Replay talk
                  </button>
                )}
              </div>

              <div className="is3-spk-beats">
                {spokenBeats.map((beat, bIdx) => {
                  const isActive = activeBeatIdx === bIdx
                  const ts = audioMeta?.lines[bIdx]?.start ?? 0
                  return (
                    <div
                      key={`${active.id}-b-${bIdx}`}
                      ref={(el) => {
                        beatRefs.current[bIdx] = el
                      }}
                      role="button"
                      tabIndex={0}
                      className={`is3-spk-beat${isActive ? ' is-active' : ''}`}
                      onClick={() => playBeat(bIdx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          playBeat(bIdx)
                        }
                      }}
                    >
                      <span className="is3-spk-ts">{formatRefTime(ts)}</span>
                      <div className="is3-spk-beat-body">
                        {beat.label && <span className="is3-spk-beat-label">{beat.label}</span>}
                        <p lang="en">
                          <AnnotatedInlineText
                            text={beat.text}
                            annotations={beat.annotations}
                            showMarks={showMarks}
                            activeKey={selected?.key ?? null}
                            keyPrefix={beat.keyPrefix}
                            onSelectAnnotation={(key, ann) => setSelected({ key, ann })}
                          />
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {rightTab === 'notes' && (
            <div className="is3-open-scroll is3-plan-pane">
              <dl className="is3-dl is-compact">
                <div>
                  <dt>Core choice</dt>
                  <dd>{active.oneMinNotes.coreChoice}</dd>
                </div>
                <div>
                  <dt>Past anchor</dt>
                  <dd>{active.oneMinNotes.pastAnchor}</dd>
                </div>
                <div>
                  <dt>Present detail</dt>
                  <dd>{active.oneMinNotes.presentDetail}</dd>
                </div>
                <div>
                  <dt>Future / reflection</dt>
                  <dd>{active.oneMinNotes.futureReflection}</dd>
                </div>
              </dl>
              <div className="is3-trigger-pills">
                {active.oneMinNotes.triggerWords.map((word) => (
                  <span key={word} className="is3-trigger-pill" lang="en">
                    {word}
                  </span>
                ))}
              </div>
            </div>
          )}

          {rightTab === 'phrases' && (
            <div className="is3-open-scroll">
              <CleanPhraseList items={active.model.phrases} />
            </div>
          )}

          {rightTab === 'draft' && (
            <div className="is3-open-scroll">
              <textarea
                className="is3-scratch-textarea"
                rows={8}
                value={myNotes}
                onChange={(e) => setMyNotes(e.target.value)}
                placeholder="Jot 10-15 trigger words only (Past / Present / Future anchors), then press Start timer on 2-min speak..."
              />
            </div>
          )}
        </section>
      </div>

      {showMarks && selected && rightTab === 'model' && (
        <div className="is3-exam-explain" aria-live="polite">
          <div className="is3-exam-explain-row">
            <IconLightbulb size={15} className="is3-exam-explain-icon" />
            <p>
              <span className={`is3-legend-chip is-tag-${selected.ann.tag}`} style={{ marginRight: 6 }}>
                {ui.tags[selected.ann.tag]}
              </span>
              <strong lang="en">&ldquo;{selected.ann.phrase}&rdquo;</strong> {selected.ann.note}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

export function SpeakingMethodCard({ part }: { part: number }) {
  const { activeLanguage } = useLanguage()
  const ui = useMemo(() => getStudyV3Ui(activeLanguage), [activeLanguage])
  const playbook = useMemo(
    () => PART_PLAYBOOKS.find((p) => p.skill === 'speaking' && p.part === part),
    [part],
  )
  if (!playbook) return null
  return (
    <CompactMethodSteps
      title={ui.howToTacklePart}
      timing={playbook.timing}
      steps={playbook.steps}
      skill="speaking"
    />
  )
}

export function SpeakingModelsCard({ part }: { part: number }) {
  const p1Topics = useMemo(
    () =>
      SPEAKING_PART1_TOPICS.map((t) => ({
        id: t.id,
        label: t.topic,
        questions: t.questions.map((q) => ({
          id: q.id,
          question: q.question,
          hint: q.strategyHint,
          model: q.model,
        })),
      })),
    [],
  )

  const p3Topics = useMemo(
    () =>
      SPEAKING_PART3_SETS.map((s) => ({
        id: s.id,
        label: s.theme,
        questions: s.questions.map((q) => ({
          id: q.id,
          question: q.question,
          hint: q.thinkingMove,
          model: q.model,
        })),
      })),
    [],
  )

  if (part === 1) {
    return (
      <SpeakingQaStudio
        title="Band 9 Part 1 Library"
        accent="10 Topics · 40 Questions · 20-30s target"
        topics={p1Topics}
        timerSeconds={30}
      />
    )
  }
  if (part === 2) return <SpeakingPart2Card />
  return (
    <SpeakingQaStudio
      title="Band 9 Part 3 Discussions"
      accent="10 Themes · 30 Questions · 40-50s target"
      topics={p3Topics}
      timerSeconds={45}
    />
  )
}

export function SpeakingStudyHub({ part }: { part: number }) {
  return (
    <div className="is3-hub">
      <SpeakingMethodCard part={part} />
      <SpeakingModelsCard part={part} />
    </div>
  )
}
