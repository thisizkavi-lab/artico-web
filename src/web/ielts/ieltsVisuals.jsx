/**
 * Publication-Grade, Data-Driven SVG Visual Engine for Artico IELTS.
 *
 * Renders ALL 7 official Academic Task 1 visuals (Line Graph, Grouped Bar Chart,
 * Pie Chart with leader callouts for <8% slices, Data Table, Process Diagram,
 * Before/After Map Comparison, and Mixed Visuals) plus Interactive Clickable
 * Listening Site Maps / Floorplans cleanly across Study, Practice, Guided Tests,
 * and the CD-IELTS Mock Simulator.
 */
import React from 'react'

const SERIES_COLORS = ['#285bc0', '#246b4b', '#b86b2c', '#6e4c9e', '#52657a']

function wrapText(text, maxChars = 19) {
  const words = String(text || '').split(/\s+/).filter(Boolean)
  const lines = []
  let cur = ''
  for (const w of words) {
    if (!cur) {
      cur = w
    } else if (cur.length + 1 + w.length <= maxChars) {
      cur += ' ' + w
    } else {
      lines.push(cur)
      cur = w
    }
  }
  if (cur) lines.push(cur)
  return lines.slice(0, 3)
}

function LineChartSvg({ spec }) {
  const { title, unit = '', xLabels = [], series = [], yMin = 0, yMax = 100, yStep = 20 } = spec
  const W = 640
  const H = 304
  const padL = 56
  const padR = 28
  const padT = 44
  const padB = 62
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const xOf = (i) => padL + (xLabels.length <= 1 ? plotW / 2 : (i / (xLabels.length - 1)) * plotW)
  const yOf = (v) => padT + plotH - ((v - yMin) / Math.max(1, yMax - yMin)) * plotH

  const ticks = []
  for (let v = yMin; v <= yMax + 0.001; v += yStep) ticks.push(Math.round(v * 10) / 10)

  // Compute collision-free vertical offsets for data labels at each X column
  const labelOffsets = series.map(() => xLabels.map(() => -9))
  for (let i = 0; i < xLabels.length; i += 1) {
    const col = series
      .map((s, si) => ({ si, y: yOf(s.values[i] ?? 0) }))
      .sort((a, b) => a.y - b.y) // top (smallest y) first
    for (let k = 0; k < col.length; k += 1) {
      const prev = k > 0 ? col[k - 1] : null
      if (prev && Math.abs(col[k].y - prev.y) < 16) {
        labelOffsets[prev.si][i] = -10
        labelOffsets[col[k].si][i] = 16
      } else {
        labelOffsets[col[k].si][i] = -9
      }
    }
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#ffffff" />
      <text x="20" y="24" fontSize="12.5" fontWeight="700" fill="#182230">
        {title}{unit ? ` (${unit})` : ''}
      </text>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={padL} y1={yOf(t)} x2={W - padR} y2={yOf(t)} stroke={t === yMin ? '#cbd5e1' : '#e8edf3'} strokeWidth="1" />
          <text x={padL - 8} y={yOf(t) + 4} textAnchor="end" fontSize="10.5" fill="#64748b">{t}</text>
        </g>
      ))}
      {xLabels.map((lbl, i) => (
        <text key={lbl} x={xOf(i)} y={H - padB + 18} textAnchor="middle" fontSize="11" fill="#334155" fontWeight="600">
          {lbl}
        </text>
      ))}
      {series.map((s, si) => {
        const color = s.color || SERIES_COLORS[si % SERIES_COLORS.length]
        const d = s.values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`).join(' ')
        return (
          <g key={s.name}>
            <path d={d} fill="none" stroke={color} strokeWidth="2.4" strokeDasharray={s.dashed ? '6 4' : undefined} />
            {s.values.map((v, i) => {
              const dy = labelOffsets[si][i]
              return (
                <g key={i}>
                  <circle cx={xOf(i)} cy={yOf(v)} r="3.6" fill="#ffffff" stroke={color} strokeWidth="2" />
                  <text
                    x={xOf(i)}
                    y={yOf(v) + dy}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={color}
                    stroke="#ffffff"
                    strokeWidth="3.2"
                    paintOrder="stroke"
                  >
                    {v}
                  </text>
                </g>
              )
            })}
          </g>
        )
      })}
      <g transform={`translate(${padL}, ${H - 18})`}>
        {series.map((s, si) => {
          const color = s.color || SERIES_COLORS[si % SERIES_COLORS.length]
          const colStep = Math.min(148, Math.floor((W - padL - padR) / Math.max(1, series.length)))
          return (
            <g key={s.name} transform={`translate(${si * colStep}, 0)`}>
              <line x1="0" y1="-4" x2="16" y2="-4" stroke={color} strokeWidth="2.5" strokeDasharray={s.dashed ? '4 3' : undefined} />
              <text x="22" y="0" fontSize="11" fill="#334155">{s.name}</text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function BarChartSvg({ spec }) {
  const { title, unit = '', categories = [], series = [], yMax = 100, yStep = 20 } = spec
  const W = 640
  const H = 300
  const padL = 54
  const padR = 24
  const padT = 44
  const padB = 60
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const yOf = (v) => padT + plotH - (v / Math.max(1, yMax)) * plotH

  const ticks = []
  for (let v = 0; v <= yMax + 0.001; v += yStep) ticks.push(v)

  const groupW = plotW / Math.max(1, categories.length)
  const barGap = 4
  const barW = Math.min(34, (groupW - 22 - barGap * (series.length - 1)) / Math.max(1, series.length))

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#ffffff" />
      <text x="20" y="24" fontSize="12.5" fontWeight="700" fill="#182230">
        {title}{unit ? ` (${unit})` : ''}
      </text>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={padL} y1={yOf(t)} x2={W - padR} y2={yOf(t)} stroke={t === 0 ? '#cbd5e1' : '#e8edf3'} strokeWidth="1" />
          <text x={padL - 8} y={yOf(t) + 4} textAnchor="end" fontSize="10.5" fill="#64748b">{t}</text>
        </g>
      ))}
      {categories.map((cat, ci) => {
        const cx = padL + groupW * (ci + 0.5)
        const totalBarsW = series.length * barW + (series.length - 1) * barGap
        const startX = cx - totalBarsW / 2
        return (
          <g key={cat}>
            {series.map((s, si) => {
              const v = s.values[ci] ?? 0
              const x = startX + si * (barW + barGap)
              const y = yOf(v)
              const h = Math.max(1, padT + plotH - y)
              const color = s.color || SERIES_COLORS[si % SERIES_COLORS.length]
              return (
                <g key={s.name}>
                  <rect x={x} y={y} width={barW} height={h} rx="3" fill={color} />
                  <text
                    x={x + barW / 2}
                    y={Math.max(padT + 9, y - 5)}
                    textAnchor="middle"
                    fontSize={barW < 22 ? '8.5' : '9.8'}
                    fontWeight="700"
                    fill="#1e293b"
                  >
                    {v}
                  </text>
                </g>
              )
            })}
            <text x={cx} y={H - padB + 18} textAnchor="middle" fontSize="11" fontWeight="650" fill="#334155">{cat}</text>
          </g>
        )
      })}
      <g transform={`translate(${padL}, ${H - 18})`}>
        {series.map((s, si) => {
          const color = s.color || SERIES_COLORS[si % SERIES_COLORS.length]
          const stepX = Math.min(136, Math.floor((W - padL - padR) / Math.max(1, series.length)))
          return (
            <g key={s.name} transform={`translate(${si * stepX}, 0)`}>
              <rect x="0" y="-9" width="12" height="10" rx="2" fill={color} />
              <text x="17" y="0" fontSize="10.8" fill="#334155">{s.name}</text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function PieChartsSvg({ spec }) {
  const { title, pies = [] } = spec
  const W = 640
  const H = 286
  const r = 68

  const renderPie = (pie, cx, cy) => {
    const total = pie.slices.reduce((a, b) => a + b.value, 0) || 100
    let acc = -Math.PI / 2
    return (
      <g key={pie.label}>
        <text x={cx} y={44} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182230">{pie.label}</text>
        {pie.slices.map((sl, idx) => {
          const frac = sl.value / total
          const a0 = acc
          const a1 = acc + frac * Math.PI * 2
          acc = a1
          const x0 = cx + r * Math.cos(a0)
          const y0 = cy + r * Math.sin(a0)
          const x1 = cx + r * Math.cos(a1)
          const y1 = cy + r * Math.sin(a1)
          const large = frac > 0.5 ? 1 : 0
          const mid = (a0 + a1) / 2
          const cosM = Math.cos(mid)
          const sinM = Math.sin(mid)
          const lx = cx + r * 0.62 * cosM
          const ly = cy + r * 0.62 * sinM
          // External leader callout for small slices (< 8%) so no value is ever hidden
          const pEdgeX = cx + (r - 2) * cosM
          const pEdgeY = cy + (r - 2) * sinM
          const pOutX = cx + (r + 14) * cosM
          const pOutY = cy + (r + 14) * sinM
          const pEndX = pOutX + (cosM >= 0 ? 12 : -12)
          const color = sl.color || SERIES_COLORS[idx % SERIES_COLORS.length]
          return (
            <g key={sl.name}>
              <path
                d={`M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`}
                fill={color}
                stroke="#ffffff"
                strokeWidth="1.8"
              />
              {sl.value >= 8 ? (
                <text x={lx} y={ly + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                  {sl.value}%
                </text>
              ) : (
                <g>
                  <polyline
                    points={`${pEdgeX.toFixed(1)},${pEdgeY.toFixed(1)} ${pOutX.toFixed(1)},${pOutY.toFixed(1)} ${pEndX.toFixed(1)},${pOutY.toFixed(1)}`}
                    fill="none"
                    stroke={color}
                    strokeWidth="1.2"
                  />
                  <text
                    x={pEndX + (cosM >= 0 ? 3 : -3)}
                    y={pOutY + 3.5}
                    textAnchor={cosM >= 0 ? 'start' : 'end'}
                    fontSize="9.8"
                    fontWeight="700"
                    fill={color}
                  >
                    {sl.value}%
                  </text>
                </g>
              )}
            </g>
          )
        })}
      </g>
    )
  }

  const legendItems = pies[0]?.slices || []

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#ffffff" />
      <text x="20" y="22" fontSize="12.5" fontWeight="700" fill="#182230">{title}</text>
      {pies.length === 1
        ? renderPie(pies[0], 240, 140)
        : pies.slice(0, 2).map((p, idx) => renderPie(p, idx === 0 ? 180 : 460, 138))}
      <g transform="translate(24, 246)">
        {legendItems.map((sl, idx) => {
          const color = sl.color || SERIES_COLORS[idx % SERIES_COLORS.length]
          const col = idx % 3
          const row = Math.floor(idx / 3)
          return (
            <g key={sl.name} transform={`translate(${col * 200}, ${row * 18})`}>
              <rect x="0" y="-9" width="11" height="10" rx="2" fill={color} />
              <text x="16" y="0" fontSize="10.8" fill="#334155">{sl.name}</text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function ProcessSvg({ spec }) {
  const { title, steps = [], cyclic = false } = spec
  const W = 640
  const rows = steps.length > 4 ? 2 : 1
  const H = rows === 2 ? 286 : 184
  const perRow = rows === 2 ? Math.ceil(steps.length / 2) : steps.length
  const gapX = 28
  const boxW = Math.min(144, Math.floor((W - 56 - (perRow - 1) * gapX) / perRow))
  const boxH = 82

  const coords = steps.map((_, idx) => {
    const r = idx < perRow ? 0 : 1
    const c = r === 0 ? idx : (perRow - 1 - (idx - perRow))
    const x = 28 + c * (boxW + gapX)
    const y = r === 0 ? 48 : 162
    return { x, y, r, c }
  })

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <defs>
        <marker id="ie2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#285bc0" />
        </marker>
        <marker id="ie2-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#246b4b" />
        </marker>
      </defs>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#ffffff" />
      <text x="20" y="24" fontSize="12.5" fontWeight="700" fill="#182230">{title}</text>
      {cyclic && (
        <text x={W - 20} y="24" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#246b4b">
          Closed-loop cycle
        </text>
      )}
      {steps.map((step, i) => {
        const { x, y } = coords[i]
        const next = coords[i + 1]
        const labelLines = wrapText(step.label, Math.max(12, Math.floor(boxW / 8.2)))
        const detailLines = step.detail ? wrapText(step.detail, Math.max(14, Math.floor(boxW / 6.8))) : []
        return (
          <g key={`${step.label}-${i}`}>
            <rect x={x} y={y} width={boxW} height={boxH} rx="9" fill="#f8faff" stroke="#285bc0" strokeWidth="1.4" />
            <circle cx={x + 15} cy={y + 15} r="9" fill="#285bc0" />
            <text x={x + 15} y={y + 18.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">
              {i + 1}
            </text>
            <text x={x + 30} y={y + 18} fontSize="9.5" fontWeight="700" fill="#285bc0">
              STEP {i + 1}
            </text>
            {labelLines.map((ln, li) => (
              <text key={li} x={x + 10} y={y + 36 + li * 13} fontSize="11" fontWeight="700" fill="#182230">
                {ln}
              </text>
            ))}
            {detailLines.map((ln, di) => (
              <text
                key={di}
                x={x + 10}
                y={y + 38 + labelLines.length * 13 + di * 11.5}
                fontSize="9.3"
                fill="#526174"
              >
                {ln}
              </text>
            ))}
            {next && (
              next.r === coords[i].r ? (
                next.x > x ? (
                  <line x1={x + boxW + 2} y1={y + boxH / 2} x2={next.x - 5} y2={next.y + boxH / 2} stroke="#285bc0" strokeWidth="1.8" markerEnd="url(#ie2-arr)" />
                ) : (
                  <line x1={x - 2} y1={y + boxH / 2} x2={next.x + boxW + 5} y2={next.y + boxH / 2} stroke="#285bc0" strokeWidth="1.8" markerEnd="url(#ie2-arr)" />
                )
              ) : (
                <line x1={x + boxW / 2} y1={y + boxH + 2} x2={next.x + boxW / 2} y2={next.y - 5} stroke="#285bc0" strokeWidth="1.8" markerEnd="url(#ie2-arr)" />
              )
            )}
          </g>
        )
      })}
      {cyclic && coords.length > 1 && (() => {
        const first = coords[0]
        const last = coords[coords.length - 1]
        const directUp = rows === 2 && last.c === first.c
        const d = directUp
          ? `M ${last.x + boxW / 2} ${last.y - 2} L ${first.x + boxW / 2} ${first.y + boxH + 5}`
          : `M ${last.x + boxW / 2} ${last.y + boxH} L ${last.x + boxW / 2} ${H - 12} L 12 ${H - 12} L 12 ${first.y + boxH / 2} L ${first.x - 5} ${first.y + boxH / 2}`
        return (
          <path
            d={d}
            fill="none"
            stroke="#246b4b"
            strokeWidth="1.7"
            strokeDasharray="5 3"
            markerEnd="url(#ie2-arr-green)"
          />
        )
      })()}
    </svg>
  )
}

function MapComparisonSvg({ spec }) {
  const { title, panels = [] } = spec
  const W = 640
  const H = 300

  const toneFill = {
    water: { fill: '#e0f2fe', stroke: '#0284c7', text: '#075985' },
    green: { fill: '#e7f5ec', stroke: '#246b4b', text: '#164e35' },
    build: { fill: '#f1f5f9', stroke: '#475569', text: '#1e293b' },
    new: { fill: '#e8f0fe', stroke: '#285bc0', text: '#1d448f' },
    road: { fill: '#e2e8f0', stroke: '#94a3b8', text: '#334155' },
    accent: { fill: '#fef3c7', stroke: '#b86b2c', text: '#7c2d12' },
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#ffffff" />
      <text x="18" y="22" fontSize="12.5" fontWeight="700" fill="#182230">{title}</text>
      {panels.slice(0, 2).map((panel, pi) => {
        const ox = pi === 0 ? 18 : 332
        return (
          <g key={panel.label} transform={`translate(${ox}, 36)`}>
            <rect x="0" y="0" width="290" height="232" rx="8" fill="#fbfcfd" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="0" y="0" width="290" height="28" rx="8" fill="#f8fafc" />
            <line x1="0" y1="28" x2="290" y2="28" stroke="#e2e8f0" strokeWidth="1" />
            <text x="12" y="18" fontSize="11.5" fontWeight="700" fill="#182230">{panel.label}</text>
            {/* Compact compass rose */}
            <g transform="translate(270, 14)">
              <circle cx="0" cy="0" r="9" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
              <polygon points="0,-6 -2.5,0 2.5,0" fill="#285bc0" />
              <text x="0" y="7" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#285bc0">N</text>
            </g>
            {(panel.zones || []).map((z) => {
              const style = toneFill[z.tone] || toneFill.build
              const lines = wrapText(z.label, Math.max(9, Math.floor(z.w / 6.2)))
              const midY = z.y + z.h / 2
              const startY = midY - ((lines.length - 1) * 10.5) / 2 + 3.5
              return (
                <g key={`${panel.label}-${z.label}-${z.x}`}>
                  <rect
                    x={z.x}
                    y={z.y}
                    width={z.w}
                    height={z.h}
                    rx={z.tone === 'road' ? '2' : '5'}
                    fill={style.fill}
                    stroke={style.stroke}
                    strokeWidth={z.tone === 'new' ? '1.8' : '1.3'}
                    strokeDasharray={z.tone === 'new' ? 'none' : undefined}
                  />
                  {lines.map((ln, li) => (
                    <text
                      key={li}
                      x={z.x + z.w / 2}
                      y={startY + li * 10.5}
                      textAnchor="middle"
                      fontSize="9.3"
                      fontWeight="680"
                      fill={style.text}
                    >
                      {ln}
                    </text>
                  ))}
                </g>
              )
            })}
          </g>
        )
      })}
      {/* Legend strip */}
      <g transform="translate(18, 286)">
        {[
          ['Existing', toneFill.build],
          ['New / redeveloped', toneFill.new],
          ['Green space', toneFill.green],
          ['Water', toneFill.water],
          ['Landmark', toneFill.accent],
        ].map(([lbl, st], idx) => (
          <g key={lbl} transform={`translate(${idx * 124}, 0)`}>
            <rect x="0" y="-9" width="11" height="10" rx="2" fill={st.fill} stroke={st.stroke} strokeWidth="1.2" />
            <text x="16" y="0" fontSize="10" fill="#475569">{lbl}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}

function ListeningSiteMapSvg({ spec, activeQ = null, selectedLetter = '', onSelectSpot = null, disabled = false }) {
  const { title, entranceLabel = 'Main Entrance (South)', landmarks = [], spots = [], paths = [] } = spec
  const W = 640
  const H = 372
  const interactive = Boolean(onSelectSpot) && !disabled

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#fbfcfd" />
      <text x="20" y="22" fontSize="12.5" fontWeight="700" fill="#182230">{title}</text>
      {interactive && activeQ && (
        <text x="540" y="22" textAnchor="end" fontSize="10.5" fontWeight="650" fill="#285bc0">
          Tap a letter to label Question {activeQ}
        </text>
      )}
      {/* Compass rose */}
      <g transform="translate(592, 60)">
        <circle cx="0" cy="0" r="22" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
        <line x1="0" y1="-14" x2="0" y2="14" stroke="#285bc0" strokeWidth="1.6" />
        <line x1="-14" y1="0" x2="14" y2="0" stroke="#94a3b8" strokeWidth="1" />
        <polygon points="0,-16 -4.5,-6 4.5,-6" fill="#285bc0" />
        <text x="0" y="-25" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#285bc0">N</text>
        <text x="27" y="4" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="#64748b">E</text>
        <text x="-27" y="4" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="#64748b">W</text>
        <text x="0" y="34" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="#64748b">S</text>
      </g>
      <rect x="34" y="34" width="510" height="284" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
      {paths.map((d, idx) => (
        <g key={idx}>
          <path d={d} fill="none" stroke="#cbd5e1" strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" />
          <path d={d} fill="none" stroke="#f1f5f9" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
        </g>
      ))}
      {landmarks.map((lm) => {
        const lines = wrapText(lm.label, Math.max(10, Math.floor((lm.w || 90) / 6.8)))
        const midY = lm.y + lm.h / 2
        const startY = midY - ((lines.length - 1) * 12) / 2 + 4
        return (
          <g key={`${lm.label}-${lm.x}-${lm.y}`}>
            {lm.shape === 'ellipse' ? (
              <ellipse cx={lm.x + lm.w / 2} cy={lm.y + lm.h / 2} rx={lm.w / 2} ry={lm.h / 2} fill={lm.fill || '#e5f1fb'} stroke={lm.stroke || '#285bc0'} strokeWidth="1.6" />
            ) : (
              <rect x={lm.x} y={lm.y} width={lm.w} height={lm.h} rx="5" fill={lm.fill || '#f8fafc'} stroke={lm.stroke || '#94a3b8'} strokeWidth="1.4" />
            )}
            {lines.map((ln, li) => (
              <text key={li} x={lm.x + lm.w / 2} y={startY + li * 12} textAnchor="middle" fontSize="10.8" fontWeight="700" fill={lm.text || '#1e293b'}>
                {ln}
              </text>
            ))}
          </g>
        )
      })}
      {spots.map((sp) => {
        const w = sp.w || 76
        const h = sp.h || 44
        const isSelected = String(selectedLetter || '').trim().toUpperCase() === String(sp.letter).toUpperCase()
        return (
          <g
            key={sp.letter}
            style={{ cursor: interactive ? 'pointer' : 'default' }}
            role={interactive ? 'button' : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={interactive ? `Select map location ${sp.letter}${activeQ ? ` for Question ${activeQ}` : ''}` : undefined}
            aria-pressed={interactive ? isSelected : undefined}
            onClick={() => interactive && onSelectSpot(sp.letter)}
            onKeyDown={(e) => {
              if (interactive && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault()
                onSelectSpot(sp.letter)
              }
            }}
          >
            <rect
              x={sp.x}
              y={sp.y}
              width={w}
              height={h}
              rx="6"
              fill={isSelected ? '#285bc0' : '#edf3ff'}
              stroke={isSelected ? '#17387a' : '#285bc0'}
              strokeWidth={isSelected ? '2.4' : '1.8'}
            />
            <text
              x={sp.x + w / 2}
              y={sp.y + h / 2 + 5}
              textAnchor="middle"
              fontSize="14.5"
              fontWeight="800"
              fill={isSelected ? '#ffffff' : '#1d448f'}
            >
              {sp.letter}
            </text>
          </g>
        )
      })}
      <rect x="210" y="308" width="162" height="24" rx="5" fill="#1e293b" />
      <text x="291" y="324" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">{entranceLabel}</text>
    </svg>
  )
}

function DataTableView({ spec }) {
  return (
    <div className="ie2-data-table-wrap">
      {spec.title && <p className="ie2-data-table-title">{spec.title}</p>}
      <table className="ie2-data-table">
        <thead>
          <tr>
            {(spec.columns || []).map((col) => <th key={col}>{col}</th>)}
          </tr>
        </thead>
        <tbody>
          {(spec.rows || []).map((row, idx) => (
            <tr key={idx}>
              {row.map((cell, ci) => <td key={ci}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function IeltsVisual({ visual, activeQ = null, selectedLetter = '', onSelectSpot = null, disabled = false }) {
  if (!visual) return null
  if (visual.kind === 'mixed' && Array.isArray(visual.parts)) {
    return (
      <div className="ie2-visual-mixed">
        {visual.parts.map((part, idx) => (
          <IeltsVisual
            key={idx}
            visual={part}
            activeQ={activeQ}
            selectedLetter={selectedLetter}
            onSelectSpot={onSelectSpot}
            disabled={disabled}
          />
        ))}
      </div>
    )
  }
  return (
    <figure className="ie2-visual-fig">
      {visual.kind === 'line' && <LineChartSvg spec={visual} />}
      {visual.kind === 'bar' && <BarChartSvg spec={visual} />}
      {visual.kind === 'pie' && <PieChartsSvg spec={visual} />}
      {visual.kind === 'process' && <ProcessSvg spec={visual} />}
      {visual.kind === 'map' && <MapComparisonSvg spec={visual} />}
      {visual.kind === 'listening-map' && (
        <ListeningSiteMapSvg
          spec={visual}
          activeQ={activeQ}
          selectedLetter={selectedLetter}
          onSelectSpot={onSelectSpot}
          disabled={disabled}
        />
      )}
      {visual.kind === 'table' && <DataTableView spec={visual} />}
      {visual.caption && <figcaption>{visual.caption}</figcaption>}
    </figure>
  )
}
