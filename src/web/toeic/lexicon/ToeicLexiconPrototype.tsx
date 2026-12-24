import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Glyph from '../../Glyph'
import {
  CONFUSABLE_CHECK,
  LEXICON_CARDS,
  LEXICON_CHAPTER_META,
  LISTEN_TRAPS,
  SCENE_LEXICON_ENTRIES,
  SLASH_TRAPS,
  WORKPLACE_MICRO_SCENE,
  type AnnotatedPart,
  type HeroSentence,
  type LexiconCard,
} from './toeicLexiconData'
import {
  AudioPlayButton,
  CurvedArrowIcon,
  DiptychVisual,
  MultiSenseTableVisual,
  SpeakerHeadIcon,
  StatusPipelineVisual,
  TimelineLimitVisual,
} from './ToeicLexiconVisuals'
import './toeic-lexicon.css'

/* --- Simple Studio MP3 + Speech Fallback Audio Controller --- */
function useLexiconAudio() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [slow, setSlow] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current = null
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setActiveId(null)
  }, [])

  useEffect(() => () => stop(), [stop])

  const playClip = useCallback(
    (clipId: string, fallbackText?: string) => {
      if (activeId === clipId) {
        stop()
        return
      }
      stop()
      const audio = new Audio(`/audio/toeic-lexicon/${clipId}.mp3`)
      audio.playbackRate = slow ? 0.85 : 1
      audioRef.current = audio
      setActiveId(clipId)

      const fallbackSpeak = () => {
        if (!fallbackText || typeof window === 'undefined' || !('speechSynthesis' in window)) {
          setActiveId(null)
          return
        }
        const utter = new SpeechSynthesisUtterance(fallbackText)
        utter.lang = 'en-US'
        utter.rate = slow ? 0.84 : 0.98
        utter.onend = () => setActiveId(null)
        utter.onerror = () => setActiveId(null)
        window.speechSynthesis.speak(utter)
      }

      audio.onended = () => {
        audioRef.current = null
        setActiveId(null)
      }
      audio.onerror = () => {
        audioRef.current = null
        fallbackSpeak()
      }
      audio.play().catch(() => {
        audioRef.current = null
        fallbackSpeak()
      })
    },
    [activeId, slow, stop],
  )

  const speakText = useCallback(
    (id: string, text: string) => {
      if (activeId === id) {
        stop()
        return
      }
      stop()
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
      const utter = new SpeechSynthesisUtterance(text)
      utter.lang = 'en-US'
      utter.rate = slow ? 0.84 : 0.98
      setActiveId(id)
      utter.onend = () => setActiveId(null)
      utter.onerror = () => setActiveId(null)
      window.speechSynthesis.speak(utter)
    },
    [activeId, slow, stop],
  )

  return {
    activeId,
    slow,
    toggleSlow: () => setSlow((v) => !v),
    playClip,
    speakText,
    stop,
  }
}

type AudioController = ReturnType<typeof useLexiconAudio>

function ColoredParts({ parts }: { parts: AnnotatedPart[] }) {
  return (
    <>
      {parts.map((part, idx) =>
        part.tone ? (
          <span key={idx} className={`tlx-tone-${part.tone} is-strong`}>
            {part.text}
          </span>
        ) : (
          <React.Fragment key={idx}>{part.text}</React.Fragment>
        ),
      )}
    </>
  )
}

