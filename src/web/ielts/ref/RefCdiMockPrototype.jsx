/**
 * Artico IELTS Computer-Delivered Exam (CDI) Prototype (Test 1).
 * Matches official British Council Computer-Delivered IELTS sheets with smoother
 * Artico polish: grouped forms & tables, bulleted note sheets, interactive map
 * labelling (Linton Gardens), Roman numeral List of Headings, resizable Reading
 * & Writing split panes, passage highlighting & sticky notes, Writing popout chart,
 * hero-centered 3D Examiner Speaking with Mic test + Part 2 notes, and in-context
 * (i) feedback review with exact audio/passage cues.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getRefAudioTrack, REF_TRANSCRIPT_LINES } from './refAudioManifest.js'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import { primaryRefAnswer } from './data/refPapersData.js'
import {
  getUnifiedMockTests,
  isUnifiedAnswerCorrect,
  resolveUnifiedMockTest,
} from './data/refUnifiedBank.js'
import { formatRefTime, useRefAudioClip } from './RefAudioPlayer.jsx'
import { RefLineChart } from './RefWritingView.jsx'
import { SpeakingStudio3D } from './studio/LazySpeakingStudio3D.jsx'
import { CdiSpeakingFeedback, CdiWritingFeedback } from './RefSelfAssessmentFeedback.jsx'
import { refMocksHubHref, refSkillHref } from './refRoutes.js'
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconFlag,
  IconHeadphones,
  IconHighlighter,
  IconInfo,
  IconMaximize,
  IconMic,
  IconNotebook,
  IconPause,
  IconPlay,
  IconRotateCcw,
  IconSquare,
  IconTrash,
  IconVolume2,
  IconX,
} from './RefIcons.jsx'
import './ielts-cdi-mock.css'

const SKILL_ORDER = ['listening', 'reading', 'writing', 'speaking']
const SKILL_LABELS = {
  listening: 'Listening',
  reading: 'Reading',
  writing: 'Writing',
  speaking: 'Speaking',
}
const SKILL_HINTS = {
  listening: 'Listen and answer',
  reading: 'Read the text and answer the questions',
  writing: 'Write your response',
  speaking: 'Speak aloud with the examiner',
}
const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix']
const SIM_ESSAY_PROMPT =
  'Some cities are creating more spaces where cars are not allowed. Do the advantages of this development outweigh the disadvantages?'

function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

function proofRange(q) {
  if (q.proof == null) return [0, 0]
  return Array.isArray(q.proof) ? q.proof : [q.proof, q.proof]
}

function formatDirectionWithCaps(text) {
  const parts = String(text || '').split(
    /(NO MORE THAN TWO WORDS|ONE WORD AND\/OR A NUMBER|ONE WORD OR A NUMBER|ONE WORD ONLY|ONE WORD)/g
  )
  return parts.map((chunk, i) =>
    /^(NO MORE THAN TWO WORDS|ONE WORD AND\/OR A NUMBER|ONE WORD OR A NUMBER|ONE WORD ONLY|ONE WORD)$/.test(chunk)
      ? <strong key={i}>{chunk}</strong>
      : <React.Fragment key={i}>{chunk}</React.Fragment>
  )
}

function renderParagraphWithMarks(para, userHighlights, proofSpan) {
  const spans = []
  if (proofSpan && para.includes(proofSpan)) {
    const idx = para.indexOf(proofSpan)
    spans.push({ start: idx, end: idx + proofSpan.length, kind: 'proof' })
  }
  for (const h of userHighlights || []) {
    if (!h || h.length < 2) continue
    const idx = para.indexOf(h)
    if (idx < 0) continue
    const overlap = spans.some((s) => idx < s.end && idx + h.length > s.start)
    if (!overlap) spans.push({ start: idx, end: idx + h.length, kind: 'user' })
  }
  if (!spans.length) return para
  spans.sort((a, b) => a.start - b.start)
  const nodes = []
  let cursor = 0
  for (const sp of spans) {
    if (sp.start > cursor) nodes.push(para.slice(cursor, sp.start))
    nodes.push(
      <mark key={`${sp.start}-${sp.kind}`} className={sp.kind === 'proof' ? 'cdi-proof-hl' : 'cdi-user-hl'}>
        {para.slice(sp.start, sp.end)}
      </mark>
    )
    cursor = sp.end
  }
  if (cursor < para.length) nodes.push(para.slice(cursor))
  return <>{nodes}</>
}

/* ==========================================================================
   1. Pre-Test Launcher (Mode: Mock vs Training · Scope: Full or Single Skill)
   ========================================================================== */
function CdiLauncher({
  isGt,
  track,
  testTitle,
  testSubtitle,
  initialScope = 'full',
  mode,
  setMode,
  scope,
  setScope,
  onStart,
}) {
  const soundCheck = useRefAudioClip('guided')
  const scopes = [
    { id: 'full', title: 'Full exam', meta: 'All 4 skills' },
    { id: 'listening', title: 'Listening', meta: '40 Qs · 30m' },
    { id: 'reading', title: 'Reading', meta: '40 Qs · 60m' },
    { id: 'writing', title: 'Writing', meta: '2 tasks · 60m' },
    { id: 'speaking', title: 'Speaking', meta: '3 parts · 11-14m' },
  ]
  const backHref =
    initialScope && initialScope !== 'full'
      ? refSkillHref(initialScope, 'practice', { tab: 'tests', track })
      : refMocksHubHref(track)
  const backText =
    initialScope && initialScope !== 'full'
      ? `Back to ${SKILL_LABELS[initialScope]}`
      : 'Back to Mock tests'
  const headingTitle =
    initialScope && initialScope !== 'full' && testTitle
      ? `${SKILL_LABELS[initialScope]} · ${testTitle}`
      : testTitle || 'Simulated Test 1'

  return (
    <div className="cdi-shell">
      <section className="cdi-launcher" aria-label="Computer-Delivered IELTS Exam">
        <div className="cdi-launcher-head">
          <h1>{headingTitle}</h1>
          <p>
            {testSubtitle ||
              'Official computer-delivered layout with exam sheets, interactive highlighting, notes, popout Writing visual, mic-checked 3D Speaking, and self-assessment feedback.'}
          </p>
        </div>

        <div>
          <span className="cdi-section-label">1. Choose test mode</span>
          <div className="cdi-mode-grid">
            <button
              type="button"
              className="cdi-choice-card"
              aria-pressed={mode === 'mock'}
              onClick={() => setMode('mock')}
            >
              <div className="cdi-choice-top">
                <strong>Mock mode</strong>
                <span className="cdi-choice-pill">Real exam rules</span>
              </div>
              <ul>
                <li>Strict countdown timer per section (30m / 60m / 60m)</li>
                <li>Listening plays once automatically with no pause or rewind</li>
                <li>One-shot timed Speaking turns with 1-minute Part 2 prep</li>
              </ul>
            </button>

            <button
              type="button"
              className="cdi-choice-card"
              aria-pressed={mode === 'training'}
              onClick={() => setMode('training')}
            >
              <div className="cdi-choice-top">
                <strong>Training mode</strong>
                <span className="cdi-choice-pill">Flexible practice</span>
              </div>
              <ul>
                <li>No time limit so you can inspect every layout and tool</li>
                <li>Full Listening audio bar with pause, replay and scrubbing</li>
                <li>Optional prompt captions and replay inside Speaking</li>
              </ul>
            </button>
          </div>
        </div>

        <div>
          <span className="cdi-section-label">2. Choose what to test</span>
          <div className="cdi-scope-grid">
            {scopes.map((s) => (
              <button
                key={s.id}
                type="button"
                className="cdi-scope-btn"
                aria-pressed={scope === s.id}
                onClick={() => setScope(s.id)}
              >
                <strong>{s.title}</strong>
                <span>{s.meta}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="cdi-launch-foot">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a href={backHref} className="cdi-btn">
              <IconArrowLeft size={15} /> {backText}
            </a>
            <button
              type="button"
              className="cdi-btn"
              onClick={() => (soundCheck.playing ? soundCheck.stop() : soundCheck.segment(0))}
            >
              <IconVolume2 size={15} />
              {soundCheck.playing ? 'Stop sound check' : 'Test sound'}
            </button>
          </div>
          <button
            type="button"
            className="cdi-btn is-primary"
            onClick={() => {
              soundCheck.stop()
              onStart()
            }}
          >
            Start {scope === 'full' ? testTitle || 'Simulated Test' : SKILL_LABELS[scope]}
            <IconArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  )
}

/* ==========================================================================
   2. Listening Audio Controller (Mock Auto Single-Play vs Training Scrubber)
   ========================================================================== */
function CdiListeningAudio({ audioKey, mode, volume, started, activeCue, onEnded }) {
  const track = useMemo(
    () => (typeof audioKey === 'string' ? getRefAudioTrack(audioKey) : audioKey || null),
    [audioKey]
  )
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(track?.duration || 0)

  useEffect(() => {
    if (!track?.src) {
      setPlaying(false)
      setPosition(0)
      setDuration(track?.duration || 0)
      return undefined
    }
    const el = new Audio()
    el.preload = mode === 'mock' && started ? 'auto' : 'none'
    el.src = track.src
    el.volume = volume
    audioRef.current = el
    setPosition(0)
    setDuration(track.duration || 0)
    setPlaying(false)

    const onTime = () => setPosition(el.currentTime || 0)
    const onMeta = () => {
      if (el.duration > 0) setDuration(el.duration)
    }
    const onEnd = () => {
      setPlaying(false)
      if (onEnded) onEnded()
    }
    el.addEventListener('timeupdate', onTime)
    el.addEventListener('loadedmetadata', onMeta)
    el.addEventListener('ended', onEnd)

    if (mode === 'mock' && started) {
      el.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
    }

    return () => {
      el.pause()
      el.removeEventListener('timeupdate', onTime)
      el.removeEventListener('loadedmetadata', onMeta)
      el.removeEventListener('ended', onEnd)
      el.src = ''
      audioRef.current = null
    }
  }, [track?.src, mode, started])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    if (!activeCue || !audioRef.current || !track) return undefined
    const [from, to] = activeCue
    const lineStart = track.lines?.[from]?.start ?? 0
    const lineEnd = track.lines?.[to]?.end ?? track.duration
    const el = audioRef.current
    el.currentTime = lineStart
    setPosition(lineStart)
    el.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false))
    const checkStop = () => {
      if (el.currentTime >= lineEnd + 0.15) {
        el.pause()
        setPlaying(false)
        el.removeEventListener('timeupdate', checkStop)
      }
    }
    el.addEventListener('timeupdate', checkStop)
    return () => el.removeEventListener('timeupdate', checkStop)
  }, [activeCue, track])

  if (!track?.src) {
    return (
      <div className="cdi-audio-status" role="status">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <IconHeadphones size={16} />
          Recording track ready to attach
        </span>
      </div>
    )
  }

  const togglePlay = () => {
    const el = audioRef.current
    if (!el) return
    if (playing) {
      el.pause()
      setPlaying(false)
    } else {
      el.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
    }
  }

  const seek = (val) => {
    const el = audioRef.current
    if (!el) return
    el.currentTime = val
    setPosition(val)
  }

  if (mode === 'mock') {
    return (
      <div className="cdi-audio-status" role="status">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <IconHeadphones size={16} />
          {playing ? 'Recording playing (single play, exam rules)' : started ? 'Part audio finished' : 'Waiting to start'}
        </span>
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>
          {formatRefTime(position)} / {formatRefTime(duration)}
        </span>
      </div>
    )
  }

  return (
    <div className="cdi-audio-bar" aria-label="Listening audio player">
      <button type="button" className="cdi-btn is-sm is-primary" onClick={togglePlay}>
        {playing ? <IconPause size={14} /> : <IconPlay size={14} />}
        {playing ? 'Pause' : 'Play'}
      </button>
      <input
        type="range"
        min={0}
        max={Math.max(1, duration)}
        step={0.1}
        value={Math.min(position, duration || 1)}
        onChange={(e) => seek(Number(e.target.value))}
        aria-label="Audio timeline"
      />
      <span style={{ fontSize: 13, fontWeight: 640, fontVariantNumeric: 'tabular-nums', color: 'var(--cdi-muted)' }}>
        {formatRefTime(position)} / {formatRefTime(duration)}
      </span>
    </div>
  )
}

