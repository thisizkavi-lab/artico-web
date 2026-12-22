import { useEffect, useState } from 'react'
import { useLanguage } from '../Language'
import Glyph from '../Glyph'
import { GUIDE_SECTIONS, getGuideCopy } from './guideCopy'
import LiveGuideDemo from './LiveGuideDemos'
import './visual-guide.css'

const SECTION_LINKS = {
  overview: '#/courses',
  study: '#/lesson/01/study',
  scenes: '#/lesson/01/study',
  practice: '#/lesson/01/practice',
  rehearsal: '#/lesson/01/practice',
  check: '#/lesson/01/practice',
  review: '#/lesson/146/study/04',
}

function useActiveAppTheme() {
  const readTheme = () => {
    if (typeof document === 'undefined') return 'paper'
    return document.querySelector('.aw-app')?.getAttribute('data-theme') || 'paper'
  }
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    const appEl = document.querySelector('.aw-app')
    if (!appEl || typeof MutationObserver === 'undefined') return undefined
    setTheme(readTheme())
    const obs = new MutationObserver(() => {
      setTheme(readTheme())
    })
    obs.observe(appEl, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])

  return theme
}

export default function VisualGuide({ route }) {
  const { activeLanguage, supportLanguage } = useLanguage()
  const activeTheme = useActiveAppTheme()
  const copy = getGuideCopy(activeLanguage)
  const [activeId, setActiveId] = useState(
    route?.section && GUIDE_SECTIONS.includes(route.section) ? route.section : 'overview',
  )

  useEffect(() => {
    if (!route?.section || !GUIDE_SECTIONS.includes(route.section)) return
    const el = document.getElementById(`guide-${route.section}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveId(route.section)
    }
  }, [route?.section])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined
    const root = document.getElementById('aw-content') || null
    const targets = GUIDE_SECTIONS.map((id) => document.getElementById(`guide-${id}`)).filter(Boolean)
    if (!targets.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) {
          setActiveId(visible[0].target.id.replace(/^guide-/, ''))
        }
      },
      { root, rootMargin: '-12% 0px -58% 0px', threshold: 0.05 },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  function jumpToSection(id) {
    setActiveId(id)
    const el = document.getElementById(`guide-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="vg-page" lang={activeLanguage}>
      <header className="vg-hero">
        <h1>{copy.title}</h1>
        <p className="vg-subtitle">{copy.subtitle}</p>
      </header>

      <div className="vg-layout">
        <nav className="vg-toc" aria-label={copy.tocLabel}>
          <ul>
            {GUIDE_SECTIONS.map((id, idx) => {
              const sec = copy.sections[id]
              const isCurrent = activeId === id
              return (
                <li key={id}>
                  <button
                    type="button"
                    className={`vg-toc-link${isCurrent ? ' is-current' : ''}`}
                    aria-current={isCurrent ? 'location' : undefined}
                    onClick={() => jumpToSection(id)}
                  >
                    <span className="vg-toc-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{sec.nav}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="vg-content">
          {GUIDE_SECTIONS.map((id, idx) => {
            const sec = copy.sections[id]
            return (
              <section key={id} id={`guide-${id}`} className="vg-section">
                <div className="vg-section-head">
                  <span className="vg-section-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2>{sec.title}</h2>
                </div>
                <p className="vg-section-body">{sec.body}</p>

                <LiveGuideDemo
                  id={id}
                  section={sec}
                  stageUi={copy.stageUi}
                  activeLang={activeLanguage}
                  supportLang={supportLanguage}
                  activeTheme={activeTheme}
                />

                <div className="vg-section-foot">
                  <a className="vg-try-link" href={SECTION_LINKS[id]}>
                    <span>{sec.cta}</span>
                    <Glyph name="chevronRight" size={16} />
                  </a>
                </div>
              </section>
            )
          })}

          <p className="vg-app-note">{copy.appNote}</p>
        </div>
      </div>
    </div>
  )
}
