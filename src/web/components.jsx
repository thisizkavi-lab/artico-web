import { useLanguage } from './Language'
import { useEffect, useRef, useState } from 'react'

const icons = {
  audio: '2fd37.svg',
  cloud: '7d61f.svg',
  check: '62d9a.svg',
  next: '21b6f.svg',
  play: '716d1.svg',
  repeat: 'e9d56.svg',
  whitePlay: '4ce5b.svg',
}
export const asset = (file) => `${import.meta.env.BASE_URL}assets/figma/${file}`
export function Icon({ name, className = '' }) {
  if (['user','progress','home','book','discuss'].includes(name)) return (
    <svg className={`aw-icon aw-icon--${name} ${className}`} width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === 'home' ? <>
        <path className="aw-icon-fill" stroke="none" fill="currentColor" fillOpacity="0"
          d="M4 10.6Q7.4 7.1 11.2 4.1q.8-.7 1.6 0 3.8 3 7.2 6.5v8q0 2-2.2 2h-3v-5c0-2.7-5.6-2.7-5.6 0v5h-3q-2.2 0-2.2-2Z" />
        <path d="M2.8 11.4Q6.8 7.4 11.1 4.1q.9-.8 1.8 0 4.3 3.3 8.3 7.3" />
        <path d="M4.4 10.3v8.1q0 2.1 2.1 2.1h11q2.1 0 2.1-2.1v-8.1" />
        <path d="M9.4 20.5v-4.9c0-2.6 5.2-2.6 5.2 0v4.9" />
      </> : name === 'book' ? <>
        <path className="aw-icon-fill" stroke="none" fill="currentColor" fillOpacity="0"
          d="M12 6.4C9.4 4.7 6 4.4 3.2 4.9v13.5c2.8-.5 6.2-.2 8.8 1.5 2.6-1.7 6-2 8.8-1.5V4.9c-2.8-.5-6.2-.2-8.8 1.5Z" />
        <path className="aw-icon-ribbon" stroke="none" fill="currentColor" fillOpacity="0.34"
          d="M15.1 5.2 18.1 4.9v6.5l-1.5-1.3-1.5 1.4Z" />
        <path d="M12 6.4C9.3 4.7 5.9 4.3 3 4.9v13.5c2.9-.6 6.3-.2 9 1.5 2.7-1.7 6.1-2.1 9-1.5V4.9c-2.9-.6-6.3-.2-9 1.5Zm0 0v13.5" />
        <path d="M5.8 9.4l3.3.4M5.8 12.8l3 .3" />
      </> : name === 'discuss' ? <>
        <path d="M4.5 7.5A2.5 2.5 0 0 1 7 5h8a2.5 2.5 0 0 1 2.5 2.5v4.5A2.5 2.5 0 0 1 15 14.5H9.6L6.3 17v-2.5H7a2.5 2.5 0 0 1-2.5-2.5v-4.5Z" />
        <path d="M17.5 10.2h.5a2 2 0 0 1 2 2v3.3a2 2 0 0 1-2 2h-.3V19.8l-2.6-2.3H12" />
      </> : name === 'user' ? <>
        <circle className="aw-icon-fill" cx="12" cy="7.5" r="3.7" fill="currentColor" fillOpacity="0" stroke="none" />
        <path className="aw-icon-fill" stroke="none" fill="currentColor" fillOpacity="0"
          d="M4.6 19.4c.2-3.8 3.5-5.6 7.4-5.6s7.2 1.8 7.4 5.6q0 1.2-1.6 1.2H6.2q-1.6 0-1.6-1.2Z" />
        <circle cx="12" cy="7.5" r="3.7" />
        <path d="M4.6 19.4c.2-3.8 3.5-5.6 7.4-5.6s7.2 1.8 7.4 5.6q0 1.2-1.6 1.2H6.2q-1.6 0-1.6-1.2Z" />
      </> : <>
        <rect x="3.5" y="13.5" width="3.5" height="6.5" rx="1.1" />
        <rect x="10.25" y="9" width="3.5" height="11" rx="1.1" />
        <rect x="17" y="4" width="3.5" height="16" rx="1.1" />
      </>}
    </svg>
  )
  return (
    <img
      className={`aw-icon ${className}`}
      src={asset(icons[name])}
      width="24"
      height="24"
      alt=""
      aria-hidden="true"
    />
  )
}
export function Button({ children, onClick, href, variant = 'brand', className = '', ...props }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag
      className={`aw-button aw-button-${variant} ${className}`}
      href={href ? `#${href}` : undefined}
      onClick={onClick}
      type={href ? undefined : 'button'}
      {...props}
    >
      {children}
    </Tag>
  )
}
export function IconButton({ name, label, onClick, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`aw-icon-button ${className}`}
      aria-label={label}
      onClick={onClick}
      {...props}
    >
      <Icon name={name} />
    </button>
  )
}
export function Heading({ eyebrow, title, ja, japanese = false }) {
  const { language } = useLanguage()
  return (
    <header className={`aw-heading ${japanese ? 'aw-heading-jp' : ''}`}>
      <p className="aw-eyebrow">{eyebrow}</p>
      <h1 lang={japanese ? 'ja' : language}>{title}</h1>
      {ja && (
        <p className={japanese ? 'aw-heading-support' : 'aw-jp'} lang="ja">
          {ja}
        </p>
      )}
    </header>
  )
}
export function Segments({ items, active, onChange, className = '', label, disabled = false }) {
  return (
    <div className={`aw-segments ${className}`} role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          disabled={disabled}
          aria-pressed={active === item.value}
          className={active === item.value ? 'is-active' : ''}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export function LessonMode({ active, study, practice, children }) {
  const { t, language } = useLanguage()
  return (
    <div className="aw-lesson-mode">
      <Segments
        items={[
          { value: 'study', label: t("Study") },
          { value: 'practice', label: t("Practice") },
        ]}
        active={active}
        label={t("Study or practice")}
        onChange={(mode) => {
          window.location.hash = mode === 'study' ? study : practice
        }}
      />
      {children}
    </div>
  )
}

const portraits = {
  Maya: {
    32: ['c1b2b.svg', '2f40a.svg'],
    40: ['df1ae.svg', '53776.svg'],
    48: ['bd2a6.svg', '74338.svg'],
    top: '12.83%',
    inset: '-0.56%',
  },
  Eli: {
    32: ['916e7.svg', 'e2554.svg'],
    40: ['0890a.svg', '58f16.svg'],
    48: ['5a879.svg', 'c5449.svg'],
    top: '12.51%',
    inset: '-0.55%',
  },
  Jordan: {
    32: ['15c79.svg', '75543.svg'],
    40: ['53687.svg', '9d3e8.svg'],
    48: ['15c79.svg', '75543.svg'],
    top: '8.03%',
    inset: '-0.54%',
  },
}
export function Portrait({ name, size = 40 }) {
  const data = portraits[name]
  return (
    <span className="aw-portrait" style={{ width: size, height: size }} aria-hidden="true">
      <img className="aw-portrait-bg" src={asset(data[size][0])} alt="" />
      <span className="aw-portrait-crop" style={{ top: data.top }}>
        <span style={{ inset: `${data.inset} -8.93%` }}>
          <img src={asset(data[size][1])} alt="" />
        </span>
      </span>
    </span>
  )
}
export function Artwork({ file, width, height, alt }) {
  return <img className="aw-artwork" src={asset(file)} width={width} height={height} alt={alt} />
}
export function Cast({ people }) {
  return (
    <div className="aw-cast">
      {people.map((person) => (
        <div key={person}>
          <Portrait name={person} />
          <span lang="en">{person}</span>
        </div>
      ))}
    </div>
  )
}
export function Turn({ turn, index, compact = false, onSelect, selected, onListen }) {
  const Copy = onSelect ? 'button' : 'span'
  return (
    <div className={`aw-turn ${compact ? 'aw-turn-compact' : ''}`}>
      <Portrait name={turn.speaker} size={48} />
      <div className={`aw-bubble aw-bubble-${turn.speaker.toLowerCase()}`}>
        <div className="aw-turn-top">
          <span className="aw-turn-label">
            {turn.speaker.toUpperCase()} · {String(index + 1).padStart(2, '0')}
          </span>
          <IconButton
            name="play"
            label={`Listen to ${turn.speaker}, phrase ${index + 1}`}
            onClick={onListen}
          />
        </div>
        <Copy
          className="aw-turn-copy"
          type={onSelect ? 'button' : undefined}
          onClick={onSelect}
          aria-pressed={onSelect ? selected : undefined}
          aria-label={onSelect ? `${turn.speaker}: ${turn.en}` : undefined}
        >
          <span className="aw-turn-en" lang="en">
            {compact ? (turn.excerpt ?? turn.en) : turn.en}
          </span>
          <span className="aw-jp" lang="ja">
            {compact ? (turn.shortJa ?? turn.ja) : turn.ja}
          </span>
        </Copy>
      </div>
    </div>
  )
}

// Legacy course audio maps phrase IDs to approved recording URLs.
export const approvedAudio = {}
export function useAudio(notify) {
  const { t } = useLanguage()
  const audioRef = useRef(null)
  const currentId = useRef(null)
  const [playing, setPlaying] = useState(false)
  const stop = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setPlaying(false)
  }
  useEffect(() => () => audioRef.current?.pause(), [])
  const play = async (id, speed = 1, restart = false) => {
    const source = approvedAudio[id]
    if (!source) return // Recording has not been added; never synthesize it.
    if (currentId.current === id && audioRef.current && !audioRef.current.paused && !restart) {
      stop()
      return
    }
    stop()
    const audio = new Audio(import.meta.env.BASE_URL + source)
    audioRef.current = audio
    currentId.current = id
    audio.playbackRate = speed
    audio.preservesPitch = true
    audio.onended = () => setPlaying(false)
    audio.onerror = () => {
      setPlaying(false)
      notify(t('The recording could not be loaded. Please try again.'))
    }
    try {
      await audio.play()
      if (audioRef.current === audio && !audio.paused) setPlaying(true)
    } catch {
      setPlaying(false)
      notify(t('The recording could not be played. Please try again.'))
    }
  }
  return { playing, play, stop }
}

export function Player({ item, label, speed, setSpeed, next, audio }) {
  const { t, language } = useLanguage()
  const speeds = [0.75, 0.9, 1, 1.1]
  useEffect(() => {
    audio.stop()
  }, [item.id]) // A phrase change always stops the previous recording.
  return (
    <section className="aw-player" aria-label="Audio player">
      <div className="aw-player-status">
        <span>{label}</span>
        <button
          type="button"
          className="aw-speed"
          aria-label={`Playback speed ${speed}. Change speed`}
          onClick={() => setSpeed(speeds[(speeds.indexOf(speed) + 1) % speeds.length])}
        >
          {speed === 1 ? '1.0' : speed}×
        </button>
      </div>
      <div className="aw-transport">
        <IconButton
          name="repeat"
          label="Replay this phrase"
          onClick={() => {
            audio.stop()
            audio.play(item.id, speed)
          }}
        />
        <button
          type="button"
          className="aw-play"
          aria-label={audio.playing ? 'Pause audio' : 'Play audio'}
          onClick={() => audio.play(item.id, speed)}
        >
          {audio.playing ? <span className="aw-pause" /> : <Icon name="whitePlay" />}
        </button>
        <IconButton name="next" label={t("Next phrase")} onClick={next} />
      </div>
    </section>
  )
}

export function Modal({ onClose, children, title }) {
  const { t } = useLanguage()
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      className="aw-dialog"
      ref={ref}
      aria-labelledby="aw-dialog-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <h2 id="aw-dialog-title">{title}</h2>
      {children}
      <Button variant="outline" onClick={onClose} className="aw-full">
        {t('Close')}
      </Button>
    </dialog>
  )
}
