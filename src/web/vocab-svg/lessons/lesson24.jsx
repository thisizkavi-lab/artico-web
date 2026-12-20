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
   Lesson 24: Studying (38 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   ========================================================================== */

function Mortarboard({ cx, cy, scale = 1, capFill = '#1e2f47', bandFill = '#285bcc', tasselColor = '#fbbf24' }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {/* Skullcap base */}
      <path
        d="M -18 2 L -18 14 Q 0 22 18 14 L 18 2 Z"
        fill={bandFill}
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Diamond board */}
      <polygon
        points="0,-13 34,0 0,13 -34,0"
        fill={capFill}
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Specular top edge */}
      <line x1="-24" y1="-2" x2="0" y2="-10" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
      {/* Center button + tassel */}
      <circle cx="0" cy="0" r="3" fill={tasselColor} />
      <path
        d="M 0 0 Q 18 4 24 18"
        fill="none"
        stroke={tasselColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M 21 17 L 27 17 L 28 24 L 20 24 Z" fill={tasselColor} />
    </g>
  )
}

function PencilIcon({ x, y, angle = -35, len = 46, bodyColor = '#fbbf24' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      {/* Tip cone */}
      <polygon points="0,0 11,-4.5 11,4.5" fill="#fde68a" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="0,0 5,-2 5,2" fill="#1e2f47" />
      {/* Body */}
      <rect x="11" y="-4.5" width={len} height="9" fill={bodyColor} stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <line x1="13" y1="-1.5" x2={11 + len - 2} y2="-1.5" stroke="#fef3c7" strokeWidth="1.3" strokeLinecap="round" />
      {/* Ferrule + eraser */}
      <rect x={11 + len} y="-4.5" width="6" height="9" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <rect x={17 + len} y="-4.5" width="8" height="9" rx="2.5" fill="#fb7185" stroke="#1e2f47" strokeWidth="2" />
    </g>
  )
}

