import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 13: Moving and renting (50 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   ========================================================================== */

const INK = '#1e2f47'

function Shrub({ cx, cy, r = 11, fill = '#22c55e', dark = '#15803d' }) {
  return (
    <g>
      <circle cx={cx - r * 0.65} cy={cy + 2} r={r * 0.75} fill={dark} stroke={INK} strokeWidth="2" />
      <circle cx={cx + r * 0.65} cy={cy + 2} r={r * 0.75} fill={dark} stroke={INK} strokeWidth="2" />
      <circle cx={cx} cy={cy - r * 0.2} r={r} fill={fill} stroke={INK} strokeWidth="2" />
      <path
        d={`M ${cx - r * 0.45} ${cy - r * 0.55} A ${r * 0.6} ${r * 0.6} 0 0 1 ${cx + r * 0.35} ${cy - r * 0.7}`}
        stroke="#bbf7d0"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </g>
  )
}

function WindowPane({ x, y, w = 24, h = 26, lit = false, sill = true }) {
  const glass = lit ? '#fde047' : '#dbeafe'
  const glint = lit ? '#fef9c3' : '#ffffff'
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill={glass} stroke={INK} strokeWidth="2" />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={INK} strokeWidth="1.6" />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={INK} strokeWidth="1.6" />
      <line
        x1={x + 4}
        y1={y + h - 5}
        x2={x + w * 0.42}
        y2={y + 4}
        stroke={glint}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />
      {sill && (
        <rect x={x - 2} y={y + h - 1} width={w + 4} height="4" rx="1.5" fill="#f8fafc" stroke={INK} strokeWidth="1.6" />
      )}
    </g>
  )
}

function PersonBust({ cx, cy, scale = 1, shirt = '#285bcc', hair = '#1e2f47', skin = '#fbd3b4', tie = false }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <path
        d="M -20 26 C -20 10 -12 4 0 4 C 12 4 20 10 20 26 Z"
        fill={shirt}
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {tie && (
        <g>
          <polygon points="-6,5 0,11 6,5" fill="#ffffff" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="0,11 -3,23 0,26 3,23" fill="#ef4444" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        </g>
      )}
      <circle cx="0" cy="-9" r="11" fill={skin} stroke={INK} strokeWidth="2.2" />
      <path
        d="M -11 -10 C -11 -21 11 -21 11 -10 C 8 -14 -4 -15 -11 -10 Z"
        fill={hair}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="-3.8" cy="-8" r="1.4" fill={INK} />
      <circle cx="3.8" cy="-8" r="1.4" fill={INK} />
      <path d="M -3.2 -3.2 Q 0 -0.5 3.2 -3.2" stroke={INK} strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </g>
  )
}

function CardboardBox({ x, y, w = 42, h = 32, open = false, fragile = false, tapeColor = '#fde68a' }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="#d99b66" stroke={INK} strokeWidth="2.2" />
      <rect x={x + w * 0.62} y={y} width={w * 0.38} height={h} rx="2" fill="#b87a44" opacity="0.35" />
      <rect x={x} y={y} width={w} height={h} rx="3" fill="none" stroke={INK} strokeWidth="2.2" />
      {open ? (
        <g>
          <polygon
            points={`${x},${y} ${x - 9},${y - 9} ${x + w * 0.48},${y - 9} ${x + w * 0.5},${y}`}
            fill="#e6af7e"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points={`${x + w},${y} ${x + w + 9},${y - 9} ${x + w * 0.52},${y - 9} ${x + w * 0.5},${y}`}
            fill="#c98a55"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      ) : (
        <g>
          <rect
            x={x + w * 0.42}
            y={y}
            width={w * 0.16}
            height={h * 0.42}
            rx="1.5"
            fill={tapeColor}
            stroke={INK}
            strokeWidth="1.6"
          />
          <line x1={x} y1={y + 6} x2={x + w} y2={y + 6} stroke={INK} strokeWidth="1.5" opacity="0.45" />
        </g>
      )}
      <rect x={x + 6} y={y + 11} width="9" height="4" rx="2" fill="#784721" />
      {fragile && (
        <g>
          <path
            d={`M ${x + w - 15} ${y + h - 16} L ${x + w - 7} ${y + h - 16} L ${x + w - 9} ${y + h - 10} L ${x + w - 13} ${y + h - 10} Z`}
            fill="#ef4444"
          />
          <line x1={x + w - 11} y1={y + h - 10} x2={x + w - 11} y2={y + h - 6} stroke="#ef4444" strokeWidth="1.6" />
          <line x1={x + w - 14} y1={y + h - 6} x2={x + w - 8} y2={y + h - 6} stroke="#ef4444" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}
    </g>
  )
}

function GoldCoin({ cx, cy, r = 12 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#fbbf24" stroke={INK} strokeWidth="2.1" />
      <circle cx={cx} cy={cy} r={r - 3.2} fill="none" stroke="#d97706" strokeWidth="1.4" />
      <text
        x={cx}
        y={cy + r * 0.36}
        textAnchor="middle"
        fill={INK}
        fontSize={r * 1.05}
        fontWeight="800"
      >
        $
      </text>
    </g>
  )
}

