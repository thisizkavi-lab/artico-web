/**
 * Shared Skill Entrance, Part Introduction, Track/Mode Switches,
 * Lesson Sub-Navigation, and Continue Footer for Artico IELTS.
 * Track switch lives only on Home and Overview step 2 (not repeated on Reading/Writing).
 */
import React, { useEffect, useRef, useState } from 'react'
import { REF_ART_SVG } from './refArtSvg.js'
import {
  getOrientationKey,
  getSkillMeta,
  REF_ORIENTATION,
} from './data/refGuideData.js'
import {
  getUnifiedListeningSets,
  getUnifiedReadingSets,
  getUnifiedSpeakingSets,
  getUnifiedWritingSets,
} from './data/refUnifiedBank.js'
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
  IconCheck,
  IconChevronDown,
  IconChevronRight,
  IconPenLine,
  SKILL_ICON_MAP,
} from './RefIcons.jsx'

export function RefTrackSwitch({ isGt, onChange }) {
  return (
    <div className="track switch" role="group" aria-label="IELTS test type">
      {['Academic', 'General Training'].map((label, idx) => {
        const active = isGt === Boolean(idx)
        return (
          <button
            key={label}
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
  return (
    <nav className="switch modes" aria-label="Learning mode">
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
            {isStudy ? 'Study' : 'Practice'}
          </a>
        )
      })}
    </nav>
  )
}

function SkillOrientationBlock({ skill, isGt }) {
  const details = REF_ORIENTATION[getOrientationKey(skill, isGt)]
  if (!details) return null
  return (
    <section className="orientation">
      <div>
        {details.slice(0, 3).map((fact) => (
          <span key={fact}>{fact}</span>
        ))}
      </div>
      <p>{details[3]}</p>
      <details>
        <summary>
          How {skill === 'speaking' || skill === 'writing' ? 'examiners assess you' : 'the test is marked'}
        </summary>
        <p>{details[4]}</p>
      </details>
    </section>
  )
}

function describePracticePart(skill, partNum, isGt) {
  if (skill === 'listening') {
    const sets = getUnifiedListeningSets(partNum)
    const cats = [...new Set(sets.map((s) => s.category))]
    return `${sets.length} sets · 10 questions each · ${cats.join(', ')}`
  }
  if (skill === 'reading') {
    const sets = getUnifiedReadingSets(partNum, isGt)
    const cats = [...new Set(sets.map((s) => s.category))]
    return `${sets.length} sets · ${partNum === 3 ? 14 : 13} questions each · ${cats.join(', ')}`
  }
  if (skill === 'writing') {
    const sets = getUnifiedWritingSets(partNum, isGt)
    const cats = [...new Set(sets.map((s) => s.category))]
    return `${sets.length} prompts · ${cats.join(', ')}`
  }
  const sets = getUnifiedSpeakingSets(partNum)
  return `${sets.length} topic sets · ${sets.slice(0, 4).map((s) => s.category).join(', ')}${sets.length > 4 ? ' & more' : ''}`
}

export function RefSkillEntrance({ skill, practice, track }) {
  const isGt = track === 'gt'
  const meta = getSkillMeta(skill, isGt)
  if (!meta) return null

  const { name, unit, parts, imageKey } = meta

  const practiceHubLabel =
    skill === 'listening' || skill === 'reading'
      ? 'Practice by question type'
      : 'All practice exercises'

  return (
    <div className="index-page">
      <div className={`skill-title ${skill}`}>
        <div>
          <h1>{name}</h1>
        </div>
        <img src={REF_ART_SVG[imageKey]} alt="" />
      </div>

      {practice ? (
        <p style={{ marginBottom: 24, color: 'var(--muted)' }}>
          {skill === 'listening'
            ? 'Choose a part, then pick a set by category. Answer ten questions and replay the exact evidence.'
            : skill === 'reading'
              ? `Choose a ${unit.toLowerCase()} and pick a full exam-length set. Check your answers against exact passage evidence.`
              : skill === 'writing'
                ? 'Choose a task category, write a full response on this device, and review it against a complete Band 8 model.'
                : "Take the candidate's seat facing the examiner. Choose a topic category, prepare your ideas, and record or time your response."}
        </p>
      ) : (
        <SkillOrientationBlock skill={skill} isGt={isGt} />
      )}

      <div className="part-list">
        {parts.map(([title, summary], idx) => {
          const partNum = idx + 1
          const href = practice
            ? refPartPracticeHref(skill, partNum, track)
            : refPartIntroHref(skill, partNum, track)
          return (
            <a key={partNum} href={href}>
              <span>
                {unit} {partNum}
              </span>
              <div>
                <strong>{title}</strong>
                <p>{practice ? describePracticePart(skill, partNum, isGt) : summary}</p>
              </div>
              <IconChevronRight size={21} />
            </a>
          )
        })}
      </div>

      {!practice && (
        <nav className="lesson-foot skill-practice-foot" aria-label="Practice exercises">
          <a className="text-link" href={refSkillHref(skill, 'practice', { track })}>
            {practiceHubLabel}
            <IconArrowRight size={17} />
          </a>
        </nav>
      )}
    </div>
  )
}

export function RefLessonNav({ skill, mode, part, track, isIntro }) {
  const isGt = track === 'gt'
  const meta = getSkillMeta(skill, isGt)
  const triggerRef = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const closeOutside = (e) => {
      if (!triggerRef.current?.parentElement?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  if (!meta) return null
  const IconComp = SKILL_ICON_MAP[skill] || IconBookOpen
  const practice = mode === 'practice'

  return (
    <div className="lesson-nav">
      <div
        className="jump"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false)
            triggerRef.current?.focus()
          }
        }}
      >
        <button
          type="button"
          ref={triggerRef}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <IconComp size={20} />
          {meta.unit} {part}
          <IconChevronDown size={16} />
        </button>

        {open && (
          <nav className="drop" aria-label="Change section">
            {meta.parts.map(([partLabel], idx) => {
              const num = idx + 1
              const href = practice
                ? refPartPracticeHref(skill, num, track)
                : refPartIntroHref(skill, num, track)
              return (
                <a
                  key={num}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={part === num ? 'page' : undefined}
                >
                  <b>
                    {meta.unit} {num}
                  </b>
                  {partLabel}
                  {part === num && <IconCheck size={16} />}
                </a>
              )
            })}
          </nav>
        )}
      </div>

      <RefModeSwitch
        skill={skill}
        practice={practice}
        part={part}
        track={track}
        studyIntro={practice || isIntro}
      />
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