function HeroAnnotatedLine({
  hero,
  audio,
}: {
  hero: HeroSentence
  audio: AudioController
}) {
  const lineRef = useRef<HTMLParagraphElement | null>(null)
  const hasTop = hero.parts.some((p) => p.arrow && p.pos === 'top')
  const hasBottom = hero.parts.some((p) => p.arrow && p.pos !== 'top')
  const playing = audio.activeId === hero.audioId
  const plainText = hero.parts.map((p) => p.text).join('')

  useLayoutEffect(() => {
    const el = lineRef.current
    if (!el) return undefined
    const clamp = () => {
      const card = el.closest('.tlx-card-main') as HTMLElement | null
      if (!card) return
      const rect = card.getBoundingClientRect()
      const minX = rect.left + 14
      const maxX = rect.right - 14
      el.querySelectorAll<HTMLElement>('.tlx-callout').forEach((node) => {
        node.style.setProperty('--tlx-shift-x', '0px')
        const nr = node.getBoundingClientRect()
        let shift = 0
        if (nr.left < minX) shift = Math.ceil(minX - nr.left)
        else if (nr.right > maxX) shift = -Math.ceil(nr.right - maxX)
        if (shift !== 0) node.style.setProperty('--tlx-shift-x', `${shift}px`)
      })
    }
    clamp()
    window.addEventListener('resize', clamp)
    return () => window.removeEventListener('resize', clamp)
  }, [hero])

  return (
    <div className={`tlx-hero-row${playing ? ' is-speaking' : ''}`}>
      <div
        className={
          'tlx-hero-audio-slot' +
          (hasTop ? ' has-top-arrow' : '') +
          (hasBottom ? ' has-bottom-arrow' : '')
        }
      >
        <AudioPlayButton
          playing={playing}
          label={playing ? 'Stop audio' : `Play ${hero.accent} example`}
          onClick={() => audio.playClip(hero.audioId, plainText)}
        />
      </div>
      <p
        ref={lineRef}
        lang="en"
        className={
          'tlx-hero-line' +
          (hasTop ? ' has-top-arrow' : '') +
          (hasBottom ? ' has-bottom-arrow' : '')
        }
      >
        {hero.parts.map((part, idx) => {
          if (!part.arrow) {
            return part.tone ? (
              <span key={idx} className={`tlx-tone-${part.tone}`}>
                {part.text}
              </span>
            ) : (
              <React.Fragment key={idx}>{part.text}</React.Fragment>
            )
          }
          const dir = part.align ?? 'right'
          const pos = part.pos ?? 'bottom'
          return (
            <span key={idx} className={`tlx-annotated-tok tlx-tone-${part.tone ?? 'a'}`}>
              {part.text}
              <span className={`tlx-callout is-${pos} is-${dir}`} aria-label={part.arrow}>
                {pos === 'top' ? (
                  <>
                    <CurvedArrowIcon dir="center" pos="top" />
                    <span className="tlx-callout-text">{part.arrow}</span>
                  </>
                ) : dir === 'left' ? (
                  <>
                    <span className="tlx-callout-text">{part.arrow}</span>
                    <CurvedArrowIcon dir="right" pos="bottom" />
                  </>
                ) : (
                  <>
                    <CurvedArrowIcon dir="left" pos="bottom" />
                    <span className="tlx-callout-text">{part.arrow}</span>
                  </>
                )}
              </span>
            </span>
          )
        })}
      </p>
      <span className="tlx-accent-chip" title={`${hero.accent} accent`}>
        {hero.accent}
      </span>
    </div>
  )
}