/* ==========================================================================
   3. Authentic British Council Exam Paper Groups (Forms, Notes, Maps, Headings)
   ========================================================================== */
function CdiFeedbackDrawer({ q, paper, skill, value, isRight, onPlayCue }) {
  const canonical = primaryRefAnswer(q)
  const cueQuote = useMemo(() => {
    if (skill === 'reading') return q.proof || ''
    if (skill === 'listening') {
      const lines =
        typeof paper.audio === 'string'
          ? REF_TRANSCRIPT_LINES[paper.audio] || []
          : Array.isArray(paper.script)
            ? paper.script
            : []
      const [from, to] = proofRange(q)
      return lines
        .slice(from, to + 1)
        .map((item) => (Array.isArray(item) ? item[1] : item?.text || ''))
        .filter(Boolean)
        .join(' ')
    }
    return ''
  }, [paper.audio, paper.script, q, skill])

  return (
    <div className="cdi-fb-box">
      <div>
        Correct answer: <strong>{canonical}</strong>
        {value && !isRight && <span style={{ color: 'var(--cdi-bad)' }}> (You wrote: {value})</span>}
      </div>
      {q.reason && <p style={{ margin: '5px 0 0', color: 'var(--cdi-muted)' }}>{q.reason}</p>}
      {cueQuote && <blockquote className="cdi-fb-quote">“{cueQuote}”</blockquote>}
      {skill === 'listening' && onPlayCue && (
        <div style={{ marginTop: 8 }}>
          <button
            type="button"
            className="cdi-btn is-sm"
            onClick={(e) => {
              e.stopPropagation()
              onPlayCue(proofRange(q))
            }}
          >
            <IconVolume2 size={13} /> Play exact audio cue
          </button>
        </div>
      )}
    </div>
  )
}

function IconPipPopout({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <rect x="11" y="11" width="8" height="6" rx="1" fill="currentColor" stroke="none" opacity="0.22" />
      <path d="M11 11h8v6h-8z" />
      <path d="M7 8l3 3m0-3v3H7" />
    </svg>
  )
}

function LintonGardensSchematic({ activeQ, value, onChoose, disabled }) {
  const targets = [
    { letter: 'A', x: 38, y: 122, w: 84, h: 66 },
    { letter: 'C', x: 172, y: 36, w: 96, h: 66 },
    { letter: 'B', x: 332, y: 122, w: 70, h: 66 },
  ]
  return (
    <svg
      className="cdi-map-svg"
      viewBox="0 0 520 390"
      role="img"
      aria-label="Schematic plan of Linton Gardens showing South Gate at the bottom, central Fountain, Benches and Building A to the west, Building C straight north, and Cafe, Building B and the Lake to the east."
    >
      {/* Crisp exam-paper outer frame */}
      <rect x="6" y="6" width="508" height="378" fill="var(--cdi-surface)" stroke="var(--cdi-ink)" strokeWidth="2.4" />

      {/* Minimal North compass indicator */}
      <g stroke="var(--cdi-ink)" fill="var(--cdi-ink)">
        <text x="34" y="30" textAnchor="middle" fontSize="13" fontWeight="700" stroke="none">N</text>
        <line x1="34" y1="36" x2="34" y2="58" strokeWidth="1.5" />
        <polyline points="29,43 34,36 39,43" fill="none" strokeWidth="1.5" />
      </g>

      {/* Double-line architectural footpaths */}
      <g fill="none" stroke="var(--cdi-ink)" strokeWidth="1.5">
        {/* West-East path walls */}
        <line x1="28" y1="204" x2="195" y2="204" />
        <line x1="28" y1="232" x2="195" y2="232" />
        <line x1="245" y1="204" x2="416" y2="204" />
        <line x1="245" y1="232" x2="416" y2="232" />
        {/* North-South path walls */}
        <line x1="206" y1="102" x2="206" y2="194" />
        <line x1="234" y1="102" x2="234" y2="194" />
        <line x1="206" y1="242" x2="206" y2="352" />
        <line x1="234" y1="242" x2="234" y2="352" />
      </g>

      {/* South Gate entrance & posts */}
      <g>
        <line x1="198" y1="352" x2="206" y2="352" stroke="var(--cdi-ink)" strokeWidth="2.4" />
        <line x1="234" y1="352" x2="242" y2="352" stroke="var(--cdi-ink)" strokeWidth="2.4" />
        <text x="220" y="372" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--cdi-ink)">
          South Gate
        </text>
      </g>

      {/* Central Fountain at the crossroads */}
      <g>
        <circle cx="220" cy="218" r="25" fill="var(--cdi-map-shade)" stroke="var(--cdi-ink)" strokeWidth="1.5" />
        <circle cx="220" cy="218" r="11" fill="var(--cdi-surface)" stroke="var(--cdi-ink)" strokeWidth="1.2" />
        <line x1="199" y1="237" x2="177" y2="255" stroke="var(--cdi-ink)" strokeWidth="1.2" />
        <text x="148" y="268" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--cdi-ink)">
          Fountain
        </text>
      </g>

      {/* Benches along north side of west path */}
      <g>
        <rect x="138" y="186" width="18" height="7" fill="var(--cdi-map-shade)" stroke="var(--cdi-ink)" strokeWidth="1.2" />
        <rect x="162" y="186" width="18" height="7" fill="var(--cdi-map-shade)" stroke="var(--cdi-ink)" strokeWidth="1.2" />
        <text x="159" y="178" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--cdi-ink)">
          Benches
        </text>
      </g>

      {/* Pre-labelled Cafe block (neutral light-grey fill like British Council landmarks) */}
      <g>
        <rect x="254" y="122" width="66" height="66" fill="var(--cdi-map-shade)" stroke="var(--cdi-ink)" strokeWidth="1.5" />
        <text x="287" y="160" textAnchor="middle" fontSize="14" fontWeight="650" fill="var(--cdi-ink)">
          Café
        </text>
      </g>

      {/* Picnic Area near the lake */}
      <g>
        <rect x="274" y="252" width="106" height="52" fill="var(--cdi-map-shade)" stroke="var(--cdi-ink)" strokeWidth="1.35" />
        <text x="327" y="283" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--cdi-ink)">
          Picnic Area
        </text>
      </g>

      {/* Lake along east side */}
      <g>
        <path
          d="M 426 24 C 410 78, 412 146, 418 206 C 422 254, 408 312, 424 366 L 502 366 L 502 24 Z"
          fill="var(--cdi-map-shade)"
          stroke="var(--cdi-ink)"
          strokeWidth="1.5"
        />
        <line x1="444" y1="152" x2="474" y2="152" stroke="var(--cdi-ink)" strokeWidth="1" opacity="0.45" />
        <line x1="452" y1="256" x2="482" y2="256" stroke="var(--cdi-ink)" strokeWidth="1" opacity="0.45" />
        <line x1="440" y1="308" x2="468" y2="308" stroke="var(--cdi-ink)" strokeWidth="1" opacity="0.45" />
        <text x="460" y="220" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="var(--cdi-ink)">
          Lake
        </text>
      </g>

      {/* Target Building Boxes A, B, C (authentic white paper boxes with bold letters; clickable) */}
      {targets.map((t) => {
        const selected = value === t.letter
        return (
          <g
            key={t.letter}
            className={`cdi-map-target${selected ? ' is-selected' : ''}${disabled ? ' is-disabled' : ''}`}
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-label={`Select building ${t.letter} for Question ${activeQ}`}
            aria-pressed={selected}
            onClick={() => !disabled && onChoose(t.letter)}
            onKeyDown={(e) => {
              if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault()
                onChoose(t.letter)
              }
            }}
          >
            <rect
              x={t.x}
              y={t.y}
              width={t.w}
              height={t.h}
              fill={selected ? 'var(--cdi-accent-soft)' : 'var(--cdi-surface)'}
              stroke={selected ? 'var(--cdi-accent)' : 'var(--cdi-ink)'}
              strokeWidth={selected ? '2.2' : '1.6'}
            />
            <text
              x={t.x + t.w / 2}
              y={t.y + t.h / 2 + 6}
              textAnchor="middle"
              fontSize="18"
              fontWeight="750"
              fill={selected ? 'var(--cdi-accent)' : 'var(--cdi-ink)'}
            >
              {t.letter}
            </text>
          </g>
        )
      })}

      {/* Exam-style map title printed inside bottom-left corner */}
      <text x="34" y="328" fontSize="17" fontWeight="500" fill="var(--cdi-ink)">
        Linton
      </text>
      <text x="34" y="354" fontSize="24" fontWeight="800" fill="var(--cdi-ink)">
        Gardens
      </text>
    </svg>
  )
}

function CdiLocationMap({ activeQ, value, onChoose, disabled }) {
  const [pipOpen, setPipOpen] = useState(false)

  return (
    <>
      <div className="cdi-map-wrap" aria-label="Linton Gardens Map">
        <div className="cdi-map-frame">
          <LintonGardensSchematic
            activeQ={activeQ}
            value={value}
            onChoose={onChoose}
            disabled={disabled}
          />
        </div>
        <button
          type="button"
          className="cdi-map-pip-btn"
          aria-pressed={pipOpen}
          aria-label={pipOpen ? 'Close pinned map' : 'Pin map while scrolling'}
          title={pipOpen ? 'Close pinned map' : 'Pin map while scrolling'}
          onClick={() => setPipOpen((v) => !v)}
        >
          <IconPipPopout size={17} />
        </button>
      </div>

      {pipOpen && (
        <aside className="cdi-map-pip-float" aria-label="Pinned Linton Gardens Map">
          <button
            type="button"
            className="cdi-map-pip-close"
            aria-label="Close pinned map"
            onClick={() => setPipOpen(false)}
          >
            <IconX size={15} />
          </button>
          <LintonGardensSchematic
            activeQ={activeQ}
            value={value}
            onChoose={onChoose}
            disabled={disabled}
          />
        </aside>
      )}
    </>
  )
}

