import React, { useMemo } from 'react'
import { getSkillMeta } from './data/refGuideData.js'
import {
  refMocksHubHref,
  refPartIntroHref,
  refPartPracticeHref,
  refSkillHref,
} from './refRoutes.js'
import { IconArrowRight } from './RefIcons.jsx'
import { IeltsFocusTheater } from './IeltsFocusTheater.tsx'
import { ListeningMethodCard, ListeningStudyHub, ListeningWalkthroughCard } from '../study/ListeningStudyHub'
import { ReadingMethodCard, ReadingStudyHub, ReadingWalkthroughCard } from '../study/ReadingStudyHub'
import { WritingMethodCard, WritingModelsCard, WritingStudyHub } from '../study/WritingStudyHub'
import { SpeakingMethodCard, SpeakingModelsCard, SpeakingStudyHub } from '../study/SpeakingStudyHub'
import './ielts-part-study.css'

const NEXT_SKILL_MAP = {
  listening: { label: 'Reading', skill: 'reading' },
  reading: { label: 'Writing', skill: 'writing' },
  writing: { label: 'Speaking', skill: 'speaking' },
  speaking: { label: 'Mock tests', skill: 'mock' },
}

function PartHandoffCard({ skill, meta, part, track, onCloseFocus }) {
  const nextSkill = NEXT_SKILL_MAP[skill]
  const nextHref =
    part < meta.parts.length
      ? refPartIntroHref(skill, part + 1, track)
      : nextSkill?.skill === 'mock'
        ? refMocksHubHref(track)
        : refSkillHref(nextSkill?.skill || 'reading', 'study', { track })
  const nextLabel =
    part < meta.parts.length
      ? `Next: ${meta.unit} ${part + 1}`
      : `Next: ${nextSkill?.label || 'Reading'}`

  return (
    <section className="iec-card iec-card-handoff">
      <h2>Ready to practice {meta.unit} {part}?</h2>
      <p>
        Apply what you studied in timed exam sets for {meta.unit} {part}, or move on to the next section.
      </p>
      <div className="iec-handoff-actions">
        <a
          className="iec-btn-primary"
          href={refPartPracticeHref(skill, part, track)}
          onClick={onCloseFocus}
        >
          Practice {meta.unit} {part}
          <IconArrowRight size={16} />
        </a>
        <a
          className="iec-btn-secondary"
          href={nextHref}
          onClick={onCloseFocus}
        >
          {nextLabel}
        </a>
        {onCloseFocus ? (
          <button type="button" className="iec-btn-ghost" onClick={onCloseFocus}>
            Back to scroll
          </button>
        ) : (
          <a className="iec-btn-ghost" href={refSkillHref(skill, 'study', { track })}>
            All {meta.name.toLowerCase()}
          </a>
        )}
      </div>
    </section>
  )
}

export default function RefPartStudy({
  skill,
  part,
  track,
  focusOpen = false,
  onCloseFocus,
}) {
  const isGt = track === 'gt'
  const meta = getSkillMeta(skill, isGt)
  const title = meta?.parts[part - 1]?.[0] || `${meta?.unit || 'Part'} ${part}`

  const studyHub = useMemo(() => {
    if (skill === 'listening') return <ListeningStudyHub part={part} />
    if (skill === 'reading') return <ReadingStudyHub part={part} track={track} />
    if (skill === 'writing') return <WritingStudyHub part={part} track={track} />
    if (skill === 'speaking') return <SpeakingStudyHub part={part} />
    return null
  }, [skill, part, track])

  const focusSlides = useMemo(() => {
    if (!focusOpen || !meta) return []
    const slides = []
    if (skill === 'listening') {
      slides.push(
        { id: 'listening-method', content: <ListeningMethodCard part={part} /> },
        { id: 'listening-walkthrough', content: <ListeningWalkthroughCard part={part} /> },
      )
    } else if (skill === 'reading') {
      slides.push(
        { id: 'reading-method', content: <ReadingMethodCard part={part} track={track} /> },
        { id: 'reading-walkthrough', content: <ReadingWalkthroughCard part={part} track={track} /> },
      )
    } else if (skill === 'writing') {
      slides.push(
        { id: 'writing-method', content: <WritingMethodCard part={part} track={track} /> },
        { id: 'writing-models', content: <WritingModelsCard part={part} track={track} /> },
      )
    } else if (skill === 'speaking') {
      slides.push(
        { id: 'speaking-method', content: <SpeakingMethodCard part={part} /> },
        { id: 'speaking-models', content: <SpeakingModelsCard part={part} /> },
      )
    }
    slides.push({
      id: 'handoff',
      content: (
        <PartHandoffCard
          skill={skill}
          meta={meta}
          part={part}
          track={track}
          onCloseFocus={onCloseFocus}
        />
      ),
    })
    return slides
  }, [focusOpen, meta, onCloseFocus, part, skill, track])

  if (!meta) return null

  return (
    <div className={`part-study ${skill}`} data-study-part={skill}>
      <h1 className="iec-part-heading">
        {meta.unit} {part} · {title}
      </h1>

      <div className="iec-scroll-stack">
        {studyHub}

        <PartHandoffCard
          skill={skill}
          meta={meta}
          part={part}
          track={track}
        />
      </div>

      {focusOpen && onCloseFocus && (
        <IeltsFocusTheater
          title={`${meta.unit} ${part} · ${title}`}
          slides={focusSlides}
          onClose={onCloseFocus}
        />
      )}
    </div>
  )
}
