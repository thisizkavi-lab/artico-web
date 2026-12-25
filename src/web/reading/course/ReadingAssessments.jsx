import { useState } from 'react'
import {
  ALL_UNITS,
  CHECKPOINTS,
  LEVEL_BY_ID,
  UNIT_QUIZZES,
  getCompletionMilestone,
  isCheckpointUnlocked,
  lookupGlossEntry,
} from './readingCourseData'
import { ReadingIcon } from './ReadingIcons'

export function UnitQuizView({ unit, onBackToStory, onComplete }) {
  const questions = UNIT_QUIZZES[unit.id] || []
  const [answers, setAnswers] = useState({})
  const allAnswered = Object.keys(answers).length === questions.length

  return (
    <div className="rc-quiz-wrap rc-anim-enter">
      <header className="rc-quiz-head">
        <div className="rc-quiz-unit-name">{unit.title}</div>
        <h1 className="rc-serif rc-quiz-title">Check Your Understanding</h1>
      </header>

      <div className="rc-quiz-list">
        {questions.map((q, qi) => {
          const ans = answers[qi]
          const hasAns = ans !== undefined
          const isCorrect = hasAns && ans === q.answer

          return (
            <section key={qi} className="rc-card rc-quiz-card">
              <div className="rc-quiz-kind">Comprehension</div>
              <p className="rc-quiz-prompt">{q.prompt}</p>
              <div className="rc-mcq-stack">
                {q.options.map((opt, oi) => {
                  const picked = hasAns && ans === oi
                  const tone = picked ? (oi === q.answer ? 'is-ok' : 'is-warn') : ''
                  return (
                    <button
                      key={oi}
                      type="button"
                      className={`rc-mcq-btn ${tone}`}
                      onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                    >
                      {opt}
                    </button>
                  )
                })}
              </div>
              {hasAns && <p className={`rc-quiz-explain ${isCorrect ? 'is-ok' : 'is-warn'}`}>{q.explain}</p>}
            </section>
          )
        })}
      </div>

      <footer className="rc-quiz-foot">
        <button type="button" className="rc-link-muted" onClick={onBackToStory}>
          ← Re-read text
        </button>
        <button
          type="button"
          className="rc-btn-primary"
          disabled={!allAnswered}
          onClick={onComplete}
        >
          Mark as Done →
        </button>
      </footer>
    </div>
  )
}

export function UnitDoneView({ unit, completedUnits, passedCheckpoints, onOpenLevel, onOpenUnit, onOpenCheckpoint }) {
  const idx = ALL_UNITS.findIndex((u) => u.id === unit.id)
  const next = idx >= 0 && idx < ALL_UNITS.length - 1 && ALL_UNITS[idx + 1].levelId === unit.levelId ? ALL_UNITS[idx + 1] : null
  const lvl = LEVEL_BY_ID[unit.levelId]
  const mod = lvl?.modules.find((m) => m.id === unit.moduleId)
  const miniCp = mod?.afterCheckpoint ? CHECKPOINTS[mod.afterCheckpoint] : null
  const miniReady = miniCp && isCheckpointUnlocked(miniCp, completedUnits) && !passedCheckpoints.includes(miniCp.id)
  const gradCp = lvl?.checkpointId ? CHECKPOINTS[lvl.checkpointId] : null
  const gradReady = gradCp && isCheckpointUnlocked(gradCp, completedUnits)
  const milestone = getCompletionMilestone(unit, completedUnits)

  return (
    <div className="rc-done-wrap rc-anim-enter">
      <div className="rc-done-badge">
        <ReadingIcon name="check" size={24} />
      </div>
      <h1 className="rc-serif rc-done-title">{unit.title}</h1>
      <p className="rc-done-sub">
        Completed in {unit.levelTitle} &middot; {unit.wordCount} words
      </p>

      {milestone && (
        <aside className="rc-milestone-card" aria-label="Reading milestone">
          <div className="rc-milestone-kicker">{milestone.kicker}</div>
          <div className="rc-serif rc-milestone-headline">{milestone.headline}</div>
          <p className="rc-milestone-detail">{milestone.detail}</p>
        </aside>
      )}

      <div className="rc-done-actions">
        <button type="button" className="rc-btn-outline" onClick={() => onOpenLevel(unit.levelId)}>
          Back to {unit.levelTitle}
        </button>
        {miniReady ? (
          <button type="button" className="rc-btn-blue" onClick={() => onOpenCheckpoint(miniCp.id)}>
            Take Checkpoint →
          </button>
        ) : next ? (
          <button type="button" className="rc-btn-primary" onClick={() => onOpenUnit(next.id, true)}>
            Next: {next.title} →
          </button>
        ) : gradReady ? (
          <button type="button" className="rc-btn-blue" onClick={() => onOpenCheckpoint(gradCp.id)}>
            Take {lvl.checkpointTitle} →
          </button>
        ) : null}
      </div>
    </div>
  )
}

