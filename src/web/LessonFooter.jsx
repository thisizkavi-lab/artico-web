import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './Language'
import { foundationSteps } from './content'
import { parseRoute } from './learning'
import { getLessonNavigation } from './pathway'
import { socialChapterTitle } from './social-fluency/navigationLabels'
import { isArticoIOS, triggerIOSHaptic } from './iosCourseHost'
import { playCompletionChime, prefersReducedMotion } from './completionFeedback'
import Glyph from './Glyph'
import './lesson-navigation.css'

const SPARK_OFFSETS = [
  ['-22px', '-24px', '#22a56b', '0ms'],
  ['22px', '-24px', '#3b6de0', '35ms'],
  ['-32px', '-4px', '#eab308', '55ms'],
  ['32px', '-4px', '#f27252', '70ms'],
  ['-18px', '22px', '#3b6de0', '85ms'],
  ['18px', '22px', '#22a56b', '100ms'],
]

export default function LessonFooter({ route, practice, practicePath, completion, hidePracticeCta = false, hidePrevious = false }) {
  const { t, language, activeLanguage } = useLanguage()
  const navigation = getLessonNavigation(route, { continueToSocial: isArticoIOS })
  const [celebrating, setCelebrating] = useState(false)
  const redirectTimer = useRef(null)

  useEffect(() => () => {
    if (redirectTimer.current) clearTimeout(redirectTimer.current)
  }, [])

  if (!navigation) return null

  function destinationTitle(path) {
    const destination = parseRoute(`#${path}`)
    if (destination.page === 'lesson') {
      const title = socialChapterTitle(destination.id, activeLanguage)
      return `${t('Chapter {id}', { id: destination.id })} · ${title}`
    }
    if (destination.page === 'foundation') {
      const lesson = foundationSteps.find((step) => step.id === destination.id)
      return language === 'ja' ? lesson.ja : t(lesson.en)
    }
    if (destination.path === '/courses?social') return t('Social Fluency')
    return t(destination.page === 'progress' ? 'Your progress' : 'Orientation')
  }

  function handleMarkDone() {
    if (!completion || celebrating) return
    triggerIOSHaptic('medium')
    if (completion.replaceNext) {
      if (prefersReducedMotion()) {
        completion.onComplete?.()
        return
      }
      setCelebrating(true)
      redirectTimer.current = window.setTimeout(() => {
        setCelebrating(false)
        completion.onComplete?.()
      }, 420)
      return
    }
    playCompletionChime(completion.tier)
    setCelebrating(true)
    completion.onComplete?.()
    if (completion.redirectTo && typeof window !== 'undefined') {
      const delayMs = prefersReducedMotion() ? 180 : 920
      redirectTimer.current = window.setTimeout(() => {
        window.location.hash = completion.redirectTo
      }, delayMs)
    }
  }

  return (
    <footer className="ln-footer">
      {!practice && !hidePracticeCta && (
        <div className="ip-study-end">
          <div>
            <h2>{t('Give it a try.')}</h2>
            <p>{t('Practice what you learned in this lesson.')}</p>
          </div>
          <a className="ip-primary" href={`#${practicePath ?? navigation.practice}`}>
            {t('Go to Practice')} <Glyph name="arrow" />
          </a>
        </div>
      )}
      <nav className="ln-navigation" aria-label={t('Lesson navigation')}>
        {['previous', 'next'].map((direction) => {
          if (direction === 'previous' && hidePrevious) return null
          const path = navigation[direction]
          const useCompletionButton =
            direction === 'next' &&
            Boolean(completion) &&
            (!path || completion.isBoundary || (completion.replaceNext && !completion.done))
          if (!path || useCompletionButton) {
            if (!completion || direction !== 'next') return null
            const showLegacyCompletedRow = completion.done && !celebrating && !completion.replaceNext
            return (
              <div key="complete" className="ln-completion">
                {showLegacyCompletedRow ? (
                  <div className="ln-completion-finished">
                    <span className="ln-done-status" role="status">
                      <span className="ln-done-check is-static" aria-hidden="true">
                        <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
                          <path d="M4.5 10.5L8.2 14.2L15.6 6.4" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span>{completion.completedLabel}</span>
                    </span>
                    <a className="ln-learn-link" href="#/courses">
                      <span>{completion.backToLearnLabel}</span>
                      <Glyph name="arrow" size={16} />
                    </a>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={`ln-done-btn${celebrating ? ' is-celebrating' : ''}`}
                    onClick={handleMarkDone}
                    disabled={celebrating}
                    aria-live="polite"
                  >
                    <span className="ln-done-badge" aria-hidden="true">
                      {celebrating && <span className="ln-done-ring" />}
                      {celebrating && (
                        <span className="ln-done-sparks">
                          {SPARK_OFFSETS.map(([tx, ty, color, delay], idx) => (
                            <span
                              key={idx}
                              className="ln-done-spark"
                              style={{ '--tx': tx, '--ty': ty, '--spark-color': color, '--spark-delay': delay }}
                            />
                          ))}
                        </span>
                      )}
                      <svg className="ln-done-check" viewBox="0 0 24 24" width="20" height="20" fill="none">
                        <circle
                          className="ln-done-seal-ring"
                          cx="12"
                          cy="12"
                          r="8.8"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                        <path
                          className="ln-done-check-path"
                          d="M8.4 12.4 L10.9 14.8 L15.8 9.6"
                          stroke="currentColor"
                          strokeWidth="2.05"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="ln-done-text">
                      {completion.label}
                    </span>
                  </button>
                )}
              </div>
            )
          }
          const title = destinationTitle(path)
          const back = direction === 'previous'
          const label = back
            ? path.startsWith('/courses') ? 'Back to course' : 'Previous'
            : completion?.done ? `${completion.completedLabel} · Next` : 'Next'
          return (
            <a key={direction} href={`#${path}`} rel={back ? 'prev' : 'next'}
              aria-label={t(back ? 'Previous: {title}' : 'Next: {title}', { title })}>
              {back && <Glyph name="back" size={18} />}
              <span><span>{t(label)}</span><strong>{title}</strong></span>
              {!back && <Glyph name="arrow" size={18} />}
            </a>
          )
        })}
      </nav>
    </footer>
  )
}
