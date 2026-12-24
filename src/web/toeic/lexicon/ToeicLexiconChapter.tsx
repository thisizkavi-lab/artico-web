import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Glyph from '../../Glyph'
import { useLanguage } from '../../Language'
import rawCatalog from './catalog.json'
import type {
  AnnotatedPart,
  HeroSentence,
  LexiconCard,
  LexiconCardJa,
  LexiconCatalog,
  LexiconChapter,
  LexiconChapterJa,
} from './types'
import type { LexiconAudioController } from './lexiconAudio'
import type { LexiconProgressState } from './lexiconState'
import {
  AudioPlayButton,
  CurvedArrowIcon,
  DiptychVisual,
  MultiSenseTableVisual,
  SpeakerHeadIcon,
  StatusPipelineVisual,
  TimelineLimitVisual,
} from './ToeicLexiconVisuals'

const catalog = rawCatalog as LexiconCatalog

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
  jaGloss,
  audio,
}: {
  hero: HeroSentence
  jaGloss?: string
  audio: LexiconAudioController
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
    <div className="tlx-hero-block">
      <div className={`tlx-hero-row${playing ? ' is-speaking' : ''}`}>
        <div className="tlx-hero-audio-slot">
          <AudioPlayButton
            playing={playing}
            label={playing ? 'Stop audio' : `Play ${hero.accent} example`}
            onClick={() => audio.playCue(hero.audioId, plainText)}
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
      {jaGloss && <p className="tlx-hero-gloss" lang="ja">{jaGloss}</p>}
    </div>
  )
}

