/**
 * Interactive Visual Teaching Demos for Artico IELTS Study Lessons.
 *
 * Implements the calm, self-explanatory visual teaching mechanisms from the
 * Artico IELTS visual direction:
 * - Listening Timeline + 3 hairline rules (How Part 1 / Listening works)
 * - Split Frame Table vs Synced Audio (Forms, notes and tables)
 * - Synced Dialogue + Margin Notes + Answer Reveal (When the speaker changes their mind)
 * - Animated Map Route + Synced Directions (Follow directions on a map)
 * - Option-by-Option Dismissal Verdicts (Choose between options)
 * - Animated SVG Speaker-to-Opinion Connector Diagram (Match opinions to speakers)
 * - Paraphrase Hanging Alignment Pairs (Sentences and short answers)
 * - Horizontal Signpost Flow-Chart (Follow the sequence)
 * - Reading Newsreader Passage + Color-Coded Evidence & Verdict Pills (TFNG / YNNG / Headings / Paraphrase)
 */
import React, { useEffect, useState } from 'react'
import { WaveformBar } from '../ieltsAudioPlayer.jsx'

function useDemoClock(durationSec = 12, autoPlay = true) {
  const [playing, setPlaying] = useState(autoPlay)
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    let raf = 0
    const tick = (now) => {
      const dt = (now - last) / 1000
      last = now
      setElapsed((prev) => (prev + dt) % durationSec)
      raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [playing, durationSec])

  const progress = Math.min(1, Math.max(0, elapsed / durationSec))
  const seek = (ratio) => setElapsed(Math.max(0, Math.min(durationSec - 0.05, ratio * durationSec)))
  const jumpToStep = (stepIndex, totalSteps) => {
    setElapsed((stepIndex / totalSteps) * durationSec + 0.1)
  }

  return { playing, setPlaying, elapsed, progress, seek, jumpToStep }
}

function StatusCross({ label }) {
  return (
    <span className="vd-v" style={{ color: '#B04743' }}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="9" fill="#FCEEEE" />
        <path d="M6 6l6 6M12 6l-6 6" stroke="#B04743" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {label}
    </span>
  )
}

function StatusCheck({ label }) {
  return (
    <span className="vd-v" style={{ color: '#246B4B' }}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="9" fill="#EAF5EE" />
        <path d="M5 9.5l3 3 5-6" fill="none" stroke="#246B4B" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {label}
    </span>
  )
}

/* 1. Listening Overview Timeline (Artboard 03) */
function ListeningTimelineDemo() {
  return (
    <div>
      <section className="vd-cd" style={{ padding: '28px 32px 20px' }}>
        <div className="vd-k">A typical Part 1 recording, start to finish</div>
        <div className="vd-tl">
          <div style={{ flex: 2 }}>
            <b>Opening</b>
            <i>1</i><i>2</i>
          </div>
          <div style={{ flex: 3 }}>
            <b>Details</b>
            <i>3</i><i>4</i><i>5</i>
          </div>
          <div style={{ flex: 3 }}>
            <b>Arrangements</b>
            <i>6</i><i>7</i><i>8</i>
          </div>
          <div style={{ flex: 2 }}>
            <b>Closing</b>
            <i>9</i><i>10</i>
          </div>
        </div>
        <div className="vd-k" style={{ textAlign: 'right' }}>time &rarr;</div>
      </section>

      <div className="vd-ru">
        <p><b>Same order</b>Answers come in the same order as the recording.</p>
        <p><b>Once only</b>Missed one? Let it go and listen for the next.</p>
        <p><b>Exact words</b>Write what you hear, within the word limit.</p>
      </div>

      <p className="vd-k" style={{ margin: '28px 0 0', maxWidth: 580, lineHeight: 1.6 }}>
        Parts 1 to 3 give you short preview pauses before each block. Part 4 runs continuously from Q31 to Q40 with one upfront scan and 2 minutes at the end to check spelling.
      </p>
    </div>
  )
}