export function CheckpointView({ checkpoint, onPass, onOpenLevel }) {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  if (!checkpoint) return null

  const allAnswered = Object.keys(answers).length === checkpoint.questions.length
  let score = 0
  if (submitted) {
    checkpoint.questions.forEach((q, i) => {
      if (answers[i] === q.answer) score += 1
    })
  }
  const passed = submitted && score >= checkpoint.passScore

  const handleSubmit = () => {
    setSubmitted(true)
    let sc = 0
    checkpoint.questions.forEach((q, i) => {
      if (answers[i] === q.answer) sc += 1
    })
    if (sc >= checkpoint.passScore) {
      onPass(checkpoint.id)
    }
  }

  return (
    <div className="rc-cp-wrap rc-anim-enter">
      <article className="rc-card rc-cp-passage">
        <div className="rc-cp-label">Unseen Reading</div>
        <h1 className="rc-serif rc-cp-title">{checkpoint.passageTitle}</h1>
        <div className="rc-serif rc-cp-body">
          {checkpoint.passage.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>

      <div className="rc-quiz-list">
        {checkpoint.questions.map((q, qi) => {
          const ans = answers[qi]
          const hasAns = ans !== undefined
          const isCorrect = submitted && ans === q.answer

          return (
            <section key={qi} className="rc-card rc-quiz-card">
              {q.type === 'tf' && (
                <>
                  <p className="rc-quiz-prompt">{q.prompt}</p>
                  <div className="rc-quiz-row">
                    {[true, false].map((val) => {
                      const picked = hasAns && ans === val
                      let tone = ''
                      if (picked && !submitted) tone = 'is-picked'
                      if (picked && submitted) tone = val === q.answer ? 'is-ok' : 'is-warn'
                      return (
                        <button
                          key={String(val)}
                          type="button"
                          disabled={submitted}
                          className={`rc-choice-pill ${tone}`}
                          onClick={() => setAnswers((prev) => ({ ...prev, [qi]: val }))}
                        >
                          {val ? 'True' : 'False'}
                        </button>
                      )
                    })}
                  </div>
                </>
              )}

              {q.type === 'mcq' && (
                <>
                  <p className="rc-quiz-prompt">{q.prompt}</p>
                  <div className="rc-mcq-stack">
                    {q.options.map((opt, oi) => {
                      const picked = hasAns && ans === oi
                      let tone = ''
                      if (picked && !submitted) tone = 'is-picked'
                      if (picked && submitted) tone = oi === q.answer ? 'is-ok' : 'is-warn'
                      return (
                        <button
                          key={oi}
                          type="button"
                          disabled={submitted}
                          className={`rc-mcq-btn ${tone}`}
                          onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                </>
              )}

              {submitted && <p className={`rc-quiz-explain ${isCorrect ? 'is-ok' : 'is-warn'}`}>{q.explain}</p>}
            </section>
          )
        })}
      </div>

      <footer className="rc-cp-foot">
        {!submitted ? (
          <div className="rc-cp-submit-row">
            <button type="button" className="rc-btn-primary" disabled={!allAnswered} onClick={handleSubmit}>
              Submit Checkpoint
            </button>
          </div>
        ) : (
          <div className={`rc-cp-result ${passed ? 'is-ok' : 'is-warn'}`}>
            <div>
              <strong>
                {passed
                  ? `Passed · ${score} of ${checkpoint.questions.length}`
                  : `${score} of ${checkpoint.questions.length} · Try once more`}
              </strong>
              <p>{passed ? 'You are ready for the next stage.' : 'Review the feedback above and try again.'}</p>
            </div>
            {passed ? (
              <button
                type="button"
                className="rc-btn-primary"
                onClick={() => onOpenLevel(checkpoint.nextLevelId || checkpoint.levelId)}
              >
                {checkpoint.nextLevelId
                  ? `Enter ${LEVEL_BY_ID[checkpoint.nextLevelId]?.title} →`
                  : `Continue in ${LEVEL_BY_ID[checkpoint.levelId]?.title} →`}
              </button>
            ) : (
              <button
                type="button"
                className="rc-btn-outline"
                onClick={() => {
                  setAnswers({})
                  setSubmitted(false)
                }}
              >
                Try again
              </button>
            )}
          </div>
        )}
      </footer>
    </div>
  )
}

export function ReviewWordsView({ savedWords, glossLocale = 'en', onListen, onRemove, onOpenHome }) {
  const entries = (savedWords || [])
    .filter((key) => typeof key === 'string' && key.trim().length > 0)
    .map((key) => {
      const resolved = lookupGlossEntry(key, null, glossLocale)
      return {
        key,
        entry: resolved || {
          word: key,
          pos: 'saved',
          en: 'Bookmarked while reading.',
          localized: null,
        },
      }
    })

  return (
    <div className="rc-review-wrap rc-anim-enter">
      <header className="rc-review-head">
        <h1 className="rc-serif rc-review-title">Saved Words &amp; Phrases</h1>
        <p className="rc-review-sub">
          {entries.length > 0
            ? `${entries.length} ${entries.length === 1 ? 'item' : 'items'} saved while reading.`
            : 'Tap or double-click any word while reading to bookmark it here.'}
        </p>
      </header>

      {entries.length === 0 ? (
        <div className="rc-card rc-review-empty">
          <p>Nothing saved yet. Start reading and bookmark expressions worth revisiting.</p>
          <button type="button" className="rc-btn-primary" onClick={onOpenHome}>
            Back to Reading
          </button>
        </div>
      ) : (
        <div className="rc-review-list">
          {entries.map(({ key, entry }) => (
            <article key={key} className="rc-card rc-review-card">
              <div className="rc-review-card-top">
                <div>
                  <span className="rc-review-word">{entry.word}</span>
                  <span className="rc-review-pos">{entry.pos}</span>
                  {entry.localized && <div className="rc-review-jp">{entry.localized}</div>}
                </div>
                <div className="rc-review-card-actions">
                  <button type="button" className="rc-pill-soft-blue" onClick={() => onListen(entry.word)}>
                    <ReadingIcon name="speaker" size={14} />
                    <span>Listen</span>
                  </button>
                  <button type="button" className="rc-link-muted" onClick={() => onRemove(key)}>
                    Remove
                  </button>
                </div>
              </div>
              <p className="rc-review-en">{entry.en}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
