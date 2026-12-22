import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { prefersReducedMotion } from '../completionFeedback'
import './live-app-stage.css'

const VIRTUAL_W = 1160
const VIRTUAL_H = 700

function buildSandboxUrl({ initialHash, lang, supportLang, theme, seedReview, epoch }) {
  const base = (import.meta.env?.BASE_URL || '/').replace(/\/?$/, '/')
  const params = new URLSearchParams()
  params.set('demo', '1')
  params.set('lang', lang || 'en')
  params.set('support', supportLang || 'ja')
  params.set('theme', theme || 'paper')
  if (seedReview) params.set('seedReview', '1')
  if (epoch > 0) params.set('r', String(epoch))
  const cleanHash = initialHash.startsWith('#') ? initialHash : `#${initialHash}`
  return `${base}?${params.toString()}${cleanHash}`
}

function queryVisibleTarget(doc, selector) {
  if (!doc || !selector) return null
  try {
    const list = doc.querySelectorAll(selector)
    for (const el of list) {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) return el
    }
  } catch {
    return null
  }
  return null
}

function waitForTarget(getDoc, selector, timeoutMs, isCancelled) {
  return new Promise((resolve) => {
    const started = performance.now()
    const check = () => {
      if (isCancelled()) {
        resolve(null)
        return
      }
      const doc = getDoc()
      const hit = queryVisibleTarget(doc, selector)
      if (hit) {
        resolve(hit)
        return
      }
      if (performance.now() - started >= timeoutMs) {
        resolve(null)
        return
      }
      requestAnimationFrame(check)
    }
    check()
  })
}

function sleep(ms, isCancelled) {
  return new Promise((resolve) => {
    const id = window.setTimeout(resolve, ms)
    if (isCancelled()) {
      window.clearTimeout(id)
      resolve()
    }
  })
}

function scrollFrameToElement(doc, el, align = 'comfortable') {
  const scroller = doc?.getElementById?.('aw-content')
  if (!scroller || !el || !scroller.contains(el)) return false
  const rect = el.getBoundingClientRect()
  const stickyClearance = doc.querySelector('.ip-mode-bar') ? 86 : 24
  if (align === 'top') {
    const minTop = 60 + stickyClearance - 8
    if (rect.top >= minTop && rect.top <= minTop + 44) return false
    const scrollerRect = scroller.getBoundingClientRect()
    const targetTop = rect.top - scrollerRect.top + scroller.scrollTop
    scroller.scrollTo({ top: Math.max(0, targetTop - stickyClearance), behavior: 'smooth' })
    return true
  }
  const safeTop = 60 + stickyClearance
  if (rect.top >= safeTop && rect.bottom <= VIRTUAL_H - 58) return false
  const scrollerRect = scroller.getBoundingClientRect()
  const targetTop = rect.top - scrollerRect.top + scroller.scrollTop
  const desiredTop = Math.max(0, targetTop - Math.max(stickyClearance + 16, scroller.clientHeight * 0.34))
  scroller.scrollTo({ top: desiredTop, behavior: 'smooth' })
  return true
}

function navigateIframeHash(win, hash) {
  if (!win || !hash) return
  if (win.location.hash !== hash) {
    win.history.replaceState(null, '', hash)
    win.dispatchEvent(new win.HashChangeEvent('hashchange'))
  }
}

/**
 * Mounts the real Artico web app inside a sandboxed `?demo=1` iframe and
 * drives genuine clicks, scrolling, spotlight highlights, curved cursor flight,
 * and camera focus directly against its live DOM.
 */
