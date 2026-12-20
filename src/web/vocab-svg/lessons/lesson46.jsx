import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 46: Maps and directions (72 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   Zero leaked English words in <text>; zero em dashes.
   ========================================================================== */

function MapPin({ x, y, scale = 1, fill = '#ef4444', stroke = '#1e2f47', dot = '#ffffff', className = '' }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      className={className || undefined}
    >
      <path
        d="M 0 0 C -9 -10 -15 -18 -15 -26 A 15 15 0 1 1 15 -26 C 15 -18 9 -10 0 0 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="-26" r="5.5" fill={dot} stroke={stroke} strokeWidth="1.8" />
    </g>
  )
}

function TreePin({ x, y, scale = 1, fill = '#22c55e', dark = '#15803d' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-2.5" y="-2" width="5" height="9" rx="1.5" fill="#85532c" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="0" cy="-11" r="10.5" fill={fill} stroke="#1e2f47" strokeWidth="2" />
      <path d="M -6 -15 A 7 7 0 0 1 4 -18" stroke="#bbf7d0" strokeWidth="2" strokeLinecap="round" />
      <path d="M 4 -4 A 9 9 0 0 0 9 -11" stroke={dark} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
    </g>
  )
}

function HouseFront({
  x,
  y,
  w = 68,
  h = 52,
  wall = '#ffffff',
  roof = '#ef4444',
  door = '#285bcc',
  accentStroke = '#1e2f47',
  highlight = false,
}) {
  const hw = w / 2
  return (
    <g>
      {highlight && (
        <rect
          x={x - hw - 6}
          y={y - h - 22}
          width={w + 12}
          height={h + 28}
          rx="12"
          fill="#fef08a"
          opacity="0.45"
        />
      )}
      <rect
        x={x - hw}
        y={y - h}
        width={w}
        height={h}
        rx="5"
        fill={wall}
        stroke={accentStroke}
        strokeWidth="2.3"
      />
      <path
        d={`M ${x - hw - 6} ${y - h + 2} L ${x} ${y - h - 20} L ${x + hw + 6} ${y - h + 2} Z`}
        fill={roof}
        stroke={accentStroke}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect
        x={x - 9}
        y={y - 24}
        width="18"
        height="24"
        rx="3"
        fill={door}
        stroke={accentStroke}
        strokeWidth="2"
      />
      <circle cx={x + 5} cy={y - 12} r="1.6" fill="#fde68a" />
      <rect
        x={x - hw + 8}
        y={y - h + 10}
        width="14"
        height="13"
        rx="2.5"
        fill="#dbeafe"
        stroke={accentStroke}
        strokeWidth="1.8"
      />
      <rect
        x={x + hw - 22}
        y={y - h + 10}
        width="14"
        height="13"
        rx="2.5"
        fill="#dbeafe"
        stroke={accentStroke}
        strokeWidth="1.8"
      />
    </g>
  )
}

function TopDownCar({ x, y, angle = 0, body = '#3b82f6', roof = '#dbeafe', blinkLeft = false, blinkRight = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x="-11" y="-19" width="22" height="38" rx="7" fill={body} stroke="#1e2f47" strokeWidth="2.1" />
      <rect x="-8" y="-10" width="16" height="19" rx="4" fill={roof} stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="-7" cy="-17" r="2.2" fill="#fef08a" />
      <circle cx="7" cy="-17" r="2.2" fill="#fef08a" />
      <rect x="-8" y="15" width="5" height="2.6" rx="1" fill="#ef4444" />
      <rect x="3" y="15" width="5" height="2.6" rx="1" fill="#ef4444" />
      {blinkLeft && (
        <circle cx="-11" cy="-16" r="4.5" fill="#fbbf24" className="vv-box vv-anim-twinkle" />
      )}
      {blinkRight && (
        <circle cx="11" cy="-16" r="4.5" fill="#fbbf24" className="vv-box vv-anim-twinkle" />
      )}
    </g>
  )
}

