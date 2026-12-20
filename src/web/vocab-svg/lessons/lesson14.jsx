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
   Lesson 14: The body (64 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   Palette & stroke conventions aligned with VocabVectorPrimitives.
   ========================================================================== */

const INK = '#1e2f47'
const SKIN = '#fbd3b4'
const SKIN_SHADE = '#f0b68c'
const SKIN_DEEP = '#dfa378'
const SKIN_MUTED = '#e8eef6'
const HAIR = '#3b261d'
const CORAL = '#ef4444'
const CORAL_SOFT = '#fecaca'
const BLUE = '#285bcc'

function CalloutRing({ cx, cy, rx, ry = rx, color = CORAL }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} opacity="0.16" />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeDasharray="5 3.5"
      />
    </g>
  )
}

function Teardrop({ cx, cy, r = 5.5, fill = '#38bdf8', stroke = '#0284c7', className = '' }) {
  const d = `M ${cx} ${cy - r * 1.65} C ${cx + r * 0.9} ${cy - r * 0.4} ${cx + r} ${cy + r * 0.25} ${cx + r} ${cy + r * 0.55} A ${r} ${r} 0 1 1 ${cx - r} ${cy + r * 0.55} C ${cx - r} ${cy + r * 0.25} ${cx - r * 0.9} ${cy - r * 0.4} ${cx} ${cy - r * 1.65} Z`
  return <path d={d} fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" className={className || undefined} />
}

