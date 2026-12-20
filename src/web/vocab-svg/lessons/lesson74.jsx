import React from 'react'
import {
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 74: At the supermarket (57 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Stores, departments, and products (18 terms)
     ======================================================================== */

  'beauty': (uid) => (
    <VocabSvgCanvas bg="#fdf4ff">
      <defs>
        <linearGradient id={`${uid}-mirror`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#fae8ff" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />
      {/* Vanity table top */}
      <rect x="62" y="148" width="180" height="14" rx="6" fill="#f5d0fe" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Mirror pedestal */}
      <path d="M 136 132 L 168 132 L 176 148 L 128 148 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Ornate oval vanity mirror */}
      <ellipse cx="152" cy="82" rx="48" ry="54" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.5" />
      <ellipse cx="152" cy="82" rx="39" ry="45" fill={`url(#${uid}-mirror)`} stroke="#1e2f47" strokeWidth="2" />
      {/* Mirror reflection streaks */}
      <line x1="128" y1="68" x2="150" y2="46" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <line x1="136" y1="84" x2="166" y2="54" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
      {/* Glowing vanity bulbs around frame */}
      {[
        [104, 82], [114, 46], [152, 28], [190, 46], [200, 82], [188, 116], [116, 116],
      ].map(([bx, by], i) => (
        <circle key={i} cx={bx} cy={by} r="5" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      {/* Fluffy powder brush & jar on vanity */}
      <path d="M 82 126 C 74 114 98 114 90 126 Z" fill="#f472b6" stroke="#1e2f47" strokeWidth="2" />
      <rect x="82" y="126" width="8" height="22" rx="3" fill="#1e2f47" />
      <rect x="206" y="130" width="24" height="18" rx="5" fill="#fbcfe8" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="204" y="125" width="28" height="6" rx="3" fill="#ec4899" stroke="#1e2f47" strokeWidth="2" />
      {/* Radiant beauty sparkles */}
      <StarFourPoint cx={82} cy={52} r={10} fill="#f472b6" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={58} r={9} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={162} cy={92} r={7} fill="#ffffff" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'children’s department': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Playful bunting banner across top */}
      <path d="M 38 24 Q 152 42 266 24" stroke="#1e2f47" strokeWidth="2" fill="none" />
      {[
        [66, '#f43f5e'], [100, '#fbbf24'], [134, '#22c55e'], [168, '#3b82f6'], [202, '#a855f7'], [236, '#f97316'],
      ].map(([bx, col], i) => (
        <polygon
          key={i}
          points={`${bx - 10},28 ${bx + 10},28 ${bx},44`}
          fill={col}
          stroke="#1e2f47"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      ))}
      {/* Kids clothing rack on left */}
      <line x1="60" y1="62" x2="176" y2="62" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="68" y1="62" x2="68" y2="164" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="168" y1="62" x2="168" y2="164" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="56" y1="164" x2="80" y2="164" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <line x1="156" y1="164" x2="180" y2="164" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      {/* Small kids striped T-shirt */}
      <path d="M 96 62 L 96 70 M 84 74 L 108 74" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 82 74 L 72 86 L 80 94 L 84 88 L 84 118 L 108 118 L 108 88 L 112 94 L 120 86 L 110 74 Z" fill="#fef08a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="85" y1="92" x2="107" y2="92" stroke="#f97316" strokeWidth="3" />
      <line x1="85" y1="104" x2="107" y2="104" stroke="#f97316" strokeWidth="3" />
      {/* Miniature denim overalls */}
      <path d="M 142 62 L 142 70 M 130 74 L 154 74" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 132 74 L 132 88 L 128 88 L 128 130 L 139 130 L 142 112 L 145 130 L 156 130 L 156 88 L 152 88 L 152 74 L 147 74 L 147 86 L 137 86 L 137 74 Z" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="135" cy="90" r="2" fill="#fbbf24" />
      <circle cx="149" cy="90" r="2" fill="#fbbf24" />
      {/* Teddy bear & toy blocks on display pedestal */}
      <rect x="196" y="136" width="64" height="28" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Teddy bear */}
      <circle cx="206" cy="92" r="7" fill="#d97706" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="226" cy="92" r="7" fill="#d97706" stroke="#1e2f47" strokeWidth="2" />
      <ellipse cx="216" cy="122" rx="14" ry="15" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      <ellipse cx="216" cy="123" rx="8" ry="9" fill="#fef3c7" />
      <circle cx="216" cy="100" r="13" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      <ellipse cx="216" cy="104" rx="6" ry="4.5" fill="#fef3c7" />
      <circle cx="212" cy="98" r="1.8" fill="#1e2f47" />
      <circle cx="220" cy="98" r="1.8" fill="#1e2f47" />
      <circle cx="216" cy="103" r="2.2" fill="#1e2f47" />
      {/* Toy blocks */}
      <rect x="236" y="118" width="18" height="18" rx="3" fill="#4ade80" stroke="#1e2f47" strokeWidth="2" />
      <text x="245" y="131" textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">1</text>
      <rect x="239" y="100" width="18" height="18" rx="3" fill="#fb7185" stroke="#1e2f47" strokeWidth="2" />
      <text x="248" y="113" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">2</text>
    </VocabSvgCanvas>
  ),

  'cosmetics': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={166} rx={98} ry={9} />
      {/* Sleek display tray */}
      <rect x="54" y="148" width="196" height="14" rx="7" fill="#ffe4e6" stroke="#1e2f47" strokeWidth="2.4" />
      {/* 1. Red lipstick with slanted tip & gold collar */}
      <path d="M 80 76 L 96 64 L 96 96 L 80 96 Z" fill="#e11d48" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="84" y1="78" x2="92" y2="72" stroke="#fda4af" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="77" y="96" width="22" height="18" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="74" y="114" width="28" height="34" rx="4" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="80" y1="120" x2="80" y2="142" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      {/* 2. Open compact eyeshadow/blush palette */}
      <ellipse cx="154" cy="76" rx="34" ry="26" fill="#fbcfe8" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="154" cy="76" rx="26" ry="19" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="138" y1="74" x2="156" y2="62" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <rect x="140" y="100" width="28" height="6" rx="2" fill="#9d174d" stroke="#1e2f47" strokeWidth="2" />
      <ellipse cx="154" cy="128" rx="38" ry="22" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="154" cy="126" rx="33" ry="18" fill="#fdf2f8" stroke="#1e2f47" strokeWidth="1.8" />
      <ellipse cx="139" cy="121" rx="10" ry="5.5" fill="#fb7185" stroke="#1e2f47" strokeWidth="1.5" />
      <ellipse cx="169" cy="121" rx="10" ry="5.5" fill="#f472b6" stroke="#1e2f47" strokeWidth="1.5" />
      <ellipse cx="139" cy="133" rx="10" ry="5.5" fill="#c084fc" stroke="#1e2f47" strokeWidth="1.5" />
      <ellipse cx="169" cy="133" rx="10" ry="5.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      {/* 3. Serum/foundation pump bottle on right */}
      <rect x="210" y="92" width="28" height="56" rx="7" fill="#fed7aa" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="215" y="104" width="18" height="28" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="217" y="80" width="14" height="12" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 224 80 L 224 70 L 236 70 L 238 74" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="214" y1="98" x2="214" y2="140" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  'department store': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={172} rx={118} ry={8} />
      {/* Sidewalk */}
      <rect x="28" y="162" width="248" height="10" rx="5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      {/* Rooftop flagpoles */}
      <line x1="92" y1="16" x2="92" y2="34" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 92 17 L 110 21 L 92 26 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" className="vv-box vv-anim-wave" />
      <line x1="212" y1="16" x2="212" y2="34" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 212 17 L 230 21 L 212 26 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" className="vv-box vv-anim-wave-delay" />
      {/* Grand 4-story department store building */}
      <rect x="64" y="34" width="176" height="128" rx="6" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Decorative cornice */}
      <rect x="58" y="30" width="188" height="10" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Floor divider bands */}
      <line x1="64" y1="68" x2="240" y2="68" stroke="#94a3b8" strokeWidth="2" />
      <line x1="64" y1="100" x2="240" y2="100" stroke="#94a3b8" strokeWidth="2" />
      <line x1="64" y1="128" x2="240" y2="128" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Multi-department windows across floors */}
      {[0, 1].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const wx = 76 + c * 40
          const wy = 44 + r * 32
          const fills = ['#dbeafe', '#fce7f3', '#fef3c7', '#dcfce7']
          return (
            <rect
              key={`${r}-${c}`}
              x={wx}
              y={wy}
              width="28"
              height="18"
              rx="3"
              fill={fills[(r * 2 + c) % 4]}
              stroke="#1e2f47"
              strokeWidth="1.8"
            />
          )
        }),
      )}
      {/* 2nd tier display windows */}
      {[76, 116, 156, 196].map((wx, idx) => (
        <rect key={idx} x={wx} y="106" width="28" height="16" rx="3" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      {/* Ground floor awnings & grand arched revolving entrance */}
      <rect x="74" y="136" width="38" height="26" rx="3" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 70 136 L 116 136 L 112 128 L 74 128 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="192" y="136" width="38" height="26" rx="3" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 188 136 L 234 136 L 230 128 L 192 128 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Central grand arched entrance */}
      <path d="M 128 162 L 128 136 A 24 20 0 0 1 176 136 L 176 162 Z" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="152" y1="120" x2="152" y2="162" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'designer labels': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />
      {/* Luxury tailored blazer neckline */}
      <path
        d="M 58 58 L 108 38 L 152 46 L 196 38 L 246 58 L 232 162 L 72 162 Z"
        fill="#1e293b"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Inner satin collar lining */}
      <path d="M 108 38 L 152 104 L 196 38 Q 152 50 108 38 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Tailored lapels */}
      <path d="M 108 38 L 88 86 L 116 96 L 152 132 L 152 104 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 196 38 L 216 86 L 188 96 L 152 132 L 152 104 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Woven gold-trimmed designer neck label */}
      <rect x="130" y="52" width="44" height="22" rx="3" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
      {/* Crown emblem inside neck label */}
      <path d="M 143 68 L 141 59 L 148 63 L 152 57 L 156 63 L 163 59 L 161 68 Z" fill="#fbbf24" />
      {/* Luxury black-and-gold embossed hangtag dangling on cord */}
      <path d="M 174 63 Q 206 64 214 84" stroke="#fbbf24" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <g transform="rotate(10 218 118)">
        <rect x="194" y="84" width="48" height="68" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.4" />
        <circle cx="218" cy="94" r="3.5" fill="#faf5ff" stroke="#fbbf24" strokeWidth="1.8" />
        {/* Faceted diamond crest */}
        <polygon points="218,106 230,118 218,134 206,118" fill="#fbbf24" stroke="#fef3c7" strokeWidth="1.5" />
        <line x1="204" y1="142" x2="232" y2="142" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={246} cy={78} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={76} cy={46} r={7} fill="#c084fc" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'electrical appliances': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={116} ry={8} />
      {/* Countertop surface */}
      <rect x="30" y="146" width="244" height="14" rx="6" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" />
      {/* 1. Chrome toaster with bread slices */}
      <path d="M 52 94 A 8 8 0 0 1 68 94 L 68 106 L 52 106 Z" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
      <path d="M 70 94 A 8 8 0 0 1 86 94 L 86 106 L 70 106 Z" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
      <rect x="42" y="104" width="56" height="42" rx="10" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="48" y1="112" x2="48" y2="138" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="90" y1="114" x2="90" y2="132" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="86" y="118" width="10" height="5" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
      {/* 2. Upright blender */}
      <path d="M 118 62 L 154 62 L 149 114 L 123 114 Z" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="115" y="55" width="42" height="7" rx="3" fill="#1e2f47" />
      <path d="M 154 68 L 164 68 L 164 98 L 151 98" stroke="#1e2f47" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
      <line x1="128" y1="74" x2="134" y2="74" stroke="#0284c7" strokeWidth="1.8" />
      <line x1="128" y1="86" x2="134" y2="86" stroke="#0284c7" strokeWidth="1.8" />
      <line x1="128" y1="98" x2="134" y2="98" stroke="#0284c7" strokeWidth="1.8" />
      <path d="M 121 114 L 151 114 L 156 146 L 116 146 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="136" cy="130" r="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      {/* 3. Microwave oven */}
      <rect x="176" y="88" width="88" height="58" rx="7" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="184" y="96" width="52" height="42" rx="4" fill="#fef08a" stroke="#1e2f47" strokeWidth="2" />
      <ellipse cx="210" cy="124" rx="16" ry="5" fill="#f97316" opacity="0.6" />
      <rect x="242" y="96" width="16" height="10" rx="2" fill="#0f172a" />
      <circle cx="250" cy="118" r="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="250" cy="130" r="4" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Prominent power cord & two-prong plug */}
      <path d="M 136 146 Q 136 172 174 170 Q 198 168 206 164" stroke="#1e2f47" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <rect x="206" y="157" width="14" height="12" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      <line x1="220" y1="160" x2="227" y2="160" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="220" y1="166" x2="227" y2="166" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'home furnishings': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Patterned woven rug on floor */}
      <ellipse cx="152" cy="162" rx="114" ry="14" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
      <ellipse cx="152" cy="162" rx="88" ry="8" fill="#ffedd5" stroke="#f97316" strokeWidth="1.5" strokeDasharray="6 4" />
      {/* Framed geometric wall art */}
      <rect x="76" y="22" width="54" height="42" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="96" cy="40" r="9" fill="#fbbf24" />
      <path d="M 82 58 Q 102 42 124 58 Z" fill="#0d9488" />
      {/* Cozy mid-century sofa */}
      <line x1="76" y1="146" x2="70" y2="160" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="192" y1="146" x2="198" y2="160" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="68" y="80" width="132" height="54" rx="14" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="58" y="102" width="22" height="44" rx="9" fill="#14b8a6" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="188" y="102" width="22" height="44" rx="9" fill="#14b8a6" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="76" y="120" width="116" height="26" rx="8" fill="#2dd4bf" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="134" y1="120" x2="134" y2="146" stroke="#1e2f47" strokeWidth="2" />
      {/* Decorative throw cushions */}
      <rect x="84" y="92" width="28" height="28" rx="6" transform="rotate(-10 98 106)" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <rect x="154" y="92" width="28" height="28" rx="6" transform="rotate(8 168 106)" fill="#fb7185" stroke="#1e2f47" strokeWidth="2" />
      {/* Wooden side table & potted plant */}
      <rect x="220" y="118" width="44" height="8" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="228" y1="126" x2="224" y2="158" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="256" y1="126" x2="260" y2="158" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 232 98 L 252 98 L 249 118 L 235 118 Z" fill="#ea580c" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 242 98 Q 226 82 232 70 Q 244 78 242 98 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 242 98 Q 258 80 254 68 Q 240 76 242 98 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'kitchenware': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={108} ry={8} />
      {/* Hanging utensil rail at top */}
      <line x1="58" y1="30" x2="246" y2="30" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="58" cy="30" r="4" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="246" cy="30" r="4" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      {/* Hanging spatula */}
      <line x1="92" y1="30" x2="92" y2="68" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="83" y="68" width="18" height="20" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <line x1="88" y1="73" x2="88" y2="83" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="96" y1="73" x2="96" y2="83" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Hanging whisk */}
      <line x1="140" y1="30" x2="140" y2="62" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="140" cy="76" rx="10" ry="15" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      <ellipse cx="140" cy="76" rx="5" ry="15" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Hanging soup ladle */}
      <line x1="190" y1="30" x2="190" y2="76" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 178 76 A 12 11 0 0 0 202 76 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      {/* Enameled Dutch oven cooking pot */}
      <path d="M 52 116 L 64 116 M 148 116 L 160 116" stroke="#1e2f47" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M 64 108 L 148 108 L 142 158 Q 140 164 132 164 L 80 164 Q 72 164 70 158 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 62 108 Q 106 92 150 108 Z" fill="#f87171" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="98" y="92" width="16" height="6" rx="3" fill="#1e2f47" />
      <line x1="76" y1="118" x2="79" y2="152" stroke="#fecaca" strokeWidth="2.6" strokeLinecap="round" />
      {/* Frying skillet with long handle */}
      <ellipse cx="204" cy="146" rx="38" ry="16" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="204" cy="144" rx="31" ry="11" fill="#475569" stroke="#1e2f47" strokeWidth="1.6" />
      <path d="M 238 140 L 274 124" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      <path d="M 240 139 L 272 125" stroke="#b47b4c" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'lighting': (uid) => (
    <VocabSvgCanvas bg="#172554">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Ceiling track bar */}
      <line x1="36" y1="18" x2="268" y2="18" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" />
      {/* Warm light cones */}
      <polygon points="78,56 38,176 118,176" fill={`url(#${uid}-beam)`} className="vv-box vv-anim-dusk-fade" />
      <polygon points="152,70 104,176 200,176" fill={`url(#${uid}-beam)`} />
      <polygon points="226,58 186,176 266,176" fill={`url(#${uid}-beam)`} className="vv-box vv-anim-dusk-fade" />
      {/* 1. Modern dome pendant */}
      <line x1="78" y1="18" x2="78" y2="42" stroke="#cbd5e1" strokeWidth="2.2" />
      <path d="M 54 60 A 24 20 0 0 1 102 60 Z" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.2" />
      <circle cx="78" cy="62" r="7" fill="#fef9c3" />
      {/* 2. Geometric wire-cage pendant */}
      <line x1="152" y1="18" x2="152" y2="46" stroke="#cbd5e1" strokeWidth="2.2" />
      <polygon points="152,44 176,62 166,86 138,86 128,62" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="152" y1="44" x2="138" y2="86" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="152" y1="44" x2="166" y2="86" stroke="#fbbf24" strokeWidth="1.5" />
      <circle cx="152" cy="66" r="14" fill="#fde047" opacity="0.35" className="vv-box vv-anim-dawn-glow" />
      <circle cx="152" cy="66" r="8" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.8" />
      {/* 3. Pleated shade pendant */}
      <line x1="226" y1="18" x2="226" y2="38" stroke="#cbd5e1" strokeWidth="2.2" />
      <polygon points="210,38 242,38 250,62 202,62" fill="#fde68a" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="226" cy="64" r="6.5" fill="#fef9c3" />
      {/* Standing floor lamp on right foreground */}
      <line x1="152" y1="176" x2="268" y2="176" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="248" y1="120" x2="248" y2="176" stroke="#e2e8f0" strokeWidth="2.6" />
      <line x1="236" y1="176" x2="260" y2="176" stroke="#e2e8f0" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="236,102 260,102 266,122 230,122" fill="#fb7185" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'lingerie': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />
      {/* Boutique display rod */}
      <line x1="48" y1="28" x2="256" y2="28" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      {/* Satin hanger 1: Lace camisole / bralette */}
      <path d="M 110 28 A 6 6 0 0 1 116 34 L 110 40" stroke="#1e2f47" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M 74 52 Q 110 36 146 52" stroke="#1e2f47" strokeWidth="8.6" fill="none" strokeLinecap="round" />
      <path d="M 74 52 Q 110 36 146 52" stroke="#f472b6" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* Straps & delicate scalloped lace bralette/camisole */}
      <line x1="88" y1="48" x2="88" y2="70" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="132" y1="48" x2="132" y2="70" stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d="M 80 70 Q 95 90 110 82 Q 125 90 140 70 L 144 134 Q 128 140 110 134 Q 92 140 76 134 Z"
        fill="#fbcfe8"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Lace V-trim & center satin bow */}
      <path d="M 82 72 Q 96 94 110 84 Q 124 94 138 72" stroke="#db2777" strokeWidth="2.2" strokeDasharray="3 3" fill="none" />
      <path d="M 76 130 Q 85 138 94 130 Q 102 138 110 130 Q 118 138 126 130 Q 135 138 144 130" stroke="#db2777" strokeWidth="2" fill="none" />
      <circle cx="110" cy="85" r="3" fill="#be185d" />
      <path d="M 103 82 L 110 85 L 103 89 M 117 82 L 110 85 L 117 89" stroke="#be185d" strokeWidth="2" strokeLinecap="round" />
      {/* Hanger 2: Matching silk shorts set */}
      <path d="M 204 28 L 204 42 M 174 42 L 234 42" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="180" y="38" width="6" height="10" rx="2" fill="#1e2f47" />
      <rect x="222" y="38" width="6" height="10" rx="2" fill="#1e2f47" />
      <path
        d="M 176 48 L 232 48 L 238 98 Q 222 104 208 96 L 204 82 L 200 96 Q 186 104 170 98 Z"
        fill="#f9a8d4"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <line x1="176" y1="56" x2="232" y2="56" stroke="#db2777" strokeWidth="2" />
      <circle cx="204" cy="56" r="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'men’s wear': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={102} ry={8} />
      {/* Tailored navy suit jacket on valet stand */}
      <rect x="112" y="20" width="12" height="12" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="118" y1="150" x2="118" y2="168" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <line x1="96" y1="168" x2="140" y2="168" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      {/* Suit shoulders & sleeves */}
      <path
        d="M 74 44 L 102 32 L 134 32 L 162 44 L 172 132 L 154 134 L 148 72 L 148 150 L 88 150 L 88 72 L 82 134 L 64 132 Z"
        fill="#1e3a8a"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Crisp white dress shirt V-insert */}
      <polygon points="102,32 134,32 118,92" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Striped red necktie */}
      <polygon points="114,38 122,38 124,78 118,88 112,78" fill="#dc2626" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="114" y1="52" x2="122" y2="57" stroke="#fde047" strokeWidth="2" />
      <line x1="113" y1="66" x2="123" y2="71" stroke="#fde047" strokeWidth="2" />
      {/* Jacket lapels & pocket square */}
      <polyline points="102,32 94,64 118,92 142,64 134,32" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 132 68 L 142 68 L 139 61 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="1.5" />
      <circle cx="118" cy="104" r="2.5" fill="#fbbf24" />
      <circle cx="118" cy="118" r="2.5" fill="#fbbf24" />
      {/* Display plinth on right: folded chinos + leather Oxford shoes */}
      <rect x="188" y="130" width="76" height="38" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="196" y="114" width="58" height="16" rx="5" fill="#d6d3d1" stroke="#1e2f47" strokeWidth="2" />
      <rect x="200" y="100" width="50" height="14" rx="5" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2" />
      {/* Brown leather dress shoe */}
      <path d="M 198 100 L 198 86 Q 208 84 216 90 L 242 94 Q 248 95 246 100 Z" fill="#92400e" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'perfumery': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={146} cy={168} rx={92} ry={8} />
      {/* Tall slender eau-de-parfum flacon behind */}
      <rect x="64" y="68" width="38" height="94" rx="8" fill="#fbcfe8" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="70" y="92" width="26" height="40" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="75" y="54" width="16" height="14" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="83" cy="46" r="9" fill="#f9a8d4" stroke="#1e2f47" strokeWidth="2" />
      {/* Main cut-crystal atomizer bottle */}
      <polygon
        points="130,86 182,86 198,112 188,162 124,162 114,112"
        fill="#e9d5ff"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Liquid level inside crystal bottle */}
      <polygon points="120,122 192,122 185,158 127,158" fill="#c084fc" opacity="0.65" />
      {/* Facet lines */}
      <line x1="130" y1="86" x2="142" y2="162" stroke="#ffffff" strokeWidth="2" opacity="0.75" />
      <line x1="182" y1="86" x2="170" y2="162" stroke="#9333ea" strokeWidth="1.6" opacity="0.45" />
      {/* Gold label plaque */}
      <rect x="140" y="114" width="32" height="24" rx="4" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Gold atomizer collar & vintage squeeze bulb */}
      <rect x="144" y="68" width="24" height="18" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 144 75 Q 116 74 110 92" stroke="#9333ea" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="106" cy="102" rx="12" ry="9" fill="#a855f7" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Spray nozzle & drifting fragrant mist */}
      <line x1="168" y1="74" x2="178" y2="74" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <g className="vv-box vv-anim-slide-right">
        <circle cx="196" cy="70" r="3" fill="#c084fc" />
        <circle cx="210" cy="62" r="4" fill="#f472b6" opacity="0.8" />
        <circle cx="214" cy="78" r="3.5" fill="#a855f7" opacity="0.8" />
        <circle cx="230" cy="68" r="4.5" fill="#e879f9" opacity="0.65" />
        <StarFourPoint cx={246} cy={64} r={8} fill="#fbbf24" />
        <StarFourPoint cx={234} cy={86} r={6} fill="#f472b6" />
      </g>
    </VocabSvgCanvas>
  ),

  'supermarket': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={124} ry={8} />
      {/* Parking/walkway asphalt strip */}
      <rect x="20" y="156" width="264" height="14" rx="5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      {/* Wide modern single-story supermarket building */}
      <rect x="34" y="58" width="236" height="98" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Bold green canopy fascia across entire width */}
      <rect x="28" y="42" width="248" height="24" rx="6" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="36" y1="58" x2="268" y2="58" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
      {/* Central emblem badge on roof sign (cart icon, no letters) */}
      <rect x="122" y="24" width="60" height="30" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 136 33 L 141 33 L 145 44 L 160 44 L 164 36 L 143 36" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="147" cy="48" r="2.3" fill="#1e2f47" />
      <circle cx="158" cy="48" r="2.3" fill="#1e2f47" />
      {/* Sliding automatic glass entrance doors */}
      <rect x="116" y="88" width="72" height="68" rx="3" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="152" y1="88" x2="152" y2="156" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 138 118 L 130 118 M 166 118 L 174 118" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      {/* Left & right plate-glass grocery windows */}
      <rect x="48" y="88" width="54" height="44" rx="4" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="64" cy="120" r="7" fill="#ef4444" />
      <circle cx="78" cy="120" r="7" fill="#fbbf24" />
      <circle cx="90" cy="120" r="7" fill="#22c55e" />
      <rect x="202" y="88" width="54" height="44" rx="4" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Cart return corral with mini trolley outside */}
      <path d="M 214 142 L 220 142 L 224 152 L 240 152 L 243 144 L 222 144" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="226" cy="156" r="2.5" fill="#1e2f47" />
      <circle cx="238" cy="156" r="2.5" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'canned food': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={9} />
      {/* Can 1 (Left): Tomato can */}
      <g>
        <path d="M 48 76 L 48 146 A 30 9 0 0 0 108 146 L 108 76 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 48 92 L 48 134 A 30 8 0 0 0 108 134 L 108 92 A 30 8 0 0 1 48 92 Z" fill="#fecaca" stroke="#1e2f47" strokeWidth="2" />
        <ellipse cx="78" cy="76" rx="30" ry="9" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />
        <ellipse cx="78" cy="76" rx="22" ry="5.5" fill="none" stroke="#64748b" strokeWidth="1.5" />
        {/* Pull tab */}
        <ellipse cx="84" cy="76" rx="6" ry="3" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
        {/* Tomato icon */}
        <circle cx="78" cy="116" r="11" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 74 104 L 78 107 L 82 104" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Can 3 (Right): Green peas/beans can */}
      <g>
        <path d="M 196 76 L 196 146 A 30 9 0 0 0 256 146 L 256 76 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 196 92 L 196 134 A 30 8 0 0 0 256 134 L 256 92 A 30 8 0 0 1 196 92 Z" fill="#bbf7d0" stroke="#1e2f47" strokeWidth="2" />
        <ellipse cx="226" cy="76" rx="30" ry="9" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />
        <ellipse cx="226" cy="76" rx="22" ry="5.5" fill="none" stroke="#64748b" strokeWidth="1.5" />
        <circle cx="220" cy="116" r="5.5" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="232" cy="114" r="5.5" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="226" cy="123" r="5.5" fill="#15803d" stroke="#1e2f47" strokeWidth="1.6" />
      </g>
      {/* Can 2 (Center foreground): Taller golden corn can */}
      <g>
        <path d="M 116 58 L 116 152 A 36 11 0 0 0 188 152 L 188 58 Z" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.5" />
        <path d="M 116 78 L 116 136 A 36 10 0 0 0 188 136 L 188 78 A 36 10 0 0 1 116 78 Z" fill="#fef08a" stroke="#1e2f47" strokeWidth="2.2" />
        <ellipse cx="152" cy="58" rx="36" ry="11" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.5" />
        <ellipse cx="152" cy="58" rx="26" ry="7" fill="none" stroke="#64748b" strokeWidth="1.6" />
        <ellipse cx="160" cy="58" rx="7" ry="3.5" fill="none" stroke="#1e2f47" strokeWidth="2" />
        {/* Corn cob emblem */}
        <ellipse cx="152" cy="110" rx="9" ry="15" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 142 122 Q 144 108 152 124 Q 160 108 162 122" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="124" y1="70" x2="124" y2="144" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  ),

  'dairy': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={166} rx={108} ry={9} />
      {/* 1. Classic gable-top milk carton */}
      <rect x="54" y="68" width="54" height="90" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="54" y="98" width="54" height="36" fill="#3b82f6" />
      <polygon points="54,68 81,44 108,68" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="66" y="36" width="30" height="8" rx="2" fill="#2563eb" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="94" cy="56" r="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      {/* White milk droplet emblem */}
      <path d="M 81 106 C 81 106 72 117 72 122 A 9 9 0 0 0 90 122 C 90 117 81 106 81 106 Z" fill="#ffffff" />
      {/* 2. Wedge of Swiss cheese */}
      <polygon points="122,126 196,110 196,126" fill="#fef08a" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="122" y="126" width="74" height="34" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="142" cy="142" r="6" fill="#d97706" />
      <circle cx="166" cy="136" r="4.5" fill="#d97706" />
      <circle cx="180" cy="148" r="5.5" fill="#d97706" />
      <circle cx="156" cy="152" r="3.5" fill="#d97706" />
      {/* 3. Yogurt cup with foil peel lid */}
      <polygon points="208,108 254,108 248,158 214,158" fill="#fce7f3" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <ellipse cx="231" cy="108" rx="26" ry="6" fill="#ec4899" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="231" cy="134" r="8" fill="#f43f5e" stroke="#1e2f47" strokeWidth="1.6" />
      {/* 4. Butter stick on butter dish behind cheese */}
      <ellipse cx="160" cy="96" rx="34" ry="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <rect x="138" y="76" width="44" height="18" rx="3" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="152" y1="76" x2="152" y2="94" stroke="#eab308" strokeWidth="1.6" strokeDasharray="3 2" />
    </VocabSvgCanvas>
  ),

  'frozen food': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      {/* Supermarket chest freezer unit */}
      <rect x="44" y="64" width="216" height="98" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="44" y="64" width="216" height="44" rx="10" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="152" y1="64" x2="152" y2="108" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Frozen packages visible through glass top */}
      <rect x="62" y="74" width="42" height="26" rx="4" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="110" y="76" width="32" height="24" rx="4" fill="#4ade80" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="164" y="74" width="40" height="26" rx="4" fill="#fb7185" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="210" y="76" width="34" height="24" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Frosty icicles along rim */}
      <path
        d="M 48 108 L 58 120 L 68 108 L 80 124 L 92 108 L 106 118 L 120 108 L 194 108 L 206 122 L 218 108 L 232 119 L 246 108"
        fill="#e0f2fe"
        stroke="#0284c7"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Temperature badge (-18°) on front panel */}
      <rect x="118" y="122" width="68" height="26" rx="8" fill="#0284c7" stroke="#1e2f47" strokeWidth="2" />
      <text x="152" y="140" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">-18°</text>
      {/* Drifting 6-point ice crystals */}
      {[
        [92, 34, 'vv-anim-snow'],
        [156, 28, 'vv-anim-snow-2'],
        [216, 36, 'vv-anim-snow-3'],
      ].map(([sx, sy, cls], idx) => (
        <g key={idx} className={`vv-box ${cls}`}>
          <line x1={sx - 10} y1={sy} x2={sx + 10} y2={sy} stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={sx - 5} y1={sy - 9} x2={sx + 5} y2={sy + 9} stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={sx + 5} y1={sy - 9} x2={sx - 5} y2={sy + 9} stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'grocery store': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Cozy neighborhood brick corner shopfront */}
      <rect x="54" y="34" width="196" height="130" rx="6" fill="#fed7aa" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="48" y="28" width="208" height="10" rx="4" fill="#9a3412" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Red-and-white striped fabric awning */}
      <polygon points="46,56 258,56 266,80 38,80" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      {[72, 112, 152, 192, 232].map((ax, i) => (
        <polygon key={i} points={`${ax - 10},56 ${ax + 10},56 ${ax + 12},80 ${ax - 12},80`} fill="#ffffff" />
      ))}
      <path d="M 38 80 A 11 8 0 0 0 60 80 A 11 8 0 0 0 82 80 A 11 8 0 0 0 104 80 A 11 8 0 0 0 126 80 A 11 8 0 0 0 148 80 A 11 8 0 0 0 170 80 A 11 8 0 0 0 192 80 A 11 8 0 0 0 214 80 A 11 8 0 0 0 236 80 A 11 8 0 0 0 266 80" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      {/* Wooden door on left */}
      <rect x="68" y="94" width="42" height="70" rx="3" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="75" y="102" width="28" height="28" rx="2" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="103" cy="136" r="2.5" fill="#fbbf24" />
      {/* Shop window + outdoor slanted wooden produce crates */}
      <rect x="122" y="92" width="114" height="38" rx="3" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Baguettes in paper sack inside window */}
      <ellipse cx="144" cy="112" rx="5" ry="12" transform="rotate(-18 144 112)" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.6" />
      <ellipse cx="154" cy="112" rx="5" ry="12" transform="rotate(12 154 112)" fill="#d97706" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Outdoor fruit & veg crates */}
      <rect x="120" y="134" width="56" height="30" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="134" cy="130" r="7" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="148" cy="128" r="7" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="162" cy="130" r="7" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="182" y="134" width="56" height="30" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="196" cy="129" r="8" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="212" cy="128" r="8" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="226" cy="130" r="7" fill="#f97316" stroke="#1e2f47" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'produce': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={112} ry={9} />
      {/* Slanted supermarket produce stand */}
      <polygon points="48,118 256,118 268,162 36,162" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="44" y="110" width="216" height="12" rx="4" fill="#15803d" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Abundant fresh vegetables & fruits */}
      {/* Leafy broccoli florets on left */}
      <circle cx="72" cy="96" r="14" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="88" cy="92" r="15" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="80" cy="80" r="13" fill="#15803d" stroke="#1e2f47" strokeWidth="2" />
      {/* Crisp red apples */}
      <circle cx="122" cy="98" r="13" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 122 85 Q 126 78 130 82" stroke="#15803d" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="144" cy="100" r="13" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="118" y1="93" x2="120" y2="90" stroke="#fecaca" strokeWidth="2.5" strokeLinecap="round" />
      {/* Bright orange carrots with leafy green tops */}
      <path d="M 164 110 L 184 74 L 194 80 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 188 76 Q 194 60 202 64 M 190 77 Q 202 68 206 74" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 178 110 L 200 80 L 209 86 Z" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Curved yellow bananas on right */}
      <path d="M 212 106 Q 232 108 246 82 Q 252 94 236 110 Q 222 114 212 106 Z" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 220 110 Q 242 112 256 88 Q 260 98 244 112 Z" fill="#facc15" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Freshness sparkle */}
      <StarFourPoint cx={134} cy={62} r={8} fill="#4ade80" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Moving around and finding things (10 terms)
     ======================================================================== */

  'aisle': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Perspective floor corridor */}
      <polygon points="36,178 118,96 186,96 268,178" fill="#e2ecf9" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="152" y1="96" x2="152" y2="178" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="5 5" />
      <line x1="88" y1="126" x2="216" y2="126" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="62" y1="152" x2="242" y2="152" stroke="#cbd5e1" strokeWidth="1.5" />
      {/* Left receding shelf unit */}
      <polygon points="36,24 118,54 118,96 36,178" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="36" y1="68" x2="118" y2="68" stroke="#1e2f47" strokeWidth="2" />
      <line x1="36" y1="116" x2="118" y2="82" stroke="#1e2f47" strokeWidth="2" />
      {/* Products on left shelves */}
      <rect x="48" y="42" width="16" height="22" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="70" y="48" width="14" height="18" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="50" y="84" width="16" height="24" rx="2" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="74" y="76" width="14" height="18" rx="2" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Right receding shelf unit */}
      <polygon points="268,24 186,54 186,96 268,178" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="268" y1="68" x2="186" y2="68" stroke="#1e2f47" strokeWidth="2" />
      <line x1="268" y1="116" x2="186" y2="82" stroke="#1e2f47" strokeWidth="2" />
      {/* Products on right shelves */}
      <rect x="240" y="42" width="16" height="22" rx="2" fill="#f97316" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="220" y="48" width="14" height="18" rx="2" fill="#a855f7" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="238" y="84" width="16" height="24" rx="2" fill="#ec4899" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="216" y="76" width="14" height="18" rx="2" fill="#eab308" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Hanging aisle number sign */}
      <line x1="134" y1="14" x2="134" y2="28" stroke="#1e2f47" strokeWidth="2" />
      <line x1="170" y1="14" x2="170" y2="28" stroke="#1e2f47" strokeWidth="2" />
      <rect x="122" y="26" width="60" height="22" rx="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <text x="152" y="42" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">3</text>
      {/* Animated path arrow down the center walkway */}
      <DirectionArrow x1={152} y1={166} x2={152} y2={114} color="#285bcc" width={4} head={10} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'basement': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Underground earth cutaway below ground line */}
      <rect x="24" y="96" width="256" height="82" rx="6" fill="#92400e" opacity="0.22" />
      {/* Muted above-ground storefront */}
      <rect x="76" y="28" width="152" height="68" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <rect x="94" y="54" width="32" height="42" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" />
      <rect x="142" y="46" width="68" height="28" rx="3" fill="#f8fafc" stroke="#64748b" strokeWidth="1.8" />
      {/* Street / Ground level line */}
      <line x1="20" y1="96" x2="284" y2="96" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="50" cy="72" r="14" fill="#86efac" stroke="#16a34a" strokeWidth="1.8" />
      <line x1="50" y1="84" x2="50" y2="96" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Vividly lit subterranean basement chamber */}
      <rect x="76" y="102" width="152" height="66" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
      <rect x="76" y="102" width="152" height="66" rx="6" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Stairs descending into basement */}
      <polyline
        points="92,102 92,116 108,116 108,130 124,130 124,144 140,144 140,166"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Storage crates & ceiling bulb in basement */}
      <line x1="176" y1="102" x2="176" y2="112" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="176" cy="116" r="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="184" y="138" width="30" height="28" rx="3" fill="#fcd34d" stroke="#1e2f47" strokeWidth="2" />
      {/* -1 Floor badge & downward focal arrow */}
      <rect x="148" y="134" width="28" height="22" rx="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" />
      <text x="162" y="149" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">-1</text>
      <DirectionArrow x1={48} y1={110} x2={48} y2={152} color="#ef4444" width={3.8} head={9} className="vv-anim-slide-down" />
    </VocabSvgCanvas>
  ),

  'elevator': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={96} ry={7} />
      {/* Surrounding wall & elevator frame */}
      <rect x="74" y="44" width="136" height="126" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Warm lit elevator interior visible between sliding doors */}
      <rect x="86" y="54" width="112" height="116" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="86" y1="112" x2="198" y2="112" stroke="#d97706" strokeWidth="3" />
      {/* Left & right brushed steel sliding doors */}
      <rect x="86" y="54" width="38" height="116" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="160" y="54" width="38" height="116" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="94" y1="64" x2="94" y2="160" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
      <line x1="190" y1="64" x2="190" y2="160" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
      {/* Overhead digital floor display with glowing UP triangle */}
      <rect x="114" y="20" width="56" height="18" rx="5" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
      <polygon points="130,33 136,24 142,33" fill="#22c55e" className="vv-box vv-anim-twinkle" />
      <text x="154" y="34" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="800">3</text>
      {/* Wall call button panel on right */}
      <rect x="224" y="92" width="24" height="42" rx="6" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="236,99 242,108 230,108" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.4" />
      <polygon points="236,127 242,118 230,118" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.4" />
      {/* Up/Down vertical motion arrows beside shaft */}
      <DirectionArrow x1={52} y1={134} x2={52} y2={78} color="#285bcc" width={3.4} head={8} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'escalator': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Upper and lower floor landings */}
      <rect x="206" y="46" width="66" height="10" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="32" y="156" width="68" height="10" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Diagonal metal stepped staircase */}
      <polygon
        points="88,156 210,48 228,62 104,166"
        fill="#64748b"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Individual step teeth */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const sx = 94 + i * 19
        const sy = 150 - i * 17
        return (
          <polyline
            key={i}
            points={`${sx},${sy} ${sx},${sy - 14} ${sx + 19},${sy - 14}`}
            fill="none"
            stroke="#f8fafc"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        )
      })}
      {/* Translucent glass balustrade & dark moving handrail loop */}
      <path
        d="M 68 156 L 84 156 L 210 46 L 242 46 A 14 14 0 0 0 242 22 L 204 22 L 76 132 L 56 132 A 12 12 0 0 0 56 156 Z"
        fill="#bae6fd"
        fillOpacity="0.6"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 56 132 L 76 132 L 204 22 L 242 22 A 12 12 0 0 1 242 46"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Diagonal ascending directional arrow */}
      <DirectionArrow x1={96} y1={102} x2={164} y2={42} color="#285bcc" width={3.6} head={9} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'exit': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={172} rx={94} ry={7} />
      {/* Open doorway showing bright sky outside */}
      <rect x="92" y="72" width="120" height="98" rx="4" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Door swung open in perspective */}
      <polygon points="92,72 132,82 132,162 92,170" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <circle cx="125" cy="124" r="2.8" fill="#1e2f47" />
      {/* Iconic illuminated green emergency/wayfinding sign above door (pictogram only, zero text) */}
      <rect x="86" y="18" width="132" height="44" rx="8" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="91" y="23" width="122" height="34" rx="5" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      {/* White doorway & running figure pictogram inside green sign */}
      <rect x="104" y="27" width="18" height="26" fill="#ffffff" />
      <circle cx="139" cy="31" r="3.8" fill="#ffffff" />
      <path d="M 131 38 L 140 36 L 147 41 M 138 37 L 135 45 L 128 49 M 136 44 L 144 46 L 147 52" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Bold arrow inside green sign + animated green exit arrow below */}
      <DirectionArrow x1={160} y1={40} x2={196} y2={40} color="#ffffff" width={3.6} head={8} />
      <DirectionArrow x1={142} y1={124} x2={194} y2={124} color="#16a34a" width={4} head={10} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'first floor / ground floor': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sidewalk street level */}
      <line x1="20" y1="160" x2="284" y2="160" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      {/* Street tree on right to anchor ground level visually */}
      <line x1="254" y1="132" x2="254" y2="160" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <circle cx="254" cy="118" r="18" fill="#4ade80" stroke="#1e2f47" strokeWidth="2.2" />
      {/* 3-story building: upper floors muted */}
      <rect x="86" y="24" width="136" height="86" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <line x1="86" y1="66" x2="222" y2="66" stroke="#94a3b8" strokeWidth="1.8" />
      {[102, 142, 182].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="34" width="24" height="20" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x={wx} y="76" width="24" height="20" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        </g>
      ))}
      {/* Street-level Ground / First Floor vividly highlighted */}
      <rect x="82" y="110" width="144" height="50" rx="5" fill="#fef3c7" stroke="#285bcc" strokeWidth="3.2" />
      {/* Street-level entrance door & shop windows */}
      <rect x="138" y="122" width="32" height="38" rx="3" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="154" y1="122" x2="154" y2="160" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="96" y="122" width="30" height="24" rx="3" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      <rect x="182" y="122" width="30" height="24" rx="3" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      {/* Bold horizontal focal arrow pointing directly to ground-level floor */}
      <DirectionArrow x1={30} y1={135} x2={72} y2={135} color="#285bcc" width={4} head={10} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'food court': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Row of 3 colorful food stalls at back */}
      {[
        [36, '#ef4444', '#fee2e2'],
        [116, '#f59e0b', '#fef3c7'],
        [196, '#16a34a', '#dcfce7'],
      ].map(([sx, hdr, body], idx) => (
        <g key={idx}>
          <rect x={sx} y="28" width="72" height="66" rx="5" fill={body} stroke="#1e2f47" strokeWidth="2.2" />
          <rect x={sx} y="28" width="72" height="22" rx="5" fill={hdr} stroke="#1e2f47" strokeWidth="2.2" />
          <rect x={sx + 8} y="70" width="56" height="24" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      ))}
      {/* Stall 1 icon: Burger */}
      <path d="M 64 38 A 8 6 0 0 1 80 38 Z" fill="#fde047" />
      <line x1="63" y1="41" x2="81" y2="41" stroke="#ffffff" strokeWidth="2" />
      {/* Stall 2 icon: Noodle bowl */}
      <path d="M 144 36 A 8 7 0 0 0 160 36 Z" fill="#ffffff" />
      {/* Stall 3 icon: Pizza slice */}
      <polygon points="226,33 238,33 232,45" fill="#fde047" />
      {/* Foreground round cafe table, chairs, and lunch tray */}
      <path d="M 86 120 L 94 120 L 98 164 M 86 144 L 112 144 L 114 164" stroke="#1e2f47" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 218 120 L 210 120 L 206 164 M 218 144 L 192 144 L 190 164" stroke="#1e2f47" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Table pedestal & top */}
      <line x1="152" y1="128" x2="152" y2="164" stroke="#1e2f47" strokeWidth="3.6" />
      <line x1="132" y1="164" x2="172" y2="164" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      <ellipse cx="152" cy="126" rx="44" ry="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Hot bowl + drink cup with straw on tray */}
      <path d="M 130 116 A 10 8 0 0 0 150 116 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 137 110 Q 134 102 139 96" stroke="#94a3b8" strokeWidth="2" fill="none" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 144 111 Q 147 103 142 97" stroke="#94a3b8" strokeWidth="2" fill="none" strokeLinecap="round" className="vv-anim-steam-2" />
      <polygon points="160,108 172,108 170,122 162,122" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="167" y1="108" x2="171" y2="100" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'second floor': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sidewalk line */}
      <line x1="24" y1="162" x2="280" y2="162" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      {/* Muted top floor & muted ground floor */}
      <rect x="86" y="22" width="144" height="44" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <rect x="86" y="114" width="144" height="48" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <rect x="142" y="128" width="32" height="34" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" />
      {/* Vividly highlighted Second Floor in middle */}
      <rect x="82" y="66" width="152" height="48" rx="5" fill="#dbeafe" stroke="#285bcc" strokeWidth="3.2" />
      <rect x="96" y="76" width="34" height="28" rx="3" fill="#fef08a" stroke="#1e2f47" strokeWidth="2" />
      <rect x="140" y="76" width="34" height="28" rx="3" fill="#fef08a" stroke="#1e2f47" strokeWidth="2" />
      {/* Badge '2' on the highlighted floor */}
      <rect x="184" y="76" width="36" height="28" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <text x="202" y="95" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">2</text>
      {/* Focal arrow pointing directly to the second floor */}
      <DirectionArrow x1={30} y1={90} x2={72} y2={90} color="#285bcc" width={4} head={10} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'shelves': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Slotted metal uprights */}
      <rect x="56" y="22" width="10" height="146" rx="3" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="238" y="22" width="10" height="146" rx="3" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Backboard */}
      <rect x="66" y="26" width="172" height="136" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
      {/* Three prominent horizontal shelf planks with blue price rails */}
      {[62, 108, 154].map((sy, idx) => (
        <g key={idx}>
          <rect x="52" y={sy} width="200" height="9" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1="56" y1={sy + 4.5} x2="248" y2={sy + 4.5} stroke="#fef3c7" strokeWidth="1.5" opacity="0.55" />
        </g>
      ))}
      {/* Row 1 items: colorful jars */}
      {[80, 114, 148, 182, 214].map((jx, i) => (
        <g key={i}>
          <rect x={jx} y="38" width="18" height="24" rx="4" fill={['#fca5a5', '#fde047', '#86efac', '#93c5fd', '#d8b4fe'][i]} stroke="#1e2f47" strokeWidth="1.8" />
          <rect x={jx + 2} y="34" width="14" height="5" rx="1.5" fill="#1e2f47" />
        </g>
      ))}
      {/* Row 2 items: cereal/pasta boxes */}
      {[78, 120, 162, 204].map((bx, i) => (
        <rect key={i} x={bx} y="76" width="28" height="32" rx="3" fill={['#f97316', '#3b82f6', '#22c55e', '#ef4444'][i]} stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      {/* Row 3 items: tall bottles & cans */}
      {[82, 110, 146, 174, 206].map((cx, i) => (
        <rect key={i} x={cx} y="124" width="20" height="30" rx="4" fill={['#38bdf8', '#fbbf24', '#f472b6', '#4ade80', '#a855f7'][i]} stroke="#1e2f47" strokeWidth="1.8" />
      ))}
    </VocabSvgCanvas>
  ),

  'line': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={118} ry={8} />
      {/* Checkout counter post on far right */}
      <rect x="236" y="96" width="38" height="68" rx="5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="242" y="76" width="24" height="20" rx="3" fill="#1e2f47" />
      <rect x="246" y="80" width="16" height="10" rx="1" fill="#4ade80" />
      {/* Four stylized people standing one behind another in an orderly queue */}
      {[
        [52, '#f97316', '#fed7aa'],
        [98, '#8b5cf6', '#fbd3b4'],
        [144, '#0d9488', '#dfa378'],
        [190, '#2563eb', '#fbd3b4'],
      ].map(([px, shirt, skin], i) => (
        <g key={i}>
          {/* Head */}
          <circle cx={px} cy="72" r="12" fill={skin} stroke="#1e2f47" strokeWidth="2.2" />
          {/* Torso facing right */}
          <path
            d={`M ${px - 11} 88 Q ${px} 84 ${px + 11} 88 L ${px + 13} 126 L ${px - 13} 126 Z`}
            fill={shirt}
            stroke="#1e2f47"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Legs */}
          <line x1={px - 5} y1="126" x2={px - 6} y2="162" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
          <line x1={px + 5} y1="126" x2={px + 7} y2="162" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
          {/* Small handheld basket */}
          <polygon points={`${px + 6},112 ${px + 24},112 ${px + 21},125 ${px + 9},125`} fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
        </g>
      ))}
      {/* Floor queue arrow */}
      <DirectionArrow x1={64} y1={42} x2={198} y2={42} color="#285bcc" width={3.2} head={8} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Bags, baskets, and carts (6 terms)
     ======================================================================== */

  'bag': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={58} ry={9} />
      {/* Classic flat-bottom brown kraft paper grocery sack (no handles) */}
      <polygon
        points="100,42 184,42 184,158 100,158"
        fill="#d9a066"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* 3D right side gusset panel */}
      <polygon
        points="184,42 206,52 206,150 184,158"
        fill="#b47b4c"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Gusset vertical fold line */}
      <line x1="195" y1="47" x2="195" y2="154" stroke="#85532c" strokeWidth="1.8" />
      {/* Serrated zig-zag paper sack top edge */}
      <polyline
        points="100,42 108,36 116,42 124,36 132,42 140,36 148,42 156,36 164,42 172,36 180,42 184,42"
        fill="#d9a066"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Folded bottom crease detail */}
      <line x1="108" y1="142" x2="176" y2="142" stroke="#9c6639" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="110" y1="54" x2="110" y2="132" stroke="#f5ead6" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
    </VocabSvgCanvas>
  ),

  'basket': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={78} ry={9} />
      {/* Twin folding black handles arched on top */}
      <path d="M 96 84 C 96 36 148 36 152 84" fill="none" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M 152 84 C 156 36 208 36 208 84" fill="none" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
      <rect x="114" y="44" width="22" height="8" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="168" y="44" width="22" height="8" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Tapered red plastic/wire supermarket hand basket */}
      <polygon
        points="74,84 230,84 210,156 94,156"
        fill="#ef4444"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Top reinforced rim */}
      <rect x="68" y="78" width="168" height="12" rx="5" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Perforated diamond/slot grid cutouts */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={98 + c * 23}
            y={98 + r * 17}
            width="14"
            height="10"
            rx="2.5"
            fill="#fee2e2"
            stroke="#991b1b"
            strokeWidth="1.3"
          />
        )),
      )}
    </VocabSvgCanvas>
  ),

  'carrier bag': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={64} ry={9} />
      {/* Groceries peeking subtly through top U-scoop */}
      <rect x="134" y="54" width="22" height="28" rx="3" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="166" cy="68" r="11" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Lightweight plastic vest-style supermarket carrier bag */}
      <path
        d="M 102 32 L 120 32 L 126 70 Q 152 84 178 70 L 184 32 L 202 32 L 210 88 Q 218 134 202 158 Q 152 166 102 158 Q 86 134 94 88 Z"
        fill="#ecfeff"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Loop openings in integrated vest handles */}
      <path d="M 108 38 L 115 38 L 119 66 L 105 66 Z" fill="#f4f8fd" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M 189 38 L 196 38 L 199 66 L 185 66 Z" fill="#f4f8fd" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Green eco recycling leaf emblem & crinkle highlight lines */}
      <path d="M 152 104 Q 168 104 164 122 Q 152 128 144 118 Q 140 106 152 104 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.8" />
      <path d="M 146 122 Q 154 114 160 108" stroke="#15803d" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M 108 96 Q 116 118 110 142" stroke="#67e8f9" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M 196 98 Q 188 122 194 144" stroke="#67e8f9" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'cart': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={98} ry={8} />
      {/* Sturdy flat-bed utility push cart carrying stacked boxes */}
      <path
        d="M 62 52 L 78 52 Q 86 52 86 62 L 86 136"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stacked brown cargo crates on deck */}
      <rect x="98" y="88" width="62" height="46" rx="4" fill="#d9a066" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="122" y="88" width="14" height="16" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.5" />
      <rect x="164" y="98" width="66" height="36" rx="4" fill="#c68b59" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="118" y="54" width="54" height="34" rx="4" fill="#eab308" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Flat blue steel platform deck */}
      <rect x="78" y="134" width="166" height="12" rx="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Heavy rubber wheels */}
      <circle cx="106" cy="156" r="12" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="106" cy="156" r="4.5" fill="#cbd5e1" />
      <circle cx="216" cy="156" r="12" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="216" cy="156" r="4.5" fill="#cbd5e1" />
    </VocabSvgCanvas>
  ),

  'shopping bag': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={68} ry={9} />
      {/* Pastel tissue paper peeking out of structured retail tote */}
      <polygon points="108,62 126,42 146,58" fill="#fde047" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="142,58 168,38 188,62" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Structured colorful boutique/retail shopping bag */}
      <polygon
        points="92,62 196,62 204,160 84,160"
        fill="#f43f5e"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Side gusset */}
      <polygon
        points="196,62 216,54 222,150 204,160"
        fill="#be123c"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Bold decorative color-block band at bottom */}
      <polygon points="86.5,130 201.5,130 204,160 84,160" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Reinforced metal eyelets & arched braided cord handles */}
      <circle cx="118" cy="74" r="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="170" cy="74" r="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 118 74 C 118 22 170 22 170 74" fill="none" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      <StarFourPoint cx={144} cy={102} r={11} fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'shopping cart': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={168} rx={88} ry={8} />
      {/* Groceries inside wire trolley */}
      <ellipse cx="144" cy="68" rx="7" ry="18" transform="rotate(-18 144 68)" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      <rect x="158" y="56" width="26" height="34" rx="3" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="198" cy="74" r="11" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      {/* Tapered chrome wire-mesh supermarket trolley basket */}
      <polygon
        points="100,56 232,56 214,118 114,118"
        fill="#dbeafe"
        fillOpacity="0.45"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Wire grid lines */}
      <line x1="105" y1="76" x2="226" y2="76" stroke="#475569" strokeWidth="1.8" />
      <line x1="110" y1="96" x2="220" y2="96" stroke="#475569" strokeWidth="1.8" />
      {[126, 152, 178, 204].map((vx) => (
        <line key={vx} x1={vx} y1="56" x2={vx + (vx < 165 ? 4 : -4)} y2="118" stroke="#475569" strokeWidth="1.8" />
      ))}
      {/* Red ergonomic push handle & child seat flap */}
      <path d="M 76 42 L 94 42 L 114 118 L 106 142 L 218 142" fill="none" stroke="#1e2f47" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="76" cy="42" r="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="102" y="56" width="18" height="6" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Swivel caster wheels */}
      <circle cx="118" cy="156" r="10" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="118" cy="156" r="3.5" fill="#ffffff" />
      <circle cx="206" cy="156" r="10" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="206" cy="156" r="3.5" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Customers and services (11 terms)
     ======================================================================== */

  'baby changing facilities': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={104} ry={7} />
      {/* Clean tiled facility wall */}
      <rect x="44" y="20" width="216" height="148" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      {/* Overhead teal circular baby-care pictogram sign */}
      <circle cx="152" cy="60" r="28" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="152" cy="48" r="7" fill="#ffffff" />
      {/* Baby body & diaper icon */}
      <path d="M 140 58 Q 152 54 164 58 L 160 70 Q 152 74 144 70 Z" fill="#ffffff" />
      <path d="M 136 58 L 143 62 M 168 58 L 161 62 M 145 72 L 142 79 M 159 72 L 162 79" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      {/* Fold-down horizontal padded changing table */}
      <rect x="74" y="100" width="116" height="12" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="66,124 198,124 190,112 74,112" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="64" y="124" width="136" height="14" rx="5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Soft white mat & safety strap */}
      <rect x="80" y="114" width="104" height="8" rx="4" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.5" />
      <rect x="128" y="113" width="8" height="11" rx="2" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Baby wipes box & lotion pump on side shelf */}
      <rect x="208" y="122" width="38" height="8" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <rect x="212" y="108" width="18" height="14" rx="3" fill="#fbcfe8" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 218 108 Q 221 100 226 105 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
      <rect x="233" y="104" width="10" height="18" rx="3" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'cashier': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Focal highlight halo behind the cashier */}
      <circle cx="136" cy="78" r="46" fill="#dcfce7" stroke="#86efac" strokeWidth="2" />
      {/* Smiling cashier behind counter wearing green apron & badge */}
      <path d="M 114 54 Q 136 32 158 54 L 158 64 L 114 64 Z" fill="#1e2f47" />
      <circle cx="136" cy="62" r="18" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="130" cy="59" r="2" fill="#1e2f47" />
      <circle cx="142" cy="59" r="2" fill="#1e2f47" />
      <path d="M 130 67 Q 136 73 142 67" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Shirt + green store apron */}
      <path d="M 102 88 Q 136 78 170 88 L 178 134 L 94 134 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 114 86 L 158 86 L 162 134 L 110 134 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="142" y="96" width="12" height="7" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      {/* Cashier arm holding handheld barcode scanner */}
      <path d="M 164 98 L 190 108" stroke="#1e2f47" strokeWidth="13.4" strokeLinecap="round" />
      <path d="M 164 98 L 190 108" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" />
      <circle cx="191" cy="108" r="5.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 188 102 L 206 102 L 202 112 L 192 112 L 190 122 L 184 122 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Red scan laser onto product box */}
      <polygon points="206,106 224,100 224,118" fill="#ef4444" opacity="0.45" className="vv-box vv-anim-twinkle" />
      <rect x="224" y="96" width="26" height="38" rx="3" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Checkout counter front */}
      <rect x="44" y="134" width="216" height="32" rx="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="64" y="114" width="38" height="20" rx="3" fill="#1e2f47" />
      <rect x="69" y="118" width="28" height="11" rx="1.5" fill="#38bdf8" />
    </VocabSvgCanvas>
  ),

  'changing room': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Fitting booth frame */}
      <rect x="68" y="24" width="168" height="144" rx="6" fill="#fae8ff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Tall interior dressing mirror on right */}
      <rect x="164" y="42" width="54" height="106" rx="6" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="174" y1="68" x2="198" y2="48" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="180" y1="82" x2="206" y2="60" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      {/* Wall garment hook with hanger inside booth */}
      <circle cx="148" cy="52" r="3" fill="#1e2f47" />
      <path d="M 136 64 L 148 55 L 160 64 Z" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 138 64 L 158 64 L 162 104 L 134 104 Z" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Cushioned footstool inside */}
      <rect x="172" y="152" width="38" height="16" rx="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      {/* Overhead curtain rod & rings */}
      <line x1="62" y1="32" x2="242" y2="32" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      {[78, 94, 110, 126, 142].map((rx) => (
        <circle key={rx} cx={rx} cy="32" r="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      {/* Pleated privacy curtain drawn halfway across */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 72 36 L 146 36 Q 136 96 142 164 Q 130 168 122 162 Q 112 168 104 162 Q 94 168 86 162 Q 78 168 72 162 Z"
          fill="#ec4899"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="92" y1="40" x2="90" y2="158" stroke="#be185d" strokeWidth="2" />
        <line x1="112" y1="40" x2="110" y2="158" stroke="#be185d" strokeWidth="2" />
        <line x1="130" y1="40" x2="128" y2="158" stroke="#be185d" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'customer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />
      {/* Store display shelf on right */}
      <rect x="196" y="44" width="62" height="120" rx="5" fill="#e2ecf9" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="196" y1="84" x2="258" y2="84" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="196" y1="124" x2="258" y2="124" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="208" y="58" width="16" height="26" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="230" y="62" width="16" height="22" rx="3" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="228" y="98" width="18" height="26" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Focal highlight behind customer */}
      <circle cx="114" cy="96" r="54" fill="#dbeafe" opacity="0.65" />
      {/* Shopper / Customer choosing an item */}
      <circle cx="112" cy="54" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 96 50 Q 112 32 128 50 Z" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="118" cy="52" r="2" fill="#1e2f47" />
      <path d="M 114 60 Q 120 64 123 59" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Casual jacket & trousers */}
      <path d="M 92 74 Q 112 68 132 74 L 136 122 L 88 122 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="102" y1="122" x2="98" y2="164" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="122" y1="122" x2="126" y2="164" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      {/* Left arm & hand holding shopping bag */}
      <path d="M 94 84 L 82 103" stroke="#1e2f47" strokeWidth="11.4" strokeLinecap="round" />
      <path d="M 94 84 L 82 103" stroke="#285bcc" strokeWidth="7" strokeLinecap="round" />
      <path d="M 72 114 C 72 98 90 98 90 114" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="81" cy="103" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <polygon points="66,114 96,114 99,148 63,148" fill="#f43f5e" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Right arm & hand examining yellow product box */}
      <path d="M 128 86 L 156 88" stroke="#1e2f47" strokeWidth="11.4" strokeLinecap="round" />
      <path d="M 128 86 L 156 88" stroke="#285bcc" strokeWidth="7" strokeLinecap="round" />
      <rect x="158" y="72" width="22" height="26" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="158" cy="88" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <StarFourPoint cx={169} cy={56} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'customer service': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Overhead circular '?' help-desk emblem (symbol only) */}
      <circle cx="80" cy="44" r="20" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" />
      <text x="80" y="52" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">?</text>
      {/* Friendly customer service agent with headset */}
      <circle cx="132" cy="70" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 116 68 A 16 16 0 0 1 148 68" fill="none" stroke="#1e2f47" strokeWidth="3.2" />
      <rect x="112" y="64" width="6" height="11" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 116 74 Q 124 80 132 78" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 106 92 Q 132 84 158 92 L 164 122 L 100 122 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      {/* Helpful speech bubble with green checkmark */}
      <g className="vv-box vv-anim-float">
        <rect x="164" y="34" width="52" height="34" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="174,68 166,78 184,68" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <polyline points="180,51 188,59 202,43" fill="none" stroke="#16a34a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Curved service counter */}
      <rect x="54" y="122" width="196" height="42" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="50" y="116" width="204" height="10" rx="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Service bell on counter */}
      <path d="M 196 116 A 10 9 0 0 1 216 116 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="206" cy="105" r="2.5" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'guarantee': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Bordered warranty certificate */}
      <rect x="52" y="26" width="176" height="132" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="60" y="34" width="160" height="116" rx="6" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 3" />
      {/* Green protection shield with checkmark inside certificate */}
      <path
        d="M 104 52 L 136 60 L 136 86 C 136 104 120 116 104 122 C 88 116 72 104 72 86 L 72 60 Z"
        fill="#22c55e"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <polyline points="91,86 101,96 119,76" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Certificate lines & 100% numeric badge */}
      <line x1="150" y1="62" x2="204" y2="62" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="150" y1="76" x2="196" y2="76" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <line x1="150" y1="90" x2="200" y2="90" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      {/* Gold ribbon tails & scalloped guarantee seal */}
      <polygon points="198,136 186,174 202,166 210,176 214,136" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="222,136 226,176 234,166 250,174 238,136" fill="#dc2626" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="218" cy="126" r="26" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="218" cy="126" r="19" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.8" />
      <text x="218" y="131" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">100%</text>
      <StarFourPoint cx={250} cy={88} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'online shopping': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Sleek open laptop */}
      <rect x="58" y="32" width="168" height="114" rx="8" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="66" y="40" width="152" height="98" rx="4" fill="#ffffff" />
      <polygon points="42,146 242,146 254,158 30,158" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Browser top bar */}
      <rect x="66" y="40" width="152" height="16" fill="#dbeafe" />
      <circle cx="76" cy="48" r="2.8" fill="#ef4444" />
      <circle cx="85" cy="48" r="2.8" fill="#fbbf24" />
      <circle cx="94" cy="48" r="2.8" fill="#22c55e" />
      {/* Product cards on e-commerce screen */}
      <rect x="76" y="64" width="58" height="64" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
      <path d="M 88 94 L 96 82 L 122 92 L 122 98 L 88 98 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="84" y="108" width="42" height="12" rx="4" fill="#f97316" />
      <rect x="144" y="64" width="58" height="64" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
      <circle cx="173" cy="88" r="12" fill="#f472b6" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="152" y="108" width="42" height="12" rx="4" fill="#16a34a" />
      {/* Mouse pointer clicking Buy/Cart button */}
      <polygon points="118,114 118,132 124,127 128,135 132,133 128,125 134,124" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Floating 3D delivery parcel popping out of screen */}
      <g className="vv-box vv-anim-float">
        <polygon points="204,76 244,64 274,76 234,88" fill="#eab308" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="204,76 234,88 234,124 204,112" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="234,88 274,76 274,112 234,124" fill="#b45309" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="219,71 249,83 249,96 239,99 239,86 209,74" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'open': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={172} rx={98} ry={8} />
      <SunWithRays cx={248} cy={44} r={16} rayLen={6} />
      {/* Bright welcoming shopfront doorway with warm interior glow */}
      <rect x="82" y="30" width="124" height="138" rx="6" fill="#fef08a" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Glass door swung welcomingly open inward */}
      <polygon
        points="82,30 138,44 138,154 82,168"
        fill="#bae6fd"
        fillOpacity="0.82"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="128" y="94" width="4" height="22" rx="2" fill="#1e2f47" />
      {/* Swinging green welcome sign with white checkmark (zero words) */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '172px 70px' }}>
        <circle cx="172" cy="70" r="3.5" fill="#1e2f47" />
        <line x1="172" y1="70" x2="152" y2="90" stroke="#1e2f47" strokeWidth="2" />
        <line x1="172" y1="70" x2="192" y2="90" stroke="#1e2f47" strokeWidth="2" />
        <rect x="144" y="88" width="56" height="34" rx="7" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.3" />
        <polyline points="161,105 169,113 185,97" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Potted plant beside open entrance */}
      <polygon points="48,142 70,142 66,168 52,168" fill="#ea580c" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="59" cy="130" r="14" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'closed': () => (
    <VocabSvgCanvas bg="#1e293b">
      <CrescentMoon cx={246} cy={42} r={16} />
      {/* Dark shuttered shopfront door at night */}
      <rect x="90" y="30" width="124" height="138" rx="6" fill="#334155" stroke="#0f172a" strokeWidth="2.6" />
      <rect x="102" y="42" width="100" height="74" rx="3" fill="#475569" stroke="#0f172a" strokeWidth="2" />
      {/* Pulled-down security shutter slats */}
      {[52, 64, 76, 88, 100].map((ly) => (
        <line key={ly} x1="102" y1={ly} x2="202" y2={ly} stroke="#1e293b" strokeWidth="2" />
      ))}
      {/* Red hanging door sign with bold white 'X' */}
      <circle cx="152" cy="64" r="3.5" fill="#0f172a" />
      <line x1="152" y1="64" x2="132" y2="82" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="152" y1="64" x2="172" y2="82" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="122" y="80" width="60" height="34" rx="7" fill="#ef4444" stroke="#0f172a" strokeWidth="2.3" />
      <line x1="143" y1="89" x2="161" y2="105" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="161" y1="89" x2="143" y2="105" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      {/* Heavy brass padlock on door handle */}
      <path d="M 182 128 A 7 7 0 0 1 196 128 L 196 136 L 182 136 Z" fill="none" stroke="#fbbf24" strokeWidth="3" />
      <rect x="179" y="134" width="20" height="16" rx="3" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
      <circle cx="189" cy="142" r="2.2" fill="#0f172a" />
      <line x1="60" y1="168" x2="244" y2="168" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'convenient': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />
      {/* Cozy home on left */}
      <polygon points="36,92 68,64 100,92" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="44" y="92" width="48" height="58" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="60" y="120" width="16" height="30" rx="2" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Short effortless dotted path right next door */}
      <path d="M 96 146 Q 124 156 152 146" fill="none" stroke="#16a34a" strokeWidth="3.5" strokeDasharray="6 6" strokeLinecap="round" />
      {/* Brightly lit 24/7 neighborhood mini-mart right next to home */}
      <rect x="150" y="74" width="114" height="76" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="146" y="62" width="122" height="18" rx="5" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="160" y="102" width="34" height="48" rx="2" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      <rect x="204" y="102" width="48" height="30" rx="3" fill="#fef08a" stroke="#1e2f47" strokeWidth="2" />
      {/* 24/7 numeric availability sign */}
      <rect x="178" y="36" width="58" height="24" rx="7" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <text x="207" y="53" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">24/7</text>
      {/* Effortless green checkmark badge bouncing between home & store */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="124" cy="96" r="18" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.3" />
        <polyline points="115,96 122,103 134,89" fill="none" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'self-checkout': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Upright self-checkout kiosk pedestal */}
      <rect x="108" y="26" width="84" height="138" rx="8" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Touchscreen display */}
      <rect x="118" y="36" width="64" height="54" rx="5" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="124" y="44" width="34" height="6" rx="2" fill="#93c5fd" />
      <rect x="124" y="55" width="28" height="6" rx="2" fill="#93c5fd" />
      <rect x="124" y="70" width="52" height="14" rx="4" fill="#22c55e" />
      {/* Flatbed scanner counter & animated laser line */}
      <rect x="92" y="108" width="108" height="12" rx="4" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="112" y1="106" x2="166" y2="106" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" className="vv-anim-twinkle" />
      {/* Shopper's sleeved arm & hand scanning milk carton (no cashier) */}
      <rect x="-4" y="85" width="66" height="20" rx="3" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="58" y="86" width="8" height="18" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 66 88 L 94 88 A 8 8 0 0 1 94 102 L 66 102 Z" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="92" y="74" width="24" height="32" rx="3" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="92,74 104,64 116,74" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Contactless card reader arm + bagging platform with grocery bag */}
      <rect x="196" y="78" width="18" height="24" rx="3" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <rect x="192" y="138" width="64" height="26" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="206,102 242,102 245,138 203,138" fill="#d9a066" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Prices, payment, and availability (12 terms)
     ======================================================================== */

  'bargain': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Huge plummeting price-drop arrow + tiny $1 coin on left */}
      <DirectionArrow x1={76} y1={34} x2={76} y2={106} color="#16a34a" width={5} head={12} className="vv-anim-slide-down" />
      <circle cx="76" cy="138" r="22" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="76" cy="138" r="16" fill="none" stroke="#d97706" strokeWidth="1.6" />
      <text x="76" y="145" textAnchor="middle" fill="#1e2f47" fontSize="18" fontWeight="800">$1</text>
      {/* Big overflowing value bundle / gift box on right */}
      <polygon points="154,84 238,84 246,162 146,162" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="144" y="72" width="104" height="16" rx="4" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="188" y="72" width="16" height="90" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      {/* Ribbon bow + overflowing goodies */}
      <path d="M 196 72 C 172 44 162 68 196 72 C 230 68 220 44 196 72 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <StarFourPoint cx={156} cy={46} r={10} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={244} cy={48} r={9} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'cash register': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={96} ry={9} />
      {/* Raised price display window */}
      <rect x="134" y="42" width="12" height="18" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="104" y="22" width="72" height="24" rx="5" fill="#1e2f47" />
      <text x="140" y="39" textAnchor="middle" fill="#4ade80" fontSize="15" fontWeight="800">$12</text>
      {/* Paper receipt roll curling out on left */}
      <path d="M 88 74 Q 82 48 96 44 L 112 44 Q 102 52 106 74 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      {/* Sloped register body with keypad buttons */}
      <polygon points="78,74 222,74 234,126 66,126" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={116 + c * 22}
            y={82 + r * 13}
            width="15"
            height="9"
            rx="2"
            fill={c === 3 ? '#fbbf24' : '#ffffff'}
            stroke="#1e2f47"
            strokeWidth="1.6"
          />
        )),
      )}
      {/* Bottom cash drawer popped forward showing green bills */}
      <rect x="62" y="126" width="176" height="32" rx="5" fill="#475569" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="74" y="134" width="152" height="18" rx="3" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <rect x="86" y="129" width="32" height="10" rx="2" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="150" cy="143" r="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'checkout': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={120} ry={8} />
      {/* Lighted checkout lane number pole */}
      <line x1="214" y1="38" x2="214" y2="112" stroke="#1e2f47" strokeWidth="3.2" />
      <circle cx="214" cy="30" r="14" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.3" />
      <text x="214" y="35" textAnchor="middle" fill="#1e2f47" fontSize="14" fontWeight="800">1</text>
      {/* Groceries moving along motorized conveyor belt */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="72" cy="98" r="10" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <rect x="96" y="80" width="22" height="28" rx="3" fill="#f97316" stroke="#1e2f47" strokeWidth="2" />
        <rect x="130" y="96" width="8" height="12" rx="2" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.6" />
      </g>
      {/* Black conveyor belt & checkout counter */}
      <rect x="34" y="108" width="152" height="12" rx="6" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="38" y="120" width="228" height="44" rx="5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.5" />
      {/* POS terminal & bagging area at right end */}
      <rect x="192" y="84" width="32" height="24" rx="3" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="196" y="88" width="24" height="14" rx="1.5" fill="#38bdf8" />
      <polygon points="232,88 260,88 263,120 229,120" fill="#d9a066" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'loyalty card': (uid) => (
    <VocabSvgCanvas bg="#faf5ff">
      <defs>
        <linearGradient id={`${uid}-card`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Rounded plastic store loyalty card */}
      <g transform="rotate(-4 152 96)">
        <rect x="52" y="38" width="200" height="116" rx="14" fill={`url(#${uid}-card)`} stroke="#1e2f47" strokeWidth="2.6" />
        {/* Decorative shine stripe */}
        <path d="M 68 38 L 130 38 L 94 154 L 52 154 Z" fill="#ffffff" opacity="0.1" />
        {/* Stamp slots: 4 stamped stars + 5th reward gift box */}
        {[80, 114, 148, 182].map((sx, i) => (
          <g key={i}>
            <circle cx={sx} cy="92" r="13" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
            <StarFourPoint cx={sx} cy={92} r={8} fill="#f59e0b" />
          </g>
        ))}
        {/* 5th slot: glowing reward gift */}
        <g className="vv-box vv-anim-heartbeat">
          <circle cx="220" cy="92" r="15" fill="#fef08a" stroke="#1e2f47" strokeWidth="2" />
          <rect x="212" y="88" width="16" height="12" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.5" />
          <line x1="220" y1="84" x2="220" y2="100" stroke="#fbbf24" strokeWidth="2.2" />
        </g>
        {/* Barcode strip on bottom of loyalty card */}
        <rect x="70" y="122" width="84" height="18" rx="3" fill="#ffffff" />
        {[76, 82, 86, 92, 98, 102, 108, 114, 120, 124, 130, 136, 142, 146].map((bx, i) => (
          <line key={i} x1={bx} y1="125" x2={bx} y2="137" stroke="#1e2f47" strokeWidth={i % 3 === 0 ? '2.2' : '1.2'} />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'price tag': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={78} ry={8} />
      {/* Blue garment corner in upper-left */}
      <path d="M 28 20 L 116 20 L 92 78 L 28 64 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Twine loop connecting garment to price tag eyelet */}
      <path d="M 78 52 C 96 36 126 42 122 68" fill="none" stroke="#92400e" strokeWidth="2.6" strokeLinecap="round" />
      {/* Oversized angled cardstock price tag */}
      <g transform="rotate(-18 156 102)">
        <polygon
          points="126,48 186,48 204,70 204,158 108,158 108,70"
          fill="#fef3c7"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Brass grommet hole */}
        <circle cx="156" cy="64" r="6.5" fill="#f4f8fd" stroke="#b45309" strokeWidth="3" />
        {/* Bold $19 price numerals */}
        <text x="156" y="112" textAnchor="middle" fill="#1e2f47" fontSize="28" fontWeight="800">$19</text>
        {/* Barcode lines at bottom */}
        {[122, 128, 133, 140, 145, 152, 158, 163, 170, 176, 182, 188].map((bx, i) => (
          <line key={i} x1={bx} y1="126" x2={bx} y2="146" stroke="#1e2f47" strokeWidth={i % 2 === 0 ? '2.2' : '1.3'} />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'receipt': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={64} ry={7} />
      {/* Serrated paper store receipt */}
      <polygon
        points="98,22 107,28 116,22 125,28 134,22 143,28 152,22 161,28 170,22 179,28 188,22 197,28 206,22 206,168 197,162 188,168 179,162 170,168 161,162 152,168 143,162 134,168 125,162 116,168 107,162 98,168"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Store header emblem */}
      <circle cx="152" cy="44" r="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      {/* Itemized lines & right-aligned amounts */}
      {[64, 78, 92, 106].map((ry, i) => (
        <g key={i}>
          <line x1="112" y1={ry} x2={156 - (i % 2) * 10} y2={ry} stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="176" y1={ry} x2="192" y2={ry} stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}
      <line x1="110" y1="118" x2="194" y2="118" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 3" />
      {/* Highlighted total row */}
      <rect x="110" y="124" width="84" height="18" rx="4" fill="#fef3c7" />
      <text x="122" y="137" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">$</text>
      <line x1="166" y1="133" x2="188" y2="133" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      {/* Bottom barcode */}
      {[120, 126, 131, 138, 144, 150, 155, 162, 168, 174, 180, 185].map((bx, i) => (
        <line key={i} x1={bx} y1="146" x2={bx} y2="157" stroke="#1e2f47" strokeWidth={i % 3 === 0 ? '2' : '1.2'} />
      ))}
    </VocabSvgCanvas>
  ),

  'sale': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />
      {/* Festive confetti shapes */}
      <circle cx="62" cy="48" r="5" fill="#fbbf24" />
      <circle cx="242" cy="54" r="5.5" fill="#3b82f6" />
      <polygon points="54,132 66,126 62,140" fill="#22c55e" />
      <polygon points="238,136 252,130 246,144" fill="#a855f7" />
      {/* Pulsing 12-point red promotional starburst badge with -50% */}
      <g className="vv-box vv-anim-heartbeat">
        <polygon
          points="152,22 169,42 195,32 199,58 225,64 214,89 232,110 208,123 210,150 183,148 170,170 152,152 134,170 121,148 94,150 96,123 72,110 90,89 79,64 105,58 109,32 135,42"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <circle cx="152" cy="96" r="44" fill="#dc2626" stroke="#fde047" strokeWidth="2.5" strokeDasharray="6 4" />
        <text x="152" y="106" textAnchor="middle" fill="#ffffff" fontSize="27" fontWeight="800">-50%</text>
      </g>
    </VocabSvgCanvas>
  ),

  'special offer': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Promotional tray base */}
      <rect x="40" y="146" width="224" height="14" rx="6" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.3" />
      {/* 2 regular cartons on left */}
      {[56, 98].map((bx, i) => (
        <g key={i}>
          <rect x={bx} y="76" width="34" height="70" rx="4" fill="#f97316" stroke="#1e2f47" strokeWidth="2.3" />
          <polygon points={`${bx},76 ${bx + 17},60 ${bx + 34},76`} fill="#fed7aa" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx={bx + 17} cy="112" r="9" fill="#fde047" stroke="#1e2f47" strokeWidth="1.6" />
        </g>
      ))}
      {/* Bold '+' symbol */}
      <circle cx="158" cy="110" r="15" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <text x="158" y="117" textAnchor="middle" fill="#1e2f47" fontSize="22" fontWeight="800">+</text>
      {/* 3rd bonus gift-wrapped carton bouncing gently */}
      <g className="vv-box vv-anim-bounce">
        <rect x="192" y="76" width="38" height="70" rx="4" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="192,76 211,60 230,76" fill="#bbf7d0" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Red gift ribbon & bow */}
        <rect x="207" y="60" width="8" height="86" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="192" y="106" width="38" height="8" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
        <path d="M 211 60 C 194 42 188 58 211 60 C 234 58 228 42 211 60 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <StarFourPoint cx={246} cy={56} r={10} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'till': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Open compartmentalized cash till drawer seen from 3/4 overhead */}
      <rect x="56" y="30" width="192" height="132" rx="10" fill="#334155" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="66" y="40" width="172" height="112" rx="6" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      {/* Top 4 banknote compartments with green bills & metal spring clips */}
      {[74, 116, 158, 200].map((tx, i) => (
        <g key={i}>
          <rect x={tx} y="46" width="34" height="54" rx="3" fill="#475569" stroke="#0f172a" strokeWidth="1.6" />
          <rect x={tx + 3} y="50" width="28" height="44" rx="2" fill={i < 3 ? '#4ade80' : '#93c5fd'} stroke="#1e2f47" strokeWidth="1.6" />
          <text x={tx + 17} y="77" textAnchor="middle" fill="#14532d" fontSize="13" fontWeight="800">$</text>
          {/* Silver spring bill clip */}
          <rect x={tx + 12} y="46" width="10" height="18" rx="2" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.5" />
        </g>
      ))}
      {/* Bottom 4 coin compartments with stacked gold & silver coins */}
      {[74, 116, 158, 200].map((cx, i) => (
        <g key={i}>
          <rect x={cx} y="108" width="34" height="38" rx="6" fill="#475569" stroke="#0f172a" strokeWidth="1.6" />
          <circle cx={cx + 13} cy="126" r="7" fill={i % 2 === 0 ? '#fbbf24' : '#e2e8f0'} stroke="#1e2f47" strokeWidth="1.6" />
          <circle cx={cx + 22} cy="130" r="7" fill={i % 2 === 0 ? '#f59e0b' : '#cbd5e1'} stroke="#1e2f47" strokeWidth="1.6" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'coupon': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} />
      {/* Notched discount ticket with dashed cut-out border */}
      <path
        d="M 52 54 L 228 54 L 228 84 A 14 14 0 0 0 228 112 L 228 142 L 52 142 L 52 112 A 14 14 0 0 0 52 84 Z"
        fill="#fde047"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="66" y="64" width="148" height="68" rx="6" fill="#fef9c3" stroke="#d97706" strokeWidth="2.2" strokeDasharray="6 4" />
      <text x="140" y="108" textAnchor="middle" fill="#1e2f47" fontSize="28" fontWeight="800">-$5</text>
      {/* Animated scissors snipping along the coupon corner */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '226px 56px' }}>
        <line x1="196" y1="46" x2="246" y2="62" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="196" y1="66" x2="246" y2="50" stroke="#cbd5e1" strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="222" cy="56" r="3" fill="#1e2f47" />
        <circle cx="252" cy="46" r="9" fill="none" stroke="#ef4444" strokeWidth="3.4" />
        <circle cx="252" cy="66" r="9" fill="none" stroke="#ef4444" strokeWidth="3.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'out of stock': () => (
    <VocabSvgCanvas bg="#fff1f2">
      {/* Shelf plank */}
      <rect x="34" y="138" width="236" height="12" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Faded leftover boxes on far edges */}
      <rect x="44" y="92" width="28" height="46" rx="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" opacity="0.6" />
      <rect x="232" y="96" width="24" height="42" rx="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" opacity="0.6" />
      {/* Dashed ghost outlines where missing products used to stand */}
      <rect x="98" y="76" width="32" height="62" rx="5" fill="none" stroke="#f87171" strokeWidth="2.2" strokeDasharray="5 4" />
      <rect x="174" y="76" width="32" height="62" rx="5" fill="none" stroke="#f87171" strokeWidth="2.2" strokeDasharray="5 4" />
      {/* Prominent red empty-stock prohibition circle + '0' count badge */}
      <circle cx="152" cy="84" r="24" fill="#fee2e2" stroke="#ef4444" strokeWidth="3.5" />
      <line x1="136" y1="68" x2="168" y2="100" stroke="#ef4444" strokeWidth="3.8" strokeLinecap="round" />
      <rect x="132" y="144" width="40" height="22" rx="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <text x="152" y="159" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">0</text>
    </VocabSvgCanvas>
  ),

  'upmarket': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <linearGradient id={`${uid}-luxe`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Museum-style golden spotlight cone */}
      <polygon points="134,12 170,12 220,172 84,172" fill={`url(#${uid}-luxe)`} />
      {/* Golden crown crest above display */}
      <polygon points="136,44 132,28 144,36 152,24 160,36 172,28 168,44" fill="#fbbf24" stroke="#fef3c7" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Structured luxury leather handbag with gold clasp */}
      <path d="M 138 72 C 138 52 166 52 166 72" fill="none" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="124,72 180,72 186,112 118,112" fill="#be123c" stroke="#fbbf24" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="124,72 180,72 152,92" fill="#e11d48" stroke="#fbbf24" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="152" cy="92" r="4.5" fill="#fbbf24" />
      {/* Fluted white marble display pedestal */}
      <rect x="114" y="112" width="76" height="10" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="124" y="122" width="56" height="46" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <line x1="138" y1="126" x2="138" y2="164" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="152" y1="126" x2="152" y2="164" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="166" y1="126" x2="166" y2="164" stroke="#cbd5e1" strokeWidth="2" />
      {/* Brass stanchions & crimson velvet rope */}
      <line x1="74" y1="126" x2="74" y2="170" stroke="#fbbf24" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="74" cy="124" r="4.5" fill="#fbbf24" />
      <line x1="230" y1="126" x2="230" y2="170" stroke="#fbbf24" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="230" cy="124" r="4.5" fill="#fbbf24" />
      <path d="M 74 134 Q 152 158 230 134" fill="none" stroke="#e11d48" strokeWidth="4.2" strokeLinecap="round" />
      <StarFourPoint cx={96} cy={68} r={8} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={210} cy={74} r={9} fill="#fde047" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
