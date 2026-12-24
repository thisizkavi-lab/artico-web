/**
 * Shared Skill Entrance (compact square Part cards + About Skill row),
 * About Skill orientation view with centered Focus Mode, stationary 3-zone
 * Lesson Sub-Navigation (< Skill | Study/Practice | Focus), Track/Mode
 * Switches, and Continue Footer for Artico IELTS.
 */
import React, { useMemo, useState } from 'react'
import { useLanguage } from '../../Language'
import { IELTS_UI, normalizeIeltsLang } from '../i18n/ui'
import { REF_ART_SVG } from './refArtSvg.js'
import {
  getOrientationKey,
  getSkillMeta,
  REF_ORIENTATION,
} from './data/refGuideData.js'
import {
  refMocksHubHref,
  refPartIntroHref,
  refPartPracticeHref,
  refPartStudyHref,
  refSkillHref,
} from './refRoutes.js'
import {
  IconArrowLeft,
  IconArrowRight,
  IconBookOpen,
  IconChevronLeft,
  IconPenLine,
} from './RefIcons.jsx'
import { AboutIeltsEmblem, IeltsPartArtwork } from './IeltsPartArt.tsx'
import { IeltsFocusIcon, IeltsFocusTheater } from './IeltsFocusTheater.tsx'
import { SKILL_METHODS } from '../study/data/skillMethods'
import { getStudyV3Ui } from '../study/studyI18n'
import { VisualMethodCards } from '../study/VisualMethodCards'
import '../study/ielts-study-v3.css'

const PART_TONES = {
  listening: ['sky', 'peach', 'lavender', 'butter'],
  reading: ['mint', 'sky', 'peach'],
  writing: ['sky', 'lavender'],
  writingGt: ['mint', 'lavender'],
  speaking: ['sky', 'butter', 'peach'],
}

const ABOUT_TIPS = {
  listening: 'Each recording plays once. Read the questions ahead in the pauses and check every word limit before writing.',
  reading: 'There is no extra transfer time. Copy exact words from the passage and never change a singular or plural form to fit.',
  general: 'Move briskly through Section 1 and Section 2 so you keep at least 25 minutes for the longer Section 3 article.',
  writing: 'Task 2 carries double the marks of Task 1. Protect 40 minutes for your essay and lead Task 1 with a clear overview.',
  letter: 'Match your greeting, tone, and closing to the reader, cover all three prompt bullets, and protect 40 minutes for Task 2.',
  speaking: 'Examiners score the whole interview together. Answer directly, add one concrete detail, and keep your rhythm natural.',
}

