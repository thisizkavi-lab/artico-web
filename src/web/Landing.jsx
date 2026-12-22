import { useEffect, useRef, useState } from 'react'
import Glyph from './Glyph'
import { useLanguage } from './Language'
import { languages } from './locale'
import { landingPageCopy } from './landingCopy'
import { useAccount } from './account/AccountContext'
import Film from './landing/Film'
import './landing.css'

const paths = ['foundation', 'social', 'application']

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
    const body = 'artico\n\n' + text.trim()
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

function Wordmark() {
  return <>artico<span className="artico-wordmark-dot" aria-hidden="true">.</span></>
}

function Flight() {
  return <svg className="al-flight" aria-hidden="true" viewBox="0 0 240 70" fill="none">
    <path d="M3 55C42 61 113 55 110 29C108 8 63 36 98 50Q138 65 187 24" stroke="#768482"
      strokeWidth="1.5" strokeDasharray="3 6" strokeLinecap="round"/>
    <path fill="#243d3a" d="M177 45Q194 26 185 1Q197 6 201 24Q218 12 239 18Q220 20 204 33L188 38L176 52L178 42L166 46Z"/>
    <path fill="#df562d" d="M197 27Q204 24 210 29L204 34L191 37Z"/>
  </svg>
}

export default function Landing() {
  const { activeLanguage: language } = useLanguage()
  const { enabled, user, openSignInModal } = useAccount()
  const copy = landingPageCopy[language]
  const [reduce] = useState(reducedMotion)
  const [prefersStill, setPrefersStill] = useState(() =>
    globalThis.window?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
  const paused = reduce || prefersStill

  function handleStartClick(event) {
    if (enabled && !user) {
      event.preventDefault()
      openSignInModal('#/home', { showTour: true })
    }
  }

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    function change() {
      setPrefersStill(query.matches)
    }
    query.addEventListener('change', change)
    return () => query.removeEventListener('change', change)
  }, [])
  useEffect(() => {
    document.title = copy.pageTitle
  }, [copy.pageTitle])

  function moveToTop(event) {
    event.preventDefault()
    const target = document.getElementById('al-content')
    target.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: paused ? 'instant' : 'smooth' })
  }

  return (
    <div className="aw-landing" lang={language} data-language={language} data-motion={paused ? 'reduced' : 'system'}>
      <a className="al-skip" href="#al-content" onClick={moveToTop}>{copy.skip}</a>
      <header className="al-masthead" id="al-top">
        <div className="al-container">
          <a className="al-header-logo artico-wordmark" href="#/landing" aria-label={copy.backToLanding} onClick={moveToTop}>
            <Wordmark/>
          </a>
          <LanguageMenu language={language} copy={copy} />
          <a className="al-cta" href="#/home" onClick={handleStartClick}>{copy.start}</a>
        </div>
      </header>
      <main id="al-content" tabIndex={-1}>
        <section className="al-hero al-container">
          <div className="al-hero-copy">
            <h1><span>{copy.heroTitle[0]}</span> <span>{copy.heroTitle[1]}</span></h1>
            <p>{copy.heroDescription}</p>
            <a className="al-cta" href="#/home" onClick={handleStartClick}>{copy.start}<Glyph name="arrow" size={22}/></a>
          </div>
          <Film name="journey" label={copy.story} paused={paused}/>
        </section>
        <section className="al-why al-container" id="al-why" aria-labelledby="al-why-title">
          <div>
            <h2 id="al-why-title">{copy.whyTitle.map(line => <span key={line}>{line}</span>)}</h2>
            <p>{copy.practice}</p>
          </div>
          <Film name="study" paused={paused}/>
        </section>
        <section className="al-path al-container" id="al-journey" aria-labelledby="al-path-title">
          <h2 id="al-path-title">{copy.journeyTitle}</h2>
          <div className="al-stages">
            {copy.stages.map(([title, detail], i) => (
              <a key={paths[i]} className={'al-stage al-' + paths[i]} href={'#/courses?' + paths[i]}>
                <Film name={paths[i]} paused={paused}/>
                <div className="al-card-label">
                  <h3>{title}</h3>
                  <Glyph name="arrow" size={22}/>
                </div>
                <p>{detail}</p>
              </a>
            ))}
          </div>
        </section>
        <section className="al-final al-container">
          <Flight/>
          <h2>{copy.closing}</h2>
          <a className="al-cta" href="#/home" onClick={handleStartClick}>{copy.start}<Glyph name="arrow" size={22}/></a>
        </section>
      </main>
      <footer className="al-footer al-container">
        <a className="al-footer-logo artico-wordmark" href="#/landing" onClick={moveToTop}
          aria-label={copy.backToLanding}><Wordmark/></a>
        <small>© {new Date().getFullYear()} artico</small>
        <nav aria-label={copy.footerNavigation}>
          <a href="#/foundation/how-it-works/study">{copy.footerHowTo}</a>
          <a href="#/privacy">{language === 'ja' ? 'プライバシー' : 'Privacy'}</a>
          <a href="#/terms">{language === 'ja' ? '利用規約' : 'Terms'}</a>
          <Feedback copy={copy} />
        </nav>
        <a className="al-to-top" href="#al-top" onClick={moveToTop} aria-label={copy.backToLanding}>
          <Glyph name="arrow" size={20}/>
        </a>
      </footer>
    </div>
  )
}
