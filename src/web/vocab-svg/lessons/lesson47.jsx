import React from 'react'
import {
  AnalogClockDial,
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 47: Travel and accommodation (68 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   ========================================================================== */

const INK = '#1e2f47'

function SoftCloud({ x, y, scale = 1, fill = '#ffffff', opacity = 0.92, className = '' }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      opacity={opacity}
      className={className || undefined}
    >
      <path
        d="M -22 8 H 24 A 9 9 0 0 0 24 -10 A 13 13 0 0 0 0 -16 A 11 11 0 0 0 -20 -8 A 8 8 0 0 0 -22 8 Z"
        fill={fill}
        stroke="#cbd5e1"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </g>
  )
}

function CheckBadge({ cx, cy, r = 13, fill = '#16a34a', stroke = '#14532d' }) {
  return (
    <g>
      <circle cx={cx} cy={cy + 2} r={r} fill="#0f172a" opacity="0.12" />
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="2.2" />
      <path
        d={`M ${cx - r * 0.42} ${cy + 0.5} L ${cx - r * 0.1} ${cy + r * 0.34} L ${cx + r * 0.45} ${cy - r * 0.32}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function CrossBadge({ cx, cy, r = 13, fill = '#ef4444', stroke = '#991b1b' }) {
  const d = r * 0.36
  return (
    <g>
      <circle cx={cx} cy={cy + 2} r={r} fill="#0f172a" opacity="0.12" />
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="2.2" />
      <path
        d={`M ${cx - d} ${cy - d} L ${cx + d} ${cy + d} M ${cx + d} ${cy - d} L ${cx - d} ${cy + d}`}
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </g>
  )
}

function PineTree({ x, y, scale = 1, dark = false }) {
  const c1 = dark ? '#14532d' : '#15803d'
  const c2 = dark ? '#166534' : '#16a34a'
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-3.5" y="14" width="7" height="12" rx="1.5" fill="#78350f" stroke={INK} strokeWidth="1.8" />
      <polygon points="0,-24 -18,14 18,14" fill={c1} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="0,-30 -14,-1 14,-1" fill={c2} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Places to stay (13 terms)
     ======================================================================== */

  'accommodation': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={124} ry={9} />
      {/* Soft landscape base */}
      <rect x="20" y="148" width="264" height="16" rx="8" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.8" />

      {/* Left card: Tall city hotel */}
      <g>
        <rect x="34" y="66" width="62" height="84" rx="5" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <rect x="30" y="60" width="70" height="10" rx="3" fill="#285bcc" stroke={INK} strokeWidth="2" />
        {[78, 96, 114].map((wy) =>
          [44, 61, 78].map((wx) => (
            <rect key={`${wx}-${wy}`} x={wx} y={wy} width="10" height="11" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.5" />
          )),
        )}
        <rect x="56" y="132" width="18" height="18" rx="2" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Center card: Cozy peaked guesthouse / inn */}
      <g>
        <rect x="114" y="84" width="76" height="66" rx="5" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
        <polygon points="106,86 152,52 198,86" fill="#ef4444" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="142" y="118" width="20" height="32" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2" />
        <circle cx="157" cy="134" r="2" fill="#fde68a" />
        <rect x="123" y="98" width="14" height="14" rx="2.5" fill="#bae6fd" stroke={INK} strokeWidth="1.7" />
        <rect x="167" y="98" width="14" height="14" rx="2.5" fill="#bae6fd" stroke={INK} strokeWidth="1.7" />
      </g>

      {/* Right card: Wooden A-frame cabin */}
      <g>
        <polygon points="208,150 239,76 270,150" fill="#d97706" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <polygon points="216,150 239,94 262,150" fill="#f5ead6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <rect x="232" y="124" width="14" height="26" rx="2" fill="#85532c" stroke={INK} strokeWidth="1.8" />
        <circle cx="239" cy="110" r="6" fill="#fde68a" stroke={INK} strokeWidth="1.7" />
      </g>

      {/* Floating location pin with bed symbol */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 152 54 C 138 38 132 29 132 22 A 20 20 0 1 1 172 22 C 172 29 166 38 152 54 Z"
          fill="#285bcc"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <circle cx="152" cy="22" r="12" fill="#ffffff" />
        <path d="M 144 26 V 18 M 144 23 H 160 V 26 M 147 20 H 152" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'apartments': () => (
    <VocabSvgCanvas bg="#f1f6fd">
      <SoftCloud x={52} y={36} scale={0.85} />
      <SoftCloud x={256} y={44} scale={0.75} />
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />

      {/* Bushes */}
      <circle cx="62" cy="154" r="13" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <circle cx="242" cy="154" r="13" fill="#16a34a" stroke={INK} strokeWidth="2" />

      {/* Main wide residential apartment block */}
      <rect x="70" y="26" width="164" height="140" rx="6" fill="#f5ead6" stroke={INK} strokeWidth="2.5" />
      <rect x="64" y="20" width="176" height="10" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      {/* Side wing shadow accent */}
      <rect x="218" y="30" width="16" height="136" fill="#e5d5bc" />

      {/* 3 floors x 3 apartment units with individual balconies */}
      {[38, 74, 110].map((fy, row) =>
        [82, 134, 186].map((fx, col) => {
          const warm = (row + col) % 2 === 0
          return (
            <g key={`${row}-${col}`}>
              <rect
                x={fx}
                y={fy}
                width="36"
                height="24"
                rx="3"
                fill={warm ? '#fef08a' : '#bae6fd'}
                stroke={INK}
                strokeWidth="1.9"
              />
              <line x1={fx + 18} y1={fy} x2={fx + 18} y2={fy + 24} stroke={INK} strokeWidth="1.5" />
              {/* Individual unit balcony */}
              <rect x={fx - 3} y={fy + 16} width="42" height="10" rx="2" fill="#ffffff" fillOpacity="0.82" stroke={INK} strokeWidth="1.8" />
              <line x1={fx + 6} y1={fy + 16} x2={fx + 6} y2={fy + 26} stroke={INK} strokeWidth="1.4" />
              <line x1={fx + 18} y1={fy + 16} x2={fx + 18} y2={fy + 26} stroke={INK} strokeWidth="1.4" />
              <line x1={fx + 30} y1={fy + 16} x2={fx + 30} y2={fy + 26} stroke={INK} strokeWidth="1.4" />
              {warm && <circle cx={fx + 31} cy={fy + 13} r="4" fill="#22c55e" stroke={INK} strokeWidth="1.3" />}
            </g>
          )
        }),
      )}

      {/* Ground lobby entrance + apartment mailboxes */}
      <rect x="132" y="142" width="40" height="24" rx="3" fill="#3b82f6" stroke={INK} strokeWidth="2.1" />
      <line x1="152" y1="142" x2="152" y2="166" stroke={INK} strokeWidth="1.8" />
      <rect x="88" y="146" width="28" height="14" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="1.7" />
      <line x1="97" y1="146" x2="97" y2="160" stroke={INK} strokeWidth="1.3" />
      <line x1="107" y1="146" x2="107" y2="160" stroke={INK} strokeWidth="1.3" />
    </VocabSvgCanvas>
  ),

  'bed and breakfast': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={169} rx={122} ry={9} />

      {/* Charming background country B&B cottage silhouette */}
      <g opacity="0.95">
        <rect x="30" y="64" width="96" height="92" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <polygon points="22,68 78,28 134,68" fill="#d97706" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="98" y="32" width="12" height="22" rx="2" fill="#b45309" stroke={INK} strokeWidth="2" />
        <rect x="46" y="78" width="22" height="22" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
        <rect x="88" y="78" width="22" height="22" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
        <rect x="66" y="116" width="24" height="40" rx="12" fill="#16a34a" stroke={INK} strokeWidth="2" />
      </g>

      {/* Split emblem card on right: Cozy Bed + Hot Breakfast */}
      <rect x="114" y="42" width="164" height="118" rx="16" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <line x1="196" y1="54" x2="196" y2="148" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="4 4" />

      {/* Left half of card: Cozy Bed */}
      <g>
        <rect x="126" y="96" width="58" height="36" rx="5" fill="#dbeafe" stroke={INK} strokeWidth="2.1" />
        <rect x="126" y="80" width="10" height="58" rx="3" fill="#85532c" stroke={INK} strokeWidth="2.1" />
        <rect x="176" y="106" width="8" height="32" rx="3" fill="#85532c" stroke={INK} strokeWidth="2.1" />
        <rect x="136" y="88" width="18" height="11" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <path d="M 148 96 H 184 V 124 H 148 Z" fill="#3b82f6" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      </g>

      {/* Plus connector badge */}
      <circle cx="196" cy="100" r="12" fill="#f59e0b" stroke={INK} strokeWidth="2.1" />
      <text x="196" y="105" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">+</text>

      {/* Right half of card: Steaming Coffee + Sunny Egg & Croissant Plate */}
      <g>
        {/* Steaming cup */}
        <path d="M 228 66 Q 225 58 229 52" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
        <path d="M 240 68 Q 237 60 241 54" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />
        <path d="M 220 72 H 248 V 88 A 10 10 0 0 1 238 98 H 230 A 10 10 0 0 1 220 88 Z" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <path d="M 248 76 H 254 A 5 5 0 0 1 254 86 H 248" fill="none" stroke={INK} strokeWidth="2" />

        {/* Breakfast plate with sunny-side-up egg + croissant */}
        <ellipse cx="238" cy="126" rx="28" ry="18" fill="#f8fafc" stroke={INK} strokeWidth="2.1" />
        <path d="M 218 126 C 216 116 232 114 236 122 C 240 130 222 136 218 126 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <circle cx="227" cy="124" r="5.5" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
        <path d="M 242 118 Q 258 116 256 132 Q 248 128 242 132 Q 246 124 242 118 Z" fill="#f59e0b" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'cabin': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Forest backdrop */}
      <path d="M 0 144 Q 88 128 176 140 T 304 136 L 304 192 L 0 192 Z" fill="#bbf7d0" />
      <PineTree x={44} y={118} scale={1.15} dark />
      <PineTree x={262} y={114} scale={1.2} dark />
      <PineTree x={72} y={128} scale={0.85} />
      <GroundShadow cx={154} cy={162} rx={88} ry={9} />

      {/* Stone chimney with rising smoke */}
      <path d="M 206 42 Q 202 30 210 20" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 215 46 Q 212 34 219 25" stroke="#cbd5e1" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />
      <rect x="198" y="48" width="20" height="42" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <line x1="198" y1="60" x2="218" y2="60" stroke={INK} strokeWidth="1.6" />
      <line x1="198" y1="72" x2="218" y2="72" stroke={INK} strokeWidth="1.6" />

      {/* Horizontal stacked round logs with protruding notched log ends */}
      {[94, 108, 122, 136, 150].map((ly, idx) => (
        <g key={ly}>
          <rect x="84" y={ly - 7} width="136" height="14" rx="7" fill={idx % 2 === 0 ? '#b47b4c' : '#9a6338'} stroke={INK} strokeWidth="2.1" />
          <circle cx="84" cy={ly} r="6.5" fill="#eab308" fillOpacity="0.35" />
          <circle cx="84" cy={ly} r="6.5" fill="#d6a273" stroke={INK} strokeWidth="2" />
          <circle cx="220" cy={ly} r="6.5" fill="#d6a273" stroke={INK} strokeWidth="2" />
        </g>
      ))}

      {/* Single-story rustic gable roof */}
      <polygon points="72,92 152,44 232,92" fill="#78350f" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="86,92 152,53 218,92" fill="#9a6338" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Wooden door + glowing cozy paned window */}
      <rect x="108" y="112" width="30" height="45" rx="3" fill="#78350f" stroke={INK} strokeWidth="2.2" />
      <circle cx="132" cy="136" r="2.5" fill="#fbbf24" />
      <rect x="158" y="110" width="34" height="28" rx="3" fill="#fef08a" stroke={INK} strokeWidth="2.2" />
      <line x1="175" y1="110" x2="175" y2="138" stroke={INK} strokeWidth="1.8" />
      <line x1="158" y1="124" x2="192" y2="124" stroke={INK} strokeWidth="1.8" />
      {/* Stone front step */}
      <rect x="102" y="156" width="42" height="7" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="1.9" />
    </VocabSvgCanvas>
  ),

  'chalet': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Jagged snow-capped Swiss Alps background */}
      <polygon points="8,154 66,46 128,154" fill="#93c5fd" stroke="#60a5fa" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="47,81 66,46 86,82 74,76 66,84 57,76" fill="#ffffff" />
      <polygon points="184,154 246,38 300,154" fill="#93c5fd" stroke="#60a5fa" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="224,78 246,38 266,76 254,70 246,80 236,71" fill="#ffffff" />

      {/* Snowy slope ground */}
      <path d="M 0 148 Q 152 138 304 150 L 304 192 L 0 192 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <GroundShadow cx={152} cy={164} rx={88} ry={8} />

      {/* Stone ground foundation */}
      <rect x="88" y="128" width="128" height="32" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" />
      {/* Timber upper stories */}
      <polygon points="88,128 88,88 152,44 216,88 216,128" fill="#b47b4c" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Carved Swiss wooden second-floor balcony with red geraniums */}
      <rect x="96" y="98" width="112" height="12" rx="2" fill="#85532c" stroke={INK} strokeWidth="2" />
      {[108, 124, 140, 156, 172, 188].map((bx) => (
        <line key={bx} x1={bx} y1="98" x2={bx} y2="110" stroke="#fde68a" strokeWidth="1.8" />
      ))}
      {[114, 152, 190].map((fx) => (
        <circle key={fx} cx={fx} cy="97" r="4.2" fill="#ef4444" stroke={INK} strokeWidth="1.4" />
      ))}

      {/* Windows + arched ground door */}
      <rect x="134" y="68" width="36" height="26" rx="3" fill="#fef08a" stroke={INK} strokeWidth="2" />
      <line x1="152" y1="68" x2="152" y2="94" stroke={INK} strokeWidth="1.6" />
      <rect x="140" y="134" width="24" height="26" rx="10" fill="#78350f" stroke={INK} strokeWidth="2" />
      <rect x="102" y="136" width="22" height="14" rx="2" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      <rect x="180" y="136" width="22" height="14" rx="2" fill="#fef08a" stroke={INK} strokeWidth="1.8" />

      {/* Wide overhanging Swiss A-frame roof laden with thick snow */}
      <path d="M 64 98 L 152 34 L 240 98 L 230 105 L 152 48 L 74 105 Z" fill="#78350f" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M 62 95 Q 108 62 152 28 Q 196 62 242 95 Q 232 100 224 93 L 152 40 L 80 93 Q 72 100 62 95 Z" fill="#ffffff" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />

      {/* Drifting Alpine snowflakes */}
      <circle cx="44" cy="46" r="3.2" fill="#ffffff" className="vv-anim-snow" />
      <circle cx="112" cy="30" r="3" fill="#ffffff" className="vv-anim-snow-2" />
      <circle cx="276" cy="42" r="3.4" fill="#ffffff" className="vv-anim-snow" />
    </VocabSvgCanvas>
  ),

  'dorm': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Shared dormitory interior wall & wooden floor */}
      <rect x="0" y="144" width="304" height="48" fill="#e2e8f0" />
      <line x1="0" y1="144" x2="304" y2="144" stroke={INK} strokeWidth="2.2" />

      {/* Window in center back */}
      <rect x="148" y="30" width="44" height="48" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="2.1" />
      <line x1="170" y1="30" x2="170" y2="78" stroke={INK} strokeWidth="1.6" />
      <line x1="148" y1="54" x2="192" y2="54" stroke={INK} strokeWidth="1.6" />

      {/* Two-tier bunk bed on left */}
      <g>
        {/* Upper mattress & bedding */}
        <rect x="34" y="64" width="96" height="16" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <rect x="60" y="64" width="70" height="16" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="2" />
        <rect x="40" y="57" width="18" height="9" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="1.7" />
        {/* Guard rail */}
        <rect x="64" y="54" width="60" height="6" rx="3" fill="#64748b" stroke={INK} strokeWidth="1.7" />

        {/* Lower mattress & bedding */}
        <rect x="34" y="116" width="96" height="16" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <rect x="60" y="116" width="70" height="16" rx="4" fill="#0d9488" stroke={INK} strokeWidth="2" />
        <rect x="40" y="109" width="18" height="9" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="1.7" />

        {/* Sturdy bunk posts */}
        <rect x="30" y="42" width="7" height="110" rx="3" fill="#334155" stroke={INK} strokeWidth="2" />
        <rect x="127" y="42" width="7" height="110" rx="3" fill="#334155" stroke={INK} strokeWidth="2" />

        {/* Bunk ladder */}
        <rect x="104" y="56" width="18" height="94" fill="none" stroke={INK} strokeWidth="2.4" />
        {[72, 90, 108, 126].map((ry) => (
          <line key={ry} x1="104" y1={ry} x2="122" y2={ry} stroke={INK} strokeWidth="2.2" />
        ))}
      </g>

      {/* Shared numbered student/traveler lockers on right */}
      {[208, 236, 264].map((lx, idx) => (
        <g key={lx}>
          <rect x={lx} y="52" width="26" height="98" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2.1" />
          <line x1={lx + 6} y1="64" x2={lx + 20} y2="64" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
          <line x1={lx + 6} y1="69" x2={lx + 20} y2="69" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
          <text x={lx + 13} y="88" textAnchor="middle" fill={INK} fontSize="11" fontWeight="800">
            {idx + 1}
          </text>
          <rect x={lx + 19} y="98" width="3" height="8" rx="1.5" fill={INK} />
        </g>
      ))}

      {/* Backpack resting beside bunk */}
      <path d="M 152 152 V 126 A 14 14 0 0 1 180 126 V 152 Z" fill="#f97316" stroke={INK} strokeWidth="2.1" />
      <rect x="157" y="132" width="18" height="14" rx="3" fill="#fdba74" stroke={INK} strokeWidth="1.7" />
    </VocabSvgCanvas>
  ),

  'guesthouse': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <SoftCloud x={64} y={32} scale={0.8} />
      <SunWithRays cx={256} cy={38} r={16} rayLen={6} />
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />

      {/* Warm stucco & half-timber private guesthouse */}
      <rect x="76" y="58" width="152" height="92" rx="6" fill="#fffbeb" stroke={INK} strokeWidth="2.4" />
      <polygon points="66,62 152,24 238,62" fill="#b45309" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Dormer gable above */}
      <polygon points="132,62 152,38 172,62" fill="#fef3c7" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <circle cx="152" cy="52" r="5" fill="#bae6fd" stroke={INK} strokeWidth="1.7" />

      {/* Windows with shutters */}
      {[96, 184].map((wx) => (
        <g key={wx}>
          <rect x={wx - 8} y="78" width="8" height="24" rx="1.5" fill="#0d9488" stroke={INK} strokeWidth="1.6" />
          <rect x={wx} y="78" width="24" height="24" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.9" />
          <rect x={wx + 24} y="78" width="8" height="24" rx="1.5" fill="#0d9488" stroke={INK} strokeWidth="1.6" />
        </g>
      ))}

      {/* Arched wooden front door + glowing welcome lantern */}
      <path d="M 138 150 V 108 A 14 14 0 0 1 166 108 V 150 Z" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      <circle cx="160" cy="128" r="2.2" fill="#fbbf24" />
      <circle cx="128" cy="108" r="9" fill="#fde047" opacity="0.45" className="vv-box vv-anim-rays" />
      <rect x="124" y="103" width="8" height="10" rx="2" fill="#fef08a" stroke={INK} strokeWidth="1.7" />

      {/* Low stone garden wall + open iron gate + cobblestone path */}
      <path d="M 138 150 L 124 176 H 180 L 166 150 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <rect x="24" y="138" width="96" height="20" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2.1" />
      <rect x="184" y="138" width="96" height="20" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2.1" />
      {/* Open gate leaves */}
      <path d="M 120 156 L 106 164 V 140 L 120 134 Z" fill="#dbeafe" fillOpacity="0.5" stroke={INK} strokeWidth="2" />
      <path d="M 184 156 L 198 164 V 140 L 184 134 Z" fill="#dbeafe" fillOpacity="0.5" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'hostel': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={170} rx={122} ry={8} />
      {/* Backpacker hostel interior wall & warm floor */}
      <rect x="20" y="20" width="264" height="146" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="22" y="146" width="260" height="18" rx="4" fill="#ede9fe" />
      <line x1="20" y1="146" x2="284" y2="146" stroke={INK} strokeWidth="1.8" />

      {/* Festive twinkling string lights across top wall */}
      <path d="M 28 30 Q 152 48 276 30" fill="none" stroke={INK} strokeWidth="1.8" />
      {[62, 106, 152, 198, 242].map((lx, i) => (
        <circle
          key={lx}
          cx={lx}
          cy={i === 2 ? 39 : i === 1 || i === 3 ? 37 : 33}
          r="4.2"
          fill={i % 2 === 0 ? '#fbbf24' : '#fb7185'}
          stroke={INK}
          strokeWidth="1.5"
          className={i % 2 === 0 ? 'vv-box vv-anim-twinkle' : 'vv-box vv-anim-twinkle-2'}
        />
      ))}

      {/* Left: Cozy backpacker metal bunk bed with 2 colorful shared bunks & ladder */}
      <g>
        {/* Bunk frame posts */}
        <line x1="38" y1="56" x2="38" y2="156" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <line x1="140" y1="56" x2="140" y2="156" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {/* Upper bunk mattress, pillow & teal duvet */}
        <rect x="40" y="76" width="98" height="14" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <rect x="44" y="69" width="24" height="9" rx="4" fill="#f8fafc" stroke={INK} strokeWidth="1.7" />
        <rect x="66" y="74" width="72" height="16" rx="4" fill="#0d9488" stroke={INK} strokeWidth="2" />
        <line x1="38" y1="92" x2="140" y2="92" stroke={INK} strokeWidth="3.2" />
        {/* Lower bunk mattress, pillow & coral duvet */}
        <rect x="40" y="122" width="98" height="14" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <rect x="44" y="115" width="24" height="9" rx="4" fill="#f8fafc" stroke={INK} strokeWidth="1.7" />
        <rect x="66" y="120" width="72" height="16" rx="4" fill="#f97316" stroke={INK} strokeWidth="2" />
        <line x1="38" y1="138" x2="140" y2="138" stroke={INK} strokeWidth="3.2" />
        {/* Bunk ladder on right side */}
        <line x1="116" y1="74" x2="116" y2="156" stroke={INK} strokeWidth="2.4" />
        <line x1="132" y1="74" x2="132" y2="156" stroke={INK} strokeWidth="2.4" />
        {[88, 104, 120, 136].map((ry) => (
          <line key={ry} x1="116" y1={ry} x2="132" y2={ry} stroke={INK} strokeWidth="2.2" />
        ))}
      </g>

      {/* Top-right wall: Shared traveler world map pinboard */}
      <rect x="164" y="48" width="102" height="48" rx="6" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <path d="M 176 62 Q 190 56 198 66 T 190 84 Q 176 82 176 62 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.3" />
      <path d="M 216 58 Q 240 54 252 66 Q 248 84 230 86 Q 216 76 216 58 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.3" />
      <circle cx="188" cy="68" r="3" fill="#ef4444" stroke="#ffffff" strokeWidth="1.1" />
      <circle cx="236" cy="70" r="3" fill="#ef4444" stroke="#ffffff" strokeWidth="1.1" />
      <path d="M 188 68 Q 212 56 236 70" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Bottom-right floor: Two distinct trekking backpacks with straps, flaps & sleeping rolls */}
      <g>
        {/* Teal trekking backpack */}
        <path d="M 164 114 Q 158 130 162 150" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        <rect x="166" y="108" width="38" height="46" rx="10" fill="#0d9488" stroke={INK} strokeWidth="2.2" />
        <path d="M 166 120 Q 185 128 204 120 V 114 Q 204 108 196 108 H 174 Q 166 108 166 114 Z" fill="#14b8a6" stroke={INK} strokeWidth="2" />
        <rect x="174" y="132" width="22" height="14" rx="4" fill="#ccfbf1" stroke={INK} strokeWidth="1.7" />
        <line x1="176" y1="116" x2="176" y2="128" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="194" y1="116" x2="194" y2="128" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" />
        {/* Rolled amber sleeping mat strapped on top */}
        <rect x="168" y="100" width="34" height="9" rx="4.5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />

        {/* Coral daypack leaning beside it */}
        <path d="M 258 118 Q 264 134 260 150" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        <rect x="218" y="114" width="38" height="40" rx="10" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
        <path d="M 218 126 Q 237 134 256 126 V 120 Q 256 114 248 114 H 226 Q 218 114 218 120 Z" fill="#f87171" stroke={INK} strokeWidth="2" />
        <rect x="226" y="135" width="22" height="12" rx="3.5" fill="#fecaca" stroke={INK} strokeWidth="1.7" />
        <rect x="232" y="107" width="10" height="7" rx="3" fill="none" stroke={INK} strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'hotel': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <SoftCloud x={48} y={38} scale={0.85} />
      <SoftCloud x={258} y={46} scale={0.8} />
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />

      {/* Side wings */}
      <rect x="52" y="68" width="34" height="98" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      <rect x="218" y="68" width="34" height="98" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />

      {/* Grand central 5-story hotel tower */}
      <rect x="82" y="34" width="140" height="132" rx="5" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="76" y="26" width="152" height="12" rx="4" fill="#285bcc" stroke={INK} strokeWidth="2.2" />

      {/* 5 golden rating stars arched at crown */}
      {[112, 132, 152, 172, 192].map((sx, idx) => (
        <StarFourPoint
          key={sx}
          cx={sx}
          cy={idx === 2 ? 15 : idx === 1 || idx === 3 ? 17 : 20}
          r={idx === 2 ? 7.5 : 6}
          fill="#fbbf24"
          className={idx === 2 ? 'vv-anim-twinkle' : ''}
        />
      ))}

      {/* Symmetrical hotel windows */}
      {[48, 72, 96].map((wy) =>
        [96, 126, 156, 186].map((wx) => (
          <rect key={`${wx}-${wy}`} x={wx} y={wy} width="20" height="16" rx="2.5" fill="#bae6fd" stroke={INK} strokeWidth="1.7" />
        )),
      )}

      {/* Red & gold entrance canopy + revolving glass door */}
      <path d="M 112 132 H 192 L 200 144 H 104 Z" fill="#ef4444" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <rect x="122" y="144" width="60" height="22" fill="#e0f2fe" stroke={INK} strokeWidth="2.1" />
      <line x1="152" y1="144" x2="152" y2="166" stroke={INK} strokeWidth="2" />
      <circle cx="152" cy="155" r="9" fill="none" stroke="#285bcc" strokeWidth="1.8" />

      {/* Brass bellhop luggage cart outside */}
      <path d="M 228 164 V 140 A 10 10 0 0 1 248 140 V 164 H 224" fill="none" stroke="#d97706" strokeWidth="2.3" />
      <rect x="231" y="150" width="14" height="12" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
      <circle cx="229" cy="166" r="3" fill={INK} />
      <circle cx="247" cy="166" r="3" fill={INK} />
    </VocabSvgCanvas>
  ),

  'motel': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Twilight highway motel scene */}
      <CrescentMoon cx={264} cy={32} r={14} />
      {/* Asphalt parking lot with angled parking stripes */}
      <rect x="0" y="136" width="304" height="56" fill="#334155" />
      <line x1="0" y1="136" x2="304" y2="136" stroke="#64748b" strokeWidth="2" />
      {[120, 175, 230, 285].map((px) => (
        <line key={px} x1={px} y1="140" x2={px - 18} y2="184" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
      ))}

      {/* Low 2-story exterior-corridor motor hotel */}
      <rect x="96" y="64" width="192" height="72" rx="4" fill="#f5ead6" stroke={INK} strokeWidth="2.4" />
      <rect x="92" y="58" width="200" height="9" rx="3" fill="#0d9488" stroke={INK} strokeWidth="2" />
      {/* Exterior walkway balcony */}
      <line x1="96" y1="100" x2="288" y2="100" stroke={INK} strokeWidth="2.6" />
      {[114, 158, 202, 246].map((rx, idx) => (
        <g key={rx}>
          {/* Upper & lower room doors opening directly outside */}
          <rect x={rx} y="73" width="14" height="27" rx="2" fill="#f97316" stroke={INK} strokeWidth="1.7" />
          <rect x={rx + 18} y="76" width="14" height="12" rx="2" fill={idx % 2 === 0 ? '#fef08a' : '#475569'} stroke={INK} strokeWidth="1.6" />
          <rect x={rx} y="109" width="14" height="27" rx="2" fill="#f97316" stroke={INK} strokeWidth="1.7" />
          <rect x={rx + 18} y="112" width="14" height="12" rx="2" fill="#fef08a" stroke={INK} strokeWidth="1.6" />
        </g>
      ))}

      {/* Car parked directly right in front of room door */}
      <g>
        <path d="M 150 162 L 158 146 H 196 L 206 162 Z" fill="#38bdf8" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <rect x="142" y="158" width="72" height="14" rx="5" fill="#0284c7" stroke={INK} strokeWidth="2.1" />
        <circle cx="158" cy="172" r="6.5" fill={INK} />
        <circle cx="158" cy="172" r="2.5" fill="#cbd5e1" />
        <circle cx="198" cy="172" r="6.5" fill={INK} />
        <circle cx="198" cy="172" r="2.5" fill="#cbd5e1" />
      </g>

      {/* Tall roadside neon pole sign with glowing bed + car + arrow */}
      <rect x="46" y="68" width="8" height="106" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      <rect x="20" y="24" width="62" height="46" rx="10" fill="#0f172a" stroke="#f43f5e" strokeWidth="2.8" />
      {/* Bed icon inside neon sign */}
      <path d="M 32 48 V 36 M 32 43 H 68 V 48 M 36 39 H 45" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" className="vv-box vv-anim-rays" />
      {/* Glowing neon arrow pointing to rooms */}
      <path d="M 32 58 H 68 L 61 52 M 68 58 L 61 64" fill="none" stroke="#22d3ee" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'rent a cottage': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={206} cy={164} rx={72} ry={8} />
      <GroundShadow cx={78} cy={164} rx={48} ry={7} />

      {/* Picturesque stone & thatched country cottage on right */}
      <g>
        <rect x="228" y="46" width="14" height="28" rx="2" fill="#b45309" stroke={INK} strokeWidth="2" />
        <rect x="150" y="88" width="116" height="72" rx="6" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
        {/* Warm golden thatched roof */}
        <path
          d="M 138 94 Q 154 52 208 48 Q 262 52 278 94 Q 260 100 246 92 Q 228 100 208 92 Q 188 100 170 92 Q 154 100 138 94 Z"
          fill="#eab308"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 196 160 V 120 A 12 12 0 0 1 220 120 V 160 Z" fill="#85532c" stroke={INK} strokeWidth="2.1" />
        <circle cx="215" cy="140" r="2.2" fill="#fde047" />
        <rect x="162" y="108" width="22" height="22" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.9" />
        <rect x="232" y="108" width="22" height="22" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.9" />
        {/* Climbing roses */}
        <circle cx="190" cy="122" r="4" fill="#fb7185" />
        <circle cx="188" cy="136" r="3.5" fill="#f43f5e" />
        <circle cx="226" cy="126" r="4" fill="#fb7185" />
      </g>

      {/* Left foreground: Rental key & payment badge exchange */}
      <g>
        <circle cx="74" cy="96" r="44" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.3" />
        {/* Swinging golden cottage key + house tag */}
        <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '74px 68px' }}>
          <circle cx="74" cy="68" r="13" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
          <circle cx="74" cy="68" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
          <path d="M 74 81 V 118 H 84 M 74 108 H 82" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* House-shaped key fob */}
          <polygon points="48,92 60,82 72,92 72,110 48,110" fill="#3b82f6" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
        </g>

        {/* Green rental coin `$` badge */}
        <circle cx="106" cy="126" r="16" fill="#16a34a" stroke={INK} strokeWidth="2.2" />
        <text x="106" y="132" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">$</text>
      </g>

      <DirectionArrow x1={122} y1={94} x2={146} y2={94} color="#285bcc" width={3.2} />
    </VocabSvgCanvas>
  ),

  'stay in a hotel': () => (
    <VocabSvgCanvas bg="#eef2ff">
      {/* Cozy hotel room interior wall */}
      <rect x="0" y="146" width="304" height="46" fill="#e2e8f0" />
      <line x1="0" y1="146" x2="304" y2="146" stroke={INK} strokeWidth="2.2" />

      {/* Night window showing twinkling city skyline */}
      <rect x="204" y="26" width="74" height="72" rx="6" fill="#0f1d3a" stroke={INK} strokeWidth="2.4" />
      <rect x="212" y="62" width="16" height="36" fill="#334155" />
      <rect x="232" y="48" width="18" height="50" fill="#475569" />
      <rect x="254" y="56" width="16" height="42" fill="#334155" />
      <StarFourPoint cx={222} cy={38} r={4.5} fill="#fde047" className="vv-anim-twinkle" />
      <CrescentMoon cx={260} cy={40} r={8} />

      {/* Warm hotel wall sconce lamp */}
      <circle cx="48" cy="56" r="16" fill="#fef08a" opacity="0.5" className="vv-box vv-anim-rays" />
      <polygon points="40,46 56,46 60,62 36,62" fill="#fbbf24" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <line x1="48" y1="62" x2="48" y2="70" stroke={INK} strokeWidth="2.2" />

      {/* Plush hotel bed with traveler relaxing comfortably inside */}
      <rect x="28" y="84" width="18" height="72" rx="4" fill="#85532c" stroke={INK} strokeWidth="2.3" />
      <rect x="42" y="114" width="136" height="36" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      {/* Fluffy pillow + happy guest */}
      <rect x="46" y="96" width="32" height="20" rx="8" fill="#f8fafc" stroke={INK} strokeWidth="2" />
      <circle cx="72" cy="96" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      {/* Content closed eyes & smile */}
      <path d="M 68 94 Q 71 97 74 94 M 76 94 Q 79 97 81 94" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 71 101 Q 75 104 79 101" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Crisp hotel duvet */}
      <path d="M 78 108 H 174 A 6 6 0 0 1 180 114 V 144 H 78 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="78" y="108" width="18" height="36" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />

      {/* Hotel slippers on floor + suitcase on folding luggage rack */}
      <ellipse cx="106" cy="164" rx="11" ry="5" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
      <ellipse cx="128" cy="166" rx="11" ry="5" fill="#ffffff" stroke={INK} strokeWidth="1.7" />

      {/* Folding luggage rack + suitcase */}
      <line x1="210" y1="138" x2="254" y2="164" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="254" y1="138" x2="210" y2="164" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="206" y="116" width="52" height="24" rx="5" fill="#ef4444" stroke={INK} strokeWidth="2.1" />
      <path d="M 224 116 V 110 H 240 V 116" fill="none" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'villa': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <SunWithRays cx={260} cy={36} r={17} rayLen={7} />
      <GroundShadow cx={152} cy={172} rx={126} ry={8} />

      {/* Slender Mediterranean cypress trees */}
      <ellipse cx="42" cy="96" rx="9" ry="36" fill="#15803d" stroke={INK} strokeWidth="2" />
      <rect x="39" y="128" width="6" height="12" fill="#78350f" />
      <ellipse cx="62" cy="104" rx="8" ry="28" fill="#16a34a" stroke={INK} strokeWidth="2" />

      {/* Whitewashed & ochre Mediterranean luxury villa */}
      <rect x="76" y="68" width="152" height="68" rx="4" fill="#fffbeb" stroke={INK} strokeWidth="2.3" />
      {/* Upper tower wing */}
      <rect x="86" y="42" width="64" height="32" rx="3" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      {/* Terracotta barrel-tile roofs */}
      <polygon points="78,44 118,24 158,44" fill="#ea580c" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="68,70 152,50 236,70" fill="#ea580c" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />

      {/* Arched loggia colonnade */}
      {[96, 134, 172].map((ax) => (
        <path key={ax} d={`M ${ax} 136 V 102 A 14 14 0 0 1 ${ax + 28} 102 V 136 Z`} fill="#fde68a" stroke={INK} strokeWidth="2" />
      ))}

      {/* Sunlit stone courtyard & private turquoise swimming pool */}
      <path d="M 32 136 H 272 L 288 174 H 16 Z" fill="#f5ead6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 56 144 H 214 L 224 168 H 46 Z" fill="#06b6d4" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M 74 154 Q 98 149 122 154 T 170 154" fill="none" stroke="#cffafe" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 96 162 Q 124 158 152 162 T 204 162" fill="none" stroke="#cffafe" strokeWidth="2" strokeLinecap="round" className="vv-anim-wave-delay" />

      {/* Poolside umbrella & lounger */}
      <line x1="250" y1="118" x2="244" y2="158" stroke={INK} strokeWidth="2.2" />
      <path d="M 224 122 A 26 18 0 0 1 276 122 Z" fill="#f43f5e" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Rooms and hotel services (14 terms)
     ======================================================================== */

  'double room': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Room wall & floor */}
      <rect x="0" y="138" width="304" height="54" fill="#e2ecf9" />
      <line x1="0" y1="138" x2="304" y2="138" stroke={INK} strokeWidth="2.2" />
      <GroundShadow cx={152} cy={164} rx={98} ry={8} />

      {/* Framed artwork above bed */}
      <rect x="122" y="22" width="60" height="28" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="1.9" />
      <path d="M 128 44 L 144 30 L 158 42 L 168 34 L 176 44 Z" fill="#60a5fa" />

      {/* Symmetrical nightstands + warm lamps */}
      {[42, 230].map((nx) => (
        <g key={nx}>
          <rect x={nx} y="116" width="32" height="34" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.1" />
          <line x1={nx + 8} y1="128" x2={nx + 24} y2="128" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <line x1={nx + 16} y1="104" x2={nx + 16} y2="116" stroke={INK} strokeWidth="2.2" />
          <polygon points={`${nx + 6},104 ${nx + 26},104 ${nx + 22},90 ${nx + 10},90`} fill="#fef08a" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
        </g>
      ))}

      {/* ONE wide double bed with TWO pillows side-by-side */}
      <rect x="82" y="64" width="140" height="46" rx="7" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      <rect x="78" y="96" width="148" height="62" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      {/* Two pillows side-by-side on the single wide mattress */}
      <rect x="92" y="84" width="54" height="22" rx="7" fill="#f8fafc" stroke={INK} strokeWidth="2.1" />
      <rect x="158" y="84" width="54" height="22" rx="7" fill="#f8fafc" stroke={INK} strokeWidth="2.1" />
      {/* Wide unified royal-blue duvet */}
      <rect x="78" y="110" width="148" height="48" rx="8" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      <rect x="78" y="106" width="148" height="12" rx="4" fill="#93c5fd" stroke={INK} strokeWidth="2" />

      {/* "2" capacity badge in top-right */}
      <g>
        <rect x="234" y="18" width="52" height="32" rx="10" fill="#285bcc" stroke={INK} strokeWidth="2.1" />
        <circle cx="248" cy="30" r="4" fill="#ffffff" />
        <path d="M 242 42 A 6 6 0 0 1 254 42" fill="#ffffff" />
        <circle cx="260" cy="30" r="4" fill="#bae6fd" />
        <path d="M 254 42 A 6 6 0 0 1 266 42" fill="#bae6fd" />
        <text x="275" y="39" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">2</text>
      </g>
    </VocabSvgCanvas>
  ),

  'en-suite bathroom': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={172} rx={124} ry={8} />
      {/* Cutaway connected room container: Left = Bedroom, Right = Attached Private Bathroom */}
      <rect x="20" y="24" width="264" height="142" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Left half: Warm bedroom floor & bed corner */}
      <rect x="22" y="128" width="114" height="36" rx="4" fill="#fde68a" opacity="0.45" />
      <rect x="30" y="76" width="12" height="76" rx="3" fill="#85532c" stroke={INK} strokeWidth="2.1" />
      <rect x="40" y="106" width="76" height="40" rx="5" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
      <rect x="44" y="94" width="26" height="14" rx="5" fill="#ffffff" stroke={INK} strokeWidth="1.9" />

      {/* Partition wall with open connecting doorway */}
      <line x1="136" y1="24" x2="136" y2="74" stroke={INK} strokeWidth="4" />
      <line x1="136" y1="150" x2="136" y2="166" stroke={INK} strokeWidth="4" />
      {/* Open bathroom door leaf */}
      <path d="M 136 74 L 154 84 V 154 L 136 150 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2" />

      {/* Right half: Tiled private bathroom (highlighted in bright teal) */}
      <rect x="138" y="26" width="144" height="138" rx="10" fill="#ccfbf1" opacity="0.55" />
      <rect x="138" y="26" width="144" height="138" rx="10" fill="none" stroke="#0d9488" strokeWidth="2.6" strokeDasharray="6 4" />

      {/* Vanity sink + mirror */}
      <rect x="166" y="46" width="28" height="34" rx="6" fill="#bae6fd" stroke={INK} strokeWidth="2" />
      <path d="M 162 94 H 198 L 192 108 H 168 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect x="176" y="108" width="8" height="28" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />

      {/* Toilet */}
      <rect x="204" y="98" width="14" height="22" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
      <path d="M 204 120 H 228 A 10 12 0 0 1 218 136 H 208 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />

      {/* Glass walk-in shower with water drops */}
      <rect x="236" y="40" width="38" height="114" rx="4" fill="#e0f2fe" fillOpacity="0.7" stroke="#0284c7" strokeWidth="2.1" />
      <path d="M 264 40 V 52 H 252" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="250" y1="62" x2="248" y2="74" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" className="vv-anim-drip" />
      <line x1="258" y1="66" x2="256" y2="78" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" />

      {/* Direct doorway connection arrow */}
      <DirectionArrow x1={116} y1={122} x2={158} y2={122} color="#0d9488" width={3.4} />
    </VocabSvgCanvas>
  ),

  'front desk': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={168} rx={118} ry={9} />

      {/* Paneled key-slot rack on back wall */}
      <rect x="74" y="24" width="156" height="54" rx="6" fill="#85532c" stroke={INK} strokeWidth="2.3" />
      {[86, 120, 154, 188].map((kx) =>
        [34, 54].map((ky) => (
          <g key={`${kx}-${ky}`}>
            <rect x={kx} y={ky} width="26" height="14" rx="2" fill="#f5ead6" stroke={INK} strokeWidth="1.5" />
            <circle cx={kx + 13} cy={ky + 7} r="2.2" fill="#d97706" />
          </g>
        )),
      )}

      {/* Monitor + ringing brass service bell on top of counter */}
      <rect x="92" y="76" width="38" height="26" rx="3" fill="#334155" stroke={INK} strokeWidth="2.1" />
      <rect x="106" y="102" width="10" height="6" fill="#64748b" stroke={INK} strokeWidth="1.8" />

      {/* Brass call bell with pulse ring */}
      <circle cx="196" cy="96" r="14" fill="none" stroke="#f59e0b" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <path d="M 184 108 A 12 11 0 0 1 208 108 Z" fill="#fbbf24" stroke={INK} strokeWidth="2.1" />
      <line x1="196" y1="94" x2="196" y2="97" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="180" y1="108" x2="212" y2="108" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      {/* Hero physical Front Desk Counter (marble top + recessed wood panels) */}
      <rect x="44" y="108" width="216" height="10" rx="4" fill="#f8fafc" stroke={INK} strokeWidth="2.4" />
      <rect x="52" y="118" width="200" height="48" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.5" />
      {[66, 126, 186].map((px) => (
        <rect key={px} x={px} y="126" width="52" height="32" rx="3" fill="#9a6338" stroke={INK} strokeWidth="1.8" />
      ))}

      {/* Focal indicator arrow pointing directly to the counter */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={82} x2={152} y2={103} color="#285bcc" width={3.4} />
      </g>
    </VocabSvgCanvas>
  ),

  'key card': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={172} rx={96} ry={8} />

      {/* Hotel room door panel on right with brushed-steel electronic RFID lock */}
      <rect x="166" y="18" width="114" height="156" rx="8" fill="#f5ead6" stroke={INK} strokeWidth="2.4" />
      <rect x="180" y="32" width="86" height="128" rx="4" fill="none" stroke="#d6c2a5" strokeWidth="2" />

      {/* Electronic RFID lock escutcheon */}
      <rect x="186" y="54" width="46" height="88" rx="12" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      {/* Glowing green contactless reader pad */}
      <circle cx="209" cy="78" r="16" fill="none" stroke="#22c55e" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="209" cy="78" r="12" fill="#0f172a" stroke={INK} strokeWidth="2" />
      <circle cx="209" cy="60" r="3.5" fill="#22c55e" />
      {/* Wireless wave arcs inside reader */}
      <path d="M 204 81 A 7 7 0 0 1 214 81" fill="none" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 201 77 A 11 11 0 0 1 217 77" fill="none" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" />

      {/* Lever door handle */}
      <circle cx="209" cy="118" r="7" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      <rect x="206" y="114" width="42" height="9" rx="4.5" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />

      {/* Animated plastic hotel Key Card tapping toward reader */}
      <g className="vv-box vv-anim-slide-right">
        <g transform="rotate(-10 98 94)">
          <rect x="36" y="60" width="118" height="74" rx="10" fill="#285bcc" stroke={INK} strokeWidth="2.5" />
          <rect x="36" y="74" width="118" height="14" fill="#0f172a" />
          {/* Gold EMV chip + key emblem */}
          <rect x="52" y="98" width="18" height="14" rx="3" fill="#fbbf24" stroke={INK} strokeWidth="1.7" />
          <circle cx="110" cy="108" r="8" fill="none" stroke="#ffffff" strokeWidth="2.4" />
          <path d="M 118 108 H 138 M 131 108 V 114 M 137 108 V 114" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'laundry service': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />

      {/* Rolling chrome hotel valet garment rack */}
      <line x1="68" y1="36" x2="212" y2="36" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <line x1="74" y1="36" x2="74" y2="160" stroke={INK} strokeWidth="2.6" />
      <line x1="206" y1="36" x2="206" y2="160" stroke={INK} strokeWidth="2.6" />
      <line x1="62" y1="160" x2="218" y2="160" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="70" cy="165" r="4" fill={INK} />
      <circle cx="210" cy="165" r="4" fill={INK} />

      {/* Two freshly pressed shirts on hangers wrapped in protective plastic */}
      {[108, 168].map((hx, idx) => (
        <g key={hx}>
          <path d={`M ${hx} 36 A 5 5 0 0 1 ${hx + 5} 42 L ${hx} 46 L ${hx - 20} 58 H ${hx + 20} L ${hx} 46`} fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Crisp shirt silhouette */}
          <path
            d={`M ${hx - 18} 58 L ${hx - 30} 78 L ${hx - 20} 84 L ${hx - 16} 74 V 126 H ${hx + 16} V 74 L ${hx + 20} 84 L ${hx + 30} 78 L ${hx + 18} 58 Z`}
            fill={idx === 0 ? '#ffffff' : '#dbeafe'}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Collar */}
          <polygon points={`${hx - 8},58 ${hx},68 ${hx + 8},58`} fill="#93c5fd" stroke={INK} strokeWidth="1.6" />
          {/* Translucent garment cover sheen */}
          <path d={`M ${hx - 24} 54 H ${hx + 24} L ${hx + 26} 132 H ${hx - 26} Z`} fill="#ffffff" fillOpacity="0.28" stroke="#93c5fd" strokeWidth="1.4" strokeDasharray="4 3" />
        </g>
      ))}

      <StarFourPoint cx={136} cy={52} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={92} r={6} fill="#38bdf8" className="vv-anim-twinkle-2" />

      {/* Spinning washing drum badge + folded towel stack on right */}
      <g>
        <rect x="218" y="96" width="58" height="64" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <circle cx="247" cy="128" r="19" fill="#bae6fd" stroke={INK} strokeWidth="2.1" />
        <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '247px 128px' }}>
          <path d="M 232 128 Q 240 118 247 128 T 262 128 A 15 15 0 0 1 232 128 Z" fill="#3b82f6" />
          <circle cx="242" cy="120" r="2.5" fill="#ffffff" />
          <circle cx="253" cy="134" r="2" fill="#ffffff" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'no vacancies': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Night hotel wall with ALL rooms occupied & lit */}
      <rect x="164" y="28" width="118" height="144" rx="6" fill="#334155" stroke={INK} strokeWidth="2.4" />
      {[44, 84, 124].map((wy) =>
        [182, 232].map((wx) => (
          <g key={`${wx}-${wy}`}>
            <rect x={wx} y={wy} width="32" height="26" rx="3" fill="#fde047" stroke={INK} strokeWidth="1.9" />
            {/* Silhouette of occupied guest inside each window */}
            <circle cx={wx + 16} cy={wy + 11} r="4.5" fill="#92400e" opacity="0.6" />
            <path d={`M ${wx + 8} ${wy + 25} A 8 8 0 0 1 ${wx + 24} ${wy + 25}`} fill="#92400e" opacity="0.6" />
          </g>
        )),
      )}

      {/* Hanging wrought-iron bracket */}
      <line x1="22" y1="42" x2="148" y2="42" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
      <line x1="54" y1="42" x2="54" y2="58" stroke="#94a3b8" strokeWidth="2.6" />
      <line x1="122" y1="42" x2="122" y2="58" stroke="#94a3b8" strokeWidth="2.6" />

      {/* Glowing red "NO VACANCIES" visual board (0 rooms + crossed-out bed) */}
      <rect x="26" y="58" width="124" height="86" rx="12" fill="#0f172a" stroke="#ef4444" strokeWidth="3.2" />
      <rect x="32" y="64" width="112" height="74" rx="8" fill="none" stroke="#fca5a5" strokeWidth="1.2" opacity="0.7" />

      {/* Bed icon crossed out */}
      <path d="M 44 114 V 88 M 44 104 H 90 V 114 M 50 95 H 64" stroke="#f87171" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="67" cy="100" r="24" fill="none" stroke="#ef4444" strokeWidth="3.2" />
      <line x1="50" y1="83" x2="84" y2="117" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />

      {/* Flashing red "0" available rooms indicator */}
      <circle cx="120" cy="100" r="18" fill="none" stroke="#ef4444" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="120" cy="100" r="16" fill="#ef4444" />
      <text x="120" y="106" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800">0</text>
    </VocabSvgCanvas>
  ),

  'reception': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* World time lobby clocks on wall behind reception */}
      <AnalogClockDial cx={68} cy={42} r={16} hourAngle={-60} minuteAngle={0} rimColor="#285bcc" />
      <AnalogClockDial cx={114} cy={42} r={16} hourAngle={90} minuteAngle={0} rimColor="#0d9488" />
      <AnalogClockDial cx={160} cy={42} r={16} hourAngle={180} minuteAngle={0} rimColor="#f59e0b" />
      {/* Potted lobby plant */}
      <rect x="246" y="128" width="22" height="32" rx="4" fill="#d97706" stroke={INK} strokeWidth="2" />
      <path d="M 257 128 Q 240 102 246 86 Q 257 104 257 128 Z" fill="#16a34a" stroke={INK} strokeWidth="1.8" />
      <path d="M 257 128 Q 274 100 268 84 Q 257 102 257 128 Z" fill="#22c55e" stroke={INK} strokeWidth="1.8" />

      {/* Friendly uniformed receptionist welcoming guest */}
      <g>
        <circle cx="114" cy="80" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 102 74 Q 114 62 126 74" fill="#1e2f47" />
        {/* Navy hotel blazer + gold lapel */}
        <path d="M 94 116 L 100 94 H 128 L 134 116 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="110,94 114,106 118,94" fill="#ffffff" />
        {/* Waving welcoming arm */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '130px 98px' }}>
          <path d="M 130 98 L 146 84" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" />
          <circle cx="148" cy="82" r="4.5" fill="#fbd3b4" stroke={INK} strokeWidth="1.7" />
        </g>
      </g>

      {/* Curved reception counter */}
      <path d="M 46 114 H 174 A 8 8 0 0 1 182 122 V 162 H 46 Z" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="42" y="110" width="144" height="8" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.2" />

      {/* Arriving traveler with wheeled carry-on on right */}
      <circle cx="208" cy="84" r="12" fill="#dfa378" stroke={INK} strokeWidth="2.2" />
      <path d="M 194 162 L 198 100 H 218 L 222 162 Z" fill="#0d9488" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="224" y="128" width="20" height="32" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <line x1="234" y1="112" x2="234" y2="128" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'room': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={9} />
      {/* Clean isometric 3D cutaway box of a single room */}
      {/* Left wall */}
      <polygon points="48,54 152,20 152,110 48,144" fill="#dbeafe" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Right wall */}
      <polygon points="152,20 256,54 256,144 152,110" fill="#eff6ff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Floor */}
      <polygon points="48,144 152,110 256,144 152,176" fill="#f5ead6" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Numbered door on left wall */}
      <polygon points="74,135 74,78 104,68 104,125" fill="#b47b4c" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <circle cx="98" cy="99" r="2.3" fill="#fde047" />
      <text x="89" y="86" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">204</text>

      {/* Window on right wall */}
      <polygon points="184,56 226,70 226,104 184,90" fill="#bae6fd" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <line x1="205" y1="63" x2="205" y2="97" stroke={INK} strokeWidth="1.6" />

      {/* Round rug + cozy armchair inside room */}
      <ellipse cx="152" cy="143" rx="34" ry="13" fill="#93c5fd" stroke="#285bcc" strokeWidth="1.8" />
      <rect x="138" y="114" width="28" height="22" rx="6" fill="#f97316" stroke={INK} strokeWidth="2" />
      <rect x="134" y="124" width="36" height="14" rx="5" fill="#fb923c" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'room service': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />

      {/* Hotel room door #305 on right */}
      <rect x="210" y="24" width="68" height="142" rx="5" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="220" y="36" width="48" height="24" rx="3" fill="#9a6338" stroke={INK} strokeWidth="1.8" />
      <text x="244" y="52" textAnchor="middle" fill="#fef3c7" fontSize="12" fontWeight="800">305</text>
      <circle cx="222" cy="98" r="3.5" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />

      {/* Rolling white-linen dining cart with silver cloche platter */}
      <g className="vv-box vv-anim-slide-right">
        {/* Server pushing cart */}
        <circle cx="64" cy="62" r="12" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 50 160 L 54 80 H 76 L 80 160 Z" fill="#1e2f47" stroke={INK} strokeWidth="2.2" />
        <polygon points="60,80 65,94 70,80" fill="#ffffff" />
        <path d="M 72 92 L 98 102" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />

        {/* Silver cloche dome + aromatic steam */}
        <path d="M 134 62 Q 130 52 136 44" stroke="#94a3b8" strokeWidth="2.3" strokeLinecap="round" className="vv-anim-steam" />
        <path d="M 148 60 Q 144 50 150 42" stroke="#94a3b8" strokeWidth="2.3" strokeLinecap="round" className="vv-anim-steam-2" />
        <path d="M 114 96 A 28 26 0 0 1 170 96 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
        <circle cx="142" cy="68" r="4" fill="#cbd5e1" stroke={INK} strokeWidth="1.9" />
        <rect x="108" y="96" width="68" height="5" rx="2.5" fill="#94a3b8" stroke={INK} strokeWidth="1.9" />

        {/* Red rose in bud vase */}
        <rect x="180" y="84" width="8" height="16" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.7" />
        <line x1="184" y1="74" x2="184" y2="84" stroke="#16a34a" strokeWidth="2" />
        <circle cx="184" cy="72" r="4.5" fill="#ef4444" stroke={INK} strokeWidth="1.5" />

        {/* Draped white linen tablecloth + brass trolley legs/wheels */}
        <line x1="100" y1="101" x2="100" y2="158" stroke="#d97706" strokeWidth="2.6" />
        <line x1="190" y1="101" x2="190" y2="158" stroke="#d97706" strokeWidth="2.6" />
        <line x1="100" y1="142" x2="190" y2="142" stroke="#d97706" strokeWidth="2.4" />
        <path d="M 96 101 H 194 V 126 Q 178 132 162 124 Q 145 132 128 124 Q 112 132 96 126 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="102" cy="162" r="5.5" fill={INK} />
        <circle cx="188" cy="162" r="5.5" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'room with a view': (uid) => (
    <VocabSvgCanvas bg="#f1f5f9">
      <defs>
        <clipPath id={`${uid}-viewwin`}>
          <rect x="54" y="20" width="196" height="122" rx="8" />
        </clipPath>
      </defs>

      {/* Panoramic picture window framing dramatic coast, mountains & sailboat */}
      <g clipPath={`url(#${uid}-viewwin)`}>
        <rect x="54" y="20" width="196" height="122" fill="#bae6fd" />
        <SunWithRays cx={208} cy={48} r={14} rayLen={6} />
        {/* Scenic mountains */}
        <polygon points="50,104 106,56 164,104" fill="#60a5fa" />
        <polygon points="118,104 172,64 232,104" fill="#3b82f6" />
        {/* Sparkling turquoise bay */}
        <rect x="54" y="98" width="196" height="46" fill="#0284c7" />
        <path d="M 72 114 Q 104 108 136 114 T 200 114" fill="none" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" className="vv-anim-wave" />
        {/* Sailboat gliding across the view */}
        <g className="vv-box vv-anim-float">
          <polygon points="148,96 148,72 164,96" fill="#ffffff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="140,98 168,98 163,105 145,105" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
        </g>
      </g>

      {/* Window frame & mullions */}
      <rect x="54" y="20" width="196" height="122" rx="8" fill="none" stroke={INK} strokeWidth="2.8" />
      <line x1="118" y1="20" x2="118" y2="142" stroke={INK} strokeWidth="2.2" />
      <line x1="186" y1="20" x2="186" y2="142" stroke={INK} strokeWidth="2.2" />

      {/* Gently billowing sheer side curtains */}
      <path d="M 42 16 H 72 Q 62 78 78 148 H 42 Z" fill="#fef3c7" stroke={INK} strokeWidth="2.1" className="vv-anim-wave" />
      <path d="M 232 16 H 262 V 148 H 226 Q 242 78 232 16 Z" fill="#fef3c7" stroke={INK} strokeWidth="2.1" className="vv-anim-wave-delay" />

      {/* Foreground room interior: cafe table with 2 cups & corner of bed */}
      <rect x="0" y="142" width="304" height="50" fill="#e2e8f0" />
      <line x1="0" y1="142" x2="304" y2="142" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="152" cy="154" rx="34" ry="9" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <line x1="152" y1="163" x2="152" y2="182" stroke={INK} strokeWidth="3" />
      <rect x="136" y="145" width="9" height="8" rx="2" fill="#f97316" stroke={INK} strokeWidth="1.6" />
      <rect x="159" y="145" width="9" height="8" rx="2" fill="#f97316" stroke={INK} strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'safe': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Hotel closet shelf & shadowed alcove */}
      <rect x="34" y="154" width="236" height="12" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <GroundShadow cx={152} cy={154} rx={88} ry={6} />

      {/* Heavy steel digital hotel safe */}
      <rect x="68" y="34" width="168" height="120" rx="12" fill="#334155" stroke={INK} strokeWidth="2.8" />
      {/* Recessed armored door */}
      <rect x="82" y="46" width="140" height="96" rx="8" fill="#475569" stroke={INK} strokeWidth="2.4" />
      {/* Heavy chrome locking hinges on left */}
      <rect x="77" y="58" width="10" height="18" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="1.9" />
      <rect x="77" y="112" width="10" height="18" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="1.9" />

      {/* Rotary vault wheel handle */}
      <g>
        <circle cx="122" cy="94" r="24" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        <circle cx="122" cy="94" r="17" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
        {[0, 60, 120].map((deg) => (
          <line
            key={deg}
            x1="122"
            y1="74"
            x2="122"
            y2="114"
            stroke={INK}
            strokeWidth="2.6"
            strokeLinecap="round"
            transform={`rotate(${deg} 122 94)`}
          />
        ))}
        <circle cx="122" cy="94" r="5.5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Electronic digital keypad & green locked LED */}
      <rect x="164" y="58" width="44" height="72" rx="6" fill="#0f172a" stroke={INK} strokeWidth="2.1" />
      <rect x="171" y="65" width="30" height="12" rx="2.5" fill="#bbf7d0" />
      <circle cx="201" cy="71" r="2.5" fill="#16a34a" />
      {[85, 97, 109].map((ky) =>
        [174, 186, 198].map((kx) => (
          <rect key={`${kx}-${ky}`} x={kx - 3.5} y={ky - 3.5} width="7" height="7" rx="1.5" fill="#cbd5e1" />
        )),
      )}

      {/* Green security shield badge */}
      <CheckBadge cx={232} cy={40} r={14} />
    </VocabSvgCanvas>
  ),

  'single room': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Room wall & floor */}
      <rect x="0" y="138" width="304" height="54" fill="#e2ecf9" />
      <line x1="0" y1="138" x2="304" y2="138" stroke={INK} strokeWidth="2.2" />
      <GroundShadow cx={152} cy={164} rx={78} ry={8} />

      {/* Compact nightstand on left */}
      <rect x="52" y="116" width="32" height="34" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.1" />
      <line x1="68" y1="104" x2="68" y2="116" stroke={INK} strokeWidth="2.2" />
      <polygon points="58,104 78,104 74,90 62,90" fill="#fef08a" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />

      {/* Compact single bed in center with ONE single pillow */}
      <rect x="104" y="64" width="84" height="46" rx="7" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      <rect x="100" y="96" width="92" height="62" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="118" y="84" width="56" height="22" rx="7" fill="#f8fafc" stroke={INK} strokeWidth="2.1" />
      <rect x="100" y="110" width="92" height="48" rx="8" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
      <rect x="100" y="106" width="92" height="12" rx="4" fill="#99f6e4" stroke={INK} strokeWidth="2" />

      {/* Small solo writing table & chair on right */}
      <rect x="208" y="112" width="44" height="8" rx="2" fill="#b47b4c" stroke={INK} strokeWidth="2" />
      <line x1="214" y1="120" x2="214" y2="150" stroke={INK} strokeWidth="2.2" />
      <line x1="246" y1="120" x2="246" y2="150" stroke={INK} strokeWidth="2.2" />

      {/* "1" single occupancy badge in top-right */}
      <g>
        <rect x="240" y="18" width="46" height="32" rx="10" fill="#0d9488" stroke={INK} strokeWidth="2.1" />
        <circle cx="255" cy="30" r="4.2" fill="#ffffff" />
        <path d="M 248 42 A 7 7 0 0 1 262 42" fill="#ffffff" />
        <text x="274" y="39" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">1</text>
      </g>
    </VocabSvgCanvas>
  ),

  'twin beds': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="138" width="304" height="54" fill="#e2ecf9" />
      <line x1="0" y1="138" x2="304" y2="138" stroke={INK} strokeWidth="2.2" />
      <GroundShadow cx={84} cy={164} rx={52} ry={7} />
      <GroundShadow cx={220} cy={164} rx={52} ry={7} />

      {/* Shared central nightstand + lamp BETWEEN the two separate beds */}
      <rect x="136" y="114" width="32" height="36" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.1" />
      <line x1="152" y1="100" x2="152" y2="114" stroke={INK} strokeWidth="2.2" />
      <polygon points="140,100 164,100 160,84 144,84" fill="#fef08a" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />

      {/* TWO identical separate single beds (left & right) */}
      {[38, 174].map((bx, idx) => (
        <g key={bx}>
          <rect x={bx + 4} y="66" width="84" height="44" rx="6" fill="#85532c" stroke={INK} strokeWidth="2.3" />
          <rect x={bx} y="96" width="92" height="62" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
          <rect x={bx + 20} y="84" width="52" height="20" rx="7" fill="#f8fafc" stroke={INK} strokeWidth="2" />
          <rect x={bx} y="110" width="92" height="48" rx="8" fill="#3b82f6" stroke={INK} strokeWidth="2.3" />
          <rect x={bx} y="106" width="92" height="11" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="1.9" />
          {/* Numbered dual pointers above each separate bed */}
          <circle cx={bx + 46} cy="40" r="12" fill="#285bcc" stroke={INK} strokeWidth="2" />
          <text x={bx + 46} y="44" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
            {idx + 1}
          </text>
          <DirectionArrow x1={bx + 46} y1={52} x2={bx + 46} y2={62} color="#285bcc" width={2.6} head={6} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'vacancies': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={220} cy={170} rx={64} ry={8} />

      {/* Inviting hotel facade on right with an open, available room! */}
      <rect x="164" y="28" width="118" height="142" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="158" y="22" width="130" height="10" rx="4" fill="#16a34a" stroke={INK} strokeWidth="2" />
      {/* Upper open glowing available room with bouncing invite arrow */}
      <rect x="182" y="48" width="40" height="32" rx="4" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2.3" />
      <path d="M 190 74 V 62 M 190 69 H 214 V 74" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={202} y1={34} x2={202} y2={45} color="#16a34a" width={2.8} head={6} />
      </g>
      <rect x="234" y="48" width="32" height="32" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="1.9" />
      {/* Open welcoming hotel entrance door */}
      <rect x="198" y="114" width="46" height="56" rx="4" fill="#dcfce7" stroke={INK} strokeWidth="2.1" />
      <path d="M 198 114 L 216 122 V 164 L 198 170 Z" fill="#85532c" stroke={INK} strokeWidth="2.1" />

      {/* Hanging wrought-iron sign bracket on left */}
      <line x1="22" y1="42" x2="148" y2="42" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="54" y1="42" x2="54" y2="58" stroke={INK} strokeWidth="2.6" />
      <line x1="122" y1="42" x2="122" y2="58" stroke={INK} strokeWidth="2.6" />

      {/* Glowing green "VACANCIES" board (open bed + key + checkmark) */}
      <rect x="26" y="58" width="124" height="86" rx="12" fill="#ffffff" stroke="#16a34a" strokeWidth="3.2" />
      <rect x="32" y="64" width="112" height="74" rx="8" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
      <path d="M 42 114 V 86 M 42 103 H 92 V 114 M 48 94 H 64" stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="118" cy="100" r="18" fill="none" stroke="#22c55e" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <CheckBadge cx={118} cy={100} r={16} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Booking and travel arrangements (14 terms)
     ======================================================================== */

  'all-inclusive': () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Unified golden package ring connecting all 4 resort perks */}
      <circle cx="152" cy="96" r="64" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="7 5" />

      {/* Center: Colorful VIP Resort Wristband */}
      <g>
        <ellipse cx="152" cy="98" rx="32" ry="15" fill="none" stroke={INK} strokeWidth="9" />
        <ellipse cx="152" cy="98" rx="32" ry="15" fill="none" stroke="#0d9488" strokeWidth="5.5" />
        <rect x="138" y="80" width="28" height="14" rx="5" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        <StarFourPoint cx={152} cy={87} r={5} fill="#ffffff" className="vv-anim-twinkle" />
      </g>

      {/* Top bubble: Lodging bed */}
      <g>
        <circle cx="152" cy="32" r="20" fill="#dbeafe" stroke={INK} strokeWidth="2.1" />
        <path d="M 140 38 V 26 M 140 34 H 164 V 38 M 144 29 H 151" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
        <CheckBadge cx={168} cy={20} r={7.5} />
      </g>

      {/* Right bubble: Dining plate & cutlery */}
      <g>
        <circle cx="232" cy="96" r="20" fill="#dcfce7" stroke={INK} strokeWidth="2.1" />
        <circle cx="232" cy="96" r="9" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <line x1="219" y1="88" x2="219" y2="104" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <line x1="245" y1="88" x2="245" y2="104" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <CheckBadge cx={248} cy={82} r={7.5} />
      </g>

      {/* Bottom bubble: Tropical drink with straw */}
      <g>
        <circle cx="152" cy="160" r="20" fill="#fce7f3" stroke={INK} strokeWidth="2.1" />
        <polygon points="142,152 162,152 152,164" fill="#f43f5e" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="152" y1="164" x2="152" y2="173" stroke={INK} strokeWidth="2" />
        <line x1="147" y1="173" x2="157" y2="173" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="154" y1="154" x2="160" y2="145" stroke="#eab308" strokeWidth="2" strokeLinecap="round" />
        <CheckBadge cx={168} cy={148} r={7.5} />
      </g>

      {/* Left bubble: Sun & beach fun */}
      <g>
        <circle cx="72" cy="96" r="20" fill="#fef3c7" stroke={INK} strokeWidth="2.1" />
        <SunWithRays cx={72} cy={96} r={8.5} rayLen={4} />
        <CheckBadge cx={88} cy={82} r={7.5} />
      </g>
    </VocabSvgCanvas>
  ),

  'book a vacation': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />

      {/* Calendar page & credit card resting beside laptop */}
      <g transform="rotate(-8 54 122)">
        <rect x="26" y="96" width="52" height="54" rx="7" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
        <rect x="26" y="96" width="52" height="14" rx="6" fill="#ef4444" stroke={INK} strokeWidth="1.9" />
        <circle cx="52" cy="128" r="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
        <text x="52" y="132" textAnchor="middle" fill="#285bcc" fontSize="11" fontWeight="800">21</text>
      </g>

      <g transform="rotate(10 256 132)">
        <rect x="224" y="114" width="60" height="38" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2.1" />
        <rect x="224" y="122" width="60" height="8" fill={INK} />
        <rect x="232" y="136" width="12" height="9" rx="2" fill="#fef3c7" stroke={INK} strokeWidth="1.5" />
      </g>

      {/* Open sleek laptop displaying tropical island + plane + confirm click */}
      <rect x="82" y="28" width="140" height="98" rx="8" fill="#1e293b" stroke={INK} strokeWidth="2.5" />
      <rect x="90" y="36" width="124" height="82" rx="4" fill="#e0f2fe" />

      {/* Tropical island + sun + flying jet inside laptop screen */}
      <circle cx="194" cy="52" r="9" fill="#fbbf24" />
      <path d="M 104 94 Q 134 78 164 94 Z" fill="#fde68a" stroke={INK} strokeWidth="1.7" />
      <path d="M 132 84 Q 128 66 136 56" fill="none" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 136 56 Q 122 54 118 62 M 136 56 Q 150 52 152 62 M 136 56 Q 136 44 146 48" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
      {/* Mini airplane on screen */}
      <path d="M 104 54 L 122 48 L 116 58 Z" fill="#285bcc" />

      {/* Green confirm button + clicking pointer */}
      <rect x="122" y="98" width="60" height="15" rx="7.5" fill="#16a34a" stroke={INK} strokeWidth="1.9" />
      <path d="M 146 105 L 150 109 L 158 101" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="170" cy="106" r="12" fill="none" stroke="#22c55e" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-box vv-anim-bounce">
        <polygon points="168,104 172,120 176,115 182,121 185,118 179,112 184,109" fill="#ffffff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      {/* Laptop keyboard deck */}
      <polygon points="68,126 236,126 250,148 54,148" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="134" y="136" width="36" height="6" rx="3" fill="#94a3b8" />
    </VocabSvgCanvas>
  ),

  'check in': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Hotel room hallway arch on right (destination) */}
      <path d="M 228 162 V 56 A 24 24 0 0 1 276 56 V 162 Z" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.3" />
      <DirectionArrow x1={198} y1={74} x2={256} y2={74} color="#16a34a" width={3.4} />

      {/* Arriving traveler rolling suitcase IN from left */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="34" y="114" width="28" height="44" rx="5" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
        <line x1="48" y1="96" x2="48" y2="114" stroke={INK} strokeWidth="2.3" />
        <circle cx="40" cy="161" r="3.5" fill={INK} />
        <circle cx="56" cy="161" r="3.5" fill={INK} />

        <circle cx="88" cy="72" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 74 160 L 78 90 H 98 L 102 160 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        {/* Arm extending forward to receive room key */}
        <path d="M 96 98 L 124 98" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Hotel desk clerk handing key card across desk */}
      <circle cx="168" cy="72" r="12" fill="#dfa378" stroke={INK} strokeWidth="2.2" />
      <path d="M 154 114 L 158 88 H 178 L 182 114 Z" fill="#1e2f47" stroke={INK} strokeWidth="2.1" />
      <path d="M 158 96 L 136 98" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />

      {/* Glowing golden key card being handed over */}
      <rect x="122" y="90" width="22" height="14" rx="3" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <StarFourPoint cx={133} cy={80} r={6} fill="#f59e0b" className="vv-anim-twinkle" />

      {/* Reception counter */}
      <rect x="128" y="114" width="76" height="48" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="124" y="108" width="84" height="8" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
    </VocabSvgCanvas>
  ),

  'check-in': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {/* Overhead terminal / hotel Check-In Kiosk Sign (Suitcase + Inward Arrow + 15:00 Clock) */}
      <rect x="44" y="20" width="144" height="36" rx="8" fill="#285bcc" stroke={INK} strokeWidth="2.3" />
      <rect x="58" y="30" width="22" height="16" rx="3" fill="#ffffff" />
      <path d="M 65 30 V 26 H 73 V 30" fill="none" stroke="#ffffff" strokeWidth="2" />
      <DirectionArrow x1={90} y1={38} x2={122} y2={38} color="#fde047" width={3.2} head={7} />
      <text x="156" y="43" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">15:00</text>

      {/* Self-service Check-in Kiosk Pedestal */}
      <rect x="72" y="68" width="64" height="52" rx="7" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <rect x="80" y="76" width="48" height="36" rx="4" fill="#bae6fd" />
      <CheckBadge cx={104} cy={94} r={10} />
      <rect x="92" y="120" width="24" height="44" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <rect x="76" y="160" width="56" height="8" rx="4" fill="#64748b" stroke={INK} strokeWidth="2" />

      {/* Laser barcode scanner slot */}
      <g className="vv-anim-scan">
        <line x1="82" y1="94" x2="126" y2="94" stroke="#ef4444" strokeWidth="2.2" />
      </g>

      {/* Baggage scale & upright suitcase weighed at station */}
      <rect x="164" y="152" width="92" height="14" rx="4" fill="#475569" stroke={INK} strokeWidth="2.3" />
      <rect x="234" y="88" width="8" height="64" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      <circle cx="238" cy="80" r="14" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <line x1="238" y1="80" x2="246" y2="73" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />

      <rect x="178" y="96" width="42" height="56" rx="7" fill="#f97316" stroke={INK} strokeWidth="2.3" />
      <path d="M 192 96 V 82 H 206 V 96" fill="none" stroke={INK} strokeWidth="2.3" />
      {/* Printed luggage tag */}
      <rect x="214" y="108" width="16" height="8" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'check out': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Hotel reception desk on left receiving returned room key & paid bill */}
      <rect x="28" y="112" width="88" height="52" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="24" y="106" width="96" height="8" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      {/* Returned key card + paid receipt on desk */}
      <rect x="52" y="96" width="24" height="12" rx="2.5" fill="#fbbf24" stroke={INK} strokeWidth="1.9" />
      <rect x="84" y="86" width="24" height="22" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <CheckBadge cx={96} cy={97} r={6.5} />
      <DirectionArrow x1={128} y1={92} x2={80} y2={92} color="#f97316" width={2.8} head={6.5} />

      {/* Bright sunny exit doors on right */}
      <rect x="224" y="34" width="56" height="130" rx="5" fill="#bae6fd" stroke={INK} strokeWidth="2.4" />
      <SunWithRays cx={252} cy={60} r={11} rayLen={5} />
      <DirectionArrow x1={196} y1={112} x2={248} y2={112} color="#285bcc" width={3.4} />

      {/* Departing guest walking OUT toward exit with packed suitcase */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="154" cy="72" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 140 160 L 144 90 H 164 L 168 160 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
        <path d="M 164 98 L 182 114" stroke="#285bcc" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="176" y="116" width="28" height="42" rx="5" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
        <line x1="184" y1="102" x2="184" y2="116" stroke={INK} strokeWidth="2.2" />
        <circle cx="182" cy="161" r="3.5" fill={INK} />
        <circle cx="198" cy="161" r="3.5" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'check-out': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />

      {/* Left: Prominent 11:00 Check-Out Deadline Clock */}
      <AnalogClockDial
        cx={84}
        cy={92}
        r={46}
        hourAngle={-30}
        minuteAngle={0}
        rimColor="#f59e0b"
        sectorStart={-30}
        sectorEnd={0}
        sectorFill="rgba(245, 158, 11, 0.24)"
      />
      <rect x="54" y="146" width="60" height="22" rx="6" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <text x="84" y="161" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800">11:00</text>

      {/* Center: Itemized Hotel Folio Invoice with `$` & Paid Checkmark */}
      <rect x="148" y="34" width="72" height="112" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <rect x="148" y="34" width="72" height="20" rx="6" fill="#285bcc" stroke={INK} strokeWidth="2" />
      <line x1="160" y1="68" x2="208" y2="68" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="160" y1="82" x2="200" y2="82" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="160" y1="96" x2="208" y2="96" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="158" y1="110" x2="210" y2="110" stroke={INK} strokeWidth="1.8" />
      <text x="170" y="131" textAnchor="middle" fill={INK} fontSize="16" fontWeight="800">$</text>
      <CheckBadge cx={198} cy={126} r={11} />

      {/* Right: Express Key-Drop Box with dropping key card */}
      <rect x="232" y="88" width="50" height="68" rx="7" fill="#334155" stroke={INK} strokeWidth="2.3" />
      <rect x="241" y="98" width="32" height="6" rx="3" fill="#0f172a" />
      <g className="vv-box vv-anim-slide-down">
        <rect x="245" y="56" width="24" height="34" rx="4" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        <circle cx="257" cy="68" r="4" fill="none" stroke={INK} strokeWidth="1.8" />
        <line x1="257" y1="72" x2="257" y2="82" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'make a reservation': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {/* Left: Smartphone calling / tapping to reserve */}
      <rect x="34" y="34" width="76" height="126" rx="14" fill="#1e293b" stroke={INK} strokeWidth="2.5" />
      <rect x="42" y="48" width="60" height="96" rx="6" fill="#ffffff" />
      <circle cx="72" cy="151" r="4" fill="#64748b" />
      {/* Hotel bed icon + confirm tap on phone */}
      <rect x="50" y="58" width="44" height="32" rx="5" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
      <path d="M 58 82 V 68 M 58 76 H 86 V 82" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="50" y="102" width="44" height="18" rx="9" fill="#16a34a" stroke={INK} strokeWidth="1.8" />
      <path d="M 67 111 L 71 115 L 78 107" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />

      {/* Animated booking signal arc connecting phone to calendar */}
      <circle cx="138" cy="76" r="14" fill="none" stroke="#3b82f6" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <DirectionArrow x1={116} y1={96} x2={158} y2={96} color="#285bcc" width={3.4} />

      {/* Right: Calendar page having date #18 locked & stamped */}
      <rect x="166" y="36" width="108" height="120" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="166" y="36" width="108" height="28" rx="12" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <rect x="188" y="28" width="8" height="16" rx="4" fill={INK} />
      <rect x="244" y="28" width="8" height="16" rx="4" fill={INK} />

      {[76, 102, 128].map((ry, rIdx) =>
        [180, 208, 236].map((cx, cIdx) => {
          const selected = rIdx === 1 && cIdx === 1
          return (
            <rect
              key={`${cx}-${ry}`}
              x={cx}
              y={ry}
              width="22"
              height="18"
              rx="4"
              fill={selected ? '#fef08a' : '#eff6ff'}
              stroke={selected ? '#d97706' : '#cbd5e1'}
              strokeWidth={selected ? '2.2' : '1.5'}
            />
          )
        }),
      )}
      <text x="219" y="115" textAnchor="middle" fill={INK} fontSize="11" fontWeight="800">18</text>
      <g className="vv-box vv-anim-bounce">
        <CheckBadge cx={238} cy={98} r={11} />
      </g>
    </VocabSvgCanvas>
  ),

  'one-way': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Classic blue rectangular directional road sign on top */}
      <rect x="78" y="22" width="148" height="44" rx="8" fill="#285bcc" stroke={INK} strokeWidth="2.5" />
      <rect x="84" y="28" width="136" height="32" rx="5" fill="none" stroke="#ffffff" strokeWidth="2" />
      <path d="M 102 44 H 192 L 178 33 M 192 44 L 178 55" fill="none" stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Point A -> Point B single forward path */}
      <circle cx="54" cy="108" r="14" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <circle cx="54" cy="108" r="5.5" fill="#285bcc" />

      <DirectionArrow x1={74} y1={108} x2={228} y2={108} color="#285bcc" width={4} head={10} />
      <g className="vv-box vv-anim-slide-right">
        <polygon points="138,108 124,100 128,108 124,116" fill="#3b82f6" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      {/* Destination pin B */}
      <path d="M 250 122 C 240 110 236 103 236 96 A 14 14 0 1 1 264 96 C 264 103 260 110 250 122 Z" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <circle cx="250" cy="96" r="5" fill="#ffffff" />

      {/* Ghosted return track explicitly crossed out below */}
      <line x1="230" y1="148" x2="76" y2="148" stroke="#cbd5e1" strokeWidth="2.8" strokeDasharray="6 5" strokeLinecap="round" />
      <CrossBadge cx={152} cy={148} r={13} />
    </VocabSvgCanvas>
  ),

  'one-way ticket': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={166} rx={108} ry={9} />

      {/* Single crisp perforated travel ticket with ONE bold forward arrow */}
      <g transform="rotate(-4 152 96)">
        <path
          d="M 42 50 H 212 A 8 8 0 0 0 228 50 H 262 A 10 10 0 0 1 272 60 V 86 A 10 10 0 0 0 272 106 V 132 A 10 10 0 0 1 262 142 H 228 A 8 8 0 0 0 212 142 H 42 A 10 10 0 0 1 32 132 V 106 A 10 10 0 0 0 32 86 V 60 A 10 10 0 0 1 42 50 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Left blue header stripe */}
        <path d="M 42 50 H 62 V 142 H 42 A 10 10 0 0 1 32 132 V 106 A 10 10 0 0 0 32 86 V 60 A 10 10 0 0 1 42 50 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />

        {/* Perforation line */}
        <line x1="220" y1="56" x2="220" y2="136" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="5 5" />

        {/* Origin dot -> SINGLE bold right arrow -> Destination pin */}
        <circle cx="86" cy="94" r="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
        <DirectionArrow x1={102} y1={94} x2={176} y2={94} color="#285bcc" width={4.2} head={10} />
        <circle cx="192" cy="94" r="9" fill="#285bcc" stroke={INK} strokeWidth="2.2" />

        {/* Decorative ticket metadata lines */}
        <line x1="80" y1="120" x2="128" y2="120" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        <line x1="146" y1="120" x2="196" y2="120" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

        {/* Stub barcode */}
        {[66, 74, 80, 88, 94, 104, 112, 118, 126].map((by, idx) => (
          <line key={by} x1="234" y1={by} x2="258" y2={by} stroke={INK} strokeWidth={idx % 2 === 0 ? '2.6' : '1.5'} />
        ))}
      </g>

      {/* "1" single-trip badge */}
      <circle cx="256" cy="36" r="14" fill="#285bcc" stroke={INK} strokeWidth="2.1" />
      <text x="256" y="41" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">1</text>
    </VocabSvgCanvas>
  ),

  'rental car': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={174} cy={162} rx={92} ry={9} />

      {/* Sleek modern compact car on right */}
      <g>
        {/* Cabin greenhouse */}
        <path d="M 118 114 L 138 82 H 214 L 238 114 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points="142,88 174,88 174,112 126,112" fill="#bae6fd" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="180,88 210,88 228,112 180,112" fill="#bae6fd" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

        {/* Lower body */}
        <path
          d="M 94 126 Q 94 114 110 114 H 248 Q 266 114 268 128 V 146 A 6 6 0 0 1 262 152 H 98 A 6 6 0 0 1 92 146 Z"
          fill="#2563eb"
          stroke={INK}
          strokeWidth="2.5"
        />
        {/* Headlight & taillight */}
        <rect x="92" y="122" width="12" height="8" rx="3" fill="#fef08a" stroke={INK} strokeWidth="1.7" />
        <rect x="258" y="122" width="10" height="8" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.7" />

        {/* Alloy wheels */}
        {[130, 232].map((wx) => (
          <g key={wx}>
            <circle cx={wx} cy="152" r="16" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
            <circle cx={wx} cy="152" r="7.5" fill="#e2e8f0" stroke={INK} strokeWidth="1.6" />
          </g>
        ))}
        <StarFourPoint cx={162} cy={70} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      </g>

      {/* Left foreground: Dangling car key fob + rental `$` tag */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '62px 28px' }}>
        <circle cx="62" cy="36" r="10" fill="none" stroke={INK} strokeWidth="2.6" />
        {/* Smart remote key fob */}
        <rect x="44" y="46" width="36" height="52" rx="12" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
        <circle cx="62" cy="62" r="5" fill="#22c55e" />
        <rect x="53" y="74" width="18" height="6" rx="3" fill="#64748b" />
        {/* Metal key blade */}
        <path d="M 58 98 V 126 H 67 V 118 H 63 V 112 H 67 V 98 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

        {/* Attached rental price tag */}
        <g transform="rotate(18 88 74)">
          <rect x="78" y="54" width="26" height="38" rx="5" fill="#fbbf24" stroke={INK} strokeWidth="2" />
          <text x="91" y="79" textAnchor="middle" fill={INK} fontSize="16" fontWeight="800">$</text>
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'reservation': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={166} rx={116} ry={9} />

      {/* Confirmed Booking Voucher Document on left */}
      <rect x="38" y="26" width="118" height="136" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="38" y="26" width="118" height="28" rx="10" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      {/* Mini bed + calendar icon on voucher */}
      <rect x="52" y="66" width="40" height="30" rx="5" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
      <path d="M 59 89 V 76 M 59 83 H 85 V 89" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="102" y1="72" x2="140" y2="72" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="102" y1="84" x2="132" y2="84" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="52" y1="112" x2="140" y2="112" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="52" y1="126" x2="114" y2="126" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <CheckBadge cx={136} cy={140} r={14} />

      {/* Folded Gold-Trimmed Table / Desk Tent Sign (Reserved Emblem) on right */}
      <polygon points="184,84 262,84 276,154 170,154" fill="#fef3c7" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="262,84 276,154 286,142 268,84" fill="#d97706" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="184" y="94" width="78" height="48" rx="5" fill="#ffffff" stroke="#d97706" strokeWidth="1.9" />
      {/* Closed padlock + star emblem signifying held/reserved spot */}
      <path d="M 215 114 V 107 A 8 8 0 0 1 231 107 V 114" fill="none" stroke={INK} strokeWidth="2.4" />
      <rect x="211" y="114" width="24" height="18" rx="4" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <StarFourPoint cx={254} cy={68} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'round-trip': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Origin A (Home icon on left) */}
      <circle cx="52" cy="96" r="24" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <polygon points="40,96 52,84 64,96 64,108 40,108" fill="#3b82f6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Destination B (Tropical palm pin on right) */}
      <circle cx="252" cy="96" r="24" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <path d="M 252 108 V 90" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 252 90 Q 241 86 240 94 M 252 90 Q 263 86 264 94 M 252 90 Q 252 80 260 84" fill="none" stroke="#16a34a" strokeWidth="2.3" strokeLinecap="round" />

      {/* Upper outbound curved arc (A -> B in cobalt blue) */}
      <path d="M 74 78 Q 152 20 228 76" fill="none" stroke="#285bcc" strokeWidth="3.8" strokeLinecap="round" />
      <polygon points="232,80 218,76 226,66" fill="#285bcc" />
      <g className="vv-box vv-anim-slide-right">
        <circle cx="152" cy="48" r="7" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
      </g>

      {/* Lower return curved arc (B -> A in bright teal) */}
      <path d="M 230 114 Q 152 172 76 116" fill="none" stroke="#0d9488" strokeWidth="3.8" strokeLinecap="round" />
      <polygon points="72,112 86,116 78,126" fill="#0d9488" />
      <g className="vv-box vv-anim-slide-left">
        <circle cx="152" cy="144" r="7" fill="#14b8a6" stroke="#ffffff" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'round-trip ticket': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />

      {/* Back ticket: Return Ticket pointing LEFT (teal) */}
      <g transform="rotate(6 158 112)">
        <rect x="52" y="78" width="212" height="72" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <rect x="52" y="78" width="22" height="72" rx="8" fill="#0d9488" stroke={INK} strokeWidth="2" />
        <line x1="216" y1="84" x2="216" y2="144" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
        <DirectionArrow x1={194} y1={116} x2={98} y2={116} color="#0d9488" width={3.8} head={9} />
      </g>

      {/* Front ticket: Outbound Ticket pointing RIGHT (cobalt blue) */}
      <g transform="rotate(-5 146 76)">
        <rect x="40" y="38" width="212" height="72" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
        <rect x="40" y="38" width="22" height="72" rx="8" fill="#285bcc" stroke={INK} strokeWidth="2.1" />
        <line x1="204" y1="44" x2="204" y2="104" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
        <DirectionArrow x1={86} y1={74} x2={182} y2={74} color="#285bcc" width={3.8} head={9} />
        {[50, 58, 66, 74, 82, 90].map((by) => (
          <line key={by} x1="216" y1={by} x2="240" y2={by} stroke={INK} strokeWidth="2" />
        ))}
      </g>

      {/* "2" paired round-trip badge */}
      <circle cx="264" cy="36" r="14" fill="#0d9488" stroke={INK} strokeWidth="2.1" />
      <text x="264" y="41" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">2</text>
    </VocabSvgCanvas>
  ),

  'travel insurance': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={172} rx={78} ry={8} />

      {/* Glowing protective aura */}
      <circle cx="152" cy="94" r="68" fill="#dbeafe" opacity="0.55" className="vv-box vv-anim-rays" />

      {/* Large heraldic protection shield */}
      <path
        d="M 152 20 L 222 44 V 96 C 222 136 190 160 152 172 C 114 160 82 136 82 96 V 44 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M 152 30 L 210 50 V 95 C 210 128 184 149 152 160 C 120 149 94 128 94 95 V 50 Z"
        fill="#ffffff"
        stroke="#93c5fd"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Inside shield: Airplane + Suitcase + Medical First-Aid Cross */}
      {/* Airplane above */}
      <path d="M 122 68 L 182 54 L 160 72 L 172 80 L 164 82 L 150 74 L 134 78 Z" fill="#3b82f6" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

      {/* Protected suitcase */}
      <rect x="116" y="96" width="44" height="34" rx="6" fill="#f97316" stroke={INK} strokeWidth="2.1" />
      <path d="M 130 96 V 88 H 146 V 96" fill="none" stroke={INK} strokeWidth="2.1" />

      {/* Medical cross circle */}
      <circle cx="176" cy="113" r="16" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.1" />
      <path d="M 176 105 V 121 M 168 113 H 184" stroke="#16a34a" strokeWidth="3.6" strokeLinecap="round" />

      <CheckBadge cx={214} cy={42} r={14} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Flying and airports (9 terms)
     ======================================================================== */

  'be delayed': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Rainy terminal window on right */}
      <rect x="184" y="24" width="96" height="84" rx="6" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" />
      <SoftCloud x={232} y={48} scale={0.9} fill="#94a3b8" />
      <line x1="214" y1="68" x2="208" y2="82" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="238" y1="70" x2="232" y2="84" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="258" y1="66" x2="252" y2="80" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain-3" />

      {/* Ticking red-sector wall clock */}
      <AnalogClockDial
        cx={126}
        cy={52}
        r={28}
        hourAngle={60}
        minuteAngle={120}
        animateMinute
        rimColor="#ef4444"
        sectorStart={0}
        sectorEnd={120}
        sectorFill="rgba(239, 68, 68, 0.25)"
      />

      <GroundShadow cx={136} cy={168} rx={104} ry={8} />

      {/* Airport waiting bench */}
      <rect x="38" y="138" width="126" height="8" rx="4" fill="#64748b" stroke={INK} strokeWidth="2.1" />
      <line x1="56" y1="146" x2="56" y2="166" stroke={INK} strokeWidth="2.6" />
      <line x1="146" y1="146" x2="146" y2="166" stroke={INK} strokeWidth="2.6" />

      {/* Weary passenger slumped waiting beside upright suitcase */}
      <circle cx="88" cy="90" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      {/* Tired eyes & sweat drop */}
      <line x1="83" y1="89" x2="87" y2="89" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
      <line x1="91" y1="89" x2="95" y2="89" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M 106 82 Q 110 90 106 94 Q 102 90 106 82 Z" fill="#38bdf8" className="vv-anim-drip" />

      <path d="M 70 138 L 74 106 H 102 L 108 138 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 78 138 L 76 164 M 98 138 L 100 164" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />

      {/* Upright carry-on roller next to bench */}
      <rect x="174" y="118" width="32" height="46" rx="6" fill="#f97316" stroke={INK} strokeWidth="2.2" />
      <line x1="190" y1="98" x2="190" y2="118" stroke={INK} strokeWidth="2.3" />
      <line x1="184" y1="98" x2="196" y2="98" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'board a plane': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SoftCloud x={64} y={34} scale={0.85} />
      <GroundShadow cx={152} cy={172} rx={124} ry={8} />

      {/* Commercial airliner front fuselage parked on right */}
      <path
        d="M 142 40 H 296 V 132 H 158 Q 124 132 118 98 Q 114 60 142 40 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 122 86 H 296" stroke="#285bcc" strokeWidth="5" />
      {/* Cockpit window */}
      <polygon points="126,74 148,60 152,74" fill="#0f172a" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Open arched cabin boarding door */}
      <rect x="174" y="60" width="28" height="54" rx="12" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      {/* Oval passenger windows */}
      {[218, 244, 270].map((wx) => (
        <rect key={wx} x={wx} y="66" width="14" height="18" rx="7" fill="#bae6fd" stroke={INK} strokeWidth="1.9" />
      ))}

      {/* Mobile boarding airstairs leading right up to cabin door */}
      <polygon points="36,166 154,114 196,114 196,128 66,166" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="42" y1="146" x2="154" y2="96" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />

      {/* Passenger ascending stairs to board */}
      <g className="vv-box vv-anim-slide-up">
        <circle cx="114" cy="96" r="9.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        <path d="M 106 132 L 109 108 H 121 L 124 132 Z" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <DirectionArrow x1={68} y1={124} x2={164} y2={82} color="#16a34a" width={3.4} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  'boarding pass': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={162} rx={118} ry={9} />

      {/* Crisp wide Airline Boarding Pass + Tear-off Stub */}
      <rect x="24" y="42" width="256" height="108" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      {/* Top royal-blue airline header */}
      <path d="M 24 54 A 12 12 0 0 1 36 42 H 268 A 12 12 0 0 1 280 54 V 68 H 24 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />

      {/* Perforated tear-off divider */}
      <line x1="204" y1="42" x2="204" y2="150" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="5 5" />

      {/* Airplane icon & flight arc on main section */}
      <circle cx="54" cy="98" r="6" fill="#285bcc" />
      <path d="M 62 96 Q 112 72 162 96" fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeDasharray="4 4" />
      <path d="M 104 86 L 126 80 L 116 90 L 120 96 L 114 96 L 110 90 L 102 92 Z" fill="#285bcc" />
      <circle cx="170" cy="98" r="6" fill="#ef4444" />

      {/* Seat & gate info boxes (numeric only: 14, 08) */}
      <rect x="44" y="116" width="44" height="22" rx="4" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.6" />
      <text x="66" y="131" textAnchor="middle" fill={INK} fontSize="12" fontWeight="800">14</text>
      <rect x="98" y="116" width="44" height="22" rx="4" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.6" />
      <text x="120" y="131" textAnchor="middle" fill={INK} fontSize="12" fontWeight="800">08</text>

      {/* Right stub: Barcode + red laser scan line */}
      {[82, 88, 95, 101, 108, 114, 122, 128, 135].map((by, idx) => (
        <line key={by} x1="220" y1={by} x2="264" y2={by} stroke={INK} strokeWidth={idx % 2 === 0 ? '2.8' : '1.6'} />
      ))}
      <g className="vv-anim-scan">
        <line x1="214" y1="108" x2="270" y2="108" stroke="#ef4444" strokeWidth="2.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'delayed': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />

      {/* Airport Flight Information Departure Board */}
      <rect x="24" y="26" width="188" height="136" rx="10" fill="#0f172a" stroke={INK} strokeWidth="2.6" />
      <rect x="24" y="26" width="188" height="24" rx="8" fill="#1e293b" />

      {/* Row 1: Normal on-time green row */}
      <rect x="36" y="60" width="164" height="24" rx="4" fill="#1e293b" />
      <polygon points="44,72 56,67 52,72 56,77" fill="#4ade80" />
      <text x="86" y="76" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">09:15</text>
      <circle cx="184" cy="72" r="5" fill="#22c55e" />

      {/* Row 2: Highlighted DELAYED row (crossed-out 10:00 -> 13:30 + flashing red alert) */}
      <rect x="34" y="92" width="168" height="32" rx="5" fill="#450a0a" stroke="#ef4444" strokeWidth="2.2" />
      <polygon points="44,108 56,103 52,108 56,113" fill="#fbbf24" />
      <text x="82" y="112" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">10:00</text>
      <line x1="64" y1="108" x2="100" y2="108" stroke="#ef4444" strokeWidth="2.4" />
      <DirectionArrow x1={105} y1={108} x2={122} y2={108} color="#fbbf24" width={2.2} head={5} />
      <text x="148" y="112" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">13:30</text>
      <circle cx="186" cy="108" r="10" fill="none" stroke="#ef4444" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="186" cy="108" r="6" fill="#ef4444" />

      {/* Row 3: Normal row */}
      <rect x="36" y="132" width="164" height="20" rx="4" fill="#1e293b" />
      <polygon points="44,142 56,137 52,142 56,147" fill="#4ade80" />
      <text x="86" y="146" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">11:40</text>

      {/* Right side: Red delay clock + warning triangle `!` */}
      <AnalogClockDial
        cx={252}
        cy={76}
        r={32}
        hourAngle={30}
        minuteAngle={150}
        rimColor="#ef4444"
        sectorStart={0}
        sectorEnd={150}
        sectorFill="rgba(239, 68, 68, 0.28)"
      />
      <polygon points="252,120 228,160 276,160" fill="#fbbf24" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <text x="252" y="154" textAnchor="middle" fill={INK} fontSize="19" fontWeight="900">!</text>
    </VocabSvgCanvas>
  ),

  'departure gate': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Large airport concourse windows showing waiting airplane nose outside */}
      <rect x="24" y="42" width="256" height="96" rx="6" fill="#bae6fd" stroke={INK} strokeWidth="2.3" />
      <line x1="110" y1="42" x2="110" y2="138" stroke={INK} strokeWidth="2.2" />
      <line x1="194" y1="42" x2="194" y2="138" stroke={INK} strokeWidth="2.2" />
      {/* Airplane parked outside concourse window */}
      <path d="M 206 106 Q 214 78 250 76 H 278 V 116 H 214 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <polygon points="216,92 234,84 236,92" fill="#1e293b" />

      {/* Concourse floor */}
      <rect x="0" y="138" width="304" height="54" fill="#e2e8f0" />
      <line x1="0" y1="138" x2="304" y2="138" stroke={INK} strokeWidth="2.2" />

      {/* Suspended yellow/dark terminal Gate Sign (`B 12` + departing plane icon) */}
      <line x1="94" y1="0" x2="94" y2="20" stroke={INK} strokeWidth="3" />
      <line x1="210" y1="0" x2="210" y2="20" stroke={INK} strokeWidth="3" />
      <rect x="70" y="18" width="164" height="38" rx="8" fill="#0f172a" stroke={INK} strokeWidth="2.4" />
      <rect x="78" y="24" width="44" height="26" rx="5" fill="#fbbf24" />
      <text x="100" y="42" textAnchor="middle" fill={INK} fontSize="15" fontWeight="900">12</text>
      {/* Ascending plane icon + right arrow toward jetway door */}
      <path d="M 140 42 L 172 30 L 160 42 L 166 47 L 160 48 L 153 43 L 142 46 Z" fill="#ffffff" />
      <DirectionArrow x1={184} y1={37} x2={220} y2={37} color="#fbbf24" width={3.2} head={7} />

      {/* Boarding podium desk + jetway door on left + row of waiting seats */}
      <rect x="44" y="110" width="34" height="48" rx="4" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <rect x="52" y="96" width="18" height="14" rx="2" fill="#334155" stroke={INK} strokeWidth="1.8" />

      {[124, 156, 188].map((sx) => (
        <g key={sx}>
          <rect x={sx} y="122" width="24" height="22" rx="5" fill="#3b82f6" stroke={INK} strokeWidth="2" />
          <rect x={sx - 2} y="140" width="28" height="8" rx="3" fill="#1d4ed8" stroke={INK} strokeWidth="1.9" />
          <line x1={sx + 12} y1="148" x2={sx + 12} y2="162" stroke={INK} strokeWidth="2.4" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'direct flight': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={176} rx={116} ry={7} />
      {/* Clean stylized flight-route map card */}
      <rect x="20" y="18" width="264" height="152" rx="16" fill="#e0f2fe" stroke={INK} strokeWidth="2.4" />
      {/* Origin landmass on left & destination landmass on right */}
      <path d="M 22 46 Q 68 42 74 78 Q 78 124 44 152 L 22 152 Z" fill="#bbf7d0" />
      <path d="M 282 40 Q 238 48 232 82 Q 226 128 260 156 L 282 156 Z" fill="#bbf7d0" />

      {/* Rejected indirect layover detour below (faded gray dashed path with stopover X) */}
      <path
        d="M 52 94 Q 100 144 152 140 Q 204 144 252 94"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="3"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <circle cx="152" cy="140" r="10" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <CrossBadge cx={152} cy={140} r={11} />

      {/* Direct unbroken point-to-point flight corridor (straight across, no plane change) */}
      <line x1="56" y1="84" x2="248" y2="84" stroke="#285bcc" strokeWidth="4.5" strokeLinecap="round" />
      <DirectionArrow x1={212} y1={84} x2={244} y2={84} color="#285bcc" width={4} head={9} />

      {/* Departure airport pin (left) & arrival airport pin (right) */}
      <circle cx="52" cy="84" r="11" fill="#285bcc" stroke="#ffffff" strokeWidth="2.6" />
      <circle cx="52" cy="84" r="11" fill="none" stroke={INK} strokeWidth="2.2" />
      <circle cx="52" cy="84" r="4" fill="#ffffff" />

      <circle cx="252" cy="84" r="17" fill="#16a34a" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <circle cx="252" cy="84" r="11" fill="#16a34a" stroke="#ffffff" strokeWidth="2.6" />
      <circle cx="252" cy="84" r="11" fill="none" stroke={INK} strokeWidth="2.2" />
      <circle cx="252" cy="84" r="4" fill="#ffffff" />

      {/* Sleek commercial airplane flying directly across the unbroken line */}
      <g className="vv-box vv-anim-slide-right">
        <polygon points="146,80 132,54 144,54 166,80" fill="#93c5fd" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="116,80 108,64 119,64 130,80" fill="#285bcc" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path
          d="M 112 78 H 184 Q 198 78 202 84 Q 198 90 184 90 H 116 Q 109 90 112 78 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <line x1="118" y1="84" x2="194" y2="84" stroke="#3b82f6" strokeWidth="2.4" />
        <polygon points="144,86 128,112 140,112 166,87" fill="#dbeafe" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* Approved green check badge above the direct flight line */}
      <CheckBadge cx={152} cy={38} r={12} />
    </VocabSvgCanvas>
  ),

  'flight': () => (
    <VocabSvgCanvas bg="#dbeafe">
      <SunWithRays cx={56} cy={40} r={16} rayLen={6} />
      <SoftCloud x={64} y={148} scale={1.15} />
      <SoftCloud x={236} y={142} scale={1.25} />
      <SoftCloud x={246} y={48} scale={0.8} />

      {/* Soft white jet contrails */}
      <line x1="22" y1="126" x2="96" y2="106" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.8" />
      <line x1="30" y1="136" x2="108" y2="115" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

      {/* Hero commercial jetliner soaring upward-right */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(-14 162 92)">
          {/* Far wing */}
          <polygon points="146,84 128,52 142,50 172,82" fill="#93c5fd" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          {/* Tail fin */}
          <polygon points="82,84 68,52 86,52 106,84" fill="#285bcc" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          {/* Sleek fuselage */}
          <path
            d="M 76 84 H 218 Q 246 84 252 95 Q 246 104 218 104 H 88 Q 74 104 76 84 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M 80 96 H 244" stroke="#3b82f6" strokeWidth="3.2" />
          {/* Cockpit & passenger windows */}
          <polygon points="228,88 244,92 228,94" fill="#0f172a" />
          {[112, 128, 144, 160, 176, 192, 208].map((wx) => (
            <circle key={wx} cx={wx} cy="90" r="2.3" fill="#1e293b" />
          ))}
          {/* Near swept wing + underwing turbofan engine */}
          <polygon points="142,96 116,134 134,134 178,98" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="144" y="110" width="22" height="11" rx="5.5" fill="#285bcc" stroke={INK} strokeWidth="2" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'land at the airport': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Distant airport control tower & terminal on horizon */}
      <rect x="234" y="88" width="12" height="34" fill="#cbd5e1" stroke={INK} strokeWidth="1.9" />
      <polygon points="226,88 254,88 250,74 230,74" fill="#38bdf8" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <line x1="240" y1="64" x2="240" y2="74" stroke={INK} strokeWidth="2" />
      <rect x="182" y="106" width="48" height="16" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />

      {/* Horizon grass & perspective asphalt runway */}
      <rect x="0" y="122" width="304" height="70" fill="#86efac" />
      <polygon points="98,122 206,122 278,192 26,192" fill="#334155" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      {/* Runway centerline dashes + threshold piano stripes */}
      <line x1="152" y1="126" x2="152" y2="188" stroke="#ffffff" strokeWidth="3" strokeDasharray="10 8" />
      {[64, 84, 104, 200, 220, 240].map((tx) => (
        <line key={tx} x1={tx} y1="176" x2={tx + (tx < 152 ? -6 : 6)} y2="188" stroke="#ffffff" strokeWidth="3.5" />
      ))}
      {/* Runway edge lights */}
      <circle cx="52" cy="170" r="3" fill="#fde047" className="vv-box vv-anim-twinkle" />
      <circle cx="252" cy="170" r="3" fill="#fde047" className="vv-box vv-anim-twinkle" />

      {/* Descending airplane with landing gear deployed */}
      <DirectionArrow x1={52} y1={36} x2={98} y2={62} color="#285bcc" width={3.2} head={7} />
      <g className="vv-box vv-anim-slide-down">
        <g transform="rotate(14 148 76)">
          <polygon points="88,72 74,46 90,46 108,72" fill="#285bcc" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M 82 72 H 196 Q 218 72 224 81 Q 218 89 196 89 H 92 Z" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
          <polygon points="134,82 112,108 128,108 164,84" fill="#cbd5e1" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          {/* Deployed landing gear wheels! */}
          <line x1="196" y1="89" x2="196" y2="100" stroke={INK} strokeWidth="2.2" />
          <circle cx="196" cy="102" r="4" fill={INK} />
          <line x1="146" y1="89" x2="146" y2="101" stroke={INK} strokeWidth="2.2" />
          <circle cx="143" cy="103" r="4.2" fill={INK} />
          <circle cx="150" cy="103" r="4.2" fill={INK} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'passport control': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Immigration officer glass booth on left */}
      <rect x="34" y="24" width="136" height="92" rx="6" fill="#e0f2fe" stroke={INK} strokeWidth="2.4" />
      <rect x="34" y="24" width="136" height="22" rx="5" fill="#1e2f47" />
      {/* Official globe emblem on booth header */}
      <circle cx="102" cy="35" r="7" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
      <line x1="95" y1="35" x2="109" y2="35" stroke="#fbbf24" strokeWidth="1.4" />

      {/* Uniformed officer inside booth */}
      <circle cx="96" cy="70" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      {/* Officer peaked cap */}
      <path d="M 80 63 H 112 L 108 52 H 84 Z" fill="#1e2f47" stroke={INK} strokeWidth="1.9" />
      <rect x="82" y="61" width="28" height="4" fill="#fbbf24" />
      <path d="M 76 114 L 82 86 H 110 L 116 114 Z" fill="#1e3a8a" stroke={INK} strokeWidth="2.2" />

      {/* Booth counter + open blue passport being stamped! */}
      <rect x="28" y="114" width="168" height="50" rx="4" fill="#94a3b8" stroke={INK} strokeWidth="2.4" />
      <rect x="24" y="108" width="176" height="8" rx="3" fill="#f8fafc" stroke={INK} strokeWidth="2.1" />

      {/* Open passport on counter */}
      <rect x="128" y="96" width="44" height="14" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
      <rect x="128" y="104" width="22" height="6" fill="#285bcc" />

      {/* Animated immigration rubber stamp chopping onto passport */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '122px 86px' }}>
        <line x1="114" y1="88" x2="144" y2="82" stroke="#1e3a8a" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="142" y="84" width="18" height="8" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
        <rect x="147" y="74" width="8" height="10" rx="3" fill="#78350f" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Traveler waiting at yellow control line on right */}
      <line x1="212" y1="158" x2="282" y2="158" stroke="#eab308" strokeWidth="4" strokeLinecap="round" />
      <circle cx="242" cy="76" r="13" fill="#dfa378" stroke={INK} strokeWidth="2.2" />
      <path d="M 226 156 L 230 94 H 254 L 258 156 Z" fill="#0d9488" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 4: Travel items and activities (18 terms)
     ======================================================================== */

  'cruise': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={256} cy={36} r={16} rayLen={6} />
      <SoftCloud x={68} y={36} scale={0.85} />

      {/* Grand multi-deck luxury ocean cruise liner */}
      <g className="vv-box vv-anim-float">
        {/* Funnel smokestack */}
        <polygon points="108,46 128,46 122,68 104,68" fill="#285bcc" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <polygon points="107,52 126,52 125,58 106,58" fill="#ef4444" />

        {/* Tiered upper cabin decks */}
        <polygon points="78,68 206,68 216,86 72,86" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="64,86 228,86 238,106 58,106" fill="#f8fafc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        {[88, 108, 128, 148, 168, 188].map((wx) => (
          <rect key={wx} x={wx} y="73" width="12" height="8" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.4" />
        ))}
        {[78, 98, 118, 138, 158, 178, 198, 214].map((wx) => (
          <rect key={wx} x={wx} y="92" width="11" height="8" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.4" />
        ))}

        {/* Sleek ship hull */}
        <polygon points="44,106 266,106 244,142 54,142" fill="#1e3a8a" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="50" y1="116" x2="258" y2="116" stroke="#ef4444" strokeWidth="3.5" />
      </g>

      {/* Deep azure ocean waves */}
      <path d="M 0 136 Q 38 126 76 136 T 152 136 T 228 136 T 304 136 L 304 192 L 0 192 Z" fill="#0284c7" />
      <path d="M 18 152 Q 52 144 86 152 T 154 152 T 222 152 T 290 152" fill="none" stroke="#bae6fd" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 34 168 Q 72 160 110 168 T 186 168 T 262 168" fill="none" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave-delay" />
    </VocabSvgCanvas>
  ),

  'excursion': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={116} ry={7} />
      {/* Scenic day-trip map card showing Hotel Base -> Scenic Waterfall/Castle Landmark & back */}
      <rect x="26" y="24" width="252" height="140" rx="16" fill="#dcfce7" stroke={INK} strokeWidth="2.4" />
      <SunWithRays cx={62} cy={54} r={12} rayLen={5} />

      {/* Winding day-trip excursion loop path */}
      <path
        d="M 74 128 C 108 62 174 58 226 88 C 216 142 136 148 78 132"
        fill="none"
        stroke="#15803d"
        strokeWidth="3"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />

      {/* Basecamp hotel icon on bottom-left */}
      <rect x="46" y="108" width="32" height="36" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <polygon points="42,110 62,94 82,110" fill="#285bcc" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Scenic castle / mountain waterfall destination on top-right */}
      <polygon points="204,96 232,48 260,96" fill="#4ade80" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M 232 58 Q 236 78 228 96" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
      <circle cx="232" cy="44" r="6" fill="#ef4444" stroke={INK} strokeWidth="1.8" />

      {/* Cheerful yellow compact excursion minibus on the route */}
      <g className="vv-box vv-anim-float">
        <rect x="116" y="72" width="62" height="34" rx="8" fill="#fbbf24" stroke={INK} strokeWidth="2.3" />
        <rect x="124" y="78" width="16" height="12" rx="2.5" fill="#bae6fd" stroke={INK} strokeWidth="1.6" />
        <rect x="144" y="78" width="14" height="12" rx="2.5" fill="#bae6fd" stroke={INK} strokeWidth="1.6" />
        <rect x="162" y="78" width="12" height="12" rx="2.5" fill="#bae6fd" stroke={INK} strokeWidth="1.6" />
        <circle cx="130" cy="106" r="6.5" fill={INK} />
        <circle cx="164" cy="106" r="6.5" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'go abroad': (uid) => (
    <VocabSvgCanvas bg="#eef6ff">
      <defs>
        <clipPath id={`${uid}-globe`}>
          <circle cx="152" cy="100" r="60" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={172} rx={68} ry={7} />

      {/* 3D Earth Globe */}
      <g clipPath={`url(#${uid}-globe)`}>
        <circle cx="152" cy="100" r="60" fill="#3b82f6" />
        {/* Continents on opposite sides of ocean */}
        <path d="M 88 68 Q 116 62 122 86 Q 124 114 104 134 L 84 128 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.8" />
        <path d="M 178 60 Q 208 66 214 96 Q 206 132 184 138 Q 170 116 178 60 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.8" />
        {/* Latitude / longitude grid */}
        <ellipse cx="152" cy="100" rx="30" ry="60" fill="none" stroke="#93c5fd" strokeWidth="1.4" opacity="0.65" />
        <line x1="92" y1="100" x2="212" y2="100" stroke="#93c5fd" strokeWidth="1.4" opacity="0.65" />
      </g>
      <circle cx="152" cy="100" r="60" fill="none" stroke={INK} strokeWidth="2.6" />

      {/* Overseas flight arc crossing from home continent to foreign continent */}
      <path d="M 106 84 Q 152 18 196 80" fill="none" stroke="#f59e0b" strokeWidth="3.2" strokeDasharray="6 4" strokeLinecap="round" />
      <circle cx="106" cy="84" r="5" fill="#ffffff" stroke={INK} strokeWidth="2" />
      {/* Foreign flag pin on distant continent */}
      <line x1="196" y1="80" x2="196" y2="60" stroke={INK} strokeWidth="2.2" />
      <polygon points="196,60 212,65 196,70" fill="#ef4444" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />

      {/* Soaring airplane crossing ocean */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 136 48 L 166 42 L 154 52 L 160 58 L 153 58 L 147 52 L 138 54 Z" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'go on a cruise': () => (
    <VocabSvgCanvas bg="#bae6fd">
      <SunWithRays cx={250} cy={38} r={17} rayLen={7} />

      {/* Distant ocean & tropical island seen from the cruise ship upper deck */}
      <rect x="0" y="92" width="304" height="100" fill="#0284c7" />
      <path d="M 188 92 Q 222 72 256 92 Z" fill="#4ade80" stroke={INK} strokeWidth="1.9" />
      <path d="M 222 78 V 62 M 222 62 Q 212 60 210 66 M 222 62 Q 232 60 234 66" fill="none" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 24 108 Q 62 102 100 108 T 176 108" fill="none" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />

      {/* Cruise ship teak deck & white ocean railing in foreground */}
      <rect x="0" y="148" width="304" height="44" fill="#d6a273" stroke={INK} strokeWidth="2.3" />
      {[48, 108, 168, 228, 288].map((rx) => (
        <line key={rx} x1={rx} y1="116" x2={rx} y2="148" stroke="#ffffff" strokeWidth="4" />
      ))}
      <line x1="0" y1="116" x2="304" y2="116" stroke={INK} strokeWidth="4.5" />
      <line x1="0" y1="116" x2="304" y2="116" stroke="#ffffff" strokeWidth="2.2" />
      <line x1="0" y1="132" x2="304" y2="132" stroke="#ffffff" strokeWidth="2.4" />

      {/* Iconic red-and-white ship lifebuoy ring hung on railing */}
      <circle cx="68" cy="134" r="18" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <circle cx="68" cy="134" r="9" fill="#0284c7" stroke={INK} strokeWidth="2" />
      <path d="M 64 116 H 72 V 125 H 64 Z M 64 143 H 72 V 152 H 64 Z M 50 130 H 59 V 138 H 50 Z M 77 130 H 86 V 138 H 77 Z" fill="#ef4444" />

      {/* Happy vacationer in sunhat & sunglasses enjoying tropical drink at ship rail */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="148" cy="74" rx="22" ry="6" fill="#fde047" stroke={INK} strokeWidth="2" />
        <path d="M 136 74 A 12 10 0 0 1 160 74 Z" fill="#f59e0b" stroke={INK} strokeWidth="2" />
        <circle cx="148" cy="86" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        {/* Cool sunglasses */}
        <rect x="140" y="82" width="7" height="5" rx="1.5" fill={INK} />
        <rect x="150" y="82" width="7" height="5" rx="1.5" fill={INK} />
        <line x1="147" y1="84" x2="150" y2="84" stroke={INK} strokeWidth="1.6" />
        <path d="M 144 92 Q 148 96 153 92" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        {/* Hawaiian/cruise shirt + tropical glass */}
        <path d="M 128 148 L 134 102 H 162 L 168 148 Z" fill="#f43f5e" stroke={INK} strokeWidth="2.3" />
        <polygon points="174,104 188,104 181,115" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
        <line x1="181" y1="115" x2="181" y2="122" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'go on a vacation': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={262} cy={36} r={16} rayLen={6} />

      {/* Left: Grey city skyline left behind */}
      <rect x="14" y="84" width="22" height="62" fill="#94a3b8" stroke="#64748b" strokeWidth="1.6" />
      <rect x="38" y="98" width="20" height="48" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.6" />

      {/* Right: Sunny palm tree destination ahead */}
      <path d="M 272 146 Q 266 112 276 92" fill="none" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 276 92 Q 258 88 254 98 M 276 92 Q 292 88 294 98 M 276 92 Q 276 78 288 82" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />

      {/* Open road */}
      <rect x="0" y="146" width="304" height="46" fill="#475569" />
      <line x1="0" y1="146" x2="304" y2="146" stroke={INK} strokeWidth="2.2" />
      <line x1="18" y1="168" x2="286" y2="168" stroke="#fde047" strokeWidth="3" strokeDasharray="16 14" strokeLinecap="round" />

      {/* Happy vacation car packed with roof-rack suitcases & surfboard bouncing merrily right */}
      <circle cx="68" cy="140" r="6" fill="#e2e8f0" className="vv-anim-steam" />
      <circle cx="56" cy="144" r="4.5" fill="#f1f5f9" className="vv-anim-steam-2" />

      <g className="vv-box vv-anim-bounce">
        {/* Surfboard + stacked suitcases strapped on roof */}
        <ellipse cx="154" cy="64" rx="44" ry="6.5" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        <rect x="128" y="70" width="48" height="18" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2.1" />
        <line x1="142" y1="70" x2="142" y2="88" stroke="#fde047" strokeWidth="2.4" />
        <line x1="162" y1="70" x2="162" y2="88" stroke="#fde047" strokeWidth="2.4" />

        {/* Cheerful turquoise car body */}
        <path d="M 106 116 L 122 88 H 188 L 208 116 Z" fill="#06b6d4" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <polygon points="126,93 154,93 154,114 114,114" fill="#cffafe" stroke={INK} strokeWidth="1.7" />
        <polygon points="160,93 184,93 198,114 160,114" fill="#cffafe" stroke={INK} strokeWidth="1.7" />
        <rect x="88" y="116" width="138" height="28" rx="9" fill="#0891b2" stroke={INK} strokeWidth="2.4" />
        <rect x="218" y="122" width="8" height="8" rx="2" fill="#fef08a" stroke={INK} strokeWidth="1.6" />

        <circle cx="118" cy="146" r="14" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
        <circle cx="118" cy="146" r="6" fill="#e2e8f0" />
        <circle cx="196" cy="146" r="14" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
        <circle cx="196" cy="146" r="6" fill="#e2e8f0" />
      </g>
    </VocabSvgCanvas>
  ),

  'go on an excursion': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <SunWithRays cx={256} cy={34} r={15} rayLen={6} />
      {/* Rolling green scenic hills & ancient stone arch ruin ahead */}
      <path d="M 0 138 Q 92 118 192 132 T 304 124 L 304 192 L 0 192 Z" fill="#86efac" stroke={INK} strokeWidth="2" />

      {/* Historic stone arch landmark on right */}
      <rect x="224" y="72" width="14" height="56" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2.1" />
      <rect x="262" y="72" width="14" height="56" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2.1" />
      <path d="M 218 74 H 282 L 276 62 H 224 Z" fill="#94a3b8" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />

      {/* Parked minibus nose on left edge */}
      <path d="M 14 84 H 58 A 8 8 0 0 1 66 92 V 140 H 14 Z" fill="#fbbf24" stroke={INK} strokeWidth="2.3" />
      <rect x="38" y="92" width="22" height="18" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
      <circle cx="44" cy="142" r="10" fill={INK} />

      {/* Group of 3 day-trippers with daypacks striding eagerly toward landmark */}
      <DirectionArrow x1={76} y1={72} x2={196} y2={72} color="#16a34a" width={3.2} head={7} />
      {[96, 138, 180].map((px, idx) => (
        <g key={px} className={idx % 2 === 0 ? 'vv-box vv-anim-bounce' : 'vv-box vv-anim-float'}>
          {/* Daypack */}
          <rect x={px - 15} y="108" width="12" height="22" rx="4" fill={idx === 1 ? '#f97316' : '#285bcc'} stroke={INK} strokeWidth="1.9" />
          <circle cx={px} cy="94" r="10" fill={idx === 1 ? '#dfa378' : '#fbd3b4'} stroke={INK} strokeWidth="2" />
          <path d={`M ${px - 8} 136 L ${px - 5} 106 H ${px + 6} L ${px + 9} 136 Z`} fill={idx === 0 ? '#ef4444' : idx === 1 ? '#0d9488' : '#3b82f6'} stroke={INK} strokeWidth="2" />
          <line x1={px - 3} y1="136" x2={px - 8} y2="156" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <line x1={px + 3} y1="136" x2={px + 9} y2="156" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'go sightseeing': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <SoftCloud x={56} y={32} scale={0.8} />
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Cobblestone plaza */}
      <rect x="0" y="148" width="304" height="44" fill="#e2e8f0" />
      <line x1="0" y1="148" x2="304" y2="148" stroke={INK} strokeWidth="2.2" />

      {/* Famous arched monument & tall spire tower on right being photographed */}
      <g>
        {/* Monumental arch */}
        <path d="M 176 148 V 74 H 236 V 148 H 218 V 108 A 12 12 0 0 0 194 108 V 148 Z" fill="#f5ead6" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <rect x="172" y="66" width="68" height="10" rx="2" fill="#d6c2a5" stroke={INK} strokeWidth="2.1" />
        {/* Lattice spire behind */}
        <polygon points="258,28 244,148 272,148" fill="none" stroke="#64748b" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="250" y1="92" x2="266" y2="92" stroke="#64748b" strokeWidth="2.4" />
        <line x1="247" y1="120" x2="269" y2="120" stroke="#64748b" strokeWidth="2.4" />
      </g>

      {/* Active tourist in sunhat snapping camera photos with bright flash! */}
      <g>
        <ellipse cx="78" cy="70" rx="22" ry="6" fill="#fde047" stroke={INK} strokeWidth="2" />
        <circle cx="78" cy="82" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 62 156 L 67 98 H 90 L 95 156 Z" fill="#0d9488" stroke={INK} strokeWidth="2.3" />
        {/* Camera held up to eye */}
        <rect x="86" y="76" width="24" height="16" rx="3" fill="#1e293b" stroke={INK} strokeWidth="2" />
        <circle cx="102" cy="84" r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
        {/* Camera flash burst! */}
        <g className="vv-box vv-anim-rays">
          <StarFourPoint cx={124} cy={74} r={11} fill="#fbbf24" />
          <line x1="114" y1="84" x2="156" y2="70" stroke="#fde047" strokeWidth="2.2" strokeDasharray="4 4" />
          <line x1="114" y1="86" x2="156" y2="98" stroke="#fde047" strokeWidth="2.2" strokeDasharray="4 4" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'guidebook': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={166} rx={88} ry={9} />

      {/* Folded tourist map peeking out behind guidebook */}
      <polygon points="184,42 246,32 254,136 192,146" fill="#dcfce7" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 204 62 L 234 86 L 214 118" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="4 3" />
      <circle cx="234" cy="86" r="4.5" fill="#ef4444" />

      {/* Thick upright Travel Guidebook */}
      <path d="M 74 34 H 88 V 154 H 74 A 8 8 0 0 1 66 146 V 42 A 8 8 0 0 1 74 34 Z" fill="#1e3a8a" stroke={INK} strokeWidth="2.4" />
      <rect x="88" y="34" width="106" height="120" rx="6" fill="#285bcc" stroke={INK} strokeWidth="2.5" />
      {/* White page block thickness on bottom + red ribbon bookmark */}
      <rect x="74" y="146" width="118" height="8" rx="3" fill="#f8fafc" stroke={INK} strokeWidth="2" />
      <polygon points="122,154 134,154 134,174 128,167 122,174" fill="#ef4444" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

      {/* Compass rose & landmark cover emblem */}
      <circle cx="141" cy="86" r="30" fill="#ffffff" stroke="#93c5fd" strokeWidth="2" />
      {/* Compass star inside circle */}
      <polygon points="141,62 147,80 165,86 147,92 141,110 135,92 117,86 135,80" fill="#f59e0b" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="141" cy="86" r="5" fill="#285bcc" />

      {/* Rating stars row at bottom of cover */}
      {[117, 133, 149, 165].map((sx) => (
        <StarFourPoint key={sx} cx={sx} cy={130} r={5.5} fill="#fde047" />
      ))}
    </VocabSvgCanvas>
  ),

  'guided tour': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={122} ry={8} />

      {/* Classical museum/landmark columns in background */}
      {[42, 92, 142].map((cx) => (
        <g key={cx} opacity="0.55">
          <rect x={cx} y="44" width="14" height="96" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" />
          <rect x={cx - 4} y="38" width="22" height="6" rx="2" fill="#94a3b8" />
        </g>
      ))}
      <polygon points="30,38 99,16 168,38" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" opacity="0.55" />

      {/* Tour Guide on right holding up bright waving triangular tour flag! */}
      <g>
        <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '226px 92px' }}>
          <line x1="226" y1="92" x2="226" y2="24" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <polygon points="226,24 268,36 226,48" fill="#ef4444" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          <StarFourPoint cx={240} cy={36} r={5} fill="#fde047" />
        </g>

        <circle cx="246" cy="82" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        {/* Guide cap + headset mic */}
        <path d="M 233 76 H 262 L 256 66 H 236 Z" fill="#285bcc" stroke={INK} strokeWidth="1.9" />
        <path d="M 232 158 L 236 98 H 258 L 262 158 Z" fill="#285bcc" stroke={INK} strokeWidth="2.3" />
        <line x1="236" y1="104" x2="226" y2="90" stroke="#285bcc" strokeWidth="5.5" strokeLinecap="round" />
      </g>

      {/* Three attentive tourists with cameras following the guide */}
      {[64, 114, 164].map((tx, idx) => (
        <g key={tx}>
          <circle cx={tx} cy="92" r="11.5" fill={idx === 1 ? '#dfa378' : '#fbd3b4'} stroke={INK} strokeWidth="2.1" />
          <path
            d={`M ${tx - 12} 158 L ${tx - 8} 106 H ${tx + 8} L ${tx + 12} 158 Z`}
            fill={idx === 0 ? '#0d9488' : idx === 1 ? '#f59e0b' : '#7c3aed'}
            stroke={INK}
            strokeWidth="2.1"
          />
          {/* Small tourist camera hung on chest */}
          <rect x={tx - 6} y="118" width="12" height="9" rx="2" fill="#1e293b" />
          <circle cx={tx} cy="122.5" r="2.5" fill="#bae6fd" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'luggage': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={168} rx={118} ry={9} />

      {/* Complete matching collection of 4 pieces of luggage grouped on a brass hotel trolley */}
      {/* Brass trolley base & arch */}
      <path d="M 52 156 V 38 A 96 28 0 0 1 252 38 V 156" fill="none" stroke="#d97706" strokeWidth="4" />
      <rect x="42" y="154" width="220" height="8" rx="4" fill="#b45309" stroke={INK} strokeWidth="2.2" />
      <circle cx="64" cy="167" r="6.5" fill={INK} />
      <circle cx="240" cy="167" r="6.5" fill={INK} />

      {/* Bag 1: Tall navy roller suitcase */}
      <rect x="64" y="64" width="52" height="90" rx="8" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      <line x1="78" y1="64" x2="78" y2="154" stroke="#60a5fa" strokeWidth="2" />
      <line x1="102" y1="64" x2="102" y2="154" stroke="#60a5fa" strokeWidth="2" />
      <path d="M 80 64 V 50 H 100 V 64" fill="none" stroke={INK} strokeWidth="2.4" />

      {/* Bag 2: Vintage brown leather strapped trunk */}
      <rect x="120" y="98" width="74" height="56" rx="6" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="134" y="98" width="8" height="56" fill="#78350f" stroke={INK} strokeWidth="1.7" />
      <rect x="172" y="98" width="8" height="56" fill="#78350f" stroke={INK} strokeWidth="1.7" />
      <path d="M 148 98 V 90 H 166 V 98" fill="none" stroke={INK} strokeWidth="2.2" />

      {/* Bag 3: Small coral vanity/carry-on case stacked on top of trunk */}
      <rect x="132" y="62" width="50" height="36" rx="7" fill="#ef4444" stroke={INK} strokeWidth="2.3" />
      <path d="M 149 62 V 54 H 165 V 62" fill="none" stroke={INK} strokeWidth="2.1" />

      {/* Bag 4: Teal cylindrical duffel bag on right */}
      <rect x="198" y="114" width="44" height="40" rx="14" fill="#0d9488" stroke={INK} strokeWidth="2.3" />
      <path d="M 208 114 Q 220 96 232 114" fill="none" stroke={INK} strokeWidth="2.3" />
    </VocabSvgCanvas>
  ),

  'pack your bags': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={9} />

      {/* Open flat-lay clamshell suitcase resting on bed */}
      {/* Upper open lid compartment */}
      <rect x="64" y="30" width="176" height="58" rx="10" fill="#dbeafe" stroke={INK} strokeWidth="2.5" />
      <rect x="72" y="38" width="160" height="42" rx="6" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.8" />
      {/* Mesh zipper cross-straps */}
      <line x1="74" y1="40" x2="230" y2="78" stroke="#3b82f6" strokeWidth="2.2" />
      <line x1="230" y1="40" x2="74" y2="78" stroke="#3b82f6" strokeWidth="2.2" />

      {/* Lower open main compartment */}
      <rect x="56" y="92" width="192" height="72" rx="12" fill="#285bcc" stroke={INK} strokeWidth="2.6" />
      <rect x="66" y="100" width="172" height="56" rx="7" fill="#ffffff" stroke={INK} strokeWidth="2" />

      {/* Neatly folded shirts, rolled towel & sunglasses already packed inside */}
      <rect x="74" y="108" width="46" height="38" rx="5" fill="#4ade80" stroke={INK} strokeWidth="2" />
      <rect x="126" y="122" width="48" height="26" rx="5" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      {/* Sunglasses on right side */}
      <rect x="188" y="132" width="16" height="11" rx="3" fill={INK} />
      <rect x="210" y="132" width="16" height="11" rx="3" fill={INK} />
      <line x1="204" y1="136" x2="210" y2="136" stroke={INK} strokeWidth="2.2" />

      {/* Folded coral sweater actively dropping down into suitcase! */}
      <g className="vv-box vv-anim-slide-down">
        <rect x="178" y="72" width="48" height="30" rx="6" fill="#fb7185" stroke={INK} strokeWidth="2.2" />
        <DirectionArrow x1={202} y1={48} x2={202} y2={68} color="#e11d48" width={3.2} head={7} />
      </g>
    </VocabSvgCanvas>
  ),

  'passport': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={168} rx={78} ry={8} />

      {/* White boarding stub & stamped inner page peeking from passport */}
      <g transform="rotate(8 176 92)">
        <rect x="122" y="28" width="96" height="126" rx="8" fill="#fffbeb" stroke={INK} strokeWidth="2.2" />
        <circle cx="192" cy="58" r="14" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
        <rect x="178" y="84" width="28" height="18" rx="3" fill="none" stroke="#0d9488" strokeWidth="2" />
      </g>

      {/* Hero Navy Biometric Passport Cover */}
      <g transform="rotate(-6 138 98)">
        <rect x="82" y="26" width="106" height="140" rx="10" fill="#1e3a8a" stroke={INK} strokeWidth="2.6" />
        <line x1="92" y1="26" x2="92" y2="166" stroke="#172554" strokeWidth="2.4" />

        {/* Gold embossed world globe emblem */}
        <circle cx="138" cy="84" r="24" fill="none" stroke="#fbbf24" strokeWidth="2.4" />
        <ellipse cx="138" cy="84" rx="12" ry="24" fill="none" stroke="#fbbf24" strokeWidth="1.9" />
        <line x1="114" y1="84" x2="162" y2="84" stroke="#fbbf24" strokeWidth="1.9" />
        <path d="M 118 72 Q 138 78 158 72 M 118 96 Q 138 90 158 96" fill="none" stroke="#fbbf24" strokeWidth="1.7" />

        {/* Decorative gold header bars */}
        <line x1="114" y1="44" x2="162" y2="44" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />

        {/* Biometric e-Passport chip symbol at bottom */}
        <rect x="124" y="132" width="28" height="16" rx="3" fill="none" stroke="#fbbf24" strokeWidth="2.2" />
        <circle cx="138" cy="140" r="4.5" fill="none" stroke="#fbbf24" strokeWidth="2" />
        <line x1="124" y1="140" x2="133" y2="140" stroke="#fbbf24" strokeWidth="2" />
        <line x1="143" y1="140" x2="152" y2="140" stroke="#fbbf24" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'phrasebook': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Open Pocket Phrasebook at bottom */}
      <path d="M 52 106 Q 102 98 152 112 Q 202 98 252 106 V 158 Q 202 150 152 164 Q 102 150 52 158 Z" fill="#7c3aed" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M 58 100 Q 105 92 152 106 Q 199 92 246 100 V 150 Q 199 142 152 156 Q 105 142 58 150 Z" fill="#ffffff" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="152" y1="106" x2="152" y2="156" stroke={INK} strokeWidth="2.2" />

      {/* Parallel two-language phrase rows on left & right pages */}
      {[114, 126, 138].map((ly) => (
        <g key={ly}>
          <line x1="72" y1={ly} x2="136" y2={ly} stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="168" y1={ly} x2="232" y2={ly} stroke="#fb7185" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ))}

      {/* Left floating speech bubble (`?`) */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 48 34 H 116 A 12 12 0 0 1 128 46 V 70 A 12 12 0 0 1 116 82 H 92 L 82 94 L 78 82 H 48 A 12 12 0 0 1 36 70 V 46 A 12 12 0 0 1 48 34 Z"
          fill="#dbeafe"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <text x="82" y="66" textAnchor="middle" fill="#285bcc" fontSize="24" fontWeight="900">?</text>
      </g>

      {/* Translation swap arrows in center (`⇄`) */}
      <DirectionArrow x1={136} y1={52} x2={168} y2={52} color="#7c3aed" width={2.8} head={6} />
      <DirectionArrow x1={168} y1={66} x2={136} y2={66} color="#7c3aed" width={2.8} head={6} />

      {/* Right floating translated speech bubble (`!`) */}
      <g className="vv-box vv-anim-float-delay">
        <path
          d="M 188 34 H 256 A 12 12 0 0 1 268 46 V 70 A 12 12 0 0 1 256 82 H 226 L 222 94 L 212 82 H 188 A 12 12 0 0 1 176 70 V 46 A 12 12 0 0 1 188 34 Z"
          fill="#ffe4e6"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <text x="222" y="66" textAnchor="middle" fill="#e11d48" fontSize="24" fontWeight="900">!</text>
      </g>
    </VocabSvgCanvas>
  ),

  'sightseeing': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <SunWithRays cx={48} cy={36} r={14} rayLen={5} />
      <GroundShadow cx={152} cy={170} rx={122} ry={8} />

      {/* Panorama of iconic world monument silhouettes along horizon */}
      {/* Classical Dome */}
      <path d="M 38 148 V 108 H 86 V 148 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.9" />
      <path d="M 42 108 A 20 22 0 0 1 82 108 Z" fill="#94a3b8" stroke="#64748b" strokeWidth="1.9" />
      {/* Big Clock Tower */}
      <rect x="196" y="54" width="28" height="94" fill="#e2d5c1" stroke={INK} strokeWidth="2" />
      <polygon points="194,54 210,26 226,54" fill="#85532c" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="210" cy="74" r="8" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <line x1="210" y1="74" x2="210" y2="69" stroke={INK} strokeWidth="1.8" />
      <line x1="210" y1="74" x2="215" y2="74" stroke={INK} strokeWidth="1.8" />
      {/* Pyramid / Spire */}
      <polygon points="236,148 262,92 288,148" fill="#fcd34d" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Iconic Open-Top Red Double-Decker Sightseeing Bus */}
      <g className="vv-box vv-anim-float">
        {/* Upper open-top passenger railing */}
        <rect x="74" y="88" width="96" height="16" rx="3" fill="#fecaca" stroke={INK} strokeWidth="2" />
        {[86, 106, 126, 146].map((px) => (
          <circle key={px} cx={px} cy="84" r="5" fill="#fbd3b4" stroke={INK} strokeWidth="1.6" />
        ))}
        {/* Main red double-decker body */}
        <rect x="68" y="102" width="118" height="48" rx="7" fill="#ef4444" stroke={INK} strokeWidth="2.4" />
        {[78, 102, 126].map((wx) => (
          <rect key={wx} x={wx} y="110" width="18" height="16" rx="2.5" fill="#bae6fd" stroke={INK} strokeWidth="1.7" />
        ))}
        <rect x="154" y="108" width="26" height="22" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
        <circle cx="94" cy="152" r="11" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        <circle cx="94" cy="152" r="4.5" fill="#e2e8f0" />
        <circle cx="158" cy="152" r="11" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        <circle cx="158" cy="152" r="4.5" fill="#e2e8f0" />
      </g>
    </VocabSvgCanvas>
  ),

  'suitcase': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={58} ry={8} />

      {/* Telescoping aluminum handle at top */}
      <line x1="134" y1="22" x2="134" y2="52" stroke="#64748b" strokeWidth="3.8" />
      <line x1="170" y1="22" x2="170" y2="52" stroke="#64748b" strokeWidth="3.8" />
      <rect x="126" y="16" width="52" height="10" rx="5" fill={INK} />

      {/* Hero Single Hardshell 4-Wheel Spinner Suitcase */}
      <rect x="98" y="48" width="108" height="114" rx="16" fill="#f97316" stroke={INK} strokeWidth="2.6" />
      {/* Specular shell highlight */}
      <path d="M 110 58 V 148" stroke="#fed7aa" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

      {/* Molded polycarbonate ribs */}
      {[126, 152, 178].map((rx) => (
        <line key={rx} x1={rx} y1="60" x2={rx} y2="150" stroke="#c2410c" strokeWidth="2.2" strokeLinecap="round" />
      ))}

      {/* Corner bumpers */}
      <path d="M 98 66 A 16 16 0 0 1 114 48" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 190 48 A 16 16 0 0 1 206 66" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />

      {/* Colorful travel stickers on shell */}
      <circle cx="136" cy="84" r="10" fill="#bae6fd" stroke={INK} strokeWidth="1.7" />
      <polygon points="130,88 136,78 142,88" fill="#285bcc" />
      <rect x="160" y="108" width="22" height="16" rx="3" transform="rotate(-12 171 116)" fill="#fef08a" stroke={INK} strokeWidth="1.7" />

      {/* Dangling leather luggage tag */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '170px 48px' }}>
        <line x1="170" y1="48" x2="188" y2="66" stroke={INK} strokeWidth="2" />
        <rect x="182" y="64" width="18" height="26" rx="4" fill="#285bcc" stroke={INK} strokeWidth="1.9" />
        <rect x="186" y="70" width="10" height="12" rx="1.5" fill="#ffffff" />
      </g>

      {/* 4 spinner wheels */}
      {[114, 190].map((wx) => (
        <g key={wx}>
          <rect x={wx - 5} y="162" width="10" height="6" rx="2" fill="#334155" />
          <circle cx={wx} cy="170" r="5.5" fill={INK} />
          <circle cx={wx} cy="170" r="2" fill="#cbd5e1" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'travel': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Multi-modal world travel montage around a central compass rose */}
      <circle cx="152" cy="96" r="68" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />
      {/* Dotted adventure route sweeping around globe */}
      <path d="M 52 134 Q 96 34 252 54" fill="none" stroke="#285bcc" strokeWidth="2.8" strokeDasharray="6 5" strokeLinecap="round" />

      {/* Central Compass Rose */}
      <circle cx="152" cy="98" r="34" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <polygon points="152,66 159,91 184,98 159,105 152,130 145,105 120,98 145,91" fill="#f59e0b" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="152,66 159,91 152,98 145,91" fill="#ef4444" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="152" cy="98" r="5" fill={INK} />

      {/* Airplane soaring top-right */}
      <g className="vv-box vv-anim-float">
        <path d="M 218 48 L 258 36 L 242 52 L 250 60 L 242 61 L 233 52 L 220 56 Z" fill="#285bcc" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* Sailboat bottom-left */}
      <g className="vv-box vv-anim-float-delay">
        <polygon points="68,142 68,116 86,142" fill="#ffffff" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
        <polygon points="56,144 90,144 84,154 62,154" fill="#0d9488" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      </g>

      {/* Red destination pin + suitcase bottom-right */}
      <rect x="218" y="124" width="34" height="26" rx="5" fill="#f97316" stroke={INK} strokeWidth="2.1" />
      <path d="M 229 124 V 117 H 241 V 124" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M 68 68 C 60 58 57 52 57 46 A 11 11 0 1 1 79 46 C 79 52 76 58 68 68 Z" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <circle cx="68" cy="46" r="4" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'vacation': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={248} cy={38} r={19} rayLen={8} />
      <SoftCloud x={144} y={32} scale={0.8} />

      {/* Turquoise tropical sea */}
      <rect x="0" y="108" width="304" height="44" fill="#06b6d4" />
      <path d="M 24 122 Q 62 116 100 122 T 176 122 T 252 122" fill="none" stroke="#cffafe" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />

      {/* Warm golden sand beach */}
      <path d="M 0 138 Q 148 124 304 142 L 304 192 L 0 192 Z" fill="#fde68a" stroke={INK} strokeWidth="2.2" />

      {/* Leaning coconut palm tree on left */}
      <path d="M 52 156 Q 48 104 78 66" fill="none" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M 78 66 Q 46 56 36 74 M 78 66 Q 58 40 82 38 M 78 66 Q 110 50 116 70 M 78 66 Q 102 78 96 92"
        fill="none"
        stroke="#16a34a"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="76" cy="72" r="4.5" fill="#78350f" />
      <circle cx="84" cy="74" r="4.5" fill="#78350f" />

      {/* Striped beach umbrella + wooden deck lounger */}
      <line x1="168" y1="84" x2="156" y2="158" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 122 90 A 48 30 0 0 1 214 90 Z" fill="#ef4444" stroke={INK} strokeWidth="2.3" />
      <path d="M 148 90 Q 168 62 188 90 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" />

      {/* Lounge chair */}
      <path d="M 118 134 L 146 156 H 196" fill="none" stroke="#b45309" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 122 136 L 148 154 H 192" fill="none" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
      <line x1="138" y1="154" x2="130" y2="168" stroke="#85532c" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="184" y1="154" x2="190" y2="168" stroke="#85532c" strokeWidth="2.8" strokeLinecap="round" />

      {/* Chilled coconut drink beside chair */}
      <circle cx="226" cy="158" r="11" fill="#78350f" stroke={INK} strokeWidth="2" />
      <line x1="228" y1="148" x2="236" y2="136" stroke="#ec4899" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'walking vacation': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={256} cy={34} r={15} rayLen={6} />
      <SoftCloud x={72} y={32} scale={0.85} />

      {/* Scenic mountain peaks & rolling green hiking hills */}
      <polygon points="154,126 208,58 264,126" fill="#93c5fd" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <polygon points="194,76 208,58 222,76" fill="#ffffff" />
      <path d="M 0 128 Q 96 102 198 122 T 304 114 L 304 192 L 0 192 Z" fill="#4ade80" stroke={INK} strokeWidth="2.2" />

      {/* Winding dirt hiking footpath leading to cozy stone trail inn */}
      <path d="M 42 192 Q 118 154 164 144 T 248 122" fill="none" stroke="#fde68a" strokeWidth="16" strokeLinecap="round" />
      <path d="M 42 192 Q 118 154 164 144 T 248 122" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="6 6" />

      {/* Wooden trail signpost */}
      <line x1="196" y1="102" x2="196" y2="142" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="184,106 214,106 220,112 214,118 184,118" fill="#f5ead6" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />

      {/* Active hiker with trekking backpack, sunhat & walking poles striding along trail */}
      <g className="vv-box vv-anim-bounce">
        {/* Hiking backpack + rolled mat */}
        <rect x="82" y="88" width="22" height="36" rx="7" fill="#f97316" stroke={INK} strokeWidth="2.2" />
        <circle cx="92" cy="84" r="6" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
        {/* Hiker head + hat */}
        <circle cx="114" cy="76" r="12" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <ellipse cx="114" cy="67" rx="18" ry="4.5" fill="#15803d" stroke={INK} strokeWidth="1.9" />
        {/* Torso + striding legs + hiking boots */}
        <path d="M 102 126 L 105 90 H 123 L 126 126 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
        <line x1="108" y1="126" x2="96" y2="156" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <line x1="120" y1="126" x2="134" y2="154" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <rect x="90" y="154" width="14" height="7" rx="3" fill="#78350f" stroke={INK} strokeWidth="1.8" />
        <rect x="130" y="152" width="14" height="7" rx="3" fill="#78350f" stroke={INK} strokeWidth="1.8" />
        {/* Trekking pole */}
        <line x1="124" y1="102" x2="146" y2="112" stroke="#285bcc" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="146" y1="98" x2="152" y2="158" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
