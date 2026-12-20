import React from 'react'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 36: Industries and departments (52 terms)
   Geometric & animated vector illustrations (viewBox="0 0 304 192")
   ========================================================================== */

function GearWheel({
  cx,
  cy,
  rOuter = 22,
  rBase = 17,
  rHole = 7,
  teeth = 8,
  fill = '#64748b',
  stroke = '#1e2f47',
  holeFill = '#f4f8fd',
}) {
  const step = (Math.PI * 2) / teeth
  const pts = []
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step
    const a1 = a - step * 0.34
    const a2 = a - step * 0.2
    const a3 = a + step * 0.2
    const a4 = a + step * 0.34
    pts.push(
      `${(cx + Math.cos(a1) * rBase).toFixed(1)},${(cy + Math.sin(a1) * rBase).toFixed(1)}`,
      `${(cx + Math.cos(a2) * rOuter).toFixed(1)},${(cy + Math.sin(a2) * rOuter).toFixed(1)}`,
      `${(cx + Math.cos(a3) * rOuter).toFixed(1)},${(cy + Math.sin(a3) * rOuter).toFixed(1)}`,
      `${(cx + Math.cos(a4) * rBase).toFixed(1)},${(cy + Math.sin(a4) * rBase).toFixed(1)}`,
    )
  }
  return (
    <g>
      <polygon
        points={pts.join(' ')}
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy} r={rHole} fill={holeFill} stroke={stroke} strokeWidth="2.2" />
    </g>
  )
}

