import { useEffect, useMemo, useState } from 'react'
import { isArticoIOS, isIOSPadSidebar, subscribeIOSLayout } from '../iosCourseHost'
import LiveAppStage from './LiveAppStage'

function useIsPhoneStage() {
  const [phone, setPhone] = useState(() => {
    if (isArticoIOS) return !isIOSPadSidebar()
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
    return window.matchMedia('(max-width: 640px)').matches
  })

  useEffect(() => {
    if (isArticoIOS) {
      setPhone(!isIOSPadSidebar())
      return subscribeIOSLayout((padSidebar) => setPhone(!padSidebar))
    }
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
    const mq = window.matchMedia('(max-width: 640px)')
    const onChange = () => setPhone(mq.matches)
    onChange()
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  return phone
}

function getDemoConfig(isPhone) {
  return {
    overview: {
      initialHash: '#/home',
      readySelector: isPhone
        ? 'nav.aw-mobile-nav a[href="#/courses"]'
        : 'nav.aw-destinations a[href="#/courses"]',
      stepConfigs: [
        {
          selector: isPhone
            ? 'nav.aw-mobile-nav a[href="#/home"]'
            : 'nav.aw-destinations a[href="#/home"]',
          action: 'highlight',
          zoom: isPhone ? 1.06 : 1.12,
          duration: 3200,
        },
        {
          selector: isPhone
            ? 'nav.aw-mobile-nav a[href="#/courses"]'
            : 'nav.aw-destinations a[href="#/courses"]',
          zoom: isPhone ? 1.08 : 1.22,
          afterZoom: 1.0,
          duration: 3600,
        },
        {
          beforeHash: '#/account',
          selector: '.ap-themes label[data-swatch="ink"]',
          zoom: isPhone ? 1.1 : 1.2,
          afterZoom: 1.0,
          duration: 3700,
        },
        {
          selector: '.aw-language-option[aria-pressed="false"]',
          zoom: isPhone ? 1.12 : 1.26,
          afterZoom: 1.0,
          duration: 3600,
        },
      ],
    },
    study: {
      initialHash: '#/lesson/01/study',
      readySelector: '.ip-mode-bar .fm-trigger-btn',
      stepConfigs: [
        { selector: '.ar-spatial-pill, .ar-qa-play-btn, .ar-play', zoom: 1.22, afterZoom: 1.04, duration: 3500 },
        { selector: '.ar-note', action: 'highlight', zoom: 1.18, duration: 3400 },
        { selector: '.fm-trigger-btn', zoom: 1.26, afterZoom: 1.0, duration: 3800 },
        { selector: '.fm-exit-btn', zoom: 1.24, afterZoom: 1.0, duration: 3400 },
      ],
    },
    scenes: {
      initialHash: '#/lesson/01/study',
      readySelector: '.pia-player',
      initialScrollTarget: '.pia-player',
      stepConfigs: [
        { scrollTarget: '.pia-player', selector: '.pia-ambience-toggle', zoom: 1.24, afterZoom: 1.0, duration: 3500 },
        { scrollTarget: '.pia-player', selector: '.pia-player .ar-play', zoom: 1.2, afterZoom: 1.0, duration: 3600 },
        { scrollTarget: '.pia-player', selector: '.pia-caption-replay:not(.pia-caption-nuance-btn)', zoom: 1.22, afterZoom: 1.0, duration: 3400 },
        { scrollTarget: '.pia-player', selector: '.pia-caption-nuance-btn', zoom: 1.2, afterZoom: 1.0, duration: 3800 },
        { closeSelector: '.pia-nuance-close', selector: '.pia-caption-transcript summary', zoom: 1.18, afterZoom: 1.0, duration: 3900 },
      ],
    },
    practice: {
      initialHash: '#/lesson/01/practice',
      readySelector: '.prac-start-btn',
      stepConfigs: [
        { selector: '.prac-phrase-tile', zoom: 1.2, afterZoom: 1.0, duration: 3500 },
        { selector: '.prac-start-btn', zoom: 1.24, afterZoom: 1.0, duration: 3600 },
        { selector: '.ar-loop-btn', zoom: 1.26, afterZoom: 1.04, duration: 3600 },
        { selector: '.prac-record', action: 'highlight', zoom: 1.26, duration: 3600 },
        { selector: '.prac-rate-pill.is-comfortable', zoom: 1.24, afterZoom: 1.0, duration: 3800 },
      ],
    },
    rehearsal: {
      initialHash: '#/lesson/01/practice',
      readySelector: '.sr-header .sr-main',
      initialScrollTarget: '.sr-header',
      stepConfigs: [
        { scrollTarget: '.sr-header', selector: '.sr-header .sr-main', zoom: 1.22, afterZoom: 1.0, duration: 3500 },
        { selector: '.sr-select:not(.sr-role-select) summary', zoom: 1.24, afterZoom: 1.04, duration: 3600 },
        { closeSelector: '.sr-select[open] summary', selector: '.sr-camera', action: 'highlight', zoom: 1.28, duration: 3500 },
        { selector: '.sr-record-action', action: 'highlight', zoom: 1.28, duration: 3500 },
        { selector: '.sr-work .sr-main:not(:disabled)', zoom: 1.22, afterZoom: 1.0, duration: 3900 },
      ],
    },
    check: {
      initialHash: '#/lesson/01/practice',
      readySelector: '.prac-quiz-card',
      initialScrollTarget: '.prac-quiz-card',
      stepConfigs: [
        { scrollTarget: '.prac-quiz-card', selector: '.prac-quiz-option', zoom: 1.2, afterZoom: 1.0, duration: 3700 },
        { selector: '.prac-quiz-option-row:nth-of-type(2) .prac-quiz-option', zoom: 1.2, afterZoom: 1.0, duration: 3600 },
        { selector: '.prac-quiz-next-btn', zoom: 1.22, afterZoom: 1.0, duration: 3500 },
        { selector: '.ln-done-btn, .ip-lesson-nav a[rel="next"]', action: 'highlight', zoom: 1.18, duration: 3600 },
      ],
    },
    review: {
      initialHash: '#/lesson/146/study/04',
      readySelector: '.vsc-flippable',
      seedReview: true,
      stepConfigs: [
        { selector: '.vsc-flippable', zoom: 1.3, afterZoom: 1.14, duration: 3800 },
        { beforeHash: '#/home', selector: '.mfc-btn-primary', zoom: 1.26, afterZoom: 1.0, duration: 3800 },
        { selector: '.mfr-primary-btn', zoom: 1.22, afterZoom: 1.0, duration: 3900 },
      ],
    },
  }
}

export default function LiveGuideDemo({
  id,
  section,
  stageUi,
  activeLang,
  supportLang,
  activeTheme,
}) {
  const isPhone = useIsPhoneStage()
  const cfg = useMemo(() => getDemoConfig(isPhone)[id], [isPhone, id])
  const steps = useMemo(
    () =>
      section.steps.map((copyStep, idx) => ({
        ...copyStep,
        ...(cfg.stepConfigs[idx] ?? {}),
      })),
    [section.steps, cfg.stepConfigs],
  )

  return (
    <LiveAppStage
      title={section.title}
      initialHash={cfg.initialHash}
      readySelector={cfg.readySelector}
      initialScrollTarget={cfg.initialScrollTarget}
      seedReview={Boolean(cfg.seedReview)}
      deviceMode={isPhone ? 'phone' : 'desktop'}
      steps={steps}
      uiCopy={stageUi}
      activeLang={activeLang}
      supportLang={supportLang}
      activeTheme={activeTheme}
    />
  )
}
