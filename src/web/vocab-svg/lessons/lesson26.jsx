import React from 'react'
import {
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VV_PALETTE,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

const INK = VV_PALETTE.ink

function CloverFour({ cx, cy, r = 14, stem = true }) {
  const lobe = (deg, fill) => (
    <g key={deg} transform={`rotate(${deg} ${cx} ${cy})`}>
      <path
        d={`M ${cx} ${cy} C ${cx - r * 0.68} ${cy - r * 0.35} ${cx - r * 0.78} ${cy - r * 1.12} ${cx - r * 0.28} ${cy - r * 1.15} C ${cx - r * 0.04} ${cy - r * 1.16} ${cx} ${cy - r * 0.92} ${cx} ${cy - r * 0.84} C ${cx} ${cy - r * 0.92} ${cx + r * 0.04} ${cy - r * 1.16} ${cx + r * 0.28} ${cy - r * 1.15} C ${cx + r * 0.78} ${cy - r * 1.12} ${cx + r * 0.68} ${cy - r * 0.35} ${cx} ${cy} Z`}
        fill={fill}
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <line
        x1={cx}
        y1={cy - r * 0.18}
        x2={cx}
        y2={cy - r * 0.68}
        stroke="#bbf7d0"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </g>
  )
  return (
    <g>
      {stem && (
        <path
          d={`M ${cx} ${cy + 1} Q ${cx + r * 0.15} ${cy + r * 1.05} ${cx + r * 0.55} ${cy + r * 1.45}`}
          stroke="#15803d"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {lobe(0, '#22c55e')}
      {lobe(90, '#16a34a')}
      {lobe(180, '#22c55e')}
      {lobe(270, '#16a34a')}
      <circle cx={cx} cy={cy} r={r * 0.16} fill="#dcfce7" stroke={INK} strokeWidth="1.5" />
    </g>
  )
}

function GearCog({ cx, cy, r = 16, teeth = 8, fill = '#3b82f6', holeFill = '#ffffff', animClass = '' }) {
  return (
    <g
      className={animClass ? `vv-pivot ${animClass}` : undefined}
      style={animClass ? { transformOrigin: `${cx}px ${cy}px` } : undefined}
    >
      {Array.from({ length: teeth }, (_, i) => {
        const deg = (i * 360) / teeth
        return (
          <rect
            key={i}
            x={cx - 3.2}
            y={cy - r - 4}
            width="6.4"
            height="7"
            rx="1.6"
            fill={fill}
            stroke={INK}
            strokeWidth="1.8"
            transform={`rotate(${deg} ${cx} ${cy})`}
          />
        )
      })}
      <circle cx={cx} cy={cy} r={r - 1} fill={fill} stroke={INK} strokeWidth="2" />
      <circle cx={cx} cy={cy} r={r * 0.42} fill={holeFill} stroke={INK} strokeWidth="1.8" />
    </g>
  )
}

function HeartGlyph({ cx, cy, r = 12, fill = '#fb7185', stroke = INK }) {
  return (
    <path
      d={`M ${cx} ${cy + r * 0.85} C ${cx - r * 1.35} ${cy + r * 0.05} ${cx - r * 1.2} ${cy - r * 0.95} ${cx - r * 0.5} ${cy - r * 0.95} C ${cx - r * 0.14} ${cy - r * 0.95} ${cx} ${cy - r * 0.62} ${cx} ${cy - r * 0.46} C ${cx} ${cy - r * 0.62} ${cx + r * 0.14} ${cy - r * 0.95} ${cx + r * 0.5} ${cy - r * 0.95} C ${cx + r * 1.2} ${cy - r * 0.95} ${cx + r * 1.35} ${cy + r * 0.05} ${cx} ${cy + r * 0.85} Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  )
}

function QuestionGlyph({ cx, cy, scale = 1, color = INK }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <path
        d="M -5 -7 C -5 -12 5 -12 5 -6 C 5 -2 0 -1 0 3"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="0" cy="9" r="2" fill={color} />
    </g>
  )
}

function ExclaimGlyph({ cx, cy, scale = 1, color = INK }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <line x1="0" y1="-9" x2="0" y2="2.5" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="0" cy="8.5" r="2.1" fill={color} />
    </g>
  )
}

function PersonBust({
  cx,
  cy,
  shirt = '#3b82f6',
  hair = '#1e2f47',
  skin = '#fbd3b4',
  dir = 1,
  mood = 'calm',
  scale = 1,
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${dir * scale} ${scale})`}>
      {/* Torso */}
      <path
        d="M -26 42 C -26 20 -15 14 0 14 C 15 14 26 20 26 42 Z"
        fill={shirt}
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M -8 15 L 0 24 L 8 15" fill="#ffffff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Neck */}
      <rect x="-5.5" y="4" width="11" height="12" rx="4" fill={skin} stroke={INK} strokeWidth="2" />
      {/* Ear */}
      <circle cx="-15" cy="-7" r="4.2" fill={skin} stroke={INK} strokeWidth="1.9" />
      {/* Head */}
      <circle cx="0" cy="-9" r="16.5" fill={skin} stroke={INK} strokeWidth="2.3" />
      {/* Hair */}
      <path
        d="M -16.5 -10 C -17 -24 -6 -28 5 -26 C 14 -25 18 -18 16.5 -11 C 11 -16 4 -17 -4 -16 C -10 -15 -13 -12 -16.5 -10 Z"
        fill={hair}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Facial expression facing +x */}
      {mood === 'closed' ? (
        <path d="M 3 -9 Q 7 -6 11 -9" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      ) : mood === 'skeptical' ? (
        <g>
          <line x1="2" y1="-13.5" x2="10" y2="-11.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="6.5" cy="-8.5" r="1.9" fill={INK} />
        </g>
      ) : mood === 'sneaky' ? (
        <g>
          <line x1="2" y1="-12" x2="11" y2="-13" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="8" cy="-8.5" rx="2.4" ry="1.4" fill={INK} />
        </g>
      ) : mood === 'surprised' ? (
        <g>
          <path d="M 3 -14 Q 7 -17 11 -14" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="7" cy="-8.5" r="2.4" fill={INK} />
        </g>
      ) : (
        <circle cx="6.5" cy="-9" r="2" fill={INK} />
      )}

      {mood === 'happy' || mood === 'calm' ? (
        <path d="M 3 -1.5 Q 8 2.5 12 -1.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      ) : mood === 'skeptical' ? (
        <line x1="3" y1="-1" x2="11" y2="-2.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      ) : mood === 'worried' ? (
        <path d="M 3 0.5 Q 7.5 -3 12 0.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      ) : mood === 'surprised' || mood === 'shout' ? (
        <ellipse cx="8.5" cy="-1" rx="3.2" ry="3.8" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      ) : (
        <path d="M 4 -1 Q 8 1.5 11 -1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      )}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Beliefs, luck, wishes, and omens (11 terms)
     ======================================================================== */

  'belief / beliefs (plural)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <GroundShadow cx={82} cy={166} rx={46} ry={7} />
      <GroundShadow cx={220} cy={166} rx={54} ry={7} />

      {/* Soft center divider */}
      <line x1="152" y1="24" x2="152" y2="168" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" />

      {/* Left: Singular core belief (1 radiant conviction star inside halo) */}
      <circle cx="82" cy="84" r="42" fill={`url(#${uid}-glow)`} />
      <circle cx="82" cy="84" r="32" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
      <g className="vv-box vv-anim-float">
        <polygon
          points="82,60 89,76 106,76 92,86 97,103 82,93 67,103 72,86 58,76 75,76"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
      <rect x="66" y="132" width="32" height="22" rx="11" fill="#285bcc" stroke={INK} strokeWidth="2" />
      <text x="82" y="147" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">1</text>

      {/* Right: Plural beliefs (3 distinct conviction emblems orbiting together) */}
      <circle cx="220" cy="84" r="44" fill="#eef4ff" stroke="#7c3aed" strokeWidth="2.2" strokeDasharray="6 4" />
      <g className="vv-box vv-anim-float">
        <circle cx="220" cy="54" r="16" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <StarFourPoint cx={220} cy={54} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="194" cy="100" r="16" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <HeartGlyph cx={194} cy={100} r={7.5} fill="#fb7185" />
      </g>
      <g className="vv-box vv-anim-float">
        <circle cx="246" cy="100" r="16" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <polygon points="246,90 253,100 246,110 239,100" fill="#14b8a6" stroke={INK} strokeWidth="1.8" />
      </g>
      <rect x="200" y="132" width="40" height="22" rx="11" fill="#7c3aed" stroke={INK} strokeWidth="2" />
      <text x="220" y="147" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">3+</text>
    </VocabSvgCanvas>
  ),

  'believe in something': (uid) => (
    <VocabSvgCanvas bg="#eef6ff">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <GroundShadow cx={82} cy={166} rx={44} ry={8} />
      {/* Warm beam of faith from heart to guiding ideal */}
      <polygon points="92,126 206,36 244,82 104,142" fill={`url(#${uid}-beam)`} />
      <path
        d="M 102 126 Q 154 96 198 68"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />

      {/* Person with glowing heart of faith */}
      <PersonBust cx={78} cy={120} shirt="#285bcc" hair="#1e2f47" dir={1} mood="happy" />
      <g className="vv-box vv-anim-heartbeat">
        <HeartGlyph cx={90} cy={138} r={9.5} fill="#fb7185" />
      </g>

      {/* Luminous guiding ideal / star-orb in sky */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '222px 58px' }}>
        <circle cx="222" cy="58" r="36" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 5" />
      </g>
      <g className="vv-box vv-anim-float">
        <circle cx="222" cy="58" r="24" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <polygon
          points="222,39 227,51 240,51 230,59 234,72 222,64 210,72 214,59 204,51 217,51"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
      <StarFourPoint cx={180} cy={38} r={6} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={84} r={6.5} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'set of beliefs': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />
      {/* Ornate bound codex / tablet framing 4 core principles as one unified set */}
      <rect x="64" y="24" width="176" height="140" rx="16" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <rect x="72" y="32" width="160" height="124" rx="11" fill="#f8fafc" stroke="#c4b5fd" strokeWidth="1.8" />

      {/* Top golden clasp binding the set */}
      <rect x="128" y="16" width="48" height="16" rx="8" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
      <StarFourPoint cx={152} cy={24} r={5.5} fill="#ffffff" className="vv-anim-twinkle" />

      {/* 2x2 Grid of 4 distinct principle tiles */}
      {/* Tile 1: Scales of fairness */}
      <rect x="82" y="42" width="64" height="48" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.8" />
      <line x1="114" y1="50" x2="114" y2="82" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="96" y1="58" x2="132" y2="58" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 92 70 L 100 70 L 96 60 Z" fill="#3b82f6" stroke={INK} strokeWidth="1.6" />
      <path d="M 128 70 L 136 70 L 132 60 Z" fill="#3b82f6" stroke={INK} strokeWidth="1.6" />

      {/* Tile 2: Heart of compassion */}
      <rect x="158" y="42" width="64" height="48" rx="8" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.8" />
      <HeartGlyph cx={190} cy={66} r={11} fill="#fb7185" />

      {/* Tile 3: Green leaf of life/growth */}
      <rect x="82" y="98" width="64" height="48" rx="8" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.8" />
      <path
        d="M 102 132 C 100 112 116 106 128 110 C 126 124 116 134 102 132 Z"
        fill="#22c55e"
        stroke={INK}
        strokeWidth="2"
      />
      <line x1="102" y1="132" x2="122" y2="115" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />

      {/* Tile 4: Sun/flame of truth */}
      <rect x="158" y="98" width="64" height="48" rx="8" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.8" />
      <circle cx="190" cy="122" r="11" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <circle cx="190" cy="122" r="4.5" fill="#fef9c3" />

      {/* Outer bracket handles indicating a cohesive set */}
      <path d="M 54 44 L 46 44 L 46 144 L 54 144" fill="none" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 250 44 L 258 44 L 258 144 L 250 144" fill="none" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'unshakable belief': () => (
    <VocabSvgCanvas bg="#eaf2fb">
      {/* Bedrock earth base with deep roots/anchors */}
      <path d="M 0 148 L 304 148 L 304 192 L 0 192 Z" fill="#cbd5e1" />
      <path d="M 0 148 L 304 148" stroke={INK} strokeWidth="2.4" />
      {/* Deep anchor roots holding monolith immovable */}
      <path d="M 164 148 L 146 178 M 184 148 L 184 182 M 204 148 L 222 178" stroke="#475569" strokeWidth="4" strokeLinecap="round" />

      {/* Fierce wind gusts & crashing waves from the left */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 22 58 L 116 58 A 8 8 0 1 0 108 46" fill="none" stroke="#3b82f6" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 16 86 L 122 86" fill="none" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 28 112 L 114 112 A 7 7 0 1 1 106 124" fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Splash droplets bouncing off the rock harmlessly */}
      <circle cx="132" cy="72" r="3.5" fill="#60a5fa" className="vv-box vv-anim-bounce" />
      <circle cx="128" cy="100" r="4" fill="#3b82f6" className="vv-box vv-anim-float" />

      {/* Unshakable granite monolith + steadfast golden beacon */}
      <polygon
        points="142,148 156,48 212,48 228,148"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <polygon points="156,48 184,48 174,148 142,148" fill="#94a3b8" />
      <polygon
        points="142,148 156,48 212,48 228,148"
        fill="none"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Steadfast golden star-shield emblem carved in stone */}
      <circle cx="185" cy="98" r="18" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      <polygon
        points="185,84 189,93 199,93 191,99 194,109 185,103 176,109 179,99 171,93 181,93"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Beacon crown at top */}
      <StarFourPoint cx={184} cy={30} r={11} fill="#fbbf24" className="vv-anim-rays" />
    </VocabSvgCanvas>
  ),

  'bad omen': () => (
    <VocabSvgCanvas bg="#dfe6f2">
      {/* Ominous dark storm clouds */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 46 66 A 22 20 0 0 1 84 48 A 28 24 0 0 1 138 52 A 20 18 0 0 1 164 68 Z"
          fill="#475569"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </g>
      {/* Jagged amber warning lightning bolt */}
      <g className="vv-box vv-anim-shiver">
        <polygon
          points="106,68 90,98 105,98 94,128 124,90 108,90 120,68"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>

      {/* Bare crooked tree branch from right */}
      <path
        d="M 304 142 L 166 130 L 136 142 M 214 134 L 194 114"
        fill="none"
        stroke="#451a03"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Perched dark raven silhouette facing left with glowing amber eye */}
      <g>
        {/* Tail feathers */}
        <polygon points="236,126 262,146 248,152 228,132" fill="#1e293b" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        {/* Body & folded wing */}
        <ellipse cx="218" cy="110" rx="22" ry="16" transform="rotate(18 218 110)" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
        <path d="M 206 104 Q 226 102 234 120" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        {/* Head & sharp beak */}
        <circle cx="198" cy="92" r="12" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
        <polygon points="187,90 170,95 188,98" fill="#334155" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="194" cy="90" r="3" fill="#f59e0b" />
        {/* Claws on branch */}
        <line x1="212" y1="124" x2="210" y2="134" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="222" y1="125" x2="220" y2="135" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Red-amber caution omen triangle */}
      <g className="vv-box vv-anim-float">
        <polygon points="56,112 76,148 36,148" fill="#fef3c7" stroke="#dc2626" strokeWidth="2.4" strokeLinejoin="round" />
        <ExclaimGlyph cx={56} cy={135} scale={0.85} color="#dc2626" />
      </g>
    </VocabSvgCanvas>
  ),

  'beginner’s luck': () => (
    <VocabSvgCanvas bg="#f2fbf6">
      <GroundShadow cx={214} cy={168} rx={48} ry={8} />
      <GroundShadow cx={78} cy={168} rx={40} ry={7} />

      {/* Novice wakaba-style green-and-yellow V-leaf badge on left */}
      <g className="vv-box vv-anim-float">
        <polygon
          points="56,52 80,68 80,118 56,102"
          fill="#facc15"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <polygon
          points="104,52 80,68 80,118 104,102"
          fill="#22c55e"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <rect x="62" y="130" width="36" height="22" rx="11" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <text x="80" y="145" textAnchor="middle" fill={INK} fontSize="11.5" fontWeight="800">#1</text>
      </g>

      {/* Target board on right with dead-center bullseye hit! */}
      <line x1="192" y1="132" x2="178" y2="168" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="236" y1="132" x2="250" y2="168" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="214" cy="96" r="50" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <circle cx="214" cy="96" r="38" fill="#3b82f6" stroke={INK} strokeWidth="2" />
      <circle cx="214" cy="96" r="25" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <circle cx="214" cy="96" r="12" fill="#fbbf24" stroke={INK} strokeWidth="2" />

      {/* Pulse ring on bullseye */}
      <circle cx="214" cy="96" r="16" fill="none" stroke="#fbbf24" strokeWidth="2.8" className="vv-box vv-anim-pulse-ring" />

      {/* Arrow striking dead center */}
      <line x1="134" y1="62" x2="214" y2="96" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="134,62 146,60 142,67" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
      <polygon points="130,66 142,65 138,72" fill="#ef4444" stroke={INK} strokeWidth="1.6" />

      {/* Lucky four-leaf clover & sparkles */}
      <CloverFour cx={154} cy={136} r={12} />
      <StarFourPoint cx={258} cy={44} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={166} cy={42} r={6} fill="#22c55e" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'good omen': () => (
    <VocabSvgCanvas bg="#eaf6ff">
      {/* Radiant morning sun */}
      <SunWithRays cx={248} cy={48} r={20} rayLen={8} />

      {/* Multi-band auspicious rainbow arch */}
      <path d="M 34 152 A 110 102 0 0 1 254 152" fill="none" stroke="#fb7185" strokeWidth="8" strokeLinecap="round" />
      <path d="M 42 152 A 102 94 0 0 1 246 152" fill="none" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" />
      <path d="M 50 152 A 94 86 0 0 1 238 152" fill="none" stroke="#34d399" strokeWidth="8" strokeLinecap="round" />
      <path d="M 58 152 A 86 78 0 0 1 230 152" fill="none" stroke="#60a5fa" strokeWidth="8" strokeLinecap="round" />

      {/* Fluffy white clouds anchoring rainbow */}
      <path
        d="M 18 162 A 16 14 0 0 1 44 146 A 20 18 0 0 1 82 148 A 14 13 0 0 1 100 162 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M 198 162 A 15 14 0 0 1 224 148 A 20 18 0 0 1 262 148 A 14 13 0 0 1 282 162 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Graceful white dove carrying olive sprig */}
      <g className="vv-box vv-anim-float">
        {/* Back wing */}
        <path d="M 142 96 Q 124 64 152 62 Q 158 80 150 96 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        {/* Dove body */}
        <path
          d="M 116 112 Q 134 108 144 96 C 156 88 172 90 176 100 C 178 108 166 118 146 118 L 122 126 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Front wing */}
        <path d="M 146 102 Q 132 72 164 68 Q 168 88 156 104 Z" fill="#ffffff" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <circle cx="168" cy="97" r="2" fill={INK} />
        <polygon points="176,97 185,99 176,102" fill="#f59e0b" stroke={INK} strokeWidth="1.5" />
        {/* Green olive branch in beak */}
        <path d="M 182 100 Q 198 106 208 98" fill="none" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="194" cy="98" rx="5" ry="2.8" transform="rotate(-25 194 98)" fill="#22c55e" stroke={INK} strokeWidth="1.4" />
        <ellipse cx="204" cy="103" rx="5" ry="2.8" transform="rotate(20 204 103)" fill="#22c55e" stroke={INK} strokeWidth="1.4" />
      </g>

      <StarFourPoint cx={96} cy={52} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={46} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'knock on wood / touch wood (UK)': () => (
    <VocabSvgCanvas bg="#fdf8f0">
      <GroundShadow cx={166} cy={166} rx={96} ry={9} />

      {/* Warm oak wood plank block with grain rings */}
      <rect x="64" y="114" width="184" height="46" rx="8" fill="#c68b59" stroke={INK} strokeWidth="2.5" />
      <rect x="64" y="114" width="184" height="12" rx="5" fill="#dfab7d" stroke={INK} strokeWidth="2" />
      {/* Wood grain lines & knot */}
      <path d="M 82 138 Q 124 132 164 138 T 232 136" fill="none" stroke="#85532c" strokeWidth="2" strokeLinecap="round" />
      <path d="M 88 149 Q 134 145 178 150" fill="none" stroke="#85532c" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="206" cy="142" rx="14" ry="6" fill="#a46b3d" stroke="#85532c" strokeWidth="1.8" />

      {/* Acoustic knock ripples at impact point (162, 114) */}
      <circle cx="162" cy="108" r="18" fill="none" stroke="#f59e0b" strokeWidth="2.5" className="vv-box vv-anim-pulse-ring" />
      <line x1="138" y1="96" x2="128" y2="86" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="186" y1="96" x2="196" y2="86" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />

      {/* Knocking hand / curled knuckles rapping downward onto wood */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '86px 58px' }}>
        {/* Cuff / sleeve */}
        <rect x="54" y="42" width="36" height="26" rx="6" transform="rotate(18 72 55)" fill="#285bcc" stroke={INK} strokeWidth="2.3" />
        {/* Forearm & curled fist knocking */}
        <path
          d="M 86 50 L 146 72 C 162 76 170 88 166 102 C 162 110 146 112 134 106 L 122 98 L 80 72 Z"
          fill="#fbd3b4"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Knuckle ridges */}
        <path d="M 148 84 Q 156 88 152 96 M 138 88 Q 146 92 142 100" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Lucky clover charm floating up */}
      <g className="vv-box vv-anim-float">
        <CloverFour cx={232} cy={64} r={12} />
      </g>
      <StarFourPoint cx={196} cy={48} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'make a wish': (uid) => (
    <VocabSvgCanvas bg="#102042">
      <defs>
        <linearGradient id={`${uid}-trail`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Night sky crescent moon & twinkling stars */}
      <CrescentMoon cx={56} cy={46} r={18} />
      <StarFourPoint cx={112} cy={32} r={5.5} fill="#fde68a" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={88} r={6} fill="#fde68a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={42} cy={96} r={5} fill="#93c5fd" className="vv-anim-twinkle-3" />

      {/* Streaking shooting star across sky */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 122 52 L 226 30 L 224 38 Z" fill={`url(#${uid}-trail)`} />
        <polygon
          points="232,20 236,30 247,30 238,36 241,46 232,40 223,46 226,36 217,30 228,30"
          fill="#fef08a"
          stroke="#f59e0b"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>

      {/* Serene person with closed eyes and clasped wishing hands */}
      <PersonBust cx={148} cy={138} shirt="#6366f1" hair="#0f172a" skin="#fbd3b4" dir={1} mood="closed" />
      {/* Clasped hands near chin */}
      <path
        d="M 164 146 C 164 130 178 126 182 138 C 185 148 172 156 164 146 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.1"
      />
      {/* Rising golden wish mote */}
      <g className="vv-box vv-anim-float">
        <circle cx="192" cy="106" r="12" fill="#fbbf24" opacity="0.26" />
        <StarFourPoint cx={192} cy={106} r={8.5} fill="#fef08a" />
      </g>
    </VocabSvgCanvas>
  ),

  'pure luck': () => (
    <VocabSvgCanvas bg="#f4fbf7">
      <GroundShadow cx={152} cy={168} rx={92} ry={9} />

      {/* Golden upright horseshoe at center catching good fortune */}
      <path
        d="M 112 52 L 112 104 A 40 40 0 0 0 192 104 L 192 52 L 176 52 L 176 102 A 24 24 0 0 1 128 102 L 128 52 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {[68, 86, 102].map((py) => (
        <g key={py}>
          <circle cx="120" cy={py} r="2.2" fill="#92400e" />
          <circle cx="184" cy={py} r="2.2" fill="#92400e" />
        </g>
      ))}

      {/* Four-leaf clover nestled inside the horseshoe */}
      <CloverFour cx={152} cy={92} r={14} />

      {/* Pair of tumbling ivory dice both showing 6s */}
      <g className="vv-box vv-anim-bounce">
        <g transform="rotate(-14 68 118)">
          <rect x="44" y="94" width="46" height="46" rx="9" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
          {[-11, 0, 11].map((dy) => (
            <g key={dy}>
              <circle cx="57" cy={117 + dy} r="3.4" fill={INK} />
              <circle cx="77" cy={117 + dy} r="3.4" fill={INK} />
            </g>
          ))}
        </g>
      </g>

      <g className="vv-box vv-anim-float">
        <g transform="rotate(16 236 118)">
          <rect x="213" y="95" width="46" height="46" rx="9" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
          {[-11, 0, 11].map((dy) => (
            <g key={dy}>
              <circle cx="226" cy={118 + dy} r="3.4" fill="#dc2626" />
              <circle cx="246" cy={118 + dy} r="3.4" fill="#dc2626" />
            </g>
          ))}
        </g>
      </g>

      <StarFourPoint cx={82} cy={46} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={44} r={8.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={152} cy={30} r={7} fill="#22c55e" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'stroke of luck': (uid) => (
    <VocabSvgCanvas bg="#eef8ff">
      <defs>
        <radialGradient id={`${uid}-pearl`} cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={72} ry={9} />

      {/* Silver-lined cloud at top */}
      <path
        d="M 88 52 A 20 18 0 0 1 124 34 A 28 22 0 0 1 180 34 A 20 18 0 0 1 216 52 Z"
        fill="#ffffff"
        stroke="#64748b"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />

      {/* Bright golden-emerald lightning "stroke" of fortune striking downward */}
      <g className="vv-box vv-anim-dawn-glow">
        <polygon
          points="158,50 134,88 153,88 138,122 178,78 157,78 172,50"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Popped-open oyster shell revealing a huge luminous golden pearl & clover */}
      {/* Upper open shell lid */}
      <path
        d="M 100 136 C 96 102 142 94 166 116 L 108 140 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Lower shell bowl */}
      <path
        d="M 96 142 C 106 168 198 168 208 142 C 180 132 124 132 96 142 Z"
        fill="#e2e8f0"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Radiant treasure pearl + luck burst */}
      <circle cx="152" cy="132" r="22" fill="none" stroke="#fbbf24" strokeWidth="2.5" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="132" r="15" fill={`url(#${uid}-pearl)`} stroke={INK} strokeWidth="2.2" />

      <g className="vv-box vv-anim-float">
        <CloverFour cx={224} cy={104} r={11} />
      </g>
      <StarFourPoint cx={82} cy={98} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={228} cy={66} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Doubts, evidence, and opinions (13 terms)
     ======================================================================== */

  advice: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={74} cy={168} rx={40} ry={7} />
      <GroundShadow cx={232} cy={168} rx={40} ry={7} />

      {/* Wise mentor on left with glasses */}
      <PersonBust cx={72} cy={124} shirt="#0d9488" hair="#64748b" dir={1} mood="calm" />
      <circle cx="80" cy="115" r="5" fill="none" stroke={INK} strokeWidth="1.8" />

      {/* Listener on right receiving clarity */}
      <PersonBust cx={232} cy={124} shirt="#3b82f6" hair="#1e2f47" dir={-1} mood="happy" />

      {/* Mentor speech bubble holding glowing lightbulb + green signpost arrow */}
      <g className="vv-box vv-anim-float">
        <rect x="104" y="30" width="98" height="68" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <polygon points="116,98 102,110 130,98" fill="#ffffff" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <line x1="117" y1="98" x2="129" y2="98" stroke="#ffffff" strokeWidth="3" />

        {/* Glowing bulb inside advice bubble */}
        <circle cx="134" cy="60" r="14" fill="#fde047" stroke={INK} strokeWidth="2" />
        <rect x="129" y="73" width="10" height="6" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="1.7" />
        <DirectionArrow x1={156} y1={64} x2={188} y2={64} color="#16a34a" width={3.4} head={8} />
      </g>

      {/* Dawning spark above listener */}
      <StarFourPoint cx={232} cy={78} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  agree: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />

      {/* Two facing people in harmony */}
      <PersonBust cx={78} cy={122} shirt="#285bcc" hair="#1e2f47" dir={1} mood="happy" />
      <PersonBust cx={226} cy={122} shirt="#0d9488" hair="#78350f" dir={-1} mood="happy" />

      {/* Warm handshake at center */}
      <path d="M 102 142 L 138 142" stroke={INK} strokeWidth="15" strokeLinecap="round" />
      <path d="M 102 142 L 138 142" stroke="#285bcc" strokeWidth="10.5" strokeLinecap="round" />
      <path d="M 202 142 L 166 142" stroke={INK} strokeWidth="15" strokeLinecap="round" />
      <path d="M 202 142 L 166 142" stroke="#0d9488" strokeWidth="10.5" strokeLinecap="round" />
      <ellipse cx="152" cy="142" rx="16" ry="10" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <path d="M 145 139 L 158 139 M 145 144 L 158 144" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />

      {/* Unified green agreement badge with checkmark */}
      <circle cx="152" cy="58" r="32" fill="none" stroke="#22c55e" strokeWidth="2.5" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="58" r="26" fill="#22c55e" stroke={INK} strokeWidth="2.4" />
        <path
          d="M 140 58 L 149 67 L 166 49"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <path d="M 102 92 Q 118 72 128 66" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeDasharray="4 4" />
      <path d="M 202 92 Q 186 72 176 66" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeDasharray="4 4" />
    </VocabSvgCanvas>
  ),

  disagree: () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={74} cy={168} rx={42} ry={7} />
      <GroundShadow cx={230} cy={168} rx={42} ry={7} />

      {/* Two speakers clashing with opposite stances */}
      <PersonBust cx={70} cy={124} shirt="#285bcc" hair="#1e2f47" dir={1} mood="skeptical" />
      <PersonBust cx={234} cy={124} shirt="#ef4444" hair="#451a03" dir={-1} mood="skeptical" />

      {/* Left speech bubble: Blue circle / Plus */}
      <rect x="76" y="34" width="56" height="44" rx="11" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      <polygon points="90,78 82,90 102,78" fill="#dbeafe" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="94" y1="56" x2="114" y2="56" stroke="#1d4ed8" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="104" y1="46" x2="104" y2="66" stroke="#1d4ed8" strokeWidth="3.6" strokeLinecap="round" />

      {/* Right speech bubble: Coral cross / X */}
      <rect x="172" y="34" width="56" height="44" rx="11" fill="#fee2e2" stroke={INK} strokeWidth="2.2" />
      <polygon points="214,78 222,90 202,78" fill="#fee2e2" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="191" y1="47" x2="209" y2="65" stroke="#dc2626" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="209" y1="47" x2="191" y2="65" stroke="#dc2626" strokeWidth="3.6" strokeLinecap="round" />

      {/* Jagged clash lightning rift down the center */}
      <g className="vv-box vv-anim-shiver">
        <polyline
          points="152,22 142,52 160,68 144,98 158,118 148,154"
          fill="none"
          stroke="#f97316"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  evidence: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />

      {/* Yellow numbered forensic evidence marker tent (#1) on left */}
      <polygon points="40,152 62,96 84,152" fill="#facc15" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="84,152 62,96 96,144" fill="#eab308" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <text x="62" y="138" textAnchor="middle" fill={INK} fontSize="16" fontWeight="900">1</text>

      {/* Sealed evidence folder / fingerprint card */}
      <rect x="112" y="32" width="128" height="122" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="112" y="32" width="128" height="20" rx="10" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <line x1="126" y1="68" x2="164" y2="68" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="126" y1="80" x2="154" y2="80" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Concentric fingerprint whorl */}
      <g transform="translate(184 106)">
        <path d="M -18 8 A 18 22 0 1 1 18 8" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M -13 10 A 13 16 0 1 1 13 10" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M -8 10 A 8 10 0 1 1 8 10" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="0" y1="-4" x2="0" y2="10" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Magnifying glass inspecting clue */}
      <g className="vv-box vv-anim-wave">
        <line x1="214" y1="128" x2="256" y2="162" stroke="#85532c" strokeWidth="8" strokeLinecap="round" />
        <circle cx="192" cy="108" r="30" fill="#38bdf8" fillOpacity="0.18" stroke={INK} strokeWidth="3.5" />
        <path d="M 174 92 A 20 20 0 0 1 198 86" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  fact: () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Solid stone/steel verification plaque showing objective mathematical truth (1 + 1 = 2) */}
      <rect x="44" y="34" width="168" height="114" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <rect x="52" y="42" width="152" height="98" rx="9" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />

      <text x="128" y="88" textAnchor="middle" fill={INK} fontSize="26" fontWeight="900">
        1 + 1 = 2
      </text>

      {/* Precision spirit level bar at bottom proving exact dead-center balance */}
      <rect x="72" y="108" width="112" height="18" rx="9" fill="#dcfce7" stroke={INK} strokeWidth="2" />
      <line x1="118" y1="108" x2="118" y2="126" stroke={INK} strokeWidth="1.8" />
      <line x1="138" y1="108" x2="138" y2="126" stroke={INK} strokeWidth="1.8" />
      <ellipse cx="128" cy="117" rx="7" ry="5" fill="#22c55e" stroke={INK} strokeWidth="1.6" />

      {/* Verified emerald shield seal overlapping right edge */}
      <path
        d="M 228 60 L 264 72 L 264 106 C 264 130 246 146 228 154 C 210 146 192 130 192 106 L 192 72 Z"
        fill="#16a34a"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 214 106 L 224 116 L 244 94"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'have a sneaking suspicion': () => (
    <VocabSvgCanvas bg="#f4f5fb">
      <GroundShadow cx={92} cy={168} rx={48} ry={8} />

      {/* Person casting sidelong detective glance with connected arm & hand on chin */}
      <PersonBust cx={90} cy={124} shirt="#4f46e5" hair="#1e2f47" dir={1} mood="sneaky" scale={1.08} />
      <path d="M 90 152 Q 102 146 104 130" fill="none" stroke={INK} strokeWidth="10.5" strokeLinecap="round" />
      <path d="M 90 152 Q 102 146 104 130" fill="none" stroke="#4f46e5" strokeWidth="6" strokeLinecap="round" />
      <circle cx="104" cy="128" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

      {/* Thought trail bubbles */}
      <circle cx="128" cy="96" r="4.5" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
      <circle cx="142" cy="84" r="7" fill="#ffffff" stroke={INK} strokeWidth="2" />

      {/* Large thought cloud where a shadowy cat/fox silhouette tiptoes with a glowing ? */}
      <path
        d="M 156 84 A 22 20 0 0 1 184 52 A 28 24 0 0 1 242 52 A 22 20 0 0 1 268 84 A 20 18 0 0 1 244 112 L 178 112 A 20 18 0 0 1 156 84 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <g className="vv-box vv-anim-slide-right">
        {/* Tiptoeing sneaky cat silhouette + ? tail */}
        <ellipse cx="206" cy="88" rx="16" ry="9" fill="#334155" />
        <circle cx="222" cy="79" r="8" fill="#334155" />
        <polygon points="217,73 219,65 224,72" fill="#334155" />
        <polygon points="223,72 228,65 229,74" fill="#334155" />
        <circle cx="225" cy="78" r="1.8" fill="#fbbf24" />
        <path d="M 190 88 C 180 86 180 72 188 72" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      </g>
      <QuestionGlyph cx={246} cy={76} scale={0.95} color="#d97706" />
    </VocabSvgCanvas>
  ),

  'have serious doubts': () => (
    <VocabSvgCanvas bg="#eef2f9">
      <GroundShadow cx={218} cy={168} rx={46} ry={8} />

      {/* Shaky cracked claim card on left being doubted */}
      <rect x="34" y="64" width="84" height="86" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="6 4" />
      <polyline points="50,126 68,108 82,116 102,84" fill="none" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
      <polyline points="74,64 68,86 78,98 70,122" fill="none" stroke="#cbd5e1" strokeWidth="2" />

      {/* Skeptical person on right with folded arms & heavy dark question-mark cloud */}
      <PersonBust cx={218} cy={124} shirt="#334155" hair="#1e2f47" dir={-1} mood="skeptical" scale={1.05} />
      {/* Folded arms */}
      <rect x="192" y="142" width="52" height="13" rx="6.5" fill="#475569" stroke={INK} strokeWidth="2" />

      {/* Heavy dark doubt cloud hovering above their head */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 154 64 A 18 16 0 0 1 182 44 A 26 22 0 0 1 236 42 A 20 18 0 0 1 268 64 Z"
          fill="#475569"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <QuestionGlyph cx={186} cy={48} scale={0.85} color="#fde047" />
        <QuestionGlyph cx={212} cy={42} scale={1.05} color="#ffffff" />
        <QuestionGlyph cx={238} cy={48} scale={0.85} color="#fde047" />
      </g>
    </VocabSvgCanvas>
  ),

  'have serious misgivings': () => (
    <VocabSvgCanvas bg="#f7f4fb">
      {/* Precipice / threshold edge on the right */}
      <path d="M 0 156 L 166 156 L 166 192 L 0 192 Z" fill="#dbe5f2" />
      <line x1="0" y1="156" x2="166" y2="156" stroke={INK} strokeWidth="2.5" />
      {/* Shaky dotted plank stretching over a dark gap */}
      <line x1="166" y1="158" x2="284" y2="162" stroke="#b47b4c" strokeWidth="5" strokeDasharray="10 7" strokeLinecap="round" />

      {/* Hesitant person leaning back from threshold with knotted stomach/heart dread */}
      <PersonBust cx={108} cy={114} shirt="#7c3aed" hair="#1e2f47" dir={1} mood="worried" />
      {/* Tangled worry swirl on chest */}
      <g className="vv-box vv-anim-shiver">
        <circle cx="114" cy="138" r="11" fill="#ede9fe" stroke={INK} strokeWidth="1.8" />
        <path
          d="M 108 138 C 108 131 120 131 120 138 C 120 144 110 144 112 136"
          fill="none"
          stroke="#dc2626"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>

      {/* Pulsing amber warning sign ahead */}
      <g className="vv-box vv-anim-bounce">
        <polygon points="228,62 258,114 198,114" fill="#fef3c7" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <ExclaimGlyph cx={228} cy={96} scale={1.15} color="#d97706" />
      </g>
    </VocabSvgCanvas>
  ),

  opinion: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={44} ry={7} />

      {/* Central 3D cylinder on pedestal (looks like a square from side, circle from top!) */}
      <rect x="132" y="136" width="40" height="26" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <path
        d="M 134 86 L 134 126 A 18 7 0 0 0 170 126 L 170 86 Z"
        fill="#a78bfa"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <ellipse cx="152" cy="86" rx="18" ry="7" fill="#c4b5fd" stroke={INK} strokeWidth="2.2" />

      {/* Left observer + speech bubble seeing a BLUE SQUARE */}
      <PersonBust cx={54} cy={130} shirt="#285bcc" hair="#1e2f47" dir={1} mood="calm" scale={0.88} />
      <g className="vv-box vv-anim-float">
        <rect x="34" y="32" width="66" height="48" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <polygon points="56,80 48,92 68,80" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="53" y="42" width="28" height="28" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="2" />
      </g>

      {/* Right observer + speech bubble seeing a CORAL CIRCLE */}
      <PersonBust cx={250} cy={130} shirt="#ec4899" hair="#78350f" dir={-1} mood="calm" scale={0.88} />
      <g className="vv-box vv-anim-float-delay">
        <rect x="204" y="32" width="66" height="48" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <polygon points="248,80 256,92 236,80" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="237" cy="56" r="14" fill="#fb7185" stroke={INK} strokeWidth="2" />
      </g>

      {/* Sight lines */}
      <line x1="104" y1="68" x2="130" y2="96" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="200" y1="68" x2="174" y2="96" stroke="#ec4899" strokeWidth="2" strokeDasharray="4 4" />
    </VocabSvgCanvas>
  ),

  reason: () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={96} cy={168} rx={52} ry={8} />

      {/* Clean profile head silhouette housing interlocking logic gears */}
      <path
        d="M 56 156 L 56 130 C 42 118 40 84 52 60 C 64 36 102 32 122 50 C 134 60 136 74 146 86 L 136 92 C 136 108 130 122 116 126 L 116 156 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <GearCog cx={82} cy={76} r={16} teeth={8} fill="#fbbf24" animClass="vv-anim-spin" />
      <GearCog cx={108} cy={96} r={13} teeth={7} fill="#3b82f6" animClass="vv-anim-spin-ccw" />

      {/* Step-by-step cause -> effect chain on right */}
      <rect x="172" y="36" width="96" height="32" rx="9" fill="#dbeafe" stroke={INK} strokeWidth="2.1" />
      <circle cx="192" cy="52" r="7" fill="#2563eb" />
      <line x1="208" y1="52" x2="252" y2="52" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />

      <DirectionArrow x1={220} y1={72} x2={220} y2={92} color="#285bcc" width={2.8} head={6} />

      <rect x="172" y="96" width="96" height="36" rx="9" fill="#dcfce7" stroke={INK} strokeWidth="2.1" />
      <polygon
        points="194,104 197,111 205,111 199,116 201,124 194,119 187,124 189,116 183,111 191,111"
        fill="#16a34a"
      />
      <line x1="212" y1="114" x2="252" y2="114" stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" />

      <DirectionArrow x1={148} y1={84} x2={168} y2={62} color="#f59e0b" width={2.6} head={6} />
    </VocabSvgCanvas>
  ),

  'serious doubts': () => (
    <VocabSvgCanvas bg="#edf2f7">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />

      {/* Precision balance scale tipped heavily by massive dark "?" iron weight */}
      <rect x="116" y="156" width="72" height="12" rx="6" fill="#475569" stroke={INK} strokeWidth="2.2" />
      <line x1="152" y1="48" x2="152" y2="156" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="152" cy="48" r="6" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />

      {/* Tilted scale beam (left side weighed way down!) */}
      <line x1="68" y1="86" x2="236" y2="54" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />

      {/* Left heavy pan + massive iron block of doubt */}
      <line x1="68" y1="86" x2="52" y2="132" stroke="#64748b" strokeWidth="2" />
      <line x1="68" y1="86" x2="84" y2="132" stroke="#64748b" strokeWidth="2" />
      <path d="M 42 132 L 94 132 A 26 10 0 0 1 42 132 Z" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <polygon
        points="48,132 54,94 82,94 88,132"
        fill="#334155"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <QuestionGlyph cx={68} cy={113} scale={0.95} color="#fde047" />

      {/* Right lifted pan + tiny light idea orb */}
      <line x1="236" y1="54" x2="220" y2="96" stroke="#64748b" strokeWidth="2" />
      <line x1="236" y1="54" x2="252" y2="96" stroke="#64748b" strokeWidth="2" />
      <path d="M 212 96 L 260 96 A 24 9 0 0 1 212 96 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <circle cx="236" cy="84" r="10" fill="#fef08a" stroke={INK} strokeWidth="2" />

      {/* Floating question marks around heavy doubt weight */}
      <g className="vv-box vv-anim-float">
        <QuestionGlyph cx={38} cy={66} scale={0.85} color="#475569" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <QuestionGlyph cx={108} cy={52} scale={0.9} color="#475569" />
      </g>
    </VocabSvgCanvas>
  ),

  'serious misgivings': () => (
    <VocabSvgCanvas bg="#fff8f1">
      <GroundShadow cx={152} cy={170} rx={84} ry={8} />

      {/* Unsigned contract / plan document on clipboard */}
      <rect x="88" y="34" width="116" height="134" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="122" y="26" width="48" height="16" rx="6" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <line x1="106" y1="62" x2="184" y2="62" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <line x1="106" y1="76" x2="172" y2="76" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      {/* Tangled red/purple knot of dread right over the document */}
      <path
        d="M 118 106 C 110 88 148 84 146 106 C 144 124 114 122 128 100 C 142 82 178 90 170 110 C 164 126 136 124 152 104"
        fill="none"
        stroke="#7c3aed"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Unsigned dotted line at bottom */}
      <line x1="106" y1="146" x2="184" y2="146" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="5 4" />

      {/* Hesitating pen wavering mid-air without signing */}
      <g className="vv-box vv-anim-wave">
        <polygon points="196,138 206,124 244,86 254,96 216,134" fill="#3b82f6" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <polygon points="196,138 202,130 206,134" fill={INK} />
      </g>

      {/* Ringing warning alarm bell on top-left */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '56px 52px' }}>
        <path
          d="M 40 84 L 72 84 C 70 68 68 56 56 56 C 44 56 42 68 40 84 Z"
          fill="#f59e0b"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <circle cx="56" cy="88" r="4.5" fill="#dc2626" stroke={INK} strokeWidth="1.8" />
      </g>
      <ExclaimGlyph cx={246} cy={52} scale={1} color="#dc2626" />
    </VocabSvgCanvas>
  ),

  'sneaking suspicion': (uid) => (
    <VocabSvgCanvas bg="#1b2845">
      <defs>
        <radialGradient id={`${uid}-spot`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.95" />
          <stop offset="80%" stopColor="#fde047" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Floor plane */}
      <rect x="0" y="132" width="304" height="60" fill="#253659" />
      <line x1="0" y1="132" x2="304" y2="132" stroke="#475569" strokeWidth="2" />

      {/* Heavy crimson curtain on right hiding glowing peeking eyes */}
      <path d="M 218 16 L 284 16 L 278 156 Q 248 148 222 156 Z" fill="#991b1b" stroke={INK} strokeWidth="2.4" />
      <path d="M 238 16 L 234 154 M 258 16 L 256 152" stroke="#7f1d1d" strokeWidth="2.2" />
      {/* Glowing yellow peeking eyes */}
      <ellipse cx="242" cy="86" rx="5" ry="3.2" fill="#fde047" />
      <circle cx="241" cy="86" r="1.6" fill={INK} />
      <ellipse cx="258" cy="86" rx="5" ry="3.2" fill="#fde047" />
      <circle cx="257" cy="86" r="1.6" fill={INK} />

      {/* Sweeping detective spotlight revealing sneaky footprints */}
      <g className="vv-box vv-anim-wave">
        <circle cx="132" cy="144" r="56" fill={`url(#${uid}-spot)`} />
      </g>
      {[
        [68, 152, -12],
        [104, 144, 8],
        [142, 152, -10],
        [178, 144, 10],
      ].map(([fx, fy, rot], idx) => (
        <g key={idx} transform={`translate(${fx} ${fy}) rotate(${rot})`}>
          <ellipse cx="0" cy="0" rx="8" ry="4.5" fill="#0f172a" />
          <circle cx="11" cy="0" r="3.2" fill="#0f172a" />
        </g>
      ))}

      <g className="vv-box vv-anim-float">
        <QuestionGlyph cx={194} cy={62} scale={1.15} color="#fde047" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Communication, rumors, and honesty (11 terms)
     ======================================================================== */

  'drop a hint': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={216} cy={168} rx={44} ry={7} />

      {/* Top-left speech bubble gently releasing a golden clue key on a tiny parachute */}
      <rect x="28" y="20" width="84" height="42" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <line x1="46" y1="36" x2="92" y2="36" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="46" y1="47" x2="76" y2="47" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Gently dropping parachute + golden hint key */}
      <g className="vv-box vv-anim-slide-down">
        {/* Canopy */}
        <path d="M 106 78 A 26 22 0 0 1 158 78 Z" fill="#fb7185" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <line x1="108" y1="78" x2="132" y2="104" stroke="#64748b" strokeWidth="1.6" />
        <line x1="156" y1="78" x2="132" y2="104" stroke="#64748b" strokeWidth="1.6" />
        <line x1="132" y1="78" x2="132" y2="104" stroke="#64748b" strokeWidth="1.6" />
        {/* Golden clue key */}
        <circle cx="132" cy="112" r="8" fill="#fbbf24" stroke={INK} strokeWidth="2.1" />
        <circle cx="132" cy="112" r="2.8" fill="#ffffff" />
        <line x1="132" y1="120" x2="132" y2="138" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        <line x1="132" y1="131" x2="140" y2="131" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="132" y1="137" x2="139" y2="137" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Attentive listener catching on with an "Aha!" spark */}
      <PersonBust cx={218} cy={126} shirt="#285bcc" hair="#1e2f47" dir={-1} mood="surprised" />
      <StarFourPoint cx={254} cy={80} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  explain: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={72} cy={168} rx={40} ry={7} />

      {/* Whiteboard turning confusion into clear 1 -> 2 -> 3 steps */}
      <rect x="116" y="24" width="160" height="114" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="116" y="134" width="160" height="7" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />

      {/* Tangled scribble -> clear ordered blocks */}
      <path
        d="M 132 58 C 126 42 152 42 144 60 C 138 72 158 68 150 50"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <DirectionArrow x1={160} y1={56} x2={182} y2={56} color="#285bcc" width={2.6} head={6} />

      {[
        [192, 40, '#dbeafe', '1'],
        [192, 68, '#ccfbf1', '2'],
        [192, 96, '#dcfce7', '3'],
      ].map(([bx, by, fill, num]) => (
        <g key={num}>
          <rect x={bx} y={by} width="70" height="22" rx="6" fill={fill} stroke={INK} strokeWidth="1.8" />
          <text x={bx + 14} y={by + 15} textAnchor="middle" fill={INK} fontSize="11" fontWeight="800">
            {num}
          </text>
          <line x1={bx + 26} y1={by + 11} x2={bx + 58} y2={by + 11} stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}

      {/* Presenter pointing wand at the explanation board */}
      <PersonBust cx={68} cy={124} shirt="#285bcc" hair="#1e2f47" dir={1} mood="happy" />
      <line x1="94" y1="132" x2="184" y2="78" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <line x1="94" y1="132" x2="184" y2="78" stroke="#b47b4c" strokeWidth="3" strokeLinecap="round" />
      <circle cx="94" cy="133" r="6" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <circle cx="184" cy="78" r="3.5" fill="#ef4444" />

      <StarFourPoint cx={148} cy={104} r={8} fill="#fbbf24" className="vv-anim-rays" />
    </VocabSvgCanvas>
  ),

  gossip: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={104} cy={168} rx={68} ry={8} />
      <GroundShadow cx={252} cy={156} rx={28} ry={6} />

      {/* Unaware third person in the background on right */}
      <g opacity="0.72">
        <PersonBust cx={252} cy={118} shirt="#94a3b8" hair="#475569" dir={1} mood="calm" scale={0.78} />
      </g>
      <path
        d="M 164 62 Q 214 54 242 84"
        fill="none"
        stroke="#ec4899"
        strokeWidth="2.2"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />

      {/* Two huddled whisperers in foreground */}
      <PersonBust cx={66} cy={124} shirt="#ec4899" hair="#1e2f47" dir={1} mood="surprised" />
      <PersonBust cx={142} cy={124} shirt="#8b5cf6" hair="#78350f" dir={-1} mood="surprised" />
      {/* Cupped whispering hand */}
      <path d="M 86 112 Q 96 106 96 120" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Juicy magenta gossip bubble with keyhole + scandal heart */}
      <g className="vv-box vv-anim-float">
        <rect x="64" y="26" width="84" height="48" rx="14" fill="#fce7f3" stroke={INK} strokeWidth="2.3" />
        <polygon points="94,74 86,88 108,74" fill="#fce7f3" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        {/* Keyhole icon */}
        <circle cx="90" cy="46" r="6.5" fill={INK} />
        <polygon points="86,50 94,50 96,62 84,62" fill={INK} />
        <HeartGlyph cx={122} cy={50} r={9} fill="#ec4899" />
      </g>
    </VocabSvgCanvas>
  ),

  lie: () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={124} cy={168} rx={52} ry={8} />

      {/* Real hidden truth behind back (thought bubble on left: broken blue vase) */}
      <rect x="20" y="32" width="66" height="54" rx="12" fill="#eff6ff" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
      <polygon points="44,76 38,56 54,62 48,76" fill="#3b82f6" stroke={INK} strokeWidth="1.6" />
      <polygon points="54,76 60,58 68,76" fill="#60a5fa" stroke={INK} strokeWidth="1.6" />

      {/* Liar facing right with elongated wooden Pinocchio nose & crossed fingers behind back */}
      <PersonBust cx={124} cy={122} shirt="#f97316" hair="#1e2f47" dir={1} mood="sneaky" />
      {/* Crossed fingers behind back */}
      <g transform="translate(88 142)">
        <circle cx="0" cy="4" r="8" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        <line x1="-3" y1="-2" x2="4" y2="-11" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <line x1="4" y1="-2" x2="-3" y2="-11" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Growing wooden Pinocchio nose with tiny leaf */}
      <path d="M 138 112 L 194 112 A 4 4 0 0 1 194 119 L 138 119 Z" fill="#d97706" stroke={INK} strokeWidth="2.1" />
      <path d="M 176 112 Q 178 98 188 102 Q 184 112 176 112 Z" fill="#22c55e" stroke={INK} strokeWidth="1.6" />

      {/* False red speech bubble with bold X */}
      <g className="vv-box vv-anim-shiver">
        <rect x="196" y="42" width="82" height="58" rx="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.4" />
        <polygon points="208,100 198,112 222,100" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="237" cy="71" r="17" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <line x1="230" y1="64" x2="244" y2="78" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" />
        <line x1="244" y1="64" x2="230" y2="78" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  promise: () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={86} ry={8} />

      {/* Radiant pledge halo around center */}
      <circle cx="152" cy="102" r="56" fill="#ffffff" stroke="#93c5fd" strokeWidth="2.2" />
      <circle cx="152" cy="102" r="48" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="5 4" />

      {/* Left sleeve & hand extending pinky */}
      <path d="M 22 108 L 76 108 L 76 138 L 22 138 Z" fill="#285bcc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="76" y="104" width="46" height="32" rx="12" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      {/* Interlocked pinky hook left */}
      <path
        d="M 120 112 C 142 112 154 96 144 88 C 136 82 128 92 138 102"
        fill="none"
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M 120 112 C 142 112 154 96 144 88 C 136 82 128 92 138 102"
        fill="none"
        stroke="#fbd3b4"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Right sleeve & hand interlocking pinky */}
      <path d="M 282 108 L 228 108 L 228 138 L 282 138 Z" fill="#0d9488" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="182" y="104" width="46" height="32" rx="12" fill="#dfa378" stroke={INK} strokeWidth="2.3" />
      <path
        d="M 184 112 C 162 112 150 96 160 88 C 168 82 176 92 166 102"
        fill="none"
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M 184 112 C 162 112 150 96 160 88 C 168 82 176 92 166 102"
        fill="none"
        stroke="#dfa378"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Glowing heart seal above pinky swear */}
      <g className="vv-box vv-anim-heartbeat">
        <HeartGlyph cx={152} cy={52} r={13} fill="#fb7185" />
      </g>
      <StarFourPoint cx={108} cy={54} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={54} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  rumor: () => (
    <VocabSvgCanvas bg="#f5f2fc">
      {/* Whispering breeze currents */}
      <path
        d="M 48 68 Q 112 46 176 68 T 264 62"
        fill="none"
        stroke="#c4b5fd"
        strokeWidth="2.6"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      <path
        d="M 52 132 Q 124 148 188 126 T 258 134"
        fill="none"
        stroke="#ddd6fe"
        strokeWidth="2.6"
        strokeLinecap="round"
        className="vv-anim-wave-delay"
      />

      {/* Speaking lips emblem on left */}
      <circle cx="48" cy="98" r="24" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <path d="M 34 98 Q 42 88 48 93 Q 54 88 62 98 Q 48 110 34 98 Z" fill="#fb7185" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Drifting unverified "?" rumor bubble at center */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 106 96 A 22 20 0 0 1 132 68 A 26 22 0 0 1 182 70 A 18 18 0 0 1 198 98 A 18 16 0 0 1 176 118 L 126 118 A 18 16 0 0 1 106 96 Z"
          fill="#ede9fe"
          stroke="#7c3aed"
          strokeWidth="2.5"
        />
        <QuestionGlyph cx={142} cy={92} scale={1.05} color="#7c3aed" />
        <path d="M 160 88 Q 168 82 176 88 M 160 98 Q 168 92 176 98" fill="none" stroke="#7c3aed" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Listening ear emblem on right */}
      <circle cx="256" cy="98" r="24" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <path
        d="M 248 86 C 260 80 268 92 262 104 C 258 110 254 114 248 112"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M 252 93 C 257 92 258 99 253 102" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'spread a rumor': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      {/* Exponential network fan-out: 1 -> 2 -> 4 nodes */}
      {[
        [58, 96, 146, 56],
        [58, 96, 146, 136],
        [146, 56, 240, 34],
        [146, 56, 240, 78],
        [146, 136, 240, 114],
        [146, 136, 240, 158],
      ].map(([x1, y1, x2, y2], idx) => (
        <DirectionArrow key={idx} x1={x1 + 18} y1={y1} x2={x2 - 18} y2={y2} color="#8b5cf6" width={2.4} head={6} />
      ))}

      {/* Origin speaker node (left) */}
      <circle cx="58" cy="96" r="24" fill="none" stroke="#8b5cf6" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="58" cy="96" r="19" fill="#7c3aed" stroke={INK} strokeWidth="2.3" />
      <circle cx="58" cy="90" r="6" fill="#ffffff" />
      <path d="M 48 106 C 48 99 68 99 68 106" fill="#ffffff" />

      {/* Middle 2 relay nodes */}
      {[56, 136].map((cy) => (
        <g key={cy}>
          <circle cx="146" cy={cy} r="16" fill="#c4b5fd" stroke={INK} strokeWidth="2.2" />
          <QuestionGlyph cx={146} cy={cy} scale={0.72} color={INK} />
        </g>
      ))}

      {/* Right 4 recipient nodes multiplying the rumor */}
      {[34, 78, 114, 158].map((cy, idx) => (
        <g key={cy} className={idx % 2 === 0 ? 'vv-box vv-anim-float' : 'vv-box vv-anim-float-delay'}>
          <circle cx="244" cy={cy} r="14" fill="#fce7f3" stroke={INK} strokeWidth="2" />
          <QuestionGlyph cx={244} cy={cy} scale={0.62} color="#db2777" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'start a rumor': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={78} cy={168} rx={44} ry={8} />

      {/* Origin bullseye rings under starter */}
      <ellipse cx="78" cy="168" rx="34" ry="6" fill="none" stroke="#ec4899" strokeWidth="2" />

      {/* Instigator with megaphone igniting the very first spark of a rumor */}
      <PersonBust cx={68} cy={122} shirt="#9333ea" hair="#1e2f47" dir={1} mood="shout" />
      {/* Megaphone */}
      <polygon
        points="90,114 134,94 134,134 90,122"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="92" y="122" width="7" height="14" rx="3" fill={INK} />

      {/* Ignition spark at megaphone tip (#1 origin) */}
      <g className="vv-box vv-anim-flame">
        <StarFourPoint cx={148} cy={104} r={11} fill="#fbbf24" />
      </g>

      {/* Newly hatched flying rumor bubble launching outward */}
      <g className="vv-box vv-anim-slide-right">
        <ellipse cx="216" cy="84" rx="34" ry="24" fill="#ede9fe" stroke={INK} strokeWidth="2.4" />
        <polygon points="184,92 168,104 192,102" fill="#ede9fe" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        {/* Little wing on newly launched rumor */}
        <path d="M 208 62 Q 218 42 236 52 Q 232 66 220 66 Z" fill="#f472b6" stroke={INK} strokeWidth="2" />
        <QuestionGlyph cx={216} cy={84} scale={1.05} color="#7c3aed" />
      </g>
      <rect x="30" y="34" width="38" height="22" rx="11" fill="#9333ea" stroke={INK} strokeWidth="2" />
      <text x="49" y="49" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">#1</text>
    </VocabSvgCanvas>
  ),

  tattletale: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={58} cy={168} rx={36} ry={7} />
      <GroundShadow cx={150} cy={168} rx={36} ry={7} />
      <GroundShadow cx={246} cy={168} rx={36} ry={7} />

      {/* Stern authority figure on left (tall, glasses, badge) */}
      <PersonBust cx={54} cy={112} shirt="#1e3a8a" hair="#64748b" dir={1} mood="skeptical" scale={1.08} />
      <polygon points="62,134 66,142 58,142" fill="#fbbf24" />

      {/* Tattletale in center leaning left to blabber while pointing accusingly right! */}
      <PersonBust cx={146} cy={128} shirt="#f97316" hair="#1e2f47" dir={-1} mood="shout" scale={0.95} />
      {/* Connected pointing arm aimed straight at culprit on right */}
      <line x1="162" y1="146" x2="196" y2="136" stroke={INK} strokeWidth="11.5" strokeLinecap="round" />
      <line x1="162" y1="146" x2="196" y2="136" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      <line x1="196" y1="136" x2="210" y2="132" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
      <line x1="196" y1="136" x2="210" y2="132" stroke="#fbd3b4" strokeWidth="4" strokeLinecap="round" />
      <circle cx="196" cy="136" r="5.5" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />

      {/* Loud snitching speech lines toward authority */}
      <g className="vv-box vv-anim-wave">
        <rect x="86" y="46" width="54" height="36" rx="10" fill="#fee2e2" stroke={INK} strokeWidth="2.1" />
        <ExclaimGlyph cx={104} cy={64} scale={0.85} color="#dc2626" />
        <DirectionArrow x1={116} y1={64} x2={132} y2={64} color="#dc2626" width={2.4} head={5} />
      </g>

      {/* Sheepish culprit on right holding cookie jar */}
      <PersonBust cx={248} cy={128} shirt="#3b82f6" hair="#78350f" dir={-1} mood="worried" scale={0.92} />
      <rect x="218" y="136" width="22" height="26" rx="6" fill="#fef3c7" stroke={INK} strokeWidth="2" />
      <circle cx="229" cy="149" r="5" fill="#92400e" />
    </VocabSvgCanvas>
  ),

  'tell a white lie': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={78} cy={168} rx={42} ry={7} />
      <GroundShadow cx={226} cy={168} rx={42} ry={7} />

      {/* Hopeful baker on left presenting a slightly burnt smoking cupcake */}
      <PersonBust cx={72} cy={126} shirt="#ec4899" hair="#78350f" dir={1} mood="happy" />
      {/* Plate + lopsided charred cupcake */}
      <ellipse cx="122" cy="144" rx="22" ry="5" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <polygon points="110,142 134,142 130,128 114,128" fill="#f472b6" stroke={INK} strokeWidth="1.9" />
      <path d="M 108 128 C 108 114 136 116 136 128 Z" fill="#451a03" stroke={INK} strokeWidth="2" />
      {/* Rising burnt smoke */}
      <path d="M 120 110 Q 114 98 122 88" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 130 112 Q 136 100 128 90" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Kind friend on right smiling politely with tiny sweat drop + pure SNOW-WHITE compliment cloud */}
      <PersonBust cx={230} cy={126} shirt="#0d9488" hair="#1e2f47" dir={-1} mood="happy" />
      <path d="M 248 108 Q 252 115 248 118 Q 244 115 248 108 Z" fill="#38bdf8" />

      {/* Fluffy pure-white speech cloud with warm heart */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 142 64 A 18 16 0 0 1 168 42 A 22 18 0 0 1 210 44 A 16 15 0 0 1 224 68 A 16 14 0 0 1 204 84 L 160 84 A 16 14 0 0 1 142 64 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.4"
        />
        <polygon points="200,84 212,96 188,84" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <HeartGlyph cx={184} cy={64} r={10.5} fill="#fb7185" />
      </g>
    </VocabSvgCanvas>
  ),

  telltale: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={92} cy={168} rx={48} ry={8} />

      {/* Unlocked secret padlock spilling out guarded secrets + red paint footprints giveaway */}
      <PersonBust cx={82} cy={124} shirt="#dc2626" hair="#1e2f47" dir={1} mood="shout" />

      {/* Open golden padlock icon whose shackle popped open */}
      <g transform="translate(154 66)">
        <path d="M -12 -8 L -12 -22 A 12 12 0 0 1 12 -22 L 12 -16" fill="none" stroke="#475569" strokeWidth="4.2" strokeLinecap="round" />
        <rect x="-18" y="-8" width="36" height="30" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2.3" />
        <circle cx="0" cy="4" r="4" fill={INK} />
        <line x1="0" y1="6" x2="0" y2="14" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Spilling secret stars & soundwaves flying out */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={184} y1={72} x2={248} y2={52} color="#ef4444" width={2.8} head={7} />
        <DirectionArrow x1={186} y1={84} x2={256} y2={88} color="#f97316" width={2.8} head={7} />
        <StarFourPoint cx={264} cy={48} r={8} fill="#fbbf24" />
        <StarFourPoint cx={268} cy={88} r={7} fill="#fb7185" />
      </g>

      {/* Bright red telltale footprints trailing across floor */}
      {[156, 194, 232, 268].map((fx, i) => (
        <ellipse
          key={fx}
          cx={fx}
          cy={i % 2 === 0 ? 152 : 142}
          rx="9"
          ry="4.8"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="1.4"
        />
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Stories and folklore (3 terms)
     ======================================================================== */

  'fairy tale': () => (
    <VocabSvgCanvas bg="#f5f0ff">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />

      {/* Open enchanted storybook at bottom */}
      <path
        d="M 52 158 Q 102 146 152 158 Q 202 146 252 158 L 260 168 Q 202 156 152 168 Q 102 156 44 168 Z"
        fill="#7c3aed"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 58 152 Q 105 138 152 152 Q 199 138 246 152 L 250 158 Q 199 146 152 158 Q 105 146 54 158 Z"
        fill="#fffbeb"
        stroke={INK}
        strokeWidth="2"
      />

      {/* Pop-up fairy-tale castle with blue spires & pennants */}
      <rect x="116" y="88" width="72" height="62" fill="#fce7f3" stroke={INK} strokeWidth="2.3" />
      <path d="M 140 150 L 140 124 A 12 12 0 0 1 164 124 L 164 150 Z" fill="#b47b4c" stroke={INK} strokeWidth="2" />
      {/* Left spire */}
      <rect x="102" y="72" width="22" height="78" fill="#f9a8d4" stroke={INK} strokeWidth="2.2" />
      <polygon points="98,72 113,42 128,72" fill="#3b82f6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Right spire */}
      <rect x="180" y="72" width="22" height="78" fill="#f9a8d4" stroke={INK} strokeWidth="2.2" />
      <polygon points="176,72 191,42 206,72" fill="#3b82f6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Tall center tower */}
      <rect x="138" y="54" width="28" height="44" fill="#fbcfe8" stroke={INK} strokeWidth="2.2" />
      <polygon points="134,54 152,20 170,54" fill="#2563eb" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="152,20 172,25 152,31" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />

      {/* Floating magic wand & sparkles */}
      <g className="vv-box vv-anim-float">
        <line x1="56" y1="98" x2="86" y2="68" stroke="#b47b4c" strokeWidth="3.6" strokeLinecap="round" />
        <polygon
          points="88,54 92,63 102,63 94,69 97,78 88,72 79,78 82,69 74,63 84,63"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      <StarFourPoint cx={66} cy={46} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={238} cy={52} r={8.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={226} cy={96} r={6.5} fill="#ec4899" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  folklore: () => (
    <VocabSvgCanvas bg="#1b2644">
      <CrescentMoon cx={254} cy={38} r={15} />

      {/* Ground circle around evening hearth fire */}
      <ellipse cx="152" cy="166" rx="116" ry="14" fill="#10182d" />

      {/* Elder storyteller on left with wooden staff */}
      <PersonBust cx={58} cy={124} shirt="#b45309" hair="#e2e8f0" skin="#dfa378" dir={1} mood="happy" scale={0.94} />
      <line x1="92" y1="88" x2="88" y2="164" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />

      {/* Young listener on right */}
      <PersonBust cx={246} cy={130} shirt="#0d9488" hair="#0f172a" skin="#fbd3b4" dir={-1} mood="surprised" scale={0.86} />

      {/* Crackling campfire logs & animated flame */}
      <line x1="128" y1="158" x2="176" y2="146" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
      <line x1="128" y1="146" x2="176" y2="158" stroke="#92400e" strokeWidth="7" strokeLinecap="round" />
      <g className="vv-box vv-anim-flame">
        <path
          d="M 152 104 C 172 122 174 148 152 150 C 130 148 132 122 152 104 Z"
          fill="#f97316"
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M 152 118 C 162 128 164 146 152 148 C 140 146 142 128 152 118 Z"
          fill="#fde047"
        />
      </g>

      {/* Traditional folk fox/kitsune mask & scroll swirling in golden story smoke above fire */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="56" r="30" fill="#fef3c7" fillOpacity="0.16" stroke="#fbbf24" strokeWidth="1.6" strokeDasharray="4 4" />
        {/* Stylized folk fox mask */}
        <polygon points="134,50 140,32 150,46" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="170,50 164,32 154,46" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="132,48 172,48 152,76" fill="#ffffff" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M 139 54 L 147 57 M 165 54 L 157 57" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="152" cy="72" r="3" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'urban myth': (uid) => (
    <VocabSvgCanvas bg="#131e36">
      <defs>
        <linearGradient id={`${uid}-lamp`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Modern city skyscraper silhouettes with lit windows */}
      <rect x="20" y="42" width="44" height="96" fill="#1e293b" stroke="#334155" strokeWidth="1.8" />
      <rect x="70" y="24" width="52" height="114" fill="#1e293b" stroke="#334155" strokeWidth="1.8" />
      <rect x="196" y="34" width="48" height="104" fill="#1e293b" stroke="#334155" strokeWidth="1.8" />
      {[
        [30, 56], [46, 56], [30, 74], [82, 38], [100, 38], [82, 58], [100, 78], [208, 50], [226, 50], [208, 72],
      ].map(([wx, wy], i) => (
        <rect key={i} x={wx} y={wy} width="8" height="10" rx="1.5" fill="#fde68a" opacity="0.82" />
      ))}

      {/* Asphalt city street */}
      <rect x="0" y="136" width="304" height="56" fill="#0f172a" />
      <line x1="0" y1="136" x2="304" y2="136" stroke="#475569" strokeWidth="2" />

      {/* Streetlamp casting eerie cone of light onto sewer manhole */}
      <line x1="264" y1="48" x2="264" y2="138" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <path d="M 264 48 Q 242 46 238 56" fill="none" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="238,58 104,168 242,168" fill={`url(#${uid}-lamp)`} />
      <circle cx="238" cy="58" r="5" fill="#fef08a" />

      {/* Open sewer manhole + mysterious sewer alligator eyes peeking out (classic urban myth!) */}
      <ellipse cx="154" cy="156" rx="44" ry="12" fill="#020617" stroke="#64748b" strokeWidth="2.4" />
      {/* Glowing green reptile eyes + snout */}
      <path d="M 134 156 Q 154 146 174 156" fill="#16a34a" stroke={INK} strokeWidth="1.8" />
      <circle cx="144" cy="150" r="4.2" fill="#bef264" />
      <circle cx="144" cy="150" r="1.6" fill="#020617" />
      <circle cx="164" cy="150" r="4.2" fill="#bef264" />
      <circle cx="164" cy="150" r="1.6" fill="#020617" />

      {/* Tilted iron manhole lid floating/lifting */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="148" cy="134" rx="42" ry="9" transform="rotate(-14 148 134)" fill="#475569" stroke={INK} strokeWidth="2.4" />
      </g>

      {/* Eerie floating "?" rumor badges in city night */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="156" cy="84" r="15" fill="#312e81" stroke="#a78bfa" strokeWidth="2" />
        <QuestionGlyph cx={156} cy={84} scale={0.85} color="#fde047" />
      </g>
      <StarFourPoint cx={196} cy={98} r={6} fill="#a78bfa" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