/* 2. Forms, Notes and Tables Split Frame (Artboard 07) */
function FormsTablesDemo() {
  const { playing, setPlaying, progress, seek, jumpToStep } = useDemoClock(12, true)
  const step = Math.min(2, Math.floor(progress * 3))
  const revealed1 = progress >= 0.14
  const revealed2 = progress >= 0.48
  const revealed3 = progress >= 0.8

  return (
    <div>
      <div className="vd-g5">
        <section className="vd-cd">
          <div className="vd-k" style={{ marginBottom: 14 }}>
            <b style={{ color: '#182230' }}>What you see</b> · Write no more than two words and/or a number.
          </div>
          <table className="vd-tb">
            <thead>
              <tr>
                <th>Activity</th>
                <th>Day</th>
                <th>Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Yoga</td>
                <td>
                  <span className={`vd-bl${revealed1 ? ' is-filled' : ''}`}>
                    <b>1</b>{revealed1 ? 'Tuesday' : ''}
                  </span>
                  <div style={{ marginTop: 8 }}><span className="vd-pt">a day</span></div>
                </td>
                <td>£8</td>
              </tr>
              <tr>
                <td>Swimming</td>
                <td>Friday</td>
                <td>
                  <span className={`vd-bl${revealed2 ? ' is-filled' : ''}`}>
                    <b>2</b>{revealed2 ? '£9.50' : ''}
                  </span>
                  <div style={{ marginTop: 8 }}><span className="vd-pt">a price</span></div>
                </td>
              </tr>
              <tr>
                <td>Climbing</td>
                <td>
                  <span className={`vd-bl${revealed3 ? ' is-filled' : ''}`}>
                    <b>3</b>{revealed3 ? 'Saturday' : ''}
                  </span>
                  <div style={{ marginTop: 8 }}><span className="vd-pt">a day</span></div>
                </td>
                <td>£12</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="vd-cd">
          <div style={{ marginBottom: 14 }}>
            <WaveformBar
              playing={playing}
              progress={progress}
              timeLabel="0:12"
              onToggle={() => setPlaying((v) => !v)}
              onSeek={seek}
            />
          </div>
          <p className={`vd-ln${step === 0 ? ' is-active' : ''}`} style={{ fontSize: 17 }} onClick={() => jumpToStep(0, 3)}>
            Yoga is on <span className="vd-ok">Tuesday</span><sup className="vd-sup">1</sup> evenings.
          </p>
          <p className={`vd-ln${step === 1 ? ' is-active' : ''}`} style={{ fontSize: 17 }} onClick={() => jumpToStep(1, 3)}>
            Swimming is still on Fridays. It&rsquo;s <span className="vd-ok">nine pounds fifty</span><sup className="vd-sup">2</sup> now.
          </p>
          <p className={`vd-ln${step === 2 ? ' is-active' : ''}`} style={{ fontSize: 17 }} onClick={() => jumpToStep(2, 3)}>
            Climbing is <span className="vd-ok">Saturday</span><sup className="vd-sup">3</sup> mornings.
          </p>
        </section>
      </div>

      <p style={{ margin: '22px 0 0', fontSize: 16, lineHeight: 1.55, color: '#3B4757', maxWidth: 640 }}>
        A column tells you the word type. Every blank under Day is a day; every blank under Cost is a price.
      </p>
    </div>
  )
}

/* 3. Change-of-Mind / Distractor Audio Sync (Artboard 00) */
function DistractorChangeDemo() {
  const { playing, setPlaying, progress, seek, jumpToStep } = useDemoClock(12, true)
  const step = Math.min(3, Math.floor(progress * 4))
  const confirmed = progress >= 0.74

  return (
    <section className="vd-cd">
      <WaveformBar
        playing={playing}
        progress={progress}
        timeLabel="0:12"
        large
        onToggle={() => setPlaying((v) => !v)}
        onSeek={seek}
      />

      <div className="vd-g">
        <p className={`vd-ln vd-h${step === 0 ? ' is-active' : ''}`} onClick={() => jumpToStep(0, 4)}>
          <span className="vd-sp">Receptionist</span>
          Would <span className="vd-d">Tuesday</span> at ten suit you?
        </p>
        <p className="vd-nt">
          <span className="vd-nt-label" style={{ color: '#B04743' }}>Offered</span>
          A time is suggested. Don&rsquo;t lock it in yet.
        </p>

        <p className={`vd-ln vd-h${step === 1 ? ' is-active' : ''}`} onClick={() => jumpToStep(1, 4)}>
          <span className="vd-sp">Caller</span>
          <span className="vd-d">Tuesday&rsquo;s no good,</span>{' '}
          <span className="vd-c2">actually</span>, I have a class. Could we do Thursday?
        </p>
        <p className="vd-nt">
          <span className="vd-nt-label" style={{ color: '#925812' }}>Change signal</span>
          &ldquo;No good, actually&rdquo; cancels the first answer.
        </p>

        <p className={`vd-ln vd-h${step === 2 ? ' is-active' : ''}`} onClick={() => jumpToStep(2, 4)}>
          <span className="vd-sp">Receptionist</span>
          Thursday at ten is free.
        </p>
        <p className="vd-nt">
          <span className="vd-nt-label" style={{ color: '#5E6A7A' }}>Not yet</span>
          Hearing it again is not confirming it.
        </p>

        <p className={`vd-ln vd-h${step === 3 ? ' is-active' : ''}`} onClick={() => jumpToStep(3, 4)}>
          <span className="vd-sp">Caller</span>
          Perfect. <span className="vd-ok">Thursday it is.</span>
        </p>
        <p className="vd-nt">
          <span className="vd-nt-label" style={{ color: '#246B4B' }}>Answer</span>
          Agreement confirms it. This is what you write.
        </p>
      </div>

      <div className="vd-answer-strip">
        <span className="vd-k">Appointment day</span>
        <span className={`vd-answer-pill${confirmed ? '' : ' is-pending'}`}>
          {confirmed ? 'Thursday' : 'Listening...'}
        </span>
      </div>
    </section>
  )
}

