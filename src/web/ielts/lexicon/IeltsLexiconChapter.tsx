import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Glyph from '../../Glyph'
import { useLanguage } from '../../Language'
import rawCatalog from './catalog.json'
import type {
  AnnotatedPart,
  HeroSentence,
  LexiconCard,
  LexiconCardLocale,
  LexiconCatalog,
  LexiconChapter,
  LexiconChapterLocale,
} from './types'
import type { LexiconAudioController } from './lexiconAudio'
import type { LexiconProgressState } from './lexiconState'
import { IELTS_LEXICON_UI, normalizeLang, pickLocalized, type SupportedLang } from './i18n'
import {
  AudioPlayButton,
  CurvedArrowIcon,
  DataChartVisual,
  EvidenceCheckVisual,
  MultiSenseTableVisual,
  SpeakerHeadIcon,
  StatusPipelineVisual,
  TimelineLimitVisual,
} from './IeltsLexiconVisuals'

const catalog = rawCatalog as LexiconCatalog

function ColoredParts({ parts }: { parts: AnnotatedPart[] }) {
  return (
    <>
      {parts.map((part, idx) =>
        part.tone ? (
          <span key={idx} className={`ilx-tone-${part.tone} is-strong`}>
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
  locArrows,
  locGloss,
  lang,
  audio,
}: {
  hero: HeroSentence
  locArrows?: string[]
  locGloss?: string
  lang: SupportedLang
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
      const card = el.closest('.ilx-card-main') as HTMLElement | null
      if (!card) return
      const rect = card.getBoundingClientRect()
      const minX = rect.left + 14
      const maxX = rect.right - 14
      el.querySelectorAll<HTMLElement>('.ilx-callout').forEach((node) => {
        node.style.setProperty('--ilx-shift-x', '0px')
        const nr = node.getBoundingClientRect()
        let shift = 0
        if (nr.left < minX) shift = Math.ceil(minX - nr.left)
        else if (nr.right > maxX) shift = -Math.ceil(nr.right - maxX)
        if (shift !== 0) node.style.setProperty('--ilx-shift-x', `${shift}px`)
      })
    }
    clamp()
    window.addEventListener('resize', clamp)
    return () => window.removeEventListener('resize', clamp)
  }, [hero, locArrows])

  let arrowIdx = 0

  return (
    <div className="ilx-hero-block">
      <div className={`ilx-hero-row${playing ? ' is-speaking' : ''}`}>
        <div className="ilx-hero-audio-slot">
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
            'ilx-hero-line' +
            (hasTop ? ' has-top-arrow' : '') +
            (hasBottom ? ' has-bottom-arrow' : '')
          }
        >
          {hero.parts.map((part, idx) => {
            if (!part.arrow) {
              return part.tone ? (
                <span key={idx} className={`ilx-tone-${part.tone}`}>
                  {part.text}
                </span>
              ) : (
                <React.Fragment key={idx}>{part.text}</React.Fragment>
              )
            }
            const arrowText = locArrows?.[arrowIdx] || part.arrow
            arrowIdx += 1
            const dir = part.align ?? 'right'
            const pos = part.pos ?? 'bottom'
            return (
              <span key={idx} className={`ilx-annotated-tok ilx-tone-${part.tone ?? 'a'}`}>
                {part.text}
                <span className={`ilx-callout is-${pos} is-${dir}`} aria-label={arrowText}>
                  {pos === 'top' ? (
                    <>
                      <CurvedArrowIcon dir="center" pos="top" />
                      <span className="ilx-callout-text">{arrowText}</span>
                    </>
                  ) : dir === 'left' ? (
                    <>
                      <span className="ilx-callout-text">{arrowText}</span>
                      <CurvedArrowIcon dir="right" pos="bottom" />
                    </>
                  ) : (
                    <>
                      <CurvedArrowIcon dir="left" pos="bottom" />
                      <span className="ilx-callout-text">{arrowText}</span>
                    </>
                  )}
                </span>
              </span>
            )
          })}
        </p>
        <span className="ilx-accent-chip" title={`${hero.accent} accent`}>
          {hero.accent}
        </span>
      </div>
      {locGloss && <p className="ilx-hero-gloss" lang={lang}>{locGloss}</p>}
    </div>
  )
}