function CheckBadge({ cx, cy, r = 13, fill = '#16a34a', stroke = '#ffffff' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="2.4" />
      <path
        d={`M ${cx - r * 0.42} ${cy + r * 0.02} L ${cx - r * 0.1} ${cy + r * 0.34} L ${cx + r * 0.46} ${cy - r * 0.32}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Study, practice, and assignments (12 terms)
     ======================================================================== */

  assignment: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={162} cy={171} rx={86} ry={8} />
      {/* Underlying folder */}
      <rect x="84" y="28" width="142" height="138" rx="12" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.3" transform="rotate(4 155 97)" />
      {/* Main assignment task sheet */}
      <rect x="78" y="24" width="140" height="142" rx="11" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Top header bar + binder clip */}
      <rect x="78" y="24" width="140" height="24" rx="11" fill="#285bcc" />
      <rect x="78" y="36" width="140" height="12" fill="#285bcc" />
      <rect x="132" y="15" width="32" height="14" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="148" cy="15" r="4" fill="none" stroke="#1e2f47" strokeWidth="2" />

      {/* Numbered assigned tasks */}
      {[0, 1, 2].map((i) => {
        const ry = 60 + i * 31
        const done = i === 0
        return (
          <g key={i}>
            <rect
              x="94"
              y={ry}
              width="18"
              height="18"
              rx="4.5"
              fill={done ? '#dcfce7' : '#eff6ff'}
              stroke={done ? '#16a34a' : '#285bcc'}
              strokeWidth="2"
            />
            {done ? (
              <path d={`M 98 ${ry + 9} L 102 ${ry + 13} L 109 ${ry + 5}`} stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <text x="103" y={ry + 13} textAnchor="middle" fill="#285bcc" fontSize="10.5" fontWeight="800">{i + 1}</text>
            )}
            <line x1="122" y1={ry + 6} x2="198" y2={ry + 6} stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="122" y1={ry + 14} x2={i === 2 ? '172' : '186'} y2={ry + 14} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          </g>
        )
      })}

      {/* Incoming handoff arrow on left + due clock badge on right */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={28} y1={96} x2={66} y2={96} color="#f59e0b" width={4} head={10} />
      </g>
      <circle cx="226" cy="44" r="18" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />
      <polyline points="226,34 226,44 234,48" fill="none" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <PencilIcon x={188} y={154} angle={-28} len={44} />
    </VocabSvgCanvas>
  ),

  'attend classes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={124} ry={8} />
      {/* Classroom chalkboard */}
      <rect x="34" y="20" width="186" height="84" rx="8" fill="#14532d" stroke="#85532c" strokeWidth="4" />
      <line x1="38" y1="104" x2="216" y2="104" stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />
      {/* Chalk geometry diagrams */}
      <polygon points="62,76 86,38 110,76" fill="none" stroke="#dcfce7" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 128 58 Q 142 38 156 58 T 184 58" fill="none" stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="128" y1="76" x2="194" y2="76" stroke="#bbf7d0" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

      {/* Instructor with pointer */}
      <circle cx="52" cy="92" r="11" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 34 134 C 34 112 70 112 70 134 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '66px 114px' }}>
        <line x1="66" y1="114" x2="96" y2="74" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Seated students at desks */}
      {[104, 166, 228].map((sx, idx) => (
        <g key={sx}>
          {/* Student raising hand on middle seat */}
          {idx === 1 && (
            <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: `${sx + 13}px 136px` }}>
              <path d={`M ${sx + 13} 136 L ${sx + 21} 102`} stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
              <path d={`M ${sx + 13} 136 L ${sx + 21} 102`} stroke="#fbd3b4" strokeWidth="5.5" strokeLinecap="round" />
              <circle cx={sx + 22} cy={100} r="4.2" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
            </g>
          )}
          <circle cx={sx} cy={124} r="11" fill={idx === 2 ? '#dfa378' : '#fbd3b4'} stroke="#1e2f47" strokeWidth="2.2" />
          <path
            d={`M ${sx - 18} 158 C ${sx - 18} 139 ${sx + 18} 139 ${sx + 18} 158 Z`}
            fill={idx === 0 ? '#0d9488' : idx === 1 ? '#f59e0b' : '#7c3aed'}
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
          <rect x={sx - 24} y="156" width="48" height="10" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
          <rect x={sx - 12} y="150" width="24" height="6" rx="1.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
        </g>
      ))}

      {/* Attendance check badge */}
      <CheckBadge cx={256} cy={46} r={17} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'first draft': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={150} cy={170} rx={94} ry={8} />
      {/* Manuscript page */}
      <rect x="74" y="20" width="136" height="150" rx="10" fill="#fffef7" stroke="#1e2f47" strokeWidth="2.5" />
      {/* #1 Corner ribbon tag */}
      <rect x="64" y="28" width="38" height="24" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <text x="83" y="45" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">#1</text>

      {/* Draft text lines with red strikethroughs, carets, and move arrow */}
      <line x1="112" y1="42" x2="188" y2="42" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="92" y1="64" x2="192" y2="64" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      {/* Red strikethrough */}
      <line x1="120" y1="64" x2="182" y2="64" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />

      <line x1="92" y1="84" x2="190" y2="84" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      {/* Red caret insertion mark */}
      <polyline points="130,93 135,85 140,93" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="124" y="72" width="24" height="7" rx="2" fill="#fecaca" />

      <line x1="92" y1="108" x2="184" y2="108" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="166" cy="108" r="11" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M 176 104 Q 198 92 188 76" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />

      <path d="M 92 130 Q 112 126 132 130 T 174 130" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="92" y1="130" x2="146" y2="130" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="92" y1="148" x2="156" y2="148" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />

      {/* Crumpled paper balls beside draft */}
      <g transform="translate(42 146)">
        <polygon points="-14,-4 -6,-14 8,-12 15,-2 9,11 -6,12 -15,4" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <polyline points="-8,-5 2,-2 -3,6 7,3" fill="none" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <g transform="translate(242 150) scale(0.85)">
        <polygon points="-14,-4 -5,-14 9,-11 14,0 8,12 -7,11" fill="#f1f5f9" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <polyline points="-6,-4 4,0 -2,6" fill="none" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Editing red pencil */}
      <g className="vv-box vv-anim-float">
        <PencilIcon x={172} y={136} angle={-32} len={48} bodyColor="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  memorize: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={188} cy={172} rx={64} ry={8} />
      {/* Flashcards on left feeding into memory */}
      <rect x="26" y="64" width="64" height="46" rx="8" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" transform="rotate(-8 58 87)" />
      <rect x="32" y="68" width="64" height="46" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="44" y1="84" x2="84" y2="84" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="44" y1="96" x2="74" y2="96" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />

      {/* Animated stream entering mind */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={104} y1={90} x2={138} y2={90} color="#7c3aed" width={3.6} head={9} />
      </g>

      {/* Head profile silhouette facing left */}
      <path
        d="M 188 26 C 228 26 252 54 248 94 C 246 118 232 134 224 146 L 224 166 L 172 166 L 172 146 C 156 144 148 134 148 120 L 148 108 L 136 102 C 133 100 134 95 138 92 L 148 82 C 150 48 166 26 188 26 Z"
        fill="#e0e7ff"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Glowing stylized brain inside head */}
      <path
        d="M 174 88 C 162 88 158 74 166 66 C 166 54 180 46 192 52 C 204 46 220 52 222 66 C 232 72 230 88 218 92 C 220 104 206 110 194 104 C 184 108 172 100 174 88 Z"
        fill="#ede9fe"
        stroke="#7c3aed"
        strokeWidth="2.4"
      />
      {/* Brain neural folds + glowing lock/node */}
      <path d="M 180 68 Q 194 60 206 70" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" />
      <path d="M 176 84 Q 192 92 210 82" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" />
      <circle cx="195" cy="77" r="16" fill="#f59e0b" opacity="0.26" className="vv-box vv-anim-pulse-ring" />
      {/* Padlock inside brain = locked into memory */}
      <path d="M 190 75 L 190 70 A 5 5 0 0 1 200 70 L 200 75" fill="none" stroke="#b45309" strokeWidth="2.3" strokeLinecap="round" />
      <rect x="187" y="75" width="16" height="13" rx="3" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
      <StarFourPoint cx={234} cy={40} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={154} cy={42} r={6} fill="#a78bfa" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'office hours': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wall + baseboard */}
      <rect x="0" y="154" width="304" height="38" fill="#e2e8f0" />
      <line x1="0" y1="154" x2="304" y2="154" stroke="#94a3b8" strokeWidth="2.2" />

      {/* Open office doorway with warm interior glow */}
      <rect x="86" y="20" width="96" height="134" rx="4" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Professor visible inside at desk */}
      <circle cx="118" cy="88" r="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 102 122 C 102 104 134 104 134 122 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" />
      <rect x="94" y="120" width="52" height="34" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />

      {/* Wooden door swung ajar to the right */}
      <polygon
        points="146,20 202,28 202,162 146,154"
        fill="#85532c"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="156" cy="96" r="3.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />

      {/* Scheduled Office Hours clock plaque beside door */}
      <rect x="214" y="34" width="68" height="84" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <AnalogClockDial
        cx={248}
        cy={68}
        r={24}
        hourAngle={60}
        minuteAngle={0}
        rimColor="#285bcc"
        sectorStart={60}
        sectorEnd={150}
        sectorFill="rgba(22, 163, 74, 0.28)"
      />
      <rect x="226" y="101" width="44" height="9" rx="4.5" fill="#16a34a" />

      {/* Visiting student holding notebook + question bubble */}
      <circle cx="54" cy="92" r="12" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 34 154 C 34 118 74 118 74 154 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="60" y="122" width="18" height="22" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <g className="vv-box vv-anim-float">
        <rect x="44" y="48" width="28" height="24" rx="8" fill="#ffffff" stroke="#285bcc" strokeWidth="2.2" />
        <polygon points="54,72 62,72 55,80" fill="#ffffff" stroke="#285bcc" strokeWidth="2" strokeLinejoin="round" />
        <text x="58" y="65" textAnchor="middle" fill="#285bcc" fontSize="15" fontWeight="800">?</text>
      </g>
    </VocabSvgCanvas>
  ),

  practice: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={110} ry={8} />
      {/* Three progressive drill cards showing improvement through repetition */}
      {[
        { x: 28, y: 58, stars: 1, accent: '#94a3b8', bg: '#f8fafc' },
        { x: 116, y: 48, stars: 2, accent: '#3b82f6', bg: '#eff6ff' },
        { x: 204, y: 38, stars: 3, accent: '#16a34a', bg: '#f0fdf4' },
      ].map((card, idx) => (
        <g key={idx}>
          <rect x={card.x} y={card.y} width="72" height="92" rx="11" fill={card.bg} stroke={card.accent} strokeWidth="2.4" />
          {/* Target rings on each drill card */}
          <circle cx={card.x + 36} cy={card.y + 38} r="18" fill="#ffffff" stroke={card.accent} strokeWidth="2" />
          <circle cx={card.x + 36} cy={card.y + 38} r="10" fill="none" stroke={card.accent} strokeWidth="1.8" />
          {/* Attempt dots getting closer to bullseye */}
          {idx === 0 && (
            <>
              <circle cx={card.x + 22} cy={card.y + 26} r="3.2" fill="#ef4444" />
              <circle cx={card.x + 50} cy={card.y + 49} r="3.2" fill="#ef4444" />
            </>
          )}
          {idx === 1 && (
            <>
              <circle cx={card.x + 31} cy={card.y + 34} r="3.2" fill="#285bcc" />
              <circle cx={card.x + 41} cy={card.y + 42} r="3.2" fill="#285bcc" />
            </>
          )}
          {idx === 2 && (
            <circle cx={card.x + 36} cy={card.y + 38} r="4.8" fill="#16a34a" />
          )}
          {/* Progress stars at bottom */}
          {[0, 1, 2].map((s) => (
            <circle
              key={s}
              cx={card.x + 22 + s * 14}
              cy={card.y + 74}
              r="4.5"
              fill={s < card.stars ? '#fbbf24' : '#e2e8f0'}
              stroke={s < card.stars ? '#d97706' : '#cbd5e1'}
              strokeWidth="1.5"
            />
          ))}
        </g>
      ))}

      {/* Connecting arrows + spinning repeat loop badge */}
      <DirectionArrow x1={103} y1={102} x2={113} y2={98} color="#64748b" width={2.6} head={6} />
      <DirectionArrow x1={191} y1={92} x2={201} y2={88} color="#285bcc" width={2.6} head={6} />

      <circle cx="152" cy="154" r="18" fill="#ffffff" stroke="#285bcc" strokeWidth="2.3" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 154px' }}>
        <path d="M 143 149 A 10 10 0 1 1 142 158" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
        <polygon points="143,143 149,150 139,151" fill="#285bcc" />
      </g>
    </VocabSvgCanvas>
  ),

  presentation: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={120} ry={8} />
      {/* Projector screen stand + board */}
      <line x1="186" y1="18" x2="186" y2="156" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="98" y="24" width="176" height="104" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.8" />
      <rect x="92" y="20" width="188" height="8" rx="4" fill="#334155" />

      {/* Slide content: pie chart + animated growing bar chart */}
      <circle cx="138" cy="74" r="22" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
      <path d="M 138 74 L 138 52 A 22 22 0 0 1 158 83 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <line x1="180" y1="104" x2="254" y2="104" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="188" y="80" width="14" height="24" rx="3" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="210" y="66" width="14" height="38" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" />
      <g className="vv-box vv-anim-grow">
        <rect x="232" y="46" width="14" height="58" rx="3" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Presenter standing on left with pointer stick */}
      <circle cx="58" cy="82" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 36 154 C 36 112 80 112 80 154 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="58,112 53,128 58,134 63,128" fill="#ef4444" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '74px 116px' }}>
        <line x1="74" y1="116" x2="124" y2="78" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <circle cx="124" cy="78" r="3.5" fill="#ef4444" />
      </g>

      {/* Foreground audience heads */}
      {[128, 178, 228].map((ax) => (
        <g key={ax}>
          <circle cx={ax} cy={156} r="10" fill="#334155" />
          <path d={`M ${ax - 16} 182 C ${ax - 16} 168 ${ax + 16} 168 ${ax + 16} 182 Z`} fill="#475569" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  research: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />
      {/* Stacked reference books on left */}
      <rect x="28" y="136" width="92" height="18" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="32" y="140" width="82" height="10" fill="#ffffff" />
      <rect x="34" y="118" width="84" height="18" rx="4" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="38" y="122" width="74" height="10" fill="#fef3c7" />

      {/* Open data & source folio in center */}
      <rect x="96" y="34" width="128" height="118" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Network of evidence nodes */}
      <line x1="126" y1="74" x2="164" y2="58" stroke="#94a3b8" strokeWidth="2.2" />
      <line x1="164" y1="58" x2="196" y2="86" stroke="#94a3b8" strokeWidth="2.2" />
      <line x1="126" y1="74" x2="158" y2="102" stroke="#285bcc" strokeWidth="2.4" />
      <line x1="158" y1="102" x2="196" y2="86" stroke="#285bcc" strokeWidth="2.4" />
      <circle cx="126" cy="74" r="7" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="164" cy="58" r="7" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="196" cy="86" r="7" fill="#34d399" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="158" cy="102" r="9" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="114" y1="126" x2="204" y2="126" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="114" y1="136" x2="180" y2="136" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />

      {/* Erlenmeyer flask on right */}
      <path d="M 246 98 L 246 114 L 230 152 Q 228 156 234 156 L 270 156 Q 276 156 274 152 L 258 114 L 258 98 Z" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 235 140 L 269 140 L 273 152 L 231 152 Z" fill="#38bdf8" />
      <line x1="242" y1="98" x2="262" y2="98" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />

      {/* Floating magnifying glass inspecting central node */}
      <g className="vv-box vv-anim-float">
        <line x1="180" y1="118" x2="212" y2="150" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" />
        <line x1="180" y1="118" x2="212" y2="150" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
        <circle cx="160" cy="98" r="27" fill="#dbeafe" fillOpacity="0.38" stroke="#1e2f47" strokeWidth="3.2" />
        <path d="M 143 85 A 20 20 0 0 1 164 78" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={74} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  review: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={171} rx={106} ry={8} />
      {/* Open completed notebook */}
      <rect x="44" y="40" width="216" height="124" rx="10" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 50 44 L 152 48 L 152 158 L 50 154 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 254 44 L 152 48 L 152 158 L 254 154 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      {/* Left page: highlighted notes already studied */}
      <rect x="60" y="62" width="76" height="10" rx="3" fill="#fef08a" />
      <line x1="64" y1="67" x2="132" y2="67" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="64" y1="86" x2="136" y2="86" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <rect x="60" y="100" width="68" height="10" rx="3" fill="#bbf7d0" />
      <line x1="64" y1="105" x2="124" y2="105" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="64" y1="124" x2="130" y2="124" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

      {/* Right page: reviewed checkmarks + scanning bar */}
      {[68, 94, 120].map((ly) => (
        <g key={ly}>
          <path d={`M 166 ${ly} L 170 ${ly + 4} L 177 ${ly - 4}`} fill="none" stroke="#16a34a" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="186" y1={ly} x2="238" y2={ly} stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
      <g className="vv-anim-scan">
        <rect x="162" y="88" width="82" height="12" rx="4" fill="#fbbf24" opacity="0.35" />
      </g>

      {/* Curved look-back arrow + eye badge above notebook */}
      <path d="M 212 36 Q 152 4 92 34" fill="none" stroke="#f59e0b" strokeWidth="3.6" strokeLinecap="round" />
      <polygon points="84,38 94,26 98,38" fill="#f59e0b" />
      <g className="vv-box vv-anim-float">
        <path d="M 132 24 Q 152 10 172 24 Q 152 38 132 24 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="152" cy="24" r="6" fill="#285bcc" />
        <circle cx="154" cy="22" r="2" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  study: (uid) => (
    <VocabSvgCanvas bg="#eef4fb">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Warm wooden desk surface */}
      <rect x="18" y="144" width="268" height="16" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="34" y="160" width="14" height="24" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      <rect x="256" y="160" width="14" height="24" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />

      {/* Desk lamp + warm cone of light */}
      <polygon points="94,54 44,144 166,144" fill={`url(#${uid}-beam)`} />
      <rect x="42" y="136" width="34" height="8" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 58 136 L 48 84 L 84 52" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 74 44 L 108 58 L 98 70 L 68 58 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Open textbook flat on desk */}
      <path d="M 96 144 Q 124 132 152 142 Q 180 132 208 144 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="152" y1="135" x2="152" y2="144" stroke="#285bcc" strokeWidth="2" />

      {/* Stacked books + mini globe on right */}
      <rect x="212" y="128" width="58" height="16" rx="3.5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="216" y="114" width="50" height="14" rx="3.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="241" cy="88" r="16" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 233 80 Q 244 84 240 96 L 231 94 Z" fill="#4ade80" />
      <path d="M 225 88 A 18 18 0 0 0 257 88" fill="none" stroke="#475569" strokeWidth="2.2" />
      <line x1="241" y1="106" x2="241" y2="114" stroke="#475569" strokeWidth="2.6" />
    </VocabSvgCanvas>
  ),

  studying: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Desk surface */}
      <rect x="22" y="142" width="260" height="14" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Focused student actively reading & writing */}
      <path d="M 104 142 C 104 96 200 96 200 142 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Head tilted forward + headphones */}
      <path d="M 124 72 A 28 28 0 0 1 180 72" fill="none" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <rect x="119" y="68" width="9" height="18" rx="4.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <rect x="176" y="68" width="9" height="18" rx="4.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="152" cy="76" r="23" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 129 70 C 132 48 172 48 175 70 C 164 60 140 60 129 70 Z" fill="#1e2f47" />
      {/* Focused eyes looking down at book */}
      <path d="M 140 79 Q 144 83 148 79" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 156 79 Q 160 83 164 79" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />

      {/* Open book on desk + active writing hand */}
      <path d="M 96 142 L 110 124 L 152 132 L 194 124 L 208 142 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '182px 134px' }}>
        <line x1="182" y1="134" x2="168" y2="114" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Steaming tea mug on left */}
      <rect x="46" y="116" width="24" height="26" rx="4" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 70 122 A 6 6 0 0 1 70 136" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 54 110 Q 50 102 56 96" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 63 112 Q 67 104 61 98" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Floating active-thought lightbulb */}
      <g className="vv-box vv-anim-float">
        <circle cx="226" cy="48" r="14" fill="#fef08a" stroke="#d97706" strokeWidth="2.2" />
        <rect x="221" y="61" width="10" height="6" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
        <StarFourPoint cx={248} cy={34} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      </g>
    </VocabSvgCanvas>
  ),

  'take notes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={88} ry={8} />
      {/* Spiral notebook angled slightly */}
      <rect x="78" y="24" width="136" height="146" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <line x1="104" y1="24" x2="104" y2="170" stroke="#fca5a5" strokeWidth="1.8" />
      {/* Spiral wire rings along left edge */}
      {[38, 58, 78, 98, 118, 138, 158].map((ry) => (
        <rect key={ry} x="70" y={ry - 3} width="16" height="6" rx="3" fill="#475569" stroke="#1e2f47" strokeWidth="1.5" />
      ))}

      {/* Structured bullet points + key highlight */}
      <rect x="112" y="40" width="84" height="14" rx="4" fill="#fef08a" />
      <line x1="116" y1="47" x2="190" y2="47" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />

      {[68, 90, 112, 134].map((by, idx) => (
        <g key={by}>
          <circle cx="116" cy={by} r="3.2" fill="#285bcc" />
          <line x1="126" y1={by} x2={idx === 3 ? '168' : '196'} y2={by} stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}

      {/* Incoming audio soundwaves on top left (listening & noting) */}
      <circle cx="38" cy="48" r="6" fill="#285bcc" />
      <path d="M 48 38 A 14 14 0 0 1 48 58" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 56 31 A 24 24 0 0 1 56 65" fill="none" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />

      {/* Sleek blue pen actively writing on bottom line */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '170px 134px' }}>
        <PencilIcon x={170} y={134} angle={-28} len={46} bodyColor="#285bcc" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Classes, enrollment, and student life (10 terms)
     ======================================================================== */

  'degree (qualification)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />
      {/* Framed official academic degree certificate */}
      <rect x="46" y="24" width="184" height="132" rx="10" fill="#85532c" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="56" y="34" width="164" height="112" rx="5" fill="#fffbeb" stroke="#d97706" strokeWidth="1.8" />
      {/* Ornate crest + calligraphy lines */}
      <circle cx="138" cy="54" r="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <line x1="92" y1="74" x2="184" y2="74" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <line x1="78" y1="90" x2="198" y2="90" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      <line x1="88" y1="104" x2="188" y2="104" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      <path d="M 78 126 Q 92 118 106 126 T 130 124" fill="none" stroke="#285bcc" strokeWidth="2" strokeLinecap="round" />

      {/* Crimson ribbons + embossed gold qualification seal */}
      <polygon points="174,126 166,158 175,152 182,160 184,126" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="184,126 188,160 195,152 204,158 194,126" fill="#dc2626" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="184" cy="124" r="14" fill="#fbbf24" stroke="#b45309" strokeWidth="2.2" />
      <circle cx="184" cy="124" r="9" fill="none" stroke="#fef3c7" strokeWidth="1.5" strokeDasharray="3 2" />
      <StarFourPoint cx={202} cy={108} r={7} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Mortarboard resting at bottom right */}
      <Mortarboard cx={238} cy={138} scale={0.98} />
    </VocabSvgCanvas>
  ),

  'enroll in / enrol on (UK wording)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={166} cy={172} rx={92} ry={8} />
      {/* Course registration clipboard/portal */}
      <rect x="96" y="22" width="156" height="146" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="96" y="22" width="156" height="30" rx="12" fill="#285bcc" />
      <rect x="96" y="38" width="156" height="14" fill="#285bcc" />
      <Mortarboard cx={174} cy={35} scale={0.48} capFill="#ffffff" bandFill="#93c5fd" tasselColor="#fbbf24" />

      {/* Course roster slots -- active student card sliding into open slot */}
      <rect x="112" y="64" width="124" height="24" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.8" />
      <circle cx="126" cy="76" r="6" fill="#94a3b8" />
      <line x1="140" y1="76" x2="216" y2="76" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />

      {/* Target highlighted enrollment slot */}
      <rect x="112" y="96" width="124" height="28" rx="7" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" strokeDasharray="5 3" />
      <CheckBadge cx={222} cy={110} r={9} fill="#16a34a" />

      {/* Student ID card sliding into enrollment slot */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="26" y="92" width="76" height="36" rx="8" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
        <circle cx="44" cy="107" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 35 122 C 35 114 53 114 53 122 Z" fill="#285bcc" />
        <line x1="60" y1="104" x2="90" y2="104" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="60" y1="114" x2="82" y2="114" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Signature line + pen */}
      <rect x="112" y="136" width="124" height="20" rx="5" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.6" />
      <path d="M 122 149 Q 134 139 144 148 T 168 146" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
      <PencilIcon x={190} y={146} angle={-25} len={36} bodyColor="#285bcc" />
    </VocabSvgCanvas>
  ),

  fresher: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Classic UK collegiate stone archway */}
      <path
        d="M 44 176 L 44 48 Q 44 18 152 18 Q 260 18 260 48 L 260 176 L 226 176 L 226 74 Q 226 42 152 42 Q 78 42 78 74 L 78 176 Z"
        fill="#cbd5e1"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Welcome bunting flags across campus arch */}
      <g className="vv-box vv-anim-wave">
        <path d="M 76 58 Q 152 76 228 58" fill="none" stroke="#1e2f47" strokeWidth="2" />
        {[
          [92, 62, '#ef4444'],
          [122, 67, '#fbbf24'],
          [152, 69, '#16a34a'],
          [182, 67, '#3b82f6'],
          [212, 62, '#ec4899'],
        ].map(([bx, by, col], i) => (
          <polygon key={i} points={`${bx - 10},${by - 2} ${bx + 10},${by - 2} ${bx},${by + 16}`} fill={col} stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
        ))}
      </g>

      {/* Cheerful arriving new student with backpack + #1 welcome lanyard */}
      <rect x="116" y="114" width="72" height="52" rx="16" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="96" r="20" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 132 90 C 136 70 168 70 172 90 C 162 82 142 82 132 90 Z" fill="#85532c" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="145" cy="96" r="2.2" fill="#1e2f47" />
      <circle cx="159" cy="96" r="2.2" fill="#1e2f47" />
      <path d="M 146 104 Q 152 110 158 104" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* Torso + lanyard ID badge marked 1 */}
      <path d="M 120 176 C 120 124 184 124 184 176 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
      <polyline points="140,126 152,148 164,126" fill="none" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="141" y="146" width="22" height="24" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <text x="152" y="163" textAnchor="middle" fill="#285bcc" fontSize="14" fontWeight="800">1</text>
    </VocabSvgCanvas>
  ),

  freshman: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={158} cy={174} rx={118} ry={7} />
      {/* 4-year college staircase: Step 1 brightly spotlighted */}
      {[0, 1, 2, 3].map((step) => {
        const sx = 36 + step * 58
        const sy = 136 - step * 24
        const sh = 34 + step * 24
        const isFirst = step === 0
        return (
          <g key={step}>
            <rect
              x={sx}
              y={sy}
              width="58"
              height={sh}
              rx="5"
              fill={isFirst ? '#285bcc' : '#e2e8f0'}
              stroke={isFirst ? '#1e2f47' : '#94a3b8'}
              strokeWidth={isFirst ? '2.6' : '2'}
            />
            <text
              x={sx + 29}
              y={sy + 22}
              textAnchor="middle"
              fill={isFirst ? '#ffffff' : '#64748b'}
              fontSize="16"
              fontWeight="800"
            >
              {step + 1}
            </text>
          </g>
        )
      })}

      {/* Graduation mortarboard waiting up at Year 4 */}
      <g opacity="0.55">
        <Mortarboard cx={239} cy={42} scale={0.68} />
      </g>

      {/* First-year student standing proudly on Step 1 */}
      <circle cx="65" cy="84" r="13" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 46 136 C 46 104 84 104 84 136 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Green sprout emblem + bouncing focal arrow */}
      <path d="M 96 112 L 96 92 L 118 100 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <DirectionArrow x1={65} y1={28} x2={65} y2={62} color="#ef4444" width={4} head={10} className="vv-box vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  postgraduate: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={114} ry={8} />
      {/* Completed first degree stage on left (checked off) */}
      <rect x="28" y="88" width="92" height="78" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <Mortarboard cx={74} cy={120} scale={0.72} capFill="#475569" bandFill="#64748b" />
      <CheckBadge cx={106} cy={94} r={11} fill="#16a34a" />

      {/* Upward progression arrow to advanced stage */}
      <DirectionArrow x1={126} y1={114} x2={158} y2={84} color="#7c3aed" width={3.8} head={10} className="vv-box vv-anim-slide-right" />

      {/* Highlighted Stage 2 Postgraduate research podium */}
      <rect x="164" y="26" width="112" height="140" rx="14" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.8" />
      <rect x="164" y="26" width="112" height="24" rx="14" fill="#7c3aed" />
      <rect x="164" y="38" width="112" height="12" fill="#7c3aed" />
      <text x="220" y="43" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">2+</text>

      {/* Advanced scholar in hooded regalia + thick thesis tome */}
      <Mortarboard cx={220} cy={68} scale={0.8} capFill="#1e1b4b" bandFill="#7c3aed" tasselColor="#fbbf24" />
      <circle cx="220" cy="92" r="12" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 192 148 C 192 114 248 114 248 148 Z" fill="#312e81" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Gold academic hood V-stole */}
      <polyline points="206,116 220,136 234,116" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="202" y="138" width="36" height="18" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <StarFourPoint cx={260} cy={68} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  semester: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />
      {/* Academic year calendar cleanly divided into 2 halves (1 / 2) */}
      <rect x="28" y="24" width="248" height="136" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="28" y="24" width="248" height="28" rx="16" fill="#1e2f47" />
      <rect x="28" y="38" width="248" height="14" fill="#1e2f47" />
      <text x="152" y="43" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">1 / 2</text>

      {/* Half 1: Active highlighted semester */}
      <rect x="40" y="62" width="106" height="84" rx="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.8" />
      <text x="62" y="88" textAnchor="middle" fill="#1d4ed8" fontSize="22" fontWeight="800">1</text>
      {/* Mini week grid inside Semester 1 */}
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={52 + (i % 4) * 21} y={98 + Math.floor(i / 4) * 18} width="15" height="12" rx="3" fill="#285bcc" opacity={i < 5 ? '0.9' : '0.45'} />
      ))}

      {/* Center split divider */}
      <line x1="152" y1="56" x2="152" y2="152" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="5 4" />

      {/* Half 2: Second semester muted */}
      <rect x="158" y="62" width="106" height="84" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <text x="180" y="88" textAnchor="middle" fill="#94a3b8" fontSize="22" fontWeight="800">2</text>
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={170 + (i % 4) * 21} y={98 + Math.floor(i / 4) * 18} width="15" height="12" rx="3" fill="#cbd5e1" />
      ))}

      {/* Bouncing pointer over Semester 1 */}
      <g className="vv-box vv-anim-bounce">
        <polygon points="93,60 85,48 101,48" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'take a year off': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Multi-year timeline at bottom with central gap-year pause */}
      <line x1="30" y1="150" x2="274" y2="150" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      <rect x="34" y="132" width="54" height="34" rx="8" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
      <Mortarboard cx={61} cy={148} scale={0.44} />

      {/* Highlighted Pause Year block */}
      <rect x="112" y="126" width="80" height="44" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.6" />
      <rect x="143" y="138" width="6" height="20" rx="2" fill="#d97706" />
      <rect x="155" y="138" width="6" height="20" rx="2" fill="#d97706" />

      <rect x="216" y="132" width="54" height="34" rx="8" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
      <Mortarboard cx={243} cy={148} scale={0.44} />

      {/* Closed books set aside on left + travel rucksack & soaring plane in center */}
      <rect x="36" y="96" width="46" height="12" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <rect x="40" y="84" width="40" height="12" rx="3" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" />

      {/* Travel backpack + globe + floating plane */}
      <circle cx="152" cy="72" r="36" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.2" />
      <path d="M 132 62 Q 150 54 148 78 Q 144 94 130 90 Z" fill="#4ade80" />
      <path d="M 164 52 Q 180 62 174 86 Z" fill="#22c55e" />
      <g className="vv-box vv-anim-float">
        <path
          d="M 124 44 L 182 32 L 164 48 L 176 56 L 168 58 L 154 50 L 136 56 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'take a year out': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left & Right academic pillars connected by a main study track */}
      <line x1="36" y1="138" x2="268" y2="138" stroke="#cbd5e1" strokeWidth="3.5" strokeDasharray="6 5" />
      <rect x="24" y="112" width="48" height="48" rx="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.3" />
      <rect x="34" y="128" width="28" height="18" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="232" y="112" width="48" height="48" rx="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.3" />
      <Mortarboard cx={256} cy={136} scale={0.55} />

      {/* Detour loop stepping OUT for 12 months into mountain/sun adventure and returning */}
      <path
        d="M 72 126 C 84 44 220 44 232 126"
        fill="none"
        stroke="#f97316"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <DirectionArrow x1={222} y1={98} x2={231} y2={122} color="#f97316" width={3.5} head={9} />

      {/* Sunny mountain + backpack medallion inside the 1-year-out loop */}
      <circle cx="152" cy="78" r="40" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
      <SunWithRays cx={172} cy={56} r={10} rayLen={4} />
      <polygon points="118,106 142,68 164,106" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="146,106 166,76 186,106" fill="#14b8a6" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <rect x="134" y="110" width="36" height="18" rx="9" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" />
      <text x="152" y="123" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">12</text>
    </VocabSvgCanvas>
  ),

  term: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={116} ry={8} />
      {/* Academic year divided into THREE terms (1 / 3) */}
      <rect x="24" y="24" width="256" height="136" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="24" y="24" width="256" height="28" rx="16" fill="#0d9488" />
      <rect x="24" y="38" width="256" height="14" fill="#0d9488" />
      <text x="152" y="43" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">1 / 3</text>

      {[
        { idx: 0, x: 38, active: true, icon: 'leaf' },
        { idx: 1, x: 116, active: false, icon: 'snow' },
        { idx: 2, x: 194, active: false, icon: 'sun' },
      ].map((t) => (
        <g key={t.idx}>
          <rect
            x={t.x}
            y="62"
            width="72"
            height="84"
            rx="10"
            fill={t.active ? '#ccfbf1' : '#f8fafc'}
            stroke={t.active ? '#0d9488' : '#cbd5e1'}
            strokeWidth={t.active ? '2.8' : '2'}
          />
          <text
            x={t.x + 36}
            y="88"
            textAnchor="middle"
            fill={t.active ? '#0f766e' : '#94a3b8'}
            fontSize="20"
            fontWeight="800"
          >
            {t.idx + 1}
          </text>
          {t.icon === 'leaf' && (
            <ellipse cx={t.x + 36} cy="118" rx="13" ry="8" transform={`rotate(-28 ${t.x + 36} 118)`} fill="#f97316" stroke="#9a3412" strokeWidth="1.8" />
          )}
          {t.icon === 'snow' && (
            <circle cx={t.x + 36} cy="118" r="10" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
          )}
          {t.icon === 'sun' && (
            <circle cx={t.x + 36} cy="118" r="10" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
          )}
        </g>
      ))}

      <g className="vv-box vv-anim-bounce">
        <polygon points="74,60 66,48 82,48" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  undergraduate: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={114} ry={8} />
      {/* Highlighted Stage 1 Undergraduate study panel on left */}
      <rect x="28" y="26" width="136" height="140" rx="14" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.8" />
      <rect x="28" y="26" width="136" height="24" rx="14" fill="#285bcc" />
      <rect x="28" y="38" width="136" height="12" fill="#285bcc" />
      <text x="96" y="43" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">1</text>

      {/* Campus student with backpack & textbooks working toward first degree */}
      <circle cx="96" cy="84" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 82 78 C 84 62 108 62 110 78 Z" fill="#1e2f47" />
      <path d="M 68 148 C 68 108 124 108 124 148 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="78" y="128" width="36" height="20" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <DirectionArrow x1={96} y1={52} x2={96} y2={66} color="#ef4444" width={3.4} head={8} className="vv-box vv-anim-bounce" />

      {/* Dashed arrow toward future first graduation */}
      <line x1="170" y1="110" x2="196" y2="110" stroke="#94a3b8" strokeWidth="2.6" strokeDasharray="4 4" />

      {/* Future degree / postgrad muted on right */}
      <g opacity="0.46">
        <rect x="202" y="68" width="76" height="98" rx="12" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
        <Mortarboard cx={240} cy={114} scale={0.74} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Assessment, feedback, and deadlines (12 terms)
     ======================================================================== */

  'continuous assessment': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={118} ry={7} />
      {/* Cumulative rising evaluation bars across the whole course */}
      {[
        { x: 38, h: 36 },
        { x: 96, h: 54 },
        { x: 154, h: 72 },
        { x: 212, h: 92 },
      ].map((step, i) => (
        <g key={i}>
          <rect
            x={step.x}
            y={144 - step.h}
            width="40"
            height={step.h}
            rx="7"
            fill={i === 3 ? '#16a34a' : '#dbeafe'}
            stroke={i === 3 ? '#15803d' : '#285bcc'}
            strokeWidth="2.2"
          />
          {/* Mini assessed sheet at each checkpoint */}
          <rect x={step.x + 8} y={118 - step.h} width="24" height="28" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
          <CheckBadge cx={step.x + 20} cy={132 - step.h} r={7} fill="#16a34a" />
        </g>
      ))}

      {/* Continuous timeline bar + animated progress pulse */}
      <line x1="28" y1="154" x2="276" y2="154" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      {[58, 116, 174, 232].map((cx) => (
        <circle key={cx} cx={cx} cy="154" r="5.5" fill="#285bcc" stroke="#ffffff" strokeWidth="2" />
      ))}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={68} y1={168} x2={224} y2={168} color="#0d9488" width={3.2} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  deadline: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={104} ry={8} />
      {/* Calendar page on left */}
      <rect x="34" y="42" width="108" height="112" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="34" y="42" width="108" height="26" rx="12" fill="#ef4444" />
      <rect x="34" y="54" width="108" height="14" fill="#ef4444" />
      <circle cx="88" cy="112" r="24" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.4" />
      <text x="88" y="120" textAnchor="middle" fill="#b91c1c" fontSize="22" fontWeight="800">!</text>

      {/* Sharp vertical cutoff line with pulsing beacon */}
      <line x1="168" y1="18" x2="168" y2="174" stroke="#ef4444" strokeWidth="3.6" strokeDasharray="7 5" />
      <polygon points="168,20 198,30 168,40" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      {/* Urgent ticking clock right against the cutoff */}
      <AnalogClockDial
        cx={232}
        cy={106}
        r={42}
        hourAngle={-30}
        minuteAngle={-18}
        secondAngle={0}
        animateSecond={true}
        rimColor="#ef4444"
        sectorStart={330}
        sectorEnd={360}
        sectorFill="rgba(239, 68, 68, 0.25)"
      />
    </VocabSvgCanvas>
  ),

  feedback: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={172} rx={94} ry={8} />
      {/* Student paper in center */}
      <rect x="86" y="26" width="124" height="140" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <line x1="104" y1="50" x2="188" y2="50" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="104" y1="70" x2="192" y2="70" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="102" y="84" width="88" height="12" rx="4" fill="#dcfce7" />
      <line x1="106" y1="90" x2="184" y2="90" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="102" y="110" width="80" height="12" rx="4" fill="#fef3c7" />
      <line x1="106" y1="116" x2="176" y2="116" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="104" y1="140" x2="168" y2="140" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />

      {/* Left green praise comment bubble */}
      <g className="vv-box vv-anim-float">
        <rect x="24" y="54" width="54" height="40" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.3" />
        <polygon points="78,68 92,74 78,80" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" strokeLinejoin="round" />
        <text x="51" y="81" textAnchor="middle" fill="#15803d" fontSize="22" fontWeight="800">+</text>
      </g>

      {/* Right amber suggestion comment bubble */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="224" y="92" width="56" height="44" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2.3" />
        <polygon points="224,108 210,114 224,120" fill="#fef3c7" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="252" cy="110" r="8" fill="#fbbf24" stroke="#b45309" strokeWidth="1.8" />
        <line x1="248" y1="122" x2="256" y2="122" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'get a degree': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={108} ry={8} />
      {/* Ceremonial university presenter arm on left handing rolled degree scroll */}
      <path d="M 18 68 L 96 86 L 90 112 L 18 98 Z" fill="#1e1b4b" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="88" y="84" width="10" height="28" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="106" cy="98" r="11" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Rolled diploma scroll with crimson ribbon in center */}
      <g className="vv-box vv-anim-float">
        <rect x="106" y="80" width="92" height="26" rx="13" fill="#fffbeb" stroke="#1e2f47" strokeWidth="2.5" />
        <ellipse cx="192" cy="93" rx="6" ry="13" fill="#fde68a" stroke="#1e2f47" strokeWidth="2" />
        <rect x="144" y="79" width="12" height="28" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
        <polygon points="146,107 140,126 150,120 158,127 154,107" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      {/* Receiving student on right wearing mortarboard reaching out */}
      <Mortarboard cx={244} cy={52} scale={0.84} />
      <circle cx="244" cy="82" r="15" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="239" cy="81" r="2" fill="#1e2f47" />
      <circle cx="249" cy="81" r="2" fill="#1e2f47" />
      <path d="M 239 87 Q 244 92 249 87" fill="none" stroke="#1e2f47" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M 212 162 C 212 114 276 114 276 162 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Outstretched arm receiving the scroll */}
      <path d="M 224 122 L 186 104" stroke="#1e2f47" strokeWidth="18" strokeLinecap="round" />
      <path d="M 224 122 L 186 104" stroke="#285bcc" strokeWidth="13" strokeLinecap="round" />
      <circle cx="182" cy="102" r="9" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />

      <StarFourPoint cx={152} cy={46} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={118} cy={56} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'give someone feedback on something': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Shared consultation table */}
      <rect x="36" y="138" width="232" height="12" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.3" />

      {/* Mentor / teacher on left pointing to work */}
      <circle cx="74" cy="84" r="15" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="70" cy="83" r="4.5" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="81" cy="83" r="4.5" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 46 138 C 46 106 102 106 102 138 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 94 118 L 130 124" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
      <path d="M 94 118 L 130 124" stroke="#0d9488" strokeWidth="9" strokeLinecap="round" />
      <circle cx="133" cy="124" r="5.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />

      {/* Document on table ("something") being discussed */}
      <rect x="122" y="106" width="60" height="32" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="130" y="114" width="28" height="6" rx="2" fill="#fef08a" />
      <line x1="130" y1="126" x2="172" y2="126" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />

      {/* Constructive spoken speech bubble from mentor */}
      <g className="vv-box vv-anim-float">
        <rect x="100" y="28" width="98" height="46" rx="12" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
        <polygon points="116,74 102,86 128,74" fill="#ffffff" stroke="#285bcc" strokeWidth="2.2" strokeLinejoin="round" />
        <CheckBadge cx={124} cy={51} r={10} fill="#16a34a" />
        <DirectionArrow x1={144} y1={51} x2={166} y2={51} color="#285bcc" width={2.8} head={7} />
        <StarFourPoint cx={180} cy={51} r={8} fill="#fbbf24" />
      </g>

      {/* Attentive student ("someone") listening on right */}
      <circle cx="230" cy="86" r="15" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 202 138 C 202 108 258 108 258 138 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" />
    </VocabSvgCanvas>
  ),

  graduate: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={68} ry={8} />
      {/* Tossed mortarboard high in the air */}
      <g className="vv-box vv-anim-bounce">
        <g transform="rotate(-14 152 38)">
          <Mortarboard cx={152} cy={38} scale={0.96} />
        </g>
      </g>

      {/* Celebratory confetti & sparkles */}
      <StarFourPoint cx={82} cy={44} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={40} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={242} cy={88} r={6} fill="#38bdf8" className="vv-anim-twinkle-3" />
      <rect x="66" y="76" width="10" height="5" rx="2" transform="rotate(28 66 76)" fill="#ef4444" />
      <rect x="214" y="68" width="10" height="5" rx="2" transform="rotate(-32 214 68)" fill="#16a34a" />
      <circle cx="96" cy="64" r="4" fill="#7c3aed" />

      {/* Joyful graduate in academic gown with arms raised */}
      <path d="M 118 122 L 88 78" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
      <path d="M 186 122 L 216 78" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
      <circle cx="86" cy="76" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="218" cy="76" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />

      <circle cx="152" cy="96" r="18" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="146" cy="93" r="2.2" fill="#1e2f47" />
      <circle cx="158" cy="93" r="2.2" fill="#1e2f47" />
      <path d="M 145 100 Q 152 106 159 100" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      {/* Flowing graduation gown + gold V-stole */}
      <path d="M 110 170 L 122 116 L 182 116 L 194 170 Z" fill="#1e2f47" stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="138,116 152,146 166,116 158,116 152,132 146,116" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'meet a deadline': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={112} ry={8} />
      {/* Deadline finish line on right */}
      <line x1="214" y1="22" x2="214" y2="168" stroke="#16a34a" strokeWidth="3.5" strokeDasharray="7 5" />
      <polygon points="214,24 242,34 214,44" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      {/* Clock with green buffer BEFORE 12 o'clock */}
      <AnalogClockDial
        cx={252}
        cy={108}
        r={32}
        hourAngle={-38}
        minuteAngle={-42}
        rimColor="#16a34a"
        sectorStart={318}
        sectorEnd={360}
        sectorFill="rgba(22, 163, 74, 0.28)"
      />

      {/* Completed assignment arriving safely BEFORE the cutoff */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="52" y="54" width="96" height="94" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="68" y1="76" x2="132" y2="76" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="68" y1="94" x2="128" y2="94" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="68" y1="112" x2="118" y2="112" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <CheckBadge cx={128} cy={126} r={14} fill="#16a34a" />
      </g>
      <DirectionArrow x1={156} y1={102} x2={198} y2={102} color="#16a34a" width={4} head={10} />
      <StarFourPoint cx={184} cy={58} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'miss a deadline': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={112} ry={8} />
      {/* Cutoff gate in center -- closed! */}
      <line x1="154" y1="22" x2="154" y2="168" stroke="#ef4444" strokeWidth="3.8" />
      <circle cx="154" cy="96" r="16" fill="#ef4444" stroke="#ffffff" strokeWidth="2.4" />
      <path d="M 148 90 L 160 102 M 160 90 L 148 102" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />

      {/* Unfinished paper stuck behind closed line on left */}
      <rect x="34" y="60" width="88" height="88" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.4" />
      <line x1="50" y1="82" x2="106" y2="82" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="50" y1="100" x2="84" y2="100" stroke="#cbd5e1" strokeWidth="2.2" strokeDasharray="5 4" strokeLinecap="round" />

      {/* Overdue shivering alarm clock PAST 12 o'clock on right */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 196 58 A 12 12 0 0 1 214 50" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <path d="M 264 58 A 12 12 0 0 0 246 50" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <AnalogClockDial
          cx={230}
          cy={102}
          r={40}
          hourAngle={18}
          minuteAngle={65}
          rimColor="#ef4444"
          faceFill="#fff1f2"
          sectorStart={0}
          sectorEnd={65}
          sectorFill="rgba(239, 68, 68, 0.30)"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'pass with flying colors': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={92} ry={8} />
      {/* Vibrant celebratory pennant banners waving from mast */}
      <line x1="78" y1="20" x2="78" y2="164" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <g className="vv-box vv-anim-wave">
        <polygon points="80,24 142,32 80,42" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="80,44 134,52 80,60" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="80,62 126,70 80,78" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      {/* Triumphant 100% / A+ score card + gold ribbon medal */}
      <rect x="116" y="40" width="122" height="124" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="130" y="54" width="94" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <text x="177" y="79" textAnchor="middle" fill="#15803d" fontSize="22" fontWeight="800">100%</text>

      {[106, 124, 142].map((ry) => (
        <g key={ry}>
          <path d={`M 134 ${ry} L 139 ${ry + 5} L 147 ${ry - 4}`} fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="156" y1={ry + 1} x2="218" y2={ry + 1} stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}

      {/* Gold ribbon rosette */}
      <polygon points="228,134 220,164 230,157 238,165 238,134" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="232" cy="128" r="15" fill="#fbbf24" stroke="#b45309" strokeWidth="2.2" />
      <text x="232" y="133" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800">A+</text>

      <StarFourPoint cx={256} cy={46} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={52} cy={96} r={7} fill="#3b82f6" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  quiz: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={78} ry={7} />
      {/* Compact quick 3-item pop-quiz card */}
      <rect x="88" y="34" width="128" height="126" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="88" y="34" width="128" height="26" rx="14" fill="#7c3aed" />
      <rect x="88" y="46" width="128" height="14" fill="#7c3aed" />

      {[0, 1, 2].map((q) => {
        const qy = 78 + q * 26
        return (
          <g key={q}>
            <text x="106" y={qy + 4} textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="800">{q + 1}</text>
            {[0, 1, 2].map((opt) => {
              const picked = (q === 0 && opt === 1) || (q === 1 && opt === 0)
              return (
                <circle
                  key={opt}
                  cx={132 + opt * 26}
                  cy={qy}
                  r="7.5"
                  fill={picked ? '#7c3aed' : '#f1f5f9'}
                  stroke={picked ? '#5b21b6' : '#94a3b8'}
                  strokeWidth="2"
                />
              )
            })}
          </g>
        )
      })}

      {/* Bouncing playful question badge + mini quick timer */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="78" cy="48" r="20" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <text x="78" y="56" textAnchor="middle" fill="#1e2f47" fontSize="23" fontWeight="800">?</text>
      </g>
      <AnalogClockDial cx={232} cy={132} r={22} hourAngle={0} minuteAngle={30} rimColor="#7c3aed" sectorStart={0} sectorEnd={30} sectorFill="rgba(124, 58, 237, 0.25)" />
    </VocabSvgCanvas>
  ),

  'take a test': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Classroom desk surface */}
      <rect x="24" y="16" width="256" height="160" rx="16" fill="#e8d5bd" stroke="#b47b4c" strokeWidth="2.4" />
      {/* Structured test paper centered on desk */}
      <rect x="76" y="26" width="144" height="140" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="94" y1="44" x2="168" y2="44" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />

      {/* Multiple-choice rows + calculation box */}
      {[66, 88, 110].map((ry, i) => (
        <g key={ry}>
          <line x1="94" y1={ry} x2="146" y2={ry} stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
          {[0, 1, 2].map((b) => {
            const active = (i === 0 && b === 2) || (i === 1 && b === 0) || (i === 2 && b === 1)
            return (
              <circle
                key={b}
                cx={164 + b * 18}
                cy={ry}
                r="5.5"
                fill={active ? '#285bcc' : '#ffffff'}
                stroke="#1e2f47"
                strokeWidth="1.8"
              />
            )
          })}
        </g>
      ))}
      <rect x="94" y="126" width="108" height="26" rx="5" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.8" />
      <line x1="104" y1="139" x2="160" y2="139" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />

      {/* Active #2 pencil filling bubble */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '182px 110px' }}>
        <PencilIcon x={182} y={110} angle={-28} len={50} />
      </g>
    </VocabSvgCanvas>
  ),

  'take an exam': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Formal examination hall with large wall clock + proctor + spaced exam desks */}
      <AnalogClockDial cx={152} cy={42} r={24} hourAngle={-60} minuteAngle={0} animateMinute={true} rimColor="#1e2f47" />

      {/* Standing invigilator/proctor at front left */}
      <circle cx="54" cy="58" r="9" fill="#dfa378" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 40 96 C 40 72 68 72 68 96 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2" />

      {/* Spaced formal exam desks in rows */}
      {[
        [68, 128],
        [152, 128],
        [236, 128],
      ].map(([dx, dy], i) => (
        <g key={i}>
          <circle cx={dx} cy={dy - 22} r="11" fill={i === 1 ? '#fbd3b4' : '#cbd5e1'} stroke="#1e2f47" strokeWidth="2.2" />
          <path
            d={`M ${dx - 18} ${dy + 8} C ${dx - 18} ${dy - 10} ${dx + 18} ${dy - 10} ${dx + 18} ${dy + 8} Z`}
            fill={i === 1 ? '#285bcc' : '#94a3b8'}
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
          {/* Individual separated exam desk + thick exam booklet */}
          <rect x={dx - 28} y={dy + 8} width="56" height="8" rx="2.5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
          <line x1={dx - 22} y1={dy + 16} x2={dx - 22} y2={dy + 42} stroke="#85532c" strokeWidth="3" />
          <line x1={dx + 22} y1={dy + 16} x2={dx + 22} y2={dy + 42} stroke="#85532c" strokeWidth="3" />
          <rect x={dx - 14} y={dy - 1} width="28" height="9" rx="1.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Comparing and contrasting (4 terms)
     ======================================================================== */

  'clear distinction': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left zone (cool blue circle) vs Right zone (warm amber triangle) */}
      <rect x="24" y="28" width="116" height="136" rx="14" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.4" />
      <circle cx="82" cy="100" r="28" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 66 86 A 18 18 0 0 1 86 78" fill="none" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" />

      <rect x="164" y="28" width="116" height="136" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />
      <polygon points="222,68 254,126 190,126" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Razor-sharp central boundary + inequality badge */}
      <line x1="152" y1="16" x2="152" y2="176" stroke="#1e2f47" strokeWidth="3.6" strokeLinecap="round" />
      <g className="vv-anim-scan">
        <circle cx="152" cy="96" r="17" fill="#ffffff" stroke="#ef4444" strokeWidth="2.8" />
        <text x="152" y="103" textAnchor="middle" fill="#ef4444" fontSize="20" fontWeight="800">≠</text>
      </g>
    </VocabSvgCanvas>
  ),

  'compare and contrast': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />
      {/* Venn diagram: distinct outer wings + shared center overlap */}
      <circle cx="116" cy="98" r="54" fill="#60a5fa" fillOpacity="0.34" stroke="#285bcc" strokeWidth="2.8" />
      <circle cx="188" cy="98" r="54" fill="#fbbf24" fillOpacity="0.36" stroke="#d97706" strokeWidth="2.8" />
      {/* Highlighted intersection lens */}
      <path
        d="M 152 57.75 A 54 54 0 0 1 152 138.25 A 54 54 0 0 1 152 57.75 Z"
        fill="#4ade80"
        fillOpacity="0.48"
        stroke="#15803d"
        strokeWidth="2.4"
      />

      {/* Contrast markers on outer wings (≠) and Compare marker in overlap (=) */}
      <text x="86" y="105" textAnchor="middle" fill="#1d4ed8" fontSize="22" fontWeight="800">≠</text>
      <text x="218" y="105" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800">≠</text>
      <text x="152" y="105" textAnchor="middle" fill="#14532d" fontSize="22" fontWeight="800">=</text>

      {/* Analytical magnifier hovering above center */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="34" r="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="162" y1="44" x2="171" y2="53" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'polar opposites': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <clipPath id={`${uid}-split`}>
          <rect x="22" y="24" width="260" height="144" rx="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-split)`}>
        {/* Left extreme: blazing solar day */}
        <rect x="22" y="24" width="130" height="144" fill="#fef3c7" />
        <SunWithRays cx={82} cy={82} r={22} rayLen={8} />
        {/* Right extreme: icy midnight moon + frost crystal */}
        <rect x="152" y="24" width="130" height="144" fill="#1e1b4b" />
        <CrescentMoon cx={216} cy={78} r={21} />
        <StarFourPoint cx={248} cy={52} r={6} fill="#38bdf8" className="vv-anim-twinkle" />
      </g>
      <rect x="22" y="24" width="260" height="144" rx="18" fill="none" stroke="#94a3b8" strokeWidth="2.4" />

      {/* 180-degree opposing axis arrows pulling to opposite poles */}
      <line x1="60" y1="142" x2="244" y2="142" stroke="#64748b" strokeWidth="3" />
      <circle cx="152" cy="142" r="5" fill="#ffffff" />
      <DirectionArrow x1={134} y1={142} x2={56} y2={142} color="#ea580c" width={3.8} head={9} className="vv-box vv-anim-slide-left" />
      <DirectionArrow x1={170} y1={142} x2={248} y2={142} color="#38bdf8" width={3.8} head={9} className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'strikingly different': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />
      {/* Four uniform muted gray blocks vs ONE vividly radiant prism star */}
      {[34, 82, 130, 242].map((bx) => (
        <rect
          key={bx}
          x={bx}
          y="78"
          width="36"
          height="58"
          rx="9"
          fill="#cbd5e1"
          stroke="#64748b"
          strokeWidth="2.2"
        />
      ))}

      {/* Strikingly vivid standout gem-star in spot #4 */}
      <circle cx="198" cy="104" r="34" fill="#ec4899" opacity="0.22" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-box vv-anim-heartbeat">
        <polygon
          points="198,56 210,88 242,96 214,114 220,146 198,126 176,146 182,114 154,96 186,88"
          fill="#ec4899"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon points="198,70 205,92 226,98 206,110 198,126 190,110 170,98 191,92" fill="#fbbf24" />
      </g>
      <StarFourPoint cx={228} cy={58} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={168} cy={58} r={6} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
