import { useEffect, useRef, useState } from 'react'
import { wordCount } from '../ieltsState'

export function formatTime(seconds) {
  const safe = Number.isFinite(seconds) && seconds > 0 ? seconds : 0
  const m = Math.floor(safe / 60)
  const s = Math.floor(safe % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export function renderMarkedText(text, phrase, kind = 'good') {
  const str = String(text ?? '')
  const needle = String(phrase ?? '')
  if (!needle) return str
  const idx = str.indexOf(needle)
  if (idx === -1) return str
  return (
    <>
      {str.slice(0, idx)}
      <mark className={`ivg-mark ivg-${kind}`}>{needle}</mark>
      {str.slice(idx + needle.length)}
    </>
  )
}

export function ChevronRightIcon({ size = 18 }) {
  return (
    <svg
      className="ivg-chevron"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  )
}

function PlayGlyph({ paused = true, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paused ? (
        <path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none" />
      ) : (
        <path d="M8 5v14M16 5v14" strokeWidth="3.2" />
      )}
    </svg>
  )
}

function MapFloorplanSvg({ revealed }) {
  return (
    <svg
      className="ivg-mapdemo"
      viewBox="0 0 440 220"
      role="img"
      aria-label="Community centre floorplan with Entrance at bottom, Reception on right, and rooms A, B, and C."
    >
      <rect x="15" y="12" width="410" height="180" rx="5" fill="#f1f4f8" stroke="#d2dae4" />
      <rect x="25" y="20" width="130" height="58" rx="4" fill="#ffffff" stroke="#b9c8d8" />
      <rect
        x="25"
        y="86"
        width="130"
        height="58"
        rx="4"
        fill={revealed ? '#eaf5ee' : '#ffffff'}
        stroke={revealed ? '#7db092' : '#b9c8d8'}
      />
      <rect x="285" y="20" width="130" height="58" rx="4" fill="#ffffff" stroke="#b9c8d8" />
      <rect x="285" y="151" width="130" height="33" rx="4" fill="#e6edf5" stroke="#c8d3e0" />
      <rect x="177" y="20" width="86" height="172" fill="#ffffff" stroke="#d2dae4" />
      <g fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="600" fill="#182230" textAnchor="middle">
        <text x="90" y="54">A</text>
        <text x="90" y="121">B</text>
        <text x="350" y="54">C</text>
        <text x="350" y="172" fontSize="12.5">Reception</text>
        <text x="220" y="211" fontSize="12.5" fill="#526174">Entrance ↑</text>
      </g>
      {revealed && (
        <>
          <path d="M220 190V115H158" stroke="#285bc0" strokeWidth="3.6" strokeDasharray="6 4" fill="none" />
          <path d="m166 109-9 6 9 6" stroke="#285bc0" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  )
}

function GroupedBarChartSvg({ labelPrefix = 'City' }) {
  const values = [
    [50, 65],
    [30, 45],
    [15, 40],
  ]
  return (
    <div className="ivg-chart">
      <svg
        viewBox="0 0 330 230"
        role="img"
        aria-label={`Grouped bar chart comparing 2010 and 2020 across ${labelPrefix} A (50% to 65%), ${labelPrefix} B (30% to 45%), and ${labelPrefix} C (15% to 40%).`}
      >
        <g fontSize="10" fill="#667486" fontFamily="Inter, Arial, sans-serif">
          <rect x="53" y="10" width="10" height="10" rx="1.5" fill="#aebdd3" />
          <text x="68" y="19">2010</text>
          <rect x="117" y="10" width="10" height="10" rx="1.5" fill="#4c78c5" />
          <text x="132" y="19">2020</text>
          {[0, 20, 40, 60, 80].map((v) => (
            <g key={v}>
              <path d={`M36 ${192 - v * 1.9}H310`} stroke="#e1e7ef" />
              <text x="28" y={196 - v * 1.9} textAnchor="end">
                {v}%
              </text>
            </g>
          ))}
          {values.map((pair, i) => (
            <g key={i}>
              <rect x={61 + i * 88} y={192 - pair[0] * 1.9} width="25" height={pair[0] * 1.9} rx="2" fill="#aebdd3" />
              <rect x={90 + i * 88} y={192 - pair[1] * 1.9} width="25" height={pair[1] * 1.9} rx="2" fill="#4c78c5" />
              <text x={88 + i * 88} y="211" textAnchor="middle" fill="#182230" fontWeight="550">
                {labelPrefix} {String.fromCharCode(65 + i)}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}

function QuestionControls({
  item,
  mode,
  simMode = false,
  selected,
  setSelected,
  typed,
  setTyped,
  revealed,
  setRevealed,
  onReset,
}) {
  const isStudy = mode === 'study'
  const canCheck = item.input ? typed.trim().length > 0 : selected !== null
  const acceptedList = [item.answer, ...(item.accept || [])].map((v) => String(v).toLowerCase().trim())
  const isInputCorrect = item.input && typed.trim().length > 0 && acceptedList.includes(typed.trim().toLowerCase())

  return (
    <>
      <div className="ivg-q">
        {revealed && item.pair ? renderMarkedText(item.q, item.pair[1], 'info') : item.q}
      </div>

      {item.input ? (
        <input
          type="text"
          className="ivg-input"
          aria-label="Your answer"
          placeholder="Type your answer"
          value={typed}
          readOnly={revealed}
          spellCheck={false}
          autoComplete="off"
          onChange={(e) => setTyped(e.target.value)}
        />
      ) : (
        (item.options || []).map((opt, idx) => {
          const stateClass = revealed
            ? idx === item.answer
              ? 'right'
              : idx === selected
              ? 'wrong'
              : ''
            : idx === selected
            ? 'selected'
            : ''
          return (
            <button
              key={idx}
              type="button"
              className={`ivg-option ${stateClass}`.trim()}
              disabled={revealed}
              onClick={() => setSelected(idx)}
            >
              <span className="ivg-option-letter">{String.fromCharCode(65 + idx)}</span>
              <span>{opt}</span>
            </button>
          )
        })
      )}

      {!simMode && (
        <div className="ivg-actions">
          <button
            type="button"
            className="ivg-btn"
            disabled={revealed || !canCheck}
            onClick={() => setRevealed(true)}
          >
            {isStudy ? 'Check answer' : 'Submit answer'}
          </button>
          {isStudy && !revealed && (
            <button type="button" className="ivg-secondary" onClick={() => setRevealed(true)}>
              Show explanation
            </button>
          )}
          {revealed && (
            <button type="button" className="ivg-secondary" onClick={onReset}>
              Try again
            </button>
          )}
        </div>
      )}

      {revealed && (
        <div className="ivg-feedback">
          <strong>
            {item.input
              ? `${typed.trim() ? (isInputCorrect ? 'Correct · ' : 'Correct answer: ') : 'Answer: '}${item.answer}`
              : `${selected === null ? 'Answer: ' : selected === item.answer ? 'Correct · ' : 'Correct answer: '}${item.options[item.answer]}`}
          </strong>
          <span>{item.why}</span>
        </div>
      )}
    </>
  )
}

export function ListeningActivity({
  item,
  mode = 'study',
  simMode = false,
  initialState,
  onStateChange,
}) {
  const [selected, setSelected] = useState(initialState?.selected ?? null)
  const [typed, setTyped] = useState(initialState?.typed ?? '')
  const [revealed, setRevealed] = useState(Boolean(initialState?.revealed))
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(item.duration || 0)

  const audioRef = useRef(null)
  const segmentEndRef = useRef(null)

  useEffect(() => {
    setSelected(initialState?.selected ?? null)
    setTyped(initialState?.typed ?? '')
    setRevealed(Boolean(initialState?.revealed))
    setIsPlaying(false)
    setHasPlayedOnce(false)
    setCurrentTime(0)
    setDuration(item.duration || 0)
    segmentEndRef.current = null

    if (typeof window === 'undefined' || typeof window.Audio !== 'function') return undefined

    const audio = new window.Audio(item.audio)
    audio.preload = 'metadata'
    audioRef.current = audio

    const sync = () => {
      if (segmentEndRef.current !== null && audio.currentTime >= segmentEndRef.current) {
        segmentEndRef.current = null
        audio.pause()
      }
      setCurrentTime(audio.currentTime || 0)
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration)
      }
      setIsPlaying(!audio.paused && !audio.ended)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setHasPlayedOnce(true)
      setCurrentTime(audio.duration || item.duration || 0)
    }

    audio.addEventListener('timeupdate', sync)
    audio.addEventListener('play', sync)
    audio.addEventListener('pause', sync)
    audio.addEventListener('loadedmetadata', sync)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', sync)
      audio.removeEventListener('play', sync)
      audio.removeEventListener('pause', sync)
      audio.removeEventListener('loadedmetadata', sync)
      audio.removeEventListener('ended', handleEnded)
      audioRef.current = null
    }
  }, [item.id, item.audio, item.duration])

  useEffect(() => {
    onStateChange?.({ selected, typed, revealed })
  }, [selected, typed, revealed])

  const singlePlaybackLocked = (mode === 'practice' || simMode) && !revealed
  const playDisabled = singlePlaybackLocked && hasPlayedOnce && !isPlaying

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      if (singlePlaybackLocked) return
      audio.pause()
      return
    }
    if (playDisabled) return
    if (audio.ended) audio.currentTime = 0
    segmentEndRef.current = null
    setHasPlayedOnce(true)
    audio.play().catch(() => {})
  }

  const seekToBar = (barIdx) => {
    const audio = audioRef.current
    if (!audio || singlePlaybackLocked) return
    const total = duration || item.duration || 1
    segmentEndRef.current = null
    audio.currentTime = (barIdx / item.wave.length) * total
    setCurrentTime(audio.currentTime)
  }

  const playTranscriptLine = (lineIdx) => {
    const audio = audioRef.current
    const range = item.timing?.[lineIdx]
    if (!audio || !range) return
    audio.currentTime = range[0]
    segmentEndRef.current = range[1]
    audio.play().catch(() => {})
  }

  const totalDur = duration || item.duration || 1
  const currentBar = Math.floor((currentTime / totalDur) * item.wave.length)

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    segmentEndRef.current = null
    setSelected(null)
    setTyped('')
    setRevealed(false)
    setHasPlayedOnce(false)
    setCurrentTime(0)
  }

  return (
    <>
      <div className="ivg-paper">
        <div className="ivg-audio-head">
          <strong>{item.context}</strong>
          <span className="ivg-caption">{singlePlaybackLocked ? 'Single playback' : 'Listen and replay'}</span>
        </div>

        <div className="ivg-player">
          <button
            type="button"
            className="ivg-play"
            onClick={togglePlay}
            disabled={playDisabled}
            aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
          >
            <PlayGlyph paused={!isPlaying} size={21} />
          </button>

          <div className="ivg-wave" role="group" aria-label="Audio timeline">
            {item.wave.map((val, idx) => {
              const barClass = idx < currentBar ? 'past' : idx === currentBar && isPlaying ? 'current' : ''
              return (
                <button
                  key={idx}
                  type="button"
                  className={barClass}
                  style={{ height: `${Math.round(5 + val * 44)}px` }}
                  disabled={singlePlaybackLocked}
                  title={formatTime((totalDur * idx) / item.wave.length)}
                  aria-label={`Seek to ${formatTime((totalDur * idx) / item.wave.length)}`}
                  onClick={() => seekToBar(idx)}
                />
              )
            })}
          </div>

          <span className="ivg-time">
            {formatTime(currentTime)} / {formatTime(totalDur)}
          </span>
        </div>

        <div className="ivg-rule" />

        {item.formCard && (
          <div className="ivg-doc-card">
            <h3>{item.formCard.heading}</h3>
            {item.formCard.rows.map(([field, val]) => (
              <div key={field} className="ivg-minirow">
                <span className="ivg-caption">{field}</span>
                <strong>
                  {val === 'Complete below' ? (
                    <span style={{ color: 'var(--ivg-blue)' }}>________</span>
                  ) : (
                    val
                  )}
                </strong>
              </div>
            ))}
          </div>
        )}

        {item.hasFloorplan && <MapFloorplanSvg revealed={revealed} />}

        <QuestionControls
          item={item}
          mode={mode}
          simMode={simMode}
          selected={selected}
          setSelected={setSelected}
          typed={typed}
          setTyped={setTyped}
          revealed={revealed}
          setRevealed={setRevealed}
          onReset={handleReset}
        />

        {revealed && item.lines?.length > 0 && (
          <div className="ivg-transcript">
            <div className="ivg-transcript-top">
              <h2>Annotated transcript</h2>
              <span className="ivg-caption">Replay any line</span>
            </div>
            {item.lines.map((line, idx) => {
              const range = item.timing?.[idx] || [0, 0]
              const isLineActive = isPlaying && currentTime >= range[0] && currentTime < range[1]
              return (
                <div key={idx} className={`ivg-line ${isLineActive ? 'active' : ''}`.trim()}>
                  <div>
                    <div className="ivg-speaker">{line[0]}</div>
                    <div className="ivg-stamp">{formatTime(range[0])}</div>
                  </div>
                  <div>
                    <div className="ivg-spoken">
                      {renderMarkedText(line[1], line[2], line[3] || 'info')}
                    </div>
                    {line[4] && <div className="ivg-annotation">{line[4]}</div>}
                  </div>
                  <button
                    type="button"
                    className="ivg-line-play"
                    aria-label={`Replay line ${idx + 1}`}
                    onClick={() => playTranscriptLine(idx)}
                  >
                    <PlayGlyph paused size={14} />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {mode === 'study' && revealed && item.tip && (
        <div className="ivg-feedback is-info">
          <strong>Key takeaway</strong>
          <span>{item.tip}</span>
        </div>
      )}
    </>
  )
}

export function ReadingActivity({
  item,
  mode = 'study',
  simMode = false,
  initialState,
  onStateChange,
}) {
  const [selected, setSelected] = useState(initialState?.selected ?? null)
  const [typed, setTyped] = useState(initialState?.typed ?? '')
  const [revealed, setRevealed] = useState(Boolean(initialState?.revealed))

  useEffect(() => {
    setSelected(initialState?.selected ?? null)
    setTyped(initialState?.typed ?? '')
    setRevealed(Boolean(initialState?.revealed))
  }, [item.id])

  useEffect(() => {
    onStateChange?.({ selected, typed, revealed })
  }, [selected, typed, revealed])

  const handleReset = () => {
    setSelected(null)
    setTyped('')
    setRevealed(false)
  }

  return (
    <div className="ivg-split">
      <section className="ivg-paper" aria-label="Reading passage">
        <div className="ivg-label">Reading passage</div>
        <div className="ivg-passage">
          <h2>{item.heading}</h2>
          {item.paragraphs.map((para, idx) => (
            <p key={idx}>{revealed && item.evidence ? renderMarkedText(para, item.evidence, 'good') : para}</p>
          ))}
        </div>
        {revealed && !item.evidence && (
          <div className="ivg-feedback is-info">
            <strong>No matching evidence</strong>
            <span>The passage does not state the information in the question.</span>
          </div>
        )}
      </section>

      <section className="ivg-paper" aria-label="Reading question">
        <div className="ivg-label">Question 1</div>
        <QuestionControls
          item={item}
          mode={mode}
          simMode={simMode}
          selected={selected}
          setSelected={setSelected}
          typed={typed}
          setTyped={setTyped}
          revealed={revealed}
          setRevealed={setRevealed}
          onReset={handleReset}
        />
        {revealed && item.pair && (
          <div className="ivg-evidence">
            <div className="ivg-caption">Same meaning, different words</div>
            <div className="ivg-pair">
              <span>{item.pair[0]}</span>
              <b aria-hidden="true">↔</b>
              <span>{item.pair[1]}</span>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

export function WritingActivity({
  item,
  mode = 'study',
  simMode = false,
  store,
  initialState,
  onStateChange,
}) {
  const isStudy = mode === 'study'
  const noteKey = `ivg-writing-${item.id}-${mode}`
  const savedDraft = store?.state?.notes?.[noteKey] ?? ''
  const [draft, setDraft] = useState(initialState?.draft ?? savedDraft)
  const [revealed, setRevealed] = useState(Boolean(initialState?.revealed))

  useEffect(() => {
    setDraft(initialState?.draft ?? store?.state?.notes?.[noteKey] ?? '')
    setRevealed(Boolean(initialState?.revealed))
  }, [item.id, mode])

  useEffect(() => {
    onStateChange?.({ draft, revealed })
  }, [draft, revealed])

  const updateDraft = (val) => {
    setDraft(val)
    if (store?.change && !onStateChange) {
      store.change((prev) => ({
        ...prev,
        notes: { ...prev.notes, [noteKey]: val },
      }))
    }
  }

  const count = wordCount(draft)

  return (
    <>
      {isStudy && item.layout === 'analysis' && (
        <div className="ivg-paper" style={{ marginBottom: 16 }}>
          {item.task === 1 ? (
            <>
              <h2>Read the chart</h2>
              <div className="ivg-overview-grid">
                <div>
                  <div className="ivg-label">What is measured?</div>
                  <strong>Share of commuters using public transport</strong>
                </div>
                <div>
                  <div className="ivg-label">Units</div>
                  <strong>Percent (%)</strong>
                </div>
                <div>
                  <div className="ivg-label">Compare</div>
                  <strong>Three cities · 2010 and 2020</strong>
                </div>
                <div>
                  <div className="ivg-label">Main pattern</div>
                  <strong style={{ color: 'var(--ivg-green)' }}>All three increase</strong>
                </div>
              </div>
            </>
          ) : (
            <>
              <h2>Read the question in two layers</h2>
              <p>
                Some people believe that{' '}
                <mark className="ivg-mark ivg-info">university education should be free for everyone.</mark>
              </p>
              <p>
                <mark className="ivg-mark ivg-good">To what extent do you agree or disagree?</mark>
              </p>
              <div className="ivg-minirow">
                <span>Topic</span>
                <strong>Free university education</strong>
              </div>
              <div className="ivg-minirow">
                <span>Instruction</span>
                <strong>State and support your position</strong>
              </div>
            </>
          )}
        </div>
      )}

      {isStudy && item.layout === 'plan' && (
        <div className="ivg-paper" style={{ marginBottom: 16 }}>
          <h2>Build the reasoning first</h2>
          <div>
            {[
              ['Position', 'Targeted financial support is more sustainable.'],
              ['Reason', 'Public funds are limited.'],
              ['Explanation', 'Prioritize students who cannot afford tuition.'],
              ['Example', 'A means-tested scholarship covers the fees of a low-income student.'],
            ].map(([step, desc], i) => (
              <div key={step} className="ivg-minirow">
                <span style={{ color: 'var(--ivg-blue)', fontWeight: 600, minWidth: 96 }}>
                  {i + 1}. {step}
                </span>
                <span className="ivg-grow">{desc}</span>
              </div>
            ))}
          </div>
          <p className="ivg-caption" style={{ marginTop: 12, marginBottom: 0 }}>
            One useful way to develop an argument. Not a compulsory essay formula.
          </p>
        </div>
      )}

      {isStudy && item.layout === 'compare' && (
        <div className="ivg-paper" style={{ marginBottom: 16 }}>
          <h2>Compare two approaches</h2>
          <div className="ivg-overview-grid">
            {item.model.map((m, i) => (
              <div
                key={m[0]}
                className={`ivg-compare-card ${i === 1 || item.compareNeutral ? 'is-strong' : ''}`.trim()}
              >
                <strong>{m[0]}</strong>
                <p style={{ margin: '8px 0' }}>{m[1]}</p>
                <span className="ivg-caption">{m[2]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="ivg-split">
        <section className="ivg-paper" aria-label="Writing prompt">
          <div className="ivg-label">
            Task {item.task} · At least {item.task === 1 ? 150 : 250} words
          </div>
          <p style={{ marginTop: 0, lineHeight: 1.72 }}>{isStudy ? item.prompt : item.practice}</p>
          {item.chart && <GroupedBarChartSvg labelPrefix={isStudy ? 'City' : 'Town'} />}
          {isStudy && item.intro && (
            <div className="ivg-feedback is-info">
              <strong>Focus</strong>
              <span>{item.intro}</span>
            </div>
          )}
        </section>

        <section className="ivg-paper" aria-label="Writing response">
          <div className="ivg-label">{isStudy ? 'Try it yourself' : 'Your response'}</div>
          <textarea
            className="ivg-editor"
            aria-label="Writing draft"
            placeholder={isStudy ? 'Try a short response here…' : 'Write your response…'}
            value={draft}
            readOnly={simMode && revealed}
            spellCheck={false}
            onChange={(e) => updateDraft(e.target.value)}
          />
          <div className="ivg-caption" style={{ marginTop: 6 }}>
            {count} {count === 1 ? 'word' : 'words'}
          </div>

          {!simMode && (
            <div className="ivg-actions">
              <button
                type="button"
                className="ivg-btn"
                onClick={() => setRevealed((v) => !v)}
              >
                {revealed
                  ? 'Hide model example'
                  : isStudy
                  ? 'Reveal model example'
                  : 'Finish and review'}
              </button>
            </div>
          )}

          {revealed && (
            <div className="ivg-evidence">
              <h3>Model {isStudy ? 'breakdown' : 'excerpt'}</h3>
              {isStudy ? (
                item.model.map((m, i) => (
                  <div key={m[0]} className="ivg-model-section">
                    <div className="ivg-caption">{m[0]}</div>
                    <p style={{ whiteSpace: 'pre-line' }}>
                      {i === 1 && item.model.length === 3 ? (
                        <mark className="ivg-mark ivg-info">{m[1]}</mark>
                      ) : (
                        m[1]
                      )}
                    </p>
                    <div className="ivg-annotation">{m[2]}</div>
                  </div>
                ))
              ) : (
                <p style={{ whiteSpace: 'pre-line', lineHeight: 1.72 }}>{item.practiceModel}</p>
              )}
              <div className="ivg-caption" style={{ marginTop: 10 }}>
                Illustrative excerpt, not a complete band-scored answer. Your response is not automatically assessed.
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  )
}

export function SpeakingActivity({
  item,
  mode = 'study',
  simMode = false,
  store,
  initialState,
  onStateChange,
}) {
  const isStudy = mode === 'study'
  const noteKey = `ivg-speaking-${item.id}-${mode}`
  const savedNotes = store?.state?.notes?.[noteKey] ?? ''
  const [draft, setDraft] = useState(initialState?.draft ?? savedNotes)
  const [revealed, setRevealed] = useState(Boolean(initialState?.revealed))
  const [remaining, setRemaining] = useState(60)
  const [timerActive, setTimerActive] = useState(false)

  useEffect(() => {
    setDraft(initialState?.draft ?? store?.state?.notes?.[noteKey] ?? '')
    setRevealed(Boolean(initialState?.revealed))
    setRemaining(60)
    setTimerActive(false)
  }, [item.id, mode])

  useEffect(() => {
    onStateChange?.({ draft, revealed })
  }, [draft, revealed])

  useEffect(() => {
    if (!timerActive) return undefined
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setTimerActive(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [timerActive])

  const startCountdown = (sec) => {
    setRemaining(sec)
    setTimerActive(true)
  }

  const updateNotes = (val) => {
    setDraft(val)
    if (store?.change && !onStateChange) {
      store.change((prev) => ({
        ...prev,
        notes: { ...prev.notes, [noteKey]: val },
      }))
    }
  }

  const promptText = isStudy ? item.q : item.fresh
  const cues = isStudy ? item.cue : item.freshCue

  return (
    <>
      {isStudy && item.layout === 'notes' && (
        <div className="ivg-paper" style={{ marginBottom: 16 }}>
          <h2>One minute of preparation</h2>
          <div className="ivg-overview-grid">
            {['Place · park near home', 'When · evenings', 'Activity · walking', 'Why · quiet and relaxing'].map(
              (kw) => (
                <div key={kw} className="ivg-compare-card">
                  {kw}
                </div>
              ),
            )}
          </div>
          <p className="ivg-caption" style={{ marginTop: 12, marginBottom: 0 }}>
            Use keywords as reminders, not a script.
          </p>
        </div>
      )}

      <div className="ivg-paper">
        <div className="ivg-examiner">
          <div className="ivg-avatar" aria-hidden="true">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
            </svg>
          </div>
          <div>
            <strong>Examiner</strong>
            <div className="ivg-caption">Part {item.part}</div>
          </div>
        </div>

        <div className="ivg-bubble">
          <div>{promptText}</div>
          {cues && (
            <>
              <div className="ivg-caption" style={{ marginTop: 12 }}>
                You should say:
              </div>
              <ul className="ivg-cue">
                {cues.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        {item.part === 2 && (
          <div className="ivg-timer-row">
            <div className="ivg-timer" role="timer" aria-live="off">
              {formatTime(remaining)}
              {remaining === 0 ? ' · Done' : ''}
            </div>
            <button type="button" className="ivg-secondary" onClick={() => startCountdown(60)}>
              Start preparation (1:00)
            </button>
            <button type="button" className="ivg-secondary" onClick={() => startCountdown(120)}>
              Start speaking (2:00)
            </button>
          </div>
        )}

        <div className="ivg-label">Your turn</div>
        <p className="ivg-caption" style={{ margin: '0 0 10px' }}>
          Speak your answer aloud. Use the space below for optional keyword notes.
        </p>
        <textarea
          className="ivg-editor"
          style={{ minHeight: 88 }}
          aria-label="Optional speaking notes"
          placeholder="Optional notes…"
          value={draft}
          readOnly={simMode && revealed}
          spellCheck={false}
          onChange={(e) => updateNotes(e.target.value)}
        />

        {!simMode && (
          <div className="ivg-actions">
            <button
              type="button"
              className="ivg-btn"
              onClick={() => setRevealed((v) => !v)}
            >
              {revealed
                ? 'Hide model response'
                : isStudy
                ? 'Reveal model response'
                : 'Finish and review'}
            </button>
          </div>
        )}

        {revealed && (
          <div className="ivg-evidence">
            <div className="ivg-label">Example response</div>
            <div className="ivg-bubble" style={{ background: '#edf3ff', fontSize: 15, marginBottom: 12 }}>
              {isStudy ? item.model : item.freshModel}
            </div>
            {isStudy && item.notes?.length > 0 && (
              <div className="ivg-feedback">
                <strong>What works</strong>
                <span>{item.notes.join(' → ')}</span>
              </div>
            )}
            <div className="ivg-caption" style={{ marginTop: 12 }}>
              Illustrative response excerpt. Many different responses can work; no automatic scoring.
            </div>
          </div>
        )}
      </div>

      {isStudy && item.layout === 'compare' && item.alt && (
        <div className="ivg-paper">
          <h2>Another valid response</h2>
          <p style={{ margin: '0 0 8px', lineHeight: 1.72 }}>{item.alt}</p>
          <p className="ivg-caption" style={{ margin: 0 }}>
            There is no single correct personal answer. Compare clarity, relevance and natural expression.
          </p>
        </div>
      )}
    </>
  )
}

export function SkillActivitySwitch({ skill, item, mode, simMode, store, initialState, onStateChange }) {
  if (!item) return null
  if (skill === 'listening') {
    return (
      <ListeningActivity
        item={item}
        mode={mode}
        simMode={simMode}
        initialState={initialState}
        onStateChange={onStateChange}
      />
    )
  }
  if (skill === 'reading') {
    return (
      <ReadingActivity
        item={item}
        mode={mode}
        simMode={simMode}
        initialState={initialState}
        onStateChange={onStateChange}
      />
    )
  }
  if (skill === 'writing') {
    return (
      <WritingActivity
        item={item}
        mode={mode}
        simMode={simMode}
        store={store}
        initialState={initialState}
        onStateChange={onStateChange}
      />
    )
  }
  return (
    <SpeakingActivity
      item={item}
      mode={mode}
      simMode={simMode}
      store={store}
      initialState={initialState}
      onStateChange={onStateChange}
    />
  )
}
