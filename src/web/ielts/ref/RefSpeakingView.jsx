/**
 * Speaking Study (observed 3D interview with Luke 7-8 / Sam 5-6, Part 2
 * Watch preparation + Skip to answer, 7 cameras, Language notes)
 * AND Speaking Practice (large cinematic Candidate's Seat 3D Examiner room,
 * categorized topic sets across Parts 1-3, replayable prompt, optional Part 2
 * prep timer & notes, local recorder with denied-permission fallback).
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  REF_SPEAKING_CANDIDATES,
  REF_SPEAKING_NOTES,
  REF_SPEAKING_PARTS,
} from './data/refSpeakingData.js'
import { getUnifiedSpeakingSets } from './data/refUnifiedBank.js'
import { formatRefTime, useRefAudioClip } from './RefAudioPlayer.jsx'
import { SpeakingStudio3D } from './studio/LazySpeakingStudio3D.jsx'
import {
  IconChevronRight,
  IconClock,
  IconMaximize,
  IconMic,
  IconPause,
  IconPlay,
  IconRotateCcw,
  IconSquare,
  IconVolume2,
} from './RefIcons.jsx'

function AnnotatedSpeakingLine({ text, mark }) {
  const [phrase, , , fix] = mark || []
  if (!phrase || !text.includes(phrase)) return text
  const idx = text.indexOf(phrase)
  const isNeutral = [
    'Practical skills are useful',
    'very nervous',
    'listen to music',
    'they need to cook',
  ].includes(phrase)

  return (
    <>
      {text.slice(0, idx)}
      {fix ? (
        <>
          <del>{phrase}</del> <em>{fix}</em>
        </>
      ) : isNeutral ? (
        <u>{phrase}</u>
      ) : (
        <em>{phrase}</em>
      )}
      {text.slice(idx + phrase.length)}
    </>
  )
}

function SpeakingStudyPlayer({ candidateIndex, part, content }) {
  const audioId = candidateIndex ? `sam${part}` : part === 2 ? 'longturn' : `s${part}`
  const clip = useRefAudioClip(audioId)

  const [camera, setCamera] = useState('director')
  const [showNotes, setShowNotes] = useState(false)
  const [showTranscript, setShowTranscript] = useState(true)
  const [prepSec, setPrepSec] = useState(null)
  const [prepRunning, setPrepRunning] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const prepStartRef = useRef(0)
  const turnsRef = useRef(null)
  const answerStart = clip.track.lines?.[1]?.start ?? 0
  const autoPrepRef = useRef(part === 2)

  const inPrep = prepSec !== null
  const isPlaying = inPrep ? prepRunning : clip.playing
  const activeLineIdx = inPrep ? 0 : Math.max(0, clip.index)
  const lineNote = REF_SPEAKING_NOTES[audioId]?.[activeLineIdx - 1]
  const examinerPrompt = clip.script[0]?.[1] || ''
  const totalDuration = clip.track.duration + (part === 2 ? 60 : 0)
  const timelinePos = inPrep
    ? answerStart + prepSec
    : clip.position + (part === 2 && clip.position >= answerStart ? 60 : 0)

  function skipToAnswer() {
    autoPrepRef.current = false
    setPrepSec(null)
    setPrepRunning(false)
    clip.seek(answerStart)
    if (!clip.playing) clip.toggle()
  }

  function playFromLine(lineIdx) {
    const start = clip.track.lines?.[lineIdx]?.start ?? 0
    setPrepSec(null)
    setPrepRunning(false)
    autoPrepRef.current = lineIdx === 0 && part === 2
    clip.seek(start)
    if (!clip.playing) clip.toggle()
  }

  function startPrep() {
    clip.stop()
    autoPrepRef.current = false
    prepStartRef.current = performance.now()
    setPrepSec(0)
    setPrepRunning(true)
  }

  function togglePlay() {
    if (inPrep) {
      prepStartRef.current = performance.now() - prepSec * 1000
      setPrepRunning((v) => !v)
    } else if (clip.position >= clip.track.duration - 0.08) {
      playFromLine(0)
    } else {
      clip.toggle()
    }
  }

  function scrubTo(targetSec) {
    const wasPlaying = isPlaying
    if (part === 2 && targetSec >= answerStart && targetSec < answerStart + 60) {
      clip.stop()
      prepStartRef.current = performance.now() - (targetSec - answerStart) * 1000
      setPrepSec(targetSec - answerStart)
      setPrepRunning(wasPlaying)
    } else {
      setPrepSec(null)
      setPrepRunning(false)
      autoPrepRef.current = part === 2 && targetSec < answerStart
      const realAudioSec = targetSec - (part === 2 && targetSec >= answerStart + 60 ? 60 : 0)
      clip.seek(Math.max(0, realAudioSec))
      if (wasPlaying && !clip.playing && targetSec < totalDuration) clip.toggle()
    }
  }

  useEffect(() => {
    const line0End = clip.track.lines?.[0]?.end
    if (autoPrepRef.current && clip.playing && line0End && clip.position >= line0End) {
      startPrep()
    }
  }, [clip.position, clip.playing])

  useEffect(() => {
    if (!prepRunning) return undefined
    const timer = setInterval(() => {
      const elapsed = (performance.now() - prepStartRef.current) / 1000
      if (elapsed >= 60) {
        clearInterval(timer)
        skipToAnswer()
      } else {
        setPrepSec(elapsed)
      }
    }, 70)
    const pauseOnNotebook = () => setPrepRunning(false)
    window.addEventListener('artico-notebook', pauseOnNotebook)
    return () => {
      clearInterval(timer)
      window.removeEventListener('artico-notebook', pauseOnNotebook)
    }
  }, [prepRunning])

  useEffect(() => {
    const box = turnsRef.current
    if (!box) return
    const active = box.querySelector('[aria-current="true"]')
    if (!active) return
    if (
      active.offsetTop < box.scrollTop ||
      active.offsetTop + active.offsetHeight > box.scrollTop + box.clientHeight
    ) {
      box.scrollTo({ top: Math.max(0, active.offsetTop - 12), behavior: 'smooth' })
    }
  }, [activeLineIdx, inPrep, showTranscript])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setExpanded(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const cameraOptions = {
    director: 'Auto camera',
    wide: 'Wide shot',
    examiner: 'Examiner',
    candidate: 'Candidate',
    shoulder: "Over examiner's shoulder",
    reverse: "Over candidate's shoulder",
    ...(part === 2 ? { card: 'Cue card', pencil: 'Notes' } : {}),
  }

  return (
    <div className={`studio ${showTranscript ? '' : 'cinema '}${expanded ? 'expanded' : ''}`}>
      <div className="viewfinder">
        <div className="footage">
          <SpeakingStudio3D
            person={candidateIndex ? 'sam' : 'luke'}
            state={{
              view: camera,
              phase: inPrep ? 'prep' : activeLineIdx ? 'answer' : 'question',
              prep: prepSec || 0,
              active: clip.playing ? (activeLineIdx ? 'candidate' : 'examiner') : null,
              position: clip.position,
              id: audioId,
              part,
            }}
          />
          <button
            type="button"
            className={`film-start ${isPlaying ? 'on' : ''}`}
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause demonstration' : 'Play demonstration'}
          >
            {!isPlaying && timelinePos < 0.05 && ['director', 'wide'].includes(camera) && (
              <IconPlay fill="currentColor" size={22} />
            )}
          </button>

          {inPrep && (
            <div className="film-clock">
              Preparation · {formatRefTime(Math.ceil(60 - prepSec))}
            </div>
          )}

          {!showTranscript && (
            <div className="subtitle">
              {inPrep ? examinerPrompt : clip.script[activeLineIdx]?.[1]}
            </div>
          )}
        </div>

        <div className="scrub">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <IconPause size={20} fill="currentColor" />
            ) : (
              <IconPlay size={20} fill="currentColor" />
            )}
          </button>
          <input
            aria-label="Interview timeline"
            type="range"
            min={0}
            step="0.02"
            value={timelinePos}
            max={totalDuration}
            onChange={(e) => scrubTo(Number(e.target.value))}
          />
          <small>
            {formatRefTime(timelinePos)} / {formatRefTime(totalDuration)}
          </small>
          <button
            type="button"
            aria-label={expanded ? 'Exit large view' : 'Large view'}
            onClick={() => setExpanded((v) => !v)}
          >
            <IconMaximize size={17} />
          </button>
        </div>

        <div className="film-options">
          <select
            aria-label="Camera angle"
            value={camera}
            onChange={(e) => setCamera(e.target.value)}
          >
            {Object.entries(cameraOptions).map(([val, label]) => (
              <option key={val} value={val}>
                {label}
              </option>
            ))}
          </select>

          {part === 2 && (
            <button type="button" onClick={inPrep ? skipToAnswer : startPrep}>
              {inPrep ? 'Skip to answer' : 'Watch preparation'}
            </button>
          )}

          <button type="button" onClick={() => setShowTranscript((v) => !v)}>
            {showTranscript ? 'Hide transcript' : 'Transcript'}
          </button>
        </div>

        {clip.problem && <p role="alert">{clip.problem}</p>}
      </div>

      {showTranscript && (
        <div className="transcript-panel">
          {inPrep ? (
            <div className="preparing">
              <h3>{examinerPrompt}</h3>
              <p>You should say</p>
              <ul>
                {content.cue.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <p>
                Watch how {REF_SPEAKING_CANDIDATES[candidateIndex]} uses keywords to remember the
                order of the story.
              </p>
              <button type="button" className="text-link" onClick={skipToAnswer}>
                Start answer <IconChevronRight size={16} />
              </button>
            </div>
          ) : (
            <>
              <div className="trans-head">
                <h3>Transcript</h3>
                <button
                  type="button"
                  aria-pressed={showNotes}
                  onClick={() => setShowNotes((v) => !v)}
                >
                  Language notes
                </button>
              </div>
              <div className="turns" ref={turnsRef}>
                {clip.script.map(([, text], idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => playFromLine(idx)}
                    aria-current={activeLineIdx === idx ? 'true' : undefined}
                  >
                    {idx < 2 && (
                      <b>{idx === 0 ? 'Examiner' : REF_SPEAKING_CANDIDATES[candidateIndex]}</b>
                    )}
                    <span>
                      {showNotes && idx ? (
                        <AnnotatedSpeakingLine
                          text={text}
                          mark={REF_SPEAKING_NOTES[audioId]?.[idx - 1]}
                        />
                      ) : (
                        text
                      )}
                    </span>
                    <IconVolume2 size={15} />
                  </button>
                ))}
              </div>
              {showNotes ? (
                <div className="explain-turn">
                  <strong>{lineNote ? lineNote[1] : 'Listen for the task'}</strong>
                  <p>{lineNote ? lineNote[2] : content.aim}</p>
                  {lineNote && content.alternative && (
                    <details>
                      <summary>Another possible answer</summary>
                      <p>{content.alternative}</p>
                    </details>
                  )}
                </div>
              ) : (
                <p className="film-hint">
                  Select a line to hear it again. Turn on language notes to see how the answer
                  works.
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

function SpeakingStudyView({ part, content }) {
  const [candidateIndex, setCandidateIndex] = useState(0)
  return (
    <>
      <header className="studio-intro">
        <div>
          <h2>{content.topic}</h2>
          <p>{content.aim}</p>
        </div>
        <div className="actor-select">
          <div role="group" aria-label="Compare example answers">
            {REF_SPEAKING_CANDIDATES.map((name, idx) => (
              <button
                key={name}
                type="button"
                onClick={() => setCandidateIndex(idx)}
                aria-pressed={idx === candidateIndex}
              >
                {name} · {idx ? '5-6' : '7-8'}
              </button>
            ))}
          </div>
          <small>Illustrative bands</small>
        </div>
      </header>
      <SpeakingStudyPlayer
        key={`${part}-${candidateIndex}`}
        candidateIndex={candidateIndex}
        part={part}
        content={content}
      />
    </>
  )
}

function usePromptPlayer(track) {
  const audioRef = useRef(null)
  const rafRef = useRef(null)
  const [current, setCurrent] = useState(null)
  const [error, setError] = useState(false)

  function stop() {
    cancelAnimationFrame(rafRef.current)
    audioRef.current?.pause()
    setCurrent(null)
  }

  useEffect(() => {
    window.addEventListener('artico-notebook', stop)
    return () => {
      window.removeEventListener('artico-notebook', stop)
      stop()
    }
  }, [track?.src])

  function play(fromLine = 0, toLine = fromLine) {
    stop()
    if (!track?.src || !track.lines?.[fromLine] || !track.lines?.[toLine]) return
    if (current?.startIndex === fromLine && current?.endIndex === toLine) return
    document.querySelector('.sp-record audio')?.pause()
    const audio = audioRef.current || (audioRef.current = new Audio(track.src))
    if (audio.src !== new URL(track.src, window.location.href).href) {
      audio.src = track.src
    }
    const startSec = Math.max(0, track.lines[fromLine].start - 0.06)
    const endSec = track.lines[toLine].end + 0.04
    audio.currentTime = startSec
    setError(false)
    audio.play().catch((err) => {
      if (err && err.name !== 'AbortError') {
        setError(true)
        stop()
      }
    })
    const tick = () => {
      const now = audio.currentTime
      if (now >= endSec || audio.ended) {
        stop()
        return
      }
      setCurrent({
        startIndex: fromLine,
        endIndex: toLine,
        time: now,
        line: track.lines.findIndex((l) => now <= l.end),
      })
      rafRef.current = requestAnimationFrame(tick)
    }
    tick()
  }

  return { play, stop, current, error }
}

function ExaminerPromptClip({ player, track, lineIndex = 0, disabled = false }) {
  const safeIdx = Math.min(Math.max(0, lineIndex), Math.max(0, (track.lines?.length || 1) - 1))
  const startSec = track.lines?.[safeIdx]?.start ?? 0
  const endSec = track.lines?.[safeIdx]?.end ?? track.duration
  const active = player.current?.startIndex === safeIdx && player.current?.endIndex === safeIdx
  const pos = player.current?.time ?? 0

  return (
    <button
      type="button"
      className="sp-clip"
      disabled={disabled}
      onClick={() => player.play(safeIdx, safeIdx)}
      aria-label={`${active ? 'Stop' : 'Play'} question`}
    >
      <span>
        {active ? (
          <IconSquare size={12} fill="currentColor" />
        ) : (
          <IconPlay size={15} fill="currentColor" />
        )}
      </span>
      <svg aria-hidden="true" viewBox="0 0 210 34" preserveAspectRatio="none">
        {Array.from({ length: 52 }, (_, idx) => {
          const sec = startSec + (idx / 52) * (endSec - startSec)
          const peakIdx = Math.floor((sec / track.duration) * track.peaks.length)
          const amp = Math.max(2, Math.sqrt(track.peaks[peakIdx] || 0) * 15)
          return (
            <path
              key={idx}
              d={`M${4 * idx + 2} ${17 - amp}v${2 * amp}`}
              strokeWidth="2.5"
              strokeLinecap="round"
              stroke={pos > sec && pos < endSec + 0.05 ? '#2455cc' : '#8298c7'}
            />
          )
        })}
      </svg>
      <small>{formatRefTime(Math.ceil(endSec - startSec))}</small>
    </button>
  )
}

function Part2PrepPad({ busy }) {
  const [deadline, setDeadline] = useState(null)
  const [remaining, setRemaining] = useState(60)

  useEffect(() => {
    if (busy) {
      setDeadline(null)
      setRemaining(60)
      return undefined
    }
    if (!deadline) return undefined
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setRemaining(left)
      if (!left) setDeadline(null)
    }, 200)
    return () => clearInterval(timer)
  }, [deadline, busy])

  return (
    <>
      <div className="sp-prep">
        <label htmlFor="sp-ideas">Your notes</label>
        {!busy &&
          (deadline || remaining === 0 ? (
            <button
              type="button"
              className="text-link"
              onClick={() => {
                setDeadline(null)
                setRemaining(60)
              }}
            >
              <IconRotateCcw size={15} />
              Reset
            </button>
          ) : (
            <button
              type="button"
              className="text-link"
              onClick={() => setDeadline(Date.now() + 60000)}
            >
              <IconClock size={16} />
              Start prep
            </button>
          ))}
        {!busy && <b>{formatRefTime(remaining)}</b>}
      </div>
      <textarea id="sp-ideas" placeholder="Jot down key words..." rows={3} />
      <div role="status">{remaining === 0 ? 'Time to speak. Keep your notes in view.' : ''}</div>
    </>
  )
}

function CandidateRecorder({ setItem, part, setBusy, player }) {
  const [phase, setPhase] = useState('ready')
  const [elapsed, setElapsed] = useState(0)
  const [audioUrl, setAudioUrl] = useState(null)
  const [micDenied, setMicDenied] = useState(false)

  const recorderRef = useRef(null)
  const mountedRef = useRef(true)
  const maxSeconds = part === 2 ? 120 : null
  const isActive = phase === 'recording' || phase === 'speaking'

  function releaseStream() {
    recorderRef.current?.stream?.getTracks().forEach((tr) => tr.stop())
    recorderRef.current = null
  }

  function finish() {
    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.stop()
    } else if (mountedRef.current) {
      setPhase('done')
      setBusy(false)
    }
    releaseStream()
  }

  function failMic() {
    releaseStream()
    setBusy(false)
    setPhase('ready')
    setMicDenied(true)
  }

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      releaseStream()
    }
  }, [])

  useEffect(() => {
    setPhase('ready')
    setElapsed(0)
    setAudioUrl(null)
    setMicDenied(false)
    setBusy(false)
  }, [setItem.id])

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl)
    }
  }, [audioUrl])

  useEffect(() => {
    if (!isActive) return undefined
    const started = Date.now()
    const timer = setInterval(() => {
      const sec = Math.floor((Date.now() - started) / 1000)
      setElapsed(sec)
      if (maxSeconds && sec >= maxSeconds) finish()
    }, 200)
    return () => clearInterval(timer)
  }, [isActive, maxSeconds])

  async function begin(withMic) {
    player.stop()
    setAudioUrl(null)
    setBusy(true)
    setElapsed(0)
    if (!withMic) {
      setPhase('speaking')
      return
    }
    setPhase('waiting')
    let stream = null
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!mountedRef.current) {
        stream.getTracks().forEach((tr) => tr.stop())
        return
      }
      const rec = new MediaRecorder(stream)
      recorderRef.current = rec
      const chunks = []
      rec.ondataavailable = (ev) => {
        if (ev.data.size) chunks.push(ev.data)
      }
      rec.onerror = () => {
        rec.onstop = null
        if (mountedRef.current) failMic()
      }
      rec.onstop = () => {
        if (!mountedRef.current) return
        releaseStream()
        if (!chunks.length) {
          failMic()
          return
        }
        setAudioUrl(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })))
        setPhase('done')
        setBusy(false)
      }
      rec.start()
      setMicDenied(false)
      setPhase('recording')
    } catch {
      stream?.getTracks().forEach((tr) => tr.stop())
      if (mountedRef.current) failMic()
    }
  }

  return (
    <section className="sp-record">
      <h3>
        {phase === 'done'
          ? audioUrl
            ? 'Listen and reflect'
            : 'Reflect on your answer'
          : isActive
            ? 'Keep speaking'
            : 'Your turn'}
      </h3>

      {phase === 'done' ? (
        <>
          {audioUrl && (
            <audio
              controls
              src={audioUrl}
              onPlay={player.stop}
              aria-label="Your recording"
            />
          )}
          <p>{setItem.review}</p>
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setAudioUrl(null)
              setElapsed(0)
              setPhase('ready')
            }}
          >
            <IconRotateCcw size={16} />
            Try again
          </button>
          <div className="sp-follow">
            <b>Follow-up question</b>
            <p>{setItem.follow}</p>
          </div>
          {setItem.modelText && (
            <details className="sp-details">
              <summary>Compare with model answer</summary>
              {setItem.modelAudioUrl && (
                <audio controls src={setItem.modelAudioUrl} style={{ width: '100%', marginBottom: 10 }} />
              )}
              <p style={{ whiteSpace: 'pre-line', color: 'var(--ink)' }}>{setItem.modelText}</p>
            </details>
          )}
        </>
      ) : (
        <>
          <div className={`sp-counter ${isActive ? 'is-active' : ''}`}>
            <span>{formatRefTime(maxSeconds ? Math.max(0, maxSeconds - elapsed) : elapsed)}</span>
            <small>
              {phase === 'recording'
                ? 'Recording'
                : phase === 'speaking'
                  ? 'Speaking aloud'
                  : maxSeconds
                    ? 'Speaking time'
                    : 'Elapsed time'}
            </small>
          </div>

          {phase === 'waiting' ? (
            <p role="status">Allow microphone access in your browser to begin.</p>
          ) : isActive ? (
            <button type="button" className="primary" onClick={finish}>
              <IconSquare fill="currentColor" size={14} />
              Finish answer
            </button>
          ) : (
            <>
              {micDenied && (
                <p role="alert" className="note">
                  The microphone is unavailable. Allow access and retry, or use the timer on its
                  own.
                </p>
              )}
              <div className="sp-controls">
                <button type="button" className="primary" onClick={() => begin(true)}>
                  <IconMic size={17} />
                  Record answer
                </button>
                <button type="button" className="text-link" onClick={() => begin(false)}>
                  Use timer only
                </button>
              </div>
              <small>Recordings stay on this page until you retry or leave.</small>
            </>
          )}
        </>
      )}
    </section>
  )
}

function SpeakingCandidatePractice({ part }) {
  const sets = useMemo(() => getUnifiedSpeakingSets(part), [part])
  const [setIdx, setSetIdx] = useState(0)
  const [qIdx, setQIdx] = useState(0)
  const [busy, setBusy] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    setSetIdx(0)
    setQIdx(0)
    setExpanded(false)
  }, [part])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setExpanded(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const activeSet = sets[setIdx] || sets[0]
  const player = usePromptPlayer(activeSet?.audioTrack)

  if (!activeSet) return null
  const activePrompt =
    activeSet.questions && activeSet.questions.length > 0
      ? activeSet.questions[Math.min(qIdx, activeSet.questions.length - 1)]
      : activeSet.prompt

  return (
    <div className={`sp-lesson sp-practice-stage${expanded ? ' is-expanded' : ''}`}>
      {sets.length > 1 && (
        <nav className="ie2-ref-cat-strip" aria-label="Speaking topic categories">
          {sets.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={idx === setIdx}
              onClick={() => {
                player.stop()
                setSetIdx(idx)
                setQIdx(0)
              }}
            >
              <span>{s.category}</span>
            </button>
          ))}
        </nav>
      )}

      <header className="lesson-intro">
        <h2>{activeSet.title}</h2>
        <p>{activeSet.tip}</p>
      </header>

      <div className="sp-candidate-layout">
        <div className="sp-candidate-stage">
          <div className="sp-stage-frame">
            <SpeakingStudio3D
              solo
              state={{
                phase: 'question',
                position: player.current?.time || 0,
                active: player.current ? 'examiner' : null,
                part,
                id: activeSet.audioId || `q${part}`,
              }}
            />
            <button
              type="button"
              className="sp-expand-btn"
              aria-label={expanded ? 'Exit large view' : 'Large view'}
              onClick={() => setExpanded((v) => !v)}
            >
              <IconMaximize size={16} />
              <span>{expanded ? 'Standard view' : 'Large view'}</span>
            </button>
          </div>

          <section className={`sheet sp-prompt ${part === 2 ? 'sp-cue' : ''}`}>
            <div className="sp-prompt-head">
              <span className="eyebrow">{part === 2 ? 'Cue card' : 'Examiner'}</span>
              {activeSet.questions && activeSet.questions.length > 1 && (
                <div className="sp-q-switcher" role="group" aria-label="Questions in this topic">
                  {activeSet.questions.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-pressed={idx === qIdx}
                      onClick={() => {
                        player.stop()
                        setQIdx(idx)
                      }}
                    >
                      Q{idx + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <blockquote>{activePrompt}</blockquote>
            {part === 2 && activeSet.bullets && (
              <>
                <b>You should say</b>
                <ul>
                  {activeSet.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            {activeSet.audioTrack && (
              <ExaminerPromptClip
                player={player}
                track={activeSet.audioTrack}
                lineIndex={part === 2 ? 0 : qIdx}
                disabled={busy}
              />
            )}
          </section>

          {player.error && (
            <p role="alert">Playback unavailable. You can still read the question aloud.</p>
          )}
          {part === 2 && <Part2PrepPad busy={busy} />}
        </div>

        <CandidateRecorder setItem={activeSet} part={part} setBusy={setBusy} player={player} />
      </div>
    </div>
  )
}

export function RefSpeakingView({ part, practice = false }) {
  const content = REF_SPEAKING_PARTS[part]
  if (!content) return null
  if (!practice) return <SpeakingStudyView part={part} content={content} />
  return <SpeakingCandidatePractice part={part} />
}
