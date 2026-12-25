import { useEffect, useRef, useState } from 'react'

/**
 * Transparent Apple Pencil / pointer margin-note & sketch overlay.
 * Strokes are stored in normalized [0..1] SVG coordinates so notes scale
 * cleanly across desktop, iPad, and responsive reflows.
 */
export default function ReadingSketchCanvas({
  active = false,
  strokes = [],
  tool = 'pen', // 'pen' | 'highlighter' | 'eraser'
  color = '#1d3245',
  width = 2.4,
  onChangeStrokes,
}) {
  const svgRef = useRef(null)
  const [liveStroke, setLiveStroke] = useState(null)
  const drawingRef = useRef(false)

  useEffect(() => {
    if (!active) {
      drawingRef.current = false
      setLiveStroke(null)
    }
  }, [active])

  if (!active && (!strokes || strokes.length === 0)) return null

  const getNormPoint = (e) => {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return null
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
    const pressure = typeof e.pressure === 'number' && e.pressure > 0 ? e.pressure : 0.5
    return [Number(x.toFixed(4)), Number(y.toFixed(4)), Number(pressure.toFixed(2))]
  }

  const handlePointerDown = (e) => {
    if (!active) return
    if (e.button !== undefined && e.button !== 0) return
    e.preventDefault()
    e.stopPropagation()
    const pt = getNormPoint(e)
    if (!pt) return
    try {
      svgRef.current?.setPointerCapture?.(e.pointerId)
    } catch {
      // Ignore capture errors
    }

    if (tool === 'eraser') {
      drawingRef.current = true
      eraseNear(pt)
      return
    }

    drawingRef.current = true
    setLiveStroke({
      tool,
      color,
      width: tool === 'highlighter' ? Math.max(10, width * 4) : width,
      points: [pt],
    })
  }

  const eraseNear = (pt) => {
    if (!strokes?.length) return
    const [px, py] = pt
    const thresh = 0.032
    const next = strokes.filter((s) =>
      !(s.points || []).some(([sx, sy]) => Math.hypot(sx - px, sy - py) < thresh),
    )
    if (next.length !== strokes.length) onChangeStrokes?.(next)
  }

  const handlePointerMove = (e) => {
    if (!active || !drawingRef.current) return
    e.preventDefault()
    const pt = getNormPoint(e)
    if (!pt) return
    if (tool === 'eraser') {
      eraseNear(pt)
      return
    }
    setLiveStroke((prev) => {
      if (!prev) return prev
      const last = prev.points[prev.points.length - 1]
      if (last && Math.hypot(last[0] - pt[0], last[1] - pt[1]) < 0.003) return prev
      return { ...prev, points: [...prev.points, pt] }
    })
  }

  const handlePointerUp = (e) => {
    if (!drawingRef.current) return
    drawingRef.current = false
    try {
      svgRef.current?.releasePointerCapture?.(e.pointerId)
    } catch {
      // Ignore
    }
    if (liveStroke && liveStroke.points.length >= 2) {
      onChangeStrokes?.([...(strokes || []), liveStroke])
    }
    setLiveStroke(null)
  }

  const toPathD = (pts) => {
    if (!pts || pts.length < 2) return ''
    let d = `M ${(pts[0][0] * 1000).toFixed(1)} ${(pts[0][1] * 1000).toFixed(1)}`
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1]
      const cur = pts[i]
      const mx = (((prev[0] + cur[0]) / 2) * 1000).toFixed(1)
      const my = (((prev[1] + cur[1]) / 2) * 1000).toFixed(1)
      d += ` Q ${(prev[0] * 1000).toFixed(1)} ${(prev[1] * 1000).toFixed(1)} ${mx} ${my}`
    }
    const last = pts[pts.length - 1]
    d += ` L ${(last[0] * 1000).toFixed(1)} ${(last[1] * 1000).toFixed(1)}`
    return d
  }

  const allStrokes = liveStroke ? [...(strokes || []), liveStroke] : strokes || []

  return (
    <svg
      ref={svgRef}
      className={`rc-sketch-layer ${active ? 'is-drawing' : ''}`}
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      aria-label="Handwriting and margin sketches"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {allStrokes.map((s, idx) => (
        <path
          key={idx}
          d={toPathD(s.points)}
          fill="none"
          stroke={s.color || '#1d3245'}
          strokeWidth={s.width || 2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity={s.tool === 'highlighter' ? 0.34 : 0.88}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}
