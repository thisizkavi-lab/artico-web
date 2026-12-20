import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

function SoapBubble({ cx, cy, r = 7, className = '' }) {
  return (
    <g className={className || undefined}>
      <circle cx={cx} cy={cy} r={r} fill="#e0f2fe" fillOpacity="0.82" stroke="#38bdf8" strokeWidth="1.6" />
      <path
        d={`M ${cx - r * 0.48} ${cy - r * 0.22} A ${r * 0.55} ${r * 0.55} 0 0 1 ${cx - r * 0.1} ${cy - r * 0.56}`}
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </g>
  )
}

function WaterDrop({ cx, cy, scale = 1, fill = '#38bdf8', className = '' }) {
  const r = 5 * scale
  const h = 11 * scale
  return (
    <path
      d={`M ${cx} ${cy - h * 0.6} C ${cx + r * 0.9} ${cy - h * 0.05} ${cx + r} ${cy + r * 0.35} ${cx} ${cy + r} C ${cx - r} ${cy + r * 0.35} ${cx - r * 0.9} ${cy - h * 0.05} ${cx} ${cy - h * 0.6} Z`}
      fill={fill}
      stroke="#0284c7"
      strokeWidth="1.5"
      strokeLinejoin="round"
      className={className || undefined}
    />
  )
}

