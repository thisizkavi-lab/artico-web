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
   Lesson 77: Technology and the future (36 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

function GearCog({
  cx,
  cy,
  rOuter = 16,
  rInner = 12,
  rHole = 5,
  teeth = 8,
  fill = '#94a3b8',
  holeFill = '#ffffff',
  stroke = '#1e2f47',
  strokeWidth = 2,
}) {
  const step = (Math.PI * 2) / teeth
  const pts = []
  for (let i = 0; i < teeth; i += 1) {
    const base = i * step
    const a0 = base - step * 0.24
    const a1 = base - step * 0.14
    const a2 = base + step * 0.14
    const a3 = base + step * 0.24
    pts.push(
      `${(cx + Math.cos(a0) * rInner).toFixed(1)},${(cy + Math.sin(a0) * rInner).toFixed(1)}`,
      `${(cx + Math.cos(a1) * rOuter).toFixed(1)},${(cy + Math.sin(a1) * rOuter).toFixed(1)}`,
      `${(cx + Math.cos(a2) * rOuter).toFixed(1)},${(cy + Math.sin(a2) * rOuter).toFixed(1)}`,
      `${(cx + Math.cos(a3) * rInner).toFixed(1)},${(cy + Math.sin(a3) * rInner).toFixed(1)}`,
    )
  }
  return (
    <g>
      <polygon
        points={pts.join(' ')}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy} r={rHole} fill={holeFill} stroke={stroke} strokeWidth={strokeWidth} />
    </g>
  )
}

