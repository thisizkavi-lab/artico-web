import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { getOrientationKey, getSkillMeta, REF_PART_INTROS } from './data/refGuideData.js'
import { useRefAudioClip } from './RefAudioPlayer.jsx'
import {
  refMocksHubHref,
  refPartIntroHref,
  refPartPracticeHref,
  refSkillHref,
} from './refRoutes.js'
import { IconArrowRight, IconChevronDown, IconPause, IconVolume2 } from './RefIcons.jsx'
import { IeltsFocusTheater } from './IeltsFocusTheater.tsx'
import './ielts-part-study.css'

const KEY_ORDER = ['rejected', 'cue', 'answer']

const NEXT_SKILL_MAP = {
  listening: { label: 'Reading', skill: 'reading' },
  reading: { label: 'Writing', skill: 'writing' },
  writing: { label: 'Speaking', skill: 'speaking' },
  speaking: { label: 'Mock tests', skill: 'mock' },
}

function getMarkLabels(skill) {
  if (skill === 'writing' || skill === 'speaking') {
    return { rejected: 'Avoid', cue: 'Signal', answer: 'Key move' }
  }
  return { rejected: 'Distractor', cue: 'Cue', answer: 'Answer' }
}

function AnnotatedQuote({ text, marks }) {
  if (!marks || !marks.length) return text
  const nodes = []
  let cursor = 0
  for (const [phrase, kind] of marks) {
    const idx = text.indexOf(phrase, cursor)
    if (idx < 0) continue
    if (idx > cursor) nodes.push(text.slice(cursor, idx))
    nodes.push(
      <mark key={`${idx}-${kind}`} className={`ink-${kind}`}>
        {phrase}
      </mark>
    )
    cursor = idx + phrase.length
  }
  if (cursor < text.length) nodes.push(text.slice(cursor))
  return <>{nodes}</>
}

function PromptLine({ text }) {
  const limitMatch = text.match(/^(.*?)\s*\((ONE WORD ONLY|A NUMBER ONLY|NO MORE THAN TWO WORDS|A NUMBER AND\/OR ONE WORD|Choose A-D)\)\s*$/)
  const mainText = limitMatch ? limitMatch[1] : text
  const limit = limitMatch ? limitMatch[2] : null
  const segments = mainText.split(/(_{3,})/)
  return (
    <>
      <span>
        {segments.map((part, idx) =>
          /^_{3,}$/.test(part)
            ? <span key={idx} className="part-example-blank" aria-label="blank" />
            : <React.Fragment key={idx}>{part}</React.Fragment>
        )}
      </span>
      {limit && <span className="part-example-limit">{limit}</span>}
    </>
  )
}

function ExampleRecording({ range: [audioId, first, last] }) {
  const clip = useRefAudioClip(audioId)
  if (!clip.track.src || !clip.track.lines[first] || !clip.track.lines[last]) return null
  return (
    <div className="part-recording">
      <button
        type="button"
        className="part-audio-pill"
        aria-pressed={clip.playing}
        onClick={() => clip.playing ? clip.stop() : clip.segment(first, last)}
      >
        {clip.playing ? <IconPause size={14} /> : <IconVolume2 size={14} />}
        <span>{clip.playing ? 'Pause' : 'Listen'}</span>
      </button>
      {clip.problem && <p className="part-recording-note" role="status">{clip.problem}</p>}
    </div>
  )
}

function ExampleCard({ example, skill }) {
  const [label, prompt, quote, answer, explanation, audioRange, meta] = example
  const reasonLabel = skill === 'speaking' ? 'Why it works' : skill === 'writing' ? 'Key move' : 'Answer'
  return (
    <article className="iec-card part-example-card" aria-label={label}>
      <div className="part-example-source">
        <div className="part-example-top">
          <span className="part-example-tag">{label}</span>
          {audioRange && <ExampleRecording range={audioRange} />}
        </div>
        <p className="part-example-prompt"><PromptLine text={prompt} /></p>
        <blockquote>
          <AnnotatedQuote text={quote} marks={meta?.marks} />
        </blockquote>
      </div>
      <div className="part-example-reason">
        <span className="part-example-reason-label">{reasonLabel}</span>
        <strong>{answer}</strong>
        <p>{explanation}</p>
      </div>
    </article>
  )
}

function AnnotationLegend({ kinds, skill }) {
  if (!kinds.length) return null
  const labels = getMarkLabels(skill)
  return (
    <div className="part-marks-key" aria-label="Highlight key">
      {kinds.map((kind) => (
        <span key={kind} className="part-key-item">
          <span className={`part-key-swatch ink-${kind}`} aria-hidden="true" />
          {labels[kind]}
        </span>
      ))}
    </div>
  )
}

