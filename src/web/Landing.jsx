import { useEffect, useRef, useState } from 'react'
import Glyph from './Glyph'
import { useLanguage } from './Language'
import { languages } from './locale'
import { landingPageCopy } from './landingCopy'
import LandingScene from './LandingScene'
import PathArtwork from './PathArtwork'
import './landing.css'

const paths = ['foundation', 'social', 'application']
// Use the original lesson 1 clips directly so playback starts on the user's tap.
// The recording test checks these paths against the course audio index.
const greeting = [
  ["Hey, how's it going?", 'e2/e2df728bb3205bddb906fe67-ffa603e8c596.mp3'],
  ['Good, thanks!', 'a9/a9a42905800c50df94ca0e16-5270f0f2ac07.mp3'],
]

function Conversation({ copy }) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(-1)
  const [failed, setFailed] = useState(false)

  useEffect(() => () => {
    audio.current?.pause()
    audio.current = null
  }, [])

  function play(index) {
    audio.current?.pause()
    audio.current = null
    setFailed(false)
    if (playing === index) {
      setPlaying(-1)
      return
    }
    const clip = new Audio(import.meta.env.BASE_URL + 'audio/artico-course/v1/clips/' + greeting[index][1])
    audio.current = clip
    setPlaying(index)
    clip.onended = () => {
      if (audio.current === clip) setPlaying(-1)
    }
    clip.play().catch(() => {
      if (audio.current !== clip) return
      setPlaying(-1)
      setFailed(true)
    })
  }

  return (
    <figure className="al-sample" aria-label={copy.sample}>
      <div className="al-scene" data-speaker={playing}>
        <LandingScene />
        {greeting.map(([line], i) => (
          <button type="button" className="al-voice" key={line}
            aria-label={(playing === i ? copy.stop : copy.listen) + ' · ' + line}
            onClick={() => play(i)}>
            <span lang="en">{line}</span>
            <Glyph name={playing === i ? 'pause' : 'speaker'} size={21} />
          </button>
        ))}
      </div>
      <figcaption>
        {failed && <p role="status">{copy.unavailable}</p>}
        <a href="#/lesson/01/study">{copy.lessonLink} <Glyph name="arrow" size={18} /></a>
      </figcaption>
    </figure>
  )
}

function LanguageMenu({ language, copy }) {
  const { setLanguage } = useLanguage()
  const [open, setOpen] = useState(false)
  const picker = useRef(null)
  const trigger = useRef(null)
  useEffect(() => {
    if (!open) return
    const outside = event => {
      if (!picker.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])
  return (
    <div className="al-language" ref={picker}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          setOpen(false)
          trigger.current.focus()
        }
      }}>
      <button type="button" ref={trigger} className="al-language-trigger" aria-label={copy.selectLanguage}
        aria-expanded={open} aria-controls="al-languages" onClick={() => setOpen(!open)}>
        <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65">
          <circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.2" ry="9"/><path d="M3 12h18"/>
        </svg>
        {languages.find(item => language === item.id).label}
        <Glyph name="chevron" size={17} />
      </button>
      <div id="al-languages" className="al-language-popover" hidden={!open} role="group" aria-label={copy.selectLanguage}>
        {languages.map(item => (
          <button key={item.id} type="button" lang={item.id} aria-pressed={language === item.id}
            onClick={() => { setLanguage(item.id); setOpen(false); trigger.current.focus() }}>
            {item.label}{language === item.id && <Glyph name="check" size={18} />}
          </button>
        ))}
      </div>
    </div>
  )
}

function Feedback({ copy }) {
  const dialog = useRef(null)
  const input = useRef(null)
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  async function share() {
    if (!text.trim()) return
    const body = 'Artico\n\n' + text.trim()
    if (navigator.share) {
      try {
        await navigator.share({ title: copy.feedbackTitle, text: body })
        setStatus('feedbackShared')
        return
      } catch (error) {
        if (error?.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(body)
      setStatus('feedbackCopied')
    } catch {
      setStatus('feedbackCopyFailed')
      input.current?.select()
    }
  }
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => {
        setStatus('')
        dialog.current.showModal()
        input.current.focus()
      }}>{copy.footerFeedback}</button>
      <dialog ref={dialog} aria-labelledby="al-feedback-title" className="al-feedback"
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <section>
          <header>
            <h2 id="al-feedback-title">{copy.feedbackTitle}</h2>
            <button type="button" aria-label={copy.close} onClick={() => dialog.current.close()}>×</button>
          </header>
          <label htmlFor="al-message">{copy.feedbackPrompt}</label>
          <textarea ref={input} id="al-message" rows={5} value={text}
            onChange={event => { setText(event.target.value); setStatus('') }} />
          <p>{copy.feedbackNote}</p>
          <button className="al-cta" type="button" disabled={!text.trim()} onClick={share}>{copy.feedbackShare}</button>
          {status && <p role="status">{copy[status]}</p>}
        </section>
      </dialog>
    </>
  )
}

