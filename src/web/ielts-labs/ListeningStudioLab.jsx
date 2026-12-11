/**
 * Listening Studio Lab
 * Audio-centered IELTS listening console with:
 * - Multi-accent playback (0.8x / 1.0x), scrubber, and turn jumping
 * - Attempt-first micro-check (supports word-limit gap fills and MCQs)
 * - Synchronized Transcript X-Ray highlighting distractors, pivots, connected speech, and evidence
 */

import React, { useEffect, useRef, useState } from 'react'

function formatSec(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const s = Math.floor(sec)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

function norm(val) {
  return String(val ?? '')
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:]+$/g, '')
    .replace(/\s+/g, ' ')
}

function checkItem(item, rawValue) {
  const entered = norm(rawValue)
  if (!entered) return false
  if (item.maxWords) {
    const wc = entered.split(/\s+/).filter(Boolean).length
    if (wc > item.maxWords) return false
  }
  const accepted = (item.acceptedAnswers || [item.answer]).map(norm)
  return accepted.includes(entered)
}

function renderAnnotatedText(text, xrayOn) {
  if (!xrayOn) {
    return text.replace(/\{\{(distractor|pivot|evidence|connected)\|([^}]+)\}\}/g, '$2')
  }
  const parts = text.split(/(\{\{(?:distractor|pivot|evidence|connected)\|[^}]+\}\})/g)
  return parts.map((part, idx) => {
    const match = part.match(/^\{\{(distractor|pivot|evidence|connected)\|([^}]+)\}\}$/)
    if (!match) return <React.Fragment key={idx}>{part}</React.Fragment>
    const [, kind, phrase] = match
    return (
      <mark key={idx} className={`il-tag-${kind}`}>
        {phrase}
      </mark>
    )
  })
}

function BellfordFloorplanSvg() {
  return (
    <figure className="il-map-figure">
      <svg viewBox="0 0 640 310" width="100%" role="img" aria-label="Bellford Study Centre floorplan with compass rose and rooms A to F">
        <rect x="0" y="0" width="640" height="310" rx="8" fill="#f8fafc" />
        {/* Compass Rose */}
        <g transform="translate(592, 46)">
          <circle cx="0" cy="0" r="22" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="0" y1="-15" x2="0" y2="15" stroke="#285bcc" strokeWidth="1.5" />
          <line x1="-15" y1="0" x2="15" y2="0" stroke="#94a3b8" strokeWidth="1" />
          <polygon points="0,-16 -4,-7 4,-7" fill="#285bcc" />
          <text x="0" y="-25" textAnchor="middle" fontSize="11" fontWeight="700" fill="#285bcc">N</text>
          <text x="27" y="4" textAnchor="middle" fontSize="10" fill="#5b6777">E</text>
          <text x="-27" y="4" textAnchor="middle" fontSize="10" fill="#5b6777">W</text>
          <text x="0" y="34" textAnchor="middle" fontSize="10" fill="#5b6777">S</text>
        </g>

        {/* Outer Building Shell */}
        <rect x="44" y="28" width="492" height="236" rx="6" fill="#ffffff" stroke="#1b2d45" strokeWidth="2" />

        {/* Courtyard Garden (centre-north) */}
        <rect x="218" y="88" width="144" height="82" rx="4" fill="#eef4ff" stroke="#285bcc" strokeWidth="1.5" strokeDasharray="5 3" />
        <text x="290" y="125" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1b2d45">Courtyard Garden</text>
        <text x="290" y="142" textAnchor="middle" fontSize="10.5" fill="#285bcc">(open air)</text>

        {/* Room D (north edge of garden) */}
        <rect x="218" y="34" width="144" height="44" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="290" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1b2d45">D</text>

        {/* Room C (north-west of garden) */}
        <rect x="56" y="34" width="134" height="62" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="123" y="69" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1b2d45">C</text>

        {/* Room B (far western corner) */}
        <rect x="56" y="132" width="84" height="64" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="98" y="168" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1b2d45">B</text>

        {/* Room A (immediate right off west corridor) */}
        <rect x="150" y="132" width="56" height="64" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="178" y="168" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1b2d45">A</text>

        {/* Room E (north-east corner) */}
        <rect x="410" y="34" width="114" height="64" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="467" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1b2d45">E</text>

        {/* Cafe F (east corridor) */}
        <rect x="410" y="114" width="114" height="72" rx="4" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
        <text x="467" y="147" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1b2d45">F (Café)</text>
        <text x="467" y="163" textAnchor="middle" fontSize="10" fill="#5b6777">east corridor</text>

        {/* Reception Desk */}
        <rect x="242" y="190" width="96" height="30" rx="4" fill="#f1f5f9" stroke="#1b2d45" strokeWidth="1.5" />
        <text x="290" y="209" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1b2d45">Reception</text>

        {/* Entrance orientation arrow facing north */}
        <line x1="290" y1="255" x2="290" y2="232" stroke="#285bcc" strokeWidth="2" />
        <polygon points="290,224 285,234 295,234" fill="#285bcc" />
        <text x="148" y="216" textAnchor="middle" fontSize="10.5" fill="#5b6777">West corridor</text>
        <text x="386" y="152" textAnchor="middle" fontSize="10.5" fill="#5b6777" transform="rotate(-90 386 152)">East corridor</text>

        {/* Main Entrance */}
        <rect x="234" y="255" width="112" height="22" rx="4" fill="#285bcc" />
        <text x="290" y="270" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">Main Entrance</text>
      </svg>
      <figcaption>
        Orientation anchor: stand at the Main Entrance at the bottom edge facing north (upward). Listen for repurposed room labels before matching letters A through F.
      </figcaption>
    </figure>
  )
}