function CheckBadge({ cx, cy, r = 13, fill = '#16a34a' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke="#ffffff" strokeWidth="2.6" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth="2" />
      <path
        d={`M ${cx - r * 0.42} ${cy + 0.5} L ${cx - r * 0.1} ${cy + r * 0.36} L ${cx + r * 0.46} ${cy - r * 0.32}`}
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Housing types and features (17 terms)
     ======================================================================== */

  accommodation: () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />
      {/* Protective welcoming shelter arch + house roof */}
      <path
        d="M 56 84 L 152 24 L 248 84 L 234 84 L 234 158 C 234 163 230 166 225 166 L 79 166 C 74 166 70 163 70 158 L 70 84 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M 46 86 L 152 20 L 258 86 L 246 95 L 152 36 L 58 95 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Warm bedside lamp glow */}
      <circle cx="198" cy="96" r="24" fill="#fef08a" opacity="0.55" className="vv-box vv-anim-rays" />
      <line x1="198" y1="102" x2="198" y2="122" stroke={INK} strokeWidth="2.4" />
      <polygon points="187,102 209,102 204,88 192,88" fill="#fbbf24" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="188" y="122" width="20" height="28" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2" />

      {/* Cozy bed inside shelter */}
      <rect x="88" y="102" width="10" height="48" rx="3" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      <rect x="98" y="114" width="30" height="14" rx="6" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <rect x="94" y="124" width="84" height="18" rx="5" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
      <path d="M 124 124 L 176 124 C 179 124 180 127 180 130 L 180 142 L 124 142 Z" fill="#60a5fa" stroke={INK} strokeWidth="2" />
      <rect x="88" y="140" width="94" height="10" rx="2.5" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <line x1="176" y1="150" x2="176" y2="156" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="94" y1="150" x2="94" y2="156" stroke={INK} strokeWidth="3" strokeLinecap="round" />

      {/* Travel suitcase placed comfortably inside */}
      <rect x="208" y="124" width="18" height="26" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <path d="M 213 124 L 213 118 L 221 118 L 221 124" stroke={INK} strokeWidth="2" fill="none" />
      <StarFourPoint cx={152} cy={62} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'apartments / flats (UK)': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={173} rx={98} ry={8} />
      <rect x="26" y="166" width="252" height="10" rx="5" fill="#cbd5e1" />
      {/* Tall modern multi-unit flat block */}
      <rect x="86" y="20" width="132" height="148" rx="6" fill="#f8fafc" stroke={INK} strokeWidth="2.5" />
      <rect x="194" y="20" width="24" height="148" rx="4" fill="#e2e8f0" />
      <rect x="86" y="20" width="132" height="148" rx="6" fill="none" stroke={INK} strokeWidth="2.5" />
      <rect x="80" y="14" width="144" height="10" rx="4" fill="#334155" stroke={INK} strokeWidth="2.2" />

      {/* 3 residential stories x 3 units with balconies */}
      {[32, 70, 108].map((ry, row) =>
        [98, 140, 182].map((cx, col) => {
          const highlight = row === 1 && col === 1
          return (
            <g key={`${row}-${col}`}>
              <WindowPane x={cx} y={ry} w={24} h={24} lit={highlight || (row === 0 && col === 2)} sill={false} />
              {/* Individual flat balcony railing */}
              <rect
                x={cx - 3}
                y={ry + 18}
                width="30"
                height="9"
                rx="2"
                fill={highlight ? '#fbbf24' : '#94a3b8'}
                stroke={INK}
                strokeWidth="1.8"
              />
              <line x1={cx + 5} y1={ry + 18} x2={cx + 5} y2={ry + 27} stroke={INK} strokeWidth="1.4" />
              <line x1={cx + 12} y1={ry + 18} x2={cx + 12} y2={ry + 27} stroke={INK} strokeWidth="1.4" />
              <line x1={cx + 19} y1={ry + 18} x2={cx + 19} y2={ry + 27} stroke={INK} strokeWidth="1.4" />
            </g>
          )
        }),
      )}

      {/* Ground lobby double doors */}
      <rect x="132" y="142" width="40" height="26" rx="3" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <line x1="152" y1="142" x2="152" y2="168" stroke={INK} strokeWidth="2" />
      <rect x="126" y="137" width="52" height="6" rx="2" fill="#1e40af" stroke={INK} strokeWidth="1.8" />
      <Shrub cx={68} cy={156} r={13} />
      <Shrub cx={236} cy={156} r={13} />
    </VocabSvgCanvas>
  ),

  bungalow: () => (
    <VocabSvgCanvas bg="#eff8ff">
      <GroundShadow cx={152} cy={164} rx={120} ry={9} />
      {/* Classic low-slung single-story bungalow */}
      <rect x="52" y="96" width="200" height="64" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
      {/* Wide gently pitched bungalow roof with deep eaves */}
      <polygon
        points="32,98 82,54 222,54 272,98"
        fill="#c2410c"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Front dormer gable */}
      <polygon points="122,78 152,58 182,78" fill="#ea580c" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="144" y="66" width="16" height="10" rx="2" fill="#fde047" stroke={INK} strokeWidth="1.8" />

      {/* Front porch roof & tapered craftsman columns */}
      <rect x="44" y="96" width="216" height="7" rx="3" fill="#f8fafc" stroke={INK} strokeWidth="2" />
      {[72, 232].map((px) => (
        <g key={px}>
          <polygon points={`${px - 5},103 ${px + 5},103 ${px + 7},138 ${px - 7},138`} fill="#ffffff" stroke={INK} strokeWidth="2" />
          <rect x={px - 10} y="138" width="20" height="22" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="2" />
        </g>
      ))}

      {/* Single-floor windows & center front door */}
      <WindowPane x={94} y={110} w={30} h={26} lit={true} />
      <WindowPane x={180} y={110} w={30} h={26} lit={true} />
      <rect x="139" y="108" width="26" height="44" rx="3" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <rect x="145" y="114" width="14" height="12" rx="2" fill="#dbeafe" stroke={INK} strokeWidth="1.6" />
      <circle cx="160" cy="132" r="2" fill="#fbbf24" />
      {/* Wide porch steps */}
      <rect x="128" y="152" width="48" height="8" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <Shrub cx={42} cy={150} r={11} />
      <Shrub cx={262} cy={150} r={11} />
    </VocabSvgCanvas>
  ),

  cottage: () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Rolling green countryside hills */}
      <path d="M 0 144 Q 82 114 168 134 T 304 128 L 304 192 L 0 192 Z" fill="#86efac" />
      <path d="M 0 156 Q 108 136 212 150 T 304 148 L 304 192 L 0 192 Z" fill="#4ade80" />
      <GroundShadow cx={152} cy={164} rx={86} ry={8} />

      {/* Stone chimney with animated gentle smoke puffs */}
      <circle cx="204" cy="30" r="6" fill="#cbd5e1" className="vv-box vv-anim-steam" />
      <circle cx="212" cy="22" r="8" fill="#e2e8f0" className="vv-box vv-anim-steam-2" />
      <rect x="194" y="40" width="18" height="36" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />

      {/* Cozy storybook cottage walls */}
      <rect x="92" y="92" width="120" height="68" rx="4" fill="#fffbeb" stroke={INK} strokeWidth="2.4" />
      {/* Cobblestone accents */}
      <rect x="98" y="140" width="14" height="8" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="1.5" />
      <rect x="190" y="144" width="16" height="8" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="1.5" />

      {/* Thick golden thatched roof with curved eaves */}
      <path
        d="M 74 98 C 82 62 122 42 152 38 C 182 42 222 62 230 98 C 204 102 180 94 152 94 C 124 94 100 102 74 98 Z"
        fill="#eab308"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 102 78 Q 152 70 202 78" stroke="#a16207" strokeWidth="1.8" strokeDasharray="6 6" fill="none" />

      {/* Arched wooden cottage door & flower-box window */}
      <path
        d="M 114 160 L 114 122 A 14 14 0 0 1 142 122 L 142 160 Z"
        fill="#92400e"
        stroke={INK}
        strokeWidth="2.2"
      />
      <circle cx="136" cy="138" r="2.2" fill="#fbbf24" />
      <WindowPane x={162} y={108} w={30} h={26} lit={true} />
      {/* Blooming flower box */}
      <rect x="159" y="134" width="36" height="8" rx="2" fill="#b45309" stroke={INK} strokeWidth="1.8" />
      <circle cx="167" cy="132" r="4" fill="#f43f5e" />
      <circle cx="177" cy="131" r="4" fill="#fbbf24" />
      <circle cx="187" cy="132" r="4" fill="#ec4899" />

      {/* White country picket fence on left */}
      {[42, 56, 70].map((fx) => (
        <polygon key={fx} points={`${fx},160 ${fx},138 ${fx + 4},132 ${fx + 8},138 ${fx + 8},160`} fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      ))}
      <line x1="38" y1="146" x2="84" y2="146" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'detached houses': () => (
    <VocabSvgCanvas bg="#f0f7ff">
      <rect x="0" y="156" width="304" height="36" fill="#bbf7d0" />
      <line x1="0" y1="156" x2="304" y2="156" stroke={INK} strokeWidth="2.2" />

      {/* Left standalone house */}
      <g>
        <rect x="34" y="88" width="76" height="68" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <polygon points="26,90 72,48 118,90" fill="#ef4444" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <WindowPane x={44} y={98} w={20} h={22} lit={true} />
        <WindowPane x={78} y={98} w={20} h={22} lit={false} />
        <rect x="63" y="128" width="18" height="28" rx="2" fill="#285bcc" stroke={INK} strokeWidth="2" />
        <Shrub cx={22} cy={148} r={9} />
      </g>

      {/* Right standalone house */}
      <g>
        <rect x="194" y="88" width="76" height="68" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
        <polygon points="186,90 232,48 278,90" fill="#285bcc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <WindowPane x={204} y={98} w={20} h={22} lit={false} />
        <WindowPane x={238} y={98} w={20} h={22} lit={true} />
        <rect x="223" y="128" width="18" height="28" rx="2" fill="#b45309" stroke={INK} strokeWidth="2" />
        <Shrub cx={282} cy={148} r={9} />
      </g>

      {/* Highlighted open separation gap between the two standalone houses */}
      <rect x="118" y="54" width="68" height="96" rx="8" fill="#38bdf8" opacity="0.14" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="5 4" />
      <DirectionArrow x1={152} y1={104} x2={122} y2={104} color="#0284c7" width={2.8} head={7} />
      <DirectionArrow x1={152} y1={104} x2={182} y2={104} color="#0284c7" width={2.8} head={7} />
      {/* Tree growing freely in the wide gap */}
      <rect x="149" y="134" width="6" height="22" fill="#78350f" stroke={INK} strokeWidth="1.8" />
      <circle cx="152" cy="126" r="13" fill="#22c55e" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  duplex: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />
      {/* Single 2-unit stacked duplex structure */}
      <polygon points="64,56 152,18 240,56" fill="#334155" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Upper Unit 2 (amber-cream) */}
      <rect x="76" y="56" width="136" height="52" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
      <WindowPane x={90} y={66} w={26} h={24} lit={true} />
      <WindowPane x={128} y={66} w={26} h={24} lit={true} />
      <rect x="172" y="64" width="22" height="44" rx="2" fill="#f97316" stroke={INK} strokeWidth="2.2" />
      <circle cx="204" cy="42" r="11" fill="#f97316" stroke={INK} strokeWidth="2" />
      <text x="204" y="46" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">2</text>

      {/* Bold horizontal unit divider */}
      <rect x="72" y="105" width="166" height="6" rx="3" fill="#285bcc" stroke={INK} strokeWidth="2" />

      {/* Lower Unit 1 (sky-white) */}
      <rect x="76" y="111" width="136" height="53" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <WindowPane x={90} y={122} w={26} h={24} lit={false} />
      <WindowPane x={128} y={122} w={26} h={24} lit={true} />
      <rect x="172" y="120" width="22" height="44" rx="2" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <circle cx="56" cy="136" r="11" fill="#285bcc" stroke={INK} strokeWidth="2" />
      <text x="56" y="140" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">1</text>

      {/* External staircase up to Unit 2 */}
      <line x1="212" y1="108" x2="254" y2="164" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="212" y1="92" x2="254" y2="148" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((s) => (
        <line
          key={s}
          x1={216 + s * 8}
          y1={115 + s * 11}
          x2={225 + s * 8}
          y2={115 + s * 11}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ))}
    </VocabSvgCanvas>
  ),

  furnished: () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* 3D Perspective Room Shell */}
      <polygon points="36,20 268,20 236,126 68,126" fill="#fef9c3" stroke={INK} strokeWidth="2.2" />
      <polygon points="36,20 68,126 68,174 20,174 20,20" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
      <polygon points="268,20 236,126 236,174 284,174 284,20" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
      <polygon points="68,126 236,126 284,174 20,174" fill="#e7c697" stroke={INK} strokeWidth="2.2" />

      {/* Woven living-room rug */}
      <polygon points="88,142 216,142 234,166 70,166" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" strokeLinejoin="round" />

      {/* Wall picture & sunny window */}
      <WindowPane x={86} y={40} w={38} h={40} lit={true} />
      <rect x="156" y="42" width="44" height="32" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <polygon points="162,68 174,54 184,64 190,58 196,68" fill="#4ade80" />
      <circle cx="188" cy="50" r="4" fill="#fbbf24" />

      {/* Floor lamp with warm glow */}
      <circle cx="218" cy="76" r="18" fill="#fde047" opacity="0.5" className="vv-box vv-anim-rays" />
      <line x1="218" y1="84" x2="218" y2="134" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="218" cy="134" rx="9" ry="3" fill="#475569" stroke={INK} strokeWidth="1.8" />
      <polygon points="207,84 229,84 224,68 212,68" fill="#f59e0b" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Plush blue sofa + cushions */}
      <rect x="98" y="96" width="96" height="26" rx="7" fill="#285bcc" stroke={INK} strokeWidth="2.3" />
      <rect x="90" y="108" width="112" height="22" rx="6" fill="#3b82f6" stroke={INK} strokeWidth="2.3" />
      <rect x="90" y="104" width="14" height="26" rx="5" fill="#1d4ed8" stroke={INK} strokeWidth="2.2" />
      <rect x="188" y="104" width="14" height="26" rx="5" fill="#1d4ed8" stroke={INK} strokeWidth="2.2" />
      <rect x="108" y="100" width="16" height="14" rx="4" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />

      {/* Coffee table + potted plant */}
      <rect x="122" y="136" width="52" height="8" rx="3" fill="#92400e" stroke={INK} strokeWidth="2" />
      <line x1="128" y1="144" x2="128" y2="156" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="168" y1="144" x2="168" y2="156" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="143,136 153,136 151,126 145,126" fill="#ea580c" stroke={INK} strokeWidth="1.6" />
      <circle cx="148" cy="122" r="6" fill="#16a34a" stroke={INK} strokeWidth="1.6" />

      <CheckBadge cx={256} cy={42} r={14} />
    </VocabSvgCanvas>
  ),

  local: (uid) => (
    <VocabSvgCanvas bg="#e2e8f0">
      <defs>
        <clipPath id={`${uid}-map`}>
          <rect x="20" y="16" width="264" height="160" rx="16" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-map)`}>
        <rect x="20" y="16" width="264" height="160" fill="#ecfdf5" />
        {/* Neighborhood streets */}
        <rect x="20" y="84" width="264" height="22" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="140" y="16" width="24" height="160" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <path d="M 40 16 L 116 176" stroke="#ffffff" strokeWidth="14" />

        {/* Pulsing local walking-radius highlight */}
        <circle cx="152" cy="96" r="56" fill="#3b82f6" opacity="0.14" className="vv-box vv-anim-pulse-ring" />
        <circle cx="152" cy="96" r="58" fill="#2563eb" opacity="0.1" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="6 4" />

        {/* Nearby local corner shop & park inside radius */}
        <rect x="98" y="48" width="28" height="22" rx="3" fill="#fef3c7" stroke={INK} strokeWidth="2" />
        <path d="M 95 48 L 129 48 L 126 40 L 98 40 Z" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
        <Shrub cx={202} cy={130} r={12} />
        <rect x="184" y="46" width="28" height="22" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="2" />

        {/* Central Home + Local Pin */}
        <rect x="137" y="88" width="30" height="24" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <polygon points="132,90 152,72 172,90" fill="#285bcc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="148" y="98" width="8" height="14" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />

        <g className="vv-box vv-anim-bounce">
          <path
            d="M 152 68 C 142 54 138 46 138 39 A 14 14 0 1 1 166 39 C 166 46 162 54 152 68 Z"
            fill="#ef4444"
            stroke={INK}
            strokeWidth="2.2"
          />
          <circle cx="152" cy="39" r="5" fill="#ffffff" />
        </g>
      </g>
      <rect x="20" y="16" width="264" height="160" rx="16" fill="none" stroke={INK} strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'open-plan': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Top-down architectural room shell with ZERO interior partition walls */}
      <rect x="32" y="22" width="240" height="144" rx="10" fill="#fffbeb" stroke={INK} strokeWidth="4" />
      <rect x="86" y="19" width="52" height="6" rx="2" fill="#93c5fd" stroke={INK} strokeWidth="1.6" />
      <rect x="172" y="19" width="52" height="6" rx="2" fill="#93c5fd" stroke={INK} strokeWidth="1.6" />

      {/* Left zone: Kitchen counter + island */}
      <rect x="40" y="30" width="22" height="84" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <circle cx="51" cy="50" r="5" fill="#475569" />
      <circle cx="51" cy="64" r="5" fill="#475569" />
      <rect x="44" y="84" width="14" height="18" rx="2" fill="#eff6ff" stroke={INK} strokeWidth="1.6" />
      <rect x="78" y="46" width="22" height="56" rx="4" fill="#f8fafc" stroke={INK} strokeWidth="2" />

      {/* Center zone: Dining table + 4 chairs */}
      <circle cx="148" cy="74" r="20" fill="#d99b66" stroke={INK} strokeWidth="2.2" />
      {[[148, 48], [148, 100], [122, 74], [174, 74]].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="5.5" fill="#64748b" stroke={INK} strokeWidth="1.6" />
      ))}

      {/* Right zone: Living room L-sofa + rug */}
      <rect x="196" y="44" width="62" height="72" rx="8" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.8" />
      <path
        d="M 216 48 L 256 48 L 256 108 L 238 108 L 238 66 L 216 66 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="210" y="78" width="18" height="22" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="1.8" />

      {/* Uninterrupted open-space flow arrow across all 3 zones */}
      <g className="vv-box vv-anim-wave">
        <DirectionArrow x1={194} y1={138} x2={72} y2={138} color="#16a34a" width={3.2} head={8} />
        <DirectionArrow x1={110} y1={138} x2={232} y2={138} color="#16a34a" width={3.2} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  'parking space': () => (
    <VocabSvgCanvas bg="#334155">
      {/* Asphalt lot with bold white bay lines */}
      <rect x="24" y="20" width="256" height="152" rx="12" fill="#475569" stroke={INK} strokeWidth="2.4" />
      <line x1="24" y1="40" x2="280" y2="40" stroke="#94a3b8" strokeWidth="2" strokeDasharray="8 6" />

      {/* Highlighted target parking bay */}
      <rect x="94" y="40" width="116" height="122" fill="#38bdf8" opacity="0.14" />
      <path d="M 94 162 L 94 40 L 210 40 L 210 162" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Wheel curb bumper */}
      <rect x="114" y="50" width="76" height="8" rx="4" fill="#fbbf24" stroke={INK} strokeWidth="2" />

      {/* Geometric 'P' sign painted on ground (drawn with path, zero <text>) */}
      <path
        d="M 144 152 L 144 130 L 156 130 A 6.5 6.5 0 0 1 156 143 L 144 143"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.85"
      />

      {/* Sleek top-down compact car parked neatly inside the bay */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="118" y="64" width="68" height="58" rx="16" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
        <rect x="126" y="76" width="52" height="16" rx="5" fill="#bae6fd" stroke={INK} strokeWidth="2" />
        <rect x="128" y="106" width="48" height="10" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
        <rect x="126" y="65" width="12" height="4" rx="2" fill="#fef08a" />
        <rect x="166" y="65" width="12" height="4" rx="2" fill="#fef08a" />
      </g>
    </VocabSvgCanvas>
  ),

  property: () => (
    <VocabSvgCanvas bg="#f0f7ff">
      <GroundShadow cx={152} cy={166} rx={116} ry={10} />
      {/* Isometric owned land parcel */}
      <polygon
        points="152,44 268,104 152,162 36,104"
        fill="#86efac"
        stroke="#15803d"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon points="152,162 268,104 268,114 152,172 36,114 36,104" fill="#166534" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Highlighted legal property boundary line + 4 survey corner stakes */}
      <polygon
        points="152,52 252,104 152,154 52,104"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="2.8"
        strokeDasharray="6 4"
      />
      {[[152, 52], [252, 104], [152, 154], [52, 104]].map(([px, py], i) => (
        <g key={i}>
          <rect x={px - 3} y={py - 12} width="6" height="14" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
          <circle cx={px} cy={py - 12} r="3.5" fill="#ef4444" stroke={INK} strokeWidth="1.5" />
        </g>
      ))}

      {/* House & yard tree inside property bounds */}
      <rect x="122" y="76" width="54" height="40" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <polygon points="116,78 149,50 182,78" fill="#285bcc" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="143" y="96" width="12" height="20" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <WindowPane x={127} y={84} w={12} h={12} lit={true} sill={false} />
      <WindowPane x={159} y={84} w={12} h={12} lit={true} sill={false} />
      <Shrub cx={196} cy={104} r={11} />
    </VocabSvgCanvas>
  ),

  'ranch house': () => (
    <VocabSvgCanvas bg="#fef9c3">
      {/* Wide western horizon */}
      <rect x="0" y="142" width="304" height="50" fill="#bbf7d0" />
      <line x1="0" y1="142" x2="304" y2="142" stroke={INK} strokeWidth="2" />
      <GroundShadow cx={152} cy={154} rx={126} ry={7} />

      {/* Extra-wide sprawling single-story ranch house + attached garage */}
      <rect x="28" y="96" width="166" height="48" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      {/* Brick lower wainscot */}
      <rect x="28" y="124" width="166" height="20" fill="#dc2626" opacity="0.82" stroke={INK} strokeWidth="2" />
      <rect x="194" y="100" width="82" height="44" fill="#f1f5f9" stroke={INK} strokeWidth="2.3" />
      {/* Wide garage door */}
      <rect x="206" y="110" width="58" height="34" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <line x1="206" y1="121" x2="264" y2="121" stroke={INK} strokeWidth="1.5" />
      <line x1="206" y1="132" x2="264" y2="132" stroke={INK} strokeWidth="1.5" />

      {/* Low-pitched sprawling ranch roof */}
      <polygon points="18,98 54,74 252,74 286,100" fill="#78350f" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="114" y="62" width="16" height="18" fill="#b91c1c" stroke={INK} strokeWidth="2" />

      {/* Large picture window + ranch entry */}
      <WindowPane x={44} y={104} w={46} h={22} lit={true} />
      <rect x="112" y="104" width="20" height="40" fill="#285bcc" stroke={INK} strokeWidth="2" />
      <WindowPane x={148} y={104} w={30} h={20} lit={false} />

      {/* Wooden split-rail ranch fence in foreground */}
      <line x1="20" y1="160" x2="130" y2="160" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="20" y1="170" x2="130" y2="170" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
      {[32, 76, 120].map((fx) => (
        <rect key={fx} x={fx} y="153" width="6" height="24" rx="1.5" fill="#78350f" stroke={INK} strokeWidth="1.6" />
      ))}
    </VocabSvgCanvas>
  ),

  'residential area': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SunWithRays cx={256} cy={40} r={16} rayLen={6} />
      {/* Quiet suburban green ground + curving street */}
      <rect x="0" y="118" width="304" height="74" fill="#86efac" />
      <path d="M 118 118 Q 148 148 92 192 L 208 192 Q 186 148 166 118 Z" fill="#64748b" stroke={INK} strokeWidth="2.2" />
      <path d="M 142 122 Q 164 152 150 190" stroke="#fef08a" strokeWidth="2.2" strokeDasharray="6 6" fill="none" />

      {/* Neighborhood of peaceful varied family houses */}
      {[
        { x: 20, y: 82, w: 52, roof: '#ef4444', wall: '#ffffff' },
        { x: 82, y: 74, w: 48, roof: '#285bcc', wall: '#fef3c7' },
        { x: 176, y: 76, w: 50, roof: '#0d9488', wall: '#ffffff' },
        { x: 236, y: 84, w: 48, roof: '#7c3aed', wall: '#f8fafc' },
      ].map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={h.y} width={h.w} height="40" rx="2" fill={h.wall} stroke={INK} strokeWidth="2.1" />
          <polygon
            points={`${h.x - 5},${h.y + 2} ${h.x + h.w / 2},${h.y - 22} ${h.x + h.w + 5},${h.y + 2}`}
            fill={h.roof}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <rect x={h.x + h.w / 2 - 5} y={h.y + 22} width="10" height="18" fill="#b45309" stroke={INK} strokeWidth="1.6" />
          <rect x={h.x + 7} y={h.y + 9} width="11" height="11" rx="1.5" fill="#dbeafe" stroke={INK} strokeWidth="1.5" />
          <rect x={h.x + h.w - 18} y={h.y + 9} width="11" height="11" rx="1.5" fill="#fde047" stroke={INK} strokeWidth="1.5" />
        </g>
      ))}
      <Shrub cx={76} cy={126} r={10} />
      <Shrub cx={230} cy={128} r={11} />
    </VocabSvgCanvas>
  ),

  'row houses / terraced houses (UK)': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <rect x="0" y="164" width="304" height="28" fill="#cbd5e1" />
      <line x1="0" y1="164" x2="304" y2="164" stroke={INK} strokeWidth="2.2" />

      {/* 5 continuous wall-to-wall terraced houses */}
      {[
        { x: 22, wall: '#fde68a', door: '#ef4444' },
        { x: 74, wall: '#fed7aa', door: '#285bcc' },
        { x: 126, wall: '#fecaca', door: '#16a34a' },
        { x: 178, wall: '#dbeafe', door: '#f59e0b' },
        { x: 230, wall: '#ede9fe', door: '#ec4899' },
      ].map((t, i) => (
        <g key={i}>
          <rect x={t.x + 34} y="30" width="10" height="20" fill="#9a3412" stroke={INK} strokeWidth="1.8" />
          <polygon
            points={`${t.x},62 ${t.x + 26},38 ${t.x + 52},62`}
            fill="#475569"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x={t.x} y="62" width="52" height="102" fill={t.wall} stroke={INK} strokeWidth="2.2" />
          <WindowPane x={t.x + 8} y={72} w={15} h={20} lit={i % 2 === 0} />
          <WindowPane x={t.x + 29} y={72} w={15} h={20} lit={i % 2 === 1} />
          <WindowPane x={t.x + 8} y={108} w={15} h={22} lit={i === 2} />
          <rect x={t.x + 29} y="122" width="15" height="34" rx="2" fill={t.door} stroke={INK} strokeWidth="2" />
          <rect x={t.x + 26} y="156" width="21" height="8" fill="#f8fafc" stroke={INK} strokeWidth="1.8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'semi-detached houses': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="158" width="304" height="34" fill="#bbf7d0" />
      <line x1="0" y1="158" x2="304" y2="158" stroke={INK} strokeWidth="2.2" />

      {/* Mirrored twin houses joined by ONE central party wall at x = 152 */}
      <polygon points="56,74 104,38 200,38 248,74" fill="#b91c1c" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="74" y="28" width="12" height="20" fill="#7f1d1d" stroke={INK} strokeWidth="2" />
      <rect x="218" y="28" width="12" height="20" fill="#7f1d1d" stroke={INK} strokeWidth="2" />

      {/* Left half */}
      <rect x="66" y="74" width="86" height="84" fill="#fef3c7" stroke={INK} strokeWidth="2.3" />
      <WindowPane x={80} y={84} w={24} h={22} lit={true} />
      <WindowPane x={116} y={84} w={22} h={22} lit={false} />
      <WindowPane x={80} y={120} w={26} h={24} lit={true} />
      <rect x="122" y="124" width="18" height="34" rx="2" fill="#285bcc" stroke={INK} strokeWidth="2" />

      {/* Right mirrored half */}
      <rect x="152" y="74" width="86" height="84" fill="#ffedd5" stroke={INK} strokeWidth="2.3" />
      <WindowPane x={166} y={84} w={22} h={22} lit={false} />
      <WindowPane x={200} y={84} w={24} h={22} lit={true} />
      <WindowPane x={198} y={120} w={26} h={24} lit={false} />
      <rect x="164" y="124" width="18" height="34" rx="2" fill="#0d9488" stroke={INK} strokeWidth="2" />

      {/* Highlighted shared central party wall */}
      <line x1="152" y1="30" x2="152" y2="164" stroke="#ef4444" strokeWidth="3.6" strokeDasharray="6 4" />
      <circle cx="152" cy="24" r="6" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />

      {/* Open outer side gardens */}
      <Shrub cx={38} cy={148} r={13} />
      <Shrub cx={266} cy={148} r={13} />
    </VocabSvgCanvas>
  ),

  storage: () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      {/* Self-storage facility bay frame */}
      <rect x="52" y="24" width="200" height="142" rx="8" fill="#cbd5e1" stroke={INK} strokeWidth="2.5" />
      <rect x="68" y="42" width="168" height="124" fill="#1e293b" stroke={INK} strokeWidth="2.2" />

      {/* Interior metal shelving racks + organized bins & boxes */}
      <line x1="80" y1="80" x2="80" y2="164" stroke="#94a3b8" strokeWidth="3" />
      <line x1="224" y1="80" x2="224" y2="164" stroke="#94a3b8" strokeWidth="3" />
      <line x1="78" y1="122" x2="226" y2="122" stroke="#94a3b8" strokeWidth="3" />

      <CardboardBox x={88} y={92} w={36} h={28} />
      <rect x="132" y="96" width="38" height="24" rx="4" fill="#38bdf8" stroke={INK} strokeWidth="2" />
      <rect x="130" y="93" width="42" height="6" rx="2" fill="#0284c7" stroke={INK} strokeWidth="1.8" />
      <CardboardBox x={178} y={94} w={36} h={26} fragile={true} />

      <rect x="88" y="136" width="42" height="28" rx="4" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <CardboardBox x={138} y={132} w={44} h={32} />
      <circle cx="204" cy="148" r="14" fill="#f97316" stroke={INK} strokeWidth="2" />

      {/* Corrugated blue roll-up door raised halfway */}
      <rect x="68" y="42" width="168" height="38" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      {[50, 58, 66, 74].map((ly) => (
        <line key={ly} x1="70" y1={ly} x2="234" y2={ly} stroke="#93c5fd" strokeWidth="1.6" />
      ))}
      <rect x="142" y="75" width="20" height="6" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />

      {/* Brass security padlock emblem */}
      <g transform="translate(248 134)">
        <path d="M -7 -2 L -7 -9 A 7 7 0 0 1 7 -9 L 7 -2" stroke={INK} strokeWidth="3" fill="none" />
        <rect x="-12" y="-2" width="24" height="20" rx="4" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
        <circle cx="0" cy="7" r="2.5" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  unfurnished: () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Identical 3D Perspective Room Shell, completely bare & empty */}
      <polygon points="36,20 268,20 236,126 68,126" fill="#f1f5f9" stroke={INK} strokeWidth="2.2" />
      <polygon points="36,20 68,126 68,174 20,174 20,20" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <polygon points="268,20 236,126 236,174 284,174 284,20" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <polygon points="68,126 236,126 284,174 20,174" fill="#d6b892" stroke={INK} strokeWidth="2.2" />

      {/* Bare plank lines on empty floor */}
      {[96, 134, 170, 208].map((fx, idx) => (
        <line key={idx} x1={fx} y1="126" x2={fx + (idx - 1.5) * 18} y2="174" stroke="#b08d63" strokeWidth="1.5" />
      ))}

      {/* Bare uncurtained window + single hanging bare bulb */}
      <WindowPane x={132} y={44} w={40} h={42} lit={false} />
      <line x1="152" y1="20" x2="152" y2="32" stroke={INK} strokeWidth="2" />
      <circle cx="152" cy="36" r="4.5" fill="#fef08a" stroke={INK} strokeWidth="1.8" />

      {/* Dashed ghost outline showing MISSING furniture */}
      <rect
        x="96"
        y="102"
        width="112"
        height="34"
        rx="7"
        fill="#ffffff"
        opacity="0.45"
        stroke="#64748b"
        strokeWidth="2.2"
        strokeDasharray="6 5"
      />

      {/* Red 'empty / none' slash badge */}
      <circle cx="254" cy="42" r="14" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" />
      <circle cx="254" cy="42" r="14" fill="none" stroke={INK} strokeWidth="2" />
      <line x1="248" y1="36" x2="260" y2="48" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="260" y1="36" x2="248" y2="48" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: People and housing services (9 terms)
     ======================================================================== */

  'estate agent': () => (
    <VocabSvgCanvas bg="#eef5ff">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Agency listing display board showing house cards */}
      <rect x="34" y="34" width="118" height="96" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="34" y="34" width="118" height="20" rx="10" fill="#285bcc" />
      <rect x="34" y="44" width="118" height="10" fill="#285bcc" />
      {[
        [46, 62, '#ef4444'],
        [98, 62, '#0d9488'],
        [46, 96, '#f59e0b'],
        [98, 96, '#7c3aed'],
      ].map(([cx, cy, roof], i) => (
        <g key={i}>
          <rect x={cx} y={cy} width="42" height="26" rx="4" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.6" />
          <polygon points={`${cx + 8},${cy + 14} ${cx + 21},${cy + 5} ${cx + 34},${cy + 14}`} fill={roof} />
          <rect x={cx + 12} y={cy + 14} width="18" height="9" fill="#ffffff" stroke={INK} strokeWidth="1.3" />
        </g>
      ))}

      {/* UK street post agency sign on right */}
      <line x1="254" y1="42" x2="254" y2="164" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <rect x="220" y="48" width="52" height="34" rx="5" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <polygon points="234,68 246,56 258,68" fill="#ffffff" />
      <rect x="238" y="68" width="16" height="9" fill="#ffffff" />

      {/* Smartly dressed estate agent holding clipboard & pointing */}
      <PersonBust cx={190} cy={126} scale={1.35} shirt="#1e3a8a" hair="#78350f" tie={true} />
      <rect x="150" y="128" width="20" height="26" rx="3" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <rect x="155" y="125" width="10" height="5" rx="1.5" fill="#64748b" />
    </VocabSvgCanvas>
  ),

  housemate: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Cutaway of ONE shared house: 2 separate bedrooms upstairs + 1 shared kitchen/living room downstairs */}
      <polygon points="50,64 152,16 254,64" fill="#285bcc" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="64" y="64" width="176" height="102" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      {/* Floor separator & upstairs wall between separate bedrooms */}
      <line x1="64" y1="114" x2="240" y2="114" stroke={INK} strokeWidth="2.8" />
      <line x1="152" y1="64" x2="152" y2="114" stroke={INK} strokeWidth="2.8" />

      {/* Upstairs Bedroom A (left) */}
      <rect x="74" y="96" width="38" height="16" rx="3" fill="#93c5fd" stroke={INK} strokeWidth="1.8" />
      <PersonBust cx={126} cy={92} scale={0.78} shirt="#0d9488" hair="#1e2f47" />

      {/* Upstairs Bedroom B (right) */}
      <rect x="192" y="96" width="38" height="16" rx="3" fill="#fda4af" stroke={INK} strokeWidth="1.8" />
      <PersonBust cx={178} cy={92} scale={0.78} shirt="#f97316" hair="#92400e" />

      {/* Shared common lounge/dining downstairs */}
      <rect x="66" y="116" width="172" height="48" fill="#fef9c3" />
      <rect x="122" y="142" width="60" height="8" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2" />
      <line x1="132" y1="150" x2="132" y2="164" stroke={INK} strokeWidth="2.2" />
      <line x1="172" y1="150" x2="172" y2="164" stroke={INK} strokeWidth="2.2" />
      {/* Two coffee mugs sharing the common table */}
      <rect x="134" y="133" width="9" height="9" rx="2" fill="#0d9488" stroke={INK} strokeWidth="1.6" />
      <rect x="161" y="133" width="9" height="9" rx="2" fill="#f97316" stroke={INK} strokeWidth="1.6" />
      <path d="M 152 44 C 145 38 146 31 152 35 C 158 31 159 38 152 44 Z" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  landlord: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Owned rental house on right */}
      <rect x="164" y="74" width="102" height="88" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <polygon points="154,76 215,34 276,76" fill="#285bcc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <WindowPane x={178} y={88} w={26} h={24} lit={true} />
      <WindowPane x={224} y={88} w={26} h={24} lit={true} />
      <rect x="204" y="124" width="22" height="38" rx="2" fill="#b45309" stroke={INK} strokeWidth="2" />

      {/* Focal highlight + owner figure on left holding master keyring */}
      <circle cx="94" cy="112" r="50" fill="#fbbf24" opacity="0.22" />
      <PersonBust cx={90} cy={126} scale={1.45} shirt="#1e2f47" hair="#475569" tie={true} />
      {/* Owner crown badge above landlord */}
      <polygon
        points="76,58 82,46 90,54 98,46 104,58"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Jingling master key ring held in landlord's hand */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '138px 114px' }}>
        <circle cx="138" cy="122" r="9" fill="none" stroke="#eab308" strokeWidth="3" />
        <line x1="138" y1="131" x2="138" y2="150" stroke="#eab308" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="138" y1="144" x2="144" y2="144" stroke="#eab308" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="138" y1="149" x2="145" y2="149" stroke="#eab308" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="132" y1="129" x2="124" y2="144" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  lodger: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Host family's main house with highlighted spare attic room */}
      <polygon points="48,78 152,16 256,78" fill="#475569" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="64" y="78" width="176" height="88" fill="#f8fafc" stroke={INK} strokeWidth="2.4" />
      <line x1="64" y1="118" x2="240" y2="118" stroke={INK} strokeWidth="2.4" />

      {/* Highlighted upstairs spare room occupied by the lodger */}
      <polygon points="94,76 152,32 210,76" fill="#fef08a" stroke="#f59e0b" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="104" y="78" width="96" height="38" fill="#fef9c3" stroke="#f59e0b" strokeWidth="2.4" />
      <rect x="112" y="98" width="36" height="16" rx="3" fill="#3b82f6" stroke={INK} strokeWidth="1.8" />
      <PersonBust cx={168} cy={96} scale={0.78} shirt="#285bcc" />
      <rect x="184" y="98" width="12" height="16" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
      <DirectionArrow x1={258} y1={56} x2={212} y2={78} color="#ef4444" width={3.2} head={8} className="vv-box vv-anim-bounce" />

      {/* Host family downstairs dining area */}
      <PersonBust cx={98} cy={142} scale={0.78} shirt="#64748b" />
      <PersonBust cx={132} cy={142} scale={0.78} shirt="#0d9488" />
      <rect x="156" y="146" width="52" height="7" rx="2" fill="#b47b4c" stroke={INK} strokeWidth="1.8" />
      <path d="M 174 146 A 8 8 0 0 1 190 146 Z" fill="#f97316" stroke={INK} strokeWidth="1.6" />
      <GoldCoin cx={216} cy={104} r={9} />
    </VocabSvgCanvas>
  ),

  'real estate': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />
      {/* Land + Buildings asset platform */}
      <rect x="34" y="146" width="176" height="18" rx="6" fill="#22c55e" stroke={INK} strokeWidth="2.3" />

      {/* Mid-rise commercial/apartment building + family house on the land */}
      <rect x="52" y="54" width="56" height="92" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2.3" />
      {[66, 88, 110].map((wy) => (
        <g key={wy}>
          <rect x="62" y={wy} width="14" height="14" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <rect x="84" y={wy} width="14" height="14" rx="2" fill="#fde047" stroke={INK} strokeWidth="1.6" />
        </g>
      ))}
      <rect x="118" y="92" width="74" height="54" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <polygon points="110,94 155,60 200,94" fill="#ef4444" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <WindowPane x={128} y={102} w={22} h={20} lit={true} />
      <rect x="162" y="114" width="18" height="32" fill="#285bcc" stroke={INK} strokeWidth="2" />

      {/* Iconic L-shaped real estate yard post + hanging '$' plaque */}
      <path d="M 228 164 L 228 54 L 280 54" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '254px 54px' }}>
        <line x1="242" y1="54" x2="242" y2="66" stroke={INK} strokeWidth="2" />
        <line x1="268" y1="54" x2="268" y2="66" stroke={INK} strokeWidth="2" />
        <rect x="234" y="66" width="42" height="32" rx="5" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
        <text x="255" y="88" textAnchor="middle" fill={INK} fontSize="18" fontWeight="800">$</text>
      </g>
    </VocabSvgCanvas>
  ),

  realtor: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={106} ry={8} />
      {/* Open front door welcoming client */}
      <rect x="192" y="34" width="74" height="130" rx="6" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
      <rect x="206" y="48" width="46" height="116" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <polygon points="206,48 236,56 236,156 206,164" fill="#285bcc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="230" cy="108" r="2.5" fill="#fbbf24" />

      {/* Smiling professional Realtor on left wearing house lapel pin */}
      <PersonBust cx={82} cy={122} scale={1.45} shirt="#0d9488" hair="#1e2f47" tie={true} />
      {/* Gold house lapel badge on realtor's blazer */}
      <polygon points="94,136 101,130 108,136 108,144 94,144" fill="#fbbf24" stroke={INK} strokeWidth="1.5" />

      {/* Handing shiny house keys across */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={126} y1={104} x2={176} y2={104} color="#285bcc" width={3} head={8} />
        <circle cx="148" cy="84" r="9" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
        <circle cx="148" cy="84" r="3" fill="#ffffff" />
        <path d="M 157 84 L 176 84 L 176 91 M 170 84 L 170 90" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 157 84 L 176 84" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  roomer: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Hallway corridor with numbered room doors; Room 2 open showing solo rented bedroom */}
      <rect x="20" y="24" width="264" height="144" rx="10" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      <line x1="20" y1="146" x2="284" y2="146" stroke={INK} strokeWidth="2.2" />

      {/* Closed Room 1 on left */}
      <rect x="36" y="54" width="44" height="92" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <text x="58" y="76" textAnchor="middle" fill={INK} fontSize="13" fontWeight="800">1</text>

      {/* Highlighted single rented Room 2 (center-right) */}
      <rect x="98" y="42" width="122" height="104" rx="4" fill="#fffbeb" stroke="#285bcc" strokeWidth="2.8" />
      <rect x="108" y="114" width="56" height="28" rx="4" fill="#60a5fa" stroke={INK} strokeWidth="2" />
      <rect x="110" y="108" width="18" height="9" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <PersonBust cx={188} cy={120} scale={1.05} shirt="#285bcc" hair="#78350f" />
      {/* Small travel duffel bag */}
      <rect x="144" y="128" width="22" height="14" rx="5" fill="#f97316" stroke={INK} strokeWidth="1.8" />

      {/* No-meals badge (plate + fork/knife crossed out = room only, distinguishing 'roomer') */}
      <g transform="translate(254 64)">
        <circle cx="0" cy="0" r="19" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <circle cx="0" cy="1" r="7.5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
        <line x1="-11" y1="-6" x2="-11" y2="7" stroke="#64748b" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M -13 -6 L -13 -1 M -9 -6 L -9 -1" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M 11 -6 L 11 7 M 11 -6 Q 13.5 -3 11 0" fill="none" stroke="#64748b" strokeWidth="1.7" strokeLinecap="round" />
        <line x1="-13" y1="-13" x2="13" y2="13" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  roommate: () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* ONE single shared bedroom containing TWO twin beds side by side */}
      <rect x="28" y="20" width="248" height="152" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <rect x="28" y="138" width="248" height="34" rx="8" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
      <WindowPane x={132} y={32} w={40} h={36} lit={true} />

      {/* Left twin bed + Roommate 1 */}
      <rect x="44" y="112" width="84" height="34" rx="5" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
      <rect x="48" y="104" width="26" height="12" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      <PersonBust cx={94} cy={88} scale={0.95} shirt="#285bcc" hair="#1e2f47" />

      {/* Right twin bed + Roommate 2 */}
      <rect x="176" y="112" width="84" height="34" rx="5" fill="#f43f5e" stroke={INK} strokeWidth="2.2" />
      <rect x="230" y="104" width="26" height="12" rx="4" fill="#ffe4e6" stroke={INK} strokeWidth="1.8" />
      <PersonBust cx={210} cy={88} scale={0.95} shirt="#ec4899" hair="#92400e" />

      {/* Shared nightstand in the middle */}
      <rect x="138" y="118" width="28" height="28" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2" />
      <DirectionArrow x1={124} y1={82} x2={180} y2={82} color="#16a34a" width={2.6} head={6} />
      <DirectionArrow x1={180} y1={82} x2={124} y2={82} color="#16a34a" width={2.6} head={6} />
    </VocabSvgCanvas>
  ),

  tenant: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-frame`}>
          <rect x="0" y="0" width="304" height="192" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Rented house doorway framing the resident (tenant) */}
      <polygon points="36,72 118,22 200,72" fill="#0d9488" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="52" y="72" width="132" height="94" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="84" y="88" width="68" height="78" fill="#fef9c3" stroke={INK} strokeWidth="2" />

      {/* Focal highlight & bouncing arrow squarely on the TENANT */}
      <g className="vv-box vv-anim-bounce">
        <polygon points="118,62 110,48 126,48" fill="#ef4444" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      </g>
      <PersonBust cx={118} cy={132} scale={1.25} shirt="#285bcc" hair="#78350f" />

      {/* Tenant holding lease document & paying monthly coin toward landlord's hand on right */}
      <rect x="70" y="128" width="20" height="26" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <line x1="74" y1="135" x2="86" y2="135" stroke="#64748b" strokeWidth="1.6" />
      <line x1="74" y1="141" x2="86" y2="141" stroke="#64748b" strokeWidth="1.6" />

      <g className="vv-box vv-anim-slide-right">
        <GoldCoin cx={206} cy={118} r={12} />
      </g>
      {/* Landlord's sleeved arm extending cleanly from right edge with open receiving hand */}
      <g clipPath={`url(#${uid}-frame)`}>
        <path
          d="M 276 112 L 254 112 C 246 112 242 106 238 110 C 235 113 240 118 244 120 L 234 122 C 228 123 229 130 236 130 L 276 130 Z"
          fill="#fbd3b4"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect x="268" y="109" width="10" height="24" rx="2" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <rect x="276" y="107" width="34" height="28" rx="3" fill="#1e2f47" stroke={INK} strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Renting and agreements (13 terms)
     ======================================================================== */

  bills: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* 3 fanned household utility invoices */}
      <g transform="rotate(-11 112 104)">
        <rect x="64" y="36" width="90" height="120" rx="8" fill="#eff6ff" stroke={INK} strokeWidth="2.2" />
        <circle cx="90" cy="60" r="10" fill="#dbeafe" />
        <path d="M 90 53 C 85 59 85 64 90 66 C 95 64 95 59 90 53 Z" fill="#0284c7" />
      </g>
      <g transform="rotate(10 192 104)">
        <rect x="148" y="36" width="90" height="120" rx="8" fill="#fff7ed" stroke={INK} strokeWidth="2.2" />
        <circle cx="212" cy="60" r="10" fill="#ffedd5" />
        <path d="M 212 52 C 207 58 207 64 212 66 C 217 64 217 58 212 52 Z" fill="#f97316" />
      </g>

      {/* Front primary bill invoice */}
      <rect x="102" y="28" width="100" height="132" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="102" y="28" width="100" height="24" rx="8" fill="#ef4444" />
      <rect x="102" y="42" width="100" height="10" fill="#ef4444" />
      <text x="152" y="45" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">$</text>

      {/* Lightning emblem + itemized lines */}
      <polygon points="128,62 120,76 127,76 124,88 136,72 129,72" fill="#fbbf24" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <line x1="146" y1="68" x2="188" y2="68" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="146" y1="78" x2="180" y2="78" stroke="#cbd5e1" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="116" y1="100" x2="188" y2="100" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="116" y1="112" x2="188" y2="112" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />

      <rect x="116" y="126" width="72" height="20" rx="5" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
      <text x="152" y="141" textAnchor="middle" fill="#ef4444" fontSize="14" fontWeight="800">$ !</text>
    </VocabSvgCanvas>
  ),

  deposit: () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={86} ry={8} />
      {/* Sturdy slotted vault box receiving initial down-payment */}
      <rect x="86" y="88" width="132" height="78" rx="12" fill="#285bcc" stroke={INK} strokeWidth="2.5" />
      <rect x="96" y="98" width="112" height="58" rx="8" fill="#3b82f6" stroke={INK} strokeWidth="1.8" />
      {/* Top coin deposit slot */}
      <rect x="122" y="84" width="60" height="8" rx="4" fill="#0f172a" stroke={INK} strokeWidth="2" />
      <circle cx="152" cy="127" r="16" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      <circle cx="152" cy="127" r="5" fill="#285bcc" />

      {/* Coins dropping straight down into the deposit slot */}
      <g className="vv-box vv-anim-slide-down">
        <GoldCoin cx={152} cy={52} r={15} />
        <GoldCoin cx={128} cy={32} r={11} />
      </g>
      <DirectionArrow x1={188} y1={32} x2={188} y2={74} color="#16a34a" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'give notice': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* 30-day advance calendar on right */}
      <rect x="154" y="34" width="114" height="122" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="154" y="34" width="114" height="26" rx="12" fill="#285bcc" />
      <rect x="154" y="48" width="114" height="12" fill="#285bcc" />
      <text x="211" y="114" textAnchor="middle" fill={INK} fontSize="34" fontWeight="800">30</text>
      <circle cx="211" cy="102" r="28" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="6 4" />

      {/* Official signed notice envelope sliding forward + ringing notification bell */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="34" y="76" width="96" height="64" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <polyline points="34,78 82,112 130,78" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="82" cy="110" r="9" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
        <text x="82" y="114" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">!</text>
      </g>

      {/* Ringing alert bell above envelope */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '82px 34px' }}>
        <path d="M 68 58 C 68 42 74 36 82 36 C 90 36 96 42 96 58 L 101 63 L 63 63 Z" fill="#fbbf24" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="82" cy="66" r="4" fill="#d97706" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'including utilities': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* All-in-one inclusive green bundle frame */}
      <rect x="28" y="28" width="248" height="136" rx="18" fill="#ffffff" stroke="#16a34a" strokeWidth="3.2" />
      <rect x="36" y="36" width="232" height="120" rx="12" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.8" strokeDasharray="6 4" />

      {/* House ($) on left */}
      <rect x="56" y="86" width="64" height="52" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <polygon points="48,88 88,54 128,88" fill="#285bcc" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <GoldCoin cx={88} cy={112} r={13} />

      {/* Bold '+' uniting rent + utilities */}
      <circle cx="148" cy="98" r="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <text x="148" y="104" textAnchor="middle" fill="#15803d" fontSize="20" fontWeight="800">+</text>

      {/* Bundled Electricity + Water + Gas medallions on right */}
      <circle cx="196" cy="74" r="18" fill="#fef3c7" stroke={INK} strokeWidth="2" />
      <polygon points="198,62 190,75 196,75 194,86 204,72 198,72" fill="#f59e0b" stroke={INK} strokeWidth="1.3" />

      <circle cx="234" cy="98" r="18" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <path d="M 234 87 C 227 96 227 104 234 107 C 241 104 241 96 234 87 Z" fill="#0284c7" stroke={INK} strokeWidth="1.5" />

      <circle cx="196" cy="122" r="18" fill="#ffedd5" stroke={INK} strokeWidth="2" />
      <path d="M 196 110 C 189 119 189 128 196 131 C 203 128 203 119 196 110 Z" fill="#f97316" stroke={INK} strokeWidth="1.5" />

      <CheckBadge cx={264} cy={36} r={15} />
    </VocabSvgCanvas>
  ),

  lease: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={78} ry={8} />
      {/* Official fixed-term lease contract with 12-month timeline */}
      <rect x="82" y="18" width="140" height="154" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      {/* Mini house crest header */}
      <polygon points="138,44 152,32 166,44" fill="#285bcc" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="142" y="44" width="20" height="12" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />

      {/* Highlighted 12-month fixed duration bar */}
      <rect x="98" y="66" width="108" height="28" rx="6" fill="#eff6ff" stroke="#285bcc" strokeWidth="2" />
      <line x1="112" y1="80" x2="192" y2="80" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      <circle cx="112" cy="80" r="4.5" fill="#16a34a" stroke={INK} strokeWidth="1.5" />
      <circle cx="192" cy="80" r="4.5" fill="#ef4444" stroke={INK} strokeWidth="1.5" />
      <text x="152" y="75" textAnchor="middle" fill="#1e40af" fontSize="11" fontWeight="800">1 - 12</text>

      {/* Contract clauses + ribbon wax seal */}
      <line x1="100" y1="108" x2="198" y2="108" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="100" y1="120" x2="184" y2="120" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="100" y1="148" x2="156" y2="148" stroke={INK} strokeWidth="2" strokeDasharray="3 3" />

      <polygon points="184,148 179,165 186,160 193,165 188,148" fill="#dc2626" />
      <circle cx="186" cy="146" r="10" fill="#ef4444" stroke={INK} strokeWidth="2" />

      {/* Angled fountain pen signing */}
      <g transform="translate(154 144) rotate(-35)">
        <rect x="0" y="-4" width="46" height="8" rx="3" fill="#1e2f47" />
        <polygon points="-10,0 0,-4 0,4" fill="#fbbf24" stroke={INK} strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'maintenance request': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: Leaking pipe dripping water */}
      <rect x="30" y="32" width="114" height="128" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <path
        d="M 46 62 L 82 62 L 82 94 A 14 14 0 0 0 110 94 L 110 52 L 130 52"
        fill="none"
        stroke={INK}
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 46 62 L 82 62 L 82 94 A 14 14 0 0 0 110 94 L 110 52 L 130 52"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Animated dripping leak */}
      <path
        d="M 96 112 C 92 118 92 122 96 124 C 100 122 100 118 96 112 Z"
        fill="#0284c7"
        className="vv-box vv-anim-drip"
      />
      <ellipse cx="96" cy="146" rx="22" ry="5" fill="#bae6fd" />

      <DirectionArrow x1={150} y1={96} x2={176} y2={96} color="#ef4444" width={3.2} head={8} />

      {/* Right: Repair request ticket with wrench badge */}
      <rect x="184" y="36" width="92" height="120" rx="14" fill="#1e2f47" stroke={INK} strokeWidth="2.4" />
      <rect x="192" y="48" width="76" height="92" rx="6" fill="#eff6ff" />
      <circle cx="230" cy="84" r="22" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" className="vv-box vv-anim-rays" />
      {/* Wrench icon */}
      <g transform="translate(230 84) rotate(-40)">
        <rect x="-4" y="-12" width="8" height="26" rx="3" fill="#285bcc" stroke={INK} strokeWidth="1.8" />
        <circle cx="0" cy="-14" r="7" fill="#285bcc" stroke={INK} strokeWidth="1.8" />
        <rect x="-2.5" y="-21" width="5" height="7" fill="#fef3c7" />
      </g>
      <rect x="204" y="118" width="52" height="12" rx="6" fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'reference (landlord)': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={84} ry={8} />
      {/* Official landlord letter of recommendation */}
      <rect x="76" y="20" width="152" height="150" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Landlord + House header badge */}
      <circle cx="112" cy="54" r="18" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <PersonBust cx={112} cy={60} scale={0.58} shirt="#1e2f47" tie={true} />
      <polygon points="142,48 154,38 166,48" fill="#285bcc" stroke={INK} strokeWidth="1.6" />
      <rect x="145" y="48" width="18" height="12" fill="#eff6ff" stroke={INK} strokeWidth="1.6" />

      {/* 5 glowing gold rating stars */}
      {[104, 128, 152, 176, 200].map((sx, idx) => (
        <StarFourPoint
          key={sx}
          cx={sx}
          cy={88}
          r={8.5}
          fill="#fbbf24"
          className={idx === 2 ? 'vv-anim-twinkle' : ''}
        />
      ))}

      {/* Positive recommendation lines + verified check seal */}
      <line x1="96" y1="112" x2="206" y2="112" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="96" y1="124" x2="196" y2="124" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="96" y1="136" x2="164" y2="136" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />

      <CheckBadge cx={196} cy={144} r={15} />
    </VocabSvgCanvas>
  ),

  rent: () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Monthly calendar day 1 on left */}
      <rect x="34" y="48" width="82" height="92" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="34" y="48" width="82" height="24" rx="10" fill="#ef4444" />
      <rect x="34" y="60" width="82" height="12" fill="#ef4444" />
      <text x="75" y="114" textAnchor="middle" fill={INK} fontSize="34" fontWeight="800">1</text>

      {/* Banknotes + gold coins passing to the house */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="128" y="78" width="44" height="24" rx="4" fill="#4ade80" stroke={INK} strokeWidth="2" />
        <circle cx="150" cy="90" r="6" fill="#bbf7d0" />
        <GoldCoin cx={148} cy={116} r={12} />
      </g>

      {/* House on right */}
      <rect x="192" y="78" width="80" height="66" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <polygon points="182,80 232,42 282,80" fill="#285bcc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <WindowPane x={204} y={90} w={22} h={22} lit={true} />
      <rect x="238" y="106" width="20" height="38" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  renting: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Cozy lived-in home encircled by an ongoing key <-> '$' rental cycle */}
      <circle cx="152" cy="96" r="68" fill="#dbeafe" opacity="0.35" />

      {/* Rotating orbital rental cycle ring */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <path d="M 152 24 A 72 72 0 0 1 224 96" stroke="#285bcc" strokeWidth="3" strokeDasharray="8 5" fill="none" />
        <path d="M 152 168 A 72 72 0 0 1 80 96" stroke="#0d9488" strokeWidth="3" strokeDasharray="8 5" fill="none" />
        <circle cx="152" cy="24" r="12" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        <text x="152" y="28" textAnchor="middle" fill={INK} fontSize="13" fontWeight="800">$</text>
        <circle cx="152" cy="168" r="12" fill="#38bdf8" stroke={INK} strokeWidth="2" />
        <circle cx="152" cy="168" r="4" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Warm rented house at center */}
      <rect x="114" y="78" width="76" height="54" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <polygon points="104,80 152,46 200,80" fill="#285bcc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <WindowPane x={124} y={88} w={22} h={22} lit={true} />
      <rect x="158" y="98" width="20" height="34" rx="2" fill="#f97316" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'security deposit': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={172} rx={78} ry={8} />
      {/* Refundable return arc behind shield */}
      <path d="M 74 96 A 80 80 0 0 1 230 96" stroke="#16a34a" strokeWidth="2.8" strokeDasharray="6 4" fill="none" />
      <DirectionArrow x1={226} y1={84} x2={232} y2={102} color="#16a34a" width={2.8} head={7} />

      {/* Protective blue security shield guarding deposit money + home */}
      <path
        d="M 152 22 L 220 46 L 220 98 C 220 136 188 158 152 170 C 116 158 84 136 84 98 L 84 46 Z"
        fill="#3b82f6"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M 152 32 L 208 52 L 208 96 C 208 128 182 146 152 158 C 122 146 96 128 96 96 L 96 52 Z"
        fill="#eff6ff"
        stroke="#93c5fd"
        strokeWidth="1.8"
      />

      {/* Miniature house + protected gold coins + lock */}
      <polygon points="126,84 152,62 178,84" fill="#285bcc" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="134" y="84" width="36" height="28" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <GoldCoin cx={136} cy={122} r={12} />
      <GoldCoin cx={166} cy={122} r={12} />
      <GoldCoin cx={152} cy={130} r={13} />
    </VocabSvgCanvas>
  ),

  'tenancy agreement': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={94} ry={8} />
      {/* Two-party agreement sheet with landlord & tenant signature columns */}
      <rect x="66" y="42" width="172" height="126" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <line x1="152" y1="74" x2="152" y2="156" stroke="#e2e8f0" strokeWidth="2" />

      {/* Ruled two-party clauses + twin checkmarks */}
      <line x1="82" y1="92" x2="138" y2="92" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="82" y1="106" x2="132" y2="106" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="166" y1="92" x2="222" y2="92" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="166" y1="106" x2="216" y2="106" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />

      <CheckBadge cx={110} cy={138} r={11} fill="#285bcc" />
      <CheckBadge cx={194} cy={138} r={11} fill="#16a34a" />

      {/* Warm mutual handshake badge at top center */}
      <rect x="104" y="18" width="96" height="48" rx="24" fill="#fef3c7" stroke={INK} strokeWidth="2.3" />
      {/* Right hand entering from green cuff */}
      <path
        d="M 182 36 L 160 36 L 148 42 C 144 45 148 52 156 52 L 168 50 L 182 48 Z"
        fill="#f5be96"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Left hand entering from blue cuff clasping over */}
      <path
        d="M 122 36 L 146 34 C 154 34 162 40 164 46 C 166 51 158 55 150 53 L 136 48 L 122 48 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Clasped finger detail */}
      <path d="M 148 44 L 158 49 M 144 48 L 154 52" stroke="#b47b4c" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="110" y="34" width="14" height="16" rx="3" fill="#285bcc" stroke={INK} strokeWidth="2" />
      <rect x="180" y="34" width="14" height="16" rx="3" fill="#16a34a" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  utilities: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Connecting utility pipes & wires */}
      <line x1="94" y1="58" x2="210" y2="134" stroke="#94a3b8" strokeWidth="4" />
      <line x1="210" y1="58" x2="94" y2="134" stroke="#94a3b8" strokeWidth="4" />

      {/* 1. Electricity (top-left) */}
      <rect x="52" y="24" width="76" height="64" rx="14" fill="#fef3c7" stroke={INK} strokeWidth="2.3" />
      <polygon
        points="94,34 80,56 90,56 86,78 104,52 93,52"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
        className="vv-box vv-anim-twinkle"
      />

      {/* 2. Water (top-right) */}
      <rect x="176" y="24" width="76" height="64" rx="14" fill="#dbeafe" stroke={INK} strokeWidth="2.3" />
      <path d="M 196 42 L 216 42 L 216 50" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
      <path
        d="M 216 56 C 210 64 210 72 216 75 C 222 72 222 64 216 56 Z"
        fill="#0284c7"
        stroke={INK}
        strokeWidth="1.8"
        className="vv-box vv-anim-drip"
      />

      {/* 3. Gas flame (bottom-left) */}
      <rect x="52" y="104" width="76" height="64" rx="14" fill="#ffedd5" stroke={INK} strokeWidth="2.3" />
      <path
        d="M 90 116 C 78 130 78 148 90 154 C 102 148 102 130 90 116 Z"
        fill="#f97316"
        stroke={INK}
        strokeWidth="1.8"
        className="vv-box vv-anim-flame"
      />
      <path d="M 90 132 C 85 139 85 147 90 150 C 95 147 95 139 90 132 Z" fill="#fde047" />

      {/* 4. Heating / Meter gauge (bottom-right) */}
      <rect x="176" y="104" width="76" height="64" rx="14" fill="#dcfce7" stroke={INK} strokeWidth="2.3" />
      <circle cx="214" cy="136" r="18" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <line x1="214" y1="136" x2="224" y2="124" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="214" cy="136" r="3" fill={INK} />

      {/* Central house hub */}
      <circle cx="152" cy="96" r="22" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <polygon points="138,96 152,82 166,96" fill="#285bcc" />
      <rect x="143" y="96" width="18" height="12" fill="#285bcc" />
    </VocabSvgCanvas>
  ),

  'view a house': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Bright cutaway house on right being inspected */}
      <polygon points="128,68 202,22 276,68" fill="#285bcc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="142" y="68" width="120" height="96" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <WindowPane x={198} y={82} w={42} h={34} lit={true} />
      <rect x="156" y="96" width="26" height="68" fill="#fef3c7" stroke={INK} strokeWidth="2" />

      {/* Visitor on left holding magnifying lens & checklist */}
      <PersonBust cx={70} cy={126} scale={1.35} shirt="#0d9488" hair="#1e2f47" />

      {/* Dotted inspection sightlines scanning the house */}
      <line x1="118" y1="92" x2="196" y2="54" stroke="#285bcc" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="118" y1="92" x2="214" y2="100" stroke="#285bcc" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="118" y1="92" x2="188" y2="148" stroke="#285bcc" strokeWidth="2" strokeDasharray="5 4" />

      {/* Magnifying glass focusing on the home */}
      <g className="vv-box vv-anim-float">
        <circle cx="118" cy="92" r="18" fill="#bae6fd" opacity="0.65" stroke={INK} strokeWidth="2.8" />
        <line x1="105" y1="105" x2="94" y2="118" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Moving home (11 terms)
     ======================================================================== */

  boxes: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={114} ry={9} />
      {/* Pyramid of 5 detailed corrugated moving boxes */}
      <CardboardBox x={44} y={118} w={66} h={46} fragile={true} />
      <CardboardBox x={116} y={110} w={74} h={54} />
      <CardboardBox x={196} y={122} w={62} h={42} fragile={true} />
      <CardboardBox x={78} y={68} w={64} h={42} />
      <CardboardBox x={148} y={62} w={68} h={48} fragile={true} />
      <CardboardBox x={116} y={24} w={56} h={38} open={true} />
    </VocabSvgCanvas>
  ),

  'house-warming party': () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* House roofline frame + festive bunting flags */}
      <path d="M 28 74 L 152 16 L 276 74" stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 56 64 Q 152 92 248 64" stroke={INK} strokeWidth="2" fill="none" />
      {[
        [76, 70, '#ef4444'],
        [106, 76, '#fbbf24'],
        [136, 79, '#3b82f6'],
        [168, 79, '#16a34a'],
        [198, 76, '#ec4899'],
        [228, 70, '#7c3aed'],
      ].map(([bx, by, col], i) => (
        <polygon key={i} points={`${bx - 9},${by - 2} ${bx + 9},${by - 2} ${bx},${by + 14}`} fill={col} stroke={INK} strokeWidth="1.6" />
      ))}

      {/* Floating party balloons */}
      <g className="vv-box vv-anim-float">
        <line x1="62" y1="118" x2="62" y2="146" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="62" cy="102" rx="14" ry="17" fill="#f43f5e" stroke={INK} strokeWidth="2" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <line x1="242" y1="116" x2="242" y2="146" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="242" cy="100" rx="14" ry="17" fill="#38bdf8" stroke={INK} strokeWidth="2" />
      </g>

      {/* Moving box + ribbon-wrapped housewarming plant + clinking glasses */}
      <CardboardBox x={72} y={132} w={50} h={36} />
      <polygon points="190,168 214,168 218,142 186,142" fill="#ea580c" stroke={INK} strokeWidth="2" />
      <rect x="186" y="150" width="32" height="6" fill="#ef4444" />
      <Shrub cx={202} cy={130} r={14} />

      {/* Celebration toast in center */}
      <StarFourPoint cx={152} cy={98} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <polygon points="134,112 148,112 144,132 138,132" fill="#fde047" stroke={INK} strokeWidth="2" />
      <line x1="141" y1="132" x2="141" y2="146" stroke={INK} strokeWidth="2" />
      <polygon points="156,112 170,112 166,132 160,132" fill="#fde047" stroke={INK} strokeWidth="2" />
      <line x1="163" y1="132" x2="163" y2="146" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  keys: () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={172} rx={72} ry={8} />
      {/* Polished split keyring at top */}
      <circle cx="152" cy="52" r="24" fill="none" stroke="#64748b" strokeWidth="6" />
      <circle cx="152" cy="52" r="24" fill="none" stroke={INK} strokeWidth="2.2" />

      {/* Swinging trio: House key fob + Golden primary key + Silver spare key */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 74px' }}>
        {/* Cute house-shaped key fob on left */}
        <g transform="rotate(24 152 74)">
          <polygon points="134,98 152,82 170,98 170,126 134,126" fill="#285bcc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="152" cy="92" r="3" fill="#ffffff" />
          <rect x="147" y="108" width="10" height="18" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
        </g>

        {/* Silver spare key on right */}
        <g transform="rotate(-22 152 74)">
          <circle cx="152" cy="92" r="14" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
          <circle cx="152" cy="92" r="4" fill="#eef6ff" stroke={INK} strokeWidth="1.8" />
          <rect x="148" y="106" width="8" height="42" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
          <rect x="156" y="132" width="7" height="5" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
          <rect x="156" y="141" width="9" height="5" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
        </g>

        {/* Center golden brass house key */}
        <circle cx="152" cy="92" r="17" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
        <circle cx="152" cy="88" r="5" fill="#eef6ff" stroke={INK} strokeWidth="2" />
        <path
          d="M 147 108 L 157 108 L 157 156 L 152 162 L 147 156 L 147 148 L 152 144 L 147 140 L 147 132 L 152 128 L 147 124 Z"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </g>
      <StarFourPoint cx={196} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'move in': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Warm welcoming house on RIGHT with open glowing doorway */}
      <polygon points="154,68 216,24 278,68" fill="#285bcc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="168" y="68" width="96" height="98" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <WindowPane x={224} y={82} w={28} h={26} lit={true} />
      {/* Open glowing doorway */}
      <rect x="178" y="96" width="32" height="70" fill="#fde047" stroke={INK} strokeWidth="2.2" />

      {/* Person carrying cardboard box walking INTO the doorway */}
      <g className="vv-box vv-anim-slide-right">
        <PersonBust cx={78} cy={126} scale={1.2} shirt="#16a34a" hair="#1e2f47" />
        <CardboardBox x={92} y={112} w={38} h={28} />
        <DirectionArrow x1={138} y1={130} x2={188} y2={130} color="#16a34a" width={4} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  'move out': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Unlit empty house on LEFT with dark vacated doorway */}
      <polygon points="26,68 88,24 150,68" fill="#64748b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="40" y="68" width="96" height="98" fill="#f1f5f9" stroke={INK} strokeWidth="2.4" />
      <WindowPane x={52} y={82} w={28} h={26} lit={false} />
      <rect x="94" y="96" width="32" height="70" fill="#334155" stroke={INK} strokeWidth="2.2" />

      {/* Person carrying box & backpack walking AWAY / OUT OF the house */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={116} y1={130} x2={168} y2={130} color="#ef4444" width={4} head={10} />
        <rect x="184" y="114" width="14" height="24" rx="5" fill="#285bcc" stroke={INK} strokeWidth="2" />
        <PersonBust cx={208} cy={126} scale={1.2} shirt="#f97316" hair="#78350f" />
        <CardboardBox x={222} y={112} w={38} h={28} />
      </g>
    </VocabSvgCanvas>
  ),

  'move-in date': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={96} ry={8} />
      {/* Large wall calendar with highlighted target house-and-key date */}
      <rect x="64" y="24" width="176" height="142" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="64" y="24" width="176" height="30" rx="14" fill="#285bcc" />
      <rect x="64" y="40" width="176" height="14" fill="#285bcc" />
      {[96, 152, 208].map((rx) => (
        <rect key={rx} x={rx - 4} y="16" width="8" height="16" rx="4" fill="#1e2f47" />
      ))}

      {/* Calendar day grid (3x4) with one circled move-in square */}
      {Array.from({ length: 12 }, (_, idx) => {
        const col = idx % 4
        const row = Math.floor(idx / 4)
        const x = 80 + col * 37
        const y = 66 + row * 30
        const target = idx === 6
        return (
          <g key={idx}>
            <rect
              x={x}
              y={y}
              width="30"
              height="23"
              rx="5"
              fill={target ? '#fef3c7' : '#f1f5f9'}
              stroke={target ? '#ef4444' : '#cbd5e1'}
              strokeWidth={target ? '2.4' : '1.5'}
            />
            {target && (
              <g>
                <polygon points={`${x + 7},${y + 12} ${x + 15},${y + 5} ${x + 23},${y + 12}`} fill="#285bcc" />
                <rect x={x + 10} y={y + 12} width="10" height="7" fill="#285bcc" />
                <circle cx={x + 15} cy={y + 11.5} r="19" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="96 14" />
              </g>
            )}
          </g>
        )
      })}
      <g className="vv-box vv-anim-bounce">
        <polygon points="169,86 162,74 176,74" fill="#ef4444" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  moving: () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Winding road from Old House (left) to New House (right) */}
      <path d="M 52 138 C 118 158 176 82 252 118" stroke="#cbd5e1" strokeWidth="22" strokeLinecap="round" fill="none" />
      <path d="M 52 138 C 118 158 176 82 252 118" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="6 5" fill="none" />

      {/* Old empty house on top-left */}
      <rect x="28" y="84" width="48" height="40" rx="3" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <polygon points="22,86 52,62 82,86" fill="#64748b" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Bright sunny new house on right */}
      <SunWithRays cx={252} cy={38} r={14} rayLen={5} />
      <rect x="218" y="76" width="58" height="48" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <polygon points="210,78 247,48 284,78" fill="#ef4444" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <WindowPane x={228} y={86} w={18} h={18} lit={true} sill={false} />
      <rect x="252" y="98" width="14" height="26" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />

      {/* Box-topped car traveling along the journey */}
      <g className="vv-box vv-anim-slide-right">
        <CardboardBox x={136} y={96} w={30} h={20} />
        <rect x="126" y="116" width="52" height="20" rx="7" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
        <circle cx="138" cy="138" r="6.5" fill="#1e2f47" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="166" cy="138" r="6.5" fill="#1e2f47" stroke="#ffffff" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'moving truck': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={160} rx={124} ry={8} />
      <line x1="16" y1="158" x2="288" y2="158" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* Large orange-and-white American box truck with lowered rear loading ramp */}
      <rect x="88" y="48" width="128" height="90" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="88" y="102" width="128" height="20" fill="#f97316" />
      <rect x="88" y="48" width="128" height="90" rx="6" fill="none" stroke={INK} strokeWidth="2.5" />

      {/* Boxy front cab on right */}
      <path
        d="M 216 74 L 248 74 L 260 98 L 272 104 L 272 138 L 216 138 Z"
        fill="#f97316"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon points="224,82 244,82 253,98 224,98" fill="#bae6fd" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="266" y="112" width="6" height="10" rx="2" fill="#fef08a" stroke={INK} strokeWidth="1.5" />

      {/* Wheels */}
      {[122, 152, 244].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy="144" r="14" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
          <circle cx={wx} cy="144" r="6" fill="#cbd5e1" />
        </g>
      ))}

      {/* Extended rear ramp + boxes sliding up into cargo bay */}
      <line x1="88" y1="132" x2="26" y2="158" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
      <line x1="88" y1="132" x2="26" y2="158" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <g className="vv-box vv-anim-slide-right">
        <CardboardBox x={40} y={108} w={34} h={26} />
      </g>
      <CardboardBox x={104} y={66} w={38} h={28} />
    </VocabSvgCanvas>
  ),

  pack: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />
      {/* Household items descending DOWN INTO an open cardboard box */}
      <g className="vv-box vv-anim-slide-down">
        {/* Folded clothes + books + framed art going in */}
        <rect x="108" y="32" width="34" height="14" rx="5" fill="#3b82f6" stroke={INK} strokeWidth="2" />
        <rect x="112" y="46" width="34" height="12" rx="4" fill="#f43f5e" stroke={INK} strokeWidth="2" />
        <rect x="154" y="28" width="32" height="36" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <circle cx="170" cy="42" r="6" fill="#fbbf24" />
      </g>

      <DirectionArrow x1={74} y1={38} x2={74} y2={88} color="#285bcc" width={3.6} head={9} />

      {/* Wide open moving box receiving items */}
      <CardboardBox x={96} y={98} w={112} h={68} open={true} />

      {/* Roll of packing tape waiting on right */}
      <circle cx="242" cy="148" r="16" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
      <circle cx="242" cy="148" r="8" fill="#fffbeb" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'removal van': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={158} cy={160} rx={116} ry={8} />
      <line x1="20" y1="158" x2="288" y2="158" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* Streamlined British royal-blue Luton/panel removal van */}
      <path
        d="M 74 52 L 222 52 C 238 52 244 62 232 72 L 246 72 L 266 102 L 274 110 L 274 138 L 74 138 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon points="228,80 246,80 258,100 228,100" fill="#bae6fd" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Open rear van compartment revealing padded sofa/armchair inside */}
      <rect x="80" y="64" width="66" height="68" rx="3" fill="#eff6ff" stroke={INK} strokeWidth="2" />
      <rect x="90" y="96" width="44" height="34" rx="6" fill="#f97316" stroke={INK} strokeWidth="2" />
      <CardboardBox x={96} y={70} w={32} h={24} />
      {/* Open rear door leaf */}
      <polygon points="74,60 48,70 48,142 74,136" fill="#3b82f6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Spinning wheels + motion breeze lines */}
      {[122, 238].map((wx) => (
        <g key={wx} className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: `${wx}px 144px` }}>
          <circle cx={wx} cy="144" r="14" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
          <line x1={wx - 7} y1="144" x2={wx + 7} y2="144" stroke="#cbd5e1" strokeWidth="2.4" />
          <line x1={wx} y1="137" x2={wx} y2="151" stroke="#cbd5e1" strokeWidth="2.4" />
        </g>
      ))}
      <line x1="22" y1="88" x2="42" y2="88" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-wave" />
      <line x1="16" y1="106" x2="38" y2="106" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-wave-delay" />
    </VocabSvgCanvas>
  ),

  unpack: () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />
      {/* Wall shelf waiting at top right */}
      <rect x="196" y="48" width="76" height="7" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2" />

      {/* Opened cardboard box at bottom */}
      <CardboardBox x={96} y={102} w={112} h={64} open={true} />
      {/* Cut loose packing tape strip hanging off front */}
      <path d="M 146 102 L 142 128 L 156 126 L 158 102 Z" fill="#fde68a" stroke={INK} strokeWidth="1.6" />

      {/* Lamp & potted plant rising UP AND OUT of the box */}
      <g className="vv-box vv-anim-slide-up">
        <polygon points="114,62 138,62 132,42 120,42" fill="#fbbf24" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <line x1="126" y1="62" x2="126" y2="82" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="126" cy="82" rx="10" ry="3.5" fill="#475569" stroke={INK} strokeWidth="1.8" />

        <polygon points="162,82 182,82 185,64 159,64" fill="#ea580c" stroke={INK} strokeWidth="2" />
        <Shrub cx={172} cy={52} r={12} />
      </g>

      <DirectionArrow x1={68} y1={94} x2={68} y2={38} color="#16a34a" width={3.6} head={9} />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