function reducedMotion() {
  try {
    return JSON.parse(window.localStorage.getItem('artico.preferences.v1'))?.reduceMotion === true
  } catch {
    return false
  }
}

export default function Landing() {
  const { activeLanguage: language } = useLanguage()
  const copy = landingPageCopy[language]
  const [reduce] = useState(reducedMotion)
  useEffect(() => {
    document.title = copy.pageTitle
  }, [copy.pageTitle])

  function move(id) {
    const target = document.getElementById(id)
    const instant = reduce || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: instant ? 'instant' : 'smooth', block: 'start' })
  }

  return (
    <div className="aw-landing" lang={language} data-language={language} data-motion={reduce ? 'reduced' : 'system'}>
      <a className="al-skip" href="#al-content" onClick={e => { e.preventDefault(); move('al-content') }}>{copy.skip}</a>
      <header className="al-masthead" id="al-top" tabIndex={-1}>
        <div className="al-container">
          <a className="al-header-logo artico-wordmark" href="#/landing" aria-label={copy.backToLanding} onClick={() => move('al-content')}>
            artico<span className="artico-wordmark-dot" aria-hidden="true">.</span>
          </a>
          <nav aria-label={copy.navigation}>
            <button type="button" onClick={() => move('al-why')}>{copy.whyLink}</button>
            <button type="button" onClick={() => move('al-journey')}>{copy.journeyLink}</button>
          </nav>
          <LanguageMenu language={language} copy={copy} />
          <a className="al-cta" href="#/home">{copy.start}</a>
        </div>
      </header>
      <main id="al-content" tabIndex={-1}>
        <section className="al-hero al-container">
          <div className="al-hero-copy">
            <h1><span>{copy.heroTitle[0]}</span> <span>{copy.heroTitle[1]}</span></h1>
            <p>{copy.heroDescription}</p>
            <div className="al-actions">
              <a className="al-cta" href="#/home">{copy.start}<Glyph name="arrow" size={22} /></a>
              <button type="button" onClick={() => move('al-journey')}>{copy.journeyLink}<Glyph name="chevron" size={17} /></button>
            </div>
          </div>
          <Conversation copy={copy} />
        </section>

        <section className="al-why" id="al-why" tabIndex={-1} aria-labelledby="al-why-title">
          <div className="al-container">
            <header>
              <h2 id="al-why-title">{copy.whyTitle.map(line => <span key={line}>{line}</span>)}</h2>
              <div className="al-booklet">
                <Glyph name="book" size={21} /><strong>{copy.booklet}</strong>
                {['en','ja'].map(id => (
                  <a key={id} href={import.meta.env.BASE_URL + 'booklets/why-we-built-artico-' + id + '.pdf'}
                    target="_blank" rel="noopener noreferrer" lang={id}>{id === 'en' ? 'English' : '日本語'} ↗</a>
                ))}
              </div>
            </header>
            <ol>
              {copy.principles.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}
            </ol>
          </div>
        </section>
        <section className="al-path al-container" id="al-journey" tabIndex={-1} aria-labelledby="al-path-title">
          <h2 id="al-path-title">{copy.journeyTitle}</h2>
          <div className="al-stages">
            {copy.stages.map(([title, detail], i) => (
              <a key={paths[i]} className={'al-stage al-' + paths[i]} href={'#/courses?' + paths[i]}>
                <PathArtwork name={paths[i]} />
                <span><Glyph name="arrow" size={22} /></span>
                <div><h3>{title}</h3><p>{detail}</p></div>
              </a>
            ))}
          </div>
          <p>{copy.unsure} <a href="#/foundation/orientation/study">{copy.orientation} →</a></p>
        </section>
        <section className="al-final">
          <div className="al-container">
            <h2>{copy.closing}</h2>
            <a className="al-cta" href="#/home">{copy.start}<Glyph name="arrow" size={22} /></a>
            <p>{copy.saving}</p>
          </div>
        </section>
      </main>
      <footer className="al-footer al-container">
        <a className="al-footer-logo artico-wordmark" href="#/landing" onClick={() => move('al-content')}
          aria-label={copy.backToLanding}>artico<span className="artico-wordmark-dot" aria-hidden="true">.</span></a>
        <nav aria-label={copy.footerNavigation}>
          <button type="button" onClick={() => move('al-why')}>{copy.whyLink}</button>
          <a href="#/foundation/how-it-works/study">{copy.footerHowTo}</a>
          <Feedback copy={copy} />
        </nav>
        <small>© {new Date().getFullYear()} Artico</small>
      </footer>
    </div>
  )
}
