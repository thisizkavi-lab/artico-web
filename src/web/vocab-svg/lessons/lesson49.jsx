import React from 'react'
import {
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 49: Camping and cycling (63 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   ========================================================================== */

function PineTree({ x, y, scale = 1, dark = false }) {
  const c1 = dark ? '#13382c' : '#15803d'
  const c2 = dark ? '#1b4d3e' : '#16a34a'
  const trunk = dark ? '#3b2618' : '#78350f'
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-3.5" y="-12" width="7" height="14" rx="1.5" fill={trunk} stroke="#1e2f47" strokeWidth="1.6" />
      <polygon points="0,-46 -20,-12 20,-12" fill={c1} stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="0,-58 -16,-28 16,-28" fill={c2} stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="0,-68 -11,-44 11,-44" fill={c2} stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
    </g>
  )
}

function CampHills({ front = '#4d8b68', back = '#7fb093', yBase = 142 }) {
  return (
    <g>
      <path
        d={`M 0 ${yBase + 4} Q 76 ${yBase - 24} 158 ${yBase - 4} T 304 ${yBase - 12} L 304 192 L 0 192 Z`}
        fill={back}
      />
      <path
        d={`M 0 ${yBase + 16} Q 96 ${yBase - 8} 194 ${yBase + 10} T 304 ${yBase + 2} L 304 192 L 0 192 Z`}
        fill={front}
      />
    </g>
  )
}

function AutoWheel({ cx, cy, r = 15 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx={cx} cy={cy} r={r * 0.56} fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r={r * 0.22} fill="#64748b" />
    </g>
  )
}

function SpokedWheel({
  cx,
  cy,
  r = 28,
  tireWidth = 4.6,
  rimColor = '#cbd5e1',
  tireColor = '#1e293b',
  spokes = 8,
  knobby = false,
  spinClass = '',
}) {
  const innerR = r - tireWidth
  return (
    <g
      className={spinClass ? `vv-pivot ${spinClass}` : undefined}
      style={spinClass ? { transformOrigin: `${cx}px ${cy}px` } : undefined}
    >
      {knobby &&
        Array.from({ length: 16 }, (_, i) => {
          const a = (i * Math.PI * 2) / 16
          const x1 = cx + Math.cos(a) * (r - 1)
          const y1 = cy + Math.sin(a) * (r - 1)
          const x2 = cx + Math.cos(a) * (r + 3.2)
          const y2 = cy + Math.sin(a) * (r + 3.2)
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke={tireColor}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          )
        })}
      {Array.from({ length: spokes }, (_, i) => {
        const a = (i * Math.PI) / (spokes / 2)
        const dx = Math.cos(a) * (innerR - 2)
        const dy = Math.sin(a) * (innerR - 2)
        return (
          <line
            key={i}
            x1={(cx - dx).toFixed(1)}
            y1={(cy - dy).toFixed(1)}
            x2={(cx + dx).toFixed(1)}
            y2={(cy + dy).toFixed(1)}
            stroke="#94a3b8"
            strokeWidth="1.35"
          />
        )
      })}
      <circle cx={cx} cy={cy} r={innerR} fill="none" stroke={rimColor} strokeWidth="2.6" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={tireColor} strokeWidth={tireWidth} />
      <circle cx={cx} cy={cy} r="4.5" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.8" />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Camping places and shelters (15 terms)
     ======================================================================== */

  'camper van': () => (
    <VocabSvgCanvas bg="#eaf4fc">
      <CampHills front="#5f9e77" back="#92c2a4" yBase={142} />
      <PineTree x={44} y={146} scale={0.82} />
      <GroundShadow cx={158} cy={161} rx={92} ry={8} opacity={0.14} />

      {/* Elevated pop-top sleeping roof */}
      <path d="M 96 68 L 194 54 L 198 72 L 92 72 Z" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="118" y1="65" x2="118" y2="72" stroke="#d97706" strokeWidth="1.5" />
      <line x1="146" y1="61" x2="146" y2="72" stroke="#d97706" strokeWidth="1.5" />
      <line x1="174" y1="57" x2="174" y2="72" stroke="#d97706" strokeWidth="1.5" />
      <path d="M 88 68 L 200 50 C 204 49 206 53 203 55 L 90 73 Z" fill="#ffffff" {...ST} />

      {/* Classic two-tone camper van body */}
      <path
        d="M 74 88 C 74 76 82 72 96 72 L 204 72 C 216 72 226 82 232 104 L 236 122 C 237 128 235 144 226 144 L 80 144 C 74 144 72 138 72 130 Z"
        fill="#ffffff"
        {...ST}
      />
      <path
        d="M 72 112 L 234 112 L 236 126 C 236 138 232 144 224 144 L 80 144 C 74 144 72 138 72 130 Z"
        fill="#0d9488"
        {...ST}
      />
      {/* Windows */}
      <rect x="86" y="80" width="38" height="24" rx="5" fill="#bae6fd" {...ST_THIN} />
      <rect x="132" y="80" width="38" height="24" rx="5" fill="#bae6fd" {...ST_THIN} />
      <path d="M 178 80 L 216 80 L 225 104 L 178 104 Z" fill="#bae6fd" {...ST_THIN} />
      <path d="M 92 84 L 104 84" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />

      {/* Sliding door seam, handle, headlight, bumpers */}
      <line x1="172" y1="74" x2="172" y2="142" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="160" y="118" width="8" height="3.5" rx="1.5" fill="#ffffff" />
      <circle cx="231" cy="123" r="5" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="67" y="135" width="10" height="6" rx="3" fill="#cbd5e1" {...ST_THIN} />
      <rect x="231" y="135" width="10" height="6" rx="3" fill="#cbd5e1" {...ST_THIN} />
      {/* Side roll-out awning bar */}
      <rect x="92" y="72" width="84" height="5" rx="2.5" fill="#f59e0b" {...ST_THIN} />

      <AutoWheel cx={108} cy={145} r={15} />
      <AutoWheel cx={198} cy={145} r={15} />
    </VocabSvgCanvas>
  ),

  'camping': (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <CrescentMoon cx={250} cy={38} r={16} />
      <StarFourPoint cx={56} cy={32} r={5.5} className="vv-anim-twinkle" />
      <StarFourPoint cx={124} cy={24} r={4.5} className="vv-anim-twinkle-2" />
      <StarFourPoint cx={196} cy={42} r={5} className="vv-anim-twinkle-3" />
      <circle cx="88" cy="48" r="1.8" fill="#e2e8f0" />
      <circle cx="164" cy="28" r="1.6" fill="#e2e8f0" />

      {/* Distant mountain peaks */}
      <polygon points="0,142 68,78 138,142" fill="#1e2f4d" />
      <polygon points="102,142 184,68 268,142" fill="#24385c" />
      <rect x="0" y="138" width="304" height="54" fill="#132c24" />
      <PineTree x={38} y={142} scale={0.86} dark />
      <PineTree x={268} y={144} scale={0.9} dark />

      {/* Warm ambient glow */}
      <ellipse cx="164" cy="146" rx="95" ry="28" fill={`url(#${uid}-glow)`} />

      {/* Illuminated A-frame tent */}
      <polygon points="108,82 58,148 158,148" fill="#f59e0b" {...ST} />
      <polygon points="108,82 158,148 192,136 144,76" fill="#d97706" {...ST} />
      <polygon points="108,96 88,148 128,148" fill="#fef08a" {...ST_THIN} />

      {/* Flickering campfire beside tent */}
      <g>
        <line x1="202" y1="154" x2="238" y2="144" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
        <line x1="204" y1="144" x2="236" y2="154" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
        <g className="vv-box vv-anim-flame">
          <path d="M 220 146 C 206 146 206 124 220 112 C 234 124 234 146 220 146 Z" fill="#f97316" stroke="#ea580c" strokeWidth="1.6" />
          <path d="M 220 146 C 213 146 213 132 220 123 C 227 132 227 146 220 146 Z" fill="#fef08a" />
        </g>
        {[204, 214, 226, 236].map((sx, i) => (
          <ellipse key={i} cx={sx} cy={154 + (i % 2) * 2} rx="5.5" ry="3.8" fill="#64748b" stroke="#1e2f47" strokeWidth="1.5" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'campsite': () => (
    <VocabSvgCanvas bg="#eaf5ee">
      {/* Scenic park lawn and curving gravel lane */}
      <CampHills front="#74b888" back="#9ed1ad" yBase={66} />
      <path
        d="M 118 68 C 118 104 176 112 168 192 L 122 192 C 130 122 86 106 94 68 Z"
        fill="#e7dec8"
        stroke="#cbbba0"
        strokeWidth="2"
      />
      <PineTree x={32} y={76} scale={0.62} />
      <PineTree x={272} y={78} scale={0.66} />
      <PineTree x={256} y={166} scale={0.72} />

      {/* Campsite sign post with tent icon */}
      <rect x="38" y="106" width="6" height="58" rx="2" fill="#78350f" {...ST_THIN} />
      <rect x="20" y="92" width="42" height="28" rx="5" fill="#15803d" {...ST} />
      <polygon points="41,98 30,114 52,114" fill="#ffffff" />
      <polygon points="41,104 37,114 45,114" fill="#15803d" />

      {/* Pitch pad 1: Blue dome tent */}
      <ellipse cx="84" cy="148" rx="34" ry="12" fill="#d9f0df" stroke="#86efac" strokeWidth="1.6" />
      <path d="M 56 148 A 28 26 0 0 1 112 148 Z" fill="#3b82f6" {...ST} />
      <path d="M 74 148 A 10 15 0 0 1 94 148 Z" fill="#1e3a8a" {...ST_THIN} />

      {/* Pitch pad 2: Amber ridge tent + picnic table + water tap */}
      <ellipse cx="212" cy="116" rx="36" ry="12" fill="#d9f0df" stroke="#86efac" strokeWidth="1.6" />
      <polygon points="206,86 182,116 230,116" fill="#f59e0b" {...ST} />
      <polygon points="206,86 230,116 244,110 220,82" fill="#d97706" {...ST} />

      {/* Picnic table & camp utility tap */}
      <rect x="184" y="142" width="38" height="7" rx="2" fill="#b47b4c" {...ST_THIN} />
      <line x1="192" y1="149" x2="186" y2="162" {...ST_THIN} />
      <line x1="214" y1="149" x2="220" y2="162" {...ST_THIN} />
      <rect x="178" y="153" width="50" height="4" rx="1.5" fill="#92400e" {...ST_THIN} />

      {/* Camp water standpipe */}
      <path d="M 150 108 L 150 92 L 158 92 L 158 96" fill="none" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="158" cy="102" r="2" fill="#38bdf8" className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  'groundsheet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Soil & damp grass cross-section base */}
      <rect x="20" y="138" width="264" height="36" rx="10" fill="#85532c" />
      <rect x="20" y="132" width="264" height="12" rx="6" fill="#4ade80" />
      {/* Blocked ground moisture droplets below sheet */}
      {[96, 134, 170, 208].map((dx, i) => (
        <circle key={i} cx={dx} cy={156 + (i % 2) * 5} r="3.2" fill="#60a5fa" opacity="0.75" />
      ))}

      {/* Hovering semi-lifted tent above to show placement */}
      <g className="vv-box vv-anim-float" opacity="0.88">
        <polygon points="152,26 88,92 216,92" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2" strokeDasharray="5 3" strokeLinejoin="round" />
        <polygon points="152,48 134,92 170,92" fill="#86efac" stroke="#16a34a" strokeWidth="1.6" />
      </g>
      <line x1="92" y1="96" x2="78" y2="122" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="3 3" />
      <line x1="212" y1="96" x2="226" y2="122" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="3 3" />

      {/* Highlighted waterproof groundsheet tarp */}
      <polygon
        points="82,114 222,114 246,138 58,138"
        fill="#2563eb"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Woven tarp grid lines */}
      <line x1="118" y1="114" x2="106" y2="138" stroke="#60a5fa" strokeWidth="1.3" opacity="0.7" />
      <line x1="152" y1="114" x2="152" y2="138" stroke="#60a5fa" strokeWidth="1.3" opacity="0.7" />
      <line x1="186" y1="114" x2="198" y2="138" stroke="#60a5fa" strokeWidth="1.3" opacity="0.7" />
      <line x1="72" y1="126" x2="232" y2="126" stroke="#60a5fa" strokeWidth="1.3" opacity="0.7" />

      {/* Corner brass grommets */}
      {[[86, 118], [218, 118], [238, 134], [66, 134]].map(([gx, gy], i) => (
        <circle key={i} cx={gx} cy={gy} r="3.4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      ))}

      {/* Focal indicator arrow */}
      <DirectionArrow x1={34} y1={96} x2={68} y2={122} color="#ef4444" width={3.4} head={9} />
    </VocabSvgCanvas>
  ),

  'guyline / guy rope': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="148" width="304" height="44" fill="#86efac" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#16a34a" strokeWidth="2.4" />

      {/* Wind gusts pushing tent */}
      <path d="M 24 46 Q 52 40 72 48" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 18 64 Q 46 58 66 66" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave-delay" />

      {/* Tent corner on left */}
      <polygon points="0,34 114,76 102,148 0,148" fill="#16a34a" {...ST} />
      <polygon points="0,34 114,76 92,84 0,48" fill="#22c55e" {...ST} />
      <circle cx="114" cy="76" r="4.5" fill="#e2e8f0" {...ST_THIN} />

      {/* Driven ground peg on right */}
      <path d="M 238 134 L 224 166" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 238 134 Q 244 128 248 135" fill="none" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />

      {/* Highlight aura & taut high-visibility guyline */}
      <circle cx="176" cy="108" r="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />
      <line x1="114" y1="76" x2="237" y2="138" stroke="#ef4444" strokeWidth="3.8" strokeLinecap="round" />
      {/* Rope loop & triangular tension runner */}
      <path d="M 168 103 L 186 106 L 175 117 Z" fill="#fbbf24" {...ST_THIN} />
      <circle cx="176" cy="108" r="2" fill="#1e2f47" />

      <DirectionArrow x1={208} y1={54} x2={182} y2={94} color="#ef4444" width={3.4} head={9} />
    </VocabSvgCanvas>
  ),

  'motor home': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <CampHills front="#6fa882" back="#9cc9ab" yBase={144} />
      <GroundShadow cx={154} cy={162} rx={114} ry={8} opacity={0.14} />

      {/* Rooftop AC unit */}
      <rect x="116" y="42" width="44" height="10" rx="4" fill="#e2e8f0" {...ST_THIN} />

      {/* Class-C Motor Home coach body with cab-over sleeping bunk */}
      <path
        d="M 38 52 L 222 52 C 236 52 246 60 246 72 C 246 80 240 84 228 84 L 214 84 L 228 106 L 256 112 C 263 114 266 120 266 130 L 266 144 L 38 144 C 34 144 32 140 32 134 L 32 60 C 32 55 34 52 38 52 Z"
        fill="#ffffff"
        {...ST}
      />

      {/* Aerodynamic blue & teal graphics */}
      <path d="M 32 112 L 154 112 L 166 124 L 266 124 L 266 136 L 32 136 Z" fill="#285bcc" />
      <path d="M 32 104 L 138 104 L 148 112 L 32 112 Z" fill="#0d9488" />

      {/* Cab-over window, living windows, coach door, cab windshield */}
      <rect x="206" y="60" width="30" height="15" rx="4" fill="#bae6fd" {...ST_THIN} />
      <rect x="50" y="68" width="44" height="26" rx="5" fill="#bae6fd" {...ST_THIN} />
      <rect x="104" y="68" width="36" height="26" rx="5" fill="#bae6fd" {...ST_THIN} />
      {/* Tall coach entry door */}
      <rect x="150" y="66" width="26" height="72" rx="4" fill="#f8fafc" {...ST_THIN} />
      <rect x="155" y="72" width="16" height="20" rx="3" fill="#bae6fd" {...ST_THIN} />
      <rect x="152" y="144" width="22" height="5" rx="2" fill="#64748b" {...ST_THIN} />
      {/* Cab window */}
      <path d="M 186 86 L 212 86 L 224 108 L 186 108 Z" fill="#bae6fd" {...ST_THIN} />
      <circle cx="261" cy="124" r="4.5" fill="#fef08a" {...ST_THIN} />

      <AutoWheel cx={86} cy={146} r={15.5} />
      <AutoWheel cx={224} cy={146} r={15.5} />
    </VocabSvgCanvas>
  ),

  'pitch a tent': () => (
    <VocabSvgCanvas bg="#f2f8f5">
      <rect x="0" y="148" width="304" height="44" fill="#86efac" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#16a34a" strokeWidth="2.2" />

      {/* Half-raised tent rising with arched pole */}
      <g className="vv-box vv-anim-slide-up">
        <path d="M 46 148 Q 114 48 182 148" fill="none" stroke="#475569" strokeWidth="3.2" strokeDasharray="6 3" />
        <path d="M 52 148 Q 114 66 176 148 Z" fill="#22c55e" {...ST} />
        <path d="M 96 148 Q 114 102 132 148 Z" fill="#14532d" {...ST_THIN} />
      </g>
      <DirectionArrow x1={114} y1={72} x2={114} y2={38} color="#285bcc" width={3.2} head={8} />

      {/* Guy rope + peg being hammered on right */}
      <line x1="174" y1="146" x2="218" y2="148" stroke="#f59e0b" strokeWidth="2.8" />
      <path d="M 222 132 L 214 158" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />

      {/* Swinging camp mallet driving the peg */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '268px 118px' }}>
        <line x1="268" y1="118" x2="232" y2="104" stroke="#b47b4c" strokeWidth="5.5" strokeLinecap="round" />
        <rect
          x="218"
          y="90"
          width="24"
          height="16"
          rx="3"
          transform="rotate(22 230 98)"
          fill="#1e293b"
          stroke="#1e2f47"
          strokeWidth="2"
        />
      </g>
      {/* Impact star */}
      <StarFourPoint cx={224} cy={124} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'RV': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <SunWithRays cx={52} cy={42} r={15} rayLen={6} />
      {/* Scenic red-rock desert highway */}
      <polygon points="0,136 44,96 84,96 116,136" fill="#fdba74" />
      <polygon points="196,136 232,88 276,88 304,136" fill="#fb923c" />
      <rect x="0" y="136" width="304" height="56" fill="#475569" />
      <line x1="24" y1="166" x2="78" y2="166" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="132" y1="166" x2="186" y2="166" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="236" y1="166" x2="288" y2="166" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-slide-left" />

      {/* Large Class-A flat-front RV coach */}
      <GroundShadow cx={154} cy={156} rx={112} ry={7} opacity={0.22} />
      <rect x="92" y="48" width="38" height="8" rx="3" fill="#cbd5e1" {...ST_THIN} />
      <rect x="144" y="50" width="46" height="6" rx="2" fill="#1e293b" {...ST_THIN} />

      <path
        d="M 42 56 L 242 56 C 252 56 258 64 262 88 L 264 138 C 264 142 260 144 254 144 L 42 144 C 37 144 34 140 34 134 L 34 64 C 34 59 37 56 42 56 Z"
        fill="#f8fafc"
        {...ST}
      />
      {/* Warm road-trip swooshes */}
      <path d="M 34 108 C 98 102 162 124 263 114 L 264 130 C 162 138 98 118 34 124 Z" fill="#ea580c" />
      <path d="M 34 124 C 102 120 166 138 264 130 L 264 140 L 34 140 Z" fill="#1e2f47" />

      {/* Panoramic front bus windshield & side windows */}
      <path d="M 226 64 L 256 64 L 261 98 L 226 98 Z" fill="#bae6fd" {...ST_THIN} />
      <rect x="50" y="68" width="52" height="26" rx="5" fill="#bae6fd" {...ST_THIN} />
      <rect x="112" y="68" width="48" height="26" rx="5" fill="#bae6fd" {...ST_THIN} />
      <rect x="172" y="66" width="26" height="68" rx="4" fill="#ffffff" {...ST_THIN} />
      <rect x="177" y="72" width="16" height="22" rx="3" fill="#bae6fd" {...ST_THIN} />
      <circle cx="259" cy="124" r="4.5" fill="#fef08a" {...ST_THIN} />

      <AutoWheel cx={84} cy={144} r={15.5} />
      <AutoWheel cx={118} cy={144} r={15.5} />
      <AutoWheel cx={222} cy={144} r={15.5} />
    </VocabSvgCanvas>
  ),

  'RV / travel trailer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <CampHills front="#68a37c" back="#99c7a8" yBase={144} />
      <GroundShadow cx={156} cy={160} rx={124} ry={8} opacity={0.14} />

      {/* Rear of tow SUV on left */}
      <path
        d="M 14 92 L 62 92 C 70 92 76 98 80 112 L 82 142 L 14 142 Z"
        fill="#285bcc"
        {...ST}
      />
      <path d="M 14 98 L 56 98 L 68 114 L 14 114 Z" fill="#bae6fd" {...ST_THIN} />
      <rect x="76" y="120" width="6" height="12" rx="2" fill="#ef4444" {...ST_THIN} />
      <AutoWheel cx={44} cy={144} r={15} />

      {/* Tow hitch coupling & jockey wheel */}
      <path d="M 82 134 L 122 134" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="104" y1="120" x2="104" y2="148" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <circle cx="104" cy="150" r="4.5" fill="#1e293b" />

      {/* Classic rounded travel trailer / caravan (focal target) */}
      <path
        d="M 120 134 L 120 84 C 120 62 138 52 166 52 L 240 52 C 262 52 276 68 276 92 L 276 134 C 276 140 272 142 266 142 L 128 142 C 122 142 120 139 120 134 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 120 112 L 276 112 L 276 134 C 276 140 272 142 266 142 L 128 142 C 122 142 120 139 120 134 Z" fill="#38bdf8" {...ST} />
      <line x1="120" y1="106" x2="276" y2="106" stroke="#f59e0b" strokeWidth="3.5" />

      {/* Caravan door & curtained window */}
      <rect x="142" y="68" width="26" height="66" rx="5" fill="#f8fafc" {...ST_THIN} />
      <circle cx="155" cy="84" r="7" fill="#bae6fd" {...ST_THIN} />
      <rect x="182" y="70" width="66" height="28" rx="6" fill="#bae6fd" {...ST_THIN} />
      <path d="M 184 72 Q 196 84 188 96" stroke="#fef3c7" strokeWidth="4" fill="none" />
      <path d="M 246 72 Q 234 84 242 96" stroke="#fef3c7" strokeWidth="4" fill="none" />

      <AutoWheel cx={204} cy={144} r={15.5} />
      {/* Focal arrow highlighting the towed trailer */}
      <DirectionArrow x1={198} y1={22} x2={198} y2={44} color="#ef4444" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'shower block': () => (
    <VocabSvgCanvas bg="#eef6fc">
      <rect x="0" y="152" width="304" height="40" fill="#bbf7d0" />
      <GroundShadow cx={152} cy={158} rx={110} ry={7} />

      {/* Steam puffs above roof vent */}
      <path d="M 196 42 Q 190 32 198 22" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 214 44 Q 208 34 216 24" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />

      {/* Campsite shower building */}
      <rect x="48" y="64" width="208" height="90" rx="6" fill="#f8fafc" {...ST} />
      <polygon points="38,66 152,34 266,66" fill="#b47b4c" {...ST} />

      {/* Left entrance door + shower emblem sign */}
      <rect x="66" y="88" width="36" height="66" rx="3" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="95" cy="122" r="2.2" fill="#1e2f47" />
      <rect x="68" y="68" width="32" height="16" rx="4" fill="#0284c7" {...ST_THIN} />
      <path d="M 78 73 L 86 73 L 88 77 L 80 77 Z" fill="#ffffff" />

      {/* Cutaway view of tiled shower stalls inside */}
      <rect x="118" y="76" width="122" height="66" rx="6" fill="#e0f2fe" {...ST} />
      <line x1="179" y1="76" x2="179" y2="142" stroke="#64748b" strokeWidth="2.4" />
      {[148, 208].map((sx, idx) => (
        <g key={idx}>
          <path d={`M ${sx - 14} 76 L ${sx - 14} 84 L ${sx} 84 L ${sx} 88`} fill="none" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
          <path d={`M ${sx - 8} 88 L ${sx + 8} 88 L ${sx + 5} 92 L ${sx - 5} 92 Z`} fill="#94a3b8" {...ST_THIN} />
          <line x1={sx - 5} y1="98" x2={sx - 8} y2="112" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" className="vv-anim-rain" />
          <line x1={sx} y1="100" x2={sx} y2="116" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" className="vv-anim-rain-2" />
          <line x1={sx + 5} y1="98" x2={sx + 8} y2="112" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" className="vv-anim-rain-3" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'sleeping bag': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={148} rx={104} ry={16} opacity={0.1} />
      <g transform="rotate(-14 152 98)">
        {/* Outer mummy-contoured sleeping bag */}
        <path
          d="M 54 66 C 54 48 76 46 94 52 L 236 58 C 250 59 258 70 258 96 C 258 122 250 133 236 134 L 94 140 C 76 146 54 144 54 126 Z"
          fill="#f97316"
          {...ST}
        />
        {/* Cozy cream fleece hood lining */}
        <path
          d="M 62 72 C 62 58 80 56 96 62 L 112 64 L 112 128 L 96 130 C 80 136 62 134 62 120 Z"
          fill="#fef3c7"
          {...ST_THIN}
        />
        {/* Plush pillow inside hood */}
        <rect x="70" y="74" width="28" height="44" rx="10" fill="#ffffff" {...ST_THIN} />

        {/* Folded-back open corner flap showing soft inner lining */}
        <polygon points="112,60 156,60 112,102" fill="#fde68a" {...ST} />

        {/* Vertical quilted down baffles */}
        {[144, 172, 200, 228].map((qx) => (
          <path key={qx} d={`M ${qx} 58 Q ${qx + 5} 96 ${qx} 134`} fill="none" stroke="#c2410c" strokeWidth="1.8" />
        ))}

        {/* Side zipper track & pull tab */}
        <line x1="156" y1="60" x2="250" y2="64" stroke="#cbd5e1" strokeWidth="2.6" strokeDasharray="3 2" />
        <rect x="152" y="56" width="10" height="6" rx="2" fill="#e2e8f0" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'tent': () => (
    <VocabSvgCanvas bg="#eef8f2">
      <CampHills front="#66ab7e" back="#9dd1af" yBase={144} />
      <GroundShadow cx={152} cy={156} rx={96} ry={10} opacity={0.14} />

      {/* Guy lines & pegs */}
      <line x1="88" y1="98" x2="48" y2="152" stroke="#f59e0b" strokeWidth="2" />
      <line x1="234" y1="94" x2="266" y2="148" stroke="#f59e0b" strokeWidth="2" />
      <line x1="48" y1="148" x2="45" y2="156" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <line x1="266" y1="144" x2="269" y2="152" stroke="#475569" strokeWidth="3" strokeLinecap="round" />

      {/* Classic crisp A-frame ridge tent */}
      <polygon points="128,48 196,42 248,144 178,154" fill="#15803d" {...ST} />
      <polygon points="128,48 68,154 178,154" fill="#22c55e" {...ST} />

      {/* Dark cozy interior & rolled-back amber vestibule flaps */}
      <polygon points="128,68 98,154 156,154" fill="#132a1e" {...ST_THIN} />
      <path d="M 128 68 L 98 154 L 84 154 Q 104 106 128 68 Z" fill="#f59e0b" {...ST_THIN} />
      <path d="M 128 68 L 156 154 L 170 154 Q 148 106 128 68 Z" fill="#f59e0b" {...ST_THIN} />

      {/* Side mesh window */}
      <polygon points="168,78 206,74 218,102 178,106" fill="#bae6fd" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'tent peg': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Cross-section turf block on right showing peg in use */}
      <rect x="174" y="122" width="106" height="46" rx="8" fill="#85532c" {...ST_THIN} />
      <rect x="174" y="116" width="106" height="10" rx="5" fill="#22c55e" {...ST_THIN} />
      <line x1="162" y1="86" x2="220" y2="108" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M 210 156 L 226 104 C 228 96 238 98 236 106"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Hero heavy-duty anodized tent peg front-and-center */}
      <GroundShadow cx={104} cy={166} rx={52} ry={7} />
      <g transform="rotate(18 106 96)">
        {/* Peg shaft with Y-beam ridge */}
        <path
          d="M 98 38 L 112 38 L 110 144 L 105 162 L 100 144 Z"
          fill="#ef4444"
          {...ST}
        />
        <line x1="105" y1="42" x2="105" y2="152" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" />
        {/* Top rope hook & pull cord loop */}
        <path
          d="M 98 38 L 98 28 C 98 20 124 20 124 32 L 124 42 L 115 42 L 115 33 C 115 29 108 29 108 38 Z"
          fill="#dc2626"
          {...ST}
        />
        {/* Cord eyelet */}
        <circle cx="93" cy="46" r="4" fill="#f8fafc" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'tent pole': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Assembled flexible arched tent pole frame below */}
      <path d="M 38 164 Q 152 68 266 164" fill="none" stroke="#1e2f47" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M 38 164 Q 152 68 266 164" fill="none" stroke="#38bdf8" strokeWidth="4.2" strokeLinecap="round" />
      {/* Pole joint sleeves along the arch */}
      {[92, 152, 212].map((px, i) => {
        const py = i === 1 ? 116 : 129
        return <circle key={px} cx={px} cy={py} r="4.5" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.8" />
      })}

      {/* Hero zoomed-in segmented pole joint with internal elastic shock cord */}
      <rect x="34" y="34" width="236" height="58" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      {/* Internal shock-cord */}
      <path d="M 118 63 Q 152 57 186 63" fill="none" stroke="#f97316" strokeWidth="3.2" strokeDasharray="4 2" />
      {/* Left anodized tube + silver ferrule */}
      <rect x="48" y="55" width="72" height="16" rx="3" fill="#285bcc" {...ST} />
      <rect x="120" y="57" width="22" height="12" rx="2" fill="#cbd5e1" {...ST} />
      <line x1="54" y1="59" x2="114" y2="59" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
      {/* Right anodized tube */}
      <rect x="176" y="55" width="80" height="16" rx="3" fill="#285bcc" {...ST} />
      <line x1="182" y1="59" x2="248" y2="59" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
      {/* Snap-together arrow */}
      <DirectionArrow x1={170} y1={44} x2={148} y2={44} color="#16a34a" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'toilet block': () => (
    <VocabSvgCanvas bg="#eef6f1">
      <PineTree x={32} y={152} scale={0.78} />
      <PineTree x={272} y={152} scale={0.78} />
      <rect x="0" y="150" width="304" height="42" fill="#86efac" />
      {/* Gravel footpath leading to doors */}
      <polygon points="94,150 210,150 232,192 72,192" fill="#e7dec8" />

      {/* Gabled campsite toilet block building */}
      <rect x="56" y="64" width="192" height="88" rx="5" fill="#ffffff" {...ST} />
      <polygon points="46,66 152,32 258,66" fill="#475569" {...ST} />
      {/* High ventilation louver windows */}
      {[74, 108, 174, 208].map((wx) => (
        <rect key={wx} x={wx} y="72" width="22" height="9" rx="2" fill="#bae6fd" {...ST_THIN} />
      ))}

      {/* Twin doors */}
      <rect x="78" y="92" width="38" height="60" rx="3" fill="#dbeafe" {...ST} />
      <circle cx="108" cy="124" r="2.2" fill="#1e2f47" />
      <rect x="188" y="92" width="38" height="60" rx="3" fill="#fce7f3" {...ST} />
      <circle cx="196" cy="124" r="2.2" fill="#1e2f47" />

      {/* Central universal restroom placard (purely geometric figures, zero text) */}
      <rect x="128" y="88" width="48" height="44" rx="6" fill="#285bcc" {...ST} />
      <line x1="152" y1="94" x2="152" y2="126" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      {/* Left figure */}
      <circle cx="140" cy="99" r="3.5" fill="#ffffff" />
      <rect x="135.5" y="104" width="9" height="11" rx="2" fill="#ffffff" />
      <line x1="138" y1="115" x2="138" y2="124" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="142" y1="115" x2="142" y2="124" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      {/* Right figure */}
      <circle cx="164" cy="99" r="3.5" fill="#ffffff" />
      <polygon points="164,104 157,117 171,117" fill="#ffffff" />
      <line x1="162" y1="117" x2="162" y2="124" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="166" y1="117" x2="166" y2="124" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Camp equipment, food, and cooking (11 terms)
     ======================================================================== */

  'air mattress / air bed (mainly UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={154} rx={114} ry={13} opacity={0.12} />

      {/* Thick 3D isometric inflatable air mattress */}
      {/* Bottom & side walls */}
      <path
        d="M 38 106 L 132 68 L 266 96 L 172 138 Z"
        fill="#3b82f6"
        {...ST}
      />
      <path
        d="M 38 106 L 172 138 L 172 158 C 172 161 168 162 164 161 L 42 130 C 39 129 38 126 38 122 Z"
        fill="#1d4ed8"
        {...ST}
      />
      <path
        d="M 172 138 L 266 96 L 266 116 C 266 119 264 122 260 124 L 172 158 Z"
        fill="#2563eb"
        {...ST}
      />
      {/* Horizontal air-chamber rib seam */}
      <line x1="38" y1="118" x2="172" y2="149" stroke="#60a5fa" strokeWidth="1.8" />
      <line x1="172" y1="149" x2="266" y2="107" stroke="#60a5fa" strokeWidth="1.8" />

      {/* Flocked top air-coil dimples */}
      {[
        [104, 92], [136, 84], [168, 91], [200, 98],
        [86, 104], [118, 98], [150, 105], [182, 112], [214, 106],
        [132, 115], [164, 122],
      ].map(([cx, cy], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="8"
          ry="3.6"
          fill="#1e40af"
          stroke="#93c5fd"
          strokeWidth="1.3"
        />
      ))}

      {/* Corner air valve + gentle air flow */}
      <circle cx="242" cy="120" r="6" fill="#1e293b" stroke="#ffffff" strokeWidth="1.6" />
      <g className="vv-box vv-anim-slide-left">
        <path d="M 286 116 Q 268 116 254 119" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M 284 126 Q 268 125 256 122" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'barbecue': () => (
    <VocabSvgCanvas bg="#fff8f1">
      <GroundShadow cx={144} cy={172} rx={64} ry={8} opacity={0.14} />

      {/* Rising savory smoke wisps */}
      <path d="M 118 66 Q 112 50 122 36" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 146 62 Q 140 46 150 30" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />
      <path d="M 172 68 Q 166 52 176 38" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" fill="none" className="vv-anim-steam" />

      {/* Tripod legs + wheels */}
      <line x1="124" y1="126" x2="102" y2="170" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <line x1="164" y1="126" x2="186" y2="170" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <line x1="144" y1="130" x2="144" y2="170" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="110" y1="154" x2="178" y2="154" stroke="#64748b" strokeWidth="2.5" />
      <circle cx="100" cy="170" r="8" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />

      {/* Hinged red dome lid open on right */}
      <path d="M 196 86 A 46 42 0 0 1 256 138 Z" fill="#dc2626" {...ST} />
      <rect x="242" y="96" width="12" height="5" rx="2.5" transform="rotate(42 248 98)" fill="#1e293b" />

      {/* Kettle charcoal bowl & glowing embers */}
      <path d="M 88 88 A 56 46 0 0 0 200 88 Z" fill="#ef4444" {...ST} />
      <ellipse cx="144" cy="88" rx="56" ry="13" fill="#334155" {...ST} />
      <ellipse cx="144" cy="90" rx="44" ry="8" fill="#f97316" opacity="0.85" />

      {/* Chrome grill grate bars + sausages & skewers */}
      {[-34, -18, 0, 18, 34].map((dy, i) => (
        <line key={i} x1={96 + Math.abs(dy) * 0.4} y1={88 + dy * 0.22} x2={192 - Math.abs(dy) * 0.4} y2={88 + dy * 0.22} stroke="#e2e8f0" strokeWidth="1.8" />
      ))}
      <rect x="108" y="81" width="30" height="9" rx="4.5" fill="#9a3412" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="148" y="83" width="30" height="9" rx="4.5" fill="#b45309" stroke="#1e2f47" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'build a fire': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={156} rx={88} ry={12} opacity={0.1} />

      {/* Ring of river stones */}
      {[92, 114, 140, 166, 192, 212].map((sx, i) => (
        <ellipse
          key={i}
          cx={sx}
          cy={152 + (i % 2) * 4}
          rx="13"
          ry="8"
          fill={i % 2 === 0 ? '#94a3b8' : '#64748b'}
          {...ST_THIN}
        />
      ))}

      {/* Dry golden kindling twigs bundle in the middle */}
      <path d="M 134 148 L 166 132 M 138 134 L 170 148 M 148 150 L 156 128" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />

      {/* Teepee logs already leaned together */}
      <rect x="114" y="96" width="12" height="58" rx="4" transform="rotate(26 120 125)" fill="#85532c" {...ST} />
      <rect x="150" y="98" width="12" height="56" rx="4" transform="rotate(-18 156 126)" fill="#b47b4c" {...ST} />

      {/* New log being placed onto stack + downward arrow */}
      <g className="vv-box vv-anim-slide-down">
        <rect x="178" y="54" width="13" height="54" rx="4" transform="rotate(-38 184 81)" fill="#92400e" {...ST} />
      </g>
      <DirectionArrow x1={218} y1={44} x2={196} y2={68} color="#285bcc" width={3} head={8} />

      {/* Lit wooden match igniting kindling on left */}
      <line x1="64" y1="126" x2="112" y2="140" stroke="#fde68a" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="114" cy="141" r="4" fill="#dc2626" />
      <g className="vv-box vv-anim-flame">
        <path d="M 116 140 C 109 140 109 125 116 116 C 123 125 123 140 116 140 Z" fill="#f97316" />
        <path d="M 116 140 C 112 140 112 131 116 125 C 120 131 120 140 116 140 Z" fill="#fef08a" />
      </g>
    </VocabSvgCanvas>
  ),

  'campfire': (uid) => (
    <VocabSvgCanvas bg="#14223d">
      <defs>
        <radialGradient id={`${uid}-fireglow`} cx="50%" cy="55%" r="48%">
          <stop offset="0%" stopColor="#fb923c" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="152" cy="112" r="92" fill={`url(#${uid}-fireglow)`} />

      {/* Floating warm embers */}
      <circle cx="132" cy="42" r="2.6" fill="#fde047" className="vv-anim-steam" />
      <circle cx="168" cy="36" r="2.2" fill="#fb923c" className="vv-anim-steam-2" />
      <circle cx="150" cy="28" r="2" fill="#fef08a" className="vv-anim-steam" />

      {/* Crossed firewood logs */}
      <rect x="96" y="138" width="112" height="15" rx="6" transform="rotate(-14 152 145)" fill="#78350f" {...ST} />
      <rect x="96" y="138" width="112" height="15" rx="6" transform="rotate(14 152 145)" fill="#92400e" {...ST} />

      {/* Roaring multi-layered flames */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 152 142 C 112 142 108 98 130 74 C 128 90 138 92 142 78 C 146 58 156 44 156 44 C 172 64 172 86 168 92 C 176 86 180 74 180 74 C 196 98 190 142 152 142 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M 152 142 C 124 142 122 108 140 88 C 144 98 150 76 154 66 C 166 84 166 102 162 106 C 176 108 178 142 152 142 Z"
          fill="#f97316"
        />
        <path
          d="M 152 142 C 136 142 136 118 152 96 C 168 118 168 142 152 142 Z"
          fill="#fef08a"
        />
      </g>

      {/* Stone fire ring foreground */}
      {[88, 112, 138, 166, 192, 216].map((sx, i) => (
        <ellipse key={i} cx={sx} cy={158 + (i % 2) * 3} rx="14" ry="8.5" fill="#64748b" {...ST} />
      ))}
    </VocabSvgCanvas>
  ),

  'camp stove / camping stove': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={68} ry={8} />

      {/* Small anodized camp pot warming above */}
      <rect x="114" y="34" width="76" height="40" rx="5" fill="#94a3b8" {...ST} />
      <rect x="110" y="28" width="84" height="8" rx="3" fill="#cbd5e1" {...ST} />
      <rect x="144" y="22" width="16" height="6" rx="2" fill="#1e293b" />
      <path d="M 190 44 L 214 44 L 214 54 L 190 54" fill="none" stroke="#475569" strokeWidth="3" strokeLinejoin="round" />

      {/* Crisp blue gas burner flames */}
      <g className="vv-box vv-anim-flame">
        {[-22, -11, 0, 11, 22].map((dx) => (
          <path
            key={dx}
            d={`M ${152 + dx} 88 C ${147 + dx} 88 ${147 + dx} 78 ${152 + dx} 73 C ${157 + dx} 78 ${157 + dx} 88 ${152 + dx} 88 Z`}
            fill="#38bdf8"
          />
        ))}
      </g>

      {/* Fold-out steel pot support arms & burner head */}
      <path d="M 108 76 L 132 88 M 196 76 L 172 88" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="134" y="86" width="36" height="8" rx="3" fill="#cbd5e1" {...ST} />
      <rect x="145" y="94" width="14" height="16" fill="#f59e0b" {...ST_THIN} />
      {/* Wire flame-control valve */}
      <line x1="159" y1="102" x2="188" y2="102" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="192" cy="102" r="5" fill="#ef4444" {...ST_THIN} />

      {/* Domed blue gas canister + tripod stabilizer feet */}
      <path
        d="M 108 158 L 112 126 C 114 112 130 108 152 108 C 174 108 190 112 192 126 L 196 158 Z"
        fill="#0284c7"
        {...ST}
      />
      <rect x="114" y="134" width="76" height="12" fill="#38bdf8" />
      <path d="M 108 158 L 94 166 M 196 158 L 210 166 M 152 158 L 152 167" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'cooler': () => (
    <VocabSvgCanvas bg="#f0f7ff">
      <GroundShadow cx={148} cy={164} rx={86} ry={9} />

      {/* Hinged insulated lid propped open */}
      <g transform="rotate(-24 92 78)">
        <rect x="82" y="54" width="124" height="22" rx="6" fill="#ffffff" {...ST} />
        <rect x="88" y="60" width="112" height="10" rx="3" fill="#dbeafe" />
      </g>

      {/* Ice cubes & chilled drink cans/bottles inside */}
      <rect x="114" y="72" width="22" height="32" rx="4" fill="#ef4444" {...ST_THIN} />
      <rect x="158" y="66" width="20" height="38" rx="5" fill="#16a34a" {...ST_THIN} />
      {[102, 128, 146, 174, 192].map((ix, i) => (
        <rect
          key={i}
          x={ix}
          y={84 + (i % 2) * 5}
          width="16"
          height="14"
          rx="3"
          transform={`rotate(${(i - 2) * 8} ${ix + 8} 90)`}
          fill="#bae6fd"
          stroke="#0284c7"
          strokeWidth="1.6"
        />
      ))}
      <StarFourPoint cx={142} cy={58} r={6} fill="#38bdf8" className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={64} r={5.5} fill="#38bdf8" className="vv-anim-twinkle-2" />

      {/* Hard-sided insulated blue cooler chest */}
      <rect x="86" y="92" width="126" height="10" rx="3" fill="#ffffff" {...ST} />
      <path d="M 88 102 L 210 102 L 204 160 L 94 160 Z" fill="#2563eb" {...ST} />
      <rect x="140" y="98" width="18" height="12" rx="2" fill="#1e293b" />
      {/* Side swing handles */}
      <path d="M 88 114 L 76 114 L 76 128 L 90 128" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" />
      <path d="M 88 114 L 76 114 L 76 128 L 90 128" fill="none" {...ST_THIN} />
      <path d="M 210 114 L 222 114 L 222 128 L 208 128" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" />
      <path d="M 210 114 L 222 114 L 222 128 L 208 128" fill="none" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'flask': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={78} ry={8} />

      {/* Tall stainless/green vacuum thermos flask */}
      <rect x="92" y="54" width="54" height="108" rx="10" fill="#0f766e" {...ST} />
      <rect x="92" y="66" width="54" height="12" fill="#cbd5e1" {...ST_THIN} />
      <rect x="92" y="140" width="54" height="10" fill="#cbd5e1" {...ST_THIN} />
      {/* Neck & pouring stopper */}
      <rect x="105" y="40" width="28" height="14" rx="3" fill="#cbd5e1" {...ST} />
      <rect x="108" y="32" width="22" height="9" rx="3" fill="#1e293b" {...ST} />
      {/* Specular metallic highlight */}
      <line x1="102" y1="84" x2="102" y2="134" stroke="#5eead4" strokeWidth="3" strokeLinecap="round" opacity="0.65" />

      {/* Detachable flask cup-cap filled with steaming hot tea */}
      <path d="M 176 118 L 220 118 L 216 162 L 180 162 Z" fill="#0f766e" {...ST} />
      <path d="M 220 126 L 232 126 C 236 126 236 148 220 148" fill="none" {...ST} />
      <ellipse cx="198" cy="118" rx="22" ry="5.5" fill="#cbd5e1" {...ST_THIN} />
      <ellipse cx="198" cy="118" rx="17" ry="3.5" fill="#92400e" />

      {/* Rising steam curls */}
      <path d="M 192 106 Q 186 92 194 78" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 206 108 Q 200 94 208 80" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'folding chair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={68} ry={8} />

      {/* Tubular X-frame scissor legs */}
      <line x1="104" y1="108" x2="188" y2="164" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <line x1="188" y1="108" x2="104" y2="164" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
      <line x1="122" y1="104" x2="206" y2="158" stroke="#475569" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="206" y1="104" x2="122" y2="158" stroke="#64748b" strokeWidth="3.6" strokeLinecap="round" />
      {/* Pivot rivets */}
      <circle cx="146" cy="136" r="3.2" fill="#1e2f47" />
      <circle cx="164" cy="131" r="3.2" fill="#1e2f47" />

      {/* Collapsible canvas backrest & seat */}
      <polygon points="104,34 176,30 184,104 112,108" fill="#0d9488" {...ST} />
      <polygon points="112,42 168,39 174,94 118,97" fill="#14b8a6" />
      <polygon points="110,106 184,102 208,114 132,120" fill="#0f766e" {...ST} />

      {/* Fabric armrests + mesh cup holder */}
      <path d="M 106 78 L 138 92 L 132 120" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 178 74 L 212 88" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="204" y="88" width="14" height="16" rx="3" fill="#334155" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'folding table': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={94} ry={9} />

      {/* Folding wishbone aluminum legs with locking braces */}
      <line x1="78" y1="90" x2="62" y2="162" stroke="#64748b" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="112" y1="98" x2="96" y2="166" stroke="#475569" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="196" y1="90" x2="212" y2="162" stroke="#64748b" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="230" y1="98" x2="246" y2="166" stroke="#475569" strokeWidth="4.2" strokeLinecap="round" />

      {/* Folding knee-hinge struts */}
      <path d="M 72 118 L 122 92 M 234 118 L 184 92" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="97" cy="105" r="3" fill="#ef4444" />
      <circle cx="209" cy="105" r="3" fill="#ef4444" />

      {/* Bi-fold slatted tabletop with center fold seam & carry handle */}
      <polygon points="48,78 144,54 256,74 160,102" fill="#e2e8f0" {...ST} />
      <polygon points="48,78 160,102 160,110 48,86" fill="#94a3b8" {...ST} />
      <polygon points="160,102 256,74 256,82 160,110" fill="#cbd5e1" {...ST} />
      {/* Center bi-fold hinge line */}
      <line x1="104" y1="90" x2="200" y2="64" stroke="#1e2f47" strokeWidth="2.2" strokeDasharray="5 3" />
      {/* Side carry handle */}
      <path d="M 96 97 L 96 104 L 114 108 L 114 101" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'hot drink container': () => (
    <VocabSvgCanvas bg="#fff7f5">
      <GroundShadow cx={152} cy={168} rx={56} ry={8} />

      {/* Rising hot steam curls */}
      <path d="M 142 38 Q 134 24 144 12" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 162 40 Q 154 26 164 14" stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />

      {/* Double-wall insulated thermal hot-drink tumbler / container */}
      <path d="M 110 56 L 194 56 L 184 162 C 183 166 179 168 174 168 L 130 168 C 125 168 121 166 120 162 Z" fill="#dc2626" {...ST} />
      {/* Stainless rim & flip-sipper lid */}
      <rect x="106" y="48" width="92" height="10" rx="4" fill="#cbd5e1" {...ST} />
      <path d="M 114 48 L 122 38 L 182 38 L 190 48 Z" fill="#1e293b" {...ST} />
      <rect x="134" y="32" width="16" height="7" rx="2.5" fill="#f97316" {...ST_THIN} />

      {/* Silicone heat-grip band with geometric hot-cup icon */}
      <polygon points="113,88 191,88 188,128 116,128" fill="#fef3c7" {...ST} />
      {/* Purely geometric steaming cup icon on band */}
      <path d="M 141 106 L 161 106 L 159 120 L 143 120 Z" fill="#dc2626" {...ST_THIN} />
      <path d="M 161 109 C 166 109 166 117 160 117" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 147 101 Q 149 96 147 93 M 155 101 Q 157 96 155 93" stroke="#dc2626" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'water bottle': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={48} ry={7} />

      {/* Tether loop strap connecting neck to screw cap */}
      <path d="M 172 48 C 198 48 198 30 174 30" fill="none" stroke="#1e3a8a" strokeWidth="4.2" strokeLinecap="round" />

      {/* Translucent BPA-free hiking water bottle */}
      <rect x="114" y="54" width="76" height="110" rx="14" fill="#e0f2fe" {...ST} />
      {/* Clear blue water inside with gentle wave */}
      <path
        d="M 116 94 Q 134 88 152 94 T 188 94 L 188 150 C 188 157 183 162 176 162 L 128 162 C 121 162 116 157 116 150 Z"
        fill="#38bdf8"
        opacity="0.78"
      />
      <path d="M 120 95 Q 136 90 152 95 T 184 95" stroke="#ffffff" strokeWidth="2.2" fill="none" className="vv-anim-wave" />

      {/* Bottle neck & wide ridged screw cap */}
      <rect x="130" y="42" width="44" height="12" rx="3" fill="#bae6fd" {...ST} />
      <rect x="126" y="24" width="52" height="18" rx="5" fill="#285bcc" {...ST} />
      {[136, 146, 156, 166].map((rx) => (
        <line key={rx} x1={rx} y1="27" x2={rx} y2="39" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" />
      ))}

      {/* Volume tick marks (purely geometric ticks) */}
      {[78, 98, 118, 138].map((ty) => (
        <line key={ty} x1="172" y1={ty} x2="182" y2={ty} stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      ))}
      <line x1="124" y1="68" x2="124" y2="148" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Outdoor supplies and activities (10 terms)
     ======================================================================== */

  'backpack': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={58} ry={8} />

      {/* Top haul loop & padded side shoulder straps */}
      <path d="M 136 38 C 136 22 168 22 168 38" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 110 62 C 88 74 88 134 110 146" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
      <path d="M 194 62 C 216 74 216 134 194 146" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="round" />

      {/* Rounded zippered daypack body */}
      <path
        d="M 106 78 C 106 46 124 36 152 36 C 180 36 198 46 198 78 L 200 148 C 200 158 192 164 180 164 L 124 164 C 112 164 104 158 104 148 Z"
        fill="#285bcc"
        {...ST}
      />
      {/* Curved main zipper arch */}
      <path d="M 112 84 C 112 54 192 54 192 84" fill="none" stroke="#93c5fd" strokeWidth="2.2" strokeDasharray="4 2" />

      {/* Side mesh pocket */}
      <path d="M 198 112 L 208 116 L 205 152 L 198 154 Z" fill="#64748b" {...ST_THIN} />

      {/* Front coral-orange zippered pocket */}
      <rect x="118" y="98" width="68" height="52" rx="12" fill="#f97316" {...ST} />
      <line x1="124" y1="112" x2="180" y2="112" stroke="#1e2f47" strokeWidth="2" />
      <rect x="166" y="112" width="6" height="10" rx="2" fill="#fde047" {...ST_THIN} />
      {/* Diamond lash patch */}
      <rect x="145" y="64" width="14" height="14" rx="2" transform="rotate(45 152 71)" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'bug spray': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={96} cy={168} rx={40} ry={7} />

      {/* Pressurized aerosol bug-spray canister on left */}
      <rect x="68" y="62" width="56" height="104" rx="8" fill="#16a34a" {...ST} />
      <path d="M 68 72 C 68 54 124 54 124 72 Z" fill="#cbd5e1" {...ST} />
      {/* Spray nozzle head */}
      <rect x="88" y="42" width="16" height="14" rx="3" fill="#ffffff" {...ST} />
      <circle cx="102" cy="48" r="2" fill="#ef4444" />

      {/* Label with crossed-out bug icon */}
      <rect x="74" y="86" width="44" height="54" rx="5" fill="#fef3c7" {...ST_THIN} />
      <circle cx="96" cy="113" r="14" fill="none" stroke="#ef4444" strokeWidth="2.6" />
      <ellipse cx="96" cy="114" rx="4" ry="7" fill="#1e293b" />
      <ellipse cx="89" cy="112" rx="5" ry="2.5" transform="rotate(-25 89 112)" fill="#94a3b8" />
      <ellipse cx="103" cy="112" rx="5" ry="2.5" transform="rotate(25 103 112)" fill="#94a3b8" />
      <line x1="86" y1="123" x2="106" y2="103" stroke="#ef4444" strokeWidth="2.6" />

      {/* Animated aerosol spray mist cloud */}
      <g className="vv-box vv-anim-slide-right">
        <polygon points="108,48 214,22 214,82" fill="#bae6fd" opacity="0.55" />
        {[
          [142, 46], [164, 38], [168, 56], [190, 34], [194, 52], [192, 68], [212, 44], [210, 62],
        ].map(([mx, my], i) => (
          <circle key={i} cx={mx} cy={my} r="2.6" fill="#0284c7" />
        ))}
      </g>

      {/* Retreating mosquito on right */}
      <g transform="translate(242 62) rotate(18)">
        <ellipse cx="0" cy="0" rx="9" ry="3.5" fill="#334155" {...ST_THIN} />
        <ellipse cx="-2" cy="-7" rx="7" ry="3" transform="rotate(-25 -2 -7)" fill="#e2e8f0" {...ST_THIN} />
        <line x1="-9" y1="0" x2="-16" y2="2" stroke="#1e2f47" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'flashlight': (uid) => (
    <VocabSvgCanvas bg="#101f38">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.92" />
          <stop offset="65%" stopColor="#fde047" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Bright conical beam cutting across the dark */}
      <polygon
        points="142,74 298,18 298,168 142,114"
        fill={`url(#${uid}-beam)`}
        className="vv-box vv-anim-dawn-glow"
      />

      {/* Handheld flashlight angled slightly */}
      <g transform="rotate(-6 92 96)">
        <rect x="30" y="82" width="76" height="28" rx="6" fill="#334155" {...ST} />
        {/* Grip ribs */}
        {[44, 54, 64, 74].map((gx) => (
          <line key={gx} x1={gx} y1="86" x2={gx} y2="106" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        ))}
        {/* Thumb switch */}
        <rect x="84" y="76" width="16" height="6" rx="2.5" fill="#ef4444" {...ST_THIN} />
        {/* Flared amber & slate lens head */}
        <polygon points="106,80 136,70 136,122 106,112" fill="#f59e0b" {...ST} />
        <ellipse cx="136" cy="96" rx="5" ry="26" fill="#fef9c3" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'hiking': () => (
    <VocabSvgCanvas bg="#eaf4fc">
      <SunWithRays cx={254} cy={38} r={14} rayLen={6} />
      {/* Distant snow-capped peak */}
      <polygon points="148,148 228,54 304,148" fill="#94a3b8" />
      <polygon points="228,54 206,80 218,76 228,84 240,75 250,80" fill="#ffffff" />
      <PineTree x={44} y={146} scale={0.75} />

      {/* Sloped rocky mountain trail */}
      <polygon points="0,174 304,116 304,192 0,192" fill="#65a30d" />
      <polygon points="0,182 304,124 304,150 0,192" fill="#d6c5a9" stroke="#a89476" strokeWidth="1.8" />

      {/* Striding hiker with daypack & trekking pole */}
      <g className="vv-box vv-anim-float">
        {/* Backpack on hiker's back */}
        <rect x="108" y="74" width="22" height="34" rx="7" transform="rotate(-12 119 91)" fill="#f97316" {...ST} />
        {/* Head & sun hat */}
        <circle cx="140" cy="62" r="10" fill="#fbd3b4" {...ST} />
        <path d="M 124 58 Q 140 52 156 58" stroke="#b47b4c" strokeWidth="4" strokeLinecap="round" />
        <path d="M 131 58 A 9 8 0 0 1 149 58 Z" fill="#d97706" {...ST_THIN} />
        {/* Torso */}
        <path d="M 136 73 L 130 108 L 146 108 L 148 75 Z" fill="#285bcc" {...ST} />
        {/* Legs & boots striding uphill */}
        <path d="M 134 108 L 116 144" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
        <path d="M 142 108 L 164 134" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
        <rect x="108" y="142" width="16" height="8" rx="3" transform="rotate(-10 116 146)" fill="#78350f" {...ST_THIN} />
        <rect x="160" y="130" width="16" height="8" rx="3" transform="rotate(-10 168 134)" fill="#78350f" {...ST_THIN} />
        {/* Arm & trekking pole */}
        <line x1="169" y1="82" x2="184" y2="136" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 144 80 L 157 86" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M 144 80 L 157 86" stroke="#285bcc" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 157 86 L 169 90" stroke="#1e2f47" strokeWidth="8.2" strokeLinecap="round" />
        <path d="M 157 86 L 169 90" stroke="#fbd3b4" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="170" cy="90" r="4.2" fill="#fbd3b4" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'insect repellent': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-shield`}>
          <circle cx="196" cy="112" r="52" />
        </clipPath>
      </defs>
      <GroundShadow cx={82} cy={166} rx={36} ry={7} />

      {/* Pump repellent lotion/mist bottle on left */}
      <rect x="56" y="78" width="52" height="86" rx="12" fill="#fbbf24" {...ST} />
      <rect x="72" y="64" width="20" height="14" rx="3" fill="#ffffff" {...ST} />
      <path d="M 76 64 L 76 54 L 96 54 L 98 58" fill="none" {...ST} />
      {/* Shield icon on bottle */}
      <path d="M 82 102 L 96 107 L 96 121 C 96 130 82 136 82 136 C 82 136 68 130 68 121 L 68 107 Z" fill="#0d9488" {...ST_THIN} />

      {/* Protected skin/arm inside glowing repellent barrier dome */}
      <circle cx="196" cy="112" r="54" fill="#ccfbf1" opacity="0.45" />
      <circle cx="196" cy="112" r="46" fill="none" stroke="#14b8a6" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />

      {/* Sleeved forearm & hand cleanly anchored inside shield circle */}
      <g clipPath={`url(#${uid}-shield)`}>
        <path
          d="M 171 131 L 194 106 C 197 103 196 95 201 92 C 205 90 208 94 207 100 L 218 90 C 222 87 227 92 223 96 L 214 105 L 225 97 C 229 94 233 99 229 103 L 218 112 L 226 108 C 230 106 233 111 228 115 L 214 125 L 186 142 Z"
          fill="#fbd3b4"
          {...ST}
        />
        <path d="M 140 162 L 170 128 L 188 142 L 162 172 Z" fill="#285bcc" {...ST} />
        <path d="M 165 133 L 171 127 L 189 141 L 183 147 Z" fill="#e2e8f0" {...ST_THIN} />
      </g>
      <circle cx="196" cy="112" r="54" fill="none" stroke="#0d9488" strokeWidth="2.6" strokeDasharray="6 4" />

      {/* Mosquitoes bouncing / repelled away from barrier */}
      <path d="M 268 48 Q 242 64 268 82" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      <DirectionArrow x1={252} y1={70} x2={272} y2={84} color="#ef4444" width={2.6} head={7} />
      <g transform="translate(262 50) rotate(-22)">
        <ellipse cx="0" cy="0" rx="8" ry="3.2" fill="#1e293b" />
        <ellipse cx="0" cy="-6" rx="6" ry="2.6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.2" />
      </g>

      <path d="M 152 38 Q 168 58 142 64" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      <DirectionArrow x1={156} y1={58} x2={138} y2={66} color="#ef4444" width={2.6} head={7} />
    </VocabSvgCanvas>
  ),

  'map': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-mapclip`}>
          <polygon points="36,42 114,30 190,44 268,32 268,150 190,162 114,148 36,160" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={169} rx={108} ry={8} />

      {/* Accordion-folded topographic trail map */}
      <g clipPath={`url(#${uid}-mapclip)`}>
        <polygon points="36,42 114,30 114,148 36,160" fill="#fefce8" />
        <polygon points="114,30 190,44 190,162 114,148" fill="#f7f5dc" />
        <polygon points="190,44 268,32 268,150 190,162" fill="#fefce8" />

        {/* Green woodland zones */}
        <circle cx="76" cy="78" r="26" fill="#bbf7d0" />
        <circle cx="228" cy="118" r="30" fill="#bbf7d0" />

        {/* Winding blue river */}
        <path d="M 52 158 C 98 118 134 132 172 90 C 204 54 236 66 268 48" fill="none" stroke="#38bdf8" strokeWidth="8" />

        {/* Topographic contour rings & peak triangles */}
        <ellipse cx="152" cy="74" rx="22" ry="13" fill="none" stroke="#d97706" strokeWidth="1.4" opacity="0.65" />
        <ellipse cx="152" cy="74" rx="11" ry="6.5" fill="none" stroke="#d97706" strokeWidth="1.4" opacity="0.65" />
        <polygon points="152,69 147,77 157,77" fill="#b45309" />

        {/* Red dashed route from start dot to destination pin */}
        <path
          d="M 68 128 Q 108 98 148 112 T 226 76"
          fill="none"
          stroke="#ef4444"
          strokeWidth="3"
          strokeDasharray="6 4"
          strokeLinecap="round"
        />
        <circle cx="68" cy="128" r="5" fill="#16a34a" stroke="#ffffff" strokeWidth="1.8" />
        <path d="M 226 76 C 218 66 218 56 226 56 C 234 56 234 66 226 76 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="226" cy="63" r="2.2" fill="#ffffff" />
      </g>

      {/* Crisp outer border & fold creases */}
      <polygon points="36,42 114,30 190,44 268,32 268,150 190,162 114,148 36,160" fill="none" {...ST} />
      <line x1="114" y1="30" x2="114" y2="148" stroke="#cbd5e1" strokeWidth="1.8" />
      <line x1="190" y1="44" x2="190" y2="162" stroke="#cbd5e1" strokeWidth="1.8" />

      {/* Compass rose in bottom-right panel */}
      <circle cx="242" cy="130" r="11" fill="#ffffff" {...ST_THIN} />
      <polygon points="242,120 245,130 239,130" fill="#ef4444" />
      <polygon points="242,140 245,130 239,130" fill="#64748b" />
    </VocabSvgCanvas>
  ),

  'rucksack': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={64} ry={8} />

      {/* Rolled sleeping pad strapped at top + padded hip belt wings */}
      <rect x="112" y="24" width="80" height="16" rx="8" fill="#f59e0b" {...ST} />
      <ellipse cx="192" cy="32" rx="5" ry="8" fill="#d97706" {...ST_THIN} />
      <path d="M 108 144 C 78 146 78 164 112 162" fill="#3f6212" {...ST} />
      <path d="M 196 144 C 226 146 226 164 192 162" fill="#3f6212" {...ST} />

      {/* Bulky side bellow pockets */}
      <rect x="88" y="88" width="22" height="52" rx="7" fill="#4d7c0f" {...ST} />
      <rect x="194" y="88" width="22" height="52" rx="7" fill="#4d7c0f" {...ST} />

      {/* Tall canvas mountaineering rucksack body */}
      <rect x="106" y="42" width="92" height="122" rx="14" fill="#65a30d" {...ST} />
      {/* Drawstring collar under top storm flap */}
      <line x1="112" y1="78" x2="192" y2="78" stroke="#1e2f47" strokeWidth="2" strokeDasharray="4 3" />

      {/* Buckled top hood flap */}
      <path d="M 104 54 C 104 38 200 38 200 54 L 196 84 C 196 90 108 90 108 84 Z" fill="#4d7c0f" {...ST} />

      {/* Classic twin tan leather buckle straps */}
      {[126, 170].map((sx) => (
        <g key={sx}>
          <rect x={sx} y="56" width="8" height="72" rx="2" fill="#92400e" {...ST_THIN} />
          <rect x={sx - 2} y="96" width="12" height="10" rx="2" fill="#fbbf24" {...ST_THIN} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'sunscreen': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <SunWithRays cx={236} cy={46} r={18} rayLen={8} />
      <GroundShadow cx={128} cy={168} rx={68} ry={8} />

      {/* Protective UV shield arc deflecting sun rays */}
      <path d="M 164 56 A 56 56 0 0 1 206 118" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
      <DirectionArrow x1={212} y1={66} x2={192} y2={82} color="#f59e0b" width={2.6} head={6} />
      <DirectionArrow x1={192} y1={82} x2={216} y2={98} color="#38bdf8" width={2.6} head={6} />

      {/* Squeezable coral-orange sunscreen lotion tube */}
      <polygon points="80,44 148,44 138,142 90,142" fill="#fb923c" {...ST} />
      <rect x="80" y="36" width="68" height="9" rx="2" fill="#ea580c" {...ST} />
      {/* Flip cap at bottom */}
      <rect x="94" y="142" width="40" height="20" rx="5" fill="#ffffff" {...ST} />
      <line x1="94" y1="152" x2="134" y2="152" stroke="#cbd5e1" strokeWidth="1.8" />

      {/* Sun graphic on tube */}
      <circle cx="114" cy="88" r="14" fill="#fef08a" stroke="#d97706" strokeWidth="2" />
      <path d="M 98 114 Q 114 106 130 114" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Smooth white dollop of sunscreen cream beside tube */}
      <path
        d="M 156 158 C 156 146 196 146 196 158 C 196 164 156 164 156 158 Z M 164 150 C 168 138 184 138 186 148"
        fill="#ffffff"
        {...ST}
      />
    </VocabSvgCanvas>
  ),

  'trail': () => (
    <VocabSvgCanvas bg="#eef7f0">
      <CampHills front="#5ea376" back="#94c8a6" yBase={84} />
      <rect x="0" y="96" width="304" height="96" fill="#74b888" />

      {/* Winding dirt footpath narrowing into distance */}
      <path
        d="M 164 84 C 150 96 192 108 172 132 C 152 156 96 164 108 192 L 194 192 C 176 166 218 148 206 124 C 194 102 174 96 176 84 Z"
        fill="#dfc8a2"
        stroke="#b0956b"
        strokeWidth="2.2"
      />

      {/* Pine trees & trailside rocks */}
      <PineTree x={52} y={118} scale={0.78} />
      <PineTree x={256} y={114} scale={0.72} />
      <PineTree x={74} y={162} scale={0.92} />
      <ellipse cx="218" cy="166" rx="14" ry="8" fill="#94a3b8" {...ST_THIN} />
      <ellipse cx="232" cy="170" rx="9" ry="6" fill="#cbd5e1" {...ST_THIN} />

      {/* Wooden trail blaze marker post with directional arrow */}
      <rect x="228" y="108" width="8" height="46" rx="2" fill="#78350f" {...ST_THIN} />
      <polygon points="214,102 250,102 258,112 250,122 214,122" fill="#fde68a" {...ST} />
      <DirectionArrow x1={220} y1={112} x2={246} y2={112} color="#15803d" width={2.8} head={6} />
    </VocabSvgCanvas>
  ),

  'walking boots': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={164} rx={96} ry={10} />

      {/* Back walking boot (slightly offset behind) */}
      <g transform="translate(-26 -10)" opacity="0.92">
        <path
          d="M 96 66 L 138 66 L 144 106 L 192 122 C 204 126 208 136 206 146 L 92 146 L 92 80 Z"
          fill="#85532c"
          {...ST}
        />
        <rect x="90" y="144" width="118" height="10" rx="3" fill="#1e293b" {...ST} />
      </g>

      {/* Hero foreground ankle-high leather walking boot */}
      <g transform="translate(18 8)">
        {/* Cushioned ankle collar */}
        <rect x="88" y="54" width="48" height="16" rx="6" fill="#334155" {...ST} />
        {/* Suede & leather upper */}
        <path
          d="M 92 68 L 136 68 L 144 104 L 198 120 C 212 124 216 134 214 146 L 88 146 Z"
          fill="#b47b4c"
          {...ST}
        />
        {/* Reinforced rubber toe bumper & heel counter */}
        <path d="M 182 116 L 198 120 C 212 124 216 134 214 146 L 180 146 C 178 132 180 122 182 116 Z" fill="#475569" {...ST} />
        <path d="M 88 106 L 116 112 L 116 146 L 88 146 Z" fill="#85532c" {...ST} />

        {/* Red-and-gold crisscrossed laces & brass D-rings */}
        {[[136, 76], [140, 90], [148, 104], [162, 112]].map(([lx, ly], i) => (
          <g key={i}>
            <circle cx={lx} cy={ly} r="2.6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.2" />
            <line x1={lx} y1={ly} x2={lx + 10} y2={ly - 5} stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        ))}

        {/* Deep lugged Vibram-style outsole */}
        <path
          d="M 86 146 L 216 146 L 216 156 L 204 156 L 200 152 L 190 152 L 186 156 L 174 156 L 170 152 L 160 152 L 156 156 L 136 156 L 132 150 L 120 150 L 118 156 L 86 156 Z"
          fill="#1e293b"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Bicycles and cycling (13 terms)
     ======================================================================== */

  'bicycle / bike (in the bicycle sense)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={94} ry={8} />

      <SpokedWheel cx={96} cy={132} r={29} />
      <SpokedWheel cx={208} cy={132} r={29} />

      {/* Classic fenders / mudguards */}
      <path d="M 63 130 A 33 33 0 0 1 125 114" fill="none" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 177 116 A 33 33 0 0 1 241 132" fill="none" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />

      {/* True diamond frame + colinear fork */}
      <g fill="none" stroke="#285bcc" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="96,132 144,132 128,84" />
        <polygon points="128,84 192,82 196,94 144,132" />
        <line x1="190" y1="76" x2="208" y2="132" />
      </g>

      {/* Seatpost & brown comfort saddle */}
      <line x1="128" y1="84" x2="124" y2="71" stroke="#64748b" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M 111 69 C 111 65 138 66 140 71 C 134 74 114 75 111 69 Z" fill="#85532c" {...ST_THIN} />

      {/* Swept-back comfort handlebar */}
      <path d="M 190 76 L 186 62 L 172 64" fill="none" stroke="#64748b" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="168" y1="64" x2="176" y2="64" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />

      {/* Chainring, chain & pedal */}
      <line x1="96" y1="132" x2="144" y2="132" stroke="#475569" strokeWidth="1.8" />
      <circle cx="144" cy="132" r="9" fill="#e2e8f0" {...ST_THIN} />
      <line x1="144" y1="132" x2="150" y2="146" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="145" y1="146" x2="155" y2="146" stroke="#1e293b" strokeWidth="3.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'bicycle lane': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Perspective city roadway */}
      <rect x="0" y="48" width="304" height="144" fill="#475569" />
      {/* Left grey car lane dashed stripe */}
      <line x1="68" y1="54" x2="22" y2="188" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="12 10" />

      {/* Dedicated green-painted bicycle lane on right */}
      <polygon points="154,48 256,48 296,192 106,192" fill="#16a34a" />
      {/* Solid white buffer line */}
      <line x1="154" y1="48" x2="106" y2="192" stroke="#ffffff" strokeWidth="5" />
      <line x1="256" y1="48" x2="296" y2="192" stroke="#cbd5e1" strokeWidth="4" />

      {/* Painted white directional arrow + bicycle pavement stencil */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={198} y1={94} x2={198} y2={64} color="#ffffff" width={3.6} head={9} />
      </g>
      {/* White painted bike stencil on green lane */}
      <g transform="translate(198 142)">
        <circle cx="-22" cy="8" r="13" fill="none" stroke="#ffffff" strokeWidth="3.2" />
        <circle cx="22" cy="8" r="13" fill="none" stroke="#ffffff" strokeWidth="3.2" />
        <polygon points="-22,8 0,8 -8,-10" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
        <polyline points="-8,-10 14,-10 22,8" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
        <line x1="-12" y1="-14" x2="-4" y2="-14" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
        <polyline points="14,-10 12,-18 6,-18" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'bike rack': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sidewalk paving slab */}
      <polygon points="24,136 280,136 296,176 8,176" fill="#e2e8f0" {...ST_THIN} />

      {/*Parked bicycle slotted into the first loop (subtle background context) */}
      <g opacity="0.88">
        <SpokedWheel cx={96} cy={122} r={22} />
        <SpokedWheel cx={46} cy={122} r={22} />
        <polyline points="46,122 70,122 62,88 92,88 96,122" fill="none" stroke="#3b82f6" strokeWidth="3.4" strokeLinejoin="round" />
      </g>

      {/* Hero stainless-steel multi-loop Sheffield / wave bike rack */}
      <rect x="78" y="148" width="188" height="8" rx="3" fill="#64748b" {...ST} />
      {[96, 136, 176, 216, 250].map((lx) => (
        <path
          key={lx}
          d={`M ${lx - 10} 150 L ${lx - 10} 88 A 12 12 0 0 1 ${lx + 14} 88 L ${lx + 14} 150`}
          fill="none"
          stroke="#1e2f47"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      ))}
      {[96, 136, 176, 216, 250].map((lx) => (
        <path
          key={lx}
          d={`M ${lx - 10} 150 L ${lx - 10} 88 A 12 12 0 0 1 ${lx + 14} 88 L ${lx + 14} 150`}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ))}

      {/* Focal indicator arrow on the rack loops */}
      <DirectionArrow x1={196} y1={42} x2={196} y2={68} color="#ef4444" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'cycling': () => (
    <VocabSvgCanvas bg="#eaf4fc">
      <CampHills front="#68b083" back="#9dd3b0" yBase={142} />
      <rect x="0" y="150" width="304" height="42" fill="#64748b" />
      <line x1="28" y1="170" x2="84" y2="170" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="178" y1="170" x2="234" y2="170" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" className="vv-anim-slide-left" />

      {/* Breeze speed lines */}
      <line x1="34" y1="74" x2="74" y2="74" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="22" y1="96" x2="62" y2="96" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-slide-left" />

      {/* Spinning wheels + active cyclist */}
      <SpokedWheel cx={108} cy={136} r={26} spinClass="vv-anim-spin-fast" />
      <SpokedWheel cx={202} cy={136} r={26} spinClass="vv-anim-spin-fast" />

      <g fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="108,136 150,136 136,94" />
        <polygon points="136,94 188,92 192,102 150,136" />
        <line x1="186" y1="84" x2="202" y2="136" />
      </g>
      <path d="M 186 84 L 196 82" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />

      {/* Cyclist leaning into ride */}
      <g className="vv-box vv-anim-float">
        <line x1="138" y1="88" x2="152" y2="118" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
        <line x1="152" y1="118" x2="148" y2="138" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 134 88 L 166 64 L 174 74 L 144 96 Z" fill="#285bcc" {...ST_THIN} />
        <line x1="168" y1="68" x2="180" y2="75" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <line x1="168" y1="68" x2="180" y2="75" stroke="#285bcc" strokeWidth="5.2" strokeLinecap="round" />
        <line x1="180" y1="75" x2="192" y2="82" stroke="#1e2f47" strokeWidth="7.8" strokeLinecap="round" />
        <line x1="180" y1="75" x2="192" y2="82" stroke="#fbd3b4" strokeWidth="4.4" strokeLinecap="round" />
        <circle cx="192" cy="82" r="3.8" fill="#fbd3b4" {...ST_THIN} />
        <circle cx="174" cy="52" r="9.5" fill="#fbd3b4" {...ST_THIN} />
        {/* Aero helmet */}
        <path d="M 160 50 C 162 38 184 38 188 48 Z" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'cycling helmet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={74} ry={8} />

      {/* Y-shaped chin strap & snap buckle */}
      <path d="M 106 106 L 146 152 L 184 106" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="139" y="146" width="14" height="10" rx="2.5" fill="#1e293b" {...ST_THIN} />
      <rect x="143" y="149" width="6" height="4" rx="1" fill="#ef4444" />

      {/* EPS dark grey foam base liner */}
      <path d="M 64 102 C 74 112 226 112 242 98 L 236 108 C 216 118 82 118 68 108 Z" fill="#334155" {...ST} />

      {/* Streamlined aero cycling helmet shell with rear tail & front visor */}
      <path
        d="M 58 98 C 58 52 118 36 168 42 C 208 46 234 68 244 96 C 218 106 88 106 58 98 Z"
        fill="#ef4444"
        {...ST}
      />
      {/* Front sun peak */}
      <path d="M 224 84 L 254 92 L 240 99 Z" fill="#1e293b" {...ST_THIN} />

      {/* Aerodynamic airflow vent cutouts */}
      <path d="M 88 78 C 96 64 120 58 134 62 C 126 74 104 80 88 78 Z" fill="#1e293b" {...ST_THIN} />
      <path d="M 144 60 C 160 56 184 60 196 70 C 182 76 158 72 144 60 Z" fill="#1e293b" {...ST_THIN} />
      <path d="M 106 90 C 124 84 156 84 176 90 C 156 96 126 96 106 90 Z" fill="#1e293b" {...ST_THIN} />
      <path d="M 96 54 Q 140 44 184 52" stroke="#fca5a5" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'cycling trails': () => (
    <VocabSvgCanvas bg="#edf7f0">
      <CampHills front="#5ea376" back="#92c6a4" yBase={82} />
      <rect x="0" y="92" width="304" height="100" fill="#71b686" />

      {/* Forking woodland dirt cycling trails with banked berm */}
      <path
        d="M 136 82 C 126 104 168 118 134 148 C 110 170 74 178 68 192 L 154 192 C 162 172 204 156 196 126 C 190 104 156 96 154 82 Z"
        fill="#d9c098"
        stroke="#ab9068"
        strokeWidth="2"
      />
      {/* Secondary trail branch */}
      <path d="M 178 118 C 216 124 248 142 276 168 L 244 178 C 224 156 198 140 174 134 Z" fill="#d9c098" />
      {/* Knobby bike tire track dashes along trail */}
      <path
        d="M 146 88 C 142 108 176 124 148 154 C 132 172 118 182 112 190"
        fill="none"
        stroke="#85532c"
        strokeWidth="2.4"
        strokeDasharray="3 4"
      />

      <PineTree x={44} y={132} scale={0.82} />
      <PineTree x={264} y={122} scale={0.78} />

      {/* Green circular bike-trail marker sign on wooden post */}
      <rect x="218" y="88" width="6" height="44" rx="2" fill="#78350f" {...ST_THIN} />
      <circle cx="221" cy="80" r="16" fill="#15803d" stroke="#ffffff" strokeWidth="2.2" />
      <circle cx="214" cy="84" r="4.5" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      <circle cx="228" cy="84" r="4.5" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      <polyline points="214,84 221,84 219,76 226,76 228,84" fill="none" stroke="#ffffff" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'get off a bike': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="158" width="304" height="34" fill="#e2e8f0" />
      <GroundShadow cx={142} cy={164} rx={98} ry={7} />

      {/* Stationary teal bike on left */}
      <SpokedWheel cx={74} cy={136} r={24} />
      <SpokedWheel cx={158} cy={136} r={24} />
      <g fill="none" stroke="#0d9488" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="74,136 112,136 100,98" />
        <polygon points="100,98 144,96 148,106 112,136" />
        <line x1="142" y1="88" x2="158" y2="136" />
      </g>
      <ellipse cx="98" cy="92" rx="10" ry="3.5" fill="#1e293b" />
      <polyline points="142,88 140,78 130,80" fill="none" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />

      {/* Rider stepping OFF away from bike onto pavement */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="208" cy="64" r="10" fill="#fbd3b4" {...ST_THIN} />
        <path d="M 198 76 L 218 76 L 216 114 L 198 114 Z" fill="#f97316" {...ST_THIN} />
        {/* Hand releasing handlebar + legs stepping onto ground */}
        <line x1="198" y1="82" x2="183" y2="84" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <line x1="198" y1="82" x2="183" y2="84" stroke="#f97316" strokeWidth="5.2" strokeLinecap="round" />
        <line x1="183" y1="84" x2="168" y2="86" stroke="#1e2f47" strokeWidth="7.8" strokeLinecap="round" />
        <line x1="183" y1="84" x2="168" y2="86" stroke="#fbd3b4" strokeWidth="4.4" strokeLinecap="round" />
        <circle cx="167" cy="86" r="3.8" fill="#fbd3b4" {...ST_THIN} />
        <line x1="202" y1="114" x2="188" y2="148" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
        <line x1="212" y1="114" x2="226" y2="156" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
        <rect x="222" y="154" width="14" height="6" rx="2.5" fill="#334155" />
      </g>

      {/* Bold curved dismount arrow arching OFF saddle down to ground */}
      <path d="M 104 82 Q 168 36 238 118" fill="none" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="6 4" />
      <DirectionArrow x1={226} y1={104} x2={240} y2={122} color="#ef4444" width={3.4} head={9} />
    </VocabSvgCanvas>
  ),

  'get on a bike': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="158" width="304" height="34" fill="#e2e8f0" />
      <GroundShadow cx={166} cy={164} rx={96} ry={7} />

      {/* Blue bicycle ready on right */}
      <SpokedWheel cx={136} cy={136} r={24} />
      <SpokedWheel cx={222} cy={136} r={24} />
      <g fill="none" stroke="#285bcc" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="136,136 174,136 162,98" />
        <polygon points="162,98 206,96 210,106 174,136" />
        <line x1="204" y1="88" x2="222" y2="136" />
      </g>
      <ellipse cx="160" cy="92" rx="10" ry="3.5" fill="#1e293b" />
      <polyline points="204,88 202,78 192,80" fill="none" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />

      {/* Rider swinging leg UP and ONTO the saddle */}
      <g className="vv-box vv-anim-slide-up">
        <circle cx="128" cy="64" r="10" fill="#fbd3b4" {...ST_THIN} />
        <path d="M 116 76 L 136 76 L 130 112 L 112 112 Z" fill="#16a34a" {...ST_THIN} />
        <path d="M 134 81 L 158 84" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <path d="M 134 81 L 158 84" stroke="#16a34a" strokeWidth="5.2" strokeLinecap="round" />
        <path d="M 158 84 L 189 80" stroke="#1e2f47" strokeWidth="7.8" strokeLinecap="round" />
        <path d="M 158 84 L 189 80" stroke="#fbd3b4" strokeWidth="4.4" strokeLinecap="round" />
        <circle cx="190" cy="80" r="3.8" fill="#fbd3b4" {...ST_THIN} />
        {/* Standing push-off leg + swinging leg arching over saddle */}
        <line x1="116" y1="112" x2="100" y2="156" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
        <line x1="126" y1="108" x2="158" y2="86" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
      </g>

      {/* Bold curved mounting arrow from ground UP onto saddle */}
      <path d="M 64 134 Q 112 14 166 72" fill="none" stroke="#16a34a" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="6 4" />
      <DirectionArrow x1={150} y1={59} x2={168} y2={74} color="#16a34a" width={3.4} head={9} />
    </VocabSvgCanvas>
  ),

  'helmet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={68} ry={8} />

      {/* Classic solid dome protective safety/crash helmet with flip visor */}
      <path d="M 118 128 L 146 156 L 176 130" fill="none" stroke="#334155" strokeWidth="3.6" strokeLinejoin="round" />
      <rect x="140" y="150" width="14" height="9" rx="2" fill="#1e293b" />

      {/* Solid high-impact yellow/amber dome shell */}
      <path
        d="M 82 114 C 78 62 110 36 154 36 C 198 36 226 64 222 112 L 188 128 L 154 128 C 122 128 96 124 82 114 Z"
        fill="#fbbf24"
        {...ST}
      />
      {/* Racing stripe & padded neck trim */}
      <path d="M 94 74 C 122 66 162 66 216 74" fill="none" stroke="#285bcc" strokeWidth="7" strokeLinecap="round" />
      <path d="M 82 114 C 98 124 124 128 156 128 L 188 128 L 184 136 L 88 124 Z" fill="#1e293b" {...ST_THIN} />

      {/* Clear hinged protective face shield visor */}
      <path
        d="M 176 76 L 226 78 C 232 94 228 112 214 118 L 176 112 Z"
        fill="#bae6fd"
        opacity="0.82"
        {...ST}
      />
      <circle cx="176" cy="92" r="7" fill="#475569" {...ST_THIN} />
      <path d="M 112 52 Q 142 42 172 48" stroke="#fef9c3" strokeWidth="3" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'mountain bike': () => (
    <VocabSvgCanvas bg="#f5f7f2">
      {/* Rugged sloped dirt & rock terrain */}
      <polygon points="0,164 118,144 216,154 304,132 304,192 0,192" fill="#a88b67" />
      <polygon points="0,164 118,144 216,154 304,132 304,142 216,162 118,152 0,172" fill="#65a30d" />

      {/* Thick knobby MTB tires + disc brake rotors */}
      <SpokedWheel cx={96} cy={126} r={29} tireWidth={6} knobby />
      <SpokedWheel cx={210} cy={118} r={29} tireWidth={6} knobby />
      <circle cx="96" cy="126" r="10" fill="none" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="210" cy="118" r="10" fill="none" stroke="#94a3b8" strokeWidth="2" />

      {/* Full-suspension trail geometry + telescopic front suspension fork */}
      <line x1="194" y1="70" x2="202" y2="94" stroke="#f59e0b" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="202" y1="94" x2="210" y2="118" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />

      <g fill="none" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="96,126 144,128 130,86 96,126" />
        <polygon points="130,86 194,76 198,88 144,128" />
      </g>
      {/* Rear coil shock absorber */}
      <line x1="136" y1="94" x2="158" y2="92" stroke="#1e293b" strokeWidth="5" strokeDasharray="2 2" />

      {/* Dropper seatpost, aggressive saddle, flat MTB bar */}
      <line x1="130" y1="86" x2="126" y2="72" stroke="#1e293b" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M 114 70 L 140 70 L 136 75 L 116 74 Z" fill="#1e293b" />
      <line x1="186" y1="66" x2="202" y2="66" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="144" cy="128" r="8" fill="#334155" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'racing bike': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Smooth dark asphalt race track */}
      <rect x="0" y="156" width="304" height="36" fill="#334155" />
      <line x1="0" y1="162" x2="304" y2="162" stroke="#ffffff" strokeWidth="2.5" />

      {/* Thin slick tires on deep-section carbon aero rims */}
      <circle cx="96" cy="128" r="26" fill="none" stroke="#1e293b" strokeWidth="5" />
      <circle cx="210" cy="128" r="26" fill="none" stroke="#1e293b" strokeWidth="5" />
      <SpokedWheel cx={96} cy={128} r={29} tireWidth={3} rimColor="#38bdf8" />
      <SpokedWheel cx={210} cy={128} r={29} tireWidth={3} rimColor="#38bdf8" />

      {/* Horizontal aero carbon racing frame */}
      <g fill="none" stroke="#0284c7" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="96,128 144,128 130,78" />
        <polygon points="130,78 194,78 197,88 144,128" />
        <line x1="194" y1="76" x2="210" y2="128" />
      </g>

      {/* High aero seatpost + razor saddle */}
      <line x1="130" y1="78" x2="125" y2="60" stroke="#1e293b" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M 112 58 L 140 59 L 136 62 L 114 62 Z" fill="#ef4444" {...ST_THIN} />

      {/* Signature curved drop handlebars */}
      <path
        d="M 193 74 L 208 74 C 220 74 220 92 206 92 L 200 92"
        fill="none"
        stroke="#1e293b"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <circle cx="144" cy="128" r="9.5" fill="#1e293b" stroke="#cbd5e1" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'tandem': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={118} ry={8} />

      <SpokedWheel cx={70} cy={132} r={26} />
      <SpokedWheel cx={234} cy={132} r={26} />

      {/* Elongated two-rider tandem frame */}
      <g fill="none" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        {/* Rear stoker bay + front captain bay */}
        <polygon points="70,132 116,132 104,86" />
        <polygon points="104,86 162,86 172,132 116,132" />
        <line x1="104" y1="86" x2="172" y2="132" />
        <polygon points="162,86 216,84 220,94 172,132" />
        <line x1="214" y1="78" x2="234" y2="132" />
      </g>

      {/* Synchronized timing chain between two cranksets */}
      <line x1="70" y1="132" x2="172" y2="132" stroke="#475569" strokeWidth="2" />
      <circle cx="116" cy="132" r="8" fill="#e2e8f0" {...ST_THIN} />
      <circle cx="172" cy="132" r="8" fill="#e2e8f0" {...ST_THIN} />

      {/* TWO saddles (stoker + captain) */}
      <line x1="104" y1="86" x2="100" y2="72" stroke="#475569" strokeWidth="3.2" />
      <ellipse cx="99" cy="70" rx="12" ry="3.8" fill="#1e293b" />
      <line x1="162" y1="86" x2="158" y2="72" stroke="#475569" strokeWidth="3.2" />
      <ellipse cx="157" cy="70" rx="12" ry="3.8" fill="#1e293b" />

      {/* TWO handlebars (rear stoker bar + front steering bar) */}
      <path d="M 159 78 L 144 74 L 138 76" fill="none" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 214 78 L 210 66 L 198 68" fill="none" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'unicycle': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={42} ry={7} />

      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 132px' }}>
        <SpokedWheel cx={152} cy={132} r={32} spokes={10} />

        {/* Vertical fork & seatpost */}
        <path d="M 145 132 L 145 94 Q 152 88 159 94 L 159 132" fill="none" stroke="#7c3aed" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="152" y1="91" x2="152" y2="60" stroke="#64748b" strokeWidth="4.2" strokeLinecap="round" />
        <rect x="147" y="76" width="10" height="5" rx="1.5" fill="#1e293b" />

        {/* Curved banana-style unicycle saddle with yellow bumpers */}
        <path
          d="M 126 54 C 138 62 166 62 178 52 C 180 58 168 68 152 68 C 136 68 124 60 126 54 Z"
          fill="#1e293b"
          {...ST}
        />
        <circle cx="127" cy="56" r="4" fill="#fbbf24" {...ST_THIN} />
        <circle cx="177" cy="54" r="4" fill="#fbbf24" {...ST_THIN} />

        {/* Direct-drive axle cranks & pedals */}
        <line x1="152" y1="132" x2="134" y2="118" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="127" y1="118" x2="141" y2="118" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        <line x1="152" y1="132" x2="170" y2="146" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="163" y1="146" x2="177" y2="146" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 4: Bicycle parts and repairs (14 terms)
     ======================================================================== */

  'basket': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Subtle handlebar & head-tube context behind */}
      <line x1="92" y1="54" x2="212" y2="54" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
      <rect x="76" y="50" width="22" height="8" rx="4" fill="#1e293b" />
      <rect x="206" y="50" width="22" height="8" rx="4" fill="#1e293b" />
      <line x1="152" y1="54" x2="152" y2="176" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" opacity="0.45" />

      {/* Leather handlebar buckle straps */}
      <rect x="118" y="48" width="10" height="28" rx="3" fill="#78350f" {...ST_THIN} />
      <rect x="176" y="48" width="10" height="28" rx="3" fill="#78350f" {...ST_THIN} />

      {/* Hero woven wicker bicycle basket */}
      <GroundShadow cx={152} cy={166} rx={62} ry={8} />
      <polygon points="88,72 216,72 200,154 104,154" fill="#f59e0b" {...ST} />
      {/* Rolled woven top rim */}
      <rect x="82" y="66" width="140" height="12" rx="6" fill="#d97706" {...ST} />

      {/* Woven horizontal & vertical wicker texture */}
      {[92, 110, 128, 144].map((wy) => (
        <line key={wy} x1={92 + (wy - 72) * 0.18} y1={wy} x2={212 - (wy - 72) * 0.18} y2={wy} stroke="#92400e" strokeWidth="1.8" />
      ))}
      {[112, 132, 152, 172, 192].map((wx) => (
        <line key={wx} x1={wx} y1="78" x2={152 + (wx - 152) * 0.8} y2="154" stroke="#b45309" strokeWidth="1.8" />
      ))}
    </VocabSvgCanvas>
  ),

  'brakes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wheel cross-section & alloy rim */}
      <rect x="134" y="88" width="36" height="84" rx="16" fill="#1e293b" {...ST} />
      <rect x="138" y="114" width="28" height="32" fill="#cbd5e1" {...ST} />
      <line x1="152" y1="146" x2="152" y2="188" stroke="#94a3b8" strokeWidth="2.5" />

      {/* Brake cable descending from top */}
      <line x1="152" y1="16" x2="152" y2="58" stroke="#334155" strokeWidth="3" />

      {/* Dual-pivot caliper brake arms clamping inward */}
      <path d="M 152 56 C 114 62 104 96 122 126" fill="none" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
      <path d="M 152 56 C 190 62 200 96 182 126" fill="none" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
      <circle cx="152" cy="56" r="6" fill="#e2e8f0" {...ST} />

      {/* High-friction rubber brake pads pinching rim */}
      <rect x="122" y="116" width="14" height="24" rx="3" fill="#ef4444" {...ST} />
      <rect x="168" y="116" width="14" height="24" rx="3" fill="#ef4444" {...ST} />

      {/* Inward clamping force arrows */}
      <DirectionArrow x1={82} y1={128} x2={114} y2={128} color="#ef4444" width={3.2} head={8} />
      <DirectionArrow x1={222} y1={128} x2={190} y2={128} color="#ef4444" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'chain': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={98} ry={8} />

      {/* Rear sprocket & front chainring (subtle pale blue-slate so chain stands out) */}
      <circle cx="76" cy="102" r="24" fill="#dbeafe" stroke="#64748b" strokeWidth="2.2" />
      <circle cx="76" cy="102" r="8" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" />
      <circle cx="218" cy="102" r="40" fill="#dbeafe" stroke="#64748b" strokeWidth="2.2" />
      <circle cx="218" cy="102" r="16" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" />

      {/* Highlighted articulated roller chain loop */}
      <path
        d="M 76 76 L 218 60 A 42 42 0 0 1 218 144 L 76 128 A 26 26 0 0 1 76 76 Z"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <path
        d="M 76 76 L 218 60 A 42 42 0 0 1 218 144 L 76 128 A 26 26 0 0 1 76 76 Z"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="5"
        strokeDasharray="8 5"
      />
      {/* Individual chain link pins along top & bottom runs */}
      {[96, 118, 140, 162, 184, 204].map((lx, i) => (
        <g key={lx}>
          <circle cx={lx} cy={74 - i * 2.2} r="2.6" fill="#f8fafc" stroke="#1e2f47" strokeWidth="1.3" />
          <circle cx={lx} cy={130 + i * 2.2} r="2.6" fill="#f8fafc" stroke="#1e2f47" strokeWidth="1.3" />
        </g>
      ))}

      <DirectionArrow x1={146} y1={34} x2={146} y2={58} color="#ef4444" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'cycle pump': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={108} cy={168} rx={48} ry={7} />

      {/* Partial bicycle wheel on right being inflated */}
      <SpokedWheel cx={246} cy={122} r={42} tireWidth={6} />
      <rect x="204" y="120" width="10" height="5" rx="1.5" fill="#f59e0b" {...ST_THIN} />

      {/* Flexible rubber air hose connecting pump base to tire valve */}
      <path
        d="M 118 154 C 158 154 156 122 204 122"
        fill="none"
        stroke="#1e293b"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Vertical track pump barrel, footbase & pressure gauge */}
      <rect x="76" y="158" width="64" height="10" rx="4" fill="#1e293b" {...ST} />
      <rect x="100" y="72" width="16" height="88" rx="4" fill="#ef4444" {...ST} />
      <circle cx="124" cy="144" r="10" fill="#ffffff" {...ST_THIN} />
      <line x1="124" y1="144" x2="129" y2="139" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />

      {/* Animated plunging T-handle */}
      <g className="vv-box vv-anim-slide-down">
        <line x1="108" y1="38" x2="108" y2="74" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        <rect x="80" y="30" width="56" height="11" rx="5.5" fill="#1e293b" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'fix a puncture': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={96} ry={9} />

      {/* Dark rubber inner tube arch */}
      <path
        d="M 42 152 A 110 74 0 0 1 262 152"
        fill="none"
        stroke="#334155"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M 42 152 A 110 74 0 0 1 262 152"
        fill="none"
        stroke="#475569"
        strokeWidth="18"
        strokeLinecap="round"
      />

      {/* Tiny puncture hole & escaping air puffs */}
      <circle cx="152" cy="80" r="3.5" fill="#0f172a" />
      <path d="M 148 70 Q 144 60 150 54" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" fill="none" className="vv-anim-steam" />

      {/* Vulcanizing orange-rimmed rubber patch descending to seal puncture */}
      <g className="vv-box vv-anim-slide-down">
        <rect x="132" y="34" width="40" height="26" rx="7" fill="#f97316" {...ST} />
        <rect x="137" y="39" width="30" height="16" rx="4" fill="#1e293b" />
      </g>

      {/* Small glue tube & tire lever below */}
      <polygon points="96,154 134,148 134,164 96,160" fill="#fbbf24" {...ST_THIN} />
      <rect x="88" y="153" width="8" height="8" rx="2" fill="#ef4444" {...ST_THIN} />
      <rect x="172" y="150" width="52" height="9" rx="4.5" fill="#3b82f6" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'frame': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Ghosted dashed circles showing missing wheels/saddle/bars for clear context */}
      <circle cx="88" cy="132" r="30" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="216" cy="132" r="30" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 4" />
      <ellipse cx="122" cy="58" rx="14" ry="4" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 3" />

      {/* Hero isolated welded tubular bicycle frame */}
      <GroundShadow cx={152} cy={166} rx={76} ry={7} />
      <g fill="none" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="88,132 146,132 128,74" />
        <polygon points="128,74 198,72 204,90 146,132" />
        <line x1="196" y1="66" x2="205" y2="94" />
      </g>
      <g fill="none" stroke="#2563eb" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="88,132 146,132 128,74" />
        <polygon points="128,74 198,72 204,90 146,132" />
        <line x1="196" y1="66" x2="205" y2="94" />
      </g>

      {/* Bottom bracket shell & rear dropout eyelets */}
      <circle cx="146" cy="132" r="8" fill="#ffffff" {...ST} />
      <circle cx="88" cy="132" r="5" fill="#ffffff" {...ST} />
    </VocabSvgCanvas>
  ),

  'gear': () => {
    const makeCog = (cx, cy, rOuter, rInner, teeth) => {
      const pts = []
      for (let i = 0; i < teeth * 2; i++) {
        const a = (i * Math.PI) / teeth
        const rad = i % 2 === 0 ? rOuter : rInner
        pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`)
      }
      return pts.join(' ')
    }
    return (
      <VocabSvgCanvas bg="#f4f8fd">
        <GroundShadow cx={152} cy={168} rx={78} ry={8} />

        {/* Large spinning primary bicycle cassette gear */}
        <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '126px 96px' }}>
          <polygon points={makeCog(126, 96, 52, 43, 16)} fill="#94a3b8" {...ST} />
          <circle cx="126" cy="96" r="32" fill="#cbd5e1" {...ST_THIN} />
          {[0, 72, 144, 216, 288].map((deg) => (
            <circle
              key={deg}
              cx={126 + Math.cos((deg * Math.PI) / 180) * 20}
              cy={96 + Math.sin((deg * Math.PI) / 180) * 20}
              r="5.5"
              fill="#f4f8fd"
              {...ST_THIN}
            />
          ))}
          <circle cx="126" cy="96" r="9" fill="#1e293b" />
        </g>

        {/* Meshing gold secondary sprocket rotating counter-clockwise */}
        <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '204px 110px' }}>
          <polygon points={makeCog(204, 110, 32, 25, 11)} fill="#fbbf24" {...ST} />
          <circle cx="204" cy="110" r="14" fill="#fef3c7" {...ST_THIN} />
          <circle cx="204" cy="110" r="5.5" fill="#1e293b" />
        </g>
      </VocabSvgCanvas>
    )
  },

  'handlebar': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Subtle front tire & fork crown below */}
      <rect x="140" y="138" width="24" height="48" rx="10" fill="#cbd5e1" />
      <path d="M 128 156 Q 152 126 176 156" fill="none" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />

      {/* Central stem riser & clamp */}
      <rect x="144" y="76" width="16" height="58" rx="4" fill="#475569" {...ST} />
      <rect x="138" y="68" width="28" height="16" rx="5" fill="#1e293b" {...ST} />

      {/* Symmetrical swept alloy handlebar */}
      <path
        d="M 42 82 L 96 82 C 114 82 122 76 138 76 L 166 76 C 182 76 190 82 208 82 L 262 82"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 42 82 L 96 82 C 114 82 122 76 138 76 L 166 76 C 182 76 190 82 208 82 L 262 82"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="5.5"
        strokeLinecap="round"
      />

      {/* Ergonomic textured grips, brake levers & brass bell */}
      <rect x="34" y="75" width="48" height="14" rx="6" fill="#285bcc" {...ST} />
      <rect x="222" y="75" width="48" height="14" rx="6" fill="#285bcc" {...ST} />
      <path d="M 86 86 L 52 104" stroke="#334155" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M 218 86 L 252 104" stroke="#334155" strokeWidth="4.2" strokeLinecap="round" />
      {/* Brass thumb bell */}
      <path d="M 192 72 A 10 9 0 0 1 212 72 Z" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'lock': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Steel bike-rack post & blue frame tube being secured together */}
      <rect x="92" y="20" width="20" height="152" rx="4" fill="#94a3b8" {...ST_THIN} />
      <line x1="48" y1="146" x2="246" y2="52" stroke="#3b82f6" strokeWidth="14" strokeLinecap="round" opacity="0.75" />

      {/* Heavy-duty hardened-steel U-lock shackle */}
      <path
        d="M 116 122 L 116 66 A 38 38 0 0 1 192 66 L 192 122"
        fill="none"
        stroke="#1e293b"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M 116 122 L 116 66 A 38 38 0 0 1 192 66 L 192 122"
        fill="none"
        stroke="#475569"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Bright yellow crossbar lock cylinder */}
      <rect x="98" y="116" width="112" height="26" rx="10" fill="#fbbf24" {...ST} />
      <rect x="180" y="116" width="22" height="26" rx="6" fill="#1e293b" {...ST} />

      {/* Keyhole & dangling silver key on ring */}
      <circle cx="148" cy="129" r="5" fill="#1e293b" />
      <circle cx="148" cy="148" r="8" fill="none" stroke="#64748b" strokeWidth="2.4" />
      <path d="M 148 154 L 156 170 L 161 168 M 154 165 L 158 163" fill="none" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'pedal': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={162} cy={166} rx={72} ry={8} />

      {/* Pedaling circular motion cue */}
      <path d="M 188 54 A 58 58 0 0 1 232 108" fill="none" stroke="#3b82f6" strokeWidth="2.8" strokeDasharray="5 4" strokeLinecap="round" />
      <DirectionArrow x1={229} y1={96} x2={232} y2={112} color="#3b82f6" width={3} head={8} />

      {/* Crankset ring & forged silver crank arm */}
      <circle cx="96" cy="78" r="32" fill="#e2e8f0" {...ST} />
      <circle cx="96" cy="78" r="20" fill="#f4f8fd" {...ST_THIN} />
      <path
        d="M 90 70 L 178 122 C 186 127 180 140 170 135 L 84 84 C 78 80 82 66 90 70 Z"
        fill="#cbd5e1"
        {...ST}
      />
      <circle cx="92" cy="77" r="5" fill="#1e293b" />

      {/* Wide flat platform bicycle pedal with amber reflector & grip pins */}
      <g transform="translate(174 128)">
        <rect x="-6" y="-8" width="58" height="20" rx="5" fill="#1e293b" {...ST} />
        <rect x="8" y="-3" width="32" height="10" rx="2" fill="#f59e0b" />
        {/* Anti-slip traction pins */}
        {[2, 14, 26, 38, 46].map((px) => (
          <g key={px}>
            <line x1={px} y1="-8" x2={px} y2="-12" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
            <line x1={px} y1="12" x2={px} y2="16" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'pothole': () => (
    <VocabSvgCanvas bg="#eef2f6">
      {/* Asphalt road surface */}
      <rect x="0" y="68" width="304" height="124" fill="#64748b" />
      <line x1="0" y1="84" x2="304" y2="84" stroke="#fde047" strokeWidth="3.5" strokeDasharray="18 14" />

      {/* Jagged sunken pothole crater in the asphalt */}
      <polygon
        points="74,132 98,116 138,112 178,118 212,130 202,152 166,162 118,160 82,148"
        fill="#334155"
        {...ST}
      />
      {/* Deep recessed pit & puddle */}
      <polygon
        points="86,138 106,126 142,124 176,128 198,138 188,152 158,158 116,156"
        fill="#0f172a"
      />
      <ellipse cx="144" cy="144" rx="34" ry="8" fill="#38bdf8" opacity="0.55" />

      {/* Loose broken asphalt chunks & radial surface cracks */}
      <path d="M 74 132 L 54 126 M 212 130 L 232 124 M 138 112 L 134 98" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
      <rect x="66" y="150" width="9" height="6" rx="2" fill="#475569" {...ST_THIN} />
      <rect x="210" y="144" width="10" height="7" rx="2" fill="#475569" {...ST_THIN} />

      {/* Approaching bike wheel jolting at pothole rim + impact jolt lines */}
      <g className="vv-box vv-anim-shiver">
        <SpokedWheel cx={64} cy={114} r={28} />
        {/* Frame & fork anchored continuously from left edge */}
        <path d="M -10 56 L 44 58 L 64 114 M -10 98 L 46 68" fill="none" stroke="#1e2f47" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M -10 56 L 44 58 L 64 114 M -10 98 L 46 68" fill="none" stroke="#285bcc" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="44,58 40,44 56,42" fill="none" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Impact shock ticks at rim contact */}
        <line x1="90" y1="106" x2="99" y2="96" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
        <line x1="98" y1="114" x2="109" y2="108" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      <polygon points="146,42 126,76 166,76" fill="#fbbf24" {...ST} />
      <line x1="146" y1="53" x2="146" y2="64" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <circle cx="146" cy="70" r="2" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'reflector': () => (
    <VocabSvgCanvas bg="#112038">
      {/* Seatpost clamp mounting bracket */}
      <line x1="88" y1="24" x2="72" y2="174" stroke="#475569" strokeWidth="12" strokeLinecap="round" />
      <rect x="74" y="88" width="44" height="16" rx="4" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.8" />

      {/* Incoming white headlight beam from right */}
      <polygon points="304,54 142,84 142,108 304,138" fill="#fef9c3" opacity="0.22" />

      {/* Bounced ruby/amber reflected rays */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '134px 96px' }}>
        <line x1="152" y1="76" x2="208" y2="48" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        <line x1="156" y1="96" x2="224" y2="96" stroke="#fbbf24" strokeWidth="3.4" strokeLinecap="round" />
        <line x1="152" y1="116" x2="208" y2="144" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={166} cy={72} r={6.5} fill="#fef08a" className="vv-anim-twinkle" />

      {/* Prismatic faceted bicycle safety reflector */}
      <rect x="114" y="56" width="32" height="80" rx="10" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="120" y="62" width="22" height="68" rx="6" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.5" />
      {/* Diamond prism grid lines */}
      {[74, 88, 102, 116].map((ry) => (
        <g key={ry}>
          <line x1="121" y1={ry} x2="141" y2={ry + 10} stroke="#fde047" strokeWidth="1.3" opacity="0.8" />
          <line x1="141" y1={ry} x2="121" y2={ry + 10} stroke="#fde047" strokeWidth="1.3" opacity="0.8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'saddle': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={72} ry={8} />

      {/* Alloy seatpost & saddle rail clamp */}
      <line x1="128" y1="176" x2="146" y2="108" stroke="#64748b" strokeWidth="12" strokeLinecap="round" />
      <path d="M 104 104 L 194 98" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
      <rect x="134" y="98" width="24" height="16" rx="4" fill="#1e293b" {...ST} />

      {/* Ergonomic contoured bicycle saddle */}
      <path
        d="M 64 84 C 62 62 96 54 124 66 C 154 78 196 80 236 84 C 244 85 244 96 234 97 C 194 100 152 104 112 106 C 80 108 66 98 64 84 Z"
        fill="#1e293b"
        {...ST}
      />
      {/* Top stitched panel & central relief groove */}
      <path
        d="M 76 74 C 94 64 118 68 144 78 C 174 86 208 86 228 88"
        fill="none"
        stroke="#475569"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse cx="132" cy="84" rx="22" ry="4" fill="#0f172a" stroke="#64748b" strokeWidth="1.3" />
      {/* Tan rear badge accent */}
      <path d="M 66 80 C 66 68 82 62 94 62 L 90 98 C 74 98 66 90 66 80 Z" fill="#b47b4c" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'tire': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={68} ry={8} />

      {/* Hero thick vulcanized rubber bicycle tire (isolated casing, no spokes!) */}
      <circle cx="152" cy="96" r="56" fill="none" stroke="#1e293b" strokeWidth="22" />
      <circle cx="152" cy="96" r="67" fill="none" stroke="#0f172a" strokeWidth="2.4" />
      <circle cx="152" cy="96" r="45" fill="none" stroke="#475569" strokeWidth="2.6" />

      {/* Carved directional rubber tread blocks around the circumference */}
      {Array.from({ length: 20 }, (_, i) => {
        const a = (i * Math.PI * 2) / 20
        const rMid = 56
        const x = 152 + Math.cos(a) * rMid
        const y = 96 + Math.sin(a) * rMid
        const deg = (a * 180) / Math.PI + 90
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})`}>
            <polyline
              points="-6,3 0,-3 6,3"
              fill="none"
              stroke="#64748b"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )
      })}

      {/* Gumwall tan sidewall stripe */}
      <circle cx="152" cy="96" r="48.5" fill="none" stroke="#d97706" strokeWidth="2.2" opacity="0.85" />

      {/* Focal indicator arrow */}
      <DirectionArrow x1={242} y1={46} x2={208} y2={66} color="#ef4444" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