function PartBriefCard({ lead, examples, usedKinds, skill }) {
  const tags = examples.map((item) => item[0]).filter(Boolean)
  return (
    <section className="iec-card iec-brief-card">
      <p className="iec-brief-lead">{lead}</p>
      {tags.length > 0 && (
        <div className="iec-fact-pills">
          {tags.map((tag) => (
            <span key={tag} className="iec-fact-pill">
              {tag}
            </span>
          ))}
        </div>
      )}
      {usedKinds.length > 0 && (
        <div className="iec-brief-foot">
          <AnnotationLegend kinds={usedKinds} skill={skill} />
        </div>
      )}
    </section>
  )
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

function PartExamples({ examples, skill, title, main = false, action }) {
  const labelId = useId()
  const formatItems = examples.filter((item) => item[6]?.group !== 'skill')
  const skillItems = examples.filter((item) => item[6]?.group === 'skill')
  const hasListeningSplit = skill === 'listening' && formatItems.length > 0 && skillItems.length > 0

  const sections = hasListeningSplit
    ? [
        { id: 'formats', label: 'Question formats', showHeading: false, items: formatItems },
        { id: 'skill', label: 'Listening skill', showHeading: true, items: skillItems },
      ]
    : [{ id: 'all', label: null, showHeading: false, items: examples }]

  const sectionTitle = main ? title : skill === 'writing' ? 'Task types' : 'Question formats'

  return (
    <section className="iec-example-section" aria-labelledby={labelId}>
      <header className="iec-group-header">
        <h2 id={labelId}>{sectionTitle}</h2>
        {action}
      </header>
      <div className="iec-scroll-stack">
        {sections.map((group) => (
          <div key={group.id} className="part-example-group" aria-label={group.label || undefined}>
            {group.showHeading && (
              <div className="iec-group-header is-sub">
                <h3>{group.label}</h3>
              </div>
            )}
            <div className="iec-scroll-stack">
              {group.items.map((example) => (
                <ExampleCard key={example[0]} example={example} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function PartSpeakingStudy({ Body, part, track, initiallyOpen, examples }) {
  const [open, setOpen] = useState(initiallyOpen)
  const regionId = useId()
  const region = useRef(null)
  const button = useRef(null)
  const focusOnOpen = useRef(false)
  useEffect(() => {
    if (!open || !focusOnOpen.current || !region.current) return
    focusOnOpen.current = false
    region.current.focus({ preventScroll: true })
    region.current.scrollIntoView({ block: 'start' })
  }, [open])

  return (
    <>
      <PartExamples examples={examples} skill="speaking" title="Worked example" main />
      <section id={regionId} className="iec-card iec-room-card" tabIndex={-1} ref={region} aria-label="Interview room">
        <div className="iec-room-bar">
          <div>
            <h2>Speaking room</h2>
            <p>Watch the 3D interview and compare two candidates. Switch to Practice to take a turn yourself.</p>
          </div>
          <button
            ref={button}
            type="button"
            className="iec-btn-secondary part-open-room"
            aria-expanded={open}
            aria-controls={regionId}
            onClick={() => { focusOnOpen.current = !open; setOpen(!open) }}
          >
            {open ? 'Close speaking room' : 'Open speaking room'}
            <IconChevronDown size={16} />
          </button>
        </div>
        {open && (
          <div className="part-room-content">
            <Body part={part} track={track} />
          </div>
        )}
      </section>
    </>
  )
}

export default function RefPartStudy({
  skill,
  part,
  track,
  isIntro,
  Body,
  focusOpen = false,
  onCloseFocus,
}) {
  const isGt = track === 'gt'
  const meta = getSkillMeta(skill, isGt)
  const bank = REF_PART_INTROS[getOrientationKey(skill, isGt)] || REF_PART_INTROS[skill]
  const entry = bank?.[part - 1] || REF_PART_INTROS[skill]?.[part - 1]

  const lead = entry?.[0] || ''
  const examples = entry?.[1] || []
  const isSpeaking = skill === 'speaking'
  const title = meta?.parts[part - 1]?.[0] || `${meta?.unit || 'Part'} ${part}`

  const usedKinds = useMemo(
    () =>
      KEY_ORDER.filter((kind) =>
        examples.some((item) => item[6]?.marks?.some(([, k]) => k === kind))
      ),
    [examples]
  )

  const focusSlides = useMemo(() => {
    if (!focusOpen || !meta || !entry) return []
    const slides = [
      {
        id: 'brief',
        content: (
          <PartBriefCard
            lead={lead}
            examples={examples}
            usedKinds={usedKinds}
            skill={skill}
          />
        ),
      },
    ]
    if (!isSpeaking) {
      slides.push({
        id: 'worked-example',
        content: (
          <section className="iec-card iec-worked-card" aria-label="Worked example">
            <div className="iec-card-top">
              <h2>Worked example</h2>
            </div>
            <Body part={part} track={track} />
          </section>
        ),
      })
    }
    examples.forEach((example, idx) => {
      slides.push({
        id: `example-${idx}`,
        content: <ExampleCard example={example} skill={skill} />,
      })
    })
    if (isSpeaking) {
      slides.push({
        id: 'speaking-room',
        content: (
          <section className="iec-card iec-worked-card" aria-label="Speaking room">
            <Body part={part} track={track} />
          </section>
        ),
      })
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
  }, [Body, entry, examples, focusOpen, isSpeaking, lead, meta, onCloseFocus, part, skill, track, usedKinds])

  if (!entry || !meta) return null

  return (
    <div className={`part-study ${skill}`} data-study-part={skill}>
      <h1 className="iec-part-heading">
        {meta.unit} {part} · {title}
      </h1>

      <div className="iec-scroll-stack">
        <PartBriefCard
          lead={lead}
          examples={examples}
          usedKinds={usedKinds}
          skill={skill}
        />

        {isSpeaking ? (
          <PartSpeakingStudy
            key={String(isIntro)}
            Body={Body}
            part={part}
            track={track}
            initiallyOpen={!isIntro}
            examples={examples}
          />
        ) : (
          <>
            <section className="iec-card iec-worked-card" aria-label="Worked example">
              <div className="iec-card-top">
                <h2>Worked example</h2>
              </div>
              <Body part={part} track={track} />
            </section>
            <PartExamples examples={examples} skill={skill} title="Question formats" />
          </>
        )}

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