export default function ListeningStudioLab({ lab }) {
  const clips = lab.clips || [lab]
  const [clipIdx, setClipIdx] = useState(0)
  const safeClipIdx = Math.min(clipIdx, clips.length - 1)
  const clip = clips[safeClipIdx]

  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [rate, setRate] = useState(1)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(clip.duration || 0)

  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  const [showTranscript, setShowTranscript] = useState(false)
  const [xrayOn, setXrayOn] = useState(true)

  useEffect(() => {
    const el = audioRef.current
    if (el) {
      el.pause()
      el.currentTime = 0
      el.playbackRate = rate
    }
    setPlaying(false)
    setCurrentTime(0)
    setDuration(clip.duration || 0)
    setChecked(false)
    setShowTranscript(false)
  }, [clipIdx, clip.src])

  useEffect(() => {
    const el = audioRef.current
    return () => el?.pause()
  }, [])

  const togglePlay = () => {
    const el = audioRef.current
    if (!el) return
    if (el.paused) {
      el.playbackRate = rate
      el.play().catch(() => {})
    } else {
      el.pause()
    }
  }

  const changeRate = (nextRate) => {
    setRate(nextRate)
    if (audioRef.current) audioRef.current.playbackRate = nextRate
  }

  const jumpToTurn = (startSec) => {
    const el = audioRef.current
    if (!el) return
    el.currentTime = startSec
    el.playbackRate = rate
    el.play().catch(() => {})
  }

  const activeTurnIndex = (clip.turns || []).findIndex(
    (t) => currentTime >= Math.max(0, t.start - 0.1) && currentTime <= t.end + 0.35
  )

  const clipKey = clip.id || `clip-${clipIdx}`
  const clipAnswers = answers[clipKey] || {}
  const answeredCount = (clip.questions || []).filter((q) => String(clipAnswers[q.id] ?? '').trim().length > 0).length
  const score = checked
    ? (clip.questions || []).filter((q) => checkItem(q, clipAnswers[q.id])).length
    : 0

  return (
    <section className="il-lab il-lab-listening" aria-label={lab.title}>
      <header className="il-lab-head">
        <div>
          <div className="il-lab-kicker">Listening Studio</div>
          <h4 className="il-lab-title">{lab.title}</h4>
          <p className="il-lab-subtitle">{lab.subtitle}</p>
        </div>
        <span className="il-provenance-pill">Multi-accent training audio</span>
      </header>

      <div className="il-lab-body">
        {clips.length > 1 && (
          <div className="il-tabs" role="group" aria-label="Select listening recording">
            {clips.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={safeClipIdx === idx}
                className={`il-tab ${safeClipIdx === idx ? 'il-active' : ''}`}
                onClick={() => setClipIdx(idx)}
              >
                {c.tabLabel}
              </button>
            ))}
          </div>
        )}

        <div className="il-audio-console">
          <audio
            ref={audioRef}
            preload="metadata"
            src={`${import.meta.env.BASE_URL}${clip.src}`}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onLoadedMetadata={(e) => {
              if (Number.isFinite(e.currentTarget.duration)) setDuration(e.currentTarget.duration)
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          />
          <div className="il-audio-top">
            <div className="il-audio-meta">
              <strong>{clip.recordingTitle || lab.title}</strong>
              <span>{clip.voices}</span>
            </div>
            <div className="il-audio-controls">
              <button type="button" className="il-play-btn" onClick={togglePlay}>
                {playing ? 'Pause audio' : 'Play recording'}
              </button>
              {[0.8, 1].map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`il-rate-btn ${rate === r ? 'il-active' : ''}`}
                  aria-pressed={rate === r}
                  onClick={() => changeRate(r)}
                >
                  {r === 1 ? '1.0x Exam pace' : '0.8x Decode'}
                </button>
              ))}
            </div>
          </div>
          <div className="il-scrubber-row">
            <input
              type="range"
              className="il-scrubber"
              min={0}
              max={duration || 1}
              step={0.1}
              value={Math.min(currentTime, duration || 1)}
              aria-label="Audio playback position"
              onChange={(e) => {
                const next = Number(e.target.value)
                setCurrentTime(next)
                if (audioRef.current) audioRef.current.currentTime = next
              }}
            />
            <span className="il-time-readout">
              {formatSec(currentTime)} / {formatSec(duration)}
            </span>
          </div>
        </div>

        {clip.visual === 'bellford-floorplan' && <BellfordFloorplanSvg />}

        <div className="il-questions-grid">
          {(clip.questions || []).map((q, idx) => {
            const val = clipAnswers[q.id] ?? ''
            const ok = checked ? checkItem(q, val) : false
            return (
              <div
                key={q.id}
                className={`il-q-card ${checked ? (ok ? 'il-q-correct' : 'il-q-wrong') : ''}`}
              >
                <div className="il-q-head">
                  <p className="il-q-prompt">
                    {idx + 1}. {q.prompt}
                  </p>
                  {q.limitLabel && <span className="il-limit-badge">{q.limitLabel}</span>}
                </div>

                {q.kind === 'gap' ? (
                  <input
                    type="text"
                    className="il-gap-input"
                    value={val}
                    spellCheck={false}
                    autoComplete="off"
                    placeholder={q.placeholder || 'Type exact answer from audio'}
                    aria-label={`Question ${idx + 1}: ${q.prompt}`}
                    onChange={(e) => {
                      const v = e.target.value
                      setAnswers((prev) => ({
                        ...prev,
                        [clipKey]: { ...(prev[clipKey] || {}), [q.id]: v },
                      }))
                    }}
                  />
                ) : (
                  <div className="il-radio-list" role="radiogroup" aria-label={q.prompt}>
                    {q.options.map((opt) => (
                      <label key={opt} className="il-radio-opt">
                        <input
                          type="radio"
                          name={`${clipKey}-${q.id}`}
                          checked={val === opt}
                          onChange={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [clipKey]: { ...(prev[clipKey] || {}), [q.id]: opt },
                            }))
                          }
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                )}

                {checked && (
                  <div className="il-feedback-box">
                    <span className={`il-feedback-verdict ${ok ? 'il-verdict-ok' : 'il-verdict-fix'}`}>
                      {ok ? 'Accurate.' : `Target answer: ${q.answer}.`}
                    </span>
                    <span>{q.explanation}</span>
                    {Number.isFinite(q.replayStart) && (
                      <div className="il-feedback-actions">
                        <button
                          type="button"
                          className="il-turn-jump"
                          onClick={() => jumpToTurn(q.replayStart)}
                        >
                          Replay evidence ({formatSec(q.replayStart)})
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="il-chip-row">
          <button
            type="button"
            className="il-btn"
            onClick={() => {
              setChecked(true)
              setShowTranscript(true)
            }}
          >
            {checked
              ? `Checked (${score} / ${(clip.questions || []).length})`
              : answeredCount === 0
              ? 'Check answers and open transcript'
              : 'Check answers and open X-Ray transcript'}
          </button>
          <button
            type="button"
            className="il-btn il-btn-secondary"
            onClick={() => setShowTranscript((prev) => !prev)}
          >
            {showTranscript ? 'Hide transcript' : 'Open transcript now'}
          </button>
          {checked && (
            <button
              type="button"
              className="il-btn il-btn-secondary"
              onClick={() => {
                setAnswers((prev) => ({ ...prev, [clipKey]: {} }))
                setChecked(false)
              }}
            >
              Reset
            </button>
          )}
        </div>

        {showTranscript && (
          <div className="il-transcript-panel">
            <div className="il-transcript-bar">
              <strong>Synchronized transcript (click any timestamp to replay)</strong>
              <div className="il-legend">
                <span className="il-tag-distractor">Distractor</span>
                <span className="il-tag-pivot">Pivot</span>
                <span className="il-tag-evidence">Evidence</span>
                <span className="il-tag-connected">Connected speech</span>
                <button
                  type="button"
                  className="il-turn-jump"
                  onClick={() => setXrayOn((v) => !v)}
                >
                  {xrayOn ? 'Hide highlights' : 'Show highlights'}
                </button>
              </div>
            </div>
            <div className="il-turns-list">
              {(clip.turns || []).map((turn, idx) => (
                <div
                  key={idx}
                  className={`il-turn-row ${activeTurnIndex === idx ? 'il-turn-active' : ''}`}
                >
                  <button
                    type="button"
                    className="il-turn-jump"
                    onClick={() => jumpToTurn(turn.start)}
                    title="Jump audio to this turn"
                  >
                    {formatSec(turn.start)}
                  </button>
                  <div>
                    <div className="il-turn-speaker">{turn.speaker}</div>
                    <p className="il-turn-text">{renderAnnotatedText(turn.text, xrayOn)}</p>
                    {xrayOn && turn.note && <div className="il-turn-xray">{turn.note}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