function CdiExamPaperGroups({
  paper,
  skill,
  values,
  flags,
  focusQ,
  onChange,
  onToggleFlag,
  onFocusQ,
  review = false,
  openFeedbackMap = {},
  onToggleFeedback,
  onPlayCue,
}) {
  const groups = paper.groups || [{ direction: '', questions: paper.items || [] }]

  const renderControlBadge = (q) => {
    const flagged = flags.includes(q.n)
    if (!review) {
      return (
        <button
          type="button"
          className="cdi-flag-icon"
          aria-pressed={flagged}
          aria-label={`Flag question ${q.n} for review`}
          onClick={(e) => {
            e.stopPropagation()
            onToggleFlag(q.n)
          }}
        >
          <IconFlag size={13} fill={flagged ? 'currentColor' : 'none'} />
          <span>{flagged ? 'Flagged' : 'Review'}</span>
        </button>
      )
    }
    const isRight = isUnifiedAnswerCorrect(q, values[q.n])
    const canonical = primaryRefAnswer(q)
    return (
      <button
        type="button"
        className={`cdi-fb-chip ${isRight ? 'is-right' : 'is-wrong'}`}
        aria-expanded={Boolean(openFeedbackMap[q.n])}
        onClick={(e) => {
          e.stopPropagation()
          onToggleFeedback?.(q.n)
        }}
      >
        {isRight ? <IconCheck size={13} /> : <IconInfo size={13} />}
        {isRight ? 'Correct · Cue' : `Answer: ${canonical}`}
      </button>
    )
  }

  return (
    <div className="cdi-exam-groups">
      {paper.visual && (
        <div style={{ marginBottom: 4 }}>
          <IeltsVisual visual={paper.visual} />
        </div>
      )}

      {groups.map((group, gIdx) => {
        const qs = group.questions || []
        if (!qs.length) return null
        const first = qs[0].n
        const last = qs[qs.length - 1].n
        const activeMapQ = focusQ >= first && focusQ <= last ? focusQ : first

        const allNoOpts = qs.every((q) => !q.options && q.kind !== 'multi')
        const hasInlineBlanks = qs.some((q) => String(q.text || '').includes('_____'))
        const isFlowChart = allNoOpts && (group.kind === 'flowchart' || /flow.?chart/i.test(group.direction || ''))
        const isSummary = allNoOpts && hasInlineBlanks && (group.kind === 'summary' || /summary/i.test(group.direction || ''))
        const isFormTable = !isFlowChart && !isSummary && allNoOpts && !hasInlineBlanks && /form|table/i.test(group.direction || '')
        const isBulletNotes = !isFlowChart && !isSummary && allNoOpts && hasInlineBlanks

        return (
          <section key={gIdx} className="cdi-exam-group">
            <div className="cdi-group-head">
              <h3>{first === last ? `Question ${first}` : `Questions ${first} - ${last}`}</h3>
              {group.direction && <p>{formatDirectionWithCaps(group.direction)}</p>}
            </div>

            {gIdx === 0 && (isFormTable || isBulletNotes || isFlowChart || isSummary) && (
              <h4 className="cdi-sheet-title">{paper.title}</h4>
            )}

            {/* Optional Word Bank Box for Summary / Matching Features */}
            {Array.isArray(group.wordBank) && group.wordBank.length > 0 && (
              <div className="cdi-headings-box" aria-label="Word bank">
                <h4>Options</h4>
                <div className="cdi-wordbank-grid">
                  {group.wordBank.map((word, wIdx) => (
                    <span key={word}>
                      <b>{String.fromCharCode(65 + wIdx)}</b> {word}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Official Roman Numeral List of Headings box (Reading Matching Headings) */}
            {group.headings && qs[0]?.options && (
              <div className="cdi-headings-box" aria-label="List of Headings">
                <h4>List of Headings</h4>
                <ul>
                  {qs[0].options.map((heading, hIdx) => (
                    <li key={heading}>
                      <b>{ROMAN[hIdx] || hIdx + 1}</b>
                      <span>{heading}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Interactive Map Labelling (Linton Gardens) */}
            {group.map && (
              <CdiLocationMap
                activeQ={activeMapQ}
                value={values[activeMapQ] || ''}
                disabled={review}
                onChoose={(letter) => {
                  onFocusQ(activeMapQ)
                  onChange(activeMapQ, letter)
                }}
              />
            )}

            {/* 1. Authentic British Council Flow Chart Completion */}
            {isFlowChart ? (
              <div className="cdi-flowchart">
                {qs.map((q, sIdx) => {
                  const val = values[q.n] || ''
                  const isRight = review ? isUnifiedAnswerCorrect(q, val) : false
                  const parts = String(q.text || '').split('_____')
                  return (
                    <React.Fragment key={q.n}>
                      <div
                        id={`cdi-q-${q.n}`}
                        className="cdi-flow-step"
                        onClick={() => onFocusQ(q.n)}
                      >
                        <div className="cdi-note-row-wrap">
                          <span>
                            {parts[0]}
                            <input
                              className={`cdi-inline-input is-note-gap${review ? (isRight ? ' is-right' : ' is-wrong') : ''}`}
                              aria-label={`Question ${q.n}`}
                              placeholder={String(q.n)}
                              autoComplete="off"
                              spellCheck={false}
                              value={val}
                              disabled={review}
                              onFocus={() => onFocusQ(q.n)}
                              onChange={(e) => onChange(q.n, e.target.value)}
                            />
                            {parts[1] || ''}
                          </span>
                          {renderControlBadge(q)}
                        </div>
                        {review && openFeedbackMap[q.n] && (
                          <CdiFeedbackDrawer
                            q={q}
                            paper={paper}
                            skill={skill}
                            value={val}
                            isRight={isRight}
                            onPlayCue={onPlayCue}
                          />
                        )}
                      </div>
                      {sIdx < qs.length - 1 && (
                        <div className="cdi-flow-arrow" aria-hidden="true">↓</div>
                      )}
                    </React.Fragment>
                  )
                })}
              </div>
            ) : isSummary ? (
              /* 2. Authentic British Council Summary Completion Paragraph */
              <div className="cdi-summary-box">
                <p className="cdi-summary-prose">
                  {qs.map((q, sIdx) => {
                    const val = values[q.n] || ''
                    const isRight = review ? isUnifiedAnswerCorrect(q, val) : false
                    const [before, after] = String(q.text || '').split('_____')
                    return (
                      <span key={q.n} id={`cdi-q-${q.n}`} onClick={() => onFocusQ(q.n)}>
                        {sIdx > 0 ? ' ' : ''}
                        {before}
                        <input
                          className={`cdi-inline-input is-note-gap${review ? (isRight ? ' is-right' : ' is-wrong') : ''}`}
                          aria-label={`Question ${q.n}`}
                          placeholder={String(q.n)}
                          autoComplete="off"
                          spellCheck={false}
                          value={val}
                          disabled={review}
                          onFocus={() => onFocusQ(q.n)}
                          onChange={(e) => onChange(q.n, e.target.value)}
                        />
                        {after}
                        {review && <span style={{ marginLeft: 4 }}>{renderControlBadge(q)}</span>}
                      </span>
                    )
                  })}
                </p>
                {review &&
                  qs.map((q) => {
                    if (!openFeedbackMap[q.n]) return null
                    const val = values[q.n] || ''
                    return (
                      <CdiFeedbackDrawer
                        key={q.n}
                        q={q}
                        paper={paper}
                        skill={skill}
                        value={val}
                        isRight={isUnifiedAnswerCorrect(q, val)}
                        onPlayCue={onPlayCue}
                      />
                    )
                  })}
              </div>
            ) : isFormTable ? (
              <table className="cdi-form-table">
                <tbody>
                  {qs.map((q) => {
                    const val = values[q.n] || ''
                    const isRight = review ? isUnifiedAnswerCorrect(q, val) : false
                    return (
                      <tr
                        key={q.n}
                        id={`cdi-q-${q.n}`}
                        className={focusQ === q.n && !review ? 'is-current' : ''}
                        onClick={() => onFocusQ(q.n)}
                      >
                        <td>{q.text}</td>
                        <td>
                          <div className="cdi-form-table-cell">
                            <span className="cdi-form-paren">({q.n})</span>
                            <input
                              className={`cdi-inline-input${review ? (isRight ? ' is-right' : ' is-wrong') : ''}`}
                              aria-label={`Question ${q.n}`}
                              placeholder={String(q.n)}
                              autoComplete="off"
                              spellCheck={false}
                              value={val}
                              disabled={review}
                              onFocus={() => onFocusQ(q.n)}
                              onChange={(e) => onChange(q.n, e.target.value)}
                            />
                            {renderControlBadge(q)}
                          </div>
                          {review && openFeedbackMap[q.n] && (
                            <CdiFeedbackDrawer
                              q={q}
                              paper={paper}
                              skill={skill}
                              value={val}
                              isRight={isRight}
                              onPlayCue={onPlayCue}
                            />
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            ) : isBulletNotes ? (
              /* 2. Authentic Bulleted Exam Note Completion Sheet */
              <ul className="cdi-notes-list">
                {qs.map((q) => {
                  const val = values[q.n] || ''
                  const isRight = review ? isUnifiedAnswerCorrect(q, val) : false
                  const [before, after] = String(q.text || '').split('_____')
                  return (
                    <li
                      key={q.n}
                      id={`cdi-q-${q.n}`}
                      className={focusQ === q.n && !review ? 'is-current' : ''}
                      onClick={() => onFocusQ(q.n)}
                    >
                      <div className="cdi-note-row-wrap">
                        <span>
                          {before}
                          <input
                            className={`cdi-inline-input is-note-gap${review ? (isRight ? ' is-right' : ' is-wrong') : ''}`}
                            aria-label={`Question ${q.n}`}
                            placeholder={String(q.n)}
                            autoComplete="off"
                            spellCheck={false}
                            value={val}
                            disabled={review}
                            onFocus={() => onFocusQ(q.n)}
                            onChange={(e) => onChange(q.n, e.target.value)}
                          />
                          {after}
                        </span>
                        {renderControlBadge(q)}
                      </div>
                      {review && openFeedbackMap[q.n] && (
                        <CdiFeedbackDrawer
                          q={q}
                          paper={paper}
                          skill={skill}
                          value={val}
                          isRight={isRight}
                          onPlayCue={onPlayCue}
                        />
                      )}
                    </li>
                  )
                })}
              </ul>
            ) : (
              /* 3. Clean Flat British Council Question Rows (MCQ, TFNG, YNNG, Map letters, Headings, Short-answer) */
              <div className={`cdi-flat-list${group.map ? ' is-map-grid' : ''}`}>
                {qs.map((q) => {
                  const val = values[q.n] || ''
                  const isRight = review ? isUnifiedAnswerCorrect(q, val) : false
                  const inlineRadios =
                    !group.map &&
                    q.options &&
                    q.options.length <= 4 &&
                    q.options.every((opt) => opt.length <= 12)

                  return (
                    <div
                      key={q.n}
                      id={`cdi-q-${q.n}`}
                      className={`cdi-flat-q${focusQ === q.n && !review ? ' is-current' : ''}${
                        review ? (isRight ? ' is-right' : ' is-wrong') : ''
                      }`}
                      onClick={() => onFocusQ(q.n)}
                    >
                      <div className="cdi-flat-q-head">
                        <div className="cdi-flat-q-stem">
                          <span className="cdi-q-badge">{q.n}</span>
                          <span>
                            {q.text}
                            {!q.options && q.kind !== 'multi' && (
                              <input
                                className={`cdi-inline-input is-note-gap${review ? (isRight ? ' is-right' : ' is-wrong') : ''}`}
                                aria-label={`Question ${q.n}`}
                                placeholder={String(q.n)}
                                autoComplete="off"
                                spellCheck={false}
                                value={val}
                                disabled={review}
                                onFocus={() => onFocusQ(q.n)}
                                onChange={(e) => onChange(q.n, e.target.value)}
                              />
                            )}
                          </span>
                        </div>
                        {renderControlBadge(q)}
                      </div>

                      {q.kind === 'multi' && Array.isArray(q.multiOptions) ? (
                        <div className="cdi-radio-group" role="group" aria-label={`Question ${q.n}`}>
                          {(() => {
                            const selected = String(val || '')
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean)
                            const maxPick = q.selectCount || 2
                            const toggleMulti = (letter) => {
                              if (review) return
                              let next
                              if (selected.includes(letter)) {
                                next = selected.filter((x) => x !== letter)
                              } else if (selected.length < maxPick) {
                                next = [...selected, letter].sort()
                              } else {
                                next = [...selected.slice(1), letter].sort()
                              }
                              onChange(q.n, next.join(','))
                            }
                            return q.multiOptions.map((opt) => {
                              const letter = String(opt).trim().charAt(0).toUpperCase()
                              const checked = selected.includes(letter)
                              return (
                                <label key={opt} className={`cdi-radio-opt${checked ? ' is-selected' : ''}`}>
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    disabled={review}
                                    onChange={() => toggleMulti(letter)}
                                  />
                                  <span>{opt}</span>
                                </label>
                              )
                            })
                          })()}
                        </div>
                      ) : q.options &&
                        (q.options.length > 5 || group.headings ? (
                          <select
                            className="cdi-select"
                            aria-label={`Question ${q.n}`}
                            value={val}
                            disabled={review}
                            onFocus={() => onFocusQ(q.n)}
                            onChange={(e) => onChange(q.n, e.target.value)}
                          >
                            <option value="">Select answer for Question {q.n}...</option>
                            {q.options.map((opt, idx) => (
                              <option key={opt} value={opt}>
                                {group.headings || (q.options.length > 5 && !/^[A-Z0-9ivx]+[.)]\s/i.test(opt))
                                  ? `${ROMAN[idx] || idx + 1} · `
                                  : ''}
                                {opt}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <div
                            className={`cdi-radio-group${inlineRadios ? ' is-inline' : ''}`}
                            role="radiogroup"
                            aria-label={`Question ${q.n}`}
                          >
                            {q.options.map((opt) => (
                              <label key={opt} className={`cdi-radio-opt${val === opt ? ' is-selected' : ''}`}>
                                <input
                                  type="radio"
                                  name={`cdi-item-${q.n}`}
                                  value={opt}
                                  checked={val === opt}
                                  disabled={review}
                                  onChange={() => onChange(q.n, opt)}
                                />
                                <span>{opt}</span>
                              </label>
                            ))}
                          </div>
                        ))}

                      {review && openFeedbackMap[q.n] && (
                        <CdiFeedbackDrawer
                          q={q}
                          paper={paper}
                          skill={skill}
                          value={val}
                          isRight={isRight}
                          onPlayCue={onPlayCue}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}

/* ==========================================================================
   4. Hero-Centered Speaking Flow (Briefing -> Mic Test -> 3D Examiner)
   Supports full 3-part mock (Test 1 & Tests 2-25) AND single-part Practice.
   ========================================================================== */
function buildSpeakingTurns({ speakingData, practiceSet }) {
  if (practiceSet) {
    const p = practiceSet.part || 1
    if (p === 2) {
      const list = [
        { part: 2, prompt: practiceSet.prompt || practiceSet.title, isPrep: true, showCue: true, limit: 60 },
        { part: 2, prompt: practiceSet.prompt || practiceSet.title, isPrep: false, showCue: true, limit: 120 },
      ]
      if (practiceSet.follow) {
        list.push({ part: 2, prompt: practiceSet.follow, isPrep: false, showCue: false, limit: 30 })
      }
      return {
        turns: list,
        cueHeading: practiceSet.prompt || practiceSet.title,
        cueBullets: practiceSet.bullets || [],
        audioId: practiceSet.audioId || 'q2',
        useRefInterview: false,
      }
    }
    const qs = Array.isArray(practiceSet.questions) && practiceSet.questions.length
      ? practiceSet.questions
      : [practiceSet.prompt || practiceSet.title]
    return {
      turns: qs.map((q) => ({ part: p, prompt: q, isPrep: false, showCue: false, limit: p === 3 ? 50 : 35 })),
      cueHeading: '',
      cueBullets: [],
      audioId: practiceSet.audioId || `q${p}`,
      useRefInterview: false,
    }
  }

  if (speakingData && (speakingData.part1 || speakingData.part2 || speakingData.part3)) {
    const turns = []
    const p1Qs = speakingData.part1?.questions || []
    p1Qs.forEach((q) => turns.push({ part: 1, prompt: q, isPrep: false, showCue: false, limit: 35 }))
    const p2Prompt = speakingData.part2?.prompt || 'Describe a memorable experience.'
    turns.push({ part: 2, prompt: p2Prompt, isPrep: true, showCue: true, limit: 60 })
    turns.push({ part: 2, prompt: p2Prompt, isPrep: false, showCue: true, limit: 120 })
    const p3Qs = speakingData.part3?.questions || []
    p3Qs.forEach((q) => turns.push({ part: 3, prompt: q, isPrep: false, showCue: false, limit: 50 }))
    return {
      turns,
      cueHeading: p2Prompt,
      cueBullets: speakingData.part2?.bullets || [],
      audioId: 'interview',
      useRefInterview: false,
    }
  }

  const lines = REF_TRANSCRIPT_LINES.interview || []
  const budgets = [30, 30, 30, 30, 30, 30, 30, 30, 30, 60, 120, 25, 50, 50, 50, 50, 50]
  return {
    turns: lines.slice(0, 17).map((entry, idx) => ({
      part: idx < 9 ? 1 : idx < 12 ? 2 : 3,
      prompt: entry?.[1] || '',
      isPrep: idx === 9,
      showCue: idx === 9 || idx === 10,
      limit: budgets[idx] || 40,
    })),
    cueHeading: 'Describe a place you visited that you would like to return to.',
    cueBullets: [
      'where it is',
      'when you went there',
      'what you did there',
      'and why you would like to go back.',
    ],
    audioId: 'interview',
    useRefInterview: true,
  }
}

function CdiSpeakingFlow({
  mode,
  speakingData = null,
  practiceSet = null,
  onFinish,
  onExit,
  savedNotes,
  setSavedNotes,
  savedTurns,
  setSavedTurns,
}) {
  const plan = useMemo(
    () => buildSpeakingTurns({ speakingData, practiceSet }),
    [speakingData, practiceSet]
  )
  const [phase, setPhase] = useState(practiceSet ? 'mic' : 'brief')
  const [turn, setTurn] = useState(0)
  const [remaining, setRemaining] = useState(30)
  const [micReady, setMicReady] = useState(false)
  const [micTesting, setMicTesting] = useState(false)
  const [micTestUrl, setMicTestUrl] = useState(null)
  const [micError, setMicError] = useState('')
  const [micLevel, setMicLevel] = useState(0)
  const [recordingTurn, setRecordingTurn] = useState(false)
  const [showPromptText, setShowPromptText] = useState(mode === 'training' || !plan.useRefInterview)

  const streamRef = useRef(null)
  const recRef = useRef(null)
  const analyserRef = useRef(null)
  const rafRef = useRef(0)
  const clip = useRefAudioClip(plan.audioId, true)

  const totalTurns = plan.turns.length || 1
  const activeTurn = plan.turns[turn] || plan.turns[0] || { part: 1, prompt: '', isPrep: false, showCue: false, limit: 35 }
  const partNum = activeTurn.part
  const isPrep = activeTurn.isPrep
  const showCueCard = activeTurn.showCue
  const promptLine = activeTurn.prompt
  const cueHeading = plan.cueHeading
  const cueBullets = plan.cueBullets

  const stopMeter = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    setMicLevel(0)
  }, [])

  const startMeter = useCallback((stream) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return
      const ctx = new AudioCtx()
      const src = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      src.connect(analyser)
      analyserRef.current = { ctx, analyser }
      const buf = new Uint8Array(analyser.frequencyBinCount)
      const tick = () => {
        analyser.getByteTimeDomainData(buf)
        let peak = 0
        for (let i = 0; i < buf.length; i += 1) {
          peak = Math.max(peak, Math.abs(buf[i] - 128))
        }
        setMicLevel(Math.min(100, Math.round((peak / 64) * 100)))
        rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    } catch {
      /* ignore WebAudio errors */
    }
  }, [])

  const cleanupMic = useCallback(() => {
    stopMeter()
    if (recRef.current && recRef.current.state !== 'inactive') {
      try { recRef.current.stop() } catch { /* ignore */ }
    }
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    if (analyserRef.current?.ctx) {
      try { analyserRef.current.ctx.close() } catch { /* ignore */ }
      analyserRef.current = null
    }
  }, [stopMeter])

  useEffect(() => () => {
    cleanupMic()
    if (micTestUrl) URL.revokeObjectURL(micTestUrl)
  }, [cleanupMic])

  const runMicTest = async () => {
    setMicError('')
    if (micTesting) {
      if (recRef.current && recRef.current.state !== 'inactive') recRef.current.stop()
      setMicTesting(false)
      stopMeter()
      return
    }
    try {
      const stream = streamRef.current || (await navigator.mediaDevices.getUserMedia({ audio: true }))
      streamRef.current = stream
      setMicReady(true)
      startMeter(stream)
      const rec = new MediaRecorder(stream)
      recRef.current = rec
      const chunks = []
      rec.ondataavailable = (ev) => {
        if (ev.data.size) chunks.push(ev.data)
      }
      rec.onstop = () => {
        if (chunks.length) {
          const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))
          setMicTestUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev)
            return url
          })
        }
      }
      rec.start()
      setMicTesting(true)
    } catch {
      setMicError('Microphone permission unavailable. You can continue Speaking without audio recording.')
    }
  }

  const startTurnRecording = useCallback(() => {
    if (!streamRef.current || isPrep) return
    try {
      const rec = new MediaRecorder(streamRef.current)
      recRef.current = rec
      const chunks = []
      const turnSnapshot = turn
      const partSnapshot = partNum
      const promptSnapshot = promptLine
      rec.ondataavailable = (ev) => {
        if (ev.data.size) chunks.push(ev.data)
      }
      rec.onstop = () => {
        if (chunks.length) {
          const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))
          setSavedTurns((prev) => [
            ...prev.filter((item) => item.turn !== turnSnapshot),
            { turn: turnSnapshot, part: partSnapshot, prompt: promptSnapshot, url },
          ])
        }
      }
      rec.start()
      startMeter(streamRef.current)
      setRecordingTurn(true)
    } catch {
      setRecordingTurn(false)
    }
  }, [isPrep, partNum, promptLine, setSavedTurns, startMeter, turn])

  const stopTurnRecording = useCallback(() => {
    stopMeter()
    if (recRef.current && recRef.current.state !== 'inactive') {
      try { recRef.current.stop() } catch { /* ignore */ }
    }
    setRecordingTurn(false)
  }, [stopMeter])

  useEffect(() => {
    if (phase !== 'live') return undefined
    if (turn >= totalTurns) {
      cleanupMic()
      onFinish()
      return undefined
    }

    stopTurnRecording()
    if (plan.useRefInterview) {
      clip.segment(turn)
    } else if (turn === 0 && practiceSet?.audioId) {
      clip.segment(0)
    }
    const limit = activeTurn.limit || 40
    setRemaining(limit)

    if (mode === 'training' && !isPrep) return undefined

    const line = plan.useRefInterview ? clip.track?.lines?.[turn] : null
    const extraAudio = isPrep && line ? line.end - line.start : 0
    const deadline = Date.now() + 1000 * (limit + extraAudio)
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setRemaining(Math.min(limit, left))
      if (!left) {
        clearInterval(timer)
        stopTurnRecording()
        setTurn((t) => t + 1)
      }
    }, 250)
    return () => clearInterval(timer)
  }, [phase, turn])

  const advanceTurn = () => {
    stopTurnRecording()
    clip.stop()
    if (turn >= totalTurns - 1) {
      cleanupMic()
      onFinish()
    } else {
      setTurn((t) => t + 1)
    }
  }

  return (
    <div className="cdi-speak-shell">
      {phase === 'brief' && (
        <div className="cdi-speak-brief">
          <div className="cdi-speak-brief-col">
            <h3>How do I use IELTS Speaking?</h3>
            <ol>
              <li>Watch the 3D examiner and listen carefully to each question.</li>
              <li>Press <strong>Record answer</strong> when it is your turn to speak.</li>
              <li>Speak clearly aloud into your microphone.</li>
              <li>Press <strong>Stop &amp; next</strong> when you finish your answer.</li>
              <li>Continue smoothly through Parts 1, 2, and 3.</li>
            </ol>
            <p style={{ fontSize: 14, color: 'var(--cdi-muted)', lineHeight: 1.6 }}>
              {mode === 'mock'
                ? 'In Mock mode, each turn is strictly timed and you cannot repeat questions.'
                : 'In Training mode, you can replay examiner prompts and reveal spoken captions anytime.'}
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              <button type="button" className="cdi-btn" onClick={onExit}>
                Cancel
              </button>
              <button type="button" className="cdi-btn is-primary" onClick={() => setPhase('mic')}>
                Test microphone <IconArrowRight size={15} />
              </button>
            </div>
          </div>

          <div className="cdi-speak-brief-col">
            <div className="cdi-speak-part-box">
              <h4>Part 1 · Interview (4-5 minutes)</h4>
              <p>
                Familiar questions about home, work, study, and everyday routines. Aim for clear,
                natural answers of roughly 30-45 seconds each.
              </p>
            </div>
            <div className="cdi-speak-part-box">
              <h4>Part 2 · Long turn (3-4 minutes)</h4>
              <p>
                You receive a topic cue card with <strong>1 minute to plan and write notes</strong>,
                followed by a <strong>1-2 minute uninterrupted talk</strong> while your notes stay
                visible on screen.
              </p>
            </div>
            <div className="cdi-speak-part-box">
              <h4>Part 3 · Discussion (4-5 minutes)</h4>
              <p>
                Broader social questions linked to your Part 2 topic. Develop balanced ideas with
                examples (30-50 seconds per response).
              </p>
            </div>
          </div>
        </div>
      )}

      {phase === 'mic' && (
        <div className="cdi-mic-card">
          <div className={`cdi-mic-orb${micTesting ? ' is-rec' : ''}`}>
            <IconMic size={28} />
          </div>
          <h2 style={{ margin: 0, fontSize: 21 }}>Microphone test</h2>
          <p style={{ margin: 0, fontSize: 14.5, color: 'var(--cdi-muted)', lineHeight: 1.55 }}>
            Click <strong>Record test</strong>, say your name aloud, then stop and play it back to
            confirm your microphone works cleanly.
          </p>

          <div className="cdi-level-bar" aria-label="Microphone level">
            <span style={{ width: `${micLevel}%` }} />
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className={`cdi-btn ${micTesting ? 'is-danger' : 'is-primary'}`}
              onClick={runMicTest}
            >
              {micTesting ? <IconSquare size={14} /> : <IconMic size={15} />}
              {micTesting ? 'Stop test' : 'Record test'}
            </button>
            {micTestUrl && !micTesting && (
              <audio controls src={micTestUrl} style={{ height: 38, maxWidth: 230 }} />
            )}
          </div>

          {micError && (
            <p role="alert" style={{ margin: 0, fontSize: 13.5, color: 'var(--cdi-bad)' }}>
              {micError}
            </p>
          )}

          <div style={{ display: 'flex', gap: 10, marginTop: 10, paddingTop: 14, borderTop: '1px solid var(--cdi-line)', width: '100%', justifyContent: 'center' }}>
            <button
              type="button"
              className="cdi-btn"
              onClick={() => {
                if (micTesting) runMicTest()
                setPhase('live')
              }}
            >
              {micReady ? `Start Part ${partNum} now` : 'Continue without microphone'} <IconArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {phase === 'live' && (
        <div className={`cdi-speak-stage${showCueCard ? '' : ' is-solo'}`}>
          <div className="cdi-speak-panel">
            <div className="cdi-speak-top-bar">
              <span className={`cdi-speak-status${recordingTurn ? ' is-rec' : isPrep ? ' is-prep' : ''}`}>
                {clip.playing
                  ? `Examiner speaking · Part ${partNum}`
                  : isPrep
                    ? `Part 2 preparation · ${formatRefTime(remaining)}`
                    : recordingTurn
                      ? `Recording your answer · ${formatRefTime(remaining)}`
                      : `Your turn · Part ${partNum} (Turn ${turn + 1}/${totalTurns})`}
              </span>
              {mode === 'training' && (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="cdi-btn is-sm" onClick={() => clip.segment(turn)}>
                    <IconRotateCcw size={13} /> Replay
                  </button>
                  <button type="button" className="cdi-btn is-sm" onClick={() => setShowPromptText((v) => !v)}>
                    {showPromptText ? 'Hide prompt' : 'Show prompt'}
                  </button>
                </div>
              )}
            </div>

            <SpeakingStudio3D
              solo
              state={{
                active: clip.playing ? 'examiner' : null,
                phase: 'question',
                part: partNum,
                id: 'interview',
                position: clip.position,
              }}
            />

            {(showPromptText || clip.problem) && promptLine && (
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, padding: '10px 14px', borderRadius: 10, background: 'var(--cdi-surface-2)', textAlign: 'center' }}>
                {promptLine}
              </p>
            )}

            {recordingTurn && (
              <div className="cdi-level-bar" style={{ maxWidth: 340 }}>
                <span style={{ width: `${Math.max(8, micLevel)}%` }} />
              </div>
            )}

            <div className="cdi-speak-controls">
              {!isPrep && micReady && (
                <button
                  type="button"
                  className={`cdi-btn ${recordingTurn ? 'is-danger' : 'is-primary'}`}
                  onClick={() => (recordingTurn ? stopTurnRecording() : startTurnRecording())}
                >
                  {recordingTurn ? <IconSquare size={14} /> : <IconMic size={15} />}
                  {recordingTurn ? 'Stop recording' : 'Record answer'}
                </button>
              )}

              <button type="button" className="cdi-btn is-primary" onClick={advanceTurn}>
                {isPrep
                  ? 'Start 2-minute talk'
                  : turn === totalTurns - 1
                    ? 'Finish Speaking'
                    : recordingTurn
                      ? 'Stop & next question'
                      : 'Next question'}{' '}
                <IconArrowRight size={15} />
              </button>
            </div>
          </div>

          {showCueCard && (
            <aside className="cdi-cue-card" aria-label="Part 2 cue card and notes">
              <span className="cdi-section-label" style={{ marginBottom: 0 }}>
                Part 2 topic card {isPrep ? '· 1-minute prep' : '· Notes visible'}
              </span>
              <h3>{cueHeading}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--cdi-muted)' }}>You should say:</p>
              <ul>
                {cueBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <label style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--cdi-muted)' }} htmlFor="cdi-p2-notes">
                Your preparation notes
              </label>
              <textarea
                id="cdi-p2-notes"
                className="cdi-notes-pad"
                rows={6}
                value={savedNotes}
                onChange={(e) => setSavedNotes(e.target.value)}
                placeholder="Write keywords here (place, when, what happened, why return)..."
              />
            </aside>
          )}
        </div>
      )}
    </div>
  )
}

/* ==========================================================================
   5. Universal CDI Exam Engine (Powers All 50 Mocks & All Practice Sets)
   ========================================================================== */
function extractModelText(raw) {
  if (!raw) return ''
  if (typeof raw === 'string') return raw
  if (Array.isArray(raw.paragraphs)) {
    return raw.paragraphs.map((p) => (typeof p === 'string' ? p : p?.text || '')).join('\n\n')
  }
  return ''
}

function normalizeWritingTasks(spec, isGt) {
  if (Array.isArray(spec?.writingTasks) && spec.writingTasks.length > 0) {
    return spec.writingTasks.map((t, idx) => ({
      id: t.id || `w-${idx + 1}`,
      category: t.category || t.archetype || (idx === 0 ? (isGt ? 'Letter' : 'Visual Report') : 'Essay'),
      title: t.title || `Writing Task ${idx + 1}`,
      prompt: t.prompt || '',
      minWords: t.minWords || (idx === 0 ? 150 : 250),
      minutes: t.minutes || (idx === 0 ? 20 : 40),
      refChart: t.refChart || null,
      visual: t.visual || null,
      tasks: t.tasks || t.bullets || null,
      checks: t.checks || t.selfChecks || null,
      excerpt: t.excerpt || extractModelText(t.band8Model || t.band8Reference),
    }))
  }
  return [
    isGt
      ? {
          id: 'ref-sim-gt-t1',
          category: 'Semi-Formal Letter',
          title: 'Community centre course feedback',
          prompt:
            'You recently attended a course at a community centre. Write a letter to the manager about your experience.',
          tasks: [
            'Describe the course you attended.',
            'Explain what you found most useful.',
            'Suggest one improvement for future courses.',
          ],
          minWords: 150,
          minutes: 20,
          checks: [
            'Clear purpose in the opening sentence',
            'All three bullet points covered evenly',
            'Consistent polite register from opening to sign-off',
          ],
        }
      : {
          id: 'ref-sim-ac-t1',
          category: 'Line Graph',
          title: 'Visits to two local museums',
          prompt:
            'The graph shows how many people visited two museums between 2010 and 2020. Summarise the main features and make relevant comparisons.',
          minWords: 150,
          minutes: 20,
          refChart: 'report',
          checks: [
            'Clear overview statement without raw numbers',
            'Main crossover and diverging trends highlighted',
            'Selective figures used to support comparisons',
          ],
        },
    {
      id: 'ref-sim-t2',
      category: 'Advantages & Disadvantages',
      title: 'Car-free city spaces',
      prompt: SIM_ESSAY_PROMPT,
      minWords: 250,
      minutes: 40,
      checks: [
        'Clear position stated in paragraph 1 and maintained',
        'Both advantages and drawbacks weighed with concrete examples',
        'Focused topic sentences and natural paragraph progression',
      ],
    },
  ]
}

function CdiExamEngine({
  track,
  testSpec,
  practiceConfig = null,
  initialScope = 'full',
}) {
  const isGt = track === 'gt'
  const isPractice = Boolean(practiceConfig)
  const writingTasks = useMemo(
    () => (practiceConfig?.writingTasks ? practiceConfig.writingTasks : normalizeWritingTasks(testSpec, isGt)),
    [practiceConfig, testSpec, isGt]
  )
  const listeningPapers = practiceConfig?.listeningPapers || testSpec?.listeningPapers || []
  const readingPapers = practiceConfig?.readingPapers || testSpec?.readingPapers || []
  const speakingData = practiceConfig ? null : testSpec?.speakingData || null
  const speakingPracticeSet = practiceConfig?.speakingSet || null

  const [mode, setMode] = useState(isPractice ? 'training' : 'mock')
  const [scope, setScope] = useState(isPractice ? practiceConfig.skill : initialScope || 'full')
  const [stage, setStage] = useState(isPractice ? 'active' : 'launch')
  const [skillIdx, setSkillIdx] = useState(0)
  const [partIdx, setPartIdx] = useState(0)
  const [focusQ, setFocusQ] = useState(() => {
    if (isPractice && practiceConfig.skill === 'listening') return listeningPapers[0]?.items?.[0]?.n || 1
    if (isPractice && practiceConfig.skill === 'reading') return readingPapers[0]?.items?.[0]?.n || 1
    return 1
  })

  const [contrast, setContrast] = useState('standard')
  const [textSize, setTextSize] = useState('md')
  const [volume, setVolume] = useState(0.9)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [screenHidden, setScreenHidden] = useState(false)
  const [quitOpen, setQuitOpen] = useState(false)
  const [finishOpen, setFinishOpen] = useState(false)
  const [listeningGateOpen, setListeningGateOpen] = useState(false)
  const [chartPopout, setChartPopout] = useState(false)

  const [splitPct, setSplitPct] = useState(50)
  const draggingSplitRef = useRef(false)

  const [listeningVals, setListeningVals] = useState({})
  const [listeningFlags, setListeningFlags] = useState([])
  const [readingVals, setReadingVals] = useState({})
  const [readingFlags, setReadingFlags] = useState([])
  const [drafts, setDrafts] = useState(() => writingTasks.map(() => ''))
  const [scratchpad, setScratchpad] = useState('')
  const [passageHighlights, setPassageHighlights] = useState({})
  const [attachedNotes, setAttachedNotes] = useState([])
  const [selPopup, setSelPopup] = useState(null)
  const [speakingNotes, setSpeakingNotes] = useState('')
  const [speakingTurns, setSpeakingTurns] = useState([])

  const [reviewSkill, setReviewSkill] = useState(isPractice ? practiceConfig.skill : 'listening')
  const [reviewPart, setReviewPart] = useState(0)
  const [openFeedbackMap, setOpenFeedbackMap] = useState({})
  const [reviewCue, setReviewCue] = useState(null)

  const defaultPracticeSec = practiceConfig?.minutes ? practiceConfig.minutes * 60 : 1200
  const [secondsLeft, setSecondsLeft] = useState(isPractice ? defaultPracticeSec : 1800)
  const [sectionTotalSec, setSectionTotalSec] = useState(isPractice ? defaultPracticeSec : 1800)

  const activeSkills = useMemo(
    () => (isPractice ? [practiceConfig.skill] : scope === 'full' ? SKILL_ORDER : [scope]),
    [isPractice, practiceConfig, scope]
  )
  const currentSkill = activeSkills[skillIdx] || 'listening'

  const startSkill = useCallback((skillName, nextMode) => {
    const dur = isPractice
      ? defaultPracticeSec
      : skillName === 'listening'
        ? 1800
        : 3600
    setSectionTotalSec(dur)
    setSecondsLeft(dur)
    setPartIdx(0)
    const firstNum =
      skillName === 'listening'
        ? listeningPapers[0]?.items?.[0]?.n || 1
        : skillName === 'reading'
          ? readingPapers[0]?.items?.[0]?.n || 1
          : 1
    setFocusQ(firstNum)
    setChartPopout(false)
    setSelPopup(null)
    setListeningGateOpen(!isPractice && skillName === 'listening' && nextMode === 'mock')
  }, [defaultPracticeSec, isPractice, listeningPapers, readingPapers])

  const beginExam = (forcedMode) => {
    const nextMode = forcedMode || mode
    setListeningVals({})
    setListeningFlags([])
    setReadingVals({})
    setReadingFlags([])
    setDrafts(writingTasks.map(() => ''))
    setScratchpad('')
    setPassageHighlights({})
    setAttachedNotes([])
    setSpeakingNotes('')
    setSpeakingTurns([])
    setOpenFeedbackMap({})
    setReviewCue(null)
    setSkillIdx(0)
    setStage('active')
    startSkill(activeSkills[0], nextMode)
  }

  const moveToNextSkillOrReview = useCallback(() => {
    setFinishOpen(false)
    setChartPopout(false)
    if (skillIdx < activeSkills.length - 1) {
      const nextIdx = skillIdx + 1
      setSkillIdx(nextIdx)
      startSkill(activeSkills[nextIdx], mode)
    } else {
      setReviewSkill(activeSkills[0])
      setReviewPart(0)
      setStage('review')
    }
  }, [activeSkills, mode, skillIdx, startSkill])

  useEffect(() => {
    if (stage !== 'active' || mode !== 'mock' || currentSkill === 'speaking' || listeningGateOpen) {
      return undefined
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          moveToNextSkillOrReview()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [stage, mode, currentSkill, listeningGateOpen, moveToNextSkillOrReview])

  useEffect(() => {
    const onMove = (e) => {
      if (!draggingSplitRef.current) return
      const pct = Math.min(68, Math.max(32, (e.clientX / window.innerWidth) * 100))
      setSplitPct(pct)
    }
    const onUp = () => {
      draggingSplitRef.current = false
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSettingsOpen(false)
        setSelPopup(null)
        setChartPopout(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handlePassageMouseUp = () => {
    const sel = window.getSelection?.()
    const text = sel ? sel.toString().trim() : ''
    if (!text || text.length < 2 || text.length > 180) {
      setSelPopup(null)
      return
    }
    try {
      const rect = sel.getRangeAt(0).getBoundingClientRect()
      setSelPopup({
        text,
        x: Math.min(window.innerWidth - 130, Math.max(130, rect.left + rect.width / 2)),
        y: Math.max(76, rect.top - 10),
      })
    } catch {
      setSelPopup(null)
    }
  }

  const addPassageHighlight = (text) => {
    setPassageHighlights((prev) => {
      const cur = prev[partIdx] || []
      if (cur.includes(text)) return prev
      return { ...prev, [partIdx]: [...cur, text] }
    })
    window.getSelection?.()?.removeAllRanges()
    setSelPopup(null)
  }

  const addSelectionNote = (text) => {
    addPassageHighlight(text)
    const userNote = window.prompt(`Add note for "${text.slice(0, 60)}":`, '')
    if (userNote && userNote.trim()) {
      setAttachedNotes((prev) => [
        { id: Date.now(), quote: text, note: userNote.trim() },
        ...prev,
      ])
      setNotesOpen(true)
    }
  }

  const toggleFlag = (skill, qNum) => {
    const setter = skill === 'listening' ? setListeningFlags : setReadingFlags
    setter((prev) => (prev.includes(qNum) ? prev.filter((x) => x !== qNum) : [...prev, qNum]))
  }

  const setAnswerVal = (skill, qNum, val) => {
    const setter = skill === 'listening' ? setListeningVals : setReadingVals
    setter((prev) => ({ ...prev, [qNum]: val }))
  }

  const jumpToQuestion = (qNum) => {
    setFocusQ(qNum)
    requestAnimationFrame(() => {
      document.getElementById(`cdi-q-${qNum}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
  }

  const exitHref = isPractice
    ? practiceConfig.backHref || refSkillHref(practiceConfig.skill, 'practice', { track })
    : initialScope && initialScope !== 'full'
      ? refSkillHref(initialScope, 'practice', { tab: 'tests', track })
      : refMocksHubHref(track)
  const exitLabel = isPractice
    ? practiceConfig.backLabel || `Back to ${SKILL_LABELS[practiceConfig.skill]} practice`
    : initialScope && initialScope !== 'full'
      ? `Back to ${SKILL_LABELS[initialScope]}`
      : 'Back to Mock tests'
  const sessionTitle = isPractice
    ? practiceConfig.title || `${SKILL_LABELS[practiceConfig.skill]} Practice`
    : testSpec?.title || 'Simulated Test 1'

  if (stage === 'launch' && !isPractice) {
    return (
      <CdiLauncher
        isGt={isGt}
        track={track}
        testTitle={sessionTitle}
        testSubtitle={testSpec?.subtitle}
        initialScope={initialScope}
        mode={mode}
        setMode={setMode}
        scope={scope}
        setScope={setScope}
        onStart={() => beginExam()}
      />
    )
  }

  /* ========================================================================
     In-Context Review Screen (Exam Sheets + Self-Assessment Writing/Speaking)
     ======================================================================== */
  if (stage === 'review') {
    const lItemsAll = listeningPapers.flatMap((p) => p.items || [])
    const rItemsAll = readingPapers.flatMap((p) => p.items || [])
    const lScore = lItemsAll.filter((q) => isUnifiedAnswerCorrect(q, listeningVals[q.n])).length
    const rScore = rItemsAll.filter((q) => isUnifiedAnswerCorrect(q, readingVals[q.n])).length

    const revPapers =
      reviewSkill === 'listening'
        ? listeningPapers
        : reviewSkill === 'reading'
          ? readingPapers
          : null
    const revPaper = revPapers?.[reviewPart]
    const revVals = reviewSkill === 'listening' ? listeningVals : readingVals
    const activeFocusProof =
      reviewSkill === 'reading'
        ? revPaper?.items?.find((it) => openFeedbackMap[it.n])?.proof || ''
        : ''

    return (
      <div className="cdi-shell" data-contrast={contrast} data-size={textSize} style={{ padding: '12px 0 48px' }}>
        <header className="cdi-review-head">
          <div>
            <span className="cdi-badge-row">
              {sessionTitle} · {reviewSkill === 'writing' || reviewSkill === 'speaking' ? 'Self-Assessment Review' : 'In-Context Review'}
            </span>
            <h1 style={{ margin: '4px 0 0', fontSize: 26 }}>Results &amp; Feedback</h1>
            <div className="cdi-score-pills">
              {activeSkills.includes('listening') && lItemsAll.length > 0 && (
                <span className="cdi-score-pill">Listening {lScore} / {lItemsAll.length}</span>
              )}
              {activeSkills.includes('reading') && rItemsAll.length > 0 && (
                <span className="cdi-score-pill">Reading {rScore} / {rItemsAll.length}</span>
              )}
              {activeSkills.includes('writing') && (
                <span className="cdi-score-pill">
                  {writingTasks.length === 1
                    ? `Writing ${countWords(drafts[0] || '')} words`
                    : `Writing T1 ${countWords(drafts[0] || '')}w · T2 ${countWords(drafts[1] || '')}w`}
                </span>
              )}
              {activeSkills.includes('speaking') && (
                <span className="cdi-score-pill">Speaking {speakingTurns.length} recorded turns</span>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="cdi-btn"
              onClick={() => {
                if (isPractice) {
                  beginExam()
                } else {
                  setStage('launch')
                  setOpenFeedbackMap({})
                }
              }}
            >
              <IconRotateCcw size={15} /> {isPractice ? 'Practice again' : 'Try another mode / skill'}
            </button>
            <a href={exitHref} className="cdi-btn is-primary">
              {exitLabel}
            </a>
          </div>
        </header>

        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          {activeSkills.length > 1 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
              {activeSkills.map((sk) => (
                <button
                  key={sk}
                  type="button"
                  className={`cdi-btn is-sm${reviewSkill === sk ? ' is-primary' : ''}`}
                  onClick={() => {
                    setReviewSkill(sk)
                    setReviewPart(0)
                    setReviewCue(null)
                  }}
                >
                  {SKILL_LABELS[sk]}
                </button>
              ))}
            </div>
          )}

          {revPapers && revPaper && (
            <>
              {revPapers.length > 1 && (
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                  {revPapers.map((p, idx) => (
                    <button
                      key={p.id || p.title || idx}
                      type="button"
                      className="cdi-part-tab"
                      aria-current={reviewPart === idx ? 'step' : undefined}
                      onClick={() => {
                        setReviewPart(idx)
                        setReviewCue(null)
                      }}
                    >
                      <span>{reviewSkill === 'listening' ? `Part ${idx + 1}` : `${isGt ? 'Section' : 'Passage'} ${idx + 1}`}</span>
                      <small>{p.title}</small>
                    </button>
                  ))}
                </div>
              )}

              {reviewSkill === 'listening' && (
                <div className="cdi-single-scroll">
                  <div className="cdi-paper-inner">
                    <CdiListeningAudio
                      audioKey={revPaper.audio}
                      mode="training"
                      volume={volume}
                      started
                      activeCue={reviewCue}
                    />
                    <CdiExamPaperGroups
                      paper={revPaper}
                      skill="listening"
                      values={revVals}
                      flags={[]}
                      focusQ={0}
                      onChange={() => {}}
                      onToggleFlag={() => {}}
                      onFocusQ={() => {}}
                      review
                      openFeedbackMap={openFeedbackMap}
                      onToggleFeedback={(num) =>
                        setOpenFeedbackMap((prev) => ({ ...prev, [num]: !prev[num] }))
                      }
                      onPlayCue={(range) => setReviewCue([...range, Date.now()])}
                    />
                  </div>
                </div>
              )}

              {reviewSkill === 'reading' && (
                <div className="cdi-split" style={{ height: '74vh' }}>
                  <div className="cdi-pane" style={{ width: '50%' }}>
                    <div className="cdi-passage-head">
                      <h2>{revPaper.title}</h2>
                    </div>
                    <div className="cdi-passage-body">
                      {revPaper.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>
                          <b>{'ABCDEFGHIJ'[pIdx]}</b>
                          {renderParagraphWithMarks(para, passageHighlights[reviewPart], activeFocusProof)}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div style={{ width: 14, flex: 'none' }} />
                  <div className="cdi-pane" style={{ width: '50%' }}>
                    <CdiExamPaperGroups
                      paper={revPaper}
                      skill="reading"
                      values={revVals}
                      flags={[]}
                      focusQ={0}
                      onChange={() => {}}
                      onToggleFlag={() => {}}
                      onFocusQ={() => {}}
                      review
                      openFeedbackMap={openFeedbackMap}
                      onToggleFeedback={(num) =>
                        setOpenFeedbackMap((prev) => ({ ...prev, [num]: !prev[num] }))
                      }
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {reviewSkill === 'writing' && (
            <CdiWritingFeedback
              tasks={writingTasks}
              drafts={drafts}
              isGt={isGt}
            />
          )}

          {reviewSkill === 'speaking' && (
            <CdiSpeakingFeedback
              partList={speakingPracticeSet ? [speakingPracticeSet.part || 1] : [1, 2, 3]}
              savedTurns={speakingTurns}
              savedNotes={speakingNotes}
              cueHeading={speakingPracticeSet?.prompt || speakingData?.part2?.prompt || 'Describe a place you visited that you would like to return to.'}
              modelText={speakingPracticeSet?.modelText || ''}
            />
          )}
        </div>
      </div>
    )
  }

  /* ========================================================================
     Active Full-Viewport Authentic British Council CDI Exam Shell
     ======================================================================== */
  const papers =
    currentSkill === 'listening'
      ? listeningPapers
      : currentSkill === 'reading'
        ? readingPapers
        : null
  const activePaper = papers?.[partIdx]
  const activeWritingTask = currentSkill === 'writing' ? writingTasks[partIdx] || writingTasks[0] : null
  const activeVals = currentSkill === 'listening' ? listeningVals : readingVals
  const activeFlags = currentSkill === 'listening' ? listeningFlags : readingFlags
  const partCount = papers ? papers.length : writingTasks.length
  const unitWord = currentSkill === 'listening' ? 'Part' : currentSkill === 'reading' ? (isGt ? 'Section' : 'Passage') : 'Task'

  const allSkillQuestions = papers ? papers.flatMap((p) => p.items || []) : []
  const currentQIdx = allSkillQuestions.findIndex((q) => q.n === focusQ)
  const stepQuestion = (delta) => {
    if (!allSkillQuestions.length) return
    const nextIdx = Math.min(allSkillQuestions.length - 1, Math.max(0, (currentQIdx < 0 ? 0 : currentQIdx) + delta))
    const targetQ = allSkillQuestions[nextIdx]
    const targetPart = papers.findIndex((p) => (p.items || []).some((q) => q.n === targetQ.n))
    if (targetPart >= 0 && targetPart !== partIdx) setPartIdx(targetPart)
    jumpToQuestion(targetQ.n)
  }

  const progressPct =
    mode === 'mock' && currentSkill !== 'speaking'
      ? Math.min(100, Math.max(0, ((sectionTotalSec - secondsLeft) / Math.max(1, sectionTotalSec)) * 100))
      : papers
        ? (allSkillQuestions.filter((q) => Boolean(activeVals[q.n]?.trim())).length / Math.max(1, allSkillQuestions.length)) * 100
        : (drafts.filter((d) => countWords(d) > 0).length / Math.max(1, writingTasks.length)) * 100

  const firstQ = activePaper?.items?.[0]?.n
  const lastQ = activePaper?.items?.[activePaper.items.length - 1]?.n
  const unansweredCount = allSkillQuestions.filter((q) => !activeVals[q.n]?.trim()).length
  const hasPopoutVisual = Boolean(
    activeWritingTask && (activeWritingTask.refChart === 'report' || activeWritingTask.visual)
  )

  return (
    <div className="cdi-shell is-fullscreen" data-contrast={contrast} data-size={textSize}>
      {/* Authentic British Council Top Bar */}
      <header className="cdi-topbar">
        <div className="cdi-top-left">
          <button
            type="button"
            className="cdi-close-btn"
            aria-label="Close test"
            onClick={() => setQuitOpen(true)}
          >
            <IconX size={18} />
          </button>
          <span className="cdi-skill-title">{SKILL_LABELS[currentSkill]}</span>
          {currentSkill !== 'speaking' &&
            (isPractice ? (
              <button
                type="button"
                className={`cdi-timer-pill is-toggle${mode === 'mock' && secondsLeft < 120 ? ' is-low' : ''}`}
                title={mode === 'mock' ? 'Click to pause countdown and return to Training mode' : 'Click to start exam countdown timer'}
                onClick={() => setMode((m) => (m === 'training' ? 'mock' : 'training'))}
              >
                <IconClock size={14} />
                {mode === 'mock' ? formatRefTime(secondsLeft) : 'Training'}
              </button>
            ) : (
              <span className={`cdi-timer-pill${mode === 'mock' && secondsLeft < 120 ? ' is-low' : ''}`} role="timer">
                {mode === 'mock' ? (
                  <>
                    <IconClock size={14} />
                    {formatRefTime(secondsLeft)}
                  </>
                ) : (
                  'Training'
                )}
              </span>
            ))}
          <span className="cdi-part-crumb">
            {currentSkill !== 'speaking' && (
              <strong>
                {isPractice && practiceConfig?.partLabel
                  ? practiceConfig.partLabel
                  : `${unitWord} ${partIdx + 1}`}
              </strong>
            )}
            {currentSkill !== 'speaking' && <span>·</span>}
            <span>{isPractice && practiceConfig?.category ? practiceConfig.category : SKILL_HINTS[currentSkill]}</span>
          </span>
        </div>

        <div className="cdi-top-right">
          {firstQ && lastQ && (
            <span className="cdi-range-label">Questions {firstQ} - {lastQ}</span>
          )}

          {currentSkill === 'listening' && (
            <label className="cdi-vol-wrap" aria-label="Audio volume">
              <IconVolume2 size={15} />
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
              />
            </label>
          )}

          <div className="cdi-popover-anchor">
            <button
              type="button"
              className="cdi-icon-btn"
              aria-pressed={settingsOpen}
              onClick={() => setSettingsOpen((v) => !v)}
            >
              Aa
            </button>
            {settingsOpen && (
              <div className="cdi-popover" role="dialog" aria-label="Display settings">
                <div className="cdi-popover-title">
                  <span>Display settings</span>
                  <button type="button" className="cdi-icon-btn" style={{ height: 26, minWidth: 26, padding: 0 }} onClick={() => setSettingsOpen(false)}>
                    <IconX size={13} />
                  </button>
                </div>
                <div>
                  <span className="cdi-section-label" style={{ marginBottom: 6 }}>Text size</span>
                  <div className="cdi-seg-row">
                    {[['md', 'Standard'], ['lg', 'Large'], ['xl', 'X-Large']].map(([id, lbl]) => (
                      <button key={id} type="button" aria-pressed={textSize === id} onClick={() => setTextSize(id)}>
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="cdi-section-label" style={{ marginBottom: 6 }}>Colour contrast</span>
                  <div className="cdi-seg-row">
                    {[['standard', 'Light'], ['dark', 'Dark'], ['yellow', 'Yellow']].map(([id, lbl]) => (
                      <button key={id} type="button" aria-pressed={contrast === id} onClick={() => setContrast(id)}>
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {currentSkill !== 'speaking' && (
            <button
              type="button"
              className="cdi-icon-btn"
              aria-pressed={notesOpen}
              onClick={() => setNotesOpen((v) => !v)}
            >
              <IconNotebook size={15} />
              <span>Notes{attachedNotes.length ? ` (${attachedNotes.length})` : ''}</span>
            </button>
          )}

          <button
            type="button"
            className="cdi-icon-btn"
            onClick={() => setScreenHidden(true)}
          >
            Hide
          </button>
        </div>
      </header>

      <div className="cdi-progress-strip" aria-hidden="true">
        <span style={{ width: `${progressPct}%` }} />
      </div>

      {/* Main Workspace Canvas */}
      <div className="cdi-workspace">
        {currentSkill === 'listening' && activePaper && (
          <div className="cdi-single-scroll">
            <div className="cdi-paper-inner">
              <CdiListeningAudio
                audioKey={activePaper.audio}
                mode={mode}
                volume={volume}
                started={!listeningGateOpen}
                onEnded={() => {
                  if (mode === 'mock' && partIdx < papers.length - 1) {
                    setPartIdx((p) => p + 1)
                  }
                }}
              />
              <CdiExamPaperGroups
                paper={activePaper}
                skill="listening"
                values={listeningVals}
                flags={listeningFlags}
                focusQ={focusQ}
                onChange={(n, val) => setAnswerVal('listening', n, val)}
                onToggleFlag={(n) => toggleFlag('listening', n)}
                onFocusQ={setFocusQ}
              />
            </div>
          </div>
        )}

        {currentSkill === 'reading' && activePaper && (
          <div className="cdi-split">
            <div
              className="cdi-pane"
              style={{ width: `${splitPct}%` }}
              onMouseUp={handlePassageMouseUp}
            >
              <div className="cdi-passage-head">
                <h2>{activePaper.title}</h2>
                <span className="cdi-hl-hint">
                  <IconHighlighter size={13} style={{ verticalAlign: -2, marginRight: 4 }} />
                  Select any text to highlight or add a note
                </span>
              </div>
              <div className="cdi-passage-body">
                {activePaper.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>
                    <b>{'ABCDEFGHIJ'[pIdx]}</b>
                    {renderParagraphWithMarks(para, passageHighlights[partIdx], '')}
                  </p>
                ))}
              </div>
            </div>

            <div
              className="cdi-resizer"
              role="separator"
              aria-orientation="vertical"
              aria-label="Resize reading panes"
              onPointerDown={() => {
                draggingSplitRef.current = true
              }}
            />

            <div className="cdi-pane" style={{ width: `${100 - splitPct}%` }}>
              <CdiExamPaperGroups
                paper={activePaper}
                skill="reading"
                values={readingVals}
                flags={readingFlags}
                focusQ={focusQ}
                onChange={(n, val) => setAnswerVal('reading', n, val)}
                onToggleFlag={(n) => toggleFlag('reading', n)}
                onFocusQ={setFocusQ}
              />
            </div>
          </div>
        )}

        {currentSkill === 'writing' && activeWritingTask && (
          <div className="cdi-split">
            <div className="cdi-pane" style={{ width: `${splitPct}%` }}>
              <div className="cdi-passage-head">
                <h2>
                  {isPractice
                    ? activeWritingTask.title || `Writing Task ${practiceConfig?.part || 1}`
                    : `Writing Task ${partIdx + 1}`}
                </h2>
                {hasPopoutVisual && (
                  <button
                    type="button"
                    className="cdi-btn is-sm"
                    onClick={() => setChartPopout((v) => !v)}
                  >
                    <IconMaximize size={13} />
                    {chartPopout ? 'Close floating visual' : 'Pop out visual'}
                  </button>
                )}
              </div>
              <p className="cdi-write-meta">
                You should spend about {activeWritingTask.minutes || (partIdx ? 40 : 20)} minutes on this task.
              </p>
              <div className="cdi-write-prompt-card">
                <p>{activeWritingTask.prompt}</p>
                {Array.isArray(activeWritingTask.tasks) && activeWritingTask.tasks.length > 0 && (
                  <ul>
                    {activeWritingTask.tasks.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
              {activeWritingTask.refChart === 'report' && (
                <div style={{ margin: '18px 0' }}>
                  <RefLineChart practice step={0} />
                </div>
              )}
              {activeWritingTask.visual && (
                <div style={{ margin: '18px 0' }}>
                  <IeltsVisual visual={activeWritingTask.visual} />
                </div>
              )}
              <p className="cdi-write-min">
                <strong>Write at least {activeWritingTask.minWords || (partIdx ? 250 : 150)} words.</strong>
              </p>
            </div>

            <div
              className="cdi-resizer"
              role="separator"
              aria-orientation="vertical"
              aria-label="Resize writing panes"
              onPointerDown={() => {
                draggingSplitRef.current = true
              }}
            />

            <div className="cdi-pane" style={{ width: `${100 - splitPct}%` }}>
              <div className="cdi-write-editor-wrap">
                <textarea
                  key={partIdx}
                  className="cdi-write-textarea"
                  aria-label={`Writing Task ${partIdx + 1} response`}
                  spellCheck={false}
                  autoComplete="off"
                  autoCorrect="off"
                  placeholder="Type your answer here..."
                  value={drafts[partIdx] || ''}
                  onChange={(e) =>
                    setDrafts((prev) => prev.map((val, i) => (i === partIdx ? e.target.value : val)))
                  }
                />
                <div className="cdi-word-bar">
                  <span>
                    Words:{' '}
                    <strong className={countWords(drafts[partIdx] || '') >= (activeWritingTask.minWords || (partIdx ? 250 : 150)) ? 'is-met' : ''}>
                      {countWords(drafts[partIdx] || '')}
                    </strong>{' '}
                    / {activeWritingTask.minWords || (partIdx ? 250 : 150)} minimum
                  </span>
                  <span>Spellcheck off (exam rules)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentSkill === 'speaking' && (
          <CdiSpeakingFlow
            mode={mode}
            speakingData={speakingData}
            practiceSet={speakingPracticeSet}
            onFinish={moveToNextSkillOrReview}
            onExit={() => setQuitOpen(true)}
            savedNotes={speakingNotes}
            setSavedNotes={setSpeakingNotes}
            savedTurns={speakingTurns}
            setSavedTurns={setSpeakingTurns}
          />
        )}

        {/* Notes & Highlights Slide-over */}
        {notesOpen && currentSkill !== 'speaking' && (
          <aside className="cdi-notes-drawer" aria-label="Exam notes">
            <div className="cdi-notes-head">
              <span>Notes &amp; Highlights</span>
              <button type="button" className="cdi-icon-btn" style={{ height: 28, minWidth: 28, padding: 0 }} onClick={() => setNotesOpen(false)}>
                <IconX size={14} />
              </button>
            </div>
            <div className="cdi-notes-body">
              <div>
                <span className="cdi-section-label" style={{ marginBottom: 6 }}>Scratchpad</span>
                <textarea
                  className="cdi-notes-pad"
                  value={scratchpad}
                  onChange={(e) => setScratchpad(e.target.value)}
                  placeholder="Jot quick outlines, keywords, or numbers here..."
                />
              </div>

              {attachedNotes.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="cdi-section-label" style={{ marginBottom: 0 }}>Passage notes</span>
                  {attachedNotes.map((item) => (
                    <div key={item.id} className="cdi-note-item">
                      <blockquote>“{item.quote}”</blockquote>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                        <span>{item.note}</span>
                        <button
                          type="button"
                          className="cdi-icon-btn"
                          style={{ height: 24, minWidth: 24, padding: 0 }}
                          aria-label="Delete note"
                          onClick={() => setAttachedNotes((prev) => prev.filter((x) => x.id !== item.id))}
                        >
                          <IconTrash size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {(passageHighlights[partIdx] || []).length > 0 && (
                <div>
                  <button
                    type="button"
                    className="cdi-btn is-sm"
                    onClick={() => setPassageHighlights((prev) => ({ ...prev, [partIdx]: [] }))}
                  >
                    Clear passage highlights
                  </button>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Floating Selection Toolbar on Reading Passage */}
      {selPopup && currentSkill === 'reading' && (
        <div className="cdi-sel-bar" style={{ left: selPopup.x, top: selPopup.y }}>
          <button type="button" onClick={() => addPassageHighlight(selPopup.text)}>
            Highlight
          </button>
          <button type="button" onClick={() => addSelectionNote(selPopup.text)}>
            Add note
          </button>
          <button type="button" onClick={() => setSelPopup(null)}>
            Dismiss
          </button>
        </div>
      )}

      {/* Task 1 Floating / Pinned Visual Card */}
      {chartPopout && currentSkill === 'writing' && hasPopoutVisual && (
        <div className="cdi-chart-popout" role="dialog" aria-label="Pinned Task 1 visual">
          <div className="cdi-chart-popout-head">
            <span>Task 1 Visual (Pinned)</span>
            <button type="button" className="cdi-icon-btn" style={{ height: 26, minWidth: 26, padding: 0 }} onClick={() => setChartPopout(false)}>
              <IconX size={13} />
            </button>
          </div>
          {activeWritingTask.refChart === 'report' ? (
            <RefLineChart practice step={0} />
          ) : (
            <IeltsVisual visual={activeWritingTask.visual} />
          )}
        </div>
      )}

      {/* Authentic British Council Bottom Navigation Bar */}
      {currentSkill !== 'speaking' && (
        <footer className="cdi-footer" aria-label="Exam question navigator">
          <div className="cdi-footer-parts">
            {Array.from({ length: partCount }, (_, idx) => {
              const pItems = papers?.[idx]?.items || []
              const answeredInPart = pItems.filter((q) => Boolean(activeVals[q.n]?.trim())).length
              const isCurrentPart = partIdx === idx
              return (
                <React.Fragment key={idx}>
                  <button
                    type="button"
                    className="cdi-part-tab"
                    aria-current={isCurrentPart ? 'step' : undefined}
                    onClick={() => {
                      setPartIdx(idx)
                      if (pItems[0]) setFocusQ(pItems[0].n)
                    }}
                  >
                    <span>
                      {isPractice && practiceConfig?.partLabel
                        ? practiceConfig.partLabel
                        : `${unitWord} ${idx + 1}`}
                    </span>
                    {papers && <small>({answeredInPart} of {pItems.length})</small>}
                  </button>

                  {papers && isCurrentPart && (
                    <div className="cdi-q-squares">
                      {pItems.map((q) => {
                        const answered = Boolean(activeVals[q.n]?.trim())
                        const flagged = activeFlags.includes(q.n)
                        return (
                          <button
                            key={q.n}
                            type="button"
                            className={`cdi-q-sq${answered ? ' is-answered' : ''}${
                              focusQ === q.n ? ' is-current' : ''
                            }${flagged ? ' is-flagged' : ''}`}
                            aria-label={`Question ${q.n}${answered ? ', answered' : ''}${flagged ? ', flagged' : ''}`}
                            onClick={() => jumpToQuestion(q.n)}
                          >
                            {q.n}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </React.Fragment>
              )
            })}
          </div>

          <div className="cdi-footer-actions">
            <button
              type="button"
              className="cdi-finish-btn"
              onClick={() => setFinishOpen(true)}
            >
              Finish {SKILL_LABELS[currentSkill]}
            </button>
            {papers && (
              <>
                <button
                  type="button"
                  className="cdi-step-btn"
                  aria-label="Previous question"
                  onClick={() => stepQuestion(-1)}
                >
                  <IconArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="cdi-step-btn is-next"
                  aria-label="Next question"
                  onClick={() => stepQuestion(1)}
                >
                  <IconArrowRight size={16} />
                </button>
              </>
            )}
          </div>
        </footer>
      )}

      {/* Mock-Mode Listening Start Modal */}
      {listeningGateOpen && currentSkill === 'listening' && (
        <div className="cdi-overlay" role="dialog" aria-modal="true" aria-labelledby="cdi-l-gate">
          <div className="cdi-modal">
            <h2 id="cdi-l-gate">Start Listening test</h2>
            <p>
              Press <strong>OK</strong> to begin the Listening recording. In Mock mode, each
              recording plays once automatically and cannot be paused or replayed.
            </p>
            <div className="cdi-modal-actions">
              <button type="button" className="cdi-btn is-primary" onClick={() => setListeningGateOpen(false)}>
                OK, start recording
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hide Screen Privacy Cover */}
      {screenHidden && (
        <div className="cdi-overlay is-opaque" role="dialog" aria-modal="true">
          <div className="cdi-modal" style={{ textAlign: 'center' }}>
            <h2>Screen hidden</h2>
            <p>Your test timer continues running in Mock mode. Click below whenever you are ready to resume.</p>
            <div className="cdi-modal-actions" style={{ justifyContent: 'center' }}>
              <button type="button" className="cdi-btn is-primary" onClick={() => setScreenHidden(false)}>
                Resume test
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quit Confirmation */}
      {quitOpen && (
        <div className="cdi-overlay" role="dialog" aria-modal="true">
          <div className="cdi-modal">
            <h2>{isPractice ? 'Leave practice?' : 'Close test?'}</h2>
            <p>
              {isPractice
                ? 'Are you sure you want to leave this practice set and return to the exercise list?'
                : 'Are you sure you want to leave this session and return to the launcher?'}
            </p>
            <div className="cdi-modal-actions">
              <button type="button" className="cdi-btn" onClick={() => setQuitOpen(false)}>
                Stay
              </button>
              {isPractice ? (
                <a
                  href={exitHref}
                  className="cdi-btn is-danger"
                  onClick={() => setQuitOpen(false)}
                >
                  Leave practice
                </a>
              ) : (
                <button
                  type="button"
                  className="cdi-btn is-danger"
                  onClick={() => {
                    setQuitOpen(false)
                    setStage('launch')
                  }}
                >
                  Quit test
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Finish Section Confirmation */}
      {finishOpen && (
        <div className="cdi-overlay" role="dialog" aria-modal="true">
          <div className="cdi-modal">
            <h2>Finish {SKILL_LABELS[currentSkill]}?</h2>
            <p>
              {papers
                ? `${unansweredCount} questions unanswered · ${activeFlags.length} flagged for review.`
                : writingTasks.length === 1
                  ? `${countWords(drafts[0] || '')} words written (minimum ${writingTasks[0]?.minWords || 150}).`
                  : `Task 1: ${countWords(drafts[0] || '')} words · Task 2: ${countWords(drafts[1] || '')} words.`}
              {' '}You can review answers, cues, and self-assessment descriptors next.
            </p>
            <div className="cdi-modal-actions">
              <button type="button" className="cdi-btn" onClick={() => setFinishOpen(false)}>
                Go back
              </button>
              <button type="button" className="cdi-btn is-primary" onClick={moveToNextSkillOrReview}>
                {skillIdx < activeSkills.length - 1
                  ? `Continue to ${SKILL_LABELS[activeSkills[skillIdx + 1]]}`
                  : 'Finish & see feedback'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ==========================================================================
   6. Public Entry Points: Simulated Tests (All 50) & Single Practice Sets
   ========================================================================== */
export default function RefCdiMockPrototype({ track, setId, initialScope = 'full' }) {
  const isGt = track === 'gt'
  const requestedId = setId && setId !== 'cdi-prototype' ? setId : 'sim-1'
  const syncFallback = useMemo(() => {
    const list = getUnifiedMockTests(isGt)
    const found = list.find((t) => t.id === requestedId) || list[0]
    return found.isLazy ? null : found
  }, [isGt, requestedId])

  const [resolvedSpec, setResolvedSpec] = useState(syncFallback)
  const [loading, setLoading] = useState(!syncFallback)

  useEffect(() => {
    let alive = true
    if (syncFallback) {
      setResolvedSpec(syncFallback)
      setLoading(false)
      return undefined
    }
    setLoading(true)
    resolveUnifiedMockTest(requestedId, isGt).then((spec) => {
      if (!alive) return
      setResolvedSpec(spec)
      setLoading(false)
    })
    return () => {
      alive = false
    }
  }, [requestedId, isGt, syncFallback])

  if (loading || !resolvedSpec) {
    return (
      <div className="cdi-shell" style={{ padding: '72px 24px', textAlign: 'center' }}>
        <p style={{ margin: 0, color: 'var(--cdi-muted)', fontSize: 15 }}>
          Loading computer-delivered exam...
        </p>
      </div>
    )
  }

  return (
    <CdiExamEngine
      key={`${resolvedSpec.id}-${track}-${initialScope}`}
      track={track}
      testSpec={resolvedSpec}
      initialScope={initialScope}
    />
  )
}

export function RefCdiPracticeSession({ skill, set, part, track, backHref, backLabel }) {
  const isGt = track === 'gt'
  const practiceConfig = useMemo(() => {
    if (!set) return null
    const partLabel =
      skill === 'listening'
        ? `Part ${part || set.part || 1}`
        : skill === 'reading'
          ? `${isGt ? 'Section' : 'Passage'} ${part || set.part || 1}`
          : skill === 'writing'
            ? `Task ${part || 1}`
            : `Part ${part || set.part || 1}`

    return {
      skill,
      part: part || set.part || 1,
      partLabel,
      category: set.category || '',
      title: set.title || `${SKILL_LABELS[skill]} Practice`,
      minutes: set.minutes || (skill === 'listening' ? 10 : skill === 'reading' ? 20 : part === 2 ? 40 : 20),
      backHref: backHref || refSkillHref(skill, 'practice', { track }),
      backLabel: backLabel || `Back to ${SKILL_LABELS[skill]} practice`,
      listeningPapers: skill === 'listening' ? [set] : [],
      readingPapers: skill === 'reading' ? [set] : [],
      writingTasks: skill === 'writing' ? [set] : null,
      speakingSet: skill === 'speaking' ? set : null,
    }
  }, [backHref, backLabel, isGt, part, set, skill, track])

  if (!practiceConfig) return null
  return (
    <CdiExamEngine
      key={`${skill}-${set.id}-${track}`}
      track={track}
      testSpec={null}
      practiceConfig={practiceConfig}
    />
  )
}
