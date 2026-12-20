import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { resolveIeltsAudioUrl } from '../ieltsAudio.js'
import { answerOnly, exampleForTurn, formatStudioTime, isTurnSpeaking, speakerSide, speakingTurns, turnAtTime } from '../speakingStudio.js'

const Stage = lazy(() => import('../../social-fluency/components/study/little-prince/LittlePrinceStage'))
const SHOTS = [['auto', 'Auto'], ['wide', 'Wide'], ['examiner', 'Examiner'], ['candidate', 'Candidate'], ['over-examiner', 'Over examiner'], ['over-candidate', 'Over candidate'], ['desk', 'Desk']]

class StudioBoundary extends React.Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

function Icon({ kind }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === 'play' ? <path d="m9 5 12 7-12 7Z" fill="currentColor" stroke="none"/> :
      kind === 'pause' ? <><path d="M9 5v14M15 5v14" strokeWidth="2.5"/></> :
      kind === 'prev' ? <><path d="m14 6-6 6 6 6"/><path d="M5 6v12"/></> :
      <><path d="m10 6 6 6-6 6"/><path d="M19 6v12"/></>}
  </svg>
}

function Room({ turn, active, shot, clock, prepPhase, comparison = false, coaching = false }) {
  const roomRef = useRef(null)
  const [mount, setMount] = useState(false)
  const [ready, setReady] = useState(false)
  const [timeout, setTimeoutState] = useState(false)
  const side = speakerSide(turn?.speaker)
  const person = comparison && turn?.speaker === 'Candidate B' ? 'Candidate B' : comparison ? 'Candidate A' : coaching ? 'Speaker' : 'Candidate'
  const examiner = coaching ? 'Coach' : 'Examiner'
  const autoShot = prepPhase === 'preparing' || prepPhase === 'prepared' ? 'desk' : !active && !turn ? 'wide' : side === 'left' ? 'examiner' : 'candidate'
  const cameraView = shot === 'auto' ? autoShot : shot
  const isPart2 = Boolean(prepPhase)
  const castKey = person
  useEffect(() => {
    const el = roomRef.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { setMount(true); return }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { setMount(true); observer.disconnect() }
    }, { root: el.closest('main'), rootMargin: '260px 0px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!mount || ready) return
    const timer = window.setTimeout(() => setTimeoutState(true), 18000)
    return () => window.clearTimeout(timer)
  }, [mount, ready, castKey])
  useEffect(() => { setReady(false); setTimeoutState(false) }, [castKey])
  const left = [{ key: 'examiner', who: examiner, avatar: 'sara', side: 'left', speakerIndex: 0, isCurrentSpeaker: !!turn && side === 'left', pose: active && side === 'left' ? 'speaking' : 'idle' }]
  const right = [{ key: 'candidate', who: person, avatar: person === 'Candidate B' ? 'leo' : 'dan', side: 'right', speakerIndex: 1, isCurrentSpeaker: (Boolean(turn) && side === 'right') || prepPhase === 'preparing', pose: prepPhase === 'preparing' ? 'thinking' : active && side === 'right' ? 'speaking' : 'idle' }]
  return <div ref={roomRef} className="ie3-room" data-ready={ready} data-shot={cameraView}>
    {!ready && <div className="ie3-room-fallback">
      <span>{coaching ? 'Pronunciation studio' : 'Speaking test room'}</span>
      <div className="ie3-fallback-roles"><span>{examiner}</span><span className="ie3-fallback-table"/><span>{person}</span></div>
      <small>{timeout ? '3D unavailable on this device. Audio and transcript still work.' : 'Preparing the 3D room…'}</small>
    </div>}
    {mount && <StudioBoundary key={castKey}><Suspense fallback={null}><Stage
      blockId={isPart2 ? 'ielts-speaking-prep' : 'ielts-speaking-room'}
      backdropTheme="office-meeting" titleText="IELTS speaking room"
      settingText="Examiner and candidate seated at a conference table for a one-to-one speaking test."
      leftActors={left} rightActors={right} activeSpokenText={turn?.text || ''}
      activeTurnKey={turn?.id || 'prep'} isSpeechActive={active} externalAudioClock={clock}
      cameraView={cameraView} prepPhase={prepPhase} onReadyChange={setReady}
    /></Suspense></StudioBoundary>}
    {ready && cameraView !== 'desk' && <div className="ie3-room-labels" data-view={cameraView}>{!['candidate', 'over-examiner'].includes(cameraView) && <span>{examiner}</span>}{!['examiner', 'over-candidate'].includes(cameraView) && <span>{person}</span>}</div>}
  </div>
}