function QuestionGlyph({ cx, cy, scale = 1, color = BLUE }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <path
        d="M -6 -8 C -6 -14 6 -14 6 -7 C 6 -2 0 -1 0 4"
        fill="none"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="0" cy="10" r="1.9" fill={color} />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: The head and face (17 terms)
     ======================================================================== */

  'head': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted shoulders and neck for context */}
      <path
        d="M 82 178 C 86 150 108 144 138 144 C 168 144 190 150 194 178 Z"
        fill="#cbd5e1"
        stroke="#64748b"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="125" y="122" width="26" height="26" rx="8" fill={SKIN_MUTED} stroke="#64748b" strokeWidth="2" />

      {/* Highlight halo around entire head */}
      <CalloutRing cx={138} cy={78} rx={48} ry={52} />

      {/* Ears */}
      <ellipse cx="101" cy="84" rx="7.5" ry="12" fill={SKIN_SHADE} stroke={INK} strokeWidth="2.2" />
      <ellipse cx="175" cy="84" rx="7.5" ry="12" fill={SKIN_SHADE} stroke={INK} strokeWidth="2.2" />

      {/* Cranium & jaw */}
      <ellipse cx="138" cy="82" rx="34" ry="42" fill={SKIN} stroke={INK} strokeWidth="2.5" />

      {/* Hair crown */}
      <path
        d="M 103 76 C 101 46 118 32 138 32 C 160 32 176 46 173 76 C 166 62 154 56 138 56 C 122 56 110 62 103 76 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Facial features */}
      <path d="M 119 74 Q 125 70 131 73" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 145 73 Q 151 70 157 74" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="125" cy="82" r="3.4" fill={INK} />
      <circle cx="151" cy="82" r="3.4" fill={INK} />
      <circle cx="126.2" cy="80.8" r="1.1" fill="#ffffff" />
      <circle cx="152.2" cy="80.8" r="1.1" fill="#ffffff" />
      <path d="M 138 82 L 135 94 Q 138 96 141 94" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 128 105 Q 138 112 148 105" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

      {/* Span bracket for full head */}
      <path d="M 194 30 L 202 30 L 202 126 L 194 126" stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={254} y1={78} x2={210} y2={78} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'face': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted hair, neck, and ears so front face oval is unmistakable */}
      <rect x="128" y="138" width="32" height="32" rx="10" fill={SKIN_MUTED} stroke="#94a3b8" strokeWidth="2" />
      <path
        d="M 94 94 C 90 42 114 22 144 22 C 174 22 198 42 194 94 Z"
        fill="#64748b"
        stroke="#475569"
        strokeWidth="2.2"
      />
      <ellipse cx="101" cy="98" rx="8" ry="14" fill={SKIN_MUTED} stroke="#94a3b8" strokeWidth="2" />
      <ellipse cx="187" cy="98" rx="8" ry="14" fill={SKIN_MUTED} stroke="#94a3b8" strokeWidth="2" />

      {/* Warm illuminated front face */}
      <ellipse cx="144" cy="96" rx="40" ry="48" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <path
        d="M 105 80 C 114 60 128 54 144 54 C 160 54 174 60 183 80 C 175 62 162 46 144 46 C 126 46 113 62 105 80 Z"
        fill="#475569"
      />

      {/* Crisp facial features */}
      <path d="M 120 82 Q 128 77 136 81" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 152 81 Q 160 77 168 82" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="128" cy="92" rx="6.5" ry="4.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <ellipse cx="160" cy="92" rx="6.5" ry="4.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="128" cy="92" r="2.8" fill={INK} />
      <circle cx="160" cy="92" r="2.8" fill={INK} />
      <ellipse cx="117" cy="106" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.55" />
      <ellipse cx="171" cy="106" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.55" />
      <path d="M 144 92 L 140 107 Q 144 110 148 107" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 131 121 Q 144 130 157 121" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />

      {/* Dashed oval + corner framing brackets strictly around the front face */}
      <ellipse cx="144" cy="101" rx="34" ry="37" fill="none" stroke={CORAL} strokeWidth="2.2" strokeDasharray="5 3.5" />
      <path d="M 98 66 L 98 56 L 108 56" stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 190 66 L 190 56 L 180 56" stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 98 136 L 98 146 L 108 146" stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 190 136 L 190 146 L 180 146" stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={250} y1={101} x2={200} y2={101} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'forehead': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-head`}>
          <rect x="64" y="18" width="160" height="156" rx="22" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-head)`}>
        {/* Zoomed upper head */}
        <ellipse cx="89" cy="132" rx="10" ry="18" fill={SKIN_SHADE} stroke={INK} strokeWidth="2.2" />
        <ellipse cx="199" cy="132" rx="10" ry="18" fill={SKIN_SHADE} stroke={INK} strokeWidth="2.2" />
        <ellipse cx="144" cy="126" rx="54" ry="66" fill={SKIN} stroke={INK} strokeWidth="2.6" />

        {/* Hairline */}
        <path
          d="M 86 92 C 84 40 112 24 144 24 C 176 24 204 40 202 92 C 192 68 172 58 144 58 C 116 58 96 68 86 92 Z"
          fill={HAIR}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Highlighted forehead zone between hairline and eyebrows */}
        <rect
          x="104"
          y="64"
          width="80"
          height="32"
          rx="14"
          fill={CORAL}
          opacity="0.24"
        />
        <rect
          x="104"
          y="64"
          width="80"
          height="32"
          rx="14"
          fill="none"
          stroke={CORAL}
          strokeWidth="2.3"
          strokeDasharray="5 3.5"
        />

        {/* Eyebrows & eyes below */}
        <path d="M 108 106 Q 122 99 136 105" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 152 105 Q 166 99 180 106" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        <ellipse cx="122" cy="122" rx="11" ry="6.5" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <ellipse cx="166" cy="122" rx="11" ry="6.5" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <circle cx="122" cy="122" r="4.5" fill={INK} />
        <circle cx="166" cy="122" r="4.5" fill={INK} />
        <path d="M 144 122 L 140 148" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <DirectionArrow x1={256} y1={80} x2={194} y2={80} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'eyes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Warm facial backdrop card */}
      <rect x="30" y="34" width="244" height="124" rx="28" fill={SKIN} stroke={SKIN_DEEP} strokeWidth="2.2" />
      {/* Subtle nose bridge */}
      <path d="M 145 78 Q 152 106 144 128" stroke={SKIN_DEEP} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 159 78 Q 155 104 160 124" stroke={SKIN_DEEP} strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />

      {/* Natural eyebrows */}
      <path d="M 60 64 Q 96 50 128 62" stroke={HAIR} strokeWidth="5" strokeLinecap="round" />
      <path d="M 176 62 Q 208 50 244 64" stroke={HAIR} strokeWidth="5" strokeLinecap="round" />

      {/* Left & Right Eyes */}
      {[96, 208].map((cx) => (
        <g key={cx}>
          <CalloutRing cx={cx} cy={92} rx={37} ry={24} color={BLUE} />
          <path d={`M ${cx - 31} 78 Q ${cx} 66 ${cx + 31} 78`} stroke={SKIN_DEEP} strokeWidth="1.8" strokeLinecap="round" />
          <path
            d={`M ${cx - 32} 92 Q ${cx} 68 ${cx + 32} 92 Q ${cx} 116 ${cx - 32} 92 Z`}
            fill="#ffffff"
            stroke={INK}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx={cx} cy={92} r="12.5" fill="#2563eb" stroke={INK} strokeWidth="2" />
          <circle cx={cx} cy={92} r="9" fill="#3b82f6" />
          <circle cx={cx} cy={92} r="5.2" fill="#0f172a" />
          <circle cx={cx - 4} cy={88} r="2.8" fill="#ffffff" />
          <circle cx={cx + 3.5} cy={95} r="1.3" fill="#ffffff" />
        </g>
      ))}

      {/* Dual connecting bracket highlighting plural pair */}
      <path d="M 96 124 L 96 138 L 208 138 L 208 124" stroke={BLUE} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="152" cy="138" r="4.5" fill={BLUE} />
    </VocabSvgCanvas>
  ),

  'eyebrow': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="46" y="28" width="196" height="136" rx="26" fill={SKIN} stroke={SKIN_DEEP} strokeWidth="2.2" />

      {/* Highlight zone strictly around the eyebrow */}
      <path
        d="M 74 78 Q 138 42 206 74 Q 202 92 186 90 Q 138 68 82 92 Z"
        fill={CORAL}
        opacity="0.22"
      />
      <ellipse
        cx="142"
        cy="72"
        rx="68"
        ry="22"
        fill="none"
        stroke={CORAL}
        strokeWidth="2.3"
        strokeDasharray="5 3.5"
      />

      {/* Sculpted arched eyebrow with individual hair texture */}
      <path
        d="M 82 82 C 102 58 148 52 198 76 C 195 84 188 86 180 83 C 144 67 108 71 88 87 C 83 89 80 86 82 82 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {[94, 108, 122, 136, 150, 164, 178].map((x, i) => (
        <line
          key={x}
          x1={x}
          y1={79 - Math.sin((i / 6) * Math.PI) * 12}
          x2={x + 6}
          y2={71 - Math.sin((i / 6) * Math.PI) * 12}
          stroke="#6b4c3b"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}

      {/* De-emphasized eye below for anatomical orientation */}
      <g opacity="0.46">
        <path d="M 92 124 Q 142 98 192 124 Q 142 150 92 124 Z" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <circle cx="142" cy="124" r="13" fill="#64748b" />
        <circle cx="142" cy="124" r="6" fill={INK} />
      </g>

      <DirectionArrow x1={266} y1={58} x2={214} y2={68} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'eyelashes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="44" y="26" width="200" height="140" rx="28" fill={SKIN} stroke={SKIN_DEEP} strokeWidth="2.2" />

      {/* Highlight zone around upper eyelashes */}
      <path
        d="M 76 92 Q 144 46 212 92 Q 144 76 76 92 Z"
        fill={CORAL}
        opacity="0.22"
      />
      <path
        d="M 76 86 Q 144 42 212 86"
        fill="none"
        stroke={CORAL}
        strokeWidth="2.2"
        strokeDasharray="5 3.5"
        strokeLinecap="round"
      />

      {/* Open almond eye */}
      <path
        d="M 84 114 Q 144 80 204 114 Q 144 146 84 114 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="144" cy="114" r="16" fill="#0ea5e9" stroke={INK} strokeWidth="2.2" />
      <circle cx="144" cy="114" r="7.5" fill="#0f172a" />
      <circle cx="139" cy="109" r="3.5" fill="#ffffff" />

      {/* Prominent fanned curved upper eyelashes */}
      {[
        ['M 92 108 Q 80 92 72 80'],
        ['M 104 101 Q 95 82 89 68'],
        ['M 118 96 Q 112 75 109 60'],
        ['M 134 94 Q 132 72 132 56'],
        ['M 150 94 Q 152 72 155 56'],
        ['M 166 96 Q 172 75 178 60'],
        ['M 182 101 Q 192 82 200 68'],
        ['M 196 108 Q 208 92 216 80'],
      ].map(([d], idx) => (
        <path key={idx} d={d} fill="none" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
      ))}

      {/* Subtle lower lashes */}
      {[108, 126, 144, 162, 180].map((lx, i) => (
        <line
          key={lx}
          x1={lx}
          y1={129 + (i === 2 ? 2 : 0)}
          x2={lx + (i - 2) * 3}
          y2={138 + (i === 2 ? 2 : 0)}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ))}

      <DirectionArrow x1={264} y1={62} x2={212} y2={72} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'eyelid': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-eye`}>
          <path d="M 82 110 Q 144 72 206 110 Q 144 148 82 110 Z" />
        </clipPath>
      </defs>
      <rect x="44" y="26" width="200" height="140" rx="28" fill={SKIN} stroke={SKIN_DEEP} strokeWidth="2.2" />
      <path d="M 84 54 Q 144 38 204 56" stroke={HAIR} strokeWidth="4.6" strokeLinecap="round" opacity="0.55" />

      {/* Eye globe with half-lowered upper eyelid */}
      <g clipPath={`url(#${uid}-eye)`}>
        <rect x="78" y="68" width="132" height="84" fill="#ffffff" />
        <circle cx="144" cy="114" r="19" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
        <circle cx="144" cy="114" r="8.5" fill="#0f172a" />
        <circle cx="139" cy="110" r="3.2" fill="#ffffff" />
        {/* Upper eyelid skin draping halfway down over the eyeball */}
        <path
          d="M 76 68 L 212 68 L 212 108 Q 144 118 76 108 Z"
          fill="#fca5a5"
          stroke={INK}
          strokeWidth="2.6"
        />
      </g>

      {/* Eye outline + upper tarsal eyelid crease */}
      <path d="M 82 110 Q 144 72 206 110 Q 144 148 82 110 Z" fill="none" stroke={INK} strokeWidth="2.6" />
      <path d="M 82 108 Q 144 118 206 108" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 86 84 Q 144 58 202 84" fill="none" stroke={CORAL} strokeWidth="2.4" strokeLinecap="round" />

      {/* Dashed callout around the upper eyelid fold */}
      <ellipse cx="144" cy="92" rx="60" ry="20" fill="none" stroke={CORAL} strokeWidth="2.2" strokeDasharray="5 3.5" />
      <DirectionArrow x1={264} y1={84} x2={212} y2={90} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'pupil': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Macro single open eye */}
      <path
        d="M 58 96 Q 142 38 226 96 Q 142 154 58 96 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M 66 74 Q 142 28 218 74" stroke={SKIN_DEEP} strokeWidth="2.4" strokeLinecap="round" />

      {/* Pale muted iris so the black center pupil pops unmistakably */}
      <circle cx="142" cy="96" r="33" fill="#dbeafe" stroke="#64748b" strokeWidth="2.4" />
      <circle cx="142" cy="96" r="27" fill="#eff6ff" />

      {/* Highlight ring around central pupil */}
      <circle cx="142" cy="96" r="19" fill={CORAL} opacity="0.2" />
      <circle cx="142" cy="96" r="19" fill="none" stroke={CORAL} strokeWidth="2.4" strokeDasharray="4 3" />

      {/* Jet-black central pupil */}
      <circle cx="142" cy="96" r="13.5" fill="#0f172a" />
      <circle cx="136.5" cy="90.5" r="3.8" fill="#ffffff" />

      <DirectionArrow x1={254} y1={48} x2={162} y2={86} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'iris': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Macro single open eye */}
      <path
        d="M 58 96 Q 142 38 226 96 Q 142 154 58 96 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Vibrant colored iris ring with radial stroma fibers */}
      <circle cx="142" cy="96" r="34" fill="#0d9488" stroke={INK} strokeWidth="2.6" />
      <circle cx="142" cy="96" r="29" fill="#14b8a6" />
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i * Math.PI * 2) / 16
        const x1 = 142 + Math.cos(a) * 13
        const y1 = 96 + Math.sin(a) * 13
        const x2 = 142 + Math.cos(a) * 30
        const y2 = 96 + Math.sin(a) * 30
        return (
          <line
            key={i}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke={i % 2 === 0 ? '#99f6e4' : '#0f766e'}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )
      })}

      {/* Outer + inner dashed rings framing ONLY the colored annular iris band */}
      <circle cx="142" cy="96" r="38" fill="none" stroke={CORAL} strokeWidth="2.3" strokeDasharray="5 3.5" />
      <circle cx="142" cy="96" r="13.5" fill="none" stroke={CORAL} strokeWidth="2" strokeDasharray="3 2.5" />

      {/* Center pupil */}
      <circle cx="142" cy="96" r="10.5" fill="#0f172a" />
      <circle cx="137.5" cy="91.5" r="3.2" fill="#ffffff" />

      {/* Pointer arrow landing squarely in the colored iris ring */}
      <DirectionArrow x1={262} y1={96} x2={165} y2={96} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'ear': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Side of head context on the left */}
      <path d="M 46 22 L 136 22 C 150 64 148 130 132 170 L 46 170 Z" fill={SKIN_MUTED} stroke="#94a3b8" strokeWidth="2.2" />
      <path d="M 46 22 L 138 22 C 132 48 118 72 110 92 L 46 92 Z" fill="#475569" />

      <CalloutRing cx={148} cy={96} rx={42} ry={58} />

      {/* Detailed anatomical human ear */}
      <path
        d="M 122 66 C 124 40 156 34 172 52 C 188 70 184 106 170 126 C 162 138 156 148 140 148 C 126 148 120 136 122 124"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Inner helix fold & concha shadow */}
      <path
        d="M 130 68 C 134 50 156 46 165 60 C 174 74 170 102 158 118"
        fill="none"
        stroke={SKIN_DEEP}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M 136 80 C 150 76 156 92 148 108 C 142 118 132 116 130 108"
        fill={SKIN_SHADE}
        stroke={INK}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Tragus notch */}
      <path
        d="M 122 92 Q 134 96 124 108"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      <DirectionArrow x1={252} y1={96} x2={198} y2={96} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'nose': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Side-profile face context (muted) */}
      <path
        d="M 66 24 L 138 24 C 142 44 138 56 138 62 L 138 146 C 132 162 116 170 92 170 L 66 170 Z"
        fill={SKIN_MUTED}
        stroke="#94a3b8"
        strokeWidth="2.2"
      />
      {/* Muted eye and lips for unmistakable mid-face context */}
      <g opacity="0.45">
        <path d="M 96 54 Q 112 48 126 53" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="112" cy="66" rx="9" ry="5.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <circle cx="115" cy="66" r="3" fill={INK} />
        <path d="M 138 138 Q 148 140 140 146 Q 146 150 136 154" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Highlighted protruding nose */}
      <CalloutRing cx={156} cy={94} rx={34} ry={34} />
      <path
        d="M 136 58 L 176 98 C 182 104 180 114 170 116 L 136 118 Z"
        fill={SKIN}
      />
      <path
        d="M 136 58 L 176 98 C 182 104 180 114 170 116 L 146 117"
        fill="none"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Nostril wing curve */}
      <path d="M 140 108 C 136 116 144 120 154 117" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="158" cy="113" rx="5.5" ry="2.6" fill={INK} />

      <DirectionArrow x1={250} y1={96} x2={196} y2={98} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'nostrils': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Macro front-underside view of nose */}
      <rect x="48" y="22" width="208" height="148" rx="28" fill={SKIN_MUTED} stroke="#cbd5e1" strokeWidth="2" />
      <path
        d="M 132 34 L 122 76 C 102 82 94 98 98 114 C 102 126 118 128 134 122 Q 152 130 170 122 C 186 128 202 126 206 114 C 210 98 202 82 182 76 L 172 34"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Nasal tip specular shine */}
      <ellipse cx="152" cy="84" rx="14" ry="8" fill="#ffffff" opacity="0.45" />

      {/* Left & Right dark oval nostrils + callout rings */}
      <ellipse cx="126" cy="109" rx="12" ry="7.5" transform="rotate(-24 126 109)" fill="#0f172a" />
      <ellipse cx="178" cy="109" rx="12" ry="7.5" transform="rotate(24 178 109)" fill="#0f172a" />

      <ellipse
        cx="126"
        cy="109"
        rx="18"
        ry="13"
        transform="rotate(-24 126 109)"
        fill="none"
        stroke={CORAL}
        strokeWidth="2.3"
        strokeDasharray="4 3"
      />
      <ellipse
        cx="178"
        cy="109"
        rx="18"
        ry="13"
        transform="rotate(24 178 109)"
        fill="none"
        stroke={CORAL}
        strokeWidth="2.3"
        strokeDasharray="4 3"
      />

      <DirectionArrow x1={88} y1={156} x2={116} y2={126} color={CORAL} width={3.2} />
      <DirectionArrow x1={216} y1={156} x2={188} y2={126} color={CORAL} width={3.2} />
    </VocabSvgCanvas>
  ),

  'cheek': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Friendly front portrait with one cheek clearly highlighted */}
      <ellipse cx="97" cy="98" rx="7.5" ry="13" fill={SKIN_SHADE} stroke={INK} strokeWidth="2.2" />
      <ellipse cx="183" cy="98" rx="7.5" ry="13" fill={SKIN_SHADE} stroke={INK} strokeWidth="2.2" />
      <ellipse cx="140" cy="96" rx="41" ry="49" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <path
        d="M 99 82 C 97 44 116 30 140 30 C 164 30 183 44 181 82 C 173 64 158 56 140 56 C 122 56 107 64 99 82 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="2.4"
      />
      <circle cx="123" cy="88" r="3.6" fill={INK} />
      <circle cx="157" cy="88" r="3.6" fill={INK} />
      <path d="M 140 88 L 137 103 Q 140 106 143 103" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 128 120 Q 140 128 152 120" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

      {/* Highlighted rounded cheek contour */}
      <ellipse cx="163" cy="108" rx="14" ry="11" fill="#fb7185" opacity="0.45" />
      <ellipse
        cx="163"
        cy="108"
        rx="17"
        ry="14"
        fill="none"
        stroke={CORAL}
        strokeWidth="2.3"
        strokeDasharray="4 3"
      />

      <DirectionArrow x1={250} y1={108} x2={188} y2={108} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'mouth': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-mouth`}>
          <path d="M 88 86 Q 144 74 200 86 C 196 126 172 138 144 138 C 116 138 92 126 88 86 Z" />
        </clipPath>
      </defs>
      {/* Lower-face skin frame */}
      <rect x="44" y="24" width="200" height="144" rx="28" fill={SKIN} stroke={SKIN_DEEP} strokeWidth="2.2" />
      {/* Subtle philtrum dimple above upper lip */}
      <path d="M 138 42 Q 144 58 150 42" fill="none" stroke={SKIN_DEEP} strokeWidth="2" strokeLinecap="round" />

      <CalloutRing cx={144} cy={106} rx={68} ry={42} />

      {/* Open oral cavity: teeth + tongue + interior */}
      <g clipPath={`url(#${uid}-mouth)`}>
        <rect x="82" y="70" width="124" height="74" fill="#6b1426" />
        {/* Upper white teeth row */}
        <path d="M 96 78 L 192 78 L 188 95 Q 144 99 100 95 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        {/* Rounded pink tongue */}
        <ellipse cx="144" cy="130" rx="36" ry="22" fill="#fb7185" stroke="#be123c" strokeWidth="2" />
        <path d="M 144 112 L 144 132" stroke="#e11d48" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Lip rim around open mouth */}
      <path
        d="M 88 86 Q 144 74 200 86 C 196 126 172 138 144 138 C 116 138 92 126 88 86 Z"
        fill="none"
        stroke="#be123c"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M 88 86 Q 144 74 200 86 C 196 126 172 138 144 138 C 116 138 92 126 88 86 Z"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      <DirectionArrow x1={264} y1={106} x2={216} y2={106} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'lips': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="44" y="24" width="200" height="144" rx="28" fill={SKIN} stroke={SKIN_DEEP} strokeWidth="2.2" />
      <CalloutRing cx={144} cy={98} rx={68} ry={38} />

      {/* Closed, sculpted Cupid's-bow upper lip */}
      <path
        d="M 84 98 C 100 72 122 68 136 78 Q 144 84 152 78 C 166 68 188 72 204 98 Q 174 104 144 97 Q 114 104 84 98 Z"
        fill="#e11d48"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Full curved lower lip */}
      <path
        d="M 84 98 Q 114 104 144 97 Q 174 104 204 98 C 190 128 166 134 144 134 C 122 134 98 128 84 98 Z"
        fill="#fb7185"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Center lip parting line & glossy highlights */}
      <path d="M 84 98 Q 114 104 144 97 Q 174 104 204 98" fill="none" stroke="#881337" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 118 114 Q 134 120 150 116" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.78" />
      <circle cx="162" cy="113" r="2.2" fill="#ffffff" opacity="0.8" />

      <DirectionArrow x1={264} y1={98} x2={216} y2={98} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'chin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Lower face & neck context */}
      <rect x="122" y="132" width="36" height="42" rx="10" fill={SKIN_MUTED} stroke="#94a3b8" strokeWidth="2" />
      <path
        d="M 94 30 L 186 30 L 184 92 C 182 118 164 140 140 140 C 116 140 98 118 96 92 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Muted nose tip & closed mouth above */}
      <g opacity="0.45">
        <path d="M 134 56 Q 140 62 146 56" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 122 86 Q 140 93 158 86" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Highlighted rounded chin at tip of jaw */}
      <ellipse cx="140" cy="128" rx="22" ry="13" fill={CORAL} opacity="0.28" />
      <ellipse
        cx="140"
        cy="128"
        rx="25"
        ry="16"
        fill="none"
        stroke={CORAL}
        strokeWidth="2.3"
        strokeDasharray="5 3.5"
      />
      <path d="M 132 118 Q 140 114 148 118" fill="none" stroke={SKIN_DEEP} strokeWidth="2" strokeLinecap="round" />

      <DirectionArrow x1={242} y1={128} x2={174} y2={128} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'tooth / teeth (plural)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left panel: 1 single gleaming tooth */}
      <circle cx="80" cy="96" r="54" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />
      <path
        d="M 58 68 C 58 54 70 52 80 60 C 90 52 102 54 102 68 C 102 84 96 96 94 122 C 93 132 86 132 84 118 L 80 100 L 76 118 C 74 132 67 132 66 122 C 64 96 58 84 58 68 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 66 66 Q 68 58 75 62" stroke="#bfdbfe" strokeWidth="2.6" strokeLinecap="round" />
      <StarFourPoint cx={112} cy={58} r={8} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Center divider */}
      <line x1="150" y1="30" x2="150" y2="162" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" />

      {/* Right panel: full aligned row of multiple teeth in pink gums */}
      <rect x="166" y="54" width="116" height="84" rx="26" fill="#fda4af" stroke={INK} strokeWidth="2.5" />
      <rect x="176" y="72" width="96" height="48" rx="14" fill="#881337" />
      {/* Upper 5 teeth */}
      {Array.from({ length: 5 }, (_, i) => (
        <rect
          key={`u-${i}`}
          x={180 + i * 18}
          y="72"
          width="16"
          height="22"
          rx="5"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="1.9"
        />
      ))}
      {/* Lower 5 teeth */}
      {Array.from({ length: 5 }, (_, i) => (
        <rect
          key={`l-${i}`}
          x={180 + i * 18}
          y="98"
          width="16"
          height="22"
          rx="5"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="1.9"
        />
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: The body, arms, and hands (12 terms)
     ======================================================================== */

  'neck': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Shoulders & shirt below (muted) */}
      <path
        d="M 68 176 C 74 136 102 126 144 126 C 186 126 214 136 220 176 Z"
        fill="#cbd5e1"
        stroke="#64748b"
        strokeWidth="2.4"
      />
      {/* Highlighted cylindrical neck */}
      <rect x="122" y="72" width="44" height="58" rx="10" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <rect x="122" y="72" width="44" height="58" rx="10" fill={CORAL} opacity="0.28" />
      <CalloutRing cx={144} cy={101} rx={32} ry={28} />

      {/* Upper head/jaw context above */}
      <path
        d="M 104 22 L 184 22 L 182 48 C 180 68 164 80 144 80 C 124 80 108 68 106 48 Z"
        fill={SKIN_MUTED}
        stroke="#64748b"
        strokeWidth="2.3"
      />
      <path d="M 130 58 Q 144 64 158 58" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />

      <DirectionArrow x1={250} y1={101} x2={184} y2={101} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'shoulder (body)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Upper torso bust */}
      <path
        d="M 66 174 L 74 114 C 76 94 94 84 120 82 L 168 82 C 194 84 212 94 214 114 L 222 174 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Neck & chin above */}
      <rect x="126" y="48" width="36" height="36" rx="8" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <path d="M 114 20 L 174 20 C 172 42 160 54 144 54 C 128 54 116 42 114 20 Z" fill={SKIN_MUTED} stroke="#64748b" strokeWidth="2.2" />
      {/* Collarbone lines */}
      <path d="M 96 94 Q 118 100 138 96" stroke={SKIN_DEEP} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 150 96 Q 170 100 192 94" stroke={SKIN_DEEP} strokeWidth="2.2" strokeLinecap="round" />

      {/* Highlighted rounded right shoulder cap */}
      <path
        d="M 168 82 C 194 84 212 94 214 116 C 196 118 180 108 168 94 Z"
        fill={CORAL}
        opacity="0.34"
      />
      <CalloutRing cx={194} cy={98} rx={26} ry={22} />

      <DirectionArrow x1={258} y1={52} x2={214} y2={82} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'chest': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Front upper torso */}
      <rect x="128" y="22" width="32" height="28" rx="6" fill={SKIN_MUTED} stroke="#64748b" strokeWidth="2.2" />
      <path
        d="M 68 172 L 76 82 C 78 60 96 48 122 46 L 166 46 C 192 48 210 60 212 82 L 220 172 L 188 172 L 184 106 L 180 172 L 108 172 L 104 106 L 100 172 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Pectoral anatomical contours */}
      <path d="M 106 98 Q 124 106 141 96" stroke={SKIN_DEEP} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 182 98 Q 164 106 147 96" stroke={SKIN_DEEP} strokeWidth="2.4" strokeLinecap="round" />

      {/* Highlighted broad upper chest zone */}
      <rect x="102" y="62" width="84" height="44" rx="14" fill={CORAL} opacity="0.28" />
      <rect
        x="102"
        y="62"
        width="84"
        height="44"
        rx="14"
        fill="none"
        stroke={CORAL}
        strokeWidth="2.3"
        strokeDasharray="5 3.5"
      />

      <DirectionArrow x1={256} y1={84} x2={196} y2={84} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'stomach': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Torso silhouette */}
      <path
        d="M 80 26 L 208 26 L 200 104 L 206 170 L 82 170 L 88 104 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 106 58 Q 124 64 140 56" stroke={SKIN_DEEP} strokeWidth="2" strokeLinecap="round" />
      <path d="M 182 58 Q 164 64 148 56" stroke={SKIN_DEEP} strokeWidth="2" strokeLinecap="round" />

      {/* Translucent midsection cutaway showing the J-shaped stomach organ */}
      <ellipse cx="144" cy="112" rx="40" ry="32" fill="#fff1f2" stroke={CORAL} strokeWidth="2.2" strokeDasharray="5 3.5" />
      <path
        d="M 136 80 L 136 92 C 158 88 172 100 170 118 C 168 134 150 138 132 132 C 120 128 116 122 116 116 L 125 116 C 126 120 132 123 140 123 C 150 123 156 116 155 108 C 154 100 144 98 134 102 Z"
        fill="#f43f5e"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M 152 100 Q 163 106 161 118" stroke="#fecdd3" strokeWidth="2.2" strokeLinecap="round" />

      <DirectionArrow x1={254} y1={112} x2={194} y2={112} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'waist': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Upper torso tapering inward at natural waist, flaring to denim hips below */}
      <path
        d="M 96 26 L 208 26 C 204 58 186 82 184 104 C 184 114 198 126 204 170 L 100 170 C 106 126 120 114 120 104 C 118 82 100 58 96 26 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Trousers below waist/hips */}
      <path
        d="M 114 118 L 190 118 C 198 134 202 152 204 170 L 158 170 L 152 142 L 146 170 L 100 170 C 102 152 106 134 114 118 Z"
        fill="#93c5fd"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Highlighted narrowest waist band + inward-pinching arrows */}
      <rect x="118" y="96" width="68" height="16" rx="8" fill={CORAL} opacity="0.32" />
      <line x1="114" y1="104" x2="190" y2="104" stroke={CORAL} strokeWidth="3" strokeDasharray="5 3.5" strokeLinecap="round" />

      <DirectionArrow x1={56} y1={104} x2={108} y2={104} color={CORAL} width={3.4} />
      <DirectionArrow x1={248} y1={104} x2={196} y2={104} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'hip': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Waist above tapering out to prominent lateral hip curves & thighs */}
      <path
        d="M 112 26 L 176 26 L 172 68 C 194 84 202 104 196 130 L 188 172 L 150 172 L 144 134 L 138 172 L 100 172 L 92 130 C 86 104 94 84 116 68 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 108 76 L 180 76 C 196 90 200 108 196 126 L 92 126 C 88 108 92 90 108 76 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.3"
      />

      {/* Highlighted outer curve of one hip */}
      <CalloutRing cx={192} cy={104} rx={22} ry={26} />
      <path d="M 178 78 C 196 92 200 110 194 128" fill="none" stroke={CORAL} strokeWidth="4.2" strokeLinecap="round" />

      <DirectionArrow x1={258} y1={104} x2={220} y2={104} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'arm': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted torso shoulder on left */}
      <path d="M 26 56 L 78 62 L 78 158 L 26 158 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.3" strokeLinejoin="round" />

      {/* Highlighted full arm from shoulder (x=78) to wrist (x=222) */}
      <rect x="78" y="80" width="144" height="36" rx="14" fill={CORAL} opacity="0.16" />
      <path
        d="M 78 82 C 106 78 128 84 150 88 C 176 86 200 90 222 92 L 222 108 C 200 110 176 114 150 112 C 128 116 106 118 78 114 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 146 92 Q 152 100 146 108" stroke={SKIN_DEEP} strokeWidth="2" strokeLinecap="round" />

      {/* Muted anatomical hand beyond wrist so arm vs hand boundary is crystal clear */}
      <path
        d="M 222 92 L 238 80 C 242 77 247 80 244 85 L 238 91 L 266 86 C 271 86 272 92 267 93 L 246 97 L 270 97 C 275 97 275 103 270 104 L 246 104 L 266 109 C 270 110 269 116 264 115 L 238 111 L 222 108 Z"
        fill={SKIN_MUTED}
        stroke="#94a3b8"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="222" y1="84" x2="222" y2="116" stroke={CORAL} strokeWidth="2.4" strokeDasharray="4 3" />

      {/* Span bracket strictly from shoulder to wrist */}
      <path d="M 80 68 L 80 58 L 220 58 L 220 68" stroke={CORAL} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={150} y1={28} x2={150} y2={52} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'elbow': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Bent arm showing clear V-angle at the elbow */}
      <path
        d="M 74 28 L 106 28 L 144 112 L 224 72 L 236 94 L 142 144 C 130 150 118 144 112 132 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Muted hand at end of forearm */}
      <circle cx="238" cy="80" r="14" fill={SKIN_MUTED} stroke="#94a3b8" strokeWidth="2" />

      {/* Inner joint flexion arc */}
      <path d="M 126 92 A 24 24 0 0 1 162 96" fill="none" stroke={BLUE} strokeWidth="2.2" strokeDasharray="4 3" />

      {/* Highlighted outer elbow point */}
      <CalloutRing cx={130} cy={136} rx={24} ry={24} />
      <path d="M 112 130 C 118 145 130 150 144 143" fill="none" stroke={CORAL} strokeWidth="4" strokeLinecap="round" />

      <DirectionArrow x1={62} y1={156} x2={102} y2={144} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'wrist': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Forearm from left meeting open hand on right */}
      <path
        d="M 34 84 L 148 90 L 148 114 L 34 120 Z"
        fill={SKIN_MUTED}
        stroke="#64748b"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 172 90 L 194 70 C 199 66 205 70 201 77 L 192 88 L 236 82 C 242 82 243 90 237 91 L 204 96 L 242 96 C 248 96 248 104 242 105 L 204 106 L 236 112 C 241 114 239 121 233 120 L 196 116 L 172 114 Z"
        fill={SKIN_MUTED}
        stroke="#64748b"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Highlighted narrow wrist joint cuff */}
      <rect x="146" y="88" width="28" height="28" rx="6" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <rect x="146" y="88" width="28" height="28" rx="6" fill={CORAL} opacity="0.34" />
      <CalloutRing cx={160} cy={102} rx={22} ry={24} />

      {/* Joint articulation curve */}
      <path d="M 144 68 Q 160 56 176 68" fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
      <DirectionArrow x1={160} y1={28} x2={160} y2={70} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'hand': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <circle cx="152" cy="96" r="68" fill="#eaf3ff" />
      {/* Faded wrist stub below dashed wrist line */}
      <rect x="132" y="148" width="44" height="26" rx="6" fill={SKIN_MUTED} stroke="#94a3b8" strokeWidth="2" />
      <line x1="122" y1="148" x2="186" y2="148" stroke={BLUE} strokeWidth="2.2" strokeDasharray="5 3.5" />

      {/* Crisp open hand with thumb + 4 splayed fingers */}
      <path
        d="M 132 148 L 122 120 L 96 98 C 90 92 97 83 105 88 L 124 104 L 124 52 C 124 44 135 44 135 52 L 135 86 L 143 86 L 143 38 C 143 30 155 30 155 38 L 155 86 L 163 86 L 163 46 C 163 38 175 38 175 46 L 175 90 L 182 90 L 182 62 C 182 55 192 55 192 62 L 192 116 C 192 132 184 142 176 148 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Natural palm creases */}
      <path d="M 134 110 Q 156 106 178 114" fill="none" stroke={SKIN_DEEP} strokeWidth="2" strokeLinecap="round" />
      <path d="M 136 122 Q 152 126 164 138" fill="none" stroke={SKIN_DEEP} strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'finger': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted palm, thumb, and 3 curled fingers */}
      <path
        d="M 118 164 L 112 122 L 92 104 C 86 98 94 90 100 95 L 118 110 L 118 92 L 186 96 L 190 132 L 176 164 Z"
        fill={SKIN_MUTED}
        stroke="#64748b"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {[146, 162, 178].map((fx, idx) => (
        <rect
          key={fx}
          x={fx}
          y={82 + idx * 4}
          width="14"
          height="26"
          rx="7"
          fill={SKIN_MUTED}
          stroke="#64748b"
          strokeWidth="2.1"
        />
      ))}

      {/* Vividly highlighted extended index finger */}
      <CalloutRing cx={132} cy={62} rx={18} ry={36} />
      <rect x="124" y="32" width="16" height="64" rx="8" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <rect x="127" y="36" width="10" height="9" rx="4" fill="#fde8d7" stroke={SKIN_DEEP} strokeWidth="1.4" />
      <line x1="127" y1="62" x2="137" y2="62" stroke={SKIN_DEEP} strokeWidth="1.8" strokeLinecap="round" />

      <DirectionArrow x1={226} y1={58} x2={156} y2={58} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'thumb': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted palm & 4 upright fingers */}
      <path
        d="M 136 164 L 132 90 L 132 46 C 132 39 143 39 143 46 L 143 86 L 150 86 L 150 38 C 150 31 161 31 161 38 L 161 86 L 168 86 L 168 46 C 168 39 179 39 179 46 L 179 90 L 186 90 L 186 62 C 186 55 196 55 196 62 L 196 126 L 182 164 Z"
        fill={SKIN_MUTED}
        stroke="#64748b"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Highlighted opposable thumb angled out to the side */}
      <CalloutRing cx={108} cy={108} rx={26} ry={22} />
      <path
        d="M 134 134 L 94 104 C 86 98 94 86 104 92 L 136 114 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <ellipse cx="97" cy="96" rx="4.5" ry="3.2" transform="rotate(35 97 96)" fill="#fde8d7" stroke={SKIN_DEEP} strokeWidth="1.3" />

      <DirectionArrow x1={44} y1={96} x2={78} y2={102} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Legs and feet (7 terms)
     ======================================================================== */

  'leg': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={172} rx={52} ry={6} />
      {/* Muted shorts at top + muted other leg */}
      <rect x="104" y="48" width="24" height="114" rx="10" fill={SKIN_MUTED} stroke="#94a3b8" strokeWidth="2" />
      <path d="M 98 20 L 174 20 L 178 52 L 94 52 Z" fill="#93c5fd" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />

      {/* Highlighted full leg from hip/shorts down to ankle */}
      <path
        d="M 140 52 L 172 52 L 166 102 L 162 150 L 144 150 L 142 102 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M 140 52 L 172 52 L 166 102 L 162 150 L 144 150 L 142 102 Z"
        fill={CORAL}
        opacity="0.2"
      />
      {/* Muted foot below ankle */}
      <path d="M 144 150 L 162 150 L 182 164 L 140 164 Z" fill={SKIN_MUTED} stroke="#94a3b8" strokeWidth="2" strokeLinejoin="round" />

      {/* Vertical span bracket along entire leg */}
      <path d="M 184 52 L 192 52 L 192 150 L 184 150" stroke={CORAL} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={246} y1={101} x2={200} y2={101} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'thigh': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Shorts at top */}
      <path d="M 104 20 L 164 20 L 168 48 L 100 48 Z" fill="#93c5fd" stroke={INK} strokeWidth="2.3" />
      {/* Muted lower leg & foot below knee */}
      <path
        d="M 134 106 L 158 106 L 150 156 L 174 168 L 130 168 L 130 154 Z"
        fill={SKIN_MUTED}
        stroke="#64748b"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Highlighted muscular upper leg (thigh) between hip and knee */}
      <CalloutRing cx={142} cy={77} rx={32} ry={32} />
      <path
        d="M 114 48 L 164 48 C 168 70 164 90 158 106 L 132 106 C 122 90 116 70 114 48 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.7"
        strokeLinejoin="round"
      />
      <path
        d="M 114 48 L 164 48 C 168 70 164 90 158 106 L 132 106 C 122 90 116 70 114 48 Z"
        fill={CORAL}
        opacity="0.24"
      />

      <path d="M 176 50 L 184 50 L 184 104 L 176 104" stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={246} y1={77} x2={192} y2={77} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'knee': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Bent side-profile leg highlighting the rounded kneecap */}
      <path
        d="M 88 26 L 128 26 L 174 88 C 180 96 180 106 172 114 L 132 168 L 106 168 L 140 104 L 88 46 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Flexion angle indicator behind knee */}
      <path d="M 120 82 A 22 22 0 0 0 124 120" fill="none" stroke={BLUE} strokeWidth="2.2" strokeDasharray="4 3" />

      {/* Highlighted rounded knee cap */}
      <CalloutRing cx={170} cy={100} rx={24} ry={24} />
      <path d="M 168 82 C 182 94 182 108 168 118" fill="none" stroke={CORAL} strokeWidth="4.2" strokeLinecap="round" />

      <DirectionArrow x1={250} y1={100} x2={200} y2={100} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'shin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={150} cy={170} rx={48} ry={6} />
      {/* Side-profile lower leg: calf curves back on left, straight front shin on right */}
      <path
        d="M 118 24 L 154 24 L 156 48 L 152 142 L 188 158 C 192 160 190 166 184 166 L 124 166 L 126 142 C 106 112 104 78 122 50 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Calf muscle shading on back */}
      <path d="M 122 56 C 110 80 112 108 128 134" fill="none" stroke={SKIN_DEEP} strokeWidth="2.2" strokeLinecap="round" />

      {/* Highlighted anterior straight edge of the shin (tibia) */}
      <ellipse cx="154" cy="96" rx="14" ry="44" fill={CORAL} opacity="0.24" />
      <line x1="155" y1="54" x2="152" y2="136" stroke={CORAL} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="154" cy="96" rx="16" ry="46" fill="none" stroke={CORAL} strokeWidth="2.2" strokeDasharray="5 3.5" />

      <DirectionArrow x1={242} y1={96} x2={178} y2={96} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'ankle': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={162} cy={166} rx={62} ry={6} />
      {/* Lower leg meeting foot */}
      <path
        d="M 120 26 L 156 26 L 152 118 L 214 146 C 220 149 218 158 210 158 L 114 158 C 108 158 108 146 114 134 L 122 118 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Highlighted narrow ankle + prominent round malleolus bone bump */}
      <rect x="118" y="110" width="38" height="22" rx="8" fill={CORAL} opacity="0.28" />
      <CalloutRing cx={136} cy={122} rx={24} ry={20} />
      <circle cx="136" cy="123" r="6.5" fill={SKIN_SHADE} stroke={CORAL} strokeWidth="2.4" />

      <DirectionArrow x1={54} y1={116} x2={106} y2={121} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'foot': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={158} rx={82} ry={8} />
      {/* Muted lower leg above dashed ankle line */}
      <rect x="94" y="28" width="42" height="66" rx="6" fill={SKIN_MUTED} stroke="#94a3b8" strokeWidth="2.2" />
      <line x1="84" y1="94" x2="148" y2="94" stroke={BLUE} strokeWidth="2.3" strokeDasharray="5 3.5" />

      {/* Whole side-profile anatomical foot */}
      <path
        d="M 94 94 L 136 94 C 156 112 186 126 218 134 C 228 136 228 150 216 150 L 170 150 C 152 144 134 144 118 150 L 94 150 C 82 150 80 136 86 122 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.7"
        strokeLinejoin="round"
      />
      <ellipse cx="218" cy="141" rx="5" ry="3.5" fill="#fde8d7" stroke={SKIN_DEEP} strokeWidth="1.4" />

      {/* Full horizontal span bracket under the entire foot */}
      <path d="M 82 160 L 82 168 L 226 168 L 226 160" stroke={CORAL} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={188} y1={62} x2={172} y2={112} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'toe': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Dorsal top-down forefoot (muted) */}
      <path
        d="M 90 174 L 88 104 C 88 86 196 96 198 118 L 192 174 Z"
        fill={SKIN_MUTED}
        stroke="#64748b"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* 4 smaller muted toes */}
      {[
        [132, 76, 9.5, 16],
        [152, 81, 8.8, 14.5],
        [170, 88, 8, 13],
        [187, 97, 7.2, 11.5],
      ].map(([cx, cy, rx, ry], idx) => (
        <g key={idx}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={SKIN_MUTED} stroke="#64748b" strokeWidth="2.1" />
          <rect x={cx - rx * 0.55} y={cy - ry * 0.7} width={rx * 1.1} height={ry * 0.55} rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
        </g>
      ))}

      {/* Highlighted big toe */}
      <CalloutRing cx={104} cy={72} rx={24} ry={28} />
      <ellipse cx="104" cy="72" rx="14.5" ry="21" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <rect x="96" y="56" width="16" height="12" rx="4" fill="#fde8d7" stroke={SKIN_DEEP} strokeWidth="1.5" />

      <DirectionArrow x1={40} y1={58} x2={74} y2={68} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Expressions and gestures (14 terms)
     ======================================================================== */

  'blink': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: Open eye */}
      <rect x="24" y="46" width="104" height="100" rx="22" fill={SKIN} stroke={SKIN_DEEP} strokeWidth="2" />
      <path d="M 42 72 Q 76 60 110 72" stroke={HAIR} strokeWidth="3.8" strokeLinecap="round" />
      <path d="M 40 98 Q 76 74 112 98 Q 76 122 40 98 Z" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <circle cx="76" cy="98" r="12" fill="#2563eb" stroke={INK} strokeWidth="2" />
      <circle cx="76" cy="98" r="5" fill="#0f172a" />
      <circle cx="72" cy="94" r="2.4" fill="#ffffff" />

      {/* Animated transition arrow */}
      <DirectionArrow x1={136} y1={96} x2={166} y2={96} color={BLUE} width={3.4} className="vv-anim-slide-right" />

      {/* Right: Quick snapped-shut blinking eye + shutter ticks */}
      <rect x="176" y="46" width="104" height="100" rx="22" fill={SKIN} stroke={SKIN_DEEP} strokeWidth="2" />
      <path d="M 194 74 Q 228 64 262 74" stroke={HAIR} strokeWidth="3.8" strokeLinecap="round" />
      <path d="M 192 98 Q 228 116 264 98" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      {[204, 216, 228, 240, 252].map((lx, idx) => (
        <line
          key={lx}
          x1={lx}
          y1={103 + (idx === 2 ? 4 : idx === 1 || idx === 3 ? 3 : 0)}
          x2={lx + (idx - 2) * 2.5}
          y2={112 + (idx === 2 ? 4 : 2)}
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}
      <g className="vv-box vv-anim-twinkle">
        <line x1="228" y1="78" x2="228" y2="86" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="204" y1="82" x2="209" y2="88" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="252" y1="82" x2="247" y2="88" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'blush (action)': () => (
    <VocabSvgCanvas bg="#fff1f2">
      {/* Rising warm heat wisps */}
      <path d="M 88 54 Q 82 44 88 34 Q 94 24 88 16" fill="none" stroke="#fb7185" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 216 54 Q 222 44 216 34 Q 210 24 216 16" fill="none" stroke="#fb7185" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Bashful character face */}
      <circle cx="152" cy="98" r="52" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <path
        d="M 102 82 C 100 44 122 32 152 32 C 182 32 204 44 202 82 C 190 62 174 56 152 56 C 130 56 114 62 102 82 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="2.4"
      />

      {/* Shy curved eyes & bashful wavy smile */}
      <path d="M 122 86 Q 130 78 138 86" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 166 86 Q 174 78 182 86" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 140 120 Q 146 125 152 120 Q 158 125 164 120" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* Pulsing rosy-crimson blush cheeks */}
      <g className="vv-box vv-anim-heartbeat">
        <ellipse cx="118" cy="106" rx="15" ry="9.5" fill="#fb7185" opacity="0.78" />
        <ellipse cx="186" cy="106" rx="15" ry="9.5" fill="#fb7185" opacity="0.78" />
        {[-5, 0, 5].map((dx) => (
          <g key={dx}>
            <line x1={118 + dx - 2} y1="110" x2={118 + dx + 2} y2="102" stroke="#e11d48" strokeWidth="1.8" strokeLinecap="round" />
            <line x1={186 + dx - 2} y1="110" x2={186 + dx + 2} y2="102" stroke="#e11d48" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'bow (gesture)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={136} cy={172} rx={48} ry={6} />
      {/* Upright dotted starting silhouette for unmistakable tilt reference */}
      <g opacity="0.28">
        <circle cx="118" cy="48" r="14" fill="none" stroke={BLUE} strokeWidth="2" strokeDasharray="4 3" />
        <rect x="108" y="64" width="20" height="54" rx="8" fill="none" stroke={BLUE} strokeWidth="2" strokeDasharray="4 3" />
      </g>

      {/* Stationary straight legs */}
      <path
        d="M 108 116 L 128 116 L 126 168 L 110 168 Z"
        fill="#334155"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 110 166 L 134 166 L 134 172 L 108 172 Z" fill={INK} />

      {/* Hinged upper body bowing respectfully from the waist (pivot 118, 118) */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '118px 118px' }}>
        <path
          d="M 109 118 L 146 72 C 151 66 162 74 157 82 L 126 122 Z"
          fill="#3b82f6"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Arm neatly at side */}
        <path d="M 142 82 L 132 114" stroke="#1d4ed8" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="131" cy="116" r="4.2" fill={SKIN} stroke={INK} strokeWidth="1.8" />
        {/* Bowed head */}
        <circle cx="164" cy="63" r="14.5" fill={SKIN} stroke={INK} strokeWidth="2.4" />
        <path d="M 152 56 C 156 45 172 46 177 58 C 170 54 160 54 152 56 Z" fill={HAIR} stroke={INK} strokeWidth="2" />
        <path d="M 168 65 Q 172 67 174 64" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Curved bow motion arrow */}
      <path d="M 144 30 Q 194 34 210 78" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <path d="M 203 72 L 210 79 L 215 70" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'clap': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Concentric acoustic clap ring & starburst rays */}
      <circle cx="152" cy="84" r="36" fill="none" stroke="#f59e0b" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      {[
        [152, 42, 152, 24],
        [120, 52, 106, 38],
        [184, 52, 198, 38],
        [96, 80, 78, 76],
        [208, 80, 226, 76],
      ].map(([x1, y1, x2, y2], idx) => (
        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke={idx % 2 === 0 ? CORAL : '#f59e0b'} strokeWidth="3.4" strokeLinecap="round" />
      ))}

      {/* Left hand clapping inward */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 88 164 L 114 126 L 106 102 C 104 95 113 92 117 98 L 123 110 L 134 72 C 137 64 147 68 144 76 L 148 68 C 151 61 160 65 157 73 L 152 116 L 116 168 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </g>

      {/* Right hand clapping inward */}
      <g className="vv-box vv-anim-wave-delay">
        <path
          d="M 216 164 L 190 126 L 198 102 C 200 95 191 92 187 98 L 181 110 L 170 72 C 167 64 157 68 160 76 L 156 68 C 153 61 144 65 147 73 L 152 116 L 188 168 Z"
          fill={SKIN_SHADE}
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'cry': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <circle cx="152" cy="96" r="52" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <path
        d="M 102 80 C 100 42 122 30 152 30 C 182 30 204 42 202 80 C 190 60 174 54 152 54 C 130 54 114 60 102 80 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="2.4"
      />

      {/* Sad upturned inner eyebrows */}
      <path d="M 116 78 Q 128 74 138 66" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 188 78 Q 176 74 166 66" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

      {/* Watery eyes with pooled tears */}
      <ellipse cx="128" cy="88" rx="9" ry="7" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="176" cy="88" rx="9" ry="7" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <circle cx="128" cy="87" r="4.2" fill={INK} />
      <circle cx="176" cy="87" r="4.2" fill={INK} />
      <path d="M 119 92 Q 128 98 137 92" fill="#38bdf8" />
      <path d="M 167 92 Q 176 98 185 92" fill="#38bdf8" />

      {/* Quivering sad downturned mouth */}
      <path d="M 134 126 Q 152 112 170 126" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

      {/* Streaming blue teardrops */}
      <Teardrop cx={118} cy={108} r={5.2} className="vv-anim-drip" />
      <Teardrop cx={186} cy={112} r={5.2} className="vv-anim-drip" />
      <Teardrop cx={126} cy={130} r={4.2} />
    </VocabSvgCanvas>
  ),

  'frown': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <circle cx="152" cy="98" r="52" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <path
        d="M 102 82 C 100 44 122 32 152 32 C 182 32 204 44 202 82 C 190 62 174 56 152 56 C 130 56 114 62 102 82 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="2.4"
      />

      {/* Deeply furrowed V-brows & vertical glabellar creases */}
      <path d="M 114 72 L 142 84" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M 190 72 L 162 84" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="148" y1="70" x2="148" y2="82" stroke={SKIN_DEEP} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="156" y1="70" x2="156" y2="82" stroke={SKIN_DEEP} strokeWidth="2.2" strokeLinecap="round" />

      {/* Narrowed displeased eyes */}
      <path d="M 118 90 L 138 92" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 186 90 L 166 92" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="128" cy="94" r="3.8" fill={INK} />
      <circle cx="176" cy="94" r="3.8" fill={INK} />

      {/* Deeply downturned frown mouth + corner creases */}
      <path d="M 126 128 Q 152 108 178 128" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 122 124 Q 124 130 128 132" fill="none" stroke={SKIN_DEEP} strokeWidth="2" strokeLinecap="round" />
      <path d="M 182 124 Q 180 130 176 132" fill="none" stroke={SKIN_DEEP} strokeWidth="2" strokeLinecap="round" />

      {/* Displeasure wrinkle emblem */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 212 50 Q 218 58 210 62 M 222 54 Q 216 60 222 66" fill="none" stroke={CORAL} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'grin': () => (
    <VocabSvgCanvas bg="#fefce8">
      <StarFourPoint cx={74} cy={56} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={230} cy={64} r={9} fill="#f59e0b" className="vv-anim-twinkle-2" />

      <circle cx="152" cy="96" r="52" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <path
        d="M 102 80 C 100 42 122 30 152 30 C 182 30 204 42 202 80 C 190 60 174 54 152 54 C 130 54 114 60 102 80 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="2.4"
      />

      {/* Cheeky/delighted raised brows & crinkled crescent eyes */}
      <path d="M 116 70 Q 128 62 140 68" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 164 66 Q 178 58 190 68" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 118 84 Q 128 74 138 84" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 166 84 Q 176 74 186 84" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

      {/* Huge cheek-to-cheek toothy grin */}
      <path
        d="M 110 104 Q 152 112 194 104 C 190 132 172 138 152 138 C 132 138 114 132 110 104 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 114 119 Q 152 125 190 119" fill="none" stroke={INK} strokeWidth="1.9" />
      {[128, 140, 152, 164, 176].map((tx) => (
        <line key={tx} x1={tx} y1="107" x2={tx} y2="136" stroke={INK} strokeWidth="1.6" />
      ))}
    </VocabSvgCanvas>
  ),

  'laugh': () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Radiating vocal laugh sound waves */}
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 212 72 A 26 26 0 0 1 212 116" fill="none" stroke={CORAL} strokeWidth="3" strokeLinecap="round" />
        <path d="M 226 60 A 40 40 0 0 1 226 128" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Joyfully bouncing tilted head */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="142" cy="98" r="52" fill={SKIN} stroke={INK} strokeWidth="2.6" />
        <path
          d="M 92 82 C 90 44 112 32 142 32 C 172 32 194 44 192 82 C 180 62 164 56 142 56 C 120 56 104 62 92 82 Z"
          fill={HAIR}
          stroke={INK}
          strokeWidth="2.4"
        />
        {/* Squeezed > < laughing eyes */}
        <path d="M 110 78 L 126 85 L 110 92" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 174 78 L 158 85 L 174 92" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Wide-open laughing mouth */}
        <path
          d="M 110 104 L 174 104 C 172 134 158 142 142 142 C 126 142 112 134 110 104 Z"
          fill="#7f1d1d"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M 114 104 L 170 104 L 167 113 L 117 113 Z" fill="#ffffff" />
        <path d="M 122 134 Q 142 120 162 134 Q 142 143 122 134 Z" fill="#fb7185" />
      </g>
    </VocabSvgCanvas>
  ),

  'lick': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Side-profile face on left */}
      <path
        d="M 42 40 L 112 40 C 126 56 130 78 136 86 L 124 96 L 126 128 C 124 146 108 156 84 156 L 42 156 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 42 40 L 114 40 C 106 60 88 68 62 72 L 42 72 Z" fill={HAIR} stroke={INK} strokeWidth="2.4" />
      {/* Happy curved eye */}
      <path d="M 94 76 Q 104 68 112 76" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      {/* Extended curved pink tongue licking ice cream */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 122 116 C 144 118 162 108 172 96 C 176 91 184 97 178 106 C 166 122 144 130 122 128 Z"
          fill="#fb7185"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M 128 122 Q 152 120 170 103" fill="none" stroke="#be123c" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Waffle ice cream cone on right */}
      <polygon points="178,108 226,108 202,168" fill="#d97706" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="186" y1="122" x2="218" y2="122" stroke="#92400e" strokeWidth="1.6" />
      <line x1="192" y1="138" x2="212" y2="138" stroke="#92400e" strokeWidth="1.6" />
      <circle cx="202" cy="88" r="24" fill="#fda4af" stroke={INK} strokeWidth="2.4" />
      <path d="M 176 104 Q 189 114 202 104 Q 215 114 228 104" fill="#fda4af" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="194" cy="78" r="4" fill="#ffffff" opacity="0.65" />
    </VocabSvgCanvas>
  ),

  'nod': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <path d="M 80 172 C 84 146 102 138 128 138 C 154 138 172 146 176 172 Z" fill="#93c5fd" stroke={INK} strokeWidth="2.4" />
      <rect x="116" y="118" width="24" height="24" rx="6" fill={SKIN} stroke={INK} strokeWidth="2.3" />

      {/* Gently nodding side-profile head */}
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 94 78 C 94 50 114 36 138 38 C 160 40 172 56 172 74 L 182 86 L 170 92 L 168 110 C 166 122 150 126 132 124 C 108 122 94 104 94 78 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M 94 78 C 92 46 116 32 142 36 C 160 38 170 50 168 64 C 152 56 126 58 106 78 Z"
          fill={HAIR}
          stroke={INK}
          strokeWidth="2.3"
        />
        <circle cx="154" cy="76" r="3.4" fill={INK} />
        <path d="M 152 104 Q 162 109 168 103" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Vertical up-and-down nod motion arc */}
      <path d="M 206 54 Q 218 86 206 118" fill="none" stroke={BLUE} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 200 61 L 206 52 L 213 60" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 200 111 L 206 120 L 213 112" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Green yes/agreement check badge */}
      <circle cx="244" cy="56" r="14" fill="#22c55e" stroke="#15803d" strokeWidth="2.2" />
      <path d="M 238 56 L 242.5 60.5 L 251 51.5" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'shake your head': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <path d="M 96 174 C 102 148 122 140 152 140 C 182 140 202 148 208 174 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      <rect x="140" y="122" width="24" height="22" rx="6" fill={SKIN} stroke={INK} strokeWidth="2.2" />

      {/* Left-right motion trails around temples */}
      <path d="M 88 76 A 42 42 0 0 0 88 114" fill="none" stroke={CORAL} strokeWidth="2.4" strokeDasharray="4 3" />
      <path d="M 216 76 A 42 42 0 0 1 216 114" fill="none" stroke={CORAL} strokeWidth="2.4" strokeDasharray="4 3" />

      {/* Head shaking horizontally */}
      <g className="vv-box vv-anim-wave">
        <ellipse cx="152" cy="90" rx="36" ry="40" fill={SKIN} stroke={INK} strokeWidth="2.5" />
        <path
          d="M 116 78 C 114 46 130 36 152 36 C 174 36 190 46 188 78 C 178 62 166 56 152 56 C 138 56 126 62 116 78 Z"
          fill={HAIR}
          stroke={INK}
          strokeWidth="2.3"
        />
        <path d="M 130 84 Q 137 88 144 84" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 160 84 Q 167 88 174 84" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="142" y1="108" x2="162" y2="108" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Opposing left & right horizontal arrows + red X badge */}
      <DirectionArrow x1={104} y1={42} x2={56} y2={42} color={CORAL} width={3.2} />
      <DirectionArrow x1={200} y1={42} x2={248} y2={42} color={CORAL} width={3.2} />
      <circle cx="152" cy="24" r="11" fill={CORAL} />
      <line x1="147.5" y1="19.5" x2="156.5" y2="28.5" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="156.5" y1="19.5" x2="147.5" y2="28.5" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'shrug': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <QuestionGlyph cx={72} cy={48} scale={1.1} color={BLUE} />
      <QuestionGlyph cx={232} cy={48} scale={1.1} color={BLUE} />

      <g className="vv-box vv-anim-float">
        {/* Torso with shoulders hiked up high toward ears */}
        <path
          d="M 106 176 L 106 112 C 106 96 118 88 132 94 L 172 94 C 186 88 198 96 198 112 L 198 176 Z"
          fill="#60a5fa"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Both forearms & open palms raised outward */}
        <path d="M 106 118 L 88 136 L 62 108" fill="none" stroke={INK} strokeWidth="18.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 106 118 L 88 136 L 62 108" fill="none" stroke="#3b82f6" strokeWidth="13.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="55" cy="101" rx="11" ry="7" transform="rotate(-20 55 101)" fill={SKIN} stroke={INK} strokeWidth="2.3" />

        <path d="M 198 118 L 216 136 L 242 108" fill="none" stroke={INK} strokeWidth="18.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 198 118 L 216 136 L 242 108" fill="none" stroke="#3b82f6" strokeWidth="13.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="249" cy="101" rx="11" ry="7" transform="rotate(20 249 101)" fill={SKIN} stroke={INK} strokeWidth="2.3" />

        {/* Head nestled low between raised shoulders */}
        <circle cx="152" cy="70" r="28" fill={SKIN} stroke={INK} strokeWidth="2.5" />
        <path d="M 124 64 C 124 40 138 34 152 34 C 166 34 180 40 180 64 C 170 52 162 48 152 48 C 142 48 134 52 124 64 Z" fill={HAIR} stroke={INK} strokeWidth="2.2" />
        <path d="M 136 60 Q 142 56 146 60" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 158 56 Q 164 52 168 58" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="141" cy="68" r="2.8" fill={INK} />
        <circle cx="163" cy="68" r="2.8" fill={INK} />
        <path d="M 143 82 Q 152 78 161 83" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
      </g>

      {/* Upward shoulder lift arrows */}
      <DirectionArrow x1={110} y1={86} x2={110} y2={66} color={CORAL} width={2.8} head={6} />
      <DirectionArrow x1={194} y1={86} x2={194} y2={66} color={CORAL} width={2.8} head={6} />
    </VocabSvgCanvas>
  ),

  'smile': () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Gentle floating warmth heart */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 228 66 C 216 56 218 42 225 42 C 228 42 228 46 228 47 C 228 46 228 42 231 42 C 238 42 240 56 228 66 Z"
          fill="#fb7185"
          stroke="#e11d48"
          strokeWidth="1.8"
        />
      </g>

      <circle cx="146" cy="98" r="52" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <path
        d="M 96 82 C 94 44 116 32 146 32 C 176 32 198 44 196 82 C 184 62 168 56 146 56 C 124 56 108 62 96 82 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="2.4"
      />

      {/* Warm kind eyes & soft rosy cheeks */}
      <path d="M 118 76 Q 126 71 134 75" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
      <path d="M 158 75 Q 166 71 174 76" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
      <circle cx="126" cy="86" r="4" fill={INK} />
      <circle cx="166" cy="86" r="4" fill={INK} />
      <circle cx="127.4" cy="84.6" r="1.4" fill="#ffffff" />
      <circle cx="167.4" cy="84.6" r="1.4" fill="#ffffff" />
      <ellipse cx="114" cy="102" rx="8" ry="4.5" fill="#fda4af" opacity="0.55" />
      <ellipse cx="178" cy="102" rx="8" ry="4.5" fill="#fda4af" opacity="0.55" />

      {/* Warm closed-lip upward curved smile */}
      <path d="M 120 110 Q 146 134 172 110" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 116 109 Q 120 107 122 113" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 176 109 Q 172 107 170 113" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'suck': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Side-profile face with puckered lips & hollow drawn-in cheek */}
      <path
        d="M 44 28 L 118 28 C 130 44 134 62 142 70 L 130 78 C 138 84 138 94 128 96 L 126 122 C 122 138 106 146 82 146 L 44 146 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 44 28 L 120 28 C 110 48 92 56 64 60 L 44 60 Z" fill={HAIR} stroke={INK} strokeWidth="2.3" />
      <circle cx="108" cy="64" r="3.4" fill={INK} />
      {/* Drawn-in hollow cheek contour */}
      <path d="M 98 84 Q 108 92 98 102" fill="none" stroke={SKIN_DEEP} strokeWidth="2.4" strokeLinecap="round" />
      {/* Puckered lips */}
      <circle cx="134" cy="88" r="5.5" fill="#fb7185" stroke={INK} strokeWidth="2.2" />

      {/* Cup with orange beverage */}
      <path d="M 176 102 L 234 102 L 226 168 L 184 168 Z" fill="#ffffff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M 180 120 L 230 120 L 224 164 L 186 164 Z" fill="#fb923c" />

      {/* Bent drinking straw from drink to puckered lips */}
      <path d="M 138 88 L 196 88 L 206 154" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 138 88 L 196 88 L 206 154" fill="none" stroke="#f1f5f9" strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Liquid & bubbles being sucked upward */}
      <g className="vv-anim-slide-up">
        <circle cx="202" cy="130" r="3.2" fill="#ea580c" />
        <circle cx="199" cy="110" r="3.2" fill="#ea580c" />
      </g>
      <DirectionArrow x1={250} y1={144} x2={250} y2={98} color={CORAL} width={3} head={7} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Breathing and other body functions (8 terms)
     ======================================================================== */

  'breathe': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      {/* Side-profile head & upper chest silhouette */}
      <path
        d="M 64 174 L 72 114 L 96 104 L 96 88 C 82 82 78 64 82 44 C 86 26 108 20 128 24 C 144 28 154 40 154 54 L 164 64 L 152 70 L 150 86 C 148 94 138 98 128 98 L 128 106 L 168 118 L 176 174 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Airway trachea */}
      <path d="M 154 66 Q 134 68 124 88 L 122 122" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />

      {/* Expanding & contracting lungs inside chest */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 114 118 C 98 118 88 134 90 154 C 92 162 112 162 116 152 Z"
          fill="#fb7185"
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M 130 118 C 146 118 156 134 154 154 C 152 162 132 162 128 152 Z"
          fill="#fb7185"
          stroke={INK}
          strokeWidth="2"
        />
      </g>

      {/* Smooth turquoise airflow waves in & out of nose */}
      <path
        d="M 174 62 C 202 52 224 68 252 56"
        fill="none"
        stroke="#0ea5e9"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      <path
        d="M 176 74 C 204 66 226 82 256 72"
        fill="none"
        stroke="#14b8a6"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="vv-anim-wave-delay"
      />
      <DirectionArrow x1={242} y1={42} x2={184} y2={54} color="#0284c7" width={2.8} head={6} />
    </VocabSvgCanvas>
  ),

  'hold your breath': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Underwater wavy surface & rising bubbles */}
      <path d="M 0 24 Q 38 16 76 24 T 152 24 T 228 24 T 304 24" fill="none" stroke="#38bdf8" strokeWidth="2.8" />
      <circle cx="56" cy="64" r="5" fill="#ffffff" opacity="0.7" className="vv-box vv-anim-float" />
      <circle cx="248" cy="54" r="6.5" fill="#ffffff" opacity="0.7" className="vv-box vv-anim-float-delay" />
      <circle cx="236" cy="82" r="3.8" fill="#ffffff" opacity="0.7" />

      {/* Face with huge balloon-puffed cheeks & tightly sealed mouth */}
      <circle cx="152" cy="102" r="48" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <path
        d="M 104 88 C 102 52 124 40 152 40 C 180 40 202 52 200 88 C 188 70 172 64 152 64 C 132 64 116 70 104 88 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="2.4"
      />

      {/* Wide determined eyes */}
      <circle cx="132" cy="88" r="6" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <circle cx="172" cy="88" r="6" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <circle cx="132" cy="88" r="2.8" fill={INK} />
      <circle cx="172" cy="88" r="2.8" fill={INK} />

      {/* Hugely puffed-out round cheeks holding air in */}
      <circle cx="110" cy="116" r="21" fill="#fca5a5" stroke={INK} strokeWidth="2.5" />
      <circle cx="194" cy="116" r="21" fill="#fca5a5" stroke={INK} strokeWidth="2.5" />
      <path d="M 101 108 Q 106 102 114 104" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
      <path d="M 185 108 Q 190 102 198 104" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />

      {/* Tightly sealed lips */}
      <line x1="136" y1="116" x2="168" y2="116" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M 132 110 Q 138 116 132 122" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 172 110 Q 166 116 172 122" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'cough': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Side-profile upper body leaning forward */}
      <path d="M 56 174 L 68 122 L 134 128 L 146 174 Z" fill="#93c5fd" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="104" y="102" width="24" height="28" rx="6" fill={SKIN} stroke={INK} strokeWidth="2.3" />

      {/* Throat irritation starburst showing throat origin of cough */}
      <circle cx="122" cy="114" r="11" fill={CORAL} opacity="0.32" />
      <StarFourPoint cx={122} cy={114} r={8} fill={CORAL} className="vv-anim-twinkle" />

      {/* Head with squeezed eye & open coughing mouth */}
      <path
        d="M 88 68 C 88 40 110 28 134 32 C 154 36 166 52 164 70 L 174 80 L 162 86 L 162 104 C 156 112 138 112 122 108 C 98 104 88 88 88 68 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 88 68 C 86 38 112 26 138 32 C 154 36 162 48 160 60 C 142 52 118 54 98 70 Z" fill={HAIR} stroke={INK} strokeWidth="2.2" />
      <path d="M 142 64 L 154 68 L 142 72" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="160" cy="95" rx="6" ry="8" fill="#7f1d1d" stroke={INK} strokeWidth="2" />

      {/* Connected bent arm & raised fist near mouth */}
      <path d="M 106 164 L 138 148 L 152 122" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 106 164 L 138 148 L 152 122" fill="none" stroke="#60a5fa" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="154" cy="118" r="11" fill={SKIN} stroke={INK} strokeWidth="2.3" />

      {/* Sharp bark cough bursts */}
      <g className="vv-anim-slide-right">
        <path d="M 182 82 L 196 76 M 184 94 L 202 94 M 182 106 L 196 112" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 210 74 Q 220 94 210 114" fill="none" stroke={CORAL} strokeWidth="3" strokeLinecap="round" />
        <circle cx="228" cy="86" r="3" fill={CORAL} />
        <circle cx="232" cy="102" r="2.5" fill="#f59e0b" />
      </g>
    </VocabSvgCanvas>
  ),

  'shiver': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Drifting icy snowflakes */}
      <circle cx="54" cy="48" r="4" fill="#93c5fd" className="vv-anim-snow" />
      <circle cx="250" cy="42" r="4.5" fill="#60a5fa" className="vv-anim-snow-2" />
      <circle cx="238" cy="128" r="3.5" fill="#93c5fd" className="vv-anim-snow" />

      {/* Wavy vibration lines on left & right */}
      <path d="M 78 68 Q 72 80 78 92 Q 84 104 78 116 Q 72 128 78 140" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 226 68 Q 232 80 226 92 Q 220 104 226 116 Q 232 128 226 140" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />

      {/* Rapidly shivering person hugging arms tightly */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 104 174 L 110 118 C 112 106 192 106 194 118 L 200 174 Z" fill="#60a5fa" stroke={INK} strokeWidth="2.5" />
        {/* Crossed arms hugging self */}
        <path d="M 194 132 L 118 154" stroke={INK} strokeWidth="17" strokeLinecap="round" />
        <path d="M 194 132 L 118 154" stroke="#1d4ed8" strokeWidth="12" strokeLinecap="round" />
        <path d="M 110 132 L 186 154" stroke={INK} strokeWidth="17" strokeLinecap="round" />
        <path d="M 110 132 L 186 154" stroke="#2563eb" strokeWidth="12" strokeLinecap="round" />

        <circle cx="152" cy="76" r="34" fill={SKIN} stroke={INK} strokeWidth="2.5" />
        <path d="M 118 68 C 118 40 134 32 152 32 C 170 32 186 40 186 68 C 174 54 164 50 152 50 C 140 50 130 54 118 68 Z" fill={HAIR} stroke={INK} strokeWidth="2.3" />
        <circle cx="139" cy="72" r="3.4" fill={INK} />
        <circle cx="165" cy="72" r="3.4" fill={INK} />
        <ellipse cx="152" cy="80" rx="5" ry="3.5" fill="#60a5fa" />
        {/* Chattering zigzag teeth */}
        <rect x="136" y="90" width="32" height="10" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <path d="M 138 95 L 143 92 L 148 98 L 153 92 L 158 98 L 164 94" fill="none" stroke={INK} strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'sigh': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Slumped shoulders + downward drop arrows */}
      <path d="M 56 176 C 62 142 84 134 114 134 C 144 134 164 144 170 176 Z" fill="#94a3b8" stroke={INK} strokeWidth="2.4" />
      <DirectionArrow x1={70} y1={114} x2={70} y2={132} color="#64748b" width={2.4} head={6} />
      <DirectionArrow x1={156} y1={114} x2={156} y2={132} color="#64748b" width={2.4} head={6} />

      {/* Tired head with heavy drooping eyelids */}
      <rect x="102" y="114" width="24" height="22" rx="6" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <path
        d="M 80 78 C 80 50 100 36 124 38 C 146 40 158 56 158 74 L 168 86 L 156 92 L 154 110 C 150 120 134 122 118 120 C 94 118 80 102 80 78 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 80 78 C 78 46 102 32 128 36 C 146 38 156 50 154 64 C 138 56 112 58 92 78 Z" fill={HAIR} stroke={INK} strokeWidth="2.3" />
      {/* Heavy half-closed tired eye & sloped brow */}
      <path d="M 132 66 L 148 70" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 132 76 L 148 76 Q 140 84 132 76 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <ellipse cx="152" cy="102" rx="4.5" ry="3" fill="#7f1d1d" />

      {/* Long slow downward-drifting sigh breath cloud */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 164 104 C 184 106 196 116 212 116 C 218 106 234 106 240 116 C 254 114 264 126 254 136 C 244 144 224 142 212 134 C 194 132 180 118 164 108 Z"
          fill="#dbeafe"
          stroke="#60a5fa"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'sneeze': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Side-profile head whipped forward with red ticklish nose */}
      <path d="M 42 174 L 54 122 L 118 128 L 128 174 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      <path
        d="M 68 68 C 68 40 90 28 116 32 C 136 36 148 52 146 70 L 158 80 L 144 86 L 144 106 C 138 114 120 114 104 110 C 80 106 68 88 68 68 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 68 68 C 66 38 92 26 118 32 C 136 36 144 48 142 60 C 124 52 100 54 78 70 Z" fill={HAIR} stroke={INK} strokeWidth="2.2" />
      {/* Tightly squeezed eye & red ticklish nose tip */}
      <path d="M 122 62 L 136 68 L 122 74" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="156" cy="80" r="6.5" fill={CORAL} stroke={INK} strokeWidth="2" />
      <path d="M 134 96 L 146 92 L 144 102 Z" fill="#7f1d1d" stroke={INK} strokeWidth="1.8" />

      {/* Hand holding white facial tissue below */}
      <path d="M 136 132 L 160 112 L 176 124 L 158 142 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="136" cy="134" r="9.5" fill={SKIN} stroke={INK} strokeWidth="2.2" />

      {/* Wide explosive cone of sneeze spray droplets & wind gusts */}
      <g className="vv-anim-slide-right">
        <line x1="168" y1="82" x2="236" y2="62" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="168" y1="88" x2="252" y2="88" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
        <line x1="168" y1="94" x2="238" y2="118" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />
        {[
          [214, 74, 3.5],
          [246, 68, 4.2],
          [228, 98, 3.8],
          [260, 84, 3.2],
          [252, 108, 4],
          [222, 122, 3],
        ].map(([cx, cy, r], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={r} fill="#0ea5e9" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'snore': () => (
    <VocabSvgCanvas bg="#172554">
      <CrescentMoon cx={256} cy={40} r={17} />

      {/* Soft white pillow & blanket */}
      <rect x="34" y="112" width="136" height="52" rx="22" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2.4" />
      <path d="M 30 152 Q 110 136 198 176 L 30 176 Z" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="2.4" />

      {/* Sleeping head tilted back on pillow with wide-open snoring mouth */}
      <circle cx="106" cy="114" r="32" fill={SKIN} stroke={INK} strokeWidth="2.5" />
      <path d="M 74 114 C 74 88 92 78 112 84 C 98 92 88 104 86 122 Z" fill={HAIR} stroke={INK} strokeWidth="2.2" />
      <path d="M 104 98 Q 110 104 116 98" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 118 84 L 126 76 L 130 86" fill={SKIN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <ellipse cx="128" cy="106" rx="7" ry="9" fill="#7f1d1d" stroke={INK} strokeWidth="2.2" />

      {/* Raspy acoustic vibration waves + floating sound bubbles */}
      <path d="M 142 94 A 16 16 0 0 1 154 110" fill="none" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 150 86 A 26 26 0 0 1 166 112" fill="none" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />

      <g className="vv-anim-steam">
        <circle cx="176" cy="72" r="14" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="2" />
        <path d="M 168 72 L 172 66 L 176 78 L 180 66 L 184 72" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="vv-anim-steam-2">
        <circle cx="212" cy="48" r="17" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="2" />
        <path d="M 201 48 L 206 40 L 212 56 L 218 40 L 223 48" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'sweat / perspire (formal verb)': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <SunWithRays cx={250} cy={44} r={18} rayLen={7} />

      {/* Flushed hot face */}
      <circle cx="136" cy="104" r="50" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      {/* Warm heat flush across forehead & cheeks */}
      <ellipse cx="136" cy="82" rx="34" ry="14" fill="#fca5a5" opacity="0.45" />
      <ellipse cx="106" cy="112" rx="10" ry="6" fill="#fb7185" opacity="0.5" />
      <ellipse cx="166" cy="112" rx="10" ry="6" fill="#fb7185" opacity="0.5" />

      <path
        d="M 88 86 C 86 50 108 38 136 38 C 164 38 186 50 184 86 C 172 68 156 62 136 62 C 116 62 100 68 88 86 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="2.4"
      />
      <path d="M 110 92 Q 118 88 126 92" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 146 92 Q 154 88 162 92" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="118" cy="100" r="3.4" fill={INK} />
      <circle cx="154" cy="100" r="3.4" fill={INK} />
      <path d="M 122 128 Q 136 120 150 128" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />

      {/* Beading & dripping sky-blue sweat droplets */}
      <Teardrop cx={112} cy={74} r={4.4} />
      <Teardrop cx={158} cy={78} r={4.8} className="vv-anim-drip" />
      <Teardrop cx={96} cy={98} r={5} className="vv-anim-drip" />
      <Teardrop cx={178} cy={104} r={4.4} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 5: Minor injuries and symptoms (6 terms)
     ======================================================================== */

  'bruise': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Forearm across center */}
      <path
        d="M 32 76 C 104 72 198 74 272 80 L 272 130 C 198 136 104 136 32 130 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Mottled purple-blue-violet contusion bruise (unbroken skin) */}
      <ellipse cx="152" cy="104" rx="32" ry="18" fill="#eab308" opacity="0.28" />
      <path
        d="M 126 102 C 130 88 152 86 170 92 C 182 96 180 114 166 118 C 148 122 124 116 126 102 Z"
        fill="#7c3aed"
        opacity="0.68"
      />
      <ellipse cx="150" cy="104" rx="16" ry="9" fill="#312e81" opacity="0.72" />
      <circle cx="164" cy="100" r="5" fill="#6d28d9" opacity="0.6" />

      <CalloutRing cx={152} cy={104} rx={40} ry={24} color="#7c3aed" />
      <DirectionArrow x1={152} y1={30} x2={152} y2={70} color="#7c3aed" width={3.4} />
    </VocabSvgCanvas>
  ),

  'burn': (uid) => (
    <VocabSvgCanvas bg="#fff7ed">
      <defs>
        <clipPath id={`${uid}-frame`}>
          <rect x="0" y="0" width="304" height="192" />
        </clipPath>
      </defs>
      {/* Lit candle / burner on the left with animated flickering flame */}
      <rect x="54" y="120" width="32" height="48" rx="6" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      <line x1="70" y1="112" x2="70" y2="120" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <g className="vv-box vv-anim-flame">
        <path
          d="M 70 64 C 86 84 88 100 82 110 C 76 118 64 118 58 110 C 52 100 54 84 70 64 Z"
          fill="#f97316"
          stroke="#c2410c"
          strokeWidth="2.2"
        />
        <path d="M 70 80 C 78 92 78 102 74 108 C 71 112 69 112 66 108 C 62 102 62 92 70 80 Z" fill="#fde047" />
      </g>

      {/* Pulsing red heat rings on burned fingertip */}
      <circle cx="136" cy="94" r="20" fill="none" stroke={CORAL} strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />

      {/* Hand & index finger pulling back with glowing red burn mark + sleeve exiting right edge */}
      <g clipPath={`url(#${uid}-frame)`}>
        <path
          d="M 270 80 L 214 80 L 138 84 C 126 84 126 104 138 104 L 194 104 L 184 120 C 180 128 190 134 198 128 L 216 116 L 270 118 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="262" y="75" width="12" height="48" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <rect x="272" y="72" width="40" height="54" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="2.5" />
      </g>
      <circle cx="136" cy="94" r="9" fill={CORAL} opacity="0.82" />
      <DirectionArrow x1={182} y1={52} x2={228} y2={52} color={CORAL} width={3.2} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'cut': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Forearm / finger close-up */}
      <path
        d="M 40 82 L 236 82 C 254 82 264 94 264 108 C 264 122 254 134 236 134 L 40 134 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <rect x="236" y="88" width="20" height="40" rx="8" fill="#fde8d7" stroke={SKIN_DEEP} strokeWidth="1.6" />

      {/* Sharp linear blade incision with tiny crimson droplets */}
      <CalloutRing cx={146} cy={108} rx={30} ry={22} />
      <ellipse cx="146" cy="108" rx="22" ry="9" transform="rotate(-22 146 108)" fill={CORAL_SOFT} />
      <line x1="128" y1="115" x2="164" y2="101" stroke="#991b1b" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="142" cy="112" r="3" fill={CORAL} />
      <circle cx="154" cy="107" r="2.2" fill={CORAL} />

      {/* Small angled steel blade icon showing sharp-cut cause */}
      <polygon points="196,48 236,28 242,42 206,58" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="196" y1="48" x2="236" y2="28" stroke="#94a3b8" strokeWidth="1.6" />

      <DirectionArrow x1={146} y1={38} x2={146} y2={78} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'scrape': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Rough gray pavement/gravel ground below */}
      <rect x="34" y="152" width="236" height="20" rx="6" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      {[64, 98, 136, 174, 212, 240].map((gx, i) => (
        <circle key={gx} cx={gx} cy={161 + (i % 2) * 3} r="2.2" fill="#64748b" />
      ))}

      {/* Bent knee with classic grazed abrasion patch (parallel rough scratch streaks) */}
      <path
        d="M 82 22 L 132 22 L 178 78 C 186 88 186 102 176 112 L 138 148 L 102 148 L 136 96 L 82 44 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      <CalloutRing cx={166} cy={94} rx={26} ry={24} />
      <ellipse cx="164" cy="94" rx="16" ry="15" fill={CORAL_SOFT} />
      {[
        [152, 85, 172, 83],
        [150, 90, 176, 88],
        [154, 95, 175, 94],
        [151, 100, 173, 99],
        [156, 105, 170, 104],
      ].map(([x1, y1, x2, y2], idx) => (
        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
      ))}

      <DirectionArrow x1={250} y1={94} x2={200} y2={94} color={CORAL} width={3.4} />
    </VocabSvgCanvas>
  ),

  'sore': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-frame`}>
          <rect x="0" y="0" width="304" height="192" />
        </clipPath>
      </defs>
      {/* Forearm across bottom half */}
      <path
        d="M 36 108 L 268 108 L 268 156 L 36 156 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Tender inflamed red spot */}
      <ellipse cx="152" cy="120" rx="28" ry="12" fill={CORAL} opacity="0.35" />
      <ellipse cx="152" cy="116" rx="16" ry="7" fill={CORAL} opacity="0.55" />
      <circle cx="152" cy="110" r="24" fill="none" stroke={CORAL} strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />

      {/* Connected hand & probing index finger gently touching the tender area from top edge */}
      <g clipPath={`url(#${uid}-frame)`}>
        <rect x="128" y="-8" width="52" height="22" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
        <path
          d="M 132 14 L 176 14 L 176 36 C 176 46 168 50 162 48 L 160 88 C 160 96 144 96 144 88 L 142 46 C 134 46 132 38 132 32 Z"
          fill={SKIN_SHADE}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 162 32 C 168 32 172 36 172 44 M 136 32 C 136 38 140 42 143 44" fill="none" stroke={SKIN_DEEP} strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Sharp radiating pain zigzags */}
      <path d="M 114 96 L 102 86 L 108 82 L 94 72" fill="none" stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 190 96 L 202 86 L 196 82 L 210 72" fill="none" stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 124 78 L 116 64" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 180 78 L 188 64" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'swelling': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Forearm with a pronounced raised puffy swollen dome rising above normal contour */}
      <path
        d="M 34 104 L 106 104 C 120 64 184 64 198 104 L 270 104 L 270 152 L 34 152 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Pulsing inflamed red-pink swelling dome */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 108 104 C 122 66 182 66 196 104 Z"
          fill="#fb7185"
          opacity="0.58"
        />
        <path d="M 128 84 Q 152 72 176 84" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Dashed baseline showing normal flat skin level */}
      <line x1="94" y1="104" x2="210" y2="104" stroke={INK} strokeWidth="2.2" strokeDasharray="5 4" />

      {/* Upward expansion arrows */}
      <DirectionArrow x1={126} y1={62} x2={120} y2={42} color={CORAL} width={2.8} head={6} />
      <DirectionArrow x1={152} y1={56} x2={152} y2={34} color={CORAL} width={3} head={7} />
      <DirectionArrow x1={178} y1={62} x2={184} y2={42} color={CORAL} width={2.8} head={6} />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
