import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { useLanguage } from '../Language'
import {
  anchoredPosition, CLOCK_KEY, DEFAULT_CLOCK, idleTimer, normalizeClock, parseDuration, pointAt,
  PRESETS, remainingTimerMs, transitionTimer,
} from './clockModel'
import { clockCopy, clockFormat } from './clockStrings'
import './floating-clock.css'

function readClock() {
  try { return normalizeClock(JSON.parse(window.localStorage.getItem(CLOCK_KEY))) }
  catch { return DEFAULT_CLOCK }
}

let prefs = readClock()
let saved = true
const watchers = new Set()
function updateClock(patch) {
  prefs = normalizeClock({ ...prefs, ...patch })
  try {
    window.localStorage.setItem(CLOCK_KEY, JSON.stringify(prefs))
    saved = true
  } catch { saved = false } // Guest browsing can still use the current view.
  watchers.forEach(fn => fn())
}
function shareClock(event) {
  if (event.key !== CLOCK_KEY && event.key !== null) return
  // A local, nonpersisted change belongs to this tab.
  if (saved) {
    prefs = readClock()
    watchers.forEach(fn => fn())
  }
}
function subscribe(fn) {
  if (watchers.size === 0) window.addEventListener('storage', shareClock)
  watchers.add(fn)
  return () => {
    watchers.delete(fn)
    if (watchers.size === 0) window.removeEventListener('storage', shareClock)
  }
}
function useClockPrefs() {
  return useSyncExternalStore(subscribe, () => prefs, () => DEFAULT_CLOCK)
}

// Only Start/Resume (or toggling chime on) can prime an audio context.
// No network, Notification permission, shared player or audio auto-resume.
let audioContext
function armSound() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    if (!audioContext || audioContext.state === 'closed') audioContext = new Audio()
    if (audioContext.state !== 'running') void audioContext.resume().catch(() => {})
  } catch { /* This browser can still show the visual finish state. */ }
}

function chimeOnce() {
  if (document.visibilityState !== 'visible' || audioContext?.state !== 'running') return
  try {
    const node = audioContext.createOscillator()
    const envelope = audioContext.createGain()
    const time = audioContext.currentTime
    node.type = 'sine'
    node.frequency.setValueAtTime(659.25, time)
    envelope.gain.setValueAtTime(0.0001, time)
    envelope.gain.exponentialRampToValueAtTime(0.075, time + 0.025)
    envelope.gain.exponentialRampToValueAtTime(0.0001, time + 0.43)
    node.connect(envelope)
    envelope.connect(audioContext.destination)
    node.onended = () => { node.disconnect(); envelope.disconnect() }
    node.start(time)
    node.stop(time + 0.45)
  } catch { /* Mid-session device or autoplay changes must never block the timer. */ }
}