function StarFive({ cx, cy, rOuter = 9, rInner = 4.2, fill = '#fbbf24', stroke = '#b45309', strokeWidth = 1.6 }) {
  const pts = []
  for (let i = 0; i < 10; i += 1) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const r = i % 2 === 0 ? rOuter : rInner
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`)
  }
  return <polygon points={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
}

function HeartGlyph({ cx, cy, s = 1, fill = '#f43f5e', stroke = '#be123c' }) {
  return (
    <path
      d={`M ${cx} ${cy + 7 * s} C ${cx - 11 * s} ${cy + 0.5 * s} ${cx - 9.5 * s} ${cy - 8 * s} ${cx - 4 * s} ${cy - 8 * s} C ${cx - 1 * s} ${cy - 8 * s} ${cx} ${cy - 5 * s} ${cx} ${cy - 3.8 * s} C ${cx} ${cy - 5 * s} ${cx + 1 * s} ${cy - 8 * s} ${cx + 4 * s} ${cy - 8 * s} ${cx + 9.5 * s} ${cy - 8 * s} ${cx + 11 * s} ${cy + 0.5 * s} ${cx} ${cy + 7 * s} Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Technologies and digital systems
     ======================================================================== */

  '3D printer': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-frame`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={172} rx={92} ry={8} />

      {/* Top filament spool */}
      <rect x="148" y="20" width="8" height="18" rx="3" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 22px' }}>
        <circle cx="152" cy="22" r="15" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="152" cy="22" r="11" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.8" />
        <circle cx="152" cy="22" r="4.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="152" y1="7" x2="152" y2="17" stroke="#94a3b8" strokeWidth="1.6" />
        <line x1="152" y1="27" x2="152" y2="37" stroke="#94a3b8" strokeWidth="1.6" />
      </g>

      {/* Outer gantry frame & linear rods */}
      <rect x="78" y="36" width="12" height="114" rx="4" fill={`url(#${uid}-frame)`} stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="214" y="36" width="12" height="114" rx="4" fill={`url(#${uid}-frame)`} stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="74" y="32" width="156" height="10" rx="5" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="96" y1="42" x2="96" y2="146" stroke="#cbd5e1" strokeWidth="3" />
      <line x1="208" y1="42" x2="208" y2="146" stroke="#cbd5e1" strokeWidth="3" />

      {/* Horizontal X-rail */}
      <rect x="90" y="76" width="124" height="7" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.9" />

      {/* 3D-printed layered object on heated bed */}
      <rect x="108" y="140" width="88" height="7" rx="3" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      <path
        d="M 128 140 L 132 104 L 172 104 L 176 140 Z"
        fill="#fb923c"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {[110, 116, 122, 128, 134].map((ly) => (
        <line key={ly} x1="131" y1={ly} x2="173" y2={ly} stroke="#c2410c" strokeWidth="1.5" />
      ))}
      <line x1="132" y1="104" x2="172" y2="104" stroke="#fde047" strokeWidth="2.8" strokeLinecap="round" />

      {/* Sliding extruder printhead + filament feed */}
      <g className="vv-box vv-anim-wave">
        <path d="M 152 33 Q 166 52 152 66" fill="none" stroke="#0ea5e9" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="138" y="66" width="28" height="24" rx="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="152" cy="78" r="5" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.6" />
        <polygon points="146,90 158,90 154,100 150,100" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="152" cy="102" r="3" fill="#fef08a" />
      </g>

      {/* Printer base unit with status display */}
      <rect x="68" y="147" width="168" height="22" rx="7" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="84" y="153" width="44" height="10" rx="3" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.6" />
      <circle cx="212" cy="158" r="4.5" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="198" cy="158" r="3.5" fill="#94a3b8" />
    </VocabSvgCanvas>
  ),

  'artificial intelligence (AI)': (uid) => (
    <VocabSvgCanvas bg="#eef4fc">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="152" cy="96" r="78" fill={`url(#${uid}-aura)`} />

      {/* Left organic brain hemisphere */}
      <path
        d="M 148 38 C 122 34 98 48 92 70 C 80 76 78 96 86 110 C 80 126 94 146 116 148 C 126 156 144 154 148 144 Z"
        fill="#fda4af"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 146 58 C 128 56 114 66 112 78" fill="none" stroke="#9f1239" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 146 86 C 124 84 106 94 102 108" fill="none" stroke="#9f1239" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 146 116 C 130 116 118 124 116 136" fill="none" stroke="#9f1239" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 106 66 C 98 76 102 88 114 90" fill="none" stroke="#be123c" strokeWidth="1.9" strokeLinecap="round" />

      {/* Right cybernetic circuit hemisphere */}
      <path
        d="M 156 38 L 184 38 L 208 56 L 220 82 L 220 112 L 206 138 L 180 152 L 156 148 Z"
        fill="#dbeafe"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* External neural circuit traces & twinkling nodes */}
      {[
        ['M 184 54 L 202 54 L 216 40 L 242 40', 246, 40, 'vv-anim-twinkle'],
        ['M 192 80 L 228 80 L 240 68 L 256 68', 260, 68, 'vv-anim-twinkle-2'],
        ['M 194 106 L 234 106 L 246 118 L 258 118', 262, 118, 'vv-anim-twinkle'],
        ['M 182 132 L 208 132 L 222 148 L 244 148', 248, 148, 'vv-anim-twinkle-3'],
      ].map(([d, nx, ny, cls], idx) => (
        <g key={idx}>
          <path d={d} fill="none" stroke="#285bcc" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={nx} cy={ny} r="5.5" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.8" className={`vv-box ${cls}`} />
        </g>
      ))}

      {/* Internal circuit nodes on right half */}
      <circle cx="184" cy="54" r="3.8" fill="#285bcc" />
      <circle cx="192" cy="80" r="3.8" fill="#0d9488" />
      <circle cx="194" cy="106" r="3.8" fill="#285bcc" />
      <circle cx="182" cy="132" r="3.8" fill="#0d9488" />

      {/* Left synaptic connection dots */}
      {[
        [52, 54],
        [44, 96],
        [56, 138],
      ].map(([lx, ly], i) => (
        <g key={i}>
          <line x1={lx + 6} y1={ly} x2="84" y2={68 + i * 28} stroke="#fb7185" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx={lx} cy={ly} r="5" fill="#fda4af" stroke="#be123c" strokeWidth="1.8" />
        </g>
      ))}

      {/* Central silicon core bridging both halves */}
      <circle cx="152" cy="96" r="26" fill="none" stroke="#38bdf8" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      {[-10, 0, 10].map((off) => (
        <g key={off}>
          <line x1={152 + off} y1="68" x2={152 + off} y2="76" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
          <line x1={152 + off} y1="116" x2={152 + off} y2="124" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="124" y1={96 + off} x2="132" y2={96 + off} stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="172" y1={96 + off} x2="180" y2={96 + off} stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}
      <rect x="132" y="76" width="40" height="40" rx="8" fill="#1e2f47" stroke="#0f172a" strokeWidth="2.4" />
      <rect x="140" y="84" width="24" height="24" rx="5" fill="#38bdf8" />
      <polygon points="152,88 160,96 152,104 144,96" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'automation': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={171} rx={118} ry={8} />

      {/* Continuous auto-loop badge in upper right */}
      <circle cx="244" cy="46" r="22" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '244px 46px' }}>
        <path d="M 232 42 A 13 13 0 0 1 255 40" fill="none" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="258,44 251,36 259,35" fill="#285bcc" />
        <path d="M 256 50 A 13 13 0 0 1 233 52" fill="none" stroke="#0d9488" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="230,48 237,56 229,57" fill="#0d9488" />
      </g>

      {/* Robotic arm pedestal & articulated assembly arm */}
      <rect x="52" y="122" width="38" height="14" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 62 122 L 66 64 L 78 64 L 82 122 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="72" cy="64" r="10" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="72" cy="64" r="4" fill="#285bcc" />

      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '72px 64px' }}>
        <path d="M 72 58 L 150 48 L 152 58 L 72 70 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="151" cy="53" r="8" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
        <rect x="146" y="60" width="10" height="22" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 140 88 L 146 82 L 156 82 L 162 88" fill="none" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Automated packages sliding along conveyor */}
      <g className="vv-box vv-anim-slide-right">
        {[88, 146, 204].map((bx, idx) => (
          <g key={bx}>
            <rect x={bx} y="102" width="34" height="30" rx="4" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2.2" />
            <rect x={bx + 13} y="102" width="8" height="12" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
            {idx >= 1 && (
              <circle cx={bx + 25} cy="122" r="5" fill="#22c55e" stroke="#15803d" strokeWidth="1.4" />
            )}
          </g>
        ))}
      </g>

      {/* Conveyor belt & spinning drive gears */}
      <rect x="30" y="132" width="244" height="26" rx="13" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="40" y="137" width="224" height="16" rx="8" fill="#64748b" />
      {[56, 104, 152, 200, 248].map((rx) => (
        <g key={rx} className="vv-pivot vv-anim-spin" style={{ transformOrigin: `${rx}px 145px` }}>
          <circle cx={rx} cy="145" r="7.5" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.8" />
          <line x1={rx - 5} y1="145" x2={rx + 5} y2="145" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      ))}
      <rect x="54" y="158" width="14" height="12" rx="2" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <rect x="236" y="158" width="14" height="12" rx="2" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'cloud': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={173} rx={104} ry={7} />

      {/* Sync network lines connecting cloud to devices */}
      <path d="M 118 102 L 118 124 L 74 124 L 74 136" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="152" y1="102" x2="152" y2="134" stroke="#93c5fd" strokeWidth="2.4" />
      <path d="M 186 102 L 186 124 L 230 124 L 230 136" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Animated upload & download transfer arrows */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={102} y1={126} x2={102} y2={104} color="#16a34a" width={2.8} head={6.5} />
      </g>
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={202} y1={104} x2={202} y2={126} color="#285bcc" width={2.8} head={6.5} />
      </g>

      {/* Hero fluffy digital cloud */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 94 100 L 212 100 A 22 22 0 0 0 216 57 A 28 28 0 0 0 166 36 A 34 34 0 0 0 104 50 A 24 24 0 0 0 94 100 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M 96 94 L 210 94 A 16 16 0 0 0 218 82"
          fill="none"
          stroke="#dbeafe"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 116 54 A 24 24 0 0 1 154 40"
          fill="none"
          stroke="#e0f2fe"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Subtle cloud storage server bars inside */}
        <rect x="132" y="62" width="40" height="11" rx="4" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.7" />
        <circle cx="140" cy="67.5" r="2.2" fill="#285bcc" />
        <rect x="132" y="77" width="40" height="11" rx="4" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.7" />
        <circle cx="140" cy="82.5" r="2.2" fill="#16a34a" />
      </g>

      {/* Three synced devices below: phone, laptop, tablet */}
      <rect x="60" y="136" width="28" height="34" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="64" y="141" width="20" height="22" rx="2" fill="#dbeafe" />
      <circle cx="74" cy="166.5" r="1.6" fill="#1e2f47" />

      <rect x="130" y="134" width="44" height="28" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="135" y="139" width="34" height="18" rx="2" fill="#38bdf8" />
      <path d="M 122 162 L 182 162 L 178 168 L 126 168 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      <rect x="212" y="136" width="36" height="32" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="217" y="141" width="26" height="21" rx="2" fill="#dbeafe" />
    </VocabSvgCanvas>
  ),

  'cybersecurity': (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      <defs>
        <linearGradient id={`${uid}-shield`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#285bcc" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>

      {/* Protected system browser window on right */}
      <rect x="116" y="34" width="154" height="118" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="2.2" />
      <rect x="116" y="34" width="154" height="22" rx="12" fill="#334155" />
      <rect x="116" y="46" width="154" height="10" fill="#334155" />
      <circle cx="130" cy="45" r="3.2" fill="#ef4444" />
      <circle cx="141" cy="45" r="3.2" fill="#fbbf24" />
      <circle cx="152" cy="45" r="3.2" fill="#22c55e" />
      <rect x="196" y="68" width="58" height="10" rx="4" fill="#334155" />
      <rect x="196" y="86" width="48" height="10" rx="4" fill="#334155" />
      <rect x="196" y="104" width="54" height="10" rx="4" fill="#334155" />
      <circle cx="246" cy="132" r="10" fill="#16a34a" />
      <path d="M 241.5 132 L 245 135.5 L 251 128.5" fill="none" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Incoming red cyber threats deflected on the left */}
      <g className="vv-box vv-anim-slide-right">
        {[58, 96, 134].map((ty, idx) => (
          <g key={ty}>
            <line x1={26 + idx * 6} y1={ty} x2={68 + idx * 4} y2={ty} stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="6 5" />
            <circle cx={74 + idx * 4} cy={ty} r="6.5" fill="#ef4444" stroke="#fecaca" strokeWidth="1.6" />
            <line x1={70 + idx * 4} y1={ty - 8} x2={66 + idx * 4} y2={ty - 12} stroke="#f87171" strokeWidth="1.8" strokeLinecap="round" />
            <line x1={70 + idx * 4} y1={ty + 8} x2={66 + idx * 4} y2={ty + 12} stroke="#f87171" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* Deflection barrier arc */}
      <path d="M 106 38 Q 84 96 106 154" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" opacity="0.85" />

      {/* Armored cyber shield + golden padlock */}
      <circle cx="154" cy="98" r="46" fill="none" stroke="#38bdf8" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <path
        d="M 154 44 L 196 58 L 196 98 C 196 126 176 146 154 156 C 132 146 112 126 112 98 L 112 58 Z"
        fill={`url(#${uid}-shield)`}
        stroke="#e0f2fe"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M 154 51 L 154 148 C 136 139 120 122 120 98 L 120 63 Z"
        fill="#ffffff"
        opacity="0.16"
      />
      {/* Padlock inside shield */}
      <path d="M 144 92 L 144 82 A 10 10 0 0 1 164 82 L 164 92" fill="none" stroke="#fde047" strokeWidth="3.6" strokeLinecap="round" />
      <rect x="138" y="92" width="32" height="26" rx="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="154" cy="103" r="3.4" fill="#1e2f47" />
      <line x1="154" y1="105" x2="154" y2="112" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'data': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />

      {/* 3-tier cylindrical database stack on left */}
      {[118, 86, 54].map((cy, idx) => (
        <g key={cy}>
          <path
            d={`M 42 ${cy} L 42 ${cy + 26} A 38 11 0 0 0 118 ${cy + 26} L 118 ${cy} Z`}
            fill={idx === 2 ? '#3b82f6' : idx === 1 ? '#285bcc' : '#1d4ed8'}
            stroke="#1e2f47"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <ellipse cx="80" cy={cy} rx="38" ry="11" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx="56" cy={cy + 15} r="3" fill="#4ade80" />
          <line x1="66" y1={cy + 15} x2="96" y2={cy + 15} stroke="#dbeafe" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}

      {/* Streaming data packet lines */}
      {[66, 98, 130].map((ly) => (
        <line key={ly} x1="118" y1={ly} x2="158" y2={ly} stroke="#93c5fd" strokeWidth="2.4" strokeDasharray="4 4" />
      ))}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="136" cy="66" r="4.2" fill="#f59e0b" />
        <circle cx="142" cy="98" r="4.2" fill="#0d9488" />
        <circle cx="134" cy="130" r="4.2" fill="#285bcc" />
      </g>

      {/* Top-right analytics bar chart card */}
      <rect x="158" y="28" width="116" height="64" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="172" y="64" width="14" height="18" rx="3" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="194" y="54" width="14" height="28" rx="3" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="216" y="46" width="14" height="36" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="238" y="38" width="14" height="44" rx="3" fill="#0d9488" stroke="#1e2f47" strokeWidth="1.6" className="vv-box vv-anim-grow" />

      {/* Bottom-right structured metrics & donut chart card */}
      <rect x="158" y="102" width="116" height="60" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="190" cy="132" r="18" fill="none" stroke="#dbeafe" strokeWidth="8" />
      <path d="M 190 114 A 18 18 0 1 1 174 140" fill="none" stroke="#285bcc" strokeWidth="8" strokeLinecap="round" />
      <path d="M 174 140 A 18 18 0 0 1 190 114" fill="none" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
      <text x="224" y="126" fill="#285bcc" fontSize="11" fontWeight="800" fontFamily="monospace">10110</text>
      <text x="224" y="141" fill="#0d9488" fontSize="11" fontWeight="800" fontFamily="monospace">01101</text>
      <rect x="224" y="147" width="38" height="5" rx="2.5" fill="#cbd5e1" />
    </VocabSvgCanvas>
  ),

  'digital age': (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      <defs>
        <clipPath id={`${uid}-earth`}>
          <circle cx="152" cy="96" r="46" />
        </clipPath>
      </defs>

      {/* Ambient star nodes */}
      <circle cx="34" cy="36" r="2" fill="#93c5fd" opacity="0.6" />
      <circle cx="272" cy="32" r="2.2" fill="#fde047" opacity="0.7" />
      <circle cx="38" cy="162" r="2" fill="#38bdf8" opacity="0.6" />
      <circle cx="268" cy="164" r="2" fill="#93c5fd" opacity="0.6" />

      {/* Back half of global network orbits */}
      <ellipse
        cx="152"
        cy="96"
        rx="108"
        ry="34"
        transform="rotate(-18 152 96)"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="1.8"
        strokeDasharray="6 5"
        opacity="0.55"
      />
      <ellipse
        cx="152"
        cy="96"
        rx="108"
        ry="34"
        transform="rotate(20 152 96)"
        fill="none"
        stroke="#818cf8"
        strokeWidth="1.8"
        strokeDasharray="6 5"
        opacity="0.55"
      />

      {/* Interconnected Earth */}
      <g clipPath={`url(#${uid}-earth)`}>
        <circle cx="152" cy="96" r="46" fill="#1d4ed8" />
        <path d="M 114 62 Q 138 56 144 76 Q 136 96 146 114 Q 132 132 118 124 Z" fill="#22c55e" />
        <path d="M 162 56 Q 190 62 192 88 Q 184 116 168 126 Q 158 106 164 84 Z" fill="#4ade80" />
        <ellipse cx="152" cy="96" rx="22" ry="46" fill="none" stroke="#7dd3fc" strokeWidth="1.3" opacity="0.65" />
        <line x1="106" y1="80" x2="198" y2="80" stroke="#7dd3fc" strokeWidth="1.2" opacity="0.6" />
        <line x1="106" y1="112" x2="198" y2="112" stroke="#7dd3fc" strokeWidth="1.2" opacity="0.6" />
        <path d="M 130 74 Q 152 54 176 78" fill="none" stroke="#fde047" strokeWidth="2" />
        <path d="M 134 110 Q 158 124 178 98" fill="none" stroke="#fde047" strokeWidth="2" />
      </g>
      <circle cx="152" cy="96" r="46" fill="none" stroke="#bae6fd" strokeWidth="2.6" />
      <circle cx="152" cy="96" r="54" fill="none" stroke="#38bdf8" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />

      {/* Orbiting digital-age medallions */}
      <g className="vv-box vv-anim-float">
        <circle cx="54" cy="64" r="18" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.2" />
        <rect x="47" y="53" width="14" height="22" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="49" y="56" width="10" height="14" fill="#38bdf8" />
      </g>

      <g className="vv-box vv-anim-float-delay">
        <circle cx="250" cy="60" r="18" fill="#1e293b" stroke="#fde047" strokeWidth="2.2" />
        <path d="M 240 63 A 14 14 0 0 1 260 63" fill="none" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 244 67 A 8 8 0 0 1 256 67" fill="none" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="250" cy="71" r="2.4" fill="#fde047" />
      </g>

      <g className="vv-box vv-anim-float-delay">
        <circle cx="58" cy="134" r="18" fill="#1e293b" stroke="#4ade80" strokeWidth="2.2" />
        <text x="58" y="138" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="800" fontFamily="monospace">01</text>
      </g>

      <g className="vv-box vv-anim-float">
        <circle cx="246" cy="132" r="18" fill="#1e293b" stroke="#818cf8" strokeWidth="2.2" />
        <rect x="235" y="123" width="22" height="14" rx="2" fill="#dbeafe" />
        <line x1="232" y1="139" x2="260" y2="139" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'electric vehicle': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={142} cy={156} rx={116} ry={8} />

      {/* EV Charging Station on right */}
      <rect x="226" y="42" width="38" height="110" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="226" y="42" width="38" height="24" rx="8" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="233" y="74" width="24" height="32" rx="4" fill="#0f172a" />
      <polygon points="247,78 239,91 245,91 242,102 251,88 245,88" fill="#fde047" />
      <rect x="220" y="150" width="50" height="7" rx="3" fill="#475569" stroke="#1e2f47" strokeWidth="2" />

      {/* Flexible charging cable plugged into EV fender */}
      <path
        d="M 226 112 C 214 146 202 146 184 114"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Sleek aerodynamic electric car */}
      <path
        d="M 32 124 L 36 106 Q 42 96 58 94 L 84 74 Q 98 64 128 64 L 156 66 Q 176 68 188 92 L 200 98 Q 208 104 206 122 L 202 138 L 34 138 Z"
        fill="#0ea5e9"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Glass greenhouse */}
      <path
        d="M 68 94 L 90 73 Q 100 69 124 69 L 124 94 Z"
        fill="#e0f2fe"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M 130 69 L 154 70 Q 170 72 178 94 L 130 94 Z"
        fill="#e0f2fe"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* LED light bar & aerodynamic lower sill */}
      <path d="M 192 104 L 205 108" stroke="#fef08a" strokeWidth="4" strokeLinecap="round" />
      <line x1="84" y1="130" x2="148" y2="130" stroke="#0369a1" strokeWidth="3" strokeLinecap="round" />

      {/* Illuminated charging port on car */}
      <circle cx="182" cy="112" r="9" fill="none" stroke="#22c55e" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="182" cy="112" r="5.5" fill="#4ade80" stroke="#1e2f47" strokeWidth="2" />

      {/* Wheels */}
      {[68, 164].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy="138" r="16" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
          <circle cx={wx} cy="138" r="9" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.6" />
          <circle cx={wx} cy="138" r="3" fill="#0ea5e9" />
        </g>
      ))}

      {/* Floating green EV battery gauge above roof */}
      <rect x="86" y="32" width="58" height="22" rx="6" fill="#ffffff" stroke="#16a34a" strokeWidth="2.2" />
      <rect x="144" y="38" width="4" height="10" rx="1.5" fill="#16a34a" />
      <rect x="92" y="37" width="10" height="12" rx="2" fill="#22c55e" />
      <rect x="105" y="37" width="10" height="12" rx="2" fill="#22c55e" />
      <rect x="118" y="37" width="10" height="12" rx="2" fill="#22c55e" />
      <rect x="131" y="37" width="8" height="12" rx="2" fill="#4ade80" className="vv-box vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'privacy': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={200} cy={168} rx={68} ry={8} />

      {/* Blocked prying eye on the left */}
      <g>
        <path
          d="M 28 96 Q 62 66 96 96 Q 62 126 28 96 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="62" cy="96" r="12" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="62" cy="96" r="5" fill="#0f172a" />
        {/* Blocked sightline */}
        <line x1="98" y1="96" x2="124" y2="96" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="4 4" />
        {/* Red prohibition slash over prying eye */}
        <circle cx="62" cy="96" r="28" fill="none" stroke="#ef4444" strokeWidth="4" />
        <line x1="42" y1="116" x2="82" y2="76" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Vertical protective privacy barrier */}
      <path d="M 130 28 Q 118 96 130 164" fill="none" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" />

      {/* Shielded personal profile card on the right */}
      <rect x="144" y="34" width="126" height="124" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="144" y="34" width="126" height="124" rx="14" fill="#dbeafe" opacity="0.28" />

      {/* User silhouette */}
      <circle cx="207" cy="70" r="16" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="207" cy="65" r="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      <path d="M 195 82 A 12 10 0 0 1 219 82" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Masked confidential info rows (dots instead of exposed text) */}
      {[100, 122].map((ry, rIdx) => (
        <g key={ry}>
          <rect x="162" y={ry} width="90" height="15" rx="7.5" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.6" />
          {[0, 1, 2, 3, 4].map((d) => (
            <circle key={d} cx={176 + d * 15} cy={ry + 7.5} r="2.8" fill={rIdx === 0 ? '#1e2f47' : '#285bcc'} />
          ))}
        </g>
      ))}

      {/* Golden closed padlock sealing the card */}
      <g className="vv-box vv-anim-float">
        <circle cx="260" cy="44" r="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
        <path d="M 254 43 L 254 37 A 6 6 0 0 1 266 37 L 266 43" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="250" y="43" width="20" height="15" rx="3.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="260" cy="50" r="2.2" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'renewable energy': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Radiant sun in upper right */}
      <SunWithRays cx={248} cy={42} r={18} rayLen={8} />
      <line x1="232" y1="58" x2="202" y2="96" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="244" y1="64" x2="222" y2="98" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 4" />

      {/* Rolling green hills */}
      <path d="M 0 144 Q 82 114 166 136 T 304 128 L 304 192 L 0 192 Z" fill="#4ade80" />
      <path d="M 0 158 Q 108 136 204 152 T 304 146 L 304 192 L 0 192 Z" fill="#16a34a" />

      {/* Wind turbine on left hill */}
      <polygon points="78,68 84,68 88,148 74,148" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '81px 68px' }}>
        {[0, 120, 240].map((deg) => (
          <path
            key={deg}
            d="M 81 68 Q 75 40 81 18 Q 87 40 81 68 Z"
            transform={`rotate(${deg} 81 68)`}
            fill="#f8fafc"
            stroke="#1e2f47"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ))}
        <circle cx="81" cy="68" r="5.5" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Angled photovoltaic solar panel array on right slope */}
      <line x1="176" y1="132" x2="176" y2="148" stroke="#1e2f47" strokeWidth="3" />
      <line x1="232" y1="132" x2="232" y2="148" stroke="#1e2f47" strokeWidth="3" />
      <polygon
        points="158,100 242,100 254,134 146,134"
        fill="#1d4ed8"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <line x1="152" y1="117" x2="248" y2="117" stroke="#93c5fd" strokeWidth="1.5" />
      <line x1="184" y1="100" x2="178" y2="134" stroke="#93c5fd" strokeWidth="1.5" />
      <line x1="214" y1="100" x2="220" y2="134" stroke="#93c5fd" strokeWidth="1.5" />

      {/* Clean-energy grid hub with green leaf + bolt at bottom center */}
      <path d="M 81 148 Q 81 168 128 168" fill="none" stroke="#fef08a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 204 146 Q 204 168 176 168" fill="none" stroke="#fef08a" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="128" y="152" width="48" height="28" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 142 172 Q 140 158 154 158 Q 156 172 142 172 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.6" />
      <polygon points="163,157 157,166 162,166 159,175 167,165 162,165" fill="#f59e0b" />
    </VocabSvgCanvas>
  ),

  'robot': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={58} ry={8} />

      {/* Antenna with pulsing signal */}
      <line x1="152" y1="22" x2="152" y2="38" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <circle cx="152" cy="20" r="9" fill="none" stroke="#38bdf8" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="20" r="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />

      {/* Side ear pods */}
      <rect x="106" y="50" width="8" height="18" rx="3" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
      <rect x="190" y="50" width="8" height="18" rx="3" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />

      {/* Robot head & glowing visor */}
      <rect x="114" y="38" width="76" height="44" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="124" y="47" width="56" height="24" rx="9" fill="#0f172a" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="139" cy="58" r="5" fill="#38bdf8" />
      <circle cx="137.5" cy="56.5" r="1.8" fill="#ffffff" />
      <circle cx="165" cy="58" r="5" fill="#38bdf8" />
      <circle cx="163.5" cy="56.5" r="1.8" fill="#ffffff" />
      <path d="M 145 65 Q 152 69 159 65" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" />

      {/* Segmented neck */}
      <rect x="142" y="82" width="20" height="8" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />

      {/* Left resting arm */}
      <circle cx="106" cy="98" r="7" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <rect x="92" y="100" width="12" height="30" rx="6" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 92 136 A 6 6 0 1 1 104 136" fill="none" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />

      {/* Right waving arm */}
      <circle cx="198" cy="98" r="7" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '198px 98px' }}>
        <rect x="200" y="68" width="12" height="32" rx="6" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 199 66 A 7 7 0 1 1 213 66" fill="none" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Torso with diagnostic screen */}
      <rect x="110" y="90" width="84" height="52" rx="14" fill="#e2ecf9" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="124" y="100" width="56" height="22" rx="5" fill="#0f172a" />
      <polyline
        points="129,111 138,111 143,104 149,118 155,107 160,111 175,111"
        fill="none"
        stroke="#4ade80"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="134" cy="131" r="3.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      <circle cx="148" cy="131" r="3.5" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.5" />
      <circle cx="162" cy="131" r="3.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.5" />

      {/* Legs & treads/boots */}
      <rect x="126" y="142" width="16" height="18" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="162" y="142" width="16" height="18" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 118 168 L 148 168 A 9 9 0 0 0 139 158 L 127 158 A 9 9 0 0 0 118 168 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 156 168 L 186 168 A 9 9 0 0 0 177 158 L 165 158 A 9 9 0 0 0 156 168 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'self-driving': () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Perspective highway road */}
      <polygon points="98,54 154,54 226,184 26,184" fill="#334155" />
      <line x1="102" y1="54" x2="36" y2="184" stroke="#ffffff" strokeWidth="3" />
      <line x1="150" y1="54" x2="216" y2="184" stroke="#ffffff" strokeWidth="3" />
      <line x1="126" y1="58" x2="126" y2="182" stroke="#fbbf24" strokeWidth="2.8" strokeDasharray="10 9" />

      {/* Autonomous car with 360-degree LiDAR waves */}
      <g className="vv-box vv-anim-float">
        {/* LiDAR radar arcs */}
        <circle cx="126" cy="96" r="46" fill="none" stroke="#0d9488" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
        <path d="M 96 76 A 38 38 0 0 1 156 76" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 84 66 A 52 52 0 0 1 168 66" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

        {/* Front-view autonomous car */}
        <rect x="82" y="138" width="14" height="16" rx="4" fill="#0f172a" />
        <rect x="156" y="138" width="14" height="16" rx="4" fill="#0f172a" />
        <path
          d="M 80 120 L 92 94 Q 98 86 112 86 L 140 86 Q 154 86 160 94 L 172 120 L 172 144 Q 172 148 166 148 L 86 148 Q 80 148 80 144 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon points="94,116 102,94 150,94 158,116" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <rect x="86" y="126" width="18" height="8" rx="3" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="148" y="126" width="18" height="8" rx="3" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="108" y="132" width="36" height="8" rx="4" fill="#cbd5e1" />

        {/* Rooftop LiDAR sensor dome */}
        <rect x="116" y="78" width="20" height="8" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="126" cy="76" r="4" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.6" />
      </g>

      {/* Hands-free self-turning steering wheel zoom callout */}
      <line x1="154" y1="102" x2="202" y2="76" stroke="#285bcc" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="240" cy="64" r="38" fill="#ffffff" stroke="#285bcc" strokeWidth="2.8" />
      <path d="M 218 36 A 32 32 0 0 1 262 36" fill="none" stroke="#0d9488" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 3" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '240px 66px' }}>
        <circle cx="240" cy="66" r="22" fill="none" stroke="#1e2f47" strokeWidth="5" />
        <line x1="219" y1="64" x2="261" y2="64" stroke="#1e2f47" strokeWidth="4" />
        <line x1="240" y1="66" x2="240" y2="87" stroke="#1e2f47" strokeWidth="4" />
        <circle cx="240" cy="66" r="6" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <circle cx="268" cy="92" r="10" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
      <path d="M 264 92 L 267 95 L 273 88.5" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'smart home': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={116} cy={169} rx={84} ry={7} />

      {/* Wi-Fi signal waves above rooftop */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '116px 32px' }}>
        <path d="M 102 26 A 20 20 0 0 1 130 26" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 95 19 A 30 30 0 0 1 137 19" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <circle cx="116" cy="31" r="3.5" fill="#285bcc" />

      {/* Cutaway modern house */}
      <rect x="44" y="68" width="144" height="96" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="32,72 116,34 200,72" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="116" y1="68" x2="116" y2="164" stroke="#cbd5e1" strokeWidth="2.2" />
      <line x1="44" y1="116" x2="188" y2="116" stroke="#cbd5e1" strokeWidth="2.2" />

      {/* Room 1 (top-left): smart bulb */}
      <circle cx="80" cy="90" r="14" fill="#fef9c3" className="vv-box vv-anim-twinkle" />
      <circle cx="80" cy="88" r="8.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="76" y="96" width="8" height="5" rx="1.5" fill="#64748b" stroke="#1e2f47" strokeWidth="1.5" />

      {/* Room 2 (top-right): smart thermostat dial */}
      <circle cx="152" cy="92" r="14" fill="#eff6ff" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 142 98 A 11 11 0 1 1 162 98" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
      <circle cx="152" cy="92" r="3.5" fill="#f97316" />

      {/* Room 3 (bottom-left): robotic vacuum */}
      <g className="vv-box vv-anim-wave">
        <ellipse cx="80" cy="152" rx="16" ry="6.5" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />
        <ellipse cx="80" cy="149" rx="12" ry="4.5" fill="#38bdf8" />
      </g>

      {/* Room 4 (bottom-right): smart front door lock */}
      <rect x="138" y="124" width="28" height="40" rx="3" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="158" cy="144" r="5" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Wireless link to smartphone app controller on right */}
      <path d="M 190 104 Q 208 92 222 104" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="4 4" />
      <rect x="222" y="54" width="52" height="98" rx="10" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="227" y="63" width="42" height="78" rx="5" fill="#f8fafc" />
      <rect x="232" y="70" width="14" height="14" rx="3" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.4" />
      <rect x="250" y="70" width="14" height="14" rx="3" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.4" />
      <rect x="232" y="90" width="32" height="12" rx="6" fill="#22c55e" />
      <circle cx="258" cy="96" r="4.5" fill="#ffffff" />
      <rect x="232" y="108" width="32" height="12" rx="6" fill="#38bdf8" />
      <circle cx="258" cy="114" r="4.5" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'technology': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Symmetrical PCB circuit traces from central processor */}
      {[
        'M 118 76 L 92 76 L 74 54',
        'M 186 76 L 212 76 L 230 54',
        'M 118 116 L 92 116 L 74 138',
        'M 186 116 L 212 116 L 230 138',
        'M 152 62 L 152 28',
        'M 152 130 L 152 164',
      ].map((d, idx) => (
        <path key={idx} d={d} fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <circle cx="152" cy="24" r="4.5" fill="#fbbf24" />
      <circle cx="152" cy="168" r="4.5" fill="#fbbf24" />

      {/* Top-left pillar: precision engineering gear */}
      <circle cx="58" cy="46" r="22" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '58px 46px' }}>
        <GearCog cx={58} cy={46} rOuter={14} rInner={10} rHole={4} teeth={8} fill="#fbbf24" holeFill="#1e293b" stroke="#fef3c7" strokeWidth={1.5} />
      </g>

      {/* Top-right pillar: science & atomic orbital */}
      <circle cx="246" cy="46" r="22" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <ellipse cx="246" cy="46" rx="14" ry="5.5" transform="rotate(32 246 46)" fill="none" stroke="#4ade80" strokeWidth="1.8" />
      <ellipse cx="246" cy="46" rx="14" ry="5.5" transform="rotate(-32 246 46)" fill="none" stroke="#4ade80" strokeWidth="1.8" />
      <circle cx="246" cy="46" r="3.2" fill="#fde047" />

      {/* Bottom-left pillar: software & computing display */}
      <circle cx="58" cy="146" r="22" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <rect x="46" y="136" width="24" height="16" rx="3" fill="#dbeafe" />
      <polyline points="52,141 49,144 52,147" fill="none" stroke="#285bcc" strokeWidth="1.8" strokeLinecap="round" />
      <polyline points="64,141 67,144 64,147" fill="none" stroke="#285bcc" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="44" y1="155" x2="72" y2="155" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />

      {/* Bottom-right pillar: wireless telecommunications */}
      <circle cx="246" cy="146" r="22" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <path d="M 235 148 A 14 14 0 0 1 257 148" fill="none" stroke="#f472b6" strokeWidth="2.2" strokeLinecap="round" className="vv-box vv-anim-twinkle" />
      <path d="M 239 152 A 8 8 0 0 1 253 152" fill="none" stroke="#f472b6" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="246" cy="156" r="2.8" fill="#fde047" />

      {/* Central glowing silicon microprocessor */}
      <circle cx="152" cy="96" r="42" fill="none" stroke="#38bdf8" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      {[-18, -9, 0, 9, 18].map((off) => (
        <g key={off}>
          <line x1={152 + off} y1="54" x2={152 + off} y2="64" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" />
          <line x1={152 + off} y1="128" x2={152 + off} y2="138" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="110" y1={96 + off} x2="120" y2={96 + off} stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="184" y1={96 + off} x2="194" y2={96 + off} stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ))}
      <rect x="118" y="62" width="68" height="68" rx="12" fill="#1e293b" stroke="#bae6fd" strokeWidth="2.6" />
      <rect x="130" y="74" width="44" height="44" rx="7" fill="#285bcc" stroke="#7dd3fc" strokeWidth="1.8" />
      <polygon points="152,82 166,96 152,110 138,96" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'virtual reality': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Immersive neon cyberspace perspective grid */}
      <line x1="0" y1="142" x2="304" y2="142" stroke="#6366f1" strokeWidth="1.6" opacity="0.6" />
      <line x1="0" y1="162" x2="304" y2="162" stroke="#6366f1" strokeWidth="1.4" opacity="0.5" />
      {[40, 96, 152, 208, 264].map((gx) => (
        <line key={gx} x1="152" y1="122" x2={gx} y2="192" stroke="#6366f1" strokeWidth="1.4" opacity="0.45" />
      ))}

      {/* Person wearing VR headset */}
      <path d="M 62 184 Q 66 132 108 132 Q 148 132 154 184 Z" fill="#3b82f6" stroke="#0f172a" strokeWidth="2.4" />
      <circle cx="108" cy="88" r="28" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 80 84 Q 80 54 112 56 Q 134 58 134 76 L 82 86 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      {/* Head strap + VR Visor */}
      <rect x="78" y="76" width="30" height="10" rx="3" fill="#1e293b" />
      <rect x="98" y="68" width="52" height="26" rx="9" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="110" y="73" width="36" height="16" rx="5" fill="#38bdf8" />
      <line x1="116" y1="77" x2="136" y2="77" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 110 104 Q 118 110 126 104" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* Extended arm with VR motion controller */}
      <path d="M 134 144 L 178 112" fill="none" stroke="#0f172a" strokeWidth="16.4" strokeLinecap="round" />
      <path d="M 134 144 L 178 112" fill="none" stroke="#3b82f6" strokeWidth="12" strokeLinecap="round" />
      <circle cx="183" cy="108" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="189" cy="104" r="11" fill="none" stroke="#38bdf8" strokeWidth="2.6" />
      <circle cx="189" cy="104" r="15" fill="none" stroke="#38bdf8" strokeWidth="1.8" opacity="0.55" className="vv-box vv-anim-pulse-ring" />

      {/* Floating 3D holographic wireframe cube & ringed planet */}
      <g className="vv-box vv-anim-float-delay">
        <polygon points="228,40 254,52 254,82 228,94 202,82 202,52" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2.2" strokeLinejoin="round" />
        <polyline points="202,52 228,64 254,52" fill="none" stroke="#bae6fd" strokeWidth="2" />
        <line x1="228" y1="64" x2="228" y2="94" stroke="#bae6fd" strokeWidth="2" />
      </g>

      <circle cx="246" cy="134" r="14" fill="#c084fc" stroke="#f5d0fe" strokeWidth="1.8" />
      <ellipse cx="246" cy="134" rx="26" ry="7" transform="rotate(-18 246 134)" fill="none" stroke="#fde047" strokeWidth="2.2" />

      <StarFourPoint cx={182} cy={46} r={7} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={274} cy={98} r={6} fill="#f472b6" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'wearable': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Human forearm, wrist, and hand anchored in a crisp shirt sleeve */}
      <path
        d="M -4 84 L 204 84 C 224 84 242 76 254 78 C 260 79 258 88 246 90 L 268 92 C 274 93 274 102 264 103 L 268 106 C 272 108 270 116 260 116 L 254 124 C 244 130 226 130 204 126 L -4 128 Z"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 48 122 L 204 120" stroke="#dfa378" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
      <rect x="-6" y="76" width="54" height="58" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="42" y="79" width="14" height="52" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="49" cy="117" r="2.2" fill="#94a3b8" />

      {/* Smartwatch band & squircle OLED case on wrist */}
      <rect x="132" y="64" width="36" height="84" rx="8" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="150" cy="106" r="42" fill="none" stroke="#38bdf8" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <rect x="118" y="76" width="64" height="60" rx="15" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="182" y="94" width="5" height="14" rx="2" fill="#64748b" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="124" y="82" width="52" height="48" rx="10" fill="#0f172a" />

      {/* Beating heart + ECG + fitness ring on watch screen */}
      <g className="vv-box vv-anim-heartbeat">
        <HeartGlyph cx={141} cy={100} s={0.95} fill="#fb7185" stroke="#f43f5e" />
      </g>
      <circle cx="164" cy="99" r="7.5" fill="none" stroke="#4ade80" strokeWidth="2.6" />
      <polyline
        points="130,120 140,120 144,113 149,125 154,116 158,120 170,120"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Floating biometric callout bubbles above watch */}
      <g className="vv-box vv-anim-float">
        <rect x="76" y="28" width="46" height="24" rx="12" fill="#ffffff" stroke="#285bcc" strokeWidth="2" />
        <path d="M 88 43 A 11 11 0 0 1 110 43" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 93 46 A 6 6 0 0 1 105 46" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="176" y="28" width="48" height="24" rx="12" fill="#ffffff" stroke="#16a34a" strokeWidth="2" />
        <circle cx="190" cy="40" r="5" fill="#4ade80" />
        <line x1="200" y1="40" x2="214" y2="40" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: New developments and change
     ======================================================================== */

  'breakthrough': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Dim left side vs bright golden sky right of the wall */}
      <rect x="0" y="0" width="144" height="192" fill="#dce6f4" />
      <rect x="144" y="0" width="160" height="192" fill="#fef9c3" opacity="0.55" />

      {/* Radiant light burst emerging through the breach */}
      <polygon points="146,96 304,22 304,170" fill="#fde68a" opacity="0.55" />

      {/* Heavy stone brick wall with shattered center gap (y = 62..130) */}
      <g>
        {/* Top intact wall section */}
        <rect x="130" y="0" width="36" height="60" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="130" y1="20" x2="166" y2="20" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="130" y1="40" x2="166" y2="40" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="148" y1="0" x2="148" y2="20" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="148" y1="40" x2="148" y2="60" stroke="#1e2f47" strokeWidth="1.8" />
        <polygon points="130,60 142,68 154,58 166,66 166,60" fill="#64748b" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Bottom intact wall section */}
        <rect x="130" y="132" width="36" height="60" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="130" y1="152" x2="166" y2="152" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="130" y1="172" x2="166" y2="172" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="148" y1="132" x2="148" y2="152" stroke="#1e2f47" strokeWidth="1.8" />
        <polygon points="130,132 144,124 156,134 166,126 166,132" fill="#64748b" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Blazing golden-blue arrow smashing straight through the wall */}
      <polygon
        points="28,84 206,84 206,66 258,96 206,126 206,108 28,108"
        fill="#f59e0b"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <line x1="42" y1="96" x2="226" y2="96" stroke="#fef9c3" strokeWidth="4" strokeLinecap="round" />

      {/* Flying shattered brick fragments */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="184" y="42" width="18" height="11" rx="2" transform="rotate(-24 193 47)" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
        <rect x="226" y="54" width="14" height="9" rx="2" transform="rotate(18 233 58)" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="190" y="136" width="18" height="11" rx="2" transform="rotate(26 199 141)" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
        <rect x="232" y="128" width="13" height="9" rx="2" transform="rotate(-15 238 132)" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      <StarFourPoint cx={268} cy={62} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={266} cy={130} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'cutting-edge': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Horizontal speed grid */}
      {[42, 78, 114, 150].map((gy) => (
        <line key={gy} x1="18" y1={gy} x2="286" y2={gy} stroke="#1e293b" strokeWidth="1.8" />
      ))}

      {/* Older conventional blocks trailing behind on left */}
      <rect x="26" y="66" width="38" height="60" rx="6" fill="#334155" stroke="#64748b" strokeWidth="2" />
      <rect x="52" y="60" width="44" height="72" rx="6" fill="#475569" stroke="#94a3b8" strokeWidth="2" />

      {/* Sleek beveled diamond-tech prow slicing cleanly forward */}
      <polygon
        points="82,52 174,52 246,96 174,140 82,140 102,96"
        fill="#285bcc"
        stroke="#e0f2fe"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon points="82,52 174,52 246,96 102,96" fill="#38bdf8" opacity="0.85" />
      <polygon points="166,52 174,52 246,96 174,140 166,140 232,96" fill="#e0f2fe" />

      {/* Circuit lines inside the tech blade */}
      <polyline points="112,78 154,78 172,96" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
      <polyline points="112,114 154,114 172,96" fill="none" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="112" cy="78" r="3.5" fill="#0f172a" />
      <circle cx="112" cy="114" r="3.5" fill="#bae6fd" />

      {/* Focal laser line + pulse & sparkles right at the sharp leading edge */}
      <line x1="246" y1="24" x2="246" y2="168" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="5 4" />
      <circle cx="246" cy="96" r="22" fill="none" stroke="#fde047" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <StarFourPoint cx={246} cy={96} r={11} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={216} cy={70} r={7} fill="#fde047" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={218} cy={122} r={6.5} fill="#38bdf8" className="vv-anim-twinkle-3" />
      <DirectionArrow x1={282} y1={52} x2={254} y2={84} color="#fbbf24" width={3} head={7.5} />
    </VocabSvgCanvas>
  ),

  'future-proof': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={158} cy={168} rx={72} ry={8} />

      {/* Fast-forwarding time & change rushing past outside the shield */}
      <AnalogClockDial cx={54} cy={66} r={24} hourAngle={30} minuteAngle={180} animateMinute animateSecond rimColor="#64748b" />
      <g className="vv-box vv-anim-slide-right">
        <path d="M 30 122 L 42 130 L 30 138" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 44 122 L 56 130 L 44 138" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 244 64 L 256 72 L 244 80" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 258 64 L 270 72 L 258 80" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Sweeping time-stream arcs deflected safely around dome */}
      <path d="M 80 48 Q 158 12 246 46" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeDasharray="6 4" />
      <path d="M 74 148 Q 158 182 248 144" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeDasharray="6 4" />

      {/* Translucent protective time-shield dome */}
      <circle cx="158" cy="100" r="56" fill="#dbeafe" fillOpacity="0.45" stroke="#285bcc" strokeWidth="3" />
      <circle cx="158" cy="100" r="50" fill="none" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="8 5" />

      {/* Evergreen modular device thriving untouched inside */}
      <rect x="128" y="74" width="60" height="54" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="136" y="82" width="44" height="26" rx="5" fill="#285bcc" />
      <polygon points="158,87 166,95 158,103 150,95" fill="#38bdf8" />
      <rect x="138" y="114" width="18" height="6" rx="3" fill="#22c55e" />
      <rect x="160" y="114" width="18" height="6" rx="3" fill="#cbd5e1" />

      {/* Green check shield badge crowning the dome */}
      <g className="vv-box vv-anim-float">
        <circle cx="158" cy="44" r="15" fill="#16a34a" stroke="#ffffff" strokeWidth="2.5" />
        <path d="M 152 44 L 156.5 48.5 L 165 39.5" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <StarFourPoint cx={202} cy={72} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'innovation': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={171} rx={116} ry={8} />

      {/* Row of ordinary identical gray cubes on the floor */}
      {[34, 82, 188, 236].map((bx) => (
        <rect
          key={bx}
          x={bx}
          y="136"
          width="34"
          height="32"
          rx="5"
          fill="#cbd5e1"
          stroke="#64748b"
          strokeWidth="2.2"
        />
      ))}

      {/* Rising golden lightbulb with creative gears & green sprout inside */}
      <g className="vv-box vv-anim-float">
        <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 72px' }}>
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4
            const x1 = 152 + Math.cos(a) * 42
            const y1 = 72 + Math.sin(a) * 42
            const x2 = 152 + Math.cos(a) * 53
            const y2 = 72 + Math.sin(a) * 53
            return (
              <line
                key={i}
                x1={x1.toFixed(1)}
                y1={y1.toFixed(1)}
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
                stroke="#f59e0b"
                strokeWidth="3"
                strokeLinecap="round"
              />
            )
          })}
        </g>

        {/* Glass bulb */}
        <path
          d="M 120 72 A 32 32 0 1 1 184 72 C 184 88 171 96 168 108 L 136 108 C 133 96 120 88 120 72 Z"
          fill="#fef08a"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Gear + fresh green shoot inside bulb */}
        <GearCog cx={144} cy={68} rOuter={11} rInner={8} rHole={3} teeth={7} fill="#38bdf8" holeFill="#fef08a" stroke="#1e2f47" strokeWidth={1.6} />
        <path d="M 158 98 Q 158 76 164 62" fill="none" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 160 76 Q 174 70 172 58 Q 160 62 160 76 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.6" />

        {/* Screw base */}
        <rect x="137" y="108" width="30" height="8" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
        <rect x="140" y="116" width="24" height="7" rx="3" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 145 123 A 7 6 0 0 0 159 123 Z" fill="#1e2f47" />
      </g>

      <DirectionArrow x1={152} y1={158} x2={152} y2={134} color="#285bcc" width={3} head={7} />
      <StarFourPoint cx={102} cy={40} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={204} cy={42} r={7.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'latest model': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Showroom spotlight shining down on #3 */}
      <polygon points="228,0 182,158 274,158" fill="#fef08a" opacity="0.45" />
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Generation 1: bulky old phone on low pedestal */}
      <line x1="68" y1="74" x2="68" y2="86" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <rect x="48" y="86" width="32" height="50" rx="6" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      <rect x="53" y="92" width="22" height="18" rx="2" fill="#94a3b8" />
      {[116, 122, 128].map((ky) => (
        <line key={ky} x1="54" y1={ky} x2="74" y2={ky} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      ))}
      <rect x="38" y="138" width="52" height="28" rx="5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <text x="64" y="157" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="800">1</text>

      {/* Generation 2: mid-era smartphone on medium pedestal */}
      <rect x="122" y="72" width="36" height="58" rx="7" fill="#dbeafe" stroke="#64748b" strokeWidth="2" />
      <rect x="126" y="79" width="28" height="40" rx="2" fill="#93c5fd" />
      <circle cx="140" cy="124" r="2.5" fill="#64748b" />
      <rect x="114" y="132" width="52" height="34" rx="5" fill="#e2ecf9" stroke="#94a3b8" strokeWidth="2" />
      <text x="140" y="154" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="800">2</text>

      {/* Progress arrows */}
      <DirectionArrow x1={92} y1={112} x2={114} y2={112} color="#94a3b8" width={2.4} head={6} />
      <DirectionArrow x1={166} y1={98} x2={192} y2={86} color="#285bcc" width={2.8} head={7} />

      {/* Generation 3 (Latest Model!): ultra-sleek bezel-less flagship on tall pedestal */}
      <g className="vv-box vv-anim-float">
        <rect x="204" y="36" width="48" height="78" rx="10" fill="#1e2f47" stroke="#285bcc" strokeWidth="2.6" />
        <rect x="207" y="39" width="42" height="72" rx="8" fill="#38bdf8" />
        <path d="M 212 46 L 236 46 L 212 82 Z" fill="#ffffff" opacity="0.35" />
        <rect x="221" y="42" width="14" height="3.5" rx="1.7" fill="#0f172a" />
      </g>
      <rect x="196" y="122" width="64" height="44" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <text x="228" y="150" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">3</text>

      <StarFourPoint cx={194} cy={40} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={52} r={8.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={262} cy={98} r={6.5} fill="#f59e0b" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'light-years ahead': () => (
    <VocabSvgCanvas bg="#0b132b">
      {/* Deep space stars & distant ringed planet */}
      <circle cx="48" cy="40" r="1.8" fill="#ffffff" opacity="0.7" />
      <circle cx="118" cy="30" r="2.2" fill="#93c5fd" opacity="0.8" />
      <circle cx="172" cy="156" r="2" fill="#ffffff" opacity="0.6" />
      <circle cx="272" cy="142" r="10" fill="#7c3aed" opacity="0.75" />
      <ellipse cx="272" cy="142" rx="18" ry="4.5" transform="rotate(-20 272 142)" fill="none" stroke="#ddd6fe" strokeWidth="1.6" />

      {/* Starting line & tiny slow rockets far behind on bottom-left */}
      <line x1="78" y1="126" x2="78" y2="174" stroke="#64748b" strokeWidth="2" strokeDasharray="4 4" />
      <polygon points="32,144 52,144 60,149 52,154 32,154" fill="#64748b" stroke="#94a3b8" strokeWidth="1.5" />
      <polygon points="40,162 58,162 66,166 58,170 40,170" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />

      {/* Hyperdrive warp trails spanning light-years across canvas */}
      <line x1="72" y1="148" x2="226" y2="62" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" opacity="0.35" />
      <g className="vv-box vv-anim-slide-right">
        <line x1="94" y1="126" x2="198" y2="68" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        <line x1="116" y1="132" x2="212" y2="78" stroke="#fde047" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Gleaming futuristic starship blazing far ahead in upper-right */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(242 52) rotate(-29)">
          <polygon points="-32,-8 -14,0 -32,8 -24,0" fill="#fbbf24" />
          <path
            d="M -20 -9 L 12 -9 Q 30 -9 38 0 Q 30 9 12 9 L -20 9 Z"
            fill="#ffffff"
            stroke="#38bdf8"
            strokeWidth="2.2"
          />
          <polygon points="-14,-9 -26,-20 -4,-9" fill="#285bcc" stroke="#bae6fd" strokeWidth="1.6" />
          <polygon points="-14,9 -26,20 -4,9" fill="#285bcc" stroke="#bae6fd" strokeWidth="1.6" />
          <ellipse cx="14" cy="0" rx="8" ry="4" fill="#38bdf8" />
        </g>
      </g>

      <StarFourPoint cx={224} cy={28} r={7.5} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={278} cy={76} r={7} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'obsolete': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={124} cy={166} rx={88} ry={8} />

      {/* Sleek wireless tablet gleaming softly in upper-right background */}
      <rect x="218" y="28" width="58" height="42" rx="7" fill="#ffffff" stroke="#93c5fd" strokeWidth="2" />
      <rect x="223" y="33" width="48" height="32" rx="4" fill="#dbeafe" />
      <StarFourPoint cx={276} cy={28} r={6} fill="#38bdf8" className="vv-anim-twinkle" />

      {/* Unplugged limp power cord on the floor */}
      <path d="M 68 144 C 46 144 48 162 28 158" fill="none" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="20" y="153" width="10" height="9" rx="2" fill="#334155" />
      <line x1="16" y1="155.5" x2="20" y2="155.5" stroke="#64748b" strokeWidth="2" />
      <line x1="16" y1="159.5" x2="20" y2="159.5" stroke="#64748b" strokeWidth="2" />

      {/* Bulky beige CRT monitor relic */}
      <polygon points="82,56 144,56 156,70 70,70" fill="#d6d3d1" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="62" y="64" width="102" height="78" rx="10" fill="#e7e5e4" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="74" y="74" width="78" height="54" rx="7" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      {/* Dead X eyes on CRT screen */}
      <path d="M 94 94 L 104 104 M 104 94 L 94 104" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 122 94 L 132 104 M 132 94 L 122 104" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="102" y1="115" x2="124" y2="115" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="92" y="142" width="42" height="10" rx="2" fill="#a8a29e" stroke="#1e2f47" strokeWidth="2" />
      <rect x="78" y="152" width="70" height="8" rx="3" fill="#d6d3d1" stroke="#1e2f47" strokeWidth="2" />

      {/* Cobweb draped across top-right corner of CRT */}
      <line x1="136" y1="64" x2="164" y2="92" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="148" y1="64" x2="164" y2="80" stroke="#94a3b8" strokeWidth="1.5" />
      <path d="M 146 64 Q 148 74 164 76" fill="none" stroke="#94a3b8" strokeWidth="1.4" />
      <path d="M 136 64 Q 142 82 164 88" fill="none" stroke="#94a3b8" strokeWidth="1.4" />

      {/* 3.5-inch floppy diskette leaning beside CRT */}
      <rect x="156" y="114" width="44" height="46" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="166" y="114" width="22" height="15" rx="1.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="163" y="135" width="30" height="20" rx="2" fill="#f5ead6" />

      {/* Red retired X badge */}
      <circle cx="62" cy="66" r="14" fill="#ef4444" stroke="#ffffff" strokeWidth="2.2" />
      <path d="M 57 61 L 67 71 M 67 61 L 57 71" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'out of date': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={104} cy={168} rx={70} ry={7} />

      {/* Yellowed expired calendar / software card on the left */}
      <path
        d="M 42 36 L 164 36 L 164 138 L 144 158 L 42 158 Z"
        fill="#fef3c7"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon points="144,158 144,138 164,138" fill="#fde68a" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <rect x="42" y="36" width="122" height="26" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" />
      {[68, 103, 138].map((rx) => (
        <rect key={rx} x={rx - 3} y="28" width="6" height="15" rx="3" fill="#475569" />
      ))}

      {/* Crossed-off old calendar grid cells */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => {
          const gx = 56 + c * 32
          const gy = 74 + r * 24
          return (
            <g key={`${r}-${c}`}>
              <rect x={gx} y={gy} width="22" height="17" rx="3" fill="#fde68a" stroke="#d97706" strokeWidth="1.4" />
              <line x1={gx + 4} y1={gy + 4} x2={gx + 18} y2={gy + 13} stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          )
        }),
      )}

      {/* Bold red expired alert badge on the old card */}
      <circle cx="154" cy="116" r="20" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" />
      <line x1="154" y1="105" x2="154" y2="117" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="154" cy="125" r="2.4" fill="#ffffff" />

      {/* Forward timeline arrow to current up-to-date card */}
      <DirectionArrow x1={178} y1={96} x2={208} y2={96} color="#285bcc" width={3} head={7.5} />

      {/* Crisp current calendar card on the right */}
      <g className="vv-box vv-anim-float">
        <rect x="216" y="54" width="64" height="78" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="216" y="54" width="64" height="20" rx="10" fill="#285bcc" />
        <rect x="216" y="64" width="64" height="10" fill="#285bcc" />
        <circle cx="248" cy="102" r="16" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
        <path d="M 241 102 L 246 107 L 256 96" fill="none" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'revolution': () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Old smoky industrial gear/wheel world being overturned on bottom-left */}
      <g opacity="0.82">
        <rect x="34" y="128" width="16" height="32" rx="2" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="42" cy="118" r="8" fill="#cbd5e1" />
        <GearCog cx={72} cy={146} rOuter={17} rInner={12} rHole={5} teeth={8} fill="#94a3b8" stroke="#475569" strokeWidth={1.8} />
      </g>

      {/* Dynamic 360-degree paradigm-shift vortex arrows */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <path
          d="M 88 82 A 66 66 0 0 1 212 68"
          fill="none"
          stroke="#f97316"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <polygon points="220,80 202,68 218,56" fill="#f97316" />

        <path
          d="M 216 110 A 66 66 0 0 1 92 124"
          fill="none"
          stroke="#285bcc"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <polygon points="84,112 102,124 86,136" fill="#285bcc" />
      </g>

      {/* Gleaming new futuristic skyline rising at center & upper-right */}
      <circle cx="152" cy="96" r="42" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
      <path d="M 124 118 L 124 88 L 138 78 L 138 118 Z" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 142 118 L 142 66 Q 152 56 162 66 L 162 118 Z" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
      <line x1="152" y1="48" x2="152" y2="60" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="166" y="82" width="16" height="36" rx="3" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 116 118 L 188 118" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />

      <StarFourPoint cx={246} cy={46} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={258} cy={88} r={6.5} fill="#f97316" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'state-of-the-art': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Dual architectural stage spotlights */}
      <polygon points="34,0 108,162 174,162" fill="#38bdf8" opacity="0.14" />
      <polygon points="270,0 130,162 196,162" fill="#fde047" opacity="0.12" />

      {/* Five golden pinnacle stars arched across top */}
      <StarFive cx={96} cy={34} rOuter={7.5} rInner={3.5} />
      <StarFive cx={122} cy={26} rOuter={8.5} rInner={4} />
      <g className="vv-box vv-anim-twinkle">
        <StarFive cx={152} cy={22} rOuter={10.5} rInner={4.8} fill="#fde047" />
      </g>
      <StarFive cx={182} cy={26} rOuter={8.5} rInner={4} />
      <StarFive cx={208} cy={34} rOuter={7.5} rInner={3.5} />

      {/* Precision quantum/optical showcase apparatus */}
      <path
        d="M 122 142 C 98 128 98 68 136 58 L 154 58 L 154 70 L 138 70 C 114 76 114 120 138 132 L 176 132 L 176 142 Z"
        fill="#f8fafc"
        stroke="#93c5fd"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="146" y="68" width="12" height="10" rx="2" fill="#285bcc" />
      <line x1="152" y1="78" x2="152" y2="128" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />

      {/* Levitating holographic diamond core + orbital ring */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 102px' }}>
        <ellipse cx="152" cy="102" rx="24" ry="9" fill="none" stroke="#38bdf8" strokeWidth="2" />
      </g>
      <g className="vv-box vv-anim-float">
        <polygon points="152,88 164,102 152,116 140,102" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
      </g>

      {/* Illuminated showcase pedestal with golden laurel accents */}
      <rect x="96" y="142" width="112" height="10" rx="5" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.8" />
      <rect x="86" y="152" width="132" height="18" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="2.2" />
      <path d="M 134 165 Q 122 162 120 156" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 170 165 Q 182 162 184 156" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="152" cy="161" r="3.5" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: People and technology
     ======================================================================== */

  'computer literate': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Desk surface */}
      <rect x="24" y="148" width="256" height="10" rx="5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />

      {/* Calm, confident person with glasses working smoothly */}
      <path d="M 56 148 Q 60 106 98 106 Q 134 106 138 148 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="98" cy="74" r="24" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 74 70 Q 76 46 102 48 Q 122 48 122 68 Q 108 60 92 62 Q 80 64 74 70 Z" fill="#1e2f47" />
      {/* Glasses & relaxed smile */}
      <rect x="84" y="68" width="12" height="9" rx="2.5" fill="#ffffff" fillOpacity="0.6" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="100" y="68" width="12" height="9" rx="2.5" fill="#ffffff" fillOpacity="0.6" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="96" y1="72" x2="100" y2="72" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 92 85 Q 98 90 105 85" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* Sleeves & hands poised comfortably on keyboard */}
      <path d="M 122 126 L 156 142" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
      <path d="M 122 126 L 156 142" fill="none" stroke="#0f766e" strokeWidth="8.6" strokeLinecap="round" />
      <path d="M 94 126 Q 106 144 134 143" fill="none" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
      <path d="M 94 126 Q 106 144 134 143" fill="none" stroke="#0d9488" strokeWidth="9.6" strokeLinecap="round" />
      <ellipse cx="140" cy="144" rx="9" ry="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <ellipse cx="160" cy="144" rx="9" ry="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />

      {/* Open laptop on desk */}
      <polygon points="168,94 248,94 238,144 158,144" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="173,99 242,99 234,139 165,139" fill="#dbeafe" />
      <rect x="134" y="142" width="108" height="6" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />

      {/* Floating mastered UI windows & green checkmarks */}
      <g className="vv-box vv-anim-float">
        <rect x="148" y="34" width="54" height="38" rx="7" fill="#ffffff" stroke="#285bcc" strokeWidth="2" />
        <polyline points="162,48 156,53 162,58" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
        <polyline points="184,48 190,53 184,58" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="175" y1="45" x2="169" y2="61" stroke="#0d9488" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      <g className="vv-box vv-anim-float-delay">
        <rect x="214" y="42" width="56" height="40" rx="7" fill="#ffffff" stroke="#16a34a" strokeWidth="2" />
        <rect x="224" y="62" width="8" height="12" rx="1.5" fill="#4ade80" />
        <rect x="236" y="56" width="8" height="18" rx="1.5" fill="#22c55e" />
        <rect x="248" y="50" width="8" height="24" rx="1.5" fill="#16a34a" />
      </g>

      <circle cx="48" cy="62" r="13" fill="#16a34a" stroke="#ffffff" strokeWidth="2.2" />
      <path d="M 42.5 62 L 46.5 66 L 54 58" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'technophile': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={171} rx={72} ry={8} />

      {/* Beaming gadget lover surrounded by favorite devices */}
      <path d="M 104 166 Q 108 116 152 116 Q 196 116 200 166 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Over-ear headphones band */}
      <path d="M 122 82 A 30 30 0 0 1 182 82" fill="none" stroke="#1e2f47" strokeWidth="4.5" />
      <rect x="116" y="76" width="10" height="20" rx="5" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
      <rect x="178" y="76" width="10" height="20" rx="5" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />

      {/* Happy face with starry eyes */}
      <circle cx="152" cy="84" r="25" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 128 76 Q 134 56 156 58 Q 174 60 176 76 Q 160 68 144 70 Z" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />
      <StarFourPoint cx={142} cy={82} r={5.5} fill="#285bcc" />
      <StarFourPoint cx={162} cy={82} r={5.5} fill="#285bcc" />
      <path d="M 142 94 Q 152 104 162 94 Z" fill="#fb7185" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Holding sleek tablet & smartphone enthusiastically */}
      <rect x="114" y="120" width="38" height="44" rx="6" transform="rotate(-10 133 142)" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="119" y="125" width="28" height="33" rx="3" transform="rotate(-10 133 142)" fill="#38bdf8" />
      <rect x="160" y="124" width="24" height="38" rx="5" transform="rotate(12 172 143)" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="164" y="129" width="16" height="27" rx="2" transform="rotate(12 172 143)" fill="#4ade80" />
      <ellipse cx="114" cy="146" rx="6.2" ry="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <ellipse cx="185" cy="147" rx="5.8" ry="4.8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />

      {/* Beating hearts showing pure love for tech */}
      <g className="vv-box vv-anim-heartbeat">
        <HeartGlyph cx={106} cy={38} s={1.15} />
        <HeartGlyph cx={198} cy={36} s={1.15} />
        <HeartGlyph cx={152} cy={24} s={0.95} />
      </g>

      {/* Hovering quadcopter drone & smartwatch gadget */}
      <g className="vv-box vv-anim-float">
        <line x1="40" y1="68" x2="82" y2="68" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="61" cy="70" rx="11" ry="6" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
        <line x1="34" y1="63" x2="48" y2="63" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="74" y1="63" x2="88" y2="63" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="236" y="64" width="22" height="38" rx="6" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" />
        <rect x="232" y="72" width="30" height="22" rx="6" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="247" cy="83" r="5" fill="#38bdf8" />
      </g>
    </VocabSvgCanvas>
  ),

  'technophobe': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />

      {/* Anxious, sweating person recoiling in fear on the left */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 42 164 Q 46 116 86 118 Q 120 120 124 164 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="82" cy="82" r="24" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 58 76 Q 62 54 86 56 Q 106 58 106 76 Q 92 68 74 70 Z" fill="#475569" stroke="#1e2f47" strokeWidth="1.8" />

        {/* Wide frightened eyes & wavy grimace */}
        <circle cx="74" cy="80" r="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="75" cy="80" r="2" fill="#1e2f47" />
        <circle cx="91" cy="80" r="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="92" cy="80" r="2" fill="#1e2f47" />
        <path d="M 73 95 Q 78 91 83 95 T 93 95" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

        {/* Sweat drop on temple */}
        <path d="M 54 68 Q 49 77 54 81 Q 59 77 54 68 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />

        {/* Defensive raised arms & hands pushing away */}
        <path d="M 102 128 L 136 120" fill="none" stroke="#1e2f47" strokeWidth="13.4" strokeLinecap="round" />
        <path d="M 102 128 L 136 120" fill="none" stroke="#d97706" strokeWidth="9" strokeLinecap="round" />
        <path d="M 76 138 Q 98 134 118 114" fill="none" stroke="#1e2f47" strokeWidth="14.4" strokeLinecap="round" />
        <path d="M 76 138 Q 98 134 118 114" fill="none" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" />
        <rect x="114" y="96" width="14" height="22" rx="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <rect x="132" y="102" width="14" height="22" rx="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Intimidating laptop, tangled wires & pop-up error alerts on the right */}
      <path d="M 164 152 C 142 158 156 134 176 140 C 194 146 254 166 276 146" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      <polygon points="184,96 266,96 274,148 176,148" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="190,102 260,102 266,142 184,142" fill="#fee2e2" />
      <polygon points="225,108 240,134 210,134" fill="#ef4444" stroke="#991b1b" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="225" y1="116" x2="225" y2="125" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="225" cy="130" r="1.8" fill="#ffffff" />
      <rect x="164" y="148" width="112" height="7" rx="3.5" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />

      {/* Looming confusing pop-up bubbles */}
      <g className="vv-box vv-anim-float">
        <rect x="164" y="42" width="42" height="32" rx="7" fill="#ffffff" stroke="#ef4444" strokeWidth="2.2" />
        <text x="185" y="64" textAnchor="middle" fill="#ef4444" fontSize="18" fontWeight="800">?!</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="220" y="36" width="46" height="36" rx="7" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <GearCog cx={243} cy={54} rOuter={11} rInner={8} rHole={3} teeth={7} fill="#94a3b8" stroke="#1e2f47" strokeWidth={1.6} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Impact and thinking about the future
     ======================================================================== */

  'have an impact on something': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={166} cy={166} rx={106} ry={8} />
      <line x1="28" y1="156" x2="280" y2="156" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Left cause: swinging cobalt kinetic pendulum sphere */}
      <line x1="56" y1="22" x2="104" y2="22" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '80px 22px' }}>
        <line x1="80" y1="22" x2="108" y2="106" stroke="#475569" strokeWidth="2.6" />
        <circle cx="108" cy="108" r="19" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="102" cy="102" r="5" fill="#93c5fd" opacity="0.7" />
      </g>

      {/* Cause-to-effect directional arrow */}
      <DirectionArrow x1={132} y1={108} x2={164} y2={108} color="#f59e0b" width={3.2} head={8} />

      {/* Right target ("something"): domino chain lighting up & rippling */}
      <circle cx="218" cy="112" r="44" fill="none" stroke="#f59e0b" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />

      <g transform="rotate(14 184 154)">
        <rect x="174" y="86" width="20" height="68" rx="4" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      <g transform="rotate(24 216 154)">
        <rect x="206" y="86" width="20" height="68" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      </g>

      {/* Final target globe/object glowing emerald from the effect */}
      <circle cx="254" cy="128" r="24" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="254" cy="128" rx="11" ry="24" fill="none" stroke="#bbf7d0" strokeWidth="1.6" />
      <line x1="230" y1="128" x2="278" y2="128" stroke="#bbf7d0" strokeWidth="1.6" />
      <StarFourPoint cx={268} cy={88} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'impact': () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Solid surface plate with impact indentation */}
      <path
        d="M 24 134 L 122 134 L 152 146 L 182 134 L 280 134 L 280 168 L 24 168 Z"
        fill="#cbd5e1"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Concentric shockwave ellipses expanding across surface */}
      <ellipse cx="152" cy="136" rx="56" ry="13" fill="none" stroke="#f97316" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      <ellipse cx="152" cy="136" rx="84" ry="18" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.65" />

      {/* Radial collision starburst at contact point */}
      <polygon
        points="152,92 164,114 192,102 174,124 202,134 170,138 152,152 134,138 102,134 130,124 112,102 140,114"
        fill="#fde047"
        stroke="#ea580c"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Diagonal fiery speed streaks from upper-left */}
      <line x1="54" y1="22" x2="126" y2="94" stroke="#f97316" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <line x1="74" y1="18" x2="136" y2="80" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="46" y1="40" x2="112" y2="106" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />

      {/* Heavy kinetic sphere striking the center */}
      <circle cx="148" cy="112" r="21" fill="#1e2f47" stroke="#0f172a" strokeWidth="2.4" />
      <circle cx="141" cy="104" r="6" fill="#60a5fa" opacity="0.75" />

      {/* Flying debris droplets */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="94" cy="96" r="4.5" fill="#f97316" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="210" cy="92" r="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="226" cy="112" r="3.8" fill="#64748b" stroke="#1e2f47" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'in the long run': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Bright distant horizon sun */}
      <SunWithRays cx={246} cy={44} r={17} rayLen={7} />

      {/* Layered distant & foreground green hills */}
      <path d="M 0 102 Q 96 76 196 92 T 304 84 L 304 192 L 0 192 Z" fill="#86efac" />
      <path d="M 0 136 Q 112 112 214 132 T 304 124 L 304 192 L 0 192 Z" fill="#22c55e" />

      {/* Long winding S-curve path from foreground into the far distance */}
      <path
        d="M 48 192 C 48 154 188 160 188 130 C 188 106 96 112 102 94 C 108 78 212 86 226 78"
        fill="none"
        stroke="#fde68a"
        strokeWidth="15"
        strokeLinecap="butt"
      />
      <path
        d="M 48 192 C 48 154 188 160 188 130 C 188 106 96 112 102 94 C 108 78 212 86 226 78"
        fill="none"
        stroke="#d97706"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="butt"
      />

      {/* Stage 1 (foreground start): tiny humble green sprout */}
      <ellipse cx="82" cy="168" rx="16" ry="5" fill="#78350f" />
      <path d="M 82 168 L 82 152" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <path d="M 82 158 Q 70 152 74 144 Q 82 148 82 158 Z" fill="#4ade80" stroke="#14532d" strokeWidth="1.6" />
      <path d="M 82 155 Q 94 149 90 141 Q 82 145 82 155 Z" fill="#4ade80" stroke="#14532d" strokeWidth="1.6" />

      {/* Stage 2 (midground): growing sapling */}
      <line x1="168" y1="126" x2="168" y2="108" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="168" cy="104" r="10" fill="#16a34a" stroke="#14532d" strokeWidth="1.8" />

      {/* Stage 3 (far horizon): thriving, fruit-bearing giant tree */}
      <rect x="222" y="64" width="8" height="18" rx="2" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="216" cy="54" r="14" fill="#15803d" stroke="#14532d" strokeWidth="1.8" />
      <circle cx="236" cy="54" r="14" fill="#15803d" stroke="#14532d" strokeWidth="1.8" />
      <circle cx="226" cy="42" r="16" fill="#16a34a" stroke="#14532d" strokeWidth="1.8" />
      <circle cx="218" cy="48" r="3" fill="#fbbf24" />
      <circle cx="233" cy="44" r="3" fill="#fbbf24" />
      <circle cx="226" cy="57" r="3" fill="#fbbf24" />
      <StarFourPoint cx={200} cy={34} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'make predictions': (uid) => (
    <VocabSvgCanvas bg="#eef4fc">
      <defs>
        <radialGradient id={`${uid}-orb`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f5d0fe" />
          <stop offset="55%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#312e81" />
        </radialGradient>
      </defs>
      <GroundShadow cx={92} cy={166} rx={52} ry={7} />

      {/* Luminous crystal ball on left */}
      <circle cx="92" cy="104" r="46" fill="none" stroke="#a855f7" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="92" cy="104" r="38" fill={`url(#${uid}-orb)`} stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 68 86 A 28 28 0 0 1 102 74" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      <StarFourPoint cx={84} cy={102} r={7} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={106} cy={114} r={5.5} fill="#bae6fd" className="vv-anim-twinkle-2" />
      <polygon points="66,138 118,138 126,158 58,158" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="54" y="156" width="76" height="8" rx="4" fill="#b45309" stroke="#1e2f47" strokeWidth="2" />

      {/* Forecast chart board on right with solid past + dashed future projections */}
      <rect x="150" y="32" width="130" height="118" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="164" y1="132" x2="266" y2="132" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="210" y1="44" x2="210" y2="132" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />

      {/* Solid known trend up to divider */}
      <polyline
        points="164,116 180,106 194,110 210,90"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="210" cy="90" r="4.5" fill="#285bcc" />

      {/* Three projected future scenarios branching rightward */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 210 90 Q 236 68 258 54" fill="none" stroke="#16a34a" strokeWidth="2.8" strokeDasharray="5 4" strokeLinecap="round" />
        <polygon points="264,50 253,51 259,60" fill="#16a34a" />
        <path d="M 210 90 L 258 84" fill="none" stroke="#38bdf8" strokeWidth="2.6" strokeDasharray="5 4" strokeLinecap="round" />
        <path d="M 210 90 Q 236 106 258 116" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="5 4" strokeLinecap="round" />
      </g>

      <circle cx="262" cy="40" r="11" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.8" />
      <text x="262" y="45" textAnchor="middle" fill="#7c3aed" fontSize="13" fontWeight="800">?</text>
    </VocabSvgCanvas>
  ),

  'only a matter of time': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={104} cy={169} rx={52} ry={7} />

      {/* Hourglass on the left with final grains of sand running out */}
      <rect x="64" y="28" width="80" height="10" rx="5" fill="#b45309" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="64" y="154" width="80" height="10" rx="5" fill="#b45309" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="72" y1="38" x2="72" y2="154" stroke="#92400e" strokeWidth="3" />
      <line x1="136" y1="38" x2="136" y2="154" stroke="#92400e" strokeWidth="3" />

      {/* Glass bulbs */}
      <path
        d="M 78 38 C 78 72 100 88 100 96 C 100 104 78 120 78 154 L 130 154 C 130 120 108 104 108 96 C 108 88 130 72 130 38 Z"
        fill="#e0f2fe"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Tiny remaining sand sliver at top */}
      <polygon points="94,80 114,80 104,93" fill="#f59e0b" />
      {/* Dripping sand grains */}
      <circle cx="104" cy="102" r="2.6" fill="#f59e0b" className="vv-box vv-anim-drip" />
      {/* Nearly full sand mound at bottom */}
      <path d="M 80 153 Q 84 118 104 116 Q 124 118 128 153 Z" fill="#f59e0b" />

      {/* Inevitable trigger arrow */}
      <DirectionArrow x1={148} y1={96} x2={182} y2={96} color="#285bcc" width={3} head={7.5} />

      {/* 95% complete countdown ring about to trigger event on the right */}
      <circle cx="232" cy="96" r="42" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <circle cx="232" cy="96" r="34" fill="none" stroke="#e2e8f0" strokeWidth="7" />
      {/* Almost-closed emerald progress ring (inevitable completion) */}
      <path
        d="M 232 62 A 34 34 0 1 1 216 66"
        fill="none"
        stroke="#16a34a"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="232" cy="96" r="22" fill="none" stroke="#22c55e" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <StarFourPoint cx={232} cy={96} r={14} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'only time will tell': () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Forking path splitting from behind the clock into two unknown doors */}
      <path
        d="M 118 96 L 154 96 Q 178 96 196 58"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 154 96 Q 178 96 196 136"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Ticking clock on the left */}
      <AnalogClockDial
        cx={80}
        cy={96}
        r={44}
        hourAngle={-45}
        minuteAngle={30}
        animateMinute
        animateSecond
        rimColor="#285bcc"
      />

      {/* Upper mystery outcome door (sunny / green ?) */}
      <rect x="202" y="22" width="68" height="62" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
      <g className="vv-box vv-anim-float">
        <circle cx="236" cy="53" r="17" fill="#ffffff" stroke="#16a34a" strokeWidth="2" />
        <text x="236" y="60" textAnchor="middle" fill="#15803d" fontSize="21" fontWeight="800">?</text>
      </g>

      {/* Lower mystery outcome door (twilight / coral ?) */}
      <rect x="202" y="108" width="68" height="62" rx="10" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.4" />
      <g className="vv-box vv-anim-float-delay">
        <circle cx="236" cy="139" r="17" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
        <text x="236" y="146" textAnchor="middle" fill="#6d28d9" fontSize="21" fontWeight="800">?</text>
      </g>
    </VocabSvgCanvas>
  ),

  'shape of things to come': () => (
    <VocabSvgCanvas bg="#0b192f">
      {/* Blueprint perspective grid floor */}
      <line x1="16" y1="148" x2="288" y2="148" stroke="#1e3a8a" strokeWidth="1.8" />
      <line x1="8" y1="168" x2="296" y2="168" stroke="#1e3a8a" strokeWidth="1.6" />
      {[44, 98, 152, 206, 260].map((gx) => (
        <line key={gx} x1="152" y1="126" x2={gx} y2="192" stroke="#1e3a8a" strokeWidth="1.5" />
      ))}

      {/* Luminous cyan wireframe silhouette of a futuristic city & flying craft */}
      <g stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Geodesic eco-dome */}
        <path d="M 48 148 A 38 38 0 0 1 124 148 Z" fill="#38bdf8" fillOpacity="0.12" />
        <path d="M 66 148 A 20 38 0 0 1 106 148" fill="none" strokeDasharray="4 3" />
        <line x1="54" y1="128" x2="118" y2="128" strokeDasharray="4 3" />

        {/* Soaring twisted futuristic spire */}
        <polygon points="136,148 146,42 158,30 170,42 180,148" fill="#38bdf8" fillOpacity="0.14" />
        <line x1="158" y1="16" x2="158" y2="30" />
        <line x1="142" y1="74" x2="174" y2="74" strokeDasharray="4 3" />
        <line x1="139" y1="108" x2="177" y2="108" strokeDasharray="4 3" />

        {/* Sky-bridge & arched right tower */}
        <path d="M 176 96 Q 202 86 222 96" fill="none" />
        <path d="M 216 148 L 216 72 Q 238 54 256 72 L 256 148 Z" fill="#38bdf8" fillOpacity="0.12" />
      </g>

      {/* Blueprint vertex nodes */}
      {[
        [86, 110],
        [158, 30],
        [236, 63],
      ].map(([vx, vy], i) => (
        <circle key={i} cx={vx} cy={vy} r="3.8" fill="#bae6fd" />
      ))}

      {/* Wireframe flying craft silhouette */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 68 62 Q 92 48 118 60 Q 94 68 68 62 Z"
          fill="#bae6fd"
          fillOpacity="0.24"
          stroke="#7dd3fc"
          strokeWidth="2"
        />
        <ellipse cx="94" cy="63" rx="18" ry="4" fill="none" stroke="#fde047" strokeWidth="1.6" strokeDasharray="3 3" />
      </g>

      {/* Holographic laser scan bar sweeping over the emerging future shape */}
      <g className="vv-anim-scan">
        <rect x="28" y="88" width="248" height="14" fill="#38bdf8" opacity="0.16" />
        <line x1="28" y1="95" x2="276" y2="95" stroke="#4ade80" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="28" cy="95" r="3.5" fill="#4ade80" />
        <circle cx="276" cy="95" r="3.5" fill="#4ade80" />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
