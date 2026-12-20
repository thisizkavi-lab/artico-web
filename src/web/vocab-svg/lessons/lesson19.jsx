import React from 'react'
import {
  AnalogClockDial,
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
   Lesson 19: Feelings and moods (53 terms)
   Geometric & Animated Vector Vocabulary Module
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

const INK = '#1e2f47'
const SKIN_A = '#fbd3b4'
const SKIN_A_SHADE = '#f0b68c'
const SKIN_B = '#f3c39c'
const SKIN_B_SHADE = '#df9f71'
const SKIN_C = '#e5aa80'
const SKIN_C_SHADE = '#c9885c'

const HAIR_DARK = '#2c1e18'
const HAIR_BROWN = '#5c3a24'
const HAIR_AUBURN = '#8c3b2b'
const HAIR_NAVY = '#1e293b'
const HAIR_GOLD = '#b4742a'

function HeartGlyph({ cx, cy, r = 11, fill = '#fb7185', stroke = '#be123c', className = '' }) {
  const d = `M ${cx} ${cy + r * 0.92} C ${cx - r * 1.45} ${cy + r * 0.08} ${cx - r * 1.3} ${cy - r * 0.98} ${cx - r * 0.54} ${cy - r * 0.98} C ${cx - r * 0.14} ${cy - r * 0.98} ${cx} ${cy - r * 0.62} ${cx} ${cy - r * 0.45} C ${cx} ${cy - r * 0.62} ${cx + r * 0.14} ${cy - r * 0.98} ${cx + r * 0.54} ${cy - r * 0.98} C ${cx + r * 1.3} ${cy - r * 0.98} ${cx + r * 1.45} ${cy + r * 0.08} ${cx} ${cy + r * 0.92} Z`
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth="2"
      strokeLinejoin="round"
      className={className ? `vv-box ${className}` : undefined}
    />
  )
}

function DropGlyph({ cx, cy, r = 5.5, fill = '#38bdf8', stroke = '#0284c7', className = '' }) {
  const d = `M ${cx} ${cy - r * 1.65} C ${cx + r * 0.9} ${cy - r * 0.35} ${cx + r} ${cy + r * 0.25} ${cx + r} ${cy + r * 0.55} A ${r} ${r} 0 1 1 ${cx - r} ${cy + r * 0.55} C ${cx - r} ${cy + r * 0.25} ${cx - r * 0.9} ${cy - r * 0.35} ${cx} ${cy - r * 1.65} Z`
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth="1.7"
      strokeLinejoin="round"
      className={className || undefined}
    />
  )
}

function QuestionGlyph({ cx, cy, scale = 1, color = '#285bcc', className = '' }) {
  return (
    <g
      transform={`translate(${cx} ${cy}) scale(${scale})`}
      className={className ? `vv-box ${className}` : undefined}
    >
      <path
        d="M -5.5 -7.5 C -5.5 -13.5 5.5 -13.5 5.5 -6.5 C 5.5 -2 0 -1 0 3.8"
        fill="none"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="0" cy="9.5" r="2" fill={color} />
    </g>
  )
}

function ExclaimGlyph({ cx, cy, scale = 1, color = '#ef4444', className = '' }) {
  return (
    <g
      transform={`translate(${cx} ${cy}) scale(${scale})`}
      className={className ? `vv-box ${className}` : undefined}
    >
      <line x1="0" y1="-10" x2="0" y2="3" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="0" cy="9.2" r="2.1" fill={color} />
    </g>
  )
}

function MusicNote({ cx, cy, scale = 1, color = '#f59e0b', className = '' }) {
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
        <ellipse cx="-4" cy="7" rx="5" ry="3.6" transform="rotate(-22 -4 7)" fill={color} stroke={INK} strokeWidth="1.6" />
        <path d="M 0.2 6 L 0.2 -10 C 5 -8 8.5 -4.5 7.5 1" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  )
}

function AngerVein({ cx, cy, r = 9, color = '#ef4444', className = '' }) {
  const g = r * 0.34
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <path
        d={`M ${cx - g} ${cy - r} Q ${cx - g} ${cy - g} ${cx - r} ${cy - g} M ${cx + g} ${cy - r} Q ${cx + g} ${cy - g} ${cx + r} ${cy - g} M ${cx - r} ${cy + g} Q ${cx - g} ${cy + g} ${cx - g} ${cy + r} M ${cx + r} ${cy + g} Q ${cx + g} ${cy + g} ${cx + g} ${cy + r}`}
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </g>
  )
}

function SleepZ({ cx, cy, size = 10, color = '#6366f1', className = '' }) {
  const h = size * 0.5
  return (
    <path
      d={`M ${cx - h} ${cy - h} L ${cx + h} ${cy - h} L ${cx - h} ${cy + h} L ${cx + h} ${cy + h}`}
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ? `vv-box ${className}` : undefined}
    />
  )
}