function PersonAvatar({ cx, cy, scale = 1, jacket = '#285bcc', hair = '#1e2f47', tie = '#ef4444' }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <path
        d="M -20 26 C -20 10 -11 4 0 4 C 11 4 20 10 20 26 Z"
        fill={jacket}
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <polygon points="-5,5 0,15 5,5" fill="#ffffff" />
      <polygon points="-2,8 0,21 2,8" fill={tie} />
      <circle cx="0" cy="-9" r="10.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d="M -10.5 -10 C -10.5 -18 -5 -21 1 -20 C 7 -20 10.5 -16 10.5 -10 C 7 -13 2 -14 -4 -13 C -7 -12 -9 -11 -10.5 -10 Z"
        fill={hair}
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Agriculture, resources, and energy (7 terms)
     ======================================================================== */
  'agriculture': (uid) => (
    <VocabSvgCanvas bg="#eaf6ff">
      <defs>
        <clipPath id={`${uid}-field`}>
          <rect x="0" y="88" width="304" height="104" />
        </clipPath>
      </defs>
      <SunWithRays cx={242} cy={48} r={19} rayLen={8} />
      <path d="M 0 92 Q 78 72 156 88 T 304 82 L 304 192 L 0 192 Z" fill="#86efac" />
      <g clipPath={`url(#${uid}-field)`}>
        <rect x="0" y="88" width="304" height="104" fill="#22c55e" />
        {[
          [-30, 192, 134, 88, 146, 88, 36, 192, '#16a34a'],
          [56, 192, 150, 88, 160, 88, 118, 192, '#15803d'],
          [140, 192, 164, 88, 174, 88, 202, 192, '#16a34a'],
          [222, 192, 178, 88, 190, 88, 292, 192, '#15803d'],
        ].map(([x1, y1, x2, y2, x3, y3, x4, y4, col], i) => (
          <polygon key={i} points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`} fill={col} />
        ))}
        <line x1="0" y1="88" x2="304" y2="88" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      {/* Golden wheat stalks on foreground left */}
      <g className="vv-box vv-anim-wave">
        <path d="M 64 178 Q 62 126 70 76" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
        <path d="M 64 148 Q 42 134 46 116 Q 60 124 65 144 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.8" />
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <ellipse cx={61 - k * 0.5} cy={112 - k * 10} rx="5.5" ry="3.4" transform={`rotate(-32 ${61} ${112 - k * 10})`} fill="#fbbf24" stroke="#92400e" strokeWidth="1.6" />
            <ellipse cx={73 + k * 0.5} cy={110 - k * 10} rx="5.5" ry="3.4" transform={`rotate(32 ${73} ${110 - k * 10})`} fill="#fbbf24" stroke="#92400e" strokeWidth="1.6" />
          </g>
        ))}
        <path d="M 92 182 Q 94 138 102 96" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <ellipse cx={93} cy={124 - k * 9} rx="5" ry="3" transform={`rotate(-28 93 ${124 - k * 9})`} fill="#fde047" stroke="#92400e" strokeWidth="1.5" />
            <ellipse cx={104} cy={122 - k * 9} rx="5" ry="3" transform={`rotate(28 104 ${122 - k * 9})`} fill="#fde047" stroke="#92400e" strokeWidth="1.5" />
          </g>
        ))}
      </g>
      {/* Irrigation standpipe & droplets on right */}
      <line x1="226" y1="162" x2="226" y2="116" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <rect x="219" y="110" width="14" height="8" rx="3" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 222 112 Q 196 92 178 118" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="4 4" strokeLinecap="round" />
      <path d="M 230 112 Q 256 92 272 118" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="4 4" strokeLinecap="round" />
      <circle cx="182" cy="122" r="3.4" fill="#0284c7" className="vv-anim-drip" />
      <circle cx="268" cy="122" r="3.4" fill="#0284c7" className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  'energy industry': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <SunWithRays cx={254} cy={42} r={17} rayLen={7} />
      <path d="M 0 152 Q 96 140 198 150 T 304 146 L 304 192 L 0 192 Z" fill="#bbf7d0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#16a34a" strokeWidth="2.2" />
      {/* Wind turbine on left */}
      <polygon points="73,152 77,68 81,68 85,152" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '79px 68px' }}>
        {[0, 120, 240].map((deg) => (
          <path
            key={deg}
            d="M 79 68 L 75 34 Q 79 22 83 34 Z"
            fill="#f8fafc"
            stroke="#1e2f47"
            strokeWidth="2"
            transform={`rotate(${deg} 79 68)`}
          />
        ))}
        <circle cx="79" cy="68" r="5.5" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
      </g>
      {/* Solar photovoltaic array in center */}
      <line x1="154" y1="138" x2="154" y2="156" stroke="#1e2f47" strokeWidth="3.2" />
      <line x1="200" y1="138" x2="200" y2="156" stroke="#1e2f47" strokeWidth="3.2" />
      <polygon points="134,140 150,104 222,104 208,140" fill="#1d4ed8" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="142" y1="122" x2="215" y2="122" stroke="#93c5fd" strokeWidth="1.5" />
      <line x1="168" y1="104" x2="156" y2="140" stroke="#93c5fd" strokeWidth="1.5" />
      <line x1="194" y1="104" x2="182" y2="140" stroke="#93c5fd" strokeWidth="1.5" />
      {/* High-voltage transmission tower on right */}
      <path d="M 244 152 L 254 88 L 262 88 L 272 152 M 242 104 L 274 104 M 246 122 L 270 122 M 249 122 L 267 104 M 267 122 L 249 104" stroke="#334155" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 104 Q 226 114 242 104" stroke="#475569" strokeWidth="1.6" fill="none" />
      {/* Lightning energy emblem */}
      <circle cx="158" cy="56" r="20" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" />
      <g className="vv-box vv-anim-twinkle">
        <polygon points="161,41 149,57 157,57 154,71 168,54 160,54" fill="#f59e0b" stroke="#b45309" strokeWidth="1.8" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'farming': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="138" width="304" height="54" fill="#86efac" />
      <path d="M 0 152 L 304 152 L 304 192 L 0 192 Z" fill="#92400e" opacity="0.28" />
      {/* Paddock fence */}
      {[20, 44, 68].map((fx) => (
        <line key={fx} x1={fx} y1="122" x2={fx} y2="142" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
      ))}
      <line x1="16" y1="128" x2="74" y2="128" stroke="#78350f" strokeWidth="2" />
      <line x1="16" y1="135" x2="74" y2="135" stroke="#78350f" strokeWidth="2" />
      {/* Grain silo */}
      <rect x="132" y="64" width="26" height="74" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 132 64 A 13 13 0 0 1 158 64 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="132" y1="84" x2="158" y2="84" stroke="#64748b" strokeWidth="1.6" />
      <line x1="132" y1="104" x2="158" y2="104" stroke="#64748b" strokeWidth="1.6" />
      {/* Classic red barn */}
      <polygon points="56,82 70,56 108,56 122,82 122,138 56,138" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polyline points="52,84 70,54 108,54 126,84" fill="none" stroke="#991b1b" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="74" y="102" width="30" height="36" fill="#fef2f2" stroke="#1e2f47" strokeWidth="2" />
      <line x1="74" y1="102" x2="104" y2="138" stroke="#dc2626" strokeWidth="2" />
      <line x1="104" y1="102" x2="74" y2="138" stroke="#dc2626" strokeWidth="2" />
      <rect x="81" y="72" width="16" height="14" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Green farm tractor */}
      <GroundShadow cx={218} cy={160} rx={52} ry={7} opacity={0.14} />
      <circle cx="240" cy="72" r="5" fill="#cbd5e1" className="vv-anim-steam" />
      <g className="vv-box vv-anim-wave">
        <rect x="174" y="84" width="38" height="32" rx="5" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="170" y="80" width="46" height="7" rx="3" fill="#15803d" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 174 114 L 254 114 Q 260 114 260 122 L 260 138 L 174 138 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="240" y1="114" x2="240" y2="92" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <circle cx="192" cy="140" r="20" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="192" cy="140" r="9.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="246" cy="146" r="13" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="246" cy="146" r="5.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'fishing industry': () => (
    <VocabSvgCanvas bg="#eaf4ff">
      {/* Deep sea water */}
      <rect x="0" y="106" width="304" height="86" fill="#0284c7" />
      <rect x="0" y="138" width="304" height="54" fill="#0369a1" />
      {/* Fishing trawler */}
      <g className="vv-box vv-anim-float">
        <rect x="64" y="60" width="46" height="28" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="60" y="56" width="54" height="6" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <rect x="72" y="67" width="13" height="10" rx="2" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="90" y="67" width="13" height="10" rx="2" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="84" y1="56" x2="84" y2="34" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
        {/* Crane boom extending over stern */}
        <line x1="112" y1="86" x2="226" y2="48" stroke="#475569" strokeWidth="3.4" strokeLinecap="round" />
        <line x1="84" y1="40" x2="226" y2="48" stroke="#64748b" strokeWidth="1.6" />
        <line x1="226" y1="48" x2="226" y2="108" stroke="#1e2f47" strokeWidth="2" strokeDasharray="4 3" />
        {/* Boat hull */}
        <polygon points="38,86 162,86 148,112 50,112" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="45" y1="96" x2="155" y2="96" stroke="#ffffff" strokeWidth="2.4" />
      </g>
      {/* Underwater trawl net with fish */}
      <path d="M 226 106 L 194 148 Q 226 174 258 148 Z" fill="#38bdf8" fillOpacity="0.32" stroke="#e0f2fe" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="210" y1="126" x2="242" y2="126" stroke="#bae6fd" strokeWidth="1.4" />
      <line x1="200" y1="142" x2="252" y2="142" stroke="#bae6fd" strokeWidth="1.4" />
      <line x1="226" y1="108" x2="226" y2="160" stroke="#bae6fd" strokeWidth="1.4" />
      {[
        [218, 136],
        [234, 148],
      ].map(([fx, fy], idx) => (
        <g key={idx}>
          <ellipse cx={fx} cy={fy} rx="10" ry="5.5" fill="#f8fafc" stroke="#1e2f47" strokeWidth="1.7" />
          <polygon points={`${fx + 9},${fy} ${fx + 15},${fy - 5} ${fx + 15},${fy + 5}`} fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.5" />
          <circle cx={fx - 5} cy={fy - 1} r="1.4" fill="#1e2f47" />
        </g>
      ))}
      {/* Ocean surface waves */}
      <path d="M 12 108 Q 34 101 56 108 T 100 108 T 144 108 T 188 108 T 232 108 T 292 108" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'mining industry': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Underground rock cavern & timber support beams */}
      <path d="M 18 176 L 18 52 Q 152 14 286 52 L 286 176 Z" fill="#334155" stroke="#0f172a" strokeWidth="3" />
      <rect x="34" y="48" width="12" height="120" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="258" y="48" width="12" height="120" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="28" y="38" width="248" height="13" rx="3" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Rail track */}
      <line x1="28" y1="168" x2="276" y2="168" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
      {/* Ore & gold crystals piled inside steel minecart */}
      <polygon points="112,110 128,86 146,96 164,80 184,96 196,110" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="136,108 150,84 166,108" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <StarFourPoint cx={164} cy={72} r={8} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={124} cy={78} r={6} fill="#7dd3fc" className="vv-anim-twinkle-2" />
      <polygon points="104,108 204,108 194,150 114,150" fill="#64748b" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="100" y="104" width="108" height="7" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="128" cy="158" r="10" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="180" cy="158" r="10" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Swinging pickaxe on left */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '76px 132px' }}>
        <line x1="76" y1="132" x2="62" y2="82" stroke="#d97706" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M 44 92 Q 62 72 84 82 Q 64 82 44 92 Z" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      </g>
      {/* Miner hard hat + headlamp beam on top right */}
      <polygon points="222,78 194,94 198,66" fill="#fef08a" opacity="0.35" />
      <path d="M 218 82 A 18 16 0 0 1 254 82 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="214" y="81" width="44" height="5" rx="2.5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="222" cy="74" r="4.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'petroleum engineering': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Underground sedimentary layers & crude oil reservoir */}
      <rect x="0" y="126" width="304" height="22" fill="#eab308" opacity="0.35" />
      <rect x="0" y="148" width="304" height="44" fill="#78350f" opacity="0.32" />
      <path d="M 28 172 Q 68 154 128 164 Q 162 170 154 184 L 28 184 Z" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
      <line x1="0" y1="126" x2="304" y2="126" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Drill pipe from surface to reservoir */}
      <line x1="60" y1="88" x2="60" y2="170" stroke="#1e2f47" strokeWidth="3.2" />
      {/* Pumpjack A-frame & rocking beam */}
      <polygon points="84,126 102,74 108,74 126,126" fill="none" stroke="#1e2f47" strokeWidth="3.2" strokeLinejoin="round" />
      <line x1="92" y1="104" x2="118" y2="104" stroke="#1e2f47" strokeWidth="2.4" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '105px 74px' }}>
        <line x1="64" y1="74" x2="144" y2="74" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
        <path d="M 60 60 Q 50 74 60 90 L 68 84 L 68 66 Z" fill="#1e2f47" />
        <rect x="134" y="66" width="16" height="18" rx="3" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <circle cx="105" cy="74" r="4.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      {/* Pipeline & refinery distillation column on right */}
      <path d="M 126 118 L 194 118" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <rect x="194" y="52" width="26" height="74" rx="8" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="194" y1="74" x2="220" y2="74" stroke="#64748b" strokeWidth="1.8" />
      <line x1="194" y1="96" x2="220" y2="96" stroke="#64748b" strokeWidth="1.8" />
      {/* Engineering gear + glossy black oil drop emblem */}
      <GearWheel cx={256} cy={72} rOuter={23} rBase={18} rHole={13} teeth={8} fill="#3b82f6" holeFill="#ffffff" />
      <path d="M 256 62 C 256 62 248 71 248 76 A 8 8 0 0 0 264 76 C 264 71 256 62 256 62 Z" fill="#0f172a" />
      <circle cx="253" cy="75" r="2" fill="#94a3b8" />
    </VocabSvgCanvas>
  ),

  'recycling industry': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      {/* Rotating 3-arrow recycling ring at top center */}
      <circle cx="152" cy="74" r="38" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 74px' }}>
        {[0, 120, 240].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 152 74)`}>
            <path d="M 138 52 A 24 24 0 0 1 170 56" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" fill="none" />
            <polygon points="174,62 163,58 172,49" fill="#16a34a" />
          </g>
        ))}
      </g>
      {/* Left scrap input conveyor */}
      <rect x="24" y="142" width="82" height="12" rx="6" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <rect x="38" y="122" width="14" height="20" rx="3" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="62,142 68,126 84,129 88,142" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      <DirectionArrow x1={74} y1={112} x2={102} y2={112} color="#16a34a" width={2.8} head={6} className="vv-anim-slide-right" />
      {/* Central sorting & baling hopper */}
      <polygon points="112,120 192,120 184,164 120,164" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="108" y="114" width="88" height="8" rx="4" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 152 150 Q 140 138 152 130 Q 164 138 152 150 Z" fill="#bbf7d0" />
      {/* Right clean recycled bales & fresh leaf */}
      <rect x="198" y="142" width="82" height="12" rx="6" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <rect x="210" y="120" width="24" height="22" rx="4" fill="#4ade80" stroke="#1e2f47" strokeWidth="2" />
      <rect x="240" y="120" width="24" height="22" rx="4" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
      <StarFourPoint cx={254} cy={104} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Technology, production, and construction (8 terms)
     ======================================================================== */
  'aerospace industry': (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      <defs>
        <linearGradient id={`${uid}-space`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#091126" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-space)`} />
      <StarFourPoint cx={44} cy={36} r={5.5} fill="#fde68a" className="vv-anim-twinkle" />
      <StarFourPoint cx={258} cy={42} r={6.5} fill="#fde68a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={220} cy={92} r={4.5} fill="#bae6fd" className="vv-anim-twinkle-3" />
      {/* Curved Earth horizon */}
      <path d="M -20 192 Q 152 134 324 192 Z" fill="#0284c7" stroke="#7dd3fc" strokeWidth="2.4" />
      <path d="M 32 162 Q 152 72 274 142" stroke="#60a5fa" strokeWidth="1.8" strokeDasharray="5 5" fill="none" opacity="0.65" />
      {/* Orbital satellite on upper left */}
      <g className="vv-box vv-anim-float">
        <rect x="44" y="76" width="22" height="12" rx="2" fill="#3b82f6" stroke="#93c5fd" strokeWidth="1.6" />
        <rect x="86" y="76" width="22" height="12" rx="2" fill="#3b82f6" stroke="#93c5fd" strokeWidth="1.6" />
        <rect x="68" y="72" width="16" height="20" rx="3" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.8" />
        <path d="M 76 92 L 76 100 M 70 100 Q 76 106 82 100" stroke="#e2e8f0" strokeWidth="1.8" fill="none" />
      </g>
      {/* Ascending launch rocket in center */}
      <g className="vv-box vv-anim-flame">
        <path d="M 140 132 Q 152 174 164 132 Z" fill="#f97316" />
        <path d="M 145 132 Q 152 158 159 132 Z" fill="#fde047" />
      </g>
      <polygon points="138,112 124,132 140,128" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="166,112 180,132 164,128" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 138 128 L 138 66 C 138 44 152 26 152 26 C 152 26 166 44 166 66 L 166 128 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 141 52 C 144 38 152 26 152 26 C 152 26 160 38 163 52 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="152" cy="76" r="8" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Supersonic delta aircraft silhouette on right */}
      <polygon points="216,126 266,112 246,132 236,128 228,136" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'chemical industry': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />
      {/* Subtle hexagonal molecular structure in upper-left */}
      <polygon points="56,34 72,43 72,61 56,70 40,61 40,43" fill="none" stroke="#94a3b8" strokeWidth="2" />
      <polygon points="72,43 88,34 104,43 104,61 88,70 72,61" fill="none" stroke="#94a3b8" strokeWidth="2" />
      {/* Distillation condenser bridge */}
      <path d="M 86 78 L 86 58 Q 86 48 96 48 L 146 48 Q 156 48 156 64" stroke="#64748b" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Left round-bottom boiling flask */}
      <rect x="80" y="76" width="12" height="22" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="86" cy="122" r="26" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 62 126 A 24 24 0 0 0 110 126 Z" fill="#06b6d4" />
      <line x1="64" y1="154" x2="108" y2="154" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      {/* Center Erlenmeyer flask with bubbling emerald reagent */}
      <circle cx="152" cy="58" r="4" fill="#34d399" className="vv-anim-steam" />
      <circle cx="162" cy="48" r="5" fill="#6ee7b7" className="vv-anim-steam-2" />
      <polygon points="148,68 164,68 164,92 192,154 120,154 148,92" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="134,124 178,124 189,151 123,151" fill="#10b981" />
      <circle cx="148" cy="138" r="3.5" fill="#a7f3d0" />
      <circle cx="164" cy="134" r="2.8" fill="#a7f3d0" />
      {/* Right industrial chemical drum */}
      <rect x="210" y="72" width="54" height="84" rx="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="210" y1="98" x2="264" y2="98" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="210" y1="130" x2="264" y2="130" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="237,103 248,114 237,125 226,114" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'construction': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* Steel column & brick wall being assembled mid-action */}
      <rect x="44" y="64" width="14" height="98" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      {[
        [62, 140], [100, 140], [138, 140],
        [62, 118], [114, 118],
        [62, 96],
      ].map(([bx, by], i) => (
        <rect key={i} x={bx} y={by} width="36" height="20" rx="2" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.2" />
      ))}
      {/* Crane cable lowering brick block directly into place */}
      <g className="vv-box vv-anim-slide-down">
        <line x1="142" y1="18" x2="142" y2="62" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 136 62 L 148 62 L 144 72 L 140 72 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <rect x="124" y="72" width="36" height="20" rx="2" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      {/* Rolled architectural blueprint & yellow hard hat on right */}
      <rect x="194" y="138" width="76" height="22" rx="11" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="260" cy="149" r="10" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 206 130 A 26 24 0 0 1 258 130 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="200" y="128" width="64" height="7" rx="3.5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      <rect x="228" y="104" width="8" height="16" rx="3" fill="#fde047" stroke="#1e2f47" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'construction industry': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <line x1="18" y1="162" x2="286" y2="162" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      {/* Rising steel-frame high-rise skyline */}
      <rect x="148" y="64" width="66" height="98" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.3" />
      {[84, 108, 132].map((ry) => (
        <line key={ry} x1="148" y1={ry} x2="214" y2={ry} stroke="#285bcc" strokeWidth="2" />
      ))}
      <line x1="170" y1="64" x2="170" y2="162" stroke="#285bcc" strokeWidth="2" />
      <line x1="192" y1="64" x2="192" y2="162" stroke="#285bcc" strokeWidth="2" />
      <rect x="224" y="92" width="44" height="70" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Tower crane */}
      <rect x="86" y="26" width="12" height="136" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="52" y="34" width="174" height="9" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="56" y="43" width="18" height="14" rx="2" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <rect x="98" y="43" width="16" height="15" rx="2" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '182px 43px' }}>
        <line x1="182" y1="43" x2="182" y2="56" stroke="#1e2f47" strokeWidth="2" />
        <rect x="166" y="55" width="32" height="7" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      {/* Tracked excavator at ground level */}
      <rect x="34" y="148" width="44" height="13" rx="6.5" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="38" y="128" width="32" height="20" rx="4" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="44" y="132" width="14" height="10" rx="2" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="1.6" />
      <polyline points="70,136 96,118 114,136" fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="110,134 124,134 118,146 108,144" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      {/* Safety cone */}
      <polygon points="248,162 255,142 262,162" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'electronics industry': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={114} ry={7} />
      {/* Printed circuit board */}
      <rect x="32" y="24" width="240" height="144" rx="14" fill="#065f46" stroke="#1e2f47" strokeWidth="2.6" />
      {[
        [46, 38], [258, 38], [46, 154], [258, 154],
      ].map(([hx, hy], idx) => (
        <circle key={idx} cx={hx} cy={hy} r="4.5" fill="#fde68a" stroke="#1e2f47" strokeWidth="1.6" />
      ))}
      {/* Copper/cyan circuit traces */}
      {[
        'M 116 74 L 78 74 L 62 58',
        'M 116 96 L 68 96',
        'M 116 118 L 82 118 L 66 134',
        'M 188 74 L 226 74 L 242 58',
        'M 188 96 L 238 96',
        'M 188 118 L 222 118 L 238 134',
        'M 136 60 L 136 40',
        'M 168 60 L 168 40',
        'M 136 132 L 136 152',
        'M 168 132 L 168 152',
      ].map((d, i) => (
        <path key={i} d={d} stroke="#34d399" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ))}
      {[
        [62, 58], [68, 96], [66, 134], [242, 58], [238, 96], [238, 134],
      ].map(([nx, ny], i) => (
        <circle key={i} cx={nx} cy={ny} r="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      <circle cx="68" cy="96" r="10" fill="#38bdf8" opacity="0.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="238" cy="96" r="10" fill="#38bdf8" opacity="0.4" className="vv-box vv-anim-pulse-ring" />
      {/* Central microprocessor IC chip & silver pins */}
      {[-20, -10, 0, 10, 20].map((off) => (
        <g key={off}>
          <rect x="108" y={93 + off} width="10" height="5" rx="1" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.3" />
          <rect x="186" y={93 + off} width="10" height="5" rx="1" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.3" />
          <rect x={149 + off} y="52" width="5" height="10" rx="1" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.3" />
          <rect x={149 + off} y="130" width="5" height="10" rx="1" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.3" />
        </g>
      ))}
      <rect x="116" y="60" width="72" height="72" rx="10" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="132" y="76" width="40" height="40" rx="6" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.8" />
      <circle cx="152" cy="96" r="8" fill="#fde047" className="vv-box vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'manufacturing industry': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sawtooth factory skylight silhouette */}
      <polygon points="20,48 76,22 76,48 132,22 132,48 188,22 188,48 284,48 284,168 20,168" fill="#e8eff8" />
      {/* Meshing factory gears on upper left */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '60px 68px' }}>
        <GearWheel cx={60} cy={68} rOuter={20} rBase={15} rHole={6} teeth={8} fill="#94a3b8" />
      </g>
      <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '94px 86px' }}>
        <GearWheel cx={94} cy={86} rOuter={15} rBase={11} rHole={4.5} teeth={7} fill="#60a5fa" />
      </g>
      {/* Articulated robotic assembly arm */}
      <rect x="148" y="24" width="28" height="12" rx="3" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '162px 36px' }}>
        <line x1="162" y1="36" x2="148" y2="72" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
        <line x1="148" y1="72" x2="158" y2="98" stroke="#fbbf24" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="148" cy="72" r="5.5" fill="#1e2f47" />
        <path d="M 150 98 L 146 108 M 166 98 L 170 108" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Conveyor belt & manufactured units */}
      {[56, 144, 232].map((bx, i) => (
        <g key={bx}>
          <rect x={bx} y="110" width="36" height="28" rx="4" fill={i === 0 ? '#cbd5e1' : '#3b82f6'} stroke="#1e2f47" strokeWidth="2.2" />
          {i >= 1 && <circle cx={bx + 18} cy="124" r="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />}
        </g>
      ))}
      <rect x="28" y="138" width="248" height="20" rx="10" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      {[52, 92, 132, 172, 212, 252].map((cx) => (
        <circle key={cx} cx={cx} cy="148" r="5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.6" />
      ))}
      <DirectionArrow x1={194} y1={96} x2={228} y2={96} color="#285bcc" width={3} head={7} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'pharmaceutical industry': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Molecular network lines in background */}
      <line x1="186" y1="44" x2="218" y2="34" stroke="#93c5fd" strokeWidth="2.4" />
      <line x1="218" y1="34" x2="246" y2="52" stroke="#93c5fd" strokeWidth="2.4" />
      <circle cx="186" cy="44" r="6" fill="#60a5fa" />
      <circle cx="218" cy="34" r="7" fill="#2563eb" />
      <circle cx="246" cy="52" r="6" fill="#60a5fa" />
      {/* Amber medicine bottle on left */}
      <rect x="64" y="46" width="38" height="14" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="54" y="60" width="58" height="96" rx="10" fill="#d97706" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="58" y="82" width="50" height="50" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 83 96 L 83 118 M 72 107 L 94 107" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
      {/* Silver foil blister pack in center */}
      <g transform="rotate(-8 164 116)">
        <rect x="130" y="72" width="68" height="88" rx="10" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />
        {[0, 1, 2].map((r) =>
          [0, 1].map((c) => (
            <ellipse
              key={`${r}-${c}`}
              cx={150 + c * 28}
              cy={92 + r * 24}
              rx="9"
              ry="6.5"
              fill={(r + c) % 2 === 0 ? '#38bdf8' : '#fb7185'}
              stroke="#1e2f47"
              strokeWidth="1.7"
            />
          )),
        )}
      </g>
      {/* Floating two-tone capsule on right */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(-34 236 112)">
          <rect x="206" y="98" width="60" height="28" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
          <path d="M 236 98 L 220 98 A 14 14 0 0 0 220 126 L 236 126 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1="216" y1="105" x2="252" y2="105" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
        </g>
      </g>
      <StarFourPoint cx={264} cy={78} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'technology': () => (
    <VocabSvgCanvas bg="#eef2ff">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />
      {/* Orbiting digital network ellipses */}
      <ellipse cx="152" cy="96" rx="112" ry="44" transform="rotate(-14 152 96)" stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" fill="none" />
      <ellipse cx="152" cy="96" rx="112" ry="44" transform="rotate(14 152 96)" stroke="#a5b4fc" strokeWidth="2" strokeDasharray="5 5" fill="none" />
      {/* Open modern laptop */}
      <rect x="94" y="50" width="116" height="78" rx="8" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="102" y="58" width="100" height="62" rx="4" fill="#0f172a" />
      <polygon points="78,128 226,128 238,142 66,142" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Glowing circuit hub inside screen */}
      <circle cx="152" cy="89" r="18" fill="#38bdf8" opacity="0.3" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="89" r="10" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
      {[
        [122, 72], [182, 72], [122, 106], [182, 106],
      ].map(([nx, ny], i) => (
        <g key={i}>
          <line x1="152" y1="89" x2={nx} y2={ny} stroke="#60a5fa" strokeWidth="2" />
          <circle cx={nx} cy={ny} r="4.5" fill="#fbbf24" />
        </g>
      ))}
      {/* Floating smart device & cloud node */}
      <g className="vv-box vv-anim-float">
        <rect x="38" y="66" width="28" height="46" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="43" y="73" width="18" height="28" rx="2" fill="#3b82f6" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="252" cy="68" r="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <GearWheel cx={252} cy={68} rOuter={11} rBase={8} rHole={3.5} teeth={6} fill="#7c3aed" holeFill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Services, communication, and trade (16 terms)
     ======================================================================== */
  'advertising industry': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={188} cy={170} rx={78} ry={7} />
      {/* Highway/rooftop spotlighted billboard */}
      <rect x="182" y="124" width="14" height="44" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="112" y="34" width="160" height="92" rx="8" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="120" y="42" width="144" height="76" rx="5" fill="#ffffff" />
      {/* Spotlights on top of billboard */}
      {[152, 228].map((lx) => (
        <g key={lx}>
          <line x1={lx} y1="34" x2={lx} y2="22" stroke="#1e2f47" strokeWidth="2.4" />
          <rect x={lx - 7} y="18" width="14" height="6" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      ))}
      {/* Vibrant visual poster inside billboard */}
      <circle cx="164" cy="80" r="24" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
      <StarFourPoint cx={164} cy={80} r={14} fill="#f59e0b" className="vv-anim-twinkle" />
      <rect x="200" y="58" width="48" height="10" rx="5" fill="#285bcc" />
      <rect x="200" y="74" width="36" height="8" rx="4" fill="#93c5fd" />
      <g className="vv-box vv-anim-heartbeat">
        <path d="M 224 108 C 210 98 212 86 219 86 C 222 86 224 89 224 91 C 224 89 226 86 229 86 C 236 86 238 98 224 108 Z" fill="#ef4444" />
      </g>
      {/* Megaphone projecting attention waves */}
      <circle cx="102" cy="96" r="18" fill="#fb7185" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '64px 108px' }}>
        <polygon points="42,102 92,78 92,126 42,112" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="34" y="100" width="10" height="14" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <rect x="50" y="112" width="9" height="20" rx="3" transform="rotate(14 50 112)" fill="#1e293b" />
      </g>
    </VocabSvgCanvas>
  ),

  'catering industry': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Linen-draped buffet banquet table */}
      <rect x="32" y="128" width="240" height="38" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 28 126 L 276 126 L 276 142 Q 254 150 232 142 Q 210 150 188 142 Q 166 150 144 142 Q 122 150 100 142 Q 78 150 56 142 Q 42 148 28 142 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Stacked banquet plates & crystal glasses on left */}
      {[118, 112, 106].map((py, idx) => (
        <ellipse key={idx} cx="68" cy={py} rx="22" ry="5" fill="#f8fafc" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      <path d="M 102 88 L 114 88 L 111 104 Q 108 110 105 104 Z" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="108" y1="108" x2="108" y2="124" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="102" y1="124" x2="114" y2="124" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Gourmet chafing platter & rising aroma steam */}
      <ellipse cx="196" cy="122" rx="56" ry="8" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <ellipse cx="196" cy="118" rx="38" ry="10" fill="#ea580c" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="184" cy="115" r="4" fill="#4ade80" />
      <circle cx="206" cy="116" r="4" fill="#fde047" />
      <path d="M 182 96 Q 178 84 184 74" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 208 96 Q 212 84 206 74" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />
      {/* Lifting silver cloche dome */}
      <g className="vv-box vv-anim-float">
        <circle cx="196" cy="40" r="6" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 142 90 A 54 46 0 0 1 250 90 Z" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 158 76 A 38 32 0 0 1 192 52" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'education': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Green classroom chalkboard */}
      <rect x="44" y="24" width="194" height="98" rx="8" fill="#14532d" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="38" y="118" width="206" height="8" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
      <polygon points="68,96 68,54 114,96" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinejoin="round" opacity="0.88" />
      <text x="166" y="78" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800">1 + 2 = 3</text>
      {/* Open hardcover textbook in foreground */}
      <path d="M 56 158 Q 92 150 124 158 Q 156 150 192 158 L 192 128 Q 156 120 124 128 Q 92 120 56 128 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="124" y1="128" x2="124" y2="158" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="72" y1="138" x2="110" y2="138" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="138" y1="138" x2="176" y2="138" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      {/* Shiny red apple */}
      <circle cx="222" cy="146" r="14" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 222 132 Q 224 124 230 126" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* Navy mortarboard graduation cap with swinging gold tassel */}
      <path d="M 214 64 L 214 78 Q 238 88 262 78 L 262 64 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="196,58 238,42 280,58 238,74" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '238px 58px' }}>
        <polyline points="238,58 268,66 268,88" fill="none" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="268" cy="90" r="4" fill="#fbbf24" />
      </g>
    </VocabSvgCanvas>
  ),

  'entertainment industry': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Spotlight cones & theater stage */}
      <polygon points="82,0 44,160 148,160" fill="#fef08a" opacity="0.14" />
      <polygon points="222,0 156,160 260,160" fill="#fef08a" opacity="0.14" />
      <rect x="0" y="156" width="304" height="36" fill="#92400e" />
      <line x1="0" y1="156" x2="304" y2="156" stroke="#fbbf24" strokeWidth="2.6" />
      {/* Red velvet stage curtains */}
      <path d="M 0 0 L 42 0 Q 34 78 24 156 L 0 156 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
      <path d="M 304 0 L 262 0 Q 270 78 280 156 L 304 156 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
      {/* Cinema clapperboard on left */}
      <rect x="64" y="92" width="76" height="56" rx="5" fill="#0f172a" stroke="#ffffff" strokeWidth="2.2" />
      <line x1="74" y1="112" x2="130" y2="112" stroke="#64748b" strokeWidth="2" />
      <line x1="74" y1="128" x2="118" y2="128" stroke="#64748b" strokeWidth="2" />
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '66px 92px' }}>
        <rect x="64" y="78" width="76" height="12" rx="3" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
        {[78, 98, 118].map((sx) => (
          <polygon key={sx} points={`${sx},78 ${sx + 10},78 ${sx + 4},90 ${sx - 6},90`} fill="#1e2f47" />
        ))}
      </g>
      {/* Spinning silver film reel on right */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '206px 114px' }}>
        <circle cx="206" cy="114" r="32" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
        {[0, 72, 144, 216, 288].map((deg) => {
          const rad = (deg * Math.PI) / 180
          return (
            <circle
              key={deg}
              cx={(206 + Math.cos(rad) * 17).toFixed(1)}
              cy={(114 + Math.sin(rad) * 17).toFixed(1)}
              r="6.5"
              fill="#1e1b4b"
            />
          )
        })}
        <circle cx="206" cy="114" r="5" fill="#1e2f47" />
      </g>
      <StarFourPoint cx={154} cy={46} r={13} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'fashion industry': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={172} rx={94} ry={7} />
      {/* Fanned color swatch palette on left */}
      {[
        [-22, '#38bdf8'],
        [-8, '#a855f7'],
        [6, '#fbbf24'],
      ].map(([rot, col], idx) => (
        <rect
          key={idx}
          x="52"
          y="78"
          width="24"
          height="58"
          rx="4"
          fill={col}
          stroke="#1e2f47"
          strokeWidth="2"
          transform={`rotate(${rot} 64 132)`}
        />
      ))}
      {/* Dressmaker mannequin bust & sculpted couture gown */}
      <line x1="152" y1="138" x2="152" y2="168" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <path d="M 134 168 L 152 158 L 170 168" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <rect x="147" y="28" width="10" height="12" rx="4" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 132 42 Q 152 36 172 42 L 166 76 L 188 144 Q 152 154 116 144 L 138 76 Z" fill="#f43f5e" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 138 76 Q 152 82 166 76" stroke="#fde047" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Yellow tailor tape measure draped over shoulder */}
      <path d="M 138 42 Q 144 68 138 96" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* Runway camera flashes & studio light on right */}
      <line x1="242" y1="94" x2="242" y2="164" stroke="#334155" strokeWidth="2.6" />
      <polygon points="222,74 252,62 252,102 222,90" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <StarFourPoint cx={206} cy={52} r={10} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={226} cy={36} r={7} fill="#f472b6" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={102} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'finance industry': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Financial district glass skyscrapers behind */}
      <rect x="134" y="24" width="46" height="138" rx="3" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Classical marble bank / stock exchange */}
      <rect x="36" y="150" width="114" height="12" rx="2" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="44" y="88" width="98" height="62" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />
      {[56, 78, 100, 122].map((cx) => (
        <rect key={cx} x={cx} y="88" width="8" height="62" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      <polygon points="36,88 93,52 150,88" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="93" cy="74" r="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
      <text x="93" y="78" textAnchor="middle" fill="#285bcc" fontSize="12" fontWeight="800">$</text>
      {/* Live market candlestick screen on right */}
      <rect x="168" y="58" width="102" height="86" rx="8" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
      {[
        [184, 108, 18, '#ef4444'],
        [204, 96, 22, '#22c55e'],
        [224, 102, 16, '#ef4444'],
        [244, 78, 28, '#22c55e'],
      ].map(([kx, ky, kh, col], idx) => (
        <g key={idx}>
          <line x1={kx + 4} y1={ky - 6} x2={kx + 4} y2={ky + kh + 6} stroke={col} strokeWidth="1.8" />
          <rect x={kx} y={ky} width="8" height={kh} rx="1.5" fill={col} />
        </g>
      ))}
      <DirectionArrow x1={182} y1={128} x2={256} y2={72} color="#4ade80" width={2.8} head={7} className="vv-anim-slide-up" />
      {/* Gold coin stack in foreground */}
      {[158, 151, 144].map((cy, i) => (
        <ellipse key={i} cx="236" cy={cy} rx="16" ry="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
    </VocabSvgCanvas>
  ),

  'food industry': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />
      {/* Conveyor belt */}
      <rect x="24" y="140" width="256" height="18" rx="9" fill="#475569" stroke="#1e2f47" strokeWidth="2.4" />
      {[48, 88, 128, 168, 208, 248].map((rx) => (
        <circle key={rx} cx={rx} cy="149" r="4.5" fill="#cbd5e1" />
      ))}
      {/* Left raw farm harvest input */}
      <circle cx="52" cy="126" r="12" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 52 114 Q 54 108 58 110" stroke="#16a34a" strokeWidth="2.2" fill="none" />
      <ellipse cx="78" cy="128" rx="12" ry="9" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      {/* Center hygienic stainless food-processing chamber */}
      <rect x="104" y="64" width="76" height="76" rx="8" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="118" y="80" width="48" height="28" rx="4" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="142" cy="48" r="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <path d="M 137 48 L 141 52 L 148 44" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Right packaged food goods output */}
      <polygon points="196,104 206,92 216,104 216,140 196,140" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <rect x="196" y="112" width="20" height="14" fill="#ffffff" />
      <rect x="224" y="110" width="20" height="30" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <rect x="224" y="118" width="20" height="12" fill="#fef3c7" />
      <rect x="250" y="102" width="22" height="38" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      <DirectionArrow x1={196} y1={76} x2={252} y2={76} color="#16a34a" width={3} head={7} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'healthcare': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Medical care card with cross & live ECG heart */}
      <rect x="44" y="32" width="124" height="128" rx="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 106 46 L 106 66 M 96 56 L 116 56" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 106 142 C 66 118 70 82 90 82 C 99 82 104 89 106 94 C 108 89 113 82 122 82 C 142 82 146 118 106 142 Z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="2.2"
        />
        <polyline
          points="78,110 94,110 100,96 108,124 114,104 120,110 134,110"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {/* Doctor stethoscope on right */}
      <path d="M 188 44 L 188 76 A 22 22 0 0 0 232 76 L 232 44" stroke="#64748b" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="188" cy="42" r="4" fill="#1e2f47" />
      <circle cx="232" cy="42" r="4" fill="#1e2f47" />
      <path d="M 210 98 C 210 144 252 148 252 118" stroke="#1e2f47" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <circle cx="252" cy="112" r="18" fill="#0d9488" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <circle cx="252" cy="112" r="12" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="252" cy="112" r="5" fill="#0d9488" />
    </VocabSvgCanvas>
  ),

  'hospitality': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Five golden hospitality stars across top */}
      {[96, 124, 152, 180, 208].map((sx, idx) => (
        <StarFourPoint key={sx} cx={sx} cy={idx === 2 ? 34 : idx % 2 === 1 ? 38 : 44} r={idx === 2 ? 9.5 : 7.5} fill="#f59e0b" />
      ))}
      {/* Hotel reception desk */}
      <rect x="34" y="130" width="236" height="36" rx="5" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="28" y="122" width="248" height="10" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Ringing golden reception bell */}
      <circle cx="136" cy="94" r="24" fill="#fbbf24" opacity="0.32" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-box vv-anim-shiver">
        <rect x="104" y="116" width="64" height="6" rx="3" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 110 116 A 26 24 0 0 1 162 116 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="131" y="84" width="10" height="8" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      </g>
      {/* Floating brass room key with hotel fob tag */}
      <g className="vv-box vv-anim-float">
        <polygon points="222,74 238,62 254,74 238,104" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="212" cy="80" r="10" fill="none" stroke="#d97706" strokeWidth="3.5" />
        <line x1="202" y1="84" x2="180" y2="94" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="184" y1="92" x2="187" y2="99" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
        <line x1="191" y1="89" x2="194" y2="96" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'journalism': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={110} ry={8} />
      {/* Folded broadsheet newspaper (pure geometric lines, zero words) */}
      <g transform="rotate(-4 112 98)">
        <rect x="46" y="34" width="128" height="126" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="58" y="46" width="104" height="14" rx="3" fill="#1e2f47" />
        <rect x="58" y="68" width="52" height="44" rx="4" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
        <circle cx="84" cy="90" r="12" fill="#3b82f6" />
        {[72, 84, 96, 108].map((ly) => (
          <line key={ly} x1="118" y1={ly} x2="160" y2={ly} stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        ))}
        {[124, 136, 146].map((ly) => (
          <line key={ly} x1="58" y1={ly} x2="160" y2={ly} stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
        ))}
      </g>
      {/* Broadcast press microphone + live signal ring on right */}
      <circle cx="228" cy="74" r="22" fill="#ef4444" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '214px 148px' }}>
        <line x1="214" y1="148" x2="228" y2="86" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
        <rect x="213" y="92" width="26" height="18" rx="3" transform="rotate(13 226 101)" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
        <ellipse cx="231" cy="73" rx="13" ry="16" transform="rotate(13 231 73)" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      <StarFourPoint cx={258} cy={46} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'property': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Gated residence inside private boundary wall on left */}
      <rect x="38" y="132" width="112" height="24" rx="3" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
      <rect x="54" y="88" width="80" height="48" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="46,90 94,54 142,90" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="84" y="108" width="20" height="28" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Official ownership deed certificate on right */}
      <rect x="168" y="30" width="94" height="118" rx="8" fill="#fffbeb" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="184" y1="50" x2="246" y2="50" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <line x1="184" y1="66" x2="246" y2="66" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="184" y1="80" x2="234" y2="80" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="234,116 228,138 236,132 244,138 238,116" fill="#285bcc" />
      <circle cx="236" cy="112" r="11" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Large golden ownership key in foreground */}
      <g className="vv-box vv-anim-float">
        <circle cx="144" cy="144" r="16" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="144" cy="144" r="6" fill="#f4f8fd" stroke="#1e2f47" strokeWidth="2" />
        <rect x="158" y="140" width="58" height="8" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="194" y="148" width="7" height="10" rx="1.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <rect x="206" y="148" width="7" height="13" rx="1.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <StarFourPoint cx={124} cy={122} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'real estate': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Green land plot */}
      <polygon points="22,158 54,132 276,132 288,158" fill="#86efac" stroke="#15803d" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Two-story family home on right */}
      <rect x="148" y="78" width="106" height="68" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="138,80 201,38 264,80" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="164" y="92" width="22" height="20" rx="2" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="216" y="92" width="22" height="20" rx="2" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="191" y="110" width="20" height="36" rx="2" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      {/* Classic wooden L-post real estate yard sign on left */}
      <rect x="52" y="40" width="8" height="114" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="46" y="46" width="82" height="8" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '92px 54px' }}>
        <line x1="74" y1="54" x2="74" y2="64" stroke="#1e2f47" strokeWidth="2" />
        <line x1="110" y1="54" x2="110" y2="64" stroke="#1e2f47" strokeWidth="2" />
        <rect x="64" y="64" width="56" height="42" rx="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="70" y="70" width="44" height="30" rx="3" fill="#ffffff" />
        <text x="92" y="91" textAnchor="middle" fill="#dc2626" fontSize="18" fontWeight="800">$</text>
      </g>
    </VocabSvgCanvas>
  ),

  'retail': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Boutique storefront on left */}
      <rect x="38" y="42" width="132" height="118" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="50" y="84" width="66" height="54" rx="4" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2" />
      <rect x="124" y="88" width="34" height="72" rx="3" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />
      {/* Striped shop awning */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M ${34 + i * 23} 42 L ${57 + i * 23} 42 L ${57 + i * 23} 64 A 11.5 8 0 0 1 ${34 + i * 23} 64 Z`}
          fill={i % 2 === 0 ? '#ef4444' : '#ffffff'}
          stroke="#1e2f47"
          strokeWidth="2"
        />
      ))}
      {/* Colorful paper shopping bags & price tag on right */}
      <g className="vv-box vv-anim-float">
        <path d="M 194 94 A 12 14 0 0 1 218 94" stroke="#1e2f47" strokeWidth="2.4" fill="none" />
        <rect x="182" y="94" width="48" height="62" rx="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 228 106 A 10 12 0 0 1 248 106" stroke="#1e2f47" strokeWidth="2.4" fill="none" />
        <rect x="218" y="106" width="44" height="54" rx="5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.3" />
      </g>
      <g transform="rotate(18 250 62)">
        <polygon points="236,44 260,44 268,54 260,78 236,78" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="260" cy="54" r="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
        <text x="248" y="67" textAnchor="middle" fill="#15803d" fontSize="15" fontWeight="800">$</text>
      </g>
    </VocabSvgCanvas>
  ),

  'shipping industry': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Ocean water */}
      <rect x="0" y="132" width="304" height="60" fill="#0369a1" />
      {/* Port gantry crane on right */}
      <path d="M 248 132 L 256 32 L 274 32 L 282 132 M 212 42 L 290 42" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <line x1="226" y1="42" x2="226" y2="62" stroke="#1e2f47" strokeWidth="2" />
      <rect x="210" y="62" width="32" height="16" rx="2" fill="#f97316" stroke="#1e2f47" strokeWidth="2" />
      {/* Intermodal container cargo ship */}
      <g className="vv-box vv-anim-float">
        <rect x="44" y="66" width="34" height="40" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="52" y="52" width="12" height="14" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        {[
          [84, 90, '#2563eb'], [120, 90, '#16a34a'], [156, 90, '#f59e0b'], [192, 90, '#0d9488'],
          [84, 72, '#ef4444'], [120, 72, '#fbbf24'], [156, 72, '#3b82f6'],
        ].map(([cx, cy, col], idx) => (
          <rect key={idx} x={cx} y={cy} width="34" height="18" rx="2" fill={col} stroke="#1e2f47" strokeWidth="2" />
        ))}
        <polygon points="28,106 244,106 226,136 40,136" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points="35,122 233,122 226,136 40,136" fill="#dc2626" />
      </g>
      <path d="M 10 136 Q 36 128 62 136 T 114 136 T 166 136 T 218 136 T 294 136" stroke="#7dd3fc" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'tourism industry': () => (
    <VocabSvgCanvas bg="#eef8ff">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Globe in center */}
      <circle cx="148" cy="100" r="46" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 122 72 Q 144 68 148 88 Q 140 112 124 118 Z" fill="#4ade80" />
      <path d="M 160 78 Q 182 84 176 116 Q 162 128 156 108 Z" fill="#22c55e" />
      <path d="M 96 76 Q 154 24 236 52" stroke="#285bcc" strokeWidth="2" strokeDasharray="5 4" fill="none" />
      {/* Soaring commercial airliner */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(226 48) rotate(-18)">
          <ellipse cx="0" cy="0" rx="26" ry="6.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
          <polygon points="-6,-4 -16,-18 -4,-4" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" />
          <polygon points="-2,3 -14,18 6,3" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.8" />
          <polygon points="-22,-3 -28,-13 -18,-3" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
        </g>
      </g>
      {/* Rolling suitcase on left */}
      <line x1="58" y1="88" x2="58" y2="68" stroke="#334155" strokeWidth="2.6" />
      <line x1="72" y1="88" x2="72" y2="68" stroke="#334155" strokeWidth="2.6" />
      <line x1="54" y1="68" x2="76" y2="68" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="42" y="88" width="46" height="66" rx="8" fill="#f97316" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="52" cy="158" r="4" fill="#1e2f47" />
      <circle cx="78" cy="158" r="4" fill="#1e2f47" />
      {/* Navy passport on right */}
      <rect x="206" y="96" width="48" height="62" rx="6" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="230" cy="126" r="12" fill="none" stroke="#fbbf24" strokeWidth="2" />
      <ellipse cx="230" cy="126" rx="5" ry="12" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="218" y1="126" x2="242" y2="126" stroke="#fbbf24" strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'transportation industry': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Top tier: airliner in sky */}
      <g className="vv-box vv-anim-slide-right">
        <ellipse cx="152" cy="36" rx="28" ry="6.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="146,32 134,18 156,32" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" />
        <polygon points="126,33 120,22 132,33" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
      </g>
      {/* Middle tier: high-speed bullet train on concrete viaduct */}
      <rect x="0" y="96" width="304" height="8" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      {[48, 152, 256].map((px) => (
        <rect key={px} x={px - 5} y="104" width="10" height="26" fill="#94a3b8" />
      ))}
      <path d="M 42 96 L 42 74 L 214 74 Q 248 74 262 96 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="42" y1="88" x2="254" y2="88" stroke="#285bcc" strokeWidth="3.5" />
      {[64, 96, 128, 160, 192].map((wx) => (
        <rect key={wx} x={wx} y="78" width="18" height="6" rx="2" fill="#38bdf8" />
      ))}
      {/* Bottom tier: highway with freight truck & transit bus */}
      <rect x="0" y="130" width="304" height="44" fill="#334155" />
      <line x1="16" y1="152" x2="288" y2="152" stroke="#fde047" strokeWidth="2.4" strokeDasharray="14 10" />
      <rect x="36" y="114" width="66" height="28" rx="3" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 102 120 L 122 120 L 128 130 L 128 142 L 102 142 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="54" cy="144" r="6.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="114" cy="144" r="6.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <rect x="188" y="118" width="76" height="24" rx="5" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="196" y="122" width="58" height="9" rx="2" fill="#ccfbf1" />
      <circle cx="204" cy="144" r="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="248" cy="144" r="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Workplace departments (16 terms)
     ======================================================================== */
  'Accounts (department)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Double-entry accounting ledger book on left */}
      <rect x="38" y="28" width="114" height="132" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="38" y="28" width="114" height="24" rx="8" fill="#16a34a" />
      <rect x="38" y="40" width="114" height="12" fill="#16a34a" />
      <text x="68" y="46" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">+</text>
      <text x="122" y="46" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">-</text>
      <line x1="95" y1="52" x2="95" y2="152" stroke="#cbd5e1" strokeWidth="2" />
      {[70, 90, 110, 130].map((ry) => (
        <g key={ry}>
          <line x1="50" y1={ry} x2="84" y2={ry} stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="106" y1={ry} x2="138" y2={ry} stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}
      {/* Desktop calculator & invoice receipt on right */}
      <rect x="172" y="44" width="88" height="116" rx="10" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="184" y="56" width="64" height="22" rx="4" fill="#ccfbf1" stroke="#1e2f47" strokeWidth="1.8" />
      <text x="240" y="72" textAnchor="end" fill="#0f766e" fontSize="13" fontWeight="800">$ 120</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={184 + c * 22}
            y={88 + r * 20}
            width="18"
            height="14"
            rx="3"
            fill={r === 2 && c === 2 ? '#f97316' : '#cbd5e1'}
          />
        )),
      )}
      <g className="vv-box vv-anim-float">
        <circle cx="156" cy="142" r="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
        <path d="M 150 142 L 155 147 L 163 137" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'Administration (department)': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Color-coded office ring binders on left */}
      {[
        [40, '#285bcc'],
        [66, '#0d9488'],
        [92, '#f59e0b'],
      ].map(([bx, col]) => (
        <g key={bx}>
          <rect x={bx} y="34" width="22" height="92" rx="3" fill={col} stroke="#1e2f47" strokeWidth="2.2" />
          <rect x={bx + 4} y="46" width="14" height="24" rx="2" fill="#ffffff" />
          <circle cx={bx + 11} cy="108" r="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
        </g>
      ))}
      <line x1="34" y1="126" x2="120" y2="126" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      {/* Central administration checklist clipboard */}
      <rect x="128" y="38" width="84" height="118" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="152" y="30" width="36" height="14" rx="4" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      {[66, 94, 122].map((cy) => (
        <g key={cy}>
          <rect x="142" y={cy - 8} width="15" height="15" rx="3" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.8" />
          <path d={`M 145 ${cy} L 149 ${cy + 4} L 154 ${cy - 4}`} stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="165" y1={cy} x2="198" y2={cy} stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {/* Punctual clock & rubber approval stamp on right */}
      <AnalogClockDial cx={248} cy={54} r={22} hourAngle={-60} minuteAngle={0} />
      <g className="vv-box vv-anim-bounce">
        <circle cx="248" cy="112" r="9" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="243" y="120" width="10" height="16" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
        <rect x="230" y="136" width="36" height="10" rx="3" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      <ellipse cx="248" cy="154" rx="18" ry="4.5" fill="#fecaca" stroke="#ef4444" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'customer service': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Support specialist wearing microphone headset */}
      <path d="M 112 160 C 112 132 128 122 152 122 C 176 122 192 132 192 160 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="142,123 152,140 162,123" fill="#ffffff" />
      <circle cx="152" cy="88" r="24" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 128 86 C 128 66 142 60 156 62 C 170 62 176 72 176 86 C 168 78 156 76 140 78 Z" fill="#1e2f47" />
      <circle cx="144" cy="88" r="2.3" fill="#1e2f47" />
      <circle cx="160" cy="88" r="2.3" fill="#1e2f47" />
      <path d="M 145 97 Q 152 103 159 97" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Headset band, earcup & boom mic */}
      <path d="M 124 88 A 28 28 0 0 1 180 88" stroke="#0f172a" strokeWidth="4" fill="none" />
      <rect x="120" y="80" width="8" height="16" rx="4" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" />
      <rect x="176" y="80" width="8" height="16" rx="4" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 124 94 Q 128 106 148 104" stroke="#1e2f47" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <circle cx="149" cy="104" r="3.2" fill="#0d9488" />
      {/* Incoming question & outgoing solution bubbles */}
      <g className="vv-box vv-anim-float">
        <rect x="34" y="42" width="64" height="44" rx="12" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
        <polygon points="84,86 98,96 92,84" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
        <text x="66" y="71" textAnchor="middle" fill="#1d4ed8" fontSize="22" fontWeight="800">?</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="206" y="42" width="64" height="44" rx="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
        <polygon points="220,86 206,96 212,84" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
        <path d="M 228 64 L 236 72 L 250 56" stroke="#16a34a" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'department / departments (workplace)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={112} ry={7} />
      {/* Cutaway corporate building showing 4 distinct color-coded workplace departments */}
      <rect x="46" y="24" width="212" height="142" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="46" y="24" width="212" height="18" rx="8" fill="#1e2f47" />
      {/* Room 1 (Top-Left: Tech/IT blue) */}
      <rect x="54" y="48" width="94" height="54" rx="6" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <rect x="82" y="62" width="38" height="24" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="101" y1="86" x2="101" y2="94" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Room 2 (Top-Right: People/HR green) */}
      <rect x="156" y="48" width="94" height="54" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <circle cx="192" cy="70" r="8" fill="#16a34a" />
      <path d="M 180 92 A 12 12 0 0 1 204 92 Z" fill="#16a34a" />
      <circle cx="216" cy="70" r="8" fill="#0d9488" />
      <path d="M 204 92 A 12 12 0 0 1 228 92 Z" fill="#0d9488" />
      {/* Room 3 (Bottom-Left: Finance amber) */}
      <rect x="54" y="108" width="94" height="50" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <rect x="78" y="134" width="10" height="16" rx="2" fill="#f59e0b" />
      <rect x="96" y="126" width="10" height="24" rx="2" fill="#d97706" />
      <rect x="114" y="118" width="10" height="32" rx="2" fill="#b45309" />
      {/* Room 4 (Bottom-Right: R&D purple) */}
      <rect x="156" y="108" width="94" height="50" rx="6" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
      <GearWheel cx={203} cy={133} rOuter={15} rBase={11} rHole={4.5} teeth={7} fill="#7c3aed" holeFill="#ffffff" />
      {/* Central workplace connector pulse */}
      <circle cx="152" cy="105" r="14" fill="#fbbf24" opacity="0.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="105" r="8" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'Facilities (department)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Building HVAC & electrical systems control panel on left */}
      <rect x="40" y="30" width="114" height="128" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="97" cy="78" r="30" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '97px 78px' }}>
        {[0, 90, 180, 270].map((deg) => (
          <ellipse
            key={deg}
            cx="97"
            cy="62"
            rx="7"
            ry="13"
            fill="#0284c7"
            transform={`rotate(${deg} 97 78)`}
          />
        ))}
        <circle cx="97" cy="78" r="5.5" fill="#1e2f47" />
      </g>
      <rect x="56" y="122" width="82" height="20" rx="5" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.6" />
      <circle cx="72" cy="132" r="4.5" fill="#22c55e" />
      <circle cx="92" cy="132" r="4.5" fill="#fbbf24" />
      {/* Maintenance toolbox & crossed open-end wrench/screwdriver on right */}
      <line x1="189" y1="57" x2="242" y2="110" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <line x1="189" y1="57" x2="242" y2="110" stroke="#cbd5e1" strokeWidth="5.2" strokeLinecap="round" />
      <g transform="translate(184 52) rotate(-45)">
        <path
          d="M -6 -10 L -10 -2 A 10 10 0 1 0 10 -2 L 6 -10 L 4 -2 L -4 -2 Z"
          fill="#cbd5e1"
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </g>
      <line x1="234" y1="56" x2="188" y2="102" stroke="#1e2f47" strokeWidth="6.8" strokeLinecap="round" />
      <line x1="234" y1="56" x2="188" y2="102" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="228" y="44" width="22" height="10" rx="4" transform="rotate(-45 239 49)" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 198 104 L 198 92 L 232 92 L 232 104" stroke="#1e2f47" strokeWidth="3.2" fill="none" />
      <rect x="170" y="104" width="90" height="56" rx="7" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="170" y1="124" x2="260" y2="124" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="207" y="118" width="16" height="12" rx="2" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'Finance (department)': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Corporate finance budget dashboard monitor */}
      <rect x="142" y="128" width="20" height="22" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <rect x="118" y="148" width="68" height="8" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <rect x="64" y="28" width="176" height="102" rx="10" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="74" y="38" width="156" height="82" rx="5" fill="#ffffff" />
      {/* Corporate budget pie chart on left of monitor */}
      <circle cx="114" cy="79" r="24" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 114 79 L 114 55 A 24 24 0 0 1 138 79 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 114 79 L 138 79 A 24 24 0 0 1 102 100 Z" fill="#10b981" stroke="#1e2f47" strokeWidth="2" />
      {/* Quarterly forecast bar columns on right of monitor */}
      {[
        [156, 86, 22, '#93c5fd'],
        [174, 72, 36, '#3b82f6'],
        [192, 60, 48, '#285bcc'],
        [210, 48, 60, '#16a34a'],
      ].map(([bx, by, bh, col], i) => (
        <rect key={i} x={bx} y={by} width="12" height={bh} rx="2" fill={col} className={i === 3 ? 'vv-box vv-anim-grow' : undefined} />
      ))}
      {/* Corporate treasury safe box in foreground left */}
      <rect x="34" y="106" width="56" height="54" rx="7" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="42" y="114" width="40" height="38" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="1.8" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '62px 133px' }}>
        <circle cx="62" cy="133" r="10" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <line x1="62" y1="125" x2="62" y2="141" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'Human Resources / HR (department)': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={172} rx={114} ry={7} />
      {/* Org connectors from central people node */}
      <path d="M 152 46 L 152 68 M 72 68 L 232 68 M 72 68 L 72 80 M 232 68 L 232 80" stroke="#94a3b8" strokeWidth="2.4" fill="none" />
      <circle cx="152" cy="36" r="12" fill="#7c3aed" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Three candidate/team profile cards */}
      {[
        [40, 80, '#ffffff', '#cbd5e1', '#0d9488'],
        [120, 72, '#dbeafe', '#285bcc', '#285bcc'],
        [200, 80, '#ffffff', '#cbd5e1', '#f97316'],
      ].map(([cx, cy, bg, brd, shirt], idx) => (
        <g key={idx}>
          <rect x={cx} y={cy} width="64" height="78" rx="10" fill={bg} stroke={brd} strokeWidth="2.4" />
          <PersonAvatar cx={cx + 32} cy={cy + 38} scale={0.95} jacket={shirt} />
        </g>
      ))}
      {/* Talent selection magnifying glass highlighting center person */}
      <g className="vv-box vv-anim-float">
        <circle cx="164" cy="108" r="24" fill="#ffffff" fillOpacity="0.22" stroke="#1e2f47" strokeWidth="3.5" />
        <line x1="181" y1="125" x2="202" y2="146" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
        <circle cx="182" cy="88" r="9" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 178 88 L 181 91 L 187 85" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'Information Technology (department) / IT (department)': () => (
    <VocabSvgCanvas bg="#eef2ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Server rack cabinet on left */}
      <rect x="42" y="28" width="84" height="134" rx="8" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
      {[42, 72, 102, 132].map((sy, idx) => (
        <g key={sy}>
          <rect x="52" y={sy} width="64" height="20" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.6" />
          <circle cx="62" cy={sy + 10} r="3.2" fill="#22c55e" className={idx % 2 === 0 ? 'vv-box vv-anim-twinkle' : 'vv-box vv-anim-twinkle-2'} />
          <circle cx="72" cy={sy + 10} r="3.2" fill="#38bdf8" />
          <line x1="88" y1={sy + 10} x2="108" y2={sy + 10} stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}
      {/* Network patch cable linking server to workstation */}
      <path d="M 126 118 Q 148 142 164 118" stroke="#2563eb" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* IT admin workstation monitor with security shield & gear */}
      <rect x="200" y="132" width="18" height="20" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <rect x="180" y="150" width="58" height="8" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <rect x="156" y="48" width="106" height="86" rx="8" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="164" y="56" width="90" height="70" rx="4" fill="#dbeafe" />
      <path d="M 209 64 L 231 72 L 231 92 C 231 106 209 116 209 116 C 209 116 187 106 187 92 L 187 72 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '209px 90px' }}>
        <GearWheel cx={209} cy={90} rOuter={11} rBase={8} rHole={3.5} teeth={6} fill="#fbbf24" holeFill="#285bcc" />
      </g>
    </VocabSvgCanvas>
  ),

  'Legal (department)': () => (
    <VocabSvgCanvas bg="#fafaf9">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Brass scales of justice on left */}
      <rect x="74" y="150" width="52" height="10" rx="4" fill="#b45309" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="100" y1="40" x2="100" y2="150" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '100px 50px' }}>
        <line x1="56" y1="50" x2="144" y2="50" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        {[56, 144].map((px) => (
          <g key={px}>
            <line x1={px} y1="50" x2={px - 14} y2="90" stroke="#64748b" strokeWidth="1.6" />
            <line x1={px} y1="50" x2={px + 14} y2="90" stroke="#64748b" strokeWidth="1.6" />
            <path d={`M ${px - 18} 90 A 18 10 0 0 0 ${px + 18} 90 Z`} fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
          </g>
        ))}
      </g>
      <circle cx="100" cy="46" r="5.5" fill="#fde047" stroke="#1e2f47" strokeWidth="2" />
      {/* Legal contract with red wax seal & wooden gavel on right */}
      <rect x="172" y="32" width="90" height="114" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      {[52, 68, 84, 100].map((ly) => (
        <line key={ly} x1="186" y1={ly} x2="246" y2={ly} stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      ))}
      <circle cx="238" cy="124" r="10" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <g transform="rotate(-28 196 144)">
        <rect x="156" y="140" width="52" height="8" rx="3" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
        <rect x="202" y="130" width="18" height="28" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'Marketing (department)': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Campaign strategy easel whiteboard on left */}
      <line x1="68" y1="132" x2="54" y2="164" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="142" y1="132" x2="156" y2="164" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="105" y1="24" x2="105" y2="164" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="44" y="34" width="122" height="98" rx="7" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Conversion funnel inside strategy board */}
      <polygon points="60,52 114,52 106,72 68,72" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="68,76 106,76 98,96 76,96" fill="#0d9488" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="76,100 98,100 93,118 81,118" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" />
      <polyline points="122,110 134,92 144,98 154,70" fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Bullseye target & feathered arrow on right */}
      <circle cx="222" cy="98" r="38" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="222" cy="98" r="25" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="222" cy="98" r="12" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <g className="vv-box vv-anim-slide-left">
        <line x1="222" y1="98" x2="274" y2="68" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="222,98 232,98 228,89" fill="#1e2f47" />
        <polygon points="268,71 278,60 282,66 272,75" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'Office Services (department)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Office multifunction photocopier/printer with scan light on left */}
      <polygon points="44,58 134,42 142,58" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="42" y="58" width="106" height="102" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="52" y="70" width="86" height="22" rx="4" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="56" y1="62" x2="134" y2="62" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" className="vv-anim-scan" />
      <rect x="54" y="106" width="82" height="20" rx="3" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.6" />
      <rect x="54" y="132" width="82" height="20" rx="3" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.6" />
      {/* Mailroom cubbies with envelopes & parcel on right */}
      <rect x="168" y="38" width="96" height="122" rx="6" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="216" y1="38" x2="216" y2="160" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="168" y1="98" x2="264" y2="98" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Envelopes & parcel */}
      <rect x="176" y="66" width="32" height="22" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <polyline points="176,66 192,78 208,66" fill="none" stroke="#285bcc" strokeWidth="1.6" />
      <rect x="224" y="58" width="32" height="32" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="240" y1="58" x2="240" y2="90" stroke="#fde68a" strokeWidth="4" />
      <rect x="176" y="122" width="32" height="26" rx="2" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'Public Relations / PR': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={172} rx={96} ry={7} />
      {/* Outreach pulse & positive public sentiment bubble */}
      <circle cx="152" cy="56" r="28" fill="#3b82f6" opacity="0.25" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-box vv-anim-float">
        <rect x="114" y="30" width="76" height="48" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="146,78 152,88 158,78" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 152 66 C 136 54 138 40 146 40 C 150 40 152 44 152 46 C 152 44 154 40 158 40 C 166 40 168 54 152 66 Z" fill="#ef4444" />
      </g>
      {/* Press podium & cluster of media microphones */}
      {[
        [114, 118, 96, 94, '#ef4444'],
        [136, 118, 128, 90, '#285bcc'],
        [168, 118, 176, 90, '#0d9488'],
        [190, 118, 208, 94, '#f59e0b'],
      ].map(([x1, y1, x2, y2, col], idx) => (
        <g key={idx}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#334155" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx={x2} cy={y2} r="7" fill={col} stroke="#1e2f47" strokeWidth="2" />
        </g>
      ))}
      <polygon points="104,118 200,118 190,168 114,168" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="96" y="112" width="112" height="9" rx="4" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="142" r="12" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <StarFourPoint cx={66} cy={56} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={238} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'Production (department)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Production quota control board on left */}
      <rect x="34" y="30" width="80" height="106" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 52 72 A 22 22 0 0 1 96 72" stroke="#16a34a" strokeWidth="6" fill="none" strokeLinecap="round" />
      <line x1="74" y1="72" x2="88" y2="56" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="74" cy="72" r="4" fill="#1e2f47" />
      {[92, 112].map((ry) => (
        <g key={ry}>
          <circle cx="52" cy={ry} r="5" fill="#22c55e" />
          <line x1="64" y1={ry} x2="98" y2={ry} stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {/* Production stamping press & palletized output on right */}
      <rect x="122" y="142" width="152" height="14" rx="7" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="148" y="64" width="48" height="78" rx="5" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      <g className="vv-box vv-anim-bounce">
        <rect x="160" y="80" width="24" height="26" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <rect x="212" y="114" width="26" height="28" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <rect x="242" y="114" width="26" height="28" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <rect x="226" y="84" width="26" height="28" rx="3" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 234 98 L 238 102 L 245 93" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'Purchasing (department)': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Approved vendor purchase order form on left */}
      <rect x="38" y="30" width="94" height="126" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="38" y="30" width="94" height="22" rx="8" fill="#0d9488" />
      {[68, 92, 116].map((ry) => (
        <g key={ry}>
          <text x="54" y={ry + 4} textAnchor="middle" fill="#0d9488" fontSize="13" fontWeight="800">$</text>
          <line x1="68" y1={ry} x2="116" y2={ry} stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="110" cy="136" r="11" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <path d="M 105 136 L 109 140 L 116 132" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Procurement delivery cart stacked with supplier crates on right */}
      <g className="vv-box vv-anim-wave">
        <path d="M 154 62 L 166 62 L 166 144 L 266 144" stroke="#285bcc" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="174" y="102" width="40" height="38" rx="4" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="218" y="102" width="40" height="38" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="194" y="64" width="42" height="38" rx="4" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="215" y1="64" x2="215" y2="102" stroke="#fef3c7" strokeWidth="5" />
        <circle cx="182" cy="154" r="9" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="248" cy="154" r="9" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'Research and Development / R & D': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Optical microscope on left */}
      <rect x="40" y="150" width="54" height="10" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 54 150 C 42 126 46 94 68 86" stroke="#64748b" strokeWidth="7" fill="none" strokeLinecap="round" />
      <rect x="64" y="66" width="12" height="36" rx="3" transform="rotate(18 70 84)" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <line x1="56" y1="120" x2="88" y2="120" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      {/* Interlocking engineering gear + glowing idea lightbulb in center */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '126px 96px' }}>
        <GearWheel cx={126} cy={96} rOuter={24} rBase={18} rHole={7} teeth={8} fill="#7c3aed" holeFill="#ffffff" />
      </g>
      <SunWithRays cx={172} cy={72} r={22} rayLen={8} fill="#fde047" rayColor="#f59e0b" />
      <rect x="163" y="92" width="18" height="12" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 166 78 L 172 66 L 178 78" stroke="#b45309" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Bubbling test tube rack on right */}
      <circle cx="236" cy="78" r="4" fill="#34d399" className="vv-anim-steam" />
      <rect x="212" y="146" width="54" height="10" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      {[
        [222, '#38bdf8'],
        [239, '#10b981'],
        [256, '#f43f5e'],
      ].map(([tx, col]) => (
        <g key={tx}>
          <rect x={tx - 5} y="96" width="10" height="50" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
          <rect x={tx - 3.5} y="116" width="7" height="28" rx="3.5" fill={col} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'Sales (department)': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Wall quota leaderboard & ringing sales bell */}
      <rect x="88" y="24" width="116" height="62" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="98" y1="44" x2="194" y2="44" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x="108" y="54" width="14" height="24" rx="2" fill="#93c5fd" />
      <rect x="136" y="46" width="14" height="32" rx="2" fill="#3b82f6" />
      <rect x="164" y="34" width="14" height="44" rx="2" fill="#16a34a" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '242px 32px' }}>
        <path d="M 228 56 Q 230 34 242 34 Q 254 34 256 56 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="242" cy="59" r="4" fill="#d97706" />
      </g>
      {/* Two sales professionals shaking hands across deal briefcase */}
      <PersonAvatar cx={72} cy={128} scale={1.15} jacket="#1e3a8a" />
      <PersonAvatar cx={232} cy={128} scale={1.15} jacket="#0d9488" tie="#fbbf24" />
      <path d="M 94 134 L 140 134" stroke="#1e2f47" strokeWidth="13.2" strokeLinecap="round" />
      <path d="M 94 134 L 140 134" stroke="#1e3a8a" strokeWidth="8.8" strokeLinecap="round" />
      <path d="M 210 134 L 164 134" stroke="#1e2f47" strokeWidth="13.2" strokeLinecap="round" />
      <path d="M 210 134 L 164 134" stroke="#0d9488" strokeWidth="8.8" strokeLinecap="round" />
      <ellipse cx="152" cy="134" rx="14" ry="9" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <StarFourPoint cx={152} cy={106} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: General business terms (5 terms)
     ======================================================================== */
  'company': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Drifting sky cloud */}
      <g className="vv-box vv-anim-wave">
        <path d="M 42 46 A 10 10 0 0 1 58 38 A 13 13 0 0 1 82 42 A 9 9 0 0 1 88 56 L 42 56 Z" fill="#ffffff" opacity="0.88" />
      </g>
      {/* Flanking corporate office wings */}
      <rect x="56" y="76" width="48" height="88" rx="4" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="200" y="76" width="48" height="88" rx="4" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.3" />
      {[92, 112, 132].map((wy) => (
        <g key={wy}>
          <rect x="66" y={wy} width="28" height="10" rx="2" fill="#ffffff" />
          <rect x="210" y={wy} width="28" height="10" rx="2" fill="#ffffff" />
        </g>
      ))}
      {/* Central corporate headquarters tower */}
      <polygon points="104,164 104,34 152,20 200,34 200,164" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="152" cy="40" r="9" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      {[60, 82, 104].map((wy) =>
        [118, 144, 170].map((wx) => (
          <rect key={`${wx}-${wy}`} x={wx} y={wy} width="16" height="13" rx="2" fill="#dbeafe" />
        )),
      )}
      <rect x="136" y="132" width="32" height="32" rx="4" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="152" y1="132" x2="152" y2="164" stroke="#1e2f47" strokeWidth="2" />
      {/* Manicured HQ trees */}
      <line x1="38" y1="146" x2="38" y2="164" stroke="#78350f" strokeWidth="3.5" />
      <circle cx="38" cy="138" r="12" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
      <line x1="266" y1="146" x2="266" y2="164" stroke="#78350f" strokeWidth="3.5" />
      <circle cx="266" cy="138" r="12" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'finance': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Ascending financial growth bars on right */}
      <line x1="136" y1="156" x2="268" y2="156" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      {[
        [146, 118, 38, '#86efac'],
        [176, 98, 58, '#4ade80'],
        [206, 76, 80, '#22c55e'],
        [236, 52, 104, '#16a34a'],
      ].map(([bx, by, bh, col], i) => (
        <rect key={bx} x={bx} y={by} width="20" height={bh} rx="4" fill={col} stroke="#1e2f47" strokeWidth="2.2" className={i >= 2 ? 'vv-box vv-anim-grow' : undefined} />
      ))}
      <DirectionArrow x1={146} y1={96} x2={244} y2={34} color="#285bcc" width={3.6} head={9} />
      {/* Crisp green banknote & stacked gold coins on left */}
      <rect x="34" y="88" width="90" height="52" rx="6" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="42" y="96" width="74" height="36" rx="4" fill="#bbf7d0" />
      <circle cx="79" cy="114" r="12" fill="#16a34a" />
      {[156, 148, 140, 132].map((cy, idx) => (
        <ellipse key={idx} cx="108" cy={cy} rx="20" ry="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      ))}
      <circle cx="62" cy="144" r="16" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.3" />
      <text x="62" y="150" textAnchor="middle" fill="#92400e" fontSize="18" fontWeight="800">$</text>
      <StarFourPoint cx={48} cy={70} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'industry / industries': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Twin factory smokestacks with rising steam */}
      <circle cx="64" cy="34" r="8" fill="#cbd5e1" className="vv-anim-steam" />
      <circle cx="96" cy="28" r="10" fill="#cbd5e1" className="vv-anim-steam-2" />
      <rect x="56" y="48" width="16" height="54" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="88" y="42" width="16" height="60" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Sawtooth brick factory complex */}
      <polygon points="38,162 38,98 76,78 76,98 114,78 114,98 152,78 152,162" fill="#64748b" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {[54, 88, 122].map((wx) => (
        <rect key={wx} x={wx} y="116" width="18" height="20" rx="2" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      {/* Interlocking heavy & modern industrial gears on right */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '204px 76px' }}>
        <GearWheel cx={204} cy={76} rOuter={30} rBase={23} rHole={9} teeth={9} fill="#285bcc" holeFill="#ffffff" />
      </g>
      <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '248px 118px' }}>
        <GearWheel cx={248} cy={118} rOuter={23} rBase={17} rHole={7} teeth={8} fill="#f59e0b" holeFill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'marketing': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Horseshoe market magnet on left */}
      <circle cx="116" cy="96" r="24" fill="#fb7185" opacity="0.3" className="vv-box vv-anim-pulse-ring" />
      <path
        d="M 102 68 L 68 68 A 28 28 0 0 0 68 124 L 102 124 L 102 108 L 68 108 A 12 12 0 0 1 68 84 L 102 84 Z"
        fill="#ef4444"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="90" y="68" width="14" height="16" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="90" y="108" width="14" height="16" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Spotlighted star product box in center */}
      <rect x="132" y="104" width="44" height="44" rx="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="154" y1="104" x2="154" y2="148" stroke="#ef4444" strokeWidth="5" />
      <path d="M 154 104 Q 142 90 148 96 Q 154 90 162 96 Q 166 90 154 104 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Customer avatars & engagement hearts pulled toward product */}
      <g className="vv-box vv-anim-slide-left">
        <path d="M 204 84 C 194 76 196 66 201 66 C 203 66 204 68 204 70 C 204 68 205 66 207 66 C 212 66 214 76 204 84 Z" fill="#f43f5e" />
        <PersonAvatar cx={238} cy={88} scale={0.85} jacket="#285bcc" />
        <PersonAvatar cx={246} cy={138} scale={0.85} jacket="#0d9488" />
      </g>
    </VocabSvgCanvas>
  ),

  'sales': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Swinging percentage/price sales tag & sold box on left */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '66px 40px' }}>
        <path d="M 66 40 Q 54 54 66 64" stroke="#1e2f47" strokeWidth="2.2" fill="none" />
        <polygon points="46,62 86,62 94,76 86,122 46,122" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="68" cy="72" r="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <text x="68" y="104" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">%</text>
      </g>
      <rect x="92" y="114" width="48" height="44" rx="4" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="116" y1="114" x2="116" y2="158" stroke="#fef3c7" strokeWidth="5" />
      {/* Ascending sales revenue bars & upward arrow on right */}
      <line x1="156" y1="158" x2="266" y2="158" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      {[
        [166, 122, 36, '#93c5fd'],
        [198, 96, 62, '#3b82f6'],
        [230, 68, 90, '#285bcc'],
      ].map(([bx, by, bh, col], i) => (
        <rect key={bx} x={bx} y={by} width="22" height={bh} rx="4" fill={col} stroke="#1e2f47" strokeWidth="2.2" className={i === 2 ? 'vv-box vv-anim-grow' : undefined} />
      ))}
      <DirectionArrow x1={164} y1={104} x2={236} y2={42} color="#16a34a" width={4} head={9} className="vv-anim-slide-up" />
      <circle cx="252" cy="40" r="13" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <text x="252" y="45" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800">$</text>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