/* 4. Live Animated Map Directions (Artboard 04) */
function MapDirectionsDemo() {
  const { playing, setPlaying, progress, seek, jumpToStep } = useDemoClock(12, true)
  const step = Math.min(2, Math.floor(progress * 3))
  const routeOffset = Math.max(0, 100 - Math.min(1, progress / 0.78) * 100)
  const arrived = progress >= 0.75

  return (
    <div className="vd-g4">
      <section className="vd-cd" style={{ padding: 20 }}>
        <div style={{ marginBottom: 16 }}>
          <WaveformBar
            playing={playing}
            progress={progress}
            timeLabel="0:12"
            onToggle={() => setPlaying((v) => !v)}
            onSeek={seek}
          />
        </div>

        <svg
          viewBox="0 0 420 300"
          style={{ width: '100%', display: 'block' }}
          role="img"
          aria-label="Map: a gate, a cafe, a fountain and buildings A to E"
          fontFamily="Inter, sans-serif"
          fontSize="13"
          textAnchor="middle"
          fill="#5E6A7A"
        >
          <rect width="420" height="300" rx="12" fill="#F1F3F7" />
          <path d="M210 288V110H30" fill="none" stroke="#ffffff" strokeWidth="26" />
          <g fill="#ffffff" stroke="#D5DCE6" strokeWidth="1.5">
            <rect x="146" y="50" width="44" height="40" rx="6" />
            <rect x="94" y="50" width="44" height="40" rx="6" />
            <rect x="146" y="130" width="44" height="40" rx="6" />
            <rect x="94" y="130" width="44" height="40" rx="6" />
            <rect x="42" y="130" width="44" height="40" rx="6" />
            <rect x="236" y="170" width="72" height="50" rx="6" />
          </g>
          {arrived && (
            <rect x="94" y="130" width="44" height="40" rx="6" fill="#EAF5EE" stroke="#246B4B" strokeWidth="2.5" />
          )}
          <path
            pathLength="100"
            d="M210 288V110H116"
            fill="none"
            stroke="#285BC0"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={routeOffset}
          />
          <circle cx="210" cy="110" r="8" fill="#ffffff" stroke="#285BC0" strokeWidth="2" />
          <circle cx="210" cy="288" r="6" fill="#285BC0" />
          <text x="168" y="75">A</text>
          <text x="116" y="75">B</text>
          <text x="168" y="155">D</text>
          <text x="116" y="155" fill={arrived ? '#246B4B' : '#5E6A7A'} fontWeight={arrived ? '600' : '400'}>C</text>
          <text x="64" y="155">E</text>
          <text x="272" y="200">Café</text>
          <text x="240" y="92">Fountain</text>
          <text x="262" y="284">Main gate</text>
        </svg>
      </section>

      <section>
        <div onClick={() => jumpToStep(0, 3)}>
          <p className={`vd-ln${step === 0 ? ' is-active' : ''}`}>
            <span className="vd-dr">Walk straight ahead</span> from the main gate.
          </p>
          <p className="vd-dir-note">
            <b style={{ color: '#285BC0' }}>Direction</b> Words like &ldquo;straight ahead&rdquo; move your pencil.
          </p>
        </div>

        <div onClick={() => jumpToStep(1, 3)}>
          <p className={`vd-ln${step === 1 ? ' is-active' : ''}`}>
            <span className="vd-dr">Pass</span> the café <span className="vd-dr">on your right</span>, then{' '}
            <span className="vd-dr">turn left</span> at the fountain.
          </p>
          <p className="vd-dir-note">
            <b style={{ color: '#285BC0' }}>Direction</b> &ldquo;Right&rdquo; is the café&rsquo;s side as you walk north.
          </p>
        </div>

        <div onClick={() => jumpToStep(2, 3)}>
          <p className={`vd-ln${step === 2 ? ' is-active' : ''}`}>
            The studio is <span className="vd-ok">the second building on your left.</span>
          </p>
          <p className="vd-dir-note">
            <b style={{ color: '#246B4B' }}>Answer</b> Count from the turn, not from the gate.
          </p>
        </div>

        <div className="vd-answer-strip">
          <span className="vd-k">Studio</span>
          <span className={`vd-answer-pill${arrived ? '' : ' is-pending'}`} style={{ minWidth: 64 }}>
            {arrived ? 'C' : '...'}
          </span>
        </div>
      </section>
    </div>
  )
}

