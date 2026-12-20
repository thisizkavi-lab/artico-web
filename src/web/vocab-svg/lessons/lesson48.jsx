import React from 'react'
import {
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VV_PALETTE,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

const P = VV_PALETTE

function MiniJet({ x = 0, y = 0, rotate = 0, scale = 1, body = '#ffffff', wing = '#285bcc' }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M -18 0 L -8 -3.5 L 10 -3.5 C 16 -3.5 20 -1.5 21 0 C 20 1.5 16 3.5 10 3.5 L -8 3.5 Z"
        fill={body}
        {...ST_THIN}
      />
      <path d="M -2 -3 L -9 -15 L -3 -15 L 6 -3 Z" fill={wing} {...ST_THIN} />
      <path d="M -2 3 L -9 15 L -3 15 L 6 3 Z" fill={wing} {...ST_THIN} />
      <path d="M -15 -2 L -20 -9 L -16 -9 L -11 -2 Z" fill={wing} {...ST_THIN} />
    </g>
  )
}

function MapPin({ cx, cy, r = 11, fill = '#ef4444', inner = '#ffffff' }) {
  return (
    <g>
      <path
        d={`M ${cx} ${cy + r * 1.65} C ${cx - r * 0.6} ${cy + r * 0.9} ${cx - r} ${cy + r * 0.35} ${cx - r} ${cy} A ${r} ${r} 0 1 1 ${cx + r} ${cy} C ${cx + r} ${cy + r * 0.35} ${cx + r * 0.6} ${cy + r * 0.9} ${cx} ${cy + r * 1.65} Z`}
        fill={fill}
        {...ST_THIN}
      />
      <circle cx={cx} cy={cy} r={r * 0.4} fill={inner} />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Planning and travel logistics (11 terms)
     ======================================================================== */
  'abroad': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <linearGradient id={`${uid}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      {/* Curved ocean spanning between home and foreign continent */}
      <path d="M 0 132 Q 152 108 304 132 L 304 192 L 0 192 Z" fill={`url(#${uid}-sea)`} />
      <path d="M 0 132 Q 152 108 304 132" stroke={P.ink} strokeWidth="2.2" />
      <path
        d="M 96 146 Q 118 140 140 146 T 184 146"
        stroke="#93c5fd"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      <path
        d="M 112 164 Q 134 158 156 164 T 200 164"
        stroke="#bfdbfe"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="vv-anim-wave-delay"
      />

      {/* Muted home shoreline on left */}
      <path d="M 0 136 Q 48 114 90 148 L 90 192 L 0 192 Z" fill="#cbd5e1" {...ST} />
      <rect x="24" y="106" width="26" height="20" rx="2" fill="#f8fafc" {...ST_THIN} />
      <polygon points="20,107 37,93 54,107" fill="#94a3b8" {...ST_THIN} />
      <rect x="33" y="114" width="8" height="12" fill="#64748b" />

      {/* Vibrant foreign continent on right */}
      <path d="M 186 150 Q 238 106 304 126 L 304 192 L 186 192 Z" fill="#4ade80" {...ST} />
      <path d="M 186 150 Q 214 138 242 152 Q 212 162 186 150 Z" fill="#fde68a" />
      {/* Foreign landmarks: Eiffel-style tower + golden dome */}
      <path d="M 236 58 L 222 124 L 250 124 Z" fill="none" stroke={P.ink} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 226 124 A 10 10 0 0 1 246 124" fill="#eaf3ff" stroke={P.ink} strokeWidth="2" />
      <line x1="227" y1="98" x2="245" y2="98" stroke={P.ink} strokeWidth="2.2" />
      <line x1="231" y1="79" x2="241" y2="79" stroke={P.ink} strokeWidth="2.2" />
      <line x1="236" y1="48" x2="236" y2="58" stroke={P.ink} strokeWidth="2.2" strokeLinecap="round" />
      <rect x="260" y="102" width="26" height="22" rx="2" fill="#fef3c7" {...ST_THIN} />
      <path d="M 260 102 A 13 13 0 0 1 286 102 Z" fill="#f59e0b" {...ST_THIN} />

      {/* Glowing overseas target beacon */}
      <circle cx="236" cy="34" r="14" fill="#ef4444" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <MapPin cx={236} cy={30} r={9} fill="#ef4444" />

      {/* Cross-ocean flight arc + airplane */}
      <path
        d="M 52 88 Q 136 22 212 58"
        stroke="#285bcc"
        strokeWidth="2.6"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <DirectionArrow x1={196} y1={50} x2={214} y2={60} color="#285bcc" width={3} head={8} />
      <g className="vv-box vv-anim-float">
        <MiniJet x={136} y={48} rotate={-10} scale={1.05} />
      </g>
    </VocabSvgCanvas>
  ),

  'book in advance': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={112} cy={170} rx={82} ry={8} />
      {/* Calendar card */}
      <rect x="26" y="28" width="166" height="136" rx="14" fill="#ffffff" {...ST} />
      <path d="M 26 42 A 14 14 0 0 1 40 28 L 178 28 A 14 14 0 0 1 192 42 L 192 54 L 26 54 Z" fill="#285bcc" {...ST} />
      {[60, 109, 158].map((rx) => (
        <rect key={rx} x={rx - 4} y="20" width="8" height="15" rx="4" fill="#f8fafc" {...ST_THIN} />
      ))}

      {/* 4x3 calendar grid */}
      {Array.from({ length: 12 }, (_, idx) => {
        const col = idx % 4
        const row = Math.floor(idx / 4)
        const x = 38 + col * 37
        const y = 64 + row * 31
        const isBookedNow = idx === 0
        const isTripDate = idx === 11
        return (
          <rect
            key={idx}
            x={x}
            y={y}
            width="30"
            height="24"
            rx="6"
            fill={isBookedNow ? '#16a34a' : isTripDate ? '#fef3c7' : '#eef4fc'}
            stroke={isBookedNow ? '#15803d' : isTripDate ? '#f59e0b' : '#cbd5e1'}
            strokeWidth={isBookedNow || isTripDate ? '2.2' : '1.5'}
          />
        )
      })}

      {/* Early booking checkmark in Cell 0 */}
      <circle cx="53" cy="76" r="18" fill="#22c55e" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <path d="M 46 76 L 51 81 L 60 71" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Future trip icon in Cell 11 */}
      <path d="M 157 140 L 169 136 L 165 144 Z" fill="#285bcc" />
      <circle cx="164" cy="138" r="3.5" fill="#f59e0b" />

      {/* Curved advance timeline arrow from early booking to future trip */}
      <path
        d="M 68 76 C 118 76 112 138 145 138"
        stroke="#285bcc"
        strokeWidth="2.6"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />
      <DirectionArrow x1={134} y1={138} x2={147} y2={138} color="#285bcc" width={2.8} head={7} />

      {/* Floating confirmed voucher on right */}
      <g className="vv-box vv-anim-float">
        <rect x="206" y="46" width="76" height="98" rx="12" fill="#ffffff" {...ST} />
        <rect x="216" y="58" width="56" height="28" rx="6" fill="#dbeafe" />
        <MiniJet x={244} y={72} rotate={-16} scale={0.75} />
        <line x1="218" y1="98" x2="268" y2="98" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="218" y1="110" x2="254" y2="110" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="262" cy="126" r="11" fill="#16a34a" {...ST_THIN} />
        <path d="M 257 126 L 261 130 L 268 122" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'currency': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={104} ry={10} />
      {/* Back purple-rose banknote */}
      <g transform="rotate(-14 142 96)">
        <rect x="64" y="48" width="148" height="76" rx="8" fill="#ede9fe" {...ST} />
        <rect x="72" y="56" width="132" height="60" rx="5" fill="none" stroke="#7c3aed" strokeWidth="1.8" strokeDasharray="4 3" />
        <circle cx="138" cy="86" r="18" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="2" />
        <text x="138" y="93" textAnchor="middle" fill="#5b21b6" fontSize="20" fontWeight="800">€</text>
      </g>

      {/* Middle sky-blue banknote */}
      <g transform="rotate(-4 148 98)">
        <rect x="70" y="54" width="148" height="76" rx="8" fill="#dbeafe" {...ST} />
        <rect x="78" y="62" width="132" height="60" rx="5" fill="none" stroke="#285bcc" strokeWidth="1.8" />
        <circle cx="144" cy="92" r="18" fill="#bfdbfe" stroke="#285bcc" strokeWidth="2" />
        <text x="144" y="99" textAnchor="middle" fill="#1e40af" fontSize="20" fontWeight="800">¥</text>
      </g>

      {/* Front emerald banknote */}
      <g transform="rotate(6 154 104)">
        <rect x="76" y="62" width="152" height="78" rx="8" fill="#dcfce7" {...ST} />
        <rect x="84" y="70" width="136" height="62" rx="5" fill="none" stroke="#16a34a" strokeWidth="2" />
        <line x1="112" y1="62" x2="112" y2="140" stroke="#86efac" strokeWidth="4" />
        <circle cx="156" cy="101" r="20" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.2" />
        <text x="156" y="109" textAnchor="middle" fill="#14532d" fontSize="23" fontWeight="800">$</text>
        <circle cx="98" cy="84" r="5" fill="#86efac" />
        <circle cx="206" cy="118" r="5" fill="#86efac" />
      </g>

      {/* Stacked silver & gold coins in foreground */}
      {[150, 143, 136].map((cy, idx) => (
        <ellipse key={idx} cx="74" cy={cy} rx="24" ry="8.5" fill={idx === 2 ? '#f1f5f9' : '#cbd5e1'} {...ST_THIN} />
      ))}
      <circle cx="236" cy="136" r="24" fill="#fbbf24" {...ST} />
      <circle cx="236" cy="136" r="18" fill="#fde68a" stroke="#d97706" strokeWidth="1.8" />
      <text x="236" y="144" textAnchor="middle" fill="#92400e" fontSize="20" fontWeight="800">£</text>
      <StarFourPoint cx={256} cy={112} r={6.5} fill="#fde047" />
    </VocabSvgCanvas>
  ),

  'entrance fee': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={162} cy={168} rx={116} ry={8} />
      {/* Park foliage peeking behind entrance arch */}
      <circle cx="212" cy="84" r="24" fill="#86efac" />
      <circle cx="244" cy="78" r="28" fill="#4ade80" />

      {/* Grand stone entrance archway on right */}
      <path
        d="M 168 164 L 168 68 A 54 44 0 0 1 276 68 L 276 164 L 254 164 L 254 74 A 32 26 0 0 0 190 74 L 190 164 Z"
        fill="#e2e8f0"
        {...ST}
      />
      <rect x="162" y="156" width="34" height="10" rx="3" fill="#cbd5e1" {...ST_THIN} />
      <rect x="248" y="156" width="34" height="10" rx="3" fill="#cbd5e1" {...ST_THIN} />
      {/* Admission gate barrier */}
      <rect x="188" y="118" width="68" height="9" rx="4.5" fill="#ef4444" {...ST_THIN} />
      <line x1="204" y1="118" x2="212" y2="127" stroke="#ffffff" strokeWidth="3" />
      <line x1="226" y1="118" x2="234" y2="127" stroke="#ffffff" strokeWidth="3" />
      <DirectionArrow x1={222} y1={152} x2={222} y2={100} color="#16a34a" width={3.2} head={8} />

      {/* Ticket booth with price plaque in center */}
      <rect x="92" y="72" width="66" height="92" rx="6" fill="#ffffff" {...ST} />
      <path d="M 86 72 L 96 52 L 154 52 L 164 72 Z" fill="#285bcc" {...ST} />
      <rect x="104" y="84" width="42" height="32" rx="4" fill="#dbeafe" {...ST_THIN} />
      <rect x="100" y="124" width="50" height="26" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="125" y="142" textAnchor="middle" fill="#92400e" fontSize="15" fontWeight="800">$10</text>

      {/* Hand paying bill & coin toward booth */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="44" y="88" width="40" height="22" rx="4" fill="#4ade80" {...ST_THIN} />
        <circle cx="64" cy="99" r="5" fill="#bbf7d0" />
        <circle cx="82" cy="84" r="10" fill="#fbbf24" {...ST_THIN} />
        <text x="82" y="88" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="800">$</text>
        <path d="M 24 101 L 48 101 C 55 101 55 113 47 113 L 24 113 Z" fill={P.skin} {...ST_THIN} />
        <rect x="-20" y="98" width="48" height="18" rx="3" fill="#285bcc" {...ST_THIN} />
        <rect x="20" y="98" width="8" height="18" rx="2" fill="#e2e8f0" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'exchange rate': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Electronic exchange rate board at top */}
      <rect x="42" y="20" width="220" height="68" rx="12" fill="#0f1d3a" {...ST} />
      <rect x="50" y="28" width="204" height="52" rx="7" fill="#172554" stroke="#3b82f6" strokeWidth="1.5" />
      <text x="98" y="60" textAnchor="middle" fill="#fbbf24" fontSize="17" fontWeight="800">1 : 150</text>
      <line x1="146" y1="36" x2="146" y2="72" stroke="#334155" strokeWidth="1.8" />
      {/* Live rate chart */}
      <polyline
        points="158,66 176,54 192,60 214,40 236,44"
        fill="none"
        stroke="#4ade80"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="236" cy="44" r="9" fill="#4ade80" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <circle cx="236" cy="44" r="4" fill="#4ade80" />

      {/* Left currency medallion */}
      <GroundShadow cx={82} cy={172} rx={30} ry={6} />
      <circle cx="82" cy="136" r="28" fill="#fbbf24" {...ST} />
      <circle cx="82" cy="136" r="21" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
      <text x="82" y="145" textAnchor="middle" fill="#92400e" fontSize="25" fontWeight="800">$</text>

      {/* Right currency medallion */}
      <GroundShadow cx={222} cy={172} rx={30} ry={6} />
      <circle cx="222" cy="136" r="28" fill="#3b82f6" {...ST} />
      <circle cx="222" cy="136" r="21" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.8" />
      <text x="222" y="145" textAnchor="middle" fill="#1e3a8a" fontSize="24" fontWeight="800">€</text>

      {/* Spinning two-way conversion cycle in center */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 136px' }}>
        <path d="M 130 128 A 24 24 0 0 1 174 128" stroke="#0d9488" strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="177,132 176,120 166,127" fill="#0d9488" />
        <path d="M 174 144 A 24 24 0 0 1 130 144" stroke="#285bcc" strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="127,140 128,152 138,145" fill="#285bcc" />
      </g>
    </VocabSvgCanvas>
  ),

  'guidebook': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={72} ry={9} />
      {/* Colorful chapter index tabs on right edge */}
      <rect x="210" y="44" width="16" height="18" rx="4" fill="#ef4444" {...ST_THIN} />
      <rect x="210" y="68" width="16" height="18" rx="4" fill="#f59e0b" {...ST_THIN} />
      <rect x="210" y="92" width="16" height="18" rx="4" fill="#16a34a" {...ST_THIN} />
      <rect x="210" y="116" width="16" height="18" rx="4" fill="#3b82f6" {...ST_THIN} />

      {/* Page block & silk ribbon bookmark */}
      <rect x="92" y="28" width="122" height="136" rx="8" fill="#f8fafc" {...ST} />
      <path d="M 148 160 L 148 182 L 155 174 L 162 182 L 162 160 Z" fill="#ef4444" {...ST_THIN} />

      {/* Teal front hardcover + darker spine */}
      <rect x="84" y="22" width="122" height="136" rx="9" fill="#0d9488" {...ST} />
      <path d="M 84 31 A 9 9 0 0 1 93 22 L 102 22 L 102 158 L 93 158 A 9 9 0 0 1 84 149 Z" fill="#115e59" {...ST} />

      {/* Polaroid landmark snapshot + compass emblem on cover */}
      <g transform="rotate(-5 154 78)">
        <rect x="118" y="42" width="68" height="58" rx="5" fill="#ffffff" {...ST_THIN} />
        <rect x="124" y="48" width="56" height="38" rx="3" fill="#bae6fd" />
        <polygon points="130,86 148,62 166,86" fill="#3b82f6" />
        <polygon points="148,86 162,68 176,86" fill="#1d4ed8" />
        <circle cx="168" cy="57" r="5" fill="#fbbf24" />
      </g>

      {/* Gold compass badge at bottom of guidebook */}
      <circle cx="154" cy="128" r="16" fill="#fef3c7" {...ST_THIN} />
      <polygon points="154,115 158,128 154,141 150,128" fill="#ef4444" />
      <polygon points="141,128 154,124 167,128 154,132" fill="#285bcc" />
      <circle cx="154" cy="128" r="3" fill={P.ink} />
    </VocabSvgCanvas>
  ),

  'itinerary': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={78} ry={8} />
      {/* Travel clipboard */}
      <rect x="68" y="22" width="168" height="148" rx="14" fill="#b47b4c" {...ST} />
      <rect x="78" y="34" width="148" height="126" rx="8" fill="#ffffff" {...ST_THIN} />
      <rect x="122" y="14" width="60" height="18" rx="6" fill="#cbd5e1" {...ST} />
      <circle cx="152" cy="20" r="3.5" fill="#475569" />

      {/* Vertical dotted route line connecting stops 1 -> 2 -> 3 */}
      <line x1="104" y1="58" x2="104" y2="136" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="4 4" />

      {/* Row 1: Flight */}
      <circle cx="104" cy="58" r="11" fill="#285bcc" {...ST_THIN} />
      <text x="104" y="62" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">1</text>
      <rect x="124" y="48" width="88" height="20" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.6" />
      <MiniJet x={140} y={58} rotate={0} scale={0.62} />
      <line x1="160" y1="58" x2="200" y2="58" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />

      {/* Row 2: Sightseeing camera */}
      <circle cx="104" cy="97" r="11" fill="#0d9488" {...ST_THIN} />
      <text x="104" y="101" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">2</text>
      <rect x="124" y="87" width="88" height="20" rx="5" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1.6" />
      <rect x="132" y="92" width="16" height="11" rx="2.5" fill="#0d9488" />
      <circle cx="140" cy="97.5" r="3" fill="#ffffff" />
      <line x1="158" y1="97" x2="198" y2="97" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />

      {/* Row 3: Hotel stay */}
      <circle cx="104" cy="136" r="11" fill="#f59e0b" {...ST_THIN} />
      <text x="104" y="140" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">3</text>
      <rect x="124" y="126" width="88" height="20" rx="5" fill="#fffbeb" stroke="#fde68a" strokeWidth="1.6" />
      <path d="M 132 141 L 132 132 M 132 138 L 148 138 L 148 141" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="136" cy="134" r="2.5" fill="#f59e0b" />
      <line x1="158" y1="136" x2="194" y2="136" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />

      {/* Animated schedule progress pointer */}
      <g className="vv-box vv-anim-slide-down">
        <polygon points="84,92 91,97 84,102" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'leg of a trip / leg of a journey': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Subtle map backdrop contours */}
      <path d="M 12 152 Q 56 112 96 138 T 178 124 T 292 148 L 292 180 L 12 180 Z" fill="#dbeafe" opacity="0.65" />
      <rect x="18" y="20" width="268" height="152" rx="14" fill="none" stroke="#cbd5e1" strokeWidth="2" />

      {/* Muted Leg 1 (Node A -> Node B) and Leg 3 (Node C -> Node D) */}
      <line x1="46" y1="132" x2="104" y2="74" stroke="#94a3b8" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
      <line x1="202" y1="74" x2="258" y2="130" stroke="#94a3b8" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />

      {/* Highlighted SINGLE LEG (Node B -> Node C) */}
      <line x1="104" y1="74" x2="202" y2="74" stroke="#fde047" strokeWidth="14" strokeLinecap="round" opacity="0.7" />
      <line x1="104" y1="74" x2="202" y2="74" stroke="#285bcc" strokeWidth="4.2" strokeLinecap="round" />

      {/* Animated plane traversing just the highlighted leg */}
      <g className="vv-box vv-anim-slide-right">
        <MiniJet x={152} y={74} rotate={0} scale={0.95} />
      </g>

      {/* Endpoints: muted outer stops, vibrant middle leg endpoints */}
      <circle cx="46" cy="132" r="8" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="258" cy="130" r="8" fill="#cbd5e1" {...ST_THIN} />

      <circle cx="104" cy="74" r="16" fill="#3b82f6" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <circle cx="202" cy="74" r="16" fill="#3b82f6" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <circle cx="104" cy="74" r="9.5" fill="#285bcc" {...ST} />
      <circle cx="104" cy="74" r="4" fill="#ffffff" />
      <circle cx="202" cy="74" r="9.5" fill="#285bcc" {...ST} />
      <circle cx="202" cy="74" r="4" fill="#ffffff" />

      {/* Bold bracket & focal arrow isolating this one segment */}
      <path
        d="M 104 98 L 104 112 L 202 112 L 202 98"
        stroke="#ef4444"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <DirectionArrow x1={153} y1={144} x2={153} y2={118} color="#ef4444" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  'passport': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={170} rx={74} ry={9} />
      {/* Inner visa page fanned out on left with colorful arrival stamps */}
      <g transform="rotate(-10 132 96)">
        <rect x="74" y="28" width="108" height="138" rx="9" fill="#fefce8" {...ST} />
        <circle cx="108" cy="68" r="18" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="4 2" />
        <MiniJet x={108} y={68} rotate={-25} scale={0.55} body="#fecaca" wing="#ef4444" />
        <rect x="92" y="104" width="38" height="24" rx="4" fill="none" stroke="#0d9488" strokeWidth="2.2" />
        <StarFourPoint cx={111} cy={116} r={6} fill="#14b8a6" />
      </g>

      {/* Classic royal-navy hardcover biometric passport */}
      <g transform="rotate(4 168 98)">
        <rect x="114" y="26" width="110" height="140" rx="10" fill="#1e3a8a" {...ST} />
        <line x1="126" y1="27" x2="126" y2="165" stroke="#172554" strokeWidth="2.4" />
        {/* Gold foil bars */}
        <line x1="144" y1="46" x2="202" y2="46" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        <line x1="152" y1="53" x2="194" y2="53" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />

        {/* Gold wireframe globe */}
        <circle cx="173" cy="94" r="24" fill="none" stroke="#fbbf24" strokeWidth="2.2" />
        <ellipse cx="173" cy="94" rx="11" ry="24" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
        <line x1="149" y1="94" x2="197" y2="94" stroke="#fbbf24" strokeWidth="1.8" />
        <path d="M 153 82 Q 173 87 193 82" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
        <path d="M 153 106 Q 173 101 193 106" fill="none" stroke="#fbbf24" strokeWidth="1.6" />

        {/* Biometric e-passport chip symbol */}
        <rect x="159" y="136" width="28" height="16" rx="3" fill="none" stroke="#fbbf24" strokeWidth="2" />
        <circle cx="173" cy="144" r="4.5" fill="none" stroke="#fbbf24" strokeWidth="2" />
        <line x1="159" y1="144" x2="168" y2="144" stroke="#fbbf24" strokeWidth="1.8" />
        <line x1="178" y1="144" x2="187" y2="144" stroke="#fbbf24" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'ticket': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={160} rx={98} ry={9} />
      {/* Secondary blue boarding ticket peeking behind */}
      <g transform="rotate(5 152 94)">
        <rect x="52" y="50" width="200" height="84" rx="8" fill="#93c5fd" {...ST} />
      </g>

      {/* Main notched golden-amber perforated ticket */}
      <g transform="rotate(-6 152 96)">
        <path
          d="M 44 52 L 194 52 A 9 9 0 0 0 212 52 L 258 52 L 258 84 A 12 12 0 0 0 258 108 L 258 140 L 212 140 A 9 9 0 0 0 194 140 L 44 140 L 44 108 A 12 12 0 0 0 44 84 Z"
          fill="#fbbf24"
          {...ST}
        />
        <rect x="58" y="64" width="132" height="64" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        {/* Perforation tear line */}
        <line x1="203" y1="63" x2="203" y2="129" stroke={P.ink} strokeWidth="2.2" strokeDasharray="4 4" />

        {/* Emblem + seat number on left ticket face */}
        <circle cx="88" cy="96" r="19" fill="#285bcc" {...ST_THIN} />
        <StarFourPoint cx={88} cy={96} r={10} fill="#fde047" />
        <line x1="118" y1="80" x2="174" y2="80" stroke="#92400e" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="118" y1="93" x2="160" y2="93" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="118" y="103" width="34" height="17" rx="4" fill="#ef4444" />
        <text x="135" y="116" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">12</text>

        {/* Barcode on right stub */}
        {[216, 222, 226, 233, 238, 244].map((bx, idx) => (
          <line
            key={bx}
            x1={bx}
            y1="68"
            x2={bx}
            y2="124"
            stroke={P.ink}
            strokeWidth={idx % 2 === 0 ? '2.8' : '1.6'}
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'travel': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#f4f8fd" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />

      {/* Curved Earth horizon */}
      <circle cx="152" cy="248" r="132" fill="#38bdf8" {...ST} />
      <path d="M 58 158 Q 108 134 156 154 T 248 160 L 236 188 L 68 188 Z" fill="#4ade80" />

      {/* Orbital journey arc + soaring airplane */}
      <path d="M 38 118 Q 146 18 264 78" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="6 5" strokeLinecap="round" />
      <g className="vv-box vv-anim-float">
        <MiniJet x={208} y={54} rotate={14} scale={1.15} />
      </g>

      {/* Rolling hardshell suitcase + explorer sunhat */}
      <GroundShadow cx={108} cy={166} rx={38} ry={7} />
      <path d="M 96 76 L 96 52 L 120 52 L 120 76" fill="none" stroke={P.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="91" y="48" width="34" height="7" rx="3.5" fill="#334155" {...ST_THIN} />
      <rect x="78" y="74" width="60" height="80" rx="11" fill="#ef4444" {...ST} />
      <line x1="94" y1="84" x2="94" y2="144" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="108" y1="84" x2="108" y2="144" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="122" y1="84" x2="122" y2="144" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" />
      {/* Travel stickers on suitcase */}
      <circle cx="96" cy="104" r="7" fill="#fde047" {...ST_THIN} />
      <rect x="112" y="116" width="16" height="11" rx="2" fill="#38bdf8" transform="rotate(-12 120 121)" {...ST_THIN} />
      <circle cx="90" cy="160" r="6" fill="#1e293b" {...ST_THIN} />
      <circle cx="126" cy="160" r="6" fill="#1e293b" {...ST_THIN} />

      {/* Compass rose top-left */}
      <circle cx="52" cy="48" r="18" fill="#ffffff" {...ST_THIN} />
      <polygon points="52,33 56,48 52,63 48,48" fill="#ef4444" />
      <polygon points="37,48 52,44 67,48 52,52" fill="#285bcc" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Sightseeing and destinations (12 terms)
     ======================================================================== */
  'check something out / check out something': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.52" />
        </linearGradient>
      </defs>
      <GroundShadow cx={156} cy={170} rx={110} ry={8} />

      {/* Spotlight cone highlighting the intriguing find */}
      <polygon points="122,94 206,42 268,42 268,158 206,158" fill={`url(#${uid}-beam)`} />

      {/* Ornate hidden statue / amphora on pedestal being checked out */}
      <circle cx="228" cy="96" r="36" fill="#fbbf24" opacity="0.26" className="vv-box vv-anim-pulse-ring" />
      <rect x="204" y="132" width="48" height="32" rx="4" fill="#cbd5e1" {...ST} />
      <path
        d="M 218 72 L 238 72 L 234 84 C 248 92 246 118 236 132 L 220 132 C 210 118 208 92 222 84 Z"
        fill="#0d9488"
        {...ST}
      />
      <path d="M 216 88 C 204 88 204 106 214 108" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <path d="M 240 88 C 252 88 252 106 242 108" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <StarFourPoint cx={256} cy={62} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={198} cy={68} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Curious traveler leaning in with magnifying glass */}
      <rect x="44" y="102" width="18" height="32" rx="6" fill="#f59e0b" {...ST_THIN} />
      <path d="M 58 164 L 66 134 L 84 134 L 92 164" stroke={P.ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 60 100 C 62 96 86 96 90 104 L 86 136 L 62 136 Z" fill="#285bcc" {...ST} />
      <circle cx="78" cy="78" r="15" fill={P.skin} {...ST} />
      <path d="M 64 74 A 15 12 0 0 1 94 74 Z" fill="#ef4444" {...ST_THIN} />
      <circle cx="84" cy="78" r="2.2" fill={P.ink} />
      {/* Extended outlined sleeve, hand & magnifying glass */}
      <path d="M 84 108 L 112 98" stroke={P.ink} strokeWidth="10.5" strokeLinecap="round" />
      <path d="M 84 108 L 112 98" stroke="#285bcc" strokeWidth="6.5" strokeLinecap="round" />
      <line x1="114" y1="98" x2="129" y2="87" stroke={P.ink} strokeWidth="7.5" strokeLinecap="round" />
      <line x1="114" y1="98" x2="129" y2="87" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      <circle cx="114" cy="98" r="5.2" fill={P.skin} {...ST_THIN} />
      <circle cx="142" cy="78" r="17" fill="#e0f2fe" fillOpacity="0.7" {...ST} />

      {/* Bouncing curiosity exclamation badge */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="116" cy="48" r="13" fill="#ef4444" {...ST_THIN} />
        <text x="116" y="54" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800">!</text>
      </g>
      <DirectionArrow x1={164} y1={96} x2={194} y2={96} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'local': () => (
    <VocabSvgCanvas bg="#fef9f0">
      {/* Highlighted local community territory oval on ground */}
      <ellipse cx="144" cy="158" rx="112" ry="22" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" strokeDasharray="6 4" />

      {/* Traditional neighborhood shopfront & lantern */}
      <rect x="40" y="56" width="114" height="98" rx="6" fill="#fffbeb" {...ST} />
      <polygon points="32,58 97,32 162,58" fill="#d97706" {...ST} />
      {/* Striped market awning */}
      <path d="M 36 58 L 158 58 L 152 78 L 42 78 Z" fill="#16a34a" {...ST_THIN} />
      <rect x="62" y="58" width="22" height="20" fill="#ffffff" />
      <rect x="108" y="58" width="22" height="20" fill="#ffffff" />
      {/* Crate of fresh local oranges */}
      <rect x="52" y="122" width="46" height="28" rx="3" fill="#b47b4c" {...ST_THIN} />
      <circle cx="63" cy="118" r="7" fill="#f97316" {...ST_THIN} />
      <circle cx="75" cy="116" r="7" fill="#fb923c" {...ST_THIN} />
      <circle cx="87" cy="118" r="7" fill="#f97316" {...ST_THIN} />

      {/* Warm swaying street lantern */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '170px 58px' }}>
        <line x1="170" y1="58" x2="170" y2="70" stroke={P.ink} strokeWidth="2" />
        <ellipse cx="170" cy="82" rx="10" ry="13" fill="#ef4444" {...ST_THIN} />
        <line x1="164" y1="95" x2="176" y2="95" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Friendly local shopkeeper in apron */}
      <circle cx="132" cy="96" r="14" fill={P.skin} {...ST} />
      <path d="M 120 90 Q 132 78 144 90" fill="#1e293b" />
      <path d="M 128 101 Q 132 105 136 101" stroke={P.ink} strokeWidth="2" strokeLinecap="round" />
      <rect x="116" y="110" width="32" height="44" rx="8" fill="#3b82f6" {...ST} />
      <rect x="120" y="116" width="24" height="38" rx="4" fill="#ffffff" {...ST_THIN} />
      <path d="M 146 118 L 156 112" stroke={P.ink} strokeWidth="10" strokeLinecap="round" />
      <path d="M 146 118 L 156 112" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" />
      <path d="M 156 112 L 164 105" stroke={P.ink} strokeWidth="8.5" strokeLinecap="round" />
      <path d="M 156 112 L 164 105" stroke={P.skin} strokeWidth="4.8" strokeLinecap="round" />
      <circle cx="165" cy="104" r="4.6" fill={P.skin} {...ST_THIN} />

      {/* Neighborhood location pin badge on right */}
      <circle cx="236" cy="78" r="28" fill="#22c55e" opacity="0.25" className="vv-box vv-anim-pulse-ring" />
      <MapPin cx={236} cy={72} r={20} fill="#16a34a" />
      <polygon points="236,62 226,71 246,71" fill="#16a34a" />
      <rect x="230" y="71" width="12" height="9" fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'look around': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <radialGradient id={`${uid}-gaze`} cx="0.5" cy="1" r="0.9">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.03" />
        </radialGradient>
      </defs>
      {/* Left scenic gabled town building */}
      <rect x="20" y="64" width="54" height="94" rx="4" fill="#fed7aa" {...ST} />
      <polygon points="16,64 47,36 78,64" fill="#ea580c" {...ST} />
      <rect x="34" y="80" width="12" height="16" rx="2" fill="#bae6fd" {...ST_THIN} />
      <rect x="52" y="80" width="12" height="16" rx="2" fill="#bae6fd" {...ST_THIN} />
      <rect x="38" y="122" width="18" height="36" rx="9" fill="#9a3412" {...ST_THIN} />

      {/* Right scenic clock tower & cafe tree */}
      <rect x="230" y="52" width="52" height="106" rx="4" fill="#dbeafe" {...ST} />
      <polygon points="226,52 256,24 286,52" fill="#285bcc" {...ST} />
      <circle cx="256" cy="74" r="12" fill="#ffffff" {...ST_THIN} />
      <polyline points="256,67 256,74 261,77" fill="none" stroke={P.ink} strokeWidth="2" strokeLinecap="round" />
      <circle cx="222" cy="128" r="18" fill="#4ade80" {...ST_THIN} />
      <line x1="222" y1="142" x2="222" y2="158" stroke="#78350f" strokeWidth="4" />

      {/* Panoramic curved sight-line arc */}
      <path d="M 84 62 A 84 68 0 0 1 220 62" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="5 5" />
      <DirectionArrow x1={102} y1={52} x2={84} y2={62} color="#285bcc" width={2.8} head={7} />
      <DirectionArrow x1={202} y1={52} x2={220} y2={62} color="#285bcc" width={2.8} head={7} />

      {/* Sweeping gaze cone pivoting left & right from traveler */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 112px' }}>
        <path d="M 152 112 L 112 38 A 62 62 0 0 1 192 38 Z" fill={`url(#${uid}-gaze)`} />
        <line x1="152" y1="112" x2="152" y2="42" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="4 4" />
      </g>

      {/* Traveler in plaza center */}
      <GroundShadow cx={152} cy={168} rx={36} ry={7} />
      <rect x="134" y="120" width="36" height="44" rx="10" fill="#0d9488" {...ST} />
      <rect x="138" y="126" width="28" height="24" rx="6" fill="#f59e0b" {...ST_THIN} />
      <circle cx="152" cy="100" r="15" fill={P.skin} {...ST} />
      <path d="M 136 96 A 16 12 0 0 1 168 96 Z" fill="#285bcc" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'museum': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={124} ry={8} />
      {/* Classical stone steps */}
      <rect x="30" y="158" width="244" height="10" rx="3" fill="#cbd5e1" {...ST} />
      <rect x="40" y="148" width="224" height="10" rx="3" fill="#e2e8f0" {...ST} />

      {/* Museum main hall & gallery bays */}
      <rect x="48" y="64" width="208" height="84" fill="#f8fafc" {...ST} />

      {/* Framed paintings in left & right gallery alcoves */}
      <rect x="70" y="84" width="32" height="40" rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="2.6" />
      <circle cx="86" cy="98" r="7" fill="#ef4444" />
      <path d="M 74 120 Q 86 106 98 120 Z" fill="#285bcc" />

      <rect x="202" y="84" width="32" height="40" rx="3" fill="#dbeafe" stroke="#b45309" strokeWidth="2.6" />
      <polygon points="206,120 218,96 230,120" fill="#16a34a" />
      <circle cx="224" cy="94" r="4.5" fill="#fbbf24" />

      {/* Central archway with classical sculpture on plinth */}
      <path d="M 124 148 L 124 94 A 28 26 0 0 1 180 94 L 180 148 Z" fill="#fef9c3" {...ST} />
      <rect x="142" y="122" width="20" height="26" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="152" cy="100" r="8" fill="#ffffff" {...ST_THIN} />
      <path d="M 141 122 C 141 110 163 110 163 122 Z" fill="#ffffff" {...ST_THIN} />

      {/* Four fluted Ionic columns */}
      {[54, 108, 184, 238].map((cx) => (
        <g key={cx}>
          <rect x={cx} y="68" width="12" height="80" fill="#ffffff" {...ST} />
          <rect x={cx - 3} y="64" width="18" height="6" rx="2" fill="#e2e8f0" {...ST_THIN} />
          <rect x={cx - 3} y="142" width="18" height="6" rx="2" fill="#e2e8f0" {...ST_THIN} />
        </g>
      ))}

      {/* Classical triangular pediment roof */}
      <rect x="40" y="56" width="224" height="8" rx="2" fill="#e2e8f0" {...ST} />
      <polygon points="34,56 152,18 270,56" fill="#f1f5f9" {...ST} />
      <polygon points="56,51 152,25 248,51" fill="#dbeafe" stroke="#94a3b8" strokeWidth="1.6" />
      <circle cx="152" cy="41" r="7" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'off the beaten path / off the beaten track': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Lush hills backdrop */}
      <path d="M 0 112 Q 110 86 210 104 T 304 88 L 304 192 L 0 192 Z" fill="#bbf7d0" />

      {/* Crowded straight paved highway on the left ("the beaten path") */}
      <polygon points="18,192 84,32 126,32 76,192" fill="#94a3b8" {...ST} />
      <line x1="50" y1="184" x2="104" y2="38" stroke="#f8fafc" strokeWidth="2.4" strokeDasharray="8 7" />
      {/* Dense crowd dots along main road */}
      {[[54, 156], [68, 144], [64, 122], [78, 112], [76, 88], [90, 76], [92, 54]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4.5" fill="#475569" />
      ))}

      {/* Narrow winding woodland footpath branching RIGHT to hidden gem */}
      <path
        d="M 84 134 C 138 138 152 102 194 104 C 224 105 234 82 252 74"
        stroke="#d97706"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M 84 134 C 138 138 152 102 194 104 C 224 105 234 82 252 74"
        stroke="#fef3c7"
        strokeWidth="2"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />

      {/* Pine forest framing the quiet trail */}
      {[[154, 88, 0.85], [186, 152, 0.95], [224, 138, 0.9], [206, 66, 0.8]].map(([tx, ty, sc], idx) => (
        <g key={idx} transform={`translate(${tx}, ${ty}) scale(${sc})`}>
          <rect x="-3" y="-6" width="6" height="10" fill="#78350f" />
          <polygon points="0,-38 -16,-6 16,-6" fill="#15803d" {...ST_THIN} />
          <polygon points="0,-48 -12,-22 12,-22" fill="#16a34a" {...ST_THIN} />
        </g>
      ))}

      {/* Serene hidden turquoise pond + cabin at end of secret path */}
      <ellipse cx="258" cy="70" rx="26" ry="13" fill="#2dd4bf" {...ST_THIN} />
      <polygon points="244,54 258,36 272,54" fill="#f59e0b" {...ST_THIN} />
      <StarFourPoint cx={278} cy={38} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={236} cy={34} r={5.5} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Bold animated arrow diverging off the main road */}
      <g className="vv-box vv-anim-float">
        <path d="M 78 148 Q 118 154 152 126" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <DirectionArrow x1={136} y1={139} x2={154} y2={124} color="#ef4444" width={3.6} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  'sightseeing': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <path d="M 0 148 Q 152 132 304 148 L 304 192 L 0 192 Z" fill="#bbf7d0" {...ST_THIN} />

      {/* Iconic multi-tier red pagoda monument on right */}
      <rect x="210" y="122" width="44" height="28" fill="#fef3c7" {...ST} />
      <path d="M 196 124 Q 232 114 268 124 L 260 112 L 204 112 Z" fill="#ef4444" {...ST} />
      <rect x="214" y="92" width="36" height="20" fill="#fef3c7" {...ST} />
      <path d="M 202 94 Q 232 84 262 94 L 254 82 L 210 82 Z" fill="#ef4444" {...ST} />
      <rect x="218" y="64" width="28" height="18" fill="#fef3c7" {...ST} />
      <path d="M 208 66 Q 232 58 256 66 L 248 54 L 216 54 Z" fill="#ef4444" {...ST} />
      <line x1="232" y1="34" x2="232" y2="54" stroke={P.ink} strokeWidth="3" strokeLinecap="round" />
      <circle cx="232" cy="42" r="4" fill="#fbbf24" />

      {/* Tourist taking photos on left */}
      <GroundShadow cx={82} cy={168} rx={34} ry={7} />
      <rect x="64" y="114" width="36" height="50" rx="10" fill="#3b82f6" {...ST} />
      <line x1="68" y1="118" x2="96" y2="154" stroke="#1e293b" strokeWidth="3" />
      <circle cx="82" cy="88" r="16" fill={P.skin} {...ST} />
      {/* Sunhat */}
      <ellipse cx="82" cy="76" rx="26" ry="6" fill="#fde68a" {...ST_THIN} />
      <path d="M 66 76 A 16 13 0 0 1 98 76 Z" fill="#fbbf24" {...ST_THIN} />
      {/* Raised arm & hand holding camera */}
      <path d="M 94 122 L 108 118 L 105 105" fill="none" stroke={P.ink} strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 94 122 L 108 118 L 105 105" fill="none" stroke="#3b82f6" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Camera held up + bright flash */}
      <rect x="94" y="88" width="26" height="18" rx="4" fill="#1e293b" {...ST_THIN} />
      <circle cx="107" cy="97" r="5.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.6" />
      <circle cx="104" cy="105" r="4.8" fill={P.skin} {...ST_THIN} />
      <StarFourPoint cx={130} cy={86} r={11} fill="#fde047" className="vv-anim-twinkle" />

      {/* Floating instant photo snapshot in center */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(-8 154 54)">
          <rect x="132" y="28" width="44" height="50" rx="4" fill="#ffffff" {...ST_THIN} />
          <rect x="137" y="33" width="34" height="32" rx="2" fill="#dbeafe" />
          <polygon points="144,62 154,40 164,62" fill="#ef4444" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'souvenir': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-globe`}>
          <circle cx="116" cy="92" r="46" />
        </clipPath>
      </defs>
      <GroundShadow cx={154} cy={168} rx={104} ry={9} />

      {/* Souvenir gift bag + scenic postcard on right */}
      <rect x="188" y="72" width="76" height="86" rx="6" fill="#fca5a5" {...ST} />
      <path d="M 208 72 A 18 18 0 0 1 244 72" fill="none" stroke="#be123c" strokeWidth="3" />
      <g transform="rotate(8 232 64)">
        <rect x="198" y="36" width="58" height="42" rx="4" fill="#ffffff" {...ST_THIN} />
        <rect x="203" y="41" width="48" height="32" rx="2" fill="#bae6fd" />
        <circle cx="238" cy="50" r="5" fill="#fbbf24" />
        <path d="M 203 68 Q 226 56 251 68 L 251 73 L 203 73 Z" fill="#4ade80" />
      </g>
      {/* Heart souvenir keychain */}
      <path
        d="M 226 126 C 210 114 212 98 221 98 C 225 98 226 103 226 105 C 226 103 227 98 231 98 C 240 98 242 114 226 126 Z"
        fill="#ef4444"
        {...ST_THIN}
      />

      {/* Classic glass landmark snowglobe on left */}
      <circle cx="116" cy="92" r="46" fill="#dbeafe" />
      <g clipPath={`url(#${uid}-globe)`}>
        <ellipse cx="116" cy="132" rx="46" ry="14" fill="#ffffff" />
        {/* Mini landmark tower inside globe */}
        <polygon points="116,56 102,126 130,126" fill="#f59e0b" {...ST_THIN} />
        <line x1="107" y1="102" x2="125" y2="102" stroke={P.ink} strokeWidth="2" />
        <circle cx="94" cy="68" r="3.5" fill="#ffffff" className="vv-anim-snow" />
        <circle cx="134" cy="64" r="4" fill="#ffffff" className="vv-anim-snow-2" />
        <circle cx="114" cy="76" r="3" fill="#ffffff" className="vv-anim-snow-3" />
      </g>
      <circle cx="116" cy="92" r="46" fill="none" {...ST} />
      <path d="M 82 74 A 36 36 0 0 1 112 54" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />

      {/* Carved wooden snowglobe pedestal */}
      <path d="M 76 130 L 156 130 L 164 158 L 68 158 Z" fill="#85532c" {...ST} />
      <rect x="96" y="139" width="40" height="11" rx="3" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'stop off': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Main road with brief detour loop into roadside cafe */}
      <path
        d="M 28 138 L 96 138 C 116 138 114 84 152 84 C 190 84 188 138 208 138 L 276 138"
        stroke="#cbd5e1"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 28 138 L 96 138 C 116 138 114 84 152 84 C 190 84 188 138 208 138 L 276 138"
        stroke="#285bcc"
        strokeWidth="2.8"
        strokeDasharray="6 5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Start dot on left, Final destination flag on right */}
      <circle cx="32" cy="138" r="9" fill="#285bcc" {...ST} />
      <circle cx="32" cy="138" r="3.5" fill="#ffffff" />
      <DirectionArrow x1={236} y1={138} x2={264} y2={138} color="#285bcc" width={3} head={7} />
      <line x1="274" y1="104" x2="274" y2="142" stroke={P.ink} strokeWidth="3" strokeLinecap="round" />
      <polygon points="274,104 294,112 274,120" fill="#ef4444" {...ST_THIN} />

      {/* Cozy pit-stop cafe at top of intermediate detour */}
      <circle cx="152" cy="54" r="28" fill="#fbbf24" opacity="0.25" className="vv-box vv-anim-pulse-ring" />
      <rect x="122" y="34" width="60" height="40" rx="8" fill="#ffffff" {...ST} />
      <path d="M 118 38 L 186 38 L 182 48 L 122 48 Z" fill="#f97316" {...ST_THIN} />
      {/* Warm coffee cup + steam inside stopover badge */}
      <path d="M 140 54 L 160 54 L 157 68 L 143 68 Z" fill="#f59e0b" {...ST_THIN} />
      <path d="M 160 57 A 4 4 0 0 1 160 65" stroke={P.ink} strokeWidth="2" />
      <path d="M 146 49 Q 144 43 148 39" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 154 49 Q 152 43 156 39" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Parked traveler car taking a short break */}
      <rect x="134" y="80" width="36" height="14" rx="5" fill="#0d9488" {...ST_THIN} />
      <path d="M 140 80 L 145 72 L 159 72 L 164 80 Z" fill="#99f6e4" {...ST_THIN} />
      <circle cx="142" cy="95" r="4" fill="#1e293b" />
      <circle cx="162" cy="95" r="4" fill="#1e293b" />
    </VocabSvgCanvas>
  ),

  'tour': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Multi-stop sightseeing loop route in background */}
      <path d="M 46 64 Q 152 24 256 62" stroke="#94a3b8" strokeWidth="2.4" strokeDasharray="5 5" />
      {[[52, 62, '1'], [152, 42, '2'], [252, 62, '3']].map(([cx, cy, num]) => (
        <g key={num}>
          <circle cx={cx} cy={cy} r="11" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
          <text x={cx} y={cy + 4} textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="800">{num}</text>
        </g>
      ))}

      {/* Winding park path */}
      <path d="M 0 150 Q 152 134 304 152 L 304 192 L 0 192 Z" fill="#dcfce7" {...ST_THIN} />

      {/* Three followers walking in a group */}
      {[56, 98, 140].map((fx, i) => (
        <g key={fx}>
          <GroundShadow cx={fx} cy={166} rx={16} ry={4.5} />
          <circle cx={fx} cy="112" r="11" fill={P.skin} {...ST} />
          <rect
            x={fx - 12}
            y="124"
            width="24"
            height="36"
            rx="8"
            fill={i === 0 ? '#3b82f6' : i === 1 ? '#10b981' : '#8b5cf6'}
            {...ST}
          />
        </g>
      ))}

      {/* Tour guide in front holding raised triangular flag */}
      <GroundShadow cx={216} cy={168} rx={22} ry={6} />
      <circle cx="216" cy="100" r="14" fill={P.skin} {...ST} />
      <path d="M 201 96 A 15 11 0 0 1 231 96 Z" fill="#f59e0b" {...ST_THIN} />
      <rect x="200" y="114" width="32" height="46" rx="9" fill="#285bcc" {...ST} />
      <path d="M 202 124 L 186 108" stroke="#285bcc" strokeWidth="6.5" strokeLinecap="round" />

      {/* Waving tour guide flag */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '186px 108px' }}>
        <line x1="186" y1="108" x2="186" y2="56" stroke={P.ink} strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="186,58 220,68 186,78" fill="#ef4444" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'tourism': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Orbital hospitality & travel ring */}
      <ellipse cx="152" cy="98" rx="108" ry="62" fill="none" stroke="#93c5fd" strokeWidth="2.2" strokeDasharray="6 5" />

      {/* Central Earth globe */}
      <GroundShadow cx={152} cy={166} rx={52} ry={8} />
      <circle cx="152" cy="98" r="44" fill="#38bdf8" {...ST} />
      <path d="M 122 82 Q 142 68 156 84 T 182 88 Q 176 112 158 118 T 126 108 Z" fill="#4ade80" {...ST_THIN} />
      <path d="M 142 126 Q 158 122 170 134 A 42 42 0 0 1 138 138 Z" fill="#86efac" />

      {/* Quadrant 1 (Top-left): Starred resort hotel */}
      <rect x="38" y="34" width="38" height="40" rx="4" fill="#ffffff" {...ST_THIN} />
      <rect x="44" y="26" width="26" height="10" rx="2" fill="#f59e0b" {...ST_THIN} />
      {[46, 57, 68].map((wx) => (
        <rect key={wx} x={wx - 3} y="44" width="6" height="8" rx="1" fill="#3b82f6" />
      ))}
      <rect x="52" y="58" width="10" height="16" fill="#285bcc" />

      {/* Quadrant 2 (Top-right): Jet airliner */}
      <g className="vv-box vv-anim-float">
        <MiniJet x={242} y={46} rotate={18} scale={0.95} />
      </g>

      {/* Quadrant 3 (Bottom-left): Sunny beach umbrella & island */}
      <ellipse cx="58" cy="154" rx="24" ry="8" fill="#fde68a" {...ST_THIN} />
      <line x1="58" y1="126" x2="54" y2="152" stroke="#78350f" strokeWidth="2.6" />
      <path d="M 38 130 A 20 16 0 0 1 78 130 Z" fill="#ef4444" {...ST_THIN} />

      {/* Quadrant 4 (Bottom-right): Cruise ship on waves */}
      <path d="M 218 144 L 272 144 L 264 156 L 224 156 Z" fill="#ffffff" {...ST_THIN} />
      <rect x="228" y="134" width="28" height="10" rx="2" fill="#dbeafe" {...ST_THIN} />
      <rect x="236" y="126" width="8" height="8" fill="#ef4444" {...ST_THIN} />
      <path d="M 214 160 Q 230 155 246 160 T 278 160" stroke="#0284c7" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'tourist attraction': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-glow`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Upward spotlight beams framing famous monument */}
      <polygon points="98,154 64,20 116,20 132,154" fill={`url(#${uid}-glow)`} />
      <polygon points="206,154 188,20 240,20 206,154" fill={`url(#${uid}-glow)`} />

      <GroundShadow cx={152} cy={166} rx={118} ry={9} />
      {/* Grand triumphal arch & golden spire monument in center */}
      <polygon points="152,22 142,54 162,54" fill="#fbbf24" {...ST} />
      <rect x="114" y="54" width="76" height="18" rx="3" fill="#fef3c7" {...ST} />
      <path
        d="M 118 72 L 186 72 L 186 156 L 166 156 L 166 106 A 14 14 0 0 0 138 106 L 138 156 L 118 156 Z"
        fill="#fde68a"
        {...ST}
      />
      <StarFourPoint cx={112} cy={36} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={194} cy={38} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Visitors & converging attraction arrows on both sides */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={48} y1={108} x2={98} y2={108} color="#285bcc" width={3.6} head={9} />
      </g>
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={256} y1={108} x2={206} y2={108} color="#285bcc" width={3.6} head={9} />
      </g>

      {[[46, '#ef4444'], [74, '#3b82f6'], [230, '#10b981'], [258, '#8b5cf6']].map(([vx, col]) => (
        <g key={vx}>
          <circle cx={vx} cy="134" r="8.5" fill={P.skin} {...ST_THIN} />
          <rect x={vx - 9} y="143" width="18" height="22" rx="6" fill={col} {...ST_THIN} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'tourist trap': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={176} cy={168} rx={104} ry={9} />
      {/* Garish neon souvenir booth on right */}
      <rect x="148" y="58" width="124" height="104" rx="6" fill="#fbcfe8" {...ST} />
      <polygon points="140,58 210,32 280,58" fill="#ec4899" {...ST} />
      <StarFourPoint cx={152} cy={46} r={6} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={210} cy={26} r={7} fill="#fde047" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={268} cy={46} r={6} fill="#fde047" className="vv-anim-twinkle" />

      {/* Overpriced $99 tag & mass-produced trinkets */}
      <rect x="164" y="88" width="92" height="36" rx="4" fill="#ffffff" {...ST_THIN} />
      {[178, 204, 230].map((tx) => (
        <polygon key={tx} points={`${tx},94 ${tx - 7},120 ${tx + 7},120`} fill="#f59e0b" {...ST_THIN} />
      ))}
      <g transform="rotate(8 248 78)">
        <rect x="220" y="64" width="54" height="28" rx="5" fill="#ef4444" {...ST} />
        <text x="247" y="84" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">$99</text>
      </g>

      {/* Dangling shiny fishhook bait luring tourists */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '112px 16px' }}>
        <line x1="112" y1="16" x2="112" y2="66" stroke="#64748b" strokeWidth="2.4" />
        <path d="M 112 66 L 112 84 A 10 10 0 0 1 92 84 L 96 78" fill="none" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="102" cy="96" r="9" fill="#fbbf24" {...ST_THIN} />
        <text x="102" y="100" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800">$</text>
      </g>

      {/* Bewildered tourist on left losing flying coins */}
      <circle cx="58" cy="104" r="14" fill={P.skin} {...ST} />
      <rect x="42" y="118" width="32" height="44" rx="9" fill="#3b82f6" {...ST} />
      <rect x="52" y="128" width="16" height="11" rx="2" fill="#1e293b" />
      <g className="vv-box vv-anim-slide-up">
        <circle cx="84" cy="122" r="7" fill="#fbbf24" {...ST_THIN} />
        <circle cx="122" cy="114" r="7" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Travel experiences and feelings (12 terms)
     ======================================================================== */
  'culture shock': () => (
    <VocabSvgCanvas bg="#fef3c7">
      {/* Unfamiliar vibrant street surroundings on left & right */}
      <path d="M 12 46 Q 48 34 84 46 L 76 62 L 20 62 Z" fill="#dc2626" {...ST} />
      <rect x="26" y="68" width="24" height="66" rx="4" fill="#fde047" {...ST_THIN} />
      <path d="M 38 78 L 38 86 M 33 94 Q 38 90 43 94 M 34 106 L 42 114 M 42 106 L 34 114" stroke="#b91c1c" strokeWidth="2.4" strokeLinecap="round" />

      <path d="M 220 46 Q 256 34 292 46 L 284 62 L 228 62 Z" fill="#7c3aed" {...ST} />
      <ellipse cx="264" cy="84" rx="12" ry="16" fill="#ef4444" {...ST_THIN} />
      <rect x="234" y="114" width="44" height="22" rx="10" fill="#0d9488" {...ST_THIN} />
      <line x1="242" y1="98" x2="254" y2="116" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="252" y1="96" x2="260" y2="116" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" />

      {/* Shocked wide-eyed newcomer in center */}
      <circle cx="152" cy="88" r="46" fill="#ef4444" opacity="0.2" className="vv-box vv-anim-pulse-ring" />
      <GroundShadow cx={152} cy={172} rx={44} ry={8} />
      {/* Suitcase beside traveler */}
      <rect x="92" y="128" width="28" height="38" rx="5" fill="#64748b" {...ST} />
      <line x1="106" y1="114" x2="106" y2="128" stroke={P.ink} strokeWidth="2.8" />

      <rect x="130" y="120" width="44" height="48" rx="12" fill="#285bcc" {...ST} />
      <circle cx="152" cy="90" r="22" fill={P.skin} {...ST} />
      {/* Wide shocked eyes & open O mouth */}
      <circle cx="144" cy="86" r="5" fill="#ffffff" {...ST_THIN} />
      <circle cx="144" cy="86" r="2.2" fill={P.ink} />
      <circle cx="160" cy="86" r="5" fill="#ffffff" {...ST_THIN} />
      <circle cx="160" cy="86" r="2.2" fill={P.ink} />
      <ellipse cx="152" cy="100" rx="4.5" ry="6" fill="#991b1b" {...ST_THIN} />

      {/* Comic lightning shock bolts */}
      <g className="vv-box vv-anim-shiver">
        <polygon points="116,52 128,66 121,68 131,80 114,68 121,65" fill="#f59e0b" {...ST_THIN} />
        <polygon points="188,52 176,66 183,68 173,80 190,68 183,65" fill="#f59e0b" {...ST_THIN} />
        <text x="152" y="54" textAnchor="middle" fill="#dc2626" fontSize="22" fontWeight="800">?!</text>
      </g>
    </VocabSvgCanvas>
  ),

  'feel homesick': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Rainy foreign night hotel window on left */}
      <rect x="24" y="30" width="84" height="96" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="3" />
      <CrescentMoon cx={50} cy={54} r={11} />
      <polygon points="84,124 76,78 92,78" fill="#334155" />
      <line x1="48" y1="84" x2="42" y2="98" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="72" y1="66" x2="66" y2="80" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="66" y1="30" x2="66" y2="126" stroke="#475569" strokeWidth="2.4" />
      <line x1="24" y1="82" x2="108" y2="82" stroke="#475569" strokeWidth="2.4" />

      {/* Lonely traveler sitting beside suitcase */}
      <rect x="38" y="142" width="32" height="28" rx="5" fill="#64748b" {...ST} />
      <circle cx="108" cy="116" r="16" fill={P.skin} {...ST} />
      {/* Sad eyebrows & downturned mouth */}
      <path d="M 101 112 L 106 114 M 115 112 L 110 114" stroke={P.ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M 103 124 Q 108 120 113 124" stroke={P.ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M 88 170 C 88 136 128 136 128 170 Z" fill="#3b82f6" {...ST} />

      {/* Floating warm thought bubble of cozy home & pulsing heart */}
      <circle cx="136" cy="100" r="4" fill="#f8fafc" opacity="0.85" />
      <circle cx="148" cy="88" r="6.5" fill="#f8fafc" opacity="0.9" />
      <g className="vv-box vv-anim-float">
        <ellipse cx="220" cy="76" rx="64" ry="48" fill="#fffbeb" stroke="#fde68a" strokeWidth="2.6" />
        {/* Heart aura behind house */}
        <g className="vv-box vv-anim-heartbeat">
          <path
            d="M 220 112 C 176 86 182 44 204 44 C 214 44 220 54 220 58 C 220 54 226 44 236 44 C 258 44 264 86 220 112 Z"
            fill="#fecdd3"
            stroke="#f43f5e"
            strokeWidth="2"
          />
        </g>
        {/* Cozy home house */}
        <rect x="202" y="74" width="36" height="26" rx="2" fill="#ffffff" {...ST_THIN} />
        <polygon points="196,75 220,56 244,75" fill="#ef4444" {...ST_THIN} />
        <rect x="215" y="84" width="10" height="16" fill="#f59e0b" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'get away from it all': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Left side: crowded stressful gray city skyscrapers & noise */}
      <rect x="0" y="0" width="104" height="192" fill="#e2e8f0" />
      <rect x="12" y="54" width="28" height="114" fill="#64748b" {...ST_THIN} />
      <rect x="38" y="34" width="32" height="134" fill="#475569" {...ST_THIN} />
      <rect x="66" y="68" width="26" height="100" fill="#64748b" {...ST_THIN} />
      {/* Stress squiggle cloud overhead */}
      <path d="M 22 24 Q 36 12 48 26 T 74 20 T 88 30" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />

      {/* Right side: sunny tranquil turquoise cove & palm island */}
      <SunWithRays cx={256} cy={44} r={17} rayLen={7} />
      <path d="M 104 138 L 304 138 L 304 192 L 104 192 Z" fill="#0ea5e9" />
      <path d="M 208 148 Q 254 120 304 140 L 304 192 L 208 192 Z" fill="#fde68a" {...ST_THIN} />
      {/* Palm tree */}
      <path d="M 264 138 Q 260 106 248 88" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M 248 88 Q 228 84 224 98" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 248 88 Q 266 76 276 90" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 248 88 Q 242 72 256 70" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Escape speedboat + bold arrow leaving the city behind */}
      <DirectionArrow x1={96} y1={96} x2={182} y2={96} color="#0d9488" width={4} head={10} />
      <g className="vv-box vv-anim-slide-right">
        <path d="M 126 134 L 178 134 L 168 146 L 130 146 Z" fill="#ffffff" {...ST} />
        <polygon points="148,108 148,132 168,132" fill="#fbbf24" {...ST_THIN} />
        <path d="M 108 144 Q 118 140 126 144" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'getaway': (uid) => (
    <VocabSvgCanvas bg="#fef3c7">
      <defs>
        <linearGradient id={`${uid}-dusk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="65%" stopColor="#fed7aa" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-dusk)`} />
      <circle cx="236" cy="54" r="22" fill="#fbbf24" opacity="0.85" />

      {/* Serene alpine forest hills & calm lake */}
      <path d="M 0 124 Q 88 94 186 118 T 304 112 L 304 136 L 0 136 Z" fill="#4ade80" {...ST_THIN} />
      <rect x="0" y="134" width="304" height="58" fill="#0284c7" />
      <path d="M 38 156 Q 68 150 98 156 T 158 156" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />

      {/* Cozy wooden A-frame cabin hideaway */}
      <rect x="148" y="64" width="8" height="22" fill="#78350f" {...ST_THIN} />
      <circle cx="152" cy="54" r="5" fill="#ffffff" opacity="0.75" className="vv-anim-steam" />
      <polygon points="132,58 88,134 176,134" fill="#b47b4c" {...ST} />
      <polygon points="132,74 108,118 156,118" fill="#fef08a" {...ST_THIN} />
      <line x1="132" y1="74" x2="132" y2="118" stroke={P.ink} strokeWidth="2" />
      <line x1="118" y1="100" x2="146" y2="100" stroke={P.ink} strokeWidth="2" />

      {/* Wooden dock + weekend duffel bag */}
      <rect x="122" y="134" width="68" height="10" rx="2" fill="#85532c" {...ST_THIN} />
      <line x1="134" y1="144" x2="134" y2="156" stroke="#78350f" strokeWidth="3.5" />
      <line x1="178" y1="144" x2="178" y2="156" stroke="#78350f" strokeWidth="3.5" />
      <rect x="162" y="118" width="26" height="16" rx="6" fill="#ef4444" {...ST_THIN} />
      <path d="M 169 118 A 6 5 0 0 1 181 118" fill="none" stroke={P.ink} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'hopelessly lost': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Tangled looping footpaths going in circles */}
      <path
        d="M 24 164 C 84 128 134 182 156 146 C 178 112 108 106 132 142 C 158 178 238 168 282 138"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="3"
        strokeDasharray="5 5"
      />

      {/* Conflicting multi-way signpost on left */}
      <line x1="62" y1="42" x2="62" y2="164" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
      <polygon points="34,54 84,54 94,62 84,70 34,70" fill="#fbbf24" {...ST_THIN} />
      <polygon points="88,76 38,76 28,84 38,92 88,92" fill="#38bdf8" {...ST_THIN} />
      <polygon points="36,98 82,94 92,101 82,110 36,112" fill="#f87171" {...ST_THIN} />

      {/* Bewildered traveler holding tangled map */}
      <GroundShadow cx={176} cy={170} rx={42} ry={8} />
      <circle cx="176" cy="78" r="16" fill={P.skin} {...ST} />
      <circle cx="170" cy="76" r="2.3" fill={P.ink} />
      <circle cx="182" cy="76" r="2.3" fill={P.ink} />
      <path d="M 170 86 Q 176 82 182 86" stroke={P.ink} strokeWidth="2" strokeLinecap="round" />
      <rect x="154" y="94" width="44" height="68" rx="10" fill="#0d9488" {...ST} />
      {/* Sleeves reaching out to hold unfolded map */}
      <path d="M 156 116 L 136 125" stroke={P.ink} strokeWidth="11" strokeLinecap="round" />
      <path d="M 156 116 L 136 125" stroke="#0d9488" strokeWidth="7" strokeLinecap="round" />
      <path d="M 196 116 L 215 122" stroke={P.ink} strokeWidth="11" strokeLinecap="round" />
      <path d="M 196 116 L 215 122" stroke="#0d9488" strokeWidth="7" strokeLinecap="round" />

      {/* Huge crooked unfolded map */}
      <polygon points="134,102 162,96 184,104 212,96 218,144 190,150 164,142 138,148" fill="#fef3c7" {...ST} />
      <path d="M 146 126 Q 168 108 184 128 T 208 116" fill="none" stroke="#ef4444" strokeWidth="2.4" />
      <line x1="162" y1="96" x2="164" y2="142" stroke="#cbd5e1" strokeWidth="1.8" />
      <line x1="184" y1="104" x2="190" y2="150" stroke="#cbd5e1" strokeWidth="1.8" />
      {/* Hands gripping left & right map edges */}
      <circle cx="136" cy="125" r="5.2" fill={P.skin} {...ST_THIN} />
      <circle cx="215" cy="122" r="5.2" fill={P.skin} {...ST_THIN} />

      {/* Floating question marks + spinning haywire compass */}
      <g className="vv-box vv-anim-float">
        <text x="144" y="56" textAnchor="middle" fill="#ef4444" fontSize="24" fontWeight="800">?</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <text x="206" y="52" textAnchor="middle" fill="#285bcc" fontSize="22" fontWeight="800">?</text>
      </g>
      <circle cx="254" cy="64" r="20" fill="#ffffff" {...ST} />
      <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '254px 64px' }}>
        <polygon points="254,48 258,64 254,80 250,64" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'itchy feet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Open sunny horizon doorway on right calling to travel */}
      <rect x="192" y="26" width="88" height="134" rx="10" fill="#bae6fd" {...ST} />
      <circle cx="256" cy="50" r="10" fill="#fbbf24" />
      <path d="M 192 122 Q 236 106 280 122 L 280 160 L 192 160 Z" fill="#4ade80" />
      <path d="M 222 160 L 236 116 L 246 116 L 254 160 Z" fill="#fde68a" />

      {/* Floating travel-longing thought bubble */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="132" cy="48" rx="42" ry="24" fill="#ffffff" {...ST_THIN} />
        <MiniJet x={132} y={48} rotate={-12} scale={0.9} />
      </g>

      {/* Restless jittering hiking boots in foreground */}
      <GroundShadow cx={104} cy={166} rx={64} ry={8} />
      <g className="vv-box vv-anim-shiver">
        {/* Trouser cuffs */}
        <rect x="58" y="88" width="24" height="36" rx="4" fill="#285bcc" {...ST} />
        <rect x="104" y="82" width="24" height="36" rx="4" fill="#285bcc" {...ST} />
        {/* Left boot */}
        <path d="M 56 122 L 84 122 L 98 142 C 106 146 104 158 94 158 L 54 158 Z" fill="#b47b4c" {...ST} />
        <rect x="54" y="152" width="46" height="7" rx="3" fill="#451a03" />
        {/* Right boot tilted eagerly */}
        <g transform="rotate(-12 126 138)">
          <path d="M 102 116 L 130 116 L 144 136 C 152 140 150 152 140 152 L 100 152 Z" fill="#b47b4c" {...ST} />
          <rect x="100" y="146" width="46" height="7" rx="3" fill="#451a03" />
        </g>
        {/* Tingling motion zigzags & bounce arcs around feet */}
        <path d="M 40 136 L 48 142 L 40 148" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 158 122 L 168 126 L 160 134" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 114 164 Q 134 172 154 160" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="4 3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'look forward to something': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Excited person gazing eagerly right */}
      <GroundShadow cx={76} cy={170} rx={36} ry={7} />
      <rect x="54" y="116" width="44" height="50" rx="12" fill="#285bcc" {...ST} />
      <circle cx="76" cy="88" r="19" fill={P.skin} {...ST} />
      <StarFourPoint cx={70} cy={85} r={4.5} fill="#1e293b" />
      <StarFourPoint cx={84} cy={85} r={4.5} fill="#1e293b" />
      <path d="M 69 96 Q 77 104 85 96" stroke={P.ink} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="65" cy="93" r="3.5" fill="#fda4af" />
      <circle cx="88" cy="93" r="3.5" fill="#fda4af" />

      {/* Pulsing excited heart + eager gaze line */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 118 66 C 104 54 106 38 114 38 C 117 38 118 42 118 44 C 118 42 119 38 122 38 C 130 38 132 54 118 66 Z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="2"
        />
      </g>
      <DirectionArrow x1={106} y1={94} x2={150} y2={94} color="#f59e0b" width={3.2} head={8} />

      {/* Wall calendar with glowing circled vacation day */}
      <GroundShadow cx={218} cy={170} rx={58} ry={7} />
      <rect x="158" y="30" width="120" height="132" rx="12" fill="#ffffff" {...ST} />
      <path d="M 158 42 A 12 12 0 0 1 170 30 L 266 30 A 12 12 0 0 1 278 42 L 278 54 L 158 54 Z" fill="#ef4444" {...ST} />

      {/* Crossed-off waiting days */}
      {[[174, 68], [206, 68], [238, 68], [174, 104]].map(([dx, dy], idx) => (
        <g key={idx}>
          <rect x={dx} y={dy} width="24" height="22" rx="4" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
          <path d={`M ${dx + 6} ${dy + 6} L ${dx + 18} ${dy + 16} M ${dx + 18} ${dy + 6} L ${dx + 6} ${dy + 16}`} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}

      {/* Glowing circled upcoming trip square */}
      <circle cx="236" cy="122" r="28" fill="#fde047" opacity="0.4" className="vv-box vv-anim-rays" />
      <rect x="210" y="98" width="52" height="48" rx="8" fill="#fef3c7" stroke="#ef4444" strokeWidth="3" />
      <circle cx="248" cy="111" r="6.5" fill="#fbbf24" />
      <path d="M 224 138 Q 226 120 234 114" stroke="#78350f" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M 234 114 Q 222 112 220 120 M 234 114 Q 244 112 246 120" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'once-in-a-lifetime': (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      <defs>
        <linearGradient id={`${uid}-aurora`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* Shimmering Aurora Borealis curtains */}
      <path
        d="M 18 82 Q 86 38 154 72 T 286 52 L 286 96 Q 218 114 154 92 T 18 106 Z"
        fill={`url(#${uid}-aurora)`}
        className="vv-anim-wave"
      />

      {/* Rare dazzling golden comet streaking across night sky */}
      <path d="M 52 98 Q 132 62 224 38" stroke="#fef08a" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <path d="M 88 82 Q 154 54 224 38" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="226" cy="38" r="16" fill="#fde047" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <StarFourPoint cx={226} cy={38} r={12} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={58} cy={36} r={5} fill="#ffffff" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={268} cy={88} r={5.5} fill="#ffffff" className="vv-anim-twinkle-3" />

      {/* Golden singular "1" medallion in upper-left */}
      <circle cx="44" cy="44" r="15" fill="#fbbf24" stroke="#fef08a" strokeWidth="2" />
      <text x="44" y="50" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800">1</text>

      {/* Snow-capped peaks & awestruck observer silhouette */}
      <polygon points="0,192 68,122 138,192" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <polygon points="68,122 52,138 84,138" fill="#e2e8f0" />
      <polygon points="106,192 196,108 296,192" fill="#172554" stroke="#475569" strokeWidth="2" />
      <polygon points="196,108 176,127 216,127" fill="#f8fafc" />
      <circle cx="136" cy="146" r="5.5" fill="#fde047" />
      <path d="M 130 168 L 136 152 L 142 168 Z" fill="#fde047" />
    </VocabSvgCanvas>
  ),

  'out of season': () => (
    <VocabSvgCanvas bg="#dde6f0">
      {/* Overcast winter clouds over empty summer beach */}
      <path d="M 42 48 A 18 16 0 0 1 76 42 A 22 18 0 0 1 116 48 Z" fill="#94a3b8" />
      <path d="M 188 44 A 16 14 0 0 1 218 38 A 20 16 0 0 1 252 44 Z" fill="#94a3b8" />

      {/* Cold choppy gray sea + deserted sand */}
      <rect x="0" y="108" width="304" height="28" fill="#64748b" />
      <path d="M 0 134 Q 152 124 304 136 L 304 192 L 0 192 Z" fill="#e7e5e4" {...ST_THIN} />

      {/* Shuttered & padlocked beach ice-cream kiosk on left */}
      <rect x="38" y="72" width="84" height="76" rx="4" fill="#cbd5e1" {...ST} />
      <polygon points="32,72 80,48 128,72" fill="#64748b" {...ST} />
      <rect x="52" y="88" width="56" height="36" fill="#94a3b8" {...ST_THIN} />
      {[96, 104, 112, 120].map((sy) => (
        <line key={sy} x1="52" y1={sy} x2="108" y2={sy} stroke="#475569" strokeWidth="1.8" />
      ))}
      {/* Padlock on shutter */}
      <path d="M 75 112 A 5 5 0 0 1 85 112" fill="none" stroke={P.ink} strokeWidth="2.4" />
      <rect x="73" y="112" width="14" height="12" rx="2" fill="#f59e0b" {...ST_THIN} />

      {/* Folded tied-shut beach umbrellas & brisk cold wind */}
      <line x1="186" y1="64" x2="178" y2="160" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="186,64 174,126 192,128" fill="#ef4444" {...ST_THIN} />
      <line x1="176" y1="104" x2="190" y2="106" stroke="#fde047" strokeWidth="2.6" />

      <line x1="226" y1="72" x2="234" y2="162" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="226,72 220,130 238,128" fill="#3b82f6" {...ST_THIN} />

      {/* Chilly wind gusts & snowflakes */}
      <path d="M 142 84 Q 192 74 246 86" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      <circle cx="158" cy="64" r="3.5" fill="#ffffff" className="vv-anim-snow" />
      <circle cx="262" cy="70" r="4" fill="#ffffff" className="vv-anim-snow-2" />
    </VocabSvgCanvas>
  ),

  'run-down': () => (
    <VocabSvgCanvas bg="#e2e8f0">
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />
      {/* Dilapidated neglected old inn */}
      <rect x="72" y="48" width="160" height="118" fill="#d6d3d1" {...ST} />
      {/* Sagging roof with missing tiles */}
      <polygon points="62,50 152,22 242,50" fill="#78350f" {...ST} />
      <rect x="118" y="32" width="18" height="10" fill="#334155" transform="rotate(-15 127 37)" />
      <rect x="182" y="36" width="16" height="9" fill="#334155" transform="rotate(14 190 40)" />

      {/* Exposed brick patch & jagged wall cracks */}
      <rect x="192" y="122" width="24" height="16" rx="2" fill="#b45309" opacity="0.75" />
      <polyline points="122,52 130,68 124,78 136,94" fill="none" stroke="#44403c" strokeWidth="2.2" strokeLinecap="round" />

      {/* Boarded-up left window + cracked right window */}
      <rect x="90" y="68" width="32" height="34" fill="#334155" {...ST_THIN} />
      <line x1="86" y1="74" x2="126" y2="96" stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />
      <line x1="126" y1="72" x2="86" y2="98" stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />

      <rect x="182" y="68" width="32" height="34" fill="#475569" {...ST_THIN} />
      <polyline points="198,68 194,84 214,90" fill="none" stroke="#e2e8f0" strokeWidth="1.6" />

      {/* Crooked creaking signboard hanging by one hinge */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '164px 108px' }}>
        <g transform="rotate(14 164 108)">
          <rect x="160" y="108" width="52" height="20" rx="3" fill="#fde68a" {...ST_THIN} />
          <line x1="168" y1="118" x2="202" y2="118" stroke="#92400e" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>

      {/* Crooked front door & overgrown weeds */}
      <rect x="132" y="116" width="32" height="50" fill="#78350f" {...ST} />
      <path d="M 68 166 L 62 150 L 72 158 L 76 146 L 82 166 Z" fill="#15803d" />
      <path d="M 222 166 L 228 148 L 234 158 L 242 146 L 246 166 Z" fill="#15803d" />
    </VocabSvgCanvas>
  ),

  'thirst for adventure': (uid) => (
    <VocabSvgCanvas bg="#fef3c7">
      <defs>
        <linearGradient id={`${uid}-adv`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-adv)`} />

      {/* Radiant horizon sun + towering uncharted peaks */}
      <SunWithRays cx={242} cy={52} r={20} rayLen={8} />
      <polygon points="124,192 194,68 258,192" fill="#64748b" {...ST} />
      <polygon points="194,68 176,100 212,100" fill="#ffffff" />
      <polygon points="196,192 258,88 304,192" fill="#475569" {...ST} />
      {/* Rope suspension bridge across canyon */}
      <path d="M 102 138 Q 148 156 184 134" fill="none" stroke="#78350f" strokeWidth="2.6" strokeDasharray="4 3" />

      {/* Bold explorer on foreground cliff edge */}
      <polygon points="0,192 0,126 106,136 86,192" fill="#92400e" {...ST} />
      {/* Billowing red scarf */}
      <path d="M 68 88 Q 42 84 32 94" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" fill="none" className="vv-anim-wave" />
      <rect x="48" y="88" width="16" height="28" rx="5" fill="#15803d" {...ST_THIN} />
      <path d="M 58 134 L 64 110 L 78 110 L 86 136" stroke={P.ink} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="60" y="86" width="22" height="28" rx="6" fill="#285bcc" {...ST} />
      <circle cx="72" cy="70" r="12" fill={P.skin} {...ST} />
      <ellipse cx="72" cy="62" rx="19" ry="4.5" fill="#b47b4c" {...ST_THIN} />
      {/* Raised arm, hand & brass spyglass pointed toward distant peaks */}
      <line x1="78" y1="92" x2="100" y2="83" stroke={P.ink} strokeWidth="9.5" strokeLinecap="round" />
      <line x1="78" y1="92" x2="100" y2="83" stroke="#285bcc" strokeWidth="5.5" strokeLinecap="round" />
      <polygon points="96,81 124,69 127,77 99,86" fill="#f59e0b" {...ST_THIN} />
      <line x1="124" y1="69" x2="127" y2="77" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="101" cy="83" r="4.5" fill={P.skin} {...ST_THIN} />

      {/* Glowing adventure compass-heart emblem */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="144" cy="48" r="16" fill="#ef4444" {...ST_THIN} />
        <StarFourPoint cx={144} cy={48} r={10} fill="#fde047" />
      </g>
    </VocabSvgCanvas>
  ),

  'unspoiled': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Pure emerald mountain range */}
      <polygon points="18,136 96,44 176,136" fill="#10b981" {...ST} />
      <polygon points="96,44 78,66 114,66" fill="#ffffff" />
      <polygon points="134,136 218,52 292,136" fill="#059669" {...ST} />
      <polygon points="218,52 202,72 234,72" fill="#ffffff" />

      {/* Crystal waterfall & untouched turquoise lagoon */}
      <rect x="138" y="78" width="28" height="58" fill="#bae6fd" {...ST_THIN} />
      <line x1="146" y1="86" x2="146" y2="112" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-drip" />
      <line x1="158" y1="92" x2="158" y2="118" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-drip" />
      <circle cx="144" cy="134" r="6" fill="#ffffff" opacity="0.85" className="vv-anim-steam" />
      <circle cx="160" cy="134" r="6" fill="#ffffff" opacity="0.85" className="vv-anim-steam-2" />

      <rect x="0" y="134" width="304" height="58" fill="#14b8a6" {...ST_THIN} />
      <path d="M 48 158 Q 84 152 120 158 T 192 158" stroke="#99f6e4" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />

      {/* Lush pristine ferns & lotus blossoms */}
      <path d="M 0 144 Q 48 124 88 152 L 88 192 L 0 192 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 216 150 Q 258 124 304 144 L 304 192 L 216 192 Z" fill="#22c55e" {...ST_THIN} />
      <circle cx="52" cy="164" r="6" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.6" />
      <circle cx="254" cy="162" r="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.6" />

      {/* Pristine purity sparkles */}
      <StarFourPoint cx={54} cy={52} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={154} cy={38} r={8.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={262} cy={48} r={7} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Seeing someone off (1 term)
     ======================================================================== */
  'see somebody off / see off somebody': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Station platform & rail track */}
      <rect x="0" y="148" width="304" height="44" fill="#e2e8f0" {...ST_THIN} />
      <line x1="0" y1="154" x2="148" y2="154" stroke="#fbbf24" strokeWidth="4" />

      {/* Sleek express train departing on right */}
      <path
        d="M 148 64 L 264 64 C 284 64 296 92 296 122 L 296 142 L 148 142 Z"
        fill="#ffffff"
        {...ST}
      />
      <rect x="148" y="116" width="146" height="12" fill="#285bcc" />
      {/* Train windows + departing traveler smiling back */}
      <rect x="166" y="76" width="44" height="30" rx="6" fill="#dbeafe" {...ST_THIN} />
      <circle cx="188" cy="90" r="8.5" fill={P.skin} {...ST_THIN} />
      <path d="M 178 106 C 178 98 198 98 198 106 Z" fill="#0d9488" />
      <rect x="224" y="76" width="44" height="30" rx="6" fill="#dbeafe" {...ST_THIN} />

      {/* Departure motion arrow */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={186} y1={42} x2={244} y2={42} color="#285bcc" width={3.4} head={8} />
      </g>

      {/* Friend standing on platform waving goodbye */}
      <GroundShadow cx={78} cy={172} rx={30} ry={6.5} />
      <rect x="60" y="114" width="36" height="52" rx="10" fill="#ef4444" {...ST} />
      <circle cx="78" cy="90" r="15" fill={P.skin} {...ST} />
      <path d="M 73 94 Q 78 99 83 94" stroke={P.ink} strokeWidth="2" strokeLinecap="round" />

      {/* Waving arm & farewell heart */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '94px 118px' }}>
        <line x1="94" y1="118" x2="114" y2="88" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
        <circle cx="116" cy="85" r="5.5" fill={P.skin} {...ST_THIN} />
      </g>
      <g className="vv-box vv-anim-float">
        <path
          d="M 132 76 C 122 68 123 56 129 56 C 131 56 132 59 132 61 C 132 59 133 56 135 56 C 141 56 142 68 132 76 Z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="1.8"
        />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