/* --- Decision-First -> Grammar-Annotated Lexicon Card --- */
function DecisionLexiconCard({
  card,
  earFirst,
  audio,
  pickedId,
  skipped,
  onPick,
  onSkip,
  onReset,
}: {
  card: LexiconCard
  earFirst: boolean
  audio: AudioController
  pickedId: string | null
  skipped: boolean
  onPick: (choiceId: string) => void
  onSkip: () => void
  onReset: () => void
}) {
  const [peekText, setPeekText] = useState(false)
  const revealed = pickedId !== null || skipped
  const pickedChoice = card.decision.choices.find((c) => c.id === pickedId) ?? null
  const hidePromptLine = earFirst && !revealed && !peekText && !card.decision.showRightHalfVisual
  const promptPlaying = audio.activeId === card.decision.audioId

  useEffect(() => {
    if (!earFirst) setPeekText(false)
  }, [earFirst])

  return (
    <section className="tlx-unit" aria-label={`Card ${card.number}: ${card.termA.text} vs ${card.termB.text}`}>
      <article className={`tlx-card-main${revealed ? ' is-revealed' : ' is-checking'}`}>
        <div className="tlx-card-top">
          <div className="tlx-card-head">
            <span className="tlx-num-badge" aria-hidden="true">{card.number}</span>
            {revealed ? (
              <div className="tlx-pair-heading">
                <span className="tlx-term-pill is-a">
                  <strong>{card.termA.text}</strong>
                  {card.termA.pos && <small>{card.termA.pos}</small>}
                  <AudioPlayButton
                    size="sm"
                    playing={audio.activeId === card.termA.audioId}
                    label={`Pronounce ${card.termA.text}`}
                    onClick={() => audio.playClip(card.termA.audioId, card.termA.text)}
                  />
                </span>
                <span className="tlx-vs">vs</span>
                <span className="tlx-term-pill is-b">
                  <strong>{card.termB.text}</strong>
                  {card.termB.pos && <small>{card.termB.pos}</small>}
                  <AudioPlayButton
                    size="sm"
                    playing={audio.activeId === card.termB.audioId}
                    label={`Pronounce ${card.termB.text}`}
                    onClick={() => audio.playClip(card.termB.audioId, card.termB.text)}
                  />
                </span>
              </div>
            ) : (
              <h2 className="tlx-check-title">{card.decision.question}</h2>
            )}
          </div>

          {revealed ? (
            <button type="button" className="tlx-ghost-link" onClick={onReset}>
              Try check again
            </button>
          ) : (
            <span className="tlx-pattern-tag">{card.patternTag}</span>
          )}
        </div>

        {/* STAGE 1: 2-SECOND DECISION CHECK */}
        {!revealed && (
          <div className="tlx-decision-stage">
            {card.decision.showRightHalfVisual && card.visual.kind === 'diptych' ? (
              <DiptychVisual
                src={card.visual.src}
                alt={card.visual.alt}
                labelA={card.visual.labelA}
                labelB={card.visual.labelB}
                cropSide="right"
              />
            ) : (
              <div className={`tlx-prompt-box${promptPlaying ? ' is-speaking' : ''}`}>
                <AudioPlayButton
                  playing={promptPlaying}
                  label={`Listen in ${card.decision.accent} accent`}
                  onClick={() => audio.playClip(card.decision.audioId, card.decision.line)}
                />
                <div className="tlx-prompt-copy">
                  {hidePromptLine ? (
                    <div className="tlx-ear-mask">
                      <span>Listen first, then make the call.</span>
                      <button type="button" className="tlx-peek-btn" onClick={() => setPeekText(true)}>
                        Show text
                      </button>
                    </div>
                  ) : (
                    <p className="tlx-prompt-line" lang="en">
                      &ldquo;{card.decision.line}&rdquo;
                    </p>
                  )}
                </div>
                <span className="tlx-accent-chip">{card.decision.accent}</span>
              </div>
            )}

            <div className="tlx-choice-row" role="group" aria-label={card.decision.question}>
              {card.decision.choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  className="tlx-decision-btn"
                  onClick={() => onPick(choice.id)}
                >
                  {choice.label}
                </button>
              ))}
            </div>

            <div className="tlx-decision-foot">
              <button type="button" className="tlx-ghost-link" onClick={onSkip}>
                Just show the notes
              </button>
            </div>
          </div>
        )}

        {/* STAGE 2: GRAMMAR-STYLE ANNOTATED REVEAL */}
        {revealed && (
          <div className="tlx-reveal-stage">
            {pickedChoice && (
              <div
                className={`tlx-feedback-banner ${pickedChoice.isCorrect ? 'is-good' : 'is-trap'}`}
                role="status"
              >
                <span className="tlx-feedback-dot" aria-hidden="true" />
                <span>{pickedChoice.feedback}</span>
              </div>
            )}

            <p className="tlx-explain">{card.explain}</p>

            <div className="tlx-heroes-stack">
              {card.heroes.map((hero, idx) => (
                <HeroAnnotatedLine key={idx} hero={hero} audio={audio} />
              ))}
            </div>

            {card.visual.kind === 'diptych' && (
              <DiptychVisual
                src={card.visual.src}
                alt={card.visual.alt}
                labelA={card.visual.labelA}
                labelB={card.visual.labelB}
              />
            )}
            {card.visual.kind === 'pipeline' && <StatusPipelineVisual />}
            {card.visual.kind === 'timeline' && <TimelineLimitVisual />}
            {card.visual.kind === 'table' && (
              <MultiSenseTableVisual
                caption={card.visual.caption}
                headers={card.visual.headers}
                rows={card.visual.rows}
              />
            )}

            <aside className="tlx-note-box" aria-label="Note">
              <p>
                <strong className="tlx-note-label">Note: </strong>
                {card.note.parts.map((part, idx) =>
                  part.underline ? (
                    <u key={idx} className={`tlx-note-u${part.tone ? ` is-${part.tone}` : ''}`}>
                      {part.text}
                    </u>
                  ) : (
                    <React.Fragment key={idx}>{part.text}</React.Fragment>
                  ),
                )}
              </p>
            </aside>
          </div>
        )}
      </article>

      {/* CONNECTED EXAM CONTEXT FOOTER (DIALOGUE OR NOTICE) */}
      {revealed && (card.dialogue || card.notice) && (
        <>
          <div className="tlx-connector" aria-hidden="true" />
          <div className="tlx-context-box">
            {card.dialogue && (
              <div className="tlx-dialogue">
                <span className="tlx-context-label">In talk</span>
                <div className="tlx-dialogue-lines">
                  {card.dialogue.map((turn, idx) => {
                    const playing = audio.activeId === turn.audioId
                    const text = turn.parts.map((p) => p.text).join('')
                    return (
                      <div key={idx} className={`tlx-d-line${playing ? ' is-speaking' : ''}`}>
                        <SpeakerHeadIcon speaker={turn.speaker} />
                        <p className="tlx-d-text" lang="en">
                          <ColoredParts parts={turn.parts} />
                        </p>
                        <AudioPlayButton
                          size="sm"
                          playing={playing}
                          label={`Play line ${idx + 1} (${turn.accent})`}
                          onClick={() => audio.playClip(turn.audioId, text)}
                        />
                        <span className="tlx-accent-chip is-quiet">{turn.accent}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {card.notice && (
              <div className="tlx-mini-notice">
                <span className="tlx-context-label">In a notice</span>
                <div className="tlx-mini-notice-paper">
                  <div className="tlx-mini-notice-meta">
                    <span>{card.notice.from}</span>
                    <strong>{card.notice.subject}</strong>
                  </div>
                  <p lang="en">
                    <ColoredParts parts={card.notice.parts} />
                  </p>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  )
}

/* --- Layer 2 Showcase: Workplace Micro-Scene with Tap-to-Inspect Words --- */
function WorkplaceMicroSceneCard({ audio }: { audio: AudioController }) {
  const [selectedId, setSelectedId] = useState<string>('effective')
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({})
  const entry = SCENE_LEXICON_ENTRIES[selectedId]

  const toggleSave = (id: string) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section className="tlx-scene-unit" aria-label="Workplace notice scene">
      <div className="tlx-scene-intro">
        <h2>In a real notice</h2>
        <p>
          Ordinary context words do not need their own giant card. Tap any underlined phrase to check its exam trap in place.
        </p>
      </div>

      <article className="tlx-notice-paper">
        <header className="tlx-notice-header">
          <div className="tlx-notice-meta">
            <span>{WORKPLACE_MICRO_SCENE.from}</span>
            <span>{WORKPLACE_MICRO_SCENE.date}</span>
          </div>
          <h3>{WORKPLACE_MICRO_SCENE.subject}</h3>
        </header>

        <div className="tlx-notice-body" lang="en">
          {WORKPLACE_MICRO_SCENE.paragraphs.map((para, pIdx) => (
            <p key={pIdx}>
              {para.map((tok, tIdx) => {
                if (!tok.entryId) return <React.Fragment key={tIdx}>{tok.text}</React.Fragment>
                const active = selectedId === tok.entryId
                const saved = Boolean(savedIds[tok.entryId])
                return (
                  <button
                    key={tIdx}
                    type="button"
                    className={`tlx-scene-tok${active ? ' is-active' : ''}${saved ? ' is-saved' : ''}`}
                    onClick={() => setSelectedId(tok.entryId!)}
                    aria-pressed={active}
                  >
                    {tok.text}
                  </button>
                )
              })}
            </p>
          ))}
        </div>

        {entry && (
          <div className="tlx-word-lens" aria-live="polite">
            <div className="tlx-lens-head">
              <div className="tlx-lens-title">
                <strong lang="en">{entry.term}</strong>
                <span className="tlx-lens-pos">{entry.pos}</span>
                <AudioPlayButton
                  size="sm"
                  playing={audio.activeId === `scene-${entry.id}`}
                  label={`Hear ${entry.term} in context`}
                  onClick={() => audio.speakText(`scene-${entry.id}`, entry.spokenText)}
                />
              </div>
              <button
                type="button"
                className={`tlx-save-btn${savedIds[entry.id] ? ' is-saved' : ''}`}
                onClick={() => toggleSave(entry.id)}
              >
                {savedIds[entry.id] ? 'Saved to review' : 'Save for review'}
              </button>
            </div>
            <p className="tlx-lens-meaning">{entry.meaning}</p>
            <div className="tlx-lens-meta">
              <span className="tlx-lens-chip">{entry.commonUse}</span>
            </div>
            <p className="tlx-lens-trap">
              <strong>Watch for: </strong>
              {entry.watchFor}
            </p>
          </div>
        )}
      </article>
    </section>
  )
}

/* --- Worksheet Mode: Inline Slash Traps + Ear-First Audio + Delayed Confusable --- */
function LexiconWorksheet({ audio }: { audio: AudioController }) {
  const [slashPicked, setSlashPicked] = useState<Record<string, string>>({})
  const [listenPicked, setListenPicked] = useState<Record<string, string>>({})
  const [confPicked, setConfPicked] = useState<string | null>(null)

  const totalItems = SLASH_TRAPS.length + LISTEN_TRAPS.length + 1
  const correctCount =
    SLASH_TRAPS.filter((item) => slashPicked[item.id] === item.correct).length +
    LISTEN_TRAPS.filter((item) => listenPicked[item.id] === item.correct).length +
    (confPicked === CONFUSABLE_CHECK.correct ? 1 : 0)

  const answeredCount =
    Object.keys(slashPicked).length + Object.keys(listenPicked).length + (confPicked ? 1 : 0)

  const resetAll = () => {
    setSlashPicked({})
    setListenPicked({})
    setConfPicked(null)
    audio.stop()
  }

  return (
    <div className="tlx-worksheet-stack">
      <div className="tlx-ws-status">
        <span>
          {answeredCount === 0
            ? `${totalItems} quick trap checks`
            : `${correctCount} / ${totalItems} right`}
        </span>
        {answeredCount > 0 && (
          <button type="button" className="tlx-ghost-link" onClick={resetAll}>
            Clear answers
          </button>
        )}
      </div>

      {/* Part 1: Inline Slash Traps */}
      <section className="tlx-ws-card" aria-label="Inline word choice traps">
        <div className="tlx-ws-head">
          <span className="tlx-num-badge">1</span>
          <div>
            <h2>Pick the word that fits the clue</h2>
            <p>Tap the right word directly inside each sentence.</p>
          </div>
        </div>

        <ol className="tlx-slash-list">
          {SLASH_TRAPS.map((item) => {
            const chosen = slashPicked[item.id]
            const right = chosen === item.correct
            return (
              <li key={item.id} className="tlx-slash-item">
                <p className="tlx-slash-line" lang="en">
                  {item.before}
                  <span className="tlx-slash-group" role="group">
                    {item.options.map((opt, oi) => {
                      const isPicked = chosen === opt
                      const isCorrectOpt = opt === item.correct
                      const stateClass = chosen
                        ? isPicked && isCorrectOpt
                          ? 'is-right'
                          : isPicked && !isCorrectOpt
                            ? 'is-wrong'
                            : isCorrectOpt
                              ? 'is-right-ghost'
                              : 'is-dim'
                        : ''
                      return (
                        <React.Fragment key={opt}>
                          {oi > 0 && <span className="tlx-slash-sep">/</span>}
                          <button
                            type="button"
                            className={`tlx-slash-opt ${stateClass}`}
                            onClick={() => setSlashPicked((prev) => ({ ...prev, [item.id]: opt }))}
                          >
                            {opt}
                          </button>
                        </React.Fragment>
                      )
                    })}
                  </span>
                  {item.after}
                </p>
                {chosen && (
                  <p className={`tlx-ws-why ${right ? 'is-good' : 'is-trap'}`}>
                    {item.why}
                  </p>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      {/* Part 2: Ear-First Listening Traps */}
      <section className="tlx-ws-card" aria-label="Listen first traps">
        <div className="tlx-ws-head">
          <span className="tlx-num-badge">2</span>
          <div>
            <h2>Hear it first, then decide</h2>
            <p>Transcripts stay hidden until you make the call, just like TOEIC Listening.</p>
          </div>
        </div>

        <div className="tlx-listen-list">
          {LISTEN_TRAPS.map((item) => {
            const chosen = listenPicked[item.id]
            const playing = audio.activeId === item.audioId
            const transcriptText = item.transcript.map((p) => p.text).join('')
            return (
              <div key={item.id} className="tlx-listen-item">
                <div className="tlx-listen-bar">
                  <AudioPlayButton
                    playing={playing}
                    label={`Play ${item.accent} audio clip`}
                    onClick={() => audio.playClip(item.audioId, transcriptText)}
                  />
                  <div className="tlx-listen-copy">
                    <strong>{item.question}</strong>
                    <span>{playing ? 'Playing clip...' : 'Tap play to hear the line'}</span>
                  </div>
                  <span className="tlx-accent-chip">{item.accent}</span>
                </div>

                <div className="tlx-choice-row">
                  {item.options.map((opt) => {
                    const isPicked = chosen === opt
                    const isCorrectOpt = opt === item.correct
                    const cls = chosen
                      ? isPicked && isCorrectOpt
                        ? 'is-right'
                        : isPicked && !isCorrectOpt
                          ? 'is-wrong'
                          : isCorrectOpt
                            ? 'is-right-ghost'
                            : 'is-dim'
                      : ''
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={`tlx-decision-btn ${cls}`}
                        onClick={() => setListenPicked((prev) => ({ ...prev, [item.id]: opt }))}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>

                {chosen && (
                  <div className="tlx-listen-reveal">
                    <p className="tlx-transcript-line" lang="en">
                      &ldquo;<ColoredParts parts={item.transcript} />&rdquo;
                    </p>
                    <p className={`tlx-ws-why ${chosen === item.correct ? 'is-good' : 'is-trap'}`}>
                      {item.why}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Part 3: Delayed Confusable Check */}
      <section className="tlx-ws-card" aria-label="Confusable distinction">
        <div className="tlx-ws-head">
          <span className="tlx-num-badge">3</span>
          <div>
            <h2>Confusable check</h2>
            <p>Tested after seeing complimentary in the notice, so the two spellings do not blur together.</p>
          </div>
        </div>

        <div className="tlx-slash-item">
          <p className="tlx-slash-line" lang="en">
            {CONFUSABLE_CHECK.promptBefore}
            <span className="tlx-slash-group" role="group">
              {CONFUSABLE_CHECK.options.map((opt, oi) => {
                const isPicked = confPicked === opt
                const isCorrectOpt = opt === CONFUSABLE_CHECK.correct
                const stateClass = confPicked
                  ? isPicked && isCorrectOpt
                    ? 'is-right'
                    : isPicked && !isCorrectOpt
                      ? 'is-wrong'
                      : isCorrectOpt
                        ? 'is-right-ghost'
                        : 'is-dim'
                  : ''
                return (
                  <React.Fragment key={opt}>
                    {oi > 0 && <span className="tlx-slash-sep">/</span>}
                    <button
                      type="button"
                      className={`tlx-slash-opt ${stateClass}`}
                      onClick={() => setConfPicked(opt)}
                    >
                      {opt}
                    </button>
                  </React.Fragment>
                )
              })}
            </span>
            {CONFUSABLE_CHECK.promptAfter}
          </p>
          {confPicked && (
            <p className={`tlx-ws-why ${confPicked === CONFUSABLE_CHECK.correct ? 'is-good' : 'is-trap'}`}>
              {CONFUSABLE_CHECK.contrastNote}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

/* --- Main Prototype Entry View --- */
export default function ToeicLexiconPrototype({ backHref }: { backHref: string }) {
  const audio = useLexiconAudio()
  const [mode, setMode] = useState<'notes' | 'worksheet'>('notes')
  const [focusMode, setFocusMode] = useState(false)
  const [focusIndex, setFocusIndex] = useState(0)
  const [earFirst, setEarFirst] = useState(false)
  const [picks, setPicks] = useState<Record<string, string>>({})
  const [skips, setSkips] = useState<Record<string, boolean>>({})

  const completedCards = LEXICON_CARDS.filter((c) => picks[c.id] || skips[c.id]).length

  useEffect(() => {
    if (!focusMode) return undefined
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocusMode(false)
      if (e.key === 'ArrowRight') setFocusIndex((i) => Math.min(LEXICON_CARDS.length - 1, i + 1))
      if (e.key === 'ArrowLeft') setFocusIndex((i) => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [focusMode])

  const handleModeSwitch = (nextMode: 'notes' | 'worksheet') => {
    audio.stop()
    setFocusMode(false)
    setMode(nextMode)
  }

  const renderCard = (card: LexiconCard) => (
    <DecisionLexiconCard
      key={card.id}
      card={card}
      earFirst={earFirst}
      audio={audio}
      pickedId={picks[card.id] ?? null}
      skipped={Boolean(skips[card.id])}
      onPick={(choiceId) => setPicks((prev) => ({ ...prev, [card.id]: choiceId }))}
      onSkip={() => setSkips((prev) => ({ ...prev, [card.id]: true }))}
      onReset={() => {
        setPicks((prev) => {
          const next = { ...prev }
          delete next[card.id]
          return next
        })
        setSkips((prev) => {
          const next = { ...prev }
          delete next[card.id]
          return next
        })
      }}
    />
  )

  return (
    <div className={`aw-page tlx-page${focusMode ? ' is-focus' : ''}`}>
      <div className="tlx-shell">
        <div className="tlx-sticky-bar">
          <a className="tlx-back-btn" href={backHref}>
            <Glyph name="back" size={17} />
            Vocabulary
          </a>

          <div className="tlx-mode-switch" data-mode={mode} role="tablist" aria-label="Study mode">
            <span className="tlx-mode-thumb" aria-hidden="true" />
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'notes'}
              className={mode === 'notes' ? 'is-active' : ''}
              onClick={() => handleModeSwitch('notes')}
            >
              Notes
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'worksheet'}
              className={mode === 'worksheet' ? 'is-active' : ''}
              onClick={() => handleModeSwitch('worksheet')}
            >
              Worksheet
            </button>
          </div>

          <div className="tlx-sticky-actions">
            <button
              type="button"
              className={`tlx-pill-btn${audio.slow ? ' is-on' : ''}`}
              onClick={audio.toggleSlow}
              aria-pressed={audio.slow}
              title="Toggle slower playback"
            >
              {audio.slow ? '0.85x' : '1x'}
            </button>
            {mode === 'notes' && (
              <>
                <button
                  type="button"
                  className={`tlx-pill-btn${earFirst ? ' is-on' : ''}`}
                  onClick={() => setEarFirst((v) => !v)}
                  aria-pressed={earFirst}
                  title="Hide sentence text until you decide by ear"
                >
                  Ear first
                </button>
                <button
                  type="button"
                  className={`tlx-pill-btn${focusMode ? ' is-on' : ''}`}
                  onClick={() => setFocusMode((v) => !v)}
                  aria-pressed={focusMode}
                >
                  {focusMode ? 'Exit focus' : 'Focus'}
                </button>
              </>
            )}
          </div>
        </div>

        {!focusMode && (
          <header className="tlx-chapter-head">
            <div className="tlx-chapter-kicker">
              <span className="tlx-chapter-pill">{LEXICON_CHAPTER_META.id}</span>
              <span className="tlx-chapter-track">TOEIC Business Lexicon · Prototype</span>
            </div>
            <h1>{LEXICON_CHAPTER_META.title}</h1>
            <p>{LEXICON_CHAPTER_META.subtitle}</p>
          </header>
        )}

        {mode === 'notes' && focusMode ? (
          <div className="tlx-focus-stage">
            <div className="tlx-focus-card-wrap">
              {renderCard(LEXICON_CARDS[focusIndex])}
            </div>
            <nav className="tlx-focus-nav" aria-label="Card navigation">
              <button
                type="button"
                className="tlx-nav-btn"
                disabled={focusIndex === 0}
                onClick={() => {
                  audio.stop()
                  setFocusIndex((i) => Math.max(0, i - 1))
                }}
              >
                Previous
              </button>
              <div className="tlx-focus-dots" aria-label={`Card ${focusIndex + 1} of ${LEXICON_CARDS.length}`}>
                {LEXICON_CARDS.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`tlx-dot${idx === focusIndex ? ' is-current' : ''}${picks[c.id] || skips[c.id] ? ' is-done' : ''}`}
                    aria-label={`Card ${idx + 1}`}
                    onClick={() => {
                      audio.stop()
                      setFocusIndex(idx)
                    }}
                  />
                ))}
              </div>
              {focusIndex < LEXICON_CARDS.length - 1 ? (
                <button
                  type="button"
                  className="tlx-nav-btn is-primary"
                  onClick={() => {
                    audio.stop()
                    setFocusIndex((i) => Math.min(LEXICON_CARDS.length - 1, i + 1))
                  }}
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  className="tlx-nav-btn is-primary"
                  onClick={() => handleModeSwitch('worksheet')}
                >
                  Open worksheet →
                </button>
              )}
            </nav>
          </div>
        ) : mode === 'notes' ? (
          <div className="tlx-flow-stack">
            {LEXICON_CARDS.map(renderCard)}

            <WorkplaceMicroSceneCard audio={audio} />

            {/* Clean Quick Recap Footer */}
            <section className="tlx-recap-card" aria-label="Chapter quick recap">
              <div className="tlx-recap-head">
                <h2>In this chapter</h2>
                <span>{completedCards} / {LEXICON_CARDS.length} checked</span>
              </div>
              <ul className="tlx-recap-list">
                {LEXICON_CHAPTER_META.recap.map((row) => (
                  <li key={row.lead}>
                    <strong>{row.lead}</strong>
                    <span>{row.summary}</span>
                  </li>
                ))}
              </ul>
              <div className="tlx-recap-foot">
                <button
                  type="button"
                  className="tlx-nav-btn is-primary"
                  onClick={() => {
                    handleModeSwitch('worksheet')
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  Open worksheet →
                </button>
              </div>
            </section>
          </div>
        ) : (
          <LexiconWorksheet audio={audio} />
        )}
      </div>
    </div>
  )
}
