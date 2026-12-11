import { useState } from 'react'
import { ieltsPath, ieltsStudyPath } from '../ieltsNavigation'
import './ielts-overview-guide.css'

export const OVERVIEW_LESSONS = [
  { id: 'lesson-01', num: '01', group: 'START HERE', title: 'Your route through IELTS' },
  { id: 'lesson-02', num: '02', group: 'THE EXAMINATION', title: 'What is IELTS?' },
  { id: 'lesson-03', num: '03', group: 'THE EXAMINATION', title: 'Choose the right test' },
  { id: 'lesson-04', num: '04', group: 'THE EXAMINATION', title: 'One test, four skills' },
  { id: 'lesson-05', num: '05', group: 'THE EXAMINATION', title: 'How you take the test' },
  { id: 'lesson-06', num: '06', group: 'SCORES', title: 'What is a band score?' },
  { id: 'lesson-07', num: '07', group: 'SCORES', title: 'How the overall score works' },
  { id: 'lesson-08', num: '08', group: 'SCORES', title: 'Raw marks and bands' },
  { id: 'lesson-09', num: '09', group: 'SCORES', title: 'How examiners assess you' },
  { id: 'lesson-10', num: '10', group: 'PREPARATION', title: 'Rules, methods and myths' },
  { id: 'lesson-11', num: '11', group: 'PREPARATION', title: 'The preparation cycle' },
  { id: 'lesson-12', num: '12', group: 'PREPARATION', title: 'Diagnose before you practise' },
  { id: 'lesson-13', num: '13', group: 'PREPARATION', title: 'Build vocabulary you can use' },
  { id: 'lesson-14', num: '14', group: 'PREPARATION', title: 'Clarity before complexity' },
  { id: 'lesson-15', num: '15', group: 'PREPARATION', title: 'Make a realistic study plan' },
  { id: 'lesson-16', num: '16', group: 'TEST DAY & RESULTS', title: 'Book the right test' },
  { id: 'lesson-17', num: '17', group: 'TEST DAY & RESULTS', title: 'What happens on the day' },
  { id: 'lesson-18', num: '18', group: 'TEST DAY & RESULTS', title: 'After the examination' },
  { id: 'lesson-19', num: '19', group: 'TEST DAY & RESULTS', title: 'Your personal IELTS plan' },
]

const SIDEBAR_GROUPS = [
  'START HERE',
  'THE EXAMINATION',
  'SCORES',
  'PREPARATION',
  'TEST DAY & RESULTS',
]

const BAND_SCALE = [
  { band: '9', label: 'Expert', pct: 100, strong: true },
  { band: '8', label: 'Very good', pct: 89, strong: true },
  { band: '7', label: 'Good', pct: 78, strong: true },
  { band: '6', label: 'Competent', pct: 66, strong: false },
  { band: '5', label: 'Modest', pct: 55, strong: false },
  { band: '4', label: 'Limited', pct: 44, strong: false },
  { band: '3', label: 'Extremely limited', pct: 33, strong: false },
  { band: '2', label: 'Intermittent', pct: 22, strong: false },
  { band: '1', label: 'Non-user', pct: 12, strong: false },
  { band: '0', label: 'Did not attempt', pct: 0, strong: false },
]

const BAND_OPTIONS = [
  '4.0', '4.5', '5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0',
]

function roundIeltsBand(avg) {
  return (Math.round(avg * 2) / 2).toFixed(1)
}

function formatAverage(avg) {
  const fixed = avg.toFixed(3)
  return fixed.replace(/\.?0+$/, '') || '0'
}