/* --- Open Grammar-Style Contrast Card (English primary + quiet Japanese support) --- */
function OpenLexiconCard({
  card,
  jaCard,
  isJa,
  audio,
}: {
  card: LexiconCard
  jaCard?: LexiconCardJa | null
  isJa: boolean
  audio: LexiconAudioController
}) {
  return (
    <section className="tlx-unit" aria-label={`${card.termA.text} vs ${card.termB.text}`}>
      <article className="tlx-card-main">
        <div className="tlx-card-head">
          <span className="tlx-num-badge" aria-hidden="true">{card.number}</span>
          <div className="tlx-pair-heading">
            <span className="tlx-term-pill is-a">
              <strong lang="en">{card.termA.text}</strong>
              {card.termA.pos && <small>{card.termA.pos}</small>}
              <AudioPlayButton
                size="sm"
                playing={audio.activeId === card.termA.audioId}
                label={`Pronounce ${card.termA.text}`}
                onClick={() => audio.playCue(card.termA.audioId, card.termA.text)}
              />
            </span>
            <span className="tlx-vs">vs</span>
            <span className="tlx-term-pill is-b">
              <strong lang="en">{card.termB.text}</strong>
              {card.termB.pos && <small>{card.termB.pos}</small>}
              <AudioPlayButton
                size="sm"
                playing={audio.activeId === card.termB.audioId}
                label={`Pronounce ${card.termB.text}`}
                onClick={() => audio.playCue(card.termB.audioId, card.termB.text)}
              />
            </span>
          </div>
        </div>

        <div className="tlx-explain-stack">
          <p className="tlx-explain" lang="en">{card.explain}</p>
          {isJa && jaCard?.explain && (
            <p className="tlx-support-line" lang="ja">{jaCard.explain}</p>
          )}
        </div>

        <div className="tlx-heroes-stack">
          {card.heroes.map((hero, idx) => (
            <HeroAnnotatedLine
              key={idx}
              hero={hero}
              jaGloss={isJa ? jaCard?.heroGlosses?.[idx] : undefined}
              audio={audio}
            />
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
        {card.visual.kind === 'pipeline' && (
          <StatusPipelineVisual steps={card.visual.steps} />
        )}
        {card.visual.kind === 'timeline' && (
          <TimelineLimitVisual rows={card.visual.rows} />
        )}
        {card.visual.kind === 'table' && (
          <MultiSenseTableVisual
            caption={card.visual.caption}
            headers={card.visual.headers}
            rows={card.visual.rows}
          />
        )}

        <aside className="tlx-note-box" aria-label="Note">
          <p lang="en">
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
          {isJa && jaCard?.note && (
            <p className="tlx-support-note" lang="ja">{jaCard.note}</p>
          )}
        </aside>
      </article>

      {(card.dialogue || card.notice) && (
        <>
          <div className="tlx-connector" aria-hidden="true" />
          <div className="tlx-context-box">
            {card.dialogue && card.dialogue.length > 0 && (
              <div className="tlx-dialogue">
                <span className="tlx-context-label" lang="en">In talk</span>
                <div className="tlx-dialogue-lines">
                  {card.dialogue.map((turn, idx) => {
                    const playing = audio.activeId === turn.audioId
                    const text = turn.parts.map((p) => p.text).join('')
                    const jaLine = isJa ? jaCard?.dialogueGlosses?.[idx] : null
                    return (
                      <div key={idx} className={`tlx-d-line${playing ? ' is-speaking' : ''}`}>
                        <SpeakerHeadIcon speaker={turn.speaker} />
                        <div className="tlx-d-copy">
                          <p className="tlx-d-text" lang="en">
                            <ColoredParts parts={turn.parts} />
                          </p>
                          {jaLine && <p className="tlx-d-gloss" lang="ja">{jaLine}</p>}
                        </div>
                        <AudioPlayButton
                          size="sm"
                          playing={playing}
                          label={`Play line ${idx + 1}`}
                          onClick={() => audio.playCue(turn.audioId, text)}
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
                <span className="tlx-context-label" lang="en">In a notice</span>
                <div className="tlx-mini-notice-paper">
                  <div className="tlx-mini-notice-meta">
                    <span>{card.notice.from}</span>
                    <strong>{card.notice.subject}</strong>
                  </div>
                  <p lang="en">
                    <ColoredParts parts={card.notice.parts} />
                  </p>
                  {isJa && jaCard?.noticeGloss && (
                    <p className="tlx-d-gloss" lang="ja">{jaCard.noticeGloss}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  )
}

/* --- Workplace Micro-Scene (English primary + quiet Japanese support) --- */
function WorkplaceMicroSceneCard({
  chapter,
  ja,
  isJa,
  audio,
  savedTerms,
  onToggleSave,
}: {
  chapter: LexiconChapter
  ja?: LexiconChapterJa | null
  isJa: boolean
  audio: LexiconAudioController
  savedTerms: LexiconProgressState['savedTerms']
  onToggleSave: (entry: {
    id: string
    term: string
    pos: string
    meaning: string
    meaningJa?: string
    commonUse: string
    watchFor: string
    watchForJa?: string
    chapterId: string
    spokenText?: string
  }) => void
}) {
  const firstId = useMemo(() => {
    for (const para of chapter.scene.paragraphs) {
      for (const tok of para) {
        if (tok.entryId && chapter.scene.entries[tok.entryId]) return tok.entryId
      }
    }
    return Object.keys(chapter.scene.entries)[0] || ''
  }, [chapter])

  const [selectedId, setSelectedId] = useState<string>(firstId)
  const [showGloss, setShowGloss] = useState(false)

  useEffect(() => {
    setSelectedId(firstId)
    setShowGloss(false)
  }, [firstId])

  const entry = chapter.scene.entries[selectedId]
  const entryJa = ja?.scene?.entries?.[selectedId]
  const saveKey = `ch${chapter.id}:${selectedId}`
  const isSaved = Boolean(savedTerms[saveKey])

  return (
    <section className="tlx-scene-unit" aria-label="In a real notice">
      <div className="tlx-section-head-line">
        <h2 className="tlx-section-title" lang="en">In a real notice</h2>
        {isJa && <span className="tlx-support-inline" lang="ja">実際の文書で読む</span>}
      </div>

      <article className="tlx-notice-paper">
        <header className="tlx-notice-header">
          <div className="tlx-notice-meta">
            <span>{chapter.scene.from}</span>
            <span>{chapter.scene.date}</span>
          </div>
          <div className="tlx-notice-title-row">
            <h3 lang="en">{chapter.scene.subject}</h3>
            {isJa && ja?.scene?.paragraphGlosses && (
              <button
                type="button"
                className="tlx-ghost-link"
                onClick={() => setShowGloss((v) => !v)}
              >
                {showGloss ? 'Hide 日本語' : '日本語訳'}
              </button>
            )}
          </div>
        </header>

        <div className="tlx-notice-body" lang="en">
          {chapter.scene.paragraphs.map((para, pIdx) => (
            <div key={pIdx} className="tlx-notice-para-wrap">
              <p>
                {para.map((tok, tIdx) => {
                  if (!tok.entryId || !chapter.scene.entries[tok.entryId]) {
                    return <React.Fragment key={tIdx}>{tok.text}</React.Fragment>
                  }
                  const active = selectedId === tok.entryId
                  const saved = Boolean(savedTerms[`ch${chapter.id}:${tok.entryId}`])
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
              {isJa && showGloss && ja?.scene?.paragraphGlosses?.[pIdx] && (
                <p className="tlx-notice-gloss" lang="ja">{ja.scene.paragraphGlosses[pIdx]}</p>
              )}
            </div>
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
                  playing={audio.activeId === `scene-${saveKey}`}
                  label={`Hear ${entry.term}`}
                  onClick={() => audio.speakText(`scene-${saveKey}`, entry.spokenText)}
                />
              </div>
              <button
                type="button"
                className={`tlx-save-btn${isSaved ? ' is-saved' : ''}`}
                onClick={() =>
                  onToggleSave({
                    id: saveKey,
                    term: entry.term,
                    pos: entry.pos,
                    meaning: entry.meaning,
                    meaningJa: entryJa?.meaning,
                    commonUse: entry.commonUse,
                    watchFor: entry.watchFor,
                    watchForJa: entryJa?.watchFor,
                    chapterId: chapter.id,
                    spokenText: entry.spokenText,
                  })
                }
              >
                {isSaved ? 'Saved' : 'Save'}
              </button>
            </div>
            <p className="tlx-lens-meaning" lang="en">{entry.meaning}</p>
            {isJa && entryJa?.meaning && (
              <p className="tlx-support-line" lang="ja">{entryJa.meaning}</p>
            )}
            <div className="tlx-lens-trap">
              <p lang="en"><strong>Note: </strong>{entry.watchFor}</p>
              {isJa && entryJa?.watchFor && (
                <p className="tlx-support-note" lang="ja">{entryJa.watchFor}</p>
              )}
            </div>
          </div>
        )}
      </article>
    </section>
  )
}

/* --- Worksheet Mode (English primary exam questions + quiet Japanese support) --- */
function LexiconWorksheet({
  chapter,
  ja,
  isJa,
  audio,
  onCompleteChapter,
}: {
  chapter: LexiconChapter
  ja?: LexiconChapterJa | null
  isJa: boolean
  audio: LexiconAudioController
  onCompleteChapter: () => void
}) {
  const [earOnly, setEarOnly] = useState(false)
  const [decisionPicked, setDecisionPicked] = useState<Record<string, string>>({})
  const [slashPicked, setSlashPicked] = useState<Record<string, string>>({})
  const [listenPicked, setListenPicked] = useState<Record<string, string>>({})
  const [confPicked, setConfPicked] = useState<string | null>(null)

  useEffect(() => {
    setDecisionPicked({})
    setSlashPicked({})
    setListenPicked({})
    setConfPicked(null)
  }, [chapter.id])

  const ws = chapter.worksheet
  const totalItems = chapter.cards.length + ws.slashTraps.length + ws.listenTraps.length + 1
  const correctCount =
    chapter.cards.filter((c) => {
      const picked = decisionPicked[c.id]
      return c.decision.choices.some((chx) => chx.id === picked && chx.isCorrect)
    }).length +
    ws.slashTraps.filter((item) => slashPicked[item.id] === item.correct).length +
    ws.listenTraps.filter((item) => listenPicked[item.id] === item.correct).length +
    (confPicked === ws.confusableCheck.correct ? 1 : 0)

  const answeredCount =
    Object.keys(decisionPicked).length +
    Object.keys(slashPicked).length +
    Object.keys(listenPicked).length +
    (confPicked ? 1 : 0)

  useEffect(() => {
    if (answeredCount >= totalItems) {
      onCompleteChapter()
    }
  }, [answeredCount, totalItems, onCompleteChapter])

  const resetAll = () => {
    setDecisionPicked({})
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
            ? `${totalItems} questions`
            : `${correctCount} / ${totalItems} right`}
        </span>
        {answeredCount > 0 && (
          <button type="button" className="tlx-ghost-link" onClick={resetAll}>
            Clear answers
          </button>
        )}
      </div>

      {/* Section 1: Quick Situation Checks */}
      <section className="tlx-ws-card" aria-label="Check the meaning">
        <div className="tlx-ws-head-row">
          <div className="tlx-ws-head">
            <span className="tlx-num-badge">1</span>
            <div className="tlx-ws-title-wrap">
              <h2 lang="en">Check the meaning</h2>
              {isJa && <span className="tlx-support-inline" lang="ja">意味・状況を判断する</span>}
            </div>
          </div>
          <button
            type="button"
            className={`tlx-pill-btn${earOnly ? ' is-on' : ''}`}
            onClick={() => setEarOnly((v) => !v)}
            aria-pressed={earOnly}
          >
            Hide text
          </button>
        </div>

        <div className="tlx-listen-list">
          {chapter.cards.map((card, idx) => {
            const jaCard = ja?.cards?.[idx]
            const chosenId = decisionPicked[card.id]
            const chosenObj = card.decision.choices.find((c) => c.id === chosenId)
            const chosenJa = jaCard?.choices.find((c) => c.id === chosenId)
            const playing = audio.activeId === card.decision.audioId
            const showPhoto = Boolean(card.decision.showRightHalfVisual && card.visual.kind === 'diptych')

            return (
              <div key={card.id} className="tlx-listen-item">
                {showPhoto && card.visual.kind === 'diptych' ? (
                  <DiptychVisual
                    src={card.visual.src}
                    alt={card.visual.alt}
                    labelA={card.visual.labelA}
                    labelB={card.visual.labelB}
                    cropSide="right"
                  />
                ) : (
                  <div className="tlx-listen-bar">
                    <AudioPlayButton
                      playing={playing}
                      label={`Play ${card.decision.accent} line`}
                      onClick={() => audio.playCue(card.decision.audioId, card.decision.line)}
                    />
                    <div className="tlx-listen-copy">
                      {!earOnly || chosenId ? (
                        <strong lang="en">&ldquo;{card.decision.line}&rdquo;</strong>
                      ) : (
                        <span>Tap play and answer by ear</span>
                      )}
                      <span lang="en">{card.decision.question}</span>
                      {isJa && jaCard?.question && (
                        <span className="tlx-support-inline" lang="ja">{jaCard.question}</span>
                      )}
                    </div>
                    <span className="tlx-accent-chip">{card.decision.accent}</span>
                  </div>
                )}

                {showPhoto && (
                  <div className="tlx-photo-q-wrap">
                    <p className="tlx-photo-q" lang="en">{card.decision.question}</p>
                    {isJa && jaCard?.question && (
                      <p className="tlx-support-line" lang="ja">{jaCard.question}</p>
                    )}
                  </div>
                )}

                <div className="tlx-choice-row">
                  {card.decision.choices.map((chx) => {
                    const isPicked = chosenId === chx.id
                    const cls = chosenId
                      ? isPicked && chx.isCorrect
                        ? 'is-right'
                        : isPicked && !chx.isCorrect
                          ? 'is-wrong'
                          : chx.isCorrect
                            ? 'is-right-ghost'
                            : 'is-dim'
                      : ''
                    const jaLabel = isJa ? jaCard?.choices.find((x) => x.id === chx.id)?.label : null
                    return (
                      <button
                        key={chx.id}
                        type="button"
                        className={`tlx-decision-btn ${cls}`}
                        onClick={() => setDecisionPicked((prev) => ({ ...prev, [card.id]: chx.id }))}
                      >
                        <span lang="en">{chx.label}</span>
                        {jaLabel && <small className="tlx-btn-ja" lang="ja">{jaLabel}</small>}
                      </button>
                    )
                  })}
                </div>

                {chosenObj && (
                  <div className="tlx-ws-why-stack">
                    <p className={`tlx-ws-why ${chosenObj.isCorrect ? 'is-good' : 'is-trap'}`} lang="en">
                      {chosenObj.feedback}
                    </p>
                    {isJa && chosenJa?.feedback && (
                      <p className="tlx-support-line" lang="ja">{chosenJa.feedback}</p>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Section 2: Inline Slash Choice */}
      <section className="tlx-ws-card" aria-label="Pick the right word">
        <div className="tlx-ws-head">
          <span className="tlx-num-badge">2</span>
          <div className="tlx-ws-title-wrap">
            <h2 lang="en">Pick the right word</h2>
            {isJa && <span className="tlx-support-inline" lang="ja">文に合う語を選ぶ</span>}
          </div>
        </div>

        <ol className="tlx-slash-list">
          {ws.slashTraps.map((item, idx) => {
            const chosen = slashPicked[item.id]
            const right = chosen === item.correct
            const jaWhy = isJa ? ja?.worksheet?.slashWhys?.[idx] : null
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
                  <div className="tlx-ws-why-stack">
                    <p className={`tlx-ws-why ${right ? 'is-good' : 'is-trap'}`} lang="en">{item.why}</p>
                    {jaWhy && <p className="tlx-support-line" lang="ja">{jaWhy}</p>}
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      {/* Section 3: Listen First + Confusable Pair */}
      <section className="tlx-ws-card" aria-label="Listen and decide">
        <div className="tlx-ws-head">
          <span className="tlx-num-badge">3</span>
          <div className="tlx-ws-title-wrap">
            <h2 lang="en">Listen and decide</h2>
            {isJa && <span className="tlx-support-inline" lang="ja">音声で聞き分ける</span>}
          </div>
        </div>

        <div className="tlx-listen-list">
          {ws.listenTraps.map((item, idx) => {
            const chosen = listenPicked[item.id]
            const playing = audio.activeId === item.audioId
            const transcriptText = item.transcript.map((p) => p.text).join('')
            const jaItem = ja?.worksheet?.listenTraps?.[idx]
            return (
              <div key={item.id} className="tlx-listen-item">
                <div className="tlx-listen-bar">
                  <AudioPlayButton
                    playing={playing}
                    label={`Play ${item.accent} audio`}
                    onClick={() => audio.playCue(item.audioId, transcriptText)}
                  />
                  <div className="tlx-listen-copy">
                    <strong lang="en">{item.question}</strong>
                    {isJa && jaItem?.question && (
                      <span className="tlx-support-inline" lang="ja">{jaItem.question}</span>
                    )}
                  </div>
                  <span className="tlx-accent-chip">{item.accent}</span>
                </div>

                <div className="tlx-choice-row">
                  {item.options.map((opt, oi) => {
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
                        <span lang="en">{opt}</span>
                        {isJa && jaItem?.options?.[oi] && (
                          <small className="tlx-btn-ja" lang="ja">{jaItem.options[oi]}</small>
                        )}
                      </button>
                    )
                  })}
                </div>

                {chosen && (
                  <div className="tlx-listen-reveal">
                    <p className="tlx-transcript-line" lang="en">
                      &ldquo;<ColoredParts parts={item.transcript} />&rdquo;
                    </p>
                    {isJa && jaItem?.transcriptGloss && (
                      <p className="tlx-d-gloss" lang="ja">{jaItem.transcriptGloss}</p>
                    )}
                    <p className={`tlx-ws-why ${chosen === item.correct ? 'is-good' : 'is-trap'}`} lang="en">
                      {item.why}
                    </p>
                    {isJa && jaItem?.why && (
                      <p className="tlx-support-line" lang="ja">{jaItem.why}</p>
                    )}
                  </div>
                )}
              </div>
            )
          })}

          <div className="tlx-slash-item">
            <p className="tlx-slash-line" lang="en">
              {ws.confusableCheck.promptBefore}
              <span className="tlx-slash-group" role="group">
                {ws.confusableCheck.options.map((opt, oi) => {
                  const isPicked = confPicked === opt
                  const isCorrectOpt = opt === ws.confusableCheck.correct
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
              {ws.confusableCheck.promptAfter}
            </p>
            {confPicked && (
              <div className="tlx-ws-why-stack">
                <p className={`tlx-ws-why ${confPicked === ws.confusableCheck.correct ? 'is-good' : 'is-trap'}`} lang="en">
                  {ws.confusableCheck.contrastNote}
                </p>
                {isJa && ja?.worksheet?.confusableNote && (
                  <p className="tlx-support-line" lang="ja">{ja.worksheet.confusableNote}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default function ToeicLexiconChapter({
  chapter,
  ja,
  hubHref,
  chapterHref,
  initialMode,
  audio,
  state,
  onCompleteChapter,
  onToggleSave,
}: {
  chapter: LexiconChapter
  ja?: LexiconChapterJa | null
  hubHref: string
  chapterHref: (chapterId: string, mode?: 'notes' | 'worksheet') => string
  initialMode: 'notes' | 'worksheet'
  audio: LexiconAudioController
  state: LexiconProgressState
  onRecordChecked?: (chapterId: string, cardId: string) => void
  onCompleteChapter: (chapterId: string) => void
  onToggleSave: (entry: {
    id: string
    term: string
    pos: string
    meaning: string
    meaningJa?: string
    commonUse: string
    watchFor: string
    watchForJa?: string
    chapterId: string
    spokenText?: string
  }) => void
}) {
  const { activeLanguage: lang } = useLanguage()
  const isJa = lang === 'ja'
  const [mode, setMode] = useState<'notes' | 'worksheet'>(initialMode)
  const [focusMode, setFocusMode] = useState(false)
  const [focusIndex, setFocusIndex] = useState(0)

  const chMeta = useMemo(() => catalog.chapters.find((c) => c.id === chapter.id), [chapter.id])
  const chIdx = useMemo(() => catalog.chapters.findIndex((c) => c.id === chapter.id), [chapter.id])
  const prevChapter = chIdx > 0 ? catalog.chapters[chIdx - 1] : null
  const nextChapter = chIdx >= 0 && chIdx < catalog.chapters.length - 1 ? catalog.chapters[chIdx + 1] : null

  useEffect(() => {
    setMode(initialMode)
    setFocusMode(false)
    setFocusIndex(0)
  }, [chapter.id, initialMode])

  useEffect(() => {
    if (!focusMode) return undefined
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocusMode(false)
      if (e.key === 'ArrowRight') setFocusIndex((i) => Math.min(chapter.cards.length - 1, i + 1))
      if (e.key === 'ArrowLeft') setFocusIndex((i) => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [focusMode, chapter.cards.length])

  const handleModeSwitch = (nextMode: 'notes' | 'worksheet') => {
    audio.stop()
    setFocusMode(false)
    setMode(nextMode)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={`aw-page tlx-page${focusMode ? ' is-focus' : ''}`} lang={lang}>
      <div className="tlx-shell">
        <div className="tlx-sticky-bar">
          <a className="tlx-back-btn" href={hubHref} lang="en">
            <Glyph name="back" size={17} />
            Lexicon
          </a>

          <div className="tlx-mode-switch" data-mode={mode} role="tablist" aria-label="Study mode">
            <span className="tlx-mode-thumb" aria-hidden="true" />
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'notes'}
              className={mode === 'notes' ? 'is-active' : ''}
              onClick={() => handleModeSwitch('notes')}
              lang="en"
            >
              Notes
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'worksheet'}
              className={mode === 'worksheet' ? 'is-active' : ''}
              onClick={() => handleModeSwitch('worksheet')}
              lang="en"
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
              title="Toggle playback speed"
            >
              {audio.slow ? '0.85x' : '1x'}
            </button>
            {mode === 'notes' && (
              <button
                type="button"
                className={`tlx-pill-btn${focusMode ? ' is-on' : ''}`}
                onClick={() => setFocusMode((v) => !v)}
                aria-pressed={focusMode}
                lang="en"
              >
                {focusMode ? 'Exit focus' : 'Focus'}
              </button>
            )}
          </div>
        </div>

        {!focusMode && (
          <header className="tlx-chapter-head">
            <h1 lang="en">
              <span className="tlx-title-num">{chapter.id}</span>
              {chapter.title}
            </h1>
            {isJa && chMeta?.titleJa && (
              <span className="tlx-support-sub" lang="ja">{chMeta.titleJa}</span>
            )}
          </header>
        )}

        {mode === 'notes' && focusMode ? (
          <div className="tlx-focus-stage">
            <div className="tlx-focus-card-wrap">
              <OpenLexiconCard
                card={chapter.cards[focusIndex]}
                jaCard={ja?.cards?.[focusIndex] ?? null}
                isJa={isJa}
                audio={audio}
              />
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
              <div className="tlx-focus-dots" aria-label={`Card ${focusIndex + 1} of ${chapter.cards.length}`}>
                {chapter.cards.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`tlx-dot${idx === focusIndex ? ' is-current' : ''}`}
                    aria-label={`Card ${idx + 1}`}
                    onClick={() => {
                      audio.stop()
                      setFocusIndex(idx)
                    }}
                  />
                ))}
              </div>
              {focusIndex < chapter.cards.length - 1 ? (
                <button
                  type="button"
                  className="tlx-nav-btn is-primary"
                  onClick={() => {
                    audio.stop()
                    setFocusIndex((i) => Math.min(chapter.cards.length - 1, i + 1))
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
            {chapter.cards.map((card, idx) => (
              <OpenLexiconCard
                key={card.id}
                card={card}
                jaCard={ja?.cards?.[idx] ?? null}
                isJa={isJa}
                audio={audio}
              />
            ))}

            <WorkplaceMicroSceneCard
              chapter={chapter}
              ja={ja}
              isJa={isJa}
              audio={audio}
              savedTerms={state.savedTerms}
              onToggleSave={onToggleSave}
            />

            <section className="tlx-recap-card" aria-label="In this chapter">
              <div className="tlx-section-head-line">
                <h2 lang="en">In this chapter</h2>
                {isJa && <span className="tlx-support-inline" lang="ja">この章のまとめ</span>}
              </div>
              <ul className="tlx-recap-list">
                {chapter.recap.map((row, idx) => (
                  <li key={row.lead + idx}>
                    <strong lang="en">{row.lead}</strong>
                    <span lang="en">{row.summary}</span>
                    {isJa && ja?.recap?.[idx] && (
                      <span className="tlx-support-line" lang="ja">{ja.recap[idx]}</span>
                    )}
                  </li>
                ))}
              </ul>
              <div className="tlx-recap-foot">
                <div className="tlx-chapter-pager">
                  {prevChapter && (
                    <a className="tlx-nav-btn" href={chapterHref(prevChapter.id)}>
                      ← {prevChapter.id}
                    </a>
                  )}
                  {nextChapter && (
                    <a className="tlx-nav-btn" href={chapterHref(nextChapter.id)}>
                      {nextChapter.id} →
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  className="tlx-nav-btn is-primary"
                  onClick={() => handleModeSwitch('worksheet')}
                >
                  Open worksheet →
                </button>
              </div>
            </section>
          </div>
        ) : (
          <div className="tlx-flow-stack">
            <LexiconWorksheet
              chapter={chapter}
              ja={ja}
              isJa={isJa}
              audio={audio}
              onCompleteChapter={() => onCompleteChapter(chapter.id)}
            />
            <div className="tlx-ws-bottom-nav">
              {prevChapter ? (
                <a className="tlx-nav-btn" href={chapterHref(prevChapter.id)} lang="en">
                  ← {prevChapter.id} · {prevChapter.title}
                </a>
              ) : (
                <span />
              )}
              {nextChapter && (
                <a className="tlx-nav-btn is-primary" href={chapterHref(nextChapter.id)} lang="en">
                  {nextChapter.id} · {nextChapter.title} →
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
