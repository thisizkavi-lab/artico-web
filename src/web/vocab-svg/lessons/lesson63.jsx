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
  VV_PALETTE,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

function StarFive({ cx, cy, r = 8, fill = '#fbbf24', stroke = '#b45309', strokeWidth = 1.5, className = '' }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 === 0 ? r : r * 0.44
    const ang = -Math.PI / 2 + (i * Math.PI) / 5
    return `${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`
  }).join(' ')
  return (
    <polygon
      points={pts}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      className={className ? `vv-box ${className}` : undefined}
    />
  )
}

function OpenBookBase({
  x = 52,
  y = 36,
  w = 200,
  h = 120,
  coverFill = '#285bcc',
  leftFill = '#ffffff',
  rightFill = '#f8fafc',
  pageEdge = '#e2e8f0',
  strokeColor = '#1e2f47',
  opacity = 1,
}) {
  const cx = x + w / 2
  const dip = 6
  return (
    <g opacity={opacity}>
      {/* Hard outer cover */}
      <rect
        x={x - 5}
        y={y + 3}
        width={w + 10}
        height={h + 5}
        rx="8"
        fill={coverFill}
        stroke={strokeColor}
        strokeWidth="2.4"
      />
      {/* Bottom stacked page block */}
      <path
        d={`M ${x} ${y + h - 4} Q ${x + w * 0.25} ${y + h - 9} ${cx} ${y + h - 2} Q ${x + w * 0.75} ${y + h - 9} ${x + w} ${y + h - 4} L ${x + w} ${y + h + 3} Q ${x + w * 0.75} ${y + h - 2} ${cx} ${y + h + 4} Q ${x + w * 0.25} ${y + h - 2} ${x} ${y + h + 3} Z`}
        fill={pageEdge}
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Left curved page */}
      <path
        d={`M ${x} ${y + 3} Q ${x + w * 0.25} ${y - 3} ${cx} ${y + dip} L ${cx} ${y + h - 2} Q ${x + w * 0.25} ${y + h - 9} ${x} ${y + h - 4} Z`}
        fill={leftFill}
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Right curved page */}
      <path
        d={`M ${cx} ${y + dip} Q ${x + w * 0.75} ${y - 3} ${x + w} ${y + 3} L ${x + w} ${y + h - 4} Q ${x + w * 0.75} ${y + h - 9} ${cx} ${y + h - 2} Z`}
        fill={rightFill}
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Spine fold shadow */}
      <line x1={cx} y1={y + dip} x2={cx} y2={y + h - 2} stroke="#94a3b8" strokeWidth="1.4" />
    </g>
  )
}

