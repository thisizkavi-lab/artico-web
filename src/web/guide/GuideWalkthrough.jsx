import { useEffect, useState } from 'react'
import { useLanguage } from '../Language'
import Glyph from '../Glyph'
import { GUIDE_SECTIONS, getGuideCopy } from './guideCopy'
import LiveGuideDemo from './LiveGuideDemos'

export const GUIDE_SECTION_LINKS = {
  overview: '#/courses',
  study: '#/lesson/01/study',
  scenes: '#/lesson/01/study',
  practice: '#/lesson/01/practice',
  rehearsal: '#/lesson/01/practice',
  check: '#/lesson/01/practice',
  review: '#/lesson/146/study/04',
}

export function useActiveAppTheme() {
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

/**
 * Embedded 7-part real-app visual walkthrough used inside Orientation Beat 05
 * ("How artico works"). Adapts automatically to the learner's account language
 * and active study theme.
 */
export default function GuideWalkthrough({ initialSection }) {
  const { activeLanguage, supportLanguage } = useLanguage()
  const activeTheme = useActiveAppTheme()
  const copy = getGuideCopy(activeLanguage)
  const isNestedSandbox =
    typeof window !== 'undefined' && Boolean(window.__ARTICO_DEMO_SANDBOX__)

  const [activeId, setActiveId] = useState(
    initialSection && GUIDE_SECTIONS.includes(initialSection) ? initialSection : 'overview',
  )

  useEffect(() => {
    if (!initialSection || !GUIDE_SECTIONS.includes(initialSection)) return
    const el = document.getElementById(`og-guide-${initialSection}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveId(initialSection)
    }
  }, [initialSection])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined
    const root = document.getElementById('aw-content') || null
    const targets = GUIDE_SECTIONS.map((id) => document.getElementById(`og-guide-${id}`)).filter(Boolean)
    if (!targets.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) {
          setActiveId(visible[0].target.id.replace(/^og-guide-/, ''))
        }
      },
      { root, rootMargin: '-12% 0px -58% 0px', threshold: 0.05 },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  function jumpTo(id) {
    setActiveId(id)
    const el = document.getElementById(`og-guide-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="og-guide">
      <div className="og-guide-rail-scope">
        <nav className="og-guide-nav" aria-label={copy.tocLabel}>
          <div className="og-guide-pills">
            {GUIDE_SECTIONS.map((id, idx) => {
              const sec = copy.sections[id]
              const isCurrent = activeId === id
              return (
                <button
                  key={id}
                  type="button"
                  className={`og-guide-pill${isCurrent ? ' is-current' : ''}`}
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={() => jumpTo(id)}
                >
                  <span className="og-guide-pill-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{sec.nav}</span>
                </button>
              )
            })}
          </div>
        </nav>

        <div className="og-guide-steps">
          {GUIDE_SECTIONS.map((id, idx) => {
            const sec = copy.sections[id]
            return (
              <div key={id} id={`og-guide-${id}`} className="og-guide-step">
                <div className="og-guide-step-head">
                  <span className="og-guide-step-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3>{sec.title}</h3>
                </div>
                <p className="og-guide-step-body">{sec.body}</p>

                {!isNestedSandbox && (
                  <LiveGuideDemo
                    id={id}
                    section={sec}
                    stageUi={copy.stageUi}
                    activeLang={activeLanguage}
                    supportLang={supportLanguage}
                    activeTheme={activeTheme}
                  />
                )}

                <div className="og-guide-step-foot">
                  <a className="og-guide-try-link" href={GUIDE_SECTION_LINKS[id]}>
                    <span>{sec.cta}</span>
                    <Glyph name="chevronRight" size={15} />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <p className="og-guide-app-note">{copy.appNote}</p>
    </div>
  )
}