/* 5. Multiple Choice Option Dismissal (Artboard 08) */
function MultipleChoiceDismissalDemo() {
  const { playing, setPlaying, progress, seek, jumpToStep } = useDemoClock(12, true)
  const step = progress < 0.5 ? 0 : 1

  return (
    <div>
      <section className="vd-cd">
        <div style={{ marginBottom: 14 }}>
          <WaveformBar
            playing={playing}
            progress={progress}
            timeLabel="0:12"
            onToggle={() => setPlaying((v) => !v)}
            onSeek={seek}
          />
        </div>
        <p className={`vd-ln${step === 0 ? ' is-active' : ''}`} style={{ fontSize: 17 }} onClick={() => jumpToStep(0, 2)}>
          Some people think we are changing the hours <span className="vd-d">to save money</span>, and others that it is{' '}
          <span className="vd-d">about staffing</span>.
        </p>
        <p className={`vd-ln${step === 1 ? ' is-active' : ''}`} style={{ fontSize: 17 }} onClick={() => jumpToStep(1, 2)}>
          But the real reason is simple: <span className="vd-ok">students told us they study late</span>.
        </p>
      </section>

      <section className="vd-cd" style={{ marginTop: 20 }}>
        <div className="vd-k"><b style={{ color: '#182230' }}>Question 6</b> · Choose the correct letter.</div>
        <p style={{ fontSize: 18, fontWeight: 500, margin: '10px 0 4px', color: '#182230' }}>
          Why is the library changing its opening hours?
        </p>
        <div className="vd-op">
          <b>A</b>
          <span>To save money</span>
          <StatusCross label="Mentioned, then dismissed" />
        </div>
        <div className="vd-op is-yes">
          <b>B</b>
          <span>To suit students</span>
          <StatusCheck label="What the speaker means" />
        </div>
        <div className="vd-op">
          <b>C</b>
          <span>To reduce staff costs</span>
          <StatusCross label="Mentioned, not the reason" />
        </div>
        <p className="vd-k" style={{ margin: '16px 0 0' }}>
          Choose two letters? Same method: test every option, keep the two that match.
        </p>
      </section>
    </div>
  )
}