function FCIcon({ name, size = 16 }) {
  const paths = {
    grip: <><path d="M9 5v14M15 5v14" strokeDasharray=".1 4.5" strokeWidth="2.4" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5v4.7l3 1.8" /></>,
    timer: <><circle cx="12" cy="13" r="7.3" /><path d="M10 2.8h4m-2 0v2.8M12 9v4m5.5-5.4 1.7-1.7" /></>,
    minimize: <path d="M6 12h12" />,
    hide: <path d="m6.5 6.5 11 11m0-11-11 11" />,
    check: <path d="m5.5 12 4.3 4.2 8.7-8.7" />,
    mute: <><path d="M5 10v4h3l4 3.5v-11L8 10H5Zm11 0 4 4m0-4-4 4" /></>,
    sound: <><path d="M4.5 10v4H8l4 3.5v-11L8 10H4.5Zm11.5-.5a3.5 3.5 0 0 1 0 5m2.3-7.3a6.7 6.7 0 0 1 0 9.6" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
    fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    {paths[name]}
  </svg>
}

export function FloatingClockSettings() {
  const { activeLanguage } = useLanguage()
  const labels = useMemo(() => clockCopy(activeLanguage), [activeLanguage])
  const clock = useClockPrefs()
  const id = useId()
  return (
    <fieldset className="fc-settings">
      <legend>{labels.title}</legend>
      <label className="fc-setting-line">
        <FCIcon name="clock" />
        <span>{labels.show}</span>
        <input type="checkbox" checked={clock.enabled} onChange={e => updateClock({ enabled: e.target.checked })} />
      </label>
      {clock.enabled && (
        <>
          <fieldset className="fc-face-setting">
            <legend>{labels.face}</legend>
            <div>
              {['digital', 'analogue'].map(face => (
                <label key={face}>
                  <input type="radio" name={id + '-clock-face'} value={face} checked={clock.face === face} onChange={() => updateClock({ face })} />
                  {labels[face]}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="fc-setting-line">
            <FCIcon name={clock.chime ? 'sound' : 'mute'} />
            <span>{labels.sound}</span>
            <input type="checkbox" checked={clock.chime} onChange={e => {
              if (e.target.checked) armSound()
              updateClock({ chime: e.target.checked })
            }} />
          </label>
          <p>{labels.settingsHint}</p>
        </>
      )}
    </fieldset>
  )
}

function ClockFace({ face, now, format, labels }) {
  const date = new Date(now), time = format.time(date)
  if (face === 'digital') {
    return <time className="fc-digital" dateTime={date.toISOString()} aria-label={labels.now + ': ' + time}>{time}</time>
  }
  const minute = date.getMinutes(), hour = date.getHours() % 12
  return <time className="fc-analogue" dateTime={date.toISOString()} aria-label={labels.now + ': ' + time} title={time}>
    <svg aria-hidden="true" viewBox="0 0 48 48">
      <circle className="fc-dial" cx="24" cy="24" r="22" />
      {Array.from({ length: 12 }, (_, n) => <path key={n} className={n % 3 === 0 ? 'fc-tick fc-tick-major' : 'fc-tick'}
        d={n % 3 === 0 ? 'M24 5.2v3.6' : 'M24 5.6v1.4'} transform={'rotate(' + n * 30 + ' 24 24)'} />)}
      <path className="fc-hour" d="M24 25v-10.5" transform={'rotate(' + (hour * 30 + minute * 0.5) + ' 24 24)'} />
      <path className="fc-minute" d="M24 26V9.5" transform={'rotate(' + minute * 6 + ' 24 24)'} />
      <circle cx="24" cy="24" r="2" className="fc-pin" />
    </svg>
  </time>
}

function readViewport(host) {
  const vv = window.visualViewport
  const left = vv?.offsetLeft ?? 0, top = vv?.offsetTop ?? 0
  const width = vv?.width ?? window.innerWidth, height = vv?.height ?? window.innerHeight
  const nav = host.closest('.aw-app')?.querySelector('.aw-mobile-nav')
  const rect = nav?.getBoundingClientRect()
  const visibleBottom = rect?.height > 0 && rect.top > top + height * 0.45
    && rect.top < top + height && rect.bottom > top + height - 12
  return { left, top, width, height: visibleBottom ? Math.min(height, rect.top - top) : height }
}

function useClockViewport(host) {
  const [geo, setGeo] = useState(null)
  useLayoutEffect(() => {
    const node = host.current
    if (!node) return
    const nav = node.closest('.aw-app')?.querySelector('.aw-mobile-nav')
    function measure() {
      const viewport = readViewport(node)
      const size = { width: node.offsetWidth, height: node.offsetHeight }
      const next = { ...viewport, w: size.width, h: size.height }
      setGeo(old => old && Object.keys(next).every(key => Math.abs(old[key] - next[key]) < 0.5) ? old : next)
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(node)
    if (nav) resize.observe(nav)
    window.addEventListener('resize', measure)
    window.visualViewport?.addEventListener('resize', measure)
    window.visualViewport?.addEventListener('scroll', measure)
    return () => {
      resize.disconnect()
      window.removeEventListener('resize', measure)
      window.visualViewport?.removeEventListener('resize', measure)
      window.visualViewport?.removeEventListener('scroll', measure)
    }
  }, [host])
  return geo
}

function VisibleClock({ clock }) {
  const { activeLanguage } = useLanguage()
  const labels = useMemo(() => clockCopy(activeLanguage), [activeLanguage])
  const format = useMemo(() => clockFormat(activeLanguage), [activeLanguage])
  const id = useId()
  const [panel, setPanel] = useState(false)
  const [custom, setCustom] = useState(false)
  const [chosen, setChosen] = useState(300)
  const [minutes, setMinutes] = useState('5')
  const [seconds, setSeconds] = useState('00')
  const [invalid, setInvalid] = useState(false)
  const [timer, setTimer] = useState(idleTimer)
  const [now, setNow] = useState(Date.now)
  const [moving, setMoving] = useState(null)
  const root = useRef(null), grip = useRef(null), timerButton = useRef(null), input = useRef(null)
  const firstTimerButton = useRef(null)
  const drag = useRef(null), suppressClick = useRef(false), notified = useRef(0)
  const geo = useClockViewport(root)
  const point = moving || clock
  const pos = geo ? anchoredPosition(geo, { width: geo.w, height: geo.h }, point) : null
  const baseSeconds = custom ? parseDuration(minutes, seconds) : chosen
  const isRunning = timer.status === 'running', isPaused = timer.status === 'paused'
  const isComplete = timer.status === 'complete'
  const isActive = isRunning || isPaused
  const remaining = Math.ceil((timer.status === 'idle' ? (baseSeconds ?? 0) * 1000 : remainingTimerMs(timer, now)) / 1000)
  // One live region announces completion; the digits themselves are silent.
  useEffect(() => {
    if (!isComplete || notified.current === timer.id) return
    notified.current = timer.id
    if (clock.chime) chimeOnce()
  }, [clock.chime, isComplete, timer.id])

  useEffect(() => {
    let timeout
    const tick = () => {
      window.clearTimeout(timeout)
      const ms = Date.now()
      setNow(ms)
      if (isRunning) setTimer(value => transitionTimer(value, { type: 'tick' }, ms))
      const remaining = isRunning ? timer.deadline - ms : Infinity
      const delay = isRunning && remaining > 0 ? Math.min(250, remaining) : 60_030 - (ms % 60_000)
      timeout = window.setTimeout(tick, delay)
    }
    tick()
    document.addEventListener('visibilitychange', tick)
    window.addEventListener('pageshow', tick)
    return () => {
      window.clearTimeout(timeout)
      document.removeEventListener('visibilitychange', tick)
      window.removeEventListener('pageshow', tick)
    }
  }, [isRunning, timer.deadline])

  function start(e) {
    e?.preventDefault()
    if (isRunning) return
    if (!isPaused && baseSeconds === null) {
      setInvalid(true)
      input.current?.focus()
      return
    }
    if (clock.chime) armSound()
    const ms = Date.now()
    setNow(ms)
    setInvalid(false)
    setTimer(value => transitionTimer(value, { type: 'start', seconds: baseSeconds }, ms))
  }
  function pause(event) {
    // The same button becomes the submit/Resume control after this render.
    // Cancel the originating click so its native default cannot restart it.
    event.preventDefault()
    const ms = Date.now()
    setNow(ms)
    setTimer(value => transitionTimer(value, { type: 'pause' }, ms))
  }
  function reset() {
    setTimer(value => transitionTimer(value, { type: 'reset' }, Date.now()))
    setInvalid(false)
  }
  function toggleFolded() {
    if (suppressClick.current) { suppressClick.current = false; return }
    if (!clock.folded) setPanel(false)
    updateClock({ folded: !clock.folded })
  }
  function openTimer() {
    const next = !panel
    setPanel(next)
    if (next) requestAnimationFrame(() => firstTimerButton.current?.focus({ preventScroll: true }))
  }
  function pointerDown(e) {
    if (e.button !== 0 || !pos || (e.pointerType === 'touch' && !e.isPrimary)) return
    suppressClick.current = false
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, fromX: pos.x, fromY: pos.y, destination: null }
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  function pointerMove(e) {
    const d = drag.current
    if (!d || d.id !== e.pointerId || !pos) return
    const dx = e.clientX - d.x, dy = e.clientY - d.y
    if (!d.destination && Math.hypot(dx, dy) < 5) return
    d.destination = pointAt(pos, d.fromX + dx, d.fromY + dy, point)
    suppressClick.current = clock.folded
    setMoving(d.destination)
  }
  function pointerEnd(e) {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (d.destination) updateClock(d.destination)
    setMoving(null)
  }
  function useKeys(e) {
    const dx = { ArrowLeft: -1, ArrowRight: 1 }[e.key] || 0
    const dy = { ArrowUp: -1, ArrowDown: 1 }[e.key] || 0
    if (pos && (dx || dy)) {
      e.preventDefault()
      e.stopPropagation()
      const step = e.shiftKey ? 48 : 16
      updateClock(pointAt(pos, pos.x + step * dx, pos.y + step * dy, point))
    }
    if (e.key === 'Home') {
      e.preventDefault()
      updateClock({ x: DEFAULT_CLOCK.x, y: DEFAULT_CLOCK.y })
    }
    if (clock.folded && (e.key === 'Enter' || e.key === ' ')) suppressClick.current = false
  }

  const movement = { ref: grip, onPointerDown: pointerDown, onPointerMove: pointerMove, onPointerUp: pointerEnd,
    onPointerCancel: pointerEnd, onLostPointerCapture: pointerEnd, onKeyDown: useKeys }
  const timeFraction = isActive && timer.durationMs ? remaining * 1000 / timer.durationMs : 0
  const throughMinute = !isRunning && !isPaused && !isComplete
  return (
    <section className={'fc-widget' + (clock.folded ? ' fc-is-folded' : '')} ref={root} aria-label={labels.title}
      data-clock-state={timer.status} data-clock-face={clock.face} data-clock-dragging={moving ? '' : undefined}
      style={pos ? {
        // Percent translation resolves against the actual box in this frame.
        // An expanding timer stays in bounds before ResizeObserver runs.
        left: geo.left + 8 + point.x * Math.max(0, geo.width - 16),
        top: geo.top + 8 + point.y * Math.max(0, geo.height - 16),
        transform: 'translate(' + (-point.x * 100) + '%, ' + (-point.y * 100) + '%)',
        '--fc-max-w': Math.max(0, geo.width - 16) + 'px',
        '--fc-max-h': Math.max(0, geo.height - 16) + 'px',
      } : { visibility: 'hidden' }} onKeyDown={e => {
        if (e.key === 'Escape' && !clock.folded && !e.defaultPrevented) {
          e.preventDefault(); e.stopPropagation()
          if (panel) { setPanel(false); timerButton.current?.focus({ preventScroll: true }) }
          else { updateClock({ folded: true }); requestAnimationFrame(() => grip.current?.focus({ preventScroll: true })) }
        }
      }}>
      <div className="fc-live" role="status">{isComplete ? labels.done : ''}</div>
      {clock.folded ? (
        <div className="fc-dot-row">
          <button className="fc-grip fc-dot" type="button" {...movement} onClick={toggleFolded}
            aria-label={labels.open + ' · ' + labels.move} aria-expanded="false" title={labels.open}>
            <span className="fc-dot-glyph">
              <FCIcon name={isComplete ? 'check' : isActive ? 'timer' : 'clock'} size={19} />
            </span>
          </button>
          {isComplete && <span aria-hidden="true" className="fc-dot-message">{labels.done}</span>}
        </div>
      ) : (
        <>
          <div className="fc-strip">
            <button className="fc-grip fc-icon-btn" type="button" {...movement} aria-label={labels.move}
              title={labels.move}><FCIcon name="grip" size={17} /></button>
            <ClockFace face={clock.face} now={now} format={format} labels={labels} />
            <div className="fc-strip-actions">
              <button type="button" ref={timerButton} onClick={openTimer} aria-label={labels.timer} title={labels.timer}
                aria-expanded={panel} aria-controls={panel ? id + '-panel' : undefined} className="fc-icon-btn fc-timer-toggle">
                <FCIcon name={isComplete ? 'check' : 'timer'} size={17} />
                {(isActive || isComplete) && <span aria-hidden="true">{format.countdown(remaining)}</span>}
              </button>
              <button type="button" className="fc-icon-btn" aria-label={labels.collapse} title={labels.collapse}
                onClick={() => { toggleFolded(); requestAnimationFrame(() => grip.current?.focus({ preventScroll: true })) }}><FCIcon name="minimize" /></button>
              <button type="button" className="fc-icon-btn" aria-label={isActive ? labels.cancelRun : labels.hide}
                title={isActive ? labels.cancelRun : labels.hide} onClick={() => updateClock({ enabled: false })}><FCIcon name="hide" /></button>
            </div>
          </div>
          {isComplete && !panel && <p className="fc-inline-done" aria-hidden="true">{labels.done}</p>}
          {panel && (
            <form className="fc-timer-panel" onSubmit={start} id={id + '-panel'} noValidate>
              <div className="fc-timer-heading">
                <span>{labels.timer}</span>
                <button type="button" className="fc-icon-btn" aria-label={labels.sound} title={labels.sound}
                  aria-pressed={clock.chime} onClick={() => {
                    if (!clock.chime) armSound()
                    updateClock({ chime: !clock.chime })
                  }}><FCIcon name={clock.chime ? 'sound' : 'mute'} size={16} /></button>
              </div>
              <div className="fc-countdown" role="timer" aria-live="off" aria-label={labels.remaining}>{format.countdown(remaining)}</div>
              {isComplete && <p className="fc-finished" aria-hidden="true"><FCIcon name="check" />{labels.done}</p>}
              {isPaused && <p className="fc-paused">{labels.paused}</p>}
              {isActive && <div className="fc-progress" aria-hidden="true"><div style={{ width: Math.min(100, Math.max(0, timeFraction * 100)) + '%' }} /></div>}
              {!isActive && (
                <fieldset className="fc-durations" aria-label={labels.duration}>
                  <div>
                    {PRESETS.map((value, idx) => <button type="button" key={value}
                      ref={idx === 0 && throughMinute ? firstTimerButton : null} aria-pressed={!custom && chosen === value}
                      onClick={() => { setChosen(value); setCustom(false); reset() }}>{format.number(value / 60)} {labels.shortMin}</button>)}
                    <button className="fc-custom-toggle" type="button" aria-expanded={custom} aria-label={labels.adjust}
                      aria-controls={custom ? id + '-custom' : undefined}
                      onClick={() => {
                        setCustom(!custom); reset()
                        if (!custom) requestAnimationFrame(() => input.current?.focus())
                      }}>{labels.adjust}</button>
                  </div>
                  {custom && <div className="fc-custom-fields" id={id + '-custom'}>
                    <label>{labels.minutes}
                      <input ref={input} inputMode="numeric" type="text" maxLength="2" value={minutes}
                        aria-invalid={invalid || undefined} aria-describedby={invalid ? id + '-invalid' : undefined}
                        onChange={e => { setMinutes(e.target.value); setInvalid(false) }} />
                    </label>
                    <label>{labels.seconds}
                      <input inputMode="numeric" type="text" maxLength="2" value={seconds}
                        aria-invalid={invalid || undefined} aria-describedby={invalid ? id + '-invalid' : undefined}
                        onChange={e => { setSeconds(e.target.value); setInvalid(false) }} />
                    </label>
                    {invalid && <p id={id + '-invalid'} role="alert">{labels.invalid}</p>}
                  </div>}
                </fieldset>
              )}
              <div className="fc-timer-actions">
                {isRunning ? <button className="fc-primary" type="button" ref={firstTimerButton} onClick={pause}>{labels.pause}</button>
                  : <button className="fc-primary" type="submit" ref={throughMinute ? null : firstTimerButton}>{isPaused ? labels.resume : labels.start}</button>}
                {(isActive || isComplete) && <button type="button" onClick={reset}>{labels.reset}</button>}
              </div>
              <p className="fc-tab-only">{labels.tabOnly}</p>
            </form>
          )}
        </>
      )}
    </section>
  )
}

export default function FloatingClock() {
  const clock = useClockPrefs()
  return clock.enabled ? <VisibleClock clock={clock} /> : null
}
