import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './Language'
import Glyph from './Glyph'
import PathArtwork from './PathArtwork'
import { dayKey } from './planner/schedule'
import { prettyDate } from './planner/shared'
import {
  SELF_ASSESSMENT_KEY,
  evaluateSelfAssessment,
  localizedQuestions,
  localizedTrack,
  parseSelfAssessment,
  saveSelfAssessment,
  selfAssessmentCopy,
} from './selfAssessmentModel'
import './self-assessment.css'

const LETTERS = ['A', 'B', 'C', 'D']

export default function SelfAssessment({ learning, update }) {
  const { activeLanguage: lang } = useLanguage()
  const copy = selfAssessmentCopy(lang)
  const questions = localizedQuestions(lang)
  const savedRaw = learning?.responses?.[SELF_ASSESSMENT_KEY]
  const saved = parseSelfAssessment(savedRaw)

  const [retaking, setRetaking] = useState(false)
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState(() => saved?.answers ?? {})
  const cardRef = useRef(null)

  const showingResult = Boolean(saved && !retaking)
  const current = questions[step]
  const selectedOption = current ? draft[current.id] : null
  const isLast = step === questions.length - 1
  const result = showingResult ? evaluateSelfAssessment(saved.answers, lang) : null

  useEffect(() => {
    cardRef.current?.focus({ preventScroll: true })
  }, [step, showingResult])

  function chooseOption(optionId) {
    setDraft((prev) => ({ ...prev, [current.id]: optionId }))
  }

  function advance() {
    if (!selectedOption) return
    if (!isLast) {
      setStep((s) => s + 1)
      return
    }
    const today = dayKey(new Date())
    const serialized = saveSelfAssessment(savedRaw, draft, today)
    if (serialized) {
      update((previous) => ({
        ...previous,
        responses: {
          ...previous.responses,
          [SELF_ASSESSMENT_KEY]: serialized,
        },
      }))
      setRetaking(false)
    }
  }

  function startRetake() {
    setDraft(saved?.answers ?? {})
    setStep(0)
    setRetaking(true)
  }

  if (showingResult && result) {
    const { track, dimensions, focusTip } = result
    const history = (saved.history ?? []).slice().reverse()

    return (
      <div className="aw-page aw-library-page sa-page" lang={lang}>
        <header className="path-heading sa-head">
          <div className="sa-head-row">
            <div>
              <p className="sa-eyebrow">{copy.recommendedLabel}</p>
              <h1 ref={cardRef} tabIndex={-1}>{copy.pageTitle}</h1>
            </div>
            <button type="button" className="sa-ghost-btn" onClick={startRetake}>
              <Glyph name="repeat" size={16} />
              <span>{copy.retake}</span>
            </button>
          </div>
        </header>

        <section className={`sa-recommend ${track.tintClass}`} aria-label={track.name}>
          <div className="sa-recommend-copy">
            <span className="sa-track-pill">{track.name}</span>
            <h2>{track.headline}</h2>
            <p>{track.summary}</p>
            <div className="sa-recommend-actions">
              <a className="sa-primary-btn" href={track.primaryHref}>
                <span>{track.primaryLabel}</span>
                <Glyph name="arrow" size={18} />
              </a>
              <a className="sa-secondary-link" href={track.secondaryHref}>
                <span>{track.secondaryLabel}</span>
                <Glyph name="arrow" size={15} />
              </a>
            </div>
          </div>
          <span className="sa-recommend-art" aria-hidden="true">
            <PathArtwork animated name={track.art} />
          </span>
        </section>

        <div className="sa-grid">
          <section className="sa-card" aria-labelledby="sa-snapshot-title">
            <h2 id="sa-snapshot-title">{copy.snapshotHeading}</h2>
            <ul className="sa-bars">
              {dimensions.map((dim) => (
                <li key={dim.id} className="sa-bar-item">
                  <div className="sa-bar-meta">
                    <strong>{dim.label}</strong>
                    <span>{dim.bandLabel}</span>
                  </div>
                  <div className="sa-bar-track" aria-hidden="true">
                    <span className="sa-bar-fill" style={{ width: `${dim.percent}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="sa-note">{copy.note}</p>
          </section>

          <div className="sa-side-stack">
            <section className="sa-card sa-focus-card" aria-labelledby="sa-focus-title">
              <span className="sa-focus-badge" aria-hidden="true">
                <Glyph name="reflect" size={19} />
              </span>
              <h2 id="sa-focus-title">{copy.focusHeading}</h2>
              <p>{focusTip}</p>
            </section>

            {history.length > 0 && (
              <section className="sa-card sa-history-card" aria-labelledby="sa-history-title">
                <h2 id="sa-history-title">{copy.historyHeading}</h2>
                <ul className="sa-history-list">
                  {history.slice(0, 5).map((entry) => {
                    const entryTrack = localizedTrack(entry.trackId, lang)
                    return (
                      <li key={entry.date}>
                        <time dateTime={entry.date}>{prettyDate(entry.date, lang)}</time>
                        <span>{entryTrack.name}</span>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )}
          </div>
        </div>

        <nav className="sa-footer-nav">
          <a className="sa-back-link" href="#/home">
            <Glyph name="back" size={15} />
            <span>{copy.backHome}</span>
          </a>
        </nav>
      </div>
    )
  }

  return (
    <div className="aw-page aw-library-page sa-page" lang={lang}>
      <header className="path-heading sa-head">
        <div className="sa-head-row">
          <div>
            <h1>{copy.pageTitle}</h1>
            <p className="sa-subtitle">{copy.subtitle}</p>
          </div>
          {saved && (
            <button type="button" className="sa-ghost-btn" onClick={() => setRetaking(false)}>
              <span>{copy.seeResult}</span>
            </button>
          )}
        </div>
      </header>

      <section className="sa-card sa-quiz-card" aria-label={copy.pageTitle}>
        <div className="sa-progress-row">
          <span className="sa-tag">{current.tag}</span>
          <div className="sa-progress-wrap">
            <div className="sa-dots" aria-hidden="true">
              {questions.map((q, idx) => (
                <span
                  key={q.id}
                  className={
                    'sa-dot' +
                    (idx === step ? ' is-current' : idx < step ? ' is-done' : '')
                  }
                />
              ))}
            </div>
            <span className="sa-step-label">
              {copy.stepOf.replace('{n}', String(step + 1)).replace('{total}', String(questions.length))}
            </span>
          </div>
        </div>

        <h2 ref={cardRef} tabIndex={-1} className="sa-question">
          {current.prompt}
        </h2>

        <div className="sa-options" role="radiogroup" aria-label={current.prompt}>
          {current.options.map((opt, idx) => {
            const selected = selectedOption === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`sa-option${selected ? ' is-selected' : ''}`}
                onClick={() => chooseOption(opt.id)}
              >
                <span className="sa-letter" aria-hidden="true">
                  {selected ? <Glyph name="check" size={15} /> : LETTERS[idx]}
                </span>
                <span className="sa-option-text">{opt.text}</span>
              </button>
            )
          })}
        </div>

        <footer className="sa-actions">
          {step > 0 ? (
            <button type="button" className="sa-ghost-btn" onClick={() => setStep((s) => s - 1)}>
              <Glyph name="back" size={16} />
              <span>{copy.back}</span>
            </button>
          ) : (
            <a className="sa-back-link" href="#/home">
              <Glyph name="back" size={15} />
              <span>{copy.backHome}</span>
            </a>
          )}

          <button
            type="button"
            className="sa-primary-btn"
            disabled={!selectedOption}
            onClick={advance}
          >
            <span>{isLast ? copy.seeResult : copy.next}</span>
            <Glyph name={isLast ? 'check' : 'arrow'} size={18} />
          </button>
        </footer>
      </section>
    </div>
  )
}