/* 6. Speaker-to-Opinion Connector Matching (Artboard 09) */
function SpeakerMatchingDemo() {
  const { playing, setPlaying, progress, seek, jumpToStep } = useDemoClock(12, true)
  const activeStep = Math.min(2, Math.floor(progress * 3))
  const show1 = progress >= 0.05
  const show2 = progress >= 0.35
  const show3 = progress >= 0.68

  return (
    <section className="vd-cd">
      <div style={{ marginBottom: 20 }}>
        <WaveformBar
          playing={playing}
          progress={progress}
          timeLabel="0:12"
          onToggle={() => setPlaying((v) => !v)}
          onSeek={seek}
        />
      </div>
      <div className="vd-k" style={{ marginBottom: 14 }}>
        <b style={{ color: '#182230' }}>Questions 21-23</b> · What opinion does each student give about the experiment?
      </div>
      <div className="vd-mx">
        <div className="vd-mc">
          <div className={`vd-si${activeStep === 0 ? ' is-active' : ''}`} onClick={() => jumpToStep(0, 3)}>
            <b>21</b>
            <div><span className="vd-k" style={{ display: 'block' }}>Anna</span>&ldquo;Honestly, it just took far too long to set up.&rdquo;</div>
          </div>
          <div className={`vd-si${activeStep === 1 ? ' is-active' : ''}`} onClick={() => jumpToStep(1, 3)}>
            <b>22</b>
            <div><span className="vd-k" style={{ display: 'block' }}>Ben</span>&ldquo;We could have planned it much better.&rdquo;</div>
          </div>
          <div className={`vd-si${activeStep === 2 ? ' is-active' : ''}`} onClick={() => jumpToStep(2, 3)}>
            <b>23</b>
            <div><span className="vd-k" style={{ display: 'block' }}>Chloe</span>&ldquo;What surprised me was how different the results were.&rdquo;</div>
          </div>
        </div>

        <svg viewBox="0 0 120 260" preserveAspectRatio="none" style={{ width: '100%', height: 260 }} aria-hidden="true">
          <path
            d="M0 40L120 164"
            fill="none"
            stroke="#285BC0"
            strokeWidth={activeStep === 0 ? 3 : 2}
            strokeLinecap="round"
            opacity={show1 ? (activeStep === 0 ? 1 : 0.45) : 0}
          />
          <path
            d="M0 130L120 28"
            fill="none"
            stroke="#285BC0"
            strokeWidth={activeStep === 1 ? 3 : 2}
            strokeLinecap="round"
            opacity={show2 ? (activeStep === 1 ? 1 : 0.45) : 0}
          />
          <path
            d="M0 220L120 96"
            fill="none"
            stroke="#285BC0"
            strokeWidth={activeStep === 2 ? 3 : 2}
            strokeLinecap="round"
            opacity={show3 ? (activeStep === 2 ? 1 : 0.45) : 0}
          />
        </svg>

        <div className="vd-mc">
          <div className={`vd-so${activeStep === 1 && show2 ? ' is-active' : ''}`}><b>A</b>It was badly planned.</div>
          <div className={`vd-so${activeStep === 2 && show3 ? ' is-active' : ''}`}><b>B</b>The results were unexpected.</div>
          <div className={`vd-so${activeStep === 0 && show1 ? ' is-active' : ''}`}><b>C</b>It took too long.</div>
          <div className="vd-so is-unused"><b>D</b>It cost too much.</div>
        </div>
      </div>
      <p className="vd-k" style={{ margin: '18px 0 0' }}>
        One option is not used. &ldquo;Too long to set up&rdquo; and &ldquo;it took too long&rdquo; mean the same.
      </p>
    </section>
  )
}

/* 7. Paraphrase Sentences & Short Answers (Artboard 10) */
function ParaphrasePairsDemo() {
  const { playing, setPlaying, progress, seek, jumpToStep } = useDemoClock(12, true)
  const step = progress < 0.5 ? 0 : 1

  return (
    <div>
      <section className="vd-cd">
        <div style={{ marginBottom: 12 }}>
          <WaveformBar
            playing={playing}
            progress={progress}
            timeLabel="0:12"
            onToggle={() => setPlaying((v) => !v)}
            onSeek={seek}
          />
        </div>

        <div className="vd-qb is-first" onClick={() => jumpToStep(0, 2)}>
          <div className="vd-k" style={{ marginBottom: 8 }}>
            <b style={{ color: '#182230' }}>Sentence completion</b> · No more than two words
          </div>
          <p className="vd-ql vd-h">
            <span className="vd-sp">Question</span>
            The tutor <span className="vd-dr">recommends</span><sup className="vd-sup">1</sup>{' '}
            <span className={`vd-bl${step === 0 ? ' is-filled' : ''}`}><b>1</b>{step === 0 ? 'journal articles' : ''}</span>{' '}
            as the <span className="vd-dr">best sources</span><sup className="vd-sup">2</sup>.
          </p>
          <p className={`vd-ln vd-h${step === 0 ? ' is-active' : ''}`} style={{ fontSize: 17 }}>
            <span className="vd-sp">Speaker</span>
            I would <span className="vd-dr">suggest</span><sup className="vd-sup">1</sup> you{' '}
            <span className="vd-dr">rely on</span><sup className="vd-sup">2</sup> recent{' '}
            <span className="vd-ok">journal articles</span>{' '}
            <span className="vd-d">rather than websites</span>.
          </p>
        </div>

        <div className="vd-qb" onClick={() => jumpToStep(1, 2)}>
          <div className="vd-k" style={{ marginBottom: 8 }}>
            <b style={{ color: '#182230' }}>Short answer</b> · No more than three words
          </div>
          <p className="vd-ql vd-h">
            <span className="vd-sp">Question</span>
            What must students <span className="vd-dr">hand in</span><sup className="vd-sup">1</sup> before the{' '}
            <span className="vd-dr">deadline</span><sup className="vd-sup">2</sup>?{' '}
            <span className={`vd-bl${step === 1 ? ' is-filled' : ''}`}><b>2</b>{step === 1 ? 'short progress report' : ''}</span>
          </p>
          <p className={`vd-ln vd-h${step === 1 ? ' is-active' : ''}`} style={{ fontSize: 17 }}>
            <span className="vd-sp">Speaker</span>
            A <span className="vd-ok">short progress report</span>{' '}
            <span className="vd-dr">has to be in</span><sup className="vd-sup">1</sup> before{' '}
            <span className="vd-dr">the end of the month</span><sup className="vd-sup">2</sup>.
          </p>
        </div>
      </section>

      <p className="vd-k" style={{ margin: '20px 0 0', maxWidth: 620, lineHeight: 1.6 }}>
        Listen for the idea, then copy the exact words you hear. Summary completion works the same way across a longer paragraph.
      </p>
    </div>
  )
}

