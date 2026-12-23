// Local SVG sketchpad attached to an Answer Builder draft.

const INK_LIVE = new WeakMap()
const INK_CLEARS = new WeakMap()
const INK_PALETTE = ['#2c4053', '#2f5fb5', '#886044']

function inkPath(points) {
  if (!points.length) return ''
  const [first] = points
  let d = `M${first.x} ${first.y}`
  if (points.length === 1) return `${d} l0.02 0`
  for (let i = 1; i < points.length - 1; i++) {
    const a = points[i]
    const b = points[i + 1]
    d += ` Q${a.x} ${a.y} ${Math.round((a.x + b.x) * 5) / 10} ${Math.round((a.y + b.y) * 5) / 10}`
  }
  const last = points[points.length - 1]
  return `${d} L${last.x} ${last.y}`
}

export default function DeskSketch({ japanese, strokes, setStrokes }) {
  const tr = (en, ja) => (japanese ? ja : en)
  const getSvg = (el) => el.closest('.desk-sketch')?.querySelector('svg.desk-sketch-surface') || null
  const route = () => (typeof window !== 'undefined' ? window.location.href : '')

  const syncUndo = (svg) => {
    if (!svg) return
    const undoBtn = svg.closest('.desk-sketch')?.querySelector('[data-sketch-undo]')
    const restore = INK_CLEARS.get(svg)?.key === route() && !strokes.length
    if (undoBtn) {
      undoBtn.disabled = !strokes.length && !restore
      undoBtn.title = restore
        ? tr('Restore cleared sketch', '消去したスケッチを復元する')
        : tr('Undo the last stroke', '直前の線を取り消す')
    }
  }

  const undo = (e) => {
    const svg = getSvg(e.currentTarget)
    if (!svg) return
    const cleared = INK_CLEARS.get(svg)
    if (strokes.length) setStrokes(strokes.slice(0, -1))
    else if (cleared?.key === route()) {
      INK_CLEARS.delete(svg)
      setStrokes(cleared.strokes)
    }
  }

  const clear = (e) => {
    const svg = getSvg(e.currentTarget)
    if (!svg || !strokes.length) return
    INK_CLEARS.set(svg, { key: route(), strokes: strokes.slice() })
    setStrokes([])
  }

  const preview = (svg) => svg.querySelector('[data-sketch-live]')
  const release = (svg, id) => {
    const g = INK_LIVE.get(svg)
    if (!g || g.id !== id) return
    if (g.frame) cancelAnimationFrame(g.frame)
    INK_LIVE.delete(svg)
    preview(svg)?.setAttribute('d', '')
    try {
      if (svg.hasPointerCapture(id)) svg.releasePointerCapture(id)
    } catch {
      // removed surface
    }
  }

  const record = (svg, g, e) => {
    const matrix = svg.getScreenCTM()
    if (!matrix) return
    const p = svg.createSVGPoint()
    p.x = e.clientX
    p.y = e.clientY
    let pos
    try {
      pos = p.matrixTransform(matrix.inverse())
    } catch {
      return
    }
    if (!Number.isFinite(pos.x) || !Number.isFinite(pos.y)) return
    const x = Math.round(Math.max(0, Math.min(640, pos.x)) * 10) / 10
    const y = Math.round(Math.max(0, Math.min(280, pos.y)) * 10) / 10
    const last = g.points[g.points.length - 1]
    if (last && (x - last.x) ** 2 + (y - last.y) ** 2 < g.threshold * g.threshold) return
    const pressure =
      e.pointerType === 'pen' && Number.isFinite(e.pressure) && e.pressure > 0
        ? Math.round(e.pressure * 100) / 100
        : undefined
    g.points.push(pressure === undefined ? { x, y } : { x, y, p: pressure })
    if (g.points.length >= 1600) {
      const end = g.points[g.points.length - 1]
      g.points = g.points.filter((_, i) => i % 2 === 0)
      if (g.points[g.points.length - 1] !== end) g.points.push(end)
      g.threshold = Math.min(2.5, g.threshold * 1.35)
    }
  }

  const writePreview = (svg, g) => {
    const path = preview(svg)
    if (!path) return
    path.setAttribute('stroke', g.color)
    path.setAttribute('stroke-width', String(g.width))
    path.setAttribute('d', inkPath(g.points))
  }

  const down = (e) => {
    const svg = e.currentTarget
    if (e.isPrimary === false || e.button !== 0 || INK_LIVE.has(svg)) return
    const selected = svg.closest('.desk-sketch')?.querySelector('[data-sketch-ink]')?.value
    const color = INK_PALETTE.find((c) => c === selected) || INK_PALETTE[0]
    const g = { id: e.pointerId, key: route(), points: [], threshold: 0.6, color, width: 2.8, frame: 0 }
    try {
      svg.setPointerCapture(e.pointerId)
    } catch {
      return
    }
    INK_LIVE.set(svg, g)
    record(svg, g, e)
    writePreview(svg, g)
  }

  const move = (e) => {
    const svg = e.currentTarget
    const g = INK_LIVE.get(svg)
    if (!g || e.pointerId !== g.id) return
    if (g.key !== route()) {
      release(svg, g.id)
      return
    }
    const samples = e.nativeEvent?.getCoalescedEvents?.() || []
    for (const sample of samples) record(svg, g, sample)
    record(svg, g, e)
    if (!g.frame) {
      g.frame = requestAnimationFrame(() => {
        g.frame = 0
        if (INK_LIVE.get(svg) === g) writePreview(svg, g)
      })
    }
  }

  const up = (e) => {
    const svg = e.currentTarget
    const g = INK_LIVE.get(svg)
    if (!g || e.pointerId !== g.id) return
    if (g.key !== route()) {
      release(svg, g.id)
      return
    }
    record(svg, g, e)
    release(svg, g.id)
    if (g.points.length) {
      INK_CLEARS.delete(svg)
      setStrokes([...strokes, { points: g.points, color: g.color, width: g.width }])
    }
  }

  const cancel = (e) => release(e.currentTarget, e.pointerId)
  const inkLabels = [tr('Graphite', '墨色'), tr('Blue', '青'), tr('Sepia', 'セピア')]

  return (
    <section className="desk-sketch" aria-label={tr('Sketchpad', 'スケッチパッド')}>
      <div className="desk-sketch-top">
        <div className="desk-sketch-title">
          <strong>{tr('Sketchpad', 'スケッチパッド')}</strong>
          <span>{tr('Draw a connection or map a story.', '経験やアイデアのつながりを描いてみましょう。')}</span>
        </div>
        <div className="desk-sketch-controls">
          <label className="desk-sketch-ink">
            <span>{tr('Ink', 'インク')}</span>
            <select
              data-sketch-ink="true"
              aria-label={tr('Ink colour', 'インクの色')}
              defaultValue={INK_PALETTE[0]}
            >
              {INK_PALETTE.map((v, i) => (
                <option key={v} value={v}>
                  {inkLabels[i]}
                </option>
              ))}
            </select>
          </label>
          <button type="button" data-sketch-undo="true" onClick={undo}>
            {tr('Undo', '元に戻す')}
          </button>
          <button
            type="button"
            disabled={!strokes.length}
            onClick={clear}
            title={tr('Clear sketch (can be undone)', 'スケッチを消去（取り消し可）')}
          >
            {tr('Clear', '消去')}
          </button>
        </div>
      </div>
      <svg
        className="desk-sketch-surface"
        viewBox="0 0 640 280"
        preserveAspectRatio="none"
        role="img"
        aria-label={tr('Sketch area. Draw with a pen, mouse, or finger.', '描画エリア。ペン、マウス、指で描けます。')}
        ref={syncUndo}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={cancel}
        onLostPointerCapture={cancel}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {strokes.map((stroke, i) => (
          <path
            key={`ink-${i}`}
            d={inkPath(stroke.points)}
            stroke={INK_PALETTE.find((c) => c === stroke.color) || INK_PALETTE[0]}
            strokeWidth={Math.min(8, Math.max(1, stroke.width || 2.8))}
          />
        ))}
        <path data-sketch-live="true" d="" aria-hidden="true" />
      </svg>
      <p className="desk-sketch-note">
        {tr(
          'Saved with this answer. Only your written answer goes to rehearsal.',
          'この回答と一緒に保存されます。リハーサルには文章だけが表示されます。',
        )}
      </p>
    </section>
  )
}
