/**
 * Complete Full-Length 4-Skill Guided Test.
 * Walks the learner through an entire authentic IELTS test:
 * - Listening: All 4 real recordings & all 40 questions with pause-and-replay clip coaching
 * - Reading: All 3 full exam-length passages & all 40 questions with live evidence spotlighting
 * - Writing: Complete Task 1 (150+ words) & Task 2 (250+ words) with step-by-step planning & models
 * - Speaking: Complete Parts 1, 2 & 3 in the 3D examination room with turn-by-turn annotations
 */
import React, { useEffect, useMemo, useState } from 'react'
import { REF_TRANSCRIPT_LINES } from './refAudioManifest.js'
import {
  getRefPapers,
  primaryRefAnswer,
  REF_LISTENING_PAPERS,
} from './data/refPapersData.js'
import { REF_WRITING_DATA } from './data/refWritingData.js'
import { isUnifiedAnswerCorrect } from './data/refUnifiedBank.js'
import { formatRefTime, RefAudioBar, useRefAudioClip } from './RefAudioPlayer.jsx'
import {
  RefPaperForm,
  useRefPaperResponses,
} from './RefPaperView.jsx'
import { RefLineChart } from './RefWritingView.jsx'
import { RefSpeakingView } from './RefSpeakingView.jsx'
import { refSimulationHref } from './refRoutes.js'
import {
  IconArrowRight,
  IconCheck,
  IconLightbulb,
  IconPause,
  IconVolume2,
} from './RefIcons.jsx'

const GUIDED_SKILLS = [
  { id: 'listening', label: 'Listening · 40 Qs' },
  { id: 'reading', label: 'Reading · 40 Qs' },
  { id: 'writing', label: 'Writing · 2 Tasks' },
  { id: 'speaking', label: 'Speaking · 3 Parts' },
]

function proofRange(q) {
  if (!q || q.proof == null) return [0, 0]
  return Array.isArray(q.proof) ? q.proof : [q.proof, q.proof]
}

