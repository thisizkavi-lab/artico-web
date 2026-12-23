/**
 * Mock Tests Hub and Timed 4-Section Simulated Test Rehearsal.
 * Renders Simulated Tests 1..N natively inside the exact pure-white exam UI
 * (untouched split-screen layout, single-play Listening, Reading 40 Qs,
 * Writing 2 tasks under one shared 60-minute clock, 3D Candidate Seat Speaking,
 * and full evidence Test Review with zero invented Writing/Speaking bands).
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { getRefAudioTrack, REF_TRANSCRIPT_LINES } from './refAudioManifest.js'
import {
  getUnifiedMockTests,
  isUnifiedAnswerCorrect,
  resolveUnifiedMockTest,
} from './data/refUnifiedBank.js'
import { resolveIeltsAudioUrl } from '../ieltsAudio.js'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import { formatRefTime, useRefAudioClip } from './RefAudioPlayer.jsx'
import {
  RefPaperForm,
  RefPaperReview,
  useRefPaperResponses,
} from './RefPaperView.jsx'
import { RefLineChart } from './RefWritingView.jsx'
import { SpeakingStudio3D } from './studio/LazySpeakingStudio3D.jsx'
import {
  refGuidedHref,
  refMocksHubHref,
  refPartStudyHref,
  refSimulationHref,
} from './refRoutes.js'
import {
  IconArrowRight,
  IconChevronRight,
  IconClock,
  IconHeadphones,
  IconMic,
  IconVolume2,
} from './RefIcons.jsx'

const SECTION_NAMES = ['Listening', 'Reading', 'Writing', 'Speaking']
const SECTION_DURATIONS = ['30 minutes', '60 minutes', '60 minutes', '11-14 minutes']
const sectionSummaries = (isGt) => [
  'Four recordings · 40 questions',
  isGt ? 'Three sections · 40 questions' : 'Three passages · 40 questions',
  isGt ? 'Letter and essay' : 'Report and essay',
  'Interview, long turn and discussion',
]

function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

const SIM_ESSAY_PROMPT =
  'Some cities are creating more spaces where cars are not allowed. Do the advantages of this development outweigh the disadvantages?'

function buildListeningSchedule(listeningPapers) {
  const schedule = []
  for (const [idx, paper] of listeningPapers.entries()) {
    const track =
      typeof paper.audio === 'string' ? getRefAudioTrack(paper.audio) : paper.audio
    const isRef = typeof paper.audio === 'string'
    const rate = isRef ? 0.86 : 1
    let chunks
    if (isRef) {
      const split = [15, 9, 14, null][idx]
      chunks =
        split === null
          ? [
              [0, track.lines[0].end],
              [track.lines[1].start, track.duration],
            ]
          : [
              [0, track.lines[0].end],
              [track.lines[1].start, track.lines[split].end],
              [track.lines[split + 1].start, track.duration],
            ]
    } else {
      const lineList = Array.isArray(track.lines) && track.lines.length > 3 ? track.lines : null
      if (idx === 3 || !lineList) {
        chunks = [[0, track.duration]]
      } else {
        const midIdx = Math.max(0, Math.floor(lineList.length / 2) - 1)
        const firstEnd = Math.min(track.duration, lineList[midIdx].end)
        const secondStart = Math.min(track.duration, lineList[midIdx + 1]?.start ?? firstEnd)
        chunks = [
          [0, firstEnd],
          [secondStart, track.duration],
        ]
      }
    }

    let cursor = idx * 420
    for (const [cIdx, [start, end]] of chunks.entries()) {
      const doneAt = cursor + (end - start) / rate
      schedule.push({
        index: idx,
        track,
        start,
        end,
        rate,
        from: cursor,
        to: doneAt,
        label: `Playing part ${idx + 1}`,
      })
      const pauseEnd =
        cIdx === chunks.length - 1
          ? (idx + 1) * 420
          : Math.min((idx + 1) * 420 - 30, doneAt + (idx === 3 ? 60 : 45))
      schedule.push({
        index: idx,
        from: doneAt,
        to: Math.max(doneAt + 1, pauseEnd),
        label:
          cIdx === chunks.length - 1
            ? 'Check this part'
            : `Read questions ${10 * idx + (cIdx ? 6 : 1)}-${10 * idx + (cIdx || idx === 3 ? 10 : 5)}`,
      })
      cursor = Math.max(doneAt + 1, pauseEnd)
    }
  }
  schedule.push({ index: 3, from: 1680, to: 1801, label: 'Check all 40 answers' })
  return schedule
}

export function RefMocksHub({ track }) {
  const isGt = track === 'gt'
  const tests = useMemo(() => getUnifiedMockTests(isGt), [isGt])

  return (
    <section className="iec-mocks-page" aria-label="CD-IELTS Mock Tests">
      <header className="iec-mocks-head">
        <h1>Mock tests</h1>
        <p>{isGt ? 'General Training' : 'Academic'} · All four skills</p>
      </header>

      <section className="iec-card iec-card-handoff">
        <h2>Guided test</h2>
        <p>
          Work through a complete four-skill exam at your own pace with live pauses, hints and annotated evidence.
        </p>
        <div className="iec-handoff-actions">
          <a className="iec-btn-primary" href={refGuidedHref(track)}>
            Start guided test
            <IconArrowRight size={16} />
          </a>
        </div>
      </section>

      <div className="iec-section-bar">
        <h2>Simulated tests</h2>
        <span>{tests.length} full exams · ~2 h 42 min each</span>
      </div>

      <ul className="iec-test-grid" aria-label="Simulated tests">
        {tests.map((test) => {
          const href =
            test.number === 1
              ? refSimulationHref(track)
              : `#/application/tests/ielts/simulation/practice?set=${test.id}${isGt ? '&track=gt' : ''}`
          return (
            <li key={test.id}>
              <a className="iec-test-card" href={href}>
                <div className="iec-test-card-top">
                  <span className="iec-test-num">{String(test.number).padStart(2, '0')}</span>
                  <IconArrowRight size={16} className="iec-card-arrow" />
                </div>
                <strong>Test {test.number}</strong>
                <span>All 4 skills</span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function SimBriefing({ isGt, testSpec, onStart }) {
  const soundCheck = useRefAudioClip('guided')
  return (
    <section className="mock-start" aria-label="CD-IELTS Mock Tests">
      <h1>Simulated test {testSpec.number}</h1>
      <p>
        IELTS {isGt ? 'General Training' : 'Academic'} ·{' '}
        {testSpec.number === 1
          ? 'A timed rehearsal using the Set 1 practice material. For a fresh attempt, take the mock before those sets.'
          : 'A complete unseen timed exam across all four skills.'}
      </p>

      <div className="schedule">
        {SECTION_NAMES.map((name, idx) => (
          <div key={name}>
            <strong>{name}</strong>
            <span>{sectionSummaries(isGt)[idx]}</span>
            <b>{SECTION_DURATIONS[idx]}</b>
          </div>
        ))}
      </div>

      <p>
        The first three sections run consecutively. Speaking starts when you're ready. Progress
        stays in this tab and clears if you leave or reload.
      </p>
      <p>
        Listen once. The recording starts automatically. Two minutes at the end of Listening are
        reserved for checking answers.
      </p>

      <div className="mock-actions">
        <button
          type="button"
          className="text-link"
          onClick={() => (soundCheck.playing ? soundCheck.stop() : soundCheck.segment(0))}
        >
          <IconVolume2 size={18} />
          {soundCheck.playing ? 'Stop audio' : 'Check sound'}
        </button>
        <button
          type="button"
          className="primary"
          onClick={() => {
            soundCheck.stop()
            onStart()
          }}
        >
          Start test <IconArrowRight size={16} />
        </button>
      </div>
      {soundCheck.problem && <p role="alert">{soundCheck.problem}</p>}
    </section>
  )
}

function ConfirmDialog({ title, detail, label, onCancel, onAccept }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (dialog && typeof dialog.showModal === 'function') dialog.showModal()
    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  return (
    <dialog className="exam-dialog" ref={ref} onCancel={onCancel} aria-labelledby="confirm-title">
      <h2 id="confirm-title">{title}</h2>
      <p>{detail}</p>
      <div className="mock-actions">
        <button type="button" autoFocus className="text-link" onClick={onCancel}>
          Go back
        </button>
        <button type="button" className="primary" onClick={onAccept}>
          {label}
        </button>
      </div>
    </dialog>
  )
}

function ListeningAutoClock({ listeningPapers, elapsed, onPartChange }) {
  const schedule = useMemo(() => buildListeningSchedule(listeningPapers), [listeningPapers])
  const [blocked, setBlocked] = useState(false)
  const audioRef = useRef(null)
  const slot = schedule.find((s) => s.to > elapsed) || schedule[schedule.length - 1]

  const playCurrent = () => {
    if (!slot.track || !audioRef.current) return
    const audio = audioRef.current
    setBlocked(false)
    audio.currentTime = slot.start + Math.max(0, elapsed - slot.from) * slot.rate
    audio.playbackRate = slot.rate
    audio.play().catch((err) => {
      if (err && err.name !== 'AbortError' && audio === audioRef.current) setBlocked(true)
    })
  }

  useEffect(() => {
    onPartChange(slot.index)
  }, [slot.index])

  useEffect(() => {
    setBlocked(false)
    if (!slot.track || typeof Audio === 'undefined') return undefined
    const audio = new Audio(slot.track.src)
    audioRef.current = audio
    audio.ontimeupdate = () => {
      if (audio.currentTime >= slot.end) audio.pause()
    }
    playCurrent()
    return () => {
      audio.pause()
      audio.ontimeupdate = null
      audioRef.current = null
    }
  }, [slot])

  return (
    <div className="listening-clock">
      <IconHeadphones size={17} />
      {blocked ? (
        <button type="button" className="text-link" onClick={playCurrent}>
          Resume audio
        </button>
      ) : (
        <>
          {slot.label} <span>· {formatRefTime(Math.ceil(slot.to - elapsed))}</span>
        </>
      )}
    </div>
  )
}

function WritingExamPrompt({ isGt, task, customTasks }) {
  if (customTasks?.[task]) {
    const t = customTasks[task]
    return (
      <article className="writing-exam-prompt">
        <h2>Writing Task {task + 1}</h2>
        <p>You should spend about {task ? 40 : 20} minutes on this task.</p>
        <blockquote>{t.prompt}</blockquote>
        {t.visual && (
          <div style={{ margin: '14px 0' }}>
            <IeltsVisual visual={t.visual} />
          </div>
        )}
        {Array.isArray(t.bullets) && (
          <ul>
            {t.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        <strong>Write at least {t.minWords || (task ? 250 : 150)} words.</strong>
      </article>
    )
  }

  return (
    <article className="writing-exam-prompt">
      <h2>Writing Task {task + 1}</h2>
      <p>You should spend about {task ? 40 : 20} minutes on this task.</p>
      {task ? (
        <>
          <blockquote>{SIM_ESSAY_PROMPT}</blockquote>
          <p>
            Give reasons for your answer and include any relevant examples from your own knowledge
            or experience.
          </p>
        </>
      ) : isGt ? (
        <>
          <blockquote>
            You recently attended a course at a community centre. Write a letter to the manager
            about your experience.
          </blockquote>
          <ul>
            <li>Describe the course you attended.</li>
            <li>Explain what you found most useful.</li>
            <li>Suggest one improvement for future courses.</li>
          </ul>
          <p>Begin your letter with "Dear Sir or Madam,". You do not need to write any addresses.</p>
        </>
      ) : (
        <>
          <p>
            The graph shows how many people visited two museums between 2010 and 2020. Summarise
            the main features and make relevant comparisons.
          </p>
          <RefLineChart practice step={0} />
        </>
      )}
      <strong>Write at least {task ? 250 : 150} words.</strong>
    </article>
  )
}

function WritingExamSplit({ task, isGt, drafts, setDrafts, customTasks, review = false }) {
  return (
    <div className="spread exam-write">
      <WritingExamPrompt isGt={isGt} task={task} customTasks={customTasks} />
      <div>
        <textarea
          key={task}
          value={drafts[task]}
          onChange={(e) =>
            setDrafts(drafts.map((val, idx) => (idx === task ? e.target.value : val)))
          }
          spellCheck={false}
          aria-label={`Writing Task ${task + 1} answer`}
          autoComplete="off"
          autoCorrect="off"
          readOnly={review}
          placeholder={review ? 'No response' : 'Write your answer here...'}
        />
        <p>{countWords(drafts[task])} words</p>
        {review && (
          <p>
            {task
              ? 'Did you weigh the benefits and costs, state a position and support it?'
              : isGt
                ? 'Check the tone of the letter and all three points.'
                : 'Check for an overview and precise comparisons supported by figures.'}
          </p>
        )}
      </div>
    </div>
  )
}

function ChapterTabs({ index, move, options, marks = [] }) {
  return (
    <nav className="chapter-tabs">
      {options.map((label, idx) => (
        <button
          key={label}
          type="button"
          aria-current={index === idx ? 'step' : undefined}
          onClick={() => move(idx)}
        >
          {label}
          {marks[idx] && <i aria-label="Flagged questions" />}
        </button>
      ))}
    </nav>
  )
}

function SimulatedSpeakingSection({ onDone, onSaveRecording, speakingData }) {
  const [turn, setTurn] = useState(-1)
  const [wantMic, setWantMic] = useState(false)
  const [micError, setMicError] = useState('')
  const [waitingMic, setWaitingMic] = useState(false)
  const [remaining, setRemaining] = useState(0)
  const [notes, setNotes] = useState('')
  const [examinerPlaying, setExaminerPlaying] = useState(false)

  const recorderRef = useRef(null)
  const mountedRef = useRef(true)
  const customAudioRef = useRef(null)
  const clip = useRefAudioClip('interview', !speakingData)

  const isCustom = Boolean(speakingData)
  const totalTurns = isCustom ? 4 : 17
  const partNum = isCustom
    ? turn === 0
      ? 1
      : turn <= 2
        ? 2
        : 3
    : turn < 9
      ? 1
      : turn < 12
        ? 2
        : 3

  function stopMic() {
    const rec = recorderRef.current
    if (rec && rec.state !== 'inactive') rec.stop()
    rec?.stream?.getTracks().forEach((tr) => tr.stop())
    customAudioRef.current?.pause()
  }

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      stopMic()
    }
  }, [])

  async function beginInterview() {
    if (wantMic) {
      setWaitingMic(true)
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
        rec.onstop = () => {
          if (chunks.length) onSaveRecording(new Blob(chunks, { type: rec.mimeType }))
        }
        rec.start()
      } catch {
        stream?.getTracks().forEach((tr) => tr.stop())
        setWaitingMic(false)
        setWantMic(false)
        setMicError(
          'Microphone unavailable. You can start without recording, or allow access and retry.'
        )
        return
      }
    }
    setWaitingMic(false)
    setMicError('')
    setTurn(0)
  }

  useEffect(() => {
    if (turn < 0) return undefined
    if (turn >= totalTurns) {
      stopMic()
      onDone()
      return undefined
    }

    let limit = 30
    let extraAudio = 0

    if (isCustom) {
      customAudioRef.current?.pause()
      const audioMap = [
        speakingData.part1?.audio,
        speakingData.part2?.audio,
        null,
        speakingData.part3?.audio,
      ]
      const relPath = audioMap[turn]
      if (relPath && typeof Audio !== 'undefined') {
        const a = new Audio(resolveIeltsAudioUrl(relPath))
        a.onplay = () => mountedRef.current && setExaminerPlaying(true)
        a.onended = () => mountedRef.current && setExaminerPlaying(false)
        a.onpause = () => mountedRef.current && setExaminerPlaying(false)
        customAudioRef.current = a
        a.play().catch(() => {
          if (mountedRef.current) setExaminerPlaying(false)
        })
      } else {
        setExaminerPlaying(false)
      }
      limit = [240, 60, 120, 240][turn] || 60
    } else {
      clip.segment(turn)
      const line = clip.track.lines?.[turn]
      const budgets = [30, 30, 30, 30, 30, 30, 30, 30, 30, 60, 120, 23, 54, 54, 54, 54, 54]
      limit = budgets[turn] || 30
      extraAudio = (turn === 9 || turn === 10) && line ? line.end - line.start : 0
    }

    const deadline = Date.now() + 1000 * (limit + extraAudio)
    const sync = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setRemaining(Math.min(limit, left))
      if (!left) setTurn(turn + 1)
    }
    sync()
    const timer = setInterval(sync, 200)
    return () => clearInterval(timer)
  }, [turn])

  if (turn < 0) {
    return (
      <section className="mock-start">
        <h1>Speaking</h1>
        <p>
          The examiner will ask follow-up questions and move through all three parts. Answer aloud.
          Use a made-up name and keep personal information private.
        </p>
        <p>
          You have one minute to prepare and up to two minutes to speak in Part 2. This rehearsal
          uses timed turns. You can finish an answer early.
        </p>
        <label className="mic-consent">
          <input
            type="checkbox"
            checked={wantMic}
            disabled={waitingMic}
            onChange={(e) => setWantMic(e.target.checked)}
          />{' '}
          Record my voice for playback in this tab
        </label>
        {micError && <p role="alert">{micError}</p>}
        <div className="mock-actions">
          <button type="button" className="primary" disabled={waitingMic} onClick={beginInterview}>
            {waitingMic ? 'Waiting for microphone...' : 'Begin interview'}{' '}
            <IconArrowRight size={16} />
          </button>
        </div>
      </section>
    )
  }

  const isPrep = isCustom ? turn === 1 : turn === 9
  const showCueCard = isCustom ? turn === 1 || turn === 2 : turn === 9 || turn === 10
  const cueHeading = isCustom
    ? speakingData.part2?.prompt || 'Describe a memorable experience.'
    : 'Describe a place you visited that you would like to return to.'
  const cueBullets = isCustom
    ? speakingData.part2?.bullets || []
    : ['where it is', 'when you went there', 'what you did there', 'and why you would like to go back.']

  const promptLine = isCustom
    ? turn === 0
      ? (speakingData.part1?.questions || []).join('  ·  ')
      : turn === 3
        ? (speakingData.part3?.questions || []).join('  ·  ')
        : cueHeading
    : REF_TRANSCRIPT_LINES.interview?.[turn]?.[1] || ''

  return (
    <section className={`oral ${showCueCard ? 'with-card' : ''}`}>
      <header className="exam-top">
        <h2>Speaking · Part {partNum}</h2>
        <span>
          {wantMic && <IconMic size={16} />} {formatRefTime(remaining)}
        </span>
      </header>

      <div className={showCueCard ? 'spread' : ''}>
        <div>
          <SpeakingStudio3D
            solo
            state={{
              active: isCustom ? (examinerPlaying ? 'examiner' : null) : clip.playing ? 'examiner' : null,
              phase: 'question',
              part: partNum,
              id: 'interview',
              position: isCustom ? 0 : clip.position,
            }}
          />
          <div className="oral-status" aria-live="polite">
            {(isCustom ? examinerPlaying : clip.playing)
              ? 'Examiner speaking'
              : isPrep
                ? 'Preparation'
                : 'Your turn'}
          </div>
          {!isCustom && clip.problem ? (
            <p>{promptLine}</p>
          ) : (
            <details key={turn} open={isCustom && !showCueCard}>
              <summary>Show spoken prompt</summary>
              {promptLine}
            </details>
          )}
        </div>

        {showCueCard && (
          <div>
            <h3>{cueHeading}</h3>
            <p>You should say</p>
            <ul>
              {cueBullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <textarea
              value={notes}
              readOnly={!isPrep}
              aria-label="Preparation notes"
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Your notes"
              rows={4}
            />
          </div>
        )}
      </div>

      <div className="mock-actions">
        <button type="button" className="secondary" onClick={() => setTurn(turn + 1)}>
          {isPrep
            ? 'Start long turn'
            : turn === totalTurns - 1
              ? 'End interview'
              : 'Finish answer'}{' '}
          <IconArrowRight size={16} />
        </button>
      </div>
    </section>
  )
}

function SimulatedTestReview({ isGt, track, testSpec, listeningRes, readingRes, drafts, recordingUrl }) {
  const [skillTab, setSkillTab] = useState(0)
  const [partTab, setPartTab] = useState(0)
  const papers =
    skillTab === 0
      ? testSpec.listeningPapers
      : skillTab === 1
        ? testSpec.readingPapers
        : null
  const scoreFor = (list, res) =>
    list.flatMap((p) => p.items).filter((q) => isUnifiedAnswerCorrect(q, res.values[q.n])).length

  return (
    <section className="exam-results">
      <h1>Test review</h1>
      <p>
        Listening {scoreFor(testSpec.listeningPapers, listeningRes)}/40{'\u3000'}·{'\u3000'}Reading{' '}
        {scoreFor(testSpec.readingPapers, readingRes)}/40
      </p>
      <p>
        Writing and Speaking are for self-review. This rehearsal does not award an IELTS band score.
      </p>

      <ChapterTabs
        index={skillTab}
        move={(next) => {
          setSkillTab(next)
          setPartTab(0)
        }}
        options={SECTION_NAMES}
      />

      {skillTab < 3 && (
        <ChapterTabs
          index={partTab}
          move={setPartTab}
          options={Array.from(
            { length: skillTab === 0 ? 4 : skillTab === 1 ? 3 : 2 },
            (_, idx) => `${['Part', isGt ? 'Section' : 'Passage', 'Task'][skillTab]} ${idx + 1}`
          )}
        />
      )}

      {papers ? (
        <RefPaperReview
          key={`${skillTab}-${partTab}`}
          paper={papers[partTab]}
          answers={(skillTab === 0 ? listeningRes : readingRes).values}
        />
      ) : skillTab === 2 ? (
        <WritingExamSplit
          task={partTab}
          isGt={isGt}
          drafts={drafts}
          customTasks={testSpec.writingTasks}
          review
        />
      ) : (
        <article>
          <h3>Your interview</h3>
          {recordingUrl ? (
            <audio aria-label="Your interview recording" src={recordingUrl} controls />
          ) : (
            <p>No recording saved.</p>
          )}
          <p>
            Did you develop your answers, use precise words and vary your sentences? Listen for clear
            word stress and pauses between ideas.
          </p>
          <a className="text-link" href={refPartStudyHref('speaking', 1, track)}>
            Compare example answers <IconArrowRight size={16} />
          </a>
        </article>
      )}

      <div className="lesson-foot">
        <a href={refMocksHubHref(track)} className="text-link">
          All mock tests
        </a>
      </div>
    </section>
  )
}

export function RefSimulatedTest({ track, setId }) {
  const isGt = track === 'gt'
  const tests = useMemo(() => getUnifiedMockTests(isGt), [isGt])
  const catalogHit = tests.find((t) => t.id === setId) || tests[0]
  const [resolvedSpec, setResolvedSpec] = useState(() => (catalogHit.isLazy ? null : catalogHit))
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let alive = true
    if (!catalogHit.isLazy) {
      setResolvedSpec(catalogHit)
      setLoadError('')
      return undefined
    }
    setResolvedSpec(null)
    setLoadError('')
    resolveUnifiedMockTest(catalogHit.id, isGt)
      .then((loaded) => {
        if (alive) setResolvedSpec(loaded)
      })
      .catch((err) => {
        if (alive) setLoadError(err?.message || 'Could not load this simulated test.')
      })
    return () => {
      alive = false
    }
  }, [catalogHit.id, catalogHit.isLazy, isGt])

  const testSpec = resolvedSpec || catalogHit

  const [stage, setStage] = useState(-1)
  const [subIdx, setSubIdx] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(1800)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [drafts, setDrafts] = useState(['', ''])
  const [recordingUrl, setRecordingUrl] = useState(null)

  const listeningRes = useRefPaperResponses()
  const readingRes = useRefPaperResponses()
  const activeExam = stage >= 0 && stage < 4
  const sectionStartRef = useRef(0)
  const mountedRef = useRef(true)

  function advanceStage() {
    sectionStartRef.current = Date.now()
    setStage((prev) => prev + 1)
    setSecondsLeft(stage === -1 ? 1800 : 3600)
    setConfirmOpen(false)
    setSubIdx(0)
    if (typeof window !== 'undefined') window.scrollTo(0, 0)
  }

  useEffect(() => {
    if (stage < 0 || stage > 2) return undefined
    const deadline = sectionStartRef.current + (stage ? 3600 : 1800) * 1000
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setSecondsLeft(left)
      if (!left) {
        clearInterval(timer)
        advanceStage()
      }
    }, 200)
    return () => clearInterval(timer)
  }, [stage])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    return () => {
      if (recordingUrl) URL.revokeObjectURL(recordingUrl)
    }
  }, [recordingUrl])

  useEffect(() => {
    if (!activeExam) return undefined
    const beforeUnload = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }
    const guardLinks = (e) => {
      const anchor = e.target.closest?.('a[href]')
      if (
        anchor &&
        anchor.hash !== window.location.hash &&
        !window.confirm('Leave the mock test? This attempt will be lost.')
      ) {
        e.preventDefault()
      }
    }
    window.addEventListener('beforeunload', beforeUnload)
    document.addEventListener('click', guardLinks, true)
    return () => {
      window.removeEventListener('beforeunload', beforeUnload)
      document.removeEventListener('click', guardLinks, true)
    }
  }, [activeExam])

  if (loadError) {
    return (
      <section className="mock-start" aria-label="CD-IELTS Mock Tests">
        <h1>Simulated test {catalogHit.number}</h1>
        <p role="alert">{loadError}</p>
        <div className="mock-actions">
          <a href={refMocksHubHref(track)} className="text-link">
            Back to mock tests
          </a>
        </div>
      </section>
    )
  }

  if (catalogHit.isLazy && !resolvedSpec) {
    return (
      <section className="mock-start" aria-label="CD-IELTS Mock Tests">
        <h1>Simulated test {catalogHit.number}</h1>
        <p>Preparing test paper and audio schedule...</p>
      </section>
    )
  }

  if (stage < 0) {
    return <SimBriefing isGt={isGt} testSpec={testSpec} onStart={advanceStage} />
  }
  if (stage === 3) {
    return (
      <SimulatedSpeakingSection
        speakingData={testSpec.speakingData}
        onDone={advanceStage}
        onSaveRecording={(blob) => {
          if (mountedRef.current) setRecordingUrl(URL.createObjectURL(blob))
        }}
      />
    )
  }
  if (stage === 4) {
    return (
      <SimulatedTestReview
        isGt={isGt}
        track={track}
        testSpec={testSpec}
        listeningRes={listeningRes}
        readingRes={readingRes}
        drafts={drafts}
        recordingUrl={recordingUrl}
      />
    )
  }

  const unitLabel = ['Part', isGt ? 'Section' : 'Passage', 'Task'][stage]
  const papers =
    stage === 0
      ? testSpec.listeningPapers
      : stage === 1
        ? testSpec.readingPapers
        : null
  const responses = stage ? readingRes : listeningRes
  const unanswered = papers
    ?.flatMap((p) => p.items)
    .filter((q) => !responses.values[q.n]?.trim()).length
  const summaryText = papers
    ? `${unanswered} questions unanswered. ${responses.flags.length} flagged.`
    : drafts.map((text, idx) => `Task ${idx + 1} · ${countWords(text)} words`).join(' / ')

  return (
    <section className="exam" key={stage}>
      <header className="exam-top">
        <h2>{SECTION_NAMES[stage]}</h2>
        {stage === 0 && (
          <ListeningAutoClock
            listeningPapers={testSpec.listeningPapers}
            elapsed={1800 - secondsLeft}
            onPartChange={setSubIdx}
          />
        )}
        <span role="timer" className={secondsLeft < 120 ? 'last-minute' : ''}>
          <IconClock size={17} />
          {formatRefTime(secondsLeft)}
        </span>
      </header>

      <ChapterTabs
        index={subIdx}
        move={setSubIdx}
        options={Array.from({ length: papers?.length || 2 }, (_, idx) => `${unitLabel} ${idx + 1}`)}
        marks={papers?.map((p) => p.items.some((q) => responses.flags.includes(q.n)))}
      />

      {papers ? (
        <>
          <h2 className="exam-paper-title">{papers[subIdx].title}</h2>
          <RefPaperForm key={subIdx} paper={papers[subIdx]} responses={responses} />
        </>
      ) : (
        <WritingExamSplit
          task={subIdx}
          isGt={isGt}
          drafts={drafts}
          setDrafts={setDrafts}
          customTasks={testSpec.writingTasks}
        />
      )}

      <div className="mock-actions">
        <button type="button" className="secondary" onClick={() => setConfirmOpen(true)}>
          Finish {SECTION_NAMES[stage]}
        </button>
        {subIdx < (papers?.length || 2) - 1 && (
          <button
            type="button"
            className="primary"
            onClick={() => {
              setSubIdx(subIdx + 1)
              if (typeof window !== 'undefined') window.scrollTo(0, 0)
            }}
          >
            Next {unitLabel.toLowerCase()} <IconArrowRight size={15} />
          </button>
        )}
      </div>

      {confirmOpen && (
        <ConfirmDialog
          title={`Finish ${SECTION_NAMES[stage]}?`}
          detail={`${summaryText} You won't be able to change this section after submitting.`}
          label={stage === 2 ? 'Submit Writing' : `Start ${SECTION_NAMES[stage + 1]}`}
          onCancel={() => setConfirmOpen(false)}
          onAccept={advanceStage}
        />
      )}
    </section>
  )
}