function Lesson07OverallScore() {
  const [scores, setScores] = useState({
    listening: 7.5,
    reading: 7.0,
    writing: 6.0,
    speaking: 6.5,
  })

  const sum = scores.listening + scores.reading + scores.writing + scores.speaking
  const avg = sum / 4
  const overall = roundIeltsBand(avg)

  const fields = [
    { key: 'listening', label: 'Listening' },
    { key: 'reading', label: 'Reading' },
    { key: 'writing', label: 'Writing' },
    { key: 'speaking', label: 'Speaking' },
  ]

  return (
    <>
      <header className="iog-head">
        <span className="iog-lesson-kicker">7</span>
        <h1>How the overall score works</h1>
        <p className="iog-subtitle">
          The four section scores have equal weight in the overall band.
        </p>
      </header>

      <div className="iog-score-cards">
        {fields.map((f) => (
          <label key={f.key} className="iog-score-card">
            <span className="iog-score-label">{f.label}</span>
            <span className="iog-score-row" aria-hidden="true">
              <strong className="iog-score-value">{scores[f.key].toFixed(1)}</strong>
              <svg className="iog-score-chevron" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
            <select
              className="iog-score-select-native"
              aria-label={`${f.label} band score`}
              value={scores[f.key].toFixed(1)}
              onChange={(e) =>
                setScores((prev) => ({ ...prev, [f.key]: Number(e.target.value) }))
              }
            >
              {BAND_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <div className="iog-formula-bar" role="status">
        <span className="iog-formula-eq">
          ({scores.listening.toFixed(1)} + {scores.reading.toFixed(1)} + {scores.writing.toFixed(1)} + {scores.speaking.toFixed(1)}) ÷ 4 = {formatAverage(avg)}
        </span>
        <strong className="iog-formula-result">Overall {overall}</strong>
      </div>

      <p className="iog-prose">
        Round to the nearest whole or half band: <strong>.25 rounds to .5</strong> and{' '}
        <strong>.75 rounds to the next whole number</strong>.
      </p>

      <div className="iog-table-wrap">
        <table className="iog-table">
          <thead>
            <tr>
              <th>Average</th>
              <th>Overall</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>6.125</strong></td><td>6.0</td></tr>
            <tr><td><strong>6.25</strong></td><td>6.5</td></tr>
            <tr><td><strong>6.625</strong></td><td>6.5</td></tr>
            <tr><td><strong>6.75</strong></td><td>7.0</td></tr>
          </tbody>
        </table>
      </div>

      <p className="iog-prose">
        <strong>Example:</strong> If the requirement is overall 7.0 with each skill at least 6.5, this result does not qualify: Writing is 6.0.
      </p>
    </>
  )
}

function Lesson19PersonalPlan({ store }) {
  const notes = store?.state?.notes || {}
  const updateField = (key, value) => {
    if (!store?.change) return
    store.change((prev) => ({
      ...prev,
      notes: { ...prev.notes, [key]: value },
    }))
  }

  const skills = ['Listening', 'Reading', 'Writing', 'Speaking', 'Overall']

  return (
    <>
      <header className="iog-head">
        <span className="iog-lesson-kicker">19</span>
        <h1>Your personal IELTS plan</h1>
        <p className="iog-subtitle">
          Complete your own plan before moving into the four skill courses.
        </p>
      </header>

      <div className="iog-plan-grid">
        <label className="iog-plan-field">
          <span>Purpose</span>
          <input
            type="text"
            value={notes['overview-plan-purpose'] ?? ''}
            placeholder="e.g. University admission"
            onChange={(e) => updateField('overview-plan-purpose', e.target.value)}
          />
        </label>
        <label className="iog-plan-field">
          <span>Receiving organization</span>
          <input
            type="text"
            value={notes['overview-plan-org'] ?? ''}
            placeholder="Institution name"
            onChange={(e) => updateField('overview-plan-org', e.target.value)}
          />
        </label>
        <label className="iog-plan-field">
          <span>Test type and mode</span>
          <input
            type="text"
            value={notes['overview-plan-mode'] ?? ''}
            placeholder="Academic / General Training"
            onChange={(e) => updateField('overview-plan-mode', e.target.value)}
          />
        </label>
        <label className="iog-plan-field">
          <span>Deadline / test date</span>
          <input
            type="text"
            value={notes['overview-plan-deadline'] ?? ''}
            placeholder="YYYY-MM-DD"
            onChange={(e) => updateField('overview-plan-deadline', e.target.value)}
          />
        </label>
      </div>

      <div className="iog-table-wrap">
        <table className="iog-table iog-plan-table">
          <thead>
            <tr>
              <th>Skill</th>
              <th>Current</th>
              <th>Required</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill) => {
              const slug = skill.toLowerCase()
              return (
                <tr key={skill}>
                  <td><strong>{skill}</strong></td>
                  <td>
                    <input
                      type="text"
                      aria-label={`${skill} current band`}
                      placeholder="-"
                      value={notes[`overview-plan-${slug}-current`] ?? ''}
                      onChange={(e) => updateField(`overview-plan-${slug}-current`, e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      aria-label={`${skill} required band`}
                      placeholder="-"
                      value={notes[`overview-plan-${slug}-required`] ?? ''}
                      onChange={(e) => updateField(`overview-plan-${slug}-required`, e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      aria-label={`${skill} priority`}
                      placeholder="-"
                      value={notes[`overview-plan-${slug}-priority`] ?? ''}
                      onChange={(e) => updateField(`overview-plan-${slug}-priority`, e.target.value)}
                    />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="iog-prose">
        <strong>Before starting:</strong> verify your required test and scores, know the interface, combine study with practice and review, and seek reliable feedback.
      </p>
    </>
  )
}

function LessonContent({ lessonId, store }) {
  switch (lessonId) {
    case 'lesson-01':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">1</span>
            <h1>Your route through IELTS</h1>
            <p className="iog-subtitle">
              Start here before studying the four IELTS skills. This is the map of your preparation.
            </p>
          </header>

          <div className="iog-card-grid-2">
            <a className="iog-card iog-card-link" href={'#' + ieltsStudyPath('overview', 'lesson-02')}>
              <span className="iog-card-num">01</span>
              <h2>Understand the examination</h2>
              <p>Choose the right test and know what happens.</p>
            </a>
            <a className="iog-card iog-card-link" href={'#' + ieltsStudyPath('overview', 'lesson-06')}>
              <span className="iog-card-num">02</span>
              <h2>Understand the scores</h2>
              <p>Learn what the bands mean and how they are calculated.</p>
            </a>
            <a className="iog-card iog-card-link" href={'#' + ieltsStudyPath('overview', 'lesson-10')}>
              <span className="iog-card-num">03</span>
              <h2>Learn how to prepare</h2>
              <p>Find your weak points and develop a study routine.</p>
            </a>
            <a className="iog-card iog-card-link" href={'#' + ieltsStudyPath('overview', 'lesson-16')}>
              <span className="iog-card-num">04</span>
              <h2>Prepare for test day</h2>
              <p>Book, sit the test and use your result.</p>
            </a>
          </div>
        </>
      )

    case 'lesson-02':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">2</span>
            <h1>What is IELTS?</h1>
            <p className="iog-subtitle">
              IELTS stands for International English Language Testing System. It measures how well you can use English.
            </p>
          </header>

          <p className="iog-prose">
            Universities, employers, professional bodies and immigration authorities may use your IELTS result as evidence of English ability. It is not a degree or a pass/fail examination.
          </p>

          <div className="iog-card-grid-2">
            <div className="iog-card">
              <h2>Listening</h2>
              <p>Understand spoken information.</p>
            </div>
            <div className="iog-card">
              <h2>Reading</h2>
              <p>Understand written information.</p>
            </div>
            <div className="iog-card">
              <h2>Writing</h2>
              <p>Communicate ideas in writing.</p>
            </div>
            <div className="iog-card">
              <h2>Speaking</h2>
              <p>Communicate in conversation.</p>
            </div>
          </div>
        </>
      )

    case 'lesson-03':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">3</span>
            <h1>Choose the right test</h1>
            <p className="iog-subtitle">
              Choose the version accepted by the organization that needs your IELTS result.
            </p>
          </header>

          <div className="iog-card-grid-2">
            <div className="iog-card">
              <h2>Academic</h2>
              <p>Usually for university-level study or certain professional registrations.</p>
            </div>
            <div className="iog-card">
              <h2>General Training</h2>
              <p>Often for migration, work or training below degree level.</p>
            </div>
          </div>

          <div className="iog-table-wrap">
            <table className="iog-table">
              <thead>
                <tr>
                  <th>Skill</th>
                  <th>Academic</th>
                  <th>General Training</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Listening &amp; Speaking</strong></td><td>Same format</td><td>Same format</td></tr>
                <tr><td><strong>Reading</strong></td><td>Academic-style texts</td><td>Everyday and workplace texts</td></tr>
                <tr><td><strong>Writing Task 1</strong></td><td>Describe visual information</td><td>Write a letter</td></tr>
                <tr><td><strong>Writing Task 2</strong></td><td>Essay</td><td>Essay</td></tr>
              </tbody>
            </table>
          </div>

          <p className="iog-prose">
            <strong>Other versions:</strong> UKVI is required for certain UK visa routes. Life Skills tests speaking and listening only for specific immigration routes.
          </p>
        </>
      )

    case 'lesson-04':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">4</span>
            <h1>One test, four skills</h1>
            <p className="iog-subtitle">
              Academic and General Training have the same four-skill structure. The total published duration is about 2 hours 45 minutes.
            </p>
          </header>

          <div className="iog-table-wrap">
            <table className="iog-table">
              <thead>
                <tr>
                  <th>Section</th>
                  <th>Time</th>
                  <th>Format</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Listening</strong></td><td>~30 min</td><td>40 questions · 4 parts · audio played once</td></tr>
                <tr><td><strong>Reading</strong></td><td>60 min</td><td>40 questions · 3 sections</td></tr>
                <tr><td><strong>Writing</strong></td><td>60 min</td><td>2 written tasks</td></tr>
                <tr><td><strong>Speaking</strong></td><td>11-14 min</td><td>3 parts · human examiner</td></tr>
              </tbody>
            </table>
          </div>

          <div className="iog-card-grid-2">
            <div className="iog-card">
              <h2>Writing Task 1</h2>
              <p>At least 150 words.</p>
            </div>
            <div className="iog-card">
              <h2>Writing Task 2</h2>
              <p>At least 250 words. Counts twice as much as Task 1.</p>
            </div>
          </div>
        </>
      )

    case 'lesson-05':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">5</span>
            <h1>How you take the test</h1>
            <p className="iog-subtitle">
              The test format you practise should match the format you actually book.
            </p>
          </header>

          <div className="iog-card-grid-2">
            <div className="iog-card">
              <h2>Computer</h2>
              <p>Listening, Reading and Writing on screen. Speaking with a human examiner.</p>
            </div>
            <div className="iog-card">
              <h2>Writing on Paper</h2>
              <p>Where offered: Listening and Reading on computer; Writing prompts on screen and answers handwritten.</p>
            </div>
          </div>

          <div className="iog-prose-block">
            <h2>The 2026 transition</h2>
            <p className="iog-prose">
              IELTS announced a move away from fully paper-based testing from mid-2026. Local transition dates vary. Writing on Paper is offered in selected markets and is not available for IELTS for UKVI.
            </p>
            <p className="iog-prose">
              <strong>IELTS Online:</strong> a remote Academic option where available. Confirm whether your receiving organization accepts it; immigration uses may be restricted.
            </p>
          </div>
        </>
      )

    case 'lesson-06':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">6</span>
            <h1>What is a band score?</h1>
            <p className="iog-subtitle">
              IELTS uses a scale from 0 to 9. You receive four skill scores and one overall score, in whole or half bands.
            </p>
          </header>

          <div className="iog-band-split">
            <div className="iog-card iog-band-card">
              <ul className="iog-band-list">
                {BAND_SCALE.map((row) => (
                  <li key={row.band} className="iog-band-row">
                    <span className="iog-band-num">{row.band}</span>
                    <span className="iog-band-label">{row.label}</span>
                    <span className="iog-band-track" aria-hidden="true">
                      {row.pct > 0 && (
                        <span
                          className={`iog-band-fill${row.strong ? ' is-strong' : ''}`}
                          style={{ width: `${row.pct}%` }}
                        />
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="iog-stack-cards">
              <div className="iog-card">
                <h2>No universal passing score</h2>
                <p>
                  A Band 6 may meet one requirement and miss another. Band 9 is the highest score, not everyone&apos;s target.
                </p>
              </div>
              <div className="iog-card">
                <h2>A result is not a label</h2>
                <p>
                  Your score measures performance on that occasion, not your intelligence or potential.
                </p>
              </div>
            </div>
          </div>
        </>
      )

    case 'lesson-07':
      return <Lesson07OverallScore />

    case 'lesson-08':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">8</span>
            <h1>Raw marks and bands</h1>
            <p className="iog-subtitle">
              Listening and Reading count correct answers. Writing and Speaking use examiner criteria.
            </p>
          </header>

          <p className="iog-prose">
            Each correct Listening or Reading answer earns one raw mark out of 40. Wrong answers carry no extra deduction. Raw marks are then converted to bands.
          </p>

          <div className="iog-table-wrap">
            <table className="iog-table">
              <thead>
                <tr>
                  <th>Band</th>
                  <th>Listening</th>
                  <th>Academic Reading</th>
                  <th>General Reading</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>5</strong></td><td>16</td><td>15</td><td>23</td></tr>
                <tr><td><strong>6</strong></td><td>23</td><td>23</td><td>30</td></tr>
                <tr><td><strong>7</strong></td><td>30</td><td>30</td><td>35</td></tr>
                <tr><td><strong>8</strong></td><td>35</td><td>35</td><td>–</td></tr>
              </tbody>
            </table>
          </div>

          <p className="iog-prose">
            These are representative raw marks; exact boundaries can vary by test version. The dash means no value is provided in the reference table. General Training Reading usually needs more correct answers for the same band.
          </p>
        </>
      )

    case 'lesson-09':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">9</span>
            <h1>How examiners assess you</h1>
            <p className="iog-subtitle">
              Examiners assess Writing and Speaking using four equally weighted criteria for each skill.
            </p>
          </header>

          <div className="iog-table-wrap">
            <table className="iog-table">
              <thead>
                <tr>
                  <th>Writing</th>
                  <th>What it means</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Task achievement / response</strong></td><td>Complete the task and address the question.</td></tr>
                <tr><td><strong>Coherence and cohesion</strong></td><td>Organize and connect ideas clearly.</td></tr>
                <tr><td><strong>Lexical resource</strong></td><td>Use vocabulary accurately and appropriately.</td></tr>
                <tr><td><strong>Grammatical range and accuracy</strong></td><td>Use varied sentence structures correctly.</td></tr>
              </tbody>
            </table>
          </div>

          <div className="iog-table-wrap">
            <table className="iog-table">
              <thead>
                <tr>
                  <th>Speaking</th>
                  <th>What it means</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Fluency and coherence</strong></td><td>Speak with a natural flow and connected ideas.</td></tr>
                <tr><td><strong>Lexical resource</strong></td><td>Choose words effectively.</td></tr>
                <tr><td><strong>Grammatical range and accuracy</strong></td><td>Use varied, accurate structures.</td></tr>
                <tr><td><strong>Pronunciation</strong></td><td>Be understandable without undue effort.</td></tr>
              </tbody>
            </table>
          </div>

          <p className="iog-prose">
            <strong>Remember:</strong> Writing Task 2 counts twice as much as Task 1. High bands require strength across criteria, not merely sophisticated vocabulary.
          </p>
        </>
      )

    case 'lesson-10':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">10</span>
            <h1>Rules, methods and myths</h1>
            <p className="iog-subtitle">
              A rule is required. A method is useful advice. A myth is advice presented as a rule without evidence.
            </p>
          </header>

          <div className="iog-rmm-list">
            <div className="iog-rmm-row">
              <span className="iog-rmm-tag is-rule">RULE</span>
              <div>
                <strong>Follow the stated word limit.</strong>
                <p>Two words can be invalid when the instructions allow only one.</p>
              </div>
            </div>
            <div className="iog-rmm-row">
              <span className="iog-rmm-tag is-method">METHOD</span>
              <div>
                <strong>Read the instructions before answering.</strong>
                <p>Adapt your pace to the task and avoid preventable errors.</p>
              </div>
            </div>
            <div className="iog-rmm-row">
              <span className="iog-rmm-tag is-myth">MYTH</span>
              <div>
                <strong>Use difficult words in every sentence.</strong>
                <p>Vocabulary is assessed for suitability and control, not how impressive it looks.</p>
              </div>
            </div>
            <div className="iog-rmm-row">
              <span className="iog-rmm-tag is-myth">MYTH</span>
              <div>
                <strong>You must sound British.</strong>
                <p>Understandable pronunciation matters; you do not need to imitate an accent.</p>
              </div>
            </div>
          </div>

          <p className="iog-prose">
            A recommended time split or essay outline is not an official marking criterion. Keep methods that work on fresh tasks.
          </p>
        </>
      )

    case 'lesson-11':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">11</span>
            <h1>The preparation cycle</h1>
            <p className="iog-subtitle">
              Do not start by taking endless mock tests. Find what limits your performance, repair it, then test again.
            </p>
          </header>

          <ol className="iog-step-grid-3">
            {[
              ['01', 'Set the target', 'Test version, deadline and required scores.'],
              ['02', 'Measure your starting point', 'Attempt representative tasks or a full test.'],
              ['03', 'Find the cause', 'Separate language gaps from timing or instruction errors.'],
              ['04', 'Study the missing skill', 'Use a focused lesson and worked examples.'],
              ['05', 'Practise without pressure', 'Apply the skill to fresh questions.'],
              ['06', 'Add time pressure', 'Try a new set under realistic timing.'],
              ['07', 'Review with evidence', 'Use the passage, transcript or criteria.'],
              ['08', 'Retest on unseen material', 'Check that the improvement transfers.'],
              ['09', 'Update the plan', 'Repeat, with more attention to weak areas.'],
            ].map(([num, title, desc]) => (
              <li key={num} className="iog-step-item">
                <span className="iog-step-badge">{num}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      )

    case 'lesson-12':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">12</span>
            <h1>Diagnose before you practise</h1>
            <p className="iog-subtitle">
              A score tells you what happened. The cause tells you what to do next.
            </p>
          </header>

          <div className="iog-table-wrap">
            <table className="iog-table">
              <thead>
                <tr>
                  <th>What happened</th>
                  <th>Why</th>
                  <th>Next action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Missed a listening answer</strong></td>
                  <td>Did not recognize a spoken phrase</td>
                  <td>Replay, compare the script, listen to fresh examples.</td>
                </tr>
                <tr>
                  <td><strong>False instead of Not Given</strong></td>
                  <td>Assumed an unstated fact</td>
                  <td>Practise separating evidence from assumptions.</td>
                </tr>
                <tr>
                  <td><strong>Essay missed part of the question</strong></td>
                  <td>Misread the task</td>
                  <td>Underline every requirement and plan.</td>
                </tr>
                <tr>
                  <td><strong>Speaking answer stalled</strong></td>
                  <td>Could not develop the next idea</td>
                  <td>Explain familiar topics without a script.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="iog-prose-block">
            <h2>Keep a small error record</h2>
            <p className="iog-prose">
              Date · task · your answer · correct answer or feedback · cause · repair · retest result. Group repeated mistakes rather than writing an essay about each one.
            </p>
          </div>
        </>
      )

    case 'lesson-13':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">13</span>
            <h1>Build vocabulary you can use</h1>
            <p className="iog-subtitle">
              Knowing a word means knowing its meaning, grammar and natural use, not just its definition.
            </p>
          </header>

          <div className="iog-vocab-split">
            <div className="iog-card iog-word-record">
              <span className="iog-word-kicker">EXAMPLE WORD RECORD</span>
              <div className="iog-word-head">contribute</div>
              <p><strong>Meaning</strong> - help cause or support something.</p>
              <p><strong>Pattern</strong> - contribute to + noun or -ing.</p>
              <p className="iog-word-example">
                Better public transport can contribute to <strong>reducing</strong> traffic.
              </p>
              <p className="iog-word-contrast">Contribute ≠ be the only cause</p>
            </div>

            <div className="iog-replace-check">
              <h2>Before replacing a word</h2>
              <dl className="iog-replace-list">
                <div><dt>Meaning</dt><dd>Does it express the same idea?</dd></div>
                <div><dt>Grammar</dt><dd>Does it fit the sentence?</dd></div>
                <div><dt>Collocation</dt><dd>Do the words naturally go together?</dd></div>
                <div><dt>Register</dt><dd>Is it suitable for the situation?</dd></div>
                <div><dt>Precision</dt><dd>Does it change the strength or scope?</dd></div>
              </dl>
            </div>
          </div>
        </>
      )

    case 'lesson-14':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">14</span>
            <h1>Clarity before complexity</h1>
            <p className="iog-subtitle">
              Make the relationship between ideas clear before trying to make your language more complex.
            </p>
          </header>

          <div className="iog-table-wrap">
            <table className="iog-table">
              <thead>
                <tr>
                  <th>Less clear / less accurate</th>
                  <th>Clearer</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Many people do not have enough money, therefore they cannot buy houses.</strong></td>
                  <td>Many people cannot afford to buy a home.</td>
                </tr>
                <tr>
                  <td><strong>The number of cars <span className="iog-mark-err">were</span> increasing.</strong></td>
                  <td>The number of cars <span className="iog-mark-ok">was</span> increasing.</td>
                </tr>
                <tr>
                  <td><strong>Despite it was expensive, she bought it.</strong></td>
                  <td><span className="iog-mark-ok">Although</span> it was expensive, she bought it.</td>
                </tr>
                <tr>
                  <td><strong>The policy will solve the problem.</strong></td>
                  <td>The policy <span className="iog-mark-ok">may help reduce</span> the problem, if evidence is uncertain.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="iog-prose">
            <strong>Keep a repair list:</strong> articles, subject-verb agreement, tense, sentence boundaries, countable nouns, prepositions and unclear references. Fix one repeated issue at a time.
          </p>
        </>
      )

    case 'lesson-15':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">15</span>
            <h1>Make a realistic study plan</h1>
            <p className="iog-subtitle">
              Base your study time on your starting level, deadline and available hours. There is no universal timetable for Band 9.
            </p>
          </header>

          <div className="iog-table-wrap">
            <table className="iog-table">
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Example activity</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Mon</strong></td><td>Study a weak skill; short practice.</td></tr>
                <tr><td><strong>Tue</strong></td><td>Fresh tasks; review evidence and errors.</td></tr>
                <tr><td><strong>Wed</strong></td><td>Second skill; language repair.</td></tr>
                <tr><td><strong>Thu</strong></td><td>Timed practice set.</td></tr>
                <tr><td><strong>Fri</strong></td><td>Writing or Speaking feedback; revise.</td></tr>
                <tr><td><strong>Sat</strong></td><td>Section or full mock when ready; review.</td></tr>
                <tr><td><strong>Sun</strong></td><td>Retest errors; adjust next week.</td></tr>
              </tbody>
            </table>
          </div>

          <p className="iog-prose">
            If far below your target, build general English before doing many full mocks. If close, focus on consistent results, timing and realistic tasks.
          </p>
        </>
      )

    case 'lesson-16':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">16</span>
            <h1>Book the right test</h1>
            <p className="iog-subtitle">
              Start from your actual requirement and work backward from your deadline.
            </p>
          </header>

          <ol className="iog-step-grid-2">
            {[
              ['01', 'Confirm the requirement', 'Exact test, accepted format, minimum scores and deadline.'],
              ['02', 'Find an authorized centre', 'Check available dates, fees and delivery formats.'],
              ['03', 'Choose a suitable date', 'Allow time for preparation, results and a possible retake.'],
              ['04', 'Register with valid ID', 'Use the details on your required identification.'],
              ['05', 'Check your arrangements', 'Read confirmation, venue, arrival time and Speaking appointment.'],
              ['06', 'Request support early', 'Ask about access arrangements as early as possible.'],
            ].map(([num, title, desc]) => (
              <li key={num} className="iog-step-item">
                <span className="iog-step-badge">{num}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      )

    case 'lesson-17':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">17</span>
            <h1>What happens on the day</h1>
            <p className="iog-subtitle">
              Know what happens on test day so you can focus on showing your English ability.
            </p>
          </header>

          <ol className="iog-step-grid-2">
            {[
              ['01', 'Arrive and check in', 'Bring the same approved ID used for registration.'],
              ['02', 'Complete security checks', 'Follow identity checks and personal belongings instructions.'],
              ['03', 'Check your equipment', 'Report audio or equipment problems immediately.'],
              ['04', 'Take Listening, Reading and Writing', 'Follow the timing and on-screen instructions.'],
              ['05', 'Attend Speaking', 'Follow the confirmed appointment; it may be separate.'],
              ['06', 'Finish and leave', 'Follow submission rules; do not share confidential test content.'],
            ].map(([num, title, desc]) => (
              <li key={num} className="iog-step-item">
                <span className="iog-step-badge">{num}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      )

    case 'lesson-18':
      return (
        <>
          <header className="iog-head">
            <span className="iog-lesson-kicker">18</span>
            <h1>After the examination</h1>
            <p className="iog-subtitle">
              Your result records your performance. It does not mark the end of your English learning.
            </p>
          </header>

          <div className="iog-card-grid-2">
            <div className="iog-card">
              <h2>1–5 days</h2>
              <p>Typical result window for IELTS on computer. Delays are possible.</p>
            </div>
            <div className="iog-card">
              <h2>2 years</h2>
              <p>Recommended validity period. The receiving organization sets its own acceptance policy.</p>
            </div>
          </div>

          <p className="iog-prose">
            Your Test Report Form (TRF or eTRF) lists the four section scores and the overall band. Follow the official result-sharing process.
          </p>

          <div className="iog-table-wrap">
            <table className="iog-table">
              <thead>
                <tr>
                  <th>Option</th>
                  <th>When to consider it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Enquiry on Results</strong></td>
                  <td>You believe a formal re-mark is needed. Check deadlines and fees.</td>
                </tr>
                <tr>
                  <td><strong>One Skill Retake</strong></td>
                  <td>Eligible computer test at a participating centre; one section, once per full test, within 60 days. Confirm acceptance.</td>
                </tr>
                <tr>
                  <td><strong>Full retake</strong></td>
                  <td>Several skills need improvement, or a single-skill retake is unsuitable.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )

    case 'lesson-19':
      return <Lesson19PersonalPlan store={store} />

    default:
      return null
  }
}

export default function IeltsOverviewGuide({ route, store }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const requestedIndex = OVERVIEW_LESSONS.findIndex((item) => item.id === route?.unit)
  const currentIndex = requestedIndex >= 0 ? requestedIndex : 0
  const current = OVERVIEW_LESSONS[currentIndex]
  const prevLesson = currentIndex > 0 ? OVERVIEW_LESSONS[currentIndex - 1] : null
  const nextLesson = currentIndex < OVERVIEW_LESSONS.length - 1 ? OVERVIEW_LESSONS[currentIndex + 1] : null

  const renderSidebarList = (onPick) => (
    <div className="iog-sidebar-groups">
      {SIDEBAR_GROUPS.map((group) => (
        <div key={group} className="iog-sidebar-group">
          <div className="iog-sidebar-group-label">{group}</div>
          <ul>
            {OVERVIEW_LESSONS.filter((l) => l.group === group).map((lesson) => {
              const active = lesson.id === current.id
              return (
                <li key={lesson.id}>
                  <a
                    href={'#' + ieltsStudyPath('overview', lesson.id)}
                    className={`iog-sidebar-link${active ? ' is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={onPick}
                  >
                    <span>{lesson.title}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )

  return (
    <div className="iog-shell">
      {/* Persistent Desktop Sidebar */}
      <aside className="iog-sidebar" aria-label="Everything about IELTS lessons">
        <div className="iog-sidebar-head">
          <strong className="iog-sidebar-title">Everything about IELTS</strong>
        </div>
        {renderSidebarList()}
      </aside>

      {/* Main Content Stage */}
      <div className="iog-main">
        {/* Compact Mobile Lesson Switcher */}
        <details
          className="iog-mobile-toc"
          open={mobileMenuOpen}
          onToggle={(e) => setMobileMenuOpen(e.currentTarget.open)}
        >
          <summary>
            <strong>Everything about IELTS</strong>
            <span className="iog-mobile-caret" aria-hidden="true" />
          </summary>
          <div className="iog-mobile-toc-body">
            {renderSidebarList(() => setMobileMenuOpen(false))}
          </div>
        </details>

        <article className="iog-stage">
          <div className="iog-content">
            <LessonContent lessonId={current.id} store={store} />
          </div>

          <footer className="iog-footer">
            <div className="iog-footer-left">
              {prevLesson && (
                <a className="iog-btn-prev" href={'#' + ieltsStudyPath('overview', prevLesson.id)}>
                  <span aria-hidden="true">‹</span> Previous
                </a>
              )}
            </div>
            <span className="iog-footer-count">
              {currentIndex + 1} / {OVERVIEW_LESSONS.length}
            </span>
            <div className="iog-footer-right">
              {nextLesson ? (
                <a className="iog-btn-next" href={'#' + ieltsStudyPath('overview', nextLesson.id)}>
                  Next lesson <span aria-hidden="true">›</span>
                </a>
              ) : (
                <a className="iog-btn-next" href={'#' + ieltsPath('home', 'study')}>
                  Back to overview
                </a>
              )}
            </div>
          </footer>
        </article>
      </div>
    </div>
  )
}