/* 8. Horizontal Sequence Flow-Chart (Artboard 11) */
function LectureFlowchartDemo() {
  const { playing, setPlaying, progress, seek, jumpToStep } = useDemoClock(12, true)
  const step = Math.min(3, Math.floor(progress * 4))

  return (
    <div>
      <section className="vd-cd">
        <WaveformBar
          playing={playing}
          progress={progress}
          timeLabel="0:12"
          onToggle={() => setPlaying((v) => !v)}
          onSeek={seek}
        />

        <div className="vd-fw">
          <div className={`vd-fb${step === 0 ? ' is-active' : ''}`} onClick={() => jumpToStep(0, 4)}>
            Seeds are collected in autumn
          </div>
          <span className="vd-ar" aria-hidden="true">&rarr;</span>
          <div className={`vd-fb${step === 1 ? ' is-active' : ''}`} onClick={() => jumpToStep(1, 4)}>
            Kept in <span className={`vd-bl${step >= 1 ? ' is-filled' : ''}`} style={{ minWidth: 54 }}><b>1</b>{step >= 1 ? 'cold storage' : ''}</span> for several weeks
          </div>
          <span className="vd-ar" aria-hidden="true">&rarr;</span>
          <div className={`vd-fb${step === 2 ? ' is-active' : ''}`} onClick={() => jumpToStep(2, 4)}>
            Seedlings grown in a <span className={`vd-bl${step >= 2 ? ' is-filled' : ''}`} style={{ minWidth: 54 }}><b>2</b>{step >= 2 ? 'greenhouse' : ''}</span>
          </div>
          <span className="vd-ar" aria-hidden="true">&rarr;</span>
          <div className={`vd-fb${step === 3 ? ' is-active' : ''}`} onClick={() => jumpToStep(3, 4)}>
            Planted out in <span className={`vd-bl${step >= 3 ? ' is-filled' : ''}`} style={{ minWidth: 54 }}><b>3</b>{step >= 3 ? 'spring' : ''}</span>
          </div>
        </div>

        <p className={`vd-ln${step === 0 ? ' is-active' : ''}`} style={{ fontSize: 17 }} onClick={() => jumpToStep(0, 4)}>
          <span className="vd-dr">First</span>, the seeds are collected in autumn.
        </p>
        <p className={`vd-ln${step === 1 ? ' is-active' : ''}`} style={{ fontSize: 17 }} onClick={() => jumpToStep(1, 4)}>
          <span className="vd-dr">Then</span> they are kept in <span className="vd-ok">cold storage</span> for several weeks.
        </p>
        <p className={`vd-ln${step === 2 ? ' is-active' : ''}`} style={{ fontSize: 17 }} onClick={() => jumpToStep(2, 4)}>
          <span className="vd-dr">After that</span>, the seedlings are grown in a <span className="vd-ok">greenhouse</span>.
        </p>
        <p className={`vd-ln${step === 3 ? ' is-active' : ''}`} style={{ fontSize: 17 }} onClick={() => jumpToStep(3, 4)}>
          <span className="vd-dr">Finally</span>, they are planted out in <span className="vd-ok">spring</span>.
        </p>
      </section>

      <p style={{ margin: '22px 0 0', fontSize: 16, lineHeight: 1.55, color: '#3B4757', maxWidth: 640 }}>
        Signpost words move you to the next box. Listen for them, then listen for the exact answer.
      </p>
    </div>
  )
}