function GuidedListeningSection({ responses, onNextSkill }) {
  const [partIdx, setPartIdx] = useState(0)
  const paper = REF_LISTENING_PAPERS[partIdx]
  const clip = useRefAudioClip(paper.audio)
  const [focusedQ, setFocusedQ] = useState(paper.start)
  const [revealed, setRevealed] = useState({})

  useEffect(() => {
    setFocusedQ(paper.start)
  }, [partIdx, paper.start])

  const activeQ = paper.items.find((q) => q.n === focusedQ) || paper.items[0]
  const [fromLine, toLine] = proofRange(activeQ)
  const isRevealed = Boolean(revealed[activeQ.n])
  const given = responses.values[activeQ.n]
  const isRight = isUnifiedAnswerCorrect(activeQ, given)
  const lines = REF_TRANSCRIPT_LINES[paper.audio] || []
  const proofQuote = lines
    .slice(fromLine, toLine + 1)
    .map((l) => l[1])
    .join(' ')
  const clipStart = clip.track.lines?.[fromLine]?.start ?? 0

  return (
    <div className="set-page">
      <nav className="chapter-tabs" aria-label="Listening parts">
        {REF_LISTENING_PAPERS.map((p, idx) => (
          <button
            key={p.title}
            type="button"
            aria-current={idx === partIdx ? 'step' : undefined}
            onClick={() => {
              clip.stop()
              setPartIdx(idx)
            }}
          >
            Part {idx + 1}
          </button>
        ))}
      </nav>

      <header>
        <div>
          <p>
            Part {partIdx + 1} of 4 · Questions {paper.start}-{paper.items[paper.items.length - 1].n}
          </p>
          <h2>{paper.title}</h2>
        </div>
      </header>

      <RefAudioBar clip={clip} />

      <div className="guided-coach-bar" style={{ marginTop: 18 }}>
        <div className="guided-coach-body">
          <strong>
            <IconLightbulb size={16} style={{ color: 'var(--blue)' }} />
            Question {activeQ.n} · Guided pause
          </strong>
          {isRevealed ? (
            <>
              <p>
                <b>Answer: {primaryRefAnswer(activeQ)}</b>
                {given?.trim() ? (isRight ? ' (Your answer matches)' : ` (You entered: ${given})`) : ''}
                {activeQ.reason ? ` - ${activeQ.reason}` : ''}
              </p>
              {proofQuote && (
                <p style={{ marginTop: 6, fontStyle: 'italic', color: 'var(--ink)' }}>
                  "{proofQuote}"
                </p>
              )}
            </>
          ) : (
            <p>
              {activeQ.reason
                ? 'Listen closely to this exchange before checking. Watch for a speaker changing or correcting an earlier detail.'
                : 'Scan the wording around the gap first, predict the type of word or number needed, then listen for the exact confirmation.'}
            </p>
          )}
        </div>
        <div className="guided-coach-actions">
          <button
            type="button"
            className="secondary"
            onClick={() => (clip.playing ? clip.stop() : clip.segment(fromLine, toLine))}
          >
            {clip.playing ? <IconPause size={15} /> : <IconVolume2 size={15} />}
            {clip.playing ? 'Pause' : `Hear Q${activeQ.n} · ${formatRefTime(clipStart)}`}
          </button>
          <button
            type="button"
            className="text-link"
            onClick={() => setRevealed((prev) => ({ ...prev, [activeQ.n]: !prev[activeQ.n] }))}
          >
            {isRevealed ? 'Hide answer' : 'Check Q' + activeQ.n}
          </button>
        </div>
      </div>

      <RefPaperForm
        key={paper.start}
        paper={paper}
        responses={responses}
        focusOverride={focusedQ}
        onFocusChange={setFocusedQ}
      />

      <div className="mock-actions">
        {partIdx < REF_LISTENING_PAPERS.length - 1 ? (
          <button
            type="button"
            className="primary"
            onClick={() => {
              clip.stop()
              setPartIdx(partIdx + 1)
            }}
          >
            Next · Part {partIdx + 2} <IconArrowRight size={16} />
          </button>
        ) : (
          <button
            type="button"
            className="primary"
            onClick={() => {
              clip.stop()
              onNextSkill()
            }}
          >
            Continue to Reading (40 Qs) <IconArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  )
}

function GuidedReadingSection({ isGt, responses, onNextSkill }) {
  const papers = useMemo(() => getRefPapers('reading', isGt), [isGt])
  const [passIdx, setPassIdx] = useState(0)
  const paper = papers[passIdx]
  const [focusedQ, setFocusedQ] = useState(paper.start)
  const [spotlight, setSpotlight] = useState(false)
  const [revealed, setRevealed] = useState({})

  useEffect(() => {
    setFocusedQ(paper.start)
    setSpotlight(false)
  }, [passIdx, paper.start, isGt])

  const activeQ = paper.items.find((q) => q.n === focusedQ) || paper.items[0]
  const isRevealed = Boolean(revealed[activeQ.n])
  const given = responses.values[activeQ.n]
  const isRight = isUnifiedAnswerCorrect(activeQ, given)
  const unitLabel = isGt ? 'Section' : 'Passage'

  return (
    <div className="set-page">
      <nav className="chapter-tabs" aria-label="Reading passages">
        {papers.map((p, idx) => (
          <button
            key={p.title}
            type="button"
            aria-current={idx === passIdx ? 'step' : undefined}
            onClick={() => setPassIdx(idx)}
          >
            {unitLabel} {idx + 1}
          </button>
        ))}
      </nav>

      <header>
        <div>
          <p>
            {unitLabel} {passIdx + 1} of 3 · Questions {paper.start}-
            {paper.items[paper.items.length - 1].n}
          </p>
          <h2>{paper.title}</h2>
        </div>
      </header>

      <div className="guided-coach-bar">
        <div className="guided-coach-body">
          <strong>
            <IconLightbulb size={16} style={{ color: 'var(--blue)' }} />
            Question {activeQ.n} · Guided reading note
          </strong>
          {isRevealed ? (
            <p>
              <b>Answer: {primaryRefAnswer(activeQ)}</b>
              {given?.trim() ? (isRight ? ' (Correct)' : ` (You entered: ${given})`) : ''}
              {activeQ.reason ? ` - ${activeQ.reason}` : ''}
              {!activeQ.proof && !activeQ.reason
                ? ' - The passage leaves this specific detail unstated, so the answer is Not Given.'
                : ''}
            </p>
          ) : (
            <p>
              Locate the matching idea in the full passage on the left first. Compare exact
              qualifiers (all, only, most, before/after) before committing your answer.
            </p>
          )}
        </div>
        <div className="guided-coach-actions">
          {activeQ.proof && (
            <button
              type="button"
              className="secondary"
              aria-pressed={spotlight}
              onClick={() => setSpotlight((v) => !v)}
            >
              {spotlight ? 'Hide passage spotlight' : 'Spotlight evidence'}
            </button>
          )}
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setRevealed((prev) => ({ ...prev, [activeQ.n]: !prev[activeQ.n] }))
              if (!revealed[activeQ.n] && activeQ.proof) setSpotlight(true)
            }}
          >
            {isRevealed ? 'Hide answer' : 'Check Q' + activeQ.n}
          </button>
        </div>
      </div>

      <RefPaperForm
        key={`${isGt}-${paper.start}`}
        paper={paper}
        responses={responses}
        focusOverride={focusedQ}
        onFocusChange={(n) => {
          setFocusedQ(n)
          setSpotlight(false)
        }}
        highlightProof={spotlight ? activeQ.proof : null}
      />

      <div className="mock-actions">
        {passIdx < papers.length - 1 ? (
          <button
            type="button"
            className="primary"
            onClick={() => setPassIdx(passIdx + 1)}
          >
            Next · {unitLabel} {passIdx + 2} <IconArrowRight size={16} />
          </button>
        ) : (
          <button type="button" className="primary" onClick={onNextSkill}>
            Continue to Writing (2 Tasks) <IconArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  )
}

function GuidedWritingSection({ isGt, onNextSkill }) {
  const [taskIdx, setTaskIdx] = useState(0)
  const [drafts, setDrafts] = useState(['', ''])
  const [showModel, setShowModel] = useState(false)
  const { BM } = REF_WRITING_DATA

  const targetWords = taskIdx === 0 ? 150 : 250
  const text = drafts[taskIdx]
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const guideSpec = taskIdx === 1 ? BM.essay : isGt ? BM.letter : BM.report

  return (
    <div>
      <nav className="chapter-tabs" aria-label="Writing tasks">
        <button
          type="button"
          aria-current={taskIdx === 0 ? 'step' : undefined}
          onClick={() => {
            setTaskIdx(0)
            setShowModel(false)
          }}
        >
          Task 1 (150+ words)
        </button>
        <button
          type="button"
          aria-current={taskIdx === 1 ? 'step' : undefined}
          onClick={() => {
            setTaskIdx(1)
            setShowModel(false)
          }}
        >
          Task 2 (250+ words)
        </button>
      </nav>

      <div className="guided-coach-bar">
        <div className="guided-coach-body">
          <strong>
            <IconLightbulb size={16} style={{ color: 'var(--blue)' }} />
            Task {taskIdx + 1} · Guided pacing ({taskIdx === 0 ? '20 minutes' : '40 minutes'})
          </strong>
          <p>
            {taskIdx === 0
              ? isGt
                ? 'Choose one consistent tone (formal or informal), open with your purpose in sentence one, and give every bullet point its own short paragraph.'
                : 'Spend 3 minutes spotting the main trend before writing. Open with a paraphrase + clear overview (no raw numbers yet), then group comparisons cleanly.'
              : 'Task 2 carries twice the weight of Task 1. State a clear position in your introduction, develop two focused body paragraphs with concrete examples, and leave 3 minutes to check grammar.'}
          </p>
        </div>
        <div className="guided-coach-actions">
          <button
            type="button"
            className="secondary"
            onClick={() => setShowModel((v) => !v)}
          >
            {showModel ? 'Hide annotated guide' : 'Show annotated guide'}
          </button>
        </div>
      </div>

      <div className="spread exam-write">
        <article className="writing-exam-prompt">
          <h2>Writing Task {taskIdx + 1}</h2>
          <p>You should spend about {taskIdx ? 40 : 20} minutes on this task.</p>
          {taskIdx === 1 ? (
            <>
              <blockquote>{BM.essay.prompt}</blockquote>
              <p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p>
            </>
          ) : isGt ? (
            <>
              <blockquote>{BM.letter.prompt}</blockquote>
              <ul>
                {BM.letter.tasks.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p>{BM.report.prompt}</p>
              <RefLineChart practice step={0} />
            </>
          )}
          <strong>Write at least {targetWords} words.</strong>
        </article>

        <div>
          <textarea
            value={text}
            onChange={(e) =>
              setDrafts((prev) => prev.map((v, i) => (i === taskIdx ? e.target.value : v)))
            }
            spellCheck={false}
            aria-label={`Guided Writing Task ${taskIdx + 1}`}
            placeholder="Write your full response here..."
          />
          <p>
            {words} {words === 1 ? 'word' : 'words'}{' '}
            {words >= targetWords && <IconCheck size={15} style={{ verticalAlign: '-2px', color: 'var(--green)' }} />}
          </p>

          {showModel && (
            <div className="writing-review">
              <h3>Step-by-step checklist</h3>
              {guideSpec.checks.map((c) => (
                <label key={c}>
                  <input type="checkbox" />
                  {c}
                </label>
              ))}
              <aside className="note">
                <strong>Annotated excerpt</strong>
                <p>{guideSpec.excerpt}</p>
              </aside>
            </div>
          )}
        </div>
      </div>

      <div className="mock-actions">
        {taskIdx === 0 ? (
          <button
            type="button"
            className="primary"
            onClick={() => {
              setTaskIdx(1)
              setShowModel(false)
            }}
          >
            Continue to Task 2 <IconArrowRight size={16} />
          </button>
        ) : (
          <button type="button" className="primary" onClick={onNextSkill}>
            Continue to Speaking (3 Parts) <IconArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  )
}

function GuidedSpeakingSection({ track }) {
  const [part, setPart] = useState(1)
  const [practiceSeat, setPracticeSeat] = useState(false)

  const partNotes = {
    1: 'Part 1 (4-5 min): Answer directly in sentence one, then add one concrete detail or habit so your reply feels natural without sounding rehearsed.',
    2: 'Part 2 (1 min prep + 1-2 min long turn): Use your preparation minute to jot 4-6 short keywords in story order, then speak steadily through the beginning, middle, and present habit.',
    3: 'Part 3 (4-5 min discussion): Step back from personal stories. State a reasoned position, back it up with a concrete example, and acknowledge a limitation.',
  }

  return (
    <div>
      <nav className="chapter-tabs" aria-label="Speaking parts">
        {[1, 2, 3].map((p) => (
          <button
            key={p}
            type="button"
            aria-current={part === p ? 'step' : undefined}
            onClick={() => setPart(p)}
          >
            Part {p}
          </button>
        ))}
      </nav>

      <div className="guided-coach-bar">
        <div className="guided-coach-body">
          <strong>
            <IconLightbulb size={16} style={{ color: 'var(--blue)' }} />
            Speaking Part {part} · Guided interview
          </strong>
          <p>{partNotes[part]}</p>
        </div>
        <div className="guided-coach-actions">
          <button
            type="button"
            className="secondary"
            onClick={() => setPracticeSeat((v) => !v)}
          >
            {practiceSeat ? 'Watch annotated interview' : "Try candidate's seat"}
          </button>
        </div>
      </div>

      <RefSpeakingView key={`${part}-${practiceSeat}`} part={part} practice={practiceSeat} />

      <div className="mock-actions">
        {part < 3 ? (
          <button type="button" className="primary" onClick={() => setPart(part + 1)}>
            Next · Speaking Part {part + 1} <IconArrowRight size={16} />
          </button>
        ) : (
          <a className="primary" href={refSimulationHref(track)}>
            Start Simulated Test 1 <IconArrowRight size={16} />
          </a>
        )}
      </div>
    </div>
  )
}

export function RefGuidedWalkthrough({ track }) {
  const isGt = track === 'gt'
  const [skillIdx, setSkillIdx] = useState(0)
  const listeningRes = useRefPaperResponses()
  const readingRes = useRefPaperResponses()

  return (
    <section className="tour" style={{ maxWidth: 1080 }} aria-label="Annotated Guided Tests">
      <h1>Guided test</h1>
      <p style={{ color: 'var(--muted)', marginTop: 8 }}>
        A complete {isGt ? 'General Training' : 'Academic'} exam across all four skills with live
        pauses, evidence spotlights and inline guidance.
      </p>

      <nav className="chapter-tabs" aria-label="Guided test skills">
        {GUIDED_SKILLS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            aria-current={skillIdx === idx ? 'step' : undefined}
            onClick={() => setSkillIdx(idx)}
          >
            {s.label}
          </button>
        ))}
      </nav>

      {skillIdx === 0 && (
        <GuidedListeningSection
          responses={listeningRes}
          onNextSkill={() => setSkillIdx(1)}
        />
      )}
      {skillIdx === 1 && (
        <GuidedReadingSection
          isGt={isGt}
          responses={readingRes}
          onNextSkill={() => setSkillIdx(2)}
        />
      )}
      {skillIdx === 2 && (
        <GuidedWritingSection isGt={isGt} onNextSkill={() => setSkillIdx(3)} />
      )}
      {skillIdx === 3 && <GuidedSpeakingSection track={track} />}
    </section>
  )
}
