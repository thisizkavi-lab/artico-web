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
   Lesson 04: Daily routines (69 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   ========================================================================== */

const INK = '#1e2f47'

function SteamWisps({ x, y, spread = 14, color = '#94a3b8' }) {
  return (
    <g>
      <path
        d={`M ${x - spread / 2} ${y} C ${x - spread / 2 - 5} ${y - 8} ${x - spread / 2 + 5} ${y - 14} ${x - spread / 2} ${y - 22}`}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-steam"
      />
      <path
        d={`M ${x + spread / 2} ${y + 2} C ${x + spread / 2 - 5} ${y - 6} ${x + spread / 2 + 5} ${y - 12} ${x + spread / 2} ${y - 20}`}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-steam-2"
      />
    </g>
  )
}

function SleepZzz({ x, y, color = '#93c5fd' }) {
  return (
    <g>
      <path
        d={`M ${x} ${y} L ${x + 11} ${y} L ${x} ${y + 11} L ${x + 11} ${y + 11}`}
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="vv-anim-steam"
      />
      <path
        d={`M ${x + 18} ${y - 14} L ${x + 27} ${y - 14} L ${x + 18} ${y - 5} L ${x + 27} ${y - 5}`}
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="vv-anim-steam-2"
      />
    </g>
  )
}

function GlossyBubbles({ items }) {
  return (
    <g>
      {items.map(([cx, cy, r, cls], idx) => (
        <g key={idx} className={cls ? `vv-box ${cls}` : undefined}>
          <circle cx={cx} cy={cy} r={r} fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.6" opacity="0.92" />
          <path
            d={`M ${cx - r * 0.45} ${cy - r * 0.2} A ${r * 0.5} ${r * 0.5} 0 0 1 ${cx - r * 0.1} ${cy - r * 0.55}`}
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  )
}

function CheckBadge({ cx, cy, r = 13, fill = '#16a34a', className = '' }) {
  return (
    <g className={className ? `vv-box ${className}` : undefined}>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="2.2" />
      <path
        d={`M ${cx - r * 0.42} ${cy + 0.5} L ${cx - r * 0.1} ${cy + r * 0.36} L ${cx + r * 0.46} ${cy - r * 0.34}`}
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Waking up and getting ready (14 terms)
     ======================================================================== */
  'alarm goes off': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={68} ry={9} />
      {/* Radiating sound rings */}
      <circle
        cx="152"
        cy="98"
        r="64"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="2.6"
        opacity="0.45"
        className="vv-box vv-anim-pulse-ring"
      />
      <path d="M 74 52 A 26 26 0 0 1 98 30" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" className="vv-box vv-anim-rays" />
      <path d="M 64 44 A 36 36 0 0 1 94 18" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" className="vv-box vv-anim-rays" />
      <path d="M 230 52 A 26 26 0 0 0 206 30" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" className="vv-box vv-anim-rays" />
      <path d="M 240 44 A 36 36 0 0 0 210 18" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" className="vv-box vv-anim-rays" />

      {/* Shivering twin-bell alarm clock */}
      <g className="vv-box vv-anim-shiver">
        {/* Brass legs */}
        <line x1="118" y1="142" x2="106" y2="164" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="186" y1="142" x2="198" y2="164" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        {/* Bell posts */}
        <line x1="120" y1="56" x2="108" y2="42" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="184" y1="56" x2="196" y2="42" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        {/* Twin red dome bells */}
        <path
          d="M 88 54 A 22 22 0 0 1 124 28 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M 216 54 A 22 22 0 0 0 180 28 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Central striker hammer */}
        <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 48px' }}>
          <line x1="152" y1="48" x2="152" y2="26" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <circle cx="152" cy="24" r="5.5" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
        </g>
        {/* Clock dial at 7:00 */}
        <AnalogClockDial
          cx={152}
          cy={102}
          r={48}
          hourAngle={210}
          minuteAngle={0}
          rimColor="#ef4444"
          faceFill="#ffffff"
        />
      </g>
      {/* Ringing lightning sparks */}
      <StarFourPoint cx={66} cy={78} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={238} cy={78} r={8} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'wake up': (uid) => (
    <VocabSvgCanvas bg="#fef9ec">
      {/* Bedroom morning window with rising golden sun */}
      <defs>
        <clipPath id={`${uid}-win`}>
          <rect x="190" y="20" width="84" height="68" rx="8" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-win)`}>
        <rect x="190" y="20" width="84" height="68" fill="#dbeafe" />
        <rect x="190" y="66" width="84" height="22" fill="#bbf7d0" />
        <SunWithRays cx={232} cy={54} r={16} rayLen={7} />
      </g>
      <rect x="190" y="20" width="84" height="68" rx="8" fill="none" stroke={INK} strokeWidth="2.4" />
      <line x1="232" y1="20" x2="232" y2="88" stroke={INK} strokeWidth="2" />
      <line x1="190" y1="54" x2="274" y2="54" stroke={INK} strokeWidth="2" />

      <GroundShadow cx={136} cy={170} rx={104} ry={8} />
      {/* Wooden headboard */}
      <rect x="34" y="76" width="176" height="86" rx="12" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="44" y="86" width="156" height="44" rx="8" fill="#ca8a56" />
      {/* Fluffy white pillow */}
      <rect x="64" y="92" width="116" height="36" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.2" />

      {/* Stretching awake person */}
      <g className="vv-box vv-anim-float">
        {/* Raised stretching arms */}
        <path
          d="M 88 122 C 70 102 64 76 74 62"
          stroke={INK}
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 88 122 C 70 102 64 76 74 62"
          stroke="#fbd3b4"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="74" cy="60" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />

        <path
          d="M 156 122 C 174 102 180 76 170 62"
          stroke={INK}
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 156 122 C 174 102 180 76 170 62"
          stroke="#fbd3b4"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="170" cy="60" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />

        {/* Awake smiling head with wide-open bright eyes */}
        <circle cx="122" cy="96" r="24" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path
          d="M 98 92 C 98 72 146 72 146 92 C 138 82 108 82 98 92 Z"
          fill="#5c3d2e"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Wide open eyes */}
        <circle cx="113" cy="96" r="4.2" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <circle cx="113.5" cy="96" r="2" fill={INK} />
        <circle cx="131" cy="96" r="4.2" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <circle cx="131.5" cy="96" r="2" fill={INK} />
        {/* Rosy cheeks & happy smile */}
        <circle cx="106" cy="103" r="3.2" fill="#fda4af" opacity="0.7" />
        <circle cx="138" cy="103" r="3.2" fill="#fda4af" opacity="0.7" />
        <path d="M 115 106 Q 122 113 129 106" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </g>

      {/* Cozy blue blanket across bed */}
      <rect x="38" y="122" width="168" height="44" rx="10" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
      <rect x="38" y="122" width="168" height="13" rx="6" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      <StarFourPoint cx={122} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'get up': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Warm bedside rug */}
      <ellipse cx="188" cy="164" rx="54" ry="11" fill="#fde68a" stroke="#d97706" strokeWidth="2" />

      {/* Bed frame & folded-back blanket */}
      <rect x="32" y="64" width="14" height="96" rx="6" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      <rect x="44" y="114" width="154" height="32" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="44" y="138" width="154" height="16" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <line x1="190" y1="154" x2="190" y2="164" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      {/* Pillow on left */}
      <rect x="50" y="98" width="44" height="18" rx="8" fill="#e2ecf9" stroke={INK} strokeWidth="2.2" />
      {/* Folded-back quilt */}
      <path
        d="M 88 114 L 146 114 L 134 140 L 82 140 Z"
        fill="#60a5fa"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Person sitting on edge of bed stepping up */}
      <g className="vv-box vv-anim-float">
        {/* Pajama torso */}
        <path
          d="M 150 78 L 182 78 L 186 118 L 148 118 Z"
          fill="#38bdf8"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Legs swinging onto floor */}
        <path
          d="M 158 118 L 174 138 L 176 160"
          stroke="#1d4ed8"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 174 118 L 192 136 L 196 158"
          stroke="#2563eb"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Slippers */}
        <ellipse cx="180" cy="162" rx="10" ry="5" fill="#f97316" stroke={INK} strokeWidth="2" />
        <ellipse cx="201" cy="160" rx="10" ry="5" fill="#f97316" stroke={INK} strokeWidth="2" />
        {/* Arm pushing off mattress */}
        <path d="M 152 86 L 138 112" stroke={INK} strokeWidth="13.5" strokeLinecap="round" />
        <path d="M 152 86 L 138 112" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        {/* Head */}
        <circle cx="168" cy="56" r="18" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path d="M 150 54 C 150 38 186 38 186 54 C 178 46 158 46 150 54 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2" />
        <circle cx="174" cy="56" r="2.2" fill={INK} />
        <path d="M 169 63 Q 175 67 180 63" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* Bold upward action arrow */}
      <DirectionArrow x1={244} y1={132} x2={244} y2={48} color="#16a34a" width={4} head={10} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'get ready': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={110} ry={8} />
      {/* Left: Vanity mirror + neat grooming shelf */}
      <rect x="34" y="24" width="110" height="114" rx="55" fill="#dbeafe" stroke={INK} strokeWidth="2.6" />
      <rect x="42" y="32" width="94" height="98" rx="47" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.8" />
      {/* Neat person silhouette inside mirror */}
      <path d="M 62 126 C 64 102 114 102 116 126 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <polygon points="89,106 83,116 89,124 95,116" fill="#ef4444" />
      <circle cx="89" cy="80" r="19" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 70 76 C 72 58 108 58 108 76 C 98 68 80 68 70 76 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
      <path d="M 83 85 Q 89 90 95 85" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Mirror shine */}
      <line x1="56" y1="54" x2="70" y2="40" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      {/* Shelf & grooming items */}
      <rect x="26" y="144" width="128" height="10" rx="5" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <rect x="44" y="124" width="16" height="20" rx="3" fill="#0d9488" stroke={INK} strokeWidth="2" />
      <line x1="52" y1="114" x2="56" y2="124" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="118" y="128" width="22" height="16" rx="4" fill="#f59e0b" stroke={INK} strokeWidth="2" />

      {/* Right: Morning routine checklist card */}
      <rect x="168" y="28" width="106" height="134" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="198" y="20" width="46" height="14" rx="6" fill="#285bcc" stroke={INK} strokeWidth="2" />
      {[56, 92, 128].map((ry, i) => (
        <g key={i}>
          <CheckBadge cx={192} cy={ry} r={10} fill="#16a34a" className={i === 2 ? 'vv-anim-bounce' : ''} />
          <rect x="210" y={ry - 5} width="50" height="10" rx="5" fill="#dbeafe" />
        </g>
      ))}
      <StarFourPoint cx={136} cy={40} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'get dressed': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={98} ry={8} />
      {/* Open wooden wardrobe backdrop */}
      <rect x="40" y="22" width="96" height="142" rx="10" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="48" y="30" width="80" height="126" rx="6" fill="#fef3c7" stroke={INK} strokeWidth="1.8" />
      <line x1="52" y1="46" x2="124" y2="46" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
      {/* Coat hangers inside closet */}
      <path d="M 74 46 L 74 52 L 60 62 L 88 62 L 74 52" stroke={INK} strokeWidth="2" fill="none" strokeLinejoin="round" />
      <rect x="62" y="62" width="24" height="44" rx="4" fill="#fca5a5" stroke={INK} strokeWidth="1.8" />
      <path d="M 104 46 L 104 52 L 92 62 L 116 62 L 104 52" stroke={INK} strokeWidth="2" fill="none" strokeLinejoin="round" />
      <rect x="93" y="62" width="22" height="48" rx="4" fill="#bbf7d0" stroke={INK} strokeWidth="1.8" />

      {/* Person buttoning / pulling on crisp blue shirt */}
      <g className="vv-box vv-anim-float">
        {/* Trousers */}
        <rect x="180" y="128" width="18" height="36" rx="5" fill="#334155" stroke={INK} strokeWidth="2.2" />
        <rect x="204" y="128" width="18" height="36" rx="5" fill="#334155" stroke={INK} strokeWidth="2.2" />
        {/* Crisp collared shirt */}
        <path
          d="M 170 76 L 232 76 L 236 132 L 166 132 Z"
          fill="#3b82f6"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Connected bent sleeves & forearms reaching in to button shirt */}
        <path d="M 172 82 L 154 102 L 188 98" fill="none" stroke={INK} strokeWidth="14.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 172 82 L 154 102 L 188 98" fill="none" stroke="#60a5fa" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 230 82 L 248 102 L 214 98" fill="none" stroke={INK} strokeWidth="14.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 230 82 L 248 102 L 214 98" fill="none" stroke="#60a5fa" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* White collar & buttons */}
        <polygon points="188,74 201,90 178,86" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="214,74 201,90 224,86" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="201" cy="108" r="2.2" fill="#ffffff" />
        <circle cx="201" cy="120" r="2.2" fill="#ffffff" />
        {/* Hands buttoning collar */}
        <circle cx="191" cy="98" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        <circle cx="211" cy="98" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        {/* Smiling head */}
        <circle cx="201" cy="50" r="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path d="M 181 48 C 181 28 221 28 221 48 C 211 38 191 38 181 48 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2.2" />
        <circle cx="194" cy="50" r="2.2" fill={INK} />
        <circle cx="208" cy="50" r="2.2" fill={INK} />
        <path d="M 195 58 Q 201 63 207 58" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
      <DirectionArrow x1={138} y1={94} x2={162} y2={94} color="#285bcc" width={3.2} head={7} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'brush your hair': () => (
    <VocabSvgCanvas bg="#fef7ec">
      <GroundShadow cx={140} cy={172} rx={84} ry={8} />
      {/* Shoulders */}
      <path d="M 76 168 C 80 132 184 132 188 168 Z" fill="#ec4899" stroke={INK} strokeWidth="2.4" />
      {/* Flowing glossy chestnut hair back layer */}
      <path
        d="M 86 68 C 72 96 76 138 88 154 C 102 158 162 158 176 154 C 190 136 192 94 178 68 Z"
        fill="#7c3f1c"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Head & gentle smile */}
      <circle cx="132" cy="82" r="30" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      {/* Hair crown + shine arc */}
      <path
        d="M 100 76 C 100 42 166 42 168 78 C 154 62 118 60 100 76 Z"
        fill="#92400e"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 114 54 Q 134 46 152 56" stroke="#fde68a" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
      {/* Peaceful closed eyes & smile */}
      <path d="M 116 82 Q 121 86 126 82" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M 138 82 Q 143 86 148 82" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M 125 94 Q 132 100 139 94" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Animated arm + cushioned paddle hairbrush sweeping down right locks */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '176px 156px' }}>
        {/* Connected pink sleeve & peach forearm from right shoulder to brush grip */}
        <path d="M 176 156 Q 214 166 212 138" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />
        <path d="M 176 156 Q 214 166 212 138" fill="none" stroke="#fbd3b4" strokeWidth="10" strokeLinecap="round" />
        <path d="M 176 156 Q 194 162 204 157" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" />
        <path d="M 176 156 Q 194 162 204 157" fill="none" stroke="#ec4899" strokeWidth="12" strokeLinecap="round" />
        {/* Brush bristles */}
        <g stroke={INK} strokeWidth="2" strokeLinecap="round">
          <line x1="176" y1="84" x2="190" y2="84" />
          <line x1="176" y1="92" x2="190" y2="92" />
          <line x1="176" y1="100" x2="190" y2="100" />
          <line x1="176" y1="108" x2="190" y2="108" />
        </g>
        {/* Oval brush head & handle */}
        <ellipse cx="204" cy="96" rx="16" ry="24" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="201" cy="96" rx="9" ry="18" fill="#5eead4" />
        <rect x="200" y="118" width="10" height="32" rx="5" transform="rotate(-18 205 134)" fill="#0f766e" stroke={INK} strokeWidth="2.2" />
        <circle cx="212" cy="138" r="8.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      </g>

      <StarFourPoint cx={82} cy={52} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={182} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'brush your teeth': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={172} rx={94} ry={8} />
      {/* Lower face / cheerful mouth close-up */}
      <path
        d="M 68 42 C 68 136 104 160 152 160 C 200 160 236 136 236 42 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.6"
      />
      {/* Nose hint */}
      <path d="M 144 58 Q 152 66 160 58" stroke="#d99b72" strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* Wide sparkling smile */}
      <path
        d="M 96 86 Q 152 78 208 86 Q 204 130 152 130 Q 100 130 96 86 Z"
        fill="#fb7185"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Upper & lower gleaming white teeth */}
      <path
        d="M 102 87 Q 152 81 202 87 L 198 116 Q 152 122 106 116 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="104" y1="102" x2="200" y2="102" stroke="#cbd5e1" strokeWidth="2" />
      {[122, 137, 152, 167, 182].map((tx) => (
        <line key={tx} x1={tx} y1="85" x2={tx} y2="118" stroke="#cbd5e1" strokeWidth="1.8" />
      ))}

      {/* Minty foam bubbles */}
      <GlossyBubbles
        items={[
          [116, 102, 8, 'vv-anim-float'],
          [128, 110, 6, 'vv-anim-float-delay'],
          [140, 96, 7, 'vv-anim-float'],
        ]}
      />

      {/* Toothbrush scrubbing horizontally */}
      <g className="vv-box vv-anim-wave">
        {/* White bristles + aqua mint toothpaste */}
        <rect x="142" y="88" width="36" height="12" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <path d="M 146 88 Q 158 78 174 88" fill="#2dd4bf" stroke={INK} strokeWidth="1.8" />
        {/* Toothbrush neck & handle */}
        <rect x="140" y="100" width="136" height="11" rx="5.5" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
        <rect x="210" y="103" width="48" height="5" rx="2.5" fill="#93c5fd" />
      </g>

      <StarFourPoint cx={94} cy={70} r={9} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={216} cy={68} r={7} fill="#fde047" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'dry your hair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={96} ry={8} />
      {/* Left: Sleek coral & navy blow-dryer */}
      <g>
        {/* Cord */}
        <path d="M 64 148 Q 52 164 36 158" stroke={INK} strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Angled handle */}
        <rect
          x="56"
          y="96"
          width="20"
          height="54"
          rx="8"
          transform="rotate(14 66 123)"
          fill="#334155"
          stroke={INK}
          strokeWidth="2.4"
        />
        <circle cx="71" cy="114" r="3.5" fill="#ef4444" />
        {/* Barrel & concentrator nozzle */}
        <path
          d="M 42 64 C 42 50 106 52 118 58 L 118 90 C 106 96 42 98 42 84 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <ellipse cx="44" cy="74" rx="6" ry="14" fill="#1e293b" stroke={INK} strokeWidth="2" />
        <rect x="118" y="61" width="14" height="26" rx="4" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        <path d="M 56 60 L 98 62" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Warm wavy airflow streams */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 140 64 Q 154 58 168 64 T 194 64" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 142 76 Q 156 70 170 76 T 196 76" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 140 88 Q 154 82 168 88 T 192 88" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>

      {/* Right: Person with billowing hair */}
      <path d="M 188 168 C 192 136 264 136 268 168 Z" fill="#38bdf8" stroke={INK} strokeWidth="2.4" />
      <circle cx="224" cy="96" r="26" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      {/* Animated wavy hair locks blowing right */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 200 84 C 204 54 248 52 278 68 C 266 78 272 90 284 96 C 268 106 266 118 276 126 C 248 128 238 114 236 96 C 222 76 208 78 200 84 Z"
          fill="#78350f"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
      <circle cx="215" cy="96" r="2.3" fill={INK} />
      <path d="M 212 106 Q 218 111 224 106" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'put on make-up': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={172} rx={108} ry={8} />
      {/* Lit Hollywood vanity mirror */}
      <rect x="44" y="24" width="124" height="124" rx="18" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <rect x="58" y="38" width="96" height="96" rx="12" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="2" />
      {/* Warm vanity bulbs */}
      {[51, 86, 126, 161].map((bx, i) => (
        <circle
          key={i}
          cx={bx}
          cy="31"
          r="5"
          fill="#fef08a"
          stroke="#eab308"
          strokeWidth="1.8"
          className={i % 2 === 0 ? 'vv-box vv-anim-twinkle' : 'vv-box vv-anim-twinkle-2'}
        />
      ))}
      {/* Face reflection with rosy blush & coral lips */}
      <circle cx="106" cy="88" r="28" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 78 82 C 80 54 132 54 134 82 C 122 68 90 68 78 82 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
      <path d="M 93 84 Q 98 80 103 84" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 109 84 Q 114 80 119 84" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="91" cy="94" r="5.5" fill="#fb7185" opacity="0.65" />
      <circle cx="121" cy="94" r="5.5" fill="#fb7185" opacity="0.65" />
      <ellipse cx="106" cy="102" rx="6" ry="3.2" fill="#e11d48" />

      {/* Cosmetics on counter: open blush compact + ruby lipstick */}
      <ellipse cx="212" cy="146" rx="28" ry="12" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="212" cy="144" rx="20" ry="8" fill="#fb7185" />
      <ellipse cx="212" cy="116" rx="26" ry="16" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="212" cy="116" rx="20" ry="11" fill="#dbeafe" />

      {/* Lipstick tube */}
      <rect x="252" y="122" width="18" height="32" rx="3" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <rect x="252" y="114" width="18" height="10" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <path d="M 255 114 L 255 98 L 267 104 L 267 114 Z" fill="#e11d48" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Fluffy makeup brush sweeping gently */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '190px 104px' }}>
        <rect x="148" y="84" width="46" height="8" rx="4" transform="rotate(20 171 88)" fill="#1e293b" stroke={INK} strokeWidth="2" />
        <path
          d="M 148 80 C 132 70 128 88 144 92 Z"
          fill="#f43f5e"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'shave': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={172} rx={90} ry={8} />
      {/* Jawline & chin close-up */}
      <path
        d="M 80 34 C 80 128 110 158 152 158 C 194 158 224 128 224 34 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.6"
      />
      {/* Smiling mouth */}
      <path d="M 136 96 Q 152 106 168 96" stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* Left cheek still covered in fluffy white shaving foam */}
      <path
        d="M 78 78 C 68 86 70 106 82 114 C 76 128 92 146 110 146 C 118 158 142 162 150 150 L 150 84 C 136 86 128 104 114 98 C 106 80 90 72 78 78 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M 92 98 A 10 10 0 0 1 106 94" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Right cheek freshly shaved smooth strip + sliding razor */}
      <rect x="164" y="72" width="32" height="58" rx="10" fill="#fde6d2" opacity="0.7" />
      <g className="vv-box vv-anim-slide-down">
        {/* Razor blade cartridge */}
        <rect x="158" y="88" width="44" height="14" rx="4" fill="#38bdf8" stroke={INK} strokeWidth="2.2" />
        <line x1="163" y1="93" x2="197" y2="93" stroke="#ffffff" strokeWidth="1.8" />
        <line x1="163" y1="97" x2="197" y2="97" stroke="#ffffff" strokeWidth="1.8" />
        {/* Ergonomic handle */}
        <path
          d="M 176 102 L 184 102 L 188 152 C 188 156 172 156 172 152 Z"
          fill="#285bcc"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Smooth cheek sparkle */}
      <StarFourPoint cx={208} cy={72} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'bath': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      {/* Subtle bathroom tile grid lines */}
      <line x1="24" y1="138" x2="280" y2="138" stroke="#ccfbf1" strokeWidth="2" />
      <GroundShadow cx={152} cy={166} rx={104} ry={9} />

      {/* Tall brass floor-mount faucet on left */}
      <path
        d="M 68 96 L 68 50 A 14 14 0 0 1 96 50 L 96 58"
        stroke="#d97706"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 68 96 L 68 50 A 14 14 0 0 1 96 50 L 96 58"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="68" cy="70" r="5" fill="#fbbf24" stroke={INK} strokeWidth="2" />

      {/* Freestanding clawfoot bathtub (crisp static fixture) */}
      {/* Calm turquoise water peek */}
      <ellipse cx="156" cy="96" rx="88" ry="12" fill="#67e8f9" stroke={INK} strokeWidth="2" />
      {/* Porcelain tub basin */}
      <path
        d="M 62 96 L 250 96 L 240 138 C 236 154 218 158 196 158 L 116 158 C 94 158 76 154 72 138 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Rolled porcelain rim */}
      <rect x="54" y="88" width="204" height="12" rx="6" fill="#f8fafc" stroke={INK} strokeWidth="2.4" />
      {/* Specular highlight on tub body */}
      <path d="M 88 116 L 154 116" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
      {/* Folded coral towel draped neatly over rim */}
      <path
        d="M 186 86 L 222 86 L 222 128 L 186 128 Z"
        fill="#fb7185"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="186" y1="120" x2="222" y2="120" stroke="#ffe4e6" strokeWidth="3" />
      {/* Brass clawfeet */}
      <path d="M 96 156 L 88 166 L 102 166 Z" fill="#fbbf24" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 216 156 L 208 166 L 224 166 Z" fill="#fbbf24" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'shower': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={172} rx={88} ry={8} />
      {/* Glass-walled bathroom shower enclosure (crisp static architectural fixture) */}
      <rect x="78" y="20" width="148" height="148" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      {/* Subway tile wall grid inside stall */}
      <line x1="78" y1="62" x2="226" y2="62" stroke="#dbeafe" strokeWidth="1.8" />
      <line x1="78" y1="98" x2="226" y2="98" stroke="#dbeafe" strokeWidth="1.8" />
      <line x1="78" y1="134" x2="226" y2="134" stroke="#dbeafe" strokeWidth="1.8" />
      <line x1="128" y1="20" x2="128" y2="154" stroke="#dbeafe" strokeWidth="1.8" />
      <line x1="178" y1="20" x2="178" y2="154" stroke="#dbeafe" strokeWidth="1.8" />

      {/* Wall niche with shampoo & body wash bottles */}
      <rect x="166" y="72" width="44" height="34" rx="4" fill="#eff6ff" stroke="#93c5fd" strokeWidth="2" />
      <rect x="174" y="82" width="11" height="22" rx="3" fill="#0d9488" stroke={INK} strokeWidth="1.8" />
      <rect x="190" y="86" width="11" height="18" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />

      {/* Overhead chrome rain showerhead & mixer valve */}
      <path d="M 78 36 L 138 36 L 138 46" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 118 52 L 158 52 L 152 44 L 124 44 Z" fill="#94a3b8" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="104" cy="108" r="9" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <line x1="104" y1="108" x2="116" y2="104" stroke={INK} strokeWidth="3" strokeLinecap="round" />

      {/* Frosted glass half-door panel on right with vertical chrome handle */}
      <rect x="150" y="20" width="76" height="136" fill="#bae6fd" opacity="0.38" stroke={INK} strokeWidth="2.2" />
      <line x1="162" y1="78" x2="162" y2="112" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="174" y1="42" x2="206" y2="74" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      {/* Shower tray */}
      <rect x="74" y="154" width="156" height="14" rx="5" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'take a bath / have a bath (also common in UK)': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={170} rx={106} ry={9} />
      {/* Rising warm bath steam */}
      <SteamWisps x={156} y={50} spread={28} color="#67e8f9" />

      {/* Relaxed person inside warm bubble bath */}
      <circle cx="108" cy="72" r="21" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 88 68 C 88 48 128 48 128 68 C 118 58 98 58 88 68 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2" />
      {/* Blissful closed eyes & smile */}
      <path d="M 98 72 Q 103 76 107 72" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 113 72 Q 118 76 122 72" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 103 82 Q 110 87 117 82" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Fluffy white foam mounds all across rim */}
      <path
        d="M 66 102 C 66 86 88 84 96 94 C 106 82 128 84 136 96 C 148 84 170 84 180 96 C 192 84 214 84 222 96 C 232 88 244 92 242 104 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Bobbing yellow rubber duck */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="198" cy="92" rx="13" ry="9" fill="#facc15" stroke={INK} strokeWidth="2" />
        <circle cx="206" cy="81" r="8" fill="#facc15" stroke={INK} strokeWidth="2" />
        <polygon points="214,80 221,82 214,85" fill="#f97316" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="208" cy="79" r="1.6" fill={INK} />
      </g>

      {/* Bathtub body */}
      <path
        d="M 58 104 L 246 104 L 236 146 C 232 160 214 164 192 164 L 112 164 C 90 164 72 160 68 146 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <rect x="50" y="96" width="204" height="11" rx="5.5" fill="#cffafe" stroke={INK} strokeWidth="2.4" />
      <GlossyBubbles
        items={[
          [148, 68, 6, 'vv-anim-float'],
          [166, 78, 4.5, 'vv-anim-float-delay'],
        ]}
      />
    </VocabSvgCanvas>
  ),

  'take a shower / have a shower (also common in UK)': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Overhead shower pipe & angled spray head */}
      <path d="M 56 26 L 146 26 L 146 38" stroke="#475569" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 122 48 L 170 48 L 162 36 L 130 36 Z" fill="#94a3b8" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Falling animated shower streams */}
      <g stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round">
        <line x1="128" y1="56" x2="122" y2="70" className="vv-anim-rain" />
        <line x1="146" y1="56" x2="140" y2="70" className="vv-anim-rain-2" />
        <line x1="164" y1="56" x2="158" y2="70" className="vv-anim-rain-3" />
        <line x1="136" y1="76" x2="130" y2="90" className="vv-anim-rain-3" />
        <line x1="156" y1="76" x2="150" y2="90" className="vv-anim-rain" />
      </g>

      {/* Person lathering shampoo under spray */}
      <path d="M 104 172 C 108 136 184 136 188 172 Z" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <circle cx="146" cy="108" r="24" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      {/* Fluffy white shampoo foam cap on head */}
      <path
        d="M 118 98 C 114 82 128 74 138 80 C 146 68 164 72 166 84 C 178 82 182 98 172 102 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Arms raised lathering hair */}
      <path d="M 114 150 C 96 126 104 96 122 92" stroke={INK} strokeWidth="14.5" strokeLinecap="round" fill="none" />
      <path d="M 114 150 C 96 126 104 96 122 92" stroke="#fbd3b4" strokeWidth="9.5" strokeLinecap="round" fill="none" />
      <path d="M 178 150 C 196 126 188 96 170 92" stroke={INK} strokeWidth="14.5" strokeLinecap="round" fill="none" />
      <path d="M 178 150 C 196 126 188 96 170 92" stroke="#fbd3b4" strokeWidth="9.5" strokeLinecap="round" fill="none" />

      {/* Closed happy eyes & smile */}
      <path d="M 135 108 Q 140 112 144 108" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 150 108 Q 155 112 159 108" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 140 119 Q 146 124 152 119" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Half-drawn shower curtain on right + steam */}
      <line x1="48" y1="20" x2="256" y2="20" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M 212 20 L 252 20 L 256 172 L 208 172 Q 216 96 212 20 Z" fill="#38bdf8" opacity="0.72" stroke={INK} strokeWidth="2.2" />
      <SteamWisps x={84} y={76} spread={16} color="#7dd3fc" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Meals and drinks (11 terms)
     ======================================================================== */
  'breakfast': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={136} cy={156} rx={88} ry={12} />
      {/* Sunny morning placemat */}
      <rect x="34" y="42" width="236" height="122" rx="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.2" />

      {/* White breakfast plate */}
      <circle cx="126" cy="104" r="50" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <circle cx="126" cy="104" r="39" fill="none" stroke="#dbeafe" strokeWidth="1.6" />

      {/* Golden toast slice with melting butter pat */}
      <path
        d="M 88 86 C 84 74 118 74 114 86 L 114 114 L 88 114 Z"
        fill="#d97706"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="92" y="84" width="18" height="26" rx="3" fill="#fcd34d" />
      <rect x="97" y="92" width="8" height="8" rx="1.5" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.4" />

      {/* Sunny-side-up egg */}
      <path
        d="M 122 86 C 138 78 158 88 156 106 C 154 122 132 128 120 116 C 112 108 112 92 122 86 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2"
      />
      <circle cx="138" cy="103" r="10" fill="#f59e0b" stroke="#b45309" strokeWidth="1.8" />
      <circle cx="135" cy="100" r="2.8" fill="#fef9c3" />

      {/* Crispy bacon wavy strip */}
      <path
        d="M 98 126 Q 112 120 126 126 T 152 126"
        stroke="#b91c1c"
        strokeWidth="6.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 98 126 Q 112 120 126 126 T 152 126"
        stroke="#fca5a5"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Fresh glass of orange juice on right */}
      <path d="M 204 68 L 238 68 L 233 136 L 209 136 Z" fill="#ffffff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 206 82 L 236 82 L 232 133 L 210 133 Z" fill="#fb923c" />
      <line x1="212" y1="74" x2="210" y2="124" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      {/* Orange slice on rim */}
      <circle cx="238" cy="68" r="11" fill="#f97316" stroke={INK} strokeWidth="2" />
      <circle cx="238" cy="68" r="7.5" fill="#fed7aa" />
    </VocabSvgCanvas>
  ),

  'lunch': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={110} ry={9} />
      {/* Segmented midday bento / lunch tray */}
      <rect x="42" y="34" width="220" height="126" rx="18" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <rect x="52" y="44" width="124" height="106" rx="12" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="2" />
      <rect x="184" y="44" width="68" height="106" rx="12" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="2" />

      {/* Layered club sandwich in main compartment */}
      <g>
        {/* Bottom toasted bread */}
        <rect x="68" y="114" width="92" height="14" rx="5" fill="#d97706" stroke={INK} strokeWidth="2.2" />
        {/* Cheese + tomato + frilly green lettuce */}
        <polygon points="72,114 156,114 148,121 80,121" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
        <rect x="74" y="104" width="36" height="9" rx="4" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
        <rect x="116" y="104" width="36" height="9" rx="4" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
        <path
          d="M 64 102 Q 74 94 84 102 T 104 102 T 124 102 T 144 102 T 164 102"
          stroke="#16a34a"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        {/* Top domed bread */}
        <path
          d="M 68 96 C 68 70 160 70 160 96 Z"
          fill="#f59e0b"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 86 80 Q 114 74 140 80" stroke="#fef3c7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>

      {/* Crisp red apple in side compartment */}
      <path d="M 218 76 Q 222 64 228 68" stroke="#78350f" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M 220 72 Q 234 64 232 76 Q 222 80 220 72 Z" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
      <path
        d="M 218 80 C 200 74 192 98 200 118 C 206 130 214 130 218 126 C 222 130 230 130 236 118 C 244 98 236 74 218 80 Z"
        fill="#ef4444"
        stroke={INK}
        strokeWidth="2.2"
      />
      <path d="M 203 92 A 12 16 0 0 1 208 84" stroke="#fecaca" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'dinner': () => (
    <VocabSvgCanvas bg="#eef2ff">
      {/* Evening linen table runner */}
      <rect x="28" y="48" width="248" height="118" rx="16" fill="#e0e7ff" stroke="#a5b4fc" strokeWidth="2" />
      <GroundShadow cx={152} cy={116} rx={68} ry={52} opacity={0.07} />

      {/* Silver fork on left & dinner knife on right */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="54" y1="86" x2="54" y2="146" strokeWidth="3.4" />
        <path d="M 47 68 L 47 84 Q 54 90 61 84 L 61 68" fill="none" />
        <line x1="54" y1="68" x2="54" y2="85" />

        <line x1="250" y1="108" x2="250" y2="146" strokeWidth="3.6" />
        <path d="M 250 66 C 258 70 258 96 250 108 Z" fill="#cbd5e1" />
      </g>

      {/* Main evening porcelain dinner plate */}
      <circle cx="152" cy="108" r="56" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <circle cx="152" cy="108" r="44" fill="none" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Seared steak / salmon fillet with grill marks */}
      <path
        d="M 114 106 C 110 86 156 80 166 96 C 174 110 156 132 130 130 C 116 128 116 116 114 106 Z"
        fill="#b45309"
        stroke={INK}
        strokeWidth="2.2"
      />
      <line x1="126" y1="96" x2="136" y2="118" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="140" y1="92" x2="150" y2="114" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="152" y1="94" x2="158" y2="108" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" />

      {/* Broccoli florets & golden potato mash */}
      <circle cx="174" cy="116" r="9" fill="#16a34a" stroke={INK} strokeWidth="2" />
      <circle cx="183" cy="108" r="8" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <circle cx="164" cy="84" r="12" fill="#fef08a" stroke="#eab308" strokeWidth="2" />

      {/* Warm evening candle glow at top */}
      <rect x="226" y="26" width="12" height="22" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <path
        d="M 232 12 C 237 18 237 24 232 26 C 227 24 227 18 232 12 Z"
        fill="#fbbf24"
        stroke="#ea580c"
        strokeWidth="1.6"
        className="vv-box vv-anim-flame"
      />
    </VocabSvgCanvas>
  ),

  'coffee': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={146} cy={156} rx={78} ry={11} />
      <SteamWisps x={142} y={54} spread={18} color="#a8a29e" />

      {/* Ceramic saucer */}
      <ellipse cx="142" cy="148" rx="68" ry="13" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="142" cy="146" rx="42" ry="7" fill="#e2e8f0" />

      {/* Mug handle */}
      <path
        d="M 186 84 C 214 84 214 126 184 126"
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 186 84 C 214 84 214 126 184 126"
        stroke="#ffffff"
        strokeWidth="4.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Rich coffee cup body */}
      <path
        d="M 94 74 L 190 74 L 182 134 C 180 146 164 148 142 148 C 120 148 104 146 102 134 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Dark roast coffee + crema rim */}
      <ellipse cx="142" cy="74" rx="48" ry="12" fill="#78350f" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="142" cy="75" rx="40" ry="8.5" fill="#451a03" />
      {/* Latte art heart in crema */}
      <path
        d="M 142 80 C 133 75 135 69 139 70 C 141 70 142 72 142 73 C 142 72 143 70 145 70 C 149 69 151 75 142 80 Z"
        fill="#fde68a"
      />

      {/* Two roasted coffee beans beside saucer */}
      <g transform="rotate(-24 226 146)">
        <ellipse cx="226" cy="146" rx="11" ry="7.5" fill="#78350f" stroke={INK} strokeWidth="2" />
        <path d="M 217 146 Q 226 143 235 146" stroke={INK} strokeWidth="1.8" fill="none" />
      </g>
      <g transform="rotate(18 244 154)">
        <ellipse cx="244" cy="154" rx="10" ry="7" fill="#5c2808" stroke={INK} strokeWidth="2" />
        <path d="M 236 154 Q 244 151 252 154" stroke={INK} strokeWidth="1.8" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'tea': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={148} cy={156} rx={78} ry={11} />
      <SteamWisps x={144} y={58} spread={16} color="#86efac" />

      {/* Delicate porcelain saucer */}
      <ellipse cx="144" cy="146" rx="68" ry="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      {/* Curved teacup handle */}
      <path
        d="M 190 92 C 214 88 214 122 186 122"
        stroke={INK}
        strokeWidth="7.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 190 92 C 214 88 214 122 186 122"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Wide flared porcelain teacup */}
      <path
        d="M 88 82 L 200 82 C 196 124 176 144 144 144 C 112 144 92 124 88 82 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Decorative blue floral band */}
      <path d="M 94 104 Q 144 112 194 104" stroke="#60a5fa" strokeWidth="2.4" fill="none" />
      {/* Warm golden-amber tea */}
      <ellipse cx="144" cy="82" rx="56" ry="12" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="144" cy="83" rx="48" ry="9" fill="#d97706" />

      {/* Draped string & green paper tea-bag tag */}
      <path d="M 124 84 C 112 88 108 106 108 118" stroke={INK} strokeWidth="1.8" fill="none" />
      <polygon
        points="100,118 116,118 116,136 100,136 100,124 104,118"
        fill="#16a34a"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Fresh green tea leaves resting on right */}
      <path
        d="M 218 148 Q 228 130 246 136 Q 238 154 218 148 Z"
        fill="#22c55e"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 222 150 Q 242 146 250 158 Q 232 162 222 150 Z"
        fill="#4ade80"
        stroke={INK}
        strokeWidth="2"
      />
    </VocabSvgCanvas>
  ),

  'eat breakfast / have breakfast': () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Sunny morning window on left */}
      <rect x="26" y="22" width="66" height="62" rx="8" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      <SunWithRays cx={59} cy={50} r={13} rayLen={6} />

      {/* Cheerful person at breakfast table */}
      <path d="M 112 138 C 116 98 196 98 200 138 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
      <circle cx="156" cy="64" r="24" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 132 60 C 132 38 180 38 180 60 C 168 48 144 48 132 60 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2.2" />
      <circle cx="148" cy="64" r="2.3" fill={INK} />
      <circle cx="164" cy="64" r="2.3" fill={INK} />
      <path d="M 149 74 Q 156 81 163 74" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Wooden breakfast table */}
      <rect x="34" y="138" width="236" height="14" rx="6" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="64" y="152" width="12" height="24" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      <rect x="228" y="152" width="12" height="24" fill="#85532c" stroke={INK} strokeWidth="2.2" />

      {/* Cereal / oatmeal bowl + orange juice glass */}
      <path d="M 124 118 L 180 118 C 178 136 166 138 152 138 C 138 138 126 136 124 118 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
      <rect x="208" y="106" width="22" height="32" rx="4" fill="#fb923c" stroke={INK} strokeWidth="2.2" />

      {/* Connected arm lifting spoonful toward mouth */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '190px 122px' }}>
        <path d="M 190 122 L 168 96" stroke={INK} strokeWidth="13.5" strokeLinecap="round" />
        <path d="M 190 122 L 168 96" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 190 122 L 180 110" stroke={INK} strokeWidth="15.5" strokeLinecap="round" />
        <path d="M 190 122 L 180 110" stroke="#3b82f6" strokeWidth="10.5" strokeLinecap="round" />
        <line x1="166" y1="96" x2="148" y2="88" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
        <ellipse cx="145" cy="87" rx="6" ry="3.5" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
        <circle cx="168" cy="96" r="6" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'eat lunch / have lunch': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Midday wall clock at 12:30 */}
      <AnalogClockDial cx={60} cy={52} r={24} hourAngle={15} minuteAngle={180} rimColor="#285bcc" />

      {/* Person enjoying a hearty midday sandwich */}
      <path d="M 116 142 C 120 100 204 100 208 142 Z" fill="#16a34a" stroke={INK} strokeWidth="2.4" />
      <circle cx="162" cy="64" r="24" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 138 60 C 138 36 186 36 186 60 C 174 48 150 48 138 60 Z" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <circle cx="154" cy="63" r="2.3" fill={INK} />
      <circle cx="170" cy="63" r="2.3" fill={INK} />
      {/* Happy chewing smile */}
      <path d="M 154 73 Q 162 80 170 73 Z" fill="#fb7185" stroke={INK} strokeWidth="1.8" />

      {/* Connected arms & hands lifting sandwich */}
      <g className="vv-box vv-anim-float">
        <path d="M 124 134 Q 124 114 138 104" fill="none" stroke={INK} strokeWidth="13.5" strokeLinecap="round" />
        <path d="M 124 134 Q 124 114 138 104" fill="none" stroke="#16a34a" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 200 134 Q 200 114 186 104" fill="none" stroke={INK} strokeWidth="13.5" strokeLinecap="round" />
        <path d="M 200 134 Q 200 114 186 104" fill="none" stroke="#16a34a" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="140" y="92" width="44" height="20" rx="6" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
        <line x1="142" y1="100" x2="182" y2="100" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
        <line x1="144" y1="105" x2="180" y2="105" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="138" cy="104" r="7" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        <circle cx="186" cy="104" r="7" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      </g>

      {/* Lunch table with apple & cup */}
      <rect x="36" y="142" width="232" height="14" rx="6" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      <circle cx="228" cy="130" r="11" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <path d="M 228 119 L 231 114" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="86" y="112" width="20" height="30" rx="4" fill="#38bdf8" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'eat dinner / have dinner': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Twilight window with crescent moon */}
      <rect x="30" y="24" width="60" height="58" rx="8" fill="#0f172a" stroke="#64748b" strokeWidth="2.2" />
      <CrescentMoon cx={56} cy={50} r={13} />

      {/* Warm golden pendant lamp overhead */}
      <line x1="176" y1="0" x2="176" y2="24" stroke="#94a3b8" strokeWidth="2.4" />
      <polygon points="152,42 200,42 188,24 164,24" fill="#f59e0b" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="120,144 232,144 200,42 152,42" fill="#fef3c7" opacity="0.14" />

      {/* Person seated at warm evening dining table */}
      <path d="M 136 144 C 140 104 212 104 216 144 Z" fill="#7c3aed" stroke={INK} strokeWidth="2.4" />
      <circle cx="176" cy="74" r="22" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 154 70 C 154 48 198 48 198 70 C 186 58 166 58 154 70 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
      <circle cx="169" cy="74" r="2.2" fill={INK} />
      <circle cx="183" cy="74" r="2.2" fill={INK} />
      <path d="M 170 83 Q 176 88 182 83" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Connected arms & hands using fork & knife */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '142px 128px' }}>
        <path d="M 142 130 L 150 124" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M 142 130 L 150 124" stroke="#7c3aed" strokeWidth="8.5" strokeLinecap="round" />
        <line x1="150" y1="124" x2="165" y2="134" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        <circle cx="150" cy="124" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      </g>
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '210px 128px' }}>
        <path d="M 210 130 L 202 124" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M 210 130 L 202 124" stroke="#7c3aed" strokeWidth="8.5" strokeLinecap="round" />
        <line x1="202" y1="124" x2="187" y2="134" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        <circle cx="202" cy="124" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      </g>

      {/* Evening dining table + warm steaming dinner plate */}
      <rect x="44" y="144" width="224" height="14" rx="6" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="176" cy="138" rx="28" ry="7" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <ellipse cx="176" cy="136" rx="16" ry="5" fill="#d97706" />
      <SteamWisps x={176} y={128} spread={12} color="#fde68a" />
    </VocabSvgCanvas>
  ),

  'make breakfast': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={136} cy={166} rx={92} ry={8} />
      {/* Stovetop grate & live blue/orange flame */}
      <rect x="52" y="146" width="152" height="16" rx="5" fill="#334155" stroke={INK} strokeWidth="2.4" />
      <g className="vv-box vv-anim-flame">
        <path d="M 104 146 Q 112 130 120 146 Q 128 128 136 146 Q 144 130 152 146 Z" fill="#38bdf8" />
        <path d="M 112 146 Q 128 134 144 146 Z" fill="#fbbf24" />
      </g>

      {/* Cast-iron skillet */}
      <path d="M 68 118 L 188 118 L 178 138 L 78 138 Z" fill="#1e293b" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="186" y="114" width="68" height="10" rx="5" transform="rotate(-6 186 119)" fill="#475569" stroke={INK} strokeWidth="2.4" />
      <circle cx="246" cy="113" r="2.8" fill="#fffbeb" />

      {/* Bouncing sunny-side egg / golden pancake flipping in mid-air! */}
      <g className="vv-box vv-anim-bounce">
        <ellipse cx="128" cy="76" rx="34" ry="13" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="128" cy="73" rx="22" ry="8" fill="#ffffff" />
        <circle cx="128" cy="72" r="7" fill="#ea580c" />
      </g>

      {/* Motion arc & rising breakfast steam */}
      <path d="M 88 104 Q 82 78 96 60" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="4 4" strokeLinecap="round" fill="none" />
      <SteamWisps x={128} y={52} spread={20} color="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'cook dinner': () => (
    <VocabSvgCanvas bg="#fef7ec">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Kitchen stovetop unit */}
      <rect x="38" y="144" width="228" height="22" rx="6" fill="#475569" stroke={INK} strokeWidth="2.4" />
      <circle cx="72" cy="155" r="4" fill="#ef4444" />
      <circle cx="92" cy="155" r="4" fill="#cbd5e1" />

      {/* Warm burner flame */}
      <g className="vv-box vv-anim-flame">
        <path d="M 96 144 Q 108 128 120 144 Q 132 128 144 144 Z" fill="#f97316" />
      </g>

      {/* Deep red enamel stockpot simmering with stew */}
      <rect x="74" y="88" width="92" height="52" rx="8" fill="#ef4444" stroke={INK} strokeWidth="2.6" />
      <path d="M 62 98 L 74 98 M 166 98 L 178 98" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="120" cy="88" rx="46" ry="9" fill="#fca5a5" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="120" cy="89" rx="39" ry="6.5" fill="#ea580c" />

      {/* Wooden ladle stirring stew */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '124px 88px' }}>
        <line x1="120" y1="88" x2="156" y2="38" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <line x1="120" y1="88" x2="156" y2="38" stroke="#b47b4c" strokeWidth="5.5" strokeLinecap="round" />
      </g>

      {/*Rich savory steam */}
      <SteamWisps x={106} y={72} spread={18} color="#94a3b8" />

      {/* Cutting board & chopped vegetables on right */}
      <rect x="188" y="132" width="68" height="12" rx="4" fill="#d97706" stroke={INK} strokeWidth="2.2" />
      <circle cx="206" cy="124" r="9" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <polygon points="224,132 248,124 246,132" fill="#f97316" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 248 128 L 256 122" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'drink tea or coffee / have tea or coffee': () => (
    <VocabSvgCanvas bg="#fef9ec">
      <GroundShadow cx={152} cy={172} rx={94} ry={8} />
      {/* Person relaxing with warm beverage */}
      <path d="M 88 168 C 94 122 190 122 196 168 Z" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
      <circle cx="142" cy="76" r="27" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 115 70 C 115 44 169 44 169 70 C 157 56 127 56 115 70 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2.2" />
      {/* Contented closed eyes */}
      <path d="M 130 74 Q 135 78 140 74" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M 148 74 Q 153 78 158 74" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M 138 86 Q 144 91 150 86" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Cozy ceramic mug raised gently toward lips */}
      <g className="vv-box vv-anim-float">
        <SteamWisps x={166} y={84} spread={12} color="#94a3b8" />
        <path d="M 182 98 C 194 98 194 118 182 118" stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="150" y="92" width="32" height="34" rx="7" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="166" cy="94" rx="14" ry="4" fill="#78350f" />
        {/* Hands cradling mug */}
        <circle cx="148" cy="112" r="7.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <circle cx="184" cy="112" r="7.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Small side table with teapot / carafe */}
      <rect x="214" y="138" width="58" height="8" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2" />
      <line x1="243" y1="146" x2="243" y2="168" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="243" cy="122" rx="18" ry="15" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <path d="M 225 120 L 215 112" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="243" cy="105" r="3.5" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Work, school, and getting around (18 terms)
     ======================================================================== */
  'arrive late': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={170} rx={106} ry={8} />
      {/* Office doorway on right */}
      <rect x="206" y="34" width="66" height="134" rx="6" fill="#dbeafe" stroke={INK} strokeWidth="2.6" />
      <rect x="214" y="42" width="50" height="126" fill="#eff6ff" stroke={INK} strokeWidth="2" />
      <circle cx="222" cy="108" r="3.5" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />

      {/* Prominent red-sector clock showing 9:15 (past 9:00!) */}
      <AnalogClockDial
        cx={74}
        cy={58}
        r={34}
        hourAngle={278}
        minuteAngle={90}
        rimColor="#ef4444"
        sectorStart={0}
        sectorEnd={90}
        sectorFill="rgba(239, 68, 68, 0.28)"
      />

      {/* Breathless rushing worker with briefcase & speed lines */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="88" y1="114" x2="112" y2="114" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="82" y1="128" x2="108" y2="128" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
        {/* Running legs */}
        <path d="M 142 132 L 122 158" stroke="#1e293b" strokeWidth="9" strokeLinecap="round" />
        <path d="M 154 132 L 178 156" stroke="#1e293b" strokeWidth="9" strokeLinecap="round" />
        {/* Leaning torso */}
        <path d="M 140 94 L 164 90 L 158 134 L 136 134 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        {/* Briefcase swinging back */}
        <rect x="108" y="108" width="24" height="18" rx="3" transform="rotate(-18 120 117)" fill="#85532c" stroke={INK} strokeWidth="2.2" />
        {/* Head + panicked expression */}
        <circle cx="160" cy="72" r="16" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 144 68 C 146 52 176 52 176 68 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
        <circle cx="166" cy="72" r="2.2" fill={INK} />
        <circle cx="166" cy="80" r="3" fill="#ef4444" />
        {/* Falling sweat drop */}
        <path
          d="M 142 58 C 145 63 145 67 142 68 C 139 67 139 63 142 58 Z"
          fill="#38bdf8"
          stroke="#0284c7"
          strokeWidth="1.4"
          className="vv-anim-drip"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'catch the bus': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Road asphalt & curb */}
      <rect x="0" y="146" width="304" height="46" fill="#cbd5e1" />
      <line x1="0" y1="146" x2="304" y2="146" stroke={INK} strokeWidth="2.4" />

      {/* Bus stop sign on left */}
      <line x1="42" y1="54" x2="42" y2="146" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="42" cy="44" r="14" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <rect x="35" y="38" width="14" height="11" rx="2" fill="#ffffff" />

      {/* City bus with open doors */}
      <rect x="128" y="54" width="152" height="86" rx="14" fill="#fbbf24" stroke={INK} strokeWidth="2.6" />
      <rect x="128" y="96" width="152" height="14" fill="#285bcc" />
      {/* Bus windows */}
      {[180, 214, 248].map((wx) => (
        <rect key={wx} x={wx} y="66" width="24" height="24" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      ))}
      {/* Open boarding doors on front-left of bus */}
      <rect x="140" y="66" width="28" height="68" rx="4" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <rect x="142" y="68" width="10" height="64" fill="#bae6fd" />
      {/* Wheels */}
      <circle cx="174" cy="142" r="14" fill="#334155" stroke={INK} strokeWidth="2.4" />
      <circle cx="174" cy="142" r="6" fill="#cbd5e1" />
      <circle cx="248" cy="142" r="14" fill="#334155" stroke={INK} strokeWidth="2.4" />
      <circle cx="248" cy="142" r="6" fill="#cbd5e1" />

      {/* Passenger stepping briskly toward open bus door */}
      <g className="vv-box vv-anim-float">
        <circle cx="84" cy="82" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 74 96 L 94 96 L 96 126 L 72 126 Z" fill="#0d9488" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="80" y1="126" x2="74" y2="146" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="88" y1="126" x2="96" y2="144" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={104} y1={108} x2={134} y2={108} color="#285bcc" width={3.6} head={8} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'catch the train': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Overhead catenary wire & pantograph */}
      <line x1="0" y1="30" x2="304" y2="30" stroke="#64748b" strokeWidth="2" />
      <path d="M 210 52 L 222 40 L 210 30" stroke={INK} strokeWidth="2.2" fill="none" strokeLinejoin="round" />

      {/* Station platform & yellow safety tactile strip */}
      <rect x="0" y="142" width="304" height="50" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#eab308" strokeWidth="4" strokeDasharray="10 6" />

      {/* Streamlined commuter train with open sliding doors */}
      <path
        d="M 118 52 L 292 52 L 292 140 L 104 140 L 104 82 Q 104 52 118 52 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
      />
      <rect x="104" y="106" width="188" height="12" fill="#16a34a" />
      {/* Train windows */}
      <rect x="116" y="66" width="24" height="28" rx="5" fill="#bae6fd" stroke={INK} strokeWidth="2" />
      <rect x="216" y="66" width="30" height="28" rx="5" fill="#bae6fd" stroke={INK} strokeWidth="2" />
      <rect x="256" y="66" width="30" height="28" rx="5" fill="#bae6fd" stroke={INK} strokeWidth="2" />
      {/* Open double sliding doors */}
      <rect x="154" y="64" width="48" height="76" rx="4" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <rect x="156" y="66" width="10" height="72" fill="#dbeafe" />
      <rect x="190" y="66" width="10" height="72" fill="#dbeafe" />

      {/* Commuter boarding toward open train door */}
      <g className="vv-box vv-anim-float">
        <circle cx="56" cy="84" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 46 98 L 66 98 L 68 126 L 44 126 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="36" y="100" width="10" height="20" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
        <line x1="52" y1="126" x2="48" y2="142" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="60" y1="126" x2="66" y2="142" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={78} y1={108} x2={146} y2={108} color="#16a34a" width={3.8} head={9} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'commute': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: Cozy residential home */}
      <GroundShadow cx={58} cy={142} rx={36} ry={7} />
      <rect x="34" y="92" width="48" height="46" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
      <polygon points="26,94 58,64 90,94" fill="#ef4444" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="51" y="114" width="14" height="24" rx="2" fill="#b47b4c" stroke={INK} strokeWidth="2" />

      {/* Right: Downtown glass office skyscraper */}
      <GroundShadow cx={246} cy={142} rx={38} ry={7} />
      <rect x="220" y="42" width="52" height="96" rx="6" fill="#93c5fd" stroke={INK} strokeWidth="2.4" />
      {[56, 74, 92, 110].map((wy) => (
        <g key={wy}>
          <rect x="230" y={wy} width="12" height="10" rx="2" fill="#ffffff" />
          <rect x="250" y={wy} width="12" height="10" rx="2" fill="#ffffff" />
        </g>
      ))}

      {/* Winding daily route track connecting home <-> office */}
      <path
        d="M 88 122 C 128 122 128 86 152 86 C 176 86 176 122 214 122"
        stroke="#cbd5e1"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 88 122 C 128 122 128 86 152 86 C 176 86 176 122 214 122"
        stroke="#285bcc"
        strokeWidth="2.6"
        strokeDasharray="6 6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Sleek commuter capsule shuttling back and forth */}
      <g className="vv-box vv-anim-wave">
        <rect x="130" y="72" width="44" height="22" rx="8" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
        <rect x="138" y="76" width="11" height="9" rx="2" fill="#dbeafe" />
        <rect x="155" y="76" width="11" height="9" rx="2" fill="#dbeafe" />
        <circle cx="140" cy="96" r="5" fill="#1e293b" stroke={INK} strokeWidth="1.8" />
        <circle cx="164" cy="96" r="5" fill="#1e293b" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Bi-directional daily arrows */}
      <DirectionArrow x1={116} y1={52} x2={188} y2={52} color="#285bcc" width={2.8} head={7} />
      <DirectionArrow x1={188} y1={154} x2={116} y2={154} color="#0d9488" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'drive': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Perspective windshield highway view */}
      <defs>
        <clipPath id={`${uid}-road`}>
          <rect x="24" y="18" width="256" height="96" rx="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-road)`}>
        <rect x="24" y="18" width="256" height="50" fill="#bae6fd" />
        <rect x="24" y="68" width="256" height="46" fill="#bbf7d0" />
        {/* Perspective asphalt road */}
        <polygon points="134,68 170,68 242,114 62,114" fill="#475569" stroke={INK} strokeWidth="2" />
        {/* Moving highway centerline */}
        <line
          x1="152"
          y1="72"
          x2="152"
          y2="112"
          stroke="#facc15"
          strokeWidth="4"
          strokeDasharray="10 8"
          className="vv-anim-slide-down"
        />
      </g>
      <rect x="24" y="18" width="256" height="96" rx="14" fill="none" stroke={INK} strokeWidth="2.6" />

      {/* Car dashboard */}
      <path d="M 16 114 L 288 114 L 296 184 L 8 184 Z" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      {/* Speedometer dial */}
      <path d="M 198 148 A 22 22 0 0 1 242 148 Z" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <line x1="220" y1="148" x2="232" y2="134" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />

      {/* Steering wheel + hands steering */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '116px 142px' }}>
        <circle cx="116" cy="142" r="36" fill="none" stroke="#334155" strokeWidth="10" />
        <circle cx="116" cy="142" r="36" fill="none" stroke={INK} strokeWidth="2.2" />
        <line x1="82" y1="142" x2="150" y2="142" stroke="#334155" strokeWidth="8" />
        <line x1="116" y1="142" x2="116" y2="176" stroke="#334155" strokeWidth="8" />
        <circle cx="116" cy="142" r="11" fill="#64748b" stroke={INK} strokeWidth="2.2" />
        {/* Driver hands at 10 & 2 */}
        <circle cx="84" cy="126" r="8.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <circle cx="148" cy="126" r="8.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'go to school': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="150" width="304" height="42" fill="#dcfce7" />
      <line x1="0" y1="150" x2="304" y2="150" stroke={INK} strokeWidth="2.2" />

      {/* Classic brick schoolhouse on right */}
      <rect x="172" y="72" width="106" height="78" rx="4" fill="#f87171" stroke={INK} strokeWidth="2.4" />
      <polygon points="164,74 225,38 286,74" fill="#991b1b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Bell tower / clock */}
      <rect x="211" y="24" width="28" height="24" rx="3" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      <circle cx="225" cy="36" r="8" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <line x1="225" y1="36" x2="225" y2="31" stroke={INK} strokeWidth="1.6" />
      <line x1="225" y1="36" x2="229" y2="36" stroke={INK} strokeWidth="1.6" />
      {/* School doors & windows */}
      <rect x="213" y="114" width="24" height="36" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <rect x="184" y="88" width="20" height="22" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <rect x="246" y="88" width="20" height="22" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="2" />

      {/* Student with bright yellow backpack walking toward school */}
      <g className="vv-box vv-anim-float">
        <rect x="44" y="96" width="18" height="26" rx="6" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
        <circle cx="66" cy="78" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 52 74 C 54 58 80 58 80 74 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
        <path d="M 56 94 L 76 94 L 78 126 L 54 126 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="61" y1="126" x2="54" y2="148" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="71" y1="126" x2="80" y2="146" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>

      <DirectionArrow x1={96} y1={114} x2={156} y2={114} color="#285bcc" width={3.8} head={9} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'go to work': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="152" width="304" height="40" fill="#e2e8f0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke={INK} strokeWidth="2.2" />

      {/* Sleek glass corporate tower on right */}
      <rect x="188" y="26" width="84" height="126" rx="6" fill="#60a5fa" stroke={INK} strokeWidth="2.6" />
      <rect x="216" y="120" width="28" height="32" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      {[42, 64, 86].map((wy) => (
        <g key={wy}>
          <rect x="200" y={wy} width="18" height="14" rx="2" fill="#eff6ff" />
          <rect x="224" y={wy} width="14" height="14" rx="2" fill="#eff6ff" />
          <rect x="244" y={wy} width="18" height="14" rx="2" fill="#eff6ff" />
        </g>
      ))}

      {/* Professional walking briskly with leather briefcase */}
      <g className="vv-box vv-anim-float">
        <circle cx="68" cy="72" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 54 68 C 56 52 82 52 82 68 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
        <path d="M 56 88 L 80 88 L 82 124 L 54 124 Z" fill="#334155" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="68,88 65,102 68,108 71,102" fill="#ef4444" />
        {/* Briefcase in hand */}
        <rect x="78" y="114" width="24" height="17" rx="3" fill="#92400e" stroke={INK} strokeWidth="2.2" />
        <path d="M 86 114 L 86 110 L 94 110 L 94 114" stroke={INK} strokeWidth="2" fill="none" />
        <line x1="62" y1="124" x2="54" y2="150" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        <line x1="74" y1="124" x2="84" y2="148" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      </g>

      <DirectionArrow x1={112} y1={108} x2={174} y2={108} color="#285bcc" width={3.8} head={9} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'start work': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* 9:00 AM crisp green-rimmed clock */}
      <AnalogClockDial cx={66} cy={58} r={30} hourAngle={270} minuteAngle={0} rimColor="#16a34a" />

      {/* Clean desk & freshly opened glowing laptop */}
      <rect x="44" y="148" width="224" height="14" rx="6" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      {/* Open laptop screen */}
      <rect x="122" y="62" width="118" height="78" rx="8" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      <rect x="130" y="70" width="102" height="62" rx="4" fill="#dbeafe" />
      {/* Green "Start / Play" emblem on glowing screen */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="181" cy="101" r="19" fill="#16a34a" stroke={INK} strokeWidth="2.2" />
        <polygon points="175,92 175,110 191,101" fill="#ffffff" />
      </g>
      {/* Laptop keyboard base */}
      <polygon points="110,148 252,148 240,140 122,140" fill="#94a3b8" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Steaming morning coffee mug beside laptop */}
      <rect x="74" y="120" width="22" height="28" rx="4" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <SteamWisps x={85} y={114} spread={10} color="#94a3b8" />
      <StarFourPoint cx={254} cy={52} r={9} fill="#22c55e" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'finish work': () => (
    <VocabSvgCanvas bg="#fef9ec">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* 5:00 PM clock */}
      <AnalogClockDial cx={64} cy={56} r={28} hourAngle={150} minuteAngle={0} rimColor="#f59e0b" />

      {/* Relieved worker stretching arms up behind tidy desk */}
      <g className="vv-box vv-anim-float">
        <path d="M 152 94 L 128 62" stroke="#3b82f6" strokeWidth="10" strokeLinecap="round" />
        <path d="M 204 94 L 228 62" stroke="#3b82f6" strokeWidth="10" strokeLinecap="round" />
        <circle cx="126" cy="59" r="6" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        <circle cx="230" cy="59" r="6" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        <path d="M 148 92 L 208 92 L 212 146 L 144 146 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
        <circle cx="178" cy="66" r="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path d="M 158 62 C 158 44 198 44 198 62 C 188 52 168 52 158 62 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2" />
        <path d="M 168 66 Q 172 70 176 66" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 180 66 Q 184 70 188 66" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 171 75 Q 178 81 185 75" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* Desk with closed flat laptop + completed folders + checkmark */}
      <rect x="40" y="146" width="228" height="14" rx="6" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      {/* Closed sleek laptop */}
      <rect x="134" y="136" width="88" height="10" rx="4" fill="#64748b" stroke={INK} strokeWidth="2.2" />
      {/* Stacked completed folders */}
      <rect x="64" y="128" width="48" height="9" rx="2" fill="#fde68a" stroke={INK} strokeWidth="2" />
      <rect x="68" y="137" width="48" height="9" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="2" />
      <CheckBadge cx={244} cy={106} r={16} fill="#16a34a" className="vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'leave work': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <rect x="0" y="152" width="304" height="40" fill="#cbd5e1" />
      <line x1="0" y1="152" x2="304" y2="152" stroke={INK} strokeWidth="2.2" />
      {/* Warm sunset glow on horizon right */}
      <circle cx="268" cy="54" r="22" fill="#fdba74" opacity="0.65" />

      {/* Office building entrance on LEFT */}
      <rect x="26" y="26" width="88" height="126" rx="6" fill="#93c5fd" stroke={INK} strokeWidth="2.6" />
      <rect x="52" y="110" width="36" height="42" fill="#eff6ff" stroke={INK} strokeWidth="2.2" />
      <line x1="70" y1="110" x2="70" y2="152" stroke={INK} strokeWidth="2" />
      {[42, 66, 88].map((wy) => (
        <g key={wy}>
          <rect x="38" y={wy} width="24" height="12" rx="2" fill="#dbeafe" />
          <rect x="78" y={wy} width="24" height="12" rx="2" fill="#dbeafe" />
        </g>
      ))}

      {/* Arrow exiting OUT of office door */}
      <DirectionArrow x1={122} y1={116} x2={176} y2={116} color="#f97316" width={3.8} head={9} className="vv-anim-slide-right" />

      {/* Worker stepping happily away from office */}
      <g className="vv-box vv-anim-float">
        <circle cx="216" cy="74" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 202 70 C 204 54 230 54 230 70 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
        <path d="M 204 90 L 228 90 L 230 126 L 202 126 Z" fill="#0d9488" stroke={INK} strokeWidth="2.2" />
        <rect x="190" y="114" width="22" height="16" rx="3" fill="#85532c" stroke={INK} strokeWidth="2" />
        <line x1="210" y1="126" x2="202" y2="150" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        <line x1="222" y1="126" x2="232" y2="148" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'work from home': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />
      {/* Cozy house architectural outline framing the workspace */}
      <path
        d="M 46 84 L 152 20 L 258 84 L 244 84 L 244 164 L 60 164 L 60 84 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M 38 86 L 152 16 L 266 86" stroke="#285bcc" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Wi-Fi signal waves in roof peak */}
      <g className="vv-box vv-anim-rays">
        <circle cx="152" cy="58" r="3" fill="#285bcc" />
        <path d="M 142 50 A 14 14 0 0 1 162 50" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M 136 43 A 22 22 0 0 1 168 43" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>

      {/* Person in cozy sweater working on laptop at home desk */}
      <circle cx="136" cy="92" r="16" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 120 88 C 122 72 152 72 152 88 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2" />
      <path d="M 116 110 L 156 110 L 160 144 L 112 144 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />

      {/* Home desk + open laptop + houseplant + mug */}
      <rect x="76" y="144" width="152" height="10" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <polygon points="146,144 196,144 204,116 154,116" fill="#334155" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Potted plant */}
      <polygon points="88,144 106,144 103,128 91,128" fill="#ea580c" stroke={INK} strokeWidth="2" />
      <path d="M 97 128 Q 84 114 92 106 Q 100 114 97 128 Z" fill="#16a34a" stroke={INK} strokeWidth="1.8" />
      <path d="M 97 128 Q 112 114 104 106 Q 96 114 97 128 Z" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
      {/* Steaming cup */}
      <rect x="210" y="128" width="14" height="16" rx="3" fill="#ec4899" stroke={INK} strokeWidth="1.8" />
      <SteamWisps x={217} y={124} spread={8} color="#94a3b8" />
    </VocabSvgCanvas>
  ),

  'overtime': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Night office window with crescent moon */}
      <rect x="28" y="24" width="58" height="58" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2.2" />
      <CrescentMoon cx={56} cy={52} r={13} />

      {/* Clock at 9:30 PM with glowing coral overtime sector (5:00 -> 9:30) */}
      <AnalogClockDial
        cx={240}
        cy={56}
        r={32}
        hourAngle={285}
        minuteAngle={180}
        rimColor="#ef4444"
        sectorStart={150}
        sectorEnd={285}
        sectorFill="rgba(239, 68, 68, 0.32)"
      />

      {/* Angled desk lamp casting golden cone of light */}
      <polygon points="82,78 196,150 96,150" fill="#fef08a" opacity="0.16" />
      <path d="M 76 150 L 66 96 L 88 76" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <polygon points="82,70 100,82 88,90 74,78" fill="#fbbf24" stroke={INK} strokeWidth="2" />

      {/* Tired late-night worker + tall stack of files */}
      <circle cx="152" cy="96" r="16" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 136 92 C 138 76 168 76 168 92 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      <line x1="145" y1="96" x2="151" y2="96" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <line x1="155" y1="96" x2="161" y2="96" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 134 114 L 170 114 L 174 150 L 130 150 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />

      {/* Desk + glowing laptop + stacked paperwork */}
      <rect x="48" y="150" width="208" height="12" rx="5" fill="#78350f" stroke={INK} strokeWidth="2.2" />
      <polygon points="118,150 174,150 182,122 126,122" fill="#93c5fd" stroke={INK} strokeWidth="2.2" />
      {[122, 130, 138, 144].map((py, idx) => (
        <rect key={idx} x="194" y={py} width="42" height="7" rx="2" fill="#f8fafc" stroke={INK} strokeWidth="1.6" />
      ))}
    </VocabSvgCanvas>
  ),

  'school': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Green schoolyard lawn */}
      <rect x="0" y="150" width="304" height="42" fill="#bbf7d0" />
      <line x1="0" y1="150" x2="304" y2="150" stroke={INK} strokeWidth="2.4" />
      <GroundShadow cx={152} cy={156} rx={108} ry={7} />

      {/* Flagpole on left */}
      <line x1="46" y1="42" x2="46" y2="150" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <polygon points="46,44 74,52 46,60" fill="#285bcc" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Symmetrical classic school building (crisp static facility) */}
      <rect x="74" y="76" width="156" height="74" rx="4" fill="#fca5a5" stroke={INK} strokeWidth="2.6" />
      <polygon points="64,78 152,38 240,78" fill="#dc2626" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      {/* Central clock gable */}
      <rect x="122" y="54" width="60" height="96" fill="#fecaca" stroke={INK} strokeWidth="2.4" />
      <polygon points="116,56 152,26 188,56" fill="#b91c1c" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <AnalogClockDial cx={152} cy={66} r={15} hourAngle={-60} minuteAngle={0} rimColor={INK} />

      {/* Double arched school doors */}
      <path d="M 136 150 L 136 116 A 16 16 0 0 1 168 116 L 168 150 Z" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      <line x1="152" y1="100" x2="152" y2="150" stroke={INK} strokeWidth="2" />

      {/* Classroom windows */}
      {[88, 194].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="90" width="22" height="22" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="2" />
          <rect x={wx} y="120" width="22" height="22" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="2" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'do homework': () => (
    <VocabSvgCanvas bg="#fef9ec">
      <GroundShadow cx={152} cy={172} rx={110} ry={8} />
      {/* Focused student seated at study desk */}
      <circle cx="152" cy="60" r="22" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 130 56 C 130 34 174 34 174 56 C 162 46 142 46 130 56 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
      {/* Eyes looking down at notebook */}
      <circle cx="145" cy="64" r="2.2" fill={INK} />
      <circle cx="159" cy="64" r="2.2" fill={INK} />
      <path d="M 147 72 Q 152 75 157 72" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 118 134 C 122 92 182 92 186 134 Z" fill="#285bcc" stroke={INK} strokeWidth="2.4" />

      {/* Study desk */}
      <rect x="38" y="134" width="228" height="14" rx="6" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />

      {/* Open notebook laid on desk */}
      <polygon points="108,134 196,134 188,118 116,118" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="152" y1="118" x2="152" y2="134" stroke="#94a3b8" strokeWidth="1.8" />

      {/* Stacked textbooks on left */}
      <rect x="56" y="122" width="42" height="12" rx="3" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <rect x="60" y="110" width="38" height="12" rx="3" fill="#16a34a" stroke={INK} strokeWidth="2" />

      {/* Connected arm & hand actively writing with yellow pencil */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '182px 116px' }}>
        <path d="M 182 116 L 172 118" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M 182 116 L 172 118" stroke="#285bcc" strokeWidth="8.5" strokeLinecap="round" />
        <line x1="158" y1="126" x2="184" y2="96" stroke={INK} strokeWidth="9.5" strokeLinecap="round" />
        <line x1="158" y1="126" x2="184" y2="96" stroke="#facc15" strokeWidth="5.2" strokeLinecap="round" />
        <polygon points="155,129 158,124 161,127" fill={INK} />
        <circle cx="172" cy="118" r="7" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'homework': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={10} />
      {/* Closed hardcover textbook underneath */}
      <rect x="52" y="42" width="112" height="112" rx="8" fill="#285bcc" stroke={INK} strokeWidth="2.6" />
      <rect x="60" y="42" width="12" height="112" fill="#1e40af" />

      {/* Crisp assignment worksheet angled on right (static noun composition) */}
      <g transform="rotate(4 176 96)">
        <rect x="122" y="28" width="108" height="132" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
        {/* Geometric triangle diagram + lines */}
        <polygon points="142,74 166,46 184,74" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="138" y1="92" x2="212" y2="92" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="138" y1="106" x2="204" y2="106" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="138" y1="120" x2="212" y2="120" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="138" y1="134" x2="186" y2="134" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
        <CheckBadge cx={206} cy={54} r={11} fill="#16a34a" />
      </g>

      {/* Yellow HB pencil with pink eraser */}
      <g transform="rotate(-28 112 126)">
        <rect x="68" y="120" width="84" height="11" rx="2" fill="#facc15" stroke={INK} strokeWidth="2.2" />
        <rect x="144" y="120" width="12" height="11" rx="2" fill="#fb7185" stroke={INK} strokeWidth="2" />
        <polygon points="54,125.5 68,120 68,131" fill="#fde68a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="54,125.5 60,123 60,128" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'have a break': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={148} cy={168} rx={100} ry={9} />
      {/* Cozy lounge armchair */}
      <rect x="68" y="72" width="136" height="84" rx="22" fill="#fde68a" stroke={INK} strokeWidth="2.6" />
      <rect x="56" y="112" width="160" height="46" rx="16" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
      <line x1="82" y1="158" x2="76" y2="168" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <line x1="190" y1="158" x2="196" y2="168" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />

      {/* Relaxed person leaning back with warm mug */}
      <path d="M 106 140 C 110 102 162 102 166 140 Z" fill="#0d9488" stroke={INK} strokeWidth="2.2" />
      <circle cx="136" cy="78" r="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 116 74 C 116 54 156 54 156 74 C 146 64 126 64 116 74 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2" />
      <path d="M 126 78 Q 130 82 134 78" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 138 78 Q 142 82 146 78" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 130 87 Q 136 92 142 87" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <rect x="148" y="112" width="16" height="20" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <SteamWisps x={156} y={106} spread={8} color="#94a3b8" />

      {/* Floating teal Pause ("||") badge */}
      <g className="vv-box vv-anim-float">
        <circle cx="236" cy="60" r="24" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
        <rect x="226" y="48" width="7" height="24" rx="3" fill="#ffffff" />
        <rect x="239" y="48" width="7" height="24" rx="3" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'leave the house': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="152" width="304" height="40" fill="#dcfce7" />
      <line x1="0" y1="152" x2="304" y2="152" stroke={INK} strokeWidth="2.2" />

      {/* Cozy house on LEFT with front door open */}
      <rect x="24" y="68" width="96" height="84" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="2.6" />
      <polygon points="16,70 72,28 128,70" fill="#ef4444" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      {/* Open front doorway */}
      <rect x="68" y="98" width="32" height="54" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <polygon points="68,98 52,104 52,156 68,152" fill="#b47b4c" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Outward arrow exiting the house */}
      <DirectionArrow x1={116} y1={118} x2={176} y2={118} color="#285bcc" width={3.8} head={9} className="vv-anim-slide-right" />

      {/* Person stepping out onto path holding house key */}
      <g className="vv-box vv-anim-float">
        <circle cx="216" cy="76" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 202 72 C 204 56 230 56 230 72 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2" />
        <path d="M 204 92 L 228 92 L 230 126 L 202 126 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
        {/* Brass house key in hand */}
        <circle cx="242" cy="108" r="5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
        <line x1="247" y1="108" x2="258" y2="108" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        <line x1="210" y1="126" x2="202" y2="150" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="222" y1="126" x2="232" y2="148" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'go home': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <rect x="0" y="152" width="304" height="40" fill="#dcfce7" />
      <line x1="0" y1="152" x2="304" y2="152" stroke={INK} strokeWidth="2.2" />

      {/* Warm welcoming home on RIGHT with glowing windows */}
      <rect x="242" y="34" width="14" height="28" fill="#9a3412" stroke={INK} strokeWidth="2.2" />
      <SteamWisps x={249} y={28} spread={8} color="#fdba74" />
      <rect x="178" y="68" width="102" height="84" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="2.6" />
      <polygon points="168,70 229,26 290,70" fill="#ea580c" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      {/* Warm glowing yellow windows & welcoming door */}
      <rect x="192" y="88" width="24" height="24" rx="3" fill="#fde047" stroke={INK} strokeWidth="2" />
      <rect x="244" y="88" width="24" height="24" rx="3" fill="#fde047" stroke={INK} strokeWidth="2" />
      <rect x="218" y="108" width="22" height="44" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />

      {/* Person walking toward warm home */}
      <g className="vv-box vv-anim-float">
        <circle cx="64" cy="76" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 50 72 C 52 56 78 56 78 72 Z" fill="#334155" stroke={INK} strokeWidth="2" />
        <path d="M 52 92 L 76 92 L 78 126 L 50 126 Z" fill="#16a34a" stroke={INK} strokeWidth="2.2" />
        <line x1="58" y1="126" x2="50" y2="150" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="70" y1="126" x2="80" y2="148" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Inward arrow pointing INTO home */}
      <DirectionArrow x1={98} y1={118} x2={162} y2={118} color="#ea580c" width={3.8} head={9} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Home and errands (14 terms)
     ======================================================================== */
  'buy groceries': () => (
    <VocabSvgCanvas bg="#fef9ec">
      <GroundShadow cx={152} cy={168} rx={96} ry={9} />
      {/* Checkout counter belt */}
      <rect x="34" y="152" width="236" height="14" rx="5" fill="#475569" stroke={INK} strokeWidth="2.4" />

      {/* Tall kraft-paper grocery bag overflowing with fresh produce */}
      <g>
        {/* French baguette sticking out */}
        <rect
          x="104"
          y="42"
          width="22"
          height="56"
          rx="11"
          transform="rotate(-14 115 70)"
          fill="#f59e0b"
          stroke={INK}
          strokeWidth="2.2"
        />
        <line x1="106" y1="54" x2="116" y2="50" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
        <line x1="109" y1="64" x2="119" y2="60" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />

        {/* Fresh leafy greens */}
        <circle cx="144" cy="68" r="15" fill="#22c55e" stroke={INK} strokeWidth="2.2" />
        <circle cx="158" cy="64" r="14" fill="#16a34a" stroke={INK} strokeWidth="2.2" />

        {/* Blue milk carton */}
        <rect x="162" y="54" width="26" height="38" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
        <polygon points="162,54 175,44 188,54" fill="#3b82f6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

        {/* Brown kraft paper grocery bag */}
        <polygon
          points="94,76 202,76 196,152 100,152"
          fill="#d97706"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <polygon points="94,76 202,76 198,86 98,86" fill="#b45309" />
        {/* Red apple & carrot peeking */}
        <circle cx="132" cy="76" r="10" fill="#ef4444" stroke={INK} strokeWidth="2" />
      </g>

      {/* Price / payment receipt badge + item dropping in */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="238" cy="96" r="21" fill="#16a34a" stroke={INK} strokeWidth="2.4" />
        {/* Crisp geometric dollar-coin emblem */}
        <path
          d="M 243 89 C 236 86 232 91 238 95 C 245 99 240 105 233 102"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <line x1="238" y1="84" x2="238" y2="108" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={64} y1={52} x2={88} y2={76} color="#285bcc" width={3.4} head={8} className="vv-anim-slide-down" />
    </VocabSvgCanvas>
  ),

  'run errands': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Winding neighborhood errand loop path */}
      <path
        d="M 62 128 C 62 56 152 56 152 96 C 152 136 242 136 242 66"
        stroke="#cbd5e1"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 62 128 C 62 56 152 56 152 96 C 152 136 242 136 242 66"
        stroke="#285bcc"
        strokeWidth="2.6"
        strokeDasharray="6 6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Stop 1: Post / parcel drop-off box */}
      <circle cx="62" cy="130" r="24" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="49" y="120" width="26" height="20" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <line x1="49" y1="128" x2="75" y2="128" stroke={INK} strokeWidth="1.8" />
      <CheckBadge cx={80} cy={112} r={8.5} fill="#16a34a" />

      {/* Stop 2: Dry cleaning / hanger stop (active moving marker) */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="96" r="26" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.6" />
        <path d="M 152 80 A 4 4 0 1 1 156 84 L 152 87 L 136 99 L 168 99 L 152 87" stroke={INK} strokeWidth="2.4" fill="none" strokeLinejoin="round" />
        <CheckBadge cx={172} cy={76} r={8.5} fill="#16a34a" />
      </g>

      {/* Stop 3: Grocery bag stop */}
      <circle cx="242" cy="64" r="24" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <polygon points="231,56 253,56 251,76 233,76" fill="#d97706" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="238" cy="54" r="5" fill="#22c55e" stroke={INK} strokeWidth="1.6" />
      <circle cx="246" cy="54" r="5" fill="#ef4444" stroke={INK} strokeWidth="1.6" />

      <DirectionArrow x1={96} y1={52} x2={126} y2={62} color="#285bcc" width={3} head={7} />
      <DirectionArrow x1={184} y1={132} x2={214} y2={116} color="#285bcc" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'clear the table': () => (
    <VocabSvgCanvas bg="#fef7ec">
      <GroundShadow cx={152} cy={172} rx={112} ry={8} />
      {/* Smiling person standing behind table clearing the stacked dishes */}
      <path d="M 118 118 C 122 80 182 80 186 118 Z" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
      <circle cx="152" cy="46" r="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 132 42 C 132 22 172 22 172 42 C 162 32 142 32 132 42 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2" />
      <circle cx="145" cy="46" r="2.1" fill={INK} />
      <circle cx="159" cy="46" r="2.1" fill={INK} />
      <path d="M 146 54 Q 152 59 158 54" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Clean wooden dining table surface */}
      <polygon
        points="38,144 266,144 244,116 60,116"
        fill="#ca8a56"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="38" y="144" width="228" height="10" rx="4" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      <rect x="64" y="154" width="12" height="18" fill="#78350f" stroke={INK} strokeWidth="2" />
      <rect x="228" y="154" width="12" height="18" fill="#78350f" stroke={INK} strokeWidth="2" />

      {/* Sparkling clean table shine left behind */}
      <StarFourPoint cx={86} cy={128} r={8} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={218} cy={130} r={7} fill="#fef08a" className="vv-anim-twinkle-2" />

      {/* Connected sleeves & hands lifting stacked dinnerware UP off the table */}
      <g className="vv-box vv-anim-float">
        <path d="M 122 96 Q 100 100 112 96" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M 122 96 Q 100 100 112 96" fill="none" stroke="#0d9488" strokeWidth="9" strokeLinecap="round" />
        <path d="M 182 96 Q 204 100 192 96" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M 182 96 Q 204 100 192 96" fill="none" stroke="#0d9488" strokeWidth="9" strokeLinecap="round" />
        {/* Stacked plates + bowl + spoon on top */}
        <ellipse cx="152" cy="98" rx="42" ry="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="152" cy="90" rx="38" ry="9" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
        <path d="M 128 72 L 176 72 C 174 86 164 90 152 90 C 140 90 130 86 128 72 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
        <line x1="160" y1="72" x2="176" y2="58" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
        {/* Hands gripping both sides of stack */}
        <circle cx="110" cy="96" r="7" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <circle cx="194" cy="96" r="7" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Upward clearing arrow */}
      <DirectionArrow x1={152} y1={140} x2={152} y2={116} color="#285bcc" width={3.6} head={8} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'dishes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={160} rx={108} ry={10} />
      {/* Kitchen counter shelf */}
      <rect x="30" y="148" width="244" height="12" rx="6" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />

      {/* Tall neat stack of ceramic dinner plates on left (static noun showcase) */}
      {[138, 128, 118, 108].map((py, idx) => (
        <g key={idx}>
          <ellipse
            cx="104"
            cy={py}
            rx="44"
            ry="10"
            fill={idx % 2 === 0 ? '#ffffff' : '#dbeafe'}
            stroke={INK}
            strokeWidth="2.2"
          />
        </g>
      ))}
      {/* Nested ceramic bowls on top */}
      <path d="M 78 88 L 130 88 C 128 106 118 110 104 110 C 90 110 80 106 78 88 Z" fill="#38bdf8" stroke={INK} strokeWidth="2.4" />
      <path d="M 84 74 L 124 74 C 122 88 114 90 104 90 C 94 90 86 88 84 74 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" />

      {/* Upright display dinner plate with blue rim + teacup + cutlery on right */}
      <circle cx="198" cy="102" r="42" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <circle cx="198" cy="102" r="32" fill="none" stroke="#285bcc" strokeWidth="2.2" />
      {/* Teacup in front */}
      <path d="M 196 122 L 232 122 L 228 148 L 200 148 Z" fill="#fef3c7" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 232 128 C 242 128 242 142 230 142" stroke={INK} strokeWidth="3.5" fill="none" />
      {/* Silver fork & spoon */}
      <line x1="256" y1="88" x2="256" y2="146" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="256" cy="82" rx="5.5" ry="9" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'do the dishes / wash the dishes': () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Kitchen sink basin & arched chrome faucet */}
      <rect x="34" y="118" width="236" height="48" rx="8" fill="#94a3b8" stroke={INK} strokeWidth="2.6" />
      <rect x="46" y="118" width="212" height="36" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="2" />

      {/* Curved faucet + running water droplet */}
      <path
        d="M 82 118 L 82 48 A 22 22 0 0 1 126 48 L 126 60"
        stroke={INK}
        strokeWidth="11.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 82 118 L 82 48 A 22 22 0 0 1 126 48 L 126 60"
        stroke="#94a3b8"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <line x1="126" y1="62" x2="126" y2="116" stroke="#38bdf8" strokeWidth="4" strokeDasharray="8 5" className="vv-anim-drip" />

      {/* Round white plate held in soapy sink + yellow sponge scrubbing */}
      <circle cx="174" cy="96" r="38" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <circle cx="174" cy="96" r="27" fill="none" stroke="#cbd5e1" strokeWidth="1.8" />

      {/* Scrubbing yellow sponge with green pad */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '204px 90px' }}>
        <rect x="164" y="78" width="38" height="24" rx="5" fill="#facc15" stroke={INK} strokeWidth="2.2" />
        <rect x="164" y="78" width="38" height="7" rx="3" fill="#16a34a" stroke={INK} strokeWidth="1.8" />
        <circle cx="176" cy="92" r="2" fill="#ca8a04" />
        <circle cx="188" cy="95" r="2.2" fill="#ca8a04" />
      </g>

      {/* Fluffy white soap suds along sink rim + floating bubbles */}
      <path
        d="M 48 120 C 52 106 72 106 78 116 C 88 104 112 104 120 116 C 132 104 156 106 164 118 C 178 106 204 106 214 118 C 228 106 250 108 256 120 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2"
      />
      <GlossyBubbles
        items={[
          [144, 62, 7.5, 'vv-anim-float'],
          [226, 56, 9, 'vv-anim-float-delay'],
          [242, 76, 5.5, 'vv-anim-float'],
        ]}
      />
    </VocabSvgCanvas>
  ),

  'do the housework': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Living room floor & rug */}
      <rect x="0" y="146" width="304" height="46" fill="#fef3c7" />
      <line x1="0" y1="146" x2="304" y2="146" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="182" cy="162" rx="84" ry="12" fill="#dbeafe" stroke="#60a5fa" strokeWidth="2" />

      {/* Person actively pushing vacuum cleaner across rug */}
      <circle cx="92" cy="60" r="16" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 76 56 C 78 40 108 40 108 56 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2" />
      <path d="M 88 66 Q 94 70 98 66" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 78 78 L 106 78 L 108 118 L 76 118 Z" fill="#0d9488" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="84" y1="118" x2="76" y2="148" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <line x1="98" y1="118" x2="108" y2="148" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />

      {/* Vacuum wand, connected arm & floor nozzle gliding back and forth */}
      <g className="vv-box vv-anim-wave">
        <path d="M 94 86 L 114 96" stroke={INK} strokeWidth="11.5" strokeLinecap="round" />
        <path d="M 94 86 L 114 96" stroke="#0d9488" strokeWidth="7" strokeLinecap="round" />
        <line x1="112" y1="95" x2="196" y2="154" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        <circle cx="114" cy="96" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        {/* Upright canister body on wand */}
        <rect
          x="136"
          y="102"
          width="20"
          height="38"
          rx="6"
          transform="rotate(-54 146 121)"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.2"
        />
        {/* Floor head */}
        <rect x="180" y="150" width="44" height="12" rx="5" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Clean floor sparkles */}
      <StarFourPoint cx={244} cy={136} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={220} cy={120} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'do the laundry': (uid) => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Modern front-loading washing machine */}
      <rect x="64" y="24" width="114" height="142" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <line x1="64" y1="54" x2="178" y2="54" stroke="#cbd5e1" strokeWidth="2.2" />
      <rect x="76" y="34" width="34" height="12" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      <circle cx="154" cy="40" r="7" fill="#285bcc" stroke={INK} strokeWidth="2" />

      {/* Circular glass drum door */}
      <circle cx="121" cy="110" r="40" fill="#e2e8f0" stroke={INK} strokeWidth="2.6" />
      <defs>
        <clipPath id={`${uid}-drum`}>
          <circle cx="121" cy="110" r="31" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-drum)`}>
        <circle cx="121" cy="110" r="31" fill="#bae6fd" />
        {/* Spinning colorful clothes + soapy swirl */}
        <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '121px 110px' }}>
          <path d="M 90 110 Q 108 92 121 110 T 152 110 L 152 145 L 90 145 Z" fill="#38bdf8" />
          <circle cx="110" cy="98" r="14" fill="#fb7185" stroke={INK} strokeWidth="1.8" />
          <circle cx="134" cy="118" r="13" fill="#facc15" stroke={INK} strokeWidth="1.8" />
          <circle cx="112" cy="124" r="11" fill="#4ade80" stroke={INK} strokeWidth="1.8" />
        </g>
      </g>
      <circle cx="121" cy="110" r="31" fill="none" stroke={INK} strokeWidth="2.2" />

      {/* Woven laundry basket with neatly folded towels on right */}
      <rect x="198" y="102" width="60" height="10" rx="4" fill="#60a5fa" stroke={INK} strokeWidth="2" />
      <rect x="196" y="112" width="64" height="10" rx="4" fill="#fca5a5" stroke={INK} strokeWidth="2" />
      <polygon
        points="190,122 266,122 258,166 198,166"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line x1="202" y1="136" x2="254" y2="136" stroke="#b45309" strokeWidth="2" />
      <line x1="204" y1="150" x2="252" y2="150" stroke="#b45309" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'housework': () => (
    <VocabSvgCanvas bg="#fef9ec">
      <GroundShadow cx={152} cy={166} rx={104} ry={9} />
      {/* Static emblem of household chore tools: straw broom, cleaning bucket, spray bottle & cloth */}
      {/* Angled wooden broom behind */}
      <g transform="rotate(16 186 96)">
        <rect x="182" y="20" width="8" height="104" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
        <polygon points="164,122 208,122 216,158 156,158" fill="#eab308" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="166" y="120" width="40" height="8" rx="3" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <line x1="172" y1="142" x2="170" y2="156" stroke="#a16207" strokeWidth="2" />
        <line x1="186" y1="142" x2="186" y2="156" stroke="#a16207" strokeWidth="2" />
        <line x1="200" y1="142" x2="202" y2="156" stroke="#a16207" strokeWidth="2" />
      </g>

      {/* Blue cleaning bucket with soapy foam & draped yellow cloth */}
      <path d="M 78 96 A 40 28 0 0 1 158 96" stroke="#64748b" strokeWidth="3" fill="none" />
      <path d="M 80 94 C 86 84 104 84 112 92 C 122 82 146 84 156 94 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <polygon
        points="76,94 160,94 150,158 86,158"
        fill="#3b82f6"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <rect x="72" y="90" width="92" height="9" rx="4.5" fill="#60a5fa" stroke={INK} strokeWidth="2.2" />
      {/* Draped microfiber cloth */}
      <path d="M 92 92 L 116 92 L 112 126 L 88 122 Z" fill="#facc15" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Teal trigger spray bottle on left */}
      <path
        d="M 52 114 L 74 114 L 78 158 L 48 158 Z"
        fill="#0d9488"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="57" y="102" width="12" height="12" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <path d="M 50 96 L 74 96 L 74 104 L 56 104 Z" fill="#ef4444" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 56 104 L 50 112" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'iron a shirt': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={108} ry={7} />
      {/* Scissor-leg ironing board */}
      <line x1="88" y1="126" x2="196" y2="170" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="196" y1="126" x2="88" y2="170" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
      <path
        d="M 38 118 C 38 108 62 106 84 106 L 256 106 C 264 106 268 112 268 118 C 268 124 264 126 256 126 L 56 126 C 44 126 38 123 38 118 Z"
        fill="#dbeafe"
        stroke={INK}
        strokeWidth="2.4"
      />

      {/* Crisp blue collared shirt laid flat across ironing board */}
      <path
        d="M 86 98 L 222 98 L 234 118 L 218 122 L 210 114 L 210 132 L 96 132 L 96 114 L 84 122 L 72 114 Z"
        fill="#60a5fa"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <polygon points="140,98 154,108 168,98" fill="#ffffff" stroke={INK} strokeWidth="1.8" />

      {/* Steam iron gliding smoothly with rising steam puffs */}
      <g className="vv-box vv-anim-wave">
        <SteamWisps x={136} y={76} spread={20} color="#94a3b8" />
        {/* Iron handle */}
        <path
          d="M 140 76 L 184 76 L 188 92"
          stroke="#285bcc"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Streamlined iron body */}
        <path
          d="M 118 100 C 124 84 146 80 192 80 L 196 100 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="118" y1="102" x2="196" y2="102" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'make the bed': () => (
    <VocabSvgCanvas bg="#fef9ec">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />
      {/* Wooden bed frame & plump white pillows */}
      <rect x="38" y="62" width="14" height="100" rx="6" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      <rect x="252" y="102" width="14" height="60" rx="6" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      <rect x="52" y="116" width="200" height="30" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <rect x="52" y="140" width="200" height="14" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
      <rect x="58" y="94" width="52" height="22" rx="9" fill="#ffffff" stroke={INK} strokeWidth="2.2" />

      {/* Person standing at foot of bed smoothing blanket */}
      <circle cx="266" cy="58" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 251 54 C 253 38 281 38 281 54 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2" />
      <path d="M 254 74 L 278 74 L 280 112 L 252 112 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />

      {/* Billowing fresh patterned duvet + connected arm shaking it smooth */}
      <g className="vv-box vv-anim-float">
        <path d="M 262 84 L 246 92" stroke={INK} strokeWidth="12.5" strokeLinecap="round" />
        <path d="M 262 84 L 246 92" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
        <path
          d="M 96 104 Q 148 76 202 96 T 250 92 L 246 132 Q 192 124 144 132 T 96 132 Z"
          fill="#38bdf8"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 104 114 Q 152 94 242 106" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Hand holding sheet corner */}
        <circle cx="246" cy="92" r="7.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      </g>

      <StarFourPoint cx={142} cy={62} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'take out the trash': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="152" width="304" height="40" fill="#e2e8f0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke={INK} strokeWidth="2.2" />

      {/* Outdoor fluted steel/slate curbside trash bin with lifted lid on right */}
      <g transform="rotate(24 236 62)">
        <rect x="192" y="56" width="68" height="10" rx="5" fill="#64748b" stroke={INK} strokeWidth="2.2" />
        <path d="M 216 56 L 216 48 L 236 48 L 236 56" stroke={INK} strokeWidth="2.4" fill="none" />
      </g>
      <polygon
        points="186,78 254,78 246,152 194,152"
        fill="#94a3b8"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {[204, 220, 236].map((fx) => (
        <line key={fx} x1={fx} y1="88" x2={fx} y2="142" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      ))}

      {/* Tied dark-slate trash bag lifted toward the bin */}
      <g className="vv-box vv-anim-float">
        {/* Bunny-ear tie & red drawstring */}
        <path d="M 76 68 L 84 52 L 88 64 L 94 52 L 100 68 Z" fill="#334155" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="78" y="66" width="20" height="5" rx="2.5" fill="#ef4444" />
        {/* Plump tied trash bag */}
        <path
          d="M 80 71 C 54 84 50 128 68 136 C 80 142 96 142 108 136 C 126 128 122 84 96 71 Z"
          fill="#334155"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path d="M 68 92 A 24 28 0 0 0 68 122" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </g>

      <DirectionArrow x1={128} y1={96} x2={174} y2={96} color="#285bcc" width={3.8} head={9} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'feed the cat': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={164} rx={104} ry={9} />
      {/* Eager ginger tabby cat on left with swaying upright tail */}
      <g>
        {/* Swaying curved cat tail */}
        <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '64px 138px' }}>
          <path
            d="M 64 138 C 40 132 38 92 54 86"
            stroke={INK}
            strokeWidth="13.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 64 138 C 40 132 38 92 54 86"
            stroke="#f97316"
            strokeWidth="8.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
        {/* Seated cat body */}
        <ellipse cx="88" cy="128" rx="24" ry="28" fill="#fb923c" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="94" cy="132" rx="12" ry="18" fill="#ffedd5" />
        {/* Cat head + pointed triangle ears + whiskers */}
        <polygon points="74,78 70,56 88,68" fill="#fb923c" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="116,78 120,56 102,68" fill="#fb923c" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="95" cy="84" r="20" fill="#fb923c" stroke={INK} strokeWidth="2.4" />
        <circle cx="89" cy="82" r="2.5" fill={INK} />
        <circle cx="103" cy="82" r="2.5" fill={INK} />
        <polygon points="94,88 99,88 96.5,92" fill="#fb7185" />
        <line x1="72" y1="86" x2="83" y2="88" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="72" y1="92" x2="83" y2="91" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="109" y1="88" x2="120" y2="86" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="109" y1="91" x2="120" y2="92" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Teal cat dish with fish emblem */}
      <polygon
        points="150,136 218,136 226,158 142,158"
        fill="#0d9488"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="184" cy="136" rx="34" ry="7" fill="#92400e" stroke={INK} strokeWidth="2" />
      {/* Tiny white fish icon on bowl */}
      <ellipse cx="182" cy="148" rx="8" ry="4" fill="#ffffff" />
      <polygon points="190,148 196,144 196,152" fill="#ffffff" />

      {/* Tilted cat-food box pouring kibble pellets */}
      <g transform="rotate(-32 232 62)">
        <rect x="208" y="36" width="44" height="54" rx="6" fill="#ec4899" stroke={INK} strokeWidth="2.4" />
        <circle cx="230" cy="63" r="10" fill="#fce7f3" />
      </g>
      <g className="vv-anim-drip">
        <circle cx="188" cy="92" r="3.8" fill="#78350f" />
        <circle cx="180" cy="104" r="3.8" fill="#92400e" />
        <circle cx="186" cy="116" r="3.8" fill="#78350f" />
      </g>
    </VocabSvgCanvas>
  ),

  'feed the dog': () => (
    <VocabSvgCanvas bg="#fef7ec">
      <GroundShadow cx={152} cy={164} rx={106} ry={9} />
      {/* Happy golden puppy with wagging tail & floppy ears */}
      <g>
        {/* Fast-wagging tail */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '60px 134px' }}>
          <path d="M 60 134 Q 36 118 42 98" stroke={INK} strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M 60 134 Q 36 118 42 98" stroke="#d97706" strokeWidth="9" strokeLinecap="round" fill="none" />
        </g>
        {/* Dog body + red collar */}
        <ellipse cx="88" cy="128" rx="26" ry="28" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
        <rect x="74" y="96" width="32" height="8" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <circle cx="94" cy="106" r="4" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
        {/* Dog head, snout, happy pink tongue & floppy brown ear */}
        <circle cx="92" cy="76" r="21" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="74" cy="80" rx="8" ry="16" transform="rotate(14 74 80)" fill="#92400e" stroke={INK} strokeWidth="2.2" />
        <ellipse cx="108" cy="82" rx="11" ry="8" fill="#fef3c7" stroke={INK} strokeWidth="2" />
        <circle cx="114" cy="79" r="3.8" fill={INK} />
        <circle cx="96" cy="71" r="2.6" fill={INK} />
        <path d="M 104 88 Q 108 98 112 88" fill="#fb7185" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Blue dog bowl with white bone emblem */}
      <polygon
        points="152,134 226,134 236,158 142,158"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="189" cy="134" rx="37" ry="7.5" fill="#78350f" stroke={INK} strokeWidth="2" />
      {/* Bone icon on front of bowl */}
      <line x1="181" y1="147" x2="197" y2="147" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="180" cy="145" r="2.6" fill="#ffffff" />
      <circle cx="180" cy="149" r="2.6" fill="#ffffff" />
      <circle cx="198" cy="145" r="2.6" fill="#ffffff" />
      <circle cx="198" cy="149" r="2.6" fill="#ffffff" />

      {/* Scoop pouring crunchy dog kibble */}
      <g transform="rotate(-25 232 64)">
        <path d="M 202 52 L 244 52 L 238 80 L 208 80 Z" fill="#16a34a" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="244" y="60" width="22" height="8" rx="4" fill="#15803d" stroke={INK} strokeWidth="2" />
      </g>
      <g className="vv-anim-drip">
        <circle cx="192" cy="90" r="4.2" fill="#78350f" />
        <circle cx="184" cy="102" r="4.2" fill="#92400e" />
        <circle cx="190" cy="114" r="4.2" fill="#78350f" />
      </g>
    </VocabSvgCanvas>
  ),

  'walk the dog': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Green park path & leafy tree */}
      <rect x="0" y="148" width="304" height="44" fill="#dcfce7" />
      <rect x="0" y="154" width="304" height="22" fill="#fde68a" stroke={INK} strokeWidth="2" />
      {/* Park tree in background */}
      <rect x="244" y="88" width="12" height="60" fill="#85532c" stroke={INK} strokeWidth="2" />
      <circle cx="250" cy="68" r="28" fill="#4ade80" stroke={INK} strokeWidth="2.2" />
      <circle cx="232" cy="78" r="18" fill="#22c55e" stroke={INK} strokeWidth="2" />

      {/* Person & cheerful dog trotting together on red leash */}
      <g className="vv-box vv-anim-float">
        {/* Person walking on left */}
        <circle cx="78" cy="62" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 63 58 C 65 42 93 42 93 58 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
        <path d="M 66 80 L 90 80 L 92 120 L 64 120 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
        <line x1="72" y1="120" x2="62" y2="152" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        <line x1="84" y1="120" x2="96" y2="150" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 88 92 L 108 104" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />

        {/* Curved red dog leash */}
        <path
          d="M 108 104 Q 140 128 176 112"
          stroke="#ef4444"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Happy trotting dog on right */}
        <path d="M 154 122 Q 140 110 144 98" stroke="#d97706" strokeWidth="6" strokeLinecap="round" fill="none" />
        <ellipse cx="176" cy="126" rx="22" ry="13" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
        <circle cx="196" cy="110" r="13" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
        <ellipse cx="188" cy="112" rx="5" ry="10" fill="#92400e" stroke={INK} strokeWidth="1.8" />
        <circle cx="206" cy="109" r="2.8" fill={INK} />
        <line x1="162" y1="138" x2="156" y2="154" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="170" y1="138" x2="174" y2="154" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="186" y1="138" x2="182" y2="154" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="194" y1="138" x2="200" y2="152" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
        {/* Red collar */}
        <line x1="184" y1="114" x2="196" y2="122" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Free time, family, and bedtime (12 terms)
     ======================================================================== */
  'café': () => (
    <VocabSvgCanvas bg="#fef9ec">
      {/* Sidewalk pavement */}
      <rect x="0" y="152" width="304" height="40" fill="#e2e8f0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke={INK} strokeWidth="2.4" />

      {/* Charming café storefront (crisp static place illustration) */}
      <rect x="52" y="34" width="156" height="118" rx="6" fill="#fffbeb" stroke={INK} strokeWidth="2.6" />
      {/* Warm cafe window & wooden door */}
      <rect x="68" y="82" width="76" height="48" rx="4" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
      <rect x="156" y="82" width="36" height="70" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <rect x="163" y="90" width="22" height="30" rx="2" fill="#fef3c7" stroke={INK} strokeWidth="1.8" />

      {/* Red-and-white striped scalloped awning */}
      <polygon points="44,74 216,74 208,46 52,46" fill="#ef4444" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {[72, 108, 144, 180].map((sx) => (
        <polygon key={sx} points={`${sx},74 ${sx + 18},74 ${sx + 16},46 ${sx + 2},46`} fill="#ffffff" />
      ))}
      <path
        d="M 44 74 A 10.7 9 0 0 0 65.5 74 A 10.7 9 0 0 0 87 74 A 10.7 9 0 0 0 108.5 74 A 10.7 9 0 0 0 130 74 A 10.7 9 0 0 0 151.5 74 A 10.7 9 0 0 0 173 74 A 10.7 9 0 0 0 194.5 74 A 10.7 9 0 0 0 216 74"
        fill="#ef4444"
        stroke={INK}
        strokeWidth="2.2"
      />

      {/* Hanging wrought-iron coffee cup sign */}
      <line x1="208" y1="56" x2="246" y2="56" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="238" cy="76" r="16" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <path d="M 230 72 L 244 72 L 242 83 L 232 83 Z" fill="#78350f" />
      <path d="M 244 74 C 248 74 248 80 243 80" stroke="#78350f" strokeWidth="2" fill="none" />

      {/* Outdoor bistro round table & chair */}
      <ellipse cx="244" cy="126" rx="22" ry="6" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <line x1="244" y1="132" x2="244" y2="152" stroke={INK} strokeWidth="3" />
      <line x1="234" y1="152" x2="254" y2="152" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'go to a café': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <rect x="0" y="152" width="304" height="40" fill="#e2e8f0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke={INK} strokeWidth="2.2" />

      {/* Welcoming café entrance on RIGHT with steaming cup sign */}
      <rect x="168" y="42" width="114" height="110" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <polygon points="160,76 290,76 282,50 168,50" fill="#0d9488" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {[184, 218, 252].map((sx) => (
        <polygon key={sx} points={`${sx},76 ${sx + 16},76 ${sx + 14},50 ${sx + 2},50`} fill="#ccfbf1" />
      ))}
      {/* Open café doorway & warm window */}
      <rect x="182" y="92" width="36" height="60" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <rect x="230" y="92" width="40" height="36" rx="4" fill="#fde68a" stroke={INK} strokeWidth="2" />
      {/* Rooftop coffee mug emblem + steam */}
      <rect x="214" y="24" width="22" height="18" rx="4" fill="#d97706" stroke={INK} strokeWidth="2.2" />
      <path d="M 236 28 C 243 28 243 38 236 38" stroke={INK} strokeWidth="2.5" fill="none" />
      <SteamWisps x={225} y={18} spread={10} color="#94a3b8" />

      {/* Person strolling happily toward café entrance */}
      <g className="vv-box vv-anim-float">
        <circle cx="66" cy="76" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 52 72 C 54 56 80 56 80 72 Z" fill="#5c3d2e" stroke={INK} strokeWidth="2" />
        <path d="M 54 92 L 78 92 L 80 126 L 52 126 Z" fill="#ec4899" stroke={INK} strokeWidth="2.2" />
        <line x1="60" y1="126" x2="52" y2="150" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="72" y1="126" x2="82" y2="148" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>

      <DirectionArrow x1={100} y1={116} x2={168} y2={116} color="#0d9488" width={3.8} head={9} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'friends': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={170} rx={114} ry={9} />
      {/* Trio of smiling diverse friends standing arm-in-arm */}
      {/* Outlined connecting arms behind shoulders at shoulder height */}
      <path d="M 74 130 Q 152 120 230 130" stroke={INK} strokeWidth="15" strokeLinecap="round" fill="none" />
      <path d="M 74 130 Q 152 120 230 130" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" fill="none" />

      {/* Left friend */}
      <path d="M 52 166 C 56 118 112 118 116 166 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
      <circle cx="84" cy="86" r="21" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 63 82 C 63 58 105 58 105 82 C 95 70 73 70 63 82 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <circle cx="77" cy="86" r="2.2" fill={INK} />
      <circle cx="91" cy="86" r="2.2" fill={INK} />
      <path d="M 78 94 Q 84 100 90 94" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Right friend */}
      <path d="M 188 166 C 192 118 248 118 252 166 Z" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
      <circle cx="220" cy="86" r="21" fill="#dfa378" stroke={INK} strokeWidth="2.4" />
      <path d="M 197 84 C 197 56 243 56 243 84 C 232 70 208 70 197 84 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
      <circle cx="213" cy="86" r="2.2" fill={INK} />
      <circle cx="227" cy="86" r="2.2" fill={INK} />
      <path d="M 214 94 Q 220 100 226 94" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Center friend */}
      <path d="M 114 166 C 118 112 186 112 190 166 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.6" />
      <circle cx="152" cy="78" r="23" fill="#f5c29b" stroke={INK} strokeWidth="2.4" />
      <path d="M 129 74 C 129 48 175 48 175 74 C 163 62 141 62 129 74 Z" fill="#78350f" stroke={INK} strokeWidth="2" />
      <circle cx="144" cy="78" r="2.3" fill={INK} />
      <circle cx="160" cy="78" r="2.3" fill={INK} />
      <path d="M 145 87 Q 152 94 159 87" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Warm friendship heart above center */}
      <path
        d="M 152 42 C 138 31 140 18 147 18 C 150 18 152 22 152 24 C 152 22 154 18 157 18 C 164 18 166 31 152 42 Z"
        fill="#fb7185"
        stroke={INK}
        strokeWidth="2"
      />
    </VocabSvgCanvas>
  ),

  'call a friend': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: Caller holding smartphone to ear with connected arm */}
      <path d="M 42 168 C 46 124 114 124 118 168 Z" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      <path d="M 52 146 Q 42 122 58 98" fill="none" stroke={INK} strokeWidth="13.5" strokeLinecap="round" />
      <path d="M 52 146 Q 42 122 58 98" fill="none" stroke="#285bcc" strokeWidth="8.5" strokeLinecap="round" />
      <circle cx="80" cy="86" r="23" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 57 82 C 57 56 103 56 103 82 C 92 68 68 68 57 82 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
      <circle cx="86" cy="84" r="2.3" fill={INK} />
      <path d="M 80 94 Q 88 100 94 93" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Smartphone held at left ear */}
      <rect
        x="52"
        y="76"
        width="15"
        height="28"
        rx="4"
        transform="rotate(-14 59 90)"
        fill="#1e293b"
        stroke={INK}
        strokeWidth="2"
      />
      <circle cx="58" cy="98" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

      {/* Wireless call signal arcs bridging across canvas */}
      <g className="vv-box vv-anim-rays">
        <path d="M 126 78 A 18 18 0 0 1 126 106" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 138 70 A 28 28 0 0 1 138 114" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" fill="none" />
        <line x1="150" y1="92" x2="174" y2="92" stroke="#16a34a" strokeWidth="2.6" strokeDasharray="4 5" strokeLinecap="round" />
      </g>

      {/* Right: Circular call bubble showing ONE smiling friend waving */}
      <circle cx="226" cy="92" r="44" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.8" />
      <path d="M 198 130 C 202 106 250 106 254 130 A 44 44 0 0 1 198 130 Z" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <circle cx="226" cy="82" r="18" fill="#dfa378" stroke={INK} strokeWidth="2.2" />
      <path d="M 208 78 C 208 58 244 58 244 78 C 234 68 218 68 208 78 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <circle cx="220" cy="82" r="2" fill={INK} />
      <circle cx="232" cy="82" r="2" fill={INK} />
      <path d="M 221 90 Q 226 95 231 90" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Connected waving arm & hand */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '246px 116px' }}>
        <path d="M 246 116 L 254 94" stroke={INK} strokeWidth="11.5" strokeLinecap="round" />
        <path d="M 246 116 L 254 94" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
        <circle cx="254" cy="92" r="6" fill="#dfa378" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'call your family': () => (
    <VocabSvgCanvas bg="#fef7ec">
      <GroundShadow cx={152} cy={174} rx={86} ry={8} />
      {/* Wireless signal waves around tablet/phone */}
      <g className="vv-box vv-anim-rays">
        <path d="M 56 72 A 28 28 0 0 0 56 116" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 248 72 A 28 28 0 0 1 248 116" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>

      {/* Large tablet / video-call screen showing whole multi-person family */}
      <rect x="74" y="22" width="156" height="142" rx="16" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      <rect x="84" y="32" width="136" height="114" rx="10" fill="#eff6ff" />

      {/* Subtle home roof emblem behind family on screen */}
      <path d="M 96 64 L 152 40 L 208 64" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Three family members (two parents + child in center) */}
      {/* Parent left */}
      <path d="M 92 146 C 94 114 134 114 136 146 Z" fill="#0d9488" stroke={INK} strokeWidth="2" />
      <circle cx="114" cy="90" r="16" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <path d="M 98 86 C 100 68 130 68 130 86 Z" fill="#64748b" stroke={INK} strokeWidth="1.8" />
      <path d="M 109 94 Q 114 99 119 94" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />

      {/* Parent right */}
      <path d="M 168 146 C 170 114 210 114 212 146 Z" fill="#7c3aed" stroke={INK} strokeWidth="2" />
      <circle cx="190" cy="90" r="16" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <path d="M 174 86 C 176 68 206 68 206 86 Z" fill="#78350f" stroke={INK} strokeWidth="1.8" />
      <path d="M 185 94 Q 190 99 195 94" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />

      {/* Child in front center */}
      <path d="M 130 146 C 132 122 172 122 174 146 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <circle cx="152" cy="106" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <path d="M 139 102 C 141 88 163 88 165 102 Z" fill="#43302b" stroke={INK} strokeWidth="1.8" />
      <path d="M 148 110 Q 152 114 156 110" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />

      {/* Pulsing green call button & warm family heart */}
      <circle cx="152" cy="155" r="5" fill="#22c55e" />
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 152 68 C 142 60 144 50 149 50 C 151 50 152 53 152 54 C 152 53 153 50 155 50 C 160 50 162 60 152 68 Z"
          fill="#ef4444"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'check your emails / check email': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Sleek inbox screen / laptop display */}
      <rect x="56" y="28" width="192" height="122" rx="12" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      <rect x="66" y="38" width="172" height="102" rx="6" fill="#ffffff" />
      <polygon points="40,162 264,162 248,150 56,150" fill="#94a3b8" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Inbox message rows */}
      {[50, 78, 106].map((ry, idx) => (
        <g key={idx}>
          <rect
            x="76"
            y={ry}
            width="152"
            height="20"
            rx="5"
            fill={idx === 0 ? '#dbeafe' : '#f1f5f9'}
            stroke={idx === 0 ? '#285bcc' : '#cbd5e1'}
            strokeWidth="1.6"
          />
          <circle cx="88" cy={ry + 10} r="4" fill={idx === 0 ? '#285bcc' : '#94a3b8'} />
          <line x1="100" y1={ry + 10} x2="176" y2={ry + 10} stroke={idx === 0 ? '#1e40af' : '#94a3b8'} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}

      {/* Floating open envelope badge + unread pulse */}
      <g className="vv-box vv-anim-float">
        <rect x="174" y="68" width="64" height="44" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
        <polyline points="174,72 206,94 238,72" fill="none" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        {/* Pulsing coral unread badge */}
        <circle cx="236" cy="68" r="14" fill="#ef4444" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
        <circle cx="236" cy="68" r="9" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'go out': () => (
    <VocabSvgCanvas bg="#172554">
      {/* Evening city skyline & festive marquee lights */}
      <rect x="0" y="152" width="304" height="40" fill="#334155" />
      <rect x="198" y="54" width="44" height="98" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.8" />
      <rect x="246" y="72" width="40" height="80" fill="#312e81" stroke="#818cf8" strokeWidth="1.8" />
      {/* Glowing city streetlamp */}
      <line x1="176" y1="62" x2="176" y2="152" stroke="#94a3b8" strokeWidth="3" />
      <circle cx="176" cy="58" r="10" fill="#fef08a" stroke="#f59e0b" strokeWidth="2" />
      <circle cx="176" cy="58" r="20" fill="#fef08a" opacity="0.2" className="vv-box vv-anim-rays" />

      {/* Open bright home doorway on LEFT */}
      <rect x="28" y="56" width="54" height="96" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="2.6" />
      <polygon points="28,56 48,64 48,156 28,152" fill="#b47b4c" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Stylishly dressed person stepping out into the evening */}
      <g className="vv-box vv-anim-float">
        <circle cx="118" cy="76" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 104 72 C 106 56 132 56 132 72 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
        <path d="M 104 92 L 132 92 L 136 128 L 100 128 Z" fill="#ec4899" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="112" y1="128" x2="104" y2="152" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
        <line x1="124" y1="128" x2="134" y2="150" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
      </g>

      <DirectionArrow x1={76} y1={112} x2={98} y2={112} color="#fbbf24" width={3.6} head={8} className="vv-anim-slide-right" />
      <StarFourPoint cx={220} cy={34} r={8} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={44} r={7} fill="#f472b6" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'listen to the radio': () => (
    <VocabSvgCanvas bg="#fef9ec">
      <GroundShadow cx={92} cy={156} rx={58} ry={8} />
      {/* Retro-modern tabletop radio on left */}
      <line x1="62" y1="74" x2="122" y2="34" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="122" cy="34" r="4" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <rect x="42" y="74" width="102" height="76" rx="12" fill="#d97706" stroke={INK} strokeWidth="2.6" />
      <rect x="48" y="80" width="90" height="64" rx="8" fill="#fef3c7" stroke={INK} strokeWidth="2" />
      {/* Speaker grille + tuning dial */}
      <circle cx="78" cy="112" r="21" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <circle cx="78" cy="112" r="9" fill="#64748b" />
      <rect x="108" y="88" width="22" height="14" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
      <line x1="118" y1="88" x2="118" y2="102" stroke="#ef4444" strokeWidth="2" />
      <circle cx="119" cy="122" r="9" fill="#b45309" stroke={INK} strokeWidth="2" />

      {/* Floating musical eighth-notes & sound waves */}
      <g className="vv-box vv-anim-rays">
        <path d="M 154 96 A 18 18 0 0 1 154 124" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </g>
      <g className="vv-box vv-anim-float">
        <ellipse cx="168" cy="76" rx="6" ry="4.5" fill="#285bcc" />
        <path d="M 173 76 L 173 54 L 184 58" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <ellipse cx="196" cy="60" rx="5.5" ry="4" fill="#ec4899" />
        <path d="M 201 60 L 201 40 L 211 44" stroke="#ec4899" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Relaxed listener on right enjoying the broadcast */}
      <path d="M 206 168 C 210 124 272 124 276 168 Z" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
      <circle cx="241" cy="88" r="23" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 218 84 C 218 58 264 58 264 84 C 253 70 229 70 218 84 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
      <path d="M 229 88 Q 234 92 238 88" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 244 88 Q 249 92 253 88" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 234 98 Q 241 104 248 98" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'read a newspaper': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Reader's head peeking attentively above open broadsheet newspaper */}
      <circle cx="152" cy="52" r="22" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 130 48 C 130 26 174 26 174 48 C 163 36 141 36 130 48 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      {/* Reading glasses firmly resting on face */}
      <g>
        <circle cx="143" cy="54" r="6" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <circle cx="161" cy="54" r="6" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <line x1="149" y1="54" x2="155" y2="54" stroke={INK} strokeWidth="2" />
        <circle cx="143" cy="55" r="2" fill={INK} />
        <circle cx="161" cy="55" r="2" fill={INK} />
      </g>

      {/* Wide folded broadsheet newspaper held in two hands */}
      <polygon
        points="68,72 152,80 152,158 74,150"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon
        points="236,72 152,80 152,158 230,150"
        fill="#f8fafc"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Geometric newspaper columns & photo box (no alphabetic words!) */}
      <line x1="82" y1="86" x2="140" y2="91" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <rect x="82" y="98" width="28" height="24" rx="2" fill="#93c5fd" stroke={INK} strokeWidth="1.6" />
      <line x1="116" y1="102" x2="140" y2="104" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="116" y1="112" x2="140" y2="114" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="82" y1="132" x2="140" y2="137" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />

      <line x1="164" y1="91" x2="222" y2="86" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="164" y1="104" x2="222" y2="99" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="164" y1="116" x2="222" y2="111" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="188" y="120" width="32" height="20" rx="2" fill="#fde68a" stroke={INK} strokeWidth="1.6" />

      {/* Hands gripping outer edges */}
      <circle cx="70" cy="112" r="8.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <circle cx="234" cy="112" r="8.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'bed': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={118} ry={9} />
      {/* Crisp static showcase of a wooden-framed bed */}
      {/* Headboard on left & footboard on right */}
      <rect x="36" y="54" width="16" height="108" rx="6" fill="#85532c" stroke={INK} strokeWidth="2.6" />
      <rect x="252" y="96" width="16" height="66" rx="6" fill="#85532c" stroke={INK} strokeWidth="2.6" />

      {/* Two fluffy white pillows */}
      <rect x="58" y="84" width="52" height="24" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <rect x="74" y="88" width="52" height="24" rx="10" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />

      {/* Mattress & neatly tucked blue quilt */}
      <rect x="52" y="106" width="200" height="32" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <path
        d="M 108 104 L 252 104 L 252 138 L 108 138 Z"
        fill="#3b82f6"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Folded top sheet cuff */}
      <rect x="102" y="104" width="18" height="34" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      {/* Wooden side rail */}
      <rect x="52" y="136" width="200" height="14" fill="#b47b4c" stroke={INK} strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'go to bed': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Night bedroom window with crescent moon & twinkling star */}
      <rect x="200" y="20" width="74" height="62" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2.2" />
      <CrescentMoon cx={234} cy={48} r={14} />
      <StarFourPoint cx={258} cy={34} r={5.5} fill="#fef08a" className="vv-anim-twinkle" />

      {/* Bed + peacefully sleeping person snuggled under warm blanket */}
      <rect x="34" y="70" width="16" height="92" rx="6" fill="#78350f" stroke={INK} strokeWidth="2.4" />
      <rect x="50" y="122" width="194" height="30" rx="6" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      {/* Pillow */}
      <rect x="56" y="96" width="58" height="26" rx="11" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />

      {/* Peaceful sleeping head */}
      <circle cx="94" cy="102" r="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 74 98 C 74 78 114 78 114 98 C 104 88 84 88 74 98 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
      <path d="M 86 102 Q 91 106 96 102" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 92 110 Q 98 113 102 110" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Cozy indigo-purple blanket pulled snugly to chin */}
      <path
        d="M 98 110 C 138 102 204 106 244 114 L 244 148 L 50 148 L 50 122 L 98 122 Z"
        fill="#6366f1"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 96 110 L 114 110 L 114 148 L 96 148 Z" fill="#c7d2fe" stroke={INK} strokeWidth="2" />

      {/* Floating geometric Z-paths (pure path strokes, zero <text>) */}
      <SleepZzz x={122} y={66} color="#93c5fd" />
    </VocabSvgCanvas>
  ),

  'put the children to bed': () => (
    <VocabSvgCanvas bg="#172554">
      {/* Nightlight moon window */}
      <rect x="220" y="18" width="58" height="50" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="2" />
      <CrescentMoon cx={248} cy={42} r={11} />

      {/* Wide cozy kids' bed with two tucked-in children + teddy bear */}
      <rect x="30" y="88" width="14" height="76" rx="6" fill="#92400e" stroke={INK} strokeWidth="2.4" />
      {/* Two pillows + two sleepy smiling children */}
      <rect x="48" y="100" width="44" height="20" rx="8" fill="#fef3c7" stroke={INK} strokeWidth="2" />
      <rect x="98" y="100" width="44" height="20" rx="8" fill="#fef3c7" stroke={INK} strokeWidth="2" />

      {/* Child 1 */}
      <circle cx="72" cy="104" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 58 100 C 60 86 86 86 86 100 Z" fill="#5c3d2e" stroke={INK} strokeWidth="1.8" />
      <path d="M 67 104 Q 72 108 77 104" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />

      {/* Child 2 + small brown teddy bear */}
      <circle cx="120" cy="104" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 106 100 C 108 86 134 86 134 100 Z" fill="#78350f" stroke={INK} strokeWidth="1.8" />
      <path d="M 115 104 Q 120 108 125 104" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <circle cx="144" cy="112" r="8" fill="#b45309" stroke={INK} strokeWidth="1.8" />
      <circle cx="138" cy="105" r="3.5" fill="#b45309" stroke={INK} strokeWidth="1.6" />
      <circle cx="150" cy="105" r="3.5" fill="#b45309" stroke={INK} strokeWidth="1.6" />

      {/* Star-patterned kids blanket */}
      <rect x="44" y="116" width="166" height="42" rx="8" fill="#38bdf8" stroke={INK} strokeWidth="2.4" />
      <StarFourPoint cx={86} cy={136} r={6} fill="#fef08a" />
      <StarFourPoint cx={142} cy={138} r={6} fill="#fef08a" />

      {/* Caring parent leaning gently over bed tucking blanket in */}
      <g className="vv-box vv-anim-float">
        <path d="M 192 78 C 216 78 232 106 232 158 L 194 158 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="192" cy="58" r="18" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 174 54 C 176 36 210 36 210 54 Z" fill="#43302b" stroke={INK} strokeWidth="2" />
        <path d="M 183 62 Q 188 66 193 62" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Parent arm gently pulling blanket up */}
        <path d="M 196 90 L 166 116" stroke={INK} strokeWidth="14.5" strokeLinecap="round" />
        <path d="M 196 90 L 166 116" stroke="#f59e0b" strokeWidth="9.5" strokeLinecap="round" />
        <circle cx="164" cy="116" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      </g>

      <SleepZzz x={92} y={64} color="#fde68a" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
