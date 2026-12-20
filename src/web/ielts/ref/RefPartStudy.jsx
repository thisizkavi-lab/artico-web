import React, { useEffect, useId, useRef, useState } from 'react'
import { getOrientationKey, getSkillMeta, REF_PART_INTROS } from './data/refGuideData.js'
import { useRefAudioClip } from './RefAudioPlayer.jsx'
import { IconChevronDown, IconPause, IconVolume2 } from './RefIcons.jsx'
import './ielts-part-study.css'

const KEY_ORDER = ['rejected', 'cue', 'answer']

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

function ExampleCard({ example, skill, showMarks }) {
  const [label, prompt, quote, answer, explanation, audioRange, meta] = example
  const reasonLabel = skill === 'speaking' ? 'Why it works' : skill === 'writing' ? 'Key move' : 'Answer'
  return (
    <article className="part-example-card" aria-label={label}>
      <div className="part-example-source">
        <div className="part-example-top">
          <span className="part-example-tag">{label}</span>
          {audioRange && <ExampleRecording range={audioRange} />}
        </div>
        <p className="part-example-prompt"><PromptLine text={prompt} /></p>
        <blockquote>
          <AnnotatedQuote text={quote} marks={showMarks ? meta?.marks : null} />
        </blockquote>
      </div>
      <div className="part-example-reason">
        <p className="eyebrow">{reasonLabel}</p>
        <strong>{answer}</strong>
        <p>{explanation}</p>
      </div>
    </article>
  )
}

function AnnotationToolbar({ kinds, showMarks, onToggle, skill }) {
  if (!kinds.length) return null
  const labels = getMarkLabels(skill)
  return (
    <div className="part-marks-bar">
      <div className={'part-marks-key' + (showMarks ? '' : ' is-muted')} aria-label="Annotation key">
        {kinds.map((kind) => (
          <span key={kind} className="part-key-item">
            <span className={`part-key-swatch ink-${kind}`} aria-hidden="true" />
            {labels[kind]}
          </span>
        ))}
      </div>
      <button
        type="button"
        className="part-marks-toggle"
        aria-pressed={showMarks}
        onClick={onToggle}
      >
        <span className="slider-dot" aria-hidden="true" />
        Annotations
      </button>
    </div>
  )
}

function PartExamples({ examples, skill, title, main = false, action }) {
  const labelId = useId()
  const [showMarks, setShowMarks] = useState(true)
  const formatItems = examples.filter((item) => item[6]?.group !== 'skill')
  const skillItems = examples.filter((item) => item[6]?.group === 'skill')
  const hasListeningSplit = skill === 'listening' && formatItems.length > 0 && skillItems.length > 0

  const usedKinds = KEY_ORDER.filter((kind) =>
    examples.some((item) => item[6]?.marks?.some(([, k]) => k === kind))
  )

  const sections = hasListeningSplit
    ? [
        { id: 'formats', label: 'Question formats', showHeading: false, items: formatItems },
        { id: 'skill', label: 'Listening skill', showHeading: true, items: skillItems },
      ]
    : [{ id: 'all', label: null, showHeading: false, items: examples }]

  const sectionTitle = main ? title : skill === 'writing' ? 'Task types' : 'Question formats'

  return (
    <section className={'part-short-examples' + (main ? ' is-main-example' : '')} aria-labelledby={labelId}>
      <header className="part-examples-head">
        <div className="part-example-title">
          <h2 id={labelId}>{sectionTitle}</h2>
          {action || (
            <AnnotationToolbar
              kinds={usedKinds}
              showMarks={showMarks}
              onToggle={() => setShowMarks((v) => !v)}
              skill={skill}
            />
          )}
        </div>
        {action && usedKinds.length > 0 && (
          <div className="part-examples-subbar">
            <AnnotationToolbar
              kinds={usedKinds}
              showMarks={showMarks}
              onToggle={() => setShowMarks((v) => !v)}
              skill={skill}
            />
          </div>
        )}
      </header>
      <div className="part-example-groups">
        {sections.map((group) => (
          <div key={group.id} className="part-example-group" aria-label={group.label || undefined}>
            {group.showHeading && (
              <div className="part-example-group-head">
                <h3>{group.label}</h3>
              </div>
            )}
            <div className="part-example-stack">
              {group.items.map((example) => (
                <ExampleCard key={example[0]} example={example} skill={skill} showMarks={showMarks} />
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
  const action = (
    <button ref={button} type="button" className="secondary part-open-room"
      aria-expanded={open} aria-controls={regionId} onClick={() => { focusOnOpen.current = !open; setOpen(!open) }}>
      {open ? 'Close speaking room' : 'Open speaking room'} <IconChevronDown size={17} />
    </button>
  )
  return (
    <>
      <PartExamples examples={examples} skill="speaking" title="Worked example" main action={action} />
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
          initiallyOpen={!isIntro} examples={examples} />
      ) : (
        <>
          <section className="part-worked" aria-label="Worked example">
            <p className="eyebrow part-worked-label">Worked example</p>
            <Body part={part} track={track} />
          </section>
          <PartExamples examples={examples} skill={skill} title="Question formats" />
        </>
      )}
    </div>
  )
}
