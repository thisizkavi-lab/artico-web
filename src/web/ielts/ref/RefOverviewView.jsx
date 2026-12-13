/**
 * Everything about IELTS: calm 4-chapter numbered reading & exploration space.
 * No Study / Practice switch. Includes interactive track selector and band score average calculator.
 */
import React, { useState } from 'react'
import { REF_ART_SVG } from './refArtSvg.js'
import { REF_OVERVIEW_TOPICS } from './data/refGuideData.js'
import { refHomeHref, refOverviewHref, refSkillHref } from './refRoutes.js'
import {
  IconArrowLeft,
  IconArrowRight,
  IconBriefcase,
  IconCalendar,
  IconCheck,
  IconChevronDown,
  IconFileText,
  IconGraduationCap,
  IconIdCard,
  IconInfo,
  IconMessageCircle,
  IconMinus,
  IconPlus,
} from './RefIcons.jsx'

const OVERVIEW_SKILLS = [
  ['Listening', REF_ART_SVG.skillListening, 'About 30 min', 'Follow conversations and talks. Answer 40 questions as you listen.'],
  ['Reading', REF_ART_SVG.skillReading, '60 min', 'Read three sections and answer 40 questions about facts, ideas and opinions.'],
  ['Writing', REF_ART_SVG.skillWriting, '60 min', 'Write two responses. The second is an essay in which you develop your ideas.'],
  ['Speaking', REF_ART_SVG.skillSpeaking, '11-14 min', 'Talk with an examiner. Answer questions, give a short talk and discuss ideas.'],
]

const TEST_DAY_STEPS = [
  [IconCalendar, 'Before you leave', 'Check your confirmation for the location, arrival time and Speaking appointment. Your interview may be on a different day.'],
  [IconIdCard, 'Check in', 'Bring the same valid identity document you used to book the test. Staff will check it and show you where to leave your belongings.'],
  [IconFileText, 'Sit the three written sections', 'Plan for Listening, Reading and Writing in one sitting, with no scheduled breaks between them.'],
  [IconMessageCircle, 'Meet the examiner', "You'll begin with familiar topics, speak on your own for up to two minutes, then take part in a discussion."],
]

function ChapterWhatIsIelts() {
  return (
    <>
      <p className="ov-lead">
        IELTS is an English test for people who want to study, work or live in a place where English is used.
        Its full name is the <strong>International English Language Testing System</strong>.
      </p>
      <h2>What will I do?</h2>
      <div className="ov-skills">
        {OVERVIEW_SKILLS.map(([name, img, time, desc]) => (
          <div key={name}>
            <img src={img} alt="" />
            <div>
              <h3>{name}</h3>
              <p>{desc}</p>
            </div>
            <span>{time}</span>
          </div>
        ))}
      </div>
      <p>
        Each skill gets a score called a <strong>band</strong>. Your four scores also combine into one overall band.
        The organisation you apply to sets the score it needs.
      </p>
    </>
  )
}

function ChapterChooseTrack({ isGt, onChangeGt }) {
  return (
    <>
      <p className="ov-lead">
        Start with the organisation asking for your result. Check which test it accepts and whether it requires a particular version for a visa.
      </p>
      <div className="ov-versions">
        {['Academic', 'General Training'].map((label, idx) => {
          const selected = isGt === Boolean(idx)
          return (
            <section className="sheet" key={label}>
              {idx ? <IconBriefcase size={24} /> : <IconGraduationCap size={24} />}
              <h2>{label}</h2>
              <p>
                {idx
                  ? 'Often used for migration, work or training below degree level.'
                  : 'Usually required for university study and some professional registrations.'}
              </p>
              <h3>Reading</h3>
              <p>
                {idx
                  ? 'Everyday notices, workplace documents and a longer general-interest text.'
                  : 'Three longer texts on topics of general academic interest.'}
              </p>
              <h3>Writing Task 1</h3>
              <p>
                {idx
                  ? 'Write a letter that fits the situation and the person you are writing to.'
                  : 'Summarise a graph, table, map or diagram in your own words.'}
              </p>
              <button
                type="button"
                className={selected ? 'ov-chosen' : 'secondary'}
                aria-pressed={selected}
                onClick={() => onChangeGt(Boolean(idx))}
              >
                {selected ? (
                  <>
                    <IconCheck size={18} />
                    Selected for this course
                  </>
                ) : (
                  `Use ${label}`
                )}
              </button>
            </section>
          )
        })}
      </div>
      <div className="ov-same">
        <IconInfo size={22} />
        <div>
          <h3>What stays the same?</h3>
          <p>
            Both versions use the same Listening and Speaking tests. In both, Writing Task 2 is an essay.
          </p>
        </div>
      </div>
    </>
  )
}