function TextLines({ x, y, widths, gap = 7, color = '#94a3b8', sw = 2.2 }) {
  return (
    <g>
      {widths.map((w, i) => (
        <line
          key={i}
          x1={x}
          y1={y + i * gap}
          x2={x + w}
          y2={y + i * gap}
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
        />
      ))}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Books, publications, and formats (23 terms)
     ======================================================================== */

  'article': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      <OpenBookBase x={44} y={28} w={212} h={132} coverFill="#475569" />
      {/* Left page: muted secondary publication content */}
      <g opacity="0.4">
        <rect x={56} y={40} width={38} height={28} rx="3" fill="#cbd5e1" />
        <TextLines x={100} y={44} widths={[36, 32, 35, 26]} gap={7} color="#94a3b8" />
        <TextLines x={56} y={80} widths={[80, 76, 82, 70, 78, 52]} gap={8.5} color="#94a3b8" />
      </g>
      {/* Right page: spotlighted single feature article */}
      <rect
        x={156}
        y={36}
        width={92}
        height={112}
        rx="6"
        fill="#fef9c3"
        stroke="#285bcc"
        strokeWidth="2.4"
      />
      {/* Bold article header */}
      <rect x={164} y={44} width={76} height={7} rx="3.5" fill="#1e2f47" />
      <rect x={164} y={55} width={52} height={4.5} rx="2.2" fill="#285bcc" />
      {/* Article photo thumbnail */}
      <rect x={164} y={65} width={36} height={28} rx="3" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx={191} cy={73} r="3.5" fill="#fbbf24" />
      <path d="M 165 92 L 176 79 L 185 88 L 191 82 L 199 92 Z" fill="#16a34a" />
      {/* Two crisp article columns + pull quote */}
      <TextLines x={206} y={68} widths={[32, 34, 30, 33]} gap={6.8} color="#334155" sw={2} />
      <TextLines x={164} y={102} widths={[34, 32, 35, 30, 24]} gap={6.8} color="#334155" sw={2} />
      <rect x={205} y={100} width={35} height={18} rx="3" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.4" />
      <TextLines x={209} y={106} widths={[26, 20]} gap={6} color="#1d4ed8" sw={1.8} />
      <TextLines x={206} y={125} widths={[32, 28]} gap={6.8} color="#334155" sw={2} />
      {/* Focal pointer onto the single article */}
      <DirectionArrow x1={288} y1={66} x2={253} y2={76} color="#ef4444" width={3.2} head={8} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'autobiography': (uid) => (
    <VocabSvgCanvas bg="#eef6ff">
      <defs>
        <linearGradient id={`${uid}-mirror`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>
      <GroundShadow cx={82} cy={166} rx={42} ry={7} />
      <GroundShadow cx={216} cy={166} rx={46} ry={8} />

      {/* Author on the left writing about themselves */}
      <g>
        {/* Teal sweater torso */}
        <path d="M 48 158 C 48 128 62 118 82 118 C 102 118 116 128 116 158 Z" fill="#0d9488" {...ST} />
        <path d="M 72 118 L 82 130 L 92 118" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        {/* Head & warm hair */}
        <circle cx={82} cy={90} r="21" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 61 88 C 61 68 76 64 88 66 C 99 68 104 77 103 88 C 98 81 88 78 76 80 C 68 81 63 84 61 88 Z" fill="#78350f" {...ST} />
        <circle cx={75} cy={91} r="2" fill="#1e2f47" />
        <circle cx={89} cy={91} r="2" fill="#1e2f47" />
        <path d="M 76 99 Q 82 104 88 99" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        {/* Hand + moving fountain pen */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '108px 142px' }}>
          <line x1={98} y1={148} x2={122} y2={128} stroke="#f59e0b" strokeWidth="4.2" strokeLinecap="round" />
          <polygon points="122,128 128,123 125,131" fill="#1e2f47" />
        </g>
        <circle cx={102} cy={146} r="6" fill={VV_PALETTE.skin} {...ST_THIN} />
      </g>

      {/* Small desk mirror reflecting self */}
      <ellipse cx={136} cy={138} rx="14" ry="18" fill={`url(#${uid}-mirror)`} stroke="#64748b" strokeWidth="2.4" />
      <line x1={136} y1={156} x2={136} y2={165} stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      <line x1={126} y1={165} x2={146} y2={165} stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      <line x1={130} y1={130} x2={138} y2={124} stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

      {/* Self-to-book curved arrow */}
      <path
        d="M 112 76 Q 144 46 172 68"
        stroke="#285bcc"
        strokeWidth="2.8"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <DirectionArrow x1={162} y1={60} x2={175} y2={70} color="#285bcc" width={3} head={7} />

      {/* Upright hardcover book displaying the EXACT SAME person's portrait */}
      <g>
        <rect x={176} y={30} width={14} height={130} rx="4" fill="#1e40af" {...ST} />
        <rect x={186} y={30} width={72} height={130} rx="6" fill="#285bcc" {...ST} />
        <rect x={194} y={38} width={56} height={114} rx="4" fill="none" stroke="#93c5fd" strokeWidth="1.4" />
        {/* Portrait frame with identical teal sweater & brown hair */}
        <ellipse cx={222} cy={86} rx="22" ry="27" fill="#fef3c7" stroke="#fbbf24" strokeWidth="2.4" />
        <path d="M 205 108 C 207 97 214 94 222 94 C 230 94 237 97 239 108 A 20 18 0 0 1 205 108 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx={222} cy={80} r="11" fill={VV_PALETTE.skin} stroke="#1e2f47" strokeWidth="1.7" />
        <path d="M 211 79 C 211 68 219 66 226 67 C 231 68 234 73 233 79 C 229 75 223 74 216 75 Z" fill="#78350f" stroke="#1e2f47" strokeWidth="1.5" />
        <path d="M 219 84 Q 222 87 225 84" stroke="#1e2f47" strokeWidth="1.5" strokeLinecap="round" />
        {/* Personal signature flourish */}
        <path d="M 204 128 Q 213 120 218 128 T 232 126 Q 238 124 242 129" stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'bestseller': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={176} cy={92} r="76" fill={`url(#${uid}-glow)`} />
      <GroundShadow cx={154} cy={169} rx={104} ry={8} />

      {/* Surging sales bar chart on the left */}
      <rect x={42} y={124} width={16} height={36} rx="3" fill="#93c5fd" {...ST_THIN} />
      <rect x={65} y={102} width={16} height={58} rx="3" fill="#60a5fa" {...ST_THIN} />
      <rect x={88} y={76} width={16} height={84} rx="3" fill="#285bcc" {...ST_THIN} />
      <DirectionArrow x1={44} y1={108} x2={98} y2={48} color="#16a34a" width={3.4} head={9} className="vv-anim-slide-up" />

      {/* Display pedestal + featured #1 crimson-and-gold hardcover */}
      <rect x={122} y={150} width={116} height={14} rx="4" fill="#cbd5e1" {...ST} />
      <rect x={136} y={28} width={14} height={122} rx="4" fill="#991b1b" {...ST} />
      <rect x={146} y={28} width={78} height={122} rx="6" fill="#dc2626" {...ST} />
      <rect x={155} y={37} width={60} height={104} rx="4" fill="none" stroke="#fca5a5" strokeWidth="1.5" />

      {/* Gold #1 bestseller medal & ribbons */}
      <polygon points="177,98 171,126 180,120 185,128 189,98" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="193,98 199,126 190,120 185,128 181,98" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx={185} cy={80} r="22" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx={185} cy={80} r="17" fill="#fef08a" stroke="#d97706" strokeWidth="1.5" />
      <text x={185} y={86} textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="900">
        #1
      </text>

      {/* Sparkles around the bestseller */}
      <StarFourPoint cx={126} cy={38} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={244} cy={44} r={9} fill="#f59e0b" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={250} cy={112} r={7} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'biography': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={102} cy={166} rx={52} ry={8} />
      <GroundShadow cx={228} cy={166} rx={38} ry={7} />

      {/* Historical life-story book on the left (different person: top-hatted historical figure) */}
      <g>
        <rect x={46} y={28} width={14} height={132} rx="4" fill="#1e293b" {...ST} />
        <rect x={56} y={28} width={84} height={132} rx="6" fill="#334155" {...ST} />
        <rect x={65} y={37} width={66} height={74} rx="5" fill="#fef3c7" stroke="#fbbf24" strokeWidth="2.2" />
        {/* Historical figure in top hat & bearded profile */}
        <path d="M 78 110 C 80 97 88 94 98 94 C 108 94 116 97 118 110 Z" fill="#1e2f47" />
        <circle cx={98} cy={80} r="11" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.7" />
        <path d="M 90 85 Q 98 95 106 85" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.5" />
        {/* Classic top hat */}
        <rect x={87} y={53} width={22} height={16} rx="2" fill="#1e2f47" />
        <line x1={82} y1={69} x2={114} y2={69} stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        {/* Life timeline nodes at bottom of cover */}
        <line x1={70} y1={132} x2={126} y2={132} stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
        {[74, 98, 122].map((tx, idx) => (
          <circle key={idx} cx={tx} cy={132} r="4" fill={idx === 1 ? '#fbbf24' : '#fde68a'} stroke="#1e2f47" strokeWidth="1.5" />
        ))}
        <line x1={76} y1={145} x2={120} y2={145} stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Biographer/researcher on the right studying & documenting that other person */}
      <DirectionArrow x1={194} y1={84} x2={148} y2={84} color="#0d9488" width={2.8} head={8} />
      <g>
        <path d="M 196 158 C 196 130 210 120 228 120 C 246 120 260 130 260 158 Z" fill="#16a34a" {...ST} />
        <circle cx={228} cy={92} r="19" fill="#dfa378" {...ST} />
        <path d="M 209 89 C 210 72 224 68 236 71 C 244 73 248 80 247 89 C 241 82 222 81 209 89 Z" fill="#1e293b" {...ST} />
        {/* Glasses */}
        <circle cx={220} cy={93} r="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
        <circle cx={234} cy={93} r="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
        <line x1={225} y1={93} x2={229} y2={93} stroke="#1e2f47" strokeWidth="1.7" />
        {/* Researcher's notepad + pen */}
        <rect x={182} y={114} width={28} height={36} rx="3" transform="rotate(-10 196 132)" fill="#ffffff" {...ST_THIN} />
        <line x1={188} y1={124} x2={204} y2={121} stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
        <line x1={189} y1={131} x2={205} y2={128} stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
        <line x1={204} y1={118} x2={218} y2={106} stroke="#f59e0b" strokeWidth="3.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'book': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={160} rx={88} ry={11} opacity={0.12} />
      {/* Classic 3D isometric bound hardcover book */}
      <g>
        {/* Back board bottom rim */}
        <path
          d="M 74 120 L 170 156 L 240 110 L 240 116 L 170 163 L 74 126 Z"
          fill="#1d4ed8"
          {...ST}
        />
        {/* Cream page block */}
        <path
          d="M 80 100 L 170 134 L 236 90 L 236 110 L 170 155 L 80 120 Z"
          fill="#fef9ee"
          {...ST}
        />
        {/* Fine page striations */}
        <path d="M 84 107 L 170 140 L 233 97" stroke="#cbd5e1" strokeWidth="1.3" fill="none" />
        <path d="M 84 113 L 170 147 L 233 104" stroke="#cbd5e1" strokeWidth="1.3" fill="none" />
        {/* Crimson ribbon bookmark draping from page block */}
        <path
          d="M 184 146 L 192 172 L 199 166 L 207 173 L 197 140 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Rounded spine on left */}
        <path
          d="M 74 96 C 67 104 67 116 74 126 L 170 162 C 164 152 164 142 170 134 Z"
          fill="#1e40af"
          {...ST}
        />
        {/* Front royal-blue board */}
        <path
          d="M 74 96 L 146 50 L 240 84 L 170 134 Z"
          fill="#285bcc"
          {...ST}
        />
        {/* Gold recessed cover frame & diamond emblem */}
        <path
          d="M 92 94 L 148 59 L 222 86 L 166 122 Z"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <polygon
          points="157,78 173,84 157,95 141,88"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Spine groove highlight */}
        <line x1={82} y1={92} x2={152} y2={48} stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      </g>
    </VocabSvgCanvas>
  ),

  'coloring book': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={138} cy={168} rx={96} ry={8} />
      <OpenBookBase x={36} y={28} w={196} h={132} coverFill="#f59e0b" leftFill="#ffffff" rightFill="#ffffff" />

      {/* Symmetric butterfly across the spread: LEFT uncolored line-art, RIGHT vibrantly colored */}
      {/* Left wing: pure black-and-white uncolored outline */}
      <path
        d="M 134 78 C 110 42 68 46 68 74 C 68 92 92 98 112 96 C 88 104 76 124 92 136 C 108 148 126 132 134 110 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx={94} cy={72} r="9" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx={104} cy={120} r="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Right wing: vibrantly colored in coral, yellow, and sky-blue */}
      <path
        d="M 134 78 C 158 42 200 46 200 74 C 200 92 176 98 156 96 C 180 104 192 124 176 136 C 160 148 142 132 134 110 Z"
        fill="#fb7185"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx={174} cy={72} r="9" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Partially colored lower circle showing active crayon strokes */}
      <circle cx={164} cy={120} r="7" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Butterfly body & antennae */}
      <rect x={130} y={70} width={8} height={48} rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 132 70 Q 124 56 116 58" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 136 70 Q 144 56 152 58" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Wax crayons on the right + active coloring crayon */}
      <g transform="translate(248, 66)">
        <rect x={0} y={14} width={11} height={66} rx="2" fill="#ef4444" {...ST_THIN} />
        <polygon points="0,14 5.5,2 11,14" fill="#ef4444" {...ST_THIN} />
        <rect x={0} y={24} width={11} height={36} fill="#fecaca" stroke="#1e2f47" strokeWidth="1.3" />
      </g>
      <g transform="translate(266, 76)">
        <rect x={0} y={14} width={11} height={62} rx="2" fill="#eab308" {...ST_THIN} />
        <polygon points="0,14 5.5,2 11,14" fill="#eab308" {...ST_THIN} />
        <rect x={0} y={24} width={11} height={34} fill="#fef08a" stroke="#1e2f47" strokeWidth="1.3" />
      </g>
      {/* Active blue-green crayon coloring the right wing */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '188px 112px' }}>
        <g transform="translate(206, 78) rotate(42)">
          <rect x={-5} y={12} width={10} height={52} rx="2" fill="#16a34a" {...ST_THIN} />
          <polygon points="-5,12 0,0 5,12" fill="#16a34a" {...ST_THIN} />
          <rect x={-5} y={20} width={10} height={28} fill="#bbf7d0" stroke="#1e2f47" strokeWidth="1.3" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'comic': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={174} rx={98} ry={7} />
      {/* Bold white multi-panel comic page */}
      <rect x={50} y={18} width={204} height={154} rx="6" fill="#ffffff" {...ST} />

      {/* Panel 1 (top-left): cyan city skyline */}
      <polygon points="58,26 144,26 136,90 58,90" fill="#38bdf8" {...ST} />
      <path d="M 58 90 L 58 64 L 74 64 L 74 50 L 94 50 L 94 68 L 112 68 L 112 44 L 130 44 L 130 90 Z" fill="#1e293b" />
      <rect x={79} y={56} width={4} height={5} fill="#fde047" />
      <rect x={117} y={50} width={4} height={5} fill="#fde047" />

      {/* Panel 2 (top-right): yellow action panel with flying caped hero */}
      <polygon points="150,26 246,26 246,96 142,90" fill="#fde047" {...ST} />
      <g className="vv-box vv-anim-float">
        {/* Flowing red cape */}
        <path d="M 188 58 Q 164 64 158 82 Q 178 78 194 70 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        {/* Hero silhouette soaring */}
        <path d="M 186 58 L 214 42 L 220 48 L 196 68 L 178 76 L 174 70 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx={208} cy={43} r="6.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Panel 3 (bottom-left): purple speed lines */}
      <polygon points="58,96 135,96 128,164 58,164" fill="#a855f7" {...ST} />
      <line x1={64} y1={110} x2={122} y2={126} stroke="#f3e8ff" strokeWidth="2.4" strokeLinecap="round" />
      <line x1={64} y1={128} x2={116} y2={140} stroke="#f3e8ff" strokeWidth="2.4" strokeLinecap="round" />
      <line x1={64} y1={146} x2={120} y2={154} stroke="#f3e8ff" strokeWidth="2.4" strokeLinecap="round" />

      {/* Panel 4 (bottom-right): coral panel + jagged action burst overlapping borders */}
      <polygon points="141,96 246,102 246,164 134,164" fill="#fb923c" {...ST} />
      <g className="vv-box vv-anim-heartbeat">
        <polygon
          points="192,88 202,104 220,96 212,114 232,120 214,132 224,148 204,144 196,160 184,144 164,150 172,132 154,122 174,114 168,96 184,104"
          fill="#fef08a"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <text x={193} y={133} textAnchor="middle" fill="#dc2626" fontSize="20" fontWeight="900">
          !!
        </text>
      </g>
    </VocabSvgCanvas>
  ),

  'cookbook': () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Kitchen counter */}
      <rect x={0} y={150} width={304} height={42} fill="#fed7aa" />
      <line x1={0} y1={150} x2={304} y2={150} stroke="#1e2f47" strokeWidth="2.2" />
      <GroundShadow cx={152} cy={160} rx={114} ry={7} />

      {/* Wooden book stand */}
      <rect x={108} y={144} width={96} height={9} rx="3" fill="#b47b4c" {...ST} />
      <OpenBookBase x={74} y={38} w={164} h={106} coverFill="#ea580c" leftFill="#ffffff" rightFill="#fffbeb" />

      {/* Left page: illustrated simmering pot + carrot */}
      <rect x={92} y={76} width={44} height={30} rx="5" fill="#ef4444" {...ST_THIN} />
      <line x1={86} y1={82} x2={92} y2={82} stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <line x1={136} y1={82} x2={142} y2={82} stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 90 76 Q 114 66 138 76 Z" fill="#dc2626" {...ST_THIN} />
      <circle cx={114} cy={69} r="3" fill="#1e2f47" />
      <path d="M 104 60 Q 101 52 106 47" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 122 61 Q 119 53 124 48" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
      {/* Mini ingredient line below pot */}
      <polygon points="94,122 118,118 118,126" fill="#f97316" stroke="#1e2f47" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M 118 122 L 125 117 M 118 122 L 126 122 M 118 122 L 125 127" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" />

      {/* Right page: recipe checklist & measurements */}
      {[54, 68, 82].map((ry, i) => (
        <g key={i}>
          <rect x={166} y={ry - 4} width={8} height={8} rx="2" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
          <line x1={180} y1={ry} x2={222 - (i % 2) * 8} y2={ry} stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
      <TextLines x={166} y={102} widths={[56, 50, 54, 38]} gap={7.5} color="#94a3b8" sw={2} />

      {/* Puffy white chef's toque hat on left */}
      <g transform="translate(18, 92)">
        <circle cx={16} cy={26} r="12" fill="#ffffff" {...ST} />
        <circle cx={40} cy={26} r="12" fill="#ffffff" {...ST} />
        <circle cx={28} cy={18} r="14" fill="#ffffff" {...ST} />
        <path d="M 15 24 Q 28 12 41 24 L 41 42 L 15 42 Z" fill="#ffffff" />
        <rect x={14} y={38} width={28} height={18} rx="3" fill="#f8fafc" {...ST} />
        <line x1={21} y1={42} x2={21} y2={52} stroke="#cbd5e1" strokeWidth="1.5" />
        <line x1={28} y1={42} x2={28} y2={52} stroke="#cbd5e1" strokeWidth="1.5" />
        <line x1={35} y1={42} x2={35} y2={52} stroke="#cbd5e1" strokeWidth="1.5" />
      </g>

      {/* Steaming bowl & wooden spoon on right */}
      <path d="M 250 96 Q 247 84 253 76" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 266 98 Q 263 86 269 78" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />
      <line x1={268} y1={124} x2={284} y2={88} stroke="#b47b4c" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M 238 124 L 284 124 A 23 24 0 0 1 238 124 Z" fill="#0d9488" {...ST} />
    </VocabSvgCanvas>
  ),

  'course book': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={148} cy={168} rx={104} ry={8} />
      {/* Unit index tabs along the right fore-edge */}
      <rect x={244} y={46} width={18} height={22} rx="4" fill="#3b82f6" {...ST_THIN} />
      <rect x={244} y={74} width={18} height={22} rx="4" fill="#0d9488" {...ST_THIN} />
      <rect x={244} y={102} width={18} height={22} rx="4" fill="#f59e0b" {...ST_THIN} />
      <text x={254} y={61} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">1</text>
      <text x={254} y={89} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">2</text>
      <text x={254} y={117} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">3</text>

      <OpenBookBase x={44} y={32} w={202} h={126} coverFill="#0284c7" leftFill="#ffffff" rightFill="#f8fafc" />

      {/* Left page: Lesson Unit 1 badge + listening headphones + dialogue bubbles */}
      <rect x={56} y={44} width={22} height={18} rx="4" fill="#285bcc" />
      <text x={67} y={57} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">1</text>
      {/* Mini listening audio icon */}
      <path d="M 88 56 V 50 A 7 7 0 0 1 102 50 V 56" stroke="#0284c7" strokeWidth="2.2" fill="none" />
      <rect x={85} y={53} width={4} height={7} rx="2" fill="#0284c7" />
      <rect x={101} y={53} width={4} height={7} rx="2" fill="#0284c7" />
      <line x1={110} y1={53} x2={132} y2={53} stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />

      {/* Partner conversation speech bubbles */}
      <path d="M 58 72 H 114 A 6 6 0 0 1 120 78 V 90 A 6 6 0 0 1 114 96 H 72 L 62 103 L 64 96 H 58 A 6 6 0 0 1 52 90 V 78 A 6 6 0 0 1 58 72 Z" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.7" />
      <line x1={62} y1={82} x2={108} y2={82} stroke="#285bcc" strokeWidth="2" strokeLinecap="round" />
      <line x1={62} y1={88} x2={92} y2={88} stroke="#285bcc" strokeWidth="2" strokeLinecap="round" />

      <path d="M 80 110 H 130 A 6 6 0 0 1 136 116 V 128 A 6 6 0 0 1 130 134 H 124 L 128 141 L 116 134 H 80 A 6 6 0 0 1 74 128 V 116 A 6 6 0 0 1 80 110 Z" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.7" />
      <line x1={84} y1={120} x2={124} y2={120} stroke="#0d9488" strokeWidth="2" strokeLinecap="round" />
      <line x1={84} y1={126} x2={110} y2={126} stroke="#0d9488" strokeWidth="2" strokeLinecap="round" />

      {/* Right page: Interactive workbook exercises & fill-in-the-blank */}
      {[52, 74, 96].map((ey, idx) => (
        <g key={idx}>
          <rect x={158} y={ey - 6} width={14} height={14} rx="3" fill={idx < 2 ? '#dcfce7' : '#ffffff'} stroke={idx < 2 ? '#16a34a' : '#94a3b8'} strokeWidth="1.8" />
          {idx < 2 && (
            <path d={`M 161 ${ey + 1} L 164 ${ey + 4} L 170 ${ey - 3}`} stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          )}
          <line x1={178} y1={ey + 2} x2={202} y2={ey + 2} stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          <line x1={208} y1={ey + 5} x2={232} y2={ey + 5} stroke="#285bcc" strokeWidth="1.8" strokeDasharray="3 3" />
        </g>
      ))}
      {/* Step progression bar at bottom right */}
      <circle cx={168} cy={130} r="6" fill="#16a34a" />
      <line x1={174} y1={130} x2={192} y2={130} stroke="#16a34a" strokeWidth="2.4" />
      <circle cx={198} cy={130} r="6" fill="#285bcc" />
      <line x1={204} y1={130} x2={222} y2={130} stroke="#cbd5e1" strokeWidth="2.4" />
      <circle cx={228} cy={130} r="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'dictionary': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={142} cy={166} rx={96} ry={9} />
      {/* Thick crimson reference tome with thumb-index tabs */}
      <rect x={48} y={24} width={18} height={138} rx="5" fill="#881337" {...ST} />
      <rect x={62} y={24} width={116} height={138} rx="6" fill="#be123c" {...ST} />
      {/* Fore-edge cream block + alphabetical recessed thumb notches */}
      <rect x={178} y={28} width={14} height={130} rx="3" fill="#fef3c7" {...ST} />
      {[38, 60, 82, 104, 126].map((ty, i) => (
        <path key={i} d={`M 178 ${ty} A 6 6 0 0 1 178 ${ty + 12}`} fill="#be123c" stroke="#1e2f47" strokeWidth="1.4" />
      ))}

      {/* Gold A - Z emblem on dictionary cover */}
      <rect x={76} y={38} width={88} height={54} rx="5" fill="#9f1239" stroke="#fbbf24" strokeWidth="2" />
      <text x={98} y={73} textAnchor="middle" fill="#fde047" fontSize="24" fontWeight="900">A</text>
      <line x1={114} y1={65} x2={126} y2={65} stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
      <text x={142} y={73} textAnchor="middle" fill="#fde047" fontSize="24" fontWeight="900">Z</text>
      <line x1={84} y1={112} x2={156} y2={112} stroke="#fda4af" strokeWidth="2.4" strokeLinecap="round" />
      <line x1={94} y1={124} x2={146} y2={124} stroke="#fda4af" strokeWidth="2.4" strokeLinecap="round" />

      {/* Magnifying lens zooming in on a phonetic definition entry */}
      <line x1={242} y1={130} x2={272} y2={160} stroke="#78350f" strokeWidth="9" strokeLinecap="round" />
      <line x1={242} y1={130} x2={272} y2={160} stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />
      <circle cx={216} cy={102} r="38" fill="#ffffff" stroke="#1e2f47" strokeWidth="3.2" />
      <circle cx={216} cy={102} r="33" fill="none" stroke="#dbeafe" strokeWidth="2" />
      {/* Headword bar + phonetic slashes /.../ + numbered definitions */}
      <rect x={192} y={80} width={26} height={5.5} rx="2.5" fill="#be123c" />
      <line x1={223} y1={86} x2={226} y2={78} stroke="#285bcc" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx={230} cy={82} r="1.5" fill="#285bcc" />
      <circle cx={235} cy={82} r="1.5" fill="#285bcc" />
      <line x1={239} y1={86} x2={242} y2={78} stroke="#285bcc" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx={194} cy={97} r="2" fill="#1e2f47" />
      <TextLines x={200} y={97} widths={[38, 34]} gap={7} color="#334155" sw={2.2} />
      <circle cx={194} cy={115} r="2" fill="#1e2f47" />
      <TextLines x={200} y={115} widths={[36, 26]} gap={7} color="#64748b" sw={2} />
    </VocabSvgCanvas>
  ),

  'e-reader': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={174} rx={76} ry={7} />
      {/* Left & right sleeved hands gripping the thin matte e-ink hardware device */}
      <polygon points="12,192 50,148 66,164 42,192" fill="#285bcc" />
      <path d="M 12 191 L 50 148 L 66 164 L 42 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <polygon points="292,192 254,148 238,164 262,192" fill="#285bcc" />
      <path d="M 292 191 L 254 148 L 238 164 L 262 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <path d="M 48 150 C 54 116 72 104 92 106 L 92 144 C 78 146 68 156 62 166 Z" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 256 150 C 250 116 232 104 212 106 L 212 144 C 226 146 236 156 242 166 Z" fill={VV_PALETTE.skin} {...ST} />

      {/* Matte charcoal bezel e-reader body */}
      <rect x={88} y={18} width={128} height={154} rx="13" fill="#334155" {...ST} />
      {/* Asymmetric ergonomic side bezel with physical page-turn buttons */}
      <rect x={205} y={70} width={5} height={22} rx="2" fill="#64748b" stroke="#1e2f47" strokeWidth="1.3" />
      <rect x={205} y={98} width={5} height={22} rx="2" fill="#64748b" stroke="#1e2f47" strokeWidth="1.3" />

      {/* Warm paper-like matte e-ink screen (monochrome, glare-free) */}
      <rect x={99} y={30} width={100} height={124} rx="4" fill="#f1f5ef" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Top status bar: frontlight sun + monochrome battery */}
      <circle cx={109} cy={38} r="2.6" fill="#64748b" />
      <rect x={181} y={35} width={11} height={6} rx="1.5" fill="none" stroke="#64748b" strokeWidth="1.3" />
      <rect x={183} y={36.5} width={6} height={3} fill="#64748b" />
      <line x1={105} y1={45} x2={193} y2={45} stroke="#cbd5e1" strokeWidth="1.2" />

      {/* Crisp monochrome e-ink typography */}
      <rect x={107} y={53} width={48} height={5} rx="2" fill="#1e293b" />
      <TextLines x={107} y={67} widths={[82, 84, 78, 84, 64]} gap={8} color="#334155" sw={2} />
      <TextLines x={107} y={114} widths={[84, 80, 82, 52]} gap={8} color="#334155" sw={2} />

      {/* Thumbs resting comfortably on the side bezels */}
      <ellipse cx={92} cy={120} rx="9" ry="15" transform="rotate(-14 92 120)" fill={VV_PALETTE.skin} {...ST} />
      <ellipse cx={212} cy={120} rx="9" ry="15" transform="rotate(14 212 120)" fill={VV_PALETTE.skin} {...ST} />
    </VocabSvgCanvas>
  ),

  'encyclopedia': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wooden shelf holding matching numbered multi-volume encyclopedia set */}
      <rect x={28} y={108} width={164} height={8} rx="3" fill="#b47b4c" {...ST} />
      {[0, 1, 2, 3, 4].map((v) => {
        const vx = 38 + v * 28
        const active = v === 2
        return (
          <g key={v}>
            <rect
              x={vx}
              y={active ? 26 : 30}
              width={25}
              height={active ? 82 : 78}
              rx="3"
              fill={active ? '#1d4ed8' : '#1e3a8a'}
              {...ST}
            />
            <line x1={vx + 3} y1={42} x2={vx + 22} y2={42} stroke="#fbbf24" strokeWidth="2.2" />
            <line x1={vx + 3} y1={94} x2={vx + 22} y2={94} stroke="#fbbf24" strokeWidth="2.2" />
            <circle cx={vx + 12.5} cy={68} r="7.5" fill="#fbbf24" />
            <text x={vx + 12.5} y={72} textAnchor="middle" fill="#1e293b" fontSize="10" fontWeight="900">
              {v + 1}
            </text>
          </g>
        )
      })}

      {/* Open volume in foreground + universal knowledge icons */}
      <GroundShadow cx={188} cy={173} rx={84} ry={7} />
      <OpenBookBase x={108} y={118} w={160} h={48} coverFill="#1e3a8a" />
      <TextLines x={120} y={130} widths={[56, 52, 46]} gap={8} color="#64748b" sw={1.9} />
      <TextLines x={196} y={130} widths={[56, 50, 42]} gap={8} color="#64748b" sw={1.9} />

      {/* Knowledge emblems: Earth globe + Atom orbit + Classical temple */}
      {/* Globe */}
      <circle cx={216} cy={52} r="20" fill="#38bdf8" {...ST} />
      <path d="M 204 42 Q 214 40 218 48 Q 224 54 216 64 Q 206 62 204 52 Z" fill="#22c55e" />
      <path d="M 224 38 Q 232 44 230 56 Q 225 58 223 48 Z" fill="#22c55e" />

      {/* Atom */}
      <g transform="translate(262, 86)">
        <ellipse cx={0} cy={0} rx="18" ry="7" transform="rotate(32)" fill="none" stroke="#7c3aed" strokeWidth="1.9" />
        <ellipse cx={0} cy={0} rx="18" ry="7" transform="rotate(-32)" fill="none" stroke="#7c3aed" strokeWidth="1.9" />
        <circle cx={0} cy={0} r="3.8" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'gossip magazine': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={170} rx={76} ry={8} />
      {/* Glossy hot-pink tabloid cover */}
      <g transform="rotate(-4 152 96)">
        <rect x={86} y={18} width={132} height={154} rx="6" fill="#ffffff" {...ST} />
        <rect x={86} y={18} width={132} height={32} rx="6" fill="#ec4899" {...ST} />
        <rect x={96} y={27} width={112} height={12} rx="4" fill="#fde047" />

        {/* Celebrity on cover wearing glamorous dark cat-eye sunglasses */}
        <path d="M 108 168 C 110 138 128 128 152 128 C 176 128 194 138 196 168 Z" fill="#9333ea" {...ST} />
        {/* Wavy blonde/gold hair */}
        <path d="M 118 96 C 114 64 134 54 152 54 C 170 54 190 64 186 96 C 190 112 184 126 176 128 L 128 128 C 120 126 114 112 118 96 Z" fill="#fbbf24" {...ST} />
        <circle cx={152} cy={94} r="20" fill={VV_PALETTE.skin} {...ST} />
        {/* Cat-eye sunglasses */}
        <path d="M 130 86 L 150 89 L 147 98 Q 136 100 130 86 Z" fill="#1e2f47" />
        <path d="M 174 86 L 154 89 L 157 98 Q 168 100 174 86 Z" fill="#1e2f47" />
        <line x1={148} y1={90} x2={156} y2={90} stroke="#fbbf24" strokeWidth="2" />
        <path d="M 146 105 Q 152 110 158 105" stroke="#e11d48" strokeWidth="2.6" strokeLinecap="round" />

        {/* Scandal sticker heart with crack */}
        <path
          d="M 196 92 C 184 82 186 68 194 68 C 198 68 200 72 200 74 C 200 72 202 68 206 68 C 214 68 216 82 204 92 L 200 95 Z"
          fill="#f43f5e"
          stroke="#1e2f47"
          strokeWidth="1.6"
        />
        <path d="M 200 73 L 197 81 L 202 85 L 199 94" stroke="#ffffff" strokeWidth="1.5" fill="none" />
      </g>

      {/* Whisper/scandal callout bubble + paparazzi camera flashes */}
      <g className="vv-box vv-anim-heartbeat">
        <path d="M 36 66 H 78 A 8 8 0 0 1 86 74 V 92 A 8 8 0 0 1 78 100 H 68 L 76 110 L 56 100 H 36 A 8 8 0 0 1 28 92 V 74 A 8 8 0 0 1 36 66 Z" fill="#fde047" {...ST} />
        <text x={57} y={90} textAnchor="middle" fill="#be123c" fontSize="17" fontWeight="900">?!</text>
      </g>
      <StarFourPoint cx={244} cy={46} r={12} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={256} cy={126} r={10} fill="#f472b6" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={56} cy={138} r={9} fill="#fde047" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'guidebook': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={154} cy={166} rx={104} ry={8} />
      {/* Accordion-folded travel map unfolding out of the guidebook */}
      <g>
        <polygon points="154,48 194,38 194,144 154,154" fill="#dcfce7" {...ST} />
        <polygon points="194,38 232,48 232,154 194,144" fill="#bbf7d0" {...ST} />
        <polygon points="232,48 268,38 268,144 232,154" fill="#fef9c3" {...ST} />
        {/* River & walking route on map */}
        <path d="M 164 62 Q 198 86 220 74 T 260 98" stroke="#38bdf8" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M 168 128 Q 194 104 214 114 T 250 72" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="4 4" fill="none" strokeLinecap="round" />
        {/* Red map destination pin */}
        <path d="M 250 72 C 242 60 241 49 250 49 C 259 49 258 60 250 72 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx={250} cy={56} r="3" fill="#ffffff" />
      </g>

      {/* Pocket guidebook on the left with tabs, compass rose & star ratings */}
      <rect x={150} y={44} width={12} height={20} rx="3" fill="#f59e0b" {...ST_THIN} />
      <rect x={150} y={70} width={12} height={20} rx="3" fill="#ef4444" {...ST_THIN} />
      <rect x={150} y={96} width={12} height={20} rx="3" fill="#3b82f6" {...ST_THIN} />

      <rect x={44} y={32} width={13} height={128} rx="4" fill="#0f766e" {...ST} />
      <rect x={54} y={32} width={100} height={128} rx="6" fill="#0d9488" {...ST} />
      {/* Compass rose circle on cover */}
      <circle cx={104} cy={82} r="25" fill="#fef3c7" {...ST} />
      <polygon points="104,61 109,77 125,82 109,87 104,103 99,87 83,82 99,77" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx={104} cy={82} r="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.4" />
      {/* 3 recommendation rating stars */}
      <StarFive cx={84} cy={128} r={7} />
      <StarFive cx={104} cy={128} r={7} />
      <StarFive cx={124} cy={128} r={7} />
    </VocabSvgCanvas>
  ),

  'hardcover / hardback': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={164} rx={88} ry={10} />
      {/* 3D book showcasing thick rigid overhanging binder's boards & sewn headband */}
      <g>
        {/* Bottom rigid overhanging board (thick 7px bevel extending past page block) */}
        <path d="M 60 124 L 158 160 L 234 112 L 234 120 L 158 168 L 60 132 Z" fill="#1e3a8a" {...ST} />
        {/* Recessed cream page block (noticeably inset inside the overhanging hard boards) */}
        <path d="M 70 102 L 156 134 L 222 92 L 222 111 L 156 154 L 70 121 Z" fill="#fffbeb" {...ST} />
        <path d="M 74 110 L 156 142 L 219 101" stroke="#cbd5e1" strokeWidth="1.4" fill="none" />
        {/* Striped cloth sewn headband at spine edge */}
        <rect x={65} y={102} width={8} height={20} rx="2" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.5" />
        {/* Rounded cloth spine */}
        <path d="M 60 96 C 52 106 52 120 60 132 L 70 124 L 70 100 Z" fill="#1e40af" {...ST} />
        {/* Thick rigid top overhanging board (double-layered edge showing board thickness!) */}
        <path d="M 60 90 L 138 42 L 234 76 L 158 126 Z" fill="#285bcc" {...ST} />
        <path d="M 60 90 L 158 126 L 234 76 L 234 83 L 158 133 L 60 97 Z" fill="#1d4ed8" {...ST} />
        <path d="M 82 88 L 140 52 L 212 78 L 154 114 Z" fill="none" stroke="#93c5fd" strokeWidth="1.6" />
      </g>

      {/* Focal callout highlighting the thick rigid hard board overhang + shield rigidity badge */}
      <circle cx={234} cy={79} r="13" fill="#fef08a" opacity="0.65" />
      <DirectionArrow x1={266} y1={48} x2={239} y2={74} color="#ef4444" width={3.2} head={8} />
      {/* Solid shield badge = rigid / hard protective cover */}
      <path
        d="M 254 112 L 274 118 V 134 C 274 146 264 154 254 158 C 244 154 234 146 234 134 V 118 Z"
        fill="#dbeafe"
        stroke="#285bcc"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 246 134 L 252 140 L 263 127" stroke="#285bcc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'newspaper': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={169} rx={98} ry={8} />
      {/* Folded back section peeking on right/bottom */}
      <rect x={76} y={32} width={174} height={132} rx="5" transform="rotate(3 163 98)" fill="#cbd5e1" {...ST} />
      {/* Main broadsheet newsprint front page */}
      <rect x={56} y={24} width={182} height={138} rx="4" fill="#f1f5f9" {...ST} />
      {/* Rolled left fold edge */}
      <path d="M 56 24 C 48 24 48 162 56 162" fill="#e2e8f0" {...ST} />

      {/* Classic double-ruled masthead */}
      <rect x={68} y={33} width={158} height={11} rx="2" fill="#1e2f47" />
      <line x1={68} y1={49} x2={226} y2={49} stroke="#1e2f47" strokeWidth="1.6" />
      <line x1={68} y1={53} x2={226} y2={53} stroke="#64748b" strokeWidth="1.2" />

      {/* Lead story bar + greyscale halftone-style photo */}
      <rect x={68} y={60} width={102} height={7} rx="2" fill="#334155" />
      <rect x={68} y={73} width={102} height={48} rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1.6" />
      {/* Greyscale city buildings inside news photo */}
      <path d="M 69 120 L 69 96 L 86 96 L 86 84 L 108 84 L 108 99 L 128 99 L 128 80 L 148 80 L 148 102 L 169 102 L 169 120 Z" fill="#64748b" />

      {/* Three newsprint columns with thin vertical rules */}
      <line x1={176} y1={60} x2={176} y2={152} stroke="#cbd5e1" strokeWidth="1.4" />
      <TextLines x={182} y={64} widths={[42, 40, 44, 38, 42, 40, 44, 36, 42, 30]} gap={8.8} color="#475569" sw={2} />
      <TextLines x={68} y={130} widths={[46, 44, 40]} gap={8} color="#475569" sw={2} />
      <line x1={120} y1={127} x2={120} y2={152} stroke="#cbd5e1" strokeWidth="1.4" />
      <TextLines x={126} y={130} widths={[44, 42, 36]} gap={8} color="#475569" sw={2} />
    </VocabSvgCanvas>
  ),

  'novel': (uid) => (
    <VocabSvgCanvas bg="#f5f3ff">
      <defs>
        <radialGradient id={`${uid}-mist`} cx="50%" cy="65%" r="55%">
          <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={152} cy={76} rx="98" ry="56" fill={`url(#${uid}-mist)`} />

      {/* Literary silhouette vignette rising above prose pages: lone traveler, oak tree, distant manor */}
      <CrescentMoon cx={214} cy={40} r={13} />
      <StarFourPoint cx={96} cy={36} r={5} fill="#fbbf24" className="vv-anim-twinkle" />
      {/* Distant gabled manor house */}
      <path d="M 164 88 L 164 62 L 176 50 L 188 62 L 188 88 Z" fill="#4c1d95" />
      <rect x={173} y={68} width={6} height={8} rx="1" fill="#fde047" />
      {/* Silhouetted tree & winding road */}
      <line x1={110} y1={72} x2={110} y2={92} stroke="#4c1d95" strokeWidth="4" strokeLinecap="round" />
      <circle cx={110} cy={66} r="13" fill="#5b21b6" />
      <path d="M 152 114 Q 134 98 156 90 T 176 84" stroke="#7c3aed" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Thick open literary novel with dense continuous prose lines */}
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      <OpenBookBase x={52} y={102} w={200} h={60} coverFill="#5b21b6" leftFill="#fffbeb" rightFill="#fffbeb" />
      <TextLines x={64} y={114} widths={[74, 78, 76, 78, 56]} gap={7.5} color="#64748b" sw={1.9} />
      <TextLines x={162} y={114} widths={[76, 78, 74, 78, 62]} gap={7.5} color="#64748b" sw={1.9} />
      {/* Draping silk ribbon bookmark */}
      <path d="M 152 160 Q 156 174 144 178 L 152 175 L 158 180 Q 164 172 155 160 Z" fill="#e11d48" stroke="#1e2f47" strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'paperback': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={166} rx={84} ry={8} />
      {/* Direct contrast with hardcover: thin flush-cut softcover flexing effortlessly in a dramatic S-bend! */}
      <g>
        {/* Curved flexible cream page block bending smoothly */}
        <path
          d="M 74 118 C 108 72 152 146 226 88 L 232 108 C 158 166 114 92 80 138 Z"
          fill="#fef9c3"
          {...ST}
        />
        <path d="M 78 125 C 111 80 155 153 229 96" stroke="#cbd5e1" strokeWidth="1.4" fill="none" />
        {/* Thin flush paper cover curving sharply without any rigid overhang */}
        <path
          d="M 68 88 C 102 42 146 116 220 58 L 226 88 C 152 146 108 72 74 118 Z"
          fill="#0d9488"
          {...ST}
        />
        {/* Softcover stripe design curving with the bent cover */}
        <path d="M 84 82 C 112 52 150 112 208 68" stroke="#5eead4" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 88 94 C 116 64 154 124 212 80" stroke="#fde047" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* Sleeved hand easily bending the flexible paperback */}
        <polygon points="0,164 44,126 60,142 12,192 0,192" fill="#285bcc" />
        <path d="M 1 164 L 44 126 L 60 142 L 12 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
        <path d="M 42 130 C 48 106 60 96 76 100 C 84 102 84 116 74 122 L 58 144 Z" fill={VV_PALETTE.skin} {...ST} />
      </g>

      {/* Curved flex-motion indicator arrows above & below showing bendability */}
      <g className="vv-box vv-anim-wave">
        <path d="M 122 44 Q 152 28 182 44" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="4 3" fill="none" strokeLinecap="round" />
        <DirectionArrow x1={174} y1={39} x2={185} y2={46} color="#285bcc" width={2.8} head={7} />
        <DirectionArrow x1={130} y1={39} x2={119} y2={46} color="#285bcc" width={2.8} head={7} />
      </g>
    </VocabSvgCanvas>
  ),

  'puzzles': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={148} cy={168} rx={106} ry={8} />
      <OpenBookBase x={42} y={28} w={212} h={132} coverFill="#7c3aed" leftFill="#ffffff" rightFill="#ffffff" />

      {/* Left page: Classic 5x5 black-and-white crossword grid */}
      <g transform="translate(58, 42)">
        {Array.from({ length: 25 }, (_, idx) => {
          const r = Math.floor(idx / 5)
          const c = idx % 5
          const blocked = [3, 6, 12, 18, 21].includes(idx)
          return (
            <rect
              key={idx}
              x={c * 14}
              y={r * 14}
              width={14}
              height={14}
              fill={blocked ? '#1e2f47' : '#ffffff'}
              stroke="#1e2f47"
              strokeWidth="1.5"
            />
          )
        })}
        <TextLines x={2} y={84} widths={[64, 56, 60]} gap={7.5} color="#94a3b8" sw={2} />
      </g>

      {/* Right page: 3x3 Sudoku number grid + interlocking jigsaw piece */}
      <g transform="translate(162, 42)">
        {Array.from({ length: 9 }, (_, idx) => {
          const r = Math.floor(idx / 3)
          const c = idx % 3
          const active = idx === 4
          const nums = { 0: '1', 2: '9', 4: '?', 7: '5' }
          return (
            <g key={idx}>
              <rect
                x={c * 19}
                y={r * 19}
                width={19}
                height={19}
                fill={active ? '#fef08a' : '#f8fafc'}
                stroke="#1e2f47"
                strokeWidth="1.6"
              />
              {nums[idx] && (
                <text
                  x={c * 19 + 9.5}
                  y={r * 19 + 14}
                  textAnchor="middle"
                  fill={active ? '#dc2626' : '#1e2f47'}
                  fontSize="11"
                  fontWeight="800"
                >
                  {nums[idx]}
                </text>
              )}
            </g>
          )
        })}
      </g>

      {/* Interlocking jigsaw piece at bottom-right + hovering pencil */}
      <path
        d="M 168 116 H 180 A 4 4 0 1 1 188 116 H 200 V 128 A 4 4 0 1 1 200 136 V 146 H 168 Z"
        fill="#38bdf8"
        stroke="#1e2f47"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '204px 86px' }}>
        <g transform="translate(226, 52) rotate(36)">
          <rect x={-4} y={10} width={8} height={46} rx="1.5" fill="#fbbf24" {...ST_THIN} />
          <rect x={-4} y={50} width={8} height={7} rx="1.5" fill="#fb7185" {...ST_THIN} />
          <polygon points="-4,10 0,0 4,10" fill="#fde68a" {...ST_THIN} />
          <circle cx={0} cy={2} r="1.5" fill="#1e2f47" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'textbook': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={148} cy={168} rx={108} ry={8} />
      <OpenBookBase x={40} y={32} w={204} h={126} coverFill="#15803d" leftFill="#ffffff" rightFill="#ffffff" />

      {/* Left page: Academic geometry & coordinate graph */}
      <polygon points="58,92 58,52 106,92" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x={58} y={83} width={9} height={9} fill="none" stroke="#ef4444" strokeWidth="1.6" />
      <TextLines x={56} y={108} widths={[72, 66, 70, 50]} gap={8} color="#64748b" sw={2} />

      {/* Right page: Molecular & cell biology diagrams */}
      <ellipse cx={188} cy={66} rx="28" ry="18" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <circle cx={182} cy={66} r="7" fill="#4ade80" stroke="#15803d" strokeWidth="1.7" />
      {/* Molecular bonds below */}
      <line x1={168} y1={112} x2={190} y2={100} stroke="#1e2f47" strokeWidth="2.2" />
      <line x1={190} y1={100} x2={214} y2={114} stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx={168} cy={112} r="6" fill="#3b82f6" {...ST_THIN} />
      <circle cx={190} cy={100} r="7" fill="#ef4444" {...ST_THIN} />
      <circle cx={214} cy={114} r="6" fill="#fbbf24" {...ST_THIN} />
      <TextLines x={160} y={132} widths={[68, 54]} gap={7.5} color="#64748b" sw={2} />

      {/* Classic red school apple & yellow protractor beside the textbook */}
      <g transform="translate(262, 128)">
        <path d="M 0 -14 C -14 -16 -18 4 -8 16 C -3 20 3 20 8 16 C 18 4 14 -16 0 -14 Z" fill="#ef4444" {...ST} />
        <path d="M 0 -14 Q 2 -22 6 -24" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 2 -18 Q 12 -24 14 -16 Q 6 -12 2 -18 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'TV guide': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={136} cy={168} rx={98} ry={8} />
      <OpenBookBase x={34} y={32} w={196} h={126} coverFill="#285bcc" leftFill="#ffffff" rightFill="#ffffff" />

      {/* Mini TV screen + rabbit-ear antenna badge on top-left */}
      <line x1={54} y1={48} x2={48} y2={40} stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <line x1={60} y1={48} x2={66} y2={40} stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <rect x={46} y={48} width={22} height={16} rx="3" fill="#38bdf8" {...ST_THIN} />
      <rect x={74} y={51} width={46} height={9} rx="3" fill="#285bcc" />

      {/* Broadcast time-slot grid across left & right pages */}
      {/* Left page channel schedule */}
      {[78, 102, 126].map((ry, i) => (
        <g key={i}>
          <circle cx={54} cy={ry} r="6.5" fill={['#ef4444', '#0d9488', '#f59e0b'][i]} />
          <rect x={65} y={ry - 6} width={28} height={12} rx="3" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1.4" />
          <rect x={97} y={ry - 6} width={26} height={12} rx="3" fill="#fef3c7" stroke="#fbbf24" strokeWidth="1.4" />
        </g>
      ))}

      {/* Right page time headers (7:00, 8:00, 9:00) + program blocks */}
      <text x={152} y={56} textAnchor="middle" fill="#1e2f47" fontSize="8.5" fontWeight="800">7:00</text>
      <text x={180} y={56} textAnchor="middle" fill="#1e2f47" fontSize="8.5" fontWeight="800">8:00</text>
      <text x={208} y={56} textAnchor="middle" fill="#1e2f47" fontSize="8.5" fontWeight="800">9:00</text>
      <line x1={140} y1={62} x2={220} y2={62} stroke="#cbd5e1" strokeWidth="1.5" />

      <rect x={140} y={72} width={50} height={13} rx="3" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="1.4" />
      <rect x={194} y={72} width={26} height={13} rx="3" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.4" />
      <rect x={140} y={96} width={26} height={13} rx="3" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.4" />
      <rect x={170} y={96} width={50} height={13} rx="3" fill="#fecdd3" stroke="#f43f5e" strokeWidth="1.4" />
      <rect x={140} y={120} width={78} height={13} rx="3" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="1.4" />

      {/* TV remote control on the right sending IR signal arcs */}
      <g transform="translate(258, 114) rotate(-14)">
        <rect x={-14} y={-34} width={28} height={68} rx="7" fill="#334155" {...ST} />
        <circle cx={0} cy={-21} r="4.5" fill="#ef4444" />
        <circle cx={0} cy={-4} r="7" fill="#64748b" stroke="#1e2f47" strokeWidth="1.5" />
        {[12, 22].map((by) => (
          <g key={by}>
            <rect x={-8} y={by} width={6} height={4} rx="1" fill="#cbd5e1" />
            <rect x={2} y={by} width={6} height={4} rx="1" fill="#cbd5e1" />
          </g>
        ))}
      </g>
      <g className="vv-box vv-anim-rays">
        <path d="M 244 74 A 12 12 0 0 0 234 86" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M 248 66 A 20 20 0 0 0 228 86" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'audiobook': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Expanding acoustic pulse ring */}
      <circle cx={152} cy={102} r="58" fill="none" stroke="#93c5fd" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />

      {/* Over-ear headphones headband arching around the book */}
      <path
        d="M 88 98 V 74 A 64 56 0 0 1 216 74 V 98"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M 112 36 A 46 36 0 0 1 192 36"
        fill="none"
        stroke="#3b82f6"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Upright story book in the center with a Play button emblem */}
      <rect x={112} y={54} width={12} height={98} rx="4" fill="#1e40af" {...ST} />
      <rect x={120} y={54} width={68} height={98} rx="6" fill="#285bcc" {...ST} />
      <circle cx={154} cy={103} r="20" fill="#ffffff" {...ST} />
      <polygon points="148,93 166,103 148,113" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Cushioned earcups hugging both sides of the book */}
      <rect x={78} y={84} width={20} height={42} rx="9" fill="#3b82f6" {...ST} />
      <rect x={94} y={88} width={8} height={34} rx="4" fill="#1e293b" {...ST_THIN} />
      <rect x={206} y={84} width={20} height={42} rx="9" fill="#3b82f6" {...ST} />
      <rect x={202} y={88} width={8} height={34} rx="4" fill="#1e293b" {...ST_THIN} />

      {/* Animated soundwave equalizer bars on left and right */}
      {[
        { x: 36, h: 24 },
        { x: 48, h: 42 },
        { x: 60, h: 30 },
        { x: 240, h: 30 },
        { x: 252, h: 42 },
        { x: 264, h: 24 },
      ].map((b, idx) => (
        <rect
          key={idx}
          x={b.x}
          y={105 - b.h / 2}
          width={6}
          height={b.h}
          rx="3"
          fill={idx % 2 === 0 ? '#0d9488' : '#285bcc'}
          className="vv-box vv-anim-grow"
        />
      ))}
    </VocabSvgCanvas>
  ),

  'e-book': (uid) => (
    <VocabSvgCanvas bg="#ecfeff">
      <defs>
        <linearGradient id={`${uid}-holo`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />

      {/* Modern tablet screen lying at slight perspective */}
      <rect x={58} y={96} width={188} height={66} rx="12" fill="#1e293b" {...ST} />
      <rect x={68} y={104} width={168} height={50} rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.6" />
      {/* Digital progress bar slider on screen */}
      <line x1={88} y1={142} x2={216} y2={142} stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <line x1={88} y1={142} x2={172} y2={142} stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
      <circle cx={172} cy={142} r="4.5" fill="#fde047" />

      {/* Holographic projection cone from screen */}
      <polygon points="84,132 108,52 196,52 220,132" fill={`url(#${uid}-holo)`} />

      {/* Floating luminous digital book file + cloud download badge */}
      <g className="vv-box vv-anim-float">
        <OpenBookBase
          x={96}
          y={44}
          w={112}
          h={68}
          coverFill="#0284c7"
          leftFill="#e0f2fe"
          rightFill="#f0f9ff"
          pageEdge="#7dd3fc"
          strokeColor="#0369a1"
        />
        <TextLines x={106} y={58} widths={[38, 34, 36, 26]} gap={8} color="#0284c7" sw={2} />
        <TextLines x={160} y={58} widths={[38, 36, 32, 24]} gap={8} color="#0284c7" sw={2} />
      </g>

      {/* Cloud download emblem at top-right */}
      <g transform="translate(232, 34)">
        <path
          d="M -18 14 A 10 10 0 0 1 -12 -4 A 13 13 0 0 1 12 -4 A 9 9 0 0 1 18 14 Z"
          fill="#ffffff"
          stroke="#0284c7"
          strokeWidth="2.2"
        />
        <DirectionArrow x1={0} y1={-1} x2={0} y2={11} color="#0284c7" width={2.6} head={6} className="vv-anim-slide-down" />
      </g>
      {/* Digital pixel cubes */}
      <rect x={68} y={58} width={7} height={7} rx="1.5" fill="#38bdf8" className="vv-box vv-anim-twinkle" />
      <rect x={228} y={76} width={6} height={6} rx="1.5" fill="#0d9488" className="vv-box vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Genres and types of writing (11 terms)
     ======================================================================== */

  'crime fiction': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Yellow hazard tape across top-right corner */}
      <polygon points="196,0 242,0 304,54 304,82" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
      <line x1={214} y1={0} x2={206} y2={16} stroke="#0f172a" strokeWidth="4" />
      <line x1={242} y1={12} x2={232} y2={32} stroke="#0f172a" strokeWidth="4" />
      <line x1={268} y1={34} x2={258} y2={54} stroke="#0f172a" strokeWidth="4" />
      <line x1={292} y1={56} x2={282} y2={76} stroke="#0f172a" strokeWidth="4" />

      {/* Open noir mystery book */}
      <OpenBookBase x={58} y={96} w={184} h={66} coverFill="#991b1b" leftFill="#f8fafc" rightFill="#f1f5f9" />
      {/* Clue question mark & red yarn pin */}
      <circle cx={204} cy={120} r="4.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.5" />
      <line x1={156} y1={134} x2={204} y2={120} stroke="#ef4444" strokeWidth="1.8" strokeDasharray="3 3" />
      <text x={104} y={138} textAnchor="middle" fill="#991b1b" fontSize="24" fontWeight="900">?</text>

      {/* Detective's fedora hat on the left */}
      <g transform="translate(74, 72) rotate(-8)">
        <ellipse cx={0} cy={12} rx="32" ry="8" fill="#334155" {...ST} />
        <path d="M -20 10 C -18 -14 -6 -16 0 -12 C 6 -16 18 -14 20 10 Z" fill="#475569" {...ST} />
        <path d="M -20 5 Q 0 10 20 5 L 20 10 Q 0 15 -20 10 Z" fill="#dc2626" />
      </g>

      {/* Trail of mysterious footprints + floating magnifying glass */}
      <ellipse cx={138} cy={78} rx="5" ry="9" transform="rotate(28 138 78)" fill="#f59e0b" opacity="0.85" />
      <ellipse cx={164} cy={62} rx="5" ry="9" transform="rotate(24 164 62)" fill="#fbbf24" />
      <ellipse cx={190} cy={48} rx="5" ry="9" transform="rotate(28 190 48)" fill="#fde047" />

      <g className="vv-box vv-anim-float">
        <line x1={184} y1={78} x2={212} y2={104} stroke="#b47b4c" strokeWidth="7" strokeLinecap="round" />
        <circle cx={166} cy={62} r="23" fill="rgba(254, 240, 138, 0.22)" stroke="#fbbf24" strokeWidth="3.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'fantasy': (uid) => (
    <VocabSvgCanvas bg="#2e1065">
      <defs>
        <radialGradient id={`${uid}-magic`} cx="50%" cy="62%" r="54%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.68" />
          <stop offset="55%" stopColor="#a855f7" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#2e1065" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={152} cy={104} r="88" fill={`url(#${uid}-magic)`} />

      {/* Turreted fairy-tale castle rising from the spellbook */}
      <g>
        <rect x={128} y={76} width={48} height={50} fill="#e2e8f0" {...ST} />
        <rect x={118} y={66} width={16} height={60} fill="#cbd5e1" {...ST} />
        <rect x={170} y={66} width={16} height={60} fill="#cbd5e1" {...ST} />
        <rect x={143} y={50} width={18} height={76} fill="#f8fafc" {...ST} />
        <polygon points="115,66 126,44 137,66" fill="#7c3aed" {...ST} />
        <polygon points="167,66 178,44 189,66" fill="#7c3aed" {...ST} />
        <polygon points="140,50 152,24 164,50" fill="#ec4899" {...ST} />
        <path d="M 145 126 V 106 A 7 7 0 0 1 159 106 V 126 Z" fill="#78350f" {...ST_THIN} />
      </g>

      {/* Winged dragon silhouette soaring above */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 68 58 Q 84 36 102 48 Q 92 54 88 62 L 106 58 L 96 68 Q 78 72 64 80 Q 74 68 68 58 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>

      {/* Ornate gold-trimmed open spellbook */}
      <OpenBookBase x={64} y={120} w={176} h={50} coverFill="#7e22ce" leftFill="#fef3c7" rightFill="#fef3c7" />
      <StarFourPoint cx={82} cy={92} r={8} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={52} r={9} fill="#fde047" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={218} cy={96} r={7} fill="#f472b6" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'fiction': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={173} rx={86} ry={7} />
      {/* Fluffy imagination dream-cloud billowing upward from open book */}
      <path
        d="M 140 124 L 130 108 C 82 108 62 84 78 60 C 74 34 108 18 136 30 C 154 14 192 18 204 40 C 234 42 244 76 220 96 C 212 106 190 110 174 108 L 164 124 Z"
        fill="#ffffff"
        stroke="#7c3aed"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Imaginary flying airship-boat gliding through clouds & moon */}
      <CrescentMoon cx={106} cy={58} r={14} />
      <g className="vv-box vv-anim-float">
        {/* Whimsical hot-air balloon / sky-ship */}
        <ellipse cx={170} cy={56} rx="24" ry="15" fill="#fb7185" {...ST_THIN} />
        <line x1={156} y1={69} x2={160} y2={80} stroke="#1e2f47" strokeWidth="1.5" />
        <line x1={184} y1={69} x2={180} y2={80} stroke="#1e2f47" strokeWidth="1.5" />
        <path d="M 152 80 L 188 80 L 182 90 L 158 90 Z" fill="#b47b4c" {...ST_THIN} />
        {/* Little wing on sky-ship */}
        <path d="M 184 82 Q 198 76 196 86 Q 190 88 184 86 Z" fill="#fde047" stroke="#1e2f47" strokeWidth="1.4" />
      </g>
      <StarFourPoint cx={136} cy={42} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={208} cy={66} r={6.5} fill="#38bdf8" className="vv-anim-twinkle-2" />

      {/* Open coral story book at bottom */}
      <OpenBookBase x={74} y={120} w={156} h={48} coverFill="#ec4899" />
      <TextLines x={86} y={132} widths={[54, 48, 42]} gap={8} color="#94a3b8" sw={1.9} />
      <TextLines x={162} y={132} widths={[54, 50, 38]} gap={8} color="#94a3b8" sw={1.9} />
    </VocabSvgCanvas>
  ),

  'humor': () => (
    <VocabSvgCanvas bg="#fef9c3">
      <GroundShadow cx={152} cy={171} rx={90} ry={7} />
      {/* Open sunny comedy book */}
      <OpenBookBase x={70} y={114} w={164} h={50} coverFill="#f97316" />
      <TextLines x={82} y={126} widths={[58, 52, 46]} gap={8} color="#94a3b8" sw={2} />
      <TextLines x={162} y={126} widths={[58, 50, 44]} gap={8} color="#94a3b8" sw={2} />

      {/* Bouncing joyful laughing face emblem */}
      <g className="vv-box vv-anim-bounce">
        <circle cx={152} cy={68} r="36" fill="#fbbf24" {...ST} />
        {/* Crinkled happy laughing eyes */}
        <path d="M 131 58 Q 138 50 145 58" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M 159 58 Q 166 50 173 58" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        {/* Big open belly-laugh grin */}
        <path d="M 130 70 H 174 A 22 22 0 0 1 130 70 Z" fill="#991b1b" {...ST} />
        <path d="M 134 70 H 170 L 168 75 H 136 Z" fill="#ffffff" />
        <path d="M 142 86 Q 152 79 162 86 A 16 14 0 0 1 142 86 Z" fill="#fb7185" />
        {/* Laughing joy tears */}
        <path d="M 122 64 C 112 68 112 78 120 76 C 124 75 125 69 122 64 Z" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.6" />
        <path d="M 182 64 C 192 68 192 78 184 76 C 180 75 179 69 182 64 Z" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.6" />
      </g>

      {/* Playful jester curls / laughter exclamation bursts on both sides */}
      <text x={78} y={66} textAnchor="middle" fill="#ea580c" fontSize="24" fontWeight="900">!</text>
      <text x={226} y={66} textAnchor="middle" fill="#ea580c" fontSize="24" fontWeight="900">!</text>
      <StarFourPoint cx={96} cy={38} r={7} fill="#f97316" className="vv-anim-twinkle" />
      <StarFourPoint cx={208} cy={38} r={7} fill="#f97316" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'nature writing': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Mountain peaks & evergreen trees framing the field notebook */}
      <polygon points="36,118 88,46 142,118" fill="#6ee7b7" {...ST} />
      <polygon points="74,66 88,46 102,66 94,62 88,68 82,62" fill="#ffffff" />
      <polygon points="104,118 156,56 208,118" fill="#34d399" {...ST} />

      {/* Evergreen pine on left */}
      <rect x={49} y={106} width={6} height={18} fill="#78350f" />
      <polygon points="52,70 36,106 68,106" fill="#15803d" {...ST_THIN} />
      <polygon points="52,60 40,88 64,88" fill="#16a34a" {...ST_THIN} />

      {/* Perched bluebird on leafy branch at right */}
      <path d="M 284 76 Q 246 80 216 68" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <ellipse cx={224} cy={62} rx="8" ry="4" transform="rotate(-24 224 62)" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
      <g transform="translate(248, 60)">
        <ellipse cx={0} cy={6} rx="12" ry="8" fill="#38bdf8" {...ST_THIN} />
        <circle cx={-8} cy={-1} r="6.5" fill="#38bdf8" {...ST_THIN} />
        <polygon points="-14,-2 -20,0 -14,2" fill="#f59e0b" />
        <circle cx={-9} cy={-2} r="1.4" fill="#1e2f47" />
        <path d="M 10 4 L 20 0 L 16 8 Z" fill="#0284c7" {...ST_THIN} />
      </g>

      {/* Open linen-bound nature prose journal with botanical leaf sketch */}
      <GroundShadow cx={152} cy={171} rx={96} ry={8} />
      <OpenBookBase x={64} y={102} w={176} h={62} coverFill="#3f6212" leftFill="#fefce8" rightFill="#fefce8" />
      {/* Botanical leaf sketch on left page */}
      <path
        d="M 92 148 Q 96 118 124 116 Q 122 144 92 148 Z"
        fill="#bbf7d0"
        stroke="#15803d"
        strokeWidth="1.8"
      />
      <line x1={88} y1={152} x2={120} y2={120} stroke="#15803d" strokeWidth="1.6" strokeLinecap="round" />
      <TextLines x={160} y={116} widths={[64, 60, 62, 46]} gap={8.5} color="#475569" sw={2} />

      {/* Gently drifting green leaf */}
      <g className="vv-box vv-anim-float">
        <path d="M 184 36 Q 198 30 202 44 Q 188 50 184 36 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'nonfiction / non-fiction': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={106} cy={168} rx={64} ry={8} />
      <GroundShadow cx={226} cy={168} rx={36} ry={7} />

      {/* Verifiable data chart card in upper background */}
      <rect x={116} y={22} width={86} height={58} rx="6" fill="#ffffff" {...ST} />
      <rect x={128} y={52} width={10} height={18} rx="2" fill="#60a5fa" />
      <rect x={144} y={42} width={10} height={28} rx="2" fill="#285bcc" />
      <rect x={160} y={32} width={10} height={38} rx="2" fill="#0d9488" />
      {/* Mini pie chart */}
      <circle cx={186} cy={46} r="10" fill="#fde047" stroke="#1e2f47" strokeWidth="1.5" />
      <path d="M 186 46 L 186 36 A 10 10 0 0 1 196 46 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.4" />

      {/* Crisp factual documentary book on left */}
      <OpenBookBase x={38} y={88} w={136} h={72} coverFill="#1e3a8a" leftFill="#ffffff" rightFill="#ffffff" />
      <rect x={50} y={100} width={44} height={26} rx="3" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.5" />
      <polygon points="52,125 65,109 76,120 83,113 93,125" fill="#285bcc" />
      <TextLines x={50} y={134} widths={[44, 38]} gap={7.5} color="#475569" sw={2} />
      <TextLines x={114} y={102} widths={[48, 44, 46, 42, 34]} gap={8} color="#475569" sw={2} />

      {/* Verified green checkmark badge */}
      <circle cx={52} cy={54} r="18" fill="#16a34a" {...ST} />
      <path d="M 44 54 L 50 60 L 61 48" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Tilted terrestrial Earth globe on brass stand at right */}
      <g>
        <path d="M 226 68 A 38 38 0 0 1 226 144" fill="none" stroke="#d97706" strokeWidth="3.6" strokeLinecap="round" />
        <line x1={226} y1={144} x2={226} y2={160} stroke="#b45309" strokeWidth="4" />
        <line x1={206} y1={160} x2={246} y2={160} stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
        <circle cx={226} cy={106} r="30" fill="#38bdf8" {...ST} />
        <path d="M 206 94 Q 220 86 226 98 Q 232 108 220 124 Q 208 120 206 94 Z" fill="#22c55e" />
        <path d="M 236 86 Q 248 94 246 112 Q 238 114 236 98 Z" fill="#22c55e" />
      </g>
    </VocabSvgCanvas>
  ),

  'romance': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={172} rx={94} ry={7} />
      {/* Warm golden-pink arch behind two loving silhouettes */}
      <path d="M 102 122 V 76 A 50 48 0 0 1 202 76 V 122 Z" fill="#fce7f3" stroke="#f472b6" strokeWidth="2.2" />
      {/* Two silhouettes facing close */}
      <circle cx={136} cy={80} r="10" fill="#be185d" />
      <path d="M 122 118 C 122 98 130 92 140 94 L 148 118 Z" fill="#be185d" />
      <circle cx={168} cy={82} r="9.5" fill="#9d174d" />
      <path d="M 182 118 C 182 98 174 94 164 96 L 156 118 Z" fill="#9d174d" />

      {/* Pulsing central heart + floating side hearts */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 152 62 C 134 48 136 30 146 30 C 150 30 152 35 152 38 C 152 35 154 30 158 30 C 168 30 170 48 152 62 Z"
          fill="#e11d48"
          stroke="#1e2f47"
          strokeWidth="2"
        />
      </g>
      <g className="vv-box vv-anim-float">
        <path d="M 80 76 C 70 68 71 58 77 58 C 79 58 80 61 80 62 C 80 61 81 58 83 58 C 89 58 90 68 80 76 Z" fill="#fb7185" stroke="#be123c" strokeWidth="1.5" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <path d="M 224 72 C 214 64 215 54 221 54 C 223 54 224 57 224 58 C 224 57 225 54 227 54 C 233 54 234 64 224 72 Z" fill="#fb7185" stroke="#be123c" strokeWidth="1.5" />
      </g>

      {/* Open crimson-rose book with blooming roses at corners */}
      <OpenBookBase x={68} y={114} w={168} h={52} coverFill="#be123c" leftFill="#fff1f2" rightFill="#fff1f2" />
      <TextLines x={80} y={128} widths={[56, 50, 44]} gap={8} color="#fda4af" sw={2} />
      <TextLines x={164} y={128} widths={[56, 52, 42]} gap={8} color="#fda4af" sw={2} />
      {/* Rose blossom on left */}
      <ellipse cx={58} cy={154} rx="9" ry="5" transform="rotate(-24 58 154)" fill="#22c55e" stroke="#14532d" strokeWidth="1.5" />
      <circle cx={68} cy={148} r="10" fill="#e11d48" {...ST_THIN} />
      <path d="M 64 146 Q 68 142 72 148 Q 68 153 64 148" stroke="#fecdd3" strokeWidth="1.6" fill="none" />
    </VocabSvgCanvas>
  ),

  'science fiction': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Twinkling deep-space stars */}
      <StarFourPoint cx={52} cy={38} r={6} fill="#e0f2fe" className="vv-anim-twinkle" />
      <StarFourPoint cx={108} cy={26} r={5} fill="#38bdf8" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={258} cy={96} r={6.5} fill="#fde047" className="vv-anim-twinkle-3" />

      {/* Ringed alien exoplanet */}
      <g transform="translate(222, 54) rotate(-18)">
        <circle cx={0} cy={0} r="19" fill="#8b5cf6" stroke="#c4b5fd" strokeWidth="1.8" />
        <ellipse cx={0} cy={2} rx="34" ry="8" fill="none" stroke="#38bdf8" strokeWidth="3.2" />
      </g>

      {/* Sleek sci-fi rocket blasting upward out of the book */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(136, 68) rotate(28)">
          {/* Thruster flame */}
          <path d="M -6 24 Q 0 42 6 24 Z" fill="#f97316" className="vv-box vv-anim-flame" />
          <path d="M -3 24 Q 0 35 3 24 Z" fill="#fde047" />
          {/* Fins */}
          <polygon points="-10,12 -18,26 -8,22" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
          <polygon points="10,12 18,26 8,22" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
          {/* Fuselage */}
          <path d="M 0 -26 C 12 -12 12 12 8 24 H -8 C -12 12 -12 -12 0 -26 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 0 -26 C 6 -19 8 -12 8 -8 H -8 C -8 -12 -6 -19 0 -26 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.6" />
          <circle cx={0} cy={2} r="5.5" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      </g>

      {/* Futuristic cyan-rimmed book at bottom */}
      <OpenBookBase
        x={70}
        y={124}
        w={164}
        h={46}
        coverFill="#0284c7"
        leftFill="#0f172a"
        rightFill="#0f172a"
        pageEdge="#38bdf8"
        strokeColor="#38bdf8"
      />
      <TextLines x={84} y={136} widths={[54, 46, 38]} gap={7.5} color="#38bdf8" sw={1.8} />
      <TextLines x={162} y={136} widths={[54, 48, 36]} gap={7.5} color="#38bdf8" sw={1.8} />
    </VocabSvgCanvas>
  ),

  'self-help': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={148} cy={170} rx={104} ry={8} />
      {/* Four hardcover books stacked as an ascending staircase */}
      <rect x={42} y={142} width={54} height={20} rx="4" fill="#3b82f6" {...ST} />
      <rect x={86} y={122} width={54} height={20} rx="4" fill="#0d9488" {...ST} />
      <rect x={130} y={102} width={54} height={20} rx="4" fill="#f59e0b" {...ST} />
      <rect x={174} y={82} width={60} height={20} rx="4" fill="#16a34a" {...ST} />

      {/* White page stripes on stacked book steps */}
      {[
        [48, 148, 42],
        [92, 128, 42],
        [136, 108, 42],
        [180, 88, 48],
      ].map(([bx, by, bw], idx) => (
        <rect key={idx} x={bx} y={by} width={bw} height={8} rx="2" fill="#ffffff" />
      ))}

      {/* Person striding confidently up the book-stairs */}
      <g>
        <circle cx={148} cy={52} r="8.5" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 148 61 L 145 82" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
        <path d="M 145 82 L 132 100" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M 145 82 L 160 88 L 164 100" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 147 66 L 164 56" stroke="#ef4444" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M 147 66 L 134 74" stroke="#ef4444" strokeWidth="3.8" strokeLinecap="round" />
      </g>

      {/* Glowing idea/breakthrough lightbulb above the summit step */}
      <g>
        <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '222px 44px' }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180
            return (
              <line
                key={deg}
                x1={(222 + Math.cos(rad) * 20).toFixed(1)}
                y1={(44 + Math.sin(rad) * 20).toFixed(1)}
                x2={(222 + Math.cos(rad) * 27).toFixed(1)}
                y2={(44 + Math.sin(rad) * 27).toFixed(1)}
                stroke="#f59e0b"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            )
          })}
        </g>
        <path d="M 210 42 A 12 12 0 1 1 234 42 C 234 49 229 52 228 57 H 216 C 215 52 210 49 210 42 Z" fill="#fde047" {...ST} />
        <rect x={217} y={57} width={10} height={6} rx="2" fill="#94a3b8" {...ST_THIN} />
      </g>

      {/* Rising personal-growth arrow */}
      <DirectionArrow x1={54} y1={116} x2={116} y2={66} color="#285bcc" width={3} head={8} className="vv-anim-slide-up" />
    </VocabSvgCanvas>
  ),

  'travel writing': () => (
    <VocabSvgCanvas bg="#fdf8ee">
      <GroundShadow cx={122} cy={169} rx={72} ry={8} />
      {/* Dashed flight arc across top + floating miniature airplane */}
      <path d="M 62 48 Q 152 14 242 46" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="5 4" fill="none" />
      <g className="vv-box vv-anim-float">
        <g transform="translate(166, 28) rotate(10)">
          <path d="M -14 0 L 14 0 L 18 -3 L 14 -6 L -14 -4 Z" fill="#ffffff" {...ST_THIN} />
          <polygon points="-2,-3 -8,-14 2,-3" fill="#3b82f6" {...ST_THIN} />
          <polygon points="-2,0 -7,9 3,0" fill="#3b82f6" {...ST_THIN} />
        </g>
      </g>

      {/* Leather-bound personal travelogue journal with handwritten narrative & ink stamp */}
      <rect x={50} y={56} width={12} height={106} rx="4" fill="#78350f" {...ST} />
      <rect x={58} y={56} width={122} height={106} rx="6" fill="#fefce8" {...ST} />
      {/* Circular red/blue passport ink stamps inside prose */}
      <circle cx={154} cy={78} r="13" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="3 2" opacity="0.8" />
      <TextLines x={72} y={74} widths={[62, 68, 90, 84, 88, 76, 56]} gap={10.5} color="#475569" sw={2} />
      {/* Fountain pen writing personal travel memories */}
      <g transform="translate(154, 134) rotate(-35)">
        <rect x={-3.5} y={-24} width={7} height={38} rx="2" fill="#1e293b" {...ST_THIN} />
        <polygon points="-3.5,-24 0,-34 3.5,-24" fill="#fbbf24" {...ST_THIN} />
      </g>

      {/* Two scenic Polaroid-style travel memory snapshots on the right */}
      <g transform="translate(226, 92) rotate(8)">
        <rect x={-26} y={-28} width={52} height={60} rx="3" fill="#ffffff" {...ST} />
        <rect x={-20} y={-22} width={40} height={36} fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.4" />
        <circle cx={10} cy={-12} r="4.5" fill="#fbbf24" />
        <path d="M -20 14 L -6 -4 L 8 8 L 15 0 L 20 14 Z" fill="#0d9488" />
      </g>
      <g transform="translate(216, 138) rotate(-7)">
        <rect x={-22} y={-22} width={44} height={48} rx="3" fill="#ffffff" {...ST} />
        <rect x={-17} y={-17} width={34} height={28} fill="#fed7aa" stroke="#1e2f47" strokeWidth="1.3" />
        <path d="M -17 11 Q 0 3 17 11 Z" fill="#0284c7" />
      </g>
    </VocabSvgCanvas>
  ),

  'genre': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Top classification tree bracket splitting into 4 distinct literary genres */}
      <circle cx={152} cy={18} r="6" fill="#285bcc" {...ST_THIN} />
      <line x1={152} y1={24} x2={152} y2={34} stroke="#285bcc" strokeWidth="2.4" />
      <line x1={53} y1={34} x2={251} y2={34} stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      {[53, 119, 185, 251].map((gx) => (
        <line key={gx} x1={gx} y1={34} x2={gx} y2={46} stroke="#285bcc" strokeWidth="2.4" />
      ))}

      {/* Four distinct genre cards side by side: Mystery, Sci-Fi, Romance, Fantasy */}
      {/* 1. Mystery */}
      <g transform="translate(24, 46)">
        <rect x={0} y={0} width={58} height={120} rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
        <circle cx={26} cy={34} r="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <line x1={35} y1={43} x2={44} y2={52} stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        <rect x={14} y={68} width={30} height={40} rx="3" fill="#b45309" {...ST_THIN} />
      </g>

      {/* 2. Sci-Fi */}
      <g transform="translate(90, 46)">
        <rect x={0} y={0} width={58} height={120} rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.2" />
        <circle cx={29} cy={36} r="11" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.8" />
        <ellipse cx={29} cy={36} rx="21" ry="5" transform="rotate(-18 29 36)" fill="none" stroke="#285bcc" strokeWidth="2.2" />
        <rect x={14} y={68} width={30} height={40} rx="3" fill="#0284c7" {...ST_THIN} />
      </g>

      {/* 3. Romance */}
      <g transform="translate(156, 46)">
        <rect x={0} y={0} width={58} height={120} rx="8" fill="#fce7f3" stroke="#db2777" strokeWidth="2.2" />
        <g className="vv-box vv-anim-heartbeat">
          <path d="M 29 48 C 14 36 16 22 24 22 C 27 22 29 26 29 28 C 29 26 31 22 34 22 C 42 22 44 36 29 48 Z" fill="#e11d48" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
        <rect x={14} y={68} width={30} height={40} rx="3" fill="#db2777" {...ST_THIN} />
      </g>

      {/* 4. Fantasy */}
      <g transform="translate(222, 46)">
        <rect x={0} y={0} width={58} height={120} rx="8" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.2" />
        <line x1={18} y1={48} x2={38} y2={28} stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" />
        <StarFourPoint cx={40} cy={26} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
        <rect x={14} y={68} width={30} height={40} rx="3" fill="#7c3aed" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Parts and content of a book (9 terms)
     ======================================================================== */

  'chapter': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={150} cy={168} rx={106} ry={8} />
      <OpenBookBase x={42} y={28} w={212} h={132} coverFill="#334155" leftFill="#ffffff" rightFill="#ffffff" />

      {/* Left page: dimmed tail end of previous chapter + floral divider */}
      <g opacity="0.4">
        <TextLines x={56} y={44} widths={[76, 78, 72, 48]} gap={8.5} color="#64748b" sw={2} />
        <polygon points="94,88 99,93 94,98 89,93" fill="#64748b" />
        <line x1={72} y1={93} x2={85} y2={93} stroke="#94a3b8" strokeWidth="1.5" />
        <line x1={103} y1={93} x2={116} y2={93} stroke="#94a3b8" strokeWidth="1.5" />
      </g>

      {/* Right page: highlighted start of a new CHAPTER with numeral 1 + drop cap */}
      <rect x={156} y={36} width={90} height={114} rx="6" fill="#fef9c3" stroke="#f59e0b" strokeWidth="2.4" />
      <line x1={174} y1={52} x2={190} y2={52} stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
      <circle cx={201} cy={52} r="10" fill="#285bcc" />
      <text x={201} y={56} textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">1</text>
      <line x1={212} y1={52} x2={228} y2={52} stroke="#d97706" strokeWidth="2" strokeLinecap="round" />

      <rect x={172} y={68} width={58} height={6} rx="3" fill="#1e2f47" />
      {/* Illuminated drop-cap square + opening paragraph lines */}
      <rect x={165} y={82} width={18} height={18} rx="3" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
      <TextLines x={188} y={86} widths={[48, 46]} gap={9} color="#334155" sw={2.2} />
      <TextLines x={165} y={108} widths={[72, 70, 72, 54]} gap={8.5} color="#334155" sw={2.2} />

      <DirectionArrow x1={286} y1={54} x2={252} y2={58} color="#285bcc" width={3.2} head={8} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'cover': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={164} rx={86} ry={9} />
      {/* Spine & page block muted slate-grey so ONLY the front cover is highlighted */}
      <g opacity="0.48">
        <path d="M 68 122 L 158 156 L 228 112 L 228 118 L 158 163 L 68 128 Z" fill="#94a3b8" stroke="#64748b" strokeWidth="2" />
        <path d="M 74 102 L 158 134 L 224 92 L 224 112 L 158 155 L 74 122 Z" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
        <path d="M 68 98 C 61 106 61 118 68 128 L 74 122 L 74 102 Z" fill="#94a3b8" stroke="#64748b" strokeWidth="2" />
      </g>

      {/* Dashed lift lines showing the front cover detached slightly forward */}
      <line x1={74} y1={100} x2={74} y2={82} stroke="#f97316" strokeWidth="1.6" strokeDasharray="3 3" />
      <line x1={158} y1={134} x2={158} y2={114} stroke="#f97316" strokeWidth="1.6" strokeDasharray="3 3" />
      <line x1={224} y1={92} x2={224} y2={72} stroke="#f97316" strokeWidth="1.6" strokeDasharray="3 3" />

      {/* Vibrant spotlighted FRONT COVER */}
      <path
        d="M 68 80 L 142 36 L 230 68 L 158 114 Z"
        fill="#f97316"
        stroke="#1e2f47"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M 86 79 L 144 45 L 212 69 L 154 104 Z"
        fill="none"
        stroke="#fef08a"
        strokeWidth="2"
      />
      <circle cx={150} cy={74} r="11" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Bold arrow pointing directly to the front cover */}
      <DirectionArrow x1={268} y1={42} x2={208} y2={62} color="#285bcc" width={3.4} head={9} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'headline': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={86} ry={7} />
      {/* Newspaper page */}
      <rect x={58} y={18} width={188} height={152} rx="5" fill="#ffffff" {...ST} />

      {/* Muted masthead & lower body text/photo */}
      <g opacity="0.38">
        <rect x={72} y={27} width={160} height={8} rx="2" fill="#94a3b8" />
        <rect x={72} y={96} width={74} height={58} rx="3" fill="#cbd5e1" />
        <TextLines x={154} y={100} widths={[76, 72, 78, 70, 74, 56]} gap={9.5} color="#94a3b8" sw={2.2} />
      </g>

      {/* Spotlighted bold full-width HEADLINE banner */}
      <rect
        x={66}
        y={44}
        width={172}
        height={40}
        rx="6"
        fill="#fef08a"
        stroke="#285bcc"
        strokeWidth="2.6"
      />
      <rect x={76} y={53} width={152} height={9} rx="3" fill="#1e2f47" />
      <rect x={92} y={67} width={120} height={8} rx="3" fill="#1e2f47" />

      {/* Dual focal arrows pointing directly at the headline */}
      <DirectionArrow x1={24} y1={64} x2={60} y2={64} color="#ef4444" width={3.2} head={8} className="vv-anim-slide-right" />
      <DirectionArrow x1={280} y1={64} x2={244} y2={64} color="#ef4444" width={3.2} head={8} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'horoscope': () => (
    <VocabSvgCanvas bg="#172554">
      {/* Connected constellation in corner */}
      <polyline points="32,48 54,32 76,44 68,68" fill="none" stroke="#60a5fa" strokeWidth="1.3" opacity="0.65" />
      <circle cx={32} cy={48} r="2.5" fill="#fde047" />
      <circle cx={54} cy={32} r="3" fill="#fde047" />
      <circle cx={76} cy={44} r="2.5" fill="#fde047" />
      <circle cx={68} cy={68} r="2.5" fill="#fde047" />

      <StarFourPoint cx={256} cy={38} r={7} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={246} cy={146} r={6} fill="#93c5fd" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={48} cy={142} r={6.5} fill="#fde047" className="vv-anim-twinkle-3" />

      {/* Rotating 12-house astrological zodiac wheel */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <circle cx={152} cy={96} r="66" fill="#1e1b4b" stroke="#fbbf24" strokeWidth="2.8" />
        <circle cx={152} cy={96} r="44" fill="#312e81" stroke="#fbbf24" strokeWidth="1.8" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI * 2) / 12
          const x1 = 152 + Math.cos(a) * 44
          const y1 = 96 + Math.sin(a) * 44
          const x2 = 152 + Math.cos(a) * 66
          const y2 = 96 + Math.sin(a) * 66
          const mx = 152 + Math.cos(a + Math.PI / 12) * 55
          const my = 96 + Math.sin(a + Math.PI / 12) * 55
          return (
            <g key={i}>
              <line x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} stroke="#fbbf24" strokeWidth="1.4" />
              <circle cx={mx.toFixed(1)} cy={my.toFixed(1)} r={i % 2 === 0 ? '3' : '2.2'} fill={i % 3 === 0 ? '#fde047' : '#93c5fd'} />
            </g>
          )
        })}
      </g>

      {/* Stationary celestial sun & crescent moon center */}
      <circle cx={152} cy={96} r="26" fill="#172554" stroke="#fbbf24" strokeWidth="2" />
      <circle cx={146} cy={94} r="10" fill="#fbbf24" />
      <CrescentMoon cx={156} cy={96} r={11} />
    </VocabSvgCanvas>
  ),

  'illustration': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={168} rx={104} ry={8} />
      <OpenBookBase x={38} y={28} w={208} h={132} coverFill="#475569" leftFill="#ffffff" rightFill="#ffffff" />

      {/* Left page: muted prose lines */}
      <g opacity="0.38">
        <TextLines x={52} y={44} widths={[76, 74, 78, 70, 76, 72, 78, 56]} gap={12} color="#64748b" sw={2.2} />
      </g>

      {/* Right page: spotlighted full-color artwork illustration inside text */}
      <TextLines x={156} y={42} widths={[74, 58]} gap={7} color="#94a3b8" sw={2} />
      <rect x={154} y={56} width={80} height={68} rx="5" fill="#bae6fd" stroke="#f59e0b" strokeWidth="3" />
      {/* Bright sailboat picture inside the illustration box */}
      <circle cx={218} cy={70} r="7" fill="#fbbf24" />
      <path d="M 155 110 Q 175 103 194 110 T 233 110 L 233 123 L 155 123 Z" fill="#0284c7" />
      <polygon points="192,66 192,100 212,100" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="189,72 189,100 175,100" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="174,102 214,102 208,110 180,110" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.5" />
      <TextLines x={156} y={134} widths={[76, 62]} gap={7} color="#94a3b8" sw={2} />

      {/* Artist's palette & brush badge at bottom-right + arrow */}
      <DirectionArrow x1={278} y1={72} x2={240} y2={82} color="#ef4444" width={3.2} head={8} className="vv-anim-slide-left" />
      <g transform="translate(264, 134)">
        <path d="M -18 -8 C -18 -22 18 -22 20 -4 C 22 12 8 18 2 12 C -2 8 -6 14 -12 12 C -18 10 -18 0 -18 -8 Z" fill="#fde68a" {...ST} />
        <circle cx={-8} cy={-8} r="3.2" fill="#ef4444" />
        <circle cx={2} cy={-11} r="3.2" fill="#3b82f6" />
        <circle cx={10} cy={-4} r="3.2" fill="#16a34a" />
      </g>
    </VocabSvgCanvas>
  ),

  'page': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={166} rx={100} ry={8} />
      {/* Outer cover, spine, and left page muted so ONE single sheet is highlighted */}
      <OpenBookBase
        x={44}
        y={34}
        w={198}
        h={122}
        coverFill="#94a3b8"
        leftFill="#e2e8f0"
        rightFill="#e2e8f0"
        pageEdge="#cbd5e1"
        strokeColor="#64748b"
        opacity={0.5}
      />

      {/* Single lifted & curled crisp white PAGE on the right */}
      <path
        d="M 143 40 Q 196 28 242 26 L 242 120 L 216 144 Q 182 140 143 152 Z"
        fill="#ffffff"
        stroke="#285bcc"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Curled dog-ear corner showing back of the single leaf */}
      <polygon
        points="242,120 216,122 216,144"
        fill="#bfdbfe"
        stroke="#285bcc"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <TextLines x={156} y={54} widths={[72, 68, 74, 66, 70, 52]} gap={11} color="#334155" sw={2.1} />
      {/* Page number in corner */}
      <text x={204} y={136} textAnchor="middle" fill="#285bcc" fontSize="10" fontWeight="800">7</text>

      <DirectionArrow x1={284} y1={72} x2={248} y2={76} color="#ef4444" width={3.2} head={8} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'plot': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={173} rx={96} ry={7} />
      {/* Open book base at bottom */}
      <OpenBookBase x={58} y={132} w={188} h={36} coverFill="#334155" />

      {/* Dramatic narrative arc (Freytag's pyramid: setup -> rising action -> climax -> resolution) */}
      {/* Shaded area under plot arc */}
      <polygon
        points="38,116 76,116 164,38 220,90 264,90 264,124 38,124"
        fill="#dbeafe"
        opacity="0.45"
      />
      {/* Plot path segments */}
      <polyline
        points="38,116 76,116 120,78 164,38 220,90 264,90"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Directional arrowheads along rising & falling action */}
      <DirectionArrow x1={92} y1={102} x2={114} y2={83} color="#285bcc" width={3.2} head={7} />
      <DirectionArrow x1={134} y1={65} x2={154} y2={47} color="#ef4444" width={3.2} head={7} />
      <DirectionArrow x1={182} y1={55} x2={206} y2={77} color="#0d9488" width={3.2} head={7} />

      {/* Key structural plot nodes */}
      <circle cx={38} cy={116} r="5.5" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
      <circle cx={76} cy={116} r="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
      <circle cx={120} cy={78} r="6" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      {/* Climax peak with pulsing ring & star */}
      <circle cx={164} cy={38} r="16" fill="none" stroke="#ef4444" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <StarFive cx={164} cy={38} r={11} fill="#ef4444" stroke="#1e2f47" strokeWidth={1.8} />
      <circle cx={220} cy={90} r="6" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" />
      <circle cx={264} cy={90} r="6.5" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'spine': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Front/back covers and page edges muted slate-grey so ONLY the vertical bound SPINE pops */}
      <g opacity="0.46">
        {/* Back cover wing */}
        <polygon points="154,28 228,48 228,154 154,162" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" strokeLinejoin="round" />
        {/* Page block between covers */}
        <polygon points="154,32 222,50 222,150 154,158" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.6" />
        {/* Front cover wing */}
        <polygon points="130,28 74,52 74,158 130,162" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* Vibrant spotlighted SPINE in center with raised binding hubs */}
      <path
        d="M 128 26 Q 142 20 156 26 L 156 162 Q 142 168 128 162 Z"
        fill="#dc2626"
        stroke="#1e2f47"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {[42, 68, 122, 146].map((hy) => (
        <path key={hy} d={`M 128 ${hy} Q 142 ${hy - 4} 156 ${hy}`} stroke="#fbbf24" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      ))}
      <rect x={135} y={78} width={14} height={34} rx="3" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.5" />

      {/* Dual arrows pointing squarely at the spine */}
      <DirectionArrow x1={82} y1={94} x2={122} y2={94} color="#285bcc" width={3.4} head={8} className="vv-anim-slide-right" />
      <DirectionArrow x1={202} y1={94} x2={162} y2={94} color="#285bcc" width={3.4} head={8} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'story': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={173} rx={102} ry={7} />
      {/* Flowing golden narrative ribbon connecting beginning -> adventure -> treasure */}
      <path
        d="M 152 134 C 92 120 56 96 76 68 C 96 42 134 56 152 54 C 174 52 204 38 228 66 C 244 86 218 112 166 130"
        fill="none"
        stroke="#fde68a"
        strokeWidth="14"
        strokeLinecap="round"
      />

      {/* Scene 1 (left): Cozy red-roofed cottage in woods */}
      <g transform="translate(72, 68)">
        <rect x={-14} y={-2} width={28} height={20} rx="2" fill="#fef3c7" {...ST_THIN} />
        <polygon points="-18,-2 0,-18 18,-2" fill="#ef4444" {...ST_THIN} />
        <rect x={-4} y={6} width={8} height={12} fill="#78350f" />
      </g>

      {/* Scene 2 (center): Stone arch bridge & little traveler */}
      <g className="vv-box vv-anim-float">
        <path d="M 130 62 Q 152 44 174 62 L 174 68 Q 152 52 130 68 Z" fill="#94a3b8" {...ST_THIN} />
        <circle cx={152} cy={42} r="5.5" fill="#f97316" stroke="#1e2f47" strokeWidth="1.6" />
        <polygon points="146,52 152,44 158,52" fill="#ea580c" stroke="#1e2f47" strokeWidth="1.5" />
      </g>

      {/* Scene 3 (right): Sparkling golden treasure chest */}
      <g transform="translate(228, 68)">
        <rect x={-15} y={-2} width={30} height={18} rx="2" fill="#b45309" {...ST_THIN} />
        <path d="M -15 -2 Q 0 -14 15 -2 Z" fill="#d97706" {...ST_THIN} />
        <rect x={-3} y={-4} width={6} height={7} rx="1" fill="#fde047" stroke="#1e2f47" strokeWidth="1.3" />
      </g>
      <StarFourPoint cx={246} cy={46} r={7} fill="#f59e0b" className="vv-anim-twinkle" />

      {/* Open burgundy storybook at bottom */}
      <OpenBookBase x={54} y={120} w={196} h={48} coverFill="#9f1239" />
      <TextLines x={68} y={133} widths={[64, 58, 52]} gap={8} color="#94a3b8" sw={1.9} />
      <TextLines x={164} y={133} widths={[64, 60, 48]} gap={8} color="#94a3b8" sw={1.9} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: People, places, and reading actions (7 terms)
     ======================================================================== */

  'author': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Writer's desk */}
      <rect x={24} y={140} width={256} height={10} rx="4" fill="#b47b4c" {...ST} />
      <rect x={44} y={150} width={12} height={28} fill="#85532c" {...ST} />
      <rect x={248} y={150} width={12} height={28} fill="#85532c" {...ST} />

      {/* Creative writer seated on the left with glowing inspiration bulb */}
      <g>
        <path d="M 62 140 C 62 108 78 96 98 96 C 118 96 134 108 134 140 Z" fill="#285bcc" {...ST} />
        <circle cx={98} cy={68} r="20" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 78 66 C 78 46 94 42 108 46 C 118 49 120 58 118 66 C 112 58 92 58 78 66 Z" fill="#475569" {...ST} />
        <circle cx={92} cy={69} r="2" fill="#1e2f47" />
        <circle cx={105} cy={69} r="2" fill="#1e2f47" />
        <path d="M 93 77 Q 99 82 105 77" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Creative idea bulb pulsing above the author */}
      <g className="vv-box vv-anim-rays">
        <circle cx={62} cy={36} r="10" fill="#fde047" stroke="#d97706" strokeWidth="2" />
        <rect x={59} y={45} width={6} height={4} rx="1" fill="#64748b" />
      </g>

      {/* Classic typewriter on desk with fresh manuscript sheet rising */}
      <g className="vv-box vv-anim-float">
        <rect x={160} y={70} width={44} height={42} rx="2" fill="#ffffff" {...ST_THIN} />
        <TextLines x={167} y={80} widths={[30, 26, 28]} gap={7} color="#334155" sw={1.8} />
      </g>
      <rect x={152} y={102} width={60} height={8} rx="4" fill="#334155" {...ST_THIN} />
      <path d="M 148 140 L 156 108 H 208 L 216 140 Z" fill="#0d9488" {...ST} />
      <rect x={158} y={124} width={48} height={10} rx="3" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.5" />

      {/* Stack of finished manuscript drafts + quill on right */}
      <rect x={226} y={128} width={38} height={12} rx="2" fill="#ffffff" {...ST_THIN} />
      <line x1={230} y1={134} x2={260} y2={134} stroke="#cbd5e1" strokeWidth="1.4" />
      <path d="M 248 126 Q 262 98 272 90 Q 268 112 252 126 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'reader': (uid) => (
    <VocabSvgCanvas bg="#fefce8">
      <defs>
        <linearGradient id={`${uid}-lamp`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Warm reading floor lamp & light cone */}
      <polygon points="222,48 168,168 276,168" fill={`url(#${uid}-lamp)`} />
      <line x1={234} y1={48} x2={234} y2={166} stroke="#475569" strokeWidth="3.5" />
      <line x1={218} y1={166} x2={250} y2={166} stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <polygon points="212,48 220,26 244,26 252,48" fill="#f59e0b" {...ST} />

      <GroundShadow cx={126} cy={170} rx={76} ry={8} />
      {/* Cozy purple wingback armchair */}
      <rect x={58} y={54} width={118} height={106} rx="22" fill="#7c3aed" {...ST} />
      <rect x={48} y={108} width={26} height={54} rx="12" fill="#6d28d9" {...ST} />
      <rect x={160} y={108} width={26} height={54} rx="12" fill="#6d28d9" {...ST} />

      {/* Absorbed reader wearing glasses holding an open book */}
      <path d="M 80 156 C 80 122 96 110 118 110 C 140 110 156 122 156 156 Z" fill="#f59e0b" {...ST} />
      <circle cx={118} cy={82} r="20" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 98 80 C 98 60 116 56 130 61 C 138 64 140 72 138 80 C 130 72 110 72 98 80 Z" fill="#78350f" {...ST} />
      {/* Round spectacles looking down at the book */}
      <circle cx={111} cy={85} r="5.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx={125} cy={85} r="5.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1={116.5} y1={85} x2={119.5} y2={85} stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 113 95 Q 118 99 123 95" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Open book held up in front of chest */}
      <OpenBookBase x={82} y={114} w={74} h={44} coverFill="#285bcc" leftFill="#ffffff" rightFill="#ffffff" />
      <circle cx={82} cy={136} r="6.5" fill={VV_PALETTE.skin} {...ST_THIN} />
      <circle cx={156} cy={136} r="6.5" fill={VV_PALETTE.skin} {...ST_THIN} />

      {/* Side table with steaming cup of tea */}
      <rect x={200} y={142} width={38} height={6} rx="2" fill="#b47b4c" {...ST_THIN} />
      <line x1={219} y1={148} x2={219} y2={168} stroke="#85532c" strokeWidth="4" />
      <rect x={208} y={126} width={16} height={16} rx="3" fill="#ffffff" {...ST_THIN} />
      <path d="M 213 122 Q 210 114 215 108" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
    </VocabSvgCanvas>
  ),

  'bookstore': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Sidewalk */}
      <rect x={0} y={162} width={304} height={30} fill="#e2e8f0" />
      <line x1={0} y1={162} x2={304} y2={162} stroke="#1e2f47" strokeWidth="2.2" />

      {/* Charming brick/wood bookshop facade */}
      <rect x={42} y={28} width={206} height={134} rx="6" fill="#fef3c7" {...ST} />
      <rect x={42} y={28} width={206} height={24} rx="4" fill="#1e3a8a" {...ST} />

      {/* Striped shop awning */}
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M ${38 + i * 27} 52 H ${38 + (i + 1) * 27} V 68 A 13.5 9 0 0 1 ${38 + i * 27} 68 Z`}
          fill={i % 2 === 0 ? '#ef4444' : '#ffffff'}
          {...ST_THIN}
        />
      ))}

      {/* Hanging open-book shop sign on right */}
      <line x1={248} y1={42} x2={284} y2={42} stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '272px 42px' }}>
        <line x1={266} y1={42} x2={266} y2={52} stroke="#1e2f47" strokeWidth="1.8" />
        <line x1={278} y1={42} x2={278} y2={52} stroke="#1e2f47" strokeWidth="1.8" />
        <rect x={256} y={52} width={32} height={24} rx="4" fill="#fbbf24" {...ST_THIN} />
        <path d="M 262 58 L 272 60 L 282 58 V 70 L 272 72 L 262 70 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.4" />
      </g>

      {/* Shop display window with books FOR SALE ($ price tags) */}
      <rect x={56} y={84} width={114} height={60} rx="4" fill="#bae6fd" {...ST} />
      <rect x={68} y={106} width={22} height={32} rx="2" fill="#285bcc" {...ST_THIN} />
      <rect x={98} y={102} width={24} height={36} rx="2" fill="#0d9488" {...ST_THIN} />
      <rect x={130} y={108} width={22} height={30} rx="2" fill="#f97316" {...ST_THIN} />
      {/* Yellow $ price badge in window */}
      <rect x={100} y={89} width={20} height={14} rx="3" fill="#fde047" stroke="#1e2f47" strokeWidth="1.5" />
      <text x={110} y={99.5} textAnchor="middle" fill="#1e2f47" fontSize="10" fontWeight="900">$</text>

      {/* Shop door + paper shopping tote bag with purchased book */}
      <rect x={184} y={84} width={48} height={78} rx="3" fill="#b47b4c" {...ST} />
      <rect x={192} y={92} width={32} height={32} rx="2" fill="#e0f2fe" {...ST_THIN} />
      <circle cx={224} cy={128} r="2.5" fill="#fbbf24" />

      {/* Shopping bag at doorstep */}
      <rect x={156} y={136} width={24} height={28} rx="2" fill="#f59e0b" {...ST_THIN} />
      <path d="M 162 136 V 130 A 6 6 0 0 1 174 130 V 136" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x={161} y={128} width={14} height={10} rx="1.5" fill="#ef4444" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'library': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Grand public library: tall arched oak bookshelves, rolling ladder, arched window, banker's lamp */}
      {/* Left tall bookshelf */}
      <rect x={22} y={20} width={88} height={146} rx="4" fill="#85532c" {...ST} />
      {[28, 64, 100, 134].map((sy, rIdx) => (
        <g key={rIdx}>
          <rect x={28} y={sy} width={76} height={28} fill="#451a03" />
          {[0, 1, 2, 3, 4, 5].map((b) => (
            <rect
              key={b}
              x={31 + b * 12}
              y={sy + 4 + (b % 2) * 3}
              width={10}
              height={24 - (b % 2) * 3}
              rx="1.5"
              fill={['#285bcc', '#dc2626', '#0d9488', '#d97706', '#7c3aed', '#16a34a'][(b + rIdx) % 6]}
              stroke="#1e2f47"
              strokeWidth="1.2"
            />
          ))}
        </g>
      ))}

      {/* Rolling wooden library ladder */}
      <line x1={18} y1={26} x2={114} y2={26} stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
      <g>
        <line x1={74} y1={26} x2={52} y2={168} stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={92} y1={26} x2={70} y2={168} stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
        {[52, 78, 104, 130, 154].map((ly, i) => (
          <line key={i} x1={72 - i * 4.2} y1={ly} x2={90 - i * 4.2} y2={ly} stroke="#f59e0b" strokeWidth="2.6" />
        ))}
      </g>

      {/* Center arched library window */}
      <path d="M 128 118 V 56 A 28 28 0 0 1 184 56 V 118 Z" fill="#bae6fd" {...ST} />
      <line x1={156} y1={28} x2={156} y2={118} stroke="#1e2f47" strokeWidth="1.8" />
      <line x1={128} y1={76} x2={184} y2={76} stroke="#1e2f47" strokeWidth="1.8" />

      {/* Right tall bookshelf */}
      <rect x={200} y={20} width={82} height={146} rx="4" fill="#85532c" {...ST} />
      {[28, 64, 100].map((sy, rIdx) => (
        <g key={rIdx}>
          <rect x={206} y={sy} width={70} height={28} fill="#451a03" />
          {[0, 1, 2, 3, 4].map((b) => (
            <rect
              key={b}
              x={210 + b * 13}
              y={sy + 4 + ((b + 1) % 2) * 3}
              width={11}
              height={24 - ((b + 1) % 2) * 3}
              rx="1.5"
              fill={['#0d9488', '#285bcc', '#f59e0b', '#dc2626', '#7c3aed'][(b + rIdx) % 5]}
              stroke="#1e2f47"
              strokeWidth="1.2"
            />
          ))}
        </g>
      ))}

      {/* Quiet reading table with classic green banker's desk lamp */}
      <rect x={110} y={148} width={176} height={9} rx="3" fill="#b47b4c" {...ST} />
      <rect x={126} y={157} width={10} height={20} fill="#85532c" {...ST} />
      <rect x={256} y={157} width={10} height={20} fill="#85532c" {...ST} />
      {/* Green banker's lamp */}
      <line x1={164} y1={122} x2={164} y2={148} stroke="#d97706" strokeWidth="3.5" />
      <rect x={152} y={144} width={24} height={4} rx="2" fill="#d97706" {...ST_THIN} />
      <path d="M 146 124 C 148 110 180 110 182 124 Z" fill="#16a34a" {...ST} />
      {/* Borrowed books stacked on library desk */}
      <rect x={204} y={138} width={42} height={10} rx="2" fill="#285bcc" {...ST_THIN} />
      <rect x={208} y={129} width={36} height={9} rx="2" fill="#dc2626" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'reading': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={174} rx={106} ry={7} />
      {/* Attentive eyes/glasses above the open book */}
      <g transform="translate(152, 24)">
        <circle cx={-18} cy={0} r="11" fill="#ffffff" {...ST} />
        <circle cx={18} cy={0} r="11" fill="#ffffff" {...ST} />
        <line x1={-7} y1={0} x2={7} y2={0} stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx={-16} cy={2} r="4" fill="#1e2f47" />
        <circle cx={16} cy={2} r="4" fill="#1e2f47" />
      </g>
      {/* Dotted gaze rays down onto the book */}
      <line x1={136} y1={36} x2={106} y2={68} stroke="#60a5fa" strokeWidth="1.6" strokeDasharray="3 3" />
      <line x1={168} y1={36} x2={198} y2={68} stroke="#60a5fa" strokeWidth="1.6" strokeDasharray="3 3" />

      {/* Large open book held in both hands */}
      <OpenBookBase x={48} y={48} w={208} h={114} coverFill="#285bcc" leftFill="#ffffff" rightFill="#ffffff" />
      <TextLines x={62} y={64} widths={[76, 72, 78, 70, 76, 74, 58]} gap={12} color="#334155" sw={2.3} />
      <TextLines x={166} y={64} widths={[76, 74, 78, 72, 76, 70, 52]} gap={12} color="#334155" sw={2.3} />

      {/* Animated eye-tracking / reading highlight bar scanning down the page */}
      <g className="vv-box vv-anim-scan">
        <rect x={58} y={92} width={84} height={11} rx="4" fill="#fde047" opacity="0.58" stroke="#f59e0b" strokeWidth="1.4" />
      </g>

      {/* Left & right sleeved hands holding the book open */}
      <polygon points="0,180 28,140 56,152 28,192 0,192" fill="#0d9488" />
      <path d="M 1 180 L 28 140 L 56 152 L 28 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <polygon points="304,180 276,140 248,152 276,192 304,192" fill="#0d9488" />
      <path d="M 303 180 L 276 140 L 248 152 L 276 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <path d="M 28 144 C 30 120 40 112 52 114 L 54 154 Z" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 276 144 C 274 120 264 112 252 114 L 250 154 Z" fill={VV_PALETTE.skin} {...ST} />
      <ellipse cx={48} cy={126} rx="12" ry="18" transform="rotate(-14 48 126)" fill={VV_PALETTE.skin} {...ST} />
      <ellipse cx={256} cy={126} rx="12" ry="18" transform="rotate(14 256 126)" fill={VV_PALETTE.skin} {...ST} />

      <StarFourPoint cx={82} cy={28} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={222} cy={28} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'flick through': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={92} ry={8} />
      {/* Contrast with flip through: thumb rapidly releasing the fanned FORE-EDGE of a thick book like a flipbook! */}
      {/* Back cover & curved spine held by left hand */}
      <path d="M 62 56 L 178 46 L 178 148 L 62 152 Z" fill="#0d9488" {...ST} />
      <path d="M 54 56 C 46 84 46 124 54 152 L 64 152 L 64 56 Z" fill="#0f766e" {...ST} />
      <polygon points="0,136 30,114 44,134 0,166" fill="#285bcc" />
      <path d="M 1 136 L 30 114 L 44 134 L 1 166" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <path d="M 28 118 C 34 94 46 86 60 92 C 68 96 66 112 56 118 L 40 136 Z" fill={VV_PALETTE.skin} {...ST} />

      {/* Rapidly fanning/spraying stack of page edges whirring past */}
      <g className="vv-box vv-anim-shiver">
        {[-24, -15, -7, 0, 7, 15, 24].map((ang, i) => (
          <path
            key={i}
            d={`M 64 ${96 + i * 2} Q 138 ${84 + ang * 0.8} ${208 - Math.abs(ang) * 0.4} ${72 + i * 8}`}
            fill="none"
            stroke={i % 2 === 0 ? '#1e2f47' : '#64748b'}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        ))}
        <path
          d="M 64 58 Q 146 42 212 52 L 210 142 Q 146 154 64 148 Z"
          fill="#ffffff"
          opacity="0.72"
          stroke="#1e2f47"
          strokeWidth="2"
        />
      </g>

      {/* Right sleeved thumb flicking rapidly down across the edge + speed streaks */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '288px 132px' }}>
        <polygon points="304,127 268,110 254,130 304,159" fill="#285bcc" />
        <path d="M 303 127 L 268 110 L 254 130 L 303 159" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
        <path d="M 272 114 C 254 96 232 88 214 94 C 206 98 208 110 220 112 L 258 132 Z" fill={VV_PALETTE.skin} {...ST} />
      </g>
      {/* Rapid flick motion lines */}
      <line x1={222} y1={52} x2={252} y2={42} stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" />
      <line x1={228} y1={68} x2={262} y2={64} stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" />
      <line x1={226} y1={84} x2={256} y2={84} stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'flip through': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={104} ry={8} />
      {/* Contrast with flick through: whole pages arching cleanly right-to-left over the center spine! */}
      <OpenBookBase x={46} y={76} w={212} h={84} coverFill="#285bcc" leftFill="#ffffff" rightFill="#ffffff" />
      <TextLines x={60} y={92} widths={[74, 68, 72, 54]} gap={10} color="#cbd5e1" sw={2} />
      <TextLines x={168} y={92} widths={[74, 70, 66, 52]} gap={10} color="#cbd5e1" sw={2} />

      {/* Ghost trailing page arc */}
      <path
        d="M 152 82 Q 186 38 228 58 L 224 136 Q 186 122 152 156 Z"
        fill="#eff6ff"
        opacity="0.7"
        stroke="#93c5fd"
        strokeWidth="1.8"
      />

      {/* Sweeping full page turning smoothly over the spine */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 124px' }}>
        <path
          d="M 152 82 Q 150 28 198 34 L 194 114 Q 162 110 152 156 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <line x1={162} y1={56} x2={188} y2={54} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1={160} y1={68} x2={186} y2={66} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1={159} y1={80} x2={184} y2={78} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Bold sweeping page-turn arc arrow from right to left */}
      <path d="M 232 48 Q 152 8 78 48" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="5 4" strokeLinecap="round" />
      <DirectionArrow x1={94} y1={39} x2={75} y2={50} color="#ef4444" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Describing books and reviews (3 terms)
     ======================================================================== */

  'glowing reviews': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#fbbf24" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Literal warm radiant golden glow behind the acclaimed book & review cards */}
      <circle cx={152} cy={96} r="88" fill={`url(#${uid}-aura)`} className="vv-box vv-anim-dawn-glow" />
      <GroundShadow cx={152} cy={170} rx={68} ry={7} />

      {/* Central praised hardcover book */}
      <rect x={116} y={48} width={11} height={106} rx="3" fill="#1e40af" {...ST} />
      <rect x={124} y={48} width={64} height={106} rx="5" fill="#285bcc" {...ST} />
      <rect x={133} y={58} width={46} height={86} rx="3" fill="none" stroke="#93c5fd" strokeWidth="1.5" />
      <StarFive cx={156} cy={100} r={13} />

      {/* Floating 5-star review card #1 (top-left) */}
      <g className="vv-box vv-anim-float">
        <rect x={22} y={26} width={86} height={46} rx="8" fill="#ffffff" {...ST} />
        {[34, 49, 64, 79, 94].map((sx) => (
          <StarFive key={sx} cx={sx} cy={42} r={5.8} />
        ))}
        <line x1={32} y1={56} x2={96} y2={56} stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        <line x1={32} y1={63} x2={78} y2={63} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Floating 5-star review card #2 (top-right) */}
      <g className="vv-box vv-anim-float-delay">
        <rect x={198} y={32} width={86} height={46} rx="8" fill="#ffffff" {...ST} />
        {[210, 225, 240, 255, 270].map((sx) => (
          <StarFive key={sx} cx={sx} cy={48} r={5.8} />
        ))}
        <line x1={208} y1={62} x2={272} y2={62} stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        <line x1={208} y1={69} x2={252} y2={69} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Floating 5-star review card #3 (bottom-left/right badge) */}
      <g className="vv-box vv-anim-float">
        <rect x={202} y={108} width={78} height={42} rx="8" fill="#ffffff" {...ST} />
        {[214, 227, 240, 253, 266].map((sx) => (
          <StarFive key={sx} cx={sx} cy={123} r={5.2} />
        ))}
        <line x1={212} y1={138} x2={266} y2={138} stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      <StarFourPoint cx={54} cy={112} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={86} cy={138} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'highbrow': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={102} cy={170} rx={54} ry={8} />
      <GroundShadow cx={224} cy={170} rx={48} ry={8} />

      {/* Scholarly aristocrat with lofty raised eyebrow, gold monocle, and tweed bow-tie */}
      <g>
        {/* Tweed jacket + white shirt + crimson bow tie */}
        <path d="M 52 164 C 52 128 72 114 102 114 C 132 114 152 128 152 164 Z" fill="#64748b" {...ST} />
        <polygon points="88,114 102,142 116,114" fill="#ffffff" {...ST_THIN} />
        {/* Bow tie */}
        <polygon points="90,118 102,124 90,130" fill="#be123c" {...ST_THIN} />
        <polygon points="114,118 102,124 114,130" fill="#be123c" {...ST_THIN} />
        <circle cx={102} cy={124} r="3" fill="#9f1239" />

        {/* Head with silver-swept hair */}
        <circle cx={102} cy={80} r="26" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 76 76 C 76 50 96 44 114 48 C 126 51 130 62 128 74 C 120 64 96 64 76 76 Z" fill="#cbd5e1" {...ST} />

        {/* Left eye normal, Right eye wearing GOLD MONOCLE + dramatically RAISED EYEBROW! */}
        <path d="M 84 74 Q 90 72 95 74" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx={90} cy={81} r="2.2" fill="#1e2f47" />

        {/* High arched eyebrow (highlighted!) */}
        <path d="M 106 65 Q 115 56 123 66" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Gold monocle & delicate gold chain */}
        <circle cx={114} cy={80} r="9.5" fill="rgba(254, 240, 138, 0.35)" stroke="#d97706" strokeWidth="2.4" />
        <circle cx={114} cy={80} r="2.2" fill="#1e2f47" />
        <path d="M 123 82 Q 128 102 118 118" fill="none" stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="2 2" />

        {/* Refined upturned expression */}
        <path d="M 96 94 Q 103 92 109 95" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* Massive classical philosophy/literature tome embossed with a Greek Ionic column */}
      <g>
        <rect x={178} y={32} width={16} height={132} rx="4" fill="#4c1d95" {...ST} />
        <rect x={190} y={32} width={78} height={132} rx="6" fill="#5b21b6" {...ST} />
        <rect x={199} y={42} width={60} height={112} rx="4" fill="none" stroke="#fde047" strokeWidth="1.7" />
        {/* Classical Greek temple column emblem */}
        <rect x={212} y={64} width={34} height={6} rx="2" fill="#fde047" {...ST_THIN} />
        <circle cx={214} cy={68} r="4" fill="#fde047" {...ST_THIN} />
        <circle cx={244} cy={68} r="4" fill="#fde047" {...ST_THIN} />
        <rect x={219} y={70} width={20} height={48} fill="#fef3c7" {...ST_THIN} />
        <line x1={225} y1={73} x2={225} y2={115} stroke="#b45309" strokeWidth="1.5" />
        <line x1={233} y1={73} x2={233} y2={115} stroke="#b45309" strokeWidth="1.5" />
        <rect x={213} y={118} width={32} height={7} rx="2" fill="#fde047" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'page-turner': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Late-night 2:00 AM clock & moon showing the reader cannot put the book down! */}
      <AnalogClockDial cx={50} cy={44} r={22} hourAngle={60} minuteAngle={0} rimColor="#60a5fa" />
      <CrescentMoon cx={254} cy={40} r={16} />
      <StarFourPoint cx={106} cy={28} r={5} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={210} cy={26} r={5.5} fill="#fde047" className="vv-anim-twinkle-2" />

      {/* Wide riveted eyes peeking intensely right over the top of the thrilling book */}
      <g>
        <path d="M 112 88 C 112 54 192 54 192 88 Z" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 110 78 C 112 46 192 46 194 78 C 180 64 124 64 110 78 Z" fill="#1e293b" {...ST} />
        {/* Wide-awake captivated eyes */}
        <circle cx={135} cy={76} r="10" fill="#ffffff" {...ST} />
        <circle cx={169} cy={76} r="10" fill="#ffffff" {...ST} />
        <circle cx={135} cy={78} r="4.5" fill="#1e2f47" />
        <circle cx={169} cy={78} r="4.5" fill="#1e2f47" />
        <circle cx={133} cy={76} r="1.5" fill="#ffffff" />
        <circle cx={167} cy={76} r="1.5" fill="#ffffff" />
      </g>

      {/* Gripping crimson book with pages flying rapidly right-to-left */}
      <OpenBookBase x={58} y={88} w={188} h={80} coverFill="#dc2626" leftFill="#fffbeb" rightFill="#fffbeb" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 136px' }}>
        <path d="M 152 94 Q 158 50 202 58 L 198 132 Q 168 128 152 162 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 152 94 Q 178 60 220 72 L 216 140 Q 180 136 152 162 Z" fill="#fef3c7" opacity="0.82" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Fast suspense sparks & sleeved hands gripping tight */}
      <polygon points="0,186 44,134 62,146 32,192 0,192" fill="#4f46e5" />
      <path d="M 1 186 L 44 134 L 62 146 L 32 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <polygon points="304,186 260,134 242,146 272,192 304,192" fill="#4f46e5" />
      <path d="M 303 186 L 260 134 L 242 146 L 272 191" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="round" />
      <ellipse cx={58} cy={132} rx="10" ry="15" fill={VV_PALETTE.skin} {...ST} />
      <ellipse cx={246} cy={132} rx="10" ry="15" fill={VV_PALETTE.skin} {...ST} />
      <g className="vv-box vv-anim-heartbeat">
        <text x={82} y={70} textAnchor="middle" fill="#fde047" fontSize="20" fontWeight="900">!</text>
        <text x={222} y={70} textAnchor="middle" fill="#fde047" fontSize="20" fontWeight="900">!</text>
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