function RecycleEmblem({ cx, cy, r = 22, color = '#16a34a', strokeWidth = 4.2 }) {
  return (
    <g>
      {[0, 120, 240].map((deg) => (
        <g key={deg} transform={`rotate(${deg} ${cx} ${cy})`}>
          <path
            d={`M ${cx - r * 0.42} ${cy - r * 0.72} L ${cx + r * 0.28} ${cy - r * 0.72} Q ${cx + r * 0.56} ${cy - r * 0.72} ${cx + r * 0.7} ${cy - r * 0.46} L ${cx + r * 0.82} ${cy - r * 0.24}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={`M ${cx + r * 0.52} ${cy - r * 0.28} L ${cx + r * 0.86} ${cy - r * 0.16} L ${cx + r * 0.94} ${cy - r * 0.52}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth * 0.82}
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
     GROUP 0: Cleaning and tidying tasks (17 terms)
     ======================================================================== */

  chores: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Clipboard for daily chores */}
      <rect x="52" y="28" width="118" height="140" rx="12" fill="#d97706" {...ST} />
      <rect x="60" y="38" width="102" height="122" rx="7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
      <rect x="88" y="20" width="46" height="16" rx="6" fill="#64748b" {...ST} />
      <circle cx="111" cy="24" r="3" fill="#f4f8fd" />

      {/* Row 1: checked broom chore */}
      <rect x="70" y="50" width="18" height="18" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <path d="M 74 59 L 78 63 L 85 54" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="98" y1="64" x2="112" y2="50" stroke="#b47b4c" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="109,53 117,48 121,55 113,59" fill="#fbbf24" stroke="#b45309" strokeWidth="1.5" />
      <line x1="126" y1="59" x2="150" y2="59" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

      {/* Row 2: checked plate chore */}
      <rect x="70" y="82" width="18" height="18" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <path d="M 74 91 L 78 95 L 85 86" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="109" cy="91" r="8" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
      <circle cx="109" cy="91" r="4" fill="none" stroke="#60a5fa" strokeWidth="1.2" />
      <line x1="126" y1="91" x2="150" y2="91" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

      {/* Row 3: active laundry chore being checked */}
      <rect x="70" y="114" width="18" height="18" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
      <path d="M 101 117 L 106 114 L 112 114 L 117 117 L 115 122 L 113 121 L 113 130 L 105 130 L 105 121 L 103 122 Z" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="126" y1="123" x2="148" y2="123" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <g className="vv-box vv-anim-bounce">
        <path d="M 75 123 L 79 127 L 89 115" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Supporting cleaning bucket & spray bottle on the right */}
      <path d="M 192 108 L 246 108 L 238 164 L 200 164 Z" fill="#3b82f6" {...ST} />
      <rect x="188" y="102" width="62" height="8" rx="4" fill="#60a5fa" {...ST} />
      <path d="M 194 106 A 25 22 0 0 1 244 106" fill="none" stroke="#64748b" strokeWidth="2.4" />
      {/* Sponge & spray peeking from bucket */}
      <rect x="200" y="88" width="22" height="14" rx="4" transform="rotate(-12 211 95)" fill="#fde047" {...ST_THIN} />
      <path d="M 225 78 L 237 78 L 241 102 L 221 102 Z" fill="#14b8a6" {...ST_THIN} />
      <path d="M 226 70 L 238 70 L 238 78 L 226 78 Z" fill="#ffffff" {...ST_THIN} />
      <path d="M 222 72 L 243 72 L 245 77" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <SoapBubble cx={202} cy={72} r={6} className="vv-box vv-anim-float" />
      <SoapBubble cx={248} cy={62} r={4.5} className="vv-box vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'household chores': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={173} rx={108} ry={8} />
      {/* Cutaway house silhouette showing 4 rooms of household chores */}
      <polygon points="152,16 44,72 260,72" fill="#ef4444" {...ST} />
      <polygon points="152,25 62,72 242,72" fill="#fca5a5" opacity="0.35" />
      <rect x="206" y="28" width="18" height="26" rx="2" fill="#b91c1c" {...ST} />
      <rect x="58" y="72" width="188" height="98" rx="6" fill="#ffffff" {...ST} />

      {/* Room dividers */}
      <line x1="152" y1="72" x2="152" y2="170" stroke="#1e2f47" strokeWidth="2.6" />
      <line x1="58" y1="121" x2="246" y2="121" stroke="#1e2f47" strokeWidth="2.6" />

      {/* Room 1 (top-left): Laundry machine spinning */}
      <rect x="60" y="74" width="90" height="45" fill="#f0f9ff" />
      <rect x="86" y="80" width="36" height="36" rx="5" fill="#ffffff" {...ST_THIN} />
      <circle cx="104" cy="99" r="11" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.7" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '104px 99px' }}>
        <path d="M 97 99 Q 104 92 111 99 Q 104 106 97 99 Z" fill="#fb7185" />
      </g>

      {/* Room 2 (top-right): Making the bed */}
      <rect x="154" y="74" width="90" height="45" fill="#fefce8" />
      <rect x="168" y="96" width="62" height="18" rx="3" fill="#60a5fa" {...ST_THIN} />
      <rect x="168" y="86" width="8" height="30" rx="2" fill="#b47b4c" {...ST_THIN} />
      <rect x="178" y="90" width="16" height="8" rx="3" fill="#ffffff" {...ST_THIN} />
      <StarFourPoint cx={220} cy={84} r={5} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Room 3 (bottom-left): Washing dishes at sink */}
      <rect x="60" y="123" width="90" height="45" fill="#f0fdfa" />
      <rect x="76" y="144" width="56" height="22" rx="3" fill="#cbd5e1" {...ST_THIN} />
      <path d="M 98 144 L 98 133 A 6 6 0 0 1 110 133 L 110 137" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="92" cy="142" r="5" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.4" />
      <circle cx="103" cy="140" r="6" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.4" />
      <circle cx="115" cy="142" r="5" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.4" />
      <SoapBubble cx={120} cy={131} r={3.8} className="vv-box vv-anim-float" />

      {/* Room 4 (bottom-right): Sweeping floor */}
      <rect x="154" y="123" width="90" height="45" fill="#fff7ed" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '198px 128px' }}>
        <line x1="198" y1="128" x2="192" y2="154" stroke="#b47b4c" strokeWidth="2.6" strokeLinecap="round" />
        <polygon points="184,153 200,155 203,164 180,163" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <circle cx="216" cy="162" r="2" fill="#94a3b8" />
      <circle cx="222" cy="160" r="1.8" fill="#94a3b8" />
    </VocabSvgCanvas>
  ),

  cleaning: () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={166} rx={94} ry={9} />
      {/* Gleaming clean surface banner */}
      <rect x="44" y="122" width="216" height="38" rx="10" fill="#ffffff" {...ST} />
      <polygon points="90,122 124,122 102,160 68,160" fill="#bae6fd" opacity="0.55" />
      <polygon points="134,122 150,122 128,160 112,160" fill="#bae6fd" opacity="0.35" />

      {/* Spray bottle misting left-to-right */}
      <g transform="translate(56, 38)">
        <path d="M 16 36 L 42 36 L 50 84 L 8 84 Z" fill="#0d9488" {...ST} />
        <rect x="21" y="24" width="16" height="12" rx="3" fill="#ffffff" {...ST} />
        <path d="M 15 14 L 44 14 L 48 22 L 20 24 Z" fill="#f59e0b" {...ST} />
        <path d="M 38 22 L 45 31" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="29" cy="60" r="9" fill="#ccfbf1" />
      </g>

      {/* Animated mist spray */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="112" y1="54" x2="132" y2="48" stroke="#06b6d4" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 5" />
        <line x1="114" y1="58" x2="138" y2="58" stroke="#06b6d4" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 5" />
        <line x1="112" y1="62" x2="132" y2="68" stroke="#06b6d4" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 5" />
      </g>

      {/* Active sponge & foam bubbles scrubbing center-right */}
      <g className="vv-box vv-anim-wave">
        <rect x="158" y="98" width="54" height="24" rx="6" fill="#fde047" {...ST} />
        <rect x="158" y="98" width="54" height="8" rx="4" fill="#22c55e" {...ST} />
        <circle cx="172" cy="113" r="2.2" fill="#eab308" />
        <circle cx="186" cy="115" r="2.6" fill="#eab308" />
        <circle cx="199" cy="112" r="2" fill="#eab308" />
      </g>

      {/* Fluffy soap cloud + sparkles */}
      <circle cx="152" cy="122" r="10" fill="#ffffff" {...ST_THIN} />
      <circle cx="166" cy="120" r="12" fill="#e0f2fe" {...ST_THIN} />
      <circle cx="216" cy="121" r="10" fill="#ffffff" {...ST_THIN} />
      <SoapBubble cx={170} cy={68} r={9} className="vv-box vv-anim-float" />
      <SoapBubble cx={196} cy={52} r={6.5} className="vv-box vv-anim-float-delay" />
      <SoapBubble cx={226} cy={74} r={8} className="vv-box vv-anim-float" />
      <StarFourPoint cx={242} cy={44} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={146} cy={38} r={6.5} fill="#38bdf8" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={238} cy={138} r={7} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'clean the bathroom': (uid) => (
    <VocabSvgCanvas bg="#f0fdfa">
      <defs>
        <pattern id={`${uid}-tile`} width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill="#e6fffa" />
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#99f6e4" strokeWidth="1.3" />
        </pattern>
      </defs>
      {/* Tiled bathroom wall */}
      <rect x="24" y="18" width="256" height="128" rx="10" fill={`url(#${uid}-tile)`} stroke="#5eead4" strokeWidth="2" />
      <rect x="24" y="140" width="256" height="34" rx="6" fill="#ccfbf1" stroke="#14b8a6" strokeWidth="2" />

      {/* Bathroom mirror */}
      <rect x="52" y="28" width="66" height="54" rx="22" fill="#bae6fd" {...ST} />
      <line x1="66" y1="42" x2="82" y2="58" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <line x1="76" y1="38" x2="86" y2="48" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

      {/* Pedestal sink */}
      <rect x="72" y="114" width="26" height="46" rx="4" fill="#ffffff" {...ST} />
      <path d="M 48 94 L 122 94 C 122 114 106 118 85 118 C 64 118 48 114 48 94 Z" fill="#ffffff" {...ST} />
      <path d="M 80 94 L 80 83 A 6 6 0 0 1 92 83 L 92 88" fill="none" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />

      {/* Bathtub on the right */}
      <path d="M 142 108 L 264 108 L 256 156 C 254 162 248 164 240 164 L 166 164 C 158 164 152 162 150 156 Z" fill="#ffffff" {...ST} />
      <rect x="138" y="102" width="130" height="9" rx="4.5" fill="#f8fafc" {...ST} />
      {/* Shower head above tub */}
      <path d="M 248 34 L 248 52 L 232 58" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="228" cy="60" rx="10" ry="4" transform="rotate(-20 228 60)" fill="#94a3b8" {...ST_THIN} />

      {/* Foam suds along tub rim & sink */}
      <circle cx="164" cy="101" r="8" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.6" />
      <circle cx="178" cy="99" r="10" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.6" />
      <circle cx="194" cy="101" r="8" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.6" />
      <circle cx="64" cy="92" r="7" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />

      {/* Yellow gloved hand scrubbing bathtub with brush */}
      <g className="vv-box vv-anim-wave">
        <rect x="184" y="86" width="34" height="10" rx="4" fill="#0d9488" {...ST_THIN} />
        <rect x="186" y="96" width="30" height="6" rx="2" fill="#fde047" {...ST_THIN} />
        <path d="M 196 74 C 206 72 216 78 218 88 L 194 88 Z" fill="#facc15" {...ST_THIN} />
      </g>

      <StarFourPoint cx={106} cy={42} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={236} cy={132} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <SoapBubble cx={154} cy={74} r={6} className="vv-box vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'clean the windows': (uid) => (
    <VocabSvgCanvas bg="#eff6ff">
      <defs>
        <clipPath id={`${uid}-pane`}>
          <rect x="64" y="28" width="176" height="124" rx="6" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={172} rx={102} ry={7} />
      {/* Window outer frame & sill */}
      <rect x="54" y="20" width="196" height="138" rx="10" fill="#ffffff" {...ST} />
      <g clipPath={`url(#${uid}-pane)`}>
        {/* Sky glass background */}
        <rect x="64" y="28" width="176" height="124" fill="#bae6fd" />
        {/* Left side slightly soapy/smudged, right side crystal clear */}
        <rect x="64" y="28" width="88" height="124" fill="#dbeafe" opacity="0.65" />
        <polygon points="164,28 196,28 158,152 126,152" fill="#ffffff" opacity="0.55" />
        <polygon points="206,28 220,28 182,152 168,152" fill="#ffffff" opacity="0.4" />
        {/* Smudge spots on uncleaned left pane */}
        <circle cx="88" cy="64" r="9" fill="#94a3b8" opacity="0.32" />
        <circle cx="104" cy="112" r="12" fill="#94a3b8" opacity="0.28" />
      </g>
      <rect x="64" y="28" width="176" height="124" rx="6" fill="none" {...ST} />
      <line x1="152" y1="28" x2="152" y2="152" stroke="#1e2f47" strokeWidth="3" />
      <line x1="64" y1="90" x2="240" y2="90" stroke="#1e2f47" strokeWidth="3" />
      <rect x="44" y="154" width="216" height="12" rx="5" fill="#e2e8f0" {...ST} />

      {/* Squeegee gliding down the window pane */}
      <g className="vv-box vv-anim-slide-down">
        {/* Foam ridge ahead of blade */}
        <path d="M 164 82 Q 196 86 228 82" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
        {/* Rubber blade & T-bar */}
        <rect x="162" y="72" width="68" height="8" rx="3" fill="#ef4444" {...ST} />
        <rect x="160" y="78" width="72" height="4" rx="2" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.4" />
        {/* Squeegee handle */}
        <path d="M 192 80 L 192 122 L 200 122 L 200 80 Z" fill="#1e2f47" />
        <rect x="190" y="102" width="12" height="24" rx="5" fill="#fbbf24" {...ST_THIN} />
      </g>

      <StarFourPoint cx={216} cy={46} r={8.5} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={174} cy={52} r={6} fill="#fef08a" className="vv-anim-twinkle-2" />
      <SoapBubble cx={96} cy={82} r={6} className="vv-box vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'clean up': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Floor line */}
      <rect x="0" y="138" width="304" height="54" fill="#fde68a" opacity="0.45" />
      <line x1="20" y1="138" x2="284" y2="138" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
      <GroundShadow cx={214} cy={162} rx={58} ry={8} />

      {/*Scattered toys on the left being gathered */}
      <rect x="42" y="128" width="18" height="18" rx="3" transform="rotate(-14 51 137)" fill="#f87171" {...ST_THIN} />
      <circle cx="76" cy="144" r="9" fill="#60a5fa" {...ST_THIN} />

      {/* Animated block & ball arcing neatly into the storage bin */}
      <g className="vv-box vv-anim-bounce">
        <rect x="108" y="68" width="22" height="22" rx="4" transform="rotate(18 119 79)" fill="#fbbf24" {...ST} />
        <polygon points="154,54 166,74 142,74" fill="#34d399" {...ST} />
      </g>
      <path
        d="M 68 116 Q 124 38 192 84"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      <DirectionArrow x1={174} y1={70} x2={196} y2={88} color="#285bcc" width={3.2} head={9} />

      {/* Open storage toy/tidy box on the right */}
      <polygon points="164,102 264,102 254,158 174,158" fill="#3b82f6" {...ST} />
      <rect x="158" y="96" width="112" height="10" rx="5" fill="#60a5fa" {...ST} />
      <rect x="200" y="122" width="28" height="10" rx="5" fill="#dbeafe" {...ST_THIN} />
      {/* Neatly placed items inside box */}
      <circle cx="192" cy="92" r="10" fill="#fb7185" {...ST_THIN} />
      <rect x="210" y="80" width="20" height="18" rx="3" fill="#a78bfa" {...ST_THIN} />
      <rect x="234" y="84" width="18" height="14" rx="3" fill="#fde047" {...ST_THIN} />

      <StarFourPoint cx={268} cy={74} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={182} cy={62} r={5.5} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  dust: () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Diagonal warm sunbeam revealing floating dust motes */}
      <polygon points="44,0 138,0 264,192 132,192" fill="#fef08a" opacity="0.38" />

      {/* Wooden shelf */}
      <rect x="34" y="126" width="236" height="16" rx="5" fill="#b47b4c" {...ST} />
      <path d="M 56 142 L 56 164 L 68 164 L 68 142" fill="#85532c" {...ST_THIN} />
      <path d="M 236 142 L 236 164 L 248 164 L 248 142" fill="#85532c" {...ST_THIN} />

      {/* Decorative ceramic vase on left */}
      <path d="M 74 78 L 94 78 L 90 90 C 102 98 102 118 92 126 L 76 126 C 66 118 66 98 78 90 Z" fill="#60a5fa" {...ST} />

      {/* Thick fuzzy grey dust layer & dust bunnies highlighted on the shelf */}
      <path
        d="M 112 126 Q 120 116 130 122 Q 140 114 152 121 Q 164 115 176 122 Q 188 114 200 121 Q 214 116 226 126 Z"
        fill="#94a3b8"
        stroke="#64748b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Fuzzy dust bunny puffs */}
      <g className="vv-box vv-anim-float">
        <circle cx="146" cy="96" r="6" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 2" />
        <circle cx="152" cy="94" r="5" fill="#94a3b8" opacity="0.7" />
        <circle cx="118" cy="64" r="3.5" fill="#94a3b8" />
        <circle cx="176" cy="72" r="4" fill="#94a3b8" />
        <circle cx="136" cy="48" r="2.8" fill="#64748b" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="196" cy="88" r="6.5" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 2" />
        <circle cx="164" cy="52" r="3.2" fill="#94a3b8" />
        <circle cx="208" cy="62" r="2.6" fill="#64748b" />
        <circle cx="104" cy="42" r="3" fill="#94a3b8" />
        <circle cx="222" cy="102" r="3.5" fill="#94a3b8" />
      </g>

      {/* Focal indicator arrow pointing to the dust layer */}
      <DirectionArrow x1={236} y1={72} x2={208} y2={110} color="#ef4444" width={3} head={8} />
    </VocabSvgCanvas>
  ),

  'mop the floor': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Perspective tiled floor */}
      <polygon points="18,112 286,112 304,184 0,184" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <line x1="6" y1="134" x2="298" y2="134" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="0" y1="158" x2="304" y2="158" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="82" y1="112" x2="52" y2="184" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="152" y1="112" x2="152" y2="184" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="222" y1="112" x2="252" y2="184" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Glossy wet clean puddle across the floor */}
      <ellipse cx="144" cy="148" rx="76" ry="18" fill="#7dd3fc" opacity="0.65" />
      <ellipse cx="136" cy="146" rx="52" ry="10" fill="#bae6fd" opacity="0.85" />

      {/* Blue mop bucket on right */}
      <GroundShadow cx={238} cy={156} rx={32} ry={6} />
      <path d="M 212 104 L 264 104 L 256 154 L 220 154 Z" fill="#2563eb" {...ST} />
      <ellipse cx="238" cy="104" rx="26" ry="6" fill="#93c5fd" {...ST} />
      <path d="M 214 104 A 24 20 0 0 1 262 104" fill="none" stroke="#475569" strokeWidth="2.2" />

      {/* Animated swinging mop wiping the floor */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '108px 24px' }}>
        <line x1="108" y1="20" x2="136" y2="134" stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />
        <rect x="122" y="128" width="30" height="9" rx="4" transform="rotate(-12 137 132)" fill="#ef4444" {...ST} />
        <path
          d="M 106 148 Q 118 134 134 134 Q 154 134 168 146 Q 156 154 146 150 Q 136 156 124 150 Q 114 155 106 148 Z"
          fill="#f8fafc"
          {...ST}
        />
        <line x1="122" y1="138" x2="116" y2="148" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="134" y1="137" x2="132" y2="150" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="146" y1="137" x2="150" y2="148" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      <StarFourPoint cx={82} cy={142} r={7.5} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={182} cy={138} r={6} fill="#fde047" className="vv-anim-twinkle-2" />
      <SoapBubble cx={228} cy={88} r={5.5} className="vv-box vv-anim-float" />
    </VocabSvgCanvas>
  ),

  polish: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={166} rx={114} ry={8} />
      {/* Rich mahogany wooden tabletop in perspective */}
      <polygon points="44,86 260,86 284,154 20,154" fill="#9a3412" {...ST} />
      <polygon points="20,154 284,154 284,164 20,164" fill="#7c2d12" {...ST} />
      {/* Mirror-gloss polished shine band on the wood */}
      <polygon points="92,86 146,86 112,154 58,154" fill="#fed7aa" opacity="0.52" />
      <polygon points="158,86 178,86 144,154 124,154" fill="#ffedd5" opacity="0.38" />

      {/* Open tin of golden wax polish on left */}
      <ellipse cx="72" cy="116" rx="22" ry="9" fill="#d97706" {...ST} />
      <path d="M 50 116 L 50 126 C 50 132 94 132 94 126 L 94 116" fill="#f59e0b" {...ST} />
      <ellipse cx="72" cy="116" rx="17" ry="6" fill="#fef08a" stroke="#b45309" strokeWidth="1.4" />

      {/* Soft buffing cloth rubbing circular shine */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 146 112 C 154 96 198 96 210 112 C 218 122 204 134 180 132 C 154 134 140 122 146 112 Z"
          fill="#fef08a"
          {...ST}
        />
        <path d="M 160 112 Q 178 106 196 114" stroke="#eab308" strokeWidth="2" strokeLinecap="round" />
        {/* Circular buffing motion arc */}
        <path
          d="M 134 120 A 48 16 0 1 1 220 122"
          fill="none"
          stroke="#fde68a"
          strokeWidth="2.4"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
      </g>

      <StarFourPoint cx={112} cy={104} r={10} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={136} cy={130} r={7} fill="#fef08a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={238} cy={106} r={8} fill="#ffffff" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'scrub the floor': (uid) => (
    <VocabSvgCanvas bg="#f0fdfa">
      <defs>
        <clipPath id={`${uid}-frame`}>
          <rect x="0" y="0" width="304" height="192" />
        </clipPath>
      </defs>
      {/* Stone/tile floor */}
      <polygon points="16,96 288,96 304,186 0,186" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      <line x1="0" y1="138" x2="304" y2="138" stroke="#94a3b8" strokeWidth="1.8" />
      <line x1="98" y1="96" x2="72" y2="186" stroke="#94a3b8" strokeWidth="1.8" />
      <line x1="206" y1="96" x2="232" y2="186" stroke="#94a3b8" strokeWidth="1.8" />

      {/* Stubborn dark dirt patch being scrubbed clean */}
      <ellipse cx="92" cy="152" rx="26" ry="9" fill="#78350f" opacity="0.48" />
      <circle cx="72" cy="148" r="6" fill="#78350f" opacity="0.4" />

      {/* Vigorous soap suds pool */}
      <ellipse cx="164" cy="146" rx="64" ry="22" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="118" cy="142" r="11" fill="#ffffff" stroke="#7dd3fc" strokeWidth="1.6" />
      <circle cx="136" cy="134" r="13" fill="#f0f9ff" stroke="#7dd3fc" strokeWidth="1.6" />
      <circle cx="198" cy="136" r="12" fill="#ffffff" stroke="#7dd3fc" strokeWidth="1.6" />
      <circle cx="216" cy="146" r="10" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.6" />

      {/* Stiff scrub brush + gloved hand scrubbing back and forth */}
      <g clipPath={`url(#${uid}-frame)`}>
        <g className="vv-box vv-anim-wave">
          {/* Bristles */}
          <rect x="132" y="126" width="66" height="14" rx="3" fill="#0d9488" {...ST} />
          {[140, 148, 156, 164, 172, 180, 188].map((bx) => (
            <line key={bx} x1={bx} y1="128" x2={bx} y2="139" stroke="#99f6e4" strokeWidth="1.8" />
          ))}
          {/* Wooden brush block */}
          <path d="M 128 114 C 132 106 198 106 202 114 L 200 126 L 130 126 Z" fill="#d97706" {...ST} />
          {/* Connected blue sleeve + yellow rubber glove cleanly gripping brush from top-right */}
          <path d="M 210 66 L 296 -8 L 316 14 L 228 86 Z" fill="#3b82f6" {...ST} />
          <path d="M 180 90 L 214 60 L 234 80 L 198 108 Z" fill="#facc15" {...ST} />
          <path d="M 206 66 L 226 86" stroke="#ca8a04" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 142 110 C 142 94 156 86 178 88 L 198 96 C 202 102 198 110 190 110 Z" fill="#fde047" {...ST} />
          <path d="M 154 96 L 154 109 M 166 95 L 166 109 M 178 96 L 178 109" stroke="#ca8a04" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </g>

      {/* Vigorous water splash droplets */}
      <WaterDrop cx={104} cy={112} scale={0.9} className="vv-box vv-anim-bounce" />
      <WaterDrop cx={226} cy={114} scale={0.85} className="vv-box vv-anim-float" />
      <SoapBubble cx={126} cy={96} r={6} className="vv-box vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  sweep: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={158} cy={162} rx={94} ry={9} />
      {/* Dynamic sweeping motion swoosh arcs */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 72 138 Q 114 152 162 146" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <path d="M 84 150 Q 124 162 172 156" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Pile of crumbs & autumn leaf being swept right */}
      <ellipse cx="208" cy="154" rx="28" ry="8" fill="#a16207" opacity="0.35" />
      <circle cx="196" cy="150" r="3.5" fill="#78350f" />
      <circle cx="208" cy="147" r="4" fill="#92400e" />
      <circle cx="218" cy="152" r="3" fill="#78350f" />
      <circle cx="186" cy="154" r="2.5" fill="#b45309" />
      <ellipse cx="222" cy="144" rx="8" ry="4" transform="rotate(-24 222 144)" fill="#ea580c" stroke="#9a3412" strokeWidth="1.5" />

      {/* Swinging broom hero */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '116px 18px' }}>
        <line x1="116" y1="18" x2="144" y2="108" stroke="#b47b4c" strokeWidth="6" strokeLinecap="round" />
        <path d="M 132 104 L 154 100 L 160 112 L 132 116 Z" fill="#ef4444" {...ST} />
        <path
          d="M 130 115 L 160 110 L 184 148 Q 156 156 122 152 Z"
          fill="#fbbf24"
          {...ST}
        />
        <line x1="133" y1="124" x2="167" y2="119" stroke="#dc2626" strokeWidth="2.2" />
        <line x1="140" y1="126" x2="134" y2="150" stroke="#b45309" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="150" y1="124" x2="152" y2="150" stroke="#b45309" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="160" y1="122" x2="168" y2="148" stroke="#b45309" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'sweep the floor': () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Baseboard & wide hardwood plank floor */}
      <rect x="0" y="96" width="304" height="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.8" />
      <rect x="0" y="108" width="304" height="84" fill="#fed7aa" />
      <line x1="0" y1="128" x2="304" y2="128" stroke="#c2410c" strokeWidth="1.6" opacity="0.45" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#c2410c" strokeWidth="1.6" opacity="0.45" />
      <line x1="0" y1="172" x2="304" y2="172" stroke="#c2410c" strokeWidth="1.6" opacity="0.45" />
      <line x1="88" y1="108" x2="64" y2="192" stroke="#c2410c" strokeWidth="1.5" opacity="0.35" />
      <line x1="196" y1="108" x2="218" y2="192" stroke="#c2410c" strokeWidth="1.5" opacity="0.35" />

      {/* Clean sparkling left floorboards */}
      <StarFourPoint cx={56} cy={138} r={7} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={84} cy={160} r={5.5} fill="#fef08a" className="vv-anim-twinkle-2" />

      {/* Waiting blue dustpan flush on the floor at right */}
      <polygon points="212,158 256,144 268,166 220,170" fill="#3b82f6" {...ST} />
      <line x1="212" y1="158" x2="220" y2="170" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 256 150 L 280 138" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />

      {/* Dust specks moving across floor toward dustpan */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="182" cy="158" r="3" fill="#64748b" />
        <circle cx="192" cy="162" r="3.5" fill="#475569" />
        <circle cx="198" cy="155" r="2.5" fill="#64748b" />
      </g>

      {/* Broom sweeping across the floorboards */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '132px 16px' }}>
        <line x1="132" y1="16" x2="146" y2="118" stroke="#85532c" strokeWidth="5.2" strokeLinecap="round" />
        <rect x="134" y="116" width="24" height="9" rx="3" fill="#0d9488" {...ST} />
        <polygon points="128,125 164,125 174,158 118,158" fill="#fde047" {...ST} />
        <line x1="136" y1="128" x2="130" y2="156" stroke="#ca8a04" strokeWidth="1.6" />
        <line x1="146" y1="128" x2="146" y2="156" stroke="#ca8a04" strokeWidth="1.6" />
        <line x1="156" y1="128" x2="162" y2="156" stroke="#ca8a04" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  tidy: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Symmetrical, ultra-organized shelving unit */}
      <rect x="46" y="26" width="212" height="140" rx="10" fill="#ffffff" {...ST} />
      <rect x="54" y="34" width="196" height="56" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
      <rect x="54" y="100" width="196" height="58" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
      <rect x="46" y="88" width="212" height="12" fill="#e2e8f0" {...ST} />

      {/* Top shelf left: books neatly ordered by height & color */}
      <rect x="64" y="44" width="14" height="44" rx="2" fill="#2563eb" {...ST_THIN} />
      <rect x="80" y="48" width="14" height="40" rx="2" fill="#3b82f6" {...ST_THIN} />
      <rect x="96" y="52" width="14" height="36" rx="2" fill="#0d9488" {...ST_THIN} />
      <rect x="112" y="56" width="14" height="32" rx="2" fill="#16a34a" {...ST_THIN} />

      {/* Top shelf right: neatly folded towel stack + small plant */}
      <rect x="144" y="76" width="46" height="12" rx="4" fill="#fca5a5" {...ST_THIN} />
      <rect x="144" y="64" width="46" height="12" rx="4" fill="#fde047" {...ST_THIN} />
      <rect x="144" y="52" width="46" height="12" rx="4" fill="#93c5fd" {...ST_THIN} />
      <polygon points="212,68 234,68 230,88 216,88" fill="#ea580c" {...ST_THIN} />
      <circle cx="223" cy="58" r="10" fill="#22c55e" {...ST_THIN} />

      {/* Bottom shelf: three identical aligned storage bins */}
      {[64, 127, 190].map((bx, idx) => (
        <g key={bx}>
          <rect
            x={bx}
            y="112"
            width="50"
            height="44"
            rx="6"
            fill={idx === 1 ? '#dbeafe' : '#dcfce7'}
            {...ST_THIN}
          />
          <rect x={bx + 15} y="124" width="20" height="7" rx="3.5" fill="#ffffff" {...ST_THIN} />
        </g>
      ))}

      <StarFourPoint cx={34} cy={48} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={272} cy={56} r={7} fill="#16a34a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={270} cy={128} r={6} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  vacuum: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="136" width="304" height="56" fill="#e2e8f0" />
      <line x1="0" y1="136" x2="304" y2="136" stroke="#94a3b8" strokeWidth="2" />
      <GroundShadow cx={128} cy={156} rx={78} ry={8} />

      {/* Vacuum cleaner nozzle + angled wand actively sucking up crumbs */}
      <line x1="48" y1="24" x2="112" y2="128" stroke="#64748b" strokeWidth="8" strokeLinecap="round" />
      <line x1="48" y1="24" x2="112" y2="128" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <path d="M 80 128 L 166 128 C 174 128 178 136 178 146 L 74 146 C 74 136 76 128 80 128 Z" fill="#2563eb" {...ST} />
      <rect x="72" y="144" width="108" height="8" rx="4" fill="#1e2f47" />
      <circle cx="92" cy="144" r="7" fill="#475569" {...ST_THIN} />

      {/* Animated suction air lines + crumbs pulled into intake */}
      <g className="vv-box vv-anim-slide-left">
        <path d="M 248 134 Q 214 138 186 142" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        <path d="M 258 146 L 188 146" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
        <path d="M 244 158 Q 214 154 186 150" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="208" cy="140" r="3.2" fill="#78350f" />
        <circle cx="226" cy="149" r="3.8" fill="#64748b" />
        <circle cx="242" cy="142" r="2.8" fill="#92400e" />
      </g>
      <DirectionArrow x1={256} y1={116} x2={196} y2={126} color="#285bcc" width={3} head={8} />
    </VocabSvgCanvas>
  ),

  'vacuum the carpet': () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Hardwood room floor */}
      <rect x="0" y="106" width="304" height="86" fill="#fed7aa" />
      {/* Plush area carpet with fringes & woven border */}
      <polygon points="42,114 262,114 282,174 22,174" fill="#fb7185" {...ST} />
      <polygon points="52,120 252,120 268,168 36,168" fill="#fda4af" stroke="#e11d48" strokeWidth="1.6" />
      {/* Carpet fringes on left & right */}
      {[122, 134, 146, 158, 170].map((fy, i) => (
        <g key={fy}>
          <line x1={38 - i * 4} y1={fy} x2={26 - i * 4} y2={fy} stroke="#fef2f2" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={266 + i * 4} y1={fy} x2={278 + i * 4} y2={fy} stroke="#fef2f2" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}
      {/* Clean vacuumed stripe tracks on left half of carpet */}
      <polygon points="56,122 92,122 82,166 42,166" fill="#fecdd3" opacity="0.7" />
      <polygon points="118,122 150,122 146,166 112,166" fill="#fecdd3" opacity="0.7" />

      {/* Upright vacuum cleaner gliding across the carpet */}
      <g className="vv-box vv-anim-wave">
        <line x1="196" y1="24" x2="176" y2="128" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
        <path d="M 192 24 L 208 28" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
        <rect x="172" y="56" width="22" height="54" rx="8" transform="rotate(10 183 83)" fill="#3b82f6" {...ST} />
        <rect x="176" y="68" width="14" height="24" rx="4" transform="rotate(10 183 80)" fill="#bae6fd" {...ST_THIN} />
        <rect x="144" y="128" width="58" height="16" rx="6" fill="#1d4ed8" {...ST} />
        <circle cx="194" cy="140" r="7" fill="#1e2f47" />
      </g>

      <StarFourPoint cx={74} cy={138} r={7} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={132} cy={146} r={6} fill="#fef08a" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'wash the car': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Wet driveway puddle */}
      <ellipse cx="158" cy="162" rx="112" ry="12" fill="#bae6fd" opacity="0.75" />

      {/* Compact car body */}
      <path
        d="M 62 118 L 84 82 C 90 74 100 70 114 70 L 188 70 C 202 70 212 76 220 88 L 246 112 C 256 116 260 124 260 136 L 260 148 L 54 148 L 54 128 C 54 122 58 118 62 118 Z"
        fill="#ef4444"
        {...ST}
      />
      {/* Car windows */}
      <path d="M 94 84 L 144 84 L 144 110 L 78 110 Z" fill="#bae6fd" {...ST_THIN} />
      <path d="M 152 84 L 198 84 L 214 110 L 152 110 Z" fill="#bae6fd" {...ST_THIN} />
      {/* Headlight & bumper */}
      <ellipse cx="250" cy="126" rx="6" ry="8" fill="#fef08a" {...ST_THIN} />
      {/* Wheels */}
      <circle cx="98" cy="148" r="18" fill="#1e2f47" />
      <circle cx="98" cy="148" r="8" fill="#cbd5e1" />
      <circle cx="214" cy="148" r="18" fill="#1e2f47" />
      <circle cx="214" cy="148" r="8" fill="#cbd5e1" />

      {/* Fluffy white soap suds cap on roof & hood */}
      <path
        d="M 102 70 C 106 56 126 56 132 66 C 142 54 166 54 174 66 C 184 58 202 62 202 74 Z"
        fill="#ffffff"
        stroke="#7dd3fc"
        strokeWidth="1.8"
      />
      <circle cx="218" cy="112" r="9" fill="#ffffff" stroke="#7dd3fc" strokeWidth="1.6" />
      <circle cx="232" cy="110" r="11" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.6" />

      {/* Hose nozzle on left spraying animated water stream */}
      <path d="M 16 84 Q 34 78 46 68" fill="none" stroke="#16a34a" strokeWidth="7" strokeLinecap="round" />
      <polygon points="42,63 58,56 62,64 46,72" fill="#f59e0b" {...ST_THIN} />
      <line x1="66" y1="56" x2="104" y2="46" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="68" y1="62" x2="114" y2="66" stroke="#0284c7" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="66" y1="68" x2="102" y2="86" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain-3" />

      {/* Sponge wiping car door */}
      <g className="vv-box vv-anim-wave">
        <rect x="138" y="116" width="32" height="18" rx="5" fill="#fde047" {...ST_THIN} />
      </g>
      <StarFourPoint cx={244} cy={88} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'wipe down': (uid) => (
    <VocabSvgCanvas bg="#f0fdfa">
      <defs>
        <clipPath id={`${uid}-frame`}>
          <rect x="0" y="0" width="304" height="192" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={166} rx={116} ry={7} />
      {/* Kitchen counter surface & front apron */}
      <polygon points="32,88 272,88 288,144 16,144" fill="#ffffff" {...ST} />
      <rect x="16" y="144" width="272" height="16" rx="4" fill="#cbd5e1" {...ST} />

      {/* Messy coffee ring & sauce spots on right side yet to be wiped */}
      <ellipse cx="226" cy="116" rx="18" ry="8" fill="none" stroke="#92400e" strokeWidth="2.6" opacity="0.55" />
      <circle cx="246" cy="126" r="5" fill="#b45309" opacity="0.45" />
      <circle cx="204" cy="128" r="4" fill="#92400e" opacity="0.4" />

      {/* Sparkling clean band on left side */}
      <polygon points="56,88 106,88 86,144 36,144" fill="#ccfbf1" opacity="0.7" />
      <StarFourPoint cx={68} cy={112} r={8} fill="#14b8a6" className="vv-anim-twinkle" />
      <StarFourPoint cx={96} cy={128} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Hand wiping horizontally with folded turquoise microfiber cloth */}
      <g clipPath={`url(#${uid}-frame)`}>
        <g className="vv-box vv-anim-wave">
          <path
            d="M 118 118 L 184 118 L 192 134 L 112 134 Z"
            fill="#2dd4bf"
            {...ST}
          />
          <path d="M 124 125 L 180 125" stroke="#0f766e" strokeWidth="1.6" strokeDasharray="4 4" />
          {/* Connected arm & hand cleanly pressing down on cloth from top-right */}
          <path d="M 176 96 L 294 -8 L 316 14 L 194 114 Z" fill="#3b82f6" {...ST} />
          <path d="M 174 98 L 192 114" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
          <path d="M 134 118 C 134 102 150 94 174 96 C 184 98 188 108 184 118 Z" fill="#fbd3b4" {...ST} />
          <path d="M 148 105 L 148 117 M 160 104 L 160 117" stroke="#d99c72" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      </g>
      <DirectionArrow x1={72} y1={66} x2={146} y2={66} color="#0d9488" width={3} head={7.5} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Dishes, tables, and kitchen cleanup (8 terms)
     ======================================================================== */

  'clear the table': () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Dining table after meal */}
      <polygon points="36,118 268,118 286,154 18,154" fill="#b47b4c" {...ST} />
      <rect x="18" y="154" width="268" height="10" rx="3" fill="#85532c" {...ST} />
      <rect x="44" y="164" width="12" height="24" fill="#85532c" {...ST_THIN} />
      <rect x="248" y="164" width="12" height="24" fill="#85532c" {...ST_THIN} />

      {/* Leftover crumbs & crumpled napkin remaining on table */}
      <circle cx="84" cy="136" r="2.2" fill="#78350f" />
      <circle cx="94" cy="140" r="2.6" fill="#78350f" />
      <circle cx="102" cy="134" r="2" fill="#78350f" />
      <path d="M 212 134 Q 222 124 232 134 Q 226 144 212 138 Z" fill="#f8fafc" {...ST_THIN} />

      {/* Stack of used dishes & glass lifting UP off the table */}
      <g className="vv-box vv-anim-slide-up">
        {/* Bottom plate */}
        <ellipse cx="148" cy="96" rx="42" ry="11" fill="#ffffff" {...ST} />
        {/* Second plate */}
        <ellipse cx="148" cy="88" rx="38" ry="10" fill="#dbeafe" {...ST} />
        {/* Bowl with spoon sticking out */}
        <path d="M 126 74 L 170 74 C 168 88 128 88 126 74 Z" fill="#ffffff" {...ST} />
        <line x1="158" y1="74" x2="176" y2="56" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        {/* Used half-empty glass beside stack */}
        <polygon points="196,62 214,62 211,92 199,92" fill="#e0f2fe" {...ST_THIN} />
      </g>

      {/* Clear upward-away arrows */}
      <DirectionArrow x1={82} y1={108} x2={82} y2={62} color="#285bcc" width={3.2} head={8} />
      <DirectionArrow x1={236} y1={108} x2={236} y2={62} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  dishes: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={104} ry={9} />
      {/* Tall stack of dinner plates on the left */}
      {[148, 138, 128, 118].map((py, idx) => (
        <g key={py}>
          <ellipse
            cx="106"
            cy={py}
            rx="48"
            ry="13"
            fill={idx % 2 === 0 ? '#ffffff' : '#dbeafe'}
            {...ST}
          />
          <ellipse cx="106" cy={py - 1} rx="32" ry="7" fill="none" stroke="#60a5fa" strokeWidth="1.4" />
        </g>
      ))}

      {/* Nested ceramic bowls on top of plates */}
      <path d="M 78 96 L 134 96 C 132 116 80 116 78 96 Z" fill="#ffffff" {...ST} />
      <path d="M 80 103 L 132 103" stroke="#285bcc" strokeWidth="2.4" />
      <ellipse cx="106" cy="96" rx="28" ry="7" fill="#eff6ff" {...ST} />

      {/* Teacup & saucer + mug on the right */}
      <ellipse cx="198" cy="150" rx="30" ry="8" fill="#ffffff" {...ST} />
      <path d="M 178 124 L 218 124 C 216 146 180 146 178 124 Z" fill="#fecaca" {...ST} />
      <path d="M 218 128 A 7 7 0 0 1 216 140" fill="none" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Tall striped mug behind saucer */}
      <rect x="218" y="92" width="32" height="42" rx="5" fill="#fde047" {...ST} />
      <path d="M 250 100 A 9 10 0 0 1 250 122" fill="none" stroke="#1e2f47" strokeWidth="2.6" />
      <line x1="224" y1="98" x2="224" y2="128" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  dishwasher: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={86} ry={8} />
      {/* Stainless-white dishwasher cabinet */}
      <rect x="82" y="20" width="140" height="142" rx="8" fill="#e2e8f0" {...ST} />
      {/* Top control panel */}
      <rect x="82" y="20" width="140" height="24" rx="8" fill="#334155" {...ST} />
      <rect x="128" y="28" width="48" height="8" rx="4" fill="#94a3b8" />
      <circle cx="98" cy="32" r="3.5" fill="#22c55e" />
      <circle cx="110" cy="32" r="3.5" fill="#38bdf8" />
      <circle cx="204" cy="32" r="5" fill="#cbd5e1" />

      {/* Dark tub interior */}
      <rect x="92" y="48" width="120" height="96" rx="4" fill="#475569" {...ST_THIN} />
      {/* Upper rack with glasses */}
      <rect x="98" y="64" width="108" height="20" fill="none" stroke="#cbd5e1" strokeWidth="1.8" />
      {[110, 130, 150, 170, 190].map((gx) => (
        <rect key={gx} x={gx - 6} y="54" width="12" height="18" rx="3" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
      {/* Lower rack with vertical plates */}
      <rect x="98" y="114" width="108" height="22" fill="none" stroke="#cbd5e1" strokeWidth="2" />
      {[112, 126, 140, 154, 168, 182].map((px) => (
        <ellipse key={px} cx={px} cy="110" rx="4.5" ry="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      ))}

      {/* Partially open tilt-down door in foreground */}
      <polygon points="82,144 222,144 242,168 62,168" fill="#f8fafc" {...ST} />
      <rect x="138" y="150" width="28" height="10" rx="2" fill="#3b82f6" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'do the dishes': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      {/* Kitchen counter & stainless sink basin */}
      <rect x="24" y="106" width="256" height="68" rx="8" fill="#e2e8f0" {...ST} />
      <rect x="52" y="112" width="200" height="50" rx="8" fill="#bae6fd" {...ST} />

      {/* Gooseneck kitchen faucet + running water */}
      <path d="M 152 106 L 152 52 A 20 20 0 0 1 192 52 L 192 64" fill="none" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
      <rect x="185" y="62" width="14" height="7" rx="3" fill="#475569" {...ST_THIN} />
      <line x1="190" y1="72" x2="190" y2="108" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 4" className="vv-anim-rain" />
      <line x1="195" y1="76" x2="195" y2="110" stroke="#0284c7" strokeWidth="2.4" strokeDasharray="5 5" className="vv-anim-rain-2" />

      {/* Fluffy soap foam across sink rim */}
      {[72, 94, 118, 144, 170, 196, 222].map((fx, i) => (
        <circle
          key={fx}
          cx={fx}
          cy={112 - (i % 2) * 4}
          r={11 + (i % 3) * 2}
          fill={i % 2 === 0 ? '#ffffff' : '#e0f2fe'}
          stroke="#7dd3fc"
          strokeWidth="1.6"
        />
      ))}

      {/* Plate held in sink being scrubbed with two-tone foamy sponge */}
      <circle cx="132" cy="100" r="28" fill="#ffffff" {...ST} />
      <circle cx="132" cy="100" r="18" fill="none" stroke="#93c5fd" strokeWidth="1.8" />
      <g className="vv-box vv-anim-wave">
        <g transform="rotate(-14 134 94)">
          <rect x="116" y="84" width="34" height="20" rx="5" fill="#fde047" {...ST_THIN} />
          <path d="M 116 90 C 116 86 118 84 121 84 L 145 84 C 148 84 150 86 150 90 L 150 92 L 116 92 Z" fill="#16a34a" {...ST_THIN} />
          <circle cx="124" cy="98" r="1.4" fill="#ca8a04" />
          <circle cx="134" cy="97" r="1.6" fill="#ca8a04" />
          <circle cx="142" cy="99" r="1.3" fill="#ca8a04" />
        </g>
        <circle cx="114" cy="100" r="5" fill="#ffffff" stroke="#7dd3fc" strokeWidth="1.4" />
        <circle cx="152" cy="84" r="4" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.4" />
      </g>

      <SoapBubble cx={92} cy={66} r={7} className="vv-box vv-anim-float" />
      <SoapBubble cx={114} cy={48} r={5} className="vv-box vv-anim-float-delay" />
      <SoapBubble cx={224} cy={74} r={6.5} className="vv-box vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'dry the dishes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Dish drying rack on left */}
      <rect x="36" y="138" width="98" height="10" rx="4" fill="#94a3b8" {...ST} />
      <path d="M 42 138 L 48 106 L 122 106 L 128 138" fill="none" stroke="#64748b" strokeWidth="2.4" />
      {[56, 74, 92, 110].map((px) => (
        <ellipse key={px} cx={px} cy="112" rx="6" ry="24" fill="#ffffff" {...ST_THIN} />
      ))}
      <WaterDrop cx={84} cy={150} scale={0.75} className="vv-anim-drip" />

      {/* Large clean ceramic plate held on right being wiped with checkered tea towel */}
      <circle cx="198" cy="96" r="44" fill="#ffffff" {...ST} />
      <circle cx="198" cy="96" r="30" fill="none" stroke="#dbeafe" strokeWidth="2" />

      {/* Checkered red-and-white dish towel wiping across the plate */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 186 68 C 216 66 238 86 232 124 C 224 146 196 146 188 126 C 184 106 178 82 186 68 Z"
          fill="#fecaca"
          {...ST}
        />
        <line x1="196" y1="72" x2="198" y2="136" stroke="#ef4444" strokeWidth="2" opacity="0.65" />
        <line x1="212" y1="74" x2="214" y2="136" stroke="#ef4444" strokeWidth="2" opacity="0.65" />
        <line x1="186" y1="92" x2="230" y2="92" stroke="#ef4444" strokeWidth="2" opacity="0.65" />
        <line x1="186" y1="112" x2="230" y2="112" stroke="#ef4444" strokeWidth="2" opacity="0.65" />
      </g>

      <StarFourPoint cx={166} cy={62} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={248} cy={58} r={6.5} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'load the dishwasher': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={174} rx={96} ry={7} />
      {/* Dishwasher body & pulled-out bottom rack */}
      <rect x="74" y="34" width="156" height="114" rx="8" fill="#cbd5e1" {...ST} />
      <rect x="84" y="46" width="136" height="90" rx="4" fill="#475569" {...ST_THIN} />
      {/* Folded-down open door + pulled-out wire basket */}
      <polygon points="74,142 230,142 252,168 52,168" fill="#f8fafc" {...ST} />
      <rect x="86" y="118" width="132" height="32" rx="4" fill="#e2e8f0" fillOpacity="0.65" {...ST} />
      {/* Already slotted plates on left */}
      <ellipse cx="104" cy="116" rx="5" ry="20" fill="#ffffff" {...ST_THIN} />
      <ellipse cx="118" cy="116" rx="5" ry="20" fill="#dbeafe" {...ST_THIN} />

      {/* Plate & bowl sliding DOWNWARD into the dishwasher rack */}
      <g className="vv-box vv-anim-slide-down">
        <circle cx="160" cy="76" r="22" fill="#ffffff" {...ST} />
        <circle cx="160" cy="76" r="13" fill="none" stroke="#93c5fd" strokeWidth="1.6" />
        {/* Tiny sauce spot showing it is pre-wash */}
        <circle cx="166" cy="72" r="3.5" fill="#ea580c" opacity="0.65" />
      </g>

      {/* Bold high-contrast downward/inward loading arrow */}
      <DirectionArrow x1={202} y1={52} x2={188} y2={108} color="#38bdf8" width={4} head={10} />
    </VocabSvgCanvas>
  ),

  'set the table': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Warm wooden tabletop */}
      <rect x="20" y="20" width="264" height="152" rx="14" fill="#b47b4c" {...ST} />
      {/* Woven dining placemat */}
      <rect x="52" y="42" width="200" height="114" rx="12" fill="#fde68a" stroke="#d97706" strokeWidth="2.2" />

      {/* Folded cloth napkin & fork on the left */}
      <rect x="64" y="68" width="26" height="72" rx="4" fill="#fca5a5" {...ST_THIN} />
      <line x1="77" y1="88" x2="77" y2="128" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 72 74 L 72 86 Q 77 90 82 86 L 82 74 M 77 74 L 77 86" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

      {/* Knife & soup spoon on the right */}
      <line x1="208" y1="98" x2="208" y2="130" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 205 72 C 211 72 212 84 211 98 L 205 98 Z" fill="#94a3b8" stroke="#475569" strokeWidth="1.6" />
      <line x1="228" y1="94" x2="228" y2="130" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="228" cy="82" rx="6.5" ry="10" fill="#cbd5e1" stroke="#475569" strokeWidth="1.8" />

      {/* Sparkling water glass top-right */}
      <circle cx="222" cy="54" r="12" fill="#bae6fd" {...ST_THIN} />
      <circle cx="218" cy="50" r="3" fill="#ffffff" />

      {/* Crisp dinner plate gently settling into center */}
      <g className="vv-box vv-anim-slide-down">
        <circle cx="144" cy="102" r="38" fill="#ffffff" {...ST} />
        <circle cx="144" cy="102" r="25" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'unload the dishwasher': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={128} cy={172} rx={84} ry={7} />
      {/* Open dishwasher on left-center */}
      <rect x="44" y="48" width="136" height="102" rx="8" fill="#cbd5e1" {...ST} />
      <rect x="54" y="58" width="116" height="80" rx="4" fill="#475569" {...ST_THIN} />
      <polygon points="44,146 180,146 196,168 28,168" fill="#f8fafc" {...ST} />
      <rect x="56" y="122" width="112" height="26" rx="4" fill="#e2e8f0" fillOpacity="0.65" {...ST} />
      <ellipse cx="76" cy="120" rx="5" ry="18" fill="#ffffff" {...ST_THIN} />
      <ellipse cx="92" cy="120" rx="5" ry="18" fill="#ffffff" {...ST_THIN} />

      {/* Upper wall cupboard shelf at top-right */}
      <rect x="206" y="20" width="76" height="68" rx="6" fill="#fef3c7" {...ST} />
      <line x1="206" y1="56" x2="282" y2="56" stroke="#b47b4c" strokeWidth="2.4" />

      {/* Sparkling clean plates lifting UP and OUT toward cupboard */}
      <g className="vv-box vv-anim-slide-up">
        <ellipse cx="152" cy="84" rx="28" ry="8" fill="#ffffff" {...ST} />
        <ellipse cx="152" cy="76" rx="28" ry="8" fill="#dbeafe" {...ST} />
        <ellipse cx="152" cy="68" rx="28" ry="8" fill="#ffffff" {...ST} />
      </g>

      <DirectionArrow x1={168} y1={108} x2={216} y2={66} color="#16a34a" width={3.6} head={10} />
      <StarFourPoint cx={118} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={188} cy={46} r={6.5} fill="#22c55e" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Laundry and bedding (16 terms)
     ======================================================================== */

  'change the sheets': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={166} rx={108} ry={8} />
      {/* Bed frame & quilted bare mattress */}
      <rect x="58" y="64" width="188" height="36" rx="6" fill="#85532c" {...ST} />
      <rect x="52" y="92" width="200" height="58" rx="10" fill="#f8fafc" {...ST} />
      <line x1="64" y1="148" x2="64" y2="166" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      <line x1="240" y1="148" x2="240" y2="166" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      {/* Mattress quilting dots */}
      {[116, 144, 172].map((mx) => (
        <circle key={mx} cx={mx} cy="116" r="2" fill="#cbd5e1" />
      ))}

      {/* Rumpled old blue sheet being pulled off to the left */}
      <g className="vv-box vv-anim-slide-left">
        <path
          d="M 30 98 C 48 82 88 86 106 104 C 96 132 76 154 44 152 C 26 142 22 118 30 98 Z"
          fill="#93c5fd"
          {...ST}
        />
        <path d="M 48 112 Q 66 124 84 114" stroke="#2563eb" strokeWidth="1.8" fill="none" />
      </g>
      <DirectionArrow x1={84} y1={52} x2={38} y2={52} color="#64748b" width={3} head={8} />

      {/* Crisp fresh lavender/white clean sheet fitting onto the right side */}
      <g className="vv-box vv-anim-slide-right">
        <path
          d="M 178 88 L 254 88 C 264 88 268 96 268 108 L 268 144 L 166 144 C 166 120 170 98 178 88 Z"
          fill="#ddd6fe"
          {...ST}
        />
      </g>
      <DirectionArrow x1={212} y1={52} x2={256} y2={52} color="#7c3aed" width={3} head={8} />
      <StarFourPoint cx={246} cy={74} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'do the ironing': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* X-legs of ironing board */}
      <line x1="86" y1="110" x2="196" y2="168" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="196" y1="110" x2="86" y2="168" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />

      {/* Ironing board top + draped pink garment */}
      <path d="M 46 108 C 46 98 62 96 82 96 L 234 96 L 234 112 L 62 112 C 50 112 46 110 46 108 Z" fill="#93c5fd" {...ST} />
      <path d="M 96 94 L 194 94 L 188 128 L 102 128 Z" fill="#fbcfe8" {...ST_THIN} />

      {/* Hot steam iron gliding horizontally across garment */}
      <g className="vv-box vv-anim-wave">
        <path d="M 122 94 L 168 94 L 168 78 C 152 74 134 78 122 94 Z" fill="#7c3aed" {...ST} />
        <path d="M 134 78 L 136 66 L 164 66 L 165 78" fill="none" stroke="#1e2f47" strokeWidth="3.2" strokeLinejoin="round" />
        <rect x="140" y="63" width="20" height="6" rx="3" fill="#c4b5fd" {...ST_THIN} />
        <rect x="122" y="90" width="46" height="5" fill="#e2e8f0" {...ST_THIN} />
      </g>

      {/* Rising steam puffs */}
      <path d="M 108 86 Q 102 74 110 64" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 182 86 Q 188 74 180 64" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Small laundry basket waiting at bottom right */}
      <polygon points="222,138 268,138 262,166 228,166" fill="#fde047" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'do the laundry': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={136} cy={170} rx={96} ry={8} />
      {/* Front-load washing machine */}
      <rect x="58" y="24" width="118" height="142" rx="10" fill="#ffffff" {...ST} />
      <line x1="58" y1="52" x2="176" y2="52" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="68" y="33" width="28" height="10" rx="3" fill="#dbeafe" {...ST_THIN} />
      <circle cx="154" cy="38" r="7" fill="#3b82f6" {...ST_THIN} />
      <circle cx="134" cy="38" r="3" fill="#22c55e" />

      {/* Porthole drum actively spinning soapy clothes */}
      <circle cx="117" cy="108" r="38" fill="#cbd5e1" {...ST} />
      <circle cx="117" cy="108" r="30" fill="#bae6fd" {...ST} />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '117px 108px' }}>
        <path d="M 92 108 C 98 88 120 86 126 104 C 118 116 100 118 92 108 Z" fill="#fb7185" stroke="#be123c" strokeWidth="1.6" />
        <path d="M 114 112 C 124 98 142 104 140 120 C 130 132 114 126 114 112 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
        <circle cx="106" cy="122" r="5" fill="#ffffff" opacity="0.85" />
        <circle cx="128" cy="92" r="4" fill="#ffffff" opacity="0.85" />
      </g>

      {/* Laundry basket & detergent bottle beside washer */}
      <polygon points="192,120 258,120 250,166 200,166" fill="#38bdf8" {...ST} />
      <path d="M 200 120 Q 214 102 228 118 Q 242 106 250 120 Z" fill="#a78bfa" {...ST_THIN} />
      <path d="M 206 74 L 228 74 L 234 118 L 202 118 Z" fill="#f97316" {...ST_THIN} />
      <rect x="212" y="64" width="14" height="10" rx="3" fill="#ffffff" {...ST_THIN} />
      <SoapBubble cx={184} cy={58} r={6} className="vv-box vv-anim-float" />
    </VocabSvgCanvas>
  ),

  'fold clothes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={114} ry={8} />
      {/* T-shirt flat on left with sleeve folding inward along dashed crease */}
      <path
        d="M 62 56 L 84 48 L 116 48 L 138 56 L 154 78 L 138 88 L 128 74 L 128 148 L 72 148 L 72 74 L 62 88 L 46 78 Z"
        fill="#60a5fa"
        {...ST}
      />
      <path d="M 86 48 A 14 10 0 0 0 114 48" fill="#2563eb" {...ST_THIN} />
      <line x1="84" y1="50" x2="84" y2="148" stroke="#1e40af" strokeWidth="1.8" strokeDasharray="4 4" />
      <line x1="116" y1="50" x2="116" y2="148" stroke="#1e40af" strokeWidth="1.8" strokeDasharray="4 4" />

      {/* Folding sleeve flap + curved arrow */}
      <g className="vv-box vv-anim-wave">
        <path d="M 84 56 L 106 66 L 102 92 L 84 88 Z" fill="#93c5fd" {...ST_THIN} />
      </g>
      <path d="M 54 64 Q 76 34 102 60" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <DirectionArrow x1={94} y1={52} x2={104} y2={62} color="#f59e0b" width={3} head={8} />

      {/* Crisp stack of freshly folded clothes on the right */}
      {[
        { y: 132, fill: '#34d399' },
        { y: 114, fill: '#fde047' },
        { y: 96, fill: '#fb7185' },
        { y: 78, fill: '#a78bfa' },
      ].map((layer) => (
        <g key={layer.y}>
          <rect x="182" y={layer.y} width="76" height="18" rx="7" fill={layer.fill} {...ST} />
          <line x1="196" y1={layer.y + 9} x2="244" y2={layer.y + 9} stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'hang clothes': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <SunWithRays cx={260} cy={38} r={16} rayLen={6} />
      {/* Overhead drying rod / line */}
      <line x1="20" y1="42" x2="230" y2="42" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />

      {/* Shirt on hanger swaying gently in breeze */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '96px 42px' }}>
        <path d="M 96 42 A 5 5 0 0 1 102 48 L 96 52 L 72 66 L 120 66 L 96 52" fill="none" stroke="#64748b" strokeWidth="2.4" strokeLinejoin="round" />
        <path
          d="M 68 66 L 84 62 L 108 62 L 124 66 L 138 86 L 124 94 L 116 80 L 116 142 L 76 142 L 76 80 L 68 94 L 54 86 Z"
          fill="#38bdf8"
          {...ST}
        />
      </g>

      {/* Pair of trousers being clipped up on the right */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '184px 42px' }}>
        <rect x="166" y="34" width="6" height="16" rx="2" fill="#f59e0b" {...ST_THIN} />
        <rect x="196" y="34" width="6" height="16" rx="2" fill="#f59e0b" {...ST_THIN} />
        <path d="M 162 46 L 206 46 L 210 140 L 190 140 L 184 86 L 178 140 L 158 140 Z" fill="#fbbf24" {...ST} />
      </g>

      <WaterDrop cx={96} cy={154} scale={0.75} className="vv-anim-drip" />
      <DirectionArrow x1={38} y1={116} x2={38} y2={68} color="#0284c7" width={3} head={8} />
    </VocabSvgCanvas>
  ),

  'iron a shirt': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Button-down dress shirt spread open across surface */}
      <path
        d="M 48 62 L 106 44 L 198 44 L 256 62 L 276 96 L 248 110 L 234 84 L 234 162 L 70 162 L 70 84 L 56 110 L 28 96 Z"
        fill="#dbeafe"
        {...ST}
      />
      {/* Crisp shirt collar & button placket */}
      <polygon points="122,44 152,66 134,76 114,50" fill="#ffffff" {...ST} />
      <polygon points="182,44 152,66 170,76 190,50" fill="#ffffff" {...ST} />
      <line x1="152" y1="66" x2="152" y2="162" stroke="#93c5fd" strokeWidth="2" />
      {[86, 108, 130, 150].map((by) => (
        <circle key={by} cx="152" cy={by} r="2.4" fill="#2563eb" />
      ))}

      {/* Left half: jagged wrinkle creases */}
      <path d="M 84 92 L 98 98 L 88 108 L 108 114" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      <path d="M 86 130 L 106 124 L 98 140 L 120 138" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />

      {/* Right half: pressed smooth + hot iron gliding across */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 166 118 L 222 118 L 222 98 C 202 92 180 98 166 118 Z" fill="#ef4444" {...ST} />
        <path d="M 180 98 L 180 86 L 216 86 L 216 98" fill="none" stroke="#1e2f47" strokeWidth="3.4" strokeLinejoin="round" />
        <rect x="166" y="114" width="56" height="5" fill="#f8fafc" {...ST_THIN} />
      </g>
      <path d="M 228 92 Q 236 78 228 66" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <StarFourPoint cx={208} cy={142} r={7} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  ironing: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={164} rx={104} ry={9} />
      {/* Neat stack of freshly ironed linens on left */}
      <rect x="52" y="132" width="88" height="20" rx="8" fill="#93c5fd" {...ST} />
      <rect x="56" y="112" width="82" height="20" rx="8" fill="#fbcfe8" {...ST} />
      <rect x="60" y="92" width="76" height="20" rx="8" fill="#ffffff" {...ST} />

      {/* Upright steam iron standing on heel rest on right */}
      <path
        d="M 192 46 C 216 74 224 114 222 152 L 174 152 C 172 114 176 74 192 46 Z"
        fill="#7c3aed"
        {...ST}
      />
      {/* Soleplate facing left emitting warm steam */}
      <path d="M 192 46 L 174 152 L 166 152 L 186 46 Z" fill="#e2e8f0" {...ST} />
      {/* Handle loop on back */}
      <path d="M 212 76 C 234 80 236 126 218 134" fill="none" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      <circle cx="198" cy="112" r="7" fill="#c4b5fd" {...ST_THIN} />

      {/* Animated steam plumes rising from soleplate vents */}
      <path d="M 168 74 Q 152 68 156 54" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 162 102 Q 144 96 148 82" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />
      <StarFourPoint cx={96} cy={74} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'ironing board': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={106} ry={8} />
      {/* Folding tubular steel X-legs */}
      <line x1="88" y1="88" x2="206" y2="164" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="206" y1="88" x2="88" y2="164" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="147" cy="126" r="4" fill="#1e2f47" />
      <rect x="80" y="160" width="14" height="7" rx="3.5" fill="#1e2f47" />
      <rect x="200" y="160" width="14" height="7" rx="3.5" fill="#1e2f47" />

      {/* Metal iron rest tray on right end */}
      <rect x="232" y="70" width="34" height="18" rx="4" fill="#cbd5e1" {...ST} />
      <line x1="240" y1="75" x2="240" y2="83" stroke="#64748b" strokeWidth="2" />
      <line x1="249" y1="75" x2="249" y2="83" stroke="#64748b" strokeWidth="2" />
      <line x1="258" y1="75" x2="258" y2="83" stroke="#64748b" strokeWidth="2" />

      {/* Tapered padded ironing board surface */}
      <path
        d="M 38 80 C 38 70 58 66 84 66 L 234 66 L 234 88 L 84 88 C 58 88 38 86 38 80 Z"
        fill="#38bdf8"
        {...ST}
      />
      {/* Geometric cover stripes */}
      <line x1="94" y1="67" x2="82" y2="87" stroke="#bae6fd" strokeWidth="3" />
      <line x1="138" y1="67" x2="126" y2="87" stroke="#bae6fd" strokeWidth="3" />
      <line x1="182" y1="67" x2="170" y2="87" stroke="#bae6fd" strokeWidth="3" />
    </VocabSvgCanvas>
  ),

  laundry: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={160} rx={106} ry={10} />
      {/* Assorted colorful pile of washable clothes */}
      {/* Blue jeans leg draped at bottom */}
      <path d="M 52 138 C 72 118 144 122 184 134 L 246 146 L 238 162 L 60 158 Z" fill="#2563eb" {...ST} />
      {/* Coral sweater */}
      <path d="M 74 128 C 82 96 138 92 168 116 C 184 128 162 146 118 144 C 84 144 68 138 74 128 Z" fill="#fb7185" {...ST} />
      {/* Yellow t-shirt */}
      <path d="M 126 114 C 138 78 198 78 218 114 C 228 130 202 144 166 136 Z" fill="#fde047" {...ST} />
      {/* Purple shirt on top */}
      <path d="M 98 96 C 114 66 168 66 184 96 C 172 110 116 110 98 96 Z" fill="#a78bfa" {...ST} />
      {/* Striped sock peeking out */}
      <path d="M 206 106 L 232 94 L 240 108 L 222 118 L 228 130 L 212 134 Z" fill="#ffffff" {...ST} />
      <line x1="214" y1="103" x2="222" y2="116" stroke="#ef4444" strokeWidth="2.6" />
      {/* Wash tub care symbol badge */}
      <SoapBubble cx={86} cy={72} r={7} />
      <SoapBubble cx={206} cy={68} r={5.5} />
    </VocabSvgCanvas>
  ),

  'laundry basket': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={86} ry={9} />
      {/* Clothes mounded inside the hamper */}
      <circle cx="116" cy="74" r="22" fill="#fb7185" {...ST} />
      <circle cx="152" cy="66" r="24" fill="#fde047" {...ST} />
      <circle cx="188" cy="76" r="21" fill="#60a5fa" {...ST} />
      <path d="M 128 74 Q 152 56 176 76" fill="#34d399" {...ST} />

      {/* Perforated plastic laundry basket */}
      <polygon points="72,82 232,82 214,162 90,162" fill="#0ea5e9" {...ST} />
      <rect x="64" y="74" width="176" height="12" rx="6" fill="#38bdf8" {...ST} />
      {/* Side carry handle cutouts */}
      <rect x="78" y="94" width="18" height="9" rx="4.5" fill="#f4f8fd" {...ST_THIN} />
      <rect x="208" y="94" width="18" height="9" rx="4.5" fill="#f4f8fd" {...ST_THIN} />

      {/* Ventilation grid holes */}
      {[108, 128, 148, 168, 188].map((hx) =>
        [114, 130, 146].map((hy) => (
          <rect key={`${hx}-${hy}`} x={hx - 5} y={hy - 4} width="10" height="7" rx="3" fill="#bae6fd" />
        )),
      )}
    </VocabSvgCanvas>
  ),

  'laundry detergent': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={166} rx={78} ry={9} />
      {/* Heavy-duty liquid detergent jug */}
      <path
        d="M 104 54 L 146 54 C 178 54 196 76 196 108 L 196 154 C 196 160 190 164 182 164 L 102 164 C 94 164 88 160 88 154 L 88 82 C 88 66 96 54 104 54 Z"
        fill="#f97316"
        {...ST}
      />
      {/* Molded pour handle cutout */}
      <path d="M 158 76 C 176 76 182 92 182 114 L 160 114 Z" fill="#f0f9ff" {...ST} />
      {/* Measuring cap */}
      <rect x="106" y="30" width="28" height="24" rx="5" fill="#2563eb" {...ST} />
      <line x1="106" y1="44" x2="134" y2="44" stroke="#93c5fd" strokeWidth="2" />

      {/* Swirl & shirt sparkle graphic label (zero text) */}
      <circle cx="128" cy="118" r="26" fill="#ffffff" {...ST_THIN} />
      <path d="M 110 122 Q 128 106 146 122 Q 128 138 110 122 Z" fill="#38bdf8" />
      <StarFourPoint cx={128} cy={112} r={7} fill="#fbbf24" />

      {/* Companion measuring cup filled with blue liquid detergent */}
      <polygon points="210,126 242,126 238,162 214,162" fill="#dbeafe" {...ST} />
      <polygon points="212,138 240,138 238,160 214,160" fill="#3b82f6" />
      <SoapBubble cx={226} cy={110} r={6.5} />
      <SoapBubble cx={242} cy={96} r={4.5} />
    </VocabSvgCanvas>
  ),

  'clothes line': () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Grassy yard ground */}
      <rect x="0" y="152" width="304" height="40" fill="#bbf7d0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#16a34a" strokeWidth="2" />

      {/* Left & right yard posts */}
      <rect x="26" y="34" width="10" height="126" rx="4" fill="#85532c" {...ST} />
      <rect x="268" y="34" width="10" height="126" rx="4" fill="#85532c" {...ST} />

      {/* Curved taut clothes line */}
      <path d="M 34 46 Q 152 58 270 46" fill="none" stroke="#334155" strokeWidth="2.6" />

      {/* Row of garments gently swaying on the clothes line */}
      <g className="vv-box vv-anim-wave">
        {/* Striped towel */}
        <rect x="54" y="50" width="36" height="58" rx="3" fill="#fde047" {...ST_THIN} />
        <line x1="54" y1="96" x2="90" y2="96" stroke="#f59e0b" strokeWidth="4" />
        <rect x="60" y="44" width="4" height="10" rx="1" fill="#ef4444" />
        <rect x="80" y="45" width="4" height="10" rx="1" fill="#ef4444" />

        {/* Coral T-shirt */}
        <path d="M 110 54 L 154 54 L 164 72 L 152 78 L 146 68 L 146 116 L 118 116 L 118 68 L 112 78 L 100 72 Z" fill="#fb7185" {...ST_THIN} />
        <rect x="118" y="48" width="4" height="10" rx="1" fill="#2563eb" />
        <rect x="142" y="48" width="4" height="10" rx="1" fill="#2563eb" />

        {/* Pair of socks */}
        <path d="M 182 54 L 196 54 L 196 86 L 206 92 L 200 102 L 182 94 Z" fill="#38bdf8" {...ST_THIN} />
        <rect x="187" y="48" width="4" height="10" rx="1" fill="#16a34a" />

        {/* Green dress/skirt */}
        <polygon points="222,52 248,52 258,112 212,112" fill="#4ade80" {...ST_THIN} />
        <rect x="226" y="45" width="4" height="10" rx="1" fill="#f97316" />
        <rect x="242" y="44" width="4" height="10" rx="1" fill="#f97316" />
      </g>
    </VocabSvgCanvas>
  ),

  'drying clip': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />
      {/* Stainless steel hanger bar at top */}
      <line x1="34" y1="42" x2="270" y2="42" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />

      {/* Large hero contoured plastic spring drying clip (left-center) */}
      <path d="M 108 42 L 108 62" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <circle cx="108" cy="42" r="6" fill="none" stroke="#475569" strokeWidth="2.6" />
      {/* Left plastic jaw */}
      <path d="M 76 58 C 72 58 70 66 76 76 L 98 128 L 106 128 L 102 68 Z" fill="#06b6d4" {...ST} />
      {/* Right plastic jaw */}
      <path d="M 140 58 C 144 58 146 66 140 76 L 118 128 L 110 128 L 114 68 Z" fill="#0891b2" {...ST} />
      {/* Central metal coil spring */}
      <circle cx="108" cy="88" r="9" fill="#e2e8f0" {...ST} />
      <circle cx="108" cy="88" r="4" fill="#64748b" />
      {/* Gripping teeth pinching fabric corner */}
      <path d="M 96 126 L 120 126 L 132 164 L 84 164 Z" fill="#fda4af" {...ST_THIN} />

      {/* Second coral plastic drying clip on the right */}
      <path d="M 206 42 L 206 60" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <circle cx="206" cy="42" r="6" fill="none" stroke="#475569" strokeWidth="2.6" />
      <path d="M 182 58 L 202 66 L 204 118 L 196 118 Z" fill="#fb7185" {...ST} />
      <path d="M 230 58 L 210 66 L 208 118 L 216 118 Z" fill="#f43f5e" {...ST} />
      <circle cx="206" cy="84" r="7.5" fill="#e2e8f0" {...ST} />
    </VocabSvgCanvas>
  ),

  peg: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={166} rx={92} ry={8} />
      {/* Natural twisted hemp rope */}
      <line x1="28" y1="124" x2="276" y2="124" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />

      {/* Classic wooden dolly clothes peg (traditional one-piece slotted peg) */}
      <g transform="translate(96, 26)">
        <circle cx="18" cy="14" r="12" fill="#deb887" {...ST} />
        <rect x="8" y="24" width="20" height="12" rx="3" fill="#d2a679" {...ST} />
        <path
          d="M 6 36 L 30 36 L 32 114 L 22 114 L 20 62 A 2 2 0 0 0 16 62 L 14 114 L 4 114 Z"
          fill="#e6be8a"
          {...ST}
        />
      </g>

      {/* Classic wooden two-prong spring peg angled beside it */}
      <g transform="translate(174, 34) rotate(12)">
        <polygon points="6,0 18,0 20,104 10,104" fill="#deb887" {...ST} />
        <polygon points="22,0 34,0 30,104 20,104" fill="#d2a679" {...ST} />
        <rect x="7" y="44" width="26" height="8" rx="3" fill="#64748b" {...ST_THIN} />
        <line x1="12" y1="16" x2="12" y2="38" stroke="#b47b4c" strokeWidth="1.5" />
        <line x1="27" y1="16" x2="27" y2="38" stroke="#85532c" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'tumble dryer': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Tumble dryer appliance cabinet */}
      <rect x="86" y="20" width="132" height="144" rx="12" fill="#ffffff" {...ST} />
      <line x1="86" y1="50" x2="218" y2="50" stroke="#cbd5e1" strokeWidth="2" />
      {/* Heat/sun dial on control bar */}
      <circle cx="110" cy="35" r="7" fill="#fbbf24" {...ST_THIN} />
      <rect x="158" y="29" width="42" height="12" rx="4" fill="#fed7aa" {...ST_THIN} />

      {/* Warm amber-lit drum window */}
      <circle cx="152" cy="108" r="42" fill="#e2e8f0" {...ST} />
      <circle cx="152" cy="108" r="34" fill="#ffedd5" {...ST} />

      {/* Fluffy dry garments tumbling in warm air (counter-clockwise) */}
      <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '152px 108px' }}>
        <path d="M 126 104 C 132 84 156 84 162 100 C 154 114 134 114 126 104 Z" fill="#f97316" stroke="#c2410c" strokeWidth="1.6" />
        <path d="M 146 114 C 158 98 178 106 174 124 C 164 134 146 128 146 114 Z" fill="#fde047" stroke="#ca8a04" strokeWidth="1.6" />
        <path d="M 132 118 Q 152 108 170 118" fill="none" stroke="#fb923c" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Warm dry air exhaust waves on right */}
      <path d="M 232 88 Q 244 82 254 88 T 274 88" fill="none" stroke="#fb923c" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 232 106 Q 244 100 254 106 T 274 106" fill="none" stroke="#fdba74" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave-delay" />
    </VocabSvgCanvas>
  ),

  'make the bed': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={108} ry={9} />
      {/* Wooden headboard & footboard */}
      <rect x="64" y="38" width="176" height="54" rx="10" fill="#b47b4c" {...ST} />
      <rect x="54" y="138" width="196" height="22" rx="5" fill="#85532c" {...ST} />
      <rect x="60" y="158" width="12" height="10" rx="2" fill="#85532c" {...ST_THIN} />
      <rect x="232" y="158" width="12" height="10" rx="2" fill="#85532c" {...ST_THIN} />

      {/* Two plump white pillows */}
      <rect x="78" y="60" width="66" height="28" rx="10" fill="#ffffff" {...ST} />
      <rect x="160" y="60" width="66" height="28" rx="10" fill="#ffffff" {...ST} />

      {/* Crisp blue duvet blanket with folded top cuff smoothing upward */}
      <rect x="56" y="84" width="192" height="58" rx="10" fill="#3b82f6" {...ST} />
      <g className="vv-box vv-anim-slide-up">
        <rect x="56" y="82" width="192" height="18" rx="6" fill="#dbeafe" {...ST} />
      </g>
      <DirectionArrow x1={268} y1={124} x2={268} y2={82} color="#285bcc" width={3} head={8} />
      <StarFourPoint cx={40} cy={68} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Cleaning supplies and equipment (16 terms)
     ======================================================================== */

  'bin liner': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={96} ry={8} />
      {/* Roll of plastic bin liners on the left */}
      <rect x="46" y="118" width="76" height="32" rx="16" fill="#60a5fa" {...ST} />
      <ellipse cx="112" cy="134" rx="10" ry="16" fill="#dbeafe" {...ST} />
      <ellipse cx="112" cy="134" rx="4" ry="7" fill="#64748b" />
      {/* Unrolled perforated liner sheet */}
      <path d="M 96 150 L 146 150 L 138 164 L 84 164 Z" fill="#93c5fd" {...ST_THIN} />
      <line x1="114" y1="150" x2="106" y2="164" stroke="#1e40af" strokeWidth="1.6" strokeDasharray="2 2" />

      {/* Small household bin on right with fresh blue liner folded over rim */}
      <polygon points="168,72 246,72 236,160 178,160" fill="#e2e8f0" {...ST} />
      {/* Liner cuff overhanging top rim + tie ears */}
      <path
        d="M 160 72 C 160 64 254 64 254 72 L 258 92 Q 240 86 226 94 Q 208 86 190 94 Q 174 86 156 92 Z"
        fill="#3b82f6"
        {...ST}
      />
      <ellipse cx="207" cy="70" rx="42" ry="7" fill="#1d4ed8" {...ST} />
      {/* Focal arrow pointing to the liner rim */}
      <DirectionArrow x1={134} y1={52} x2={166} y2={68} color="#285bcc" width={3} head={8} />
    </VocabSvgCanvas>
  ),

  bleach: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={166} rx={88} ry={8} />
      {/* Classic white bleach bottle with angled shoulder & safety cap */}
      <path
        d="M 104 42 L 130 42 L 148 76 L 148 156 C 148 160 144 164 138 164 L 86 164 C 80 164 76 160 76 156 L 76 82 L 104 42 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* Molded side handle */}
      <path d="M 134 68 C 146 68 146 98 134 98 Z" fill="#f0f9ff" {...ST_THIN} />
      {/* Ribbed red child-safety cap */}
      <rect x="102" y="26" width="30" height="16" rx="4" fill="#ef4444" {...ST} />
      {/* Blue whitening droplet label (zero text) */}
      <rect x="86" y="98" width="52" height="44" rx="6" fill="#2563eb" {...ST_THIN} />
      <WaterDrop cx={112} cy={120} scale={1.1} fill="#ffffff" />

      {/* Stained fabric transforming into dazzling pure white on right */}
      <rect x="174" y="76" width="76" height="72" rx="8" fill="#fde68a" {...ST} />
      <circle cx="196" cy="106" r="10" fill="#a16207" opacity="0.45" />
      <polygon points="208,76 250,76 250,148 188,148" fill="#ffffff" {...ST} />
      <StarFourPoint cx={228} cy={104} r={9} fill="#38bdf8" />
      <StarFourPoint cx={214} cy={130} r={6} fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  broom: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={166} cy={166} rx={58} ry={8} />
      {/* Crisp angled long-handled corn broom */}
      <g transform="rotate(-18 152 96)">
        <rect x="148" y="10" width="8" height="106" rx="4" fill="#b47b4c" {...ST} />
        <circle cx="152" cy="16" r="2.2" fill="#fefce8" />
        {/* Stitched cap */}
        <path d="M 138 112 L 166 112 L 172 126 L 132 126 Z" fill="#2563eb" {...ST} />
        {/* Flared straw bristles */}
        <path
          d="M 132 126 L 172 126 L 188 170 Q 152 176 116 170 Z"
          fill="#fbbf24"
          {...ST}
        />
        <line x1="128" y1="138" x2="176" y2="138" stroke="#ef4444" strokeWidth="2.4" />
        <line x1="125" y1="145" x2="179" y2="145" stroke="#ef4444" strokeWidth="2" />
        {[132, 142, 152, 162, 172].map((bx, idx) => (
          <line key={bx} x1={bx} y1="147" x2={bx + (idx - 2) * 3} y2="170" stroke="#b45309" strokeWidth="1.6" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  brush: () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={156} rx={86} ry={10} />
      {/* Dense angled rows of stiff turquoise bristles */}
      <polygon points="72,108 232,108 240,146 64,146" fill="#0d9488" {...ST} />
      {Array.from({ length: 15 }, (_, i) => {
        const bx = 76 + i * 11
        return <line key={bx} x1={bx} y1="110" x2={bx + (i - 7) * 0.6} y2="144" stroke="#99f6e4" strokeWidth="2" />
      })}
      {/* Ergonomic contoured wooden handle block */}
      <path
        d="M 64 98 C 64 78 96 74 116 80 C 136 86 168 86 188 80 C 208 74 240 78 240 98 L 236 110 L 68 110 Z"
        fill="#d97706"
        {...ST}
      />
      <path d="M 80 90 Q 152 98 224 90" fill="none" stroke="#fef3c7" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
    </VocabSvgCanvas>
  ),

  bucket: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={166} rx={68} ry={9} />
      {/* Tapered blue cleaning bucket */}
      <path d="M 94 68 L 210 68 L 194 158 C 192 164 112 164 110 158 Z" fill="#3b82f6" {...ST} />
      {/* Specular vertical sheen */}
      <line x1="112" y1="84" x2="122" y2="150" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
      {/* Top rim + clear water meniscus inside */}
      <ellipse cx="152" cy="68" rx="62" ry="14" fill="#60a5fa" {...ST} />
      <ellipse cx="152" cy="70" rx="52" ry="9" fill="#bae6fd" stroke="#1d4ed8" strokeWidth="1.6" />
      {/* Arched wire bail handle + central grip */}
      <path d="M 92 70 A 60 50 0 0 1 212 70" fill="none" stroke="#475569" strokeWidth="3" />
      <rect x="136" y="16" width="32" height="9" rx="4.5" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'cleaning fluid': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={166} rx={78} ry={8} />
      {/* Translucent trigger bottle showing turquoise cleaning fluid inside */}
      <path
        d="M 118 66 L 154 66 L 172 96 L 172 156 C 172 162 166 164 158 164 L 114 164 C 106 164 100 162 100 156 L 100 96 Z"
        fill="#e0f2fe"
        {...ST}
      />
      {/* Visible turquoise cleaning fluid with wavy meniscus */}
      <path
        d="M 103 104 Q 120 98 136 104 T 169 104 L 169 156 C 169 160 164 161 158 161 L 114 161 C 108 161 103 160 103 156 Z"
        fill="#14b8a6"
      />
      {/* Collar & trigger spray head */}
      <rect x="122" y="52" width="28" height="14" rx="3" fill="#ffffff" {...ST} />
      <path d="M 112 34 L 160 34 L 166 46 L 122 52 Z" fill="#0284c7" {...ST} />
      <path d="M 148 48 L 158 64" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <rect x="160" y="36" width="8" height="9" rx="2" fill="#fbbf24" {...ST_THIN} />

      {/* Sparkle icon on bottle + companion refill cap */}
      <StarFourPoint cx={136} cy={132} r={9} fill="#ffffff" />
      <SoapBubble cx={196} cy={126} r={8} />
      <SoapBubble cx={212} cy={104} r={5.5} />
    </VocabSvgCanvas>
  ),

  cloth: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={96} ry={10} />
      {/* Soft folded microfiber cleaning cloth in layered 3D drape */}
      <path
        d="M 62 114 L 146 68 L 244 106 L 158 154 Z"
        fill="#38bdf8"
        {...ST}
      />
      <path
        d="M 68 104 L 150 58 L 238 96 L 156 142 C 138 148 124 134 68 104 Z"
        fill="#7dd3fc"
        {...ST}
      />
      {/* Top folded corner flap */}
      <path
        d="M 112 78 L 150 58 L 216 86 C 184 96 154 98 112 78 Z"
        fill="#bae6fd"
        {...ST}
      />
      {/* Stitched overlock hem line */}
      <path d="M 80 102 L 154 134 L 224 96" fill="none" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="4 4" />
    </VocabSvgCanvas>
  ),

  'dishwashing liquid': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={166} rx={64} ry={8} />
      {/* Slim contoured squeeze bottle of green dishwashing liquid */}
      <path
        d="M 128 54 L 176 54 C 186 72 182 94 176 110 C 182 126 186 146 180 162 L 124 162 C 118 146 122 126 128 110 C 122 94 118 72 128 54 Z"
        fill="#dcfce7"
        {...ST}
      />
      {/* Bright green liquid inside */}
      <path
        d="M 124 78 Q 152 72 180 78 C 181 90 178 102 174 110 C 180 126 183 144 178 159 L 126 159 C 121 144 124 126 130 110 C 126 102 123 90 124 78 Z"
        fill="#22c55e"
      />
      {/* Push-pull squirt nozzle cap */}
      <rect x="138" y="38" width="28" height="16" rx="4" fill="#ffffff" {...ST} />
      <rect x="146" y="26" width="12" height="12" rx="3" fill="#facc15" {...ST} />

      {/* Clean plate + lemon emblem on label (zero text) */}
      <circle cx="152" cy="120" r="18" fill="#ffffff" {...ST_THIN} />
      <circle cx="158" cy="124" r="7" fill="#fde047" stroke="#ca8a04" strokeWidth="1.4" />
      <StarFourPoint cx={145} cy={113} r={5.5} fill="#38bdf8" />
      <SoapBubble cx={102} cy={96} r={8} />
      <SoapBubble cx={198} cy={82} r={6} />
    </VocabSvgCanvas>
  ),

  duster: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={166} rx={78} ry={8} />
      {/* Angled feather/microfiber duster */}
      <g transform="rotate(-28 152 96)">
        {/* Handle with hanging loop */}
        <rect x="146" y="106" width="12" height="68" rx="6" fill="#0ea5e9" {...ST} />
        <circle cx="152" cy="166" r="2.5" fill="#fdf4ff" />
        <rect x="142" y="100" width="20" height="10" rx="4" fill="#334155" {...ST_THIN} />

        {/* Layered colourful fluffy plumes */}
        <path d="M 152 102 C 110 92 106 38 134 24 C 144 38 148 68 152 102 Z" fill="#fb7185" {...ST} />
        <path d="M 152 102 C 194 92 198 38 170 24 C 160 38 156 68 152 102 Z" fill="#fbbf24" {...ST} />
        <path d="M 152 104 C 126 78 128 24 152 14 C 176 24 178 78 152 104 Z" fill="#a78bfa" {...ST} />
        <line x1="152" y1="28" x2="152" y2="96" stroke="#ede9fe" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  dustpan: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={156} rx={92} ry={10} />
      {/* Short-handled dustpan in crisp 3/4 view */}
      {/* Raised back & side walls */}
      <polygon points="72,138 148,78 214,104 154,158" fill="#3b82f6" {...ST} />
      <polygon points="148,78 214,104 214,82 148,58" fill="#2563eb" {...ST} />
      <polygon points="72,138 148,78 148,58 72,134" fill="#1d4ed8" {...ST} />
      {/* Black rubberized front lip flush on the floor */}
      <polygon points="66,142 148,162 156,156 74,136" fill="#1e2f47" />
      {/* Ergonomic loop handle */}
      <path
        d="M 184 72 L 246 42 C 254 38 260 46 252 52 L 192 84 Z"
        fill="#60a5fa"
        {...ST}
      />
      <ellipse cx="242" cy="49" rx="6" ry="3" transform="rotate(-24 242 49)" fill="#f4f8fd" />
    </VocabSvgCanvas>
  ),

  'garbage bag': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={164} rx={76} ry={10} />
      {/* Plump tied heavy-duty dark garbage bag */}
      <path
        d="M 134 62 L 170 62 C 204 82 222 118 216 146 C 212 162 184 166 152 166 C 120 166 92 162 88 146 C 82 118 100 82 134 62 Z"
        fill="#334155"
        {...ST}
      />
      {/* Ruffled gathered top crown */}
      <path
        d="M 134 62 L 118 34 Q 134 42 144 30 Q 154 42 166 30 Q 176 42 186 36 L 170 62 Z"
        fill="#475569"
        {...ST}
      />
      {/* Bright orange drawstring cinch tie + loops */}
      <rect x="131" y="57" width="42" height="7" rx="3.5" fill="#f97316" {...ST_THIN} />
      <path d="M 132 60 C 112 52 112 72 132 63" fill="none" stroke="#f97316" strokeWidth="3" />
      <path d="M 172 60 C 192 52 192 72 172 63" fill="none" stroke="#f97316" strokeWidth="3" />

      {/* Glossy plastic specular highlights */}
      <path d="M 114 92 Q 102 120 108 144" fill="none" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
      <path d="M 184 96 Q 196 122 192 142" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    </VocabSvgCanvas>
  ),

  mop: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={162} rx={72} ry={9} />
      {/* Standalone classic cotton-yarn mop tool */}
      <line x1="152" y1="16" x2="152" y2="118" stroke="#0284c7" strokeWidth="6.5" strokeLinecap="round" />
      <rect x="147" y="14" width="10" height="16" rx="5" fill="#fbbf24" {...ST_THIN} />
      {/* Clamp socket */}
      <polygon points="134,114 170,114 176,126 128,126" fill="#ef4444" {...ST} />
      {/* Splayed soft yarn strands resting cleanly */}
      <path
        d="M 128 126 L 176 126 C 196 138 208 152 212 160 C 192 164 174 158 166 162 C 156 165 148 165 138 162 C 130 158 112 164 92 160 C 96 152 108 138 128 126 Z"
        fill="#f8fafc"
        {...ST}
      />
      {[114, 128, 142, 152, 162, 176, 190].map((mx, i) => (
        <path
          key={mx}
          d={`M ${134 + i * 6} 128 Q ${mx} 144 ${mx + (i - 3) * 4} 158`}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </VocabSvgCanvas>
  ),

  'rubber gloves': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />
      {/* Left yellow rubber cleaning glove */}
      <g transform="translate(64, 28) rotate(-8 40 70)">
        <path
          d="M 22 68 L 16 32 A 5 5 0 0 1 26 30 L 30 56 L 32 22 A 5 5 0 0 1 42 22 L 42 54 L 46 24 A 5 5 0 0 1 56 26 L 54 56 L 60 34 A 4.5 4.5 0 0 1 68 38 L 62 72 L 74 58 A 5 5 0 0 1 82 64 L 64 92 L 68 128 L 18 128 L 22 92 Z"
          fill="#facc15"
          {...ST}
        />
        <polygon points="16,120 70,120 74,134 12,134" fill="#fde047" {...ST} />
      </g>

      {/* Right yellow rubber cleaning glove */}
      <g transform="translate(158, 28) rotate(8 40 70)">
        <path
          d="M 60 68 L 66 32 A 5 5 0 0 0 56 30 L 52 56 L 50 22 A 5 5 0 0 0 40 22 L 40 54 L 36 24 A 5 5 0 0 0 26 26 L 28 56 L 22 34 A 4.5 4.5 0 0 0 14 38 L 20 72 L 8 58 A 5 5 0 0 0 0 64 L 18 92 L 14 128 L 64 128 L 60 92 Z"
          fill="#eab308"
          {...ST}
        />
        <polygon points="12,120 66,120 70,134 8,134" fill="#fde047" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'scouring pad': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={156} rx={94} ry={10} />
      {/* Coarse dark-green heavy-duty fibrous scouring pad */}
      <polygon points="66,98 164,58 242,96 144,138" fill="#16a34a" {...ST} />
      <polygon points="66,98 144,138 144,154 66,114" fill="#15803d" {...ST} />
      <polygon points="144,138 242,96 242,112 144,154" fill="#14532d" {...ST} />

      {/* Abrasive fibrous mesh texture */}
      {[96, 118, 140, 162, 184, 206].map((tx, i) => (
        <g key={tx}>
          <circle cx={tx} cy={92 + ((i % 3) - 1) * 10} r="2.2" fill="#86efac" />
          <circle cx={tx - 8} cy={104 + ((i % 2) * 8)} r="1.8" fill="#14532d" opacity="0.6" />
        </g>
      ))}
      <path d="M 96 96 L 154 72 M 118 108 L 186 80 M 138 122 L 210 92" stroke="#4ade80" strokeWidth="1.6" strokeDasharray="3 4" />
    </VocabSvgCanvas>
  ),

  sponge: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={156} rx={88} ry={10} />
      {/* Porous yellow block cellulose sponge */}
      <polygon points="72,88 162,54 234,86 144,122" fill="#fde047" {...ST} />
      <polygon points="72,88 144,122 144,152 72,118" fill="#facc15" {...ST} />
      <polygon points="144,122 234,86 234,116 144,152" fill="#eab308" {...ST} />

      {/* Signature sponge pores across faces */}
      <ellipse cx="134" cy="84" rx="7" ry="4" fill="#ca8a04" />
      <ellipse cx="164" cy="74" rx="5" ry="3" fill="#ca8a04" />
      <ellipse cx="182" cy="88" rx="8" ry="4.5" fill="#ca8a04" />
      <ellipse cx="148" cy="102" rx="6" ry="3.5" fill="#ca8a04" />
      <circle cx="98" cy="116" r="5" fill="#ca8a04" />
      <circle cx="122" cy="130" r="6" fill="#ca8a04" />
      <circle cx="174" cy="126" r="5.5" fill="#a16207" />
      <circle cx="206" cy="112" r="4.5" fill="#a16207" />
    </VocabSvgCanvas>
  ),

  'vacuum cleaner': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={108} ry={8} />
      {/* Wheeled canister vacuum body on left */}
      <path d="M 52 146 C 52 104 82 92 124 98 C 148 102 158 122 158 148 Z" fill="#ef4444" {...ST} />
      <rect x="86" y="106" width="36" height="22" rx="6" fill="#bae6fd" {...ST_THIN} />
      <circle cx="74" cy="148" r="16" fill="#1e2f47" />
      <circle cx="74" cy="148" r="7" fill="#cbd5e1" />
      <circle cx="144" cy="152" r="9" fill="#1e2f47" />
      {/* Power cord & plug behind canister */}
      <path d="M 52 138 Q 28 138 30 120 Q 32 106 44 106" fill="none" stroke="#334155" strokeWidth="2.6" />
      <rect x="42" y="101" width="8" height="10" rx="2" fill="#1e2f47" />

      {/* Flexible curved hose + telescopic metal wand + floor head */}
      <path
        d="M 152 120 C 176 112 162 42 192 40 C 206 40 212 52 214 68"
        fill="none"
        stroke="#475569"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <line x1="214" y1="68" x2="236" y2="150" stroke="#94a3b8" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 208 150 L 268 150 L 272 160 L 204 160 Z" fill="#1e2f47" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 4: Trash, recycling, errands, and pets (9 terms)
     ======================================================================== */

  recycling: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={68} ry={8} />
      <circle cx="152" cy="94" r="60" fill="#dcfce7" stroke="#86efac" strokeWidth="2" />
      {/* Rotating 3-arrow recycling loop */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 94px' }}>
        <RecycleEmblem cx={152} cy={94} r={44} color="#16a34a" strokeWidth={7} />
      </g>
      {/* Green leaf sprout at center */}
      <path
        d="M 152 108 L 152 86 M 152 96 Q 136 86 140 74 Q 154 78 152 96 Z M 152 92 Q 168 82 164 70 Q 150 74 152 92 Z"
        fill="#22c55e"
        stroke="#15803d"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  'recycling bin': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={168} rx={72} ry={9} />
      {/* Clean sorted recyclables peeking out the top */}
      {/* Plastic water bottle */}
      <rect x="114" y="34" width="18" height="36" rx="5" transform="rotate(-12 123 52)" fill="#bae6fd" {...ST_THIN} />
      <rect x="116" y="26" width="10" height="8" rx="2" transform="rotate(-12 121 30)" fill="#2563eb" {...ST_THIN} />
      {/* Folded cardboard flap */}
      <polygon points="142,26 176,32 170,68 136,64" fill="#d97706" {...ST_THIN} />
      {/* Tin/aluminum can */}
      <rect x="174" y="40" width="20" height="28" rx="4" transform="rotate(14 184 54)" fill="#e2e8f0" {...ST_THIN} />

      {/* Blue recycling bin with white 3-arrow emblem */}
      <polygon points="94,64 210,64 196,162 108,162" fill="#2563eb" {...ST} />
      <rect x="86" y="56" width="132" height="12" rx="5" fill="#3b82f6" {...ST} />
      <RecycleEmblem cx={152} cy={114} r={22} color="#ffffff" strokeWidth={4} />
    </VocabSvgCanvas>
  ),

  'take out the trash': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sidewalk & curb */}
      <rect x="0" y="148" width="304" height="44" fill="#e2e8f0" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#94a3b8" strokeWidth="2" />

      {/* House doorway on left */}
      <rect x="20" y="36" width="54" height="112" rx="4" fill="#fef3c7" {...ST} />
      <rect x="28" y="46" width="38" height="102" fill="#b47b4c" {...ST_THIN} />
      <circle cx="58" cy="98" r="3" fill="#fbbf24" />

      {/* Tied trash bag being carried outdoors to the right */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 118 82 L 142 82 C 158 96 164 118 160 134 C 156 144 104 144 100 134 C 96 118 102 96 118 82 Z" fill="#334155" {...ST} />
        <polygon points="120,82 114,68 130,74 144,68 140,82" fill="#475569" {...ST_THIN} />
        <rect x="118" y="79" width="24" height="5" rx="2.5" fill="#f97316" />
        {/* Carrying hand */}
        <circle cx="130" cy="68" r="7" fill="#fbd3b4" {...ST_THIN} />
      </g>
      <DirectionArrow x1={88} y1={56} x2={182} y2={56} color="#285bcc" width={3.2} head={8} />

      {/* Curbside wheeled outdoor trash bin with raised lid on right */}
      <polygon points="210,82 268,82 260,154 218,154" fill="#475569" {...ST} />
      <line x1="198" y1="54" x2="266" y2="80" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      <circle cx="258" cy="154" r="10" fill="#1e2f47" />
      <circle cx="258" cy="154" r="4" fill="#cbd5e1" />
    </VocabSvgCanvas>
  ),

  trash: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={164} rx={94} ry={9} />
      {/* Open wire/metal wastebasket */}
      <polygon points="92,76 176,76 166,158 102,158" fill="#cbd5e1" {...ST} />
      <line x1="114" y1="78" x2="118" y2="156" stroke="#94a3b8" strokeWidth="2" />
      <line x1="134" y1="78" x2="134" y2="156" stroke="#94a3b8" strokeWidth="2" />
      <line x1="154" y1="78" x2="150" y2="156" stroke="#94a3b8" strokeWidth="2" />

      {/* Overflowing discarded items: banana peel, apple core, crumpled paper, crushed cup */}
      {/* Crumpled paper balls */}
      <polygon points="98,66 112,56 124,64 118,76 102,76" fill="#ffffff" {...ST_THIN} />
      <polygon points="190,138 206,132 214,144 204,156 188,152" fill="#f1f5f9" {...ST_THIN} />
      {/* Yellow banana peel draped over rim */}
      <path d="M 142 54 C 156 54 166 68 164 88 C 154 78 148 72 142 66 C 134 74 128 84 122 86 C 122 68 130 54 142 54 Z" fill="#fde047" {...ST_THIN} />
      {/* Apple core */}
      <path d="M 226 126 L 242 126 C 236 136 236 146 242 156 L 226 156 C 232 146 232 136 226 126 Z" fill="#fef3c7" {...ST_THIN} />
      <path d="M 224 124 L 244 124" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <path d="M 224 156 L 244 156" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <line x1="234" y1="118" x2="236" y2="124" stroke="#78350f" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'feed the pets': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} />
      {/* Happy geometric puppy sitting on the left */}
      {/* Wagging tail */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '62px 134px' }}>
        <path d="M 62 134 Q 42 118 46 102" fill="none" stroke="#b47b4c" strokeWidth="7" strokeLinecap="round" />
      </g>
      {/* Dog body & head */}
      <ellipse cx="86" cy="134" rx="26" ry="24" fill="#d97706" {...ST} />
      <rect x="74" y="142" width="10" height="20" rx="5" fill="#d97706" {...ST_THIN} />
      <rect x="96" y="142" width="10" height="20" rx="5" fill="#d97706" {...ST_THIN} />
      <circle cx="102" cy="96" r="22" fill="#f59e0b" {...ST} />
      {/* Floppy ear, eye & nose */}
      <ellipse cx="86" cy="98" rx="8" ry="15" transform="rotate(14 86 98)" fill="#92400e" {...ST_THIN} />
      <circle cx="110" cy="92" r="3" fill="#1e2f47" />
      <circle cx="122" cy="98" r="4" fill="#1e2f47" />
      <rect x="88" y="114" width="26" height="6" rx="3" fill="#ef4444" {...ST_THIN} />

      {/* Pet food bowl on mat */}
      <ellipse cx="182" cy="160" rx="44" ry="8" fill="#bae6fd" />
      <polygon points="154,136 210,136 218,158 146,158" fill="#2563eb" {...ST} />
      <ellipse cx="182" cy="136" rx="28" ry="7" fill="#78350f" {...ST} />

      {/* Scoop pouring kibble pellets into the bowl */}
      <g transform="translate(198, 42) rotate(-28)">
        <path d="M 0 24 L 38 14 L 42 42 L 6 44 Z" fill="#fb7185" {...ST} />
        <rect x="38" y="22" width="22" height="8" rx="4" fill="#f43f5e" {...ST_THIN} />
      </g>
      <circle cx="184" cy="94" r="3.5" fill="#78350f" className="vv-anim-drip" />
      <circle cx="176" cy="108" r="3.5" fill="#92400e" className="vv-anim-rain" />
      <circle cx="188" cy="116" r="3.5" fill="#78350f" className="vv-anim-rain-2" />
    </VocabSvgCanvas>
  ),

  'go to the shops': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sidewalk */}
      <rect x="0" y="150" width="304" height="42" fill="#e2e8f0" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#94a3b8" strokeWidth="2" />

      {/* High-street row of TWO cozy boutique shops on right */}
      {/* Shop 1: green striped awning */}
      <rect x="136" y="54" width="70" height="96" rx="3" fill="#fef3c7" {...ST} />
      <polygon points="132,54 210,54 214,74 128,74" fill="#16a34a" {...ST} />
      <rect x="158" y="60" width="14" height="14" fill="#ffffff" />
      <rect x="186" y="60" width="14" height="14" fill="#ffffff" />
      <rect x="146" y="96" width="28" height="32" rx="3" fill="#bae6fd" {...ST_THIN} />
      <rect x="180" y="96" width="18" height="54" rx="2" fill="#b47b4c" {...ST_THIN} />

      {/* Shop 2: coral awning right next door */}
      <rect x="206" y="44" width="76" height="106" rx="3" fill="#ffe4e6" {...ST} />
      <polygon points="204,44 286,44 290,66 202,66" fill="#ef4444" {...ST} />
      <rect x="224" y="50" width="16" height="16" fill="#ffffff" />
      <rect x="256" y="50" width="16" height="16" fill="#ffffff" />
      <rect x="216" y="88" width="32" height="36" rx="3" fill="#bae6fd" {...ST_THIN} />
      <rect x="254" y="92" width="20" height="58" rx="2" fill="#2563eb" {...ST_THIN} />

      {/* Person with tote bag walking toward the shops */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="58" cy="88" r="10" fill="#fbd3b4" {...ST} />
        <path d="M 48 102 L 68 102 L 72 132 L 44 132 Z" fill="#3b82f6" {...ST} />
        <line x1="52" y1="132" x2="46" y2="150" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="64" y1="132" x2="72" y2="150" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
        {/* Tote bag */}
        <rect x="68" y="116" width="18" height="20" rx="3" fill="#fbbf24" {...ST_THIN} />
        <path d="M 72 116 A 5 6 0 0 1 82 116" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      <DirectionArrow x1={88} y1={112} x2={122} y2={112} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'go to the store': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <rect x="0" y="150" width="304" height="42" fill="#cbd5e1" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#64748b" strokeWidth="2" />

      {/* Large standalone grocery/retail store building on right */}
      <rect x="148" y="48" width="134" height="102" rx="4" fill="#ffffff" {...ST} />
      <rect x="144" y="38" width="142" height="16" rx="4" fill="#2563eb" {...ST} />
      {/* Cart icon badge on roof fascia */}
      <circle cx="215" cy="36" r="15" fill="#fbbf24" {...ST} />
      <path d="M 207 31 L 210 31 L 213 39 L 221 39 L 223 33 L 211 33" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Sliding glass entrance doors & windows */}
      <rect x="160" y="88" width="30" height="42" rx="3" fill="#bae6fd" {...ST_THIN} />
      <rect x="198" y="84" width="36" height="66" fill="#dbeafe" {...ST_THIN} />
      <line x1="216" y1="84" x2="216" y2="150" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="242" y="88" width="30" height="42" rx="3" fill="#bae6fd" {...ST_THIN} />

      {/* Shopper pushing cart toward the store */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="48" cy="90" r="9" fill="#fbd3b4" {...ST} />
        <path d="M 40 102 L 56 102 L 58 130 L 38 130 Z" fill="#0d9488" {...ST} />
        <line x1="44" y1="130" x2="38" y2="150" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <line x1="52" y1="130" x2="58" y2="150" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        {/* Shopping cart */}
        <path d="M 58 114 L 66 114 L 70 134 L 94 134 L 98 118 L 68 118" fill="none" stroke="#334155" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="73" cy="144" r="4" fill="#1e2f47" />
        <circle cx="91" cy="144" r="4" fill="#1e2f47" />
      </g>
      <DirectionArrow x1={106} y1={116} x2={138} y2={116} color="#2563eb" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  shop: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />
      {/* Charming small boutique shopfront */}
      <rect x="76" y="34" width="152" height="130" rx="6" fill="#ffffff" {...ST} />
      <rect x="72" y="28" width="160" height="12" rx="4" fill="#85532c" {...ST} />

      {/* Red-and-white scalloped fabric awning */}
      {[76, 106, 136, 166, 196].map((ax, i) => (
        <path
          key={ax}
          d={`M ${ax} 44 L ${ax + 30} 44 L ${ax + 30} 68 A 15 10 0 0 1 ${ax} 68 Z`}
          fill={i % 2 === 0 ? '#ef4444' : '#ffffff'}
          {...ST}
        />
      ))}

      {/* Boutique display window on left with goods */}
      <rect x="90" y="88" width="68" height="50" rx="4" fill="#bae6fd" {...ST} />
      <polygon points="104,138 122,138 118,120 108,120" fill="#fbbf24" {...ST_THIN} />
      <circle cx="140" cy="126" r="9" fill="#fb7185" {...ST_THIN} />
      <rect x="86" y="138" width="76" height="6" rx="2" fill="#b47b4c" {...ST_THIN} />

      {/* Wooden shop door on right */}
      <rect x="174" y="88" width="38" height="76" rx="3" fill="#0d9488" {...ST} />
      <rect x="182" y="96" width="22" height="28" rx="2" fill="#ccfbf1" {...ST_THIN} />
      <circle cx="180" cy="132" r="2.8" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  store: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />
      {/* Wide modern retail/supermarket store building */}
      <rect x="44" y="52" width="216" height="112" rx="6" fill="#f8fafc" {...ST} />
      <rect x="38" y="38" width="228" height="20" rx="5" fill="#285bcc" {...ST} />

      {/* Central shopping basket sign emblem (zero text) */}
      <rect x="124" y="24" width="56" height="28" rx="8" fill="#fbbf24" {...ST} />
      <polygon points="138,38 166,38 162,48 142,48" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 144 38 L 148 30 M 160 38 L 156 30" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Automatic double glass sliding doors in center */}
      <rect x="120" y="86" width="64" height="78" fill="#bae6fd" {...ST} />
      <line x1="152" y1="86" x2="152" y2="164" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Wide display windows on both flanks showing stocked aisles */}
      <rect x="58" y="88" width="48" height="52" rx="4" fill="#dbeafe" {...ST} />
      <line x1="64" y1="108" x2="100" y2="108" stroke="#60a5fa" strokeWidth="3" />
      <line x1="64" y1="124" x2="100" y2="124" stroke="#60a5fa" strokeWidth="3" />

      <rect x="198" y="88" width="48" height="52" rx="4" fill="#dbeafe" {...ST} />
      <line x1="204" y1="108" x2="240" y2="108" stroke="#60a5fa" strokeWidth="3" />
      <line x1="204" y1="124" x2="240" y2="124" stroke="#60a5fa" strokeWidth="3" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
