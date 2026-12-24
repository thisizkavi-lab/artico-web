/**
 * Everything about IELTS: calm focused scrollable-card overview with
 * 4 chapter pills, interactive Academic / General Training switcher,
 * interactive band score calculator, and centered Focus Mode.
 */
import React, { useMemo, useState } from 'react'
import { useLanguage } from '../../Language'
import { IELTS_UI, normalizeIeltsLang } from '../i18n/ui'
import { REF_ART_SVG } from './refArtSvg.js'
import { REF_OVERVIEW_TOPICS } from './data/refGuideData.js'
import { refHomeHref, refOverviewHref, refSkillHref } from './refRoutes.js'
import {
  IconArrowRight,
  IconBriefcase,
  IconCalendar,
  IconCheck,
  IconChevronLeft,
  IconFileText,
  IconGraduationCap,
  IconIdCard,
  IconInfo,
  IconMessageCircle,
  IconMinus,
  IconPlus,
} from './RefIcons.jsx'
import { IeltsFocusIcon, IeltsFocusTheater } from './IeltsFocusTheater.tsx'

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

const CD_VS_PAPER = [
  ['Listening check time', '2 minutes on screen at the end of Part 4 (no transfer needed)', '10 minutes to copy answers onto a paper sheet'],
  ['Reading layout', 'Split-screen: passage on the left, questions on the right, inline highlight and notes', 'Booklet flipping with pencil underlines'],
  ['Writing tools', 'Live word counter, copy/paste, and clean editing (spellcheck off)', 'Handwritten count and manual erasing'],
  ['Results & OSR', 'Typically 1 to 5 days; One Skill Retake eligible on computer tests', 'Typically 13 days; paper tests vary by centre'],
]

const RAW_TO_BAND_CLIFF = [
  ['Band 8.5', '37-38 / 40', '37-38 / 40', '39 / 40'],
  ['Band 8.0', '35-36 / 40', '35-36 / 40', '37-38 / 40'],
  ['Band 7.5', '32-34 / 40', '33-34 / 40', '36 / 40'],
  ['Band 7.0', '30-31 / 40', '30-32 / 40', '34-35 / 40'],
  ['Band 6.5', '26-29 / 40', '27-29 / 40', '32-33 / 40'],
  ['Band 6.0', '23-25 / 40', '23-26 / 40', '30-31 / 40'],
]

function BandCalculatorCard() {
  const [scores, setScores] = useState([7.5, 7, 6, 6.5])
  const average = scores.reduce((sum, val) => sum + val, 0) / 4
  const overall = Math.round(average * 2) / 2

  function nudge(index, delta) {
    setScores((prev) =>
      prev.map((val, idx) => (idx === index ? Math.max(0, Math.min(9, val + delta)) : val))
    )
  }

  return (
    <section className="iec-card">
      <h2>Example band scores</h2>
      <p>
        IELTS reports each skill from 0 to 9. Adjust any score below to see how your overall band rounds.
      </p>
      <div className="ov-calculator iec-inset-panel">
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
    </section>
  )
}

function OverviewHandoffCard({ index, track, onCloseFocus }) {
  const isLast = index === REF_OVERVIEW_TOPICS.length - 1
  const nextHref = isLast
    ? refSkillHref('listening', 'study', { track })
    : refOverviewHref(index + 2, track)
  const nextLabel = isLast ? 'Start Listening' : REF_OVERVIEW_TOPICS[index + 1]

  return (
    <section className="iec-card iec-card-handoff">
      <h2>{isLast ? 'Ready to begin Listening?' : `Up next: ${nextLabel}`}</h2>
      <p>
        {isLast
          ? 'You have the full picture of the exam. Move into Listening Part 1 to study your first worked example.'
          : 'Continue through the overview one short card stack at a time.'}
      </p>
      <div className="iec-handoff-actions">
        <a className="iec-btn-primary" href={nextHref} onClick={onCloseFocus}>
          {nextLabel}
          <IconArrowRight size={16} />
        </a>
        {index > 0 && (
          <a
            className="iec-btn-secondary"
            href={refOverviewHref(index, track)}
            onClick={onCloseFocus}
          >
            Previous topic
          </a>
        )}
        {onCloseFocus && (
          <button type="button" className="iec-btn-ghost" onClick={onCloseFocus}>
            Back to scroll
          </button>
        )}
      </div>
    </section>
  )
}

