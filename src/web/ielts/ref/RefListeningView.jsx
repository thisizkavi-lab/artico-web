/**
 * Listening Worked Examples (Parts 1-4) and Shorter Practice Drills.
 * Features synchronized waveform audio, clickable transcript lines, inline
 * rejected/cue/answer tags, letter-by-letter surname spelling (H A Y E S),
 * Form completion vs Multiple choice switching, and animated Sculpture Garden map.
 */
import React, { useEffect, useRef, useState } from 'react'
import { REF_ART_SVG } from './refArtSvg.js'
import {
  REF_BOOKING_MC_OPTIONS,
  REF_LISTENING_PAIRS,
  REF_LISTENING_STUDIES,
} from './data/refListeningData.js'
import { formatRefTime, RefAudioBar, useRefAudioClip } from './RefAudioPlayer.jsx'
import { useRefNotebook } from './RefNotebook.jsx'
import { refPartPracticeHref } from './refRoutes.js'
import {
  IconArrowRight,
  IconAudioLines,
  IconCheck,
  IconChevronDown,
  IconHeadphones,
  IconLightbulb,
  IconNotebook,
  IconPlay,
  IconRotateCcw,
  IconVolume2,
  IconX,
} from './RefIcons.jsx'

const ACOUSTIC_DECODING_TIPS = {
  1: {
    title: 'Part 1 Acoustic Decoding: Names, Numbers & Self-Corrections',
    points: [
      'Expect double letters ("double T") and zero spoken as "oh" in British/Australian postcodes and phone numbers.',
      'Never stop listening after the first figure or day: pivot cues ("Wait, sorry...", "Actually, we moved that to...") replace the initial distractor.',
      'Check singular vs. plural -s by reading the grammar word right before the blank ("a" vs. bare noun).',
    ],
  },
  2: {
    title: 'Part 2 Acoustic Decoding: Anchors, Compass & Old Locations',
    points: [
      'Lock onto the entrance or starting anchor before the audio starts, then trace left/right/opposite/adjacent as the speaker walks.',
      'Watch past-tense traps ("used to be the cafe, which is now...") that describe where a building was before redevelopment.',
      'In British/Australian non-rhotic accents, trailing /r/ softens ("far" sounds like "fah", "park" like "pahk") unless linked to a following vowel.',
    ],
  },
  3: {
    title: 'Part 3 Acoustic Decoding: Polite Veto & Consensus',
    points: [
      'In student-tutor discussions, an early idea is frequently tested and rejected ("That sounds appealing, though...", "True, except...").',
      'Track who holds authority: a tutor gently steering students away from a proposal almost always overrides the student\'s first draft.',
      'Listen for synonym swaps between audio and options ("too costly" -> "budget limit"; "contrast between two sites" -> "their differences").',
    ],
  },
  4: {
    title: 'Part 4 Acoustic Decoding: Continuous Lecture Signposts',
    points: [
      'Part 4 has zero mid-part pause. Read all 10 notes during the opening 30 seconds and circle structural headings ("Early history", "Maintenance").',
      'Lecturers switch from bullet to bullet with explicit signposts ("Turning now to...", "A second difficulty arises...", "Finally...").',
      'Predict the exact word class (noun, adjective, number) needed in each gap before the lecturer reaches that section.',
    ],
  },
}

function AnnotatedText({ text, marks }) {
  if (!marks) return text
  const list = Array.isArray(marks[0]) ? marks : [marks]
  const nodes = []
  let cursor = 0
  for (const [phrase, kind] of list) {
    const idx = text.indexOf(phrase, cursor)
    if (idx < 0) continue
    nodes.push(text.slice(cursor, idx))
    nodes.push(
      <mark key={idx} className={`ink-${kind}`}>
        {phrase}
      </mark>
    )
    cursor = idx + phrase.length
  }
  return (
    <>
      {nodes}
      {text.slice(cursor)}
    </>
  )
}