function HairCrown({ cx, cy, rx = 31, ry = 35, variant = 0, fill = HAIR_DARK }) {
  switch (variant % 5) {
    case 0: // Swept side part
      return (
        <path
          d={`M ${cx - rx - 1} ${cy - 4} C ${cx - rx - 3} ${cy - ry - 10} ${cx - 10} ${cy - ry - 13} ${cx + 8} ${cy - ry - 11} C ${cx + rx + 3} ${cy - ry - 7} ${cx + rx + 2} ${cy - 10} ${cx + rx} ${cy - 4} C ${cx + 18} ${cy - 22} ${cx + 2} ${cy - 24} ${cx - 10} ${cy - 17} C ${cx - 20} ${cy - 12} ${cx - 26} ${cy - 10} ${cx - rx - 1} ${cy - 4} Z`}
          fill={fill}
          {...ST}
        />
      )
    case 1: // Curly cloud top + side puffs
      return (
        <g fill={fill} {...ST}>
          <circle cx={cx - 24} cy={cy - 18} r="12" />
          <circle cx={cx + 24} cy={cy - 18} r="12" />
          <circle cx={cx - 12} cy={cy - 30} r="14" />
          <circle cx={cx + 12} cy={cy - 30} r="14" />
          <circle cx={cx} cy={cy - 33} r="14" />
          <path d={`M ${cx - 25} ${cy - 18} Q ${cx} ${cy - 28} ${cx + 25} ${cy - 18} Q ${cx} ${cy - 16} ${cx - 25} ${cy - 18} Z`} stroke="none" />
        </g>
      )
    case 2: // Rounded bob framing cheeks + bangs
      return (
        <g>
          <path
            d={`M ${cx - rx - 5} ${cy + 14} C ${cx - rx - 8} ${cy - ry - 8} ${cx - 16} ${cy - ry - 12} ${cx} ${cy - ry - 12} C ${cx + 16} ${cy - ry - 12} ${cx + rx + 8} ${cy - ry - 8} ${cx + rx + 5} ${cy + 14} L ${cx + rx - 2} ${cy + 10} L ${cx + rx - 2} ${cy - 14} L ${cx - rx + 2} ${cy - 14} L ${cx - rx + 2} ${cy + 10} Z`}
            fill={fill}
            {...ST}
          />
          <path
            d={`M ${cx - rx + 1} ${cy - 10} Q ${cx - 10} ${cy - 22} ${cx} ${cy - 14} Q ${cx + 12} ${cy - 22} ${cx + rx - 1} ${cy - 10} C ${cx + 22} ${cy - ry - 8} ${cx - 22} ${cy - ry - 8} ${cx - rx + 1} ${cy - 10} Z`}
            fill={fill}
            {...ST}
          />
        </g>
      )
    case 3: // Upward spiky tufts
      return (
        <path
          d={`M ${cx - rx} ${cy - 6} C ${cx - rx - 2} ${cy - 24} ${cx - 22} ${cy - 32} ${cx - 18} ${cy - 42} L ${cx - 8} ${cy - 33} L ${cx} ${cy - 46} L ${cx + 9} ${cy - 34} L ${cx + 20} ${cy - 41} C ${cx + 25} ${cy - 30} ${cx + rx + 2} ${cy - 22} ${cx + rx} ${cy - 6} Q ${cx} ${cy - 24} ${cx - rx} ${cy - 6} Z`}
          fill={fill}
          {...ST}
        />
      )
    default: // Center-parted soft waves + high bun
      return (
        <g>
          <circle cx={cx} cy={cy - ry - 10} r="11" fill={fill} {...ST} />
          <path
            d={`M ${cx - rx - 1} ${cy - 3} C ${cx - rx - 2} ${cy - ry - 8} ${cx + rx + 2} ${cy - ry - 8} ${cx + rx + 1} ${cy - 3} Q ${cx + 14} ${cy - 14} ${cx} ${cy - 23} Q ${cx - 14} ${cy - 14} ${cx - rx - 1} ${cy - 3} Z`}
            fill={fill}
            {...ST}
          />
        </g>
      )
  }
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Happy and positive feelings (15 terms)
     ======================================================================== */

  amused: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={148} cy={172} rx={96} ry={8} />
      {/* Character shoulders & cardigan */}
      <path d="M 68 174 C 72 140 94 132 126 132 C 158 132 180 140 184 174 Z" fill="#38bdf8" {...ST} />
      <path d="M 112 132 L 126 154 L 140 132 Z" fill="#fef3c7" {...ST_THIN} />
      <rect x="115" y="114" width="22" height="22" rx="8" fill={SKIN_A_SHADE} {...ST} />

      {/* Tilted amused head */}
      <g transform="rotate(-7 126 84)">
        <ellipse cx="94" cy="86" rx="6.5" ry="10" fill={SKIN_A_SHADE} {...ST} />
        <ellipse cx="158" cy="86" rx="6.5" ry="10" fill={SKIN_A_SHADE} {...ST} />
        <ellipse cx="126" cy="84" rx="31" ry="35" fill={SKIN_A} {...ST} />
        <HairCrown cx={126} cy={84} variant={0} fill={HAIR_BROWN} />
        {/* Happy arched laughing eyes */}
        <path d="M 107 81 Q 114 73 121 81" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 131 81 Q 138 73 145 81" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        {/* Raised amused brows */}
        <path d="M 106 71 Q 114 66 121 70" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <path d="M 131 70 Q 138 66 146 71" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        {/* Rosy cheeks */}
        <ellipse cx="106" cy="91" rx="6" ry="3.5" fill="#fda4af" opacity="0.7" />
        <ellipse cx="146" cy="91" rx="6" ry="3.5" fill="#fda4af" opacity="0.7" />
        {/* Chuckling crooked smile */}
        <path d="M 114 96 Q 126 108 140 94 Z" fill="#ffffff" {...ST_THIN} />
      </g>

      {/* Hand lightly covering chuckle near cheek */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 94 148 Q 92 122 108 106" fill="none" stroke="#0284c7" strokeWidth="12" strokeLinecap="round" />
        <circle cx="110" cy="103" r="8.5" fill={SKIN_A} {...ST} />
      </g>

      {/* Open funny comic book / joke page held on the right */}
      <g className="vv-box vv-anim-float">
        <path d="M 182 88 L 222 80 L 222 142 L 182 150 Z" fill="#fbbf24" {...ST} />
        <path d="M 222 80 L 264 88 L 264 150 L 222 142 Z" fill="#fde68a" {...ST} />
        {/* Jester smile icon on joke book cover */}
        <circle cx="243" cy="114" r="13" fill="#ffffff" {...ST_THIN} />
        <path d="M 236 111 L 239 111 M 247 111 L 250 111" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 236 117 Q 243 125 250 117" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
        {/* Jester cap bells */}
        <path d="M 232 104 Q 235 93 243 101 Q 251 93 254 104" fill="#ec4899" {...ST_THIN} />
      </g>

      {/* Chuckle bounce sparks */}
      <path d="M 168 58 Q 176 52 178 62" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" className="vv-box vv-anim-bounce" />
      <path d="M 178 48 Q 188 42 190 54" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" className="vv-box vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  cheerful: () => (
    <VocabSvgCanvas bg="#fefce8">
      <SunWithRays cx={252} cy={46} r={20} rayLen={8} />
      <GroundShadow cx={142} cy={173} rx={84} ry={8} />

      {/* Upbeat striped sweater shoulders */}
      <path d="M 78 174 C 84 138 106 130 138 130 C 170 130 192 138 198 174 Z" fill="#fbbf24" {...ST} />
      <path d="M 85 154 L 191 154 M 81 165 L 195 165" stroke="#f59e0b" strokeWidth="4" />
      <path d="M 78 174 C 84 138 106 130 138 130 C 170 130 192 138 198 174 Z" fill="none" {...ST} />
      <rect x="127" y="112" width="22" height="22" rx="8" fill={SKIN_B_SHADE} {...ST} />

      {/* Waving cheerful hand */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '78px 146px' }}>
        <path d="M 82 146 L 56 112" stroke="#fbbf24" strokeWidth="13" strokeLinecap="round" />
        <path d="M 82 146 L 56 112" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="53" cy="107" r="9.5" fill={SKIN_B} {...ST} />
      </g>

      {/* Bright smiling head */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="105" cy="82" rx="6.5" ry="10" fill={SKIN_B_SHADE} {...ST} />
        <ellipse cx="171" cy="82" rx="6.5" ry="10" fill={SKIN_B_SHADE} {...ST} />
        <ellipse cx="138" cy="80" rx="32" ry="35" fill={SKIN_B} {...ST} />
        <HairCrown cx={138} cy={80} variant={1} fill={HAIR_AUBURN} />
        {/* Sparkling upbeat eyes */}
        <circle cx="124" cy="79" r="4" fill={INK} />
        <circle cx="125.5" cy="77.5" r="1.4" fill="#ffffff" />
        <circle cx="152" cy="79" r="4" fill={INK} />
        <circle cx="153.5" cy="77.5" r="1.4" fill="#ffffff" />
        <path d="M 117 69 Q 124 64 131 69" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M 145 69 Q 152 64 159 69" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        <ellipse cx="116" cy="89" rx="6" ry="3.5" fill="#fb7185" opacity="0.55" />
        <ellipse cx="160" cy="89" rx="6" ry="3.5" fill="#fb7185" opacity="0.55" />
        <path d="M 124 92 Q 138 106 152 92 Z" fill="#ef4444" {...ST_THIN} />
      </g>

      {/* Whistling / humming musical notes */}
      <MusicNote cx={194} cy={82} scale={1.05} color="#f97316" className="vv-anim-float" />
      <MusicNote cx={216} cy={62} scale={0.9} color="#eab308" className="vv-anim-float-delay" />
      {/* Little daisy flower on left */}
      <line x1="42" y1="172" x2="42" y2="148" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="42" cy="144" r="8" fill="#ffffff" {...ST_THIN} />
      <circle cx="42" cy="144" r="3.5" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  confident: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={174} rx={88} ry={8} />
      {/* Subtle radiant confidence halo */}
      <circle cx="144" cy="96" r="68" fill="#dbeafe" opacity="0.55" className="vv-box vv-anim-rays" />

      {/* Power-pose arms akimbo (hands on hips) */}
      <path d="M 98 134 L 68 152 L 94 168" fill="none" stroke="#285bcc" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 190 134 L 220 152 L 194 168" fill="none" stroke="#285bcc" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 98 134 L 68 152 L 94 168" fill="none" {...ST} />
      <path d="M 190 134 L 220 152 L 194 168" fill="none" {...ST} />

      {/* Upright blazer torso */}
      <path d="M 94 176 L 100 128 L 188 128 L 194 176 Z" fill="#285bcc" {...ST} />
      <path d="M 128 128 L 144 158 L 160 128 Z" fill="#ffffff" {...ST_THIN} />
      <path d="M 141 136 L 147 136 L 149 162 L 144 168 L 139 162 Z" fill="#f59e0b" {...ST_THIN} />
      <rect x="133" y="110" width="22" height="22" rx="7" fill={SKIN_C_SHADE} {...ST} />

      {/* Chin-high assured head */}
      <ellipse cx="112" cy="76" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="176" cy="76" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="144" cy="73" rx="31" ry="34" fill={SKIN_C} {...ST} />
      <HairCrown cx={144} cy={73} variant={0} fill={HAIR_DARK} />
      {/* Calm, steady eyes + confident brow */}
      <circle cx="131" cy="72" r="3.5" fill={INK} />
      <circle cx="157" cy="72" r="3.5" fill={INK} />
      <path d="M 123 63 L 137 64" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 151 63 L 165 61" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {/* Assured upward smirk */}
      <path d="M 132 86 Q 146 94 158 83" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      {/* Verified shield checkmark emblem on right */}
      <g className="vv-box vv-anim-float">
        <path d="M 244 50 L 268 58 L 268 80 C 268 96 256 106 244 112 C 232 106 220 96 220 80 L 220 58 Z" fill="#fbbf24" {...ST} />
        <path d="M 234 80 L 242 88 L 256 71" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <StarFourPoint cx={82} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={272} cy={42} r={6} fill="#fde047" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  delighted: (uid) => (
    <VocabSvgCanvas bg="#fff7ed">
      <defs>
        <linearGradient id={`${uid}-glow`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={174} rx={104} ry={8} />

      {/* Character on left, delighted by opened gift on right */}
      <path d="M 52 174 C 58 138 78 130 108 130 C 138 130 158 138 164 174 Z" fill="#ec4899" {...ST} />
      <rect x="97" y="112" width="22" height="20" rx="7" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="76" cy="80" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="140" cy="80" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="108" cy="78" rx="31" ry="34" fill={SKIN_A} {...ST} />
      <HairCrown cx={108} cy={78} variant={2} fill={HAIR_BROWN} />

      {/* Radiant wide eyes with stars & open delighted smile */}
      <circle cx="96" cy="77" r="5" fill={INK} />
      <circle cx="97.5" cy="75.2" r="1.8" fill="#ffffff" />
      <circle cx="122" cy="77" r="5" fill={INK} />
      <circle cx="123.5" cy="75.2" r="1.8" fill="#ffffff" />
      <path d="M 89 66 Q 96 60 103 66 M 115 66 Q 122 60 129 66" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="88" cy="87" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.8" />
      <ellipse cx="130" cy="87" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.8" />
      <path d="M 97 90 Q 109 107 121 90 Z" fill="#ef4444" {...ST_THIN} />

      {/* Clasped hands together in front of chest */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="116" cy="138" r="9.5" fill={SKIN_A} {...ST} />
        <circle cx="126" cy="138" r="9.5" fill={SKIN_A} {...ST} />
      </g>

      {/* Opened gift box with golden light beam & floating lid */}
      <polygon points="196,124 258,124 274,64 180,64" fill={`url(#${uid}-glow)`} />
      <rect x="196" y="122" width="62" height="48" rx="6" fill="#3b82f6" {...ST} />
      <rect x="221" y="122" width="12" height="48" fill="#fbbf24" {...ST_THIN} />
      <g className="vv-box vv-anim-float">
        <g transform="rotate(14 228 96)">
          <rect x="192" y="92" width="70" height="14" rx="4" fill="#60a5fa" {...ST} />
          <path d="M 227 92 C 212 76 204 88 227 92 C 250 88 242 76 227 92 Z" fill="#fbbf24" {...ST} />
        </g>
      </g>
      <StarFourPoint cx={227} cy={74} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={204} cy={84} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  ecstatic: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      {/* Rainbow arc in sky */}
      <path d="M 52 156 A 100 96 0 0 1 252 156" fill="none" stroke="#fda4af" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
      <path d="M 62 156 A 90 86 0 0 1 242 156" fill="none" stroke="#fde047" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
      <path d="M 72 156 A 80 76 0 0 1 232 156" fill="none" stroke="#93c5fd" strokeWidth="10" strokeLinecap="round" opacity="0.55" />

      {/* Cloud-nine puffs at bottom */}
      <g fill="#ffffff" stroke="#cbd5e1" strokeWidth="2">
        <circle cx="76" cy="164" r="20" />
        <circle cx="104" cy="160" r="24" />
        <circle cx="200" cy="160" r="24" />
        <circle cx="228" cy="164" r="20" />
        <ellipse cx="152" cy="168" rx="64" ry="18" />
      </g>

      {/* Leaping ecstatic character in mid-air */}
      <g className="vv-box vv-anim-bounce">
        {/* Outstretched celebratory arms & legs */}
        <path d="M 132 104 L 92 66" stroke="#f97316" strokeWidth="11" strokeLinecap="round" />
        <path d="M 172 104 L 212 66" stroke="#f97316" strokeWidth="11" strokeLinecap="round" />
        <circle cx="90" cy="64" r="7" fill={SKIN_B} {...ST_THIN} />
        <circle cx="214" cy="64" r="7" fill={SKIN_B} {...ST_THIN} />
        <path d="M 142 132 L 118 154 M 162 132 L 186 154" stroke="#1e40af" strokeWidth="10" strokeLinecap="round" />
        {/* Torso */}
        <rect x="132" y="96" width="40" height="40" rx="12" fill="#f97316" {...ST} />
        {/* Head with starry eyes */}
        <circle cx="152" cy="64" r="25" fill={SKIN_B} {...ST} />
        <HairCrown cx={152} cy={66} rx={24} ry={26} variant={3} fill={HAIR_DARK} />
        <StarFourPoint cx={142} cy={63} r={6.5} fill="#fbbf24" />
        <StarFourPoint cx={162} cy={63} r={6.5} fill="#fbbf24" />
        <path d="M 141 73 Q 152 87 163 73 Z" fill="#ef4444" {...ST_THIN} />
      </g>

      <StarFourPoint cx={66} cy={46} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={238} cy={44} r={9} fill="#ec4899" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={152} cy={20} r={7} fill="#8b5cf6" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  excited: () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Dynamic radial burst lines */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 98px' }}>
        {[25, 55, 125, 155, 205, 335].map((deg) => {
          const a = (deg * Math.PI) / 180
          return (
            <line
              key={deg}
              x1={(152 + Math.cos(a) * 68).toFixed(1)}
              y1={(98 + Math.sin(a) * 56).toFixed(1)}
              x2={(152 + Math.cos(a) * 92).toFixed(1)}
              y2={(98 + Math.sin(a) * 74).toFixed(1)}
              stroke="#fb923c"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )
        })}
      </g>
      <GroundShadow cx={152} cy={174} rx={84} ry={8} />

      {/* Character pumping both fists up */}
      <g className="vv-box vv-anim-bounce">
        <path d="M 102 142 L 78 96" stroke="#16a34a" strokeWidth="14" strokeLinecap="round" />
        <path d="M 202 142 L 226 96" stroke="#16a34a" strokeWidth="14" strokeLinecap="round" />
        <path d="M 102 142 L 78 96 M 202 142 L 226 96" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="76" cy="91" r="10.5" fill={SKIN_A} {...ST} />
        <circle cx="228" cy="91" r="10.5" fill={SKIN_A} {...ST} />

        <path d="M 96 174 C 102 136 122 128 152 128 C 182 128 202 136 208 174 Z" fill="#22c55e" {...ST} />
        <rect x="141" y="110" width="22" height="22" rx="7" fill={SKIN_A_SHADE} {...ST} />

        <ellipse cx="119" cy="78" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
        <ellipse cx="185" cy="78" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
        <ellipse cx="152" cy="76" rx="32" ry="35" fill={SKIN_A} {...ST} />
        <HairCrown cx={152} cy={76} variant={3} fill={HAIR_BROWN} />

        {/* Big excited eyes + wide grin */}
        <circle cx="138" cy="75" r="5.2" fill={INK} />
        <circle cx="140" cy="73" r="1.9" fill="#ffffff" />
        <circle cx="166" cy="75" r="5.2" fill={INK} />
        <circle cx="168" cy="73" r="1.9" fill="#ffffff" />
        <path d="M 130 63 Q 138 57 146 63 M 158 63 Q 166 57 174 63" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 135 88 Q 152 108 169 88 Z" fill="#ffffff" {...ST} />
        <path d="M 142 96 Q 152 103 162 96" fill="#fb7185" />
      </g>

      <ExclaimGlyph cx={52} cy={62} scale={1.15} color="#f97316" className="vv-anim-float" />
      <ExclaimGlyph cx={252} cy={62} scale={1.15} color="#f97316" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  grateful: () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={174} rx={92} ry={8} />
      {/* Warm soft halo */}
      <circle cx="134" cy="96" r="64" fill="#ffe4e6" />

      {/* Sweater shoulders */}
      <path d="M 74 174 C 80 136 102 128 134 128 C 166 128 188 136 194 174 Z" fill="#f472b6" {...ST} />
      <rect x="123" y="110" width="22" height="22" rx="7" fill={SKIN_B_SHADE} {...ST} />

      {/* Slight gentle bow head with serene closed eyes */}
      <g transform="rotate(5 134 78)">
        <ellipse cx="102" cy="80" rx="6" ry="9.5" fill={SKIN_B_SHADE} {...ST} />
        <ellipse cx="166" cy="80" rx="6" ry="9.5" fill={SKIN_B_SHADE} {...ST} />
        <ellipse cx="134" cy="78" rx="31" ry="34" fill={SKIN_B} {...ST} />
        <HairCrown cx={134} cy={78} variant={4} fill={HAIR_DARK} />
        <path d="M 115 78 Q 122 84 129 78" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 139 78 Q 146 84 153 78" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="113" cy="87" rx="6" ry="3.5" fill="#fb7185" opacity="0.6" />
        <ellipse cx="155" cy="87" rx="6" ry="3.5" fill="#fb7185" opacity="0.6" />
        <path d="M 123 92 Q 134 100 145 92" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Both hands pressed warmly over chest/heart */}
      <path d="M 92 162 L 124 144 M 176 162 L 144 144" stroke="#ec4899" strokeWidth="12" strokeLinecap="round" />
      <circle cx="127" cy="143" r="8.5" fill={SKIN_B} {...ST} />
      <circle cx="141" cy="143" r="8.5" fill={SKIN_B} {...ST} />

      {/* Glowing grateful heart + flower bouquet gift on right */}
      <HeartGlyph cx={134} cy={126} r={10} fill="#fb7185" stroke="#be123c" className="vv-anim-heartbeat" />
      <g className="vv-box vv-anim-float">
        <polygon points="222,158 206,110 250,110 234,158" fill="#fde68a" {...ST} />
        <circle cx="218" cy="104" r="9" fill="#fb7185" {...ST_THIN} />
        <circle cx="238" cy="104" r="9" fill="#f472b6" {...ST_THIN} />
        <circle cx="228" cy="96" r="10" fill="#fbbf24" {...ST_THIN} />
        <HeartGlyph cx={228} cy={62} r={9} fill="#f43f5e" stroke="#9f1239" className="vv-anim-heartbeat" />
      </g>
    </VocabSvgCanvas>
  ),

  happy: () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Warm concentric sunshine rings */}
      <circle cx="152" cy="94" r="72" fill="#fef08a" opacity="0.45" className="vv-box vv-anim-rays" />
      <circle cx="152" cy="94" r="54" fill="#fde047" opacity="0.35" />
      <GroundShadow cx={152} cy={174} rx={84} ry={8} />

      {/* Warm everyday happy portrait */}
      <path d="M 92 174 C 98 138 120 130 152 130 C 184 130 206 138 212 174 Z" fill="#3b82f6" {...ST} />
      <path d="M 136 130 Q 152 144 168 130" fill="#dbeafe" {...ST_THIN} />
      <rect x="141" y="112" width="22" height="22" rx="7" fill={SKIN_A_SHADE} {...ST} />

      <ellipse cx="118" cy="82" rx="6.5" ry="10" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="186" cy="82" rx="6.5" ry="10" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="152" cy="80" rx="33" ry="36" fill={SKIN_A} {...ST} />
      <HairCrown cx={152} cy={80} variant={0} fill={HAIR_DARK} />

      {/* Happy curved eyes & warm broad smile */}
      <path d="M 131 78 Q 139 70 147 78" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 157 78 Q 165 70 173 78" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx="129" cy="89" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.7" />
      <ellipse cx="175" cy="89" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.7" />
      <path d="M 135 92 Q 152 110 169 92 Z" fill="#ffffff" {...ST} />

      {/* Floating hearts & stars */}
      <HeartGlyph cx={72} cy={72} r={9} fill="#fb7185" stroke="#be123c" className="vv-anim-float" />
      <HeartGlyph cx={232} cy={68} r={8} fill="#f43f5e" stroke="#be123c" className="vv-anim-float-delay" />
      <StarFourPoint cx={86} cy={42} r={7} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={218} cy={40} r={7} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  interested: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Desk surface */}
      <rect x="24" y="152" width="256" height="12" rx="5" fill="#d99b66" {...ST} />

      {/* Character leaning attentively forward on left */}
      <path d="M 54 152 C 60 118 82 112 110 112 C 136 112 152 122 158 152 Z" fill="#0d9488" {...ST} />
      <rect x="102" y="96" width="20" height="20" rx="6" fill={SKIN_B_SHADE} {...ST} />
      {/* Propped arm holding chin */}
      <path d="M 118 150 L 122 112" stroke="#0f766e" strokeWidth="11" strokeLinecap="round" />
      <circle cx="122" cy="108" r="8" fill={SKIN_B} {...ST} />

      <g transform="rotate(6 114 72)">
        <ellipse cx="84" cy="74" rx="6" ry="9" fill={SKIN_B_SHADE} {...ST} />
        <ellipse cx="114" cy="72" rx="30" ry="32" fill={SKIN_B} {...ST} />
        <HairCrown cx={114} cy={72} rx={29} ry={32} variant={2} fill={HAIR_DARK} />
        {/* Focused bright eyes looking right */}
        <circle cx="106" cy="72" r="4.5" fill={INK} />
        <circle cx="107.8" cy="70.8" r="1.5" fill="#ffffff" />
        <circle cx="129" cy="72" r="4.5" fill={INK} />
        <circle cx="130.8" cy="70.8" r="1.5" fill="#ffffff" />
        <path d="M 99 61 Q 106 56 113 61 M 122 61 Q 129 56 136 61" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M 109 86 Q 119 92 128 85" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Open book + terrestrial globe on desk */}
      <path d="M 164 152 L 194 140 L 224 152 Z" fill="#ffffff" {...ST} />
      <path d="M 194 140 L 194 152" stroke={INK} strokeWidth="2" />
      <g className="vv-box vv-anim-float">
        <circle cx="242" cy="108" r="24" fill="#38bdf8" {...ST} />
        <path d="M 230 94 Q 242 98 246 110 Q 236 120 228 114 Z" fill="#4ade80" />
        <path d="M 250 96 Q 260 104 254 120 Z" fill="#4ade80" />
        <path d="M 222 86 A 30 30 0 0 0 256 134" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      </g>
      <line x1="242" y1="138" x2="242" y2="152" stroke="#64748b" strokeWidth="3.5" />
      <line x1="228" y1="152" x2="256" y2="152" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />

      {/* Engaged attention lightbulb spark */}
      <g className="vv-box vv-anim-twinkle">
        <circle cx="168" cy="44" r="11" fill="#fde047" {...ST_THIN} />
        <rect x="164" y="54" width="8" height="5" rx="2" fill="#94a3b8" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  intrigued: () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={173} rx={98} ry={8} />

      {/* Character on left stroking chin with one raised eyebrow */}
      <path d="M 50 172 C 56 138 76 130 106 130 C 136 130 156 138 162 172 Z" fill="#6366f1" {...ST} />
      <rect x="95" y="112" width="22" height="20" rx="7" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="75" cy="82" rx="6" ry="9" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="106" cy="80" rx="30" ry="34" fill={SKIN_A} {...ST} />
      <HairCrown cx={106} cy={80} rx={29} ry={34} variant={0} fill={HAIR_NAVY} />

      {/* One eyebrow flat, one arched high in intrigue */}
      <line x1="88" y1="68" x2="101" y2="69" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 111 66 Q 119 57 127 64" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="96" cy="78" r="3.8" fill={INK} />
      <circle cx="119" cy="78" r="4.2" fill={INK} />
      <path d="M 98 94 Q 110 98 118 91" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Hand stroking chin */}
      <path d="M 122 162 L 116 114" stroke="#4f46e5" strokeWidth="11" strokeLinecap="round" />
      <circle cx="114" cy="109" r="8" fill={SKIN_A} {...ST} />

      {/* Mysterious ornate chest with glowing keyhole on right */}
      <circle cx="228" cy="118" r="36" fill="none" stroke="#a855f7" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <rect x="190" y="106" width="76" height="52" rx="8" fill="#7c3aed" {...ST} />
      <path d="M 190 116 Q 228 92 266 116 Z" fill="#8b5cf6" {...ST} />
      <rect x="190" y="116" width="76" height="7" fill="#fbbf24" {...ST_THIN} />
      {/* Glowing keyhole */}
      <circle cx="228" cy="132" r="7" fill="#fef08a" {...ST_THIN} />
      <polygon points="225,136 231,136 233,148 223,148" fill="#fef08a" {...ST_THIN} />

      <QuestionGlyph cx={176} cy={62} scale={0.95} color="#7c3aed" className="vv-anim-float" />
      <ExclaimGlyph cx={194} cy={58} scale={0.95} color="#f59e0b" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  lucky: () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <GroundShadow cx={152} cy={173} rx={94} ry={8} />
      {/* Soft rainbow ribbon behind */}
      <path d="M 38 148 Q 152 38 266 148" fill="none" stroke="#fde047" strokeWidth="14" strokeLinecap="round" opacity="0.5" />
      <path d="M 48 154 Q 152 54 256 154" fill="none" stroke="#86efac" strokeWidth="10" strokeLinecap="round" opacity="0.55" />

      {/* Happy lucky character */}
      <path d="M 68 172 C 74 138 96 130 126 130 C 156 130 178 138 184 172 Z" fill="#16a34a" {...ST} />
      <rect x="115" y="112" width="22" height="20" rx="7" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="94" cy="82" rx="6" ry="9" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="158" cy="82" rx="6" ry="9" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="126" cy="80" rx="31" ry="34" fill={SKIN_A} {...ST} />
      <HairCrown cx={126} cy={80} variant={1} fill={HAIR_GOLD} />
      <path d="M 108 78 Q 115 70 122 78 M 130 78 Q 137 70 144 78" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 112 91 Q 126 105 140 91 Z" fill="#ffffff" {...ST_THIN} />

      {/* Giant 4-leaf clover held up on the right */}
      <g className="vv-box vv-anim-float">
        <path d="M 224 110 Q 222 142 212 158" fill="none" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <HeartGlyph cx={224} cy={84} r={13} fill="#22c55e" stroke="#14532d" />
        <g transform="rotate(90 224 102)">
          <HeartGlyph cx={224} cy={84} r={13} fill="#4ade80" stroke="#14532d" />
        </g>
        <g transform="rotate(180 224 102)">
          <HeartGlyph cx={224} cy={84} r={13} fill="#22c55e" stroke="#14532d" />
        </g>
        <g transform="rotate(270 224 102)">
          <HeartGlyph cx={224} cy={84} r={13} fill="#4ade80" stroke="#14532d" />
        </g>
        <circle cx="224" cy="102" r="5" fill="#16a34a" />
      </g>

      <StarFourPoint cx={200} cy={56} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={256} cy={68} r={7} fill="#f59e0b" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={66} cy={62} r={7} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  pleased: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={173} rx={96} ry={8} />

      {/* Content character on left giving a warm thumbs-up */}
      <path d="M 56 172 C 62 138 84 130 114 130 C 144 130 166 138 172 172 Z" fill="#2563eb" {...ST} />
      <rect x="103" y="112" width="22" height="20" rx="7" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="82" cy="82" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="146" cy="82" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="114" cy="80" rx="31" ry="34" fill={SKIN_C} {...ST} />
      <HairCrown cx={114} cy={80} variant={2} fill={HAIR_DARK} />

      {/* Warm satisfied closed eyes + gentle smile */}
      <path d="M 96 79 Q 103 73 110 79 M 118 79 Q 125 73 132 79" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 101 93 Q 114 102 127 93" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      {/* Connected arm + crisp thumbs-up hand */}
      <g className="vv-box vv-anim-float">
        <path d="M 146 154 Q 160 146 165 130" fill="none" stroke="#1d4ed8" strokeWidth="11" strokeLinecap="round" />
        <rect x="157" y="114" width="18" height="19" rx="6.5" fill={SKIN_C} {...ST} />
        <path d="M 161 116 L 163 102 C 164 98 171 99 170 104 L 168 116 Z" fill={SKIN_C} {...ST} />
        <line x1="170" y1="120" x2="175" y2="120" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        <line x1="170" y1="126" x2="175" y2="126" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Completed result card with green checkmarks & gold seal */}
      <rect x="194" y="42" width="76" height="104" rx="10" fill="#ffffff" {...ST} />
      {[64, 88, 112].map((y) => (
        <g key={y}>
          <circle cx="212" cy={y} r="7" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.8" />
          <path d={`M 208.5 ${y} L 211 ${y + 2.5} L 215.5 ${y - 2.5}`} fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="226" y1={y} x2="256" y2={y} stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="256" cy="134" r="12" fill="#fbbf24" {...ST_THIN} />
      <StarFourPoint cx={256} cy={134} r={6} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  proud: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={174} rx={100} ry={8} />

      {/* Character with puffed chest wearing #1 ribbon medal */}
      <path d="M 66 174 C 72 134 96 126 130 126 C 164 126 188 134 194 174 Z" fill="#dc2626" {...ST} />
      {/* Blue V-ribbon & gold medal on chest */}
      <path d="M 116 128 L 130 152 L 144 128" fill="none" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="130" cy="155" r="10" fill="#fbbf24" {...ST} />
      <line x1="130" y1="150" x2="130" y2="160" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      <rect x="119" y="108" width="22" height="22" rx="7" fill={SKIN_B_SHADE} {...ST} />
      <ellipse cx="98" cy="76" rx="6" ry="9.5" fill={SKIN_B_SHADE} {...ST} />
      <ellipse cx="162" cy="76" rx="6" ry="9.5" fill={SKIN_B_SHADE} {...ST} />
      <ellipse cx="130" cy="74" rx="31" ry="34" fill={SKIN_B} {...ST} />
      <HairCrown cx={130} cy={74} variant={0} fill={HAIR_BROWN} />

      {/* Proud closed-eye beaming expression */}
      <path d="M 112 72 Q 119 66 126 72 M 134 72 Q 141 66 148 72" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 116 86 Q 130 98 144 86 Z" fill="#ffffff" {...ST_THIN} />

      {/* Golden trophy cup on pedestal on right */}
      <rect x="206" y="144" width="54" height="28" rx="4" fill="#94a3b8" {...ST} />
      <g className="vv-box vv-anim-float">
        <path d="M 218 82 L 248 82 L 244 114 C 242 124 224 124 222 114 Z" fill="#fbbf24" {...ST} />
        <path d="M 218 88 C 206 88 206 106 220 106 M 248 88 C 260 88 260 106 246 106" fill="none" stroke="#d97706" strokeWidth="3.2" />
        <rect x="229" y="121" width="8" height="14" fill="#f59e0b" {...ST_THIN} />
        <rect x="220" y="135" width="26" height="8" rx="3" fill="#b45309" {...ST_THIN} />
      </g>
      <StarFourPoint cx={233} cy={62} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={74} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  relaxed: () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Palm leaf accents */}
      <path d="M 18 32 Q 56 26 76 52 Q 44 48 18 32 Z" fill="#4ade80" {...ST_THIN} />
      <path d="M 18 46 Q 48 48 62 72 Q 34 64 18 46 Z" fill="#22c55e" {...ST_THIN} />
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />

      {/* Hammock posts */}
      <line x1="34" y1="54" x2="34" y2="170" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />
      <line x1="270" y1="54" x2="270" y2="170" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />

      {/* Gently swaying hammock + lounging character */}
      <g className="vv-box vv-anim-float">
        <line x1="34" y1="84" x2="72" y2="108" stroke="#94a3b8" strokeWidth="2.5" />
        <line x1="270" y1="84" x2="232" y2="108" stroke="#94a3b8" strokeWidth="2.5" />
        {/* Reclining character with hands behind head */}
        <path d="M 118 112 L 196 122 L 218 106" fill="none" stroke="#0d9488" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 82 94 L 104 78 L 116 98" fill="none" stroke={SKIN_A} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="106" cy="94" r="22" fill={SKIN_A} {...ST} />
        <HairCrown cx={106} cy={95} rx={21} ry={23} variant={0} fill={HAIR_BROWN} />
        <path d="M 98 92 Q 104 97 110 92 M 113 92 Q 119 97 123 92" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M 104 103 Q 112 108 119 103" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />

        {/* Hammock cloth */}
        <path d="M 68 106 Q 152 164 236 106 Q 152 134 68 106 Z" fill="#fbbf24" {...ST} />
      </g>

      {/* Side table with steaming herbal tea */}
      <rect x="228" y="148" width="24" height="22" rx="3" fill="#d99b66" {...ST_THIN} />
      <rect x="233" y="135" width="14" height="13" rx="3" fill="#ffffff" {...ST_THIN} />
      <path d="M 237 131 Q 235 123 239 118" fill="none" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 243 131 Q 245 123 241 117" fill="none" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  thrilled: () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Rushing wind speed lines */}
      <line x1="28" y1="42" x2="78" y2="54" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="20" y1="74" x2="66" y2="84" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" className="vv-anim-slide-left" />

      {/* Steep roller coaster track & struts */}
      <path d="M 16 122 Q 148 118 288 176" fill="none" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      <path d="M 16 134 Q 148 130 288 188" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      {[56, 108, 160, 212, 260].map((x, idx) => (
        <line key={x} x1={x} y1={124 + idx * 10} x2={x - 10} y2="192" stroke="#94a3b8" strokeWidth="3" />
      ))}

      {/* Tilted coaster car + thrilled rider with hands high */}
      <g className="vv-box vv-anim-bounce">
        <g transform="rotate(14 156 112)">
          {/* Raised arms */}
          <path d="M 134 94 L 114 50 M 174 94 L 196 50" stroke="#8b5cf6" strokeWidth="11" strokeLinecap="round" />
          <circle cx="113" cy="47" r="7.5" fill={SKIN_A} {...ST_THIN} />
          <circle cx="197" cy="47" r="7.5" fill={SKIN_A} {...ST_THIN} />

          {/* Rider head & torso */}
          <rect x="134" y="88" width="40" height="30" rx="8" fill="#8b5cf6" {...ST} />
          <circle cx="154" cy="64" r="23" fill={SKIN_A} {...ST} />
          <HairCrown cx={154} cy={65} rx={22} ry={24} variant={3} fill={HAIR_AUBURN} />
          <circle cx="145" cy="63" r="4.2" fill={INK} />
          <circle cx="163" cy="63" r="4.2" fill={INK} />
          <path d="M 143 72 Q 154 86 165 72 Z" fill="#ef4444" {...ST_THIN} />

          {/* Red coaster car + safety lap bar */}
          <path d="M 108 102 L 208 102 L 200 134 L 114 134 Z" fill="#ef4444" {...ST} />
          <path d="M 114 114 L 204 114" stroke="#fde047" strokeWidth="5" strokeLinecap="round" />
          <circle cx="128" cy="136" r="7" fill="#334155" {...ST_THIN} />
          <circle cx="186" cy="136" r="7" fill="#334155" {...ST_THIN} />
        </g>
      </g>

      <StarFourPoint cx={236} cy={46} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={262} cy={72} r={7} fill="#f97316" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Anger, irritation, and frustration (6 terms)
     ======================================================================== */

  angry: (uid) => (
    <VocabSvgCanvas bg="#fef2f2">
      <defs>
        <linearGradient id={`${uid}-flush`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="65%" stopColor={SKIN_A} />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={174} rx={86} ry={8} />

      {/* Heat steam puffs rising above */}
      <path d="M 104 42 Q 98 28 106 18" fill="none" stroke="#f87171" strokeWidth="3" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 200 42 Q 206 28 198 18" fill="none" stroke="#f87171" strokeWidth="3" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Shoulders + clenched fists */}
      <path d="M 90 174 C 96 138 118 130 152 130 C 186 130 208 138 214 174 Z" fill="#dc2626" {...ST} />
      <rect x="141" y="112" width="22" height="22" rx="7" fill={SKIN_A_SHADE} {...ST} />
      <g className="vv-box vv-anim-shiver">
        <circle cx="88" cy="150" r="12" fill={SKIN_A} {...ST} />
        <circle cx="216" cy="150" r="12" fill={SKIN_A} {...ST} />
      </g>

      {/* Flushed angry head */}
      <ellipse cx="118" cy="84" rx="6.5" ry="10" fill="#fca5a5" {...ST} />
      <ellipse cx="186" cy="84" rx="6.5" ry="10" fill="#fca5a5" {...ST} />
      <ellipse cx="152" cy="82" rx="33" ry="36" fill={`url(#${uid}-flush)`} {...ST} />
      <HairCrown cx={152} cy={82} variant={0} fill={HAIR_DARK} />

      {/* Sharp V-furrowed eyebrows & glaring eyes */}
      <path d="M 129 69 L 146 77 M 175 69 L 158 77" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="139" cy="81" r="4" fill={INK} />
      <circle cx="165" cy="81" r="4" fill={INK} />
      {/* Clenched teeth grimace */}
      <rect x="135" y="95" width="34" height="11" rx="5" fill="#ffffff" {...ST} />
      <line x1="136" y1="100.5" x2="168" y2="100.5" stroke={INK} strokeWidth="1.6" />
      <line x1="146" y1="95" x2="146" y2="106" stroke={INK} strokeWidth="1.5" />
      <line x1="158" y1="95" x2="158" y2="106" stroke={INK} strokeWidth="1.5" />

      <AngerVein cx={182} cy={54} r={10} color="#ef4444" className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  annoyed: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={136} cy={174} rx={84} ry={8} />

      {/* Dotted looping fly trail */}
      <path
        d="M 190 92 C 204 54 258 56 254 88 C 250 112 210 108 216 82 C 222 58 268 68 264 102"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="1.8"
        strokeDasharray="4 4"
      />

      {/* Character rolling half-lidded eyes at pesky bug */}
      <path d="M 76 174 C 82 138 104 130 136 130 C 168 130 190 138 196 174 Z" fill="#64748b" {...ST} />
      <rect x="125" y="112" width="22" height="22" rx="7" fill={SKIN_B_SHADE} {...ST} />
      <ellipse cx="103" cy="82" rx="6" ry="9.5" fill={SKIN_B_SHADE} {...ST} />
      <ellipse cx="169" cy="82" rx="6" ry="9.5" fill={SKIN_B_SHADE} {...ST} />
      <ellipse cx="136" cy="80" rx="32" ry="35" fill={SKIN_B} {...ST} />
      <HairCrown cx={136} cy={80} variant={2} fill={HAIR_BROWN} />

      {/* Half-lidded eye-roll sideways toward the fly */}
      <ellipse cx="122" cy="79" rx="6.5" ry="5.5" fill="#ffffff" {...ST_THIN} />
      <circle cx="125" cy="80" r="2.8" fill={INK} />
      <path d="M 115 76 L 129 76" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      <ellipse cx="150" cy="79" rx="6.5" ry="5.5" fill="#ffffff" {...ST_THIN} />
      <circle cx="153" cy="80" r="2.8" fill={INK} />
      <path d="M 143 76 L 157 76" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      {/* Flat crooked unamused mouth */}
      <path d="M 124 98 L 149 95" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      {/* Buzzing fly */}
      <g className="vv-box vv-anim-wave">
        <ellipse cx="222" cy="76" rx="5" ry="8" transform="rotate(-30 222 76)" fill="#dbeafe" stroke="#64748b" strokeWidth="1.4" />
        <ellipse cx="230" cy="76" rx="5" ry="8" transform="rotate(30 230 76)" fill="#dbeafe" stroke="#64748b" strokeWidth="1.4" />
        <ellipse cx="226" cy="82" rx="5.5" ry="4" fill="#1e293b" />
      </g>
    </VocabSvgCanvas>
  ),

  frustrated: () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Desk surface */}
      <rect x="20" y="152" width="264" height="12" rx="5" fill="#d99b66" {...ST} />

      {/* Character pulling/ruffling own hair in frustration */}
      <path d="M 56 152 C 62 120 82 114 110 114 C 138 114 158 120 164 152 Z" fill="#ea580c" {...ST} />
      <g className="vv-box vv-anim-shiver">
        {/* Raised elbows grabbing hair */}
        <path d="M 74 130 L 60 76 L 82 64" fill="none" stroke="#ea580c" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 146 130 L 160 76 L 138 64" fill="none" stroke="#ea580c" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="83" cy="64" r="7.5" fill={SKIN_A} {...ST_THIN} />
        <circle cx="137" cy="64" r="7.5" fill={SKIN_A} {...ST_THIN} />

        <ellipse cx="110" cy="82" rx="29" ry="32" fill={SKIN_A} {...ST} />
        <HairCrown cx={110} cy={82} rx={28} ry={32} variant={3} fill={HAIR_DARK} />
        <path d="M 93 74 L 105 79 M 127 74 L 115 79" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="99" cy="83" r="3.2" fill={INK} />
        <circle cx="121" cy="83" r="3.2" fill={INK} />
        <path d="M 97 96 L 103 93 L 110 97 L 117 93 L 123 96" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Laptop with warning icon + tangled scribble + crumpled paper balls */}
      <polygon points="196,108 258,108 252,148 190,148" fill="#cbd5e1" {...ST} />
      <rect x="176" y="146" width="84" height="6" rx="3" fill="#64748b" {...ST_THIN} />
      <polygon points="225,116 213,138 237,138" fill="#fef08a" stroke="#dc2626" strokeWidth="2" strokeLinejoin="round" />
      <ExclaimGlyph cx={225} cy={130} scale={0.62} color="#dc2626" />

      {/* Tangled frustration knot above laptop */}
      <path
        d="M 196 68 C 212 48 242 54 226 74 C 210 92 254 86 244 64 C 234 44 198 84 218 88"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="168" cy="146" r="6" fill="#ffffff" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  furious: (uid) => (
    <VocabSvgCanvas bg="#fff1f2">
      <defs>
        <linearGradient id={`${uid}-fury`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="85%" stopColor="#fca5a5" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={176} rx={94} ry={8} />

      {/* Volcanic flames erupting behind head */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 96 116 C 84 78 102 44 118 28 L 128 50 L 152 14 L 174 50 L 188 26 C 204 44 220 78 208 116 Z"
          fill="#f97316"
          stroke="#c2410c"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M 112 114 C 106 84 120 60 132 46 L 142 62 L 152 34 L 164 62 L 174 46 C 186 62 198 84 192 114 Z"
          fill="#fbbf24"
        />
      </g>

      {/* Steam jets blasting horizontally from both ears */}
      <g className="vv-box vv-anim-slide-left">
        <path d="M 104 88 L 62 80 L 62 96 Z" fill="#e2e8f0" />
        <circle cx="54" cy="88" r="11" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.8" />
        <circle cx="42" cy="82" r="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.8" />
      </g>
      <g className="vv-box vv-anim-slide-right">
        <path d="M 200 88 L 242 80 L 242 96 Z" fill="#e2e8f0" />
        <circle cx="250" cy="88" r="11" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.8" />
        <circle cx="262" cy="82" r="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.8" />
      </g>

      {/* Shoulders + roaring crimson head */}
      <path d="M 92 174 C 98 140 120 132 152 132 C 184 132 206 140 212 174 Z" fill="#991b1b" {...ST} />
      <g className="vv-box vv-anim-shiver">
        <ellipse cx="152" cy="88" rx="34" ry="37" fill={`url(#${uid}-fury)`} {...ST} />
        <HairCrown cx={152} cy={88} rx={33} ry={37} variant={3} fill={HAIR_DARK} />
        {/* Deeply angled brows + glowing white怒 eyes */}
        <path d="M 126 72 L 147 84 M 178 72 L 157 84" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
        <ellipse cx="138" cy="86" rx="6" ry="4.5" fill="#ffffff" {...ST_THIN} />
        <ellipse cx="166" cy="86" rx="6" ry="4.5" fill="#ffffff" {...ST_THIN} />
        {/* Roaring open mouth with sharp teeth */}
        <path d="M 132 100 Q 152 94 172 100 L 170 116 Q 152 120 134 116 Z" fill="#7f1d1d" {...ST} />
        <path d="M 135 100 L 169 100 L 167 105 L 137 105 Z" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  irritated: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={128} cy={174} rx={84} ry={8} />

      {/* Loud ringing alarm bell on right emitting jagged noise waves */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 222 86 A 20 20 0 0 1 262 86 L 268 104 L 216 104 Z" fill="#f59e0b" {...ST} />
        <circle cx="242" cy="108" r="5" fill={INK} />
        <circle cx="242" cy="63" r="4" fill="#ef4444" {...ST_THIN} />
      </g>
      <path d="M 204 72 L 194 78 L 202 86 L 190 92" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="vv-box vv-anim-rays" />
      <path d="M 212 96 L 200 102 L 208 110 L 196 116" fill="none" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="vv-box vv-anim-rays" />

      {/* Character wincing & pressing fingers to temple */}
      <path d="M 66 174 C 72 138 94 130 124 130 C 154 130 176 138 182 174 Z" fill="#0284c7" {...ST} />
      <rect x="113" y="112" width="22" height="20" rx="7" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="92" cy="84" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="156" cy="84" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="124" cy="82" rx="31" ry="34" fill={SKIN_C} {...ST} />
      <HairCrown cx={124} cy={82} variant={0} fill={HAIR_DARK} />

      {/* Wincing shut eye on noisy side, half-squint on left */}
      <path d="M 105 79 L 116 82 L 106 86" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 142 78 L 131 82 L 142 86" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 112 98 Q 124 93 136 99" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />

      {/* Hand pressed to temple */}
      <path d="M 80 148 L 72 96 L 92 80" fill="none" stroke="#0369a1" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="94" cy="79" r="7.5" fill={SKIN_C} {...ST_THIN} />
      <AngerVein cx={152} cy={56} r={8} color="#f97316" className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  mad: () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={174} rx={88} ry={8} />

      {/* Sharp anger sparks */}
      <polygon points="72,46 61,68 71,68 64,86 82,62 72,62" fill="#fb923c" stroke="#c2410c" strokeWidth="1.6" strokeLinejoin="round" className="vv-box vv-anim-twinkle" />
      <polygon points="234,46 223,68 233,68 226,86 244,62 234,62" fill="#fb923c" stroke="#c2410c" strokeWidth="1.6" strokeLinejoin="round" className="vv-box vv-anim-twinkle-2" />

      {/* Torso + tense raised fists */}
      <path d="M 90 174 C 96 138 118 130 152 130 C 186 130 208 138 214 174 Z" fill="#9f1239" {...ST} />
      <path d="M 102 156 L 86 134 M 202 156 L 218 134" fill="none" stroke="#881337" strokeWidth="11" strokeLinecap="round" />
      <rect x="76" y="122" width="18" height="17" rx="6" fill={SKIN_A} {...ST} />
      <rect x="210" y="122" width="18" height="17" rx="6" fill={SKIN_A} {...ST} />

      <rect x="141" y="112" width="22" height="22" rx="7" fill={SKIN_A_SHADE} {...ST} />

      {/* Flushed scowling head shaking with anger */}
      <g className="vv-box vv-anim-shiver">
        <ellipse cx="118" cy="84" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
        <ellipse cx="186" cy="84" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
        <ellipse cx="152" cy="84" rx="32" ry="35" fill={SKIN_A} {...ST} />
        <HairCrown cx={152} cy="84" variant={3} fill={HAIR_DARK} />

        {/* Hot flushed cheeks */}
        <ellipse cx="131" cy="91" rx="7.5" ry="4.5" fill="#fb7185" opacity="0.55" />
        <ellipse cx="173" cy="91" rx="7.5" ry="4.5" fill="#fb7185" opacity="0.55" />

        {/* Sharp angry V-brows & glaring eyes */}
        <path d="M 129 69 L 146 76 M 175 69 L 158 76" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="138" cy="81" r="4" fill={INK} />
        <circle cx="166" cy="81" r="4" fill={INK} />

        {/* Tight angry scowl */}
        <path d="M 136 102 Q 152 91 168 102" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <AngerVein cx={180} cy={52} r={8} color="#ef4444" className="vv-anim-heartbeat" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Sadness, disappointment, and jealousy (9 terms)
     ======================================================================== */

  depressed: () => (
    <VocabSvgCanvas bg="#e2e8f0">
      <GroundShadow cx={152} cy={172} rx={78} ry={8} opacity={0.14} />

      {/* Heavy dark cloud hovering directly overhead */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 104 54 C 104 38 122 30 136 38 C 146 24 172 26 178 40 C 194 40 202 52 196 64 L 106 64 C 96 62 96 54 104 54 Z"
          fill="#475569"
          {...ST}
        />
        <line x1="126" y1="68" x2="122" y2="80" stroke="#64748b" strokeWidth="2" strokeLinecap="round" className="vv-anim-rain" />
        <line x1="152" y1="70" x2="148" y2="82" stroke="#64748b" strokeWidth="2" strokeLinecap="round" className="vv-anim-rain-2" />
        <line x1="176" y1="68" x2="172" y2="80" stroke="#64748b" strokeWidth="2" strokeLinecap="round" className="vv-anim-rain-3" />
      </g>

      {/* Curled-up figure hugging knees on floor, head bowed low */}
      <path d="M 108 168 C 104 130 122 114 148 118 C 174 122 186 144 184 168 Z" fill="#64748b" {...ST} />
      {/* Drawn-up knees */}
      <rect x="148" y="128" width="38" height="40" rx="16" fill="#334155" {...ST} />
      {/* Bowed head resting against knees */}
      <circle cx="144" cy="112" r="22" fill={SKIN_A} {...ST} />
      <path d="M 122 108 C 122 86 164 84 166 108 Q 144 98 122 108 Z" fill={HAIR_NAVY} {...ST} />
      <path d="M 146 116 Q 152 120 158 116" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* Arms wrapping around shins */}
      <path d="M 122 138 Q 156 150 186 144" fill="none" stroke="#475569" strokeWidth="11" strokeLinecap="round" />
      <circle cx="186" cy="144" r="6.5" fill={SKIN_A} {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  disappointed: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={173} rx={98} ry={8} />

      {/* Slumped character holding an empty waffle cone */}
      <path d="M 56 174 C 64 142 84 134 114 134 C 144 134 164 142 172 174 Z" fill="#60a5fa" {...ST} />
      <rect x="103" y="116" width="22" height="20" rx="7" fill={SKIN_B_SHADE} {...ST} />
      <g transform="rotate(6 114 84)">
        <ellipse cx="83" cy="86" rx="6" ry="9" fill={SKIN_B_SHADE} {...ST} />
        <ellipse cx="114" cy="84" rx="30" ry="33" fill={SKIN_B} {...ST} />
        <HairCrown cx={114} cy={84} rx={29} ry={33} variant={0} fill={HAIR_BROWN} />
        {/* Drooping disappointed brows & eyes looking down at fallen scoop */}
        <path d="M 96 72 L 109 68 M 134 72 L 121 68" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="105" cy="82" r="3.4" fill={INK} />
        <circle cx="127" cy="82" r="3.4" fill={INK} />
        <path d="M 104 98 Q 115 90 126 98" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Connected arm + hand holding empty waffle cone */}
      <path d="M 152 150 Q 172 144 188 128" fill="none" stroke="#3b82f6" strokeWidth="11" strokeLinecap="round" />
      <polygon points="184,110 208,110 196,144" fill="#eab308" {...ST} />
      <line x1="189" y1="118" x2="203" y2="118" stroke="#a16207" strokeWidth="1.4" />
      <line x1="191" y1="126" x2="201" y2="126" stroke="#a16207" strokeWidth="1.4" />
      <ellipse cx="192" cy="127" rx="8.5" ry="6.5" fill={SKIN_B} {...ST_THIN} />

      {/* Splat! Fallen strawberry ice-cream scoop melting on ground */}
      <ellipse cx="228" cy="166" rx="28" ry="8" fill="#fda4af" stroke="#e11d48" strokeWidth="1.8" />
      <path d="M 212 164 A 16 15 0 0 1 244 164 Z" fill="#fb7185" {...ST} />
      <DirectionArrow x1={210} y1={108} x2={224} y2={144} color="#94a3b8" width={2.4} head={6} className="vv-box vv-anim-slide-down" />
    </VocabSvgCanvas>
  ),

  jealous: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={174} rx={108} ry={8} />

      {/* Green prickly envy aura around left character */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 52 154 C 42 114 54 62 76 44 L 86 58 L 102 36 L 118 58 L 132 46 C 150 66 158 114 148 154 Z"
          fill="#86efac"
          opacity="0.55"
        />
      </g>

      {/* Envious character on left with crossed arms & emerald glare */}
      <path d="M 54 174 C 60 140 80 132 104 132 C 128 132 148 140 154 174 Z" fill="#15803d" {...ST} />
      <path d="M 70 154 L 138 154 M 74 162 L 134 162" stroke="#14532d" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="104" cy="86" rx="29" ry="32" fill={SKIN_A} {...ST} />
      <HairCrown cx={104} cy={86} rx={28} ry={32} variant={2} fill={HAIR_DARK} />
      <path d="M 88 75 L 102 80 M 124 75 L 110 80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="95" cy="84" rx="5.5" ry="4" fill="#ffffff" {...ST_THIN} />
      <circle cx="98" cy="84" r="2.8" fill="#16a34a" />
      <ellipse cx="117" cy="84" rx="5.5" ry="4" fill="#ffffff" {...ST_THIN} />
      <circle cx="120" cy="84" r="2.8" fill="#16a34a" />
      <path d="M 94 100 Q 104 94 114 100" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* Right character happily holding a giant sparkling crown/trophy */}
      <path d="M 192 174 C 198 144 214 136 236 136 C 258 136 274 144 280 174 Z" fill="#3b82f6" {...ST} />
      <ellipse cx="236" cy="94" rx="25" ry="28" fill={SKIN_C} {...ST} />
      <HairCrown cx={236} cy={94} rx={24} ry={28} variant={1} fill={HAIR_BROWN} />
      <path d="M 224 92 Q 229 87 234 92 M 240 92 Q 245 87 250 92" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 227 104 Q 236 112 245 104" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Giant golden diamond/gem held by right figure */}
      <polygon points="184,96 196,82 212,82 224,96 204,122" fill="#fde047" {...ST} />
      <StarFourPoint cx={182} cy={74} r={7} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  lonely: (uid) => (
    <VocabSvgCanvas bg="#e0e7ff">
      <defs>
        <linearGradient id={`${uid}-lamp`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Distant twilight streetlamp cone */}
      <polygon points="88,42 36,168 140,168" fill={`url(#${uid}-lamp)`} />
      <line x1="52" y1="28" x2="52" y2="168" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <path d="M 52 28 Q 74 20 88 38" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="88" cy="40" rx="8" ry="4" fill="#fde047" {...ST_THIN} />

      <GroundShadow cx={166} cy={170} rx={106} ry={7} opacity={0.12} />

      {/* Wide empty park bench stretching across right */}
      <rect x="74" y="122" width="194" height="9" rx="3" fill="#b47b4c" {...ST} />
      <rect x="74" y="135" width="194" height="9" rx="3" fill="#b47b4c" {...ST} />
      <rect x="68" y="146" width="206" height="8" rx="3" fill="#85532c" {...ST} />
      <line x1="88" y1="154" x2="88" y2="170" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="254" y1="154" x2="254" y2="170" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />

      {/* Small solitary figure sitting all alone on far-left end */}
      <rect x="94" y="146" width="10" height="22" rx="4" fill="#1e3a8a" {...ST_THIN} />
      <rect x="106" y="146" width="10" height="22" rx="4" fill="#1e3a8a" {...ST_THIN} />
      <path d="M 90 146 C 90 118 100 112 106 112 C 114 112 122 118 122 146 Z" fill="#3b82f6" {...ST} />
      <circle cx="106" cy="96" r="15" fill={SKIN_A} {...ST} />
      <path d="M 91 94 C 91 78 121 78 121 94 Q 106 86 91 94 Z" fill={HAIR_DARK} {...ST_THIN} />
      <circle cx="102" cy="98" r="1.8" fill={INK} />
      <circle cx="111" cy="98" r="1.8" fill={INK} />
      <path d="M 102 105 Q 106 102 111 105" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />

      {/* Drifting autumn leaf across empty bench space */}
      <g className="vv-box vv-anim-wave">
        <ellipse cx="216" cy="112" rx="7" ry="4" transform="rotate(-24 216 112)" fill="#94a3b8" />
      </g>
    </VocabSvgCanvas>
  ),

  miserable: () => (
    <VocabSvgCanvas bg="#cbd5e1">
      {/* Puddle on ground */}
      <ellipse cx="144" cy="172" rx="92" ry="9" fill="#93c5fd" stroke="#60a5fa" strokeWidth="1.6" />

      {/* Pouring cold rain */}
      {[56, 98, 144, 192, 238].map((x, idx) => (
        <line
          key={x}
          x1={x}
          y1="22"
          x2={x - 10}
          y2="46"
          stroke="#3b82f6"
          strokeWidth="2.4"
          strokeLinecap="round"
          className={idx % 2 === 0 ? 'vv-anim-rain' : 'vv-anim-rain-2'}
        />
      ))}

      {/* Shivering drenched character with inside-out broken umbrella */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 80 172 C 86 138 106 130 134 130 C 162 130 182 138 188 172 Z" fill="#475569" {...ST} />
        <rect x="123" y="112" width="22" height="20" rx="7" fill={SKIN_A_SHADE} {...ST} />
        <ellipse cx="134" cy="84" rx="31" ry="34" fill={SKIN_A} {...ST} />
        {/* Wet drooping hair strands */}
        <path d="M 102 78 C 102 46 166 46 166 78 L 162 94 L 154 74 L 142 88 L 134 72 L 122 88 L 110 74 L 105 94 Z" fill={HAIR_DARK} {...ST} />
        <path d="M 116 79 L 127 75 M 152 79 L 141 75" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="122" cy="84" r="3.4" fill={INK} />
        <circle cx="146" cy="84" r="3.4" fill={INK} />
        {/* Quivering miserable mouth */}
        <path d="M 120 102 Q 127 96 134 101 Q 141 96 148 102" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

        {/* Inside-out broken umbrella on right */}
        <line x1="178" y1="146" x2="222" y2="74" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M 196 50 Q 222 82 256 64 L 222 76 Z" fill="#ef4444" {...ST} />
      </g>
      <DropGlyph cx={106} cy={104} r={3.8} className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  sad: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={174} rx={84} ry={8} />

      <path d="M 92 174 C 98 140 120 132 152 132 C 184 132 206 140 212 174 Z" fill="#3b82f6" {...ST} />
      <rect x="141" y="114" width="22" height="22" rx="7" fill={SKIN_A_SHADE} {...ST} />

      <ellipse cx="118" cy="84" rx="6.5" ry="10" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="186" cy="84" rx="6.5" ry="10" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="152" cy="82" rx="33" ry="36" fill={SKIN_A} {...ST} />
      <HairCrown cx={152} cy={82} variant={2} fill={HAIR_NAVY} />

      {/* Sad upturned inner brows & glossy eyes */}
      <path d="M 128 73 Q 137 70 144 65 M 176 73 Q 167 70 160 65" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="138" cy="81" r="4.5" fill={INK} />
      <circle cx="139.5" cy="79.5" r="1.6" fill="#ffffff" />
      <circle cx="166" cy="81" r="4.5" fill={INK} />
      <circle cx="167.5" cy="79.5" r="1.6" fill="#ffffff" />

      {/* Downturned sad mouth */}
      <path d="M 137 102 Q 152 91 167 102" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

      {/* Falling crystal teardrop */}
      <DropGlyph cx={172} cy={95} r={5} className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  unhappy: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={152} cy={173} rx={96} ry={8} />

      {/* Character on left with clear frown */}
      <path d="M 60 172 C 66 138 88 130 118 130 C 148 130 170 138 176 172 Z" fill="#64748b" {...ST} />
      <rect x="107" y="112" width="22" height="20" rx="7" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="86" cy="82" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="150" cy="82" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="118" cy="80" rx="31" ry="34" fill={SKIN_C} {...ST} />
      <HairCrown cx={118} cy={80} variant={1} fill={HAIR_DARK} />

      <path d="M 99 70 L 111 67 M 137 70 L 125 67" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="106" cy="79" r="3.8" fill={INK} />
      <circle cx="130" cy="79" r="3.8" fill={INK} />
      <path d="M 104 98 Q 118 88 132 98" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

      {/* Drooping wilted flower in pot + crossed-out smile bubble */}
      <polygon points="212,138 248,138 242,168 218,168" fill="#b47b4c" {...ST} />
      <path d="M 230 138 C 230 112 252 106 254 122" fill="none" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
      <g className="vv-box vv-anim-float">
        <circle cx="254" cy="126" r="8" fill="#94a3b8" {...ST_THIN} />
        <circle cx="254" cy="126" r="3.5" fill="#cbd5e1" />
      </g>

      {/* Speech bubble with crossed-out happy icon */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="188" y="38" width="66" height="48" rx="14" fill="#ffffff" {...ST} />
        <polygon points="196,86 184,96 208,86" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="221" cy="62" r="14" fill="#fef08a" {...ST_THIN} />
        <path d="M 215 66 Q 221 71 227 66" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="206" y1="76" x2="236" y2="48" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  unimpressed: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={122} cy={174} rx={82} ry={8} />

      {/* Flashy magic hat & firework stars trying to impress on right */}
      <polygon points="212,146 256,146 248,112 220,112" fill="#312e81" {...ST} />
      <ellipse cx="234" cy="146" rx="30" ry="6" fill="#1e1b4b" {...ST} />
      <StarFourPoint cx={234} cy={78} r={11} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={210} cy={92} r={7} fill="#ec4899" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={258} cy={90} r={8} fill="#38bdf8" className="vv-anim-twinkle-3" />

      {/* Completely deadpan character with folded arms on left */}
      <path d="M 64 174 C 70 138 92 130 122 130 C 152 130 174 138 180 174 Z" fill="#475569" {...ST} />
      <path d="M 82 154 L 162 154 M 86 163 L 158 163" stroke="#334155" strokeWidth="6.5" strokeLinecap="round" />
      <rect x="111" y="112" width="22" height="20" rx="7" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="90" cy="82" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="154" cy="82" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="122" cy="80" rx="31" ry="34" fill={SKIN_A} {...ST} />
      <HairCrown cx={122} cy={80} variant={4} fill={HAIR_BROWN} />

      {/* Deadpan flat horizontal eyelids & flat mouth */}
      <line x1="103" y1="77" x2="118" y2="77" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="126" y1="77" x2="141" y2="77" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="111" cy="80" r="2.6" fill={INK} />
      <circle cx="134" cy="80" r="2.6" fill={INK} />
      <line x1="110" y1="96" x2="134" y2="96" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  upset: () => (
    <VocabSvgCanvas bg="#fef2f2">
      {/* Table surface with knocked-over/upset teacup spilling liquid */}
      <rect x="20" y="148" width="264" height="14" rx="5" fill="#d99b66" {...ST} />
      <ellipse cx="226" cy="148" rx="36" ry="7" fill="#78350f" opacity="0.75" />
      <DropGlyph cx={254} cy={166} r={4.5} fill="#78350f" stroke="#451a03" className="vv-anim-drip" />
      {/* Overturned teacup lying on its side */}
      <g transform="rotate(78 198 136)">
        <path d="M 186 124 L 210 124 L 206 148 L 190 148 Z" fill="#ffffff" {...ST} />
        <path d="M 210 130 C 218 130 218 142 208 142" fill="none" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Distressed upset character covering mouth/cheeks with hands */}
      <path d="M 56 148 C 62 118 82 112 112 112 C 142 112 162 118 168 148 Z" fill="#ec4899" {...ST} />
      <g className="vv-box vv-anim-shiver">
        <ellipse cx="112" cy="78" rx="30" ry="33" fill={SKIN_B} {...ST} />
        <HairCrown cx={112} cy={78} rx={29} ry={33} variant={2} fill={HAIR_DARK} />
        <path d="M 93 69 Q 100 66 106 62 M 131 69 Q 124 66 118 62" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="100" cy="76" r="4" fill={INK} />
        <circle cx="124" cy="76" r="4" fill={INK} />
        <DropGlyph cx={92} cy={88} r={3.8} />
        <path d="M 101 94 Q 112 86 123 94" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="96" cy="102" r="7.5" fill={SKIN_B} {...ST_THIN} />
        <circle cx="128" cy="102" r="7.5" fill={SKIN_B} {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Fear, worry, and stress (7 terms)
     ======================================================================== */

  anxious: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={118} cy={174} rx={82} ry={8} />

      {/* Ticking wall clock driving uneasy anticipation */}
      <AnalogClockDial cx={232} cy={78} r={36} hourAngle={300} minuteAngle={45} secondAngle={15} animateSecond />

      {/* Character wringing hands & biting lip */}
      <path d="M 60 174 C 66 138 88 130 118 130 C 148 130 170 138 176 174 Z" fill="#6366f1" {...ST} />
      <rect x="107" y="112" width="22" height="20" rx="7" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="86" cy="82" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="150" cy="82" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="118" cy="80" rx="31" ry="34" fill={SKIN_A} {...ST} />
      <HairCrown cx={118} cy={80} variant={0} fill={HAIR_BROWN} />

      <path d="M 98 69 Q 106 67 112 62 M 138 69 Q 130 67 124 62" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="107" cy="79" r="4" fill="#ffffff" {...ST_THIN} />
      <circle cx="109" cy="79" r="2.2" fill={INK} />
      <circle cx="131" cy="79" r="4" fill="#ffffff" {...ST_THIN} />
      <circle cx="133" cy="79" r="2.2" fill={INK} />
      <path d="M 106 96 Q 112 92 118 96 Q 124 100 130 95" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
      <DropGlyph cx={92} cy={72} r={3.6} className="vv-anim-drip" />

      {/* Fidgeting/wringing hands */}
      <g className="vv-box vv-anim-shiver">
        <circle cx="112" cy="148" r="9" fill={SKIN_A} {...ST} />
        <circle cx="124" cy="148" r="9" fill={SKIN_A} {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  frightened: () => (
    <VocabSvgCanvas bg="#eef2ff">
      <GroundShadow cx={124} cy={174} rx={86} ry={8} />

      {/* Sudden spider dropping on silk thread on right */}
      <line x1="232" y1="0" x2="232" y2="88" stroke="#64748b" strokeWidth="1.8" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="232" cy="94" r="11" fill="#1e293b" {...ST_THIN} />
        <path d="M 222 90 Q 208 82 206 96 M 222 96 Q 206 94 208 108 M 242 90 Q 256 82 258 96 M 242 96 Q 258 94 256 108" fill="none" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="228" cy="94" r="2" fill="#ef4444" />
        <circle cx="236" cy="94" r="2" fill="#ef4444" />
      </g>

      {/* Startled character recoiling backward with palms raised */}
      <g transform="rotate(-10 116 124)">
        <path d="M 60 174 C 66 138 88 130 118 130 C 148 130 170 138 176 174 Z" fill="#0ea5e9" {...ST} />
        <ellipse cx="118" cy="82" rx="31" ry="34" fill={SKIN_B} {...ST} />
        <HairCrown cx={118} cy={82} rx={30} ry={34} variant={3} fill={HAIR_DARK} />
        <circle cx="106" cy="80" r="6.5" fill="#ffffff" {...ST_THIN} />
        <circle cx="108" cy="80" r="2.5" fill={INK} />
        <circle cx="130" cy="80" r="6.5" fill="#ffffff" {...ST_THIN} />
        <circle cx="132" cy="80" r="2.5" fill={INK} />
        <ellipse cx="120" cy="98" rx="7" ry="9" fill="#7f1d1d" {...ST_THIN} />

        {/* Connected recoiling arms + defensive raised palms */}
        <path d="M 144 146 L 160 116 M 158 152 L 178 122" fill="none" stroke="#0284c7" strokeWidth="10" strokeLinecap="round" />
        <rect x="155" y="96" width="14" height="22" rx="7" fill={SKIN_B} {...ST} />
        <rect x="172" y="102" width="14" height="22" rx="7" fill={SKIN_B} {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  nervous: () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Stage spotlight & podium with microphone */}
      <GroundShadow cx={152} cy={176} rx={96} ry={7} />

      {/* Character behind podium with visible stomach "butterflies" + shaking speech cards */}
      <path d="M 96 154 C 100 116 120 108 152 108 C 184 108 204 116 208 154 Z" fill="#3b82f6" {...ST} />
      {/* Translucent stomach circle showing fluttering butterflies */}
      <circle cx="152" cy="134" r="16" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1.6" />
      <g className="vv-box vv-anim-float">
        <path d="M 147 132 C 141 126 141 138 147 134 C 153 138 153 126 147 132 Z" fill="#f59e0b" />
        <path d="M 158 137 C 153 132 153 142 158 139 C 163 142 163 132 158 137 Z" fill="#ec4899" />
      </g>

      <ellipse cx="152" cy="68" rx="28" ry="30" fill={SKIN_A} {...ST} />
      <HairCrown cx={152} cy={68} rx={27} ry={30} variant={0} fill={HAIR_DARK} />
      <circle cx="141" cy="67" r="3.6" fill={INK} />
      <circle cx="163" cy="67" r="3.6" fill={INK} />
      <path d="M 140 82 Q 146 78 152 82 Q 158 86 164 81" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <DropGlyph cx={182} cy={62} r={3.8} className="vv-anim-drip" />

      {/* Shaking cue cards in hand */}
      <g className="vv-box vv-anim-shiver">
        <rect x="82" y="96" width="28" height="20" rx="3" fill="#ffffff" {...ST_THIN} />
        <circle cx="96" cy="116" r="6.5" fill={SKIN_A} {...ST_THIN} />
      </g>

      {/* Wooden podium + mic */}
      <polygon points="104,146 200,146 192,180 112,180" fill="#b47b4c" {...ST} />
      <path d="M 174 146 Q 178 124 166 118" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="164" cy="117" rx="5" ry="3.5" fill="#334155" />
    </VocabSvgCanvas>
  ),

  scared: () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Spooky moonlit window on right with crooked branch shadow */}
      <rect x="198" y="26" width="76" height="92" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="3" />
      <CrescentMoon cx={246} cy={52} r={13} />
      <path d="M 274 98 L 240 86 L 226 74 M 244 88 L 228 96" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <line x1="236" y1="26" x2="236" y2="118" stroke="#475569" strokeWidth="2.4" />
      <line x1="198" y1="72" x2="274" y2="72" stroke="#475569" strokeWidth="2.4" />

      {/* Character hiding under trembling quilt blanket on left, peeking out */}
      <g className="vv-box vv-anim-shiver">
        <ellipse cx="110" cy="96" rx="32" ry="34" fill={SKIN_A} {...ST} />
        <HairCrown cx={110} cy={96} rx={31} ry={34} variant={1} fill={HAIR_BROWN} />
        {/* Wide scared eyes peeking above blanket */}
        <circle cx="98" cy="92" r="7" fill="#ffffff" {...ST_THIN} />
        <circle cx="100" cy="92" r="2.8" fill={INK} />
        <circle cx="122" cy="92" r="7" fill="#ffffff" {...ST_THIN} />
        <circle cx="124" cy="92" r="2.8" fill={INK} />

        {/* Pulled-up blanket covering mouth & body */}
        <path d="M 48 176 C 54 114 78 102 110 102 C 142 102 166 114 172 176 Z" fill="#60a5fa" {...ST} />
        <path d="M 60 118 Q 110 108 160 118" fill="none" stroke="#dbeafe" strokeWidth="6" strokeLinecap="round" />
        {/* Fingers clutching blanket rim */}
        <circle cx="88" cy="106" r="7" fill={SKIN_A} {...ST} />
        <circle cx="132" cy="106" r="7" fill={SKIN_A} {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  stressed: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <rect x="18" y="156" width="268" height="12" rx="5" fill="#94a3b8" {...ST} />

      {/* Towering stacks of paperwork on left and right */}
      {[144, 132, 120, 108, 96].map((y, i) => (
        <rect key={`l-${y}`} x={28 + (i % 2) * 3} y={y} width="46" height="11" rx="2" fill="#ffffff" {...ST_THIN} />
      ))}
      {[144, 132, 120, 108, 96, 84].map((y, i) => (
        <rect key={`r-${y}`} x={228 - (i % 2) * 3} y={y} width="46" height="11" rx="2" fill="#ffffff" {...ST_THIN} />
      ))}

      {/* Inward pressure arrows */}
      <DirectionArrow x1={62} y1={56} x2={98} y2={68} color="#ef4444" width={3.2} head={7} />
      <DirectionArrow x1={242} y1={56} x2={206} y2={68} color="#ef4444" width={3.2} head={7} />

      {/* Overwhelmed character clutching head in center */}
      <path d="M 102 156 C 108 126 126 120 152 120 C 178 120 196 126 202 156 Z" fill="#475569" {...ST} />
      <g className="vv-box vv-anim-shiver">
        <ellipse cx="152" cy="86" rx="29" ry="32" fill={SKIN_B} {...ST} />
        <HairCrown cx={152} cy={86} rx={28} ry={32} variant={3} fill={HAIR_DARK} />
        <circle cx="140" cy="86" r="5" fill="#ffffff" {...ST_THIN} />
        <circle cx="140" cy="86" r="2" fill={INK} />
        <circle cx="164" cy="86" r="5" fill="#ffffff" {...ST_THIN} />
        <circle cx="164" cy="86" r="2" fill={INK} />
        <path d="M 140 102 Q 152 94 164 102" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="121" cy="84" r="7.5" fill={SKIN_B} {...ST} />
        <circle cx="183" cy="84" r="7.5" fill={SKIN_B} {...ST} />
      </g>

      {/* Red alert notification badge */}
      <circle cx="152" cy="30" r="12" fill="#ef4444" className="vv-box vv-anim-heartbeat" />
      <ExclaimGlyph cx={152} cy={30} scale={0.75} color="#ffffff" />
    </VocabSvgCanvas>
  ),

  terrified: (uid) => (
    <VocabSvgCanvas bg="#172554">
      <defs>
        <linearGradient id={`${uid}-pallor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bfdbfe" />
          <stop offset="70%" stopColor={SKIN_A} />
        </linearGradient>
      </defs>

      {/* Jagged lightning bolt flashing in dark sky */}
      <polygon
        points="244,12 218,62 236,62 212,114 258,52 238,52"
        fill="#fde047"
        stroke="#f59e0b"
        strokeWidth="1.8"
        className="vv-box vv-anim-twinkle"
      />

      <path d="M 88 180 C 94 142 118 134 152 134 C 186 134 210 142 216 180 Z" fill="#1e3a8a" {...ST} />

      {/* Sheer terror: hair standing straight on end, pale face, hands on cheeks */}
      <g className="vv-box vv-anim-shiver">
        <path
          d="M 118 68 L 106 28 L 128 50 L 138 18 L 152 46 L 166 18 L 176 50 L 198 28 L 186 68 Z"
          fill={HAIR_DARK}
          {...ST}
        />
        <ellipse cx="152" cy="88" rx="33" ry="38" fill={`url(#${uid}-pallor)`} {...ST} />
        {/* Huge white eyes with tiny pinpoint pupils */}
        <ellipse cx="137" cy="82" rx="8.5" ry="10" fill="#ffffff" {...ST} />
        <circle cx="137" cy="82" r="2" fill={INK} />
        <ellipse cx="167" cy="82" rx="8.5" ry="10" fill="#ffffff" {...ST} />
        <circle cx="167" cy="82" r="2" fill={INK} />
        {/* Long silent scream oval mouth */}
        <ellipse cx="152" cy="108" rx="9" ry="13" fill="#0f172a" {...ST} />

        {/* Hands pressed along both cheeks */}
        <rect x="108" y="88" width="12" height="28" rx="6" fill={SKIN_A} {...ST} />
        <rect x="184" y="88" width="12" height="28" rx="6" fill={SKIN_A} {...ST} />
      </g>
      <DropGlyph cx={104} cy={72} r={4.2} className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  worried: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={124} cy={174} rx={84} ry={8} />

      {/* Concerned character with hand on chin */}
      <path d="M 62 174 C 68 138 90 130 120 130 C 150 130 172 138 178 174 Z" fill="#0284c7" {...ST} />
      <rect x="109" y="112" width="22" height="20" rx="7" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="88" cy="84" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="152" cy="84" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="120" cy="82" rx="31" ry="34" fill={SKIN_C} {...ST} />
      <HairCrown cx={120} cy={82} variant={2} fill={HAIR_DARK} />

      {/* Deeply knitted concerned eyebrows & forehead crease */}
      <path d="M 110 61 Q 120 64 130 61" fill="none" stroke="#9a6b4c" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 101 72 Q 110 70 115 65 M 139 72 Q 130 70 125 65" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="108" cy="81" r="3.8" fill={INK} />
      <circle cx="132" cy="81" r="3.8" fill={INK} />
      <path d="M 109 98 Q 120 92 131 98" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* Hand resting on chin */}
      <path d="M 136 164 L 126 114" stroke="#0369a1" strokeWidth="11" strokeLinecap="round" />
      <circle cx="125" cy="110" r="8" fill={SKIN_C} {...ST} />

      {/* Thought bubble containing crisp plump storm cloud + '?' */}
      <circle cx="170" cy="72" r="4" fill="#ffffff" {...ST_THIN} />
      <circle cx="182" cy="62" r="6" fill="#ffffff" {...ST_THIN} />
      <g className="vv-box vv-anim-float">
        <rect x="192" y="22" width="88" height="62" rx="22" fill="#ffffff" {...ST} />
        <path
          d="M 212 56 C 206 56 204 46 212 44 C 214 34 228 32 234 39 C 242 33 255 37 254 46 C 261 47 261 56 254 56 Z"
          fill="#64748b"
          {...ST_THIN}
        />
        <line x1="220" y1="61" x2="217" y2="69" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <line x1="230" y1="61" x2="227" y2="69" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <QuestionGlyph cx={249} cy={67} scale={0.78} color="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Surprise, curiosity, and confusion (7 terms)
     ======================================================================== */

  amazed: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={174} rx={92} ry={8} />

      {/* Wonderstruck character gazing at floating crystal star */}
      <path d="M 60 174 C 66 138 88 130 118 130 C 148 130 170 138 176 174 Z" fill="#9333ea" {...ST} />
      <rect x="107" y="112" width="22" height="20" rx="7" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="86" cy="82" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="150" cy="82" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="118" cy="80" rx="31" ry="34" fill={SKIN_A} {...ST} />
      <HairCrown cx={118} cy={80} variant={4} fill={HAIR_BROWN} />

      {/* Huge starry wonderstruck eyes & awe-filled 'O' mouth */}
      <circle cx="106" cy="78" r="7.5" fill={INK} />
      <StarFourPoint cx={106} cy={78} r={5} fill="#fde047" />
      <circle cx="132" cy="78" r="7.5" fill={INK} />
      <StarFourPoint cx={132} cy={78} r={5} fill="#fde047" />
      <ellipse cx="119" cy="97" rx="6.5" ry="8" fill="#ef4444" {...ST_THIN} />

      {/* Hands softly cupping cheeks */}
      <circle cx="90" cy="98" r="7.5" fill={SKIN_A} {...ST} />
      <circle cx="146" cy="98" r="7.5" fill={SKIN_A} {...ST} />

      {/* Glowing levitating prism/star on right */}
      <circle cx="232" cy="78" r="34" fill="#fae8ff" className="vv-box vv-anim-rays" />
      <g className="vv-box vv-anim-float">
        <polygon points="232,46 250,78 232,110 214,78" fill="#38bdf8" {...ST} />
        <polygon points="232,46 242,78 232,110" fill="#bae6fd" opacity="0.7" />
      </g>
      <StarFourPoint cx={200} cy={48} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={56} r={7} fill="#f472b6" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  confused: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={174} rx={96} ry={8} />

      {/* Contradictory signpost on right */}
      <line x1="236" y1="54" x2="236" y2="170" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <polygon points="204,64 256,64 266,73 256,82 204,82" fill="#fbbf24" {...ST_THIN} />
      <polygon points="266,90 216,90 206,99 216,108 266,108" fill="#38bdf8" {...ST_THIN} />

      {/* Head-tilted character scratching head */}
      <path d="M 62 174 C 68 138 90 130 120 130 C 150 130 172 138 178 174 Z" fill="#f97316" {...ST} />
      <rect x="109" y="112" width="22" height="20" rx="7" fill={SKIN_B_SHADE} {...ST} />

      <g transform="rotate(-8 120 82)">
        <ellipse cx="89" cy="84" rx="6" ry="9" fill={SKIN_B_SHADE} {...ST} />
        <ellipse cx="151" cy="84" rx="6" ry="9" fill={SKIN_B_SHADE} {...ST} />
        <ellipse cx="120" cy="82" rx="31" ry="34" fill={SKIN_B} {...ST} />
        <HairCrown cx={120} cy={82} variant={0} fill={HAIR_DARK} />
        <path d="M 101 66 Q 108 60 115 66" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="125" y1="71" x2="138" y2="69" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="108" cy="79" r="3.8" fill={INK} />
        <circle cx="132" cy="79" r="3.8" fill={INK} />
        <path d="M 108 97 Q 116 92 122 97 Q 128 102 134 96" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Hand scratching top of head */}
      <path d="M 76 144 L 66 82 L 94 56" fill="none" stroke="#ea580c" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="96" cy="56" r="7.5" fill={SKIN_B} {...ST_THIN} />

      <QuestionGlyph cx={62} cy={46} scale={1.05} color="#285bcc" className="vv-anim-float" />
      <QuestionGlyph cx={166} cy={42} scale={1.15} color="#7c3aed" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  curious: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={173} rx={98} ry={8} />

      {/* Leaf & tiny ladybug on right */}
      <path d="M 222 170 L 222 118" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
      <path d="M 222 126 Q 256 106 270 128 Q 248 148 222 126 Z" fill="#4ade80" {...ST} />
      <ellipse cx="248" cy="124" rx="7" ry="5.5" fill="#ef4444" {...ST_THIN} />
      <circle cx="242" cy="123" r="2.5" fill={INK} />
      <circle cx="249" cy="122" r="1.3" fill={INK} />

      {/* Curious character peering through giant magnifying glass */}
      <path d="M 54 172 C 60 138 82 130 112 130 C 142 130 164 138 170 172 Z" fill="#0d9488" {...ST} />
      <ellipse cx="112" cy="82" rx="31" ry="34" fill={SKIN_A} {...ST} />
      <HairCrown cx={112} cy={82} rx={30} ry={34} variant={1} fill={HAIR_AUBURN} />
      <circle cx="98" cy="80" r="3.8" fill={INK} />
      <path d="M 104 97 Q 112 103 120 97" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

      {/* Magnifying glass held over right eye, enlarging it */}
      <g className="vv-box vv-anim-wave">
        <line x1="154" y1="104" x2="182" y2="132" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        <circle cx="136" cy="84" r="22" fill="#e0f2fe" stroke="#285bcc" strokeWidth="4" />
        <circle cx="136" cy="84" r="11" fill="#ffffff" {...ST_THIN} />
        <circle cx="139" cy="84" r="5.5" fill={INK} />
        <circle cx="141" cy="82" r="2" fill="#ffffff" />
      </g>

      <QuestionGlyph cx={194} cy={62} scale={1.05} color="#0d9488" className="vv-anim-float" />
    </VocabSvgCanvas>
  ),

  embarrassed: () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={174} rx={84} ry={8} />

      {/* Shrinking shoulders */}
      <path d="M 94 174 C 100 136 120 126 152 126 C 184 126 204 136 210 174 Z" fill="#f43f5e" {...ST} />

      {/* Deep rosy blush across face & ears */}
      <ellipse cx="118" cy="86" rx="6.5" ry="10" fill="#fb7185" {...ST} />
      <ellipse cx="186" cy="86" rx="6.5" ry="10" fill="#fb7185" {...ST} />
      <ellipse cx="152" cy="84" rx="33" ry="36" fill={SKIN_A} {...ST} />
      <HairCrown cx={152} cy={84} variant={2} fill={HAIR_BROWN} />

      {/* Wide rosy blush band across bridge of nose & cheeks */}
      <rect x="122" y="82" width="60" height="16" rx="8" fill="#fb7185" opacity="0.65" />
      {[128, 134, 170, 176].map((x) => (
        <line key={x} x1={x} y1="86" x2={x - 3} y2="94" stroke="#e11d48" strokeWidth="1.6" strokeLinecap="round" />
      ))}

      {/* Shy sideways eyes */}
      <circle cx="141" cy="78" r="3.6" fill={INK} />
      <circle cx="167" cy="78" r="3.6" fill={INK} />
      <path d="M 131 69 Q 139 66 145 71 M 159 71 Q 165 66 173 69" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Hands covering lower face shyly */}
      <g className="vv-box vv-anim-float">
        <rect x="126" y="96" width="22" height="26" rx="9" fill={SKIN_A} {...ST} />
        <rect x="156" y="96" width="22" height="26" rx="9" fill={SKIN_A} {...ST} />
      </g>

      <DropGlyph cx={194} cy={64} r={4.5} className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  shocked: () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Electric jagged shockwave starburst */}
      <polygon
        points="152,14 170,42 204,24 196,58 236,56 208,84 242,108 202,114 216,146 178,132 152,162 126,132 88,146 102,114 62,108 96,84 68,56 108,58 100,24 134,42"
        fill="#fef08a"
        stroke="#f59e0b"
        strokeWidth="2"
        strokeLinejoin="round"
        className="vv-box vv-anim-rays"
      />

      <path d="M 96 176 C 102 142 122 134 152 134 C 182 134 202 142 208 176 Z" fill="#2563eb" {...ST} />
      <ellipse cx="152" cy="92" rx="31" ry="35" fill={SKIN_B} {...ST} />
      <HairCrown cx={152} cy={92} rx={30} ry={35} variant={3} fill={HAIR_DARK} />

      {/* Hat popping straight up off head in shock */}
      <g className="vv-box vv-anim-bounce">
        <ellipse cx="152" cy="40" rx="28" ry="6" fill="#1e293b" {...ST_THIN} />
        <rect x="134" y="22" width="36" height="18" rx="4" fill="#334155" {...ST_THIN} />
      </g>

      {/* Wide-open eyes & dropped jaw */}
      <circle cx="138" cy="88" r="7.5" fill="#ffffff" {...ST} />
      <circle cx="138" cy="88" r="2.5" fill={INK} />
      <circle cx="166" cy="88" r="7.5" fill="#ffffff" {...ST} />
      <circle cx="166" cy="88" r="2.5" fill={INK} />
      <rect x="143" y="102" width="18" height="20" rx="9" fill="#7f1d1d" {...ST} />

      <ExclaimGlyph cx={62} cy={46} scale={1.15} color="#ef4444" />
      <ExclaimGlyph cx={242} cy={46} scale={1.15} color="#ef4444" />
    </VocabSvgCanvas>
  ),

  surprised: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={174} rx={86} ry={8} />
      <circle cx="152" cy="84" r="56" fill="none" stroke="#38bdf8" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />

      <path d="M 92 174 C 98 140 120 132 152 132 C 184 132 206 140 212 174 Z" fill="#14b8a6" {...ST} />
      <rect x="141" y="114" width="22" height="20" rx="7" fill={SKIN_C_SHADE} {...ST} />

      {/* Connected raised arms + open hands beside face */}
      <path d="M 102 152 Q 88 134 88 112 M 202 152 Q 216 134 216 112" fill="none" stroke="#0d9488" strokeWidth="11" strokeLinecap="round" />
      <circle cx="88" cy="108" r="10" fill={SKIN_C} {...ST} />
      <circle cx="216" cy="108" r="10" fill={SKIN_C} {...ST} />

      <ellipse cx="118" cy="84" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="186" cy="84" rx="6" ry="9.5" fill={SKIN_C_SHADE} {...ST} />
      <ellipse cx="152" cy="82" rx="32" ry="35" fill={SKIN_C} {...ST} />
      <HairCrown cx={152} cy={82} variant={1} fill={HAIR_DARK} />

      {/* High arched eyebrows, round eyes, neat 'O' mouth */}
      <path d="M 129 63 Q 138 55 147 63 M 157 63 Q 166 55 175 63" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="138" cy="78" r="5.5" fill="#ffffff" {...ST_THIN} />
      <circle cx="138" cy="78" r="2.8" fill={INK} />
      <circle cx="166" cy="78" r="5.5" fill="#ffffff" {...ST_THIN} />
      <circle cx="166" cy="78" r="2.8" fill={INK} />
      <circle cx="152" cy="98" r="7" fill="#ef4444" {...ST} />

      {/* Radial surprise ticks */}
      <line x1="98" y1="44" x2="86" y2="34" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <line x1="206" y1="44" x2="218" y2="34" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <line x1="152" y1="30" x2="152" y2="16" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  disgusted: () => (
    <VocabSvgCanvas bg="#f7fee7">
      <GroundShadow cx={152} cy={173} rx={102} ry={8} />

      {/* Smelly trash bin on left emitting green fumes */}
      <polygon points="40,114 86,114 80,168 46,168" fill="#94a3b8" {...ST} />
      <rect x="36" y="104" width="54" height="9" rx="3" transform="rotate(-12 63 108)" fill="#64748b" {...ST} />
      <path d="M 52 96 Q 46 78 56 64" fill="none" stroke="#84cc16" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 70 94 Q 76 76 66 60" fill="none" stroke="#65a30d" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Character leaning away on right, pinching nose & sticking tongue out */}
      <g transform="rotate(8 190 124)">
        <path d="M 134 174 C 140 138 162 130 192 130 C 222 130 244 138 250 174 Z" fill="#7c3aed" {...ST} />
        <ellipse cx="192" cy="84" rx="31" ry="34" fill="#d9f99d" {...ST} />
        <HairCrown cx={192} cy={84} rx={30} ry={34} variant={0} fill={HAIR_BROWN} />

        {/* Scrunched wincing eyes */}
        <path d="M 172 76 L 184 81 L 173 85 M 212 76 L 200 81 L 211 85" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {/* Wavy grimace + sticking-out pink tongue */}
        <path d="M 178 99 Q 192 94 206 99" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 187 98 L 187 108 A 5 5 0 0 0 197 108 L 197 98 Z" fill="#fb7185" {...ST_THIN} />

        {/* Hand pinching nose + other hand pushing away */}
        <circle cx="190" cy="88" r="6.5" fill={SKIN_A} {...ST_THIN} />
        <rect x="118" y="102" width="13" height="22" rx="6.5" fill={SKIN_A} {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 5: Energy, attention, and other moods (9 terms)
     ======================================================================== */

  feelings: () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={175} rx={94} ry={8} />

      {/* Connectors from central heart-silhouette to 4 core feeling orbs */}
      <line x1="152" y1="108" x2="66" y2="56" stroke="#fbcfe8" strokeWidth="2.4" strokeDasharray="4 4" />
      <line x1="152" y1="108" x2="238" y2="56" stroke="#fbcfe8" strokeWidth="2.4" strokeDasharray="4 4" />
      <line x1="152" y1="108" x2="62" y2="136" stroke="#fbcfe8" strokeWidth="2.4" strokeDasharray="4 4" />
      <line x1="152" y1="108" x2="242" y2="136" stroke="#fbcfe8" strokeWidth="2.4" strokeDasharray="4 4" />

      {/* Warm human bust silhouette with glowing heart at center */}
      <path d="M 104 174 C 110 136 128 128 152 128 C 176 128 194 136 200 174 Z" fill="#dbeafe" {...ST} />
      <circle cx="152" cy="84" r="28" fill="#eff6ff" {...ST} />
      <HeartGlyph cx={152} cy={146} r={14} fill="#f43f5e" stroke="#9f1239" className="vv-anim-heartbeat" />

      {/* 4 Orbiting emotion orbs: Joy, Sadness, Anger, Calm */}
      <g className="vv-box vv-anim-float">
        <circle cx="66" cy="56" r="20" fill="#fef08a" {...ST} />
        <path d="M 58 53 Q 61 49 64 53 M 68 53 Q 71 49 74 53" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <path d="M 59 60 Q 66 67 73 60" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="238" cy="56" r="20" fill="#dbeafe" {...ST} />
        <DropGlyph cx={238} cy={57} r={6} />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="62" cy="136" r="20" fill="#fee2e2" {...ST} />
        <AngerVein cx={62} cy={136} r={8} color="#ef4444" />
      </g>
      <g className="vv-box vv-anim-float">
        <circle cx="242" cy="136" r="20" fill="#dcfce7" {...ST} />
        <HeartGlyph cx={242} cy={136} r={8} fill="#4ade80" stroke="#15803d" />
      </g>
    </VocabSvgCanvas>
  ),

  moods: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />

      {/* Semicircular Mood Barometer / Spectrum Gauge */}
      <rect x="38" y="28" width="228" height="136" rx="20" fill="#ffffff" {...ST} />
      {/* 4 colored arc quadrants */}
      <path d="M 72 134 A 80 80 0 0 1 112 65 L 152 134 Z" fill="#93c5fd" {...ST_THIN} />
      <path d="M 112 65 A 80 80 0 0 1 152 54 L 152 134 Z" fill="#6ee7b7" {...ST_THIN} />
      <path d="M 152 54 A 80 80 0 0 1 192 65 L 152 134 Z" fill="#fde047" {...ST_THIN} />
      <path d="M 192 65 A 80 80 0 0 1 232 134 L 152 134 Z" fill="#fca5a5" {...ST_THIN} />
      <path d="M 104 134 A 48 48 0 0 1 200 134 Z" fill="#ffffff" {...ST_THIN} />

      {/* Mood weather emblems around arc: cloud, leaf, sun, bolt */}
      <circle cx="82" cy="96" r="6" fill="#3b82f6" />
      <circle cx="130" cy="44" r="6" fill="#10b981" />
      <circle cx="174" cy="44" r="6" fill="#f59e0b" />
      <circle cx="222" cy="96" r="6" fill="#ef4444" />

      {/* Sweeping mood needle */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 134px' }}>
        <line x1="152" y1="134" x2="152" y2="68" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="152,60 146,72 158,72" fill={INK} />
      </g>
      <circle cx="152" cy="134" r="9" fill="#285bcc" {...ST} />
    </VocabSvgCanvas>
  ),

  bored: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <rect x="24" y="150" width="256" height="12" rx="5" fill="#cbd5e1" {...ST} />
      {/* Slow wall clock in background */}
      <AnalogClockDial cx={238} cy={66} r={28} hourAngle={120} minuteAngle={180} rimColor="#94a3b8" />

      {/* Slumped character propping squished cheek in one palm */}
      <path d="M 62 150 C 68 120 88 114 118 114 C 148 114 168 120 174 150 Z" fill="#64748b" {...ST} />
      <path d="M 96 150 L 92 108" stroke="#475569" strokeWidth="12" strokeLinecap="round" />

      <g transform="rotate(-12 118 82)">
        <ellipse cx="118" cy="82" rx="31" ry="32" fill={SKIN_A} {...ST} />
        <HairCrown cx={118} cy={82} rx={30} ry={32} variant={0} fill={HAIR_BROWN} />
        {/* Heavy half-shut bored eyelids */}
        <circle cx="106" cy="82" r="4" fill={INK} />
        <rect x="99" y="75" width="14" height="6" fill={SKIN_A_SHADE} stroke={INK} strokeWidth="1.6" />
        <circle cx="132" cy="82" r="4" fill={INK} />
        <rect x="125" y="75" width="14" height="6" fill={SKIN_A_SHADE} stroke={INK} strokeWidth="1.6" />
        <path d="M 110 98 L 126 97" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <circle cx="93" cy="100" r="9" fill={SKIN_A} {...ST} />

      {/* Dreary sigh puff */}
      <path d="M 152 96 Q 172 92 178 100" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
    </VocabSvgCanvas>
  ),

  calm: () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Mirror-still water ripples at bottom */}
      <ellipse cx="152" cy="166" rx="108" ry="12" fill="#a5f3fc" />
      <ellipse cx="152" cy="166" rx="76" ry="7" fill="none" stroke="#06b6d4" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />

      {/* Meditative lotus-pose character floating serenely */}
      <g className="vv-box vv-anim-float">
        {/* Crossed legs + open resting hands */}
        <ellipse cx="152" cy="152" rx="52" ry="11" fill="#0d9488" {...ST} />
        <path d="M 106 150 C 112 118 130 112 152 112 C 174 112 192 118 198 150 Z" fill="#14b8a6" {...ST} />
        <circle cx="102" cy="144" r="7" fill={SKIN_B} {...ST_THIN} />
        <circle cx="202" cy="144" r="7" fill={SKIN_B} {...ST_THIN} />

        <ellipse cx="152" cy="74" rx="28" ry="31" fill={SKIN_B} {...ST} />
        <HairCrown cx={152} cy={74} rx={27} ry={31} variant={4} fill={HAIR_DARK} />
        <path d="M 136 74 Q 142 79 148 74 M 156 74 Q 162 79 168 74" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
        <path d="M 143 87 Q 152 93 161 87" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Balanced zen stones on left & lotus blossom on right */}
      <ellipse cx="52" cy="158" rx="16" ry="6" fill="#64748b" {...ST_THIN} />
      <ellipse cx="52" cy="148" rx="12" ry="5" fill="#94a3b8" {...ST_THIN} />
      <ellipse cx="52" cy="140" rx="8" ry="4" fill="#cbd5e1" {...ST_THIN} />

      <path d="M 248 160 C 236 154 236 142 248 148 C 260 142 260 154 248 160 Z" fill="#f472b6" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  distracted: () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Desk with open study notebook & pencil in front */}
      <rect x="20" y="150" width="264" height="12" rx="5" fill="#d99b66" {...ST} />
      <polygon points="74,150 112,140 150,150" fill="#ffffff" {...ST} />
      <line x1="158" y1="148" x2="176" y2="144" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />

      {/* Character facing desk, head turned sideways watching fluttering butterfly */}
      <path d="M 62 150 C 68 118 88 112 114 112 C 140 112 160 118 166 150 Z" fill="#2563eb" {...ST} />
      <ellipse cx="114" cy="78" rx="30" ry="32" fill={SKIN_C} {...ST} />
      <HairCrown cx={114} cy={78} rx={29} ry={32} variant={1} fill={HAIR_DARK} />

      {/* Eyes shifted all the way right toward butterfly + dotted gaze line */}
      <circle cx="108" cy="77" r="5" fill="#ffffff" {...ST_THIN} />
      <circle cx="111" cy="77" r="2.5" fill={INK} />
      <circle cx="130" cy="77" r="5" fill="#ffffff" {...ST_THIN} />
      <circle cx="133" cy="77" r="2.5" fill={INK} />
      <path d="M 112 92 Q 120 96 126 92" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      <line x1="144" y1="77" x2="218" y2="68" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />

      {/* Colourful butterfly fluttering off to the right */}
      <g className="vv-box vv-anim-bounce">
        <ellipse cx="234" cy="60" rx="11" ry="8" transform="rotate(-25 234 60)" fill="#f472b6" {...ST_THIN} />
        <ellipse cx="250" cy="60" rx="11" ry="8" transform="rotate(25 250 60)" fill="#fbbf24" {...ST_THIN} />
        <ellipse cx="236" cy="72" rx="8" ry="6" fill="#ec4899" {...ST_THIN} />
        <ellipse cx="248" cy="72" rx="8" ry="6" fill="#f59e0b" {...ST_THIN} />
        <line x1="242" y1="54" x2="242" y2="78" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  exhausted: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Desk surface */}
      <rect x="20" y="138" width="264" height="14" rx="5" fill="#b47b4c" {...ST} />

      {/* Flashing empty red battery (0-5%) overhead */}
      <rect x="120" y="26" width="58" height="26" rx="6" fill="#ffffff" {...ST} />
      <rect x="178" y="33" width="5" height="12" rx="2" fill={INK} />
      <rect x="125" y="31" width="8" height="16" rx="2" fill="#ef4444" className="vv-box vv-anim-twinkle" />

      {/* Character collapsed flat face-down/sideways across desk, arms sprawled limp */}
      <path d="M 76 138 C 84 104 128 100 176 116 L 194 138 Z" fill="#475569" {...ST} />
      {/* Sprawled limp arm hanging down over front edge of desk */}
      <path d="M 152 128 L 172 168" stroke="#334155" strokeWidth="13" strokeLinecap="round" />
      <circle cx="173" cy="172" r="8" fill={SKIN_A} {...ST} />

      {/* Resting head sideways on desk */}
      <ellipse cx="116" cy="122" rx="26" ry="20" fill={SKIN_A} {...ST} />
      <path d="M 90 120 C 90 96 138 96 140 116 Q 116 108 90 120 Z" fill={HAIR_DARK} {...ST} />
      <path d="M 118 122 L 126 126 M 126 122 L 118 126" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 131 130 Q 135 134 138 130" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Drifting exhausted soul/sigh wisp */}
      <path d="M 124 94 C 118 78 132 72 126 60" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
    </VocabSvgCanvas>
  ),

  serious: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={174} rx={88} ry={8} />

      {/* Formal dark navy suit, crisp white shirt, burgundy tie */}
      <path d="M 88 174 L 96 128 L 208 128 L 216 174 Z" fill="#1e293b" {...ST} />
      <polygon points="136,128 152,162 168,128" fill="#ffffff" {...ST_THIN} />
      <polygon points="148,134 156,134 158,164 152,172 146,164" fill="#991b1b" {...ST_THIN} />
      <rect x="141" y="110" width="22" height="20" rx="6" fill={SKIN_A_SHADE} {...ST} />

      <ellipse cx="118" cy="80" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="186" cy="80" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="152" cy="78" rx="32" ry="35" fill={SKIN_A} {...ST} />
      <HairCrown cx={152} cy={78} variant={0} fill={HAIR_NAVY} />

      {/* Rectangular eyeglasses, level brows, firm straight mouth */}
      <line x1="126" y1="66" x2="144" y2="67" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="160" y1="67" x2="178" y2="66" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <rect x="125" y="71" width="21" height="13" rx="3" fill="#e0f2fe" {...ST_THIN} />
      <rect x="158" y="71" width="21" height="13" rx="3" fill="#e0f2fe" {...ST_THIN} />
      <line x1="146" y1="77" x2="158" y2="77" stroke={INK} strokeWidth="2" />
      <circle cx="135.5" cy="77.5" r="2.6" fill={INK} />
      <circle cx="168.5" cy="77.5" r="2.6" fill={INK} />
      <line x1="139" y1="97" x2="165" y2="97" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

      {/* Structured clipboard on right */}
      <rect x="224" y="96" width="44" height="58" rx="5" fill="#d99b66" {...ST} />
      <rect x="230" y="104" width="32" height="44" rx="2" fill="#ffffff" />
      <rect x="238" y="92" width="16" height="7" rx="2" fill="#64748b" {...ST_THIN} />
      <line x1="235" y1="116" x2="257" y2="116" stroke="#94a3b8" strokeWidth="2.2" />
      <line x1="235" y1="126" x2="257" y2="126" stroke="#94a3b8" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  tired: () => (
    <VocabSvgCanvas bg="#eef2ff">
      <CrescentMoon cx={250} cy={46} r={16} />
      <GroundShadow cx={142} cy={174} rx={84} ry={8} />

      <path d="M 80 174 C 86 140 108 132 138 132 C 168 132 190 140 196 174 Z" fill="#6366f1" {...ST} />
      <rect x="127" y="114" width="22" height="20" rx="7" fill={SKIN_B_SHADE} {...ST} />
      <ellipse cx="105" cy="84" rx="6" ry="9.5" fill={SKIN_B_SHADE} {...ST} />
      <ellipse cx="171" cy="84" rx="6" ry="9.5" fill={SKIN_B_SHADE} {...ST} />
      <ellipse cx="138" cy="82" rx="32" ry="35" fill={SKIN_B} {...ST} />
      <HairCrown cx={138} cy={82} variant={2} fill={HAIR_BROWN} />

      {/* Heavy drooping eyes with under-eye bags & big yawn */}
      <path d="M 116 79 Q 124 83 132 79 M 144 79 Q 152 83 160 79" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 118 85 Q 124 88 130 85 M 146 85 Q 152 88 158 85" fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="138" cy="99" rx="7.5" ry="9.5" fill="#7f1d1d" {...ST} />

      {/* Hand rubbing sleepy eye */}
      <path d="M 92 150 L 86 98 L 112 82" fill="none" stroke="#4f46e5" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="114" cy="81" r="7.5" fill={SKIN_B} {...ST} />

      {/* Floating geometric Z-sleep glyphs */}
      <SleepZ cx={192} cy={78} size={10} color="#6366f1" className="vv-anim-float" />
      <SleepZ cx={212} cy={58} size={13} color="#4f46e5" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  unenthusiastic: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={174} rx={92} ry={8} />

      {/* Sparse falling confetti */}
      <rect x="64" y="42" width="7" height="4" rx="1" fill="#fbbf24" className="vv-anim-snow" />
      <rect x="234" y="38" width="7" height="4" rx="1" fill="#f472b6" className="vv-anim-snow-2" />

      {/* Slouched character barely holding a drooping pennant flag */}
      <path d="M 68 174 C 74 142 96 134 126 134 C 156 134 178 142 184 174 Z" fill="#94a3b8" {...ST} />
      <rect x="115" y="116" width="22" height="20" rx="7" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="94" cy="86" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="158" cy="86" rx="6" ry="9.5" fill={SKIN_A_SHADE} {...ST} />
      <ellipse cx="126" cy="84" rx="31" ry="34" fill={SKIN_A} {...ST} />
      <HairCrown cx={126} cy={84} variant={0} fill={HAIR_BROWN} />

      {/* Half-lidded reluctant eyes & flat sighing mouth */}
      <line x1="106" y1="79" x2="120" y2="80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="132" y1="80" x2="146" y2="79" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="113" cy="83" r="2.6" fill={INK} />
      <circle cx="139" cy="83" r="2.6" fill={INK} />
      <path d="M 115 100 Q 126 97 137 101" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* Limp arm holding a drooping downward pennant flag */}
      <path d="M 172 148 L 204 134" stroke="#64748b" strokeWidth="11" strokeLinecap="round" />
      <circle cx="206" cy="133" r="7.5" fill={SKIN_A} {...ST} />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '206px 133px' }}>
        <line x1="206" y1="133" x2="246" y2="152" stroke="#85532c" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="222,140 256,156 226,166" fill="#fb7185" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
