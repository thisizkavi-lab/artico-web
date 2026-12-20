import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 51: Weather and climate (63 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   ========================================================================== */

function CloudShape({
  cx,
  cy,
  scale = 1,
  fill = '#ffffff',
  shade = '#dbeafe',
  stroke = '#1e2f47',
  animClass = '',
}) {
  const inner = (
    <g>
      <path
        d="M -34 18 C -48 18 -54 5 -45 -5 C -43 -16 -31 -21 -21 -16 C -15 -31 6 -33 15 -18 C 26 -22 39 -15 40 -3 C 51 -1 52 18 36 18 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M -40 10 Q -2 15 41 9 C 43 14 40 16.5 35 16.5 L -33 16.5 C -39 16.5 -42 13 -40 10 Z"
        fill={shade}
      />
      <path
        d="M -13 -21 Q -3 -27 8 -20"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.85"
      />
    </g>
  )
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {animClass ? <g className={`vv-box ${animClass}`}>{inner}</g> : inner}
    </g>
  )
}

function Thermometer({
  cx = 152,
  topY = 28,
  bulbY = 144,
  level = 0.55,
  mercury = '#ef4444',
  mercuryDark = '#b91c1c',
  ticks = 5,
  tickSide = 1,
}) {
  const span = bulbY - topY - 26
  const fillTop = bulbY - 14 - Math.max(0.06, Math.min(1, level)) * span
  return (
    <g>
      {/* Outer shadow */}
      <circle cx={cx + 2} cy={bulbY + 4} r="20" fill="#0f172a" opacity="0.09" />
      {/* Unified glass bulb + stem */}
      <rect
        x={cx - 10}
        y={topY}
        width="20"
        height={bulbY - topY}
        rx="10"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.5"
      />
      <circle
        cx={cx}
        cy={bulbY}
        r="19"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.5"
      />
      {/* Seamless white bridge hiding inner circle seam */}
      <rect x={cx - 8.5} y={bulbY - 20} width="17" height="12" fill="#ffffff" />
      {/* Capillary channel */}
      <rect x={cx - 4.5} y={topY + 8} width="9" height={bulbY - topY - 12} rx="4.5" fill="#e2e8f0" />
      {/* Mercury column + bulb */}
      <rect x={cx - 4.5} y={fillTop} width="9" height={bulbY - fillTop} rx="4.5" fill={mercury} />
      <circle cx={cx} cy={bulbY} r="13" fill={mercury} stroke={mercuryDark} strokeWidth="1.5" />
      {/* Glass highlights */}
      <line
        x1={cx - 5.5}
        y1={topY + 11}
        x2={cx - 5.5}
        y2={bulbY - 22}
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d={`M ${cx - 7} ${bulbY - 4} A 8 8 0 0 1 ${cx - 1} ${bulbY - 9}`}
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Scale ticks */}
      {ticks > 0 &&
        Array.from({ length: ticks }, (_, i) => {
          const ty = topY + 14 + (i * (span - 2)) / Math.max(1, ticks - 1)
          const major = i === 0 || i === Math.floor(ticks / 2) || i === ticks - 1
          const x1 = cx + tickSide * 13
          const x2 = cx + tickSide * (major ? 21 : 17)
          return (
            <line
              key={i}
              x1={x1}
              y1={ty}
              x2={x2}
              y2={ty}
              stroke="#1e2f47"
              strokeWidth={major ? '2.2' : '1.6'}
              strokeLinecap="round"
            />
          )
        })}
    </g>
  )
}

function RollingHills({ yBase = 144, front = '#4ade80', back = '#86efac', stroke = '#15803d' }) {
  return (
    <g>
      <path
        d={`M 0 ${yBase + 4} Q 78 ${yBase - 24} 162 ${yBase - 2} T 304 ${yBase - 12} L 304 192 L 0 192 Z`}
        fill={back}
      />
      <path
        d={`M 0 ${yBase + 16} Q 96 ${yBase - 8} 194 ${yBase + 12} T 304 ${yBase + 4} L 304 192 L 0 192 Z`}
        fill={front}
        stroke={stroke || 'none'}
        strokeWidth={stroke ? '2' : '0'}
      />
    </g>
  )
}

function PineTree({ cx, baseY, scale = 1, foliage = '#15803d', snow = false }) {
  return (
    <g transform={`translate(${cx}, ${baseY}) scale(${scale})`}>
      <rect x="-4" y="-14" width="8" height="14" rx="2" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon
        points="0,-46 -22,-12 22,-12"
        fill={foliage}
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon
        points="0,-60 -17,-30 17,-30"
        fill={foliage}
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {snow && (
        <g>
          <polygon points="0,-60 -10,-43 0,-40 10,-43" fill="#ffffff" />
          <polygon points="-13,-30 -19,-18 -8,-19 0,-22 9,-19 19,-18 13,-30" fill="#ffffff" opacity="0.92" />
        </g>
      )}
    </g>
  )
}