function CameraControls({ shot, setShot, coaching }) {
  return <div className="ie3-shotbar"><label htmlFor="ie3-camera">Camera</label><select id="ie3-camera" value={shot} onChange={e => setShot(e.target.value)}>
    {SHOTS.map(([id, name]) => <option key={id} value={id}>{coaching ? name.replace('Examiner', 'Coach').replace('Candidate', 'Speaker').replace('examiner', 'coach').replace('candidate', 'speaker') : name}</option>)}
  </select><span>Illustrative 3D reconstruction</span></div>
}

function Comparison({ weak, strong, weakLabel = 'Band 6 model', strongLabel = 'Band 8 model' }) {
  return <div className="ie3-compare"><div><span className="ie3-weak">{weakLabel}</span><p>{answerOnly(weak)}</p></div><div><span className="ie3-strong">{strongLabel}</span><p>{answerOnly(strong)}</p></div></div>
}

function TurnNotes({ lab, turn }) {
  const example = exampleForTurn(lab, turn)
  if (!example && !lab.criteriaBreakdown?.length && !lab.band6Sample && !lab.reframes?.length && !lab.cueCard && !lab.modelTranscript) return null
  return <details className="ie3-notes">
    <summary>Understand the answer</summary>
    {example?.parts && <dl className="ie3-analysis">{Object.entries(example.parts).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>}
    {example?.band6 && <Comparison weak={example.band6} strong={example.band8}/>}
    {lab.band6Sample && lab.band8Sample && <Comparison weak={lab.band6Sample} strong={lab.band8Sample}/>}
    {lab.criteriaBreakdown?.length > 0 && <div className="ie3-criteria">{lab.criteriaBreakdown.map(c => <div key={c.code}><h4>{c.criterion}</h4><p><span className="ie3-weak">Band {c.band6Score}</span> {c.band6Note}</p><p><span className="ie3-strong">Band {c.band8Score}</span> {c.band8Note}</p></div>)}</div>}
    {lab.cueCard && <><h4>{lab.cueCard.topic}</h4><ul>{[...(lab.cueCard.bullets || []), lab.cueCard.finalLine].filter(Boolean).map(b => <li key={b}>{b}</li>)}</ul>{lab.cueCard.prepNotes && <p><strong>Model preparation:</strong> {lab.cueCard.prepNotes.join(' / ')}</p>}{lab.cueCard.roundingOffReplies?.map(r => <div key={r.question}><h4>{r.question}</h4><p>{r.note}</p></div>)}</>}
    {!example?.band6 && lab.reframes?.length > 0 && <div>{lab.reframes.map(r => <details className="ie3-notes" key={r.fn}><summary>{r.fn}: {r.question}</summary><Comparison weak={r.band6} strong={r.band8}/></details>)}</div>}
    {!lab.cueCard && lab.modelTranscript && <p>{lab.modelTranscript}</p>}
    <small>Band labels identify teaching models, not independently graded exam results.</small>
  </details>
}

function ModelPlayer({ lab }) {
  const turns = useMemo(() => speakingTurns(lab), [lab])
  const audio = useRef(null)
  const clock = useRef(null)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')
  const [shot, setShot] = useState('auto')
  const [selected, setSelected] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const replayEnd = useRef(null)
  const pendingSeek = useRef(null)
  const index = selected ?? turnAtTime(turns, time)
  const turn = turns[index]
  const active = playing && isTurnSpeaking(turn, time)
  const comparison = turns.some(t => t.speaker === 'Candidate B')
  const coaching = turns.some(t => t.speaker === 'Coach')
  clock.current = turn ? { element: audio.current, start: turn.start ?? 0, end: turn.end ?? 0 } : null
  const start = () => {
    setError('')
    const p = audio.current?.play()
    p?.catch(() => { setPlaying(false); setError('Recording could not play. Try again.') })
  }
  const toggle = () => {
    if (!audio.current) return
    if (playing) audio.current.pause()
    else { replayEnd.current = null; setSelected(null); if (audio.current.ended) audio.current.currentTime = 0; start() }
  }
  const jump = (i, replay = false) => {
    const target = turns[i]
    if (!target || target.start == null || !audio.current) return
    setSelected(i)
    setTime(target.start)
    replayEnd.current = replay ? target.end : null
    if (audio.current.readyState >= 1) {
      pendingSeek.current = null
      audio.current.currentTime = target.start
    } else {
      pendingSeek.current = target.start
    }
    if (replay) start()
  }
  const updateTime = event => {
    const t = event.currentTarget.currentTime
    setTime(t)
    if (selected !== null && t >= (turns[selected]?.start ?? 0)) setSelected(null)
    if (replayEnd.current != null && t >= replayEnd.current) { event.currentTarget.pause(); replayEnd.current = null }
  }
  return <>
    <div className="ie3-studio ie3-model">
      <Room turn={turn} active={active} shot={shot} clock={clock} comparison={comparison} coaching={coaching}/>
      <CameraControls shot={shot} setShot={setShot} coaching={coaching}/>
      <audio ref={audio} src={resolveIeltsAudioUrl(lab.audio)} preload="metadata"
        onLoadedMetadata={e => {
          const el = e.currentTarget
          const d = el.duration
          setDuration(Number.isFinite(d) ? d : 0)
          if (pendingSeek.current != null) {
            el.currentTime = pendingSeek.current
            pendingSeek.current = null
          }
        }}
        onPlaying={() => setPlaying(true)} onWaiting={() => setPlaying(false)} onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); replayEnd.current = null }} onTimeUpdate={updateTime}
        onSeeked={updateTime} onError={() => { setPlaying(false); setError('Recording is unavailable. You can still read the transcript.') }}/>
      <div className="ie3-transport">
        <button type="button" className="ie3-play" onClick={toggle} aria-label={playing ? 'Pause model' : 'Play model'}><Icon kind={playing ? 'pause' : 'play'}/></button>
        <input type="range" aria-label="Recording position" min="0" max={duration || 1} step=".1" value={Math.min(time, duration || 1)} disabled={!duration} onChange={e => { const t = Number(e.target.value); replayEnd.current = null; setSelected(null); setTime(t); audio.current.currentTime = t }}/>
        <span>{formatStudioTime(time)} / {formatStudioTime(duration)}</span>
      </div>
      {error && <p role="alert" className="ie3-error">{error}</p>}
      {turn && <div className="ie3-current-turn">
        <div className="ie3-turn-head"><span>{turn.speaker}{turn.speaker === 'Candidate A' ? ' · Band 6 model' : turn.speaker === 'Candidate B' ? ' · Band 8 model' : ''}</span>
          <div className="ie3-turn-controls"><button type="button" aria-label="Previous turn" disabled={index <= 0} onClick={() => jump(index - 1)}><Icon kind="prev"/></button><span>{index + 1} / {turns.length}</span><button type="button" aria-label="Next turn" disabled={index >= turns.length - 1} onClick={() => jump(index + 1)}><Icon kind="next"/></button></div>
        </div>
        <p key={turn.id} className="ie3-caption" data-turn={turn.id}>{turn.text}</p>
        <div className="ie3-turn-actions"><button type="button" onClick={() => jump(index, true)} disabled={turn.start == null}>Replay this turn</button><button type="button" aria-expanded={showAll} onClick={() => setShowAll(v => !v)}>{showAll ? 'Hide full transcript' : 'Full transcript'}</button></div>
      </div>}
      {showAll && <div className="ie3-transcript" aria-label="Full transcript">{turns.map((line, i) => <button key={line.id} type="button" disabled={line.start == null} className={i === index ? 'is-current' : ''} aria-current={i === index ? 'true' : undefined} onClick={() => jump(i, true)}><span><time>{line.start != null ? formatStudioTime(line.start) : '-'}</time>{line.speaker}</span><p>{line.text}</p></button>)}</div>}
    </div>
    <TurnNotes lab={lab} turn={turn}/>
  </>
}

