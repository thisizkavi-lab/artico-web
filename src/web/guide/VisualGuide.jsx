import { useEffect, useState } from 'react'
import { useLanguage } from '../Language'
import Glyph from '../Glyph'
import { GUIDE_SECTIONS, getGuideCopy } from './guideCopy'
import { GUIDE_SECTION_LINKS as SECTION_LINKS, useActiveAppTheme } from './GuideWalkthrough'
import LiveGuideDemo from './LiveGuideDemos'
import './visual-guide.css'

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
