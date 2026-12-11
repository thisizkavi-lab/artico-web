/**
 * Publication-Grade, Data-Driven SVG Visual Engine for Artico IELTS v2.
 *
 * Renders ALL official Academic Task 1 visuals (Line Graph, Grouped Bar Chart,
 * Pie Chart, Data Table, Process Diagram, Before/After Map Comparison, and
 * Mixed Visuals) plus Listening Site Maps / Floorplans cleanly across Study,
 * Practice, Guided Tests, and the CD-IELTS Mock Simulator.
 */
import React from 'react'

const SERIES_COLORS = ['#285bc0', '#246b4b', '#b86b2c', '#6e4c9e', '#52657a']

function LineChartSvg({ spec }) {
  const { title, unit = '', xLabels = [], series = [], yMin = 0, yMax = 100, yStep = 20 } = spec
  const W = 620
  const H = 290
  const padL = 56
  const padR = 24
  const padT = 42
  const padB = 56
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const xOf = (i) => padL + (xLabels.length <= 1 ? plotW / 2 : (i / (xLabels.length - 1)) * plotW)
  const yOf = (v) => padT + plotH - ((v - yMin) / Math.max(1, yMax - yMin)) * plotH

  const ticks = []
  for (let v = yMin; v <= yMax + 0.001; v += yStep) ticks.push(Math.round(v * 10) / 10)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#ffffff" />
      <text x="20" y="24" fontSize="12.5" fontWeight="700" fill="#182230">{title}{unit ? ` (${unit})` : ''}</text>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={padL} y1={yOf(t)} x2={W - padR} y2={yOf(t)} stroke="#e8edf3" strokeWidth="1" />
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
            {s.values.map((v, i) => (
              <g key={i}>
                <circle cx={xOf(i)} cy={yOf(v)} r="3.6" fill="#ffffff" stroke={color} strokeWidth="2" />
                <text x={xOf(i)} y={yOf(v) - 8} textAnchor="middle" fontSize="9.5" fontWeight="650" fill={color}>{v}</text>
              </g>
            ))}
          </g>
        )
      })}
      <g transform={`translate(${padL}, ${H - 16})`}>
        {series.map((s, si) => {
          const color = s.color || SERIES_COLORS[si % SERIES_COLORS.length]
          const lx = si * 145
          return (
            <g key={s.name} transform={`translate(${lx}, 0)`}>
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
  const W = 620
  const H = 292
  const padL = 54
  const padR = 22
  const padT = 42
  const padB = 58
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const yOf = (v) => padT + plotH - (v / Math.max(1, yMax)) * plotH

  const ticks = []
  for (let v = 0; v <= yMax + 0.001; v += yStep) ticks.push(v)

  const groupW = plotW / Math.max(1, categories.length)
  const barGap = 5
  const barW = Math.min(34, (groupW - 22 - barGap * (series.length - 1)) / Math.max(1, series.length))

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#ffffff" />
      <text x="20" y="24" fontSize="12.5" fontWeight="700" fill="#182230">{title}{unit ? ` (${unit})` : ''}</text>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={padL} y1={yOf(t)} x2={W - padR} y2={yOf(t)} stroke="#e8edf3" strokeWidth="1" />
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
                  <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1e293b">{v}</text>
                </g>
              )
            })}
            <text x={cx} y={H - padB + 18} textAnchor="middle" fontSize="11" fontWeight="650" fill="#334155">{cat}</text>
          </g>
        )
      })}
      <g transform={`translate(${padL}, ${H - 16})`}>
        {series.map((s, si) => {
          const color = s.color || SERIES_COLORS[si % SERIES_COLORS.length]
          return (
            <g key={s.name} transform={`translate(${si * 135}, 0)`}>
              <rect x="0" y="-9" width="12" height="10" rx="2" fill={color} />
              <text x="18" y="0" fontSize="11" fill="#334155">{s.name}</text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function PieChartsSvg({ spec }) {
  const { title, pies = [] } = spec
  const W = 620
  const H = 268
  const r = 68

  const renderPie = (pie, cx, cy) => {
    const total = pie.slices.reduce((a, b) => a + b.value, 0) || 100
    let acc = -Math.PI / 2
    return (
      <g key={pie.label}>
        <text x={cx} y={42} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182230">{pie.label}</text>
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
          const lx = cx + r * 0.62 * Math.cos(mid)
          const ly = cy + r * 0.62 * Math.sin(mid)
          const color = sl.color || SERIES_COLORS[idx % SERIES_COLORS.length]
          return (
            <g key={sl.name}>
              <path
                d={`M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`}
                fill={color}
                stroke="#ffffff"
                strokeWidth="1.8"
              />
              {sl.value >= 8 && (
                <text x={lx} y={ly + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                  {sl.value}%
                </text>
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
        ? renderPie(pies[0], 210, 134)
        : pies.slice(0, 2).map((p, idx) => renderPie(p, idx === 0 ? 175 : 445, 132))}
      <g transform="translate(24, 232)">
        {legendItems.map((sl, idx) => {
          const color = sl.color || SERIES_COLORS[idx % SERIES_COLORS.length]
          const col = idx % 3
          const row = Math.floor(idx / 3)
          return (
            <g key={sl.name} transform={`translate(${col * 195}, ${row * 18})`}>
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
  const H = rows === 2 ? 256 : 168
  const perRow = rows === 2 ? Math.ceil(steps.length / 2) : steps.length
  const boxW = Math.min(132, Math.floor((W - 60 - (perRow - 1) * 28) / perRow))
  const boxH = 66

  const coords = steps.map((_, idx) => {
    const r = idx < perRow ? 0 : 1
    const c = r === 0 ? idx : (perRow - 1 - (idx - perRow))
    const x = 30 + c * (boxW + 28)
    const y = r === 0 ? 48 : 148
    return { x, y, r, c }
  })

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <defs>
        <marker id="ie2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#285bc0" />
        </marker>
      </defs>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#ffffff" />
      <text x="20" y="24" fontSize="12.5" fontWeight="700" fill="#182230">{title}</text>
      {steps.map((step, i) => {
        const { x, y } = coords[i]
        const next = coords[i + 1]
        return (
          <g key={step.label}>
            <rect x={x} y={y} width={boxW} height={boxH} rx="8" fill="#f5f8ff" stroke="#285bc0" strokeWidth="1.5" />
            <text x={x + 10} y={y + 18} fontSize="10" fontWeight="700" fill="#285bc0">STAGE {i + 1}</text>
            <text x={x + 10} y={y + 36} fontSize="11.5" fontWeight="700" fill="#182230">{step.label}</text>
            {step.detail && (
              <text x={x + 10} y={y + 52} fontSize="9.8" fill="#526174">{step.detail}</text>
            )}
            {next && (
              next.r === coords[i].r ? (
                next.x > x ? (
                  <line x1={x + boxW + 2} y1={y + boxH / 2} x2={next.x - 4} y2={next.y + boxH / 2} stroke="#285bc0" strokeWidth="1.8" markerEnd="url(#ie2-arr)" />
                ) : (
                  <line x1={x - 2} y1={y + boxH / 2} x2={next.x + boxW + 4} y2={next.y + boxH / 2} stroke="#285bc0" strokeWidth="1.8" markerEnd="url(#ie2-arr)" />
                )
              ) : (
                <line x1={x + boxW / 2} y1={y + boxH + 2} x2={next.x + boxW / 2} y2={next.y - 4} stroke="#285bc0" strokeWidth="1.8" markerEnd="url(#ie2-arr)" />
              )
            )}
          </g>
        )
      })}
      {cyclic && coords.length > 1 && (
        <path
          d={`M ${coords[coords.length - 1].x + boxW / 2} ${coords[coords.length - 1].y + boxH} L ${coords[coords.length - 1].x + boxW / 2} ${H - 14} L ${coords[0].x + boxW / 2} ${H - 14} L ${coords[0].x + boxW / 2} ${coords[0].y + boxH + 4}`}
          fill="none"
          stroke="#246b4b"
          strokeWidth="1.6"
          strokeDasharray="5 3"
          markerEnd="url(#ie2-arr)"
        />
      )}
    </svg>
  )
}

function MapComparisonSvg({ spec }) {
  const { title, panels = [] } = spec
  const W = 640
  const H = 278

  const toneFill = {
    water: { fill: '#e5f1fb', stroke: '#285bc0', text: '#1d448f' },
    green: { fill: '#eaf5ee', stroke: '#246b4b', text: '#1e563c' },
    build: { fill: '#f3f5f8', stroke: '#475569', text: '#1e293b' },
    new: { fill: '#edf3ff', stroke: '#285bc0', text: '#1d448f' },
    road: { fill: '#e6e8ec', stroke: '#94a3b8', text: '#475569' },
    accent: { fill: '#fff5e3', stroke: '#b86b2c', text: '#8b4a16' },
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#ffffff" />
      <text x="18" y="22" fontSize="12.5" fontWeight="700" fill="#182230">{title}</text>
      {panels.slice(0, 2).map((panel, pi) => {
        const ox = pi === 0 ? 18 : 332
        return (
          <g key={panel.label} transform={`translate(${ox}, 36)`}>
            <rect x="0" y="0" width="290" height="224" rx="8" fill="#fbfcfd" stroke="#cbd5e1" strokeWidth="1.4" />
            <text x="12" y="20" fontSize="11.5" fontWeight="700" fill="#182230">{panel.label}</text>
            <text x="272" y="20" textAnchor="end" fontSize="10" fontWeight="700" fill="#285bc0">N ^</text>
            {(panel.zones || []).map((z) => {
              const style = toneFill[z.tone] || toneFill.build
              return (
                <g key={`${panel.label}-${z.label}-${z.x}`}>
                  <rect x={z.x} y={z.y} width={z.w} height={z.h} rx="4" fill={style.fill} stroke={style.stroke} strokeWidth="1.3" />
                  <text x={z.x + z.w / 2} y={z.y + z.h / 2 + 3.5} textAnchor="middle" fontSize="9.8" fontWeight="650" fill={style.text}>
                    {z.label}
                  </text>
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}

function ListeningSiteMapSvg({ spec }) {
  const { title, entranceLabel = 'Main Entrance (South)', landmarks = [], spots = [], paths = [] } = spec
  const W = 640
  const H = 370
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
      <rect x="0" y="0" width={W} height={H} rx="8" fill="#fbfcfd" />
      <text x="20" y="22" fontSize="12" fontWeight="700" fill="#182230">{title}</text>
      {/* Compass rose */}
      <g transform="translate(592, 54)">
        <circle cx="0" cy="0" r="21" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
        <line x1="0" y1="-14" x2="0" y2="14" stroke="#285bc0" strokeWidth="1.5" />
        <line x1="-14" y1="0" x2="14" y2="0" stroke="#94a3b8" strokeWidth="1" />
        <polygon points="0,-15 -4,-6 4,-6" fill="#285bc0" />
        <text x="0" y="-24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#285bc0">N</text>
        <text x="26" y="4" textAnchor="middle" fontSize="9.5" fill="#64748b">E</text>
        <text x="-26" y="4" textAnchor="middle" fontSize="9.5" fill="#64748b">W</text>
        <text x="0" y="33" textAnchor="middle" fontSize="9.5" fill="#64748b">S</text>
      </g>
      <rect x="34" y="34" width="510" height="284" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="1.8" />
      {paths.map((d, idx) => (
        <path key={idx} d={d} fill="none" stroke="#e2e8f0" strokeWidth="11" strokeLinejoin="round" />
      ))}
      {landmarks.map((lm) => (
        <g key={lm.label}>
          {lm.shape === 'ellipse' ? (
            <ellipse cx={lm.x + lm.w / 2} cy={lm.y + lm.h / 2} rx={lm.w / 2} ry={lm.h / 2} fill={lm.fill || '#e5f1fb'} stroke={lm.stroke || '#285bc0'} strokeWidth="1.6" />
          ) : (
            <rect x={lm.x} y={lm.y} width={lm.w} height={lm.h} rx="5" fill={lm.fill || '#f8fafc'} stroke={lm.stroke || '#94a3b8'} strokeWidth="1.4" />
          )}
          <text x={lm.x + lm.w / 2} y={lm.y + lm.h / 2 + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={lm.text || '#1e293b'}>
            {lm.label}
          </text>
        </g>
      ))}
      {spots.map((sp) => (
        <g key={sp.letter}>
          <rect x={sp.x} y={sp.y} width={sp.w || 76} height={sp.h || 44} rx="6" fill="#edf3ff" stroke="#285bc0" strokeWidth="1.8" />
          <text x={sp.x + (sp.w || 76) / 2} y={sp.y + (sp.h || 44) / 2 + 5} textAnchor="middle" fontSize="14.5" fontWeight="800" fill="#1d448f">
            {sp.letter}
          </text>
        </g>
      ))}
      <rect x="218" y="308" width="146" height="24" rx="5" fill="#285bc0" />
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

export function IeltsVisual({ visual }) {
  if (!visual) return null
  if (visual.kind === 'mixed' && Array.isArray(visual.parts)) {
    return (
      <div className="ie2-visual-mixed">
        {visual.parts.map((part, idx) => (
          <IeltsVisual key={idx} visual={part} />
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
      {visual.kind === 'listening-map' && <ListeningSiteMapSvg spec={visual} />}
      {visual.kind === 'table' && <DataTableView spec={visual} />}
      {visual.caption && <figcaption>{visual.caption}</figcaption>}
    </figure>
  )
}