function Preparation({ lab }) {
  const [phase, setPhase] = useState('ready')
  const [remaining, setRemaining] = useState(60)
  const [running, setRunning] = useState(false)
  const [notes, setNotes] = useState('')
  const [shot, setShot] = useState('auto')
  const deadline = useRef(0)
  useEffect(() => {
    if (!running) return
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))
      setRemaining(left)
      if (left === 0) { setRunning(false); setPhase(p => p === 'preparing' ? 'prepared' : 'finished') }
    }
    const id = window.setInterval(tick, 200)
    tick()
    return () => window.clearInterval(id)
  }, [running])
  const start = (nextPhase, seconds) => { setPhase(nextPhase); setRemaining(seconds); deadline.current = Date.now() + seconds * 1000; setRunning(true) }
  const pause = () => { setRemaining(Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))); setRunning(false) }
  const reset = () => { setRunning(false); setPhase('ready'); setRemaining(60) }
  return <>
    <div className="ie3-studio">
      <Room active={false} shot={shot} prepPhase={phase}/>
      <CameraControls shot={shot} setShot={setShot}/>
      <div className="ie3-prep-head"><div><span>{phase === 'speaking' || phase === 'finished' ? 'Your long turn' : 'Preparation'}</span><strong>{formatStudioTime(remaining)}</strong></div><div>
        {phase === 'prepared' ? <button type="button" className="ie3-primary" onClick={() => start('speaking', 120)}>Start 2-minute talk</button> :
          phase === 'finished' ? <button type="button" className="ie3-primary" onClick={reset}>Try again</button> :
          <button type="button" className="ie3-primary" onClick={() => running ? pause() : start(phase === 'ready' ? 'preparing' : phase, remaining)}>{running ? 'Pause' : phase === 'ready' ? 'Start 1-minute prep' : 'Resume'}</button>}
        <button type="button" className="ie3-quiet" onClick={reset}>Reset timer</button>
      </div></div>
      <div className="ie3-prep-grid"><div className="ie3-cue"><span>Candidate cue card</span><h4>{lab.cueTopic}</h4><ul>{lab.bullets?.map(b => <li key={b}>{b}</li>)}</ul></div><div className="ie3-paper"><label htmlFor="ie3-prep-notes">Your notes</label><textarea id="ie3-prep-notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Keywords, not full sentences."/><small>{notes.trim() ? notes.trim().split(/\s+/).length : 0} words</small></div></div>
      {phase === 'prepared' && <p className="ie3-status" role="status">Preparation finished. Begin your long turn when ready.</p>}
      {phase === 'finished' && <p className="ie3-status" role="status">Two minutes are up. Compare your notes with the model.</p>}
    </div>
    <details className="ie3-notes"><summary>Compare your preparation with the model</summary><ul>{lab.sampleNotes?.map(n => <li key={n}>{n}</li>)}</ul>{lab.badNotes && <><h4 className="ie3-weak">{lab.badNotes.label}</h4><p>{lab.badNotes.text}</p><p>{lab.badNotes.whyItFails}</p></>}</details>
  </>
}

export default function SpeakingStudio({ lab }) {
  return <section className="ie3-speaking" aria-label="Speaking studio"><h2>{lab.kind === 'speaking-prep' ? 'Prepare for your long turn' : 'Observe the model'}</h2><p className="ie3-intro">{lab.instruction}</p>
    {lab.kind === 'speaking-prep' ? <Preparation lab={lab}/> : lab.audio ? <ModelPlayer lab={lab}/> : <TurnNotes lab={lab}/>}
  </section>
}