function CrystalFlake({ cx, cy, r = 10, color = '#38bdf8', strokeWidth = 2 }) {
  return (
    <g>
      {[0, 60, 120].map((deg) => (
        <g key={deg} transform={`rotate(${deg} ${cx} ${cy})`}>
          <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
          <path
            d={`M ${cx - r * 0.34} ${cy - r * 0.66} L ${cx} ${cy - r * 0.38} L ${cx + r * 0.34} ${cy - r * 0.66}`}
            stroke={color}
            strokeWidth={strokeWidth * 0.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={`M ${cx - r * 0.34} ${cy + r * 0.66} L ${cx} ${cy + r * 0.38} L ${cx + r * 0.34} ${cy + r * 0.66}`}
            stroke={color}
            strokeWidth={strokeWidth * 0.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: General weather and temperature (19 terms)
     ======================================================================== */

  'boiling': (uid) => (
    <VocabSvgCanvas bg="#fff7ed">
      <defs>
        <linearGradient id={`${uid}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <GroundShadow cx={136} cy={169} rx={72} ry={8} />
      {/* Burner base + animated flames */}
      <rect x="88" y="158" width="96" height="8" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <g className="vv-box vv-anim-flame">
        <path d="M 106 158 Q 112 138 118 158 Z" fill="#f97316" />
        <path d="M 128 158 Q 136 134 144 158 Z" fill="#ef4444" />
        <path d="M 131 158 Q 136 144 141 158 Z" fill="#fde047" />
        <path d="M 154 158 Q 160 138 166 158 Z" fill="#f97316" />
      </g>
      {/* Pot handles + cutaway pot body */}
      <path d="M 68 94 H 56 A 6 6 0 0 0 56 106 H 68" stroke="#1e2f47" strokeWidth="3.2" fill="none" />
      <path d="M 204 94 H 216 A 6 6 0 0 1 216 106 H 204" stroke="#1e2f47" strokeWidth="3.2" fill="none" />
      <rect x="68" y="80" width="136" height="62" rx="12" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="75" y="92" width="122" height="44" rx="8" fill={`url(#${uid}-water)`} />
      {/* Rolling water surface */}
      <path
        d="M 75 94 Q 96 86 116 94 T 156 94 T 197 94"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        className="vv-box vv-anim-wave"
      />
      {/* Rising boiling bubbles */}
      <g className="vv-box vv-anim-slide-up">
        <circle cx="98" cy="122" r="5" fill="#ffffff" opacity="0.88" />
        <circle cx="136" cy="114" r="6.5" fill="#ffffff" opacity="0.92" />
        <circle cx="168" cy="124" r="4.8" fill="#ffffff" opacity="0.85" />
        <circle cx="120" cy="102" r="4" fill="#dbeafe" />
        <circle cx="154" cy="104" r="5" fill="#dbeafe" />
      </g>
      {/* Vigorous steam plumes */}
      <path d="M 104 72 C 98 58 112 46 104 30" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 136 70 C 130 54 144 42 136 24" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" className="vv-anim-steam-2" />
      <path d="M 168 72 C 162 58 176 46 168 30" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-steam" />
      {/* Mini maxed-out red thermometer on right */}
      <Thermometer cx={252} topY={42} bulbY={144} level={0.98} mercury="#ef4444" ticks={4} tickSide={-1} />
    </VocabSvgCanvas>
  ),

  'boiling point': (uid) => (
    <VocabSvgCanvas bg="#fef2f2">
      <defs>
        <linearGradient id={`${uid}-bp-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff1f2" />
          <stop offset="100%" stopColor="#ffedd5" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-bp-bg)`} />
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Precision thermometer on left */}
      <Thermometer cx={92} topY={26} bulbY={148} level={0.95} mercury="#ef4444" ticks={5} tickSide={-1} />
      {/* Highlighted threshold line at 100 degrees */}
      <line
        x1="52"
        y1="44"
        x2="254"
        y2="44"
        stroke="#ef4444"
        strokeWidth="2.4"
        strokeDasharray="6 4"
      />
      <circle cx="92" cy="44" r="15" fill="#ef4444" opacity="0.26" className="vv-box vv-anim-pulse-ring" />
      <circle cx="92" cy="44" r="5.5" fill="#fef08a" stroke="#b91c1c" strokeWidth="2.2" />
      {/* 100 degree target callout badge */}
      <rect x="134" y="26" width="66" height="34" rx="9" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <text x="167" y="49" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">
        100°
      </text>
      <DirectionArrow x1={130} y1={44} x2={106} y2={44} color="#b91c1c" width={3.2} head={7} />
      {/* Lab beaker bubbling right at threshold */}
      <path
        d="M 190 88 L 190 148 A 10 10 0 0 0 200 158 L 248 158 A 10 10 0 0 0 258 148 L 258 88"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.5"
      />
      <line x1="184" y1="88" x2="264" y2="88" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="193" y="108" width="62" height="47" rx="6" fill="#60a5fa" />
      <g className="vv-box vv-anim-slide-up">
        <circle cx="212" cy="134" r="4.5" fill="#ffffff" />
        <circle cx="230" cy="122" r="5.5" fill="#ffffff" />
        <circle cx="242" cy="138" r="4" fill="#dbeafe" />
      </g>
      <path d="M 214 82 Q 208 68 216 56" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 236 82 Q 230 68 238 56" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'Celsius': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={171} rx={98} ry={8} />
      {/* Metric thermometer calibration plaque */}
      <rect x="44" y="20" width="216" height="150" rx="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="44" y="20" width="84" height="150" rx="18" fill="#dbeafe" />
      <rect x="110" y="20" width="18" height="150" fill="#dbeafe" />
      <line x1="128" y1="20" x2="128" y2="170" stroke="#93c5fd" strokeWidth="2" />
      <Thermometer cx={86} topY={32} bulbY={144} level={0.62} mercury="#285bcc" mercuryDark="#1e3a8a" ticks={6} tickSide={1} />
      {/* Metric 100 / 50 / 0 reference markers */}
      <text x="154" y="50" fill="#ef4444" fontSize="14" fontWeight="800">
        100°
      </text>
      <text x="154" y="92" fill="#0d9488" fontSize="13" fontWeight="700">
        50°
      </text>
      <text x="154" y="132" fill="#2563eb" fontSize="14" fontWeight="800">
        0°
      </text>
      {/* Focal Celsius unit emblem */}
      <circle cx="216" cy="94" r="30" fill="#285bcc" opacity="0.2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="216" cy="94" r="25" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.5" />
      <text x="216" y="102" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">
        °C
      </text>
      <DirectionArrow x1={216} y1={146} x2={216} y2={125} color="#ef4444" width={3.2} head={7} />
    </VocabSvgCanvas>
  ),

  'chilly': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Crisp cool sky + brisk autumn breeze */}
      <RollingHills yBase={146} front="#84cc16" back="#bef264" stroke="#4d7c0f" />
      {/* Brisk cool air ribbons + drifting autumn leaves */}
      <path
        d="M 24 58 Q 66 48 104 58"
        stroke="#38bdf8"
        strokeWidth="3"
        strokeLinecap="round"
        className="vv-box vv-anim-wave"
      />
      <path
        d="M 34 80 Q 74 72 112 80"
        stroke="#7dd3fc"
        strokeWidth="2.6"
        strokeLinecap="round"
        className="vv-box vv-anim-wave-delay"
      />
      <g className="vv-box vv-anim-slide-right">
        <ellipse cx="76" cy="68" rx="8" ry="4.5" transform="rotate(-24 76 68)" fill="#f97316" stroke="#9a3412" strokeWidth="1.6" />
        <ellipse cx="222" cy="56" rx="7.5" ry="4" transform="rotate(20 222 56)" fill="#eab308" stroke="#854d0e" strokeWidth="1.6" />
      </g>
      {/* Person in light sweater hugging shoulders & shivering slightly */}
      <g className="vv-box vv-anim-shiver">
        {/* Shiver ticks */}
        <path d="M 116 74 L 110 70 M 114 84 L 107 84" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 188 74 L 194 70 M 190 84 L 197 84" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
        {/* Torso in autumn teal cardigan */}
        <path
          d="M 122 156 L 128 104 C 128 94 176 94 176 104 L 182 156 Z"
          fill="#0d9488"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Crossed arms hugging own shoulders */}
        <path
          d="M 126 112 Q 152 126 174 108"
          stroke="#0f766e"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 178 114 Q 152 130 130 110"
          stroke="#14b8a6"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M 126 112 Q 152 126 174 108" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        {/* Head */}
        <circle cx="152" cy="76" r="20" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 132 72 C 134 52 170 52 172 72 C 164 64 140 64 132 72 Z" fill="#78350f" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="145" cy="76" r="2.2" fill="#1e2f47" />
        <circle cx="159" cy="76" r="2.2" fill="#1e2f47" />
        <circle cx="139" cy="82" r="3.5" fill="#fb7185" opacity="0.55" />
        <circle cx="165" cy="82" r="3.5" fill="#fb7185" opacity="0.55" />
        <path d="M 146 86 Q 149 83 152 86 T 158 86" stroke="#1e2f47" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      {/* Cool-side thermometer */}
      <Thermometer cx={256} topY={46} bulbY={140} level={0.34} mercury="#38bdf8" mercuryDark="#0284c7" ticks={4} tickSide={-1} />
    </VocabSvgCanvas>
  ),

  'climate': (uid) => (
    <VocabSvgCanvas bg="#eef4fc">
      <defs>
        <clipPath id={`${uid}-globe`}>
          <circle cx="152" cy="96" r="60" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={168} rx={68} ry={8} />
      {/* Orbital long-term atmospheric ring */}
      <ellipse
        cx="152"
        cy="96"
        rx="86"
        ry="28"
        transform="rotate(-16 152 96)"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="2.4"
        strokeDasharray="6 5"
      />
      {/* Earth clipped into latitude climate bands */}
      <g clipPath={`url(#${uid}-globe)`}>
        {/* Polar north (arctic ice) */}
        <rect x="90" y="34" width="124" height="22" fill="#e0f2fe" />
        {/* Temperate zone (lush forest green) */}
        <rect x="90" y="56" width="124" height="26" fill="#86efac" />
        {/* Equatorial / arid tropical belt (golden-amber & warm coral) */}
        <rect x="90" y="82" width="124" height="28" fill="#fde68a" />
        {/* Southern temperate zone */}
        <rect x="90" y="110" width="124" height="24" fill="#86efac" />
        {/* Polar south (antarctic ice) */}
        <rect x="90" y="134" width="124" height="24" fill="#e0f2fe" />
        {/* Stylized continent silhouettes */}
        <path
          d="M 118 52 C 134 50 144 62 138 76 C 132 88 144 96 140 116 C 134 130 122 126 118 110 C 112 92 108 68 118 52 Z"
          fill="#16a34a"
          opacity="0.45"
        />
        <path
          d="M 164 58 C 182 54 198 68 192 88 C 186 104 176 122 166 116 C 158 108 156 76 164 58 Z"
          fill="#d97706"
          opacity="0.42"
        />
        {/* Latitude dashed lines */}
        {[56, 82, 110, 134].map((ly) => (
          <line key={ly} x1="92" y1={ly} x2="212" y2={ly} stroke="#1e2f47" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.55" />
        ))}
      </g>
      <circle cx="152" cy="96" r="60" fill="none" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Zone icons flanking the globe: snowflake at pole, sun at equator */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '60px 44px' }}>
        <CrystalFlake cx={60} cy={44} r={12} color="#0284c7" strokeWidth={2.2} />
      </g>
      <SunWithRays cx={246} cy={96} r={15} rayLen={6} />
      {/* Tiny cactus emblem near arid belt */}
      <g transform="translate(56, 138)">
        <line x1="0" y1="12" x2="0" y2="-10" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
        <path d="M -8 2 V -4 M -8 2 H 0" stroke="#15803d" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M 8 0 V -6 M 8 0 H 0" stroke="#15803d" strokeWidth="3.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'cold (temperature)': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Crisp snowy winter ground */}
      <RollingHills yBase={148} front="#f8fafc" back="#e2e8f0" stroke="#94a3b8" />
      <PineTree cx={52} baseY={154} scale={0.95} snow={true} />
      {/* Bundled winter figure in knit beanie & thick scarf with visible cold breath */}
      <g>
        <path
          d="M 104 162 L 110 112 C 110 102 158 102 158 112 L 164 162 Z"
          fill="#285bcc"
          stroke="#1e2f47"
          strokeWidth="2.4"
        />
        <circle cx="134" cy="82" r="19" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Warm red knit beanie + pom-pom */}
        <path d="M 114 78 C 114 56 154 56 154 78 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="112" y="74" width="44" height="8" rx="4" fill="#fecaca" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="134" cy="56" r="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        {/* Thick wrapped scarf */}
        <rect x="114" y="96" width="40" height="13" rx="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="138" y="104" width="11" height="24" rx="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="128" cy="84" r="2.2" fill="#1e2f47" />
        <circle cx="141" cy="84" r="2.2" fill="#1e2f47" />
        {/* Visible cold white breath puff */}
        <g className="vv-box vv-anim-slide-right">
          <circle cx="164" cy="88" r="5" fill="#ffffff" opacity="0.88" />
          <circle cx="173" cy="85" r="7" fill="#ffffff" opacity="0.82" />
          <circle cx="182" cy="89" r="5.5" fill="#ffffff" opacity="0.72" />
        </g>
      </g>
      {/* Prominent low-mercury blue thermometer + downward cold arrow */}
      <Thermometer cx={228} topY={30} bulbY={146} level={0.18} mercury="#2563eb" mercuryDark="#1e3a8a" ticks={5} tickSide={1} />
      <DirectionArrow x1={200} y1={58} x2={200} y2={114} color="#2563eb" width={3.4} head={8} className="vv-box vv-anim-slide-down" />
    </VocabSvgCanvas>
  ),

  'cool': () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Sunny background on far left, refreshing leafy shade covering center-right */}
      <SunWithRays cx={52} cy={44} r={16} rayLen={6} />
      <RollingHills yBase={144} front="#6ee7b7" back="#a7f3d0" stroke="#059669" />
      {/* Cool blue-teal shade pool cast on lawn */}
      <ellipse cx="176" cy="160" rx="84" ry="16" fill="#0d9488" opacity="0.24" />
      {/* Lush shade tree */}
      <rect x="184" y="96" width="14" height="62" rx="4" fill="#78350f" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="168" cy="76" r="28" fill="#10b981" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="212" cy="78" r="26" fill="#059669" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="190" cy="56" r="30" fill="#34d399" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Refreshing gentle turquoise breeze curls */}
      <path
        d="M 64 102 C 94 92 122 112 148 98 A 8 8 0 1 0 140 86"
        stroke="#0d9488"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        className="vv-box vv-anim-wave"
      />
      <path
        d="M 78 122 C 106 114 130 128 156 118"
        stroke="#14b8a6"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
        className="vv-box vv-anim-wave-delay"
      />
      <g className="vv-box vv-anim-float">
        <ellipse cx="122" cy="86" rx="8" ry="4.5" transform="rotate(-18 122 86)" fill="#34d399" stroke="#065f46" strokeWidth="1.6" />
      </g>
      {/* Pleasant cool-zone thermometer */}
      <Thermometer cx={264} topY={44} bulbY={144} level={0.4} mercury="#14b8a6" mercuryDark="#0f766e" ticks={4} tickSide={-1} />
    </VocabSvgCanvas>
  ),

  'degrees (temperature)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Sleek weather readout card */}
      <rect x="36" y="26" width="232" height="136" rx="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <Thermometer cx={80} topY={40} bulbY={142} level={0.62} mercury="#f59e0b" mercuryDark="#b45309" ticks={4} tickSide={1} />
      <text x="110" y="60" fill="#64748b" fontSize="11" fontWeight="700">
        30°
      </text>
      <text x="110" y="88" fill="#64748b" fontSize="11" fontWeight="700">
        20°
      </text>
      <text x="110" y="116" fill="#64748b" fontSize="11" fontWeight="700">
        10°
      </text>
      {/* Large numeric readout with highlighted degree ring */}
      <text x="174" y="116" textAnchor="middle" fill="#1e2f47" fontSize="50" fontWeight="800">
        25
      </text>
      {/* Focal highlight on the degree symbol itself */}
      <circle cx="219" cy="78" r="20" fill="#ef4444" opacity="0.24" className="vv-box vv-anim-pulse-ring" />
      <circle cx="219" cy="78" r="9.5" fill="#fef08a" stroke="#ef4444" strokeWidth="4" />
      <DirectionArrow x1={252} y1={46} x2={231} y2={67} color="#ef4444" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  'Fahrenheit': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={171} rx={98} ry={8} />
      {/* Classic ivory & warm amber Fahrenheit scale plaque */}
      <rect x="44" y="20" width="216" height="150" rx="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="44" y="20" width="84" height="150" rx="18" fill="#ffedd5" />
      <rect x="110" y="20" width="18" height="150" fill="#ffedd5" />
      <line x1="128" y1="20" x2="128" y2="170" stroke="#fdba74" strokeWidth="2" />
      <Thermometer cx={86} topY={32} bulbY={144} level={0.62} mercury="#ea580c" mercuryDark="#9a3412" ticks={6} tickSide={1} />
      {/* Iconic 212 / 72 / 32 Fahrenheit reference marks */}
      <text x="148" y="50" fill="#ef4444" fontSize="14" fontWeight="800">
        212°
      </text>
      <text x="148" y="92" fill="#d97706" fontSize="13" fontWeight="700">
        72°
      </text>
      <text x="148" y="132" fill="#2563eb" fontSize="14" fontWeight="800">
        32°
      </text>
      {/* Focal Fahrenheit unit medallion */}
      <circle cx="218" cy="94" r="30" fill="#ea580c" opacity="0.2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="218" cy="94" r="25" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.5" />
      <text x="218" y="102" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">
        °F
      </text>
      <DirectionArrow x1={218} y1={146} x2={218} y2={125} color="#285bcc" width={3.2} head={7} />
    </VocabSvgCanvas>
  ),

  'forecast': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />
      {/* Broadcast 4-day weather forecast screen */}
      <rect x="20" y="20" width="264" height="144" rx="14" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="28" y="28" width="248" height="128" rx="9" fill="#f8fafc" />
      {/* Top timeline forward arrow bar */}
      <rect x="28" y="28" width="248" height="24" rx="9" fill="#285bcc" />
      <rect x="28" y="42" width="248" height="10" fill="#285bcc" />
      <DirectionArrow x1={64} y1={40} x2={240} y2={40} color="#fde047" width={2.8} head={7} />
      {/* 4 upcoming day columns */}
      {[0, 1, 2, 3].map((d) => {
        const x = 36 + d * 59
        return (
          <g key={d}>
            <rect
              x={x}
              y="58"
              width="53"
              height="90"
              rx="8"
              fill={d === 2 ? '#dbeafe' : '#eef4fc'}
              stroke={d === 2 ? '#285bcc' : '#cbd5e1'}
              strokeWidth="1.8"
            />
            <text x={x + 26.5} y="73" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="800">
              {d + 1}
            </text>
          </g>
        )
      })}
      {/* Day 1: Sunny */}
      <SunWithRays cx={62.5} cy={104} r={11} rayLen={4.5} />
      {/* Day 2: Partly cloudy */}
      <circle cx="127" cy="98" r="9" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.8" />
      <CloudShape cx={119} cy={108} scale={0.38} />
      {/* Day 3: Rain predicted (highlighted) */}
      <CloudShape cx={180.5} cy={98} scale={0.38} fill="#cbd5e1" shade="#94a3b8" />
      <line x1="174" y1="112" x2="171" y2="122" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="186" y1="112" x2="183" y2="122" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain-2" />
      {/* Day 4: Clear sun */}
      <SunWithRays cx={239.5} cy={104} r={11} rayLen={4.5} />
      {/* Presenter pointer wand swinging toward predicted rainy day */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '132px 176px' }}>
        <line x1="132" y1="176" x2="176" y2="126" stroke="#ef4444" strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="176" cy="126" r="4.5" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'freezing': (uid) => (
    <VocabSvgCanvas bg="#cffafe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#ecfeff" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      {/* Sharp hanging icicle fringe all across top edge */}
      <polygon
        points="0,0 304,0 304,16 286,44 272,16 254,36 238,14 216,50 198,16 178,34 156,14 136,46 118,16 94,38 76,14 52,48 34,16 14,34 0,16"
        fill="#e0f2fe"
        stroke="#0284c7"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Drifting sub-zero ice crystals */}
      <g className="vv-box vv-anim-snow">
        <CrystalFlake cx={64} cy={88} r={11} color="#0284c7" />
      </g>
      <g className="vv-box vv-anim-snow-2">
        <CrystalFlake cx={242} cy={78} r={12} color="#0284c7" />
      </g>
      <g className="vv-box vv-anim-snow-3">
        <CrystalFlake cx={96} cy={136} r={9} color="#38bdf8" />
      </g>
      {/* Frozen encased thermometer shivering at extreme bottom */}
      <g className="vv-box vv-anim-shiver">
        {/* Jagged ice aura encasing bulb */}
        <polygon
          points="152,116 168,124 182,118 176,138 188,152 172,160 176,176 152,168 128,176 132,160 116,152 128,138 122,118 136,124"
          fill="#bae6fd"
          stroke="#0284c7"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <Thermometer cx={152} topY={42} bulbY={146} level={0.07} mercury="#0284c7" mercuryDark="#075985" ticks={5} tickSide={1} />
      </g>
    </VocabSvgCanvas>
  ),

  'freezing point': (uid) => (
    <VocabSvgCanvas bg="#f0f9ff">
      <defs>
        <linearGradient id={`${uid}-fp-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#f0f9ff" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-fp-bg)`} />
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />
      {/* Precision thermometer on left calibrated at 0 degree freezing point */}
      <Thermometer cx={88} topY={26} bulbY={148} level={0.36} mercury="#0284c7" mercuryDark="#075985" ticks={5} tickSide={-1} />
      {/* Dashed horizontal freezing-point threshold line */}
      <line
        x1="48"
        y1="98"
        x2="262"
        y2="98"
        stroke="#0284c7"
        strokeWidth="2.4"
        strokeDasharray="6 4"
      />
      <circle cx="88" cy="98" r="15" fill="#0284c7" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <circle cx="88" cy="98" r="5.5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.4" />
      {/* 0 degree badge + pointer */}
      <rect x="128" y="54" width="56" height="32" rx="9" fill="#0284c7" stroke="#1e2f47" strokeWidth="2.2" />
      <text x="156" y="75" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">
        0°
      </text>
      <DirectionArrow x1={124} y1={98} x2={102} y2={98} color="#0284c7" width={3.2} head={7} />
      {/* Phase-transition visual: liquid water droplet above vs solid ice cube below */}
      <path
        d="M 224 44 C 224 44 206 66 206 76 A 18 18 0 0 0 242 76 C 242 66 224 44 224 44 Z"
        fill="#3b82f6"
        stroke="#1e2f47"
        strokeWidth="2.3"
      />
      <rect x="202" y="112" width="44" height="44" rx="8" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="210" y1="122" x2="224" y2="118" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <CrystalFlake cx={224} cy={134} r={9} color="#0284c7" strokeWidth={1.8} />
    </VocabSvgCanvas>
  ),

  'hot': (uid) => (
    <VocabSvgCanvas bg="#ffedd5">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdba74" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      {/* Scorching ground */}
      <RollingHills yBase={150} front="#f59e0b" back="#fbbf24" stroke="#b45309" />
      {/* Blazing intense orange-red sun */}
      <SunWithRays cx={102} cy={78} r={34} rayLen={14} rays={12} fill="#f97316" rayColor="#ef4444" />
      {/* Shimmering heat waves rising from ground */}
      <path d="M 52 146 Q 46 130 54 116 Q 60 102 52 88" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 154 148 Q 148 132 156 118 Q 162 104 154 90" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />
      {/* Maxed red thermometer with pulsing heat halo */}
      <circle cx="226" cy="52" r="20" fill="#ef4444" opacity="0.25" className="vv-box vv-anim-pulse-ring" />
      <Thermometer cx={226} topY={28} bulbY={146} level={0.96} mercury="#ef4444" mercuryDark="#991b1b" ticks={5} tickSide={1} />
    </VocabSvgCanvas>
  ),

  'mild': (uid) => (
    <VocabSvgCanvas bg="#f0fdf4">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      {/* Gentle spring sun nestled behind a soft white puff cloud */}
      <SunWithRays cx={92} cy={54} r={19} rayLen={7} fill="#fde047" rayColor="#f59e0b" />
      <CloudShape cx={124} cy={66} scale={0.72} animClass="vv-anim-float" />
      <RollingHills yBase={142} front="#4ade80" back="#86efac" stroke="#16a34a" />
      {/* Blooming spring flowers & calm floating butterfly */}
      {[64, 118, 174].map((fx, idx) => (
        <g key={fx} transform={`translate(${fx}, ${152 + (idx % 2) * 8})`}>
          <line x1="0" y1="0" x2="0" y2="18" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="-5" cy="-2" r="4.5" fill={idx === 1 ? '#f472b6' : '#fb7185'} />
          <circle cx="5" cy="-2" r="4.5" fill={idx === 1 ? '#f472b6' : '#fb7185'} />
          <circle cx="0" cy="-7" r="4.5" fill={idx === 1 ? '#f472b6' : '#fb7185'} />
          <circle cx="0" cy="3" r="4.5" fill={idx === 1 ? '#f472b6' : '#fb7185'} />
          <circle cx="0" cy="-2" r="3.5" fill="#fde047" />
        </g>
      ))}
      <g transform="translate(178, 96)">
        <g className="vv-box vv-anim-float-delay">
          <ellipse cx="-6" cy="-3" rx="7" ry="5" transform="rotate(-25 -6 -3)" fill="#a78bfa" stroke="#1e2f47" strokeWidth="1.6" />
          <ellipse cx="6" cy="-3" rx="7" ry="5" transform="rotate(25 6 -3)" fill="#a78bfa" stroke="#1e2f47" strokeWidth="1.6" />
          <line x1="0" y1="-8" x2="0" y2="5" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
      {/* Balanced middle comfort-zone thermometer */}
      <rect x="220" y="72" width="54" height="24" rx="8" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.8" />
      <Thermometer cx={247} topY={32} bulbY={144} level={0.52} mercury="#22c55e" mercuryDark="#15803d" ticks={5} tickSide={-1} />
    </VocabSvgCanvas>
  ),

  'minus': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Sub-zero temperature panel highlighting the minus sign */}
      <rect x="34" y="26" width="236" height="138" rx="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Thermometer with zero-line mid-stem and mercury below zero */}
      <line x1="52" y1="84" x2="122" y2="84" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
      <text x="126" y="88" fill="#475569" fontSize="12" fontWeight="800">
        0°
      </text>
      <Thermometer cx={84} topY={38} bulbY={142} level={0.22} mercury="#0284c7" mercuryDark="#075985" ticks={5} tickSide={-1} />
      {/* Frosted digital sign showing -10 degrees with glowing focal minus bar */}
      <rect x="144" y="56" width="108" height="76" rx="14" fill="#0f172a" stroke="#0284c7" strokeWidth="2.5" />
      <circle cx="169" cy="94" r="19" fill="#ef4444" opacity="0.3" className="vv-box vv-anim-pulse-ring" />
      <rect x="157" y="90" width="24" height="8" rx="4" fill="#fb7185" stroke="#ffffff" strokeWidth="1.5" />
      <text x="214" y="108" textAnchor="middle" fill="#7dd3fc" fontSize="34" fontWeight="800">
        10°
      </text>
      <DirectionArrow x1={169} y1={36} x2={169} y2={74} color="#ef4444" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  'stifling': (uid) => (
    <VocabSvgCanvas bg="#fed7aa">
      <defs>
        <linearGradient id={`${uid}-oppressive`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="55%" stopColor="#fdba74" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-oppressive)`} />
      {/* Heavy low ceiling of stagnant hot air pressing downward */}
      <g className="vv-box vv-anim-slide-down">
        <path d="M 18 28 Q 84 40 152 28 T 286 28" stroke="#9a3412" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M 28 46 Q 92 58 156 46 T 276 46" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" fill="none" />
        <DirectionArrow x1={62} y1={22} x2={62} y2={62} color="#9a3412" width={3} head={7} />
        <DirectionArrow x1={242} y1={22} x2={242} y2={62} color="#9a3412" width={3} head={7} />
      </g>
      {/* Overheated person fanning face & wiping sweat in breathless air */}
      <path
        d="M 108 184 L 116 128 C 116 116 180 116 180 128 L 188 184 Z"
        fill="#f97316"
        stroke="#1e2f47"
        strokeWidth="2.5"
      />
      {/* Open loosened collar */}
      <polygon points="136,120 148,140 160,120" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="148" cy="92" r="24" fill="#fca5a5" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 125 84 C 128 62 168 62 171 84 C 160 76 136 76 125 84 Z" fill="#1e293b" />
      {/* Tired squinted eyes + gasping mouth */}
      <path d="M 135 90 L 143 92 M 153 92 L 161 90" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="148" cy="103" rx="5.5" ry="4" fill="#7f1d1d" />
      {/* Falling sweat beads */}
      <path
        d="M 120 88 C 120 88 116 95 116 98 A 4 4 0 0 0 124 98 Z"
        fill="#38bdf8"
        stroke="#0284c7"
        strokeWidth="1.4"
        className="vv-box vv-anim-drip"
      />
      {/* Raised arm & hand holding oscillating hand fan */}
      <path d="M 176 132 L 191 142 L 204 136" fill="none" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 176 132 L 191 142 L 204 136" fill="none" stroke="#f97316" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 192 141 L 204 136" fill="none" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" />
      <path d="M 192 141 L 204 136" fill="none" stroke="#fbd3b4" strokeWidth="6.5" strokeLinecap="round" />
      {/* Hand fan oscillating frantically */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '204px 136px' }}>
        <line x1="204" y1="136" x2="204" y2="116" stroke="#1e2f47" strokeWidth="6.5" strokeLinecap="round" />
        <line x1="204" y1="136" x2="204" y2="116" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 182 104 A 24 24 0 0 1 226 104 L 204 120 Z" fill="#fef08a" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      <circle cx="204" cy="136" r="5.2" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'temperature': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-split`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="50%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#ffedd5" />
        </linearGradient>
        <linearGradient id={`${uid}-merc`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-split)`} />
      <GroundShadow cx={152} cy={171} rx={52} ry={7} />
      {/* Cold emblem on lower-left, warm sun emblem on upper-right */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '72px 134px' }}>
        <CrystalFlake cx={72} cy={134} r={18} color="#2563eb" strokeWidth={2.6} />
      </g>
      <SunWithRays cx={232} cy={56} r={20} rayLen={8} />
      {/* Hero dual-scale thermometer in exact center */}
      <Thermometer
        cx={152}
        topY={22}
        bulbY={148}
        level={0.65}
        mercury={`url(#${uid}-merc)`}
        mercuryDark="#1e2f47"
        ticks={6}
        tickSide={1}
      />
      {/* Matching ticks on left side for symmetrical instrument look */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const ty = 36 + i * 19.6
        const major = i === 0 || i === 3 || i === 5
        return (
          <line
            key={i}
            x1={139}
            y1={ty}
            x2={major ? 131 : 135}
            y2={ty}
            stroke="#1e2f47"
            strokeWidth={major ? '2.2' : '1.6'}
            strokeLinecap="round"
          />
        )
      })}
      {/* Up/down thermal arrows */}
      <DirectionArrow x1={194} y1={84} x2={194} y2={48} color="#ef4444" width={2.8} head={6.5} className="vv-box vv-anim-slide-up" />
      <DirectionArrow x1={110} y1={98} x2={110} y2={132} color="#2563eb" width={2.8} head={6.5} className="vv-box vv-anim-slide-down" />
    </VocabSvgCanvas>
  ),

  'warm': (uid) => (
    <VocabSvgCanvas bg="#fef9c3">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fffbeb" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      {/* Cozy golden sun + soft radiant aura */}
      <circle cx="88" cy="58" r="40" fill="#fbbf24" opacity="0.22" className="vv-box vv-anim-rays" />
      <SunWithRays cx={88} cy={58} r={22} rayLen={9} fill="#fbbf24" rayColor="#f59e0b" />
      <RollingHills yBase={144} front="#65a30d" back="#a3e635" stroke="#3f6212" />
      {/* Relaxed person enjoying pleasant outdoor warmth in short-sleeve tee */}
      <g>
        <path
          d="M 134 166 L 139 116 C 139 106 177 106 177 116 L 182 166 Z"
          fill="#fb923c"
          stroke="#1e2f47"
          strokeWidth="2.4"
        />
        {/* Open relaxed arms with outlined sleeves & forearms welcoming warmth */}
        <path d="M 139 118 L 128 111" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
        <path d="M 139 118 L 128 111" stroke="#fb923c" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 128 111 L 116 104" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <path d="M 128 111 L 116 104" stroke="#fbd3b4" strokeWidth="6.8" strokeLinecap="round" />
        <circle cx="115" cy="103" r="4.8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />

        <path d="M 177 118 L 188 111" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
        <path d="M 177 118 L 188 111" stroke="#fb923c" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 188 111 L 200 104" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <path d="M 188 111 L 200 104" stroke="#fbd3b4" strokeWidth="6.8" strokeLinecap="round" />
        <circle cx="201" cy="103" r="4.8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="158" cy="88" r="18" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 140 84 C 142 66 174 66 176 84 C 166 78 150 78 140 84 Z" fill="#78350f" />
        <path d="M 149 87 Q 152 84 155 87 M 161 87 Q 164 84 167 87" stroke="#1e2f47" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M 152 95 Q 158 101 164 95" stroke="#1e2f47" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>
      {/* Pleasant warm-amber thermometer */}
      <Thermometer cx={248} topY={38} bulbY={144} level={0.68} mercury="#f59e0b" mercuryDark="#b45309" ticks={5} tickSide={1} />
    </VocabSvgCanvas>
  ),

  'weather': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={116} ry={7} />
      {/* 2x2 Weather Quad Mosaic Card */}
      <rect x="24" y="18" width="256" height="152" rx="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Top-Left: Sunny sky */}
      <rect x="32" y="26" width="116" height="64" rx="11" fill="#bae6fd" />
      <SunWithRays cx={90} cy={58} r={15} rayLen={6} />
      {/* Top-Right: Rainy sky */}
      <rect x="156" y="26" width="116" height="64" rx="11" fill="#cbd5e1" />
      <CloudShape cx={214} cy={49} scale={0.48} fill="#f8fafc" shade="#cbd5e1" />
      <line x1="202" y1="64" x2="198" y2="78" stroke="#2563eb" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="214" y1="64" x2="210" y2="78" stroke="#2563eb" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="226" y1="64" x2="222" y2="78" stroke="#2563eb" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-3" />
      {/* Bottom-Left: Snowy sky */}
      <rect x="32" y="98" width="116" height="64" rx="11" fill="#dbeafe" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '90px 130px' }}>
        <CrystalFlake cx={90} cy={130} r={16} color="#2563eb" strokeWidth={2.4} />
      </g>
      {/* Bottom-Right: Storm & lightning */}
      <rect x="156" y="98" width="116" height="64" rx="11" fill="#334155" />
      <CloudShape cx={214} cy={118} scale={0.46} fill="#64748b" shade="#475569" />
      <polygon
        points="216,128 205,144 214,144 209,158 225,139 216,139"
        fill="#fde047"
        stroke="#ca8a04"
        strokeWidth="1.2"
        strokeLinejoin="round"
        className="vv-box vv-anim-rays"
      />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Sun, clouds, fog, and air (11 terms)
     ======================================================================== */

  'cloud': (uid) => (
    <VocabSvgCanvas bg="#bae6fd">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <GroundShadow cx={152} cy={156} rx={68} ry={8} opacity={0.11} />
      {/* Single sculpted hero cumulus cloud centered */}
      <CloudShape cx={152} cy={98} scale={1.65} fill="#ffffff" shade="#dbeafe" animClass="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'cloudy': (uid) => (
    <VocabSvgCanvas bg="#cbd5e1">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      {/* Faint peeking rim of sun mostly hidden behind layered clouds */}
      <circle cx="196" cy="50" r="18" fill="#fde047" opacity="0.75" />
      <CloudShape cx={78} cy={58} scale={0.95} fill="#f8fafc" shade="#cbd5e1" animClass="vv-anim-wave" />
      <CloudShape cx={212} cy={64} scale={1.08} fill="#ffffff" shade="#cbd5e1" animClass="vv-anim-wave-delay" />
      <CloudShape cx={144} cy={92} scale={1.18} fill="#f1f5f9" shade="#cbd5e1" animClass="vv-anim-wave" />
      <CloudShape cx={54} cy={104} scale={0.76} fill="#ffffff" shade="#dbeafe" animClass="vv-anim-wave-delay" />
      <RollingHills yBase={150} front="#4d7c0f" back="#65a30d" stroke="#365314" />
    </VocabSvgCanvas>
  ),

  'dry': () => (
    <VocabSvgCanvas bg="#fef3c7">
      {/* Crisp moisture-free desert air + low-moisture indicator */}
      <SunWithRays cx={64} cy={46} r={17} rayLen={7} fill="#fbbf24" rayColor="#d97706" />
      <path d="M 0 140 Q 98 128 198 142 T 304 136 L 304 192 L 0 192 Z" fill="#eab308" opacity="0.35" />
      <path d="M 0 150 Q 112 142 216 152 T 304 146 L 304 192 L 0 192 Z" fill="#fde68a" stroke="#ca8a04" strokeWidth="2" />
      {/* Cracked dry clay lines */}
      <path
        d="M 36 164 L 64 172 L 88 162 M 64 172 L 70 188 M 132 168 L 160 176 L 186 166"
        stroke="#a16207"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Saguaro cactus standing in crisp dry air */}
      <g transform="translate(106, 152)">
        <line x1="0" y1="0" x2="0" y2="-56" stroke="#15803d" strokeWidth="12" strokeLinecap="round" />
        <path d="M -20 -24 V -40 M -20 -24 H 0" stroke="#15803d" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M 20 -30 V -48 M 20 -30 H 0" stroke="#15803d" strokeWidth="9" strokeLinecap="round" fill="none" />
      </g>
      {/* Crossed-out moisture droplet card showing bone-dry air (10%) */}
      <rect x="176" y="34" width="96" height="96" rx="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path
        d="M 224 50 C 224 50 206 72 206 83 A 18 18 0 0 0 242 83 C 242 72 224 50 224 50 Z"
        fill="#dbeafe"
        stroke="#64748b"
        strokeWidth="2.2"
      />
      <line x1="198" y1="102" x2="250" y2="54" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
      <text x="224" y="119" textAnchor="middle" fill="#b45309" fontSize="14" fontWeight="800">
        10%
      </text>
    </VocabSvgCanvas>
  ),

  'fog': (uid) => (
    <VocabSvgCanvas bg="#dbe4ee">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      {/* Quiet lake & distant pines */}
      <rect x="0" y="138" width="304" height="54" fill="#94a3b8" />
      <PineTree cx={58} baseY={140} scale={0.95} foliage="#475569" />
      <PineTree cx={92} baseY={142} scale={0.78} foliage="#64748b" />
      <PineTree cx={242} baseY={140} scale={0.9} foliage="#475569" />
      {/* Thick white-silver ground mist banks hovering right above water */}
      <g className="vv-box vv-anim-wave">
        <rect x="14" y="96" width="246" height="16" rx="8" fill="#ffffff" opacity="0.88" />
        <rect x="44" y="118" width="244" height="18" rx="9" fill="#f8fafc" opacity="0.92" />
      </g>
      <g className="vv-box vv-anim-wave-delay">
        <rect x="26" y="138" width="232" height="15" rx="7.5" fill="#ffffff" opacity="0.82" />
      </g>
      {/* Focal pointer highlighting the low fog bank */}
      <DirectionArrow x1={152} y1={52} x2={152} y2={88} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'foggy': (uid) => (
    <VocabSvgCanvas bg="#cbd5e1">
      <defs>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#fde047" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Perspective road disappearing into thick gray fog */}
      <rect x="0" y="124" width="304" height="68" fill="#94a3b8" />
      <polygon points="134,124 170,124 238,192 66,192" fill="#475569" />
      <line x1="152" y1="128" x2="152" y2="190" stroke="#e2e8f0" strokeWidth="3" strokeDasharray="10 8" />
      {/* Roadside streetlamps with glowing diffused fog halos */}
      <line x1="82" y1="62" x2="82" y2="156" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <path d="M 82 62 Q 96 56 102 64" stroke="#334155" strokeWidth="3.5" fill="none" />
      <circle cx="102" cy="68" r="34" fill={`url(#${uid}-halo)`} className="vv-box vv-anim-rays" />
      <circle cx="102" cy="68" r="6" fill="#fef08a" />

      <line x1="214" y1="78" x2="214" y2="144" stroke="#475569" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <circle cx="202" cy="82" r="24" fill={`url(#${uid}-halo)`} className="vv-box vv-anim-rays" />
      <circle cx="202" cy="82" r="4.5" fill="#fef08a" />

      {/* Drifting translucent fog veils obscuring the scene */}
      <g className="vv-box vv-anim-wave">
        <rect x="-12" y="42" width="276" height="22" rx="11" fill="#f1f5f9" opacity="0.76" />
        <rect x="28" y="94" width="286" height="24" rx="12" fill="#f8fafc" opacity="0.82" />
      </g>
      <g className="vv-box vv-anim-wave-delay">
        <rect x="-8" y="68" width="260" height="20" rx="10" fill="#e2e8f0" opacity="0.74" />
        <rect x="12" y="124" width="272" height="20" rx="10" fill="#f1f5f9" opacity="0.78" />
      </g>
    </VocabSvgCanvas>
  ),

  'humid': (uid) => (
    <VocabSvgCanvas bg="#ccfbf1">
      <defs>
        <linearGradient id={`${uid}-muggy`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#99f6e4" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-muggy)`} />
      {/* Hazy warm sun through sticky moist air */}
      <circle cx="72" cy="54" r="24" fill="#fbbf24" opacity="0.65" />
      {/* Suspended moisture droplets floating throughout the air */}
      <g className="vv-box vv-anim-float">
        {[
          [54, 108],
          [108, 86],
          [244, 64],
          [262, 118],
        ].map(([dx, dy], i) => (
          <path
            key={i}
            d={`M ${dx} ${dy - 8} C ${dx} ${dy - 8} ${dx - 6} ${dy} ${dx - 6} ${dy + 4} A 6 6 0 0 0 ${dx + 6} ${dy + 4} C ${dx + 6} ${dy} ${dx} ${dy - 8} ${dx} ${dy - 8} Z`}
            fill="#38bdf8"
            opacity="0.8"
          />
        ))}
      </g>
      {/* Cold glass tumbler covered in heavy condensation beads rolling down */}
      <GroundShadow cx={166} cy={166} rx={44} ry={7} />
      <polygon
        points="134,54 198,54 190,160 142,160"
        fill="#e0f2fe"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon points="138,76 194,76 188,156 144,156" fill="#38bdf8" opacity="0.45" />
      {/* Exterior sweat droplets dripping down the glass */}
      <circle cx="148" cy="92" r="3.5" fill="#0284c7" />
      <circle cx="178" cy="108" r="4" fill="#0284c7" />
      <circle cx="158" cy="128" r="3.5" fill="#0284c7" />
      <path
        d="M 204 88 C 204 88 199 96 199 100 A 5 5 0 0 0 209 100 Z"
        fill="#0284c7"
        className="vv-box vv-anim-drip"
      />
      {/* Wavy moist air lines */}
      <path d="M 36 142 Q 66 134 96 142" stroke="#0d9488" strokeWidth="2.6" strokeLinecap="round" fill="none" className="vv-box vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'humidity': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={171} rx={68} ry={8} />
      {/* Circular Hygrometer Air-Moisture Gauge */}
      <circle cx="152" cy="96" r="64" fill="#ffffff" stroke="#1e2f47" strokeWidth="3" />
      <circle cx="152" cy="96" r="56" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
      {/* Color-coded dry-to-wet moisture scale arc */}
      <path d="M 106 120 A 50 50 0 0 1 124 54" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M 128 52 A 50 50 0 0 1 176 52" stroke="#22c55e" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M 180 54 A 50 50 0 0 1 198 120" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* Center water droplet emblem */}
      <path
        d="M 152 62 C 152 62 138 80 138 89 A 14 14 0 0 0 166 89 C 166 80 152 62 152 62 Z"
        fill="#3b82f6"
        stroke="#1e2f47"
        strokeWidth="2.2"
      />
      {/* Hygrometer needle pointing to 80% */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 104px' }}>
        <line x1="152" y1="104" x2="184" y2="74" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
      </g>
      <circle cx="152" cy="104" r="5" fill="#1e2f47" />
      <text x="152" y="136" textAnchor="middle" fill="#1e2f47" fontSize="18" fontWeight="800">
        80%
      </text>
      {/* Rising air-vapor droplets flanking dial */}
      <g className="vv-box vv-anim-slide-up">
        <circle cx="56" cy="118" r="5" fill="#60a5fa" />
        <circle cx="68" cy="84" r="4" fill="#93c5fd" />
        <circle cx="246" cy="112" r="5.5" fill="#60a5fa" />
        <circle cx="236" cy="76" r="4" fill="#93c5fd" />
      </g>
    </VocabSvgCanvas>
  ),

  'overcast': () => (
    <VocabSvgCanvas bg="#94a3b8">
      {/* Completely unbroken solid gray cloud ceiling edge-to-edge -- zero blue sky */}
      <rect x="0" y="0" width="304" height="106" fill="#64748b" />
      <g className="vv-box vv-anim-wave">
        <path
          d="M -20 56 Q 28 74 78 58 T 178 60 T 278 56 T 330 62 L 330 0 L -20 0 Z"
          fill="#475569"
        />
      </g>
      <g className="vv-box vv-anim-wave-delay">
        <path
          d="M -20 92 Q 36 108 92 94 T 198 96 T 324 90 L 324 44 L -20 44 Z"
          fill="#78879b"
          stroke="#475569"
          strokeWidth="2"
        />
      </g>
      {/* Muted flat-lit countryside & quiet house beneath dull gray blanket */}
      <RollingHills yBase={146} front="#64748b" back="#7c8b9e" stroke="#334155" />
      <rect x="132" y="128" width="40" height="28" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="126,128 152,108 178,128" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="146" y="138" width="12" height="18" fill="#64748b" />
    </VocabSvgCanvas>
  ),

  'smog': (uid) => (
    <VocabSvgCanvas bg="#e7e5e4">
      <defs>
        <linearGradient id={`${uid}-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a8a29e" />
          <stop offset="55%" stopColor="#d6d3d1" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-haze)`} />
      {/* Dimmed amber sun barely visible through pollution */}
      <circle cx="242" cy="48" r="18" fill="#f59e0b" opacity="0.45" />
      {/* City skyscrapers + factory smokestacks */}
      <rect x="34" y="102" width="32" height="90" fill="#57534e" stroke="#1e2f47" strokeWidth="2" />
      <rect x="74" y="78" width="38" height="114" fill="#44403c" stroke="#1e2f47" strokeWidth="2" />
      <rect x="120" y="94" width="34" height="98" fill="#57534e" stroke="#1e2f47" strokeWidth="2" />
      {/* Factory + twin smokestacks */}
      <rect x="172" y="118" width="88" height="74" fill="#44403c" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="188" y="76" width="14" height="42" fill="#78716c" stroke="#1e2f47" strokeWidth="2" />
      <rect x="222" y="82" width="14" height="36" fill="#78716c" stroke="#1e2f47" strokeWidth="2" />
      {/* Rising dark smoke plumes */}
      <g className="vv-box vv-anim-steam">
        <circle cx="195" cy="64" r="9" fill="#78716c" opacity="0.8" />
        <circle cx="204" cy="52" r="12" fill="#78716c" opacity="0.7" />
      </g>
      <g className="vv-box vv-anim-steam-2">
        <circle cx="229" cy="70" r="8" fill="#78716c" opacity="0.8" />
        <circle cx="238" cy="58" r="11" fill="#78716c" opacity="0.7" />
      </g>
      {/* Murky brownish-yellow smog bands hanging stagnantly across buildings */}
      <g className="vv-box vv-anim-wave">
        <rect x="12" y="70" width="276" height="20" rx="10" fill="#a16207" opacity="0.46" />
        <rect x="24" y="104" width="268" height="22" rx="11" fill="#78716c" opacity="0.58" />
      </g>
      <g className="vv-box vv-anim-wave-delay">
        <rect x="8" y="136" width="284" height="18" rx="9" fill="#a16207" opacity="0.42" />
      </g>
    </VocabSvgCanvas>
  ),

  'sun': (uid) => (
    <VocabSvgCanvas bg="#bae6fd">
      <defs>
        <radialGradient id={`${uid}-corona`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="152" cy="96" r="78" fill={`url(#${uid}-corona)`} className="vv-box vv-anim-rays" />
      {/* Rotating outer geometric solar rays */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI * 2) / 12
          const long = i % 2 === 0
          const r1 = 44
          const r2 = long ? 64 : 55
          return (
            <line
              key={i}
              x1={(152 + Math.cos(a) * r1).toFixed(1)}
              y1={(96 + Math.sin(a) * r1).toFixed(1)}
              x2={(152 + Math.cos(a) * r2).toFixed(1)}
              y2={(96 + Math.sin(a) * r2).toFixed(1)}
              stroke={long ? '#f59e0b' : '#fbbf24'}
              strokeWidth={long ? '4' : '3'}
              strokeLinecap="round"
            />
          )
        })}
      </g>
      <circle cx="152" cy="96" r="36" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.6" />
      <circle cx="152" cy="96" r="29" fill="#fde047" />
      <path d="M 134 82 A 22 22 0 0 1 160 73" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.88" />
    </VocabSvgCanvas>
  ),

  'sunny': (uid) => (
    <VocabSvgCanvas bg="#7dd3fc">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      {/* Diagonal golden sunbeams bathing the landscape */}
      <polygon points="56,42 152,192 98,192" fill="#fef08a" opacity="0.24" />
      <polygon points="56,42 264,192 198,192" fill="#fef08a" opacity="0.2" />
      <SunWithRays cx={58} cy={46} r={22} rayLen={9} />
      <RollingHills yBase={140} front="#22c55e" back="#4ade80" stroke="#15803d" />
      {/* Sunlit cottage + crisp cast shadow */}
      <ellipse cx="212" cy="158" rx="28" ry="6" fill="#15803d" opacity="0.35" />
      <rect x="166" y="116" width="44" height="38" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <polygon points="160,116 188,92 216,116" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="182" y="132" width="12" height="22" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Cheerful sunflower facing the sun */}
      <g transform="translate(106, 158)">
        <line x1="0" y1="0" x2="0" y2="-32" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="0" cy="-36" r="11" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
        <circle cx="0" cy="-36" r="5" fill="#78350f" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Rain and water (10 terms)
     ======================================================================== */

  'downpour': () => (
    <VocabSvgCanvas bg="#475569">
      {/* Massive dark nimbus cloud unleashing torrential curtain of rain */}
      <CloudShape cx={96} cy={42} scale={1.15} fill="#334155" shade="#1e293b" />
      <CloudShape cx={198} cy={44} scale={1.2} fill="#334155" shade="#1e293b" />
      <CloudShape cx={148} cy={52} scale={1.25} fill="#475569" shade="#334155" />
      {/* Wet flooded ground */}
      <rect x="0" y="156" width="304" height="36" fill="#1e3a8a" />
      {/* Dense sheets of slanting heavy rain */}
      {[34, 54, 74, 94, 114, 134, 154, 174, 194, 214, 234, 254, 274].map((rx, idx) => (
        <g key={rx} className={idx % 3 === 0 ? 'vv-anim-rain' : idx % 3 === 1 ? 'vv-anim-rain-2' : 'vv-anim-rain-3'}>
          <line x1={rx} y1="74" x2={rx - 14} y2="122" stroke="#93c5fd" strokeWidth="2.8" strokeLinecap="round" />
          <line x1={rx - 8} y1="112" x2={rx - 22} y2="158" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ))}
      {/* Heavy splash crowns erupting all along ground */}
      {[48, 98, 152, 206, 254].map((sx) => (
        <path
          key={sx}
          d={`M ${sx - 10} 154 L ${sx - 5} 162 L ${sx} 152 L ${sx + 5} 162 L ${sx + 10} 154`}
          stroke="#dbeafe"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      ))}
    </VocabSvgCanvas>
  ),

  'drought': (uid) => (
    <VocabSvgCanvas bg="#fef3c7">
      <defs>
        <linearGradient id={`${uid}-parched`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-parched)`} />
      <SunWithRays cx={152} cy={42} r={22} rayLen={10} fill="#f97316" rayColor="#ea580c" />
      {/* Parched empty riverbed & cracked mud earth */}
      <rect x="0" y="118" width="304" height="74" fill="#d97706" opacity="0.45" />
      <path d="M 0 118 L 304 118" stroke="#92400e" strokeWidth="2.2" />
      {/* Deep polygonal mud cracks across dry riverbed */}
      <path
        d="M 18 134 L 58 148 L 96 132 L 138 152 L 182 136 L 228 150 L 284 134 M 58 148 L 48 186 M 138 152 L 146 190 M 228 150 L 216 188 M 96 132 L 104 118 M 182 136 L 176 118"
        stroke="#78350f"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Dead leafless tree on parched bank */}
      <path
        d="M 64 132 L 64 82 M 64 102 L 46 86 M 64 94 L 82 78 M 54 93 L 50 78"
        stroke="#78350f"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* No-rain badge in upper-right */}
      <circle cx="250" cy="52" r="24" fill="#ffffff" stroke="#ef4444" strokeWidth="2.6" />
      <CloudShape cx={250} cy={48} scale={0.34} fill="#cbd5e1" shade="#94a3b8" />
      <line x1="233" y1="69" x2="267" y2="35" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'flood': (uid) => (
    <VocabSvgCanvas bg="#cbd5e1">
      <defs>
        <linearGradient id={`${uid}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <CloudShape cx={82} cy={38} scale={0.85} fill="#64748b" shade="#475569" />
      {/* House + street sign + tree half-submerged under deep rising floodwaters */}
      <rect x="108" y="84" width="68" height="62" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="100,84 142,52 184,84" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="122" y="94" width="16" height="16" rx="2" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="146" y="94" width="16" height="16" rx="2" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Half-submerged street sign & tree */}
      <line x1="234" y1="90" x2="234" y2="148" stroke="#334155" strokeWidth="3.5" />
      <polygon points="234,74 248,88 234,102 220,88" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="56" cy="108" r="20" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Deep surging floodwaters covering lower half of house */}
      <path
        d="M 0 116 Q 42 108 84 116 T 168 116 T 252 116 T 304 116 L 304 192 L 0 192 Z"
        fill={`url(#${uid}-water)`}
        opacity="0.9"
      />
      <path
        d="M 16 134 Q 58 126 98 134 T 182 134 T 278 134"
        stroke="#7dd3fc"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        className="vv-box vv-anim-wave"
      />
      <path
        d="M 28 156 Q 72 148 116 156 T 204 156 T 288 156"
        stroke="#bae6fd"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
        className="vv-box vv-anim-wave-delay"
      />
      {/* Rising water level arrow */}
      <DirectionArrow x1={274} y1={154} x2={274} y2={96} color="#fde047" width={3.4} head={8} className="vv-box vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'light shower': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Bright blue sky + warm sun peeking beside one small passing cloud */}
      <SunWithRays cx={196} cy={52} r={20} rayLen={8} />
      <CloudShape cx={136} cy={66} scale={0.92} fill="#ffffff" shade="#dbeafe" animClass="vv-anim-float" />
      {/* Only 5 sparse, delicate dotted raindrops falling gently */}
      <g className="vv-anim-rain">
        <line x1="114" y1="94" x2="111" y2="104" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="142" y1="98" x2="139" y2="108" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <g className="vv-anim-rain-2">
        <line x1="128" y1="112" x2="125" y2="122" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="158" y1="94" x2="155" y2="104" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <RollingHills yBase={148} front="#4ade80" back="#86efac" stroke="#16a34a" />
    </VocabSvgCanvas>
  ),

  'puddle': () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Sidewalk / path ground after rain with clear sky above */}
      <rect x="0" y="92" width="304" height="100" fill="#cbd5e1" />
      <line x1="0" y1="92" x2="304" y2="92" stroke="#64748b" strokeWidth="2.4" />
      {/* Glossy blue rainwater puddle reflecting sky */}
      <ellipse cx="152" cy="140" rx="88" ry="26" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.5" />
      <ellipse cx="148" cy="137" rx="74" ry="19" fill="#7dd3fc" />
      {/* Tiny cloud reflection inside the puddle */}
      <ellipse cx="118" cy="136" rx="22" ry="7" fill="#ffffff" opacity="0.65" />
      {/* Concentric water ripples from one falling drip */}
      <ellipse cx="168" cy="140" rx="24" ry="8" fill="none" stroke="#ffffff" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <ellipse cx="168" cy="140" rx="10" ry="3.5" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      <path
        d="M 168 68 C 168 68 163 76 163 80 A 5 5 0 0 0 173 80 Z"
        fill="#2563eb"
        className="vv-box vv-anim-drip"
      />
      <DirectionArrow x1={54} y1={62} x2={88} y2={114} color="#ef4444" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'rain': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Classic raincloud + steady parallel diagonal rain */}
      <CloudShape cx={152} cy={56} scale={1.32} fill="#cbd5e1" shade="#94a3b8" />
      <rect x="0" y="160" width="304" height="32" fill="#93c5fd" />
      {[96, 118, 140, 162, 184, 206].map((rx, i) => (
        <g key={rx} className={i % 2 === 0 ? 'vv-anim-rain' : 'vv-anim-rain-2'}>
          <line x1={rx} y1="90" x2={rx - 8} y2="116" stroke="#2563eb" strokeWidth="2.8" strokeLinecap="round" />
          <line x1={rx - 6} y1="126" x2={rx - 14} y2="152" stroke="#3b82f6" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'rainbow': (uid) => (
    <VocabSvgCanvas bg="#bae6fd">
      <defs>
        <clipPath id={`${uid}-arch`}>
          <rect x="0" y="0" width="304" height="142" />
        </clipPath>
      </defs>
      {/* Full 6-band vibrant rainbow arch bridging lush hills */}
      <g clipPath={`url(#${uid}-arch)`}>
        {[
          [104, '#ef4444'],
          [95, '#f97316'],
          [86, '#facc15'],
          [77, '#22c55e'],
          [68, '#3b82f6'],
          [59, '#8b5cf6'],
        ].map(([rad, col]) => (
          <circle key={rad} cx="152" cy="142" r={rad} fill="none" stroke={col} strokeWidth="9.5" />
        ))}
      </g>
      <StarFourPoint cx={74} cy={46} r={6.5} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={230} cy={44} r={6.5} fill="#ffffff" className="vv-anim-twinkle-2" />
      <CloudShape cx={62} cy={136} scale={0.78} />
      <CloudShape cx={242} cy={136} scale={0.78} />
      <RollingHills yBase={150} front="#22c55e" back="#4ade80" stroke="#15803d" />
    </VocabSvgCanvas>
  ),

  'raindrop': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-drop`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      {/* Expanding concentric splash ripple at bottom */}
      <ellipse cx="152" cy="162" rx="46" ry="11" fill="none" stroke="#3b82f6" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <ellipse cx="152" cy="162" rx="22" ry="5.5" fill="#93c5fd" opacity="0.55" />
      {/* Vertical motion lines above */}
      <line x1="138" y1="20" x2="138" y2="38" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="166" y1="16" x2="166" y2="34" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
      {/* Single sculpted glossy 3D raindrop hero */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 152 34 C 152 34 114 82 114 106 A 38 38 0 0 0 190 106 C 190 82 152 34 152 34 Z"
          fill={`url(#${uid}-drop)`}
          stroke="#1e2f47"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M 130 92 C 126 106 132 120 144 126"
          stroke="#ffffff"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
        <circle cx="136" cy="78" r="3.5" fill="#ffffff" opacity="0.9" />
      </g>
    </VocabSvgCanvas>
  ),

  'rainy': () => (
    <VocabSvgCanvas bg="#94a3b8">
      {/* Wet rainy street scene with glowing house windows & person in yellow raincoat */}
      <CloudShape cx={82} cy={38} scale={0.95} fill="#64748b" shade="#475569" />
      <CloudShape cx={216} cy={40} scale={1.02} fill="#64748b" shade="#475569" />
      {/* Wet glistening asphalt street */}
      <rect x="0" y="142" width="304" height="50" fill="#334155" />
      <ellipse cx="94" cy="166" rx="28" ry="6" fill="#60a5fa" opacity="0.45" />
      <ellipse cx="222" cy="168" rx="34" ry="7" fill="#fde047" opacity="0.32" />
      {/* Cozy house on right */}
      <rect x="196" y="96" width="60" height="46" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="190,96 226,68 262,96" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="210" y="108" width="14" height="14" rx="2" fill="#fde047" />
      <rect x="230" y="108" width="14" height="14" rx="2" fill="#fde047" />
      {/* Person in yellow hooded raincoat & rain boots */}
      <polygon points="104,96 86,144 122,144" fill="#facc15" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <circle cx="104" cy="88" r="11" fill="#facc15" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="106" cy="89" r="6.5" fill="#fbd3b4" />
      <rect x="94" y="144" width="7" height="14" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="107" y="144" width="7" height="14" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Continuous falling rain streaks across entire scene */}
      {[36, 68, 100, 134, 166, 200, 236, 270].map((rx, idx) => (
        <g key={rx} className={idx % 2 === 0 ? 'vv-anim-rain' : 'vv-anim-rain-2'}>
          <line x1={rx} y1="62" x2={rx - 10} y2="96" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1={rx - 6} y1="108" x2={rx - 16} y2="142" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'umbrella': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={64} ry={8} />
      {/* Classic segmented open umbrella */}
      {/* Top metal ferrule spike */}
      <line x1="152" y1="26" x2="152" y2="38" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      {/* Shaft + curved wooden J-handle */}
      <line x1="152" y1="96" x2="152" y2="150" stroke="#1e2f47" strokeWidth="3.8" strokeLinecap="round" />
      <path
        d="M 152 148 L 152 154 A 10 10 0 0 1 132 154"
        fill="none"
        stroke="#b47b4c"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* Outer canopy dome */}
      <path
        d="M 68 98 C 68 48 236 48 236 98 Q 208 88 180 98 Q 152 88 124 98 Q 96 88 68 98 Z"
        fill="#285bcc"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Center accent panel */}
      <path
        d="M 152 38 C 132 54 124 76 124 98 Q 152 88 180 98 C 180 76 172 54 152 38 Z"
        fill="#3b82f6"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Subtle bouncing raindrops deflected off canopy */}
      <g className="vv-anim-rain">
        <line x1="94" y1="30" x2="90" y2="44" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="216" y1="32" x2="212" y2="46" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Snow, ice, and hail (11 terms)
     ======================================================================== */

  'blizzard': () => (
    <VocabSvgCanvas bg="#94a3b8">
      {/* Fierce whiteout snow-gale bending trees & road sign almost horizontal */}
      <rect x="0" y="146" width="304" height="46" fill="#f1f5f9" />
      <path d="M 0 146 Q 108 130 220 148 T 304 136 L 304 192 L 0 192 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      {/* Evergreen violently bent to the right */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '84px 154px' }}>
        <g transform="rotate(24 84 154)">
          <PineTree cx={84} baseY={154} scale={1.08} foliage="#334155" snow={true} />
        </g>
      </g>
      {/* Half-buried tilted road post */}
      <g transform="rotate(18 214 156)">
        <line x1="214" y1="104" x2="214" y2="160" stroke="#1e2f47" strokeWidth="3.5" />
        <rect x="198" y="96" width="32" height="18" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      </g>
      {/* Horizontal howling snow-wind streaks whipping across entire frame */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 12 42 L 268 48" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
        <path d="M 28 74 L 284 82" stroke="#e0f2fe" strokeWidth="3.5" strokeLinecap="round" opacity="0.88" />
        <path d="M 8 108 L 262 114" stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" opacity="0.92" />
        {[48, 112, 168, 232, 86, 196].map((sx, i) => (
          <circle key={sx} cx={sx} cy={52 + (i % 3) * 32} r="3.5" fill="#ffffff" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'frost': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <GroundShadow cx={152} cy={168} rx={78} ry={8} />
      {/* Macro close-up of a green leaf edged with crystalline white rime frost needles */}
      <path d="M 68 136 Q 94 128 112 116" stroke="#15803d" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path
        d="M 104 118 C 106 64 174 42 236 58 C 222 118 164 148 104 118 Z"
        fill="#22c55e"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 106 116 Q 168 92 232 60" stroke="#15803d" strokeWidth="2.2" fill="none" />
      {/* Delicate sparkling white-cyan frost crystal fringe coating top edge of leaf */}
      <path
        d="M 106 112 L 102 98 L 114 102 L 116 84 L 128 92 L 134 72 L 146 82 L 156 62 L 168 72 L 180 54 L 192 64 L 206 48 L 216 58 L 234 56"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <CrystalFlake cx={148} cy={66} r={10} color="#ffffff" strokeWidth={2.2} />
      <CrystalFlake cx={194} cy={54} r={9} color="#bae6fd" strokeWidth={2} />
      <StarFourPoint cx={122} cy={76} r={6} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={218} cy={44} r={6} fill="#ffffff" className="vv-anim-twinkle-2" />
      <DirectionArrow x1={82} y1={52} x2={126} y2={76} color="#0284c7" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'frosty': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-dawn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="65%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#fce7f3" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-dawn)`} />
      {/* Pale crisp winter morning sun */}
      <circle cx="242" cy="48" r="18" fill="#fef08a" stroke="#fde047" strokeWidth="2" />
      {/* Sparkling frost-coated meadow, wooden fence & rime-glazed bushes */}
      <RollingHills yBase={142} front="#bfdbfe" back="#dbeafe" stroke="#60a5fa" />
      {/* Wooden fence coated with white frost caps */}
      {[48, 96, 144, 192].map((fx) => (
        <g key={fx}>
          <rect x={fx} y="114" width="10" height="44" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
          <rect x={fx - 1} y="112" width="12" height="6" rx="3" fill="#ffffff" />
        </g>
      ))}
      <rect x="40" y="126" width="168" height="6" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="40" y="124" width="168" height="3.5" rx="1.5" fill="#ffffff" />
      {/* Glittering morning frost sparkles */}
      <StarFourPoint cx={74} cy={104} r={6.5} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={168} cy={102} r={7} fill="#ffffff" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={124} cy={156} r={6} fill="#ffffff" className="vv-anim-twinkle-3" />
      <StarFourPoint cx={246} cy={150} r={6.5} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'hailstone': () => (
    <VocabSvgCanvas bg="#cbd5e1">
      {/* Hard ground surface where solid ice balls bounce sharply */}
      <rect x="0" y="148" width="304" height="44" fill="#64748b" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Impact bounce arcs + pelting smaller hailstones */}
      <path d="M 48 26 L 78 146 Q 94 114 110 146" stroke="#e0f2fe" strokeWidth="2.4" strokeDasharray="4 4" fill="none" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="78" cy="134" r="10" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="238" cy="130" r="12" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      <g className="vv-box vv-anim-slide-down">
        <circle cx="58" cy="64" r="8.5" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="256" cy="54" r="9.5" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
      </g>
      {/* Hero close-up hailstone showing concentric layered ice shells */}
      <GroundShadow cx={158} cy={164} rx={36} ry={7} opacity={0.22} />
      <circle cx="158" cy="96" r="36" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.8" />
      <circle cx="158" cy="96" r="26" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" />
      <circle cx="158" cy="96" r="15" fill="#ffffff" stroke="#bae6fd" strokeWidth="2" />
      <path d="M 136 78 A 28 28 0 0 1 162 66" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'ice': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={158} rx={68} ry={9} />
      {/* Puddle of meltwater beneath solid translucent 3D ice cube */}
      <ellipse cx="152" cy="154" rx="58" ry="11" fill="#7dd3fc" opacity="0.55" />
      {/* Isometric 3D crystalline ice block */}
      {/* Top diamond face */}
      <polygon
        points="152,38 208,64 152,90 96,64"
        fill="#e0f2fe"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Left front face */}
      <polygon
        points="96,64 152,90 152,150 96,124"
        fill="#bae6fd"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Right shaded face */}
      <polygon
        points="208,64 152,90 152,150 208,124"
        fill="#7dd3fc"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Crisp diagonal specular refraction streaks */}
      <line x1="110" y1="84" x2="136" y2="128" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      <line x1="124" y1="88" x2="138" y2="112" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
      <StarFourPoint cx={208} cy={48} r={7} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'icy': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Slick mirror-glazed icy pavement + roadside rail with icicles + slipping boot */}
      <rect x="0" y="118" width="304" height="74" fill="#93c5fd" />
      <polygon points="0,118 304,118 304,192 0,192" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.2" />
      {/* Diagonal mirror-glaze ice sheen streaks across pavement */}
      <line x1="28" y1="176" x2="96" y2="128" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <line x1="68" y1="180" x2="128" y2="138" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.75" />
      <line x1="178" y1="182" x2="252" y2="130" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      {/* Guardrail along back with sharp hanging icicles */}
      <rect x="20" y="76" width="264" height="8" rx="4" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      <polygon
        points="42,84 48,106 54,84 86,84 92,102 98,84 212,84 218,108 224,84 248,84 253,100 258,84"
        fill="#e0f2fe"
        stroke="#0284c7"
        strokeWidth="1.6"
      />
      {/* Slipping winter boot tilted back with skid motion lines */}
      <g className="vv-box vv-anim-shiver">
        <g transform="translate(154, 132) rotate(-28)">
          <path
            d="M -16 -24 H 6 V 4 H 26 A 8 8 0 0 1 26 20 H -16 Z"
            fill="#ef4444"
            stroke="#1e2f47"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="-18" y="-28" width="26" height="8" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        </g>
        <path d="M 106 148 Q 128 156 154 148" stroke="#0284c7" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'snow': () => (
    <VocabSvgCanvas bg="#cbd5e1">
      {/* Winter cloud gently dropping round snow pellets onto clean snow blanket */}
      <CloudShape cx={152} cy={50} scale={1.25} fill="#f8fafc" shade="#dbeafe" />
      <path d="M 0 154 Q 82 142 164 154 T 304 148 L 304 192 L 0 192 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <g className="vv-anim-snow">
        <circle cx="102" cy="96" r="5" fill="#ffffff" />
        <circle cx="152" cy="108" r="5.5" fill="#ffffff" />
        <circle cx="198" cy="94" r="5" fill="#ffffff" />
      </g>
      <g className="vv-anim-snow-2">
        <circle cx="124" cy="126" r="4.5" fill="#ffffff" />
        <circle cx="176" cy="128" r="5" fill="#ffffff" />
      </g>
      <g className="vv-anim-snow-3">
        <circle cx="88" cy="128" r="4" fill="#e0f2fe" />
        <circle cx="216" cy="124" r="4.5" fill="#e0f2fe" />
      </g>
    </VocabSvgCanvas>
  ),

  'snowdrift': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Wooden cabin wall / fence where wind has piled up a tall sculpted snowdrift */}
      <rect x="196" y="42" width="84" height="128" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="214" y="84" width="38" height="84" rx="3" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="244" cy="126" r="3" fill="#fbbf24" />
      {/* Wind lines sculpting the deep drift */}
      <path d="M 28 68 Q 88 56 144 74" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" fill="none" className="vv-box vv-anim-wave" />
      {/* Deep wind-carved S-curve snowdrift piled high against the door */}
      <path
        d="M 0 162 Q 56 156 106 138 C 148 122 174 88 198 84 L 228 118 Q 254 146 304 156 L 304 192 L 0 192 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 88 148 C 138 134 168 106 198 96 L 222 124 C 188 138 142 162 88 148 Z"
        fill="#dbeafe"
      />
      <DirectionArrow x1={122} y1={52} x2={156} y2={98} color="#ef4444" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  'snowflake': () => (
    <VocabSvgCanvas bg="#1e3a8a">
      {/* Intricate 6-axis dendritic crystal snowflake centered on winter-night blue */}
      <StarFourPoint cx={56} cy={44} r={6} fill="#bae6fd" className="vv-anim-twinkle" />
      <StarFourPoint cx={248} cy={52} r={6.5} fill="#bae6fd" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={68} cy={148} r={5.5} fill="#bae6fd" className="vv-anim-twinkle-3" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        {[0, 60, 120].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 152 96)`}>
            <line x1="152" y1="30" x2="152" y2="162" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            <path d="M 136 48 L 152 64 L 168 48" fill="none" stroke="#bae6fd" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 140 68 L 152 80 L 164 68" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 136 144 L 152 128 L 168 144" fill="none" stroke="#bae6fd" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 140 124 L 152 112 L 164 124" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <polygon
          points="152,78 168,87 168,105 152,114 136,105 136,87"
          fill="#38bdf8"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'snowstorm': () => (
    <VocabSvgCanvas bg="#475569">
      {/* Dark heavy winter storm clouds dumping thick swirling snow on village cabins */}
      <CloudShape cx={88} cy={42} scale={1.1} fill="#334155" shade="#1e293b" />
      <CloudShape cx={208} cy={44} scale={1.15} fill="#334155" shade="#1e293b" />
      <RollingHills yBase={148} front="#f8fafc" back="#e2e8f0" stroke="#94a3b8" />
      {/* Warmly lit cabin sheltering under deep snow roof */}
      <rect x="128" y="114" width="52" height="38" fill="#78350f" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="120,114 154,88 188,114" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="146" y="124" width="16" height="14" rx="2" fill="#fde047" />
      {/* Dense swirling snow across dark sky */}
      <g className="vv-anim-snow">
        {[44, 88, 134, 182, 228, 268].map((sx, i) => (
          <circle key={sx} cx={sx} cy={76 + (i % 2) * 18} r="4.2" fill="#ffffff" />
        ))}
      </g>
      <g className="vv-anim-snow-2">
        {[62, 110, 158, 204, 250].map((sx, i) => (
          <circle key={sx} cx={sx} cy={104 + (i % 2) * 16} r="3.8" fill="#e0f2fe" />
        ))}
      </g>
      <path d="M 32 88 Q 98 74 168 92 T 276 86" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-box vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'snowy': () => (
    <VocabSvgCanvas bg="#bae6fd">
      {/* Picturesque calm snowy winter landscape + cheerful snowman */}
      {/* Snow-capped mountain peak in distance */}
      <polygon points="44,148 108,68 172,148" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="108,68 86,96 98,92 108,100 118,92 130,96" fill="#ffffff" />
      <RollingHills yBase={142} front="#ffffff" back="#f1f5f9" stroke="#94a3b8" />
      <PineTree cx={62} baseY={152} scale={1} snow={true} />
      <PineTree cx={246} baseY={150} scale={0.95} snow={true} />
      {/* Classic snowman with red scarf & carrot nose */}
      <circle cx="174" cy="144" r="20" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="174" cy="114" r="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="160" y="124" width="28" height="7" rx="3.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="174,113 188,116 174,119" fill="#f97316" />
      <circle cx="170" cy="110" r="1.8" fill="#1e2f47" />
      <circle cx="178" cy="110" r="1.8" fill="#1e2f47" />
      {/* Gentle drifting snowflakes */}
      <g className="vv-anim-snow">
        <circle cx="88" cy="48" r="4" fill="#ffffff" />
        <circle cx="198" cy="44" r="4.5" fill="#ffffff" />
      </g>
      <g className="vv-anim-snow-2">
        <circle cx="144" cy="62" r="4" fill="#ffffff" />
        <circle cx="256" cy="58" r="4" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Wind and severe weather (11 terms)
     ======================================================================== */

  'gale': () => (
    <VocabSvgCanvas bg="#cbd5e1">
      <RollingHills yBase={152} front="#475569" back="#64748b" stroke="#1e2f47" />
      {/* Tall windsock mast with red-and-white windsock blown 100% rigid horizontal */}
      <line x1="64" y1="44" x2="64" y2="162" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <g className="vv-box vv-anim-shiver">
        <polygon
          points="68,52 148,58 148,74 68,80"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <polygon points="88,53.5 108,55 108,77 88,78.5" fill="#ffffff" />
        <polygon points="124,56.2 138,57.2 138,74.8 124,75.8" fill="#ffffff" />
      </g>
      {/* Fierce triple wind streamlines + inverted umbrella blown away */}
      <path d="M 22 104 L 246 104" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" className="vv-box vv-anim-slide-right" />
      <path d="M 38 122 L 268 122" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" className="vv-box vv-anim-wave" />
      <g className="vv-box vv-anim-slide-right">
        <g transform="translate(226, 78) rotate(32)">
          <line x1="-22" y1="0" x2="10" y2="0" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 6 -22 Q 24 0 6 22 L 22 26 Q 6 0 22 -26 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'heatwave': (uid) => (
    <VocabSvgCanvas bg="#ffedd5">
      <defs>
        <linearGradient id={`${uid}-dome`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="60%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-dome)`} />
      <SunWithRays cx={70} cy={52} r={20} rayLen={8} fill="#fde047" rayColor="#fef08a" />
      {/* Multi-day high-heat streak card showing 5 consecutive scorching days */}
      <rect x="122" y="26" width="156" height="84" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      {[0, 1, 2, 3, 4].map((d) => {
        const bx = 136 + d * 28
        const bh = [44, 52, 56, 54, 50][d]
        return (
          <rect
            key={d}
            x={bx}
            y={98 - bh}
            width="18"
            height={bh}
            rx="5"
            fill={d >= 1 && d <= 3 ? '#ef4444' : '#f97316'}
            stroke="#1e2f47"
            strokeWidth="1.8"
          />
        )
      })}
      <path d="M 134 52 Q 178 34 266 48" stroke="#fef08a" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      {/* Undulating shimmering heat-wave bands across city horizon */}
      <path
        d="M 16 136 Q 54 124 92 136 T 168 136 T 244 136 T 292 136"
        stroke="#dc2626"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        className="vv-box vv-anim-wave"
      />
      <path
        d="M 16 154 Q 54 142 92 154 T 168 154 T 244 154 T 292 154"
        stroke="#ea580c"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
        className="vv-box vv-anim-wave-delay"
      />
      <rect x="0" y="168" width="304" height="24" fill="#9a3412" />
    </VocabSvgCanvas>
  ),

  'hurricane': () => (
    <VocabSvgCanvas bg="#0f294a">
      {/* Satellite ocean view + green coastline corner */}
      <path d="M 0 0 L 82 0 Q 68 42 36 66 L 0 82 Z" fill="#15803d" stroke="#1e2f47" strokeWidth="2" />
      {/* Counter-clockwise spiraling tropical cyclone arms around calm central eye */}
      <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '160px 98px' }}>
        {[0, 90, 180, 270].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 160 98)`}>
            <path
              d="M 160 76 C 188 66 218 82 224 116 C 210 96 186 88 168 90 Z"
              fill="#ffffff"
              opacity="0.92"
            />
            <path
              d="M 174 82 C 206 78 232 102 230 138 C 216 112 194 98 174 96 Z"
              fill="#bae6fd"
              opacity="0.72"
            />
          </g>
        ))}
        <circle cx="160" cy="98" r="34" fill="#f8fafc" opacity="0.88" />
        {/* Distinct calm dark-blue hurricane eye in exact center */}
        <circle cx="160" cy="98" r="13" fill="#0f294a" stroke="#7dd3fc" strokeWidth="2.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'lightning': (uid) => (
    <VocabSvgCanvas bg="#1e1b4b">
      <defs>
        <radialGradient id={`${uid}-flash`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="152" cy="96" r="88" fill={`url(#${uid}-flash)`} className="vv-box vv-anim-dawn-glow" />
      <CloudShape cx={152} cy={38} scale={1.25} fill="#334155" shade="#1e293b" />
      <RollingHills yBase={158} front="#0f172a" back="#1e293b" />
      {/* Hero jagged golden-white lightning bolt + side electrical fork */}
      <polygon
        points="160,56 126,106 150,106 132,162 184,96 158,96 178,56"
        fill="#fde047"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
        className="vv-box vv-anim-rays"
      />
      <polyline
        points="166,112 192,130 186,144"
        fill="none"
        stroke="#fef08a"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'sandstorm': (uid) => (
    <VocabSvgCanvas bg="#fed7aa">
      <defs>
        <linearGradient id={`${uid}-sand`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="65%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sand)`} />
      {/* Dimmed orange sun half-swallowed by advancing wall of sand */}
      <circle cx="244" cy="54" r="18" fill="#fb923c" opacity="0.55" />
      {/* Desert pyramid silhouette & dunes */}
      <polygon points="186,148 228,94 270,148" fill="#92400e" opacity="0.55" />
      <path d="M 0 146 Q 92 130 184 148 T 304 140 L 304 192 L 0 192 Z" fill="#d97706" stroke="#92400e" strokeWidth="2" />
      {/* Towering billowing wall of desert sand sweeping right */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M -16 16 C 98 12 146 36 136 62 C 174 68 184 98 156 116 C 194 124 196 154 162 164 L -16 164 Z"
          fill="#b45309"
          opacity="0.78"
        />
      </g>
      <g className="vv-box vv-anim-slide-right">
        <path d="M 28 58 Q 112 46 196 64" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
        <path d="M 42 96 Q 134 84 224 102" stroke="#fde68a" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.85" />
        {[148, 184, 216, 248, 172, 232].map((gx, i) => (
          <circle key={gx} cx={gx} cy={72 + (i % 3) * 24} r="2.6" fill="#fef3c7" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'storm': () => (
    <VocabSvgCanvas bg="#334155">
      {/* Fierce dark storm cloud combining lightning + slanting rain + wind */}
      <CloudShape cx={152} cy={52} scale={1.42} fill="#1e293b" shade="#0f172a" />
      {/* Rain streaks */}
      {[86, 112, 192, 218].map((rx, i) => (
        <line
          key={rx}
          x1={rx}
          y1="88"
          x2={rx - 14}
          y2="144"
          stroke="#60a5fa"
          strokeWidth="3"
          strokeLinecap="round"
          className={i % 2 === 0 ? 'vv-anim-rain' : 'vv-anim-rain-2'}
        />
      ))}
      {/* Central lightning strike */}
      <polygon
        points="158,76 136,116 154,116 142,158 176,108 158,108 172,76"
        fill="#fde047"
        stroke="#ca8a04"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="vv-box vv-anim-rays"
      />
      {/* Whipping storm wind swirl */}
      <path
        d="M 38 148 Q 92 134 132 150 M 184 150 Q 232 136 272 148"
        stroke="#94a3b8"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        className="vv-box vv-anim-wave"
      />
    </VocabSvgCanvas>
  ),

  'stormy': () => (
    <VocabSvgCanvas bg="#334155">
      {/* Brooding stormy sky + small sailboat pitching on rough white-capped sea */}
      <CloudShape cx={78} cy={40} scale={1} fill="#475569" shade="#1e293b" />
      <CloudShape cx={214} cy={42} scale={1.08} fill="#475569" shade="#1e293b" />
      {/* Pitching sailboat rocking on stormy sea */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 132px' }}>
        <polygon points="124,126 180,126 170,140 134,140" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="152" y1="80" x2="152" y2="126" stroke="#1e2f47" strokeWidth="3" />
        <polygon points="152,82 152,122 178,120" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
      </g>
      {/* Heavy rolling dark ocean waves */}
      <path
        d="M -16 136 Q 24 116 64 136 T 144 136 T 224 136 T 320 136 L 320 192 L -16 192 Z"
        fill="#1e3a8a"
        stroke="#93c5fd"
        strokeWidth="2.5"
        className="vv-box vv-anim-wave"
      />
      <path
        d="M -16 158 Q 32 142 80 158 T 176 158 T 272 158 T 320 158 L 320 192 L -16 192 Z"
        fill="#172554"
        stroke="#60a5fa"
        strokeWidth="2.2"
        className="vv-box vv-anim-wave-delay"
      />
    </VocabSvgCanvas>
  ),

  'thunder': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Shuddering dark thundercloud radiating booming acoustic soundwaves */}
      <g className="vv-box vv-anim-shiver">
        <CloudShape cx={112} cy={78} scale={1.25} fill="#334155" shade="#0f172a" />
      </g>
      {/* Expanding sonic boom arcs radiating toward an ear icon */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 176 58 A 34 34 0 0 1 176 112" fill="none" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <path d="M 192 46 A 50 50 0 0 1 192 124" fill="none" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 208 36 A 66 66 0 0 1 208 134" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
      {/* Listening human ear icon on right registering the thunderclap */}
      <path
        d="M 238 74 C 238 56 268 56 268 78 C 268 94 256 98 254 110 C 252 118 240 118 240 108"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M 248 76 C 258 74 258 90 248 94" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'thundery': (uid) => (
    <VocabSvgCanvas bg="#312e81">
      <defs>
        <radialGradient id={`${uid}-inner-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Heavy sultry purple-slate sky filled with electrically glowing anvil clouds */}
      <CloudShape cx={88} cy={62} scale={1.08} fill="#475569" shade="#1e293b" animClass="vv-anim-float" />
      <circle cx="152" cy="74" r="46" fill={`url(#${uid}-inner-glow)`} className="vv-box vv-anim-rays" />
      <CloudShape cx={206} cy={68} scale={1.15} fill="#334155" shade="#1e293b" animClass="vv-anim-float-delay" />
      <CloudShape cx={146} cy={82} scale={1.12} fill="#475569" shade="#334155" />
      {/* Muffled sheet-lightning glow veins inside clouds */}
      <polyline
        points="132,68 146,78 138,88 156,96"
        fill="none"
        stroke="#fef08a"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="vv-box vv-anim-rays"
      />
      <RollingHills yBase={152} front="#1e293b" back="#334155" />
    </VocabSvgCanvas>
  ),

  'tornado': () => (
    <VocabSvgCanvas bg="#94a3b8">
      {/* Dark supercell ceiling */}
      <rect x="0" y="0" width="304" height="36" fill="#334155" />
      <path d="M 0 34 Q 76 52 152 38 T 304 42 L 304 0 L 0 0 Z" fill="#475569" />
      <RollingHills yBase={156} front="#4d7c0f" back="#65a30d" stroke="#365314" />
      {/* Towering V-shaped funnel vortex */}
      <polygon
        points="102,34 202,34 162,158 142,158"
        fill="#64748b"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Oscillating horizontal vortex rings down the funnel */}
      <g className="vv-box vv-anim-wave">
        <ellipse cx="152" cy="52" rx="42" ry="7" fill="none" stroke="#cbd5e1" strokeWidth="2.6" />
        <ellipse cx="152" cy="86" rx="28" ry="5.5" fill="none" stroke="#e2e8f0" strokeWidth="2.4" />
        <ellipse cx="152" cy="120" rx="18" ry="4.5" fill="none" stroke="#cbd5e1" strokeWidth="2.2" />
      </g>
      {/* Dust & spinning debris cloud at ground touchdown */}
      <ellipse cx="152" cy="158" rx="34" ry="10" fill="#78716c" opacity="0.85" />
      <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '152px 146px' }}>
        <rect x="118" y="138" width="9" height="4" rx="1" fill="#b47b4c" />
        <rect x="178" y="148" width="8" height="4" rx="1" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'windy': () => (
    <VocabSvgCanvas bg="#dbeafe">
      <RollingHills yBase={148} front="#4ade80" back="#86efac" stroke="#16a34a" />
      {/* Graceful sweeping white-and-blue wind curls */}
      <path
        d="M 24 62 C 74 48 118 76 164 58 A 10 10 0 1 0 154 44"
        fill="none"
        stroke="#3b82f6"
        strokeWidth="3"
        strokeLinecap="round"
        className="vv-box vv-anim-wave"
      />
      <path
        d="M 38 96 C 88 86 132 108 182 92 A 9 9 0 1 1 174 108"
        fill="none"
        stroke="#60a5fa"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="vv-box vv-anim-wave-delay"
      />
      {/* Colorful diamond kite soaring high in the breeze */}
      <path d="M 142 154 Q 186 124 226 76" fill="none" stroke="#475569" strokeWidth="1.8" />
      <g transform="translate(232, 62)">
        <g className="vv-box vv-anim-float">
          <polygon points="0,-24 18,0 0,24 -18,0" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
          <polygon points="0,-24 18,0 0,0" fill="#facc15" />
          <polygon points="0,24 -18,0 0,0" fill="#3b82f6" />
          <line x1="-18" y1="0" x2="18" y2="0" stroke="#1e2f47" strokeWidth="1.8" />
          <line x1="0" y1="-24" x2="0" y2="24" stroke="#1e2f47" strokeWidth="1.8" />
          <path d="M 0 24 Q 8 34 2 44 Q -4 52 6 58" fill="none" stroke="#1e2f47" strokeWidth="2" />
        </g>
      </g>
      {/* Swirling green leaves */}
      <g className="vv-box vv-anim-slide-right">
        <ellipse cx="98" cy="118" rx="7" ry="4" transform="rotate(-22 98 118)" fill="#16a34a" />
        <ellipse cx="154" cy="126" rx="6.5" ry="3.5" transform="rotate(18 154 126)" fill="#22c55e" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 5: Other related term (1 term)
     ======================================================================== */

  'hot air balloon': (uid) => (
    <VocabSvgCanvas bg="#bae6fd">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#eff6ff" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <CloudShape cx={64} cy={62} scale={0.74} animClass="vv-anim-wave" />
      <CloudShape cx={246} cy={112} scale={0.8} animClass="vv-anim-wave-delay" />
      {/* Floating colorful hot air balloon */}
      <g className="vv-box vv-anim-float">
        {/* Suspension rigging cables */}
        <line x1="138" y1="126" x2="142" y2="146" stroke="#1e2f47" strokeWidth="2" />
        <line x1="166" y1="126" x2="162" y2="146" stroke="#1e2f47" strokeWidth="2" />
        {/* Glowing burner flame inside throat */}
        <path d="M 148 138 Q 152 126 156 138 Z" fill="#f97316" className="vv-box vv-anim-flame" />
        {/* Multi-gore balloon envelope */}
        <path
          d="M 152 22 C 198 22 208 72 174 114 L 168 126 H 136 L 130 114 C 96 72 106 22 152 22 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Inner golden-yellow gore panel */}
        <path
          d="M 152 22 C 178 22 184 72 162 114 L 159 126 H 145 L 142 114 C 120 72 126 22 152 22 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2.2"
        />
        {/* Central royal-blue gore stripe */}
        <path
          d="M 152 22 C 162 22 164 72 156 114 L 155 126 H 149 L 148 114 C 140 72 142 22 152 22 Z"
          fill="#285bcc"
          stroke="#1e2f47"
          strokeWidth="2"
        />
        {/* Decorative white equator band */}
        <path d="M 111 68 Q 152 78 193 68" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
        {/* Woven wicker basket + tiny sandbags */}
        <rect x="138" y="146" width="28" height="22" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="138" y1="154" x2="166" y2="154" stroke="#85532c" strokeWidth="2" />
        <circle cx="138" cy="156" r="3.5" fill="#fde68a" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="166" cy="156" r="3.5" fill="#fde68a" stroke="#1e2f47" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
