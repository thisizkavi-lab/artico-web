import { useState } from 'react'
import { guidedSets, skillInfo, taskById, writingMock, writingMockGt } from '../ieltsContent'
import { ieltsPath } from '../ieltsNavigation'
import { hasSeenTask } from '../ieltsState'
import CdiExamSimulator from '../ielts-sim/CdiExamSimulator'
import {
  VG_LISTENING,
  VG_READING,
  VG_SPEAKING,
  VG_WRITING,
} from './ieltsVisualGuideData'
import { ChevronRightIcon, SkillActivitySwitch } from './IeltsVisualActivities'

const FOUR_SKILLS = ['Listening', 'Reading', 'Writing', 'Speaking']

function getPreviewItem(stageIndex, track) {
  const isGt = track === 'gt'
  if (stageIndex === 0) return { skill: 'listening', item: VG_LISTENING[8] }
  if (stageIndex === 1) return { skill: 'reading', item: VG_READING[isGt ? 10 : 7] }
  if (stageIndex === 2) return { skill: 'writing', item: VG_WRITING[isGt ? 2 : 0] }
  return { skill: 'speaking', item: VG_SPEAKING[0] }
}

function FourSkillWalkthrough({ kind = 'Guided', track = 'academic', onExit }) {
  const [stageIdx, setStageIdx] = useState(0)
  const [inReview, setInReview] = useState(false)
  const [results, setResults] = useState([{}, {}, {}, {}])

  const isSimulated = kind === 'Simulated'
  const current = getPreviewItem(stageIdx, track)
  const savedForStage = results[stageIdx] || {}

  const handleStateChange = (patch) => {
    if (inReview) return
    setResults((prev) => {
      const next = [...prev]
      next[stageIdx] = { ...next[stageIdx], ...patch }
      return next
    })
  }

  const handleNext = () => {
    if (stageIdx < 3) {
      setStageIdx((s) => s + 1)
    } else {
      setInReview(true)
      setStageIdx(0)
    }
  }

  return (
    <div
      className={`ivg-navwrap ivg-navwrap-wide ${isSimulated && !inReview ? 'ivg-sim-mode' : ''}`.trim()}
    >
      <button type="button" className="ivg-backlink" onClick={onExit}>
        ← {kind} Tests
      </button>

      <div className="ivg-examstrip">
        <span>
          <strong>Format Walkthrough</strong> · {kind} {inReview ? 'Review' : 'Attempt'} (
          {track === 'gt' ? 'General Training' : 'Academic'})
        </span>
        <span className="ivg-caption">
          {inReview ? 'Review' : `${stageIdx + 1} / 4`} · {FOUR_SKILLS[stageIdx]}
        </span>
      </div>

      <div className="ivg-toggle" style={{ maxWidth: 520, margin: '0 0 22px' }}>
        {FOUR_SKILLS.map((label, idx) => (
          <button
            key={label}
            type="button"
            disabled={!inReview}
            className={idx === stageIdx ? 'on' : ''}
            onClick={() => inReview && setStageIdx(idx)}
          >
            {label}
          </button>
        ))}
      </div>

      <h1 style={{ textAlign: 'left', fontSize: 29, marginBottom: 14 }}>{FOUR_SKILLS[stageIdx]}</h1>

      {inReview ? (
        <div className="ivg-feedback" style={{ marginBottom: 16 }}>
          <strong>Post-test review</strong>
          <span>Review evidence and compare your response. No official band estimate is produced.</span>
        </div>
      ) : kind === 'Guided' ? (
        <div className="ivg-feedback is-info" style={{ marginBottom: 16 }}>
          <strong>Guided attempt</strong>
          <span>Try the question, then inspect the explanation if needed before moving on.</span>
        </div>
      ) : (
        <p className="ivg-caption" style={{ marginBottom: 16 }}>
          Independent attempt. Explanations remain hidden until you finish all four stages.
        </p>
      )}

      <SkillActivitySwitch
        key={`${kind}-${track}-${stageIdx}-${inReview ? 'review' : 'live'}`}
        skill={current.skill}
        item={current.item}
        mode={kind === 'Guided' && !inReview ? 'study' : 'practice'}
        simMode={isSimulated && !inReview}
        initialState={
          inReview
            ? { ...savedForStage, revealed: true }
            : savedForStage
        }
        onStateChange={handleStateChange}
      />

      <div className="ivg-detail-nav">
        {inReview ? (
          <button type="button" className="ivg-secondary" onClick={onExit}>
            Back to {kind} Tests
          </button>
        ) : (
          <>
            <span className="ivg-caption">
              {isSimulated
                ? 'Four-stage format walkthrough · Use full 40-question forms below for timed sitting'
                : 'Guided walkthrough · One representative task per skill'}
            </span>
            <button type="button" className="ivg-btn" onClick={handleNext}>
              {stageIdx === 3 ? 'Finish walkthrough →' : 'Next skill →'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export function MockHomeView() {
  return (
    <div className="ivg-navwrap">
      <a className="ivg-backlink" href={`#${ieltsPath('home', 'study')}`}>
        ← IELTS
      </a>

      <h1 aria-label="Mock tests">Mock Tests</h1>

      <div className="ivg-tilegrid">
        <a className="ivg-navtile" href={`#${ieltsPath('guided', 'study')}`}>
          <span className="ivg-glyph">01</span>
          <span className="ivg-grow">
            <strong>Guided Tests</strong>
            <span className="ivg-caption" style={{ display: 'block' }}>
              Complete tests with optional explanations
            </span>
          </span>
          <ChevronRightIcon size={18} />
        </a>

        <a className="ivg-navtile" href={`#${ieltsPath('simulation', 'practice')}`}>
          <span className="ivg-glyph">02</span>
          <span className="ivg-grow">
            <strong>Simulated Tests</strong>
            <span className="ivg-caption" style={{ display: 'block' }}>
              Independent examination conditions
            </span>
          </span>
          <ChevronRightIcon size={18} />
        </a>

        <a className="ivg-navtile ivg-wide" href={`#${ieltsPath('mocks', 'practice')}`}>
          <span className="ivg-glyph">03</span>
          <span className="ivg-grow">
            <strong>Individual Skill Mocks</strong>
            <span className="ivg-caption" style={{ display: 'block' }}>
              Standalone 40-question Listening or Reading, 60-minute Writing, or 3-part Speaking
            </span>
          </span>
          <ChevronRightIcon size={18} />
        </a>
      </div>
    </div>
  )
}

export function GuidedTestsView({ store }) {
  const [track, setTrack] = useState('academic')
  const [walkthroughOpen, setWalkthroughOpen] = useState(false)

  if (walkthroughOpen) {
    return (
      <FourSkillWalkthrough
        kind="Guided"
        track={track}
        onExit={() => setWalkthroughOpen(false)}
      />
    )
  }

  return (
    <div className="ivg-navwrap">
      <a className="ivg-backlink" href={`#${ieltsPath('mock', 'practice')}`}>
        ← Mock Tests
      </a>

      <h1 aria-label="Guided test">Guided Tests</h1>

      <div className="ivg-track-inline">
        <select
          className="ivg-track-select"
          aria-label="Test type"
          value={track}
          onChange={(e) => setTrack(e.target.value)}
        >
          <option value="academic">Academic</option>
          <option value="gt">General Training</option>
        </select>
      </div>

      <div className="ivg-partlist" style={{ marginBottom: 28 }}>
        <button
          type="button"
          className="ivg-navtile"
          onClick={() => setWalkthroughOpen(true)}
        >
          <span className="ivg-glyph">00</span>
          <span className="ivg-grow">
            <strong>4-Skill Guided Walkthrough</strong>
            <span className="ivg-caption" style={{ display: 'block' }}>
              Listening · Reading · Writing · Speaking · Quick four-stage rehearsal with explanations
            </span>
          </span>
          <ChevronRightIcon size={18} />
        </button>
      </div>

      {guidedSets.map((set) => {
        const tasks = set.taskIds
          .map((id) => taskById[id])
          .filter(Boolean)
          .filter((t) => {
            if (!t.track || t.track === 'shared') return true
            return track === 'gt' ? t.track === 'gt' : t.track !== 'gt'
          })
        const shownTasks = tasks.length > 0 ? tasks : set.taskIds.map((id) => taskById[id]).filter(Boolean)

        return (
          <section key={set.id} className="ivg-paper">
            <div className="ivg-meta" style={{ marginBottom: 6 }}>
              <span>Set 0{set.id}</span>
              <span>{set.tierLabel}</span>
            </div>
            <h2 style={{ fontSize: 18, margin: '0 0 6px' }}>{set.title}</h2>
            <p className="ivg-caption" style={{ margin: '0 0 12px' }}>
              {set.summary}
            </p>
            <div className="ivg-lessonindex">
              {shownTasks.map((task, idx) => {
                const seen = hasSeenTask(store.state, task)
                return (
                  <a
                    key={task.id}
                    className="ivg-lessonrow"
                    href={`#${ieltsPath('guided', set.tier === 'transfer' ? 'practice' : 'study', task.id)}`}
                  >
                    <span className="ivg-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="ivg-grow">
                      <strong>
                        {skillInfo[task.skill].title} · {task.title.replace(/^\[GT\]\s*/, '')}
                      </strong>
                      <span className="ivg-caption" style={{ display: 'block' }}>
                        {task.minutes} min · {task.label}
                      </span>
                    </span>
                    <span className="ivg-badge-pill">{seen ? 'Seen' : 'Unseen'}</span>
                    <ChevronRightIcon size={16} />
                  </a>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export function SimulatedTestsView() {
  const [simStage, setSimStage] = useState('briefing')
  const [walkthroughOpen, setWalkthroughOpen] = useState(false)
  const [track, setTrack] = useState('academic')

  if (walkthroughOpen) {
    return (
      <FourSkillWalkthrough
        kind="Simulated"
        track={track}
        onExit={() => setWalkthroughOpen(false)}
      />
    )
  }

  return (
    <div className="ivg-navwrap ivg-navwrap-wide">
      {simStage === 'briefing' && (
        <>
          <a className="ivg-backlink" href={`#${ieltsPath('mock', 'practice')}`}>
            ← Mock Tests
          </a>
          <h1 aria-label="Simulated test">Simulated Tests</h1>

          <div className="ivg-track-inline">
            <select
              className="ivg-track-select"
              aria-label="Test type"
              value={track}
              onChange={(e) => setTrack(e.target.value)}
            >
              <option value="academic">Academic</option>
              <option value="gt">General Training</option>
            </select>
          </div>

          <div className="ivg-partlist" style={{ marginBottom: 24 }}>
            <button
              type="button"
              className="ivg-navtile"
              onClick={() => setWalkthroughOpen(true)}
            >
              <span className="ivg-glyph">00</span>
              <span className="ivg-grow">
                <strong>4-Skill Exam Format Preview</strong>
                <span className="ivg-caption" style={{ display: 'block' }}>
                  Quick unassisted 4-stage preview before starting a full 40-question sitting
                </span>
              </span>
              <ChevronRightIcon size={18} />
            </button>
          </div>
        </>
      )}

      <div className="ivg-paper">
        <CdiExamSimulator
          key={track}
          initialForm={track === 'gt' ? 'gt' : 'academic'}
          initialScope="full"
          onStageChange={setSimStage}
        />
      </div>
    </div>
  )
}

export function IndividualSkillMocksView({ store }) {
  const [track, setTrack] = useState('academic')
  const [launchSim, setLaunchSim] = useState(null)

  if (launchSim) {
    return (
      <div className="ivg-navwrap ivg-navwrap-wide">
        <button
          type="button"
          className="ivg-backlink"
          onClick={() => setLaunchSim(null)}
        >
          ← Individual Skill Mocks
        </button>
        <div className="ivg-paper">
          <CdiExamSimulator
            initialForm={launchSim.form}
            initialScope={launchSim.scope}
            onExit={() => setLaunchSim(null)}
          />
        </div>
      </div>
    )
  }

  const writingTask = track === 'gt' ? writingMockGt : writingMock
  const writingSeen = hasSeenTask(store.state, writingTask)

  return (
    <div className="ivg-navwrap">
      <a className="ivg-backlink" href={`#${ieltsPath('mock', 'practice')}`}>
        ← Mock Tests
      </a>

      <h1>Individual Skill Mocks</h1>

      <div className="ivg-track-inline">
        <select
          className="ivg-track-select"
          aria-label="Test type"
          value={track}
          onChange={(e) => setTrack(e.target.value)}
        >
          <option value="academic">Academic</option>
          <option value="gt">General Training</option>
        </select>
      </div>

      <div className="ivg-partlist">
        <button
          type="button"
          className="ivg-navtile"
          onClick={() => setLaunchSim({ form: track === 'gt' ? 'gt' : 'academic', scope: 'listening' })}
        >
          <span className="ivg-glyph">01</span>
          <span className="ivg-grow">
            <strong>Listening · 40-Question Mock</strong>
            <span className="ivg-caption" style={{ display: 'block' }}>
              4 parts · 40 questions · single-play lock + 2-minute review
            </span>
          </span>
          <ChevronRightIcon size={18} />
        </button>

        <button
          type="button"
          className="ivg-navtile"
          onClick={() => setLaunchSim({ form: track === 'gt' ? 'gt' : 'academic', scope: 'reading' })}
        >
          <span className="ivg-glyph">02</span>
          <span className="ivg-grow">
            <strong>
              Reading · 40-Question {track === 'gt' ? 'General Training' : 'Academic'} Mock
            </strong>
            <span className="ivg-caption" style={{ display: 'block' }}>
              3 {track === 'gt' ? 'sections' : 'passages'} · 40 questions · 60-minute clock
            </span>
          </span>
          <ChevronRightIcon size={18} />
        </button>

        <a
          className="ivg-navtile"
          href={`#${ieltsPath('mocks', 'practice', writingTask.id)}`}
        >
          <span className="ivg-glyph">03</span>
          <span className="ivg-grow">
            <strong>
              Writing · 60-Minute {track === 'gt' ? 'General Training' : 'Academic'} Rehearsal
            </strong>
            <span className="ivg-caption" style={{ display: 'block' }}>
              Task 1 + Task 2 · shared 60-minute clock · spellcheck disabled
              {writingSeen ? ' · Seen' : ''}
            </span>
          </span>
          <ChevronRightIcon size={18} />
        </a>

        <button
          type="button"
          className="ivg-navtile"
          onClick={() => setLaunchSim({ form: track === 'gt' ? 'gt' : 'academic', scope: 'speaking' })}
        >
          <span className="ivg-glyph">04</span>
          <span className="ivg-grow">
            <strong>Speaking · 3-Part Interview Rehearsal</strong>
            <span className="ivg-caption" style={{ display: 'block' }}>
              Part 1, Part 2 (1-min prep + 2-min turn), and Part 3 · examiner pacing
            </span>
          </span>
          <ChevronRightIcon size={18} />
        </button>
      </div>
    </div>
  )
}
