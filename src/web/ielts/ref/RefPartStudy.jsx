import React, { useEffect, useId, useRef, useState } from 'react'
import { getOrientationKey, getSkillMeta, REF_PART_INTROS } from './data/refGuideData.js'
import { useRefAudioClip } from './RefAudioPlayer.jsx'
import { IconChevronDown, IconPause, IconVolume2 } from './RefIcons.jsx'
import './ielts-part-study.css'

function ExampleRecording({ range: [audioId, first, last] }) {
  const clip = useRefAudioClip(audioId)
  if (!clip.track.src || !clip.track.lines[first] || !clip.track.lines[last]) return null
  return (
    <div className="part-recording">
      <button
        type="button"
        className="secondary"
        onClick={() => clip.playing ? clip.stop() : clip.segment(first, last)}
      >
        {clip.playing ? <IconPause size={17} /> : <IconVolume2 size={17} />}
        {clip.playing ? 'Pause recording' : 'Hear the example'}
      </button>
      {clip.problem && <p role="status">{clip.problem} You can read the example below.</p>}
    </div>
  )
}

function ExampleCard({ example, main }) {
  const [label, heading, prompt, quote, answer, explanation, audioRange, meta] = example
  return (
    <article className="part-example-card" aria-label={label}>
      <div className="part-example-source">
        <span className="part-example-tag">{label}</span>
        <h3>{heading}</h3>
        {meta?.rule && <p className="part-example-rule">{meta.rule}</p>}
        <p className="part-example-prompt">{prompt}</p>
        {audioRange && <ExampleRecording range={audioRange} />}
        <blockquote>{quote}</blockquote>
      </div>
      <div className="part-example-reason">
        <p className="eyebrow">{main ? 'Why it works' : 'Answer and reason'}</p>
        <strong>{answer}</strong>
        <p>{explanation}</p>
        {meta?.trap && (
          <div className="part-example-trap">
            <p className="eyebrow">Common trap</p>
            <p>{meta.trap}</p>
          </div>
        )}
      </div>
    </article>
  )
}

function PartExamples({ examples, skill, part, unit, title, main = false, action }) {
  const labelId = useId()
  const formatItems = examples.filter((item) => item[7]?.group !== 'skill')
  const skillItems = examples.filter((item) => item[7]?.group === 'skill')
  const hasListeningSplit = skill === 'listening' && formatItems.length > 0 && skillItems.length > 0
  const sections = hasListeningSplit
    ? [
        {
          id: 'formats',
          heading: 'Question formats',
          note: `Common question types introduced in Part ${part}.`,
          items: formatItems,
        },
        {
          id: 'skill',
          heading: 'Listening skill',
          note: `A core habit that helps across Part ${part}.`,
          items: skillItems,
        },
      ]
    : [{ id: 'all', heading: null, note: null, items: examples }]

  const sectionTitle = main
    ? title
    : skill === 'writing'
      ? 'Task types'
      : hasListeningSplit
        ? 'Question formats and skills'
        : 'Question formats'

  return (
    <section className={'part-short-examples' + (main ? ' is-main-example' : '')} aria-labelledby={labelId}>
      <header>
        <div className="part-example-title">
          <h2 id={labelId}>{sectionTitle}</h2>
          {action}
        </div>
        {!main && <p>{skill === 'listening'
          ? `Understand each format, hear a real example and spot the common trap in Part ${part}.`
          : skill === 'reading'
            ? `Understand each format, see how the evidence works and avoid common traps. Formats can appear in any ${unit.toLowerCase()}.`
            : `Understand each task type, study a focused example and avoid common traps.`}</p>}
      </header>
      <div className="part-example-groups">
        {sections.map((group) => (
          <div key={group.id} className="part-example-group" aria-label={group.heading || undefined}>
            {group.heading && (
              <div className="part-example-group-head">
                <h3>{group.heading}</h3>
                {group.note && <p>{group.note}</p>}
              </div>
            )}
            <div className="part-example-stack">
              {group.items.map((example) => (
                <ExampleCard key={example[0]} example={example} main={main} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function PartSpeakingStudy({ Body, part, track, initiallyOpen, examples, unit }) {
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
  const action = (
    <button ref={button} type="button" className="secondary part-open-room"
      aria-expanded={open} aria-controls={regionId} onClick={() => { focusOnOpen.current = !open; setOpen(!open) }}>
      {open ? 'Close speaking room' : 'Open speaking room'} <IconChevronDown size={17} />
    </button>
  )
  return (
    <>
      <PartExamples examples={examples} skill="speaking" part={part} unit={unit} title="Worked example" main action={action} />
      <section id={regionId} className="part-room" tabIndex={-1} hidden={!open} ref={region}
        aria-label="Interview room">
        {open && <>
          <div className="part-room-intro">
            <div>
              <h2>Speaking room</h2>
              <p>Watch the interview and compare two candidates. To take a turn yourself, switch to Practice.</p>
            </div>
            <button type="button" className="text-link" onClick={() => {
              setOpen(false)
              button.current?.focus()
            }}>Return to the example</button>
          </div>
          <div className="part-room-content"><Body part={part} track={track} /></div>
        </>}
      </section>
    </>
  )
}

export default function RefPartStudy({ skill, part, track, isIntro, Body }) {
  const isGt = track === 'gt'
  const meta = getSkillMeta(skill, isGt)
  const bank = REF_PART_INTROS[getOrientationKey(skill, isGt)] || REF_PART_INTROS[skill]
  const entry = bank?.[part - 1] || REF_PART_INTROS[skill]?.[part - 1]
  if (!entry || !meta) return null

  const [lead, examples] = entry
  const isSpeaking = skill === 'speaking'
  const title = meta.parts[part - 1]?.[0] || `${meta.unit} ${part}`
  return (
    <div className={`part-study ${skill}`} data-study-part={skill}>
      <header className="part-study-heading">
        <p className="eyebrow">{meta.name} · {meta.unit} {part}</p>
        <h1>{title}</h1>
        <p>{lead}</p>
      </header>
      {isSpeaking ? (
        <PartSpeakingStudy key={String(isIntro)} Body={Body} part={part} track={track}
          initiallyOpen={!isIntro} examples={examples} unit={meta.unit} />
      ) : (
        <>
          <section className="part-worked" aria-label="Worked example">
            <p className="eyebrow part-worked-label">Worked example</p>
            <Body part={part} track={track} />
          </section>
          <PartExamples examples={examples} skill={skill} part={part} unit={meta.unit} title="Short examples" />
        </>
      )}
    </div>
  )
}
