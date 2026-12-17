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

function PartExamples({ examples, skill, part, unit, title, main = false, action }) {
  const [selection, setSelection] = useState(0)
  const panel = useId()
  const labelId = useId()
  const [label, heading, prompt, quote, answer, explanation, audioRange] = examples[selection]
  const booking = skill === 'listening' && part === 1
  const item = (choice, index) => (
    <button key={choice} type="button" aria-pressed={index === selection} aria-controls={panel}
      onClick={() => setSelection(index)}>{choice}</button>
  )

  return (
    <section className={'part-short-examples' + (main ? ' is-main-example' : '')} aria-labelledby={labelId}>
      <header>
        <div className="part-example-title">
          <h2 id={labelId}>{title}</h2>
          {action}
        </div>
        {!main && <p>{booking
          ? 'Revisit a detail from the recording.'
          : skill === 'reading'
            ? `These question types can appear in any ${unit.toLowerCase()}.`
            : 'Compare another way to approach the task.'}</p>}
      </header>
      <div className="part-example-picker">
        {booking ? <>
          <div role="group" aria-label="Question formats"><span>Question formats</span>
            {item(examples[0][0], 0)}{item(examples[2][0], 2)}
          </div>
          <div role="group" aria-label="Listening skill"><span>Listening skill</span>
            {item(examples[1][0], 1)}
          </div>
        </> : (
          <div role="group" aria-label="Choose an example">
            {examples.map(([choice], index) => item(choice, index))}
          </div>
        )}
      </div>
      <article className="part-example-card" id={panel} aria-label={label}>
        <div className="part-example-source">
          <h3>{heading}</h3>
          <p className="part-example-prompt">{prompt}</p>
          {audioRange && <ExampleRecording key={selection} range={audioRange} />}
          <blockquote>{quote}</blockquote>
        </div>
        <div className="part-example-reason">
          <p className="eyebrow">{main ? 'Why it works' : 'Answer and reason'}</p>
          <strong>{answer}</strong>
          <p>{explanation}</p>
        </div>
      </article>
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