export function RefTrackSwitch({ isGt, onChange }) {
  const { activeLanguage } = useLanguage()
  const ui = IELTS_UI[normalizeIeltsLang(activeLanguage)]
  return (
    <div className="track switch" role="group" aria-label="IELTS test type">
      {[ui.academic, ui.generalTraining].map((label, idx) => {
        const active = isGt === Boolean(idx)
        return (
          <button
            key={idx}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(Boolean(idx))}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

export function RefModeSwitch({ skill, practice, part, track, studyIntro = false }) {
  const { activeLanguage } = useLanguage()
  const ui = IELTS_UI[normalizeIeltsLang(activeLanguage)]
  return (
    <nav
      className="switch modes"
      aria-label="Learning mode"
      data-mode={practice ? 'practice' : 'study'}
    >
      {['study', 'practice'].map((mode) => {
        const isStudy = mode === 'study'
        const IconComp = isStudy ? IconBookOpen : IconPenLine
        const href = part
          ? isStudy
            ? (studyIntro ? refPartIntroHref : refPartStudyHref)(skill, part, track)
            : refPartPracticeHref(skill, part, track)
          : refSkillHref(skill, mode, { track })
        const current = isStudy ? !practice : practice
        return (
          <a key={mode} href={href} aria-current={current ? 'page' : undefined}>
            <IconComp size={17} />
            {isStudy ? ui.study : ui.practice}
          </a>
        )
      })}
    </nav>
  )
}

export function RefSkillEntrance({ skill, practice, track }) {
  const isGt = track === 'gt'
  const { activeLanguage } = useLanguage()
  const lang = normalizeIeltsLang(activeLanguage)
  const ui = IELTS_UI[lang]
  const showSupport = lang !== 'en'
  const meta = getSkillMeta(skill, isGt)
  if (!meta) return null

  const { name, unit, parts, imageKey } = meta
  const localizedName = ui.skills[skill] || name
  const countClass = parts.length >= 4 ? 'is-four' : parts.length === 3 ? 'is-three' : 'is-two'
  const tones =
    skill === 'writing' && isGt
      ? PART_TONES.writingGt
      : PART_TONES[skill] || ['sky', 'peach', 'lavender', 'butter']

  const practiceHubLabel =
    skill === 'listening' || skill === 'reading'
      ? 'Practice by question type'
      : 'All practice exercises'

  return (
    <div className={`iec-section-home ${countClass}`}>
      <div className="iec-clean-header">
        <div>
          <h1 lang="en">{name}</h1>
          {showSupport && localizedName !== name && (
            <span className="ie2-support-sub" lang={lang}>{localizedName}</span>
          )}
        </div>
        <img src={REF_ART_SVG[imageKey]} alt="" />
      </div>

      {!practice && (
        <a
          className="iec-about-row"
          href={refSkillHref(skill, 'study', { tab: 'about', track })}
        >
          <span className="iec-about-chip" aria-hidden="true">
            <AboutIeltsEmblem skill={skill} />
          </span>
          <div className="ie2-bilingual-copy">
            <strong lang="en">About {name}</strong>
            {showSupport && <span className="ie2-support-sub" lang={lang}>{ui.aboutSkill(localizedName)}</span>}
          </div>
          <IconArrowRight size={18} className="iec-card-arrow" />
        </a>
      )}

      <ul className={`iec-part-grid ${countClass}`} aria-label={`${name} parts`}>
        {parts.map(([title], idx) => {
          const partNum = idx + 1
          const tone = tones[idx % tones.length]
          const href = practice
            ? refPartPracticeHref(skill, partNum, track)
            : refPartIntroHref(skill, partNum, track)
          return (
            <li key={partNum}>
              <a className={`iec-part-card is-tone-${tone}`} href={href}>
                <div className="iec-part-plate" aria-hidden="true">
                  <IeltsPartArtwork skill={skill} part={partNum} isGt={isGt} />
                </div>
                <div className="iec-part-foot">
                  <div className="iec-part-labels">
                    <span className="iec-part-tag">
                      {unit} {partNum}
                    </span>
                    <span className="iec-part-name">{title}</span>
                  </div>
                  <IconArrowRight size={16} className="iec-card-arrow" />
                </div>
              </a>
            </li>
          )
        })}
      </ul>

      {!practice && (
        <nav className="lesson-foot skill-practice-foot iec-entrance-links" aria-label="Practice exercises">
          <a className="text-link" href={refSkillHref(skill, 'practice', { tab: 'tests', track })} lang="en">
            Full {name.toLowerCase()} tests
            <IconArrowRight size={17} />
          </a>
          <a className="text-link" href={refSkillHref(skill, 'practice', { track })} lang="en">
            {practiceHubLabel}
            <IconArrowRight size={17} />
          </a>
        </nav>
      )}
    </div>
  )
}

export function RefSkillAboutView({ skill, track }) {
  const isGt = track === 'gt'
  const { activeLanguage } = useLanguage()
  const studyUi = useMemo(() => getStudyV3Ui(activeLanguage), [activeLanguage])
  const meta = getSkillMeta(skill, isGt)
  const orientationKey = getOrientationKey(skill, isGt)
  const details = REF_ORIENTATION[orientationKey]
  const methodKey =
    skill === 'writing' ? (isGt ? 'writing-gt' : 'writing-ac') : skill
  const method = SKILL_METHODS[methodKey]
  const [focusOpen, setFocusOpen] = useState(false)

  const practiceHubLabel =
    skill === 'listening' || skill === 'reading'
      ? 'Practice by question type'
      : 'All practice exercises'

  const assessmentHeading =
    skill === 'speaking' || skill === 'writing'
      ? 'How examiners assess you'
      : 'How the test is marked'

  const tip = ABOUT_TIPS[orientationKey] || ABOUT_TIPS[skill]

  const cards = useMemo(() => {
    if (!meta || !details) return []
    const facts = details.slice(0, 3)
    const firstPartHref = refPartIntroHref(skill, 1, track)
    const practiceHubHref = refSkillHref(skill, 'practice', { track })
    return [
      {
        id: 'overview',
        content: (
          <section className="iec-card">
            <h2>{method?.headline || `How ${meta.name} works`}</h2>
            <div className="iec-fact-pills">
              {facts.map((fact) => (
                <span key={fact} className="iec-fact-pill">
                  {fact}
                </span>
              ))}
            </div>
            <p>{method?.lead || details[3]}</p>
            {method?.timeBudget?.length > 0 && (
              <div aria-label={studyUi.timeBudget}>
                <div className="is3-budget-bar" aria-hidden="true">
                  {method.timeBudget.map((seg) => (
                    <span
                      key={seg.label}
                      className="is3-budget-seg"
                      style={{ width: `${seg.share}%` }}
                    />
                  ))}
                </div>
                <div className="is3-budget-legend">
                  {method.timeBudget.map((seg) => (
                    <span key={seg.label} className="is3-budget-item">
                      <strong>{seg.label}</strong>
                      <span>{seg.minutes}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>
        ),
      },
      ...(method?.steps?.length
        ? [
            {
              id: 'method',
              content: (
                <VisualMethodCards
                  title={studyUi.stepByStepMethod}
                  steps={method.steps}
                  skill={methodKey}
                />
              ),
            },
          ]
        : []),
      {
        id: 'marking',
        content: (
          <section className="iec-card">
            <h2>{assessmentHeading}</h2>
            <p>{details[4]}</p>
            {method?.avoid?.length > 0 ? (
              <div className="iec-margin-note">
                <strong>{studyUi.avoidHabits}</strong>
                <ul className="is3-avoid-list">
                  {method.avoid.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ) : (
              tip && (
                <div className="iec-margin-note">
                  <strong>Key habit:</strong> {tip}
                </div>
              )
            )}
          </section>
        ),
      },
      {
        id: 'handoff',
        content: (
          <section className="iec-card iec-card-handoff">
            <h2>Ready for {meta.unit} 1?</h2>
            <p>
              Start with {meta.unit} 1 ({meta.parts[0]?.[0]}) to walk through step-by-step Band 9 models before trying timed practice sets.
            </p>
            <div className="iec-handoff-actions">
              <a className="iec-btn-primary" href={firstPartHref}>
                Start {meta.unit} 1
                <IconArrowRight size={16} />
              </a>
              <a className="iec-btn-secondary" href={practiceHubHref}>
                {practiceHubLabel}
              </a>
            </div>
          </section>
        ),
      },
    ]
  }, [assessmentHeading, details, meta, method, practiceHubLabel, skill, studyUi, tip, track])

  if (!meta || !details) return null

  return (
    <div className="iec-about-page">
      <div className="iec-sticky-bar is-about">
        <a className="iec-back-btn" href={refSkillHref(skill, 'study', { track })}>
          <IconChevronLeft size={17} />
          <span>{meta.name}</span>
        </a>
        <div className="iec-bar-right">
          <button
            type="button"
            className="iec-focus-btn"
            onClick={() => setFocusOpen(true)}
          >
            <IeltsFocusIcon />
            <span>Focus</span>
          </button>
        </div>
      </div>

      <h1 className="iec-about-heading">About {meta.name}</h1>

      {cards.map((card) => (
        <React.Fragment key={card.id}>{card.content}</React.Fragment>
      ))}

      {focusOpen && (
        <IeltsFocusTheater
          title={`About ${meta.name}`}
          slides={cards}
          onClose={() => setFocusOpen(false)}
        />
      )}
    </div>
  )
}

export function RefLessonNav({ skill, mode, part, track, isIntro, onOpenFocus }) {
  const isGt = track === 'gt'
  const meta = getSkillMeta(skill, isGt)
  if (!meta) return null

  const practice = mode === 'practice'

  return (
    <div className="iec-sticky-bar">
      <a className="iec-back-btn" href={refSkillHref(skill, 'study', { track })}>
        <IconChevronLeft size={17} />
        <span>{meta.name}</span>
      </a>

      <RefModeSwitch
        skill={skill}
        practice={practice}
        part={part}
        track={track}
        studyIntro={practice || isIntro}
      />

      <div className="iec-bar-right">
        {!practice && onOpenFocus && (
          <button
            type="button"
            className="iec-focus-btn"
            onClick={onOpenFocus}
          >
            <IeltsFocusIcon />
            <span>Focus</span>
          </button>
        )}
      </div>
    </div>
  )
}

export function RefLessonFoot({ skill, mode, part, track, isShortDrill = false }) {
  const isGt = track === 'gt'
  const meta = getSkillMeta(skill, isGt)
  if (!meta) return null

  const practice = mode === 'practice'
  const nextSkillMap = {
    listening: { label: 'Reading', href: refSkillHref('reading', 'study', { track }) },
    reading: { label: 'Writing', href: refSkillHref('writing', 'study', { track }) },
    writing: { label: 'Speaking', href: refSkillHref('speaking', 'study', { track }) },
    speaking: { label: 'Mock tests', href: refMocksHubHref(track) },
  }

  return (
    <nav className="lesson-foot" aria-label="Continue">
      <a className="text-link" href={refSkillHref(skill, 'study', { track })}>
        <IconArrowLeft size={17} />
        All {meta.name.toLowerCase()}
      </a>

      {practice ? (
        isShortDrill ? (
          <a className="text-link" href={refPartPracticeHref(skill, part, track)}>
            Full sets <IconArrowRight size={17} />
          </a>
        ) : part < meta.parts.length ? (
          <a className="text-link" href={refPartIntroHref(skill, part + 1, track)}>
            {meta.unit} {part + 1} introduction
            <IconArrowRight size={17} />
          </a>
        ) : (
          <a className="text-link" href={nextSkillMap[skill].href}>
            {nextSkillMap[skill].label}
            <IconArrowRight size={17} />
          </a>
        )
      ) : (
        <a className="text-link" href={refPartPracticeHref(skill, part, track)}>
          Practice {meta.unit} {part}
          <IconArrowRight size={17} />
        </a>
      )}
    </nav>
  )
}