function ChapterTestDay() {
  return (
    <>
      <p className="ov-lead">
        Allow about 2 hours and 45 minutes for the test itself. Leave extra time for check-in and follow the schedule from your test centre.
      </p>
      <ol className="ov-day">
        {TEST_DAY_STEPS.map(([IconComp, heading, body], idx) => (
          <li key={heading}>
            <span>
              <IconComp size={21} />
            </span>
            <div>
              <h3>{heading}</h3>
              <p>{body}</p>
              {idx === 2 && (
                <div className="ov-strip" aria-label="Approximate section durations">
                  {OVERVIEW_SKILLS.slice(0, 3).map(([name], sIdx) => (
                    <div key={name} className={name.toLowerCase()}>
                      {name}
                      <strong>{sIdx ? '60' : '~30'} min</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}

function ChapterBandScores() {
  const [scores, setScores] = useState([7.5, 7, 6, 6.5])
  const average = scores.reduce((sum, val) => sum + val, 0) / 4
  const overall = Math.round(average * 2) / 2

  function nudge(index, delta) {
    setScores((prev) =>
      prev.map((val, idx) => (idx === index ? Math.max(0, Math.min(9, val + delta)) : val))
    )
  }

  return (
    <>
      <p className="ov-lead">
        IELTS reports each skill on a scale from 0 to 9. To find your overall band, add the four scores, divide by four and round to the nearest half or whole band.
      </p>
      <div className="ov-calculator sheet">
        <h3>Example scores</h3>
        <p>Change a score to see how the overall band moves.</p>
        {OVERVIEW_SKILLS.map(([name], idx) => (
          <div className="ov-meter" key={name}>
            <strong>{name}</strong>
            <div aria-hidden="true" className={name.toLowerCase()}>
              <i style={{ width: `${(scores[idx] / 9) * 100}%` }} />
            </div>
            <button
              type="button"
              aria-label={`Decrease ${name}`}
              onClick={() => nudge(idx, -0.5)}
              disabled={scores[idx] === 0}
            >
              <IconMinus size={16} />
            </button>
            <output>{scores[idx].toFixed(1)}</output>
            <button
              type="button"
              aria-label={`Increase ${name}`}
              onClick={() => nudge(idx, 0.5)}
              disabled={scores[idx] === 9}
            >
              <IconPlus size={16} />
            </button>
          </div>
        ))}
        <div className="ov-calculation" role="status">
          <span>
            Average <strong>{average}</strong>
          </span>
          <IconArrowRight size={22} />
          <span>
            Overall band <strong>{overall.toFixed(1)}</strong>
          </span>
        </div>
      </div>
      <p>
        An average ending in <b>.25</b> rounds up to the next half band. An average ending in <b>.75</b> rounds up to the next whole band.
      </p>
      <p className="note">
        Some universities require a minimum score in each skill. Check both the overall requirement and the individual scores.
      </p>
    </>
  )
}

const CHAPTER_VIEWS = [
  ChapterWhatIsIelts,
  ChapterChooseTrack,
  ChapterTestDay,
  ChapterBandScores,
]

export function RefOverviewView({ chapter = 1, track, onChangeTrack }) {
  const isGt = track === 'gt'
  const index = Math.max(0, Math.min(REF_OVERVIEW_TOPICS.length - 1, chapter - 1))
  const ActiveChapter = CHAPTER_VIEWS[index]

  return (
    <div className="overview">
      <nav aria-label="Everything about IELTS" className="ov-nav">
        <b>Everything about IELTS</b>
        <div>
          {REF_OVERVIEW_TOPICS.map((topic, idx) => (
            <a
              key={topic}
              href={refOverviewHref(idx + 1, track)}
              aria-current={idx === index ? 'page' : undefined}
            >
              <span>{idx + 1}</span>
              {topic}
            </a>
          ))}
        </div>
        <label>
          Contents{' '}
          <select
            aria-label="Contents"
            value={index}
            onChange={(e) => {
              const nextChapter = Number(e.target.value) + 1
              if (typeof window !== 'undefined') {
                window.location.hash = refOverviewHref(nextChapter, track)
              }
            }}
          >
            {REF_OVERVIEW_TOPICS.map((topic, idx) => (
              <option key={topic} value={idx}>
                {topic}
              </option>
            ))}
          </select>
          <IconChevronDown size={16} />
        </label>
      </nav>

      <article className="ov-article">
        <h1>{REF_OVERVIEW_TOPICS[index]}</h1>
        <ActiveChapter
          isGt={isGt}
          onChangeGt={(gt) => onChangeTrack(gt ? 'gt' : 'academic')}
        />

        <nav className="lesson-foot" aria-label="Guide pages">
          <a
            className="text-link"
            href={index > 0 ? refOverviewHref(index, track) : refHomeHref(track)}
          >
            <IconArrowLeft size={17} />
            {index > 0 ? 'Back' : 'IELTS'}
          </a>
          <a
            className="text-link"
            href={
              index === REF_OVERVIEW_TOPICS.length - 1
                ? refSkillHref('listening', 'study', { track })
                : refOverviewHref(index + 2, track)
            }
          >
            {REF_OVERVIEW_TOPICS[index + 1] || 'Start Listening'}
            <IconArrowRight size={17} />
          </a>
        </nav>
      </article>
    </div>
  )
}
