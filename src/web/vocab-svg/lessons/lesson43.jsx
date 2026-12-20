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
   Lesson 43: Workplace skills and abilities (53 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   ========================================================================== */

function CheckBadge({ cx, cy, r = 13, fill = '#16a34a', stroke = '#1e2f47' }) {
  const s = r * 0.46
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="2.2" />
      <path
        d={`M ${cx - s} ${cy + s * 0.05} L ${cx - s * 0.18} ${cy + s * 0.78} L ${cx + s * 1.05} ${cy - s * 0.68}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={Math.max(2, r * 0.22)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function GearWheel({ cx, cy, r = 18, teeth = 8, fill = '#3b82f6', holeFill = '#ffffff', className = '' }) {
  const outer = r + 4.5
  const toothPts = Array.from({ length: teeth }, (_, i) => {
    const a = (i * Math.PI * 2) / teeth
    const da = Math.PI / (teeth * 2.3)
    const x1 = cx + Math.cos(a - da) * r
    const y1 = cy + Math.sin(a - da) * r
    const x2 = cx + Math.cos(a - da * 0.65) * outer
    const y2 = cy + Math.sin(a - da * 0.65) * outer
    const x3 = cx + Math.cos(a + da * 0.65) * outer
    const y3 = cy + Math.sin(a + da * 0.65) * outer
    const x4 = cx + Math.cos(a + da) * r
    const y4 = cy + Math.sin(a + da) * r
    return `${i === 0 ? 'M' : 'L'} ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} L ${x4.toFixed(1)} ${y4.toFixed(1)}`
  }).join(' ')
  return (
    <g
      className={className ? `vv-pivot ${className}` : undefined}
      style={className ? { transformOrigin: `${cx}px ${cy}px` } : undefined}
    >
      <path d={`${toothPts} Z`} fill={fill} stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={r * 0.42} fill={holeFill} stroke="#1e2f47" strokeWidth="2" />
    </g>
  )
}

function LightbulbIcon({ cx, cy, r = 18, glow = '#fef08a', bulb = '#fbbf24' }) {
  return (
    <g>
      <circle cx={cx} cy={cy - 2} r={r * 1.45} fill={glow} opacity="0.5" className="vv-box vv-anim-rays" />
      <path
        d={`M ${cx - r * 0.52} ${cy + r * 0.68} C ${cx - r * 0.56} ${cy + r * 0.25} ${cx - r} ${cy + r * 0.05} ${cx - r} ${cy - r * 0.35} A ${r} ${r} 0 1 1 ${cx + r} ${cy - r * 0.35} C ${cx + r} ${cy + r * 0.05} ${cx + r * 0.56} ${cy + r * 0.25} ${cx + r * 0.52} ${cy + r * 0.68} Z`}
        fill={bulb}
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d={`M ${cx - r * 0.52} ${cy - r * 0.55} A ${r * 0.64} ${r * 0.64} 0 0 1 ${cx + r * 0.16} ${cy - r * 0.92}`}
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.8"
      />
      <rect
        x={cx - r * 0.44}
        y={cy + r * 0.68}
        width={r * 0.88}
        height={r * 0.42}
        rx="3"
        fill="#cbd5e1"
        stroke="#1e2f47"
        strokeWidth="2"
      />
      <path
        d={`M ${cx - r * 0.26} ${cy + r * 1.1} A ${r * 0.26} ${r * 0.22} 0 0 0 ${cx + r * 0.26} ${cy + r * 1.1}`}
        fill="#64748b"
        stroke="#1e2f47"
        strokeWidth="2"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Personal qualities (27 terms)
     ======================================================================== */

  'accurate': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={144} cy={172} rx={78} ry={8} />
      {/* Wooden easel legs */}
      <line x1="116" y1="126" x2="96" y2="170" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="172" y1="126" x2="192" y2="170" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="144" y1="132" x2="144" y2="168" stroke="#b47b4c" strokeWidth="4.5" strokeLinecap="round" />
      {/* Concentric archery target */}
      <circle cx="144" cy="90" r="56" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.8" />
      <circle cx="144" cy="90" r="44" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="144" cy="90" r="31" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="144" cy="90" r="18" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="144" cy="90" r="7" fill="#dc2626" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Pulse highlight at dead-center bullseye */}
      <circle cx="144" cy="90" r="16" fill="none" stroke="#fde047" strokeWidth="3" className="vv-box vv-anim-pulse-ring" />
      {/* Precision arrow shaft + fletching right in the bullseye */}
      <g>
        <line x1="144" y1="90" x2="238" y2="38" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="144,90 155,79 159,87" fill="#1e2f47" />
        <polygon points="224,46 238,30 245,35 232,50" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="228,50 247,43 243,52 225,57" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      </g>
      {/* Second tightly grouped arrow */}
      <g>
        <line x1="147" y1="93" x2="246" y2="62" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <polygon points="234,66 248,54 253,60 240,70" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.7" strokeLinejoin="round" />
      </g>
      <StarFourPoint cx={82} cy={42} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <CheckBadge cx={238} cy={136} r={16} />
    </VocabSvgCanvas>
  ),

  'adaptability': (uid) => (
    <VocabSvgCanvas bg="#eef4fb">
      <defs>
        <clipPath id={`${uid}-zones`}>
          <rect x="22" y="24" width="260" height="144" rx="16" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={174} rx={116} ry={7} />
      {/* Three distinct climate/context panels */}
      <g clipPath={`url(#${uid}-zones)`}>
        <rect x="22" y="24" width="87" height="144" fill="#fef3c7" />
        <rect x="109" y="24" width="86" height="144" fill="#dbeafe" />
        <rect x="195" y="24" width="87" height="144" fill="#ede9fe" />
        {/* Panel dividers */}
        <line x1="109" y1="24" x2="109" y2="168" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="195" y1="24" x2="195" y2="168" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
        {/* Context cues at top of each zone */}
        <SunWithRays cx={65} cy={50} r={11} rayLen={5} />
        <g>
          <path d="M 136 52 A 10 10 0 0 1 154 46 A 12 12 0 0 1 172 54 L 136 54 Z" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.8" />
          <line x1="145" y1="60" x2="142" y2="68" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain" />
          <line x1="160" y1="60" x2="157" y2="68" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rain-2" />
        </g>
        <g>
          <StarFourPoint cx={238} cy={46} r={9} fill="#a855f7" className="vv-anim-twinkle" />
          <circle cx="254" cy="56" r="3" fill="#7c3aed" />
          <circle cx="222" cy="56" r="3" fill="#7c3aed" />
        </g>
      </g>
      <rect x="22" y="24" width="260" height="144" rx="16" fill="none" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Smooth morphing forms adapting seamlessly to each zone */}
      <circle cx="65" cy="118" r="21" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" className="vv-box vv-anim-float" />
      <circle cx="59" cy="111" r="4" fill="#fef3c7" opacity="0.8" />
      <rect x="131" y="97" width="42" height="42" rx="10" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.4" className="vv-box vv-anim-float-delay" />
      <rect x="137" y="103" width="12" height="5" rx="2.5" fill="#93c5fd" />
      <polygon
        points="238,94 259,106 259,130 238,142 217,130 217,106"
        fill="#7c3aed"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
        className="vv-box vv-anim-float"
      />
      {/* Connecting transition arrows */}
      <DirectionArrow x1={91} y1={118} x2={125} y2={118} color="#1e2f47" width={2.8} head={7} className="vv-anim-slide-right" />
      <DirectionArrow x1={179} y1={118} x2={211} y2={118} color="#1e2f47" width={2.8} head={7} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'adaptable': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-cham`} x1="82" y1="92" x2="218" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      {/* Split background foliage (green) vs terracotta warm rock (orange) */}
      <path d="M 28 34 Q 96 24 152 38 L 152 162 Q 86 170 28 154 Z" fill="#dcfce7" />
      <path d="M 152 38 Q 214 24 276 34 L 276 154 Q 218 170 152 162 Z" fill="#ffedd5" />
      <line x1="152" y1="30" x2="152" y2="166" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 4" />
      {/* Leaf on left, warm sun crystal on right */}
      <path d="M 48 68 Q 42 42 70 46 Q 74 72 48 68 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
      <StarFourPoint cx={248} cy={54} r={10} fill="#f97316" className="vv-anim-twinkle" />
      {/* Perch branch spanning both halves */}
      <path d="M 38 134 Q 152 124 266 136" stroke="#85532c" strokeWidth="9" strokeLinecap="round" />
      <path d="M 38 132 Q 152 122 266 134" stroke="#b47b4c" strokeWidth="4" strokeLinecap="round" />
      {/* Color-shifting geometric chameleon */}
      <g className="vv-box vv-anim-float">
        {/* Curled spiral tail on left */}
        <path
          d="M 104 120 C 74 122 68 92 90 88 C 106 86 108 106 94 106"
          fill="none"
          stroke="#16a34a"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M 104 120 C 74 122 68 92 90 88 C 106 86 108 106 94 106"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Arched chameleon body + head */}
        <path
          d="M 98 122 C 98 74 148 62 184 74 L 216 86 C 226 92 224 112 206 116 L 106 124 Z"
          fill={`url(#${uid}-cham)`}
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Dorsal crest ridges */}
        {[120, 136, 152, 168].map((x, idx) => (
          <circle key={x} cx={x} cy={73 - (idx === 1 || idx === 2 ? 4 : 0)} r="3.5" fill="#fde047" stroke="#1e2f47" strokeWidth="1.6" />
        ))}
        {/* Gripping feet */}
        <line x1="126" y1="122" x2="120" y2="132" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="178" y1="119" x2="184" y2="131" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
        {/* Expressive turret eye + smile */}
        <circle cx="198" cy="92" r="8.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="200" cy="92" r="3.8" fill="#1e2f47" />
        <path d="M 204 107 Q 214 108 220 103" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={152} cy={48} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'ambitious': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Distant lower ridge */}
      <path d="M 0 170 L 68 118 L 132 156 L 304 192 L 0 192 Z" fill="#cbd5e1" />
      {/* Towering high mountain peak */}
      <polygon points="104,182 214,38 292,182" fill="#435b7a" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Snow cap */}
      <polygon points="214,38 188,72 201,68 214,78 226,67 238,73" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Golden summit flag + star */}
      <line x1="214" y1="38" x2="214" y2="14" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="214,15 240,22 214,29" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <StarFourPoint cx={248} cy={20} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      {/* Foreground starting ledge */}
      <path d="M 16 182 L 46 134 L 116 134 L 136 182 Z" fill="#64748b" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Climber looking & pointing up toward summit */}
      <circle cx="76" cy="96" r="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 66 134 L 70 108 L 84 108 L 88 134 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 82 112 L 104 96" stroke="#285bcc" strokeWidth="5" strokeLinecap="round" />
      {/* Ascending trajectory path */}
      <path d="M 110 104 Q 152 88 186 52" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 5" strokeLinecap="round" />
      <DirectionArrow x1={164} y1={72} x2={190} y2={46} color="#f59e0b" width={3.4} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'businesslike attitude': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={94} ry={8} />
      {/* Structured background grid card suggesting crisp professional order */}
      <rect x="34" y="28" width="236" height="136" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <line x1="168" y1="42" x2="168" y2="150" stroke="#e2e8f0" strokeWidth="2" />
      {/* Composed, upright professional on left */}
      <circle cx="102" cy="68" r="20" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Neat parted hair */}
      <path d="M 82 66 C 82 44 122 44 122 64 C 114 56 94 56 82 66 Z" fill="#1e2f47" />
      {/* Crisp glasses + focused composed expression */}
      <rect x="90" y="64" width="10" height="7" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="104" y="64" width="10" height="7" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="100" y1="67" x2="104" y2="67" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 97 78 Q 102 81 108 78" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Tailored blazer, crisp white V-shirt, crimson tie */}
      <path d="M 62 154 C 64 114 78 96 102 96 C 126 96 140 114 142 154 Z" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="90,96 102,130 114,96" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="100,98 104,98 106,124 102,130 98,124" fill="#285bcc" />
      {/* Structured agenda & briefcase checklist on right */}
      <rect x="184" y="46" width="66" height="82" rx="8" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="204" y="40" width="26" height="10" rx="4" fill="#435b7a" stroke="#1e2f47" strokeWidth="1.8" />
      {[64, 84, 104].map((y) => (
        <g key={y}>
          <path d={`M 194 ${y} L 198 ${y + 4} L 205 ${y - 4}`} stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="212" y1={y} x2="240" y2={y} stroke="#435b7a" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}
      <CheckBadge cx={242} cy={138} r={12} fill="#285bcc" />
    </VocabSvgCanvas>
  ),

  'calm': () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Breathing serene aura */}
      <circle cx="152" cy="86" r="56" fill="#99f6e4" opacity="0.45" className="vv-box vv-anim-dawn-glow" />
      <circle cx="152" cy="86" r="40" fill="#ccfbf1" opacity="0.7" />
      {/* Mirror-still water horizon + gentle ripples */}
      <rect x="0" y="142" width="304" height="50" fill="#a5f3fc" />
      <line x1="24" y1="142" x2="280" y2="142" stroke="#0d9488" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="68" y1="156" x2="236" y2="156" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" className="vv-anim-wave" />
      <line x1="104" y1="169" x2="200" y2="169" stroke="#2dd4bf" strokeWidth="1.8" strokeLinecap="round" className="vv-anim-wave-delay" />
      {/* Composed, serene figure floating gently */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="64" r="19" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 133 60 C 135 40 169 40 171 60 C 161 52 143 52 133 60 Z" fill="#1e2f47" />
        {/* Gently closed peaceful eyes + soft smile */}
        <path d="M 142 63 Q 146 67 150 63" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M 154 63 Q 158 67 162 63" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M 147 73 Q 152 77 157 73" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        {/* Relaxed shoulders + folded lotus posture */}
        <path d="M 118 134 C 120 100 134 88 152 88 C 170 88 184 100 186 134 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <ellipse cx="152" cy="134" rx="42" ry="9" fill="#115e59" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      {/* Floating lotus blossom on right */}
      <g className="vv-box vv-anim-float-delay">
        <path d="M 244 138 C 232 136 230 122 244 118 C 258 122 256 136 244 138 Z" fill="#f472b6" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 244 138 C 238 128 240 116 244 112 C 248 116 250 128 244 138 Z" fill="#fbcfe8" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'competitive': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Running track lanes */}
      <rect x="16" y="132" width="272" height="42" rx="8" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
      <line x1="22" y1="153" x2="282" y2="153" stroke="#ffffff" strokeWidth="2" strokeDasharray="10 7" />
      {/* Finish line posts & crimson tape on right */}
      <line x1="242" y1="54" x2="242" y2="168" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="266" y1="68" x2="266" y2="174" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <path d="M 242 104 Q 254 110 266 114" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
      {/* Golden trophy emblem above */}
      <g className="vv-box vv-anim-float">
        <path d="M 140 24 L 168 24 L 164 46 C 162 54 146 54 144 46 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 140 29 C 132 29 132 41 142 42" fill="none" stroke="#f59e0b" strokeWidth="2.4" />
        <path d="M 168 29 C 176 29 176 41 166 42" fill="none" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="148" y="52" width="12" height="7" rx="2" fill="#d97706" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      {/* Speed lines */}
      <line x1="28" y1="88" x2="68" y2="88" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" className="vv-anim-slide-right" />
      <line x1="22" y1="112" x2="58" y2="112" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" className="vv-anim-slide-right" />
      {/* Racer 1 (back lane, coral jersey) */}
      <g>
        <circle cx="152" cy="78" r="11" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 134 112 L 150 90 L 166 96 L 152 118 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 152 116 L 174 128 L 166 144" fill="none" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 140 114 L 118 132" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* Racer 2 lunging slightly ahead toward tape (front lane, blue jersey) */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="192" cy="86" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 172 122 L 190 98 L 208 104 L 190 128 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M 202 104 L 228 98" stroke="#fbd3b4" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 190 126 L 216 138 L 208 158" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 176 124 L 150 146" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'confident': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={172} rx={68} ry={8} />
      {/* Warm golden radiance behind shoulders */}
      <circle cx="152" cy="96" r="62" fill="#fef08a" opacity="0.65" className="vv-box vv-anim-rays" />
      <circle cx="152" cy="96" r="44" fill="#fde047" opacity="0.45" />
      {/* Tall upright hero/power-pose figure */}
      <circle cx="152" cy="54" r="20" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 132 50 C 134 30 172 30 172 50 C 162 42 142 42 132 50 Z" fill="#1e2f47" />
      {/* Bright assured eyes + warm confident grin */}
      <circle cx="145" cy="53" r="2.4" fill="#1e2f47" />
      <circle cx="159" cy="53" r="2.4" fill="#1e2f47" />
      <path d="M 144 62 Q 152 69 160 62 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Broad shoulders + hands confidently on hips */}
      <path
        d="M 118 82 L 186 82 L 176 144 L 128 144 Z"
        fill="#285bcc"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Left & right bent arms on hips */}
      <path d="M 120 86 L 96 110 L 124 126" fill="none" stroke="#285bcc" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 120 86 L 96 110 L 124 126" fill="none" stroke="#1e2f47" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 184 86 L 208 110 L 180 126" fill="none" stroke="#285bcc" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 184 86 L 208 110 L 180 126" fill="none" stroke="#1e2f47" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Star emblem on chest */}
      <StarFourPoint cx={152} cy={106} r={11} fill="#fbbf24" />
      {/* Legs planted firmly */}
      <line x1="138" y1="144" x2="132" y2="170" stroke="#1e2f47" strokeWidth="8" strokeLinecap="round" />
      <line x1="166" y1="144" x2="172" y2="170" stroke="#1e2f47" strokeWidth="8" strokeLinecap="round" />
      <StarFourPoint cx={78} cy={52} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={226} cy={58} r={8} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'creative': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={152} cy={172} rx={84} ry={8} />
      {/* Swirling rainbow paint ribbon */}
      <path d="M 64 134 C 90 52 192 36 244 88" fill="none" stroke="#ec4899" strokeWidth="12" strokeLinecap="round" opacity="0.85" />
      <path d="M 70 142 C 98 64 192 48 238 98" fill="none" stroke="#fbbf24" strokeWidth="9" strokeLinecap="round" opacity="0.9" />
      <path d="M 78 148 C 106 76 190 60 232 108" fill="none" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
      {/* Wooden artist palette on left-center */}
      <path
        d="M 54 114 C 46 78 86 58 122 72 C 154 84 162 122 136 142 C 122 152 108 142 108 130 C 108 120 96 118 88 126 C 76 138 58 132 54 114 Z"
        fill="#f5ead6"
        stroke="#1e2f47"
        strokeWidth="2.5"
      />
      <circle cx="96" cy="112" r="7" fill="#faf5ff" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="74" cy="98" r="7" fill="#ef4444" />
      <circle cx="92" cy="82" r="7" fill="#f59e0b" />
      <circle cx="116" cy="86" r="7" fill="#22c55e" />
      <circle cx="132" cy="106" r="7" fill="#3b82f6" />
      {/* Animated paintbrush sweeping upward */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '176px 132px' }}>
        <polygon points="168,144 176,148 216,84 206,78" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="205" y="72" width="12" height="10" rx="2" transform="rotate(32 211 77)" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 212 72 C 218 56 232 54 234 44 C 236 62 228 74 220 78 Z" fill="#7c3aed" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      </g>
      {/* Floating geometric spark shapes */}
      <g className="vv-box vv-anim-float">
        <polygon points="244,126 258,150 230,150" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <StarFourPoint cx={176} cy={42} r={10} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={66} cy={48} r={7} fill="#ec4899" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'determined': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Steep upward ramp */}
      <polygon points="18,176 286,106 286,176" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Glowing goal flag at top right */}
      <line x1="258" y1="113" x2="258" y2="54" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="258,56 286,66 258,76" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <StarFourPoint cx={258} cy={44} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      {/* Strong headwind gusts blowing against the climber */}
      <path d="M 232 64 L 166 64 A 7 7 0 1 1 172 52" fill="none" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 224 88 L 154 88 A 6 6 0 1 0 160 98" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave-delay" />
      {/* Resolute figure leaning forward into the wind */}
      <g>
        <circle cx="122" cy="78" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Focused determined brow + headband streaming back */}
        <path d="M 107 74 L 137 72" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 106 74 Q 88 70 78 78" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" className="vv-anim-wave" />
        <line x1="125" y1="76" x2="133" y2="79" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="129" cy="82" r="2" fill="#1e2f47" />
        <line x1="124" y1="88" x2="132" y2="87" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        {/* Forward-leaning torso + pumping arms + striding legs */}
        <path d="M 96 124 L 114 92 L 130 96 L 116 128 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M 126 100 L 146 108 L 152 98" fill="none" stroke="#285bcc" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="153" cy="96" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 116 126 L 142 126 L 146 142" fill="none" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 102 126 L 80 156" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'efficient': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={7} />
      <rect x="24" y="24" width="256" height="144" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {/* Top wasteful tangled route (muted + crossed out) */}
      <circle cx="52" cy="64" r="9" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <path
        d="M 62 64 C 92 28 114 96 92 92 C 70 88 128 34 156 76 C 182 112 206 34 236 64"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="3"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />
      <circle cx="248" cy="64" r="9" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      {/* Red X badge on tangled path */}
      <circle cx="152" cy="62" r="11" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <path d="M 148 58 L 156 66 M 156 58 L 148 66" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="40" y1="98" x2="264" y2="98" stroke="#e2e8f0" strokeWidth="1.8" />
      {/* Bottom streamlined direct express path */}
      <circle cx="52" cy="132" r="11" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="66" y1="132" x2="226" y2="132" stroke="#bbf7d0" strokeWidth="12" strokeLinecap="round" />
      <DirectionArrow x1={68} y1={132} x2={226} y2={132} color="#16a34a" width={4.5} head={10} className="vv-anim-slide-right" />
      <CheckBadge cx={248} cy={132} r={13} fill="#16a34a" />
      {/* Lightning efficiency badge on streamlined beam */}
      <polygon
        points="156,112 142,131 152,131 146,150 164,129 154,129"
        fill="#fbbf24"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'energetic': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={136} cy={170} rx={48} ry={7} />
      {/* Full-charge battery meter on right */}
      <rect x="218" y="48" width="52" height="98" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="234" y="38" width="20" height="10" rx="3" fill="#435b7a" stroke="#1e2f47" strokeWidth="2" />
      {[122, 100, 78, 56].map((y) => (
        <rect key={y} x="226" y={y} width="36" height="16" rx="4" fill="#22c55e" stroke="#15803d" strokeWidth="1.6" />
      ))}
      {/* Joyful figure leaping high with boundless energy */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="128" cy="56" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 113 52 C 116 34 144 34 144 52 Z" fill="#1e2f47" />
        <circle cx="123" cy="55" r="2.2" fill="#1e2f47" />
        <circle cx="134" cy="55" r="2.2" fill="#1e2f47" />
        <path d="M 122 63 Q 128 69 135 63" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        {/* Vibrant orange-amber top + raised V-arms */}
        <path d="M 112 76 L 144 76 L 140 116 L 116 116 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M 114 80 L 88 52" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
        <path d="M 142 80 L 168 52" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
        <circle cx="86" cy="50" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="170" cy="50" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        {/* Dynamic airborne legs */}
        <path d="M 120 116 L 100 140 L 112 152" fill="none" stroke="#1e2f47" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 136 116 L 158 136 L 148 152" fill="none" stroke="#1e2f47" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Radiating lightning bolts */}
      <polygon points="62,64 48,84 58,84 52,102 70,80 60,80" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" className="vv-box vv-anim-twinkle" />
      <polygon points="190,74 178,92 186,92 181,108 197,88 188,88" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" className="vv-box vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'fast learner': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={112} cy={168} rx={72} ry={8} />
      {/* Open knowledge book at bottom-left */}
      <path d="M 42 154 Q 76 142 110 154 L 110 104 Q 76 92 42 104 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 110 154 Q 144 142 178 154 L 178 104 Q 144 92 110 104 Z" fill="#eff6ff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="54" y1="116" x2="96" y2="112" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="54" y1="128" x2="96" y2="124" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="124" y1="112" x2="166" y2="116" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="124" y1="124" x2="166" y2="128" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
      {/* Steep accelerated mastery curve shooting upward */}
      <path d="M 110 104 C 148 102 188 86 226 36" fill="none" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" />
      <DirectionArrow x1={198} y1={68} x2={228} y2={34} color="#285bcc" width={4} head={10} className="vv-anim-slide-up" />
      {/* Speed streaks */}
      <line x1="158" y1="92" x2="184" y2="68" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-slide-up" />
      <line x1="176" y1="104" x2="202" y2="80" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-slide-up" />
      {/* Glowing lightbulb + mortarboard cap mastered at top-right */}
      <g className="vv-box vv-anim-float">
        <LightbulbIcon cx={244} cy={72} r={16} />
        {/* Graduation mortarboard atop lightbulb */}
        <polygon points="244,34 268,44 244,54 220,44" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <line x1="264" y1="45" x2="264" y2="58" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={110} cy={68} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'flexible': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Two solid anchor pillars */}
      <rect x="40" y="106" width="28" height="58" rx="6" fill="#435b7a" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="236" y="106" width="28" height="58" rx="6" fill="#435b7a" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Ghost dashed arc showing opposite flex position */}
      <path d="M 54 110 Q 152 162 250 110" fill="none" stroke="#93c5fd" strokeWidth="6" strokeDasharray="7 6" strokeLinecap="round" />
      {/* Supple, elastic cyan-blue ruler/beam flexing into a smooth high arch */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 54 110 Q 152 24 250 110"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="19"
          strokeLinecap="round"
        />
        <path
          d="M 54 110 Q 152 24 250 110"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* Ruler tick marks along curved arch */}
        {[92, 122, 152, 182, 212].map((x) => {
          const t = (x - 54) / 196
          const y = (1 - t) * (1 - t) * 110 + 2 * (1 - t) * t * 24 + t * t * 110
          return <circle key={x} cx={x} cy={y} r="2.4" fill="#ffffff" />
        })}
      </g>
      {/* Bidirectional vertical flex arrows */}
      <DirectionArrow x1={152} y1={96} x2={152} y2={76} color="#285bcc" width={3} head={7} />
      <DirectionArrow x1={152} y1={96} x2={152} y2={122} color="#285bcc" width={3} head={7} />
      <StarFourPoint cx={96} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={208} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'hardworking': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={114} ry={7} />
      {/* Warm desk surface */}
      <rect x="26" y="138" width="252" height="14" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="44" y="152" width="12" height="20" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      <rect x="248" y="152" width="12" height="20" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      {/* Articulated desk lamp shining warm beam */}
      <polygon points="68,54 38,138 112,138" fill="#fef08a" opacity="0.45" />
      <path d="M 48 138 L 42 84 L 68 54" fill="none" stroke="#435b7a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="62,46 82,58 70,68 54,56" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="36" y="132" width="24" height="6" rx="3" fill="#1e2f47" />
      {/* Diligent worker focused on laptop, rolled-up sleeves */}
      <circle cx="142" cy="70" r="17" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 125 66 C 127 46 159 46 159 66 Z" fill="#1e2f47" />
      <circle cx="137" cy="71" r="2" fill="#1e2f47" />
      <circle cx="148" cy="71" r="2" fill="#1e2f47" />
      <path d="M 138 79 Q 143 82 148 79" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Effort droplet */}
      <path d="M 165 56 C 165 56 170 63 168 67 A 3.5 3.5 0 1 1 162 67 Z" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.5" />
      <path d="M 112 138 C 114 102 126 90 142 90 C 158 90 170 102 172 138 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Open laptop on desk */}
      <polygon points="118,138 164,138 172,110 126,110" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Tall stack of completed files on right + spinning productivity gear */}
      {[124, 110, 96, 82].map((y, idx) => (
        <rect
          key={y}
          x={198 + (idx % 2) * 3}
          y={y}
          width="58"
          height="13"
          rx="3"
          fill={idx === 3 ? '#bbf7d0' : '#ffffff'}
          stroke="#1e2f47"
          strokeWidth="2"
        />
      ))}
      <GearWheel cx={228} cy={46} r={14} teeth={8} fill="#16a34a" className="vv-anim-spin" />
    </VocabSvgCanvas>
  ),

  'honest': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={116} cy={172} rx={68} ry={8} />
      {/* Sincere figure with open hand over warm heart */}
      <circle cx="108" cy="64" r="19" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 89 60 C 91 40 127 40 127 60 C 117 52 99 52 89 60 Z" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="102" cy="63" r="2.2" fill="#1e2f47" />
      <circle cx="114" cy="63" r="2.2" fill="#1e2f47" />
      <path d="M 102 72 Q 108 77 114 72" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 72 156 C 74 112 88 90 108 90 C 128 90 142 112 144 156 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Glowing honest heart badge on chest */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 116 128 C 102 118 104 104 111 104 C 114 104 116 108 116 110 C 116 108 118 104 121 104 C 128 104 130 118 116 128 Z"
          fill="#fb7185"
          stroke="#1e2f47"
          strokeWidth="2"
        />
      </g>
      {/* Forearm & hand placed sincerely over chest */}
      <path d="M 76 138 L 106 118" stroke="#2563eb" strokeWidth="10" strokeLinecap="round" />
      <circle cx="108" cy="117" r="6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      {/* Transparent truth speech bubble + balanced golden scales on right */}
      <path
        d="M 158 46 Q 158 32 172 32 L 254 32 Q 268 32 268 46 L 268 92 Q 268 106 254 106 L 182 106 L 164 118 L 168 106 Q 158 106 158 92 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Balanced scale of truth inside bubble */}
      <line x1="213" y1="46" x2="213" y2="92" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="198" y1="92" x2="228" y2="92" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="184" y1="56" x2="242" y2="56" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 184 56 L 176 74 L 192 74 Z" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M 242 56 L 234 74 L 250 74 Z" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <CheckBadge cx={244} cy={140} r={15} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'independent': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Calm ocean base */}
      <rect x="0" y="138" width="304" height="54" fill="#bae6fd" />
      <path d="M 16 154 Q 84 146 152 154 T 288 154" fill="none" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      {/* Distant clustered background group on left horizon (muted) */}
      <g opacity="0.55">
        <path d="M 28 134 L 78 134 L 70 142 L 36 142 Z" fill="#64748b" />
        <circle cx="44" cy="124" r="5" fill="#64748b" />
        <circle cx="54" cy="124" r="5" fill="#64748b" />
        <circle cx="64" cy="124" r="5" fill="#64748b" />
      </g>
      {/* Solo self-reliant navigator steering their own sailboat boldly forward */}
      <g className="vv-box vv-anim-float">
        {/* Crisp sailboat hull */}
        <polygon points="108,132 238,132 220,152 124,152" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="176" y1="34" x2="176" y2="132" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
        {/* Main sail + jib sail */}
        <path d="M 180 38 Q 226 76 224 124 L 180 124 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M 172 48 Q 140 82 138 124 L 172 124 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Confident solo captain at helm */}
        <circle cx="152" cy="106" r="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 140 132 L 144 116 L 160 116 L 164 132 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      {/* Compass rose badge at top-left showing self-direction */}
      <circle cx="64" cy="56" r="22" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <polygon points="64,38 70,56 64,52 58,56" fill="#ef4444" />
      <polygon points="64,74 70,56 64,60 58,56" fill="#435b7a" />
      <StarFourPoint cx={254} cy={48} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'innovative': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Row of conventional static grey cubes on left */}
      {[36, 74].map((x) => (
        <rect key={x} x={x} y="114" width="28" height="28" rx="4" fill="#334155" stroke="#64748b" strokeWidth="2" />
      ))}
      {/* Breakthrough transformation arrow */}
      <DirectionArrow x1={114} y1={128} x2={150} y2={108} color="#38bdf8" width={3.4} head={8} className="vv-anim-slide-right" />
      {/* Orbiting futuristic tech ring around glowing breakthrough invention */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '210px 92px' }}>
        <circle cx="210" cy="92" r="48" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="16 10" />
        <circle cx="210" cy="44" r="5" fill="#22d3ee" />
        <circle cx="210" cy="140" r="5" fill="#a855f7" />
      </g>
      {/* Hovering glowing lightbulb-rocket core */}
      <g className="vv-box vv-anim-float">
        <LightbulbIcon cx={210} cy={88} r={22} glow="#38bdf8" bulb="#fde047" />
        {/* Sleek rocket fins flanking base of lightbulb */}
        <polygon points="196,102 180,118 196,114" fill="#ec4899" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="224,102 240,118 224,114" fill="#ec4899" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <StarFourPoint cx={154} cy={46} r={9} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={268} cy={52} r={7} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'motivated': () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Ascending staircase blocks */}
      <rect x="34" y="142" width="52" height="28" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="86" y="118" width="52" height="52" rx="4" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="138" y="94" width="52" height="76" rx="4" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="190" y="70" width="66" height="100" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Glowing star goal above top step */}
      <circle cx="223" cy="38" r="20" fill="#fde047" opacity="0.45" className="vv-box vv-anim-rays" />
      <StarFourPoint cx={223} cy={38} r={14} fill="#f59e0b" className="vv-anim-twinkle" />
      {/* Driven figure striding eagerly upward */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="122" cy="54" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 110 50 C 112 36 134 36 134 50 Z" fill="#1e2f47" />
        <path d="M 108 92 L 116 68 L 130 68 L 134 92 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 128 72 L 152 58" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 128 92 L 148 94" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 114 92 L 102 116" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />
      </g>
      {/* Inner drive flame badge on left */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 60 118 C 40 118 38 92 52 78 C 50 90 58 90 58 72 C 74 84 82 118 60 118 Z"
          fill="#f97316"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M 60 116 C 51 116 50 102 59 94 C 66 102 68 116 60 116 Z" fill="#fde047" />
      </g>
    </VocabSvgCanvas>
  ),

  'organized': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={108} ry={8} />
      {/* Neat wooden shelf unit */}
      <rect x="34" y="28" width="152" height="136" rx="10" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.6" />
      <line x1="34" y1="98" x2="186" y2="98" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Top shelf: three color-coded vertical binders in crisp alignment */}
      {[
        [48, '#3b82f6', '#dbeafe'],
        [82, '#10b981', '#d1fae5'],
        [116, '#f59e0b', '#fef3c7'],
      ].map(([x, fill, label]) => (
        <g key={x}>
          <rect x={x} y="40" width="26" height="56" rx="4" fill={fill} stroke="#1e2f47" strokeWidth="2.2" />
          <rect x={x + 5} y="48" width="16" height="14" rx="2" fill={label} />
          <circle cx={x + 13} cy="82" r="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
        </g>
      ))}
      {/* Neat pencil cup on top right of shelf */}
      <rect x="152" y="64" width="22" height="32" rx="4" fill="#435b7a" stroke="#1e2f47" strokeWidth="2" />
      <line x1="158" y1="64" x2="156" y2="48" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="167" y1="64" x2="169" y2="46" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
      {/* Bottom shelf: two labeled tidy storage drawers */}
      <rect x="46" y="108" width="60" height="44" rx="6" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="66" y="124" width="20" height="7" rx="3.5" fill="#285bcc" />
      <rect x="114" y="108" width="60" height="44" rx="6" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="134" y="124" width="20" height="7" rx="3.5" fill="#16a34a" />
      {/* Crisp checklist clipboard on right */}
      <rect x="202" y="44" width="68" height="106" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="220" y="36" width="32" height="14" rx="5" fill="#435b7a" stroke="#1e2f47" strokeWidth="2" />
      {[70, 96, 122].map((y) => (
        <g key={y}>
          <CheckBadge cx={220} cy={y} r={8} fill="#16a34a" />
          <line x1="234" y1={y} x2="258" y2={y} stroke="#435b7a" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}
      <StarFourPoint cx={266} cy={32} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'patient (personality trait)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={96} cy={170} rx={52} ry={7} />
      <GroundShadow cx={208} cy={170} rx={56} ry={7} />
      {/* Classic wooden hourglass on left */}
      <rect x="56" y="34" width="80" height="10" rx="5" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="56" y="152" width="80" height="10" rx="5" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="64" y1="44" x2="64" y2="152" stroke="#b47b4c" strokeWidth="4" />
      <line x1="128" y1="44" x2="128" y2="152" stroke="#b47b4c" strokeWidth="4" />
      {/* Glass bulbs */}
      <path
        d="M 70 44 C 70 78 92 92 96 98 C 100 92 122 78 122 44 Z"
        fill="#e0f2fe"
        stroke="#1e2f47"
        strokeWidth="2.2"
      />
      <path
        d="M 70 152 C 70 118 92 104 96 98 C 100 104 122 118 122 152 Z"
        fill="#e0f2fe"
        stroke="#1e2f47"
        strokeWidth="2.2"
      />
      {/* Golden sand in top & bottom + trickling sand grain */}
      <path d="M 78 66 Q 96 72 114 66 L 96 95 Z" fill="#f59e0b" />
      <path d="M 74 150 Q 96 128 118 150 Z" fill="#f59e0b" />
      <circle cx="96" cy="106" r="2.8" fill="#f59e0b" className="vv-anim-drip" />
      {/* Calm smiling person patiently tending a growing sprout on right */}
      <circle cx="228" cy="64" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 212 60 C 214 42 244 42 244 60 Z" fill="#1e2f47" />
      <path d="M 220 63 Q 224 66 227 63" stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M 230 63 Q 234 66 237 63" stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M 223 72 Q 228 76 234 72" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 204 140 C 206 102 216 88 228 88 C 242 88 252 102 254 140 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Terracotta pot + slowly growing green seedling */}
      <polygon points="168,132 204,132 198,162 174,162" fill="#ea580c" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="164" y="126" width="44" height="8" rx="3" fill="#c2410c" stroke="#1e2f47" strokeWidth="2" />
      <g className="vv-box vv-anim-grow">
        <line x1="186" y1="126" x2="186" y2="96" stroke="#16a34a" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M 186 110 Q 168 102 172 90 Q 186 94 186 110 Z" fill="#4ade80" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 186 104 Q 204 96 200 84 Q 186 88 186 104 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'practical': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />
      {/* Sturdy red metal toolbox on left */}
      <rect x="34" y="92" width="112" height="72" rx="8" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.6" />
      <path d="M 34 114 L 146 114" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 72 92 L 72 78 Q 72 72 78 72 L 102 72 Q 108 72 108 78 L 108 92" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="82" y="108" width="16" height="12" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      {/* Real-world functional gear plate & hex bolt on right */}
      <rect x="166" y="48" width="104" height="114" rx="12" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      <GearWheel cx={218} cy={104} r={28} teeth={10} fill="#60a5fa" holeFill="#e2e8f0" />
      {/* Hex nut at center of gear */}
      <polygon points="218,90 230,97 230,111 218,118 206,111 206,97" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Open-end wrench actively tightening hex bolt */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '218px 104px' }}>
        <rect x="138" y="97" width="68" height="14" rx="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
        <path
          d="M 202 92 A 18 18 0 1 1 202 116 L 212 112 L 212 96 Z"
          fill="#94a3b8"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </g>
      <CheckBadge cx={256} cy={46} r={13} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'professional': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={170} rx={96} ry={8} />
      {/* Structured executive leather briefcase */}
      <path d="M 118 52 L 118 36 Q 118 28 126 28 L 166 28 Q 174 28 174 36 L 174 52" fill="none" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />
      <rect x="64" y="50" width="164" height="112" rx="14" fill="#334155" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Top flap + brass buckles */}
      <path d="M 64 64 Q 64 50 78 50 L 214 50 Q 228 50 228 64 L 228 96 Q 146 108 64 96 Z" fill="#475569" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="102" y="88" width="16" height="20" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <rect x="174" y="88" width="16" height="20" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      {/* Gold certification ribbon badge */}
      <g className="vv-box vv-anim-float">
        <polygon points="240,78 232,108 242,102 248,110 252,82" fill="#2563eb" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="256,78 264,108 254,102 248,110 244,82" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="248" cy="68" r="20" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="248" cy="68" r="13" fill="#fde68a" stroke="#b45309" strokeWidth="1.6" />
        <StarFourPoint cx={248} cy={68} r={8} fill="#d97706" />
      </g>
      {/* Sleek fountain pen angled on left */}
      <g transform="rotate(-24 52 122)">
        <rect x="46" y="76" width="11" height="68" rx="5" fill="#1e2f47" />
        <rect x="46" y="108" width="11" height="5" fill="#fbbf24" />
        <polygon points="46,144 57,144 51.5,160" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'professional attributes': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Connecting constellation lines from central professional to 4 attribute badges */}
      <line x1="152" y1="98" x2="64" y2="52" stroke="#94a3b8" strokeWidth="2.4" strokeDasharray="5 4" />
      <line x1="152" y1="98" x2="240" y2="52" stroke="#94a3b8" strokeWidth="2.4" strokeDasharray="5 4" />
      <line x1="152" y1="98" x2="64" y2="144" stroke="#94a3b8" strokeWidth="2.4" strokeDasharray="5 4" />
      <line x1="152" y1="98" x2="240" y2="144" stroke="#94a3b8" strokeWidth="2.4" strokeDasharray="5 4" />
      {/* Central professional bust */}
      <circle cx="152" cy="98" r="42" fill="#ffffff" stroke="#285bcc" strokeWidth="3" />
      <circle cx="152" cy="84" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 138 81 C 140 66 164 66 164 81 Z" fill="#1e2f47" />
      <path d="M 126 128 C 128 106 138 98 152 98 C 166 98 176 106 178 128 Z" fill="#1e2f47" />
      <polygon points="145,98 152,118 159,98" fill="#ffffff" />
      <polygon points="150,100 154,100 155,116 152,120 149,116" fill="#285bcc" />
      {/* Attribute 1 (top-left): Timeliness clock badge */}
      <g className="vv-box vv-anim-float">
        <circle cx="64" cy="52" r="22" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="64" cy="52" r="13" fill="#ffffff" stroke="#285bcc" strokeWidth="2" />
        <path d="M 64 44 L 64 52 L 70 52" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Attribute 2 (top-right): Integrity shield badge */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="240" cy="52" r="22" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 240 38 L 252 43 L 250 56 C 248 62 240 66 240 66 C 240 66 232 62 230 56 L 228 43 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 236 52 L 239 55 L 245 48" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Attribute 3 (bottom-left): Skill gear badge */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="64" cy="144" r="22" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.2" />
        <GearWheel cx={64} cy={144} r={10} teeth={6} fill="#f59e0b" holeFill="#fef3c7" />
      </g>
      {/* Attribute 4 (bottom-right): Courtesy heart badge */}
      <g className="vv-box vv-anim-float">
        <circle cx="240" cy="144" r="22" fill="#fce7f3" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 240 154 C 228 144 230 134 236 134 C 239 134 240 137 240 139 C 240 137 241 134 244 134 C 250 134 252 144 240 154 Z" fill="#ec4899" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'punctual': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={102} cy={170} rx={58} ry={8} />
      {/* Large crisp 9:00 wall clock with green on-time sector */}
      <AnalogClockDial
        cx={102}
        cy={94}
        r={54}
        hourAngle={-90}
        minuteAngle={0}
        rimColor="#16a34a"
        sectorStart={-30}
        sectorEnd={0}
        sectorFill="rgba(22, 163, 74, 0.22)"
      />
      {/* Smiling person arriving right on the mark on right */}
      <circle cx="220" cy="64" r="17" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 203 60 C 205 42 237 42 237 60 Z" fill="#1e2f47" />
      <circle cx="214" cy="63" r="2.2" fill="#1e2f47" />
      <circle cx="226" cy="63" r="2.2" fill="#1e2f47" />
      <path d="M 214 72 Q 220 77 226 72" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 194 148 C 196 106 206 90 220 90 C 234 90 244 106 246 148 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Briefcase in hand */}
      <rect x="238" y="128" width="28" height="22" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      {/* Pulsing green exact-arrival checkmark */}
      <circle cx="176" cy="48" r="18" fill="#4ade80" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <CheckBadge cx={176} cy={48} r={14} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'reliable': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Moving ocean waves below that fail to shake the solid shield-anchor */}
      <rect x="0" y="140" width="304" height="52" fill="#93c5fd" />
      <path d="M 12 140 Q 52 128 92 140 T 172 140 T 252 140 T 304 140" fill="none" stroke="#1d4ed8" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-wave" />
      {/* Heavy-duty steel shield resting unshakeably */}
      <path
        d="M 152 30 L 214 50 L 208 112 C 202 144 152 168 152 168 C 152 168 102 144 96 112 L 90 50 Z"
        fill="#285bcc"
        stroke="#1e2f47"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M 152 40 L 202 56 L 197 109 C 192 135 152 156 152 156 C 152 156 112 135 107 109 L 102 56 Z"
        fill="#3b82f6"
      />
      {/* Anchor emblem inside shield */}
      <circle cx="152" cy="64" r="8" fill="none" stroke="#ffffff" strokeWidth="3.2" />
      <line x1="152" y1="72" x2="152" y2="132" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="134" y1="86" x2="170" y2="86" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M 124 112 A 28 24 0 0 0 180 112" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      {/* Three golden trust stars */}
      <StarFourPoint cx={62} cy={58} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={242} cy={58} r={9} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <CheckBadge cx={212} cy={142} r={14} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'responsible': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={88} ry={7} />
      {/* Glowing entrusted orb (earth/project stewardship) floating safely above cupped hands */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="76" r="42" fill="#dbeafe" opacity="0.65" />
        <circle cx="152" cy="76" r="32" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.5" />
        <path d="M 134 60 Q 150 66 146 84 Q 140 98 152 104 L 128 96 Z" fill="#4ade80" />
        <path d="M 162 56 Q 178 64 174 88 Q 166 96 160 84 Z" fill="#22c55e" />
        <path d="M 132 58 A 24 24 0 0 1 158 50" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      </g>
      {/* Two protective, accountable cupped hands + blazer cuffs */}
      {/* Left sleeve & cupped palm */}
      <polygon points="44,158 76,128 94,146 64,174" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path
        d="M 80 132 C 96 116 124 126 146 132 C 148 140 136 146 112 144 L 90 144 Z"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Right sleeve & cupped palm */}
      <polygon points="260,158 228,128 210,146 240,174" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path
        d="M 224 132 C 208 116 180 126 158 132 C 156 140 168 146 192 144 L 214 144 Z"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Golden key of accountability badge */}
      <circle cx="234" cy="54" r="10" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="234" cy="54" r="3.5" fill="#f4f8fd" />
      <line x1="244" y1="54" x2="266" y2="54" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="258" y1="54" x2="258" y2="62" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="265" y1="54" x2="265" y2="62" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Communication and working with others (10 terms)
     ======================================================================== */

  'communication': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={74} cy={170} rx={44} ry={7} />
      <GroundShadow cx={230} cy={170} rx={44} ry={7} />
      {/* Left speaker bust */}
      <circle cx="68" cy="96" r="18" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 50 92 C 52 72 86 72 86 92 Z" fill="#1e2f47" />
      <circle cx="75" cy="95" r="2.2" fill="#1e2f47" />
      <path d="M 73 103 Q 78 107 82 103" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 40 162 C 42 126 54 116 68 116 C 82 116 94 126 96 162 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Right listener/responder bust */}
      <circle cx="236" cy="96" r="18" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 218 92 C 218 72 252 72 254 92 Z" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="229" cy="95" r="2.2" fill="#1e2f47" />
      <path d="M 222 103 Q 226 107 231 103" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 208 162 C 210 126 222 116 236 116 C 250 116 262 126 264 162 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Top blue outgoing speech bubble */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 96 36 Q 96 24 108 24 L 174 24 Q 186 24 186 36 L 186 64 Q 186 76 174 76 L 114 76 L 98 86 L 102 76 Q 96 76 96 64 Z"
          fill="#dbeafe"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <line x1="112" y1="44" x2="168" y2="44" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
        <line x1="112" y1="56" x2="152" y2="56" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Bottom amber reply speech bubble */}
      <g className="vv-box vv-anim-float-delay">
        <path
          d="M 118 98 Q 118 86 130 86 L 196 86 Q 208 86 208 98 L 208 124 Q 208 136 196 136 L 202 146 L 186 136 L 130 136 Q 118 136 118 124 Z"
          fill="#fef3c7"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <circle cx="144" cy="111" r="4" fill="#d97706" />
        <circle cx="163" cy="111" r="4" fill="#d97706" />
        <circle cx="182" cy="111" r="4" fill="#d97706" />
      </g>
      {/* Bidirectional exchange arrows */}
      <DirectionArrow x1={190} y1={50} x2={212} y2={50} color="#285bcc" width={2.8} head={6} className="vv-anim-slide-right" />
      <DirectionArrow x1={114} y1={112} x2={92} y2={112} color="#d97706" width={2.8} head={6} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'customer service': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={114} ry={7} />
      {/* Service desk counter */}
      <rect x="28" y="142" width="248" height="24" rx="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="24" y="134" width="256" height="10" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Friendly support agent with headset & mic */}
      <circle cx="122" cy="70" r="21" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 101 66 C 103 42 141 42 143 66 Z" fill="#1e2f47" />
      {/* Headset band, earcup & boom mic */}
      <path d="M 98 68 A 24 24 0 0 1 146 68" fill="none" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
      <rect x="93" y="62" width="8" height="16" rx="4" fill="#1e2f47" />
      <path d="M 97 76 Q 104 88 118 84" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="120" cy="84" r="3.2" fill="#16a34a" />
      {/* Warm eyes + welcoming smile */}
      <circle cx="115" cy="68" r="2.2" fill="#1e2f47" />
      <circle cx="129" cy="68" r="2.2" fill="#1e2f47" />
      <path d="M 115 76 Q 122 81 129 76" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 88 134 C 90 102 104 92 122 92 C 140 92 154 102 156 134 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Service bell on counter */}
      <path d="M 52 134 A 14 14 0 0 1 80 134 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="66" cy="117" r="3" fill="#1e2f47" />
      {/* Helpful support speech bubble with 5-star care */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 172 42 Q 172 30 184 30 L 258 30 Q 270 30 270 42 L 270 86 Q 270 98 258 98 L 194 98 L 176 110 L 180 98 Q 172 98 172 86 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <StarFourPoint cx={198} cy={58} r={8} fill="#fbbf24" />
        <StarFourPoint cx={221} cy={58} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
        <StarFourPoint cx={244} cy={58} r={8} fill="#fbbf24" />
        <path d="M 196 76 Q 221 86 246 76" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'customer-focused': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Concentric focus rings centered squarely on the customer */}
      <circle cx="152" cy="96" r="58" fill="#dbeafe" opacity="0.6" />
      <circle cx="152" cy="96" r="52" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeDasharray="6 5" className="vv-box vv-anim-pulse-ring" />
      {/* Crisp viewfinder focus brackets framing the customer */}
      <path d="M 96 56 L 96 40 L 112 40" fill="none" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 208 56 L 208 40 L 192 40" fill="none" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 96 136 L 96 152 L 112 152" fill="none" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 208 136 L 208 152 L 192 152" fill="none" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Happy customer in exact center */}
      <circle cx="152" cy="80" r="18" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 134 76 C 136 56 168 56 170 76 Z" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="146" cy="79" r="2.2" fill="#1e2f47" />
      <circle cx="158" cy="79" r="2.2" fill="#1e2f47" />
      <path d="M 145 87 Q 152 93 159 87" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 124 136 C 126 108 138 100 152 100 C 166 100 178 108 180 136 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Inward-pointing care arrows & icons from both sides */}
      <DirectionArrow x1={48} y1={96} x2={84} y2={96} color="#ec4899" width={3.2} head={7} className="vv-anim-slide-right" />
      <path d="M 34 104 C 22 94 24 84 30 84 C 33 84 34 87 34 89 C 34 87 35 84 38 84 C 44 84 46 94 34 104 Z" fill="#ec4899" stroke="#1e2f47" strokeWidth="1.8" />
      <DirectionArrow x1={256} y1={96} x2={220} y2={96} color="#16a34a" width={3.2} head={7} className="vv-anim-slide-left" />
      <CheckBadge cx={270} cy={96} r={11} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'fluent in (languages)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={82} cy={170} rx={48} ry={7} />
      {/* Confident speaker on left */}
      <circle cx="76" cy="84" r="19" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 57 80 C 59 58 95 58 95 80 Z" fill="#1e2f47" />
      <circle cx="82" cy="83" r="2.2" fill="#1e2f47" />
      <path d="M 79 92 Q 85 96 90 91" stroke="#1e2f47" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 46 160 C 48 122 60 106 76 106 C 92 106 104 122 106 160 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Smooth flowing wave ribbons linking multilingual speech bubbles */}
      <path d="M 104 92 C 138 78 168 112 214 96" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" className="vv-anim-wave" />
      {/* Globe emblem on right */}
      <circle cx="242" cy="126" r="28" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.3" />
      <ellipse cx="242" cy="126" rx="13" ry="28" fill="none" stroke="#285bcc" strokeWidth="1.8" />
      <line x1="214" y1="126" x2="270" y2="126" stroke="#285bcc" strokeWidth="1.8" />
      {/* Three distinct script bubbles floating effortlessly */}
      <g className="vv-box vv-anim-float">
        <rect x="118" y="28" width="52" height="38" rx="12" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="144" y="53" textAnchor="middle" fill="#b45309" fontSize="20" fontWeight="800">あ</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="184" y="42" width="52" height="38" rx="12" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="210" y="67" textAnchor="middle" fill="#15803d" fontSize="20" fontWeight="800">ñ</text>
      </g>
      <g className="vv-box vv-anim-float">
        <rect x="128" y="108" width="52" height="38" rx="12" fill="#ede9fe" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="154" y="133" textAnchor="middle" fill="#6d28d9" fontSize="19" fontWeight="800">한</text>
      </g>
    </VocabSvgCanvas>
  ),

  'interpersonal skills': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={88} cy={170} rx={44} ry={7} />
      <GroundShadow cx={216} cy={170} rx={44} ry={7} />
      {/* Warm glowing rapport arc between two people */}
      <path d="M 92 78 Q 152 28 212 78" fill="none" stroke="#f472b6" strokeWidth="4" strokeDasharray="6 5" strokeLinecap="round" />
      {/* Central empathy & rapport heart */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="58" r="22" fill="#ffffff" stroke="#ec4899" strokeWidth="2.4" />
        <path
          d="M 152 70 C 136 58 138 46 146 46 C 150 46 152 50 152 52 C 152 50 154 46 158 46 C 166 46 168 58 152 70 Z"
          fill="#ec4899"
          stroke="#1e2f47"
          strokeWidth="1.8"
        />
      </g>
      {/* Person A (left) leaning warmly with open gesture */}
      <circle cx="84" cy="90" r="18" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 66 86 C 68 66 102 66 102 86 Z" fill="#1e2f47" />
      <circle cx="91" cy="89" r="2.2" fill="#1e2f47" />
      <path d="M 88 97 Q 93 102 98 97" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 56 162 C 58 124 70 112 84 112 C 98 112 110 124 112 162 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Person B (right) smiling warmly back */}
      <circle cx="220" cy="90" r="18" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 202 86 C 202 66 236 66 238 86 Z" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="213" cy="89" r="2.2" fill="#1e2f47" />
      <path d="M 206 97 Q 211 102 216 97" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 192 162 C 194 124 206 112 220 112 C 234 112 246 124 248 162 Z" fill="#10b981" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Friendly clasping hands in the middle */}
      <path d="M 104 132 L 146 126" stroke="#3b82f6" strokeWidth="9" strokeLinecap="round" />
      <path d="M 200 132 L 158 126" stroke="#10b981" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="152" cy="126" rx="11" ry="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'negotiating': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={116} ry={7} />
      {/* Conference table */}
      <rect x="44" y="132" width="216" height="14" rx="5" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="74" y1="146" x2="74" y2="170" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      <line x1="230" y1="146" x2="230" y2="170" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      {/* Left negotiator */}
      <circle cx="68" cy="82" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 52 78 C 54 60 84 60 84 78 Z" fill="#1e2f47" />
      <path d="M 44 132 C 46 106 56 100 68 100 C 80 100 90 106 92 132 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Right negotiator */}
      <circle cx="236" cy="82" r="16" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 220 78 C 220 60 250 60 252 78 Z" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 212 132 C 214 106 224 100 236 100 C 248 100 258 106 260 132 Z" fill="#7c3aed" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Contract document resting at table center */}
      <polygon points="130,132 174,132 168,114 136,114" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Converging offer/counter-offer slider bar above table */}
      <rect x="92" y="42" width="120" height="36" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="108" y1="60" x2="196" y2="60" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
      <DirectionArrow x1={108} y1={60} x2={138} y2={60} color="#285bcc" width={3.2} head={6} className="vv-anim-slide-right" />
      <DirectionArrow x1={196} y1={60} x2={166} y2={60} color="#7c3aed" width={3.2} head={6} className="vv-anim-slide-left" />
      {/* Golden win-win middle meeting point */}
      <circle cx="152" cy="60" r="9" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <StarFourPoint cx={152} cy={26} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'public speaking': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Confident speaker behind podium */}
      <circle cx="152" cy="50" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 136 46 C 138 28 168 28 168 46 Z" fill="#1e2f47" />
      <circle cx="147" cy="49" r="2" fill="#1e2f47" />
      <circle cx="157" cy="49" r="2" fill="#1e2f47" />
      <path d="M 147 56 Q 152 61 157 56" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 128 96 C 130 74 140 68 152 68 C 164 68 174 74 176 96 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Expressive open arms */}
      <path d="M 130 74 L 104 60" stroke="#285bcc" strokeWidth="7" strokeLinecap="round" />
      <path d="M 174 74 L 200 60" stroke="#285bcc" strokeWidth="7" strokeLinecap="round" />
      <circle cx="102" cy="59" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="202" cy="59" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Wooden lectern + gooseneck mics + sound waves */}
      <polygon points="118,96 186,96 178,144 126,144" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="112" y="90" width="80" height="8" rx="3" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 138 90 Q 136 78 144 76" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 166 90 Q 168 78 160 76" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      {/* Radiating voice waves */}
      <circle cx="152" cy="50" r="34" fill="none" stroke="#3b82f6" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      {/* Attentive audience silhouettes in foreground */}
      {[56, 104, 152, 200, 248].map((x) => (
        <g key={x}>
          <circle cx={x} cy="158" r="11" fill="#334155" />
          <path d={`M ${x - 18} 190 C ${x - 16} 172 ${x + 16} 172 ${x + 18} 190 Z`} fill="#1e2f47" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'team player': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={112} ry={8} />
      {/* Three supporting teammates in soft blue on left & right */}
      {[58, 114, 246].map((x) => (
        <g key={x} opacity="0.88">
          <circle cx={x} cy="92" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.1" />
          <path d={`M ${x - 18} 154 C ${x - 16} 122 ${x - 8} 108 ${x} 108 C ${x + 8} 108 ${x + 16} 122 ${x + 18} 154 Z`} fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.1" />
        </g>
      ))}
      {/* Spotlight halo + focal pointer highlighting the active individual TEAM PLAYER */}
      <circle cx="180" cy="108" r="44" fill="#fef08a" opacity="0.65" />
      <g className="vv-box vv-anim-bounce">
        <polygon points="180,44 171,28 189,28" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      </g>
      {/* Highlighted team player lifting & passing key golden block to the team */}
      <circle cx="180" cy="80" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 164 76 C 166 58 196 58 196 76 Z" fill="#1e2f47" />
      <path d="M 175 86 Q 180 90 185 86" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 156 154 C 158 116 168 100 180 100 C 192 100 202 116 204 154 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.5" />
      <StarFourPoint cx={180} cy={124} r={8} fill="#fbbf24" />
      {/* Connected passing arm & hand + golden puzzle brick passed toward teammates */}
      <path d="M 164 114 L 154 118" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
      <path d="M 164 114 L 154 118" stroke="#285bcc" strokeWidth="7" strokeLinecap="round" />
      <rect x="128" y="106" width="28" height="22" rx="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="155" cy="118" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="129" cy="118" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      <DirectionArrow x1={158} y1={96} x2={132} y2={96} color="#16a34a" width={3} head={6} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'teamwork': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={88} ry={8} />
      {/* Four interlocking colorful puzzle pieces uniting at center (152, 96) */}
      {/* Top-Left Blue Piece */}
      <path
        d="M 92 40 L 152 40 L 152 60 A 9 9 0 1 1 152 78 L 152 96 L 130 96 A 9 9 0 1 0 112 96 L 92 96 Z"
        fill="#3b82f6"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Top-Right Green Piece */}
      <path
        d="M 152 40 L 212 40 L 212 96 L 192 96 A 9 9 0 1 1 174 96 L 152 96 L 152 78 A 9 9 0 1 0 152 60 Z"
        fill="#22c55e"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Bottom-Left Amber Piece */}
      <path
        d="M 92 96 L 112 96 A 9 9 0 1 1 130 96 L 152 96 L 152 114 A 9 9 0 1 0 152 132 L 152 152 L 92 152 Z"
        fill="#f59e0b"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Bottom-Right Purple Piece */}
      <path
        d="M 152 96 L 174 96 A 9 9 0 1 0 192 96 L 212 96 L 212 152 L 152 152 L 152 132 A 9 9 0 1 1 152 114 Z"
        fill="#8b5cf6"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Four collaborative sleeved arms entering cleanly flush with canvas edges */}
      <polygon points="0,8 90,51 84,62 0,21" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="90" cy="57" r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.1" />
      <polygon points="304,8 214,51 220,62 304,21" fill="#15803d" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="214" cy="57" r="6.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.1" />
      <polygon points="0,184 90,141 84,130 0,171" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="90" cy="135" r="6.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.1" />
      <polygon points="304,184 214,141 220,130 304,171" fill="#6d28d9" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="214" cy="135" r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.1" />
      <StarFourPoint cx={152} cy={22} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'telephone manner': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={106} cy={168} rx={58} ry={8} />
      {/* Classic curved telephone handset held politely */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '98px 104px' }}>
        <path
          d="M 66 56 C 48 76 56 128 96 150 L 112 134 C 106 126 102 124 94 126 C 80 114 76 92 84 78 C 92 78 96 74 96 64 L 80 48 Z"
          fill="#285bcc"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </g>
      {/* Warm, courteous speech bubble with friendly smile & polite heart */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 130 38 Q 130 24 144 24 L 252 24 Q 266 24 266 38 L 266 104 Q 266 118 252 118 L 160 118 L 136 134 L 142 118 Q 130 118 130 104 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Smiling courteous face icon */}
        <circle cx="176" cy="71" r="22" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 166 67 Q 170 63 174 67" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 178 67 Q 182 63 186 67" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 167 76 Q 176 85 185 76" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        {/* Warm courtesy heart + musical chime */}
        <path
          d="M 228 84 C 214 72 216 58 223 58 C 226 58 228 62 228 64 C 228 62 230 58 233 58 C 240 58 242 72 228 84 Z"
          fill="#fb7185"
          stroke="#1e2f47"
          strokeWidth="2"
        />
      </g>
      <StarFourPoint cx={116} cy={38} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <CheckBadge cx={242} cy={146} r={14} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Technical and practical skills (8 terms)
     ======================================================================== */

  'able to drive': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Perspective highway ahead through windshield */}
      <polygon points="62,26 242,26 284,116 20,116" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="152" y1="34" x2="152" y2="108" stroke="#fde047" strokeWidth="4" strokeDasharray="12 10" strokeLinecap="round" className="vv-anim-slide-down" />
      {/* Dashboard */}
      <rect x="0" y="114" width="304" height="78" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Steering wheel + confident hands at 10 & 2 */}
      <circle cx="122" cy="128" r="44" fill="none" stroke="#1e2f47" strokeWidth="13" />
      <circle cx="122" cy="128" r="44" fill="none" stroke="#64748b" strokeWidth="8" />
      <circle cx="122" cy="128" r="13" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="82" y1="128" x2="109" y2="128" stroke="#64748b" strokeWidth="7" />
      <line x1="135" y1="128" x2="162" y2="128" stroke="#64748b" strokeWidth="7" />
      <line x1="122" y1="141" x2="122" y2="168" stroke="#64748b" strokeWidth="7" />
      {/* Connected driver sleeves & hands gripping wheel at 10 & 2 (flush at bottom edge) */}
      <polygon points="30,192 75,105 90,111 48,192" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="194,192 169,105 154,111 176,192" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="84" cy="104" r="9.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="160" cy="104" r="9.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Approved driver license badge on right */}
      <rect x="196" y="124" width="88" height="52" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="196" y="124" width="88" height="14" rx="6" fill="#285bcc" />
      {/* Mini car icon on license */}
      <path d="M 208 160 L 212 148 L 232 148 L 236 160 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="214" cy="162" r="3.5" fill="#1e2f47" />
      <circle cx="230" cy="162" r="3.5" fill="#1e2f47" />
      <CheckBadge cx={264} cy={154} r={11} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'administration': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={108} ry={8} />
      {/* Tall 3-drawer metal office filing cabinet on left */}
      <rect x="40" y="26" width="86" height="140" rx="8" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.6" />
      {[36, 78, 120].map((y) => (
        <g key={y}>
          <rect x="48" y={y} width="70" height="34" rx="4" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
          <rect x="72" y={y + 8} width="22" height="8" rx="2" fill="#ffffff" stroke="#435b7a" strokeWidth="1.4" />
          <line x1="75" y1={y + 23} x2="91" y2={y + 23} stroke="#435b7a" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {/* Official administrative form stack on right */}
      <rect x="148" y="64" width="108" height="102" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="160" y="78" width="48" height="8" rx="3" fill="#285bcc" />
      <line x1="160" y1="98" x2="240" y2="98" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="160" y1="112" x2="240" y2="112" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="160" y1="126" x2="206" y2="126" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      {/* Crisp crimson official seal stamped on document */}
      <circle cx="226" cy="138" r="15" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="4 2" />
      <path d="M 220 138 L 225 143 L 233 134" fill="none" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
      {/* Animated rubber stamp above document */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '246px 64px' }}>
        <rect x="210" y="48" width="38" height="10" rx="3" fill="#435b7a" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 223 48 L 225 32 A 6 6 0 1 1 233 32 L 235 48 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'computer skills': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={172} rx={112} ry={8} />
      {/* Open sleek laptop screen */}
      <rect x="64" y="28" width="144" height="92" rx="10" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="72" y="36" width="128" height="76" rx="5" fill="#dbeafe" />
      {/* Productivity app windows inside screen */}
      <rect x="80" y="44" width="64" height="44" rx="4" fill="#ffffff" stroke="#285bcc" strokeWidth="1.8" />
      <rect x="80" y="44" width="64" height="10" rx="3" fill="#285bcc" />
      <line x1="88" y1="64" x2="134" y2="64" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="88" y1="74" x2="122" y2="74" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />
      {/* Mini chart card + active cursor click */}
      <rect x="152" y="54" width="40" height="48" rx="4" fill="#ffffff" stroke="#16a34a" strokeWidth="1.8" />
      <rect x="158" y="82" width="7" height="14" fill="#4ade80" />
      <rect x="169" y="72" width="7" height="24" fill="#22c55e" />
      <rect x="180" y="64" width="7" height="32" fill="#16a34a" />
      <circle cx="144" cy="88" r="10" fill="#3b82f6" opacity="0.3" className="vv-box vv-anim-pulse-ring" />
      <polygon points="142,84 146,100 150,94 156,98 142,84" fill="#1e2f47" />
      {/* Laptop keyboard deck + wireless mouse */}
      <polygon points="46,154 226,154 208,120 64,120" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="72,140 200,140 194,126 78,126" fill="#475569" />
      {/* Wireless mouse on right */}
      <rect x="240" y="126" width="26" height="36" rx="13" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="253" y1="126" x2="253" y2="138" stroke="#1e2f47" strokeWidth="2" />
      <CheckBadge cx={248} cy={52} r={14} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'computing': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* PCB circuit traces radiating from central microprocessor */}
      {[
        [112, 76, 56, 48],
        [112, 96, 44, 96],
        [112, 116, 56, 144],
        [192, 76, 248, 48],
        [192, 96, 260, 96],
        [192, 116, 248, 144],
      ].map(([x1, y1, x2, y2], idx) => (
        <g key={idx}>
          <polyline
            points={`${x1},${y1} ${(x1 + x2) / 2},${y1} ${x2},${y2}`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={x2} cy={y2} r="5" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="1.8" />
        </g>
      ))}
      {/* CPU gold contact pins */}
      {[126, 143, 161, 178].map((x) => (
        <g key={x}>
          <line x1={x} y1="44" x2={x} y2="56" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          <line x1={x} y1="136" x2={x} y2="148" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      {[70, 87, 105, 122].map((y) => (
        <g key={y}>
          <line x1="100" y1={y} x2="112" y2={y} stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          <line x1="192" y1={y} x2="204" y2={y} stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      {/* Central silicon CPU package */}
      <rect x="112" y="56" width="80" height="80" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.6" />
      <rect x="124" y="68" width="56" height="56" rx="8" fill="#2563eb" stroke="#93c5fd" strokeWidth="2" />
      {/* Code brackets </> drawn geometrically inside core */}
      <path d="M 142 88 L 134 96 L 142 104" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 162 88 L 170 96 L 162 104" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="156" y1="85" x2="148" y2="107" stroke="#fde047" strokeWidth="2.6" strokeLinecap="round" />
      {/* Pulsing computational aura */}
      <circle cx="152" cy="96" r="46" fill="none" stroke="#38bdf8" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
    </VocabSvgCanvas>
  ),

  'data analysis': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={172} rx={106} ry={8} />
      {/* Analytics dashboard card */}
      <rect x="34" y="28" width="212" height="136" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Donut chart on top-left */}
      <circle cx="84" cy="72" r="24" fill="none" stroke="#dbeafe" strokeWidth="11" />
      <path d="M 84 48 A 24 24 0 1 1 62 82" fill="none" stroke="#285bcc" strokeWidth="11" />
      <path d="M 84 48 A 24 24 0 0 1 108 72" fill="none" stroke="#10b981" strokeWidth="11" />
      {/* Rising multi-bar chart + trend line on right */}
      <line x1="128" y1="142" x2="226" y2="142" stroke="#435b7a" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="136" y="114" width="16" height="28" rx="3" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="160" y="96" width="16" height="46" rx="3" fill="#3b82f6" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="184" y="76" width="16" height="66" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="208" y="54" width="16" height="88" rx="3" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" className="vv-box vv-anim-grow" />
      <polyline points="60,132 96,118 144,98 192,62" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Hovering magnifying glass inspecting key trend point */}
      <g className="vv-box vv-anim-float">
        <line x1="226" y1="112" x2="264" y2="150" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <line x1="226" y1="112" x2="264" y2="150" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
        <circle cx="204" cy="90" r="28" fill="rgba(219, 234, 254, 0.45)" stroke="#1e2f47" strokeWidth="3.2" />
        <path d="M 188 76 A 18 18 0 0 1 212 70" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'IT': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={174} rx={112} ry={7} />
      {/* Network links connecting server rack, cloud hub, and client terminal */}
      <line x1="94" y1="92" x2="152" y2="54" stroke="#285bcc" strokeWidth="3" strokeDasharray="5 4" />
      <line x1="214" y1="104" x2="152" y2="54" stroke="#285bcc" strokeWidth="3" strokeDasharray="5 4" />
      <line x1="94" y1="126" x2="196" y2="126" stroke="#0d9488" strokeWidth="3" />
      {/* Central cloud network hub at top */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 122 64 A 14 14 0 0 1 138 40 A 18 18 0 0 1 172 42 A 13 13 0 0 1 184 64 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Wi-Fi signal arcs inside cloud */}
        <circle cx="153" cy="57" r="2.6" fill="#285bcc" />
        <path d="M 146 52 A 10 10 0 0 1 160 52" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 141 47 A 17 17 0 0 1 165 47" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-rays" />
      </g>
      {/* Enterprise server rack tower on left */}
      <rect x="38" y="64" width="66" height="98" rx="8" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
      {[76, 104, 132].map((y, idx) => (
        <g key={y}>
          <rect x="46" y={y} width="50" height="20" rx="4" fill="#334155" />
          <circle cx="55" cy={y + 10} r="3.2" fill="#22c55e" className={idx === 0 ? 'vv-anim-twinkle' : 'vv-anim-twinkle-2'} />
          <circle cx="65" cy={y + 10} r="3.2" fill="#38bdf8" />
          <line x1="76" y1={y + 10} x2="88" y2={y + 10} stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
      {/* Connected workstation monitor & router on right */}
      <rect x="192" y="84" width="76" height="54" rx="7" fill="#1e2f47" />
      <rect x="198" y="90" width="64" height="42" rx="4" fill="#dbeafe" />
      <polyline points="206,118 220,106 232,114 252,98" fill="none" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="222" y="138" width="16" height="14" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      <rect x="208" y="152" width="44" height="7" rx="3.5" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'numeracy': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={112} cy={172} rx={64} ry={8} />
      {/* Tactile calculator on left */}
      <rect x="52" y="28" width="104" height="136" rx="14" fill="#334155" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="64" y="40" width="80" height="28" rx="6" fill="#bbf7d0" stroke="#1e2f47" strokeWidth="2" />
      <text x="136" y="60" textAnchor="end" fill="#14532d" fontSize="18" fontWeight="800">128</text>
      {Array.from({ length: 12 }, (_, i) => {
        const col = i % 3
        const row = Math.floor(i / 3)
        const isOp = col === 2
        return (
          <rect
            key={i}
            x={64 + col * 28}
            y={78 + row * 20}
            width="22"
            height="14"
            rx="4"
            fill={isOp ? '#f59e0b' : '#e2e8f0'}
            stroke="#1e2f47"
            strokeWidth="1.6"
          />
        )
      })}
      {/* Floating arithmetic operator tiles (+, -, x, ÷) on right */}
      <g className="vv-box vv-anim-float">
        <rect x="176" y="34" width="42" height="42" rx="10" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 197 46 L 197 64 M 188 55 L 206 55" stroke="#285bcc" strokeWidth="3.6" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="228" y="48" width="42" height="42" rx="10" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="240" y1="69" x2="258" y2="69" stroke="#16a34a" strokeWidth="3.6" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="176" y="96" width="42" height="42" rx="10" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 190 110 L 204 124 M 204 110 L 190 124" stroke="#d97706" strokeWidth="3.4" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float">
        <rect x="228" y="110" width="42" height="42" rx="10" fill="#ede9fe" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1="240" y1="131" x2="258" y2="131" stroke="#7c3aed" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="249" cy="122" r="2.6" fill="#7c3aed" />
        <circle cx="249" cy="140" r="2.6" fill="#7c3aed" />
      </g>
    </VocabSvgCanvas>
  ),

  'research': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={110} ry={8} />
      {/* Stack of scholarly reference books on left */}
      <rect x="34" y="140" width="96" height="20" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="40" y="145" width="84" height="10" fill="#ffffff" />
      <rect x="42" y="120" width="88" height="20" rx="4" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="48" y="125" width="76" height="10" fill="#ffffff" />
      {/* Open book resting on top */}
      <path d="M 38 120 Q 62 110 86 120 L 86 90 Q 62 80 38 90 Z" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 86 120 Q 110 110 134 120 L 134 90 Q 110 80 86 90 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Precision laboratory microscope on right */}
      <rect x="176" y="150" width="78" height="12" rx="5" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 234 150 C 254 130 254 88 224 72" fill="none" stroke="#64748b" strokeWidth="12" strokeLinecap="round" />
      <path d="M 234 150 C 254 130 254 88 224 72" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="188" y="122" width="44" height="6" rx="2" fill="#1e2f47" />
      {/* Angled optical tube & objective lens */}
      <g transform="rotate(-24 212 76)">
        <rect x="202" y="42" width="18" height="54" rx="4" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="205" y="32" width="12" height="12" rx="2" fill="#1e2f47" />
        <rect x="206" y="96" width="10" height="10" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      {/* Question -> Discovery insight arc above */}
      <circle cx="84" cy="48" r="16" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
      <text x="84" y="55" textAnchor="middle" fill="#285bcc" fontSize="20" fontWeight="800">?</text>
      <DirectionArrow x1={106} y1={48} x2={140} y2={48} color="#285bcc" width={2.8} head={6} className="vv-anim-slide-right" />
      <LightbulbIcon cx={164} cy={48} r={13} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Planning, leadership, and problem-solving (8 terms)
     ======================================================================== */

  'attention to detail': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={172} rx={98} ry={8} />
      {/* Precision inspection grid sheet */}
      <rect x="42" y="26" width="196" height="138" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* 4x3 matrix where 11 items are uniform blue dots and 1 subtle item (col 2, row 1) is a unique coral diamond */}
      {Array.from({ length: 12 }, (_, idx) => {
        const col = idx % 4
        const row = Math.floor(idx / 4)
        const cx = 74 + col * 44
        const cy = 56 + row * 38
        if (col === 2 && row === 1) {
          return (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="20" fill="#fef08a" opacity="0.7" />
              <polygon
                points={`${cx},${cy - 11} ${cx + 11},${cy} ${cx},${cy + 11} ${cx - 11},${cy}`}
                fill="#ef4444"
                stroke="#1e2f47"
                strokeWidth="2.2"
              />
            </g>
          )
        }
        return <circle key={idx} cx={cx} cy={cy} r="8" fill="#93c5fd" stroke="#285bcc" strokeWidth="1.8" />
      })}
      {/* Precision magnifying loupe locked onto the exact tiny anomaly at (162, 94) */}
      <g className="vv-box vv-anim-float">
        <line x1="186" y1="118" x2="236" y2="162" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <line x1="186" y1="118" x2="236" y2="162" stroke="#b47b4c" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="162" cy="94" r="32" fill="rgba(254, 249, 195, 0.28)" stroke="#1e2f47" strokeWidth="3.4" />
        {/* Fine calibration crosshair ticks */}
        <line x1="162" y1="62" x2="162" y2="70" stroke="#1e2f47" strokeWidth="2" />
        <line x1="162" y1="118" x2="162" y2="126" stroke="#1e2f47" strokeWidth="2" />
        <line x1="130" y1="94" x2="138" y2="94" stroke="#1e2f47" strokeWidth="2" />
        <line x1="186" y1="94" x2="194" y2="94" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <StarFourPoint cx={256} cy={46} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'decision-making': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Y-shaped fork road splitting from bottom center into left (muted) & right (chosen green) */}
      <path
        d="M 132 184 L 132 126 L 54 58 L 84 44 L 152 106 L 220 44 L 250 58 L 172 126 L 172 184 Z"
        fill="#cbd5e1"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Highlighted decisive chosen branch on right */}
      <polygon points="152,106 220,44 250,58 172,126" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Left unchosen red X marker */}
      <circle cx="56" cy="36" r="12" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <path d="M 52 32 L 60 40 M 60 32 L 52 40" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
      {/* Right chosen checkmark beacon */}
      <CheckBadge cx={248} cy={34} r={14} fill="#16a34a" />
      {/* Decisive directional arrow committing to right path */}
      <DirectionArrow x1={164} y1={108} x2={216} y2={60} color="#16a34a" width={4} head={9} className="vv-anim-slide-up" />
      {/* Decision-maker standing at the fork */}
      <circle cx="152" cy="116" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 138 112 C 140 96 164 96 164 112 Z" fill="#1e2f47" />
      <path d="M 132 174 C 134 144 142 132 152 132 C 162 132 170 144 172 174 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Pointing decisively toward chosen path */}
      <path d="M 166 138 L 190 118" stroke="#285bcc" strokeWidth="6.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'initiative': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />
      {/* Crisp vertical starting line */}
      <line x1="138" y1="28" x2="138" y2="168" stroke="#ef4444" strokeWidth="3.2" strokeDasharray="7 5" />
      {/* Three hesitant/idle figures standing passively behind starting line on left */}
      {[44, 78, 112].map((x) => (
        <g key={x} opacity="0.65">
          <circle cx={x} cy="88" r="11" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <path d={`M ${x - 13} 156 L ${x - 10} 104 L ${x + 10} 104 L ${x + 13} 156 Z`} fill="#94a3b8" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
        </g>
      ))}
      {/* One bold proactive person stepping out FIRST across the line with glowing spark */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="198" cy="70" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 183 66 C 185 48 213 48 213 66 Z" fill="#1e2f47" />
        <path d="M 194 76 Q 200 80 205 76" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <path d="M 178 124 L 188 88 L 208 88 L 214 124 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Leading arm holding bright initiative lightbulb/torch */}
        <path d="M 206 94 L 236 78" stroke="#285bcc" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 206 124 L 228 156" stroke="#1e2f47" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 186 124 L 164 156" stroke="#1e2f47" strokeWidth="6.5" strokeLinecap="round" />
        <LightbulbIcon cx={248} cy={62} r={14} />
      </g>
    </VocabSvgCanvas>
  ),

  'leadership': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Ascending stepped podium ramp */}
      <polygon points="24,168 276,108 276,168" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Three inspired team members following smoothly behind on left */}
      {[
        [62, 114, '#60a5fa'],
        [104, 104, '#3b82f6'],
        [146, 94, '#2563eb'],
      ].map(([x, y, fill]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="11" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.1" />
          <path d={`M ${x - 13} ${y + 44} L ${x - 9} ${y + 14} L ${x + 9} ${y + 14} L ${x + 13} ${y + 40} Z`} fill={fill} stroke="#1e2f47" strokeWidth="2.1" strokeLinejoin="round" />
        </g>
      ))}
      {/* Leader at the front guiding upward with a bright golden banner flag */}
      <circle cx="208" cy="68" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 193 64 C 195 46 223 46 223 64 Z" fill="#1e2f47" />
      <path d="M 192 124 L 198 86 L 218 86 L 224 118 Z" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="204,86 212,86 214,108 208,114 202,108" fill="#f59e0b" />
      {/* Raised arm holding guiding flag */}
      <path d="M 216 90 L 242 72" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      <line x1="244" y1="24" x2="244" y2="114" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 244 26 Q 266 32 284 26 L 284 50 Q 266 56 244 50 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" className="vv-anim-wave" />
      <StarFourPoint cx={208} cy={30} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'organization': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={112} ry={7} />
      {/* Hierarchical organizational chart structure */}
      {/* Connector tree lines */}
      <line x1="152" y1="58" x2="152" y2="82" stroke="#1e2f47" strokeWidth="2.6" />
      <line x1="68" y1="82" x2="236" y2="82" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      {[68, 152, 236].map((x) => (
        <g key={x}>
          <line x1={x} y1="82" x2={x} y2="96" stroke="#1e2f47" strokeWidth="2.6" />
          <line x1={x} y1="124" x2={x} y2="136" stroke="#435b7a" strokeWidth="2.2" />
          <line x1={x - 20} y1="136" x2={x + 20} y2="136" stroke="#435b7a" strokeWidth="2.2" />
          <line x1={x - 20} y1="136" x2={x - 20} y2="146" stroke="#435b7a" strokeWidth="2.2" />
          <line x1={x + 20} y1="136" x2={x + 20} y2="146" stroke="#435b7a" strokeWidth="2.2" />
        </g>
      ))}
      {/* Top root executive node */}
      <rect x="118" y="24" width="68" height="34" rx="9" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="136" cy="41" r="7" fill="#ffffff" />
      <line x1="149" y1="41" x2="174" y2="41" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      {/* Three middle department nodes */}
      {[
        [68, '#0d9488'],
        [152, '#f59e0b'],
        [236, '#7c3aed'],
      ].map(([cx, fill]) => (
        <g key={cx} className="vv-box vv-anim-float">
          <rect x={cx - 28} y="96" width="56" height="28" rx="7" fill={fill} stroke="#1e2f47" strokeWidth="2.2" />
          <line x1={cx - 16} y1="110" x2={cx + 16} y2="110" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ))}
      {/* Six aligned leaf unit nodes */}
      {[48, 88, 132, 172, 216, 256].map((cx) => (
        <rect key={cx} x={cx - 13} y="146" width="26" height="20" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      ))}
    </VocabSvgCanvas>
  ),

  'problem-solving': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={72} cy={168} rx={44} ry={7} />
      <GroundShadow cx={226} cy={168} rx={52} ry={7} />
      {/* Left: tangled red knot / problem state */}
      <rect x="30" y="58" width="82" height="82" rx="14" fill="#fee2e2" stroke="#1e2f47" strokeWidth="2.4" />
      <path
        d="M 46 82 C 72 56 98 118 68 122 C 42 126 56 68 92 84 C 106 92 82 130 52 110"
        fill="none"
        stroke="#dc2626"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Solution bridge arrow + lightbulb insight in center */}
      <LightbulbIcon cx={148} cy={54} r={14} />
      <DirectionArrow x1={122} y1={100} x2={168} y2={100} color="#285bcc" width={3.6} head={8} className="vv-anim-slide-right" />
      {/* Right: completed jigsaw block with final emerald piece snapping into place */}
      <rect x="180" y="58" width="88" height="82" rx="12" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="224" y1="58" x2="224" y2="140" stroke="#1e2f47" strokeWidth="2" />
      <line x1="180" y1="99" x2="268" y2="99" stroke="#1e2f47" strokeWidth="2" />
      {/* Highlighted solved green corner piece */}
      <g className="vv-box vv-anim-float">
        <rect x="224" y="58" width="44" height="41" rx="8" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 239 79 L 244 84 L 254 73" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <StarFourPoint cx={268} cy={42} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'project management': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={174} rx={118} ry={7} />
      {/* Wide Kanban & Gantt project board */}
      <rect x="24" y="22" width="256" height="146" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Top 3 Kanban columns */}
      {[
        [36, '#fee2e2', '#ef4444'],
        [114, '#fef3c7', '#f59e0b'],
        [192, '#dcfce7', '#16a34a'],
      ].map(([x, bg, bar]) => (
        <g key={x}>
          <rect x={x} y="34" width="70" height="78" rx="8" fill={bg} stroke="#cbd5e1" strokeWidth="1.8" />
          <rect x={x} y="34" width="70" height="12" rx="5" fill={bar} />
          <rect x={x + 8} y="54" width="54" height="20" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
          <rect x={x + 8} y="80" width="54" height="20" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
        </g>
      ))}
      {/* Task card moving from In-Progress to Done */}
      <DirectionArrow x1={174} y1={64} x2={200} y2={64} color="#285bcc" width={2.8} head={6} className="vv-anim-slide-right" />
      <CheckBadge cx={250} cy={90} r={8} fill="#16a34a" />
      {/* Bottom Gantt timeline bars + milestone diamond */}
      <line x1="36" y1="122" x2="268" y2="122" stroke="#e2e8f0" strokeWidth="2" />
      <rect x="40" y="130" width="72" height="10" rx="5" fill="#3b82f6" />
      <rect x="102" y="146" width="96" height="10" rx="5" fill="#8b5cf6" />
      <polygon points="246,128 256,138 246,148 236,138" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'time management': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={102} cy={170} rx={58} ry={8} />
      {/* Clock dial segmented into planned color-coded time blocks */}
      <AnalogClockDial
        cx={102}
        cy={96}
        r={54}
        hourAngle={-60}
        minuteAngle={120}
        animateMinute={true}
        rimColor="#285bcc"
        sectorStart={0}
        sectorEnd={120}
        sectorFill="rgba(59, 130, 246, 0.25)"
      />
      {/* Second green time-block slice on clock */}
      <path d="M 102 96 L 143.6 120 A 48 48 0 0 1 60.4 120 Z" fill="rgba(22, 163, 74, 0.22)" />
      {/* Color-coded time-block schedule cards on right */}
      {[
        [40, '#dbeafe', '#285bcc', true],
        [82, '#dcfce7', '#16a34a', true],
        [124, '#fef3c7', '#f59e0b', false],
      ].map(([y, bg, accent, done], idx) => (
        <g key={idx} className={idx === 2 ? 'vv-box vv-anim-float' : undefined}>
          <rect x="176" y={y} width="96" height="30" rx="8" fill={bg} stroke="#1e2f47" strokeWidth="2.1" />
          <rect x="176" y={y} width="10" height="30" rx="4" fill={accent} />
          <line x1="196" y1={y + 15} x2="244" y2={y + 15} stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
          {done ? (
            <CheckBadge cx={258} cy={y + 15} r={7.5} fill={accent} />
          ) : (
            <circle cx="258" cy={y + 15} r="6.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
          )}
        </g>
      ))}
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