export function RefOverviewView({ chapter = 1, track, onChangeTrack }) {
  const isGt = track === 'gt'
  const { activeLanguage } = useLanguage()
  const ui = IELTS_UI[normalizeIeltsLang(activeLanguage)]
  const index = Math.max(0, Math.min(REF_OVERVIEW_TOPICS.length - 1, chapter - 1))
  const [focusOpen, setFocusOpen] = useState(false)
  const localizedHeading = ui.overviewTopics[index] || REF_OVERVIEW_TOPICS[index]

  const cards = useMemo(() => {
    const close = () => setFocusOpen(false)
    if (index === 0) {
      return [
        {
          id: 'ov-what-intro',
          content: (
            <section className="iec-card">
              <p className="iec-brief-lead">
                IELTS is an English test for people who want to study, work or live in a place where English is used.
                Its full name is the <strong>International English Language Testing System</strong>.
              </p>
              <div className="iec-margin-note">
                <strong>Band scores:</strong> Each skill receives a band from 0 to 9, and all four combine into one overall band set by the organisation you apply to.
              </div>
            </section>
          ),
        },
        {
          id: 'ov-what-skills',
          content: (
            <section className="iec-card">
              <h2>What will I do?</h2>
              <div className="ov-skills iec-ov-skills">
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
            </section>
          ),
        },
        {
          id: 'ov-what-next',
          content: <OverviewHandoffCard index={index} track={track} onCloseFocus={focusOpen ? close : undefined} />,
        },
      ]
    }

    if (index === 1) {
      return [
        {
          id: 'ov-choose-versions',
          content: (
            <section className="iec-card">
              <p className="iec-brief-lead">
                Start with the organisation asking for your result. Check which version it accepts before you begin preparing.
              </p>
              <div className="ov-versions iec-ov-versions">
                {['Academic', 'General Training'].map((label, idx) => {
                  const selected = isGt === Boolean(idx)
                  return (
                    <div className={`iec-inset-panel iec-version-box${selected ? ' is-selected' : ''}`} key={label}>
                      {idx ? <IconBriefcase size={22} /> : <IconGraduationCap size={22} />}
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
                        className={selected ? 'ov-chosen' : 'iec-btn-secondary'}
                        aria-pressed={selected}
                        onClick={() => onChangeTrack(idx ? 'gt' : 'academic')}
                      >
                        {selected ? (
                          <>
                            <IconCheck size={17} />
                            Selected for this course
                          </>
                        ) : (
                          `Use ${label}`
                        )}
                      </button>
                    </div>
                  )
                })}
              </div>
            </section>
          ),
        },
        {
          id: 'ov-choose-same',
          content: (
            <section className="iec-card">
              <div className="ov-same">
                <IconInfo size={22} />
                <div>
                  <h2>What stays the same?</h2>
                  <p>
                    Both versions use the exact same Listening and Speaking tests. In both, Writing Task 2 is an essay.
                  </p>
                </div>
              </div>
            </section>
          ),
        },
        {
          id: 'ov-choose-next',
          content: <OverviewHandoffCard index={index} track={track} onCloseFocus={focusOpen ? close : undefined} />,
        },
      ]
    }

    if (index === 2) {
      return [
        {
          id: 'ov-day-intro',
          content: (
            <section className="iec-card">
              <p className="iec-brief-lead">
                Allow about 2 hours and 45 minutes for the test itself. Leave extra time for check-in and follow the schedule from your test centre.
              </p>
              <div className="ov-strip" aria-label="Approximate section durations">
                {OVERVIEW_SKILLS.slice(0, 3).map(([name], sIdx) => (
                  <div key={name} className={name.toLowerCase()}>
                    {name}
                    <strong>{sIdx ? '60' : '~30'} min</strong>
                  </div>
                ))}
              </div>
            </section>
          ),
        },
        {
          id: 'ov-day-steps',
          content: (
            <section className="iec-card">
              <h2>Step by step</h2>
              <ol className="ov-day iec-ov-day">
                {TEST_DAY_STEPS.map(([IconComp, heading, body]) => (
                  <li key={heading}>
                    <span>
                      <IconComp size={20} />
                    </span>
                    <div>
                      <h3>{heading}</h3>
                      <p>{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ),
        },
        {
          id: 'ov-day-cd-vs-paper',
          content: (
            <section className="iec-card">
              <h2>Computer-delivered vs. Paper-based IELTS</h2>
              <p>
                Both formats use the exact same questions, timing, and marking criteria, but the computer screen changes how you manage Listening checks, Reading scans, and Writing edits.
              </p>
              <div className="iec-inset-panel" style={{ overflowX: 'auto' }}>
                <table className="iec-compact-table">
                  <thead>
                    <tr>
                      <th>Detail</th>
                      <th>Computer (CD-IELTS)</th>
                      <th>Paper</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CD_VS_PAPER.map(([label, cd, paper]) => (
                      <tr key={label}>
                        <td><strong>{label}</strong></td>
                        <td>{cd}</td>
                        <td>{paper}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="iec-margin-note">
                <strong>One Skill Retake (OSR):</strong> On computer-delivered IELTS in most countries, you can retake one individual skill within 60 days instead of resitting the full test. Always check whether your target university or visa authority accepts OSR before booking.
              </div>
            </section>
          ),
        },
        {
          id: 'ov-day-next',
          content: <OverviewHandoffCard index={index} track={track} onCloseFocus={focusOpen ? close : undefined} />,
        },
      ]
    }

    return [
      {
        id: 'ov-bands-calc',
        content: <BandCalculatorCard />,
      },
      {
        id: 'ov-bands-rule',
        content: (
          <section className="iec-card">
            <h2>How rounding works</h2>
            <p>
              An average ending in <strong>.25</strong> rounds up to the next half band. An average ending in <strong>.75</strong> rounds up to the next whole band.
            </p>
            <div className="iec-margin-note">
              <strong>Check sub-scores:</strong> Many universities require a minimum band in each individual skill as well as an overall score.
            </div>
          </section>
        ),
      },
      {
        id: 'ov-bands-cliff',
        content: (
          <section className="iec-card">
            <h2>Raw marks to Band scores (Academic vs. General Training)</h2>
            <p>
              Because General Training Reading texts use everyday workplace language, you need more correct answers out of 40 to reach the same Band as Academic Reading.
            </p>
            <div className="iec-inset-panel" style={{ overflowX: 'auto' }}>
              <table className="iec-compact-table">
                <thead>
                  <tr>
                    <th>Band</th>
                    <th>Listening</th>
                    <th>Academic Reading</th>
                    <th>GT Reading</th>
                  </tr>
                </thead>
                <tbody>
                  {RAW_TO_BAND_CLIFF.map(([band, l, ac, gt]) => (
                    <tr key={band}>
                      <td><strong>{band}</strong></td>
                      <td>{l}</td>
                      <td>{ac}</td>
                      <td>{gt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="iec-margin-note">
              <strong>Watch the GT cliff:</strong> 30 out of 40 earns Band 7.0 in Academic Reading, but only Band 6.0 in General Training Reading. Exact thresholds shift by +/-1 mark across equated papers.
            </div>
          </section>
        ),
      },
      {
        id: 'ov-bands-next',
        content: <OverviewHandoffCard index={index} track={track} onCloseFocus={focusOpen ? close : undefined} />,
      },
    ]
  }, [focusOpen, index, isGt, onChangeTrack, track])

  return (
    <div className="iec-overview-page">
      <div className="iec-sticky-bar">
        <a className="iec-back-btn" href={refHomeHref(track)}>
          <IconChevronLeft size={17} />
          <span>IELTS</span>
        </a>
        <span className="iec-ov-step" aria-label={`Topic ${index + 1} of ${REF_OVERVIEW_TOPICS.length}`}>
          {index + 1} / {REF_OVERVIEW_TOPICS.length}
        </span>
        <div className="iec-bar-right">
          <button
            type="button"
            className="iec-focus-btn"
            onClick={() => setFocusOpen(true)}
          >
            <IeltsFocusIcon />
            <span>{ui.focus}</span>
          </button>
        </div>
      </div>

      <h1 className="iec-part-heading">{localizedHeading}</h1>

      <div className="iec-scroll-stack">
        {cards.map((card) => (
          <React.Fragment key={card.id}>{card.content}</React.Fragment>
        ))}
      </div>

      {focusOpen && (
        <IeltsFocusTheater
          title={localizedHeading}
          slides={cards}
          onClose={() => setFocusOpen(false)}
        />
      )}
    </div>
  )
}
