import { Fragment, useEffect, useMemo, useState } from 'react'
import {
  OVERVIEW_CHAPTERS,
  SUPPORTED_GLOSS_LOCALES,
  getLocalizedOverview,
} from './readingCourseData'
import { ReadingIcon } from './ReadingIcons'

/* --------------------------------------------------------------------------
   OPEN-UI ANIMATED SIDE-BY-SIDE VISUALS FOR ALL 6 OVERVIEW CHAPTERS
   Zero boxed card cages: lives openly on the warm editorial canvas with live
   motion comparing ineffective vs fluent reading habits side by side.
   -------------------------------------------------------------------------- */

function ForwardChunkingVisual({ vc, ui }) {
  const [playing, setPlaying] = useState(true)
  const [tick, setTick] = useState(0)

  const words = useMemo(() => {
    const raw = String(vc?.badHabit?.example || 'She / turned / out / to / be / the / friend / I / met / last / summer.')
    return raw
      .split('/')
      .map((s) => s.trim())
      .filter(Boolean)
  }, [vc?.badHabit?.example])

  const chunks = useMemo(
    () => vc?.goodHabit?.chunks || ['She turned out to be', 'the friend', 'I met last summer.'],
    [vc?.goodHabit?.chunks],
  )

  // Left eye-path simulates halting word-by-word stops + backward regressions (SOV rearranging)
  const badSequence = useMemo(
    () => [0, 1, 2, 1, 3, 4, 5, 6, 4, 7, 8, 9, 10, 8, 6, 0],
    [],
  )

  useEffect(() => {
    if (!playing) return undefined
    const id = setInterval(() => setTick((t) => t + 1), 620)
    return () => clearInterval(id)
  }, [playing])

  const badStepIdx = tick % badSequence.length
  const badWordIdx = Math.min(words.length - 1, badSequence[badStepIdx])
  const prevBadIdx = badStepIdx > 0 ? badSequence[badStepIdx - 1] : 0
  const isJumpingBack = badWordIdx < prevBadIdx

  // Right eye-path glides smoothly left-to-right across the 3 chunks
  const goodChunkIdx = Math.floor(tick / 3) % Math.max(1, chunks.length)

  return (
    <section className="rc-ov-open-stage" aria-label={vc?.heading || 'Comparison'}>
      <div className="rc-ov-open-top">
        <span className="rc-ov-open-heading">{vc?.heading}</span>
        <button
          type="button"
          className="rc-ov-motion-btn"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? ui.pause : ui.play}
        >
          <span className={`rc-ov-live-dot ${playing ? 'is-live' : ''}`} aria-hidden="true" />
          <span>{playing ? ui.pause : ui.play}</span>
        </button>
      </div>

      <div className="rc-ov-sbs">
        {/* LEFT COLUMN: Word-by-word halting & backward jumps */}
        <div className="rc-ov-sbs-col is-bad">
          <div className="rc-ov-sbs-head">
            <span className="rc-ov-sbs-indicator is-bad" aria-hidden="true" />
            <span className="rc-ov-sbs-label">{vc?.badHabit?.label}</span>
          </div>

          <div className="rc-ov-eye-words" aria-live="off">
            {words.map((w, idx) => {
              const isActive = idx === badWordIdx
              const wasVisited = badSequence.slice(0, badStepIdx).includes(idx)
              return (
                <span
                  key={idx}
                  className={`rc-ov-eye-word ${isActive ? 'is-active' : ''} ${isActive && isJumpingBack ? 'is-jump-back' : ''} ${wasVisited && !isActive ? 'is-visited' : ''}`}
                >
                  {w}
                </span>
              )
            })}
          </div>

          <div className="rc-ov-track-strip is-bad">
            <span
              className={`rc-ov-track-cursor is-bad ${isJumpingBack ? 'is-reverse' : ''}`}
              style={{ left: `${Math.round((badWordIdx / Math.max(1, words.length - 1)) * 88)}%` }}
            />
          </div>

          <p className="rc-ov-sbs-note">{vc?.badHabit?.note}</p>
        </div>

        {/* CENTER VERTICAL DIVIDER */}
        <div className="rc-ov-sbs-divider" aria-hidden="true" />

        {/* RIGHT COLUMN: Smooth forward SVO chunks */}
        <div className="rc-ov-sbs-col is-good">
          <div className="rc-ov-sbs-head">
            <span className="rc-ov-sbs-indicator is-good" aria-hidden="true" />
            <span className="rc-ov-sbs-label">{vc?.goodHabit?.label}</span>
          </div>

          <div className="rc-ov-eye-chunks" aria-live="off">
            {chunks.map((chunk, idx) => {
              const isActive = idx === goodChunkIdx
              const isDone = idx < goodChunkIdx
              return (
                <span
                  key={idx}
                  className={`rc-ov-eye-chunk ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                >
                  {chunk}
                </span>
              )
            })}
          </div>

          <div className="rc-ov-track-strip is-good">
            <span
              className="rc-ov-track-fill is-good"
              style={{ width: `${Math.round(((goodChunkIdx + 1) / Math.max(1, chunks.length)) * 100)}%` }}
            />
          </div>

          <p className="rc-ov-sbs-note">{vc?.goodHabit?.note}</p>
        </div>
      </div>

      {/* Open horizontal strip of live multi-word chunks (no stacked nested cards) */}
      {Array.isArray(vc?.chunkExamples) && vc.chunkExamples.length > 0 && (
        <div className="rc-ov-open-strip">
          {vc.chunkExamples.map((ex, i) => (
            <div key={i} className="rc-ov-strip-item">
              <strong className="rc-ov-strip-phrase">{ex.phrase}</strong>
              <span className="rc-ov-strip-meaning">{ex.meaning}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function ComfortLadderVisual({ vc }) {
  const zones = vc?.zones || []
  const widths = [58, 97, 100]
  return (
    <section className="rc-ov-open-stage" aria-label={vc?.heading || 'Comfort zones'}>
      <div className="rc-ov-open-top">
        <span className="rc-ov-open-heading">{vc?.heading}</span>
      </div>

      <div className="rc-ov-open-cols-3">
        {zones.map((z, i) => (
          <div key={i} className={`rc-ov-comfort-col is-tone-${z.tone || (i === 0 ? 'muted' : i === 1 ? 'amber' : 'blue')}`}>
            <div className="rc-ov-comfort-range">{z.range || z.coverage || z.pct}</div>
            <strong className="rc-ov-comfort-label">{z.label || z.name}</strong>
            <div className="rc-ov-meter">
              <span className="rc-ov-meter-fill" style={{ '--target-w': `${widths[i] || 95}%` }} />
            </div>
            <p className="rc-ov-sbs-note">{z.feel || z.description}</p>
          </div>
        ))}
      </div>

      {vc?.ladderNote && <p className="rc-ov-open-caption">{vc.ladderNote}</p>}
    </section>
  )
}

function SixModesVisual({ vc }) {
  const modes = vc?.modes || []
  const [active, setActive] = useState(0)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    if (pinned || modes.length === 0) return undefined
    const id = setInterval(() => setActive((a) => (a + 1) % modes.length), 3200)
    return () => clearInterval(id)
  }, [pinned, modes.length])

  return (
    <section className="rc-ov-open-stage" aria-label={vc?.heading || 'Six modes'}>
      <div className="rc-ov-open-top">
        <span className="rc-ov-open-heading">{vc?.heading}</span>
      </div>

      <div className="rc-ov-open-modes">
        {modes.map((m, i) => {
          const isAct = i === active
          return (
            <button
              key={i}
              type="button"
              className={`rc-ov-open-mode ${isAct ? 'is-active' : ''}`}
              onClick={() => {
                setPinned(true)
                setActive(i)
              }}
            >
              <span className="rc-ov-mode-idx">{String(m.number || i + 1).padStart(2, '0')}</span>
              <div style={{ minWidth: 0 }}>
                <strong className="rc-ov-open-mode-name">{m.name || m.mode}</strong>
                {m.cue && <div className="rc-ov-open-mode-cue">{m.cue}</div>}
                <p className="rc-ov-sbs-note">{m.whenToUse || m.when || m.example}</p>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

function ThreeSecondRuleVisual({ vc }) {
  const steps = vc?.steps || []
  const [stepIdx, setStepIdx] = useState(0)

  useEffect(() => {
    if (steps.length === 0) return undefined
    const id = setInterval(() => setStepIdx((s) => (s + 1) % steps.length), 2200)
    return () => clearInterval(id)
  }, [steps.length])

  return (
    <section className="rc-ov-open-stage" aria-label={vc?.heading || 'Three-second rule'}>
      <div className="rc-ov-open-top">
        <span className="rc-ov-open-heading">{vc?.heading}</span>
      </div>

      <div className="rc-ov-open-cols-3">
        {steps.map((s, i) => (
          <div
            key={i}
            className={`rc-ov-step-col ${i === stepIdx ? 'is-active' : ''}`}
            onClick={() => setStepIdx(i)}
          >
            <div className="rc-ov-step-num-line">
              <span className="rc-ov-step-dot">{s.step || i + 1}</span>
              <span className="rc-ov-step-wire" aria-hidden="true" />
            </div>
            <strong className="rc-ov-comfort-label">{s.action || s.title}</strong>
            <p className="rc-ov-sbs-note">{s.rule || s.detail}</p>
            {s.example && <p className="rc-ov-step-ex">{s.example}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}

function FlowVsStretchVisual({ vc }) {
  const lanes = vc?.lanes || []
  return (
    <section className="rc-ov-open-stage" aria-label={vc?.heading || 'Flow vs Stretch'}>
      <div className="rc-ov-open-top">
        <span className="rc-ov-open-heading">{vc?.heading}</span>
      </div>

      <div className="rc-ov-sbs">
        {lanes.map((lane, i) => (
          <Fragment key={i}>
            {i > 0 && <div className="rc-ov-sbs-divider" aria-hidden="true" />}
            <div className={`rc-ov-sbs-col ${i === 0 ? 'is-good' : 'is-stretch'}`}>
              <div className="rc-ov-sbs-head">
                <span className={`rc-ov-sbs-indicator ${i === 0 ? 'is-good' : 'is-amber'}`} aria-hidden="true" />
                <span className="rc-ov-sbs-label">{lane.coverage || lane.target}</span>
              </div>
              <strong className="rc-serif rc-ov-lane-title">{lane.name || lane.title}</strong>
              {lane.pace && <div className="rc-ov-lane-pace">{lane.pace}</div>}
              <div className="rc-ov-lane-wave" aria-hidden="true">
                <span className={`rc-ov-lane-runner ${i === 0 ? 'is-fast' : 'is-steady'}`} />
              </div>
              <p className="rc-ov-sbs-note">{lane.whatItBuilds || lane.purpose}</p>
            </div>
          </Fragment>
        ))}
      </div>

      {vc?.takeawayBar && <p className="rc-ov-open-caption">{vc.takeawayBar}</p>}
    </section>
  )
}

function GraduationLibraryVisual({ vc }) {
  const shelves = vc?.shelves || []
  const steps = vc?.ritualSteps || []
  return (
    <section className="rc-ov-open-stage" aria-label={vc?.heading || 'Graduation shelves'}>
      <div className="rc-ov-open-top">
        <span className="rc-ov-open-heading">{vc?.heading}</span>
      </div>

      <div className="rc-ov-sbs">
        <div className="rc-ov-sbs-col">
          <div className="rc-ov-shelf-list">
            {shelves.map((sh, i) => (
              <div key={i} className="rc-ov-shelf-row">
                <span className="rc-ov-mode-idx">0{i + 1}</span>
                <span>{typeof sh === 'string' ? sh.replace(/^\d+\.\s*/, '') : sh.name || sh.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rc-ov-sbs-divider" aria-hidden="true" />

        <div className="rc-ov-sbs-col">
          <div className="rc-ov-ritual-list">
            {steps.map((st, i) => (
              <div key={i} className="rc-ov-ritual-row">
                <strong>{typeof st === 'string' ? st : st.label || st.title}</strong>
                {typeof st === 'object' && st.detail && <p className="rc-ov-sbs-note">{st.detail}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function OverviewVisual({ chapter, ui }) {
  const vc = chapter?.visualCard || {}
  const kind = chapter?.visual || ''
  if (kind === 'forward-chunking') return <ForwardChunkingVisual vc={vc} ui={ui} />
  if (kind === 'comfort-ladder') return <ComfortLadderVisual vc={vc} />
  if (kind === 'six-modes') return <SixModesVisual vc={vc} />
  if (kind === 'three-second-rule') return <ThreeSecondRuleVisual vc={vc} />
  if (kind === 'flow-vs-stretch') return <FlowVsStretchVisual vc={vc} />
  if (kind === 'graduation-library') return <GraduationLibraryVisual vc={vc} />
  return null
}

export default function ReadingOverview({
  chapterIndex = 0,
  locale = 'en',
  onChangeLocale,
  onSelectChapter,
  onEnterElementary,
  onOpenLibrary,
}) {
  const safeIdx = Math.max(0, Math.min(OVERVIEW_CHAPTERS.length - 1, chapterIndex))
  const { chapter: ch, ui, locale: activeLocale } = getLocalizedOverview(safeIdx, locale)
  const isLast = safeIdx === OVERVIEW_CHAPTERS.length - 1

  if (!ch) return null

  return (
    <div className="rc-paper-stage rc-anim-enter">
      <article className="rc-overview-article">
        {/* Quiet inline explanation-language switcher for all 5 supported languages */}
        {onChangeLocale && (
          <div className="rc-ov-lang-wrap">
            <div className="rc-ov-lang-bar" role="group" aria-label="Explanation language">
              {SUPPORTED_GLOSS_LOCALES.map((loc) => (
                <button
                  key={loc.code}
                  type="button"
                  className={`rc-ov-lang-btn ${activeLocale === loc.code ? 'is-active' : ''}`}
                  aria-pressed={activeLocale === loc.code}
                  onClick={() => onChangeLocale(loc.code)}
                >
                  {loc.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <h1 className="rc-serif rc-overview-title">{ch.title}</h1>
        {ch.subtitle && <p className="rc-overview-sub">{ch.subtitle}</p>}

        <div className="rc-overview-prose rc-serif">
          <p dangerouslySetInnerHTML={{ __html: ch.p1 }} />
        </div>

        <OverviewVisual chapter={ch} ui={ui} />

        <div className="rc-overview-prose rc-serif">
          <p dangerouslySetInnerHTML={{ __html: ch.p2 }} />
          {ch.p3 && <p dangerouslySetInnerHTML={{ __html: ch.p3 }} />}
        </div>

        {(ch.keyTakeaway || ch.practiceTip) && (
          <aside className="rc-overview-takeaway">
            {ch.keyTakeaway && (
              <div className="rc-overview-takeaway-row">
                <span className="rc-overview-takeaway-label">{ui.keyTakeaway}</span>
                <p>{ch.keyTakeaway}</p>
              </div>
            )}
            {ch.practiceTip && (
              <div className="rc-overview-takeaway-row">
                <span className="rc-overview-takeaway-label">{ui.practiceTip}</span>
                <p>{ch.practiceTip}</p>
              </div>
            )}
          </aside>
        )}

        {/* Open literary quotations for reading-science attributions */}
        {Array.isArray(ch.researchers) && ch.researchers.length > 0 && (
          <section className="rc-ov-quotes" aria-label="Reading research quotations">
            {ch.researchers.map((r, i) => (
              <blockquote key={i} className="rc-ov-quote">
                <span className="rc-ov-quote-mark" aria-hidden="true">
                  &ldquo;
                </span>
                <p className="rc-serif rc-ov-quote-text">{r.insight}</p>
                <footer className="rc-ov-quote-cite">{r.name}</footer>
              </blockquote>
            ))}
          </section>
        )}

        <footer className="rc-overview-foot">
          <button
            type="button"
            className="rc-btn-ghost"
            disabled={safeIdx === 0}
            onClick={() => onSelectChapter(safeIdx - 1)}
          >
            {ui.previous}
          </button>
          <span className="rc-counter-muted">
            {safeIdx + 1}
            {ui.ofLabel}
            {OVERVIEW_CHAPTERS.length}
          </span>
          <div style={{ display: 'flex', gap: 10 }}>
            {isLast && onOpenLibrary && (
              <button type="button" className="rc-btn-outline" onClick={onOpenLibrary}>
                <ReadingIcon name="book" size={14} />
                <span>{ui.openLibrary}</span>
              </button>
            )}
            <button
              type="button"
              className="rc-btn-primary"
              onClick={() => {
                if (isLast) onEnterElementary()
                else onSelectChapter(safeIdx + 1)
              }}
            >
              {isLast ? ui.startElementary : ui.next}
            </button>
          </div>
        </footer>
      </article>
    </div>
  )
}