export default function LiveAppStage({
  title,
  initialHash,
  readySelector,
  initialScrollTarget,
  steps,
  uiCopy,
  activeLang,
  supportLang,
  activeTheme,
  seedReview = false,
  ariaLabel,
}) {
  const stageRef = useRef(null)
  const viewportRef = useRef(null)
  const iframeRef = useRef(null)

  const [nearView, setNearView] = useState(false)
  const [inView, setInView] = useState(false)
  const [tabVisible, setTabVisible] = useState(
    () => typeof document === 'undefined' || document.visibilityState !== 'hidden',
  )
  const [baseScale, setBaseScale] = useState(0.66)
  const [iframeReady, setIframeReady] = useState(false)
  const [sandboxEpoch, setSandboxEpoch] = useState(0)

  const [stepIndex, setStepIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [interactive, setInteractive] = useState(false)
  const [stepProgress, setStepProgress] = useState(0)
  const [routeLabel, setRouteLabel] = useState(initialHash.replace(/^#/, ''))

  const [cursor, setCursor] = useState({ x: 160, y: 120, visible: false, pressing: false })
  const [ripple, setRipple] = useState(null)
  const [spotlight, setSpotlight] = useState(null)
  const [camera, setCamera] = useState({ tx: 0, ty: 0, zoom: 1 })

  const cursorPosRef = useRef({ x: 160, y: 120 })
  const pendingFastForwardRef = useRef(0)
  const reduced = prefersReducedMotion()

  const activeStep = steps[stepIndex] ?? steps[0]
  const isRunning = playing && inView && tabVisible && iframeReady && !reduced && !interactive

  const sandboxUrl = useMemo(
    () =>
      buildSandboxUrl({
        initialHash,
        lang: activeLang,
        supportLang,
        theme: activeTheme,
        seedReview,
        epoch: sandboxEpoch,
      }),
    [initialHash, activeLang, supportLang, activeTheme, seedReview, sandboxEpoch],
  )

  // Reset stage state cleanly whenever the user's real account language or theme changes.
  useEffect(() => {
    setIframeReady(false)
    setStepIndex(0)
    setStepProgress(0)
    setInteractive(false)
    setPlaying(true)
    setSpotlight(null)
    setCamera({ tx: 0, ty: 0, zoom: 1 })
    setCursor({ x: 160, y: 120, visible: false, pressing: false })
    cursorPosRef.current = { x: 160, y: 120 }
    pendingFastForwardRef.current = 0
  }, [activeLang, supportLang, activeTheme, initialHash])

  // Pool iframes cleanly: mount when near viewport, unmount when scrolled far away (unless interactive).
  useEffect(() => {
    const el = stageRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNearView(true)
      setInView(true)
      return undefined
    }
    const nearObs = new IntersectionObserver(
      (entries) => {
        const isNear = Boolean(entries[0]?.isIntersecting)
        setNearView((prev) => {
          if (!isNear && prev) {
            setIframeReady(false)
            setSpotlight(null)
            setCamera({ tx: 0, ty: 0, zoom: 1 })
            setStepIndex(0)
            setStepProgress(0)
            pendingFastForwardRef.current = 0
          }
          return isNear
        })
      },
      { rootMargin: '420px 0px', threshold: 0.01 },
    )
    const viewObs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting)
      },
      { threshold: 0.3 },
    )
    nearObs.observe(el)
    viewObs.observe(el)
    return () => {
      nearObs.disconnect()
      viewObs.disconnect()
    }
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const onVis = () => setTabVisible(document.visibilityState !== 'hidden')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useLayoutEffect(() => {
    const vp = viewportRef.current
    if (!vp) return undefined
    const measure = () => {
      const w = vp.clientWidth
      if (w > 0) setBaseScale(w / VIRTUAL_W)
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(measure)
    ro.observe(vp)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    try {
      const win = iframeRef.current?.contentWindow
      if (win) win.__ARTICO_DEMO_MUTED__ = !interactive
    } catch {
      // ignore
    }
  }, [interactive, iframeReady])

  const focusCameraOn = useCallback(
    (vx, vy, zoom = 1) => {
      if (reduced || zoom <= 1.001) {
        setCamera({ tx: 0, ty: 0, zoom: 1 })
        return
      }
      const z = Math.max(1, Math.min(1.48, zoom))
      const displayW = VIRTUAL_W * baseScale
      const displayH = VIRTUAL_H * baseScale
      const totalScale = baseScale * z
      const rawTx = displayW * 0.5 - vx * totalScale
      const rawTy = displayH * 0.5 - vy * totalScale
      const minTx = -(z - 1) * displayW
      const minTy = -(z - 1) * displayH
      setCamera({
        tx: Math.max(minTx, Math.min(0, rawTx)),
        ty: Math.max(minTy, Math.min(0, rawTy)),
        zoom: z,
      })
    },
    [baseScale, reduced],
  )

  const syncChromeRoute = useCallback(() => {
    try {
      const win = iframeRef.current?.contentWindow
      const hash = win?.location?.hash?.replace(/^#/, '') || ''
      const titleText = win?.document?.title?.replace(/\s*·\s*artico$/i, '').trim()
      if (titleText) {
        setRouteLabel(`artico · ${titleText}`)
      } else if (hash) {
        setRouteLabel(`artico · ${hash}`)
      }
    } catch {
      // ignore
    }
  }, [])

  const handleIframeLoad = useCallback(() => {
    let cancelled = false
    const getDoc = () => {
      try {
        return iframeRef.current?.contentDocument || null
      } catch {
        return null
      }
    }
    const selector = readySelector || steps[0]?.selector || '.aw-app'
    waitForTarget(getDoc, selector, 8000, () => cancelled).then(async () => {
      if (cancelled) return
      const doc = getDoc()
      if (initialScrollTarget && doc) {
        const anchor = queryVisibleTarget(doc, initialScrollTarget)
        if (anchor && scrollFrameToElement(doc, anchor, 'top')) {
          await sleep(360, () => cancelled)
        }
      }
      if (cancelled) return
      try {
        const win = iframeRef.current?.contentWindow
        if (win) win.__ARTICO_DEMO_MUTED__ = true
      } catch {}
      syncChromeRoute()
      setIframeReady(true)
    })
    return () => {
      cancelled = true
    }
  }, [readySelector, initialScrollTarget, steps, syncChromeRoute])

  // Run real DOM choreography on the active step inside the live Artico iframe.
  useEffect(() => {
    if (!iframeReady || !inView || interactive || !activeStep) return undefined

    let cancelled = false
    let flightRaf = 0
    const isCancelled = () => cancelled

    const getWin = () => {
      try {
        return iframeRef.current?.contentWindow || null
      } catch {
        return null
      }
    }
    const getDoc = () => {
      try {
        return iframeRef.current?.contentDocument || null
      } catch {
        return null
      }
    }

    const execute = async () => {
      setSpotlight(null)

      const ffCount = pendingFastForwardRef.current
      if (ffCount > 0) {
        pendingFastForwardRef.current = 0
        for (let i = 0; i < ffCount; i += 1) {
          if (isCancelled()) return
          const prior = steps[i]
          if (!prior) continue
          const win = getWin()
          const doc = getDoc()
          if (prior.closeSelector && doc) {
            queryVisibleTarget(doc, prior.closeSelector)?.click()
            await sleep(120, isCancelled)
          }
          if (prior.beforeHash && win) {
            navigateIframeHash(win, prior.beforeHash)
            await sleep(260, isCancelled)
          }
          const priorEl = await waitForTarget(getDoc, prior.selector, 5500, isCancelled)
          if (isCancelled() || !priorEl) return
          if (prior.action !== 'highlight' && prior.action !== 'hover') {
            priorEl.click()
            await sleep(280, isCancelled)
          }
        }
      }

      if (isCancelled()) return
      const win = getWin()
      let doc = getDoc()

      if (activeStep.closeSelector && doc) {
        queryVisibleTarget(doc, activeStep.closeSelector)?.click()
        await sleep(160, isCancelled)
      }

      if (activeStep.beforeHash && win && win.location.hash !== activeStep.beforeHash) {
        navigateIframeHash(win, activeStep.beforeHash)
        await sleep(280, isCancelled)
      }

      if (isCancelled()) return
      doc = getDoc()

      if (activeStep.scrollTarget && doc) {
        const container = await waitForTarget(getDoc, activeStep.scrollTarget, 5500, isCancelled)
        if (isCancelled()) return
        if (container && scrollFrameToElement(getDoc(), container, 'top')) {
          await sleep(420, isCancelled)
        }
      }

      const targetEl = await waitForTarget(getDoc, activeStep.selector, 6500, isCancelled)
      if (isCancelled()) return
      if (!targetEl) {
        setCamera({ tx: 0, ty: 0, zoom: 1 })
        syncChromeRoute()
        return
      }

      const targetRectBefore = targetEl.getBoundingClientRect()
      if (activeStep.scrollTarget) {
        const scroller = getDoc()?.getElementById?.('aw-content')
        if (scroller && targetRectBefore.bottom > VIRTUAL_H - 32) {
          const delta = targetRectBefore.bottom - (VIRTUAL_H - 56)
          scroller.scrollTo({ top: scroller.scrollTop + delta, behavior: 'smooth' })
          await sleep(420, isCancelled)
          if (isCancelled()) return
        }
      } else if (scrollFrameToElement(getDoc(), targetEl, 'comfortable')) {
        await sleep(420, isCancelled)
        if (isCancelled()) return
      }

      const rect = targetEl.getBoundingClientRect()
      const endX = rect.left + rect.width * 0.5
      const endY = rect.top + rect.height * 0.5
      const isHighlight = activeStep.action === 'highlight' || activeStep.action === 'hover'

      if (reduced) {
        setCamera({ tx: 0, ty: 0, zoom: 1 })
        setCursor((prev) => ({ ...prev, visible: false, pressing: false }))
        if (isHighlight) {
          setSpotlight({ left: rect.left - 5, top: rect.top - 5, width: rect.width + 10, height: rect.height + 10 })
        } else {
          targetEl.click()
        }
        await sleep(160, isCancelled)
        if (!isCancelled()) syncChromeRoute()
        return
      }

      const startX = cursorPosRef.current.x
      const startY = cursorPosRef.current.y
      const dx = endX - startX
      const dy = endY - startY
      const dist = Math.hypot(dx, dy)

      const bow = Math.min(48, Math.max(14, dist * 0.11)) * (stepIndex % 2 === 0 ? -1 : 1)
      const normX = dist > 1 ? -dy / dist : 0
      const normY = dist > 1 ? dx / dist : 0
      const ctrlX = (startX + endX) * 0.5 + normX * bow
      const ctrlY = (startY + endY) * 0.5 + normY * bow

      const flightDuration = dist < 16 ? 160 : Math.min(680, Math.max(400, dist * 0.92))
      const t0 = performance.now()

      setCursor({ x: startX, y: startY, visible: true, pressing: false })
      focusCameraOn(endX, endY, activeStep.zoom ?? 1.2)

      await new Promise((resolve) => {
        const tick = (now) => {
          if (isCancelled()) {
            resolve()
            return
          }
          const raw = Math.min(1, (now - t0) / flightDuration)
          const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2
          const inv = 1 - t
          const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX
          const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY
          cursorPosRef.current = { x, y }
          setCursor({ x, y, visible: true, pressing: false })
          if (raw < 1) {
            flightRaf = requestAnimationFrame(tick)
          } else {
            resolve()
          }
        }
        flightRaf = requestAnimationFrame(tick)
      })

      if (isCancelled()) return

      if (isHighlight) {
        const fresh = targetEl.getBoundingClientRect()
        setSpotlight({
          left: fresh.left - 5,
          top: fresh.top - 5,
          width: fresh.width + 10,
          height: fresh.height + 10,
        })
        syncChromeRoute()
        return
      }

      await sleep(90, isCancelled)
      if (isCancelled()) return

      setCursor({ x: endX, y: endY, visible: true, pressing: true })
      setRipple({ x: endX, y: endY, key: `${sandboxEpoch}-${stepIndex}-${Date.now()}` })
      targetEl.click()

      await sleep(160, isCancelled)
      if (isCancelled()) return
      setCursor({ x: endX, y: endY, visible: true, pressing: false })
      syncChromeRoute()

      if (activeStep.afterZoom != null) {
        await sleep(180, isCancelled)
        if (!isCancelled()) {
          focusCameraOn(endX, endY, activeStep.afterZoom)
        }
      }

      await sleep(420, isCancelled)
      if (!isCancelled()) setRipple(null)
    }

    void execute()

    return () => {
      cancelled = true
      cancelAnimationFrame(flightRaf)
    }
  }, [
    iframeReady,
    inView,
    interactive,
    stepIndex,
    activeStep,
    steps,
    sandboxEpoch,
    reduced,
    focusCameraOn,
    syncChromeRoute,
  ])

  // Auto-advance step timer with live progress fill while visible and playing.
  useEffect(() => {
    if (!isRunning || !activeStep) return undefined
    const duration = activeStep.duration ?? 3800
    const started = performance.now()
    let raf = 0

    const tick = (now) => {
      const pct = Math.min(1, (now - started) / duration)
      setStepProgress(pct)
      if (pct >= 1) {
        const nextIdx = (stepIndex + 1) % steps.length
        setStepProgress(0)
        if (nextIdx === 0) {
          setIframeReady(false)
          setSpotlight(null)
          setCamera({ tx: 0, ty: 0, zoom: 1 })
          setCursor({ x: 160, y: 120, visible: false, pressing: false })
          cursorPosRef.current = { x: 160, y: 120 }
          pendingFastForwardRef.current = 0
          setStepIndex(0)
          setSandboxEpoch((e) => e + 1)
        } else {
          setStepIndex(nextIdx)
        }
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [isRunning, stepIndex, activeStep, steps.length])

  const resetToStep = useCallback((targetIdx, shouldPlay = true) => {
    setInteractive(false)
    setPlaying(shouldPlay)
    setStepProgress(0)
    setSpotlight(null)
    setCamera({ tx: 0, ty: 0, zoom: 1 })
    setCursor({ x: 160, y: 120, visible: false, pressing: false })
    cursorPosRef.current = { x: 160, y: 120 }
    if (targetIdx === stepIndex + 1 && iframeReady && !interactive) {
      pendingFastForwardRef.current = 0
      setStepIndex(targetIdx)
      return
    }
    pendingFastForwardRef.current = targetIdx
    setIframeReady(false)
    setStepIndex(targetIdx)
    setSandboxEpoch((e) => e + 1)
  }, [stepIndex, iframeReady, interactive])

  const handleEnterInteractive = useCallback(() => {
    setInteractive(true)
    setPlaying(false)
    setStepProgress(0)
    setSpotlight(null)
    setCamera({ tx: 0, ty: 0, zoom: 1 })
    setCursor((prev) => ({ ...prev, visible: false, pressing: false }))
    try {
      const win = iframeRef.current?.contentWindow
      if (win) win.__ARTICO_DEMO_MUTED__ = false
    } catch {}
  }, [])

  const handleTogglePlay = useCallback(() => {
    if (interactive) {
      resetToStep(0, true)
      return
    }
    setPlaying((p) => !p)
  }, [interactive, resetToStep])

  const totalScale = baseScale * camera.zoom
  const invCursorScale = totalScale > 0 ? 1 / totalScale : 1
  const shouldMountIframe = nearView || interactive

  return (
    <figure ref={stageRef} className="la-stage" aria-label={ariaLabel || title}>
      <div className="la-chrome">
        <span className="la-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="la-route-pill">{routeLabel}</span>
        {interactive ? (
          <button type="button" className="la-chrome-btn is-accent" onClick={() => resetToStep(0, true)}>
            {uiCopy.resumeDemo}
          </button>
        ) : (
          <button type="button" className="la-chrome-btn" onClick={handleEnterInteractive}>
            {uiCopy.tryHint}
          </button>
        )}
      </div>

      <div ref={viewportRef} className={`la-viewport${interactive ? ' is-interactive' : ''}`}>
        <div
          className={`la-camera${interactive ? ' is-native' : ''}`}
          style={
            interactive
              ? undefined
              : {
                  width: `${VIRTUAL_W}px`,
                  height: `${VIRTUAL_H}px`,
                  transform: `translate3d(${camera.tx.toFixed(1)}px, ${camera.ty.toFixed(1)}px, 0) scale(${totalScale.toFixed(4)})`,
                }
          }
        >
          {shouldMountIframe && (
            <iframe
              key={sandboxUrl}
              ref={iframeRef}
              src={sandboxUrl}
              title={title}
              width={interactive ? undefined : VIRTUAL_W}
              height={interactive ? undefined : VIRTUAL_H}
              className={`la-iframe${iframeReady ? ' is-ready' : ''}${interactive ? ' is-native' : ''}`}
              onLoad={handleIframeLoad}
            />
          )}

          {!iframeReady && (
            <div className="la-loading" aria-hidden="true">
              <div className="la-skeleton-bar" />
              <div className="la-skeleton-card" />
            </div>
          )}

          {!interactive && (
            <button
              type="button"
              className="la-shield"
              aria-label={uiCopy.tryHint}
              onClick={handleEnterInteractive}
            />
          )}

          {spotlight && !interactive && (
            <span
              className="la-spotlight"
              aria-hidden="true"
              style={{
                left: `${spotlight.left}px`,
                top: `${spotlight.top}px`,
                width: `${spotlight.width}px`,
                height: `${spotlight.height}px`,
              }}
            />
          )}

          {ripple && !interactive && (
            <span
              key={ripple.key}
              className="la-click-ring"
              aria-hidden="true"
              style={{
                left: `${ripple.x}px`,
                top: `${ripple.y}px`,
                transform: `scale(${invCursorScale.toFixed(3)})`,
              }}
            />
          )}

          {cursor.visible && !reduced && !interactive && (
            <span
              className={`la-cursor${cursor.pressing ? ' is-pressing' : ''}`}
              aria-hidden="true"
              style={{
                transform: `translate3d(${cursor.x.toFixed(1)}px, ${cursor.y.toFixed(1)}px, 0) scale(${invCursorScale.toFixed(3)})`,
              }}
            >
              <svg width="26" height="28" viewBox="0 0 24 26" fill="none">
                <path
                  d="M4.2 2.4L19.8 14.1C20.6 14.7 20.2 16 19.2 16.1L12.7 16.7L9.3 22.4C8.8 23.3 7.5 23 7.4 22L4.2 2.4Z"
                  fill="#18202c"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
        </div>
      </div>

      <figcaption className="la-dock">
        <div className="la-caption-row">
          <span className="la-step-counter" aria-hidden="true">
            {stepIndex + 1} / {steps.length}
          </span>
          <p className="la-caption" aria-live="polite">
            {interactive ? uiCopy.interactiveCaption : activeStep?.caption}
          </p>
        </div>

        <div className="la-controls">
          <div className="la-steps" role="tablist" aria-label={uiCopy.stepsLabel}>
            {steps.map((step, idx) => {
              const active = idx === stepIndex && !interactive
              const done = idx < stepIndex && !interactive
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={step.shortLabel || `${idx + 1}. ${step.caption}`}
                  className={`la-step-btn${active ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                  onClick={() => resetToStep(idx, true)}
                >
                  <span className="la-step-track" aria-hidden="true">
                    <span
                      className="la-step-fill"
                      style={{
                        transform: `scaleX(${active ? (isRunning ? stepProgress : 1) : done ? 1 : 0})`,
                      }}
                    />
                  </span>
                  <span className="la-step-label">{step.shortLabel}</span>
                </button>
              )
            })}
          </div>

          <div className="la-transport">
            <button
              type="button"
              className="la-icon-btn"
              onClick={handleTogglePlay}
              aria-label={isRunning ? uiCopy.pause : uiCopy.play}
              title={isRunning ? uiCopy.pause : uiCopy.play}
            >
              {isRunning ? (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <rect x="3.5" y="3" width="3.2" height="10" rx="1" />
                  <rect x="9.3" y="3" width="3.2" height="10" rx="1" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M4.5 3.2L12.8 8L4.5 12.8V3.2Z" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className="la-icon-btn"
              onClick={() => resetToStep(0, true)}
              aria-label={uiCopy.replay}
              title={uiCopy.replay}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.2 8a4.8 4.8 0 1 0 1.4-3.4" />
                <path d="M3.2 3.2v2.9h2.9" />
              </svg>
            </button>
          </div>
        </div>
      </figcaption>
    </figure>
  )
}