/* 9. Reading Evidence & Verdict Split (Artboard 01) */
function ReadingEvidenceDemo({ variant = 'tfng' }) {
  const [focusIdx, setFocusIdx] = useState(null)

  if (variant === 'ynng') {
    return (
      <div className="vd-g2">
        <section className="vd-cd" style={{ padding: '34px 40px' }}>
          <div className="vd-k" style={{ marginBottom: 16 }}>Passage excerpt · Writer&rsquo;s view vs. cited voices</div>
          <p className="vd-pa">
            City planners often claim that wider roads ease congestion. Yet{' '}
            <span className="vd-e1" style={{ outline: focusIdx === 0 ? '2px solid #246B4B' : 'none' }}>
              the writer argues that adding lanes only invites more cars
            </span>
            <sup className="vd-sup vd-sup-muted">1</sup>.{' '}
            <span className="vd-n" style={{ outline: focusIdx === 2 ? '2px solid #6F7B8B' : 'none' }}>
              A 2021 transport report compared bus lanes across four capitals.
            </span>
            <sup className="vd-sup vd-sup-muted">3</sup> In the final section, the author concludes that{' '}
            <span className="vd-e2" style={{ outline: focusIdx === 1 ? '2px solid #925812' : 'none' }}>
              congestion pricing remains politically difficult, not effortless
            </span>
            <sup className="vd-sup vd-sup-muted">2</sup>.
          </p>
          <div className="vd-k" style={{ marginTop: 28, paddingTop: 16, borderTop: '1px solid #E2E7EE', display: 'flex', gap: 18, flexWrap: 'wrap' }}>
            <span><span className="vd-e1">agrees with writer</span></span>
            <span><span className="vd-e2">contradicts writer</span></span>
            <span><span className="vd-n">topic present, no view</span></span>
          </div>
        </section>

        <section>
          <div className="vd-k" style={{ paddingBottom: 10 }}>Three claims</div>
          <div className={`vd-stmt${focusIdx === 0 ? ' is-focused' : ''}`} onClick={() => setFocusIdx(focusIdx === 0 ? null : 0)}>
            <p><b>1</b>Building wider roads fails to solve traffic congestion.</p>
            <span className="vd-pl is-true">Yes</span>
            <small>Matches the writer&rsquo;s own argument, not the planners&rsquo; claim.</small>
          </div>
          <div className={`vd-stmt${focusIdx === 1 ? ' is-focused' : ''}`} onClick={() => setFocusIdx(focusIdx === 1 ? null : 1)}>
            <p><b>2</b>The author believes congestion pricing is easy to pass.</p>
            <span className="vd-pl is-false">No</span>
            <small>&ldquo;Politically difficult, not effortless&rdquo; directly opposes &ldquo;easy&rdquo;.</small>
          </div>
          <div className={`vd-stmt${focusIdx === 2 ? ' is-focused' : ''}`} onClick={() => setFocusIdx(focusIdx === 2 ? null : 2)}>
            <p><b>3</b>The 2021 report proved bus lanes reduced emissions by half.</p>
            <span className="vd-pl is-ng">Not given</span>
            <small>The report is named, but no emissions figure is stated.</small>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="vd-g2">
      <section className="vd-cd" style={{ padding: '36px 44px' }}>
        <div className="vd-k" style={{ marginBottom: 16 }}>Passage 1 · Cycling to work</div>
        <p className="vd-pa">
          Between 2015 and 2022, the number of people cycling to work in the city{' '}
          <span className="vd-e1" style={{ outline: focusIdx === 0 ? '2px solid #246B4B' : 'none' }}>
            rose from 11,000 to 22,000 a day
          </span>
          <sup className="vd-sup vd-sup-muted">1</sup>.{' '}
          <span className="vd-n" style={{ outline: focusIdx === 2 ? '2px solid #6F7B8B' : 'none' }}>
            Local officials credit the new protected lanes.
          </span>
          <sup className="vd-sup vd-sup-muted">3</sup> Yet a survey of recent converts found that{' '}
          <span className="vd-e2" style={{ outline: focusIdx === 1 ? '2px solid #925812' : 'none' }}>
            fewer than a third said they felt safer
          </span>
          <sup className="vd-sup vd-sup-muted">2</sup> than before. Many cited lower fuel costs and quicker journeys instead.
        </p>
        <div className="vd-k" style={{ marginTop: 28, paddingTop: 16, borderTop: '1px solid #E2E7EE', display: 'flex', gap: 18, flexWrap: 'wrap' }}>
          <span><span className="vd-e1">says the same</span></span>
          <span><span className="vd-e2">says the opposite</span></span>
          <span><span className="vd-n">closest, but silent</span></span>
        </div>
      </section>

      <section>
        <div className="vd-k" style={{ paddingBottom: 10 }}>Three statements</div>
        <div className={`vd-stmt${focusIdx === 0 ? ' is-focused' : ''}`} onClick={() => setFocusIdx(focusIdx === 0 ? null : 0)}>
          <p><b>1</b>The number of cycle commuters doubled between 2015 and 2022.</p>
          <span className="vd-pl is-true">True</span>
          <small>11,000 to 22,000 says the same thing in other words.</small>
        </div>
        <div className={`vd-stmt${focusIdx === 1 ? ' is-focused' : ''}`} onClick={() => setFocusIdx(focusIdx === 1 ? null : 1)}>
          <p><b>2</b>Most new cyclists said they felt safer on the roads.</p>
          <span className="vd-pl is-false">False</span>
          <small>&ldquo;Fewer than a third&rdquo; says the opposite of &ldquo;most&rdquo;.</small>
        </div>
        <div className={`vd-stmt${focusIdx === 2 ? ' is-focused' : ''}`} onClick={() => setFocusIdx(focusIdx === 2 ? null : 2)}>
          <p><b>3</b>Officials plan to build more protected lanes.</p>
          <span className="vd-pl is-ng">Not given</span>
          <small>Officials are mentioned, but nothing says what they plan.</small>
        </div>
        <p style={{ margin: '6px 0 0', paddingTop: 18, borderTop: '1px solid #E2E7EE', fontSize: 15, lineHeight: 1.55, color: '#3B4757' }}>
          True and False need evidence in the text. Not Given means there is none.
        </p>
        <p className="vd-k" style={{ margin: '8px 0 0' }}>This question type can appear with any passage.</p>
      </section>
    </div>
  )
}

/* 10. Reading Time & Order Architecture Timeline (r-01) */
function ReadingArchitectureDemo() {
  return (
    <div>
      <section className="vd-cd" style={{ padding: '28px 32px 20px' }}>
        <div className="vd-k">60 minutes across 3 passages · 40 questions</div>
        <div className="vd-tl">
          <div style={{ flex: 3 }}>
            <b>Passage 1 · 15 min</b>
            <i>1</i><i>2</i><i>3</i><i>4</i><i>5</i>
            <span className="vd-k" style={{ marginLeft: 4 }}>&hellip; 13</span>
          </div>
          <div style={{ flex: 4 }}>
            <b>Passage 2 · 20 min</b>
            <i>14</i><i>15</i><i>16</i>
            <span className="vd-k" style={{ marginLeft: 4 }}>&hellip; 26</span>
          </div>
          <div style={{ flex: 5 }}>
            <b>Passage 3 · 25 min</b>
            <i>27</i><i>28</i><i>29</i>
            <span className="vd-k" style={{ marginLeft: 4 }}>&hellip; 40</span>
          </div>
        </div>
        <div className="vd-k" style={{ textAlign: 'right' }}>difficulty &rarr;</div>
      </section>

      <div className="vd-ru">
        <p><b>In order</b>TFNG, YNNG, MCQ, and gap fills follow the passage from top to bottom.</p>
        <p><b>Out of order</b>Headings and matching information can live anywhere; read the paragraph first.</p>
        <p><b>No transfer time</b>Enter every answer directly on screen as you find its exact sentence.</p>
      </div>
    </div>
  )
}

export function IeltsVisualDemo({ lessonId, skill }) {
  const [p3Tab, setP3Tab] = useState('match')

  if (skill === 'listening') {
    if (lessonId === 'l-01') return <ListeningTimelineDemo />
    if (lessonId === 'l-02') return <FormsTablesDemo />
    if (lessonId === 'l-03') return <DistractorChangeDemo />
    if (lessonId === 'l-04') return <MapDirectionsDemo />
    if (lessonId === 'l-05') return <MultipleChoiceDismissalDemo />
    if (lessonId === 'l-06') {
      return (
        <div>
          <div className="vd-subtabs" style={{ marginTop: 0, marginBottom: 18 }}>
            <button type="button" className={p3Tab === 'match' ? 'is-active' : ''} onClick={() => setP3Tab('match')}>
              Match opinions to speakers
            </button>
            <button type="button" className={p3Tab === 'para' ? 'is-active' : ''} onClick={() => setP3Tab('para')}>
              Sentences &amp; short answers
            </button>
          </div>
          {p3Tab === 'match' ? <SpeakerMatchingDemo /> : <ParaphrasePairsDemo />}
        </div>
      )
    }
    if (lessonId === 'l-07') return <LectureFlowchartDemo />
    if (lessonId === 'l-08') return <ParaphrasePairsDemo />
  }

  if (skill === 'reading') {
    if (lessonId === 'r-01') return <ReadingArchitectureDemo />
    if (lessonId === 'r-03' || lessonId === 'r-02') return <ReadingEvidenceDemo variant="tfng" />
    if (lessonId === 'r-04') return <ReadingEvidenceDemo variant="ynng" />
  }

  return null
}