/* --- Open, Calm Grammar-Style Contrast Card --- */
function OpenLexiconCard({
  card,
  locCard,
  lang,
  audio,
}: {
  card: LexiconCard
  locCard?: LexiconCardLocale | null
  lang: SupportedLang
  audio: LexiconAudioController
}) {
  const ui = IELTS_LEXICON_UI[lang]
  const isLoc = lang !== 'en'

  return (
    <section className="ilx-unit" aria-label={`${card.termA.text} vs ${card.termB.text}`}>
      <article className="ilx-card-main">
        <div className="ilx-card-head">
          <span className="ilx-num-badge" aria-hidden="true">{card.number}</span>
          <div className="ilx-pair-heading">
            <span className="ilx-term-pill is-a">
              <strong lang="en">{card.termA.text}</strong>
              {card.termA.pos && <small>{card.termA.pos}</small>}
              <AudioPlayButton
                size="sm"
                playing={audio.activeId === card.termA.audioId}
                label={`Pronounce ${card.termA.text}`}
                onClick={() => audio.playCue(card.termA.audioId, card.termA.text)}
              />
            </span>
            <span className="ilx-vs">vs</span>
            <span className="ilx-term-pill is-b">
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

        <p className="ilx-explain">{(isLoc && locCard?.explain) || card.explain}</p>

        <div className="ilx-heroes-stack">
          {card.heroes.map((hero, idx) => (
            <HeroAnnotatedLine
              key={idx}
              hero={hero}
              locArrows={isLoc ? locCard?.heroArrows?.[idx] : undefined}
              locGloss={isLoc ? locCard?.heroGlosses?.[idx] : undefined}
              lang={lang}
              audio={audio}
            />
          ))}
        </div>

        {card.visual.kind === 'pipeline' && (
          <StatusPipelineVisual
            steps={card.visual.steps}
            locSteps={isLoc ? locCard?.visual?.steps : undefined}
          />
        )}
        {card.visual.kind === 'timeline' && (
          <TimelineLimitVisual
            rows={card.visual.rows}
            locRows={isLoc ? locCard?.visual?.rows : undefined}
          />
        )}
        {card.visual.kind === 'table' && (
          <MultiSenseTableVisual
            caption={card.visual.caption}
            headers={card.visual.headers}
            rows={card.visual.rows}
            locTable={isLoc ? locCard?.visual : undefined}
          />
        )}
        {card.visual.kind === 'chart' && (
          <DataChartVisual
            caption={card.visual.caption}
            bars={card.visual.bars}
            takeaway={card.visual.takeaway}
            locChart={isLoc ? locCard?.visual : undefined}
          />
        )}
        {card.visual.kind === 'evidence' && (
          <EvidenceCheckVisual
            caption={card.visual.caption}
            rows={card.visual.rows}
            locEvidence={isLoc ? locCard?.visual : undefined}
          />
        )}

        <aside className="ilx-note-box" aria-label="Note">
          <p>
            <strong className="ilx-note-label">{ui.noteLabel}</strong>
            {isLoc && locCard?.note ? (
              locCard.note
            ) : (
              card.note.parts.map((part, idx) =>
                part.underline ? (
                  <u key={idx} className={`ilx-note-u${part.tone ? ` is-${part.tone}` : ''}`}>
                    {part.text}
                  </u>
                ) : (
                  <React.Fragment key={idx}>{part.text}</React.Fragment>
                ),
              )
            )}
          </p>
        </aside>
      </article>

      {(card.dialogue || card.notice) && (
        <>
          <div className="ilx-connector" aria-hidden="true" />
          <div className="ilx-context-box">
            {card.dialogue && card.dialogue.length > 0 && (
              <div className="ilx-dialogue">
                <span className="ilx-context-label">{ui.inTalk}</span>
                <div className="ilx-dialogue-lines">
                  {card.dialogue.map((turn, idx) => {
                    const playing = audio.activeId === turn.audioId
                    const text = turn.parts.map((p) => p.text).join('')
                    const locLine = isLoc ? locCard?.dialogueGlosses?.[idx] : null
                    return (
                      <div key={idx} className={`ilx-d-line${playing ? ' is-speaking' : ''}`}>
                        <SpeakerHeadIcon speaker={turn.speaker} />
                        <div className="ilx-d-copy">
                          <p className="ilx-d-text" lang="en">
                            <ColoredParts parts={turn.parts} />
                          </p>
                          {locLine && <p className="ilx-d-gloss" lang={lang}>{locLine}</p>}
                        </div>
                        <AudioPlayButton
                          size="sm"
                          playing={playing}
                          label={`Play line ${idx + 1}`}
                          onClick={() => audio.playCue(turn.audioId, text)}
                        />
                        <span className="ilx-accent-chip is-quiet">{turn.accent}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {card.notice && (
              <div className="ilx-mini-notice">
                <span className="ilx-context-label">{ui.inExtract}</span>
                <div className="ilx-mini-notice-paper">
                  <div className="ilx-mini-notice-meta">
                    <span>{card.notice.from}</span>
                    <strong>{card.notice.subject}</strong>
                  </div>
                  <p lang="en">
                    <ColoredParts parts={card.notice.parts} />
                  </p>
                  {isLoc && locCard?.noticeGloss && (
                    <p className="ilx-d-gloss" lang={lang}>{locCard.noticeGloss}</p>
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

/* --- Exam Micro-Scene (Self-Explanatory, Open Word Lens Underneath) --- */
function ExamMicroSceneCard({
  chapter,
  loc,
  lang,
  audio,
  savedTerms,
  onToggleSave,
}: {
  chapter: LexiconChapter
  loc?: LexiconChapterLocale | null
  lang: SupportedLang
  audio: LexiconAudioController
  savedTerms: LexiconProgressState['savedTerms']
  onToggleSave: (entry: {
    id: string
    term: string
    pos: string
    meaning: string
    localizedMeaning?: string
    commonUse: string
    watchFor: string
    localizedWatchFor?: string
    chapterId: string
    cueId?: string
    spokenText?: string
  }) => void
}) {
  const ui = IELTS_LEXICON_UI[lang]
  const isLoc = lang !== 'en'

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
  const entryLoc = loc?.scene?.entries?.[selectedId]
  const saveKey = `ch${chapter.id}:${selectedId}`
  const isSaved = Boolean(savedTerms[saveKey])
  const headingLabel = (isLoc && loc?.scene?.label) || chapter.scene.label || ui.inExtract

  return (
    <section className="ilx-scene-unit" aria-label={headingLabel}>
      <h2 className="ilx-section-title">{headingLabel}</h2>

      <article className="ilx-notice-paper">
        <header className="ilx-notice-header">
          <div className="ilx-notice-meta">
            <span>{chapter.scene.from}</span>
            <span>{chapter.scene.date}</span>
          </div>
          <div className="ilx-notice-title-row">
            <div className="ilx-notice-title-left">
              <AudioPlayButton
                size="sm"
                playing={audio.activeId === 'scene-full'}
                label={audio.activeId === 'scene-full' ? 'Stop passage audio' : 'Listen to full passage'}
                onClick={() =>
                  audio.playCue(
                    'scene-full',
                    chapter.scene.paragraphs.map((p) => p.map((t) => t.text).join('')).join(' '),
                  )
                }
              />
              <h3>{chapter.scene.subject}</h3>
            </div>
            {isLoc && loc?.scene?.paragraphGlosses && (
              <button
                type="button"
                className="ilx-ghost-link"
                onClick={() => setShowGloss((v) => !v)}
              >
                {showGloss ? ui.hideGloss : ui.showGloss}
              </button>
            )}
          </div>
        </header>

        <div className="ilx-notice-body" lang="en">
          {chapter.scene.paragraphs.map((para, pIdx) => (
            <div key={pIdx} className="ilx-notice-para-wrap">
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
                      className={`ilx-scene-tok${active ? ' is-active' : ''}${saved ? ' is-saved' : ''}`}
                      onClick={() => setSelectedId(tok.entryId!)}
                      aria-pressed={active}
                    >
                      {tok.text}
                    </button>
                  )
                })}
              </p>
              {isLoc && showGloss && loc?.scene?.paragraphGlosses?.[pIdx] && (
                <p className="ilx-notice-gloss" lang={lang}>{loc.scene.paragraphGlosses[pIdx]}</p>
              )}
            </div>
          ))}
        </div>

        {entry && (
          <div className="ilx-word-lens" aria-live="polite">
            <div className="ilx-lens-head">
              <div className="ilx-lens-title">
                <strong lang="en">{entry.term}</strong>
                <span className="ilx-lens-pos">{entry.pos}</span>
                <AudioPlayButton
                  size="sm"
                  playing={audio.activeId === `scene-${selectedId}`}
                  label={`Hear ${entry.term}`}
                  onClick={() => audio.playCue(`scene-${selectedId}`, entry.spokenText)}
                />
              </div>
              <button
                type="button"
                className={`ilx-save-btn${isSaved ? ' is-saved' : ''}`}
                onClick={() =>
                  onToggleSave({
                    id: saveKey,
                    term: entry.term,
                    pos: entry.pos,
                    meaning: entry.meaning,
                    localizedMeaning: entryLoc?.meaning,
                    commonUse: entry.commonUse,
                    watchFor: entry.watchFor,
                    localizedWatchFor: entryLoc?.watchFor,
                    chapterId: chapter.id,
                    cueId: `scene-${selectedId}`,
                    spokenText: entry.spokenText,
                  })
                }
              >
                {isSaved ? ui.saved : ui.save}
              </button>
            </div>
            <p className="ilx-lens-meaning">
              {isLoc && entryLoc?.meaning ? entryLoc.meaning : entry.meaning}
              {isLoc && entryLoc?.meaning && <span className="ilx-entry-en-sub"> · {entry.meaning}</span>}
            </p>
            <p className="ilx-lens-trap">
              <strong>{ui.noteLabel}</strong>
              {(isLoc && entryLoc?.watchFor) || entry.watchFor}
            </p>
          </div>
        )}
      </article>
    </section>
  )
}

/* --- Worksheet Mode: 1. Situation Checks, 2. Inline Word Choice, 3. Listen & Confusable --- */
function LexiconWorksheet({
  chapter,
  loc,
  lang,
  audio,
  onCompleteChapter,
}: {
  chapter: LexiconChapter
  loc?: LexiconChapterLocale | null
  lang: SupportedLang
  audio: LexiconAudioController
  onCompleteChapter: () => void
}) {
  const ui = IELTS_LEXICON_UI[lang]
  const isLoc = lang !== 'en'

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
    <div className="ilx-worksheet-stack">
      <div className="ilx-ws-status">
        <span>
          {answeredCount === 0
            ? ui.totalQuestions(totalItems)
            : ui.scoreSummary(correctCount, totalItems)}
        </span>
        {answeredCount > 0 && (
          <button type="button" className="ilx-ghost-link" onClick={resetAll}>
            {ui.clearAnswers}
          </button>
        )}
      </div>

      {/* Section 1: Quick Meaning Checks */}
      <section className="ilx-ws-card" aria-label={ui.wsCheckMeaning}>
        <div className="ilx-ws-head-row">
          <div className="ilx-ws-head">
            <span className="ilx-num-badge">1</span>
            <h2>{ui.wsCheckMeaning}</h2>
          </div>
          <button
            type="button"
            className={`ilx-pill-btn${earOnly ? ' is-on' : ''}`}
            onClick={() => setEarOnly((v) => !v)}
            aria-pressed={earOnly}
          >
            {ui.hideText}
          </button>
        </div>

        <div className="ilx-listen-list">
          {chapter.cards.map((card, idx) => {
            const locCard = loc?.cards?.[idx]
            const chosenId = decisionPicked[card.id]
            const chosenObj = card.decision.choices.find((c) => c.id === chosenId)
            const chosenLoc = locCard?.choices.find((c) => c.id === chosenId)
            const playing = audio.activeId === card.decision.audioId

            return (
              <div key={card.id} className="ilx-listen-item">
                <div className="ilx-listen-bar">
                  <AudioPlayButton
                    playing={playing}
                    label={`Play ${card.decision.accent} line`}
                    onClick={() => audio.playCue(card.decision.audioId, card.decision.line)}
                  />
                  <div className="ilx-listen-copy">
                    {!earOnly || chosenId ? (
                      <strong lang="en">&ldquo;{card.decision.line}&rdquo;</strong>
                    ) : (
                      <span>{ui.tapPlayEar}</span>
                    )}
                    <span>{(isLoc && locCard?.question) || card.decision.question}</span>
                  </div>
                  <span className="ilx-accent-chip">{card.decision.accent}</span>
                </div>

                <div className="ilx-choice-row">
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
                    const label = (isLoc && locCard?.choices.find((x) => x.id === chx.id)?.label) || chx.label
                    return (
                      <button
                        key={chx.id}
                        type="button"
                        className={`ilx-decision-btn ${cls}`}
                        onClick={() => setDecisionPicked((prev) => ({ ...prev, [card.id]: chx.id }))}
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>

                {chosenObj && (
                  <p className={`ilx-ws-why ${chosenObj.isCorrect ? 'is-good' : 'is-trap'}`}>
                    {(isLoc && chosenLoc?.feedback) || chosenObj.feedback}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Section 2: Inline Word Choice */}
      <section className="ilx-ws-card" aria-label={ui.wsPickWord}>
        <div className="ilx-ws-head">
          <span className="ilx-num-badge">2</span>
          <h2>{ui.wsPickWord}</h2>
        </div>

        <ol className="ilx-slash-list">
          {ws.slashTraps.map((item, idx) => {
            const chosen = slashPicked[item.id]
            const right = chosen === item.correct
            const why = (isLoc && loc?.worksheet?.slashWhys?.[idx]) || item.why
            return (
              <li key={item.id} className="ilx-slash-item">
                <p className="ilx-slash-line" lang="en">
                  {item.before}
                  <span className="ilx-slash-group" role="group">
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
                          {oi > 0 && <span className="ilx-slash-sep">/</span>}
                          <button
                            type="button"
                            className={`ilx-slash-opt ${stateClass}`}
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
                  <p className={`ilx-ws-why ${right ? 'is-good' : 'is-trap'}`}>{why}</p>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      {/* Section 3: Listen & Confusable Pair */}
      <section className="ilx-ws-card" aria-label={ui.wsListenDecide}>
        <div className="ilx-ws-head">
          <span className="ilx-num-badge">3</span>
          <h2>{ui.wsListenDecide}</h2>
        </div>

        <div className="ilx-listen-list">
          {ws.listenTraps.map((item, idx) => {
            const chosen = listenPicked[item.id]
            const playing = audio.activeId === item.audioId
            const transcriptText = item.transcript.map((p) => p.text).join('')
            const locItem = loc?.worksheet?.listenTraps?.[idx]
            return (
              <div key={item.id} className="ilx-listen-item">
                <div className="ilx-listen-bar">
                  <AudioPlayButton
                    playing={playing}
                    label={`Play ${item.accent} audio`}
                    onClick={() => audio.playCue(item.audioId, transcriptText)}
                  />
                  <div className="ilx-listen-copy">
                    <strong>{(isLoc && locItem?.question) || item.question}</strong>
                  </div>
                  <span className="ilx-accent-chip">{item.accent}</span>
                </div>

                <div className="ilx-choice-row">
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
                        className={`ilx-decision-btn ${cls}`}
                        onClick={() => setListenPicked((prev) => ({ ...prev, [item.id]: opt }))}
                      >
                        {(isLoc && locItem?.options?.[oi]) || opt}
                      </button>
                    )
                  })}
                </div>

                {chosen && (
                  <div className="ilx-listen-reveal">
                    <p className="ilx-transcript-line" lang="en">
                      &ldquo;<ColoredParts parts={item.transcript} />&rdquo;
                    </p>
                    {isLoc && locItem?.transcriptGloss && (
                      <p className="ilx-d-gloss" lang={lang}>{locItem.transcriptGloss}</p>
                    )}
                    <p className={`ilx-ws-why ${chosen === item.correct ? 'is-good' : 'is-trap'}`}>
                      {(isLoc && locItem?.why) || item.why}
                    </p>
                  </div>
                )}
              </div>
            )
          })}

          <div className="ilx-slash-item">
            <p className="ilx-slash-line" lang="en">
              {ws.confusableCheck.promptBefore}
              <span className="ilx-slash-group" role="group">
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
                      {oi > 0 && <span className="ilx-slash-sep">/</span>}
                      <button
                        type="button"
                        className={`ilx-slash-opt ${stateClass}`}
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
              <p className={`ilx-ws-why ${confPicked === ws.confusableCheck.correct ? 'is-good' : 'is-trap'}`}>
                {(isLoc && loc?.worksheet?.confusableNote) || ws.confusableCheck.contrastNote}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default function IeltsLexiconChapter({
  chapter,
  loc,
  hubHref,
  chapterHref,
  initialMode,
  audio,
  state,
  onCompleteChapter,
  onToggleSave,
}: {
  chapter: LexiconChapter
  loc?: LexiconChapterLocale | null
  hubHref: string
  chapterHref: (chapterId: string, mode?: 'notes' | 'worksheet') => string
  initialMode: 'notes' | 'worksheet'
  audio: LexiconAudioController
  state: LexiconProgressState
  onCompleteChapter: (chapterId: string) => void
  onToggleSave: (entry: {
    id: string
    term: string
    pos: string
    meaning: string
    localizedMeaning?: string
    commonUse: string
    watchFor: string
    localizedWatchFor?: string
    chapterId: string
    cueId?: string
    spokenText?: string
  }) => void
}) {
  const { activeLanguage } = useLanguage()
  const lang = normalizeLang(activeLanguage)
  const ui = IELTS_LEXICON_UI[lang]
  const isLoc = lang !== 'en'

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
    <div className={`aw-page ilx-page${focusMode ? ' is-focus' : ''}`} lang={lang}>
      <div className="ilx-shell">
        <div className="ilx-sticky-bar">
          <a className="ilx-back-btn" href={hubHref}>
            <Glyph name="back" size={17} />
            {ui.backToHub}
          </a>

          <div className="ilx-mode-switch" data-mode={mode} role="tablist" aria-label="Study mode">
            <span className="ilx-mode-thumb" aria-hidden="true" />
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'notes'}
              className={mode === 'notes' ? 'is-active' : ''}
              onClick={() => handleModeSwitch('notes')}
            >
              {ui.notesTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'worksheet'}
              className={mode === 'worksheet' ? 'is-active' : ''}
              onClick={() => handleModeSwitch('worksheet')}
            >
              {ui.worksheetTab}
            </button>
          </div>

          <div className="ilx-sticky-actions">
            <button
              type="button"
              className={`ilx-pill-btn${audio.slow ? ' is-on' : ''}`}
              onClick={audio.toggleSlow}
              aria-pressed={audio.slow}
              title="Toggle playback speed"
            >
              {audio.slow ? '0.85x' : '1x'}
            </button>
            {mode === 'notes' && (
              <button
                type="button"
                className={`ilx-pill-btn${focusMode ? ' is-on' : ''}`}
                onClick={() => setFocusMode((v) => !v)}
                aria-pressed={focusMode}
              >
                {focusMode ? ui.focusOff : ui.focusOn}
              </button>
            )}
          </div>
        </div>

        {!focusMode && (
          <header className="ilx-chapter-head">
            <h1>
              <span className="ilx-title-num">{chapter.id}</span>
              <span>{pickLocalized(chapter.title, chMeta?.titles, lang)}</span>
              {chapter.track !== 'shared' && (
                <span className={`ilx-track-tag is-${chapter.track}`}>
                  {chapter.track === 'academic' ? ui.trackBadgeAcademic : ui.trackBadgeGt}
                </span>
              )}
            </h1>
          </header>
        )}

        {mode === 'notes' && focusMode ? (
          <div className="ilx-focus-stage">
            <div className="ilx-focus-card-wrap">
              <OpenLexiconCard
                card={chapter.cards[focusIndex]}
                locCard={loc?.cards?.[focusIndex] ?? null}
                lang={lang}
                audio={audio}
              />
            </div>
            <nav className="ilx-focus-nav" aria-label="Card navigation">
              <button
                type="button"
                className="ilx-nav-btn"
                disabled={focusIndex === 0}
                onClick={() => {
                  audio.stop()
                  setFocusIndex((i) => Math.max(0, i - 1))
                }}
              >
                {ui.prev}
              </button>
              <div className="ilx-focus-dots" aria-label={`Card ${focusIndex + 1} of ${chapter.cards.length}`}>
                {chapter.cards.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`ilx-dot${idx === focusIndex ? ' is-current' : ''}`}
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
                  className="ilx-nav-btn is-primary"
                  onClick={() => {
                    audio.stop()
                    setFocusIndex((i) => Math.min(chapter.cards.length - 1, i + 1))
                  }}
                >
                  {ui.next}
                </button>
              ) : (
                <button
                  type="button"
                  className="ilx-nav-btn is-primary"
                  onClick={() => handleModeSwitch('worksheet')}
                >
                  {ui.openWorksheet}
                </button>
              )}
            </nav>
          </div>
        ) : mode === 'notes' ? (
          <div className="ilx-flow-stack">
            {chapter.cards.map((card, idx) => (
              <OpenLexiconCard
                key={card.id}
                card={card}
                locCard={loc?.cards?.[idx] ?? null}
                lang={lang}
                audio={audio}
              />
            ))}

            <ExamMicroSceneCard
              chapter={chapter}
              loc={loc}
              lang={lang}
              audio={audio}
              savedTerms={state.savedTerms}
              onToggleSave={onToggleSave}
            />

            <section className="ilx-recap-card" aria-label="Chapter quick recap">
              <h2>{ui.inThisChapter}</h2>
              <ul className="ilx-recap-list">
                {chapter.recap.map((row, idx) => (
                  <li key={row.lead + idx}>
                    <strong lang="en">{row.lead}</strong>
                    <span>{(isLoc && loc?.recap?.[idx]) || row.summary}</span>
                  </li>
                ))}
              </ul>
              <div className="ilx-recap-foot">
                <div className="ilx-chapter-pager">
                  {prevChapter && (
                    <a className="ilx-nav-btn" href={chapterHref(prevChapter.id)}>
                      ← {prevChapter.id}
                    </a>
                  )}
                  {nextChapter && (
                    <a className="ilx-nav-btn" href={chapterHref(nextChapter.id)}>
                      {nextChapter.id} →
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  className="ilx-nav-btn is-primary"
                  onClick={() => handleModeSwitch('worksheet')}
                >
                  {ui.openWorksheet}
                </button>
              </div>
            </section>
          </div>
        ) : (
          <div className="ilx-flow-stack">
            <LexiconWorksheet
              chapter={chapter}
              loc={loc}
              lang={lang}
              audio={audio}
              onCompleteChapter={() => onCompleteChapter(chapter.id)}
            />
            <div className="ilx-ws-bottom-nav">
              {prevChapter ? (
                <a className="ilx-nav-btn" href={chapterHref(prevChapter.id)}>
                  ← {prevChapter.id} · {pickLocalized(prevChapter.title, prevChapter.titles, lang)}
                </a>
              ) : (
                <span />
              )}
              {nextChapter && (
                <a className="ilx-nav-btn is-primary" href={chapterHref(nextChapter.id)}>
                  {nextChapter.id} · {pickLocalized(nextChapter.title, nextChapter.titles, lang)} →
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