function SideCar({ x, y, dir = 1, body = '#ef4444', className = '' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${dir} 1)`} className={className || undefined}>
      <path
        d="M -24 4 L -20 -8 L -8 -17 L 10 -17 L 20 -7 L 26 -5 L 26 6 L -24 6 Z"
        fill={body}
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M -14 -7 L -6 -14 L 8 -14 L 15 -7 Z"
        fill="#dbeafe"
        stroke="#1e2f47"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="-13" cy="6" r="6" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="-13" cy="6" r="2.4" fill="#cbd5e1" />
      <circle cx="14" cy="6" r="6" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="14" cy="6" r="2.4" fill="#cbd5e1" />
      <circle cx="24" cy="-1" r="2.3" fill="#fef08a" />
    </g>
  )
}

function CompassRoseDiagram({ uid, deg, isDiagonal = false, accent = '#ef4444', edgeDecor = null }) {
  const cx = 152
  const cy = 96
  const rOuter = 49
  const rad = ((deg - 90) * Math.PI) / 180
  const tx = cx + Math.cos(rad) * (rOuter + 2)
  const ty = cy + Math.sin(rad) * (rOuter + 2)
  const tipX = cx + Math.cos(rad) * (rOuter - 2)
  const tipY = cy + Math.sin(rad) * (rOuter - 2)

  // Highlight active cardinal letters (for diagonals, highlight both adjacent cardinals)
  const activeCardinals = new Set(
    deg === 0
      ? ['N']
      : deg === 90
        ? ['E']
        : deg === 180
          ? ['S']
          : deg === 270
            ? ['W']
            : deg === 45
              ? ['N', 'E']
              : deg === 135
                ? ['S', 'E']
                : deg === 225
                  ? ['S', 'W']
                  : ['N', 'W'],
  )

  // Quadrant arc for intercardinal directions
  let sectorPath = null
  if (isDiagonal) {
    const startDeg = deg - 45
    const endDeg = deg + 45
    const a1 = ((startDeg - 90) * Math.PI) / 180
    const a2 = ((endDeg - 90) * Math.PI) / 180
    const rSec = 38
    const x1 = cx + Math.cos(a1) * rSec
    const y1 = cy + Math.sin(a1) * rSec
    const x2 = cx + Math.cos(a2) * rSec
    const y2 = cy + Math.sin(a2) * rSec
    sectorPath = `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rSec} ${rSec} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`
  }

  const leftPerp = rad - Math.PI / 2
  const rightPerp = rad + Math.PI / 2
  const w = 9.5
  const lx = cx + Math.cos(leftPerp) * w
  const ly = cy + Math.sin(leftPerp) * w
  const rx = cx + Math.cos(rightPerp) * w
  const ry = cy + Math.sin(rightPerp) * w

  return (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-mapclip`}>
          <rect x="26" y="14" width="252" height="164" rx="16" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={181} rx={108} ry={7} opacity={0.08} />
      <g clipPath={`url(#${uid}-mapclip)`}>
        <rect x="26" y="14" width="252" height="164" rx="16" fill="#eaf3ff" />
        {/* Subtle map landmass patches */}
        <path d="M 26 42 Q 66 36 82 62 Q 92 86 64 110 Q 44 122 26 114 Z" fill="#dcfce7" opacity="0.8" />
        <path d="M 278 52 Q 238 46 226 76 Q 218 106 248 128 Q 264 138 278 132 Z" fill="#dcfce7" opacity="0.8" />
        {/* Cartographic lat/lon grid */}
        {[54, 96, 138].map((gy) => (
          <line key={gy} x1="26" y1={gy} x2="278" y2={gy} stroke="#cbd5e1" strokeWidth="1.1" strokeDasharray="4 4" />
        ))}
        {[90, 152, 214].map((gx) => (
          <line key={gx} x1={gx} y1="14" x2={gx} y2="178" stroke="#cbd5e1" strokeWidth="1.1" strokeDasharray="4 4" />
        ))}
        {edgeDecor}
      </g>
      <rect x="26" y="14" width="252" height="164" rx="16" fill="none" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Compass ring */}
      <circle cx={cx} cy={cy} r={rOuter} fill="#ffffff" fillOpacity="0.94" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx={cx} cy={cy} r={rOuter - 6} fill="none" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Authentic N / E / S / W cardinal compass symbols */}
      {[
        { lbl: 'N', x: cx, y: 34 },
        { lbl: 'E', x: cx + 65, y: cy + 5 },
        { lbl: 'S', x: cx, y: 168 },
        { lbl: 'W', x: cx - 65, y: cy + 5 },
      ].map((c) => {
        const isAct = activeCardinals.has(c.lbl)
        return (
          <text
            key={c.lbl}
            x={c.x}
            y={c.y}
            textAnchor="middle"
            fill={isAct ? accent : '#64748b'}
            fontSize={isAct ? '15.5' : '12.5'}
            fontWeight="900"
          >
            {c.lbl}
          </text>
        )
      })}

      {sectorPath && <path d={sectorPath} fill={accent} opacity="0.18" />}

      {/* Muted 8-point base compass star */}
      {[45, 135, 225, 315].map((d) => {
        const a = ((d - 90) * Math.PI) / 180
        const px = cx + Math.cos(a) * 29
        const py = cy + Math.sin(a) * 29
        const p1x = cx + Math.cos(a - Math.PI / 2) * 4.5
        const p1y = cy + Math.sin(a - Math.PI / 2) * 4.5
        const p2x = cx + Math.cos(a + Math.PI / 2) * 4.5
        const p2y = cy + Math.sin(a + Math.PI / 2) * 4.5
        return (
          <polygon
            key={d}
            points={`${cx},${cy} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`}
            fill="#e2e8f0"
            stroke="#94a3b8"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        )
      })}
      {[0, 90, 180, 270].map((d) => {
        const a = ((d - 90) * Math.PI) / 180
        const px = cx + Math.cos(a) * 39
        const py = cy + Math.sin(a) * 39
        const p1x = cx + Math.cos(a - Math.PI / 2) * 6.5
        const p1y = cy + Math.sin(a - Math.PI / 2) * 6.5
        const p2x = cx + Math.cos(a + Math.PI / 2) * 6.5
        const p2y = cy + Math.sin(a + Math.PI / 2) * 6.5
        return (
          <polygon
            key={d}
            points={`${cx},${cy} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`}
            fill="#cbd5e1"
            stroke="#64748b"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        )
      })}

      {/* Active highlighted faceted pointer blade */}
      <polygon
        points={`${cx},${cy} ${lx.toFixed(1)},${ly.toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)}`}
        fill={accent}
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <polygon
        points={`${cx},${cy} ${tipX.toFixed(1)},${tipY.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}`}
        fill="#1e2f47"
        fillOpacity="0.22"
      />
      <polygon
        points={`${cx},${cy} ${tipX.toFixed(1)},${tipY.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}`}
        fill={accent}
        fillOpacity="0.76"
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Center cap */}
      <circle cx={cx} cy={cy} r="6" fill="#1e2f47" />
      <circle cx={cx} cy={cy} r="2.5" fill="#ffffff" />

      {/* Glowing beacon at target rim direction */}
      <circle cx={tx.toFixed(1)} cy={ty.toFixed(1)} r="10" fill={accent} opacity="0.32" className="vv-box vv-anim-pulse-ring" />
      <circle cx={tx.toFixed(1)} cy={ty.toFixed(1)} r="5.2" fill={accent} stroke="#ffffff" strokeWidth="2" />
    </VocabSvgCanvas>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Compass directions (8 terms)
     ======================================================================== */
  north: (uid) => (
    <CompassRoseDiagram
      uid={uid}
      deg={0}
      accent="#ef4444"
      edgeDecor={
        <g>
          {/* Snowy northern peaks along top edge */}
          <polygon points="44,34 62,16 80,34" fill="#bae6fd" stroke="#64748b" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="56,22 62,16 68,22" fill="#ffffff" />
          <polygon points="222,34 242,16 262,34" fill="#bae6fd" stroke="#64748b" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="235,22 242,16 249,22" fill="#ffffff" />
          <StarFourPoint cx={196} cy={28} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
        </g>
      }
    />
  ),

  east: (uid) => (
    <CompassRoseDiagram
      uid={uid}
      deg={90}
      accent="#f59e0b"
      edgeDecor={
        <g>
          {/* Rising golden glow on eastern right horizon */}
          <circle cx="276" cy="96" r="34" fill="#fde68a" opacity="0.55" className="vv-box vv-anim-dawn-glow" />
          <circle cx="276" cy="96" r="18" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.8" />
        </g>
      }
    />
  ),

  south: (uid) => (
    <CompassRoseDiagram
      uid={uid}
      deg={180}
      accent="#f97316"
      edgeDecor={
        <g className="vv-anim-wave">
          {/* Warm southern coast waves along bottom edge */}
          <path d="M 38 166 Q 58 158 78 166 T 118 166" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M 186 166 Q 206 158 226 166 T 266 166" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>
      }
    />
  ),

  west: (uid) => (
    <CompassRoseDiagram
      uid={uid}
      deg={270}
      accent="#285bcc"
      edgeDecor={
        <g>
          {/* Western dusk horizon glow on left edge */}
          <circle cx="28" cy="96" r="32" fill="#fecdd3" opacity="0.55" className="vv-box vv-anim-dusk-fade" />
          <circle cx="28" cy="96" r="16" fill="#fb7185" stroke="#e11d48" strokeWidth="1.8" />
        </g>
      }
    />
  ),

  northeast: (uid) => (
    <CompassRoseDiagram
      uid={uid}
      deg={45}
      isDiagonal
      accent="#0d9488"
      edgeDecor={
        <g>
          <path d="M 218 14 L 278 14 L 278 74 Z" fill="#ccfbf1" opacity="0.65" />
          <StarFourPoint cx={256} cy={34} r={6.5} fill="#0d9488" className="vv-anim-twinkle" />
        </g>
      }
    />
  ),

  northwest: (uid) => (
    <CompassRoseDiagram
      uid={uid}
      deg={315}
      isDiagonal
      accent="#7c3aed"
      edgeDecor={
        <g>
          <path d="M 26 14 L 86 14 L 26 74 Z" fill="#ede9fe" opacity="0.7" />
          <StarFourPoint cx={48} cy={34} r={6.5} fill="#7c3aed" className="vv-anim-twinkle" />
        </g>
      }
    />
  ),

  southeast: (uid) => (
    <CompassRoseDiagram
      uid={uid}
      deg={135}
      isDiagonal
      accent="#16a34a"
      edgeDecor={
        <g>
          <path d="M 278 118 L 278 178 L 218 178 Z" fill="#bbf7d0" opacity="0.65" />
          <StarFourPoint cx={256} cy={158} r={6.5} fill="#16a34a" className="vv-anim-twinkle" />
        </g>
      }
    />
  ),

  southwest: (uid) => (
    <CompassRoseDiagram
      uid={uid}
      deg={225}
      isDiagonal
      accent="#ec4899"
      edgeDecor={
        <g>
          <path d="M 26 118 L 26 178 L 86 178 Z" fill="#fce7f3" opacity="0.75" />
          <StarFourPoint cx={48} cy={158} r={6.5} fill="#ec4899" className="vv-anim-twinkle" />
        </g>
      }
    />
  ),

  /* ========================================================================
     Group 1: Position and direction (22 terms)
     ======================================================================== */
  'across from': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Horizontal street dividing top sidewalk and bottom sidewalk */}
      <rect x="18" y="76" width="268" height="44" rx="6" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="28" y1="98" x2="276" y2="98" stroke="#fbbf24" strokeWidth="2.6" strokeDasharray="10 8" />
      {/* Crosswalk stripes in middle */}
      {[82, 91, 100, 109].map((cy) => (
        <rect key={cy} x="138" y={cy} width="28" height="5" rx="1.5" fill="#f8fafc" opacity="0.85" />
      ))}

      {/* Top target building directly across the street */}
      <HouseFront x={152} y={70} w={74} h={40} wall="#fff7ed" roof="#ef4444" door="#f59e0b" highlight />
      {/* Bottom reference building */}
      <HouseFront x={152} y={176} w={70} h={38} wall="#e2e8f0" roof="#64748b" door="#334155" />

      {/* Crossing focal arrow pointing across the street */}
      <DirectionArrow x1={152} y1={126} x2={152} y2={66} color="#ef4444" width={4} head={10} className="vv-anim-slide-up" />
      <circle cx="152" cy="130" r="5.5" fill="#285bcc" stroke="#ffffff" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  ahead: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Horizon ground & perspective road narrowing ahead */}
      <rect x="0" y="72" width="304" height="120" fill="#dcfce7" />
      <polygon points="130,72 174,72 246,192 58,192" fill="#475569" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="152" y1="78" x2="152" y2="186" stroke="#f8fafc" strokeWidth="3" strokeDasharray="12 10" />

      {/* Glowing destination pin straight ahead on horizon */}
      <circle cx="152" cy="42" r="22" fill="#fbbf24" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <MapPin x={152} y={68} scale={1.1} fill="#ef4444" className="vv-box vv-anim-bounce" />

      {/* Stationary viewer puck in foreground looking ahead */}
      <circle cx="152" cy="168" r="11" fill="#285bcc" stroke="#ffffff" strokeWidth="2.8" />
      <DirectionArrow x1={152} y1={148} x2={152} y2={98} color="#38bdf8" width={3.6} head={9} />
    </VocabSvgCanvas>
  ),

  behind: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={86} ry={9} />
      {/* Highlighted object peeking out from BEHIND the house */}
      <circle cx="182" cy="54" r="28" fill="#fef08a" opacity="0.65" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-box vv-anim-float">
        <circle cx="184" cy="48" r="14" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 168 88 C 168 68 200 68 200 88 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
      </g>
      <DirectionArrow x1={234} y1={34} x2={202} y2={46} color="#ef4444" width={3.4} head={8} />

      {/* Foreground house occluding the lower half of the target behind it */}
      <HouseFront x={144} y={160} w={106} h={74} wall="#ffffff" roof="#475569" door="#64748b" />
    </VocabSvgCanvas>
  ),

  between: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={124} ry={8} />
      <line x1="18" y1="156" x2="286" y2="156" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

      {/* Left muted building */}
      <HouseFront x={60} y={154} w={58} h={52} wall="#e2e8f0" roof="#64748b" door="#475569" />
      {/* Right muted building */}
      <HouseFront x={244} y={154} w={58} h={52} wall="#e2e8f0" roof="#64748b" door="#475569" />

      {/* Highlighted middle building BETWEEN the two */}
      <HouseFront x={152} y={154} w={62} h={56} wall="#fffbeb" roof="#ef4444" door="#285bcc" highlight />
      <MapPin x={152} y={68} scale={0.85} fill="#ef4444" className="vv-box vv-anim-bounce" />

      {/* Dual inward arrows showing "between" */}
      <DirectionArrow x1={96} y1={124} x2={116} y2={124} color="#285bcc" width={3.2} head={7} />
      <DirectionArrow x1={208} y1={124} x2={188} y2={124} color="#285bcc" width={3.2} head={7} />
    </VocabSvgCanvas>
  ),

  'go ahead': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Straight vertical lane with open green signal */}
      <rect x="104" y="14" width="96" height="164" rx="8" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="152" y1="22" x2="152" y2="170" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="10 10" />

      {/* Green proceed signal beside road */}
      <rect x="52" y="42" width="32" height="54" rx="9" fill="#1e2f47" />
      <circle cx="68" cy="56" r="7" fill="#475569" />
      <circle cx="68" cy="80" r="8" fill="#22c55e" />
      <circle cx="68" cy="80" r="13" fill="#22c55e" opacity="0.35" className="vv-box vv-anim-pulse-ring" />

      {/* Bold forward arrow + animated car moving ahead */}
      <DirectionArrow x1={152} y1={102} x2={152} y2={34} color="#4ade80" width={5} head={12} />
      <g className="vv-anim-slide-up">
        <TopDownCar x={152} y={136} angle={0} body="#3b82f6" />
      </g>
    </VocabSvgCanvas>
  ),

  'go left': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Y/T road fork where traveler chooses the left branch */}
      <path
        d="M 152 178 L 152 104 L 46 58 M 152 104 L 258 58"
        stroke="#cbd5e1"
        strokeWidth="38"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 152 178 L 152 104 L 46 58"
        stroke="#334155"
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 152 168 L 152 104 L 64 66"
        stroke="#38bdf8"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="8 6"
      />
      <DirectionArrow x1={128} y1={94} x2={60} y2={64} color="#fbbf24" width={4.5} head={11} className="vv-anim-slide-left" />
      <circle cx="152" cy="158" r="8" fill="#3b82f6" stroke="#ffffff" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'go past': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Shop on top side of street while car drives continuously past it */}
      <HouseFront x={144} y={96} w={74} h={48} wall="#f8fafc" roof="#94a3b8" door="#64748b" />
      <rect x="16" y="108" width="272" height="48" rx="6" fill="#475569" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="26" y1="132" x2="278" y2="132" stroke="#e2e8f0" strokeWidth="2.4" strokeDasharray="12 10" />

      {/* Continuous motion arrow passing right past the building */}
      <DirectionArrow x1={38} y1="150" x2={266} y2="150" color="#38bdf8" width={4} head={10} />
      <SideCar x={176} y={128} dir={1} body="#ef4444" className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'go right': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Y/T road fork where traveler chooses the right branch */}
      <path
        d="M 152 178 L 152 104 L 46 58 M 152 104 L 258 58"
        stroke="#cbd5e1"
        strokeWidth="38"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 152 178 L 152 104 L 258 58"
        stroke="#334155"
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 152 168 L 152 104 L 240 66"
        stroke="#4ade80"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="8 6"
      />
      <DirectionArrow x1={176} y1={94} x2={244} y2={64} color="#fbbf24" width={4.5} head={11} className="vv-anim-slide-right" />
      <circle cx="152" cy="158" r="8" fill="#16a34a" stroke="#ffffff" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'go straight on': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Overhead map with two cross streets; puck actively drives straight up */}
      <rect x="24" y="16" width="256" height="160" rx="14" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Two minor horizontal cross streets */}
      <rect x="26" y="56" width="252" height="22" fill="#94a3b8" />
      <rect x="26" y="114" width="252" height="22" fill="#94a3b8" />
      {/* Central main road */}
      <rect x="128" y="18" width="48" height="156" fill="#334155" />

      <DirectionArrow x1={152} y1={162} x2={152} y2={28} color="#38bdf8" width={5} head={11} />
      <g className="vv-anim-slide-up">
        <polygon points="152,126 141,148 152,143 163,148" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  here: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Faded distant horizon hills */}
      <path d="M 0 68 Q 84 44 166 64 T 304 56 L 304 192 L 0 192 Z" fill="#e2ecf9" />
      {/* Close foreground spot right under viewer */}
      <ellipse cx="152" cy="142" rx="68" ry="22" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.6" />
      <ellipse cx="152" cy="142" rx="44" ry="14" fill="#93c5fd" className="vv-box vv-anim-pulse-ring" />
      <ellipse cx="152" cy="142" rx="22" ry="7.5" fill="#285bcc" />

      {/* Big bouncing pin pointing directly at THIS exact spot */}
      <MapPin x={152} y={138} scale={1.55} fill="#ef4444" className="vv-box vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'in front of': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={88} ry={9} />
      {/* Reference house slightly further back */}
      <HouseFront x={152} y={124} w={104} h={68} wall="#e2e8f0" roof="#64748b" door="#475569" />

      {/* Highlighted target standing clearly IN FRONT OF the house */}
      <ellipse cx="152" cy="158" rx="32" ry="10" fill="#fef08a" stroke="#f59e0b" strokeWidth="2.2" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="152" cy="116" r="12" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 136 154 C 136 132 168 132 168 154 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
      </g>
      <DirectionArrow x1={96} y1={146} x2={126} y2={146} color="#ef4444" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  left: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Split comparison card: LEFT side highlighted, right side muted */}
      <rect x="26" y="26" width="122" height="140" rx="16" fill="#dbeafe" stroke="#285bcc" strokeWidth="3" />
      <rect x="156" y="26" width="122" height="140" rx="16" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 5" />
      <line x1="152" y1="18" x2="152" y2="174" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />

      <circle cx="87" cy="96" r="34" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <DirectionArrow x1={107} y1={96} x2={65} y2={96} color="#ffffff" width={5} head={12} className="vv-anim-slide-left" />
      <circle cx="217" cy="96" r="16" fill="#e2e8f0" />
    </VocabSvgCanvas>
  ),

  'next to': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={160} rx={104} ry={8} />
      <line x1="30" y1="154" x2="274" y2="154" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

      {/* Reference building on left */}
      <HouseFront x={104} y={152} w={68} h={58} wall="#e2e8f0" roof="#64748b" door="#475569" />
      {/* Target building immediately adjacent NEXT TO it */}
      <HouseFront x={192} y={152} w={68} h={58} wall="#fffbeb" roof="#f97316" door="#285bcc" highlight />

      <MapPin x={192} y={64} scale={0.9} fill="#f97316" className="vv-box vv-anim-bounce" />
      {/* Proximity link between the two adjacent walls */}
      <DirectionArrow x1={134} y1={122} x2={160} y2={122} color="#285bcc" width={3.4} head={7} />
    </VocabSvgCanvas>
  ),

  'on the corner': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Intersecting streets creating a clear city corner */}
      <rect x="20" y="114" width="264" height="48" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="172" y="18" width="52" height="160" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="174" y="112" width="48" height="52" fill="#475569" />
      <line x1="28" y1="138" x2="164" y2="138" stroke="#fbbf24" strokeWidth="2.2" strokeDasharray="9 7" />
      <line x1="198" y1="26" x2="198" y2="106" stroke="#fbbf24" strokeWidth="2.2" strokeDasharray="9 7" />

      {/* Sidewalk L-curb */}
      <path d="M 24 106 L 164 106 L 164 22" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Highlighted cafe sitting right ON THE CORNER */}
      <HouseFront x={118} y={98} w={68} h={48} wall="#fffbeb" roof="#ef4444" door="#285bcc" highlight />
      <MapPin x={118} y={36} scale={0.85} fill="#ef4444" className="vv-box vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'on the left': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Central street running vertically; building ON THE LEFT highlighted */}
      <polygon points="124,24 180,24 206,176 98,176" fill="#475569" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="152" y1="32" x2="152" y2="168" stroke="#f8fafc" strokeWidth="2.6" strokeDasharray="10 8" />

      {/* Muted silhouette on right */}
      <HouseFront x={246} y={136} w={54} h={46} wall="#e2e8f0" roof="#94a3b8" door="#64748b" />

      {/* Highlighted building on the left side of the road */}
      <HouseFront x={58} y={136} w={62} h={52} wall="#fffbeb" roof="#285bcc" door="#f59e0b" highlight />
      <MapPin x={58} y={54} scale={0.95} fill="#ef4444" className="vv-box vv-anim-bounce" />
      <DirectionArrow x1={134} y1={108} x2={96} y2={108} color="#fbbf24" width={3.8} head={9} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'on the right': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Central street running vertically; building ON THE RIGHT highlighted */}
      <polygon points="124,24 180,24 206,176 98,176" fill="#475569" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="152" y1="32" x2="152" y2="168" stroke="#f8fafc" strokeWidth="2.6" strokeDasharray="10 8" />

      {/* Muted silhouette on left */}
      <HouseFront x={58} y={136} w={54} h={46} wall="#e2e8f0" roof="#94a3b8" door="#64748b" />

      {/* Highlighted building on the right side of the road */}
      <HouseFront x={246} y={136} w={62} h={52} wall="#fffbeb" roof="#16a34a" door="#f59e0b" highlight />
      <MapPin x={246} y={54} scale={0.95} fill="#ef4444" className="vv-box vv-anim-bounce" />
      <DirectionArrow x1={170} y1={108} x2={208} y2={108} color="#fbbf24" width={3.8} head={9} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  opposite: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Top-down vertical street with two buildings directly facing each other head-on */}
      <rect x="118" y="16" width="68" height="160" rx="6" fill="#475569" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="152" y1="24" x2="152" y2="168" stroke="#cbd5e1" strokeWidth="2.2" strokeDasharray="8 8" />

      {/* Left building with doorway on right edge */}
      <rect x="28" y="56" width="76" height="80" rx="8" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.6" />
      <rect x="94" y="84" width="10" height="24" rx="2" fill="#285bcc" />

      {/* Right building with doorway on left edge directly opposite */}
      <rect x="200" y="56" width="76" height="80" rx="8" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.6" />
      <rect x="200" y="84" width="10" height="24" rx="2" fill="#ef4444" />

      {/* Double-headed opposing arrow spanning between facing doors */}
      <DirectionArrow x1={152} y1={96} x2={110} y2={96} color="#fbbf24" width={3.8} head={8} />
      <DirectionArrow x1={152} y1={96} x2={194} y2={96} color="#fbbf24" width={3.8} head={8} />
    </VocabSvgCanvas>
  ),

  past: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Road from left -> middle landmark -> glowing target pin located PAST the landmark */}
      <rect x="20" y="120" width="264" height="36" rx="6" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="30" y1="138" x2="274" y2="138" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="9 7" />

      {/* Start dot on left */}
      <circle cx="48" cy="138" r="7" fill="#285bcc" stroke="#ffffff" strokeWidth="2.2" />

      {/* Middle landmark building */}
      <HouseFront x={138} y={114} w={62} h={46} wall="#e2e8f0" roof="#64748b" door="#475569" />

      {/* Arcing trajectory passing BEYOND the building to destination pin */}
      <path d="M 52 130 Q 138 22 232 104" stroke="#ef4444" strokeWidth="3.4" strokeDasharray="6 5" fill="none" />
      <circle cx="244" cy="138" r="16" fill="#fbbf24" opacity="0.38" className="vv-box vv-anim-pulse-ring" />
      <MapPin x={244} y={136} scale={1.1} fill="#ef4444" className="vv-box vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  right: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Split comparison card: left side muted, RIGHT side highlighted */}
      <rect x="26" y="26" width="122" height="140" rx="16" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 5" />
      <rect x="156" y="26" width="122" height="140" rx="16" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
      <line x1="152" y1="18" x2="152" y2="174" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />

      <circle cx="87" cy="96" r="16" fill="#e2e8f0" />
      <circle cx="217" cy="96" r="34" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" />
      <DirectionArrow x1={197} y1={96} x2={239} y2={96} color="#ffffff" width={5} head={12} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  straight: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Contrast: faint crossed-out crooked wavy path on top vs crisp STRAIGHT path below */}
      <path d="M 42 52 Q 82 26 118 58 T 192 48 T 262 54" stroke="#cbd5e1" strokeWidth="4" fill="none" strokeLinecap="round" />
      <line x1="142" y1="40" x2="162" y2="60" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <line x1="162" y1="40" x2="142" y2="60" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />

      {/* Straight road + ruler edge guide */}
      <rect x="30" y="96" width="244" height="36" rx="6" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <DirectionArrow x1={46} y1={114} x2={258} y2={114} color="#38bdf8" width={4.5} head={11} />

      {/* Alignment straightedge bar underneath */}
      <rect x="38" y="144" width="228" height="14" rx="3" fill="#fde68a" stroke="#1e2f47" strokeWidth="1.8" />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={50 + i * 20.4} y1="144" x2={50 + i * 20.4} y2="151" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
    </VocabSvgCanvas>
  ),

  'straight on': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* 4-way crossroads where left/right turns are dimmed out and straight-through arrow shines */}
      <rect x="24" y="74" width="256" height="44" rx="4" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
      <rect x="126" y="16" width="52" height="160" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Crossed-out side turn hints */}
      <line x1="68" y1="88" x2="84" y2="104" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="84" y1="88" x2="68" y2="104" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="220" y1="88" x2="236" y2="104" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="236" y1="88" x2="220" y2="104" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />

      {/* Straight-on continuous blue/gold arrow */}
      <DirectionArrow x1={152} y1={162} x2={152} y2={28} color="#fbbf24" width={5} head={12} />
      <circle cx="152" cy="162" r="6.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  there: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Rolling landscape from foreground left to distant hill on upper right */}
      <path d="M 0 112 Q 110 92 210 74 L 304 62 L 304 192 L 0 192 Z" fill="#bbf7d0" />
      <path d="M 0 144 Q 98 124 196 154 T 304 148 L 304 192 L 0 192 Z" fill="#86efac" />

      {/* Winding trail leading far away */}
      <path d="M 74 166 Q 146 146 164 114 T 238 68" stroke="#f5ead6" strokeWidth="14" strokeLinecap="round" fill="none" />

      {/* Distant target over THERE on the far hilltop */}
      <circle cx="242" cy="48" r="20" fill="#fbbf24" opacity="0.4" className="vv-box vv-anim-pulse-ring" />
      <MapPin x={242} y={68} scale={0.95} fill="#ef4444" className="vv-box vv-anim-bounce" />

      {/* Foreground person on bottom-left with sleeved pointing arm toward distant pin */}
      <circle cx="58" cy="124" r="11" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 47 122 A 11 11 0 0 1 69 122 Z" fill="#1e2f47" />
      <path d="M 42 168 C 42 142 74 142 74 168 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="68" y1="146" x2="100" y2="130" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" />
      <line x1="68" y1="146" x2="100" y2="130" stroke="#285bcc" strokeWidth="6.5" strokeLinecap="round" />
      <circle cx="104" cy="128" r="4.8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.9" />

      {/* Long dashed pointer arc to THERE */}
      <DirectionArrow x1={112} y1={122} x2={220} y2={62} color="#285bcc" width={3.2} head={9} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Giving and following directions (10 terms)
     ======================================================================== */
  'ask directions': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />

      {/* Traveler on left holding folded map with connected sleeve & hand */}
      <circle cx="88" cy="102" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 74 99 A 14 14 0 0 1 102 99 Z" fill="#1e2f47" />
      <path d="M 66 166 C 66 130 110 130 110 166 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="94" y1="148" x2="104" y2="146" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
      <line x1="94" y1="148" x2="104" y2="146" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" />
      <polygon points="100,134 124,126 128,150 104,156" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <line x1="112" y1="130" x2="116" y2="153" stroke="#d97706" strokeWidth="1.5" />
      <circle cx="104" cy="146" r="4.8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.9" />

      {/* Local helper on right pointing the way with proper sleeved arm & hand */}
      <circle cx="212" cy="102" r="14" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 198 99 A 14 14 0 0 1 226 99 Z" fill="#451a03" />
      <path d="M 190 166 C 190 130 234 130 234 166 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="224" y1="140" x2="256" y2="124" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
      <line x1="224" y1="140" x2="256" y2="124" stroke="#16a34a" strokeWidth="6.8" strokeLinecap="round" />
      <circle cx="261" cy="121" r="5.2" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />

      {/* Question speech bubble from traveler */}
      <g className="vv-box vv-anim-float">
        <rect x="46" y="28" width="66" height="44" rx="12" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
        <polygon points="78,72 86,82 92,72" fill="#ffffff" stroke="#285bcc" strokeWidth="2.2" strokeLinejoin="round" />
        <text x="79" y="58" textAnchor="middle" fill="#285bcc" fontSize="24" fontWeight="800">?</text>
      </g>

      {/* Answer route speech bubble from local */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="176" y="26" width="80" height="46" rx="12" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.4" />
        <polygon points="206,72 212,82 220,72" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 196 58 L 196 42 L 234 42" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <DirectionArrow x1={220} y1={42} x2={240} y2={42} color="#ef4444" width={3.5} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  direction: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <circle cx="152" cy="96" r="68" fill="#eaf3ff" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 5" />
      {/* 4 bold multi-directional arrows radiating from center hub */}
      <DirectionArrow x1={152} y1={96} x2={152} y2={22} color="#ef4444" width={5} head={12} className="vv-anim-slide-up" />
      <DirectionArrow x1={152} y1={96} x2={236} y2={96} color="#285bcc" width={5} head={12} className="vv-anim-slide-right" />
      <DirectionArrow x1={152} y1={96} x2={152} y2={170} color="#16a34a" width={5} head={12} className="vv-anim-slide-down" />
      <DirectionArrow x1={152} y1={96} x2={68} y2={96} color="#f59e0b" width={5} head={12} className="vv-anim-slide-left" />

      {/* Diagonal secondary arrows */}
      <DirectionArrow x1={152} y1={96} x2={204} y2={44} color="#7c3aed" width={3} head={8} />
      <DirectionArrow x1={152} y1={96} x2={100} y2={148} color="#0d9488" width={3} head={8} />

      <circle cx="152" cy="96" r="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="3" />
      <circle cx="152" cy="96" r="5" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'plan your route': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={114} ry={8} />
      {/* Spread-out map sheet */}
      <rect x="34" y="22" width="236" height="146" rx="12" fill="#fefce8" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 36 112 Q 112 96 154 134 T 268 122 L 268 166 L 36 166 Z" fill="#dcfce7" />
      {/* Obstacle mountain in middle being routed around */}
      <polygon points="134,108 154,74 174,108" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" strokeLinejoin="round" />

      {/* Planned dashed route connecting 1 -> 2 -> Pin */}
      <path
        d="M 68 134 C 84 62 126 48 166 54 C 198 58 212 96 226 118"
        stroke="#285bcc"
        strokeWidth="3.8"
        strokeDasharray="8 6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="68" cy="134" r="11" fill="#285bcc" stroke="#ffffff" strokeWidth="2.2" />
      <text x="68" y="138" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">1</text>

      <circle cx="154" cy="52" r="11" fill="#0d9488" stroke="#ffffff" strokeWidth="2.2" />
      <text x="154" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">2</text>

      <MapPin x={228} y={122} scale={0.95} fill="#ef4444" />

      {/* Animated pencil sketching the route */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '226px 118px' }}>
        <g transform="translate(226 118) rotate(35)">
          <polygon points="0,0 -5,-12 5,-12" fill="#fde68a" stroke="#1e2f47" strokeWidth="1.6" />
          <polygon points="0,0 -2,-5 2,-5" fill="#1e2f47" />
          <rect x="-5" y="-52" width="10" height="40" rx="2" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" />
          <rect x="-5" y="-60" width="10" height="8" rx="2" fill="#fb7185" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'read a map': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={98} ry={8} />
      {/* Tri-fold open map held by two hands */}
      <polygon points="52,42 118,30 118,150 52,162" fill="#fef9c3" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="118,30 186,44 186,164 118,150" fill="#fef08a" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="186,44 252,32 252,152 186,164" fill="#fef9c3" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />

      {/* Map rivers, green parks, and roads */}
      <path d="M 64 98 Q 120 78 164 112 T 242 92" stroke="#38bdf8" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M 78 58 L 152 96 L 228 68" stroke="#ef4444" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="92" cy="128" r="14" fill="#86efac" opacity="0.8" />
      <MapPin x={152} y={96} scale={0.75} fill="#ef4444" />

      {/* Connected sleeves & hands holding both sides of the open map */}
      <polygon points="0,136 46,112 52,128 0,158" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="304,132 258,106 252,122 304,154" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <ellipse cx="52" cy="118" rx="11" ry="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <ellipse cx="252" cy="112" rx="11" ry="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Hovering magnifying glass inspecting route */}
      <g className="vv-box vv-anim-float">
        <line x1="184" y1="112" x2="216" y2="144" stroke="#1e2f47" strokeWidth="7" strokeLinecap="round" />
        <circle cx="160" cy="88" r="28" fill="#ffffff" fillOpacity="0.45" stroke="#285bcc" strokeWidth="4" />
        <path d="M 144 74 A 18 18 0 0 1 168 70" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'stop at': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Landmark building + road */}
      <HouseFront x={216} y={102} w={74} h={50} wall="#fffbeb" roof="#ef4444" door="#285bcc" highlight />
      <rect x="20" y="114" width="264" height="46" rx="6" fill="#475569" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="30" y1="137" x2="180" y2="137" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="8 6" />

      {/* Crisp white stop bar + pulsing STOP octagon right AT the building */}
      <line x1="190" y1="118" x2="190" y2="156" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="218" cy="137" r="20" fill="#ef4444" opacity="0.32" className="vv-box vv-anim-pulse-ring" />
      <polygon
        points="210,122 226,122 234,130 234,144 226,152 210,152 202,144 202,130"
        fill="#ef4444"
        stroke="#ffffff"
        strokeWidth="2.2"
      />
      <text x="218" y="140.5" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="900">STOP</text>

      {/* Car halted cleanly at the stop line */}
      <SideCar x={146} y={136} dir={1} body="#3b82f6" />
    </VocabSvgCanvas>
  ),

  'take the first left': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="28" y="14" width="248" height="164" rx="14" fill="#e2ecf9" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Main road going up + TWO left side roads */}
      <rect x="172" y="16" width="44" height="160" fill="#475569" />
      {/* 2nd left (top, ignored) */}
      <rect x="30" y="44" width="146" height="34" fill="#94a3b8" />
      {/* 1st left (bottom, TAKEN!) */}
      <rect x="30" y="112" width="146" height="36" fill="#334155" />

      {/* Badge 2 (muted) */}
      <circle cx="144" cy="36" r="11" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" />
      <text x="144" y="40" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800">2</text>

      {/* Badge 1 (active gold) */}
      <circle cx="144" cy="104" r="12" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <text x="144" y="108" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">1</text>

      {/* Active route turning into the FIRST left */}
      <path
        d="M 194 168 L 194 130 Q 194 130 176 130 L 58 130"
        stroke="#38bdf8"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <DirectionArrow x1={96} y1={130} x2={50} y2={130} color="#fbbf24" width={4.8} head={11} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'take the second right': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="28" y="14" width="248" height="164" rx="14" fill="#e2ecf9" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Main road going up + TWO right side roads */}
      <rect x="88" y="16" width="44" height="160" fill="#334155" />
      {/* 1st right (bottom, skipped) */}
      <rect x="128" y="114" width="146" height="34" fill="#94a3b8" />
      {/* 2nd right (top, TAKEN!) */}
      <rect x="128" y="44" width="146" height="36" fill="#334155" />

      {/* Badge 1 (muted skipped) */}
      <circle cx="158" cy="106" r="11" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" />
      <text x="158" y="110" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800">1</text>

      {/* Badge 2 (active emerald/gold) */}
      <circle cx="158" cy="36" r="12" fill="#4ade80" stroke="#1e2f47" strokeWidth="2.2" />
      <text x="158" y="40" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">2</text>

      {/* Active route skipping 1st right and turning into SECOND right */}
      <path
        d="M 110 168 L 110 62 L 246 62"
        stroke="#4ade80"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <DirectionArrow x1={206} y1={62} x2={254} y2={62} color="#fbbf24" width={4.8} head={11} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'turn / turning': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Main road + highlighted side-road turning branching off */}
      <rect x="82" y="14" width="52" height="164" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="130" y="68" width="146" height="50" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="126" y="70" width="12" height="46" fill="#475569" />

      {/* Highlighted side-turning mouth */}
      <circle cx="144" cy="93" r="24" fill="#fbbf24" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <path
        d="M 108 160 L 108 114 Q 108 93 132 93 L 244 93"
        stroke="#fbbf24"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <DirectionArrow x1={206} y1={93} x2={252} y2={93} color="#fbbf24" width={5} head={11} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'turn left': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* L-corner street turning sharply 90 deg left */}
      <path
        d="M 192 176 L 192 82 L 32 82"
        stroke="#334155"
        strokeWidth="54"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M 192 166 L 192 82 L 56 82"
        stroke="#38bdf8"
        strokeWidth="4.5"
        strokeDasharray="9 7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <DirectionArrow x1={108} y1={82} x2={52} y2={82} color="#fbbf24" width={5} head={12} className="vv-anim-slide-left" />

      {/* Car turning left with left blinker */}
      <TopDownCar x={154} y={88} angle={-55} body="#3b82f6" blinkLeft />

      {/* Blue regulatory Turn-Left sign */}
      <circle cx="252" cy="44" r="24" fill="#285bcc" stroke="#ffffff" strokeWidth="3" />
      <circle cx="252" cy="44" r="25.5" fill="none" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 260 56 L 260 40 L 240 40" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <DirectionArrow x1={248} y1={40} x2={238} y2={40} color="#ffffff" width={3.5} head={7} />
    </VocabSvgCanvas>
  ),

  'turn right': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* L-corner street turning sharply 90 deg right */}
      <path
        d="M 112 176 L 112 82 L 272 82"
        stroke="#334155"
        strokeWidth="54"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M 112 166 L 112 82 L 248 82"
        stroke="#4ade80"
        strokeWidth="4.5"
        strokeDasharray="9 7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <DirectionArrow x1={196} y1={82} x2={252} y2={82} color="#fbbf24" width={5} head={12} className="vv-anim-slide-right" />

      {/* Car turning right with right blinker */}
      <TopDownCar x={150} y={88} angle={55} body="#16a34a" blinkRight />

      {/* Blue regulatory Turn-Right sign */}
      <circle cx="52" cy="44" r="24" fill="#285bcc" stroke="#ffffff" strokeWidth="3" />
      <circle cx="52" cy="44" r="25.5" fill="none" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 44 56 L 44 40 L 64 40" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <DirectionArrow x1={56} y1={40} x2={66} y2={40} color="#ffffff" width={3.5} head={7} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Roads, crossings, and places (21 terms)
     ======================================================================== */
  address: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* House doorway on left with number plaque "42" */}
      <HouseFront x={88} y={156} w={92} h={78} wall="#ffffff" roof="#285bcc" door="#f59e0b" />
      <rect x="104" y="96" width="24" height="16" rx="4" fill="#1e2f47" />
      <text x="116" y="108" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">42</text>

      {/* Matching postal / location address card on right */}
      <rect x="158" y="48" width="120" height="96" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="248" y="58" width="20" height="24" rx="3" fill="#fecaca" stroke="#ef4444" strokeWidth="1.8" />
      <MapPin x={182} y={88} scale={0.72} fill="#ef4444" />
      <text x="206" y="83" fill="#1e2f47" fontSize="15" fontWeight="800">42</text>
      <line x1="174" y1="102" x2="256" y2="102" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="174" y1="116" x2="242" y2="116" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="174" y1="130" x2="222" y2="130" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  avenue: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Grand symmetrical tree-lined avenue leading to civic arch */}
      <rect x="0" y="76" width="304" height="116" fill="#e2e8f0" />
      <polygon points="134,76 170,76 238,192 66,192" fill="#475569" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="152" y1="82" x2="152" y2="188" stroke="#fef08a" strokeWidth="2.6" strokeDasharray="10 8" />

      {/* Distant monument arch at head of avenue */}
      <rect x="134" y="42" width="36" height="34" rx="3" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 145 76 L 145 58 A 7 7 0 0 1 159 58 L 159 76 Z" fill="#475569" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Symmetrical rows of avenue trees diminishing in perspective */}
      <TreePin x={112} y={86} scale={0.75} />
      <TreePin x={192} y={86} scale={0.75} />
      <TreePin x={88} y={118} scale={1.05} />
      <TreePin x={216} y={118} scale={1.05} />
      <TreePin x={54} y={158} scale={1.38} />
      <TreePin x={250} y={158} scale={1.38} />
    </VocabSvgCanvas>
  ),

  'bend in the road': () => (
    <VocabSvgCanvas bg="#dcfce7">
      {/* Soft green hillside */}
      <ellipse cx="92" cy="96" rx="76" ry="44" fill="#86efac" />
      <ellipse cx="232" cy="144" rx="68" ry="36" fill="#bbf7d0" />

      {/* Sweeping S-bend road */}
      <path
        d="M 192 14 C 248 54 64 92 98 144 C 114 168 164 176 206 186"
        stroke="#1e2f47"
        strokeWidth="44"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 192 14 C 248 54 64 92 98 144 C 114 168 164 176 206 186"
        stroke="#475569"
        strokeWidth="38"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 192 14 C 248 54 64 92 98 144 C 114 168 164 176 206 186"
        stroke="#fbbf24"
        strokeWidth="2.8"
        strokeDasharray="10 8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Yellow diamond curve warning sign */}
      <line x1="244" y1="74" x2="244" y2="108" stroke="#1e2f47" strokeWidth="3" />
      <polygon points="244,34 268,58 244,82 220,58" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M 238 68 C 238 56 250 58 250 46" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  block: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Four surrounding streets forming a rectangular CITY BLOCK */}
      <rect x="24" y="18" width="256" height="156" rx="10" fill="#475569" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Inner city block island */}
      <rect x="64" y="48" width="176" height="96" rx="8" fill="#fef3c7" stroke="#fbbf24" strokeWidth="4" />
      <rect x="70" y="54" width="164" height="84" rx="6" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2" />

      {/* 4 buildings + courtyard trees inside the single city block */}
      <rect x="78" y="60" width="54" height="32" rx="4" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2" />
      <rect x="172" y="60" width="54" height="32" rx="4" fill="#fca5a5" stroke="#1e2f47" strokeWidth="2" />
      <rect x="78" y="100" width="54" height="32" rx="4" fill="#fde68a" stroke="#1e2f47" strokeWidth="2" />
      <rect x="172" y="100" width="54" height="32" rx="4" fill="#c4b5fd" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="152" cy="96" r="13" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  corner: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Close-up 90-degree architectural curb & wall corner */}
      <rect x="24" y="18" width="256" height="156" rx="12" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Sidewalk L-platform */}
      <path d="M 26 20 L 194 20 L 194 124 L 26 124 Z" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Building corner walls */}
      <path d="M 26 20 L 154 20 L 154 88 L 26 88 Z" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Glowing focal highlight right on the 90-degree corner vertex */}
      <circle cx="194" cy="124" r="22" fill="#fbbf24" opacity="0.4" className="vv-box vv-anim-pulse-ring" />
      <path d="M 170 124 L 194 124 L 194 100" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <DirectionArrow x1={244} y1={154} x2={204} y2={130} color="#fbbf24" width={4} head={10} />
    </VocabSvgCanvas>
  ),

  crossroads: () => (
    <VocabSvgCanvas bg="#dcfce7">
      {/* Open green countryside with two straight perpendicular country roads */}
      <rect x="0" y="76" width="304" height="40" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="132" y="0" width="40" height="192" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="134" y="74" width="36" height="44" fill="#475569" />

      <line x1="12" y1="96" x2="124" y2="96" stroke="#f8fafc" strokeWidth="2.2" strokeDasharray="9 7" />
      <line x1="180" y1="96" x2="292" y2="96" stroke="#f8fafc" strokeWidth="2.2" strokeDasharray="9 7" />
      <line x1="152" y1="10" x2="152" y2="68" stroke="#f8fafc" strokeWidth="2.2" strokeDasharray="9 7" />
      <line x1="152" y1="124" x2="152" y2="182" stroke="#f8fafc" strokeWidth="2.2" strokeDasharray="9 7" />

      {/* Crossroads '+' warning sign in upper right field */}
      <polygon points="242,20 266,44 242,68 218,44" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="242" y1="31" x2="242" y2="57" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="229" y1="44" x2="255" y2="44" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  crosswalk: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sidewalks top & bottom with dark asphalt road and bright zebra stripes */}
      <rect x="16" y="24" width="272" height="24" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <rect x="16" y="48" width="272" height="96" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="16" y="144" width="272" height="24" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />

      {/* Bold white zebra crosswalk bars */}
      {[56, 74, 92, 110, 128].map((zy) => (
        <rect key={zy} x="108" y={zy} width="88" height="11" rx="2.5" fill="#ffffff" />
      ))}

      {/* Pedestrian figure walking across zebra stripes */}
      <g className="vv-anim-slide-up">
        <circle cx="152" cy="92" r="9" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 142 118 L 152 102 L 162 118" stroke="#285bcc" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Blue pedestrian crossing sign */}
      <rect x="36" y="14" width="32" height="32" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <polygon points="52,20 40,40 64,40" fill="#ffffff" />
      <circle cx="52" cy="29" r="3" fill="#285bcc" />
    </VocabSvgCanvas>
  ),

  footpath: () => (
    <VocabSvgCanvas bg="#dcfce7">
      {/* Lush meadow hills */}
      <path d="M 0 58 Q 92 34 176 54 T 304 44 L 304 192 L 0 192 Z" fill="#bbf7d0" />
      <path d="M 0 112 Q 110 88 214 116 T 304 102 L 304 192 L 0 192 Z" fill="#86efac" />

      {/* Narrow sandy meandering footpath with stepping stones */}
      <path
        d="M 144 48 C 118 76 188 106 138 144 C 118 160 124 178 134 192"
        stroke="#b47b4c"
        strokeWidth="24"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 144 48 C 118 76 188 106 138 144 C 118 160 124 178 134 192"
        stroke="#f5ead6"
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />

      <TreePin x={64} y={96} scale={1.15} />
      <TreePin x={238} y={88} scale={1.1} />
      <TreePin x={224} y={148} scale={1.25} />

      {/* Walker figure strolling on the footpath */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="96" r="7.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 144 120 C 144 106 160 106 160 120 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  freeway: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <rect x="0" y="54" width="304" height="138" fill="#dcfce7" />
      {/* Lower multi-lane divided freeway */}
      <rect x="0" y="92" width="304" height="68" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="0" y="123" width="304" height="6" fill="#cbd5e1" />
      <line x1="10" y1="108" x2="294" y2="108" stroke="#f8fafc" strokeWidth="2" strokeDasharray="12 10" />
      <line x1="10" y1="144" x2="294" y2="144" stroke="#f8fafc" strokeWidth="2" strokeDasharray="12 10" />

      <SideCar x={86} y={108} dir={1} body="#38bdf8" className="vv-anim-slide-right" />
      <SideCar x={218} y={144} dir={-1} body="#fbbf24" className="vv-anim-slide-left" />

      {/* Grade-separated elevated flyover overpass bridge (no level intersection!) */}
      <rect x="132" y="136" width="12" height="36" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="172" y="136" width="12" height="36" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
      <path
        d="M 96 18 C 142 54 166 112 212 184"
        stroke="#1e2f47"
        strokeWidth="36"
        fill="none"
      />
      <path
        d="M 96 18 C 142 54 166 112 212 184"
        stroke="#64748b"
        strokeWidth="30"
        fill="none"
      />
      <path
        d="M 96 18 C 142 54 166 112 212 184"
        stroke="#f8fafc"
        strokeWidth="2"
        strokeDasharray="10 8"
        fill="none"
      />
    </VocabSvgCanvas>
  ),

  'hard shoulder': () => (
    <VocabSvgCanvas bg="#dcfce7">
      {/* Multi-lane motorway on left + paved HARD SHOULDER emergency lane on right */}
      <polygon points="36,16 186,16 206,178 16,178" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="110" y1="24" x2="110" y2="170" stroke="#f8fafc" strokeWidth="2.4" strokeDasharray="12 10" />

      {/* Highlighted paved hard shoulder strip separated by solid white line */}
      <polygon points="186,16 244,16 274,178 206,178" fill="#64748b" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="190,20 240,20 268,174 210,174" fill="#fbbf24" opacity="0.22" />
      <line x1="186" y1="18" x2="206" y2="176" stroke="#ffffff" strokeWidth="4" />

      {/* Stopped car on hard shoulder with flashing hazard lights */}
      <TopDownCar x={228} y={112} angle={6} body="#ef4444" blinkLeft blinkRight />
      {/* Red warning triangle behind stopped car */}
      <polygon points="234,148 224,166 244,166" fill="#ffffff" stroke="#ef4444" strokeWidth="3" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  highway: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Distant blue mountain range + wide divided intercity highway */}
      <polygon points="0,84 54,48 112,84" fill="#93c5fd" />
      <polygon points="184,84 242,44 304,84" fill="#93c5fd" />
      <rect x="0" y="82" width="304" height="110" fill="#bbf7d0" />

      <polygon points="122,82 182,82 276,192 28,192" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Center barrier */}
      <polygon points="149,82 155,82 158,192 146,192" fill="#cbd5e1" />
      <line x1="136" y1="86" x2="88" y2="188" stroke="#f8fafc" strokeWidth="2.2" strokeDasharray="10 8" />
      <line x1="168" y1="86" x2="216" y2="188" stroke="#f8fafc" strokeWidth="2.2" strokeDasharray="10 8" />

      {/* Green overhead highway gantry sign */}
      <line x1="58" y1="42" x2="58" y2="128" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <line x1="246" y1="42" x2="246" y2="128" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <line x1="58" y1="48" x2="246" y2="48" stroke="#475569" strokeWidth="4" />
      <rect x="86" y="24" width="132" height="38" rx="6" fill="#15803d" stroke="#ffffff" strokeWidth="2.4" />
      <rect x="98" y="32" width="34" height="22" rx="4" fill="#ffffff" />
      <text x="115" y="47" textAnchor="middle" fill="#1e2f47" fontSize="12" fontWeight="800">101</text>
      <DirectionArrow x1={164} y1={52} x2={164} y2={34} color="#ffffff" width={3.2} head={7} />
      <DirectionArrow x1={194} y1={52} x2={194} y2={34} color="#ffffff" width={3.2} head={7} />
    </VocabSvgCanvas>
  ),

  intersection: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Multi-lane urban signalized 4-way intersection */}
      <rect x="20" y="14" width="264" height="164" rx="12" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="22" y="62" width="260" height="68" fill="#334155" />
      <rect x="114" y="16" width="76" height="160" fill="#334155" />

      {/* Stop lines & crosswalk bars on all 4 sides */}
      {[68, 82, 96, 110, 122].map((y) => (
        <g key={y}>
          <rect x="92" y={y} width="14" height="6" rx="1" fill="#ffffff" />
          <rect x="198" y={y} width="14" height="6" rx="1" fill="#ffffff" />
        </g>
      ))}
      {[120, 136, 152, 168, 182].map((x) => (
        <g key={x}>
          <rect x={x} y="42" width="6" height="14" rx="1" fill="#ffffff" />
          <rect x={x} y="136" width="6" height="14" rx="1" fill="#ffffff" />
        </g>
      ))}

      {/* Highlighted intersection box */}
      <rect x="116" y="64" width="72" height="64" rx="6" fill="#fbbf24" opacity="0.22" stroke="#fbbf24" strokeWidth="2.4" strokeDasharray="6 4" />
      <TopDownCar x={170} y={32} angle={180} body="#ef4444" />
      <TopDownCar x={64} y={112} angle={90} body="#3b82f6" />
    </VocabSvgCanvas>
  ),

  junction: () => (
    <VocabSvgCanvas bg="#dcfce7">
      {/* Trunk road with an angled slip-road merging at a highlighted JUNCTION */}
      <path d="M 96 18 L 96 178" stroke="#1e2f47" strokeWidth="48" strokeLinecap="round" />
      <path d="M 244 172 C 204 128 156 106 96 86" stroke="#1e2f47" strokeWidth="36" strokeLinecap="round" fill="none" />

      <path d="M 96 18 L 96 178" stroke="#475569" strokeWidth="42" strokeLinecap="round" />
      <path d="M 244 172 C 204 128 156 106 96 86" stroke="#475569" strokeWidth="30" strokeLinecap="round" fill="none" />

      <line x1="96" y1="24" x2="96" y2="172" stroke="#f8fafc" strokeWidth="2.4" strokeDasharray="10 8" />
      <path d="M 234 162 C 198 124 156 106 108 90" stroke="#fbbf24" strokeWidth="3" strokeDasharray="8 6" fill="none" />

      {/* Pulsing highlight ring right on the merge junction node */}
      <circle cx="114" cy="92" r="24" fill="#fbbf24" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <circle cx="114" cy="92" r="9" fill="#ef4444" stroke="#ffffff" strokeWidth="2.4" />

      {/* Merge warning triangle sign */}
      <polygon points="236,30 264,76 208,76" fill="#ffffff" stroke="#ef4444" strokeWidth="4" strokeLinejoin="round" />
      <path d="M 232 68 L 232 46 M 244 66 L 232 54" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'main road': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="22" y="16" width="260" height="160" rx="14" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Thin pale minor side lanes */}
      <line x1="24" y1="54" x2="280" y2="54" stroke="#cbd5e1" strokeWidth="14" />
      <line x1="24" y1="138" x2="280" y2="138" stroke="#cbd5e1" strokeWidth="14" />
      <line x1="76" y1="18" x2="76" y2="174" stroke="#cbd5e1" strokeWidth="12" />
      <line x1="232" y1="18" x2="232" y2="174" stroke="#cbd5e1" strokeWidth="12" />

      {/* Wide, prominent highlighted MAIN ROAD cutting diagonally/horizontally across */}
      <rect x="24" y="76" width="256" height="42" fill="#1e2f47" />
      <rect x="24" y="79" width="256" height="36" fill="#334155" />
      <line x1="24" y1="76" x2="280" y2="76" stroke="#fbbf24" strokeWidth="3.2" />
      <line x1="24" y1="118" x2="280" y2="118" stroke="#fbbf24" strokeWidth="3.2" />
      <line x1="34" y1="97" x2="270" y2="97" stroke="#fef08a" strokeWidth="2.6" strokeDasharray="12 8" />

      <SideCar x={108} y={92} dir={1} body="#38bdf8" className="vv-anim-slide-right" />
      <SideCar x={208} y={108} dir={-1} body="#ef4444" className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'one-way street': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Blue rectangular One-Way sign at top */}
      <rect x="78" y="20" width="148" height="36" rx="7" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="96,32 194,32 194,25 214,38 194,51 194,44 96,44" fill="#ffffff" />

      {/* Street with BOTH lanes moving strictly in one single direction */}
      <rect x="20" y="74" width="264" height="84" rx="6" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="30" y1="116" x2="274" y2="116" stroke="#f8fafc" strokeWidth="2.2" strokeDasharray="12 9" />

      <DirectionArrow x1={52} y1={95} x2={116} y2={95} color="#93c5fd" width={4} head={9} />
      <DirectionArrow x1={174} y1={137} x2={238} y2={137} color="#93c5fd" width={4} head={9} />

      <SideCar x={188} y={94} dir={1} body="#3b82f6" className="vv-anim-slide-right" />
      <SideCar x={96} y={136} dir={1} body="#22c55e" className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'pedestrianized street': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Charming car-free tiled plaza street */}
      <polygon points="84,48 220,48 276,178 28,178" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Decorative paving grid lines */}
      <line x1="66" y1="92" x2="238" y2="92" stroke="#d6c7b2" strokeWidth="1.6" />
      <line x1="48" y1="136" x2="256" y2="136" stroke="#d6c7b2" strokeWidth="1.6" />

      {/* Bollards blocking cars at street entrance */}
      {[84, 128, 176, 220].map((bx) => (
        <rect key={bx} x={bx - 4} y="152" width="8" height="20" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="1.8" />
      ))}

      {/* Trees & cafe umbrella */}
      <TreePin x={64} y={114} scale={1} />
      <path d="M 212 96 A 22 18 0 0 1 256 96 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <line x1="234" y1="96" x2="234" y2="122" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Strolling pedestrians */}
      <g className="vv-box vv-anim-float">
        <circle cx="132" cy="92" r="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 122 122 C 122 104 142 104 142 122 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="168" cy="102" r="7.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 159 130 C 159 114 177 114 177 130 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* No-cars regulatory sign */}
      <circle cx="46" cy="40" r="20" fill="#ffffff" stroke="#ef4444" strokeWidth="4.5" />
      <rect x="36" y="37" width="20" height="8" rx="3" fill="#1e2f47" />
      <line x1="33" y1="27" x2="59" y2="53" stroke="#ef4444" strokeWidth="4" />
    </VocabSvgCanvas>
  ),

  'shoulder (road)': () => (
    <VocabSvgCanvas bg="#dcfce7">
      {/* Two-lane rural road + highlighted gravel/verge ROAD SHOULDER on right edge */}
      <polygon points="62,22 178,22 204,178 24,178" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="118" y1="30" x2="112" y2="170" stroke="#fbbf24" strokeWidth="2.6" strokeDasharray="10 8" />
      <line x1="176" y1="24" x2="202" y2="176" stroke="#ffffff" strokeWidth="3" />

      {/* Highlighted road shoulder strip along the road edge */}
      <polygon points="178,22 214,22 252,178 204,178" fill="#fde68a" stroke="#d97706" strokeWidth="2.6" />
      {/* Gravel dots texture */}
      {[48, 78, 108, 138, 162].map((gy, idx) => (
        <circle key={gy} cx={196 + idx * 7} cy={gy} r="2" fill="#b45309" />
      ))}

      <DirectionArrow x1={276} y1={96} x2={226} y2={96} color="#ef4444" width={4.2} head={10} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  sidewalk: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Roadway on left + raised paved SIDEWALK on right */}
      <polygon points="18,32 146,32 126,178 18,178" fill="#475569" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="78" y1="42" x2="62" y2="170" stroke="#fbbf24" strokeWidth="2.4" strokeDasharray="10 8" />

      {/* Raised curb vertical face */}
      <polygon points="146,32 156,24 140,178 126,178" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />

      {/* Highlighted paved sidewalk */}
      <polygon points="156,24 286,24 286,178 140,178" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.8" />
      {[56, 92, 128, 162].map((sy) => (
        <line key={sy} x1="150" y1={sy} x2="284" y2={sy} stroke="#93c5fd" strokeWidth="2" />
      ))}

      {/* Pedestrian strolling on sidewalk */}
      <g className="vv-box vv-anim-float">
        <circle cx="216" cy="76" r="11" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 200 124 C 200 96 232 96 232 124 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      <DirectionArrow x1={96} y1={110} x2={166} y2={110} color="#fbbf24" width={4} head={9} />
    </VocabSvgCanvas>
  ),

  signpost: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <path d="M 0 150 Q 152 134 304 152 L 304 192 L 0 192 Z" fill="#86efac" />
      <GroundShadow cx={152} cy={166} rx={48} ry={8} />

      {/* Tall wooden/metal post */}
      <rect x="146" y="24" width="12" height="142" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="152" cy="22" r="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />

      {/* Top blade pointing right */}
      <polygon points="136,38 232,38 248,50 232,62 136,62" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="150" y1="50" x2="220" y2="50" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />

      {/* Middle blade pointing left */}
      <polygon points="168,70 72,70 56,82 72,94 168,94" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="84" y1="82" x2="154" y2="82" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />

      {/* Bottom blade pointing right */}
      <polygon points="136,102 222,102 238,114 222,126 136,126" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="150" y1="114" x2="210" y2="114" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  street: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Classic urban neighborhood street lined with shops/houses and streetlamps */}
      <HouseFront x={52} y={114} w={66} h={58} wall="#fef3c7" roof="#ef4444" door="#285bcc" />
      <HouseFront x={122} y={114} w={58} h={66} wall="#dbeafe" roof="#285bcc" door="#85532c" />
      <HouseFront x={190} y={114} w={58} h={54} wall="#dcfce7" roof="#16a34a" door="#f59e0b" />
      <HouseFront x={256} y={114} w={62} h={62} wall="#fce7f3" roof="#7c3aed" door="#1e2f47" />

      {/* Sidewalk + streetlamp */}
      <rect x="0" y="114" width="304" height="14" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <line x1="90" y1="68" x2="90" y2="118" stroke="#1e2f47" strokeWidth="2.8" />
      <circle cx="90" cy="66" r="5.5" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="222" y1="68" x2="222" y2="118" stroke="#1e2f47" strokeWidth="2.8" />
      <circle cx="222" cy="66" r="5.5" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Asphalt roadway */}
      <rect x="0" y="128" width="304" height="64" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="14" y1="160" x2="290" y2="160" stroke="#f8fafc" strokeWidth="2.4" strokeDasharray="12 10" />
      <SideCar x={156} y={150} dir={1} body="#3b82f6" />
    </VocabSvgCanvas>
  ),

  'traffic light': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={178} rx={46} ry={7} />
      {/* Post */}
      <rect x="145" y="144" width="14" height="34" rx="3" fill="#475569" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Signal housing */}
      <rect x="116" y="18" width="72" height="128" rx="20" fill="#1e2f47" stroke="#0f172a" strokeWidth="2.6" />
      <rect x="122" y="24" width="60" height="116" rx="15" fill="#334155" />

      {/* Visor hoods + Red, Amber, glowing Green lenses */}
      <circle cx="152" cy="46" r="14" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="82" r="14" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="118" r="22" fill="#22c55e" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="118" r="14" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 145 112 A 9 9 0 0 1 157 110" stroke="#bbf7d0" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Maps, measurement, and tools (11 terms)
     ======================================================================== */
  compass: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={68} ry={9} />
      {/* Top brass lanyard ring */}
      <circle cx="152" cy="24" r="10" fill="none" stroke="#d97706" strokeWidth="4" />
      <rect x="146" y="30" width="12" height="10" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />

      {/* Metallic brass pocket compass bezel */}
      <circle cx="152" cy="104" r="64" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.6" />
      <circle cx="152" cy="104" r="55" fill="#fefce8" stroke="#b45309" strokeWidth="2.2" />

      {/* Degree ticks around dial */}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i * Math.PI * 2) / 16
        const major = i % 4 === 0
        const r1 = major ? 43 : 48
        const r2 = 53
        return (
          <line
            key={i}
            x1={(152 + Math.cos(a) * r1).toFixed(1)}
            y1={(104 + Math.sin(a) * r1).toFixed(1)}
            x2={(152 + Math.cos(a) * r2).toFixed(1)}
            y2={(104 + Math.sin(a) * r2).toFixed(1)}
            stroke={major ? '#1e2f47' : '#94a3b8'}
            strokeWidth={major ? 2.4 : 1.4}
            strokeLinecap="round"
          />
        )
      })}

      {/* Oscillating magnetic needle */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 104px' }}>
        <polygon points="152,60 143,104 161,104" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="152,148 143,104 161,104" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <circle cx="152" cy="104" r="6" fill="#1e2f47" />
      <circle cx="152" cy="104" r="2.4" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  distance: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Subtle terrain backdrop */}
      <rect x="24" y="24" width="256" height="144" rx="16" fill="#eaf3ff" stroke="#cbd5e1" strokeWidth="2.2" />
      <path d="M 26 122 Q 112 96 196 118 T 278 106 L 278 166 L 26 166 Z" fill="#dcfce7" />

      {/* Point A & Point B pins */}
      <MapPin x={68} y={114} scale={1.1} fill="#285bcc" />
      <MapPin x={236} y={96} scale={1.1} fill="#ef4444" />

      {/* Arcing dashed flight/travel distance path */}
      <path d="M 74 110 Q 152 38 230 92" stroke="#285bcc" strokeWidth="3.2" strokeDasharray="7 5" fill="none" />

      {/* Crisp double-headed dimension bar underneath measuring the span */}
      <line x1="68" y1="136" x2="68" y2="154" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="236" y1="136" x2="236" y2="154" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <DirectionArrow x1={152} y1={145} x2={72} y2={145} color="#1e2f47" width={2.8} head={7} />
      <DirectionArrow x1={152} y1={145} x2={232} y2={145} color="#1e2f47" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  GPS: () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Orbital navigation satellite in upper right */}
      <g transform="translate(238 42) rotate(-25)">
        <rect x="-26" y="-5" width="16" height="10" rx="2" fill="#38bdf8" stroke="#e2e8f0" strokeWidth="1.5" />
        <rect x="10" y="-5" width="16" height="10" rx="2" fill="#38bdf8" stroke="#e2e8f0" strokeWidth="1.5" />
        <rect x="-8" y="-8" width="16" height="16" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      {/* Pulsing satellite radio waves */}
      <path d="M 218 58 A 22 22 0 0 1 202 74" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-box vv-anim-pulse-ring" />
      <path d="M 208 66 A 36 36 0 0 1 184 90" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.7" />

      {/* Dashboard sat-nav screen showing live 3D turn-by-turn guidance */}
      <rect x="34" y="54" width="168" height="114" rx="14" fill="#334155" stroke="#94a3b8" strokeWidth="2.6" />
      <rect x="44" y="64" width="148" height="94" rx="8" fill="#e2ecf9" />
      <polygon points="98,64 138,64 166,158 70,158" fill="#475569" />
      <path d="M 118 152 L 118 96 L 154 78" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <polygon points="118,122 106,144 118,138 130,144" fill="#ef4444" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  key: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: Mini map with symbols; Right: Magnified Map Key / Legend card */}
      <rect x="22" y="28" width="124" height="136" rx="12" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 24 114 Q 78 96 144 128" stroke="#38bdf8" strokeWidth="8" fill="none" />
      <polygon points="56,76 70,50 84,76" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <TreePin x={112} y={76} scale={0.8} />
      <MapPin x={74} y={142} scale={0.65} fill="#ef4444" />

      {/* Callout lines to Legend / Map Key box */}
      <line x1="146" y1="62" x2="164" y2="42" stroke="#285bcc" strokeWidth="2" strokeDasharray="4 3" />
      <line x1="146" y1="134" x2="164" y2="154" stroke="#285bcc" strokeWidth="2" strokeDasharray="4 3" />

      {/* Highlighted Map Key / Legend box */}
      <rect x="164" y="22" width="118" height="148" rx="12" fill="#ffffff" stroke="#285bcc" strokeWidth="2.8" />
      <rect x="164" y="22" width="118" height="28" rx="12" fill="#dbeafe" />
      {/* Tiny golden key emblem in the legend header */}
      <circle cx="184" cy="36" r="5.5" fill="none" stroke="#d97706" strokeWidth="2.4" />
      <line x1="190" y1="36" x2="204" y2="36" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="200" y1="36" x2="200" y2="41" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />

      {/* Symbol = Explanation rows */}
      <polygon points="180,76 188,60 196,76" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="208" y1="69" x2="264" y2="69" stroke="#475569" strokeWidth="4" strokeLinecap="round" />

      <circle cx="188" cy="104" r="8" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="208" y1="104" x2="258" y2="104" stroke="#475569" strokeWidth="4" strokeLinecap="round" />

      <circle cx="188" cy="138" r="7" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="208" y1="138" x2="262" y2="138" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'kilometer / kilometre': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <rect x="0" y="96" width="304" height="96" fill="#dcfce7" />
      {/* Long metric road stretching 1,000 units */}
      <rect x="24" y="106" width="256" height="26" rx="5" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="34" y1="119" x2="270" y2="119" stroke="#f8fafc" strokeWidth="2" strokeDasharray="10 8" />

      {/* Green metric roadside post showing "1 km" (1000 m = 1 km) */}
      <rect x="228" y="64" width="6" height="44" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="198" y="34" width="66" height="34" rx="7" fill="#16a34a" stroke="#ffffff" strokeWidth="2.4" />
      <rect x="197" y="33" width="68" height="36" rx="8" fill="none" stroke="#1e2f47" strokeWidth="2" />
      <text x="231" y="56" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">1 km</text>

      {/* 10-segment metric scale bar (0 .. 500 .. 1000 m) */}
      <rect x="32" y="146" width="240" height="12" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={32 + i * 24} y="146" width="12" height="12" fill={i % 2 === 0 ? '#285bcc' : '#dbeafe'} />
      ))}
      <rect x="32" y="146" width="240" height="12" rx="3" fill="none" stroke="#1e2f47" strokeWidth="2" />
      <text x="34" y="174" textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">0</text>
      <text x="152" y="174" textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">500</text>
      <text x="262" y="174" textAnchor="middle" fill="#285bcc" fontSize="11" fontWeight="800">1000 m</text>
    </VocabSvgCanvas>
  ),

  'map / maps': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={9} />
      {/* 4-panel accordion-folded paper topographic map */}
      <polygon points="28,36 90,24 90,152 28,164" fill="#fef9c3" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="90,24 152,38 152,166 90,152" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="152,38 214,24 214,152 152,166" fill="#fef9c3" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="214,24 276,36 276,164 214,152" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />

      {/* Green continents/islands, blue waterways, dashed red treasure/travel route */}
      <path d="M 42 74 Q 72 58 84 86 Q 76 118 46 112 Z" fill="#86efac" opacity="0.85" />
      <path d="M 164 62 Q 204 48 242 78 Q 252 114 202 126 Q 170 118 164 62 Z" fill="#4ade80" opacity="0.85" />
      <path d="M 38 136 Q 112 108 176 138 T 268 124" stroke="#38bdf8" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M 62 88 Q 124 68 208 92" stroke="#ef4444" strokeWidth="3" strokeDasharray="6 5" fill="none" strokeLinecap="round" />
      <MapPin x={208} y={92} scale={0.82} fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'meter / metre': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={118} ry={8} />
      {/* Retractable yellow carpenter's tape measure extended to 100 cm (= 1 m) */}
      <rect x="20" y="64" width="64" height="62" rx="16" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.6" />
      <circle cx="52" cy="95" r="18" fill="#1e2f47" />
      <text x="52" y="100" textAnchor="middle" fill="#fde047" fontSize="13.5" fontWeight="900">1 m</text>

      {/* Extended stiff yellow measuring blade */}
      <rect x="82" y="96" width="194" height="28" rx="2" fill="#fde047" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Metal end hook at 100 cm mark */}
      <path d="M 276 92 L 282 92 L 282 130 L 274 130" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {Array.from({ length: 21 }, (_, i) => {
        const tx = 88 + i * 9
        const major = i % 5 === 0
        return (
          <line
            key={i}
            x1={tx}
            y1="96"
            x2={tx}
            y2={major ? 110 : 104}
            stroke="#1e2f47"
            strokeWidth={major ? 2 : 1.3}
          />
        )
      })}
      <text x="92" y="121" textAnchor="middle" fill="#1e2f47" fontSize="10" fontWeight="800">0</text>
      <text x="178" y="121" textAnchor="middle" fill="#1e2f47" fontSize="10" fontWeight="800">50</text>
      <text x="256" y="121" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="800">100 cm</text>
    </VocabSvgCanvas>
  ),

  mile: () => (
    <VocabSvgCanvas bg="#fef3c7">
      {/* Classic US desert/highway horizon + 1,609 m span */}
      <polygon points="36,96 58,64 88,64 108,96" fill="#f97316" opacity="0.55" />
      <rect x="0" y="96" width="304" height="96" fill="#fde68a" />
      <rect x="22" y="106" width="260" height="26" rx="5" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="32" y1="119" x2="272" y2="119" stroke="#fbbf24" strokeWidth="2.2" strokeDasharray="10 8" />

      {/* Tall US green roadside milepost "1 MI" */}
      <rect x="240" y="38" width="32" height="68" rx="5" fill="#15803d" stroke="#ffffff" strokeWidth="2.2" />
      <rect x="239" y="37" width="34" height="70" rx="6" fill="none" stroke="#1e2f47" strokeWidth="2" />
      <text x="256" y="72" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">1</text>
      <text x="256" y="91" textAnchor="middle" fill="#bbf7d0" fontSize="11" fontWeight="900">MI</text>

      {/* Measurement bar showing 1,609 m full length vs 1,000 m tick */}
      <rect x="30" y="146" width="242" height="12" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <line x1="180" y1="142" x2="180" y2="162" stroke="#ffffff" strokeWidth="2.6" strokeDasharray="3 2" />
      <text x="32" y="174" textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">0</text>
      <text x="180" y="174" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="700">1000</text>
      <text x="260" y="174" textAnchor="middle" fill="#b91c1c" fontSize="11" fontWeight="800">1609 m</text>
    </VocabSvgCanvas>
  ),

  roadmap: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={116} ry={8} />
      {/* Intercity highway & arterial network map */}
      <rect x="26" y="20" width="252" height="152" rx="14" fill="#fffbeb" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Yellow secondary routes */}
      <path d="M 30 62 L 146 96 L 274 52" stroke="#f59e0b" strokeWidth="5" fill="none" />
      <path d="M 88 22 L 146 96 L 198 170" stroke="#f59e0b" strokeWidth="5" fill="none" />

      {/* Bold red & blue primary motorways + interchange ring */}
      <circle cx="146" cy="96" r="24" fill="none" stroke="#285bcc" strokeWidth="5" />
      <path d="M 28 138 Q 98 118 146 96 T 274 128" stroke="#ef4444" strokeWidth="7" fill="none" />
      <path d="M 148 22 L 146 170" stroke="#285bcc" strokeWidth="6.5" fill="none" />

      {/* Highway route number shields */}
      <rect x="64" y="110" width="24" height="18" rx="4" fill="#ffffff" stroke="#ef4444" strokeWidth="2" />
      <text x="76" y="123" textAnchor="middle" fill="#1e2f47" fontSize="10.5" fontWeight="800">1</text>

      <rect x="134" y="38" width="24" height="18" rx="4" fill="#ffffff" stroke="#285bcc" strokeWidth="2" />
      <text x="146" y="51" textAnchor="middle" fill="#1e2f47" fontSize="10.5" fontWeight="800">5</text>

      {/* City hub nodes */}
      <circle cx="146" cy="96" r="6.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="236" cy="118" r="5.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'scales (measure)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Map sheet background + magnified callout highlighting the graphic Map Scale bar */}
      <rect x="26" y="20" width="252" height="152" rx="14" fill="#eaf3ff" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 28 78 Q 116 48 198 82 T 276 64 L 276 170 L 28 170 Z" fill="#dcfce7" />

      {/* Highlighted callout panel zooming in on the alternating black/white map scale */}
      <rect x="48" y="84" width="208" height="72" rx="12" fill="#ffffff" stroke="#285bcc" strokeWidth="2.8" />
      <text x="152" y="104" textAnchor="middle" fill="#285bcc" fontSize="12" fontWeight="800">1 : 50</text>

      {/* Classic cartographic alternating black/white scale segments */}
      <rect x="68" y="114" width="42" height="12" fill="#1e2f47" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="110" y="114" width="42" height="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="152" y="114" width="42" height="12" fill="#1e2f47" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="194" y="114" width="42" height="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />

      <text x="68" y="144" textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">0</text>
      <text x="110" y="144" textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">5</text>
      <text x="152" y="144" textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">10</text>
      <text x="236" y="144" textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">20</text>

      {/* Cartographer divider calipers above measuring one segment */}
      <path d="M 110 80 L 131 36 L 152 80" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="131" cy="36" r="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'street map': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-smap`}>
          <rect x="26" y="18" width="252" height="156" rx="14" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={176} rx={116} ry={7} />
      <g clipPath={`url(#${uid}-smap)`}>
        <rect x="26" y="18" width="252" height="156" fill="#f1f5f9" />
        {/* Urban city blocks & green city square */}
        <rect x="36" y="28" width="54" height="38" rx="4" fill="#e2e8f0" />
        <rect x="104" y="28" width="66" height="38" rx="4" fill="#bbf7d0" />
        <rect x="184" y="28" width="84" height="38" rx="4" fill="#e2e8f0" />

        <rect x="36" y="80" width="54" height="42" rx="4" fill="#fde68a" />
        <rect x="104" y="80" width="66" height="42" rx="4" fill="#e2e8f0" />
        <rect x="184" y="80" width="84" height="42" rx="4" fill="#dbeafe" />

        <rect x="36" y="136" width="134" height="32" rx="4" fill="#e2e8f0" />
        <rect x="184" y="136" width="84" height="32" rx="4" fill="#fecaca" />

        {/* Winding urban river + small bridges */}
        <path d="M 26 128 Q 118 118 176 144 T 278 122" stroke="#38bdf8" strokeWidth="10" fill="none" />
        <rect x="92" y="116" width="10" height="18" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />
        <rect x="172" y="132" width="10" height="18" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />

        {/* Crisp white urban street grid */}
        <line x1="97" y1="18" x2="97" y2="174" stroke="#ffffff" strokeWidth="7" />
        <line x1="177" y1="18" x2="177" y2="174" stroke="#ffffff" strokeWidth="7" />
        <line x1="26" y1="73" x2="278" y2="73" stroke="#ffffff" strokeWidth="7" />

        <MapPin x={138} y={108} scale={0.78} fill="#ef4444" />
      </g>
      <rect x="26" y="18" width="252" height="156" rx="14" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
