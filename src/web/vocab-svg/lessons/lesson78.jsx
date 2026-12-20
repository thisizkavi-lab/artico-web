import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
  ST,
  ST_THIN,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 78: Science (53 terms)
   Geometric & Animated Vector Illustrations - viewBox="0 0 304 192"
   ========================================================================== */

function ResearcherHeadAndCoat({
  cx = 104,
  cy = 72,
  hairFill = '#2c3e5a',
  shirtFill = '#3b82f6',
  hasGlasses = false,
  hasGoggles = false,
  gogglesUp = false,
}) {
  return (
    <g>
      {/* Shoulders and white lab coat */}
      <path
        d={`M ${cx - 40} 166 L ${cx - 34} 118 C ${cx - 32} 106 ${cx - 18} 100 ${cx} 100 C ${cx + 18} 100 ${cx + 32} 106 ${cx + 34} 118 L ${cx + 40} 166 Z`}
        fill="#ffffff"
        {...ST}
      />
      {/* Inner shirt V-neck */}
      <polygon
        points={`${cx - 11},101 ${cx},132 ${cx + 11},101`}
        fill={shirtFill}
        {...ST_THIN}
      />
      {/* Coat lapels */}
      <path
        d={`M ${cx - 12} 101 L ${cx - 21} 122 L ${cx - 7} 128 L ${cx} 132 L ${cx + 7} 128 L ${cx + 21} 122 L ${cx + 12} 101`}
        fill="#eef4fb"
        {...ST_THIN}
      />
      <line x1={cx} y1="132" x2={cx} y2="165" stroke="#cbd5e1" strokeWidth="2" />
      {/* Neck */}
      <rect x={cx - 7} y={cy + 18} width="14" height="13" rx="5" fill="#efc19d" {...ST_THIN} />
      {/* Head */}
      <circle cx={cx} cy={cy} r="22" fill="#fbd3b4" {...ST} />
      {/* Hair */}
      <path
        d={`M ${cx - 22} ${cy + 2} C ${cx - 24} ${cy - 20} ${cx - 8} ${cy - 27} ${cx + 4} ${cy - 25} C ${cx + 18} ${cy - 23} ${cx + 24} ${cy - 10} ${cx + 22} ${cy + 2} C ${cx + 18} ${cy - 8} ${cx + 8} ${cy - 12} ${cx - 4} ${cy - 11} C ${cx - 14} ${cy - 10} ${cx - 19} ${cy - 4} ${cx - 22} ${cy + 2} Z`}
        fill={hairFill}
        {...ST}
      />
      {/* Eyes & smile */}
      <circle cx={cx - 7.5} cy={cy + 2} r="2.1" fill="#1e2f47" />
      <circle cx={cx + 7.5} cy={cy + 2} r="2.1" fill="#1e2f47" />
      <path
        d={`M ${cx - 5.5} ${cy + 10} Q ${cx} ${cy + 14.5} ${cx + 5.5} ${cy + 10}`}
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {hasGlasses && (
        <g>
          <circle cx={cx - 8} cy={cy + 2} r="6.2" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
          <circle cx={cx + 8} cy={cy + 2} r="6.2" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
          <line x1={cx - 1.8} y1={cy + 2} x2={cx + 1.8} y2={cy + 2} stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      )}
      {hasGoggles && (
        <g transform={gogglesUp ? `translate(0, -16)` : undefined}>
          <rect
            x={cx - 19}
            y={cy - 5}
            width="38"
            height="13"
            rx="6"
            fill="#bae6fd"
            fillOpacity="0.72"
            stroke="#0284c7"
            strokeWidth="2.1"
          />
          <line x1={cx - 12} y1={cy - 2} x2={cx - 7} y2={cy + 4} stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
    </g>
  )
}

function VectorLetterN({ cx, cy, size = 12, color = '#ffffff' }) {
  const h = size / 2
  const w = size * 0.38
  return (
    <path
      d={`M ${cx - w} ${cy + h} L ${cx - w} ${cy - h} L ${cx + w} ${cy + h} L ${cx + w} ${cy - h}`}
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}

function VectorLetterS({ cx, cy, size = 12, color = '#ffffff' }) {
  const h = size / 2
  const w = size * 0.38
  return (
    <path
      d={`M ${cx + w} ${cy - h * 0.72} C ${cx + w} ${cy - h * 1.15} ${cx - w} ${cy - h * 1.15} ${cx - w} ${cy - h * 0.45} C ${cx - w} ${cy + h * 0.08} ${cx + w} ${cy - h * 0.08} ${cx + w} ${cy + h * 0.48} C ${cx + w} ${cy + h * 1.15} ${cx - w} ${cy + h * 1.15} ${cx - w} ${cy + h * 0.68}`}
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Scientific fields and people
     ======================================================================== */

  biologist: () => (
    <VocabSvgCanvas bg="#f1faf5">
      <circle cx="100" cy="96" r="64" fill="#dcfce7" opacity="0.65" />
      {/* Lab table */}
      <rect x="24" y="156" width="256" height="14" rx="5" fill="#cbd5e1" {...ST} />
      <rect x="40" y="170" width="224" height="22" fill="#e2e8f0" />

      {/* Biologist researcher */}
      <ResearcherHeadAndCoat cx={98} cy={70} hairFill="#4a3525" shirtFill="#16a34a" />
      {/* Green botanical badge on coat */}
      <path d="M 112 126 C 112 118 122 116 124 124 C 122 130 114 130 112 126 Z" fill="#22c55e" {...ST_THIN} />

      {/* Extended arm holding magnifying glass */}
      <path d="M 128 124 L 156 112" fill="none" stroke="#1e2f47" strokeWidth="17.8" strokeLinecap="round" />
      <path d="M 128 124 L 156 112" fill="none" stroke="#ffffff" strokeWidth="13" strokeLinecap="round" />

      {/* Potted specimen plant on right */}
      <polygon points="196,126 244,126 236,156 204,156" fill="#d97706" {...ST} />
      <rect x="192" y="119" width="56" height="9" rx="4" fill="#ea580c" {...ST} />
      <g className="vv-box vv-anim-grow">
        <path d="M 220 119 L 220 72" stroke="#15803d" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M 220 102 C 194 98 190 74 212 76 C 220 78 222 92 220 102 Z" fill="#22c55e" {...ST_THIN} />
        <path d="M 220 92 C 246 86 250 62 228 66 C 220 68 218 82 220 92 Z" fill="#4ade80" {...ST_THIN} />
        <path d="M 220 74 C 212 54 228 46 226 66 Z" fill="#86efac" {...ST_THIN} />
      </g>

      {/* Petri dish with green cell sample */}
      <ellipse cx="164" cy="151" rx="18" ry="5.5" fill="#bbf7d0" {...ST_THIN} />
      <circle cx="161" cy="150" r="2.2" fill="#15803d" />
      <circle cx="168" cy="152" r="1.8" fill="#15803d" />

      {/* Magnifying glass held firmly examining leaf */}
      <line x1="158" y1="110" x2="174" y2="95" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      <circle cx="188" cy="82" r="19" fill="#e0f2fe" fillOpacity="0.68" stroke="#285bcc" strokeWidth="3.2" />
      <path d="M 178 74 A 12 12 0 0 1 194 70" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="160" cy="110" r="6" fill="#fbd3b4" {...ST_THIN} />

      {/* Focal indicator pointing to the biologist */}
      <DirectionArrow x1={38} y1={66} x2={64} y2={66} color="#16a34a" className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  biology: () => (
    <VocabSvgCanvas bg="#eefbf3">
      <GroundShadow cx={152} cy={168} rx={86} ry={8} />
      <circle cx="152" cy="94" r="68" fill="#dcfce7" stroke="#86efac" strokeWidth="2" />

      {/* Large botanical leaf on left */}
      <path
        d="M 74 134 C 66 80 104 36 154 44 C 156 94 122 136 74 134 Z"
        fill="#22c55e"
        {...ST}
      />
      <path d="M 76 132 Q 116 90 150 48" stroke="#dcfce7" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M 98 110 L 88 90 M 114 94 L 104 72 M 128 76 L 122 58" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" />
      <path d="M 102 106 L 124 112 M 118 89 L 138 94" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" />

      {/* Overlapping magnified cell disc on bottom-right */}
      <circle cx="192" cy="112" r="38" fill="#ccfbf1" stroke="#0d9488" strokeWidth="3" />
      <path
        d="M 164 108 C 166 86 196 80 214 94 C 226 104 220 132 198 138 C 174 142 162 126 164 108 Z"
        fill="#99f6e4"
        {...ST_THIN}
      />
      <circle cx="190" cy="112" r="12" fill="#a78bfa" {...ST_THIN} />
      <circle cx="193" cy="110" r="4.5" fill="#6d28d9" />
      <ellipse cx="209" cy="102" rx="6" ry="3.5" transform="rotate(32 209 102)" fill="#fb923c" {...ST_THIN} />
      <ellipse cx="174" cy="122" rx="6" ry="3.5" transform="rotate(-24 174 122)" fill="#fb923c" {...ST_THIN} />

      {/* Geometric monarch butterfly in upper right */}
      <g className="vv-box vv-anim-float">
        <path d="M 206 52 C 190 32 214 20 220 42 Z" fill="#f97316" {...ST_THIN} />
        <path d="M 208 54 C 228 48 238 68 216 64 Z" fill="#fbbf24" {...ST_THIN} />
        <path d="M 206 52 C 194 62 204 74 212 58 Z" fill="#fbbf24" {...ST_THIN} />
        <line x1="203" y1="47" x2="213" y2="61" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  chemist: () => (
    <VocabSvgCanvas bg="#f4f7fe">
      <circle cx="102" cy="96" r="64" fill="#dbeafe" opacity="0.55" />
      <rect x="24" y="156" width="256" height="14" rx="5" fill="#cbd5e1" {...ST} />
      <rect x="40" y="170" width="224" height="22" fill="#e2e8f0" />

      {/* Chemist with protective goggles */}
      <ResearcherHeadAndCoat cx={98} cy={70} hairFill="#1e293b" shirtFill="#7c3aed" hasGoggles />

      {/* Arm holding dropper pipette */}
      <path d="M 128 120 L 164 88" fill="none" stroke="#1e2f47" strokeWidth="16.8" strokeLinecap="round" />
      <path d="M 128 120 L 164 88" fill="none" stroke="#ffffff" strokeWidth="12" strokeLinecap="round" />

      {/* Pipette held cleanly in gloved hand, dripping reagent */}
      <line x1="166" y1="81" x2="195" y2="91" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
      <ellipse cx="161" cy="79" rx="7" ry="4.5" transform="rotate(20 161 79)" fill="#ef4444" {...ST_THIN} />
      <circle cx="168" cy="84" r="6" fill="#93c5fd" {...ST_THIN} />
      <circle cx="201" cy="96" r="3.2" fill="#ec4899" className="vv-box vv-anim-drip" />

      {/* Erlenmeyer flask with glowing magenta solution on bench */}
      <path
        d="M 194 98 L 194 112 L 172 150 C 170 154 173 156 178 156 L 226 156 C 231 156 234 154 232 150 L 210 112 L 210 98 Z"
        fill="#ffffff"
        fillOpacity="0.88"
        {...ST}
      />
      <path
        d="M 183 131 L 174 149 C 173 152 175 153 179 153 L 225 153 C 229 153 231 152 230 149 L 221 131 Z"
        fill="#ec4899"
      />
      <ellipse cx="202" cy="131" rx="19" ry="3.8" fill="#f472b6" />
      <rect x="190" y="94" width="24" height="5" rx="2.5" fill="#e2e8f0" {...ST_THIN} />

      {/* Rising fizzing bubbles */}
      <circle cx="198" cy="84" r="4" fill="#f9a8d4" className="vv-anim-steam" />
      <circle cx="208" cy="76" r="3" fill="#c084fc" className="vv-anim-steam-2" />

      {/* Focal arrow pointing to the chemist */}
      <DirectionArrow x1={38} y1={66} x2={64} y2={66} color="#7c3aed" className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  chemistry: () => (
    <VocabSvgCanvas bg="#f3f7fe">
      <GroundShadow cx={152} cy={166} rx={94} ry={8} />

      {/* Background benzene hexagonal ring diagram */}
      <g opacity="0.45">
        <polygon
          points="84,30 106,42 106,68 84,80 62,68 62,42"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="2.4"
        />
        <circle cx="84" cy="55" r="13" fill="none" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 3" />
        <line x1="106" y1="42" x2="126" y2="30" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Connecting glass condenser arch */}
      <path
        d="M 106 76 L 106 54 C 106 38 198 38 198 58 L 198 76"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="11.2"
        strokeLinecap="round"
      />
      <path
        d="M 106 76 L 106 54 C 106 38 198 38 198 58 L 198 76"
        fill="none"
        stroke="#bae6fd"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M 110 53 C 118 42 186 42 194 56"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Left round-bottom boiling flask (emerald liquid) */}
      <rect x="98" y="72" width="16" height="24" fill="#ffffff" {...ST} />
      <circle cx="106" cy="124" r="32" fill="#ffffff" {...ST} />
      <path d="M 76 126 A 30 30 0 0 0 136 126 Z" fill="#10b981" />
      <ellipse cx="106" cy="126" rx="30" ry="5.5" fill="#34d399" />
      <path d="M 84 112 A 22 22 0 0 1 96 98" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />

      {/* Right conical Erlenmeyer flask (amber-coral liquid) */}
      <path
        d="M 188 74 L 188 96 L 160 148 C 158 153 161 156 167 156 L 229 156 C 235 156 238 153 236 148 L 208 96 L 208 74 Z"
        fill="#ffffff"
        {...ST}
      />
      <path
        d="M 172 126 L 162 147 C 161 151 163 153 168 153 L 228 153 C 233 153 235 151 234 147 L 224 126 Z"
        fill="#f59e0b"
      />
      <ellipse cx="198" cy="126" rx="26" ry="5" fill="#fbbf24" />
      <rect x="184" y="70" width="28" height="6" rx="3" fill="#e2e8f0" {...ST_THIN} />

      {/* Floating reaction bubbles */}
      <circle cx="106" cy="112" r="4" fill="#a7f3d0" className="vv-box vv-anim-float" />
      <circle cx="198" cy="112" r="4" fill="#fde68a" className="vv-box vv-anim-float-delay" />
      <StarFourPoint cx={152} cy={82} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  physicist: () => (
    <VocabSvgCanvas bg="#f2f6fc">
      {/* Slate chalkboard on right */}
      <rect x="136" y="24" width="144" height="98" rx="8" fill="#1e3a34" stroke="#85532c" strokeWidth="4" />
      {/* Geometric trajectory parabola & orbital curves on chalkboard (no words) */}
      <path d="M 152 104 Q 186 40 220 104" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="4 3" />
      <DirectionArrow x1={152} y1={104} x2={174} y2={66} color="#fbbf24" width={2.2} head={6} />
      <ellipse cx="246" cy="64" rx="20" ry="8" transform="rotate(30 246 64)" fill="none" stroke="#7dd3fc" strokeWidth="1.7" />
      <ellipse cx="246" cy="64" rx="20" ry="8" transform="rotate(-30 246 64)" fill="none" stroke="#7dd3fc" strokeWidth="1.7" />
      <circle cx="246" cy="64" r="3.2" fill="#f87171" />

      {/* Physicist on left with eyeglasses & pointer rod */}
      <ResearcherHeadAndCoat cx={88} cy={72} hairFill="#475569" shirtFill="#285bcc" hasGlasses />
      <path d="M 118 122 L 146 102" fill="none" stroke="#1e2f47" strokeWidth="16.8" strokeLinecap="round" />
      <path d="M 118 122 L 146 102" fill="none" stroke="#ffffff" strokeWidth="12" strokeLinecap="round" />
      <line x1="146" y1="102" x2="184" y2="74" stroke="#b47b4c" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="147" cy="101" r="6" fill="#fbd3b4" {...ST_THIN} />

      {/* Swinging brass pendulum stand on right */}
      <line x1="216" y1="166" x2="262" y2="166" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 254 166 L 254 126 L 232 126" fill="none" {...ST} />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '232px 126px' }}>
        <line x1="232" y1="126" x2="232" y2="154" stroke="#475569" strokeWidth="2" />
        <circle cx="232" cy="156" r="7.5" fill="#fbbf24" {...ST_THIN} />
      </g>

      {/* Focal arrow pointing to the physicist */}
      <DirectionArrow x1={30} y1={68} x2={54} y2={68} color="#285bcc" className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  physics: () => (
    <VocabSvgCanvas bg="#eef4ff">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Left: Rutherford atomic model with spinning electrons */}
      <g>
        {[0, 60, 120].map((deg) => (
          <ellipse
            key={deg}
            cx="96"
            cy="96"
            rx="48"
            ry="18"
            transform={`rotate(${deg} 96 96)`}
            fill="none"
            stroke="#285bcc"
            strokeWidth="2.3"
          />
        ))}
        <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '96px 96px' }}>
          <circle cx="144" cy="96" r="5" fill="#06b6d4" {...ST_THIN} />
          <circle cx="72" cy="54" r="5" fill="#3b82f6" {...ST_THIN} />
          <circle cx="72" cy="138" r="5" fill="#6366f1" {...ST_THIN} />
        </g>
        <circle cx="93" cy="94" r="7.5" fill="#ef4444" {...ST_THIN} />
        <circle cx="100" cy="98" r="7" fill="#fbbf24" {...ST_THIN} />
        <circle cx="95" cy="100" r="6.5" fill="#3b82f6" {...ST_THIN} />
      </g>

      {/* Right: Triangular glass prism dispersing light into spectrum */}
      <line x1="146" y1="108" x2="188" y2="98" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
      <polygon points="224,78 286,66 286,75 228,84" fill="#ef4444" opacity="0.9" />
      <polygon points="228,84 286,75 286,84 231,90" fill="#f97316" opacity="0.9" />
      <polygon points="231,90 286,84 286,93 234,96" fill="#facc15" opacity="0.9" />
      <polygon points="234,96 286,93 286,102 237,102" fill="#22c55e" opacity="0.9" />
      <polygon points="237,102 286,102 286,112 240,108" fill="#3b82f6" opacity="0.9" />
      <polygon points="240,108 286,112 286,121 243,114" fill="#8b5cf6" opacity="0.9" />

      <polygon
        points="210,50 172,132 248,132"
        fill="#e0f2fe"
        fillOpacity="0.82"
        {...ST}
      />
      <line x1="210" y1="56" x2="184" y2="126" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  science: () => (
    <VocabSvgCanvas bg="#f0f6ff">
      <GroundShadow cx={152} cy={170} rx={84} ry={8} />
      <circle cx="152" cy="94" r="68" fill="#ffffff" stroke="#bfd4f2" strokeWidth="2.4" />

      {/* Sweeping orbital arcs */}
      <ellipse
        cx="152"
        cy="94"
        rx="76"
        ry="24"
        transform="rotate(-24 152 94)"
        fill="none"
        stroke="#3b82f6"
        strokeWidth="2.4"
      />
      <ellipse
        cx="152"
        cy="94"
        rx="76"
        ry="24"
        transform="rotate(24 152 94)"
        fill="none"
        stroke="#0d9488"
        strokeWidth="2.2"
        strokeDasharray="6 4"
      />

      {/* Top-left: Mini green leaf / life emblem */}
      <path d="M 102 68 C 98 48 118 38 130 48 C 128 66 112 72 102 68 Z" fill="#22c55e" {...ST_THIN} />
      <line x1="104" y1="66" x2="126" y2="50" stroke="#dcfce7" strokeWidth="1.8" strokeLinecap="round" />

      {/* Top-right: Ringed planet cosmos emblem */}
      <g className="vv-box vv-anim-float">
        <circle cx="196" cy="56" r="13" fill="#8b5cf6" {...ST_THIN} />
        <ellipse cx="196" cy="56" rx="22" ry="6" transform="rotate(-20 196 56)" fill="none" stroke="#fbbf24" strokeWidth="2.8" />
      </g>

      {/* Center-bottom: Conical chemistry flask + DNA/atom core */}
      <path
        d="M 144 82 L 144 96 L 124 134 C 122 138 125 140 130 140 L 174 140 C 179 140 182 138 180 134 L 160 96 L 160 82 Z"
        fill="#e0f2fe"
        {...ST}
      />
      <path d="M 133 119 L 126 134 L 178 134 L 171 119 Z" fill="#285bcc" />
      <ellipse cx="152" cy="119" rx="19" ry="4" fill="#60a5fa" />
      <rect x="141" y="78" width="22" height="5" rx="2.5" fill="#ffffff" {...ST_THIN} />

      {/* Orbiting electrons & sparkles */}
      <circle cx="84" cy="122" r="5" fill="#06b6d4" {...ST_THIN} />
      <circle cx="220" cy="122" r="5" fill="#f59e0b" {...ST_THIN} />
      <StarFourPoint cx={152} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  scientist: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <circle cx="152" cy="96" r="68" fill="#dbeafe" opacity="0.55" />

      {/* Center portrait of a scientist */}
      <ResearcherHeadAndCoat
        cx={146}
        cy={68}
        hairFill="#334155"
        shirtFill="#0284c7"
        hasGoggles
        gogglesUp
      />

      {/* Pocket with two pens on lab coat */}
      <rect x="156" y="132" width="16" height="18" rx="3" fill="#f1f5f9" {...ST_THIN} />
      <line x1="160" y1="126" x2="160" y2="133" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="166" y1="126" x2="166" y2="133" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />

      {/* Left arm holding clipboard */}
      <rect x="82" y="114" width="32" height="44" rx="5" transform="rotate(-10 98 136)" fill="#b47b4c" {...ST_THIN} />
      <rect x="86" y="118" width="24" height="35" rx="2" transform="rotate(-10 98 136)" fill="#ffffff" />
      <circle cx="110" cy="138" r="6" fill="#fbd3b4" {...ST_THIN} />

      {/* Right arm holding glowing blue test tube up for inspection */}
      <path d="M 178 122 L 208 100" fill="none" stroke="#1e2f47" strokeWidth="17.8" strokeLinecap="round" />
      <path d="M 178 122 L 208 100" fill="none" stroke="#ffffff" strokeWidth="13" strokeLinecap="round" />
      <rect x="206" y="64" width="14" height="48" rx="7" fill="#ffffff" {...ST} />
      <path d="M 208 86 L 208 105 A 5 5 0 0 0 218 105 L 218 86 Z" fill="#3b82f6" />
      <rect x="203" y="62" width="20" height="4" rx="2" fill="#e2e8f0" {...ST_THIN} />
      <circle cx="212" cy="96" r="6" fill="#93c5fd" {...ST_THIN} />
      <StarFourPoint cx={232} cy={62} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Laboratory equipment and safety
     ======================================================================== */

  battery: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={56} ry={8} />

      {/* Positive top brass terminal nub */}
      <rect x="134" y="24" width="28" height="12" rx="4" fill="#fbbf24" {...ST} />

      {/* Main cylindrical battery body */}
      <rect x="110" y="34" width="76" height="126" rx="10" fill="#1e2f47" {...ST} />
      {/* Copper-amber upper band */}
      <path
        d="M 110 44 A 10 10 0 0 1 120 34 L 176 34 A 10 10 0 0 1 186 44 L 186 76 L 110 76 Z"
        fill="#f59e0b"
        {...ST}
      />
      {/* Specular vertical highlight */}
      <rect x="117" y="40" width="7" height="112" rx="3.5" fill="#ffffff" opacity="0.28" />

      {/* Vector '+' mark on upper copper band */}
      <line x1="148" y1="47" x2="148" y2="63" stroke="#1e2f47" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="140" y1="55" x2="156" y2="55" stroke="#1e2f47" strokeWidth="3.6" strokeLinecap="round" />

      {/* Glowing green charge indicator bars */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '148px 110px' }}>
        <rect x="128" y="88" width="40" height="10" rx="4" fill="#4ade80" />
        <rect x="128" y="103" width="40" height="10" rx="4" fill="#22c55e" />
        <rect x="128" y="118" width="40" height="10" rx="4" fill="#16a34a" />
      </g>

      {/* Vector '-' mark near bottom */}
      <line x1="140" y1="144" x2="156" y2="144" stroke="#cbd5e1" strokeWidth="3.6" strokeLinecap="round" />

      {/* Electric bolt emblem beside battery */}
      <g className="vv-box vv-anim-twinkle">
        <polygon
          points="220,66 202,98 216,98 208,128 234,90 219,90"
          fill="#facc15"
          stroke="#ca8a04"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  beaker: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={166} rx={62} ry={8} />

      {/* Liquid inside beaker */}
      <path
        d="M 106 90 L 106 146 A 12 12 0 0 0 118 158 L 190 158 A 12 12 0 0 0 202 146 L 202 90 Z"
        fill="#38bdf8"
      />
      <ellipse cx="154" cy="90" rx="48" ry="8" fill="#7dd3fc" />

      {/* Wide flat-bottomed glass beaker outline with pouring spout */}
      <path
        d="M 94 42 L 106 54 L 106 146 A 12 12 0 0 0 118 158 L 190 158 A 12 12 0 0 0 202 146 L 202 42 Z"
        fill="#ffffff"
        fillOpacity="0.22"
        {...ST}
      />
      {/* Top rim ellipse */}
      <ellipse cx="148" cy="42" rx="54" ry="7" fill="#eff6ff" {...ST} />

      {/* Volume graduation lines (no text) */}
      {[68, 86, 104, 122, 140].map((y, idx) => (
        <line
          key={y}
          x1={idx % 2 === 0 ? 174 : 182}
          y1={y}
          x2="193"
          y2={y}
          stroke="#1e2f47"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      ))}

      {/* Crisp glass specular reflection */}
      <line x1="116" y1="58" x2="116" y2="144" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.78" />
      <circle cx="144" cy="128" r="3.5" fill="#bae6fd" className="vv-box vv-anim-float" />
      <circle cx="162" cy="112" r="2.5" fill="#e0f2fe" className="vv-box vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'Bunsen burner': () => (
    <VocabSvgCanvas bg="#f3f7fc">
      <GroundShadow cx={158} cy={168} rx={58} ry={8} />

      {/* Rubber gas supply hose from left */}
      <path
        d="M 38 160 C 76 160 88 140 140 140"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="12.4"
        strokeLinecap="round"
      />
      <path
        d="M 38 160 C 76 160 88 140 140 140"
        fill="none"
        stroke="#ea580c"
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Roaring blue-cyan Bunsen flame */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 158 20 C 136 46 138 72 158 84 C 178 72 180 46 158 20 Z"
          fill="#3b82f6"
          opacity="0.88"
        />
        <path
          d="M 158 42 C 146 58 148 76 158 84 C 168 76 170 58 158 42 Z"
          fill="#67e8f9"
        />
        <path
          d="M 158 58 C 153 68 154 78 158 84 C 162 78 163 68 158 58 Z"
          fill="#ecfeff"
        />
      </g>

      {/* Chrome vertical barrel */}
      <rect x="148" y="82" width="20" height="48" rx="3" fill="#cbd5e1" {...ST} />
      <line x1="153" y1="86" x2="153" y2="126" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />

      {/* Brass air-control collar with vent window */}
      <rect x="143" y="126" width="30" height="18" rx="4" fill="#fbbf24" {...ST} />
      <rect x="153" y="131" width="10" height="8" rx="2" fill="#1e2f47" />

      {/* Heavy cast-metal stepped base */}
      <path
        d="M 128 150 L 143 144 L 173 144 L 188 150 L 198 162 L 118 162 Z"
        fill="#475569"
        {...ST}
      />
    </VocabSvgCanvas>
  ),

  'laboratory / lab': () => (
    <VocabSvgCanvas bg="#eaf2fb">
      {/* Tiled upper lab wall */}
      <line x1="0" y1="62" x2="304" y2="62" stroke="#d5e3f4" strokeWidth="1.5" />
      <line x1="0" y1="92" x2="304" y2="92" stroke="#d5e3f4" strokeWidth="1.5" />

      {/* Overhead ventilation fume hood */}
      <polygon points="108,14 196,14 212,48 92,48" fill="#cbd5e1" {...ST} />
      <rect x="92" y="48" width="120" height="7" rx="3" fill="#94a3b8" {...ST_THIN} />

      {/* Left wall reagent shelf */}
      <rect x="20" y="54" width="58" height="6" rx="3" fill="#94a3b8" {...ST_THIN} />
      <rect x="28" y="34" width="14" height="20" rx="3" fill="#f59e0b" {...ST_THIN} />
      <rect x="48" y="38" width="16" height="16" rx="3" fill="#38bdf8" {...ST_THIN} />

      {/* Right wall safety cross sign */}
      <rect x="236" y="30" width="38" height="38" rx="8" fill="#ffffff" {...ST_THIN} />
      <rect x="251" y="38" width="8" height="22" rx="2" fill="#16a34a" />
      <rect x="244" y="45" width="22" height="8" rx="2" fill="#16a34a" />

      {/* Lab bench items: Microscope (left), Test-tube rack (center), Boiling flask (right) */}
      {/* Mini microscope */}
      <rect x="42" y="114" width="32" height="6" rx="2" fill="#475569" {...ST_THIN} />
      <path d="M 64 114 C 74 106 74 84 60 78" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <rect x="48" y="72" width="10" height="20" rx="3" transform="rotate(-20 53 82)" fill="#285bcc" {...ST_THIN} />
      <line x1="46" y1="98" x2="64" y2="98" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />

      {/* Center test-tube rack */}
      <rect x="116" y="96" width="66" height="24" rx="3" fill="none" stroke="#64748b" strokeWidth="2.4" />
      <rect x="126" y="80" width="9" height="36" rx="4.5" fill="#10b981" {...ST_THIN} />
      <rect x="145" y="80" width="9" height="36" rx="4.5" fill="#ef4444" {...ST_THIN} />
      <rect x="164" y="80" width="9" height="36" rx="4.5" fill="#3b82f6" {...ST_THIN} />

      {/* Right boiling flask with gentle vapor */}
      <circle cx="234" cy="104" r="15" fill="#ffffff" {...ST_THIN} />
      <path d="M 220 106 A 14 14 0 0 0 248 106 Z" fill="#a855f7" />
      <rect x="230" y="78" width="8" height="12" fill="#ffffff" {...ST_THIN} />
      <circle cx="234" cy="68" r="4" fill="#ffffff" className="vv-anim-steam" />

      {/* Full-width laboratory workbench & cabinets */}
      <rect x="14" y="120" width="276" height="11" rx="4" fill="#334155" {...ST} />
      <rect x="24" y="131" width="256" height="47" fill="#f8fafc" {...ST} />
      <line x1="110" y1="131" x2="110" y2="178" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="194" y1="131" x2="194" y2="178" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="98" y1="148" x2="98" y2="160" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="122" y1="148" x2="122" y2="160" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="182" y1="148" x2="182" y2="160" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="206" y1="148" x2="206" y2="160" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  microscope: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={66} ry={8} />

      {/* Illuminator light cone under stage */}
      <polygon
        points="136,112 118,148 154,148"
        fill="#fde047"
        opacity="0.45"
        className="vv-pivot vv-anim-rays"
        style={{ transformOrigin: '136px 148px' }}
      />

      {/* Curved C-arm */}
      <path
        d="M 176 150 C 212 132 212 68 166 56 L 154 66 C 188 76 188 126 158 144 Z"
        fill="#e2e8f0"
        {...ST}
      />

      {/* Inclined body tube & ocular eyepiece */}
      <g transform="rotate(-24 146 58)">
        <rect x="132" y="22" width="14" height="14" rx="3" fill="#1e2f47" {...ST} />
        <rect x="128" y="34" width="22" height="40" rx="5" fill="#ffffff" {...ST} />
      </g>

      {/* Revolving objective nosepiece turret */}
      <path d="M 124 74 Q 140 84 156 74" fill="#94a3b8" {...ST} />
      <rect x="126" y="78" width="8" height="16" rx="3" transform="rotate(14 130 86)" fill="#3b82f6" {...ST_THIN} />
      <rect x="138" y="79" width="9" height="20" rx="3" fill="#285bcc" {...ST_THIN} />
      <rect x="150" y="77" width="8" height="14" rx="3" transform="rotate(-18 154 84)" fill="#0d9488" {...ST_THIN} />

      {/* Specimen slide & mechanical stage */}
      <rect x="112" y="105" width="48" height="4" rx="2" fill="#bae6fd" {...ST_THIN} />
      <circle cx="136" cy="107" r="3" fill="#16a34a" />
      <rect x="98" y="109" width="82" height="7" rx="3.5" fill="#334155" {...ST} />

      {/* Focus knob on C-arm */}
      <circle cx="184" cy="112" r="11" fill="#285bcc" {...ST} />
      <circle cx="184" cy="112" r="5" fill="#dbeafe" />

      {/* Lamp housing & sturdy base */}
      <rect x="126" y="144" width="20" height="8" rx="3" fill="#fbbf24" {...ST_THIN} />
      <path d="M 96 162 L 106 150 L 200 150 L 210 162 Z" fill="#334155" {...ST} />
    </VocabSvgCanvas>
  ),

  mortar: () => (
    <VocabSvgCanvas bg="#f6f8fc">
      <GroundShadow cx={154} cy={166} rx={66} ry={8} />

      {/* Secondary muted pestle tucked behind to give context */}
      <g opacity="0.38">
        <path
          d="M 176 86 L 206 42 C 210 36 220 42 216 49 L 190 92 Z"
          fill="#cbd5e1"
          {...ST_THIN}
        />
      </g>

      {/* Highlighted focal target: Ceramic Mortar Bowl */}
      <rect x="122" y="150" width="64" height="11" rx="5" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
      <path
        d="M 92 88 C 92 140 118 154 154 154 C 190 154 216 140 216 88 Z"
        fill="#ffffff"
        stroke="#285bcc"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Subtle shading & highlight on bowl */}
      <path d="M 106 102 C 108 132 126 144 152 146" stroke="#dbeafe" strokeWidth="5" strokeLinecap="round" fill="none" />
      <ellipse cx="154" cy="88" rx="62" ry="15" fill="#eff6ff" stroke="#285bcc" strokeWidth="3" />
      <ellipse cx="154" cy="89" rx="50" ry="10" fill="#cbd5e1" {...ST_THIN} />
      {/* Crushed green botanical herbs inside bowl */}
      <path d="M 132 92 Q 154 84 176 92 Q 154 98 132 92 Z" fill="#22c55e" />

      {/* Bright directional arrow pointing directly at the mortar bowl */}
      <DirectionArrow x1={40} y1={120} x2={82} y2={120} color="#285bcc" width={3.6} className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  pestle: () => (
    <VocabSvgCanvas bg="#f6f8fc">
      <GroundShadow cx={148} cy={168} rx={62} ry={7} opacity={0.07} />

      {/* Muted secondary mortar bowl below for context */}
      <g opacity="0.38">
        <rect x="118" y="152" width="60" height="9" rx="4" fill="#cbd5e1" {...ST_THIN} />
        <path d="M 92 102 C 92 146 116 156 148 156 C 180 156 204 146 204 102 Z" fill="#f1f5f9" {...ST_THIN} />
        <ellipse cx="148" cy="102" rx="56" ry="12" fill="#e2e8f0" {...ST_THIN} />
      </g>

      {/* Highlighted focal target: Club-shaped Grinding Pestle */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '148px 104px' }}>
        <path
          d="M 184 34 C 192 28 204 38 198 48 L 162 104 C 154 116 136 116 132 104 C 128 92 140 82 150 74 Z"
          fill="#ffffff"
          stroke="#285bcc"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Rounded bulbous grinding tip */}
        <circle cx="146" cy="98" r="14" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.8" />
        <line x1="186" y1="42" x2="158" y2="82" stroke="#93c5fd" strokeWidth="3.2" strokeLinecap="round" />
      </g>

      {/* Bright directional arrow pointing directly at the pestle */}
      <DirectionArrow x1={256} y1={56} x2={210} y2={56} color="#285bcc" width={3.6} className="vv-box vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'safety goggles': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={86} ry={8} />

      {/* Elastic strap behind goggles */}
      <path
        d="M 56 88 C 34 62 76 38 152 38 C 228 38 270 62 248 88"
        fill="none"
        stroke="#334155"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Protective top & side splash guard */}
      <path
        d="M 54 74 C 70 54 234 54 250 74 L 256 96 L 48 96 Z"
        fill="#99f6e4"
        {...ST}
      />

      {/* Wrap-around polycarbonate frame & sky-blue lens */}
      <path
        d="M 48 82 C 48 68 62 64 82 64 L 222 64 C 242 64 256 68 256 82 L 252 118 C 250 132 234 138 214 138 L 176 138 C 166 138 160 116 152 116 C 144 116 138 138 128 138 L 90 138 C 70 138 54 132 52 118 Z"
        fill="#0d9488"
        {...ST}
      />
      <path
        d="M 58 84 C 58 74 68 72 84 72 L 220 72 C 236 72 246 74 246 84 L 243 114 C 241 125 229 130 212 130 L 178 130 C 168 130 162 108 152 108 C 142 108 136 130 126 130 L 92 130 C 75 130 63 125 61 114 Z"
        fill="#bae6fd"
        {...ST}
      />

      {/* Diagonal lens shine streaks & sparkle */}
      <line x1="82" y1="118" x2="108" y2="80" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      <line x1="98" y1="118" x2="116" y2="92" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
      <line x1="194" y1="118" x2="220" y2="80" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.75" />
      <StarFourPoint cx={226} cy={86} r={7} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'test tubes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={94} ry={8} />

      {/* Wooden rack back bar */}
      <rect x="64" y="96" width="176" height="9" rx="4" fill="#d97706" {...ST_THIN} />

      {/* Four slender round-bottom glass test tubes */}
      {[
        { x: 96, fill: '#10b981', top: '#34d399', lvl: 86, anim: 'vv-anim-steam' },
        { x: 133, fill: '#ef4444', top: '#f87171', lvl: 74, anim: '' },
        { x: 170, fill: '#f59e0b', top: '#fbbf24', lvl: 92, anim: 'vv-anim-steam-2' },
        { x: 207, fill: '#8b5cf6', top: '#a78bfa', lvl: 78, anim: '' },
      ].map((t) => (
        <g key={t.x}>
          {t.anim && <circle cx={t.x} cy="28" r="3.5" fill={t.top} className={t.anim} />}
          <rect x={t.x - 10} y="38" width="20" height="110" rx="10" fill="#ffffff" {...ST} />
          <path
            d={`M ${t.x - 8} ${t.lvl} L ${t.x - 8} 138 A 8 8 0 0 0 ${t.x + 8} 138 L ${t.x + 8} ${t.lvl} Z`}
            fill={t.fill}
          />
          <ellipse cx={t.x} cy={t.lvl} rx="8" ry="2.6" fill={t.top} />
          <rect x={t.x - 13} y="35" width="26" height="5" rx="2.5" fill="#e2e8f0" {...ST_THIN} />
          <line x1={t.x - 5} y1="46" x2={t.x - 5} y2="132" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
        </g>
      ))}

      {/* Rack side pillars and base */}
      <rect x="68" y="92" width="9" height="64" rx="3" fill="#b47b4c" {...ST} />
      <rect x="227" y="92" width="9" height="64" rx="3" fill="#b47b4c" {...ST} />
      <rect x="58" y="152" width="188" height="11" rx="4" fill="#85532c" {...ST} />
      <rect x="64" y="100" width="176" height="6" rx="3" fill="#b47b4c" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Experiments and evidence
     ======================================================================== */

  experiment: () => (
    <VocabSvgCanvas bg="#f2f8ff">
      <GroundShadow cx={162} cy={168} rx={72} ry={8} />

      {/* Tilted blue reagent tube pouring drops */}
      <g transform="rotate(52 106 54)">
        <rect x="97" y="22" width="18" height="62" rx="9" fill="#ffffff" {...ST} />
        <path d="M 99 48 L 99 75 A 7 7 0 0 0 113 75 L 113 48 Z" fill="#38bdf8" />
        <rect x="94" y="20" width="24" height="5" rx="2.5" fill="#e2e8f0" {...ST_THIN} />
      </g>
      <circle cx="144" cy="72" r="4" fill="#38bdf8" className="vv-box vv-anim-drip" />

      {/* Ring stand & warm heater base */}
      <line x1="222" y1="40" x2="222" y2="162" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1="162" y1="108" x2="222" y2="108" stroke="#475569" strokeWidth="3" />
      <rect x="122" y="156" width="116" height="9" rx="4" fill="#334155" {...ST} />

      {/* Reaction flask mixing blue + yellow into bright green */}
      <path
        d="M 152 84 L 152 100 L 124 146 C 122 151 125 154 131 154 L 193 154 C 199 154 202 151 200 146 L 172 100 L 172 84 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 136 126 L 126 146 L 198 146 L 188 126 Z" fill="#10b981" />
      <ellipse cx="162" cy="126" rx="26" ry="5" fill="#34d399" />

      {/* Rising discovery vapor & sparkles */}
      <circle cx="158" cy="68" r="6" fill="#6ee7b7" className="vv-anim-steam" />
      <circle cx="170" cy="56" r="4.5" fill="#fde047" className="vv-anim-steam-2" />
      <StarFourPoint cx={194} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={120} cy={104} r={6} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  hypothesis: () => (
    <VocabSvgCanvas bg="#f5f8fe">
      {/* Thought cloud enclosing glowing lightbulb + '?' mark */}
      <path
        d="M 42 104 C 30 98 30 76 46 70 C 48 50 74 42 92 52 C 110 40 138 50 140 70 C 154 76 154 98 138 106 C 134 122 110 128 94 120 C 78 128 50 122 42 104 Z"
        fill="#ffffff"
        stroke="#93c5fd"
        strokeWidth="2.6"
      />
      <circle cx="52" cy="136" r="6" fill="#ffffff" stroke="#93c5fd" strokeWidth="2.2" />
      <circle cx="38" cy="148" r="3.5" fill="#ffffff" stroke="#93c5fd" strokeWidth="2" />

      {/* Glowing idea lightbulb inside cloud */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '78px 82px' }}>
        <path
          d="M 64 78 A 14 14 0 1 1 92 78 C 92 86 86 90 85 96 L 71 96 C 70 90 64 86 64 78 Z"
          fill="#fde047"
          {...ST}
        />
      </g>
      <rect x="72" y="96" width="12" height="7" rx="2.5" fill="#94a3b8" {...ST_THIN} />

      {/* Vector '?' question mark beside lightbulb */}
      <path
        d="M 106 72 C 106 62 122 62 122 72 C 122 78 114 80 114 87"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle cx="114" cy="96" r="2.3" fill="#285bcc" />

      {/* Branching dashed prediction arrows to two candidate outcomes */}
      <path d="M 154 82 Q 180 62 204 58" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="5 4" />
      <DirectionArrow x1={194} y1={60} x2={208} y2={57} color="#285bcc" width={2.6} head={6} />
      <path d="M 154 92 Q 180 116 204 126" fill="none" stroke="#64748b" strokeWidth="2.6" strokeDasharray="5 4" />
      <DirectionArrow x1={194} y1={122} x2={208} y2={127} color="#64748b" width={2.6} head={6} />

      {/* Candidate outcome card A (emerald) & card B (coral) */}
      <rect x="216" y="34" width="54" height="46" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <circle cx="243" cy="59" r="11" fill="#22c55e" {...ST_THIN} />
      <rect x="216" y="104" width="54" height="46" rx="10" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.2" />
      <polygon points="243,115 231,137 255,137" fill="#f87171" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  observe: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Attentive human eye on left */}
      <path
        d="M 28 88 C 44 66 74 66 90 88 C 74 110 44 110 28 88 Z"
        fill="#ffffff"
        {...ST}
      />
      <circle cx="62" cy="88" r="13" fill="#3b82f6" {...ST_THIN} />
      <circle cx="64" cy="88" r="6" fill="#0f172a" />
      <circle cx="67" cy="84" r="2.4" fill="#ffffff" />
      <path d="M 32 76 Q 58 58 88 74" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />

      {/* Sightline beams through magnifying lens */}
      <polygon points="92,88 158,62 158,118" fill="#bae6fd" opacity="0.35" />
      <line x1="94" y1="84" x2="154" y2="66" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="94" y1="92" x2="154" y2="114" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 4" />

      {/* Specimen dish on right with leaf & ladybug */}
      <circle cx="234" cy="96" r="38" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.4" />
      <circle cx="234" cy="96" r="32" fill="#ecfdf5" />
      <path d="M 212 114 C 210 86 234 70 256 78 C 254 104 234 118 212 114 Z" fill="#22c55e" {...ST_THIN} />
      <circle cx="236" cy="94" r="8" fill="#ef4444" {...ST_THIN} />
      <line x1="230" y1="89" x2="242" y2="99" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="234" cy="97" r="1.5" fill="#1e2f47" />
      <circle cx="239" cy="91" r="1.5" fill="#1e2f47" />
      <line x1="208" y1="96" x2="260" y2="96" stroke="#38bdf8" strokeWidth="2.2" className="vv-box vv-anim-scan" />

      {/* Center magnifying glass */}
      <line x1="142" y1="148" x2="156" y2="118" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />
      <circle cx="168" cy="90" r="28" fill="#e0f2fe" fillOpacity="0.45" stroke="#285bcc" strokeWidth="4" />
      <path d="M 152 76 A 18 18 0 0 1 178 70" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  record: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={144} cy={171} rx={78} ry={8} />

      {/* Clipboard backing & white log sheet */}
      <rect x="74" y="24" width="128" height="142" rx="12" fill="#334155" {...ST} />
      <rect x="84" y="36" width="108" height="120" rx="6" fill="#ffffff" {...ST_THIN} />
      <rect x="114" y="18" width="48" height="14" rx="5" fill="#94a3b8" {...ST} />

      {/* Data table grid & recorded dots */}
      <rect x="94" y="46" width="88" height="14" rx="3" fill="#dbeafe" />
      {[72, 90, 108, 126, 142].map((y) => (
        <line key={y} x1="94" y1={y} x2="182" y2={y} stroke="#cbd5e1" strokeWidth="1.6" />
      ))}
      <line x1="124" y1="46" x2="124" y2="142" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="154" y1="46" x2="154" y2="142" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Recorded measurement bars & check dots */}
      <circle cx="109" cy="66" r="3" fill="#285bcc" />
      <line x1="130" y1="66" x2="148" y2="66" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      <line x1="160" y1="66" x2="174" y2="66" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />

      <circle cx="109" cy="81" r="3" fill="#285bcc" />
      <line x1="130" y1="81" x2="144" y2="81" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      <line x1="160" y1="81" x2="176" y2="81" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />

      <circle cx="109" cy="99" r="3" fill="#285bcc" />
      <line x1="130" y1="99" x2="149" y2="99" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      <line x1="160" y1="99" x2="172" y2="99" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />

      <circle cx="109" cy="117" r="3" fill="#ef4444" />
      <line x1="130" y1="117" x2="146" y2="117" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />

      {/* Poised pen actively writing on bottom row */}
      <g className="vv-box vv-anim-wave">
        <g transform="rotate(35 198 112)">
          <rect x="192" y="72" width="12" height="62" rx="4" fill="#285bcc" {...ST} />
          <polygon points="192,134 204,134 198,148" fill="#fde68a" {...ST_THIN} />
          <circle cx="198" cy="147" r="2" fill="#1e2f47" />
          <rect x="192" y="72" width="12" height="10" rx="3" fill="#93c5fd" {...ST_THIN} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'result / results': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={94} ry={8} />

      {/* Analytical results board */}
      <rect x="44" y="26" width="216" height="136" rx="14" fill="#ffffff" {...ST} />
      <path d="M 44 40 A 14 14 0 0 1 58 26 L 246 26 A 14 14 0 0 1 260 40 L 260 50 L 44 50 Z" fill="#e2ecf9" />
      <line x1="44" y1="50" x2="260" y2="50" stroke="#cbd5e1" strokeWidth="2" />

      {/* Grid lines & axes */}
      <line x1="68" y1="64" x2="68" y2="144" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="68" y1="144" x2="214" y2="144" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

      {/* Outcome bars */}
      <rect x="80" y="116" width="20" height="28" rx="4" fill="#93c5fd" {...ST_THIN} />
      <rect x="112" y="100" width="20" height="44" rx="4" fill="#60a5fa" {...ST_THIN} />
      <rect x="144" y="84" width="20" height="60" rx="4" fill="#3b82f6" {...ST_THIN} />
      <rect x="176" y="66" width="20" height="78" rx="4" fill="#10b981" {...ST_THIN} className="vv-box vv-anim-grow" />

      {/* Rising trend line */}
      <polyline
        points="90,108 122,90 154,74 186,58"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [90, 108],
        [122, 90],
        [154, 74],
        [186, 58],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.4" />
      ))}

      {/* Green verified result checkmark badge */}
      <circle cx="228" cy="112" r="19" fill="#16a34a" {...ST} />
      <path d="M 219 112 L 225 119 L 238 105" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  test: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={112} cy={166} rx={52} ry={8} />

      {/* Sample beaker on left */}
      <path
        d="M 72 82 L 72 146 A 10 10 0 0 0 82 156 L 142 156 A 10 10 0 0 0 152 146 L 152 82 Z"
        fill="#ffffff"
        {...ST}
      />
      <path
        d="M 74 106 L 74 146 A 8 8 0 0 0 82 154 L 142 154 A 8 8 0 0 0 150 146 L 150 106 Z"
        fill="#bae6fd"
      />
      <ellipse cx="112" cy="106" rx="38" ry="5" fill="#7dd3fc" />

      {/* Diagnostic pH indicator strip dipping into sample */}
      <g className="vv-box vv-anim-float">
        <rect x="102" y="24" width="20" height="104" rx="4" fill="#f8fafc" {...ST} />
        <rect x="105" y="78" width="14" height="11" fill="#fde047" />
        <rect x="105" y="91" width="14" height="11" fill="#22c55e" />
        <rect x="105" y="104" width="14" height="11" fill="#0d9488" />
        <rect x="105" y="115" width="14" height="10" fill="#285bcc" />
      </g>

      {/* Reference comparison scale card on right */}
      <rect x="178" y="34" width="84" height="122" rx="10" fill="#ffffff" {...ST} />
      {[
        { y: 48, c: '#ef4444', match: false },
        { y: 74, c: '#f59e0b', match: false },
        { y: 100, c: '#0d9488', match: true },
        { y: 126, c: '#7c3aed', match: false },
      ].map((row) => (
        <g key={row.y}>
          {row.match && (
            <rect x="183" y={row.y - 4} width="74" height="24" rx="6" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2" />
          )}
          <rect x="190" y={row.y} width="24" height="16" rx="4" fill={row.c} {...ST_THIN} />
          <line x1="222" y1={row.y + 8} x2="246" y2={row.y + 8} stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}
      <DirectionArrow x1={134} y1={108} x2={174} y2={108} color="#0d9488" width={2.8} />
    </VocabSvgCanvas>
  ),

  theory: () => (
    <VocabSvgCanvas bg="#f2f6fd">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />

      {/* Interconnected geometric framework rising from open book */}
      <line x1="94" y1="84" x2="152" y2="54" stroke="#93c5fd" strokeWidth="2.4" />
      <line x1="210" y1="84" x2="152" y2="54" stroke="#93c5fd" strokeWidth="2.4" />
      <line x1="94" y1="84" x2="152" y2="112" stroke="#93c5fd" strokeWidth="2.4" />
      <line x1="210" y1="84" x2="152" y2="112" stroke="#93c5fd" strokeWidth="2.4" />

      {/* Central orbital principle node */}
      <circle cx="152" cy="54" r="22" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 54px' }}>
        <circle cx="152" cy="54" r="14" fill="none" stroke="#285bcc" strokeWidth="1.6" strokeDasharray="4 3" />
        <circle cx="166" cy="54" r="3.5" fill="#285bcc" />
      </g>
      <circle cx="152" cy="54" r="6" fill="#fbbf24" {...ST_THIN} />

      {/* Left geometric proof node (triangle) */}
      <circle cx="94" cy="84" r="18" fill="#ffffff" {...ST_THIN} />
      <polygon points="86,91 86,75 103,91" fill="#99f6e4" stroke="#0d9488" strokeWidth="2" strokeLinejoin="round" />

      {/* Right wave harmonic node */}
      <circle cx="210" cy="84" r="18" fill="#ffffff" {...ST_THIN} />
      <path d="M 198 84 Q 204 74 210 84 T 222 84" fill="none" stroke="#7c3aed" strokeWidth="2.4" strokeLinecap="round" />

      {/* Lower connecting hub */}
      <circle cx="152" cy="112" r="11" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
      <StarFourPoint cx={152} cy={112} r={6} fill="#f59e0b" />

      {/* Open hardcover treatise book at base */}
      <path d="M 66 156 L 152 162 L 238 156 L 246 164 L 152 170 L 58 164 Z" fill="#1e3a8a" {...ST} />
      <path
        d="M 70 154 C 98 144 128 146 152 158 C 176 146 206 144 234 154 L 228 134 C 202 126 176 128 152 140 C 128 128 102 126 76 134 Z"
        fill="#ffffff"
        {...ST}
      />
      <line x1="152" y1="140" x2="152" y2="160" stroke="#94a3b8" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  evidence: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={94} ry={8} />

      {/* Inspection mat */}
      <rect x="44" y="30" width="216" height="132" rx="12" fill="#e2ecf9" {...ST} />

      {/* Left specimen card: Concentric fingerprint whorl */}
      <rect x="58" y="46" width="76" height="98" rx="8" fill="#ffffff" {...ST_THIN} />
      {[8, 14, 20, 26].map((r) => (
        <ellipse
          key={r}
          cx="96"
          cy="96"
          rx={r * 0.8}
          ry={r}
          fill="none"
          stroke="#285bcc"
          strokeWidth="2"
          strokeDasharray="10 4"
        />
      ))}

      {/* Right plate: Forensic gel electrophoresis bands */}
      <rect x="148" y="46" width="82" height="72" rx="6" fill="#0f172a" {...ST_THIN} />
      {[160, 184, 208].map((lx, idx) => (
        <g key={lx}>
          <line x1={lx} y1={58 + idx * 4} x2={lx + 12} y2={58 + idx * 4} stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />
          <line x1={lx} y1="78" x2={lx + 12} y2="78" stroke="#4ade80" strokeWidth="3.4" strokeLinecap="round" />
          <line x1={lx} y1={96 - idx * 3} x2={lx + 12} y2={96 - idx * 3} stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}

      {/* Yellow numbered tent marker '1' */}
      <polygon points="214,152 228,124 246,152" fill="#facc15" {...ST} />
      <line x1="230" y1="134" x2="230" y2="146" stroke="#1e2f47" strokeWidth="2.5" strokeLinecap="round" />

      {/* Magnifying glass & pulsing evidence ring */}
      <circle cx="110" cy="102" r="24" fill="none" stroke="#f59e0b" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <line x1="130" y1="122" x2="154" y2="146" stroke="#1e2f47" strokeWidth="6.5" strokeLinecap="round" />
      <circle cx="110" cy="102" r="26" fill="#bae6fd" fillOpacity="0.32" stroke="#1e2f47" strokeWidth="3.4" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Life science and chemistry
     ======================================================================== */

  'cell / cells': () => (
    <VocabSvgCanvas bg="#eefaf6">
      {/* Main cutaway biological cell */}
      <path
        d="M 56 96 C 54 56 92 38 134 42 C 178 46 204 72 200 106 C 196 142 162 158 120 154 C 78 150 58 130 56 96 Z"
        fill="#99f6e4"
        stroke="#0d9488"
        strokeWidth="4"
      />
      <path
        d="M 66 96 C 64 64 96 48 132 52 C 168 56 190 76 188 104 C 184 134 156 146 122 144 C 86 140 68 124 66 96 Z"
        fill="#ccfbf1"
      />

      {/* Endoplasmic reticulum folds */}
      <path
        d="M 96 82 C 88 94 94 112 108 118 M 148 74 C 160 84 160 104 148 116"
        fill="none"
        stroke="#14b8a6"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Central purple nucleus & nucleolus */}
      <circle cx="126" cy="96" r="22" fill="#a78bfa" {...ST} />
      <circle cx="131" cy="92" r="8" fill="#6d28d9" />

      {/* Bean-shaped orange mitochondria with cristae */}
      <g transform="rotate(-28 88 74)">
        <rect x="76" y="67" width="24" height="13" rx="6.5" fill="#fb923c" {...ST_THIN} />
        <polyline points="80,73 84,70 88,76 92,70 96,75" fill="none" stroke="#7c2d12" strokeWidth="1.5" />
      </g>
      <g transform="rotate(24 166 118)">
        <rect x="154" y="111" width="24" height="13" rx="6.5" fill="#fb923c" {...ST_THIN} />
        <polyline points="158,117 162,114 166,120 170,114 174,119" fill="none" stroke="#7c2d12" strokeWidth="1.5" />
      </g>
      <circle cx="96" cy="126" r="7" fill="#fde047" {...ST_THIN} />

      {/* Companion cells on right */}
      <g className="vv-box vv-anim-float">
        <circle cx="242" cy="58" r="24" fill="#bbf7d0" stroke="#16a34a" strokeWidth="3" />
        <circle cx="242" cy="58" r="9" fill="#8b5cf6" {...ST_THIN} />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="250" cy="126" r="20" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2.8" />
        <circle cx="250" cy="126" r="7.5" fill="#8b5cf6" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  chemicals: () => (
    <VocabSvgCanvas bg="#f5f7fc">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />

      {/* Left: Dark amber reagent bottle with hazard diamond */}
      <rect x="74" y="54" width="22" height="12" rx="3" fill="#1e2f47" {...ST} />
      <rect x="62" y="66" width="46" height="92" rx="8" fill="#b45309" {...ST} />
      <rect x="68" y="74" width="7" height="74" rx="3.5" fill="#fbbf24" opacity="0.35" />
      <polygon points="85,94 101,110 85,126 69,110" fill="#fde047" {...ST_THIN} />
      <line x1="85" y1="102" x2="85" y2="112" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="85" cy="118" r="1.8" fill="#1e2f47" />

      {/* Center: Volumetric flask with vivid neon-green chemical & vapor */}
      <circle cx="152" cy="28" r="4" fill="#86efac" className="vv-anim-steam" />
      <rect x="145" y="42" width="14" height="54" fill="#ffffff" {...ST} />
      <circle cx="152" cy="126" r="32" fill="#ffffff" {...ST} />
      <path d="M 122 128 A 30 30 0 0 0 182 128 Z" fill="#22c55e" />
      <ellipse cx="152" cy="128" rx="30" ry="5.5" fill="#4ade80" />
      <polygon points="144,34 160,34 157,44 147,44" fill="#64748b" {...ST_THIN} />

      {/* Right: Wide chemical jar with bright purple compound */}
      <rect x="200" y="74" width="44" height="10" rx="3" fill="#334155" {...ST} />
      <rect x="196" y="84" width="52" height="74" rx="8" fill="#ffffff" {...ST} />
      <rect x="200" y="108" width="44" height="46" rx="5" fill="#8b5cf6" />
      <ellipse cx="222" cy="108" rx="22" ry="4" fill="#a78bfa" />
    </VocabSvgCanvas>
  ),

  cloning: () => (
    <VocabSvgCanvas bg="#f2f8fd">
      {/* Left & Right identical twin sheep on bio-platforms */}
      {[80, 224].map((sx, idx) => (
        <g key={sx}>
          <ellipse cx={sx} cy="154" rx="44" ry="9" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          {/* Four legs */}
          <line x1={sx - 16} y1="126" x2={sx - 16} y2="149" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
          <line x1={sx - 6} y1="128" x2={sx - 6} y2="151" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
          <line x1={sx + 10} y1="128" x2={sx + 10} y2="151" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
          <line x1={sx + 20} y1="126" x2={sx + 20} y2="149" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
          {/* Fluffy scalloped wool cloud */}
          <path
            d={`M ${sx - 28} 112 C ${sx - 34} 98 ${sx - 22} 84 ${sx - 8} 88 C ${sx} 78 ${sx + 18} 78 ${sx + 24} 90 C ${sx + 36} 94 ${sx + 36} 114 ${sx + 24} 122 C ${sx + 18} 132 ${sx - 12} 132 ${sx - 28} 112 Z`}
            fill="#ffffff"
            {...ST}
          />
          {/* Sheep head & ears */}
          <ellipse cx={sx - 32} cy="94" rx="7" ry="3.5" transform={`rotate(-25 ${sx - 32} 94)`} fill="#334155" {...ST_THIN} />
          <ellipse cx={sx - 10} cy="94" rx="7" ry="3.5" transform={`rotate(25 ${sx - 10} 94)`} fill="#334155" {...ST_THIN} />
          <ellipse cx={sx - 21} cy="98" rx="10" ry="12" fill="#334155" {...ST} />
          <circle cx={sx - 24} cy="96" r="1.8" fill="#ffffff" />
          <circle cx={sx - 18} cy="96" r="1.8" fill="#ffffff" />
          {idx === 1 && <StarFourPoint cx={sx + 30} cy={72} r={7} fill="#38bdf8" className="vv-anim-twinkle" />}
        </g>
      ))}

      {/* Center replication arrow & identical '=' symbol */}
      <circle cx="152" cy="88" r="18" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2.4" />
      <line x1="145" y1="84" x2="159" y2="84" stroke="#0d9488" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="145" y1="92" x2="159" y2="92" stroke="#0d9488" strokeWidth="3.2" strokeLinecap="round" />
      <DirectionArrow x1={124} y1={118} x2={178} y2={118} color="#0284c7" width={3.2} className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  DNA: () => {
    const rungs = Array.from({ length: 11 }, (_, i) => {
      const x = 52 + i * 20
      const phase = (i / 10) * Math.PI * 2
      const y1 = 96 + Math.sin(phase) * 38
      const y2 = 96 - Math.sin(phase) * 38
      const c1 = i % 2 === 0 ? '#ef4444' : '#10b981'
      const c2 = i % 2 === 0 ? '#fbbf24' : '#8b5cf6'
      return { x, y1, y2, mid: 96, c1, c2 }
    })
    return (
      <VocabSvgCanvas bg="#eef5ff">
        {/* Base-pair rungs connecting the two sugar-phosphate strands */}
        {rungs.map((r) => (
          <g key={r.x}>
            <line x1={r.x} y1={r.y1.toFixed(1)} x2={r.x} y2={r.mid} stroke={r.c1} strokeWidth="4.2" strokeLinecap="round" />
            <line x1={r.x} y1={r.mid} x2={r.x} y2={r.y2.toFixed(1)} stroke={r.c2} strokeWidth="4.2" strokeLinecap="round" />
            <circle cx={r.x} cy={r.mid} r="2.2" fill="#ffffff" />
          </g>
        ))}

        {/* Sinusoidal Strand A (cobalt blue) */}
        <path
          d="M 42 96 C 68 32 126 32 152 96 C 178 160 236 160 262 96"
          fill="none"
          stroke="#285bcc"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 42 96 C 68 32 126 32 152 96 C 178 160 236 160 262 96"
          fill="none"
          stroke="#93c5fd"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Sinusoidal Strand B (teal-cyan) */}
        <path
          d="M 42 96 C 68 160 126 160 152 96 C 178 32 236 32 262 96"
          fill="none"
          stroke="#0891b2"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 42 96 C 68 160 126 160 152 96 C 178 32 236 32 262 96"
          fill="none"
          stroke="#a5f3fc"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Ambient floating molecular dots */}
        <circle cx="64" cy="40" r="4.5" fill="#60a5fa" className="vv-box vv-anim-float" />
        <circle cx="240" cy="150" r="5" fill="#2dd4bf" className="vv-box vv-anim-float-delay" />
        <StarFourPoint cx={246} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      </VocabSvgCanvas>
    )
  },

  'genetic engineering': () => (
    <VocabSvgCanvas bg="#f1faf6">
      {/* Left existing DNA segment */}
      {[44, 64, 84, 104].map((x, idx) => (
        <line key={x} x1={x} y1="104" x2={x} y2="140" stroke={idx % 2 === 0 ? '#60a5fa' : '#f87171'} strokeWidth="3.6" />
      ))}
      <path d="M 32 104 Q 74 96 116 108" fill="none" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" />
      <path d="M 32 140 Q 74 148 116 136" fill="none" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" />

      {/* Right existing DNA segment */}
      {[200, 220, 240, 260].map((x, idx) => (
        <line key={x} x1={x} y1="104" x2={x} y2="140" stroke={idx % 2 === 0 ? '#60a5fa' : '#f87171'} strokeWidth="3.6" />
      ))}
      <path d="M 188 108 Q 230 96 272 104" fill="none" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" />
      <path d="M 188 136 Q 230 148 272 140" fill="none" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" />

      {/* Micro-scissors at cut site on left */}
      <g transform="translate(106, 56)">
        <line x1="0" y1="0" x2="22" y2="34" stroke="#64748b" strokeWidth="3.4" strokeLinecap="round" />
        <line x1="22" y1="0" x2="0" y2="34" stroke="#94a3b8" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="-3" cy="-4" r="6.5" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="25" cy="-4" r="6.5" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
      </g>

      {/* Tweezers lowering glowing green engineered gene segment into the gap */}
      <g className="vv-box vv-anim-slide-down">
        <path d="M 152 20 L 142 68 M 152 20 L 162 68" stroke="#334155" strokeWidth="3.4" strokeLinecap="round" />
        <rect x="128" y="68" width="48" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
        <line x1="140" y1="73" x2="140" y2="95" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
        <line x1="152" y1="73" x2="152" y2="95" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        <line x1="164" y1="73" x2="164" y2="95" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
        <line x1="128" y1="72" x2="176" y2="72" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="128" y1="96" x2="176" y2="96" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
      </g>

      <StarFourPoint cx={188} cy={66} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'molecule / molecules': () => (
    <VocabSvgCanvas bg="#f3f7fe">
      {/* Main 3D ball-and-stick molecule */}
      <g className="vv-box vv-anim-float">
        {/* Covalent bond rods */}
        <line x1="138" y1="98" x2="80" y2="56" stroke="#1e2f47" strokeWidth="10.6" strokeLinecap="round" />
        <line x1="138" y1="98" x2="196" y2="58" stroke="#1e2f47" strokeWidth="10.6" strokeLinecap="round" />
        <line x1="138" y1="98" x2="82" y2="142" stroke="#1e2f47" strokeWidth="10.6" strokeLinecap="round" />
        <line x1="138" y1="98" x2="184" y2="146" stroke="#1e2f47" strokeWidth="10.6" strokeLinecap="round" />
        <line x1="138" y1="98" x2="80" y2="56" stroke="#cbd5e1" strokeWidth="6.4" strokeLinecap="round" />
        <line x1="138" y1="98" x2="196" y2="58" stroke="#cbd5e1" strokeWidth="6.4" strokeLinecap="round" />
        <line x1="138" y1="98" x2="82" y2="142" stroke="#cbd5e1" strokeWidth="6.4" strokeLinecap="round" />
        <line x1="138" y1="98" x2="184" y2="146" stroke="#cbd5e1" strokeWidth="6.4" strokeLinecap="round" />

        {/* Surrounding atom spheres */}
        <circle cx="80" cy="56" r="16" fill="#ef4444" {...ST} />
        <circle cx="75" cy="50" r="4.5" fill="#fecaca" />

        <circle cx="196" cy="58" r="15" fill="#10b981" {...ST} />
        <circle cx="191" cy="52" r="4" fill="#a7f3d0" />

        <circle cx="82" cy="142" r="13" fill="#38bdf8" {...ST} />
        <circle cx="78" cy="137" r="3.5" fill="#e0f2fe" />

        <circle cx="184" cy="146" r="14" fill="#f59e0b" {...ST} />
        <circle cx="179" cy="141" r="3.8" fill="#fef3c7" />

        {/* Central larger carbon/nitrogen atom */}
        <circle cx="138" cy="98" r="23" fill="#285bcc" {...ST} />
        <circle cx="130" cy="89" r="6.5" fill="#93c5fd" />
      </g>

      {/* Secondary smaller companion molecule */}
      <g className="vv-box vv-anim-float-delay">
        <line x1="248" y1="108" x2="228" y2="128" stroke="#1e2f47" strokeWidth="7.4" strokeLinecap="round" />
        <line x1="248" y1="108" x2="270" y2="126" stroke="#1e2f47" strokeWidth="7.4" strokeLinecap="round" />
        <line x1="248" y1="108" x2="228" y2="128" stroke="#cbd5e1" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="248" y1="108" x2="270" y2="126" stroke="#cbd5e1" strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="248" cy="108" r="12" fill="#8b5cf6" {...ST_THIN} />
        <circle cx="228" cy="128" r="7.5" fill="#ffffff" {...ST_THIN} />
        <circle cx="270" cy="126" r="7.5" fill="#ffffff" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  reaction: () => (
    <VocabSvgCanvas bg="#fff8f1">
      <GroundShadow cx={152} cy={168} rx={68} ry={8} />

      {/* Expanding energetic reaction shockwave */}
      <circle cx="152" cy="76" r="36" fill="none" stroke="#f97316" strokeWidth="3" className="vv-box vv-anim-pulse-ring" />

      {/* Radiating zig-zag energy sparks */}
      <polyline points="98,64 82,54 90,48 74,38" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="206,64 222,54 214,48 230,38" fill="none" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Erupting colorful exothermic foam plume */}
      <g className="vv-box vv-anim-float">
        <circle cx="136" cy="72" r="16" fill="#fde047" {...ST_THIN} />
        <circle cx="168" cy="72" r="16" fill="#fb923c" {...ST_THIN} />
        <circle cx="152" cy="54" r="20" fill="#f97316" {...ST} />
        <circle cx="152" cy="82" r="15" fill="#4ade80" {...ST_THIN} />
      </g>
      <circle cx="126" cy="40" r="5" fill="#fbbf24" className="vv-anim-steam" />
      <circle cx="180" cy="36" r="6" fill="#34d399" className="vv-anim-steam-2" />

      {/* Wide-neck reaction vessel */}
      <path
        d="M 136 86 L 136 102 L 108 150 C 106 154 109 158 115 158 L 189 158 C 195 158 198 154 196 150 L 168 102 L 168 86 Z"
        fill="#ffffff"
        fillOpacity="0.82"
        {...ST}
      />
      <path d="M 122 128 L 111 149 L 193 149 L 182 128 Z" fill="#10b981" />
      <ellipse cx="152" cy="128" rx="30" ry="5.5" fill="#fde047" />
    </VocabSvgCanvas>
  ),

  crystals: () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={166} rx={78} ry={9} />

      {/* Left angled amethyst prism */}
      <polygon points="116,148 76,82 88,64 114,76 136,144" fill="#a78bfa" {...ST} />
      <polygon points="88,64 114,76 136,144 104,146" fill="#7c3aed" {...ST_THIN} />

      {/* Right angled quartz-cyan prism */}
      <polygon points="168,144 192,72 218,58 228,80 188,148" fill="#67e8f9" {...ST} />
      <polygon points="218,58 228,80 188,148 176,146" fill="#0891b2" {...ST_THIN} />

      {/* Tall central faceted crystal spire */}
      <polygon points="130,148 134,54 152,24 170,54 174,148" fill="#c4b5fd" {...ST} />
      <polygon points="152,24 170,54 174,148 152,148" fill="#8b5cf6" {...ST_THIN} />
      <polygon points="134,54 152,24 152,64" fill="#ede9fe" {...ST_THIN} />
      <line x1="152" y1="24" x2="152" y2="148" stroke="#1e2f47" strokeWidth="2" />

      {/* Smaller front crystal shards */}
      <polygon points="104,152 96,112 112,98 126,114 128,152" fill="#ddd6fe" {...ST} />
      <polygon points="176,152 178,110 194,96 208,114 200,152" fill="#a5f3fc" {...ST} />

      {/* Mineral rock matrix base */}
      <polygon points="82,158 96,142 208,142 222,158" fill="#475569" {...ST} />

      {/* Sparkling facet glints */}
      <StarFourPoint cx={152} cy={22} r={8} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={54} r={6.5} fill="#bae6fd" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={80} cy={60} r={6.5} fill="#ddd6fe" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Materials, states, and physical processes
     ======================================================================== */

  boil: () => (
    <VocabSvgCanvas bg="#fff8f1">
      <GroundShadow cx={152} cy={170} rx={74} ry={8} />

      {/* Glowing red stove heating coil */}
      <rect x="102" y="154" width="100" height="8" rx="4" fill="#ef4444" {...ST} />
      <line x1="112" y1="158" x2="192" y2="158" stroke="#fde047" strokeWidth="2.4" strokeDasharray="8 6" />

      {/* Pot side handles */}
      <path d="M 92 88 L 76 88 A 6 6 0 0 0 76 102 L 92 102" fill="none" {...ST} />
      <path d="M 212 88 L 228 88 A 6 6 0 0 1 228 102 L 212 102" fill="none" {...ST} />

      {/* Clear cooking pot with roiling water */}
      <path
        d="M 92 66 L 92 142 A 10 10 0 0 0 102 152 L 202 152 A 10 10 0 0 0 212 142 L 212 66 Z"
        fill="#ffffff"
        {...ST}
      />
      <path
        d="M 94 90 Q 123 82 152 90 T 210 90 L 210 142 A 8 8 0 0 1 202 150 L 102 150 A 8 8 0 0 1 94 142 Z"
        fill="#38bdf8"
      />
      <path
        d="M 96 90 Q 124 82 152 90 T 208 90"
        fill="none"
        stroke="#bae6fd"
        strokeWidth="4"
        strokeLinecap="round"
        className="vv-box vv-anim-wave"
      />

      {/* Vigorous rising boiling bubbles */}
      <g className="vv-box vv-anim-slide-up">
        <circle cx="118" cy="134" r="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
        <circle cx="152" cy="122" r="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
        <circle cx="184" cy="130" r="6.5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
        <circle cx="134" cy="104" r="7" fill="#ffffff" stroke="#0284c7" strokeWidth="1.6" />
        <circle cx="170" cy="102" r="7.5" fill="#ffffff" stroke="#0284c7" strokeWidth="1.6" />
      </g>

      {/* Steam wisps escaping top */}
      <path d="M 132 58 Q 126 44 136 32" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 172 56 Q 166 42 176 30" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  burn: () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={166} rx={78} ry={9} />

      {/* Smoke wisps above flame */}
      <circle cx="136" cy="24" r="7" fill="#cbd5e1" className="vv-anim-steam" />
      <circle cx="168" cy="20" r="6" fill="#cbd5e1" className="vv-anim-steam-2" />

      {/* Layered roaring fire flame */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 152 24 C 118 58 100 94 116 128 C 126 144 178 144 188 128 C 204 94 186 58 152 24 Z"
          fill="#ef4444"
          {...ST}
        />
        <path
          d="M 152 46 C 128 72 118 98 128 124 C 136 136 168 136 176 124 C 186 98 176 72 152 46 Z"
          fill="#f97316"
        />
        <path
          d="M 152 72 C 138 90 134 108 140 124 C 146 132 158 132 164 124 C 170 108 166 90 152 72 Z"
          fill="#fde047"
        />
      </g>

      {/* Crossed burning wooden logs */}
      <g transform="rotate(-14 152 144)">
        <rect x="88" y="134" width="128" height="20" rx="8" fill="#85532c" {...ST} />
        <ellipse cx="94" cy="144" rx="5" ry="9" fill="#d97706" {...ST_THIN} />
      </g>
      <g transform="rotate(14 152 144)">
        <rect x="88" y="134" width="128" height="20" rx="8" fill="#b47b4c" {...ST} />
        <ellipse cx="210" cy="144" rx="5" ry="9" fill="#fde68a" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  cool: () => (
    <VocabSvgCanvas bg="#eef8ff">
      <GroundShadow cx={128} cy={166} rx={72} ry={8} />

      {/* Ice-bath cooling tray & chilled beaker */}
      <rect x="88" y="64" width="80" height="86" rx="8" fill="#ffffff" {...ST} />
      <rect x="91" y="96" width="74" height="51" rx="5" fill="#38bdf8" />
      <path d="M 60 116 L 196 116 L 186 156 L 70 156 Z" fill="#bae6fd" fillOpacity="0.82" {...ST} />
      {/* Ice cubes packed in tray */}
      <rect x="74" y="122" width="20" height="18" rx="4" fill="#ecfeff" {...ST_THIN} />
      <rect x="162" y="122" width="20" height="18" rx="4" fill="#ecfeff" {...ST_THIN} />
      <rect x="118" y="130" width="20" height="18" rx="4" fill="#ecfeff" {...ST_THIN} />

      {/* Cool breeze swirls */}
      <path
        d="M 42 74 Q 82 62 118 74 A 7 7 0 1 0 112 62"
        fill="none"
        stroke="#0284c7"
        strokeWidth="3"
        strokeLinecap="round"
        className="vv-box vv-anim-wave"
      />
      <path
        d="M 48 92 Q 92 82 134 92"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="vv-box vv-anim-wave-delay"
      />

      {/* Right thermometer dropping into cool blue zone */}
      <rect x="228" y="34" width="16" height="98" rx="8" fill="#ffffff" {...ST} />
      <circle cx="236" cy="140" r="15" fill="#0284c7" {...ST} />
      <rect x="232" y="96" width="8" height="40" rx="4" fill="#0284c7" />
      <DirectionArrow x1={266} y1={52} x2={266} y2={116} color="#0284c7" width={3.4} className="vv-box vv-anim-slide-down" />
    </VocabSvgCanvas>
  ),

  dissolve: () => (
    <VocabSvgCanvas bg="#f2f8ff">
      <GroundShadow cx={152} cy={168} rx={64} ry={8} />

      {/* Clear glass tumbler of water */}
      <path
        d="M 96 46 L 104 150 A 10 10 0 0 0 114 158 L 190 158 A 10 10 0 0 0 200 150 L 208 46 Z"
        fill="#ffffff"
        {...ST}
      />
      <path
        d="M 100 76 L 106 148 A 8 8 0 0 0 114 155 L 190 155 A 8 8 0 0 0 198 148 L 204 76 Z"
        fill="#bae6fd"
      />
      <ellipse cx="152" cy="76" rx="52" ry="6" fill="#7dd3fc" />

      {/* Stirring glass rod */}
      <line x1="186" y1="24" x2="132" y2="142" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />

      {/* Half-intact sugar/salt cube dissolving into dispersed granules */}
      <g transform="rotate(-15 148 108)">
        <path
          d="M 130 92 L 154 92 L 154 108 L 144 118 L 130 118 Z"
          fill="#ffffff"
          stroke="#285bcc"
          strokeWidth="2.4"
          strokeDasharray="24 4"
        />
      </g>
      <g className="vv-box vv-anim-wave">
        {[
          [160, 108, 3],
          [170, 116, 2.6],
          [156, 124, 2.8],
          [178, 128, 2.2],
          [144, 134, 2.5],
          [168, 138, 2],
          [184, 114, 2],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" />
        ))}
      </g>

      {/* Circular mixing swirl arrow */}
      <path
        d="M 118 122 C 126 142 178 142 186 122"
        fill="none"
        stroke="#0284c7"
        strokeWidth="2.4"
        strokeDasharray="5 4"
      />
    </VocabSvgCanvas>
  ),

  evaporate: () => (
    <VocabSvgCanvas bg="#f3f9ff">
      {/* Warm sun driving evaporation */}
      <SunWithRays cx={246} cy={44} r={20} rayLen={8} />

      {/* Ground surface */}
      <rect x="24" y="132" width="256" height="40" rx="10" fill="#e2e8f0" {...ST_THIN} />

      {/* Dashed original puddle boundary + shrinking inner water puddle */}
      <ellipse cx="138" cy="152" rx="92" ry="15" fill="none" stroke="#60a5fa" strokeWidth="2.2" strokeDasharray="6 4" />
      <ellipse cx="138" cy="152" rx="56" ry="9.5" fill="#38bdf8" {...ST} />
      <ellipse cx="126" cy="150" rx="22" ry="3" fill="#bae6fd" />

      {/* Wavy upward water-vapor ribbons lifting into the air */}
      {[96, 138, 180].map((x, idx) => (
        <g key={x} className={idx === 1 ? 'vv-anim-steam-2' : 'vv-anim-steam'}>
          <path
            d={`M ${x} 138 Q ${x - 10} 118 ${x} 98 T ${x} 58`}
            fill="none"
            stroke="#0284c7"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d={`M ${x - 6} 66 L ${x} 56 L ${x + 6} 66`}
            fill="none"
            stroke="#0284c7"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  float: () => (
    <VocabSvgCanvas bg="#eff7ff">
      {/* Clear water tank cross-section */}
      <rect x="52" y="42" width="200" height="122" rx="10" fill="#ffffff" {...ST} />
      <path
        d="M 54 96 Q 103 90 152 96 T 250 96 L 250 154 A 8 8 0 0 1 242 162 L 62 162 A 8 8 0 0 1 54 154 Z"
        fill="#38bdf8"
        fillOpacity="0.82"
      />

      {/* Buoyant red-and-white lifebuoy / cork block bobbing right at surface */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="144" cy="94" rx="34" ry="13" fill="#ffffff" {...ST} />
        <path d="M 112 90 L 126 84 L 126 104 L 112 98 Z" fill="#ef4444" />
        <path d="M 176 90 L 162 84 L 162 104 L 176 98 Z" fill="#ef4444" />
        <ellipse cx="144" cy="92" rx="14" ry="5" fill="#38bdf8" {...ST_THIN} />
      </g>

      {/* Surface waterline wave & upward buoyancy arrow */}
      <path d="M 54 96 Q 103 90 152 96 T 250 96" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
      <DirectionArrow x1={216} y1={124} x2={216} y2={68} color="#16a34a" width={3.6} />
    </VocabSvgCanvas>
  ),

  freeze: () => (
    <VocabSvgCanvas bg="#eaf5ff">
      <GroundShadow cx={128} cy={166} rx={68} ry={8} />

      {/* Solidified translucent ice block with sharp frost facets */}
      <rect x="68" y="64" width="112" height="92" rx="12" fill="#bae6fd" {...ST} />
      <polygon points="68,76 118,64 156,64 68,128" fill="#e0f2fe" />
      <polygon points="104,156 180,96 180,144 168,156" fill="#7dd3fc" />
      <rect x="68" y="64" width="112" height="92" rx="12" fill="none" {...ST} />

      {/* Hanging icicles along top rim */}
      <polygon points="82,64 90,64 86,84" fill="#ffffff" {...ST_THIN} />
      <polygon points="148,64 158,64 153,90" fill="#ffffff" {...ST_THIN} />

      {/* 6-axis crystal snowflake emblem */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '124px 110px' }}>
        {[0, 60, 120].map((deg) => (
          <line
            key={deg}
            x1="124"
            y1="86"
            x2="124"
            y2="134"
            transform={`rotate(${deg} 124 110)`}
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Sub-zero frosty thermometer on right */}
      <rect x="224" y="36" width="16" height="96" rx="8" fill="#ffffff" {...ST} />
      <circle cx="232" cy="140" r="15" fill="#38bdf8" {...ST} />
      <rect x="228" y="114" width="8" height="22" rx="4" fill="#38bdf8" />
      <StarFourPoint cx={202} cy={48} r={7} fill="#38bdf8" className="vv-anim-snow" />
      <StarFourPoint cx={262} cy={78} r={6} fill="#60a5fa" className="vv-anim-snow-2" />
    </VocabSvgCanvas>
  ),

  gas: () => (
    <VocabSvgCanvas bg="#f4f7fd">
      <GroundShadow cx={132} cy={170} rx={58} ry={8} />

      {/* Escaping misty gas cloud from open side nozzle */}
      <g className="vv-anim-steam">
        <path
          d="M 196 86 C 208 68 232 68 240 82 C 258 78 272 96 260 112 C 250 124 222 122 210 108 Z"
          fill="#c4b5fd"
          fillOpacity="0.65"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeDasharray="5 3"
        />
      </g>

      {/* Brass top valve & side nozzle */}
      <rect x="124" y="34" width="16" height="16" fill="#94a3b8" {...ST} />
      <ellipse cx="132" cy="30" rx="18" ry="5" fill="#ef4444" {...ST} />
      <rect x="182" y="88" width="18" height="10" rx="3" fill="#94a3b8" {...ST} />

      {/* Transparent spherical gas container */}
      <circle cx="132" cy="104" r="54" fill="#ffffff" fillOpacity="0.78" {...ST} />

      {/* Rapidly moving, widely spaced gas molecules inside */}
      <g className="vv-box vv-anim-float">
        <circle cx="104" cy="82" r="5.5" fill="#8b5cf6" {...ST_THIN} />
        <line x1="92" y1="74" x2="99" y2="79" stroke="#8b5cf6" strokeWidth="1.8" strokeDasharray="2 2" />
        <circle cx="156" cy="78" r="5.5" fill="#06b6d4" {...ST_THIN} />
        <circle cx="132" cy="134" r="5.5" fill="#8b5cf6" {...ST_THIN} />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="102" cy="122" r="5.5" fill="#06b6d4" {...ST_THIN} />
        <circle cx="162" cy="118" r="5.5" fill="#8b5cf6" {...ST_THIN} />
        <circle cx="130" cy="100" r="5.5" fill="#06b6d4" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  heat: () => (
    <VocabSvgCanvas bg="#fff6ed">
      <GroundShadow cx={128} cy={168} rx={72} ry={8} />

      {/* Warm thermal aura */}
      <circle cx="128" cy="114" r="54" fill="#fed7aa" opacity="0.55" className="vv-box vv-anim-dawn-glow" />

      {/* Red-hot glowing thermal burner plate */}
      <rect x="64" y="138" width="128" height="18" rx="8" fill="#334155" {...ST} />
      <ellipse cx="128" cy="138" rx="54" ry="8" fill="#ef4444" {...ST} />
      <ellipse cx="128" cy="138" rx="34" ry="4.5" fill="#fde047" />

      {/* Rising red-orange wavy thermal heat waves */}
      {[88, 114, 142, 168].map((x, idx) => (
        <path
          key={x}
          d={`M ${x} 122 Q ${x - 9} 102 ${x} 82 T ${x} 42`}
          fill="none"
          stroke={idx % 2 === 0 ? '#ef4444' : '#f97316'}
          strokeWidth="3.8"
          strokeLinecap="round"
          className={idx % 2 === 0 ? 'vv-anim-steam' : 'vv-anim-steam-2'}
        />
      ))}

      {/* High-temperature crimson thermometer on right */}
      <rect x="226" y="34" width="16" height="98" rx="8" fill="#ffffff" {...ST} />
      <circle cx="234" cy="140" r="15" fill="#ef4444" {...ST} />
      <rect x="230" y="44" width="8" height="92" rx="4" fill="#ef4444" />
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '234px 44px' }}>
        <line x1="214" y1="42" x2="220" y2="45" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="254" y1="42" x2="248" y2="45" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="234" y1="22" x2="234" y2="28" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  liquid: () => (
    <VocabSvgCanvas bg="#eff8ff">
      <GroundShadow cx={118} cy={168} rx={64} ry={8} />

      {/* Falling blue water droplet */}
      <path
        d="M 118 28 C 110 40 109 48 118 48 C 127 48 126 40 118 28 Z"
        fill="#0284c7"
        {...ST_THIN}
        className="vv-box vv-anim-drip"
      />

      {/* Open glass bowl with sloshing fluid wave */}
      <path
        d="M 58 64 L 66 146 A 12 12 0 0 0 78 158 L 158 158 A 12 12 0 0 0 170 146 L 178 64 Z"
        fill="#ffffff"
        {...ST}
      />
      <path
        d="M 63 98 Q 92 86 118 98 T 173 98 L 168 146 A 10 10 0 0 1 158 155 L 78 155 A 10 10 0 0 1 68 146 Z"
        fill="#0ea5e9"
      />
      <path
        d="M 64 98 Q 92 86 118 98 T 172 98"
        fill="none"
        stroke="#7dd3fc"
        strokeWidth="4.5"
        strokeLinecap="round"
        className="vv-box vv-anim-wave"
      />

      {/* Zoomed particle-state inset showing close, flowing liquid molecules */}
      <line x1="164" y1="108" x2="196" y2="92" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="232" cy="84" r="38" fill="#ffffff" stroke="#0284c7" strokeWidth="2.8" />
      {[
        [214, 72],
        [230, 68],
        [248, 74],
        [210, 88],
        [226, 86],
        [244, 90],
        [218, 104],
        [236, 104],
        [252, 102],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6.5" fill="#38bdf8" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  melt: () => (
    <VocabSvgCanvas bg="#f4f9ff">
      {/* Warm golden sun in corner */}
      <SunWithRays cx={56} cy={42} r={18} rayLen={7} />

      {/* Expanding liquid puddle underneath */}
      <ellipse cx="158" cy="148" rx="86" ry="16" fill="#38bdf8" {...ST} />
      <ellipse cx="142" cy="146" rx="46" ry="7" fill="#7dd3fc" />

      {/* Slumping, rounded melting ice cube */}
      <path
        d="M 116 82 C 116 68 128 62 158 62 C 188 62 198 68 198 84 L 202 136 C 202 144 184 148 158 148 C 132 148 114 144 114 136 Z"
        fill="#bae6fd"
        {...ST}
      />
      <path d="M 124 76 Q 158 70 188 76" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <rect x="124" y="84" width="8" height="36" rx="4" fill="#ffffff" opacity="0.7" />

      {/* Falling meltwater droplets */}
      <circle cx="114" cy="112" r="4" fill="#38bdf8" className="vv-box vv-anim-drip" />
      <circle cx="202" cy="104" r="4" fill="#38bdf8" className="vv-box vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  pour: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={188} cy={168} rx={54} ry={8} />

      {/* Continuous blue liquid stream pouring from spout into cup */}
      <path
        d="M 138 68 Q 168 92 174 142 L 184 142 Q 178 88 144 62 Z"
        fill="#2563eb"
      />
      <circle cx="164" cy="108" r="3.5" fill="#93c5fd" className="vv-box vv-anim-drip" />

      {/* Tilted glass pitcher in upper left */}
      <g transform="rotate(42 94 58)">
        <path d="M 66 36 L 52 36 A 10 10 0 0 0 52 68 L 66 68" fill="none" {...ST} />
        <path
          d="M 66 26 L 122 26 L 132 18 L 122 86 A 8 8 0 0 1 114 94 L 74 94 A 8 8 0 0 1 66 86 Z"
          fill="#ffffff"
          fillOpacity="0.88"
          {...ST}
        />
        <path d="M 70 54 L 120 42 L 118 86 L 70 86 Z" fill="#3b82f6" />
      </g>

      {/* Receiving glass tumbler on bottom right */}
      <path
        d="M 146 104 L 152 152 A 8 8 0 0 0 160 160 L 216 160 A 8 8 0 0 0 224 152 L 230 104 Z"
        fill="#ffffff"
        fillOpacity="0.45"
        {...ST}
      />
      <path
        d="M 150 132 Q 188 126 226 132 L 223 152 A 6 6 0 0 1 216 157 L 160 157 A 6 6 0 0 1 153 152 Z"
        fill="#2563eb"
      />
      <ellipse cx="188" cy="132" rx="37" ry="5" fill="#60a5fa" />
    </VocabSvgCanvas>
  ),

  'sink (action)': () => (
    <VocabSvgCanvas bg="#eff7ff">
      {/* Clear deep water tank cross-section */}
      <rect x="52" y="38" width="200" height="128" rx="10" fill="#ffffff" {...ST} />
      <path
        d="M 54 66 Q 103 62 152 66 T 250 66 L 250 156 A 8 8 0 0 1 242 164 L 62 164 A 8 8 0 0 1 54 156 Z"
        fill="#38bdf8"
        fillOpacity="0.78"
      />
      {/* Sandy tank floor */}
      <path d="M 54 150 L 250 150 L 250 157 A 7 7 0 0 1 243 164 L 61 164 A 7 7 0 0 1 54 157 Z" fill="#fde68a" />
      <path d="M 54 66 Q 103 62 152 66 T 250 66" fill="none" stroke="#0284c7" strokeWidth="2.8" strokeLinecap="round" />

      {/* Heavy stone weight plunging straight to the bottom */}
      <g className="vv-box vv-anim-slide-down">
        <polygon
          points="116,136 126,118 154,116 168,132 162,148 122,148"
          fill="#475569"
          {...ST}
        />
        <polygon points="126,118 154,116 148,130 124,132" fill="#64748b" />
      </g>

      {/* Trailing air bubbles & bold downward action arrow */}
      <circle cx="142" cy="98" r="4" fill="#e0f2fe" className="vv-anim-steam" />
      <circle cx="136" cy="82" r="3" fill="#e0f2fe" className="vv-anim-steam-2" />
      <DirectionArrow x1={206} y1={78} x2={206} y2={142} color="#ef4444" width={3.8} />
    </VocabSvgCanvas>
  ),

  solid: () => (
    <VocabSvgCanvas bg="#f4f7fb">
      <GroundShadow cx={116} cy={164} rx={60} ry={9} />

      {/* Rigid isometric 3D solid block */}
      <polygon points="116,56 168,82 116,108 64,82" fill="#93c5fd" {...ST} />
      <polygon points="64,82 116,108 116,160 64,134" fill="#3b82f6" {...ST} />
      <polygon points="168,82 116,108 116,160 168,134" fill="#1d4ed8" {...ST} />

      {/* Zoomed particle-state inset showing tightly locked 3x3 crystalline lattice */}
      <line x1="168" y1="98" x2="194" y2="88" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="234" cy="84" r="38" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2.8" />
      {/* Lattice bonds */}
      {[66, 84, 102].map((y) => (
        <line key={y} x1="216" y1={y} x2="252" y2={y} stroke="#94a3b8" strokeWidth="2.6" />
      ))}
      {[216, 234, 252].map((x) => (
        <line key={x} x1={x} y1="66" x2={x} y2="102" stroke="#94a3b8" strokeWidth="2.6" />
      ))}
      {[66, 84, 102].flatMap((y) =>
        [216, 234, 252].map((x) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6.2" fill="#285bcc" {...ST_THIN} />
        )),
      )}
    </VocabSvgCanvas>
  ),

  steam: () => (
    <VocabSvgCanvas bg="#f0f6fc">
      <GroundShadow cx={112} cy={168} rx={58} ry={8} />

      {/* Stovetop kettle at bottom-left */}
      <path d="M 80 112 C 80 82 140 82 140 112" fill="none" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
      <rect x="98" y="80" width="24" height="7" rx="3.5" fill="#ef4444" {...ST_THIN} />
      <path d="M 142 134 L 168 110 L 176 118 L 150 148 Z" fill="#0d9488" {...ST} />
      <path
        d="M 70 158 C 68 122 86 106 110 106 C 134 106 152 122 150 158 Z"
        fill="#14b8a6"
        {...ST}
      />
      <ellipse cx="110" cy="106" rx="18" ry="5" fill="#cbd5e1" {...ST_THIN} />

      {/* Focal billowing white & sky-blue steam plume rising from spout */}
      <g className="vv-anim-steam">
        <path
          d="M 176 106 C 170 90 184 76 198 80 C 202 60 226 52 242 64 C 260 58 276 76 266 94 C 258 108 236 112 222 104 C 206 114 184 114 176 106 Z"
          fill="#ffffff"
          stroke="#60a5fa"
          strokeWidth="2.6"
        />
      </g>
      <g className="vv-anim-steam-2">
        <path
          d="M 188 62 C 184 44 202 30 220 36 C 232 24 256 32 252 50 C 248 64 224 68 208 60 Z"
          fill="#eff6ff"
          stroke="#93c5fd"
          strokeWidth="2.2"
        />
      </g>
      <DirectionArrow x1={166} y1={82} x2={188} y2={58} color="#3b82f6" width={2.8} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 5: Electricity and magnetism
     ======================================================================== */

  attract: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Curved magnetic flux lines connecting opposite poles N -> S */}
      <path d="M 116 78 Q 152 52 188 78" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeDasharray="5 4" />
      <path d="M 116 114 Q 152 140 188 114" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeDasharray="5 4" />
      <line x1="128" y1="96" x2="176" y2="96" stroke="#16a34a" strokeWidth="2.4" strokeDasharray="4 3" />

      {/* Left bar magnet sliding right (S outer, N inner) */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="34" y="78" width="48" height="36" rx="4" fill="#2563eb" {...ST} />
        <rect x="82" y="78" width="48" height="36" rx="4" fill="#ef4444" {...ST} />
        <VectorLetterS cx={58} cy={96} />
        <VectorLetterN cx={106} cy={96} />
      </g>

      {/* Right bar magnet sliding left (S inner, N outer - opposite poles facing!) */}
      <g className="vv-box vv-anim-slide-left">
        <rect x="174" y="78" width="48" height="36" rx="4" fill="#2563eb" {...ST} />
        <rect x="222" y="78" width="48" height="36" rx="4" fill="#ef4444" {...ST} />
        <VectorLetterS cx={198} cy={96} />
        <VectorLetterN cx={246} cy={96} />
      </g>

      {/* Bold inward attraction arrows */}
      <DirectionArrow x1={88} y1={48} x2={138} y2={48} color="#16a34a" width={3.4} />
      <DirectionArrow x1={216} y1={48} x2={166} y2={48} color="#16a34a" width={3.4} />
    </VocabSvgCanvas>
  ),

  'electric shock': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Wall power socket on left */}
      <rect x="28" y="64" width="52" height="68" rx="8" fill="#ffffff" {...ST} />
      <circle cx="54" cy="98" r="18" fill="#f1f5f9" {...ST_THIN} />
      <line x1="48" y1="90" x2="48" y2="100" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="60" y1="90" x2="60" y2="100" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="54" cy="107" r="2.5" fill="#1e2f47" />

      {/* Spiky electric shock starburst */}
      <polygon
        points="196,42 208,66 234,52 222,78 250,86 226,102 246,124 218,120 214,148 196,126 176,146 176,118 150,122 168,100 148,80 176,78 168,52 190,66"
        fill="#fde047"
        stroke="#ea580c"
        strokeWidth="2.4"
        strokeLinejoin="round"
        className="vv-box vv-anim-twinkle"
      />

      {/* Jagged lightning bolt arc leaping from outlet */}
      <polygon
        points="66,94 114,72 106,92 164,74 118,110 126,92"
        fill="#facc15"
        stroke="#ca8a04"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Recoiling shivering hand silhouette */}
      <g className="vv-box vv-anim-shiver">
        <path
          d="M 192 126 L 184 102 L 174 88 C 171 84 177 80 181 84 L 190 96 L 190 74 C 190 69 197 69 197 74 L 197 94 L 204 72 C 205 67 212 69 211 74 L 206 96 L 216 78 C 218 74 224 77 222 82 L 212 104 L 222 98 C 226 96 230 102 225 106 L 210 126 Z"
          fill="#fbd3b4"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  magnet: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={72} ry={8} />

      {/* Classic tilted U-shaped horseshoe magnet */}
      <g transform="rotate(-32 122 96)">
        <path
          d="M 80 54 L 80 112 A 42 42 0 0 0 164 112 L 164 54 L 140 54 L 140 112 A 18 18 0 0 1 104 112 L 104 54 Z"
          fill="#ef4444"
          {...ST}
        />
        {/* Silver pole tips */}
        <rect x="80" y="42" width="24" height="18" rx="2" fill="#cbd5e1" {...ST} />
        <rect x="140" y="42" width="24" height="18" rx="2" fill="#cbd5e1" {...ST} />
        <VectorLetterN cx={92} cy={74} size={10} />
        <VectorLetterS cx={152} cy={74} size={10} />
      </g>

      {/* Dashed magnetic field arcs */}
      <path d="M 142 54 Q 186 48 182 94" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeDasharray="5 4" />
      <path d="M 154 66 Q 174 68 170 88" fill="none" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 4" />

      {/* Metallic paperclips & nails flying toward poles */}
      <g className="vv-box vv-anim-float">
        <rect x="196" y="54" width="28" height="10" rx="5" transform="rotate(-22 210 59)" fill="none" stroke="#475569" strokeWidth="3" />
        <line x1="204" y1="98" x2="238" y2="112" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        <line x1="236" y1="106" x2="240" y2="118" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="218" y="76" width="26" height="9" rx="4.5" transform="rotate(12 231 80)" fill="none" stroke="#64748b" strokeWidth="2.8" />
      </g>
    </VocabSvgCanvas>
  ),

  repel: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Opposing curved magnetic field lines deflecting away at center */}
      <path d="M 122 78 Q 146 66 146 42" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="5 3" />
      <path d="M 182 78 Q 158 66 158 42" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="5 3" />
      <path d="M 122 114 Q 146 126 146 150" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="5 3" />
      <path d="M 182 114 Q 158 126 158 150" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="5 3" />
      <line x1="152" y1="54" x2="152" y2="138" stroke="#fca5a5" strokeWidth="2" strokeDasharray="3 3" />

      {/* Left bar magnet pushing left (S outer, N inner) */}
      <g className="vv-box vv-anim-slide-left">
        <rect x="38" y="78" width="46" height="36" rx="4" fill="#2563eb" {...ST} />
        <rect x="84" y="78" width="46" height="36" rx="4" fill="#ef4444" {...ST} />
        <VectorLetterS cx={61} cy={96} />
        <VectorLetterN cx={107} cy={96} />
      </g>

      {/* Right bar magnet pushing right (N inner, S outer - like N poles colliding!) */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="174" y="78" width="46" height="36" rx="4" fill="#ef4444" {...ST} />
        <rect x="220" y="78" width="46" height="36" rx="4" fill="#2563eb" {...ST} />
        <VectorLetterN cx={197} cy={96} />
        <VectorLetterS cx={243} cy={96} />
      </g>

      {/* Bold outward repulsion arrows */}
      <DirectionArrow x1={128} y1={48} x2={76} y2={48} color="#ef4444" width={3.4} />
      <DirectionArrow x1={176} y1={48} x2={228} y2={48} color="#ef4444" width={3.4} />
    </VocabSvgCanvas>
  ),

  'static electricity': () => (
    <VocabSvgCanvas bg="#f6f4ff">
      {/* Person bust on lower-left with hair standing straight up toward charged balloon */}
      <path d="M 52 178 C 54 152 74 142 98 142 C 122 142 142 152 144 178 Z" fill="#3b82f6" {...ST} />
      <circle cx="98" cy="126" r="22" fill="#fbd3b4" {...ST} />
      <circle cx="92" cy="126" r="2.2" fill="#1e2f47" />
      <circle cx="106" cy="126" r="2.2" fill="#1e2f47" />
      <path d="M 94 134 Q 99 138 104 134" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* Hair base + statically attracted rising hair strands */}
      <path d="M 76 126 C 74 106 118 102 120 124" fill="#4a3525" {...ST} />
      <path d="M 84 110 Q 98 86 136 74" fill="none" stroke="#4a3525" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 94 106 Q 116 84 150 78" fill="none" stroke="#4a3525" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 104 108 Q 128 92 158 88" fill="none" stroke="#4a3525" strokeWidth="3" strokeLinecap="round" />
      <path d="M 112 114 Q 136 104 162 100" fill="none" stroke="#4a3525" strokeWidth="2.8" strokeLinecap="round" />

      {/* Charged rubber balloon hovering in upper-right */}
      <g className="vv-box vv-anim-float">
        <path d="M 212 116 Q 222 138 214 162" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <polygon points="212,110 206,118 218,118" fill="#e11d48" {...ST_THIN} />
        <ellipse cx="212" cy="70" rx="34" ry="42" fill="#fb7185" {...ST} />
        <path d="M 192 52 A 22 28 0 0 1 208 38" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
        {/* Negative '-' charges along balloon edge */}
        <line x1="184" y1="70" x2="192" y2="70" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="188" y1="86" x2="196" y2="86" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="198" y1="98" x2="206" y2="98" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Crackling static mini-sparks between hair tips & balloon */}
      <g className="vv-box vv-anim-twinkle">
        <polyline points="154,68 164,62 160,70 172,64" fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="164,86 172,82 169,90 178,86" fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
