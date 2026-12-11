import React from 'react'

/* ==========================================================================
   Shared Geometric Primitives & Cohesive Artico Vector Palette
   Standard viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

export const VV_PALETTE = {
  ink: '#1e2f47',
  inkSoft: '#435b7a',
  muted: '#7d93b0',
  line: '#c9d8eb',
  blue: '#285bcc',
  blueBright: '#3b82f6',
  bluePale: '#dbeafe',
  skyLight: '#eaf3ff',
  teal: '#0d9488',
  tealLight: '#ccfbf1',
  green: '#16a34a',
  greenSoft: '#bbf7d0',
  amber: '#f59e0b',
  amberLight: '#fef3c7',
  sun: '#fbbf24',
  coral: '#ef4444',
  coralSoft: '#fecaca',
  orange: '#f97316',
  purple: '#7c3aed',
  purpleSoft: '#ede9fe',
  rose: '#ec4899',
  sand: '#f5ead6',
  wood: '#b47b4c',
  woodDark: '#85532c',
  skin: '#fbd3b4',
  skinDeep: '#dfa378',
  white: '#ffffff',
  paper: '#f8fafc',
  night: '#0f1d3a',
  twilight: '#312e81',
}

export const ST = {
  stroke: '#1e2f47',
  strokeWidth: 2.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const ST_THIN = {
  stroke: '#1e2f47',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function VocabSvgCanvas({ children, bg = '#f4f8fd' }) {
  return (
    <svg
      className="vv-svg"
      viewBox="0 0 304 192"
      fill="none"
      aria-hidden="true"
    >
      <rect width="304" height="192" fill={bg} />
      {children}
    </svg>
  )
}

export function GroundShadow({ cx = 152, cy = 164, rx = 62, ry = 9, opacity = 0.09 }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#0f172a" opacity={opacity} />
}

export function StarFourPoint({ cx, cy, r = 7, fill = '#fde68a', className = '' }) {
  const k = r * 0.32
  const d = `M ${cx} ${cy - r} Q ${cx + k} ${cy - k} ${cx + r} ${cy} Q ${cx + k} ${cy + k} ${cx} ${cy + r} Q ${cx - k} ${cy + k} ${cx - r} ${cy} Q ${cx - k} ${cy - k} ${cx} ${cy - r} Z`
  return <path d={d} fill={fill} className={className ? `vv-box ${className}` : undefined} />
}

export function SunWithRays({ cx, cy, r = 22, rayLen = 9, rays = 8, fill = '#fbbf24', rayColor = '#f59e0b', className = '', rayClass = 'vv-anim-rays' }) {
  return (
    <g className={className}>
      <g className={`vv-pivot ${rayClass}`} style={{ transformOrigin: `${cx}px ${cy}px` }}>
        {Array.from({ length: rays }, (_, i) => {
          const a = (i * Math.PI * 2) / rays
          const x1 = cx + Math.cos(a) * (r + 5)
          const y1 = cy + Math.sin(a) * (r + 5)
          const x2 = cx + Math.cos(a) * (r + 5 + rayLen)
          const y2 = cy + Math.sin(a) * (r + 5 + rayLen)
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke={rayColor}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )
        })}
      </g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={rayColor} strokeWidth="2.2" />
      <path
        d={`M ${cx - r * 0.52} ${cy - r * 0.32} A ${r * 0.62} ${r * 0.62} 0 0 1 ${cx + r * 0.25} ${cy - r * 0.62}`}
        stroke="#fef9c3"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.75"
      />
    </g>
  )
}

export function CrescentMoon({ cx, cy, r = 20, fill = '#fef08a', stroke = '#eab308' }) {
  const d = `M ${cx + r * 0.25} ${cy - r * 0.95} A ${r} ${r} 0 1 0 ${cx + r * 0.88} ${cy + r * 0.45} A ${r * 0.82} ${r * 0.82} 0 1 1 ${cx + r * 0.25} ${cy - r * 0.95} Z`
  return <path d={d} fill={fill} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
}

export function AnalogClockDial({
  cx = 152,
  cy = 96,
  r = 54,
  hourAngle = -60,
  minuteAngle = 0,
  secondAngle = null,
  animateSecond = false,
  animateMinute = false,
  rimColor = '#285bcc',
  faceFill = '#ffffff',
  sectorStart = null,
  sectorEnd = null,
  sectorFill = 'rgba(59, 130, 246, 0.18)',
}) {
  const polar = (deg, rad) => {
    const a = ((deg - 90) * Math.PI) / 180
    return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)]
  }

  let sectorPath = null
  if (sectorStart !== null && sectorEnd !== null) {
    const [x1, y1] = polar(sectorStart, r - 6)
    const [x2, y2] = polar(sectorEnd, r - 6)
    const largeArc = Math.abs(sectorEnd - sectorStart) > 180 ? 1 : 0
    sectorPath = `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r - 6} ${r - 6} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`
  }

  const [hx, hy] = polar(hourAngle, r * 0.5)
  const [mx, my] = polar(minuteAngle, r * 0.74)
  const [sx, sy] = secondAngle !== null ? polar(secondAngle, r * 0.8) : [cx, cy - r * 0.8]

  return (
    <g>
      <circle cx={cx} cy={cy + 4} r={r} fill="#0f172a" opacity="0.08" />
      <circle cx={cx} cy={cy} r={r} fill={faceFill} stroke={rimColor} strokeWidth="4.2" />
      <circle cx={cx} cy={cy} r={r - 5} fill="none" stroke="#dbeafe" strokeWidth="1.4" />
      {sectorPath && <path d={sectorPath} fill={sectorFill} />}

      {Array.from({ length: 12 }, (_, i) => {
        const deg = i * 30
        const major = i % 3 === 0
        const [x1, y1] = polar(deg, r - (major ? 12 : 9))
        const [x2, y2] = polar(deg, r - 5)
        return (
          <line
            key={i}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke={major ? '#1e2f47' : '#94a3b8'}
            strokeWidth={major ? 2.6 : 1.5}
            strokeLinecap="round"
          />
        )
      })}

      {/* Hour hand */}
      <line
        x1={cx}
        y1={cy}
        x2={hx.toFixed(1)}
        y2={hy.toFixed(1)}
        stroke="#1e2f47"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Minute hand */}
      <g
        className={animateMinute ? 'vv-pivot vv-anim-clock-min' : undefined}
        style={animateMinute ? { transformOrigin: `${cx}px ${cy}px` } : undefined}
      >
        <line
          x1={cx}
          y1={cy}
          x2={mx.toFixed(1)}
          y2={my.toFixed(1)}
          stroke="#285bcc"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Optional Second hand */}
      {(secondAngle !== null || animateSecond) && (
        <g
          className={animateSecond ? 'vv-pivot vv-anim-clock-sec' : undefined}
          style={animateSecond ? { transformOrigin: `${cx}px ${cy}px` } : undefined}
        >
          <line
            x1={cx}
            y1={cy + 8}
            x2={sx.toFixed(1)}
            y2={sy.toFixed(1)}
            stroke="#ef4444"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </g>
      )}

      <circle cx={cx} cy={cy} r="4.5" fill="#1e2f47" />
      <circle cx={cx} cy={cy} r="2" fill="#ffffff" />
    </g>
  )
}

export function DirectionArrow({ x1, y1, x2, y2, color = '#285bcc', width = 3.2, head = 8, className = '' }) {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const p1x = x2 - head * Math.cos(angle - Math.PI / 6)
  const p1y = y2 - head * Math.sin(angle - Math.PI / 6)
  const p2x = x2 - head * Math.cos(angle + Math.PI / 6)
  const p2y = y2 - head * Math.sin(angle + Math.PI / 6)
  return (
    <g className={className}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${x2} ${y2} L ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}
