/**
 * Lazy-loaded Three.js Speaking Studio viewport.
 * Dynamically imports room.js only on entry, pauses rendering when hidden,
 * respects prefers-reduced-motion, guards against detached canvases,
 * and shows a calm synchronized fallback if WebGL is unavailable.
 */
import React, { useEffect, useRef, useState } from 'react'

export function SpeakingStudio3D({ person = 'luke', solo = false, state }) {
  const canvasRef = useRef(null)
  const stateRef = useRef(state)
  stateRef.current = state
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    if (typeof window === 'undefined' || !canvasRef.current) return undefined
    let room = null
    let rafId = null
    let disposed = false
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false
    const startedAt = performance.now()
    let lastDrawAt = -1
    let lastState = null
    let lastWidth = 0

    import('./room.js')
      .then(({ createSpeakingRoom }) => {
        if (disposed || !canvasRef.current) return null
        return createSpeakingRoom(canvasRef.current, person, solo)
      })
      .then((instance) => {
        if (!instance) return
        if (disposed || !canvasRef.current) {
          instance.dispose()
          return
        }
        room = instance

        const loop = (now) => {
          if (disposed || !canvasRef.current) return
          if (!document.hidden) {
            const cur = stateRef.current
            const cw = canvasRef.current.clientWidth
            if (
              (cur !== lastState || cur.active || lastWidth !== cw) &&
              (now - lastDrawAt >= 31 || !lastState)
            ) {
              room.draw({
                ...cur,
                t: reduced && !cur.active ? 0 : (now - startedAt) * 0.001,
                reduced,
                solo,
              })
              lastDrawAt = now
              lastState = cur
              lastWidth = cw
            }
          }
          rafId = requestAnimationFrame(loop)
        }

        loop(performance.now())
        setStatus('ready')
      })
      .catch((err) => {
        console.error('[SpeakingStudio3D]', err)
        if (!disposed) setStatus('error')
      })

    return () => {
      disposed = true
      if (rafId !== null) cancelAnimationFrame(rafId)
      room?.dispose()
    }
  }, [person, solo])

  return (
    <div className="film" data-state={status}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={
          solo
            ? 'The examiner facing you'
            : 'Examiner and candidate seated across a table in the speaking room'
        }
      />
      {status !== 'ready' && (
        <div role="status">
          {status === 'loading'
            ? 'Preparing the room...'
            : '3D unavailable on this device. The audio and text still work.'}
        </div>
      )}
    </div>
  )
}
