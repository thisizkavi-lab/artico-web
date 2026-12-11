import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import CurriculumIcon from './CurriculumIcon'
import { IELTS_CONTENT_VERSION, guidedSets, skillInfo } from './ieltsContent'
import { ieltsPath, ieltsStudyPath } from './ieltsNavigation'
import { applyAttemptChange, clockSeconds, completeAttempt, exposeTask, formatClock, hasSeenTask, makeAttempt, markQuestions, pauseAttempt, updateAttempt, wordCount } from './ieltsState'
import { PracticeVisual } from './ielts-practice/practiceVisuals'
import { STUDY_UNIT_BY_ID } from './ielts-study/units'

function resolveGuidedTier(route, task) {
  if (route.area !== 'guided') return null
  const matchingSet = guidedSets.find((set) => set.taskIds.includes(task.id))
  if (matchingSet) return matchingSet.tier
  return route.view === 'study' ? 'full' : 'transfer'
}

function Timer({ attempt, finish, patch }) {
  const [now, setNow] = useState(Date.now)
  const onFinish = useRef(finish)
  onFinish.current = finish
  useEffect(() => {
    if (attempt.status !== 'active') return
    const tick = () => {
      const current = Date.now()
      setNow(current)
      if (attempt.deadline !== null && attempt.pausedAt === null && current >= attempt.deadline) onFinish.current('timeout')
    }
    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [attempt.deadline, attempt.pausedAt, attempt.status])
  const seconds = clockSeconds(attempt, now)
  return (
    <div className={`ie-timer ${attempt.deadline !== null && seconds < 60 ? 'ie-timer-low' : ''}`}>
      <CurriculumIcon name="clock" size={20} />
      <span>
        <small>{attempt.deadline !== null ? 'Time remaining' : 'Time spent'}</small>
        <strong role="timer" aria-label={attempt.deadline !== null ? 'Time remaining' : 'Elapsed time'}>
          {formatClock(seconds)}
        </strong>
      </span>
      {attempt.status === 'active' && attempt.mode !== 'mock' ? (
        <button
          type="button"
          className="ie-text-button"
          onClick={() => {
            patch((current) => pauseAttempt(current))
            setNow(Date.now())
          }}
        >
          {attempt.pausedAt !== null ? 'Resume' : 'Pause'}
        </button>
      ) : null}
    </div>
  )
}

function Confirmation({ action, close, submit, unanswered, flagged, writingCounts, speaking }) {
  const ref = useRef(null)
  useEffect(() => {
    const previous = document.activeElement
    ref.current.showModal()
    return () => previous?.focus?.()
  }, [])
  return (
    <dialog className="ie-dialog" ref={ref} aria-labelledby="ie-confirm-title" onCancel={(event) => { event.preventDefault(); close() }}>
      <h2 id="ie-confirm-title">{action === 'finish' ? 'Finish this attempt?' : 'Leave this attempt?'}</h2>
      <p>
        {action === 'finish'
          ? 'Your submitted response will be locked so you can review it against the evidence and official criteria.'
          : 'Your current answers stay saved on this device. Active timed clocks continue running while away.'}
      </p>
      {action === 'finish' && unanswered !== null ? <p>{unanswered} unanswered · {flagged} flagged for review</p> : null}
      {action === 'finish' && writingCounts?.length ? (
        <ul>
          {writingCounts.map((item) => (
            <li key={item.id}>{item.title}: {item.words} words · task minimum {item.minimum}</li>
          ))}
        </ul>
      ) : null}
      {action === 'leave' && speaking ? (
        <p>Download any audio recording before leaving; local recordings are not persisted across sessions.</p>
      ) : null}
      <div className="ie-actions">
        <button className="ie-button ie-button-secondary" type="button" onClick={close}>Keep working</button>
        <button className="ie-button" type="button" onClick={submit}>{action === 'finish' ? 'Finish and review' : 'Leave; keep my work'}</button>
      </div>
    </dialog>
  )
}

function TaskSetup({ route, task, store }) {
  const mock = task.kind === 'writing-mock'
  const guidedTier = resolveGuidedTier(route, task)
  const guided = route.area === 'guided' && (guidedTier === 'full' || guidedTier === 'delayed')
  const [timed, setTimed] = useState(true)
  const seen = hasSeenTask(store.state, task)
  const mode = mock ? 'mock' : guided ? 'guided' : 'drill'
  const resolvePartBackPath = () => {
    const isGt = task.track === 'gt'
    const partMatch = String(task.part || '').match(/(\d)$/)
    const partNum = task.part === 'Task 2 Essay' ? 2 : partMatch ? Number(partMatch[1]) : 1
    return `/application/tests/ielts/${task.skill}/practice?${isGt ? 'track=gt&' : ''}part=${partNum}`
  }

  const backPath =
    route.area === 'guided'
      ? ieltsPath('guided', 'study')
      : route.area === 'mocks'
      ? ieltsPath('mocks', 'practice')
      : resolvePartBackPath()

  const start = () => {
    const id = globalThis.crypto?.randomUUID?.() ?? `run-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    const attempt = makeAttempt(task, { id, mode, guidedTier, timed: mock || timed, seenBefore: seen, version: IELTS_CONTENT_VERSION })
    store.change((previous) => {
      const exposed = exposeTask(previous, task)
      return { ...exposed, attempts: [...exposed.attempts, attempt] }
    })
    window.location.hash = ieltsPath(route.area, route.view, task.id, id)
  }

  return (
    <section className="ie-setup-card" aria-labelledby="ie-setup-heading">
      <span className="ie-setup-eyebrow">
        {skillInfo[task.skill].title} · {mock ? 'Full Timed Rehearsal' : guided ? 'Guided Workbook' : 'Practice Task'}
      </span>
      <h1 id="ie-setup-heading">{task.title}</h1>
      <p className="ie-setup-sub">{task.label}</p>

      {route.attempt ? (
        <p className="ie-warning" role="status">
          That saved attempt was not found on this device. You can start a new attempt below.
        </p>
      ) : null}

      <ul className="ie-setup-objectives">
        {task.objectives.map((objective) => (
          <li key={objective}>{objective}</li>
        ))}
      </ul>

      <hr className="ie-setup-divider" />

      {!mock ? (
        <fieldset>
          <legend>Timing</legend>
          <div className="ie-timing-grid">
            <label className="ie-timing-opt">
              <input type="radio" name="ie-timing" checked={timed} onChange={() => setTimed(true)} />
              <span>
                Timed ({task.minutes} min)
                <small>Countdown clock · pause available</small>
              </span>
            </label>
            <label className="ie-timing-opt">
              <input type="radio" name="ie-timing" checked={!timed} onChange={() => setTimed(false)} />
              <span>
                Untimed
                <small>Elapsed clock remains visible</small>
              </span>
            </label>
          </div>
        </fieldset>
      ) : (
        <div className="ie-setup-notes">
          <p>
            <strong>60 minutes on one shared clock:</strong> Task 1 and Task 2 run continuously without pause or mid-attempt coaching.
          </p>
        </div>
      )}

      <div className="ie-setup-notes">
        <p>
          {guidedTier === 'full'
            ? 'Tier 1 Full Coaching: step-by-step explanations remain available on demand during your attempt.'
            : guidedTier === 'delayed'
            ? 'Tier 2 Attempt-First: coaching opens for each item once you enter your first answer.'
            : 'Evidence spans, answer keys, and linked Study lessons appear after submission.'}
          {seen ? ' Previously opened on this device (marked as seen material).' : ''}
        </p>
        {task.kind === 'listening' ? (
          <p>Multi-accent training audio (replay permitted here; use Simulated Test for single-play exam lock).</p>
        ) : null}
        {task.kind === 'speaking' ? (
          <p>Optional on-device audio recorder included; microphone opens only if you start recording.</p>
        ) : null}
      </div>

      {store.saveState === 'unavailable' ? (
        <p className="ie-warning">
          Device storage is unavailable. Enable browser storage before starting a timed rehearsal so your answers persist.
        </p>
      ) : null}

      <div className="ie-setup-actions">
        <button type="button" className="ie-button" onClick={start} disabled={mock && store.saveState === 'unavailable'}>
          {mock ? 'Start 60-minute Writing rehearsal' : guided ? 'Start guided task' : 'Start practice'}
        </button>
        <a className="ie-button ie-button-secondary" href={`#${backPath}`}>
          ← Back
        </a>
      </div>
    </section>
  )
}

function DataTable({ table }) {
  return (
    <div className="ie-table-wrap">
      <table>
        <caption>{table.caption}</caption>
        <thead>
          <tr>{table.headings.map((heading) => <th scope="col" key={heading}>{heading}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (i === 0 ? <th scope="row" key={i}>{cell}</th> : <td key={i}>{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function WritingArea({ task, attempt, patch, complete }) {
  const tasks = task.tasks ?? [task]
  const [index, setIndex] = useState(0)
  const current = tasks[index]
  const currentWords = wordCount(attempt.answers[current.id])
  const delayedLocked = attempt.guidedTier === 'delayed' && currentWords < 20
  return (
    <>
      {tasks.length > 1 ? (
        <div className="ie-task-tabs" role="group" aria-label="Writing tasks">
          {tasks.map((item, i) => (
            <button type="button" key={item.id} aria-pressed={index === i} onClick={() => setIndex(i)}>
              Task {i + 1}
              <small>{wordCount(attempt.answers[item.id])} words</small>
            </button>
          ))}
        </div>
      ) : null}
      <div className="ie-split ie-writing">
        <section className="ie-source" aria-label="Writing prompt">
          <h2>{current.title}</h2>
          <p className="ie-task-label">{current.label}</p>
          <p>{current.prompt}</p>
          {current.visualId ? <PracticeVisual visualId={current.visualId} /> : null}
          {current.table ? <DataTable table={current.table} /> : null}
          {!complete && attempt.mode === 'guided' ? (
            delayedLocked ? (
              <div className="ie-coach-locked" role="status">
                <strong>Attempt-first coaching:</strong> Draft at least 20 words of your own plan or opening to open planning guidance ({currentWords} / 20 words).
              </div>
            ) : (
              <details className="ie-coach">
                <summary>Open planning coach · assisted practice</summary>
                <p>{current.review}</p>
                <ul>{current.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
              </details>
            )
          ) : null}
        </section>
        <section className="ie-answer-pane">
          <label className="ie-field-label" htmlFor={`ie-writing-${current.id}`}>
            {complete ? 'Submitted response' : 'Your response'}
          </label>
          <textarea
            id={`ie-writing-${current.id}`}
            rows={16}
            maxLength={40000}
            readOnly={complete}
            value={attempt.answers[current.id] ?? ''}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="sentences"
            onChange={(event) => {
              const value = event.target.value
              patch((run) => ({ ...run, answers: { ...run.answers, [current.id]: value } }))
            }}
          />
          <p className="ie-wordcount">
            {currentWords} words <span>· target {current.minimum}+ words · spellcheck off like CD-IELTS</span>
          </p>
          {complete ? (
            <section className="ie-review-guidance">
              <h3>Criterion self-review and revision</h3>
              <p>{current.review}</p>
              <label className="ie-field-label" htmlFor={`ie-revision-${current.id}`}>
                Revised draft (stored separately from your original submission)
              </label>
              <textarea
                id={`ie-revision-${current.id}`}
                rows={8}
                maxLength={40000}
                spellCheck={false}
                value={attempt.answers[`revision-${current.id}`] ?? ''}
                onChange={(event) => {
                  const value = event.target.value
                  patch((run) => ({ ...run, answers: { ...run.answers, [`revision-${current.id}`]: value } }))
                }}
              />
            </section>
          ) : null}
        </section>
      </div>
    </>
  )
}

function QuestionReview({ task, attempt, revealEvidence }) {
  return (
    <div className="ie-question-reviews">
      {markQuestions(task, attempt.answers).map((question, i) => {
        const unitMeta = question.remedialUnit ? STUDY_UNIT_BY_ID[question.remedialUnit] : null
        return (
          <section key={question.id} id={`ie-question-${question.id}`} tabIndex={-1} className="ie-question-review">
            <div>
              <strong>Question {i + 1}</strong>
              <span className={question.correct ? 'ie-correct' : 'ie-needs-review'}>
                {question.correct ? 'Correct' : question.entered ? 'Review answer' : 'Unanswered'}
              </span>
            </div>
            <p>{question.text}</p>
            <dl>
              <div><dt>Your answer</dt><dd>{question.entered || 'No answer'}</dd></div>
              <div><dt>Accepted key</dt><dd>{question.acceptedAnswers?.length > 1 ? question.acceptedAnswers.join(' / ') : question.answer}</dd></div>
            </dl>
            <p>{question.why}</p>
            <div className="ie-review-links">
              <button type="button" className="ie-text-button" onClick={() => revealEvidence(question.paragraph)}>
                Show evidence in {task.kind === 'listening' ? 'transcript' : 'passage'}
              </button>
              {question.errorTag ? <span className="ie-error-tag">{question.errorTag}</span> : null}
              {unitMeta ? (
                <a className="ie-remedial-link" href={`#${ieltsStudyPath(unitMeta.area, unitMeta.id)}`}>
                  Study lesson: {unitMeta.title} →
                </a>
              ) : null}
            </div>
          </section>
        )
      })}
    </div>
  )
}

function QuestionInput({ question, index, value, onChange }) {
  const kind = question.kind || (question.options ? 'mcq' : 'tfng')
  if (kind === 'gap') {
    return (
      <div className="ie-gap-wrap">
        {question.limitLabel ? <span className="ie-limit-pill">{question.limitLabel}</span> : null}
        <input
          id={`ie-answer-${question.id}`}
          type="text"
          className="ie-gap-field"
          value={value}
          spellCheck={false}
          autoComplete="off"
          placeholder="Type your answer"
          aria-label={`Answer to question ${index + 1}: ${question.text}`}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    )
  }
  if (kind === 'multi') {
    const selected = value ? value.split(',').filter(Boolean) : []
    const maxSel = question.selectCount || 2
    const toggle = (letter) => {
      if (selected.includes(letter)) {
        onChange(selected.filter((x) => x !== letter).sort().join(','))
      } else if (selected.length < maxSel) {
        onChange([...selected, letter].sort().join(','))
      }
    }
    return (
      <div className="ie-radio-group" role="group" aria-label={`Select ${maxSel} options for question ${index + 1}`}>
        <small className="ie-limit-pill">Select {maxSel} letters ({selected.length} / {maxSel} chosen)</small>
        {(question.options ?? []).map((opt) => {
          const letter = opt.split('.')[0].trim()
          const isChecked = selected.includes(letter)
          return (
            <label key={opt} className={`ie-opt-card ${isChecked ? 'ie-opt-checked' : ''}`}>
              <input type="checkbox" checked={isChecked} disabled={!isChecked && selected.length >= maxSel} onChange={() => toggle(letter)} />
              <span>{opt}</span>
            </label>
          )
        })}
      </div>
    )
  }
  if (kind === 'matching' || kind === 'heading' || kind === 'map') {
    const opts = question.options ?? []
    return (
      <>
        <label className="ie-sr" htmlFor={`ie-answer-${question.id}`}>Answer to question {index + 1}: {question.text}</label>
        <select id={`ie-answer-${question.id}`} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">Choose an answer</option>
          {opts.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
        </select>
      </>
    )
  }
  const opts = question.options ?? ['TRUE', 'FALSE', 'NOT GIVEN']
  return (
    <div className="ie-radio-group" role="radiogroup" aria-label={`Question ${index + 1}: ${question.text}`}>
      {opts.map((opt) => (
        <label key={opt} className={`ie-opt-card ${value === opt ? 'ie-opt-checked' : ''}`}>
          <input type="radio" name={`ie-q-${question.id}`} checked={value === opt} onChange={() => onChange(opt)} />
          <span>{opt}</span>
        </label>
      ))}
    </div>
  )
}

function QuestionsArea({ task, attempt, patch, complete, paused }) {
  const [mobileTab, setMobileTab] = useState('questions')
  const [coach, setCoach] = useState(false)
  const [evidence, setEvidence] = useState(null)
  const [transcript, setTranscript] = useState(complete)
  const [highlightMode, setHighlightMode] = useState(false)
  const [highlights, setHighlights] = useState({})
  const source = useRef(null)
  const questions = useRef(null)
  const audio = useRef(null)
  const positions = useRef({ passage: 0, questions: 0 })
  const pagePositions = useRef({ passage: null, questions: null })
  const tabs = useRef(null)
  useEffect(() => { if (paused) audio.current?.pause() }, [paused])
  useEffect(() => { const element = audio.current; return () => element?.pause() }, [])

  const switchPane = (pane) => {
    const viewport = document.getElementById('aw-content')
    if (viewport) pagePositions.current[mobileTab] = viewport.scrollTop
    const toolbarHeight = Number.parseFloat(tabs.current?.closest('.ie-attempt')?.style.getPropertyValue('--ie-toolbar-height')) || 84
    const firstPosition = viewport && tabs.current ? viewport.scrollTop + tabs.current.getBoundingClientRect().top - viewport.getBoundingClientRect().top - toolbarHeight : 0
    setMobileTab(pane)
    requestAnimationFrame(() => {
      const element = pane === 'passage' ? source.current : questions.current
      if (element) element.scrollTop = positions.current[pane]
      if (viewport) viewport.scrollTop = pagePositions.current[pane] ?? firstPosition
    })
  }

  const sourceItems = task.passage ?? task.transcript
  const canCoach = attempt.mode === 'guided' || complete
  const isDelayed = attempt.guidedTier === 'delayed' && !complete
  const revealEvidence = (paragraph) => {
    setEvidence(paragraph)
    setMobileTab('passage')
    setTranscript(true)
    requestAnimationFrame(() => source.current?.querySelector(`[data-paragraph="${paragraph}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }))
  }
  const toggleParagraphHighlight = (id) => {
    if (!highlightMode) return
    setHighlights((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <>
      {task.kind === 'listening' ? (
        <div className="ie-listening-player">
          <h2>Practice recording</h2>
          <audio
            ref={audio}
            controls
            preload="metadata"
            src={`${import.meta.env.BASE_URL}${task.audio}`}
            onPlay={() => patch((run) => ({ ...run, audioStarted: true }))}
            onEnded={() => patch((run) => ({ ...run, audioCompleted: true }))}
            onError={() => patch((run) => ({ ...run, audioError: true }))}
          />
          <p>Multi-accent training audio · replay allowed in focused practice.</p>
          {attempt.audioError ? (
            <p className="ie-warning" role="alert">
              The recording could not load. Your answers are preserved. Check your connection before continuing.
            </p>
          ) : null}
          {canCoach && !isDelayed ? (
            <button
              className="ie-text-button"
              type="button"
              aria-expanded={transcript}
              onClick={() => {
                setTranscript(!transcript)
                if (!complete) patch((run) => ({ ...run, assisted: true }))
              }}
            >
              {transcript ? 'Hide transcript' : 'Show transcript (assisted mode)'}
            </button>
          ) : (
            <p>{isDelayed ? 'Attempt-first mode: transcript opens after you finish.' : 'Transcript opens after submission.'}</p>
          )}
        </div>
      ) : null}

      {task.visualId && task.kind === 'listening' ? <PracticeVisual visualId={task.visualId} /> : null}

      {task.kind !== 'listening' || transcript ? (
        <div ref={tabs} className="ie-mobile-panes" role="group" aria-label="Reading workspace pane">
          <button type="button" aria-pressed={mobileTab === 'passage'} onClick={() => switchPane('passage')}>
            {task.kind === 'listening' ? 'Transcript' : 'Passage'}
          </button>
          <button type="button" aria-pressed={mobileTab === 'questions'} onClick={() => switchPane('questions')}>
            Questions
          </button>
        </div>
      ) : null}

      <div className={`ie-split ie-question-workspace ${task.kind === 'listening' && !transcript ? 'ie-split-questions-only' : ''}`}>
        <section
          className={`ie-source ${mobileTab !== 'passage' ? 'ie-hide-mobile' : ''}`}
          aria-label={task.kind === 'listening' ? 'Transcript' : 'Reading passage'}
          ref={source}
          hidden={task.kind === 'listening' && !transcript}
          onScroll={(event) => { if (mobileTab === 'passage') positions.current.passage = event.currentTarget.scrollTop }}
        >
          <div className="ie-source-head">
            <h2>{task.kind === 'listening' ? 'Transcript' : task.title}</h2>
            {task.kind === 'reading' ? (
              <button
                type="button"
                className={`ie-hl-toggle ${highlightMode ? 'ie-active' : ''}`}
                aria-pressed={highlightMode}
                onClick={() => setHighlightMode((v) => !v)}
              >
                {highlightMode ? 'Highlight: ON (click paragraph)' : 'Highlight paragraphs'}
              </button>
            ) : null}
          </div>
          {sourceItems.map((part) => (
            <p
              key={part.id}
              data-paragraph={part.id}
              onClick={() => toggleParagraphHighlight(part.id)}
              className={`${evidence === part.id ? 'ie-evidence' : ''} ${highlights[part.id] ? 'ie-user-hl' : ''} ${highlightMode ? 'ie-hl-cursor' : ''}`}
            >
              <strong>{part.label}</strong> {part.text}
            </p>
          ))}
        </section>

        <section
          className={`ie-answer-pane ${mobileTab !== 'questions' ? 'ie-hide-mobile' : ''}`}
          aria-label="Questions"
          ref={questions}
          onScroll={(event) => { if (mobileTab === 'questions') positions.current.questions = event.currentTarget.scrollTop }}
        >
          <p>{task.prompt}</p>
          <div className="ie-question-nav" role="group" aria-label="Question navigator">
            {task.questions.map((question, i) => (
              <button
                type="button"
                key={question.id}
                className={attempt.answers[question.id] ? 'ie-answered' : ''}
                aria-label={`Question ${i + 1}, ${attempt.answers[question.id] ? 'answered' : 'unanswered'}${attempt.flags.includes(question.id) ? ', flagged' : ''}`}
                onClick={() => document.getElementById(`ie-question-${question.id}`)?.focus()}
              >
                {i + 1}
                {attempt.flags.includes(question.id) ? <span aria-hidden="true">*</span> : null}
              </button>
            ))}
          </div>

          {complete ? (
            <QuestionReview task={task} attempt={attempt} revealEvidence={revealEvidence} />
          ) : (
            <div className="ie-question-list">
              {task.questions.map((question, i) => (
                <fieldset key={question.id} id={`ie-question-${question.id}`} tabIndex={-1}>
                  <legend>{i + 1}. {question.text}</legend>
                  <QuestionInput
                    question={question}
                    index={i}
                    value={attempt.answers[question.id] ?? ''}
                    onChange={(val) => patch((run) => ({ ...run, answers: { ...run.answers, [question.id]: val } }))}
                  />
                  <button
                    className="ie-text-button"
                    type="button"
                    aria-pressed={attempt.flags.includes(question.id)}
                    onClick={() =>
                      patch((run) => ({
                        ...run,
                        flags: run.flags.includes(question.id)
                          ? run.flags.filter((id) => id !== question.id)
                          : [...run.flags, question.id],
                      }))
                    }
                  >
                    {attempt.flags.includes(question.id) ? 'Flagged · remove flag' : 'Flag for review'}
                  </button>
                </fieldset>
              ))}
            </div>
          )}

          {!complete && canCoach ? (
            <div className="ie-coach">
              <button
                className="ie-button ie-button-secondary"
                type="button"
                aria-expanded={coach}
                onClick={() => {
                  setCoach(!coach)
                  patch((run) => ({ ...run, assisted: true }))
                }}
              >
                {coach ? 'Close coach' : isDelayed ? 'Open attempt-first coach' : 'Open coach · view explanations'}
              </button>
              {coach ? (
                <>
                  <p>
                    {isDelayed
                      ? 'Attempt-first coaching: enter an answer for any item to view its explanation.'
                      : 'Assisted practice: attempt each question before reading its explanation.'}
                  </p>
                  {task.questions.map((question, i) => {
                    const rawAns = String(attempt.answers[question.id] ?? '').trim()
                    const locked =
                      isDelayed &&
                      (question.kind === 'multi'
                        ? rawAns.split(',').filter(Boolean).length < (question.selectCount || 2)
                        : !rawAns)
                    return locked ? (
                      <p key={question.id} className="ie-coach-item-locked">
                        Question {i + 1}: enter your first answer above to open coaching.
                      </p>
                    ) : (
                      <details key={question.id}>
                        <summary>Question {i + 1} · evidence and explanation</summary>
                        <p><strong>{question.answer}.</strong> {question.why}</p>
                        <button className="ie-text-button" type="button" onClick={() => revealEvidence(question.paragraph)}>
                          Find the evidence
                        </button>
                      </details>
                    )
                  })}
                </>
              ) : null}
            </div>
          ) : null}
        </section>
      </div>
    </>
  )
}

function Recorder({ complete }) {
  const recorder = useRef(null)
  const stream = useRef(null)
  const urlRef = useRef(null)
  const [status, setStatus] = useState('idle')
  const [url, setUrl] = useState(null)
  const [error, setError] = useState('')
  const mounted = useRef(true)
  const finished = useRef(complete)
  finished.current = complete

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      if (recorder.current?.state === 'recording') recorder.current.stop()
      stream.current?.getTracks().forEach((track) => track.stop())
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    }
  }, [])

  useEffect(() => {
    if (complete && recorder.current?.state === 'recording') recorder.current.stop()
  }, [complete])

  const start = async () => {
    setError('')
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError('Recording is not supported here. Practise aloud and use your own device recorder.')
      return
    }
    setStatus('requesting')
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!mounted.current || finished.current) {
        media.getTracks().forEach((track) => track.stop())
        if (mounted.current) setStatus('idle')
        return
      }
      stream.current = media
      const recording = new MediaRecorder(media)
      const chunks = []
      recorder.current = recording
      recording.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data) }
      recording.onstop = () => {
        media.getTracks().forEach((track) => track.stop())
        if (!mounted.current) return
        if (urlRef.current) URL.revokeObjectURL(urlRef.current)
        const objectUrl = URL.createObjectURL(new Blob(chunks, { type: recording.mimeType }))
        urlRef.current = objectUrl
        setUrl(objectUrl)
        setStatus('ready')
      }
      recording.onerror = () => {
        media.getTracks().forEach((track) => track.stop())
        if (mounted.current) {
          setError('Recording failed. Your workbook notes are unaffected.')
          setStatus('idle')
        }
      }
      recording.start()
      setStatus('recording')
    } catch {
      stream.current?.getTracks().forEach((track) => track.stop())
      if (mounted.current) {
        setError('Microphone access was not granted. You can still practise aloud and record notes.')
        setStatus('idle')
      }
    }
  }

  return (
    <section className="ie-recorder">
      <h3>Local audio recorder</h3>
      <p>Optional self-playback. No audio is uploaded. Download your take before leaving if you want to keep a copy.</p>
      {!complete ? (
        <button
          className="ie-button ie-button-secondary"
          type="button"
          disabled={status === 'requesting'}
          onClick={status === 'recording' ? () => recorder.current.stop() : start}
        >
          {status === 'recording'
            ? 'Stop recording'
            : status === 'requesting'
            ? 'Waiting for microphone permission…'
            : url
            ? 'Record another take'
            : 'Record on this device'}
        </button>
      ) : null}
      <p role="status">
        {status === 'recording'
          ? 'Recording in progress.'
          : status === 'ready'
          ? 'Recording ready for playback.'
          : 'Microphone off.'}
      </p>
      {error ? <p role="alert" className="ie-warning">{error}</p> : null}
      {url ? (
        <>
          <audio controls src={url} />
          <a className="ie-text-button" href={url} download={`artico-speaking.${recorder.current?.mimeType.includes('mp4') ? 'm4a' : 'webm'}`}>
            Download recording
          </a>
        </>
      ) : null}
    </section>
  )
}

function SpeakingPhase({ attempt, part }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [])
  const elapsed = Math.max(0, ((attempt.pausedAt ?? now) - attempt.startedAt - attempt.pausedTotal) / 1000)
  if (part && part !== 'Part 2') {
    return <p className="ie-speaking-stage" role="status">{part} · Play the examiner prompt and answer directly aloud.</p>
  }
  return (
    <p className="ie-speaking-stage" role="status">
      {elapsed < 60
        ? 'Preparation (0:00 to 1:00) · Write brief keyword cues.'
        : 'Long turn (up to 2:00) · Speak continuously from your keyword notes.'}
    </p>
  )
}

function SpeakingArea({ task, attempt, patch, complete, paused }) {
  const noteWords = wordCount(attempt.notes)
  const delayedLocked = attempt.guidedTier === 'delayed' && noteWords < 3
  return (
    <div className="ie-split ie-speaking">
      <section className="ie-source">
        <h2>{task.part ? `${task.part} prompt` : 'Part 2 cue card'}</h2>
        <p className="ie-lead">{task.prompt}</p>
        {task.audio ? (
          <div className="ie-media ie-speaking-audio">
            <audio controls preload="metadata" src={`${import.meta.env.BASE_URL}${task.audio}`} />
            <small>Examiner prompt audio · pause between questions to reply aloud.</small>
          </div>
        ) : null}
        <p>{task.part && task.part !== 'Part 2' ? 'Examiner questions:' : 'You should say:'}</p>
        <ul>{task.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        {!complete ? <SpeakingPhase attempt={attempt} part={task.part} /> : null}
        {!complete && attempt.mode === 'guided' ? (
          delayedLocked ? (
            <div className="ie-coach-locked" role="status">
              <strong>Attempt-first coaching:</strong> Jot at least 3 keywords in your preparation notes below to open speaking cues.
            </div>
          ) : (
            <details className="ie-coach">
              <summary>Open speaking coach · assisted practice</summary>
              <p>Select one concrete example, jot a keyword next to each prompt bullet, and speak from those cues rather than reading full sentences.</p>
              <ul>{task.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
            </details>
          )
        ) : null}
        <label className="ie-field-label" htmlFor="ie-speaking-notes">
          {complete ? 'Submitted preparation notes' : 'Keyword preparation notes'}
        </label>
        <textarea
          id="ie-speaking-notes"
          rows={6}
          maxLength={12000}
          value={attempt.notes}
          readOnly={complete}
          onChange={(event) => {
            const value = event.target.value
            patch((run) => ({ ...run, notes: value }))
          }}
        />
        {complete ? (
          <div className="ie-review-guidance">
            <h3>Follow-up discussion prompt</h3>
            <p>{task.followUp}</p>
            <p>{task.review}</p>
          </div>
        ) : null}
      </section>
      <div className="ie-answer-pane">
        <Recorder complete={complete || paused} />
        {complete ? (
          <section className="ie-prose">
            <h3>Criterion self-review</h3>
            <ul>{skillInfo.speaking.check.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        ) : null}
      </div>
    </div>
  )
}

export default function IeltsWorkspace({ route, task, attempt, store }) {
  const [confirmation, setConfirmation] = useState(null)
  const toolbar = useRef(null)
  const article = useRef(null)

  useLayoutEffect(() => {
    if (!toolbar.current) return
    const measure = () => article.current?.style.setProperty('--ie-toolbar-height', `${Math.ceil(toolbar.current.getBoundingClientRect().height)}px`)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(toolbar.current)
    return () => observer.disconnect()
  }, [attempt?.id])

  const patch = useCallback(
    (updater) => store.change((previous) => updateAttempt(previous, attempt?.id, (run) => applyAttemptChange(run, updater))),
    [store.change, attempt?.id]
  )
  const finish = useCallback((reason) => patch((run) => completeAttempt(run, reason)), [patch])

  if (!attempt) return <TaskSetup route={route} task={task} store={store} />

  const complete = attempt.status === 'completed'
  const marked = markQuestions(task, attempt.answers)
  const paused = attempt.pausedAt !== null && !complete
  const unanswered = task.questions ? task.questions.filter((question) => !attempt.answers[question.id]).length : null

  return (
    <article ref={article} className={`ie-attempt ${complete ? 'ie-completed' : ''}`}>
      <header ref={toolbar} className="ie-attempt-header">
        <div>
          <span>
            {complete
              ? 'Completed attempt · Evidence review'
              : attempt.mode === 'guided'
              ? attempt.guidedTier === 'delayed'
                ? 'Guided task · Attempt-first'
                : 'Guided task · Full coaching'
              : attempt.mode === 'mock'
              ? 'Timed rehearsal'
              : 'Practice task'}
          </span>
          <h1>{task.title}</h1>
        </div>
        <Timer attempt={attempt} finish={finish} patch={patch} />
      </header>

      <div className="ie-attempt-meta">
        <span>{attempt.seenBefore ? 'Seen material / retake' : 'First attempt on this device'}</span>
        <span>{attempt.assisted ? 'Teaching support enabled' : 'No teaching hints'}</span>
        {attempt.interrupted ? <span>Interrupted attempt</span> : null}
        <span role="status">
          {store.saveState === 'saving'
            ? 'Saving…'
            : store.saveState === 'saved'
            ? 'Saved on this device'
            : 'Not saved · storage unavailable'}
        </span>
      </div>

      {store.saveState === 'unavailable' ? (
        <p className="ie-warning" role="alert">
          Your current work is only in this tab. Copy it before leaving or refreshing.
        </p>
      ) : null}

      {complete ? (
        <section className="ie-result-summary" role="status">
          <h2>
            {attempt.finishReason === 'timeout'
              ? 'Time complete · Saved answers and diagnostic review'
              : 'Attempt complete · Diagnostic review'}
          </h2>
          {task.questions ? (
            <p>
              <strong>{marked.filter((question) => question.correct).length} / {marked.length} correct</strong> on this focused set. Inspect the passage or transcript evidence and linked Study lessons below.
            </p>
          ) : (
            <p>Compare your submitted work against the official criteria below and record any targeted revisions.</p>
          )}
          {task.kind === 'listening' && !attempt.audioCompleted ? (
            <p>Note: the audio recording was not played to completion during this attempt.</p>
          ) : null}
        </section>
      ) : null}

      {paused ? (
        <section className="ie-paused">
          <h2>Practice paused</h2>
          <p>The workspace is hidden while the clock is paused.</p>
          <button type="button" className="ie-button" onClick={() => patch((run) => pauseAttempt(run))}>
            Resume practice
          </button>
        </section>
      ) : null}

      <div hidden={paused}>
        {['reading', 'listening'].includes(task.kind) ? (
          <QuestionsArea task={task} attempt={attempt} patch={patch} complete={complete} paused={paused} />
        ) : task.kind === 'speaking' ? (
          <SpeakingArea task={task} attempt={attempt} patch={patch} complete={complete} paused={paused} />
        ) : (
          <WritingArea task={task} attempt={attempt} patch={patch} complete={complete} />
        )}

        {complete ? (
          <section className="ie-workbook">
            <h2>Diagnostic notes</h2>
            <label className="ie-field-label" htmlFor="ie-attempt-reflection">
              Record any recurring error pattern or timing adjustment for your next task
            </label>
            <textarea
              id="ie-attempt-reflection"
              rows={4}
              maxLength={12000}
              value={attempt.reflection}
              onChange={(event) => {
                const value = event.target.value
                patch((run) => ({ ...run, reflection: value }))
              }}
            />
            <div className="ie-actions">
              <a className="ie-button" href={`#${ieltsPath(task.skill, 'practice')}`}>Choose another task</a>
              <a className="ie-button ie-button-secondary" href={`#${ieltsPath(route.area, route.view, task.id)}`}>Repeat as seen material</a>
              <a className="ie-text-button" href={`#${ieltsPath(task.skill, 'study')}`}>Open {skillInfo[task.skill].title} study manual</a>
            </div>
          </section>
        ) : null}
      </div>

      <footer className="ie-attempt-footer">
        {complete ? (
          <a className="ie-button ie-button-secondary" href={`#${ieltsPath('home', 'practice')}`}>Back to IELTS Practice</a>
        ) : (
          <>
            <button className="ie-button ie-button-secondary" type="button" onClick={() => setConfirmation('leave')}>Leave attempt</button>
            <button className="ie-button" type="button" disabled={paused} onClick={() => setConfirmation('finish')}>Finish and review</button>
          </>
        )}
      </footer>

      {confirmation ? (
        <Confirmation
          action={confirmation}
          unanswered={unanswered}
          flagged={attempt.flags.length}
          speaking={task.kind === 'speaking'}
          writingCounts={
            ['essay', 'data', 'letter', 'writing-mock'].includes(task.kind)
              ? (task.tasks ?? [task]).map((item) => ({
                  id: item.id,
                  title: item.title,
                  minimum: item.minimum,
                  words: wordCount(attempt.answers[item.id]),
                }))
              : null
          }
          close={() => setConfirmation(null)}
          submit={() => {
            if (confirmation === 'finish') finish('submitted')
            else {
              patch((run) => ({ ...run, interrupted: true }))
              window.location.hash = ieltsPath('home', 'practice')
            }
            setConfirmation(null)
          }}
        />
      ) : null}
    </article>
  )
}