function ListeningTranscript({ clip, people, marks, item, all, setAll, allowNotes = true }) {
  const openNotebook = useRefNotebook()
  const { script, track, index, playing, segment, id } = clip
  const [showMarks, setShowMarks] = useState(true)
  const listRef = useRef(null)

  useEffect(() => {
    const container = listRef.current
    if (!container || !all || !playing) return
    const active = container.querySelector('.active')
    if (!active) return
    const delta = active.getBoundingClientRect().top - container.getBoundingClientRect().top
    if (delta < 0 || delta + active.offsetHeight > container.clientHeight) {
      container.scrollTop += delta - container.clientHeight / 3
    }
  }, [all, index, playing])

  const startLine = all ? 0 : item.from
  const endLine = all ? script.length - 1 : item.to
  const visible = script.slice(startLine, endLine + 1)
  const [speakerA, speakerB] = people

  return (
    <section className="listen-script">
      <div className="script-heading">
        <h3>{all ? 'Transcript' : 'Listen closely'}</h3>
        <button
          type="button"
          className="clip-play"
          onClick={() => segment(startLine, endLine)}
        >
          <IconPlay size={14} fill="currentColor" />
          Replay {all ? 'all' : 'excerpt'}
        </button>
      </div>

      <div className={`speech-lines${all ? ' complete' : ''}`} ref={listRef}>
        {visible.map(([speaker, text], offset) => {
          const lineIdx = offset + startLine
          const isSpellingRow = id === 'booking' && lineIdx === 7
          if (id === 'booking' && lineIdx >= 8 && lineIdx <= 12) return null

          const isActive =
            playing && (lineIdx === index || (isSpellingRow && index >= 8 && index <= 12))
          const speakerName = speaker === 'A' ? speakerA : speakerB
          const showHeader = offset === 0 || visible[offset - 1][0] !== speaker
          const stamp = formatRefTime(track.lines?.[lineIdx]?.start ?? 0)
          const savedQuote = isSpellingRow ? `${text} H A Y E S` : text

          return (
            <div
              key={lineIdx}
              className={`speech-row${isActive ? ' active' : ''}${showHeader ? ' turn' : ''}`}
            >
              {showHeader && (
                <div className="speaker-label">
                  {speakerA !== speakerB && (
                    <img
                      src={
                        speaker === 'A'
                          ? REF_ART_SVG.avatarReceptionist
                          : REF_ART_SVG.avatarCaller
                      }
                      alt=""
                    />
                  )}
                  {speakerName}
                </div>
              )}

              <button
                type="button"
                className="utterance"
                onClick={() => segment(lineIdx, isSpellingRow ? 12 : lineIdx)}
              >
                <span className="listen-stamp">
                  {isActive ? <IconAudioLines size={17} /> : stamp}
                </span>
                <span>
                  <AnnotatedText text={text} marks={showMarks ? marks?.[lineIdx] : null} />
                </span>
              </button>

              {allowNotes && openNotebook && (
                <button
                  type="button"
                  title="Save this line to your notebook"
                  aria-label={`Save line at ${stamp}`}
                  className="icon-btn save-line"
                  onClick={() =>
                    openNotebook(savedQuote, {
                      id,
                      first: lineIdx,
                      last: isSpellingRow ? 12 : lineIdx,
                    })
                  }
                >
                  <IconNotebook size={16} />
                </button>
              )}

              {isSpellingRow && (
                <div className="letter-track">
                  {'HAYES'.split('').map((letter, lIdx) => (
                    <button
                      key={letter}
                      type="button"
                      aria-label={`Listen to ${letter}`}
                      onClick={() => segment(8 + lIdx)}
                      className={index === 8 + lIdx && playing ? 'sounding' : ''}
                    >
                      {letter}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="script-actions">
        <button
          type="button"
          onClick={() => setShowMarks((v) => !v)}
          aria-pressed={showMarks}
        >
          <span className="slider-dot" />
          Annotations
        </button>
        {(item.from > 0 || item.to < script.length - 1) && (
          <button type="button" onClick={() => setAll(!all)}>
            {all ? 'Show excerpt' : 'Full transcript'}
            <IconChevronDown size={16} />
          </button>
        )}
      </div>
    </section>
  )
}

function InteractiveGardenMap({ clip, reveal, value, onChange }) {
  const answer = clip.id === 'map' ? 'B' : 'A'

  function progress(lineIdx) {
    if (!clip.playing && clip.position === 0) return 1
    const range = clip.track.lines?.[lineIdx]
    if (!range) return 1
    return Math.min(1, Math.max(0, (clip.position - range.start) / (range.end - range.start)))
  }

  const isEast = answer === 'B'
  const y = 290 - 112 * progress(isEast ? 1 : 0)
  const x = isEast ? 260 + 91 * progress(2) + 54 * progress(3) : 260 - 115 * progress(2)

  return (
    <div className="garden">
      <img
        src={REF_ART_SVG.gardenMap}
        alt="From the south gate the path leads north to a fountain. A is west, C is north, the cafe then B and the lake are east."
      />
      {reveal && (
        <svg viewBox="0 0 520 320" aria-hidden="true">
          <path
            d={`M260 290V${y}H${x}`}
            stroke="#1c51c8"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="3 10"
            fill="none"
          />
          <circle r="7" fill="#2358d1" stroke="white" strokeWidth="3" cx={x} cy={y} />
        </svg>
      )}
      {[
        [145, 126],
        [405, 126],
        [260, 50],
      ].map(([px, py], idx) => {
        const letter = 'ABC'[idx]
        return (
          <button
            key={letter}
            type="button"
            style={{ left: `${px / 5.2}%`, top: `${py / 3.2}%` }}
            aria-pressed={letter === value}
            className={reveal ? (letter === answer ? 'correct' : letter === value ? 'wrong' : '') : ''}
            onClick={() => onChange(letter)}
            disabled={reveal && letter !== answer}
          >
            {letter}
          </button>
        )
      })}
    </div>
  )
}

function BookingMultipleChoice({ selected, select }) {
  return (
    <div className="listen-choices reason-options">
      <h3>Why does the caller change his mind about Tuesday?</h3>
      {REF_BOOKING_MC_OPTIONS.map((opt, idx) => (
        <button
          key={opt.text}
          type="button"
          aria-pressed={selected === opt}
          className={selected === opt ? (opt.correct ? 'chosen' : 'misheard') : ''}
          onClick={() => select(opt)}
        >
          <span>{'ABC'[idx]}</span>
          {opt.text}
          {selected === opt && (opt.correct ? <IconCheck size={17} /> : <IconX size={17} />)}
        </button>
      ))}
    </div>
  )
}

function ListeningWorksheet({
  clip,
  data,
  part,
  focus,
  choose,
  practice,
  reveal,
  answers,
  setAnswers,
  review,
  results,
  reset,
  compare,
  changeTask,
  selectedChoice,
  selectChoice,
}) {
  function setField(idx, val) {
    setAnswers((prev) => ({ ...prev, [idx]: val }))
  }

  const art =
    clip.id === 'booking'
      ? REF_ART_SVG.potteryIllustration
      : clip.id === 'pool'
        ? REF_ART_SVG.poolIllustration
        : null

  const eyebrow = [
    '',
    practice ? 'Form & multiple choice' : 'Westside Pottery',
    'Map labelling',
    'Multiple choice',
    'Note completion',
  ][part]

  return (
    <div className={`sheet listen-sheet ls-part${part}`}>
      <div className="listen-sheet-head">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h3>{data.heading}</h3>
        </div>
        {art && <img alt="" src={art} />}
      </div>

      {part === 2 && (
        <InteractiveGardenMap
          clip={clip}
          reveal={reveal}
          value={answers[0]}
          onChange={(letter) => (reveal ? choose(0) : setField(0, letter))}
        />
      )}

      {practice && clip.id === 'booking' && (
        <div className="listen-types" role="group" aria-label="Question type">
          <button type="button" aria-pressed={!compare} onClick={() => changeTask(false)}>
            Form completion
          </button>
          <button type="button" aria-pressed={compare} onClick={() => changeTask(true)}>
            Multiple choice
          </button>
        </div>
      )}

      {compare ? (
        <BookingMultipleChoice selected={selectedChoice} select={selectChoice} />
      ) : (
        data.items.map((item, idx) => {
          const { options, label, answer } = item
          const val = answers[idx]
          const isRight = results[idx]
          const showChoices = !reveal || focus === idx

          if (part === 2 && !reveal) return null

          return (
            <div
              key={idx}
              className={`worksheet-row${reveal && focus === idx ? ' focused' : ''}`}
            >
              {reveal ? (
                <button
                  type="button"
                  className="sheet-row"
                  aria-pressed={focus === idx}
                  onClick={() => choose(idx)}
                >
                  <span className="slot-number">{idx + 1}</span>
                  <span>{label}</span>
                  <span className="sheet-value">
                    {practice && !isRight && <del>{val || 'Blank'}</del>}
                    <strong>{answer}</strong>
                  </span>
                  {practice && isRight ? (
                    <IconCheck size={18} style={{ color: 'var(--green)' }} />
                  ) : (
                    <IconVolume2 size={17} />
                  )}
                </button>
              ) : options ? (
                <strong className="mc-question">
                  {idx + 1}. {label}
                </strong>
              ) : (
                <label className="sheet-row">
                  <span className="slot-number">{idx + 1}</span>
                  <span>{label}</span>
                  <input
                    value={val || ''}
                    autoComplete="off"
                    spellCheck={false}
                    onChange={(e) => setField(idx, e.target.value)}
                    aria-label={label}
                  />
                </label>
              )}

              {!options && !reveal && val?.trim().split(/\s+/).length > 1 && (
                <p className="word-limit" role="status">
                  Use one word for this space.
                </p>
              )}

              {options && showChoices && (
                <div className="listen-choices">
                  {options.map((opt, oIdx) => (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={val === opt}
                      disabled={reveal}
                      onClick={() => setField(idx, opt)}
                      className={
                        reveal ? (answer === opt ? 'chosen' : val === opt ? 'misheard' : '') : ''
                      }
                    >
                      <span>{'ABC'[oIdx]}</span>
                      {opt}
                      {reveal && answer === opt && <IconCheck size={17} />}
                      {reveal && val === opt && !isRight && <IconX size={17} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })
      )}

      {practice && (
        <div className="listen-review">
          {reveal ? (
            <>
              <b role="status">
                {results.filter(Boolean).length} of {results.length} correct
              </b>
              <button type="button" className="text-link" onClick={reset}>
                <IconRotateCcw size={16} />
                Try again
              </button>
            </>
          ) : (
            <button
              type="button"
              className="primary"
              disabled={!data.items.some((_, idx) => answers[idx]?.trim())}
              onClick={review}
            >
              Check answers
              <IconArrowRight size={17} />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function BookingQuestionFormats({ compare, switchTask }) {
  return (
    <div className="booking-formats">
      <div className="listen-types" role="group" aria-label="Question format">
        <button type="button" aria-pressed={!compare} onClick={() => switchTask(false)}>
          Form completion
        </button>
        <button type="button" aria-pressed={compare} onClick={() => switchTask(true)}>
          Multiple choice
        </button>
      </div>
      <p className="listen-study-rule">
        {compare ? (
          <><strong>Choose an option.</strong> Match the reason you hear, even if the option uses different words.</>
        ) : (
          <><strong>Fill each gap.</strong> A name or number is a detail to listen for, not a question format. Notice how the caller spells Hayes.</>
        )}
      </p>
    </div>
  )
}

function PrepListenCard({ part, clip }) {
  const hints = [
    '',
    'A day, a name, and something to pack. Listen for a change of plan before entering the day.',
    'Find the south gate first. Imagine facing the fountain as you listen.',
    'Each student can suggest a different opening. Listen for the one they agree on.',
    'Read the gaps first. Which word would name a material? Which would name an event?',
  ]
  const pct = clip.track.duration ? (100 * clip.position) / clip.track.duration : 0
  return (
    <div className="prep-listen">
      <IconHeadphones size={32} />
      <h3>{clip.playing ? 'Listening...' : 'Listen and answer'}</h3>
      <p>{hints[part]}</p>
      <div className="wave-line">
        <span style={{ width: `${pct}%` }} />
      </div>
      <small>The annotated recording opens after you check your answers.</small>
    </div>
  )
}

export function RefListeningView({ part, practice = false, track = 'academic' }) {
  const audioId = REF_LISTENING_PAIRS[part - 1]?.[practice ? 1 : 0] || 'booking'
  const data = REF_LISTENING_STUDIES[audioId]

  const [focus, setFocus] = useState(0)
  const [showAll, setShowAll] = useState(false)
  const [answers, setAnswers] = useState({})
  const [reveal, setReveal] = useState(!practice)
  const [compare, setCompare] = useState(false)
  const [selectedChoice, setSelectedChoice] = useState(null)

  const clip = useRefAudioClip(audioId, reveal)
  const sectionRef = useRef(null)

  useEffect(() => {
    setFocus(0)
    setShowAll(false)
    setAnswers({})
    setReveal(!practice)
    setCompare(false)
    setSelectedChoice(null)
  }, [audioId, practice])

  const activeItem = compare ? selectedChoice || data.items[0] : data.items[focus]
  const results = data.items.map(
    (item, idx) => answers[idx]?.trim().toLowerCase() === item.answer.toLowerCase()
  )

  useEffect(() => {
    if (!clip.playing || clip.index < 0 || !reveal) return
    if (compare) {
      if (clip.index < activeItem.from || clip.index > activeItem.to) setShowAll(true)
      return
    }
    const nextIdx = data.items.findIndex((item) => clip.index <= item.to)
    if (nextIdx !== -1) setFocus(nextIdx)
    if (clip.index < data.items[0].from) setShowAll(true)
  }, [clip.index, clip.playing, reveal])

  function keepMobileRowVisible() {
    if (audioId !== 'booking' || typeof window === 'undefined') return
    if (!window.matchMedia('(max-width: 840px)').matches) return
    requestAnimationFrame(() => {
      const root = sectionRef.current
      if (!root) return
      const target = root.querySelector(
        '.sheet-row[aria-pressed="true"], .reason-options [aria-pressed="true"]'
      )
      if (!target) return
      const audioEl = root.querySelector('.audio-frame')
      const noteEl = root.querySelector('.listen-explanation')
      if (!audioEl || !noteEl) return
      const topDelta = target.getBoundingClientRect().top - audioEl.offsetHeight - 12
      const botDelta = noteEl.getBoundingClientRect().bottom - window.innerHeight + 16
      const shift = Math.min(topDelta, botDelta)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (shift > 0) {
        const scroller = !practice && root.closest('.aw-viewport')
        if (scroller) scroller.scrollBy({ top: shift, behavior: reduced ? 'instant' : 'smooth' })
        else window.scrollBy({ top: shift, behavior: reduced ? 'instant' : 'smooth' })
      }
    })
  }

  function chooseItem(idx) {
    setShowAll(false)
    setFocus(idx)
    const { from, to } = data.items[idx]
    clip.segment(from, to)
    keepMobileRowVisible()
  }

  function switchTask(isMc) {
    clip.stop()
    setFocus(0)
    setSelectedChoice(null)
    setShowAll(false)
    setCompare(isMc)
  }

  function pickChoice(opt) {
    setSelectedChoice(opt)
    setShowAll(false)
    clip.segment(opt.from, opt.to)
    keepMobileRowVisible()
  }

  function handleReview() {
    clip.stop()
    setReveal(true)
    setFocus(Math.max(0, results.indexOf(false)))
    sectionRef.current?.scrollIntoView?.({ block: 'start' })
  }

  function handleReset() {
    clip.stop()
    clip.seek(0)
    setAnswers({})
    setFocus(0)
    setShowAll(false)
    setReveal(false)
    sectionRef.current?.scrollIntoView?.({ block: 'start' })
  }

  const subtitle = compare
    ? 'Select an option to hear the relevant lines and see how the wording compares.'
    : data.guide
  const coachTitle = compare
    ? selectedChoice?.correct
      ? "That's the reason"
      : selectedChoice
        ? 'Listen again'
        : 'Listen for the reason'
    : activeItem.concept
  const coachBody = compare
    ? selectedChoice?.message ||
      'You already know the day he chose. Now listen for why he changed it. The answer can use different words.'
    : activeItem.why

  return (
    <section className="listen" ref={sectionRef}>
      <div className="lesson-intro">
        <h2>{data.title}</h2>
        <p>{subtitle}</p>
      </div>

      {!practice && audioId === 'booking' && <BookingQuestionFormats compare={compare} switchTask={switchTask} />}
      <RefAudioBar clip={clip} />

      <div
        className={`spread listen-body${reveal ? '' : ' attempting'}${
          part === 2 ? ' route-map' : ''
        }`}
      >
        {reveal ? (
          <ListeningTranscript
            clip={clip}
            item={activeItem}
            all={showAll}
            setAll={setShowAll}
            people={data.people}
            marks={data.marks}
          />
        ) : (
          <PrepListenCard part={part} clip={clip} />
        )}

        <aside>
          <ListeningWorksheet
            clip={clip}
            data={data}
            part={part}
            focus={focus}
            choose={chooseItem}
            practice={practice}
            reveal={reveal}
            answers={answers}
            setAnswers={setAnswers}
            review={handleReview}
            results={results}
            reset={handleReset}
            compare={compare}
            changeTask={switchTask}
            selectedChoice={selectedChoice}
            selectChoice={pickChoice}
          />

          {reveal && (
            <div className="listen-explanation note" aria-live="polite" key={coachTitle}>
              <IconLightbulb size={20} />
              <div>
                <b>{coachTitle}</b>
                <p>{coachBody}</p>
                {!practice &&
                  !compare &&
                  (focus < data.items.length - 1 ? (
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => chooseItem(focus + 1)}
                    >
                      Next · {data.items[focus + 1].label} <IconArrowRight size={15} />
                    </button>
                  ) : part === 1 ? (
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => switchTask(true)}
                    >
                      Next · Multiple choice <IconArrowRight size={15} />
                    </button>
                  ) : (
                    <a className="text-link" href={refPartPracticeHref('listening', part, track)}>
                      Try Set 1 <IconArrowRight size={15} />
                    </a>
                  ))}
                {compare && selectedChoice?.correct && (
                  <a className="text-link" href={refPartPracticeHref('listening', 1, track)}>
                    Try Set 1 <IconArrowRight size={15} />
                  </a>
                )}
              </div>
            </div>
          )}
        </aside>
      </div>

      {!practice && ACOUSTIC_DECODING_TIPS[part] && (
        <aside className="iec-study-callout" aria-label={ACOUSTIC_DECODING_TIPS[part].title}>
          <h3>{ACOUSTIC_DECODING_TIPS[part].title}</h3>
          <ul>
            {ACOUSTIC_DECODING_TIPS[part].points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </aside>
      )}
    </section>
  )
}
