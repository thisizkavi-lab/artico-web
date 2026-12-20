import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 20: Family tree (41 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   Palette, stroke weight, and motion aligned with VocabVectorPrimitives.
   ========================================================================== */

const INK = '#1e2f47'
const MUTED_INK = '#64748b'
const MUTED_FILL = '#e2e8f0'
const MUTED_DARK = '#94a3b8'
const SKIN = '#fbd3b4'
const SKIN_WARM = '#f3bc94'
const SKIN_DEEP = '#dfa378'
const HAIR_DARK = '#3b261d'
const HAIR_BROWN = '#6b4226'
const HAIR_AUBURN = '#9a3412'
const HAIR_BLONDE = '#d97706'
const HAIR_SILVER = '#cbd5e1'
const CORAL = '#ef4444'
const BLUE = '#285bcc'
const ROSE = '#ec4899'
const TEAL = '#0d9488'
const AMBER = '#f59e0b'
const PURPLE = '#7c3aed'
const GREEN = '#16a34a'

/* --------------------------------------------------------------------------
   Shared Kinship Diagram & Character Primitives
   -------------------------------------------------------------------------- */

function CalloutHalo({ cx, cy, rx, ry = rx, color = CORAL }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} opacity="0.14" />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill="none"
        stroke={color}
        strokeWidth="2.1"
        strokeDasharray="4.5 3"
      />
    </g>
  )
}

function HeartGlyph({ cx, cy, s = 8, fill = '#f43f5e', stroke = '#be123c', className = '' }) {
  const d = `M ${cx} ${cy + s * 0.85} C ${cx - s * 1.25} ${cy + s * 0.1} ${cx - s * 1.15} ${cy - s * 0.9} ${cx - s * 0.48} ${cy - s * 0.9} C ${cx - s * 0.14} ${cy - s * 0.9} ${cx} ${cy - s * 0.55} ${cx} ${cy - s * 0.4} C ${cx} ${cy - s * 0.55} ${cx + s * 0.14} ${cy - s * 0.9} ${cx + s * 0.48} ${cy - s * 0.9} C ${cx + s * 1.15} ${cy - s * 0.9} ${cx + s * 1.25} ${cy + s * 0.1} ${cx} ${cy + s * 0.85} Z`
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth="1.7"
      strokeLinejoin="round"
      className={className ? `vv-box ${className}` : undefined}
    />
  )
}

function WeddingRings({ cx, cy, scale = 1, sparkle = false }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle cx="-5.5" cy="1" r="7.5" fill="none" stroke="#b45309" strokeWidth="3.4" />
      <circle cx="-5.5" cy="1" r="7.5" fill="none" stroke="#fbbf24" strokeWidth="2" />
      <circle cx="5.5" cy="1" r="7.5" fill="none" stroke="#b45309" strokeWidth="3.4" />
      <circle cx="5.5" cy="1" r="7.5" fill="none" stroke="#fde047" strokeWidth="2" />
      {/* Diamond crown on right ring */}
      <polygon
        points="5.5,-7 2,-11.5 5.5,-14 9,-11.5"
        fill="#bae6fd"
        stroke={INK}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {sparkle && <StarFourPoint cx={13} cy={-12} r={5} fill="#fbbf24" className="vv-anim-twinkle" />}
    </g>
  )
}

function PedigreeCard({ x = 14, y = 16, w = 150, h = 160, children }) {
  return (
    <g>
      <rect x={x + 2} y={y + 3} width={w} height={h} rx="14" fill="#0f172a" opacity="0.06" />
      <rect x={x} y={y} width={w} height={h} rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      {children}
    </g>
  )
}

function EgoPinBadge({ cx, cy }) {
  return (
    <g>
      <path
        d={`M ${cx} ${cy} C ${cx - 7} ${cy - 7} ${cx - 7} ${cy - 16} ${cx} ${cy - 16} C ${cx + 7} ${cy - 16} ${cx + 7} ${cy - 7} ${cx} ${cy} Z`}
        fill={BLUE}
        stroke="#ffffff"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy - 10} r="2.6" fill="#ffffff" />
    </g>
  )
}

/* Miniature medallion portrait for family tree diagrams */
function TreeNode({
  cx,
  cy,
  r = 14,
  role = 'man',
  muted = false,
  highlight = false,
  ego = false,
  accent = CORAL,
}) {
  const bg = ego ? '#dbeafe' : muted ? '#f1f5f9' : '#fff7ed'
  const ringStroke = ego ? BLUE : highlight ? accent : muted ? '#94a3b8' : INK
  const faceFill = ego ? '#bfdbfe' : muted ? MUTED_FILL : SKIN
  const shirtMap = {
    man: '#3b82f6',
    woman: '#ec4899',
    grandpa: '#0d9488',
    grandma: '#8b5cf6',
    boy: '#2563eb',
    girl: '#f43f5e',
    child: '#f59e0b',
  }
  const hairMap = {
    man: HAIR_DARK,
    woman: HAIR_BROWN,
    grandpa: HAIR_SILVER,
    grandma: HAIR_SILVER,
    boy: HAIR_BROWN,
    girl: HAIR_DARK,
    child: HAIR_BROWN,
  }
  const shirt = ego ? '#3b82f6' : muted ? MUTED_DARK : shirtMap[role] || '#3b82f6'
  const hair = ego ? '#1d4ed8' : muted ? '#94a3b8' : hairMap[role] || HAIR_DARK
  const line = ego ? '#1e40af' : muted ? MUTED_INK : INK
  const hr = r * 0.44

  return (
    <g>
      {highlight && <CalloutHalo cx={cx} cy={cy} rx={r + 5.5} ry={r + 5.5} color={accent} />}
      <circle cx={cx} cy={cy} r={r} fill={bg} stroke={ringStroke} strokeWidth={highlight || ego ? 2.5 : 1.8} />
      {/* Shoulders inside medallion */}
      <path
        d={`M ${cx - r * 0.72} ${cy + r * 0.76} Q ${cx} ${cy + r * 0.22} ${cx + r * 0.72} ${cy + r * 0.76}`}
        fill={shirt}
        stroke={line}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Grandma bun or Girl pigtails behind head */}
      {role === 'grandma' && (
        <circle cx={cx} cy={cy - r * 0.58} r={hr * 0.52} fill={hair} stroke={line} strokeWidth="1.3" />
      )}
      {role === 'girl' && (
        <g>
          <circle cx={cx - hr * 1.15} cy={cy - r * 0.12} r={hr * 0.45} fill={hair} stroke={line} strokeWidth="1.2" />
          <circle cx={cx + hr * 1.15} cy={cy - r * 0.12} r={hr * 0.45} fill={hair} stroke={line} strokeWidth="1.2" />
        </g>
      )}
      {/* Head */}
      <circle cx={cx} cy={cy - r * 0.12} r={hr} fill={faceFill} stroke={line} strokeWidth="1.5" />
      {/* Top hair */}
      {(role === 'woman' || role === 'girl') ? (
        <path
          d={`M ${cx - hr} ${cy - r * 0.14} C ${cx - hr} ${cy - r * 0.68} ${cx + hr} ${cy - r * 0.68} ${cx + hr} ${cy - r * 0.14} Q ${cx} ${cy - r * 0.36} ${cx - hr} ${cy - r * 0.14} Z`}
          fill={hair}
        />
      ) : (
        <path
          d={`M ${cx - hr * 0.95} ${cy - r * 0.22} C ${cx - hr * 0.8} ${cy - r * 0.66} ${cx + hr * 0.8} ${cy - r * 0.66} ${cx + hr * 0.95} ${cy - r * 0.22} Z`}
          fill={hair}
        />
      )}
      {/* Tiny spectacles for grandparents */}
      {(role === 'grandpa' || role === 'grandma') && (
        <g stroke={line} strokeWidth="1.1" fill="none">
          <circle cx={cx - hr * 0.36} cy={cy - r * 0.1} r={hr * 0.24} />
          <circle cx={cx + hr * 0.36} cy={cy - r * 0.1} r={hr * 0.24} />
        </g>
      )}
      {ego && <EgoPinBadge cx={cx} cy={cy - r - 2} />}
    </g>
  )
}

function CurvedArrow({ d, tipX, tipY, angleDeg, color = CORAL, dashed = false }) {
  const rad = (angleDeg * Math.PI) / 180
  const head = 6.5
  const p1x = tipX - head * Math.cos(rad - Math.PI / 6)
  const p1y = tipY - head * Math.sin(rad - Math.PI / 6)
  const p2x = tipX - head * Math.cos(rad + Math.PI / 6)
  const p2y = tipY - head * Math.sin(rad + Math.PI / 6)
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${tipX} ${tipY} L ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function HeroBackdrop({ cx = 233, cy = 98, r = 54, fill = '#ffffff', ring = '#dbeafe' }) {
  return (
    <g>
      <GroundShadow cx={cx} cy={167} rx={44} ry={7} />
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={ring} strokeWidth="2.4" />
    </g>
  )
}

function WavingArm({ sx, sy, hx, hy, sleeve = BLUE, skin = SKIN, handR = 6.5, delay = false }) {
  return (
    <g
      className={`vv-pivot ${delay ? 'vv-anim-pendulum' : 'vv-anim-swing'}`}
      style={{ transformOrigin: `${sx}px ${sy}px` }}
    >
      <line x1={sx} y1={sy} x2={hx} y2={hy} stroke={INK} strokeWidth="11.5" strokeLinecap="round" />
      <line x1={sx} y1={sy} x2={hx} y2={hy} stroke={sleeve} strokeWidth="7" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={handR} fill={skin} stroke={INK} strokeWidth="2" />
    </g>
  )
}

/* Expressive bust helper for Hero portraits (customizable features & attire) */
function PortraitFace({
  cx,
  cy,
  r = 21,
  skin = SKIN,
  muted = false,
  glasses = false,
  mustache = false,
  beard = false,
  freckles = false,
  blush = true,
  wrinkles = false,
}) {
  const stroke = muted ? MUTED_INK : INK
  const face = muted ? MUTED_FILL : skin
  return (
    <g>
      <ellipse cx={cx - r * 0.96} cy={cy + r * 0.06} rx={r * 0.22} ry={r * 0.32} fill={face} stroke={stroke} strokeWidth="2" />
      <ellipse cx={cx + r * 0.96} cy={cy + r * 0.06} rx={r * 0.22} ry={r * 0.32} fill={face} stroke={stroke} strokeWidth="2" />
      <ellipse cx={cx} cy={cy} rx={r * 0.92} ry={r} fill={face} stroke={stroke} strokeWidth="2.3" />
      {beard && (
        <path
          d={`M ${cx - r * 0.84} ${cy + r * 0.16} C ${cx - r * 0.82} ${cy + r * 1.05} ${cx + r * 0.82} ${cy + r * 1.05} ${cx + r * 0.84} ${cy + r * 0.16} C ${cx + r * 0.5} ${cy + r * 0.55} ${cx - r * 0.5} ${cy + r * 0.55} ${cx - r * 0.84} ${cy + r * 0.16} Z`}
          fill={muted ? MUTED_DARK : HAIR_BROWN}
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
      {/* Eyes */}
      <circle cx={cx - r * 0.34} cy={cy - r * 0.05} r={r * 0.11} fill={stroke} />
      <circle cx={cx + r * 0.34} cy={cy - r * 0.05} r={r * 0.11} fill={stroke} />
      {!muted && (
        <g fill="#ffffff">
          <circle cx={cx - r * 0.31} cy={cy - r * 0.09} r={r * 0.04} />
          <circle cx={cx + r * 0.37} cy={cy - r * 0.09} r={r * 0.04} />
        </g>
      )}
      {/* Brows */}
      <path
        d={`M ${cx - r * 0.5} ${cy - r * 0.26} Q ${cx - r * 0.34} ${cy - r * 0.35} ${cx - r * 0.18} ${cy - r * 0.25}`}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d={`M ${cx + r * 0.18} ${cy - r * 0.25} Q ${cx + r * 0.34} ${cy - r * 0.35} ${cx + r * 0.5} ${cy - r * 0.26}`}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {wrinkles && (
        <g stroke={muted ? '#94a3b8' : '#c28e6b'} strokeWidth="1.3" strokeLinecap="round">
          <path d={`M ${cx - r * 0.62} ${cy - r * 0.06} L ${cx - r * 0.52} ${cy - r * 0.03}`} />
          <path d={`M ${cx + r * 0.52} ${cy - r * 0.03} L ${cx + r * 0.62} ${cy - r * 0.06}`} />
        </g>
      )}
      {glasses && (
        <g fill="none" stroke={muted ? MUTED_INK : '#334155'} strokeWidth="1.8">
          <circle cx={cx - r * 0.35} cy={cy - r * 0.04} r={r * 0.25} />
          <circle cx={cx + r * 0.35} cy={cy - r * 0.04} r={r * 0.25} />
          <line x1={cx - r * 0.1} y1={cy - r * 0.04} x2={cx + r * 0.1} y2={cy - r * 0.04} />
        </g>
      )}
      {blush && !muted && (
        <g fill="#fda4af" opacity="0.5">
          <ellipse cx={cx - r * 0.54} cy={cy + r * 0.2} rx={r * 0.16} ry={r * 0.09} />
          <ellipse cx={cx + r * 0.54} cy={cy + r * 0.2} rx={r * 0.16} ry={r * 0.09} />
        </g>
      )}
      {freckles && !muted && (
        <g fill="#b45309" opacity="0.65">
          <circle cx={cx - r * 0.45} cy={cy + r * 0.14} r="1.1" />
          <circle cx={cx - r * 0.34} cy={cy + r * 0.19} r="1.1" />
          <circle cx={cx + r * 0.34} cy={cy + r * 0.19} r="1.1" />
          <circle cx={cx + r * 0.45} cy={cy + r * 0.14} r="1.1" />
        </g>
      )}
      {/* Nose & Smile */}
      <path d={`M ${cx} ${cy + r * 0.02} L ${cx - 1.8} ${cy + r * 0.2} L ${cx + 1.5} ${cy + r * 0.22}`} stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      {mustache && (
        <path
          d={`M ${cx - r * 0.38} ${cy + r * 0.38} Q ${cx - r * 0.18} ${cy + r * 0.24} ${cx} ${cy + r * 0.34} Q ${cx + r * 0.18} ${cy + r * 0.24} ${cx + r * 0.38} ${cy + r * 0.38} Z`}
          fill={muted ? MUTED_DARK : HAIR_BROWN}
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      )}
      <path
        d={`M ${cx - r * 0.28} ${cy + r * 0.44} Q ${cx} ${cy + r * 0.64} ${cx + r * 0.28} ${cy + r * 0.44}`}
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Parents, children, and generations (15 terms)
     ======================================================================== */

  'families': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-lawn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dcfce7" />
          <stop offset="100%" stopColor="#bbf7d0" />
        </linearGradient>
      </defs>
      {/* Gentle sunlit neighborhood lawn */}
      <path d="M 0 138 Q 152 124 304 138 L 304 192 L 0 192 Z" fill={`url(#${uid}-lawn)`} />

      {/* Left House + Family 1 (2 parents + 1 child) */}
      <g>
        <rect x="20" y="74" width="72" height="68" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
        <polygon points="14,76 56,42 98,76" fill="#60a5fa" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <circle cx="43" cy="108" r="8" fill={SKIN} stroke={INK} strokeWidth="1.8" />
        <path d="M 33 138 C 33 122 53 122 53 138 Z" fill="#2563eb" stroke={INK} strokeWidth="1.8" />
        <circle cx="68" cy="110" r="7.5" fill={SKIN_WARM} stroke={INK} strokeWidth="1.8" />
        <path d="M 59 138 C 59 123 77 123 77 138 Z" fill={ROSE} stroke={INK} strokeWidth="1.8" />
        <circle cx="56" cy="122" r="5.8" fill={SKIN} stroke={INK} strokeWidth="1.7" />
        <path d="M 49 140 C 49 130 63 130 63 140 Z" fill={AMBER} stroke={INK} strokeWidth="1.7" />
      </g>

      {/* Right House + Family 3 (Parent + 2 kids) */}
      <g>
        <rect x="212" y="74" width="72" height="68" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
        <polygon points="206,76 248,42 290,76" fill="#34d399" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <circle cx="236" cy="108" r="8" fill={SKIN_DEEP} stroke={INK} strokeWidth="1.8" />
        <path d="M 226 138 C 226 122 246 122 246 138 Z" fill={PURPLE} stroke={INK} strokeWidth="1.8" />
        <circle cx="255" cy="119" r="6" fill={SKIN_DEEP} stroke={INK} strokeWidth="1.7" />
        <path d="M 247 140 C 247 129 263 129 263 140 Z" fill="#38bdf8" stroke={INK} strokeWidth="1.7" />
        <circle cx="269" cy="122" r="5.5" fill={SKIN_WARM} stroke={INK} strokeWidth="1.7" />
        <path d="M 262 140 C 262 130 276 130 276 140 Z" fill="#fb7185" stroke={INK} strokeWidth="1.7" />
      </g>

      {/* Center Foreground House + Family 2 (Multigenerational 4 members) */}
      <GroundShadow cx={152} cy={166} rx={58} ry={8} />
      <rect x="104" y="60" width="96" height="98" rx="8" fill="#fffbeb" stroke={INK} strokeWidth="2.4" />
      <polygon points="96,64 152,22 208,64" fill="#f97316" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Grandparent, Dad, Mom, two kids */}
      <circle cx="124" cy="108" r="9" fill={SKIN} stroke={INK} strokeWidth="1.9" />
      <path d="M 116 103 C 118 95 130 95 132 103 Z" fill={HAIR_SILVER} stroke={INK} strokeWidth="1.5" />
      <path d="M 112 154 C 112 128 136 128 136 154 Z" fill={TEAL} stroke={INK} strokeWidth="1.9" />

      <circle cx="152" cy="104" r="9.5" fill={SKIN_WARM} stroke={INK} strokeWidth="1.9" />
      <path d="M 143 99 C 145 90 159 90 161 99 Z" fill={HAIR_DARK} />
      <path d="M 139 154 C 139 126 165 126 165 154 Z" fill={BLUE} stroke={INK} strokeWidth="1.9" />

      <circle cx="179" cy="107" r="9" fill={SKIN} stroke={INK} strokeWidth="1.9" />
      <path d="M 170 104 C 170 92 188 92 188 104 Z" fill={HAIR_BROWN} />
      <path d="M 167 154 C 167 128 191 128 191 154 Z" fill={CORAL} stroke={INK} strokeWidth="1.9" />

      <circle cx="140" cy="130" r="7" fill={SKIN} stroke={INK} strokeWidth="1.8" />
      <path d="M 131 158 C 131 142 149 142 149 158 Z" fill="#eab308" stroke={INK} strokeWidth="1.8" />
      <circle cx="165" cy="132" r="6.8" fill={SKIN_WARM} stroke={INK} strokeWidth="1.8" />
      <path d="M 156 158 C 156 143 174 143 174 158 Z" fill="#ec4899" stroke={INK} strokeWidth="1.8" />

      {/* Warm hearts rising above the 3 families */}
      <HeartGlyph cx={56} cy={30} s={6.5} className="vv-anim-float" />
      <HeartGlyph cx={152} cy={14} s={7.5} className="vv-anim-heartbeat" />
      <HeartGlyph cx={248} cy={30} s={6.5} className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'parent': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <CalloutHalo cx={89} cy={56} rx={56} ry={24} color={CORAL} />
        <line x1="62" y1="56" x2="116" y2="56" stroke={CORAL} strokeWidth="2.4" />
        <line x1="89" y1="56" x2="89" y2="120" stroke="#94a3b8" strokeWidth="2.2" />
        <TreeNode cx={62} cy={56} r={15} role="man" />
        <TreeNode cx={116} cy={56} r={15} role="woman" />
        <TreeNode cx={89} cy={134} r={14} role="child" muted />
        <DirectionArrow x1={89} y1={104} x2={89} y2={84} color={CORAL} width={2.8} head={6.5} />
      </PedigreeCard>

      {/* Hero: Caring Father & Mother side-by-side guiding small muted child */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fff7ed" ring="#fed7aa" />
      <CalloutHalo cx={233} cy={82} rx={48} ry={40} color={CORAL} />
      {/* Dad left */}
      <path d="M 190 144 C 192 114 224 114 226 144 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <PortraitFace cx={208} cy={84} r={17} skin={SKIN_WARM} />
      <path d="M 192 79 C 193 62 223 62 224 79 Q 208 72 192 79 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="1.8" />
      {/* Mom right */}
      <path d="M 238 144 C 240 114 272 114 274 144 Z" fill={ROSE} stroke={INK} strokeWidth="2.2" />
      <path d="M 239 86 C 237 60 275 60 273 86 L 275 104 L 237 104 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.8" />
      <PortraitFace cx={256} cy={85} r={16.5} skin={SKIN} />
      <path d="M 240 79 C 244 64 268 64 272 79 Q 256 71 240 79 Z" fill={HAIR_BROWN} />
      {/* Muted small child centered in front */}
      <path d="M 216 156 C 218 136 248 136 250 156 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="2" />
      <circle cx={233} cy={126} r="11" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="2" />
      <HeartGlyph cx={233} cy={52} s={6.5} className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'father / dad (informal)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="58" y1="58" x2="120" y2="58" stroke="#cbd5e1" strokeWidth="2.2" />
        <line x1="89" y1="58" x2="89" y2="120" stroke="#cbd5e1" strokeWidth="2.2" />
        <TreeNode cx={58} cy={58} r={16} role="man" highlight accent={BLUE} />
        <TreeNode cx={120} cy={58} r={15} role="woman" muted />
        <TreeNode cx={89} cy={134} r={14} role="child" muted />
        <CurvedArrow d="M 82 118 Q 62 104 58 82" tipX={58} tipY={82} angleDeg={-90} color={BLUE} />
      </PedigreeCard>

      {/* Hero: Smiling Dad with shirt, tie & beard, waving arm + small muted child */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#eff6ff" ring="#bfdbfe" />
      <WavingArm sx={203} sy={134} hx={186} hy={108} sleeve="#2563eb" skin={SKIN_WARM} />
      <path d="M 192 150 C 195 112 267 112 270 150 Z" fill="#2563eb" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* White collar & red tie */}
      <polygon points="220,116 231,126 242,116 236,112 226,112" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
      <polygon points="228,123 234,123 236,148 231,152 226,148" fill={CORAL} stroke={INK} strokeWidth="1.7" />
      <PortraitFace cx={231} cy={82} r={22} skin={SKIN_WARM} mustache beard />
      <path d="M 210 74 C 211 50 251 50 252 74 C 242 65 220 65 210 74 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="2" />
      {/* Muted small kid silhouette on lower right */}
      <circle cx={274} cy={132} r="9.5" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.8" />
      <path d="M 263 154 C 264 141 284 141 285 154 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />
      <DirectionArrow x1={276} y1={42} x2={255} y2={58} color={BLUE} width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'mother / mom (informal US)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="58" y1="58" x2="120" y2="58" stroke="#cbd5e1" strokeWidth="2.2" />
        <line x1="89" y1="58" x2="89" y2="120" stroke="#cbd5e1" strokeWidth="2.2" />
        <TreeNode cx={58} cy={58} r={15} role="man" muted />
        <TreeNode cx={120} cy={58} r={16} role="woman" highlight accent={ROSE} />
        <TreeNode cx={89} cy={134} r={14} role="child" muted />
        <CurvedArrow d="M 96 118 Q 116 104 120 82" tipX={120} tipY={82} angleDeg={-90} color={ROSE} />
      </PedigreeCard>

      {/* Hero: Warm Mom with long chestnut hair, pearl necklace & rose cardigan */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fdf2f8" ring="#fbcfe8" />
      {/* Back hair */}
      <path d="M 202 80 C 198 50 264 50 260 80 L 266 122 C 250 128 212 128 196 122 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Rose cardigan & cream blouse */}
      <path d="M 194 150 C 198 114 264 114 268 150 Z" fill={ROSE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 220 118 Q 231 132 242 118 Z" fill="#fffbeb" stroke={INK} strokeWidth="1.6" />
      {/* Pearl necklace */}
      {[-10, -5, 0, 5, 10].map((dx) => (
        <circle key={dx} cx={231 + dx} cy={118 + Math.abs(dx) * 0.25} r="2.3" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      ))}
      <PortraitFace cx={231} cy={83} r={21} skin={SKIN} />
      <path d="M 210 79 C 212 56 250 56 252 79 C 240 68 222 66 210 79 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.8" />
      {/* Muted child offering tiny flower on lower left */}
      <circle cx={190} cy={134} r="9.5" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.8" />
      <path d="M 179 154 C 180 142 200 142 201 154 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />
      <HeartGlyph cx={268} cy={54} s={7} className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'stepmom / stepmum (informal UK) / stepmother (neutral)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        {/* Faded prior union on far left + Dad's biological line to Child */}
        <circle cx={32} cy={58} r={9} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="3 2" />
        <line x1="41" y1="58" x2="54" y2="58" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="3 2" />
        <line x1="68" y1="73" x2="68" y2="122" stroke="#94a3b8" strokeWidth="2.2" />
        {/* Remarriage link with rings to Stepmom */}
        <line x1="82" y1="58" x2="114" y2="58" stroke={AMBER} strokeWidth="2.6" />
        <WeddingRings cx={98} cy={46} scale={0.78} />
        <TreeNode cx={68} cy={58} r={14} role="man" muted />
        <TreeNode cx={132} cy={58} r={15.5} role="woman" highlight accent={CORAL} />
        <TreeNode cx={68} cy={136} r={13.5} role="child" muted />
        {/* Warm dashed step-bond from child to stepmom */}
        <CurvedArrow d="M 84 134 Q 124 126 132 82" tipX={132} tipY={82} angleDeg={-86} color={CORAL} dashed />
      </PedigreeCard>

      {/* Hero: Welcoming Stepmom in teal-amber dress extending warm heart gift to child */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fffbeb" ring="#fde68a" />
      <path d="M 206 84 C 204 52 268 52 266 84 L 270 118 L 202 118 Z" fill={HAIR_AUBURN} stroke={INK} strokeWidth="2.1" />
      <path d="M 200 150 C 204 114 268 114 272 150 Z" fill={TEAL} stroke={INK} strokeWidth="2.3" />
      <path d="M 222 116 L 236 134 L 250 116" fill="none" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
      <PortraitFace cx={236} cy={83} r={20} skin={SKIN} />
      <path d="M 216 78 C 220 57 254 57 256 78 Q 238 67 216 78 Z" fill={HAIR_AUBURN} stroke={INK} strokeWidth="1.8" />
      {/* Gold earrings */}
      <circle cx={215} cy={90} r="3" fill="#fbbf24" stroke={INK} strokeWidth="1.3" />
      <circle cx={257} cy={90} r="3" fill="#fbbf24" stroke={INK} strokeWidth="1.3" />
      {/* Muted child on left + twinkling step-family heart */}
      <circle cx={190} cy={130} r="10" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.9" />
      <path d="M 178 152 C 179 139 201 139 202 152 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.9" />
      <HeartGlyph cx={204} cy={106} s={6.8} className="vv-anim-heartbeat" />
      <WeddingRings cx={271} cy={50} scale={0.8} sparkle />
    </VocabSvgCanvas>
  ),

  'child / children (plural)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Top muted parents bar for offspring context */}
      <TreeNode cx={124} cy={30} r={12.5} role="man" muted />
      <TreeNode cx={180} cy={30} r={12.5} role="woman" muted />
      <line x1="137" y1="30" x2="167" y2="30" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="152" y1="30" x2="152" y2="54" stroke="#94a3b8" strokeWidth="2.2" />
      <path d="M 74 62 L 74 54 L 230 54 L 230 62" fill="none" stroke={CORAL} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Left singular card: 1 Child */}
      <rect x="20" y="66" width="104" height="108" rx="14" fill="#ffffff" stroke={CORAL} strokeWidth="2.2" />
      <circle cx="38" cy="84" r="10" fill="#fee2e2" stroke={CORAL} strokeWidth="1.6" />
      <text x="38" y="88" textAnchor="middle" fill={CORAL} fontSize="11" fontWeight="800">1</text>
      {/* Balloon */}
      <g className="vv-box vv-anim-float">
        <line x1="98" y1="102" x2="92" y2="128" stroke="#64748b" strokeWidth="1.6" />
        <ellipse cx="98" cy="92" rx="9" ry="11" fill="#fb7185" stroke={INK} strokeWidth="1.8" />
      </g>
      <path d="M 52 162 C 54 134 90 134 92 162 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
      <PortraitFace cx={72} cy={116} r={16} skin={SKIN} freckles />
      <path d="M 56 111 C 58 95 86 95 88 111 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.8" />

      {/* Arrow between singular & plural */}
      <DirectionArrow x1={131} y1={120} x2={149} y2={120} color={CORAL} width={2.8} head={6} />

      {/* Right plural card: 3 Children playing */}
      <rect x="156" y="66" width="128" height="108" rx="14" fill="#fff7ed" stroke={CORAL} strokeWidth="2.2" />
      <rect x="166" y="74" width="26" height="18" rx="9" fill={CORAL} />
      <text x="179" y="87" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">2+</text>
      {/* Kid 1 */}
      <path d="M 168 162 C 170 138 198 138 200 162 Z" fill={GREEN} stroke={INK} strokeWidth="2" />
      <PortraitFace cx={184} cy={122} r={13.5} skin={SKIN_WARM} />
      <path d="M 171 118 C 173 104 195 104 197 118 Z" fill={HAIR_DARK} />
      {/* Kid 2 center */}
      <path d="M 206 162 C 208 136 236 136 238 162 Z" fill={ROSE} stroke={INK} strokeWidth="2" />
      <PortraitFace cx={222} cy={118} r={14} skin={SKIN} />
      <circle cx={208} cy={114} r="5" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.5" />
      <circle cx={236} cy={114} r="5" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.5" />
      <path d="M 209 114 C 211 101 233 101 235 114 Z" fill={HAIR_BROWN} />
      {/* Kid 3 right + bouncing ball */}
      <path d="M 244 162 C 246 140 272 140 274 162 Z" fill={AMBER} stroke={INK} strokeWidth="2" />
      <PortraitFace cx={259} cy={124} r={13} skin={SKIN_DEEP} />
      <path d="M 247 120 C 249 106 269 106 271 120 Z" fill={HAIR_DARK} />
      <g className="vv-box vv-anim-bounce">
        <circle cx={252} cy={92} r="8.5" fill="#38bdf8" stroke={INK} strokeWidth="1.8" />
        <path d="M 244 92 Q 252 86 260 92" stroke="#fde047" strokeWidth="2" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'son': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="60" y1="54" x2="118" y2="54" stroke="#cbd5e1" strokeWidth="2.2" />
        <line x1="89" y1="54" x2="89" y2="94" stroke="#94a3b8" strokeWidth="2.2" />
        <path d="M 58 118 L 58 94 L 120 94 L 120 118" fill="none" stroke="#94a3b8" strokeWidth="2.2" />
        <TreeNode cx={60} cy={54} r={14} role="man" muted />
        <TreeNode cx={118} cy={54} r={14} role="woman" muted />
        <TreeNode cx={58} cy={134} r={16} role="boy" highlight accent={BLUE} />
        <TreeNode cx={120} cy={134} r={14} role="girl" muted />
        <DirectionArrow x1={89} y1={74} x2={68} y2={112} color={BLUE} width={2.8} head={6.5} />
      </PedigreeCard>

      {/* Hero: Muted Dad & Mom silhouettes standing proudly behind bright Son */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#eff6ff" ring="#bfdbfe" />
      {/* Muted parents in background */}
      <circle cx={207} cy={66} r="13" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.8" />
      <path d="M 188 122 C 190 88 224 88 226 122 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />
      <circle cx={259} cy={68} r="12.5" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.8" />
      <path d="M 241 122 C 243 90 275 90 277 122 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />

      {/* Highlighted Son in foreground */}
      <CalloutHalo cx={233} cy={114} rx={36} ry={40} color={BLUE} />
      <path d="M 203 154 C 206 122 260 122 263 154 Z" fill="#2563eb" stroke={INK} strokeWidth="2.4" />
      <path d="M 217 128 L 249 128 L 245 154 L 221 154 Z" fill="#ffffff" opacity="0.25" />
      <PortraitFace cx={233} cy={102} r={18.5} skin={SKIN} freckles />
      {/* Sporty boy hair tuft */}
      <path d="M 215 96 C 215 76 251 76 251 96 L 244 89 L 236 94 L 227 88 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      {/* Soccer ball held at hip */}
      <circle cx={258} cy={142} r="10.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <polygon points="258,136 263,140 261,146 255,146 253,140" fill={INK} />
      <DirectionArrow x1={186} y1={142} x2={204} y2={132} color={BLUE} width={3} head={6.5} />
    </VocabSvgCanvas>
  ),

  'daughter': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="60" y1="54" x2="118" y2="54" stroke="#cbd5e1" strokeWidth="2.2" />
        <line x1="89" y1="54" x2="89" y2="94" stroke="#94a3b8" strokeWidth="2.2" />
        <path d="M 58 118 L 58 94 L 120 94 L 120 118" fill="none" stroke="#94a3b8" strokeWidth="2.2" />
        <TreeNode cx={60} cy={54} r={14} role="man" muted />
        <TreeNode cx={118} cy={54} r={14} role="woman" muted />
        <TreeNode cx={58} cy={134} r={14} role="boy" muted />
        <TreeNode cx={120} cy={134} r={16} role="girl" highlight accent={ROSE} />
        <DirectionArrow x1={89} y1={74} x2={110} y2={112} color={ROSE} width={2.8} head={6.5} />
      </PedigreeCard>

      {/* Hero: Muted parents standing fondly behind bright Daughter */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fdf2f8" ring="#fbcfe8" />
      <circle cx={207} cy={66} r="13" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.8" />
      <path d="M 188 122 C 190 88 224 88 226 122 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />
      <circle cx={259} cy={68} r="12.5" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.8" />
      <path d="M 241 122 C 243 90 275 90 277 122 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />

      {/* Highlighted Daughter in foreground */}
      <CalloutHalo cx={233} cy={114} rx={37} ry={40} color={ROSE} />
      <path d="M 209 102 C 206 78 260 78 257 102 L 262 128 L 204 128 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="2" />
      <path d="M 204 154 C 208 122 258 122 262 154 Z" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      {/* Peter Pan white collar */}
      <path d="M 221 124 Q 227 133 233 125 Q 239 133 245 124" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
      <PortraitFace cx={233} cy={103} r={18} skin={SKIN} />
      <path d="M 215 98 C 218 80 248 80 251 98 Q 233 89 215 98 Z" fill={HAIR_DARK} />
      {/* Coral hair ribbon bow */}
      <polygon points="247,84 256,79 255,90" fill={ROSE} stroke={INK} strokeWidth="1.5" />
      <polygon points="247,84 239,79 240,90" fill={ROSE} stroke={INK} strokeWidth="1.5" />
      <circle cx="247" cy="84" r="2.8" fill="#fde047" stroke={INK} strokeWidth="1.3" />
      <DirectionArrow x1={282} y1={142} x2={263} y2={132} color={ROSE} width={3} head={6.5} />
    </VocabSvgCanvas>
  ),

  'grandparent': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <CalloutHalo cx={89} cy={44} rx={54} ry={21} color={AMBER} />
        <line x1="62" y1="44" x2="116" y2="44" stroke={AMBER} strokeWidth="2.4" />
        <line x1="89" y1="44" x2="89" y2="82" stroke="#94a3b8" strokeWidth="2" />
        <line x1="62" y1="96" x2="116" y2="96" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="96" x2="89" y2="134" stroke="#cbd5e1" strokeWidth="2" />
        <TreeNode cx={62} cy={44} r={13} role="grandpa" />
        <TreeNode cx={116} cy={44} r={13} role="grandma" />
        <TreeNode cx={62} cy={96} r={12} role="man" muted />
        <TreeNode cx={116} cy={96} r={12} role="woman" muted />
        <TreeNode cx={89} cy={148} r={12} role="child" muted />
        <DirectionArrow x1={146} y1={74} x2={132} y2={58} color={AMBER} width={2.8} head={6} />
      </PedigreeCard>

      {/* Hero: Silver-haired Grandpa & Grandma with round glasses, bow tie, pearls & cane */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fffbeb" ring="#fde68a" />
      {/* Grandpa left */}
      <path d="M 184 148 C 186 114 228 114 230 148 Z" fill={TEAL} stroke={INK} strokeWidth="2.2" />
      <polygon points="201,121 207,125 201,129" fill={CORAL} stroke={INK} strokeWidth="1.4" />
      <polygon points="213,121 207,125 213,129" fill={CORAL} stroke={INK} strokeWidth="1.4" />
      <PortraitFace cx={207} cy={90} r={17.5} skin={SKIN_WARM} glasses mustache wrinkles />
      <path d="M 190 84 C 192 67 222 67 224 84 Q 207 78 190 84 Z" fill={HAIR_SILVER} stroke={INK} strokeWidth="1.8" />
      {/* Wooden walking cane */}
      <path d="M 186 152 L 186 124 A 6 6 0 0 1 198 124" fill="none" stroke="#92400e" strokeWidth="3.2" strokeLinecap="round" />

      {/* Grandma right */}
      <circle cx={258} cy={63} r="9.5" fill={HAIR_SILVER} stroke={INK} strokeWidth="1.9" />
      <path d="M 234 148 C 236 114 278 114 280 148 Z" fill={PURPLE} stroke={INK} strokeWidth="2.2" />
      <PortraitFace cx={257} cy={91} r={17} skin={SKIN} glasses wrinkles />
      <path d="M 240 85 C 242 68 272 68 274 85 Q 257 77 240 85 Z" fill={HAIR_SILVER} stroke={INK} strokeWidth="1.8" />
      {[-7, -2, 3, 8].map((dx) => (
        <circle key={dx} cx={256 + dx} cy={117} r="2" fill="#ffffff" stroke={INK} strokeWidth="1" />
      ))}
      <HeartGlyph cx={232} cy={52} s={6.5} className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'grandchildren': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="62" y1="42" x2="116" y2="42" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="42" x2="89" y2="92" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="92" x2="89" y2="118" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 44 132 L 44 118 L 134 118 L 134 132" fill="none" stroke={CORAL} strokeWidth="2.2" />
        <TreeNode cx={62} cy={42} r={12} role="grandpa" muted />
        <TreeNode cx={116} cy={42} r={12} role="grandma" muted />
        <TreeNode cx={89} cy={92} r={12} role="man" muted />
        <CalloutHalo cx={89} cy={146} rx={62} ry={20} color={CORAL} />
        <TreeNode cx={44} cy={146} r={12} role="boy" />
        <TreeNode cx={89} cy={146} r={12} role="girl" />
        <TreeNode cx={134} cy={146} r={12} role="child" />
      </PedigreeCard>

      {/* Hero: Muted grandparents above + 3 happy grandchildren in front */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fff7ed" ring="#fed7aa" />
      {/* Muted Grandpa & Grandma in upper background */}
      <circle cx={213} cy={62} r="12" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.8" />
      <path d="M 197 98 C 199 78 227 78 229 98 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />
      <circle cx={253} cy={50} r="6" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.5" />
      <circle cx={253} cy={62} r="12" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.8" />
      <path d="M 237 98 C 239 78 267 78 269 98 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />

      {/* 3 Bright Grandchildren */}
      <CalloutHalo cx={233} cy={128} rx={54} ry={28} color={CORAL} />
      <g className="vv-box vv-anim-float">
        <path d="M 184 152 C 186 130 212 130 214 152 Z" fill={BLUE} stroke={INK} strokeWidth="2" />
        <PortraitFace cx={199} cy={118} r={13} skin={SKIN} />
        <path d="M 187 113 C 189 101 209 101 211 113 Z" fill={HAIR_BROWN} />

        <path d="M 218 154 C 220 130 246 130 248 154 Z" fill={ROSE} stroke={INK} strokeWidth="2" />
        <PortraitFace cx={233} cy={116} r={13.5} skin={SKIN_WARM} />
        <circle cx={220} cy={112} r="4.5" fill={HAIR_DARK} />
        <circle cx={246} cy={112} r="4.5" fill={HAIR_DARK} />
        <path d="M 220 112 C 222 99 244 99 246 112 Z" fill={HAIR_DARK} />

        <path d="M 252 152 C 254 132 278 132 280 152 Z" fill={GREEN} stroke={INK} strokeWidth="2" />
        <PortraitFace cx={266} cy={120} r={12.5} skin={SKIN_DEEP} />
        <path d="M 255 116 C 257 104 275 104 277 116 Z" fill={HAIR_DARK} />
      </g>
    </VocabSvgCanvas>
  ),

  'granddaughter': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="62" y1="42" x2="116" y2="42" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="42" x2="89" y2="92" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="92" x2="89" y2="118" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 58 132 L 58 118 L 120 118 L 120 132" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <TreeNode cx={62} cy={42} r={12} role="grandpa" muted />
        <TreeNode cx={116} cy={42} r={12} role="grandma" muted />
        <TreeNode cx={89} cy={92} r={12} role="woman" muted />
        <TreeNode cx={58} cy={146} r={12} role="boy" muted />
        <TreeNode cx={120} cy={146} r={14} role="girl" highlight accent={ROSE} />
        <CurvedArrow d="M 124 56 Q 146 98 132 130" tipX={132} tipY={130} angleDeg={112} color={ROSE} dashed />
      </PedigreeCard>

      {/* Hero: Muted Grandma on left + bright smiling Granddaughter with twin braids */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fdf2f8" ring="#fbcfe8" />
      {/* Muted Grandma on left */}
      <circle cx={198} cy={56} r="7.5" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.6" />
      <PortraitFace cx={198} cy={78} r={14.5} muted glasses wrinkles />
      <path d="M 181 132 C 183 98 213 98 215 132 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />

      {/* Highlighted Granddaughter on right */}
      <CalloutHalo cx={246} cy={114} rx={34} ry={38} color={ROSE} />
      {/* Twin braids */}
      <path d="M 228 106 L 222 128" stroke={HAIR_BROWN} strokeWidth="6" strokeLinecap="round" />
      <path d="M 264 106 L 270 128" stroke={HAIR_BROWN} strokeWidth="6" strokeLinecap="round" />
      <circle cx={222} cy={128} r="3.5" fill={ROSE} stroke={INK} strokeWidth="1.3" />
      <circle cx={270} cy={128} r="3.5" fill={ROSE} stroke={INK} strokeWidth="1.3" />
      <path d="M 218 152 C 221 122 271 122 274 152 Z" fill={ROSE} stroke={INK} strokeWidth="2.3" />
      <PortraitFace cx={246} cy={104} r={17.5} skin={SKIN} freckles />
      <path d="M 229 98 C 231 80 261 80 263 98 Q 246 90 229 98 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.8" />
      <HeartGlyph cx={222} cy={72} s={6.2} className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'grandson': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="62" y1="42" x2="116" y2="42" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="42" x2="89" y2="92" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="92" x2="89" y2="118" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 58 132 L 58 118 L 120 118 L 120 132" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <TreeNode cx={62} cy={42} r={12} role="grandpa" muted />
        <TreeNode cx={116} cy={42} r={12} role="grandma" muted />
        <TreeNode cx={89} cy={92} r={12} role="man" muted />
        <TreeNode cx={58} cy={146} r={14} role="boy" highlight accent={BLUE} />
        <TreeNode cx={120} cy={146} r={12} role="girl" muted />
        <CurvedArrow d="M 54 56 Q 32 98 46 130" tipX={46} tipY={130} angleDeg={68} color={BLUE} dashed />
      </PedigreeCard>

      {/* Hero: Muted Grandpa with cane on left + bright smiling Grandson in cap on right */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#eff6ff" ring="#bfdbfe" />
      <PortraitFace cx={198} cy={78} r={14.5} muted glasses mustache wrinkles />
      <path d="M 181 132 C 183 98 213 98 215 132 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />
      <path d="M 180 138 L 180 114 A 5 5 0 0 1 190 114" fill="none" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />

      {/* Highlighted Grandson */}
      <CalloutHalo cx={246} cy={114} rx={34} ry={38} color={BLUE} />
      <WavingArm sx={263} sy={138} hx={277} hy={116} sleeve={TEAL} skin={SKIN_WARM} handR={6} />
      <path d="M 218 152 C 221 122 271 122 274 152 Z" fill={TEAL} stroke={INK} strokeWidth="2.3" />
      <line x1="224" y1="138" x2="268" y2="138" stroke="#fde047" strokeWidth="3" />
      <PortraitFace cx={246} cy={105} r={17.5} skin={SKIN_WARM} freckles />
      {/* Red baseball cap */}
      <path d="M 228 97 C 229 79 263 79 264 97 Z" fill={CORAL} stroke={INK} strokeWidth="1.9" />
      <path d="M 244 95 L 271 97 Q 268 91 252 91 Z" fill="#b91c1c" stroke={INK} strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'only child': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="60" y1="52" x2="118" y2="52" stroke="#cbd5e1" strokeWidth="2.2" />
        <line x1="89" y1="52" x2="89" y2="116" stroke={CORAL} strokeWidth="2.8" />
        <TreeNode cx={60} cy={52} r={14} role="man" muted />
        <TreeNode cx={118} cy={52} r={14} role="woman" muted />
        {/* Empty crossed-out sibling slots on left and right */}
        <circle cx={40} cy={134} r={12} fill="none" stroke="#cbd5e1" strokeWidth="1.7" strokeDasharray="3.5 3" />
        <path d="M 35 129 L 45 139 M 45 129 L 35 139" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx={138} cy={134} r={12} fill="none" stroke="#cbd5e1" strokeWidth="1.7" strokeDasharray="3.5 3" />
        <path d="M 133 129 L 143 139 M 143 129 L 133 139" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
        {/* Single central child */}
        <TreeNode cx={89} cy={134} r={16} role="child" highlight accent={CORAL} />
      </PedigreeCard>

      {/* Hero: Spotlight on lone child flanked by muted Mom & Dad, '1' badge */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fffbeb" ring="#fde68a" />
      <polygon points="233,44 198,150 268,150" fill="#fef08a" opacity="0.45" />
      <circle cx={193} cy={96} r="11" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.7" />
      <path d="M 179 144 C 180 116 206 116 207 144 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.7" />
      <circle cx={273} cy={96} r="11" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.7" />
      <path d="M 259 144 C 260 116 286 116 287 144 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.7" />

      {/* Lone Child in center */}
      <path d="M 206 152 C 209 122 257 122 260 152 Z" fill={CORAL} stroke={INK} strokeWidth="2.3" />
      <StarFourPoint cx={233} cy={139} r={7} fill="#fde047" className="vv-anim-twinkle" />
      <PortraitFace cx={233} cy={104} r={18} skin={SKIN} />
      <path d="M 215 99 C 218 81 248 81 251 99 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.8" />
      {/* Numeric '1' crown badge */}
      <circle cx={233} cy={60} r="12" fill={CORAL} stroke="#ffffff" strokeWidth="2" />
      <text x="233" y="64.5" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">1</text>
    </VocabSvgCanvas>
  ),

  'twins': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Muted Parents + classic V-shaped twin pedigree split from a single point */}
      <TreeNode cx={126} cy={26} r={11.5} role="man" muted />
      <TreeNode cx={178} cy={26} r={11.5} role="woman" muted />
      <line x1="138" y1="26" x2="166" y2="26" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="152" y1="26" x2="152" y2="42" stroke={TEAL} strokeWidth="2.4" />
      <line x1="152" y1="42" x2="98" y2="68" stroke={TEAL} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="152" y1="42" x2="206" y2="68" stroke={TEAL} strokeWidth="2.6" strokeLinecap="round" />

      {/* Badge ×2 */}
      <rect x="242" y="18" width="38" height="24" rx="12" fill={TEAL} stroke={INK} strokeWidth="1.8" />
      <text x="261" y="34" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800">{'\u00d72'}</text>

      {/* Twin A & Twin B -- identical curls, freckles, and matching striped sweaters */}
      {[96, 208].map((cx, idx) => (
        <g key={cx}>
          <CalloutHalo cx={cx} cy={120} rx={42} ry={48} color={TEAL} />
          <WavingArm
            sx={idx === 0 ? cx - 20 : cx + 20}
            sy={144}
            hx={idx === 0 ? cx - 36 : cx + 36}
            hy={120}
            sleeve={TEAL}
            skin={SKIN}
            handR={6.5}
            delay={idx === 1}
          />
          <path d={`M ${cx - 30} 166 C ${cx - 27} 126 ${cx + 27} 126 ${cx + 30} 166 Z`} fill={TEAL} stroke={INK} strokeWidth="2.4" />
          <line x1={cx - 24} y1="146" x2={cx + 24} y2="146" stroke="#fde047" strokeWidth="4" />
          <line x1={cx - 27} y1="156" x2={cx + 27} y2="156" stroke="#ffffff" strokeWidth="3.5" />
          <PortraitFace cx={cx} cy={104} r={21} skin={SKIN} freckles />
          <path
            d={`M ${cx - 20} 96 C ${cx - 18} 75 ${cx + 18} 75 ${cx + 20} 96 Q ${cx} 87 ${cx - 20} 96 Z`}
            fill={HAIR_AUBURN}
            stroke={INK}
            strokeWidth="2"
          />
          <path d={`M ${cx - 2} 79 Q ${cx + 5} 70 ${cx + 9} 78`} fill="none" stroke={HAIR_AUBURN} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {/* Equals sign between identical twins */}
      <line x1="145" y1="114" x2="159" y2="114" stroke={TEAL} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="145" y1="123" x2="159" y2="123" stroke={TEAL} strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'triplets': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={116} ry={8} />
      {/* Muted Parents + 3-way simultaneous trifurcation */}
      <TreeNode cx={126} cy={24} r={11} role="man" muted />
      <TreeNode cx={178} cy={24} r={11} role="woman" muted />
      <line x1="137" y1="24" x2="167" y2="24" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="152" y1="24" x2="152" y2="40" stroke={PURPLE} strokeWidth="2.4" />
      <line x1="152" y1="40" x2="66" y2="68" stroke={PURPLE} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="152" y1="40" x2="152" y2="68" stroke={PURPLE} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="152" y1="40" x2="238" y2="68" stroke={PURPLE} strokeWidth="2.5" strokeLinecap="round" />

      <rect x="246" y="16" width="38" height="24" rx="12" fill={PURPLE} stroke={INK} strokeWidth="1.8" />
      <text x="265" y="32" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800">{'\u00d73'}</text>

      {/* Three identical triplets side-by-side */}
      {[66, 152, 238].map((cx, idx) => (
        <g key={cx} className={`vv-box ${idx === 1 ? 'vv-anim-float-delay' : 'vv-anim-float'}`}>
          <CalloutHalo cx={cx} cy={122} rx={36} ry={43} color={PURPLE} />
          {/* Matching scalloped swaddle/bib */}
          <path d={`M ${cx - 26} 162 C ${cx - 24} 126 ${cx + 24} 126 ${cx + 26} 162 Z`} fill="#8b5cf6" stroke={INK} strokeWidth="2.2" />
          <path d={`M ${cx - 14} 129 A 14 12 0 0 0 ${cx + 14} 129 Z`} fill="#fef3c7" stroke={INK} strokeWidth="1.7" />
          <text x={cx} y="138" textAnchor="middle" fill={INK} fontSize="9.5" fontWeight="800">{idx + 1}</text>
          <PortraitFace cx={cx} cy={105} r={18.5} skin={SKIN} />
          {/* Matching single golden curl */}
          <path d={`M ${cx - 3} 86 C ${cx - 6} 76 ${cx + 8} 76 ${cx + 3} 87`} fill="none" stroke={HAIR_BLONDE} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Brothers, sisters, and extended family (12 terms)
     ======================================================================== */

  'sibling': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="60" y1="48" x2="118" y2="48" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="48" x2="89" y2="84" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 40 116 L 40 84 L 136 84 L 136 116" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <line x1="98" y1="84" x2="98" y2="116" stroke="#94a3b8" strokeWidth="2" />
        <TreeNode cx={60} cy={48} r={13} role="man" muted />
        <TreeNode cx={118} cy={48} r={13} role="woman" muted />
        <TreeNode cx={40} cy={134} r={13.5} role="man" ego />
        <CalloutHalo cx={117} cy={134} rx={38} ry={22} color={CORAL} />
        <TreeNode cx={98} cy={134} r={13} role="boy" />
        <TreeNode cx={136} cy={134} r={13} role="girl" />
        <DirectionArrow x1={57} y1={134} x2={76} y2={134} color={CORAL} width={2.6} head={5.5} />
      </PedigreeCard>

      {/* Hero: Brother & Sister standing arm-in-arm doing a high-five */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fff7ed" ring="#fed7aa" />
      {/* Brother left */}
      <path d="M 184 150 C 186 118 226 118 228 150 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <PortraitFace cx={206} cy={98} r={16.5} skin={SKIN_WARM} />
      <path d="M 190 92 C 192 76 220 76 222 92 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="1.7" />
      {/* Sister right */}
      <path d="M 242 98 C 240 74 278 74 276 98 L 280 124 L 238 124 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.8" />
      <path d="M 238 150 C 240 118 280 118 282 150 Z" fill={ROSE} stroke={INK} strokeWidth="2.2" />
      <PortraitFace cx={259} cy={99} r={16.5} skin={SKIN} />
      <path d="M 243 93 C 246 78 272 78 275 93 Q 259 86 243 93 Z" fill={HAIR_BROWN} />
      {/* Connected high-five arms & hands */}
      <line x1="218" y1="132" x2="230" y2="108" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <line x1="218" y1="132" x2="230" y2="108" stroke={BLUE} strokeWidth="6" strokeLinecap="round" />
      <line x1="246" y1="132" x2="234" y2="108" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <line x1="246" y1="132" x2="234" y2="108" stroke={ROSE} strokeWidth="6" strokeLinecap="round" />
      <circle cx="229" cy="105" r="5" fill={SKIN_WARM} stroke={INK} strokeWidth="1.8" />
      <circle cx="235" cy="105" r="5" fill={SKIN} stroke={INK} strokeWidth="1.8" />
      <StarFourPoint cx={232} cy={66} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'brother': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="60" y1="50" x2="118" y2="50" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="50" x2="89" y2="88" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 54 118 L 54 88 L 124 88 L 124 118" fill="none" stroke="#94a3b8" strokeWidth="2.2" />
        <TreeNode cx={60} cy={50} r={13.5} role="man" muted />
        <TreeNode cx={118} cy={50} r={13.5} role="woman" muted />
        <TreeNode cx={54} cy={134} r={14} role="man" ego />
        <TreeNode cx={124} cy={134} r={16} role="boy" highlight accent={BLUE} />
        <DirectionArrow x1={73} y1={134} x2={101} y2={134} color={BLUE} width={2.8} head={6.5} />
      </PedigreeCard>

      {/* Hero: Friendly Brother in royal-blue varsity hoodie waving */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#eff6ff" ring="#bfdbfe" />
      <WavingArm sx={258} sy={134} hx={275} hy={108} sleeve="#2563eb" skin={SKIN_WARM} />
      <path d="M 196 150 C 199 112 267 112 270 150 Z" fill="#2563eb" stroke={INK} strokeWidth="2.4" />
      {/* Varsity white collar & shoulder stripes */}
      <path d="M 218 116 Q 233 128 248 116" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="233" y1="124" x2="233" y2="150" stroke="#ffffff" strokeWidth="2.2" />
      <PortraitFace cx={233} cy={84} r={21} skin={SKIN_WARM} />
      <path d="M 212 78 C 213 54 253 54 254 78 L 245 71 L 234 76 L 222 70 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'sister': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="60" y1="50" x2="118" y2="50" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="50" x2="89" y2="88" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 54 118 L 54 88 L 124 88 L 124 118" fill="none" stroke="#94a3b8" strokeWidth="2.2" />
        <TreeNode cx={60} cy={50} r={13.5} role="man" muted />
        <TreeNode cx={118} cy={50} r={13.5} role="woman" muted />
        <TreeNode cx={54} cy={134} r={14} role="man" ego />
        <TreeNode cx={124} cy={134} r={16} role="girl" highlight accent={ROSE} />
        <DirectionArrow x1={73} y1={134} x2={101} y2={134} color={ROSE} width={2.8} head={6.5} />
      </PedigreeCard>

      {/* Hero: Friendly Sister with side ponytail, headband & berry sweater waving */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fdf2f8" ring="#fbcfe8" />
      <WavingArm sx={258} sy={135} hx={275} hy={110} sleeve={ROSE} skin={SKIN} />
      {/* Side ponytail */}
      <path d="M 252 74 C 272 72 278 96 266 112 C 258 104 256 88 252 74 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="2" />
      <path d="M 198 150 C 201 114 265 114 268 150 Z" fill={ROSE} stroke={INK} strokeWidth="2.4" />
      <path d="M 218 118 Q 233 128 248 118" fill="none" stroke="#fce7f3" strokeWidth="3" strokeLinecap="round" />
      <PortraitFace cx={233} cy={85} r={20.5} skin={SKIN} />
      <path d="M 212 80 C 215 56 251 56 254 80 Q 233 69 212 80 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.9" />
      {/* Yellow headband */}
      <path d="M 214 75 A 20 18 0 0 1 252 75" fill="none" stroke="#fbbf24" strokeWidth="3.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'stepbrother': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        {/* Cozy shared house roof outline showing blended household */}
        <path d="M 26 52 L 89 24 L 152 52" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Two remarried parents with separate biological lines */}
        <line x1="66" y1="60" x2="112" y2="60" stroke={AMBER} strokeWidth="2.5" />
        <WeddingRings cx={89} cy={47} scale={0.75} />
        <line x1="52" y1="74" x2="52" y2="120" stroke="#94a3b8" strokeWidth="2.2" />
        <line x1="126" y1="74" x2="126" y2="120" stroke="#94a3b8" strokeWidth="2.2" />
        <TreeNode cx={52} cy={60} r={13.5} role="man" muted />
        <TreeNode cx={126} cy={60} r={13.5} role="woman" muted />
        <TreeNode cx={52} cy={136} r={13.5} role="man" ego />
        <TreeNode cx={126} cy={136} r={15.5} role="boy" highlight accent={TEAL} />
        <DirectionArrow x1={70} y1={136} x2={104} y2={136} color={TEAL} width={2.6} head={6} />
      </PedigreeCard>

      {/* Hero: Stepbrother in olive-teal hoodie waving beside muted Ego under wedding rings badge */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#f0fdfa" ring="#99f6e4" />
      <WeddingRings cx={270} cy={50} scale={0.82} sparkle />
      <WavingArm sx={260} sy={135} hx={276} hy={110} sleeve={TEAL} skin={SKIN} handR={6.5} />
      <path d="M 200 150 C 203 114 267 114 270 150 Z" fill={TEAL} stroke={INK} strokeWidth="2.4" />
      <path d="M 222 116 L 235 132 L 248 116" fill="#fef3c7" stroke={INK} strokeWidth="1.7" />
      <PortraitFace cx={235} cy={86} r={20} skin={SKIN} freckles />
      <path d="M 215 80 C 217 57 253 57 255 80 L 244 74 L 233 79 L 223 73 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.9" />
      {/* Muted blue Ego silhouette on lower-left + warm blended-family star */}
      <circle cx={190} cy={128} r="10" fill="#dbeafe" stroke={BLUE} strokeWidth="1.9" />
      <path d="M 178 152 C 179 139 201 139 202 152 Z" fill="#93c5fd" stroke={BLUE} strokeWidth="1.9" />
      <StarFourPoint cx={202} cy={104} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'stepsister': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <path d="M 26 52 L 89 24 L 152 52" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="66" y1="60" x2="112" y2="60" stroke={AMBER} strokeWidth="2.5" />
        <WeddingRings cx={89} cy={47} scale={0.75} />
        <line x1="52" y1="74" x2="52" y2="120" stroke="#94a3b8" strokeWidth="2.2" />
        <line x1="126" y1="74" x2="126" y2="120" stroke="#94a3b8" strokeWidth="2.2" />
        <TreeNode cx={52} cy={60} r={13.5} role="man" muted />
        <TreeNode cx={126} cy={60} r={13.5} role="woman" muted />
        <TreeNode cx={52} cy={136} r={13.5} role="man" ego />
        <TreeNode cx={126} cy={136} r={15.5} role="girl" highlight accent={PURPLE} />
        <DirectionArrow x1={70} y1={136} x2={104} y2={136} color={PURPLE} width={2.6} head={6} />
      </PedigreeCard>

      {/* Hero: Stepsister in violet cardigan waving beside muted Ego & wedding rings badge */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#f5f3ff" ring="#ddd6fe" />
      <WeddingRings cx={270} cy={50} scale={0.82} sparkle />
      <WavingArm sx={258} sy={135} hx={275} hy={110} sleeve={PURPLE} skin={SKIN_WARM} handR={6.5} />
      <path d="M 206 86 C 204 56 266 56 264 86 L 268 120 L 202 120 Z" fill={HAIR_AUBURN} stroke={INK} strokeWidth="2" />
      <path d="M 202 150 C 205 114 265 114 268 150 Z" fill={PURPLE} stroke={INK} strokeWidth="2.4" />
      <path d="M 224 116 Q 235 130 246 116 Z" fill="#fef3c7" stroke={INK} strokeWidth="1.6" />
      <PortraitFace cx={235} cy={86} r={19.5} skin={SKIN_WARM} />
      <path d="M 215 80 C 218 58 252 58 255 80 Q 235 70 215 80 Z" fill={HAIR_AUBURN} />
      {/* Muted blue Ego silhouette on lower-left + warm heart */}
      <circle cx={190} cy={128} r="10" fill="#dbeafe" stroke={BLUE} strokeWidth="1.9" />
      <path d="M 178 152 C 179 139 201 139 202 152 Z" fill="#93c5fd" stroke={BLUE} strokeWidth="1.9" />
      <HeartGlyph cx={203} cy={106} s={6} fill="#c084fc" stroke={PURPLE} className="vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'aunt': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        {/* Gen 1 Grandparents -> Gen 2 Parent (left) & Aunt (right) -> Gen 3 Ego (bottom-left) */}
        <line x1="70" y1="40" x2="108" y2="40" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="40" x2="89" y2="66" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 52 80 L 52 66 L 126 66 L 126 80" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <line x1="52" y1="106" x2="52" y2="132" stroke="#94a3b8" strokeWidth="2" />
        <TreeNode cx={70} cy={40} r={11} role="grandpa" muted />
        <TreeNode cx={108} cy={40} r={11} role="grandma" muted />
        <TreeNode cx={52} cy={94} r={12.5} role="man" muted />
        <TreeNode cx={126} cy={94} r={15} role="woman" highlight accent={ROSE} />
        <TreeNode cx={52} cy={148} r={13} role="man" ego />
        <CurvedArrow d="M 68 146 Q 116 142 124 116" tipX={124} tipY={116} angleDeg={-76} color={ROSE} />
      </PedigreeCard>

      {/* Hero: Stylish Aunt with chic bob hair, glasses, drop earrings & emerald scarf */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fdf2f8" ring="#fbcfe8" />
      <WavingArm sx={258} sy={135} hx={274} hy={112} sleeve={ROSE} skin={SKIN} />
      <path d="M 203 86 C 201 52 265 52 263 86 C 264 102 256 108 250 108 L 216 108 C 210 108 202 102 203 86 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="2.1" />
      <path d="M 198 150 C 201 114 265 114 268 150 Z" fill={ROSE} stroke={INK} strokeWidth="2.4" />
      {/* Chic amber neck scarf */}
      <path d="M 218 114 Q 233 126 248 114 L 242 134 L 233 124 L 224 134 Z" fill="#fbbf24" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <PortraitFace cx={233} cy={84} r={20} skin={SKIN} glasses />
      <path d="M 213 78 C 216 56 250 56 253 78 Q 234 68 213 78 Z" fill={HAIR_DARK} />
      <circle cx={211} cy={93} r="3.2" fill={TEAL} stroke={INK} strokeWidth="1.3" />
      <circle cx={255} cy={93} r="3.2" fill={TEAL} stroke={INK} strokeWidth="1.3" />
    </VocabSvgCanvas>
  ),

  'uncle': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="70" y1="40" x2="108" y2="40" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="40" x2="89" y2="66" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 52 80 L 52 66 L 126 66 L 126 80" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <line x1="52" y1="106" x2="52" y2="132" stroke="#94a3b8" strokeWidth="2" />
        <TreeNode cx={70} cy={40} r={11} role="grandpa" muted />
        <TreeNode cx={108} cy={40} r={11} role="grandma" muted />
        <TreeNode cx={52} cy={94} r={12.5} role="woman" muted />
        <TreeNode cx={126} cy={94} r={15} role="man" highlight accent={TEAL} />
        <TreeNode cx={52} cy={148} r={13} role="man" ego />
        <CurvedArrow d="M 68 146 Q 116 142 124 116" tipX={124} tipY={116} angleDeg={-76} color={TEAL} />
      </PedigreeCard>

      {/* Hero: Jovial Uncle with friendly mustache, glasses, amber vest & teal shirt */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#f0fdfa" ring="#99f6e4" />
      <WavingArm sx={258} sy={134} hx={275} hy={110} sleeve={TEAL} skin={SKIN_WARM} />
      <path d="M 196 150 C 199 112 267 112 270 150 Z" fill={TEAL} stroke={INK} strokeWidth="2.4" />
      {/* Warm amber sweater-vest center */}
      <path d="M 212 116 L 233 136 L 254 116 L 258 150 L 208 150 Z" fill="#f59e0b" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <PortraitFace cx={233} cy={84} r={21} skin={SKIN_WARM} glasses mustache />
      <path d="M 212 76 C 214 53 252 53 254 76 Q 233 68 212 76 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'cousin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="70" y1="38" x2="108" y2="38" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="38" x2="89" y2="62" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 50 78 L 50 62 L 128 62 L 128 78" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <line x1="50" y1="102" x2="50" y2="132" stroke="#94a3b8" strokeWidth="2" />
        <line x1="128" y1="102" x2="128" y2="132" stroke="#94a3b8" strokeWidth="2" />
        <TreeNode cx={70} cy={38} r={10.5} role="grandpa" muted />
        <TreeNode cx={108} cy={38} r={10.5} role="grandma" muted />
        <TreeNode cx={50} cy={90} r={12} role="man" muted />
        <TreeNode cx={128} cy={90} r={12} role="woman" muted />
        <TreeNode cx={50} cy={146} r={13} role="man" ego />
        <TreeNode cx={128} cy={146} r={15} role="boy" highlight accent={AMBER} />
        <DirectionArrow x1={68} y1={146} x2={106} y2={146} color={AMBER} width={2.8} head={6} />
      </PedigreeCard>

      {/* Hero: Cheerful peer Cousin in sunny orange-and-navy hoodie */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fffbeb" ring="#fde68a" />
      <WavingArm sx={258} sy={135} hx={275} hy={110} sleeve="#f97316" skin={SKIN_DEEP} />
      <path d="M 198 150 C 201 114 265 114 268 150 Z" fill="#f97316" stroke={INK} strokeWidth="2.4" />
      <path d="M 216 116 Q 233 130 250 116" fill="#1e3a8a" stroke={INK} strokeWidth="1.8" />
      <line x1="224" y1="124" x2="222" y2="140" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <line x1="242" y1="124" x2="244" y2="140" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <PortraitFace cx={233} cy={86} r={20} skin={SKIN_DEEP} />
      {/* Curly hair */}
      {[-14, -7, 0, 7, 14].map((dx) => (
        <circle key={dx} cx={233 + dx} cy={67 + Math.abs(dx) * 0.25} r="7" fill={HAIR_DARK} stroke={INK} strokeWidth="1.5" />
      ))}
    </VocabSvgCanvas>
  ),

  'nephew': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        {/* Ego is on Gen 2 (left); Sibling (Gen 2 right) -> Nephew (Gen 3 bottom-right) */}
        <line x1="70" y1="38" x2="108" y2="38" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="38" x2="89" y2="62" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 50 78 L 50 62 L 126 62 L 126 78" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <line x1="126" y1="104" x2="126" y2="130" stroke="#94a3b8" strokeWidth="2.2" />
        <TreeNode cx={70} cy={38} r={10.5} role="man" muted />
        <TreeNode cx={108} cy={38} r={10.5} role="woman" muted />
        <TreeNode cx={50} cy={92} r={13} role="man" ego />
        <TreeNode cx={126} cy={92} r={12} role="woman" muted />
        <TreeNode cx={126} cy={146} r={15} role="boy" highlight accent={BLUE} />
        <CurvedArrow d="M 52 108 Q 58 144 104 146" tipX={104} tipY={146} angleDeg={4} color={BLUE} />
      </PedigreeCard>

      {/* Hero: Tall muted Ego shoulder on left looking down at cheerful young Nephew with paper plane */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#eff6ff" ring="#bfdbfe" />
      <circle cx={194} cy={72} r="13" fill="#dbeafe" stroke={BLUE} strokeWidth="1.9" />
      <path d="M 178 130 C 180 96 208 96 210 130 Z" fill="#93c5fd" stroke={BLUE} strokeWidth="1.9" />

      <CalloutHalo cx={246} cy={116} rx={33} ry={36} color={BLUE} />
      <path d="M 220 152 C 223 124 269 124 272 152 Z" fill={GREEN} stroke={INK} strokeWidth="2.3" />
      <PortraitFace cx={246} cy={106} r={17} skin={SKIN} freckles />
      {/* Propeller cap */}
      <path d="M 229 99 C 230 82 262 82 263 99 Z" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <line x1="246" y1="82" x2="246" y2="76" stroke={INK} strokeWidth="2" />
      <ellipse cx="246" cy="76" rx="9" ry="2.5" fill={AMBER} stroke={INK} strokeWidth="1.4" />
      {/* Paper airplane floating */}
      <g className="vv-box vv-anim-float">
        <polygon points="266,62 286,68 271,75 270,69" fill="#ffffff" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'niece': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        <line x1="70" y1="38" x2="108" y2="38" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="89" y1="38" x2="89" y2="62" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 50 78 L 50 62 L 126 62 L 126 78" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <line x1="126" y1="104" x2="126" y2="130" stroke="#94a3b8" strokeWidth="2.2" />
        <TreeNode cx={70} cy={38} r={10.5} role="man" muted />
        <TreeNode cx={108} cy={38} r={10.5} role="woman" muted />
        <TreeNode cx={50} cy={92} r={13} role="man" ego />
        <TreeNode cx={126} cy={92} r={12} role="man" muted />
        <TreeNode cx={126} cy={146} r={15} role="girl" highlight accent={ROSE} />
        <CurvedArrow d="M 52 108 Q 58 144 104 146" tipX={104} tipY={146} angleDeg={4} color={ROSE} />
      </PedigreeCard>

      {/* Hero: Tall muted Ego on left looking down at cheerful young Niece with double hair buns */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fdf2f8" ring="#fbcfe8" />
      <circle cx={194} cy={72} r="13" fill="#dbeafe" stroke={BLUE} strokeWidth="1.9" />
      <path d="M 178 130 C 180 96 208 96 210 130 Z" fill="#93c5fd" stroke={BLUE} strokeWidth="1.9" />

      <CalloutHalo cx={246} cy={116} rx={33} ry={36} color={ROSE} />
      <circle cx={230} cy={88} r="6.5" fill={HAIR_DARK} stroke={INK} strokeWidth="1.7" />
      <circle cx={262} cy={88} r="6.5" fill={HAIR_DARK} stroke={INK} strokeWidth="1.7" />
      <path d="M 220 152 C 223 124 269 124 272 152 Z" fill={ROSE} stroke={INK} strokeWidth="2.3" />
      <rect x="235" y="128" width="22" height="24" rx="4" fill="#fde047" stroke={INK} strokeWidth="1.7" />
      <PortraitFace cx={246} cy={106} r={17} skin={SKIN_WARM} />
      <path d="M 229 100 C 231 84 261 84 263 100 Q 246 92 229 100 Z" fill={HAIR_DARK} />
      <StarFourPoint cx={274} cy={68} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'brother-in-law': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        {/* Parents -> Ego (left) & Sister (middle) ==[Wedding Rings]== Brother-in-law (right) */}
        <TreeNode cx={61} cy={46} r={11.5} role="man" muted />
        <line x1="61" y1="58" x2="61" y2="80" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 38 106 L 38 80 L 84 80 L 84 106" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <line x1="97" y1="120" x2="122" y2="120" stroke={AMBER} strokeWidth="2.8" />
        <WeddingRings cx={110} cy={103} scale={0.72} />
        <TreeNode cx={38} cy={120} r={12.5} role="man" ego />
        <TreeNode cx={84} cy={120} r={12.5} role="woman" muted />
        <TreeNode cx={138} cy={120} r={14.5} role="man" highlight accent={BLUE} />
        <CurvedArrow d="M 40 138 Q 88 164 134 140" tipX={134} tipY={140} angleDeg={-32} color={BLUE} />
      </PedigreeCard>

      {/* Hero: Sharp Brother-in-law in navy blazer & teal tie + wedding rings badge */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#eff6ff" ring="#bfdbfe" />
      <WeddingRings cx={192} cy={52} scale={0.85} sparkle />
      <WavingArm sx={258} sy={134} hx={275} hy={110} sleeve="#1e3a8a" skin={SKIN} />
      <path d="M 196 150 C 199 112 267 112 270 150 Z" fill="#1e3a8a" stroke={INK} strokeWidth="2.4" />
      <polygon points="221,115 233,136 245,115" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <polygon points="230,122 236,122 237,148 233,151 229,148" fill={TEAL} stroke={INK} strokeWidth="1.5" />
      <PortraitFace cx={233} cy={85} r={20.5} skin={SKIN} />
      <path d="M 212 78 C 214 55 252 55 254 78 Q 236 67 212 78 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'sister-in-law': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <PedigreeCard>
        {/* Parents -> Ego (left) & Brother (middle) ==[Wedding Rings]== Sister-in-law (right) */}
        <TreeNode cx={61} cy={46} r={11.5} role="man" muted />
        <line x1="61" y1="58" x2="61" y2="80" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 38 106 L 38 80 L 84 80 L 84 106" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <line x1="97" y1="120" x2="122" y2="120" stroke={AMBER} strokeWidth="2.8" />
        <WeddingRings cx={110} cy={103} scale={0.72} />
        <TreeNode cx={38} cy={120} r={12.5} role="man" ego />
        <TreeNode cx={84} cy={120} r={12.5} role="man" muted />
        <TreeNode cx={138} cy={120} r={14.5} role="woman" highlight accent={ROSE} />
        <CurvedArrow d="M 40 138 Q 88 164 134 140" tipX={134} tipY={140} angleDeg={-32} color={ROSE} />
      </PedigreeCard>

      {/* Hero: Warm Sister-in-law in plum blazer & pearl studs + wedding rings badge */}
      <HeroBackdrop cx={233} cy={98} r={55} fill="#fdf2f8" ring="#fbcfe8" />
      <WeddingRings cx={192} cy={52} scale={0.85} sparkle />
      <WavingArm sx={258} sy={135} hx={275} hy={110} sleeve="#9333ea" skin={SKIN_WARM} />
      <path d="M 203 86 C 200 54 266 54 263 86 L 268 122 L 198 122 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="2.1" />
      <path d="M 198 150 C 201 114 265 114 268 150 Z" fill="#9333ea" stroke={INK} strokeWidth="2.4" />
      <polygon points="222,116 233,134 244,116" fill="#fdf2f8" stroke={INK} strokeWidth="1.6" />
      <PortraitFace cx={233} cy={85} r={20} skin={SKIN_WARM} />
      <path d="M 213 79 C 216 57 250 57 253 79 Q 233 69 213 79 Z" fill={HAIR_DARK} />
      <circle cx={212} cy={91} r="2.8" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      <circle cx={254} cy={91} r="2.8" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Partners and spouses (6 terms)
     ======================================================================== */

  'boyfriend': () => (
    <VocabSvgCanvas bg="#fff5f7">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Romantic casual date -- NO wedding rings; highlighted young man holding rose bouquet */}
      <CalloutHalo cx={106} cy={104} rx={52} ry={58} color={BLUE} />
      <DirectionArrow x1={34} y1={52} x2={60} y2={68} color={BLUE} width={3.2} head={7} />

      {/* Highlighted Boyfriend (left) */}
      <path d="M 68 162 C 72 118 140 118 144 162 Z" fill="#2563eb" stroke={INK} strokeWidth="2.4" />
      <path d="M 93 122 L 106 144 L 119 122 Z" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
      <PortraitFace cx={106} cy={88} r={22} skin={SKIN_WARM} />
      <path d="M 84 80 C 85 54 127 54 128 80 L 118 72 L 106 78 L 95 71 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Wrapped red rose bouquet held toward partner */}
      <g className="vv-box vv-anim-float">
        <polygon points="148,144 136,114 166,114" fill="#fde68a" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
        <circle cx="144" cy="110" r="6.5" fill="#e11d48" stroke={INK} strokeWidth="1.6" />
        <circle cx="156" cy="108" r="6.5" fill="#f43f5e" stroke={INK} strokeWidth="1.6" />
        <circle cx="150" cy="102" r="6.5" fill="#be123c" stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Muted Partner on right */}
      <path d="M 192 94 C 190 66 242 66 240 94 L 244 126 L 188 126 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.9" />
      <path d="M 184 162 C 188 122 244 122 248 162 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="2.1" />
      <PortraitFace cx={216} cy={92} r={20} muted />

      {/* Floating romance hearts */}
      <HeartGlyph cx={162} cy={54} s={9.5} className="vv-anim-heartbeat" />
      <HeartGlyph cx={182} cy={34} s={6} className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'girlfriend': () => (
    <VocabSvgCanvas bg="#fff5f7">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Muted Partner on left */}
      <path d="M 56 162 C 60 122 116 122 120 162 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="2.1" />
      <PortraitFace cx={88} cy={92} r={20} muted />
      <path d="M 69 84 C 71 63 105 63 107 84 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />

      {/* Highlighted Girlfriend on right (casual date, NO wedding rings) */}
      <CalloutHalo cx={198} cy={104} rx={52} ry={58} color={ROSE} />
      <DirectionArrow x1={270} y1={52} x2={244} y2={68} color={ROSE} width={3.2} head={7} />
      <path d="M 168 92 C 165 56 231 56 228 92 L 234 130 L 162 130 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="2.2" />
      <path d="M 162 162 C 166 120 230 120 234 162 Z" fill={ROSE} stroke={INK} strokeWidth="2.4" />
      <path d="M 182 124 Q 198 136 214 124" fill="none" stroke="#fce7f3" strokeWidth="3" strokeLinecap="round" />
      <PortraitFace cx={198} cy={89} r={21} skin={SKIN} />
      <path d="M 177 83 C 180 59 216 59 219 83 Q 198 72 177 83 Z" fill={HAIR_BROWN} />
      {/* Hair flower clip */}
      <circle cx={218} cy={76} r="5.5" fill="#fde047" stroke={INK} strokeWidth="1.5" />
      <circle cx={218} cy={76} r="2.2" fill={CORAL} />

      {/* Single long-stem rose & floating hearts between them */}
      <g className="vv-box vv-anim-float">
        <line x1="150" y1="142" x2="144" y2="108" stroke={GREEN} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="144" cy="105" r="7" fill="#e11d48" stroke={INK} strokeWidth="1.7" />
      </g>
      <HeartGlyph cx={142} cy={54} s={9.5} className="vv-anim-heartbeat" />
      <HeartGlyph cx={122} cy={34} s={6} className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'husband': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={96} ry={8} />
      {/* Interlocking Gold Wedding Rings at top center */}
      <WeddingRings cx={154} cy={34} scale={1.15} sparkle />

      {/* Highlighted Groom / Husband in dark tuxedo & bow tie on left */}
      <CalloutHalo cx={104} cy={108} rx={52} ry={56} color={BLUE} />
      <DirectionArrow x1={30} y1={56} x2={56} y2={72} color={BLUE} width={3.2} head={7} />
      <path d="M 66 162 C 70 118 138 118 142 162 Z" fill="#0f172a" stroke={INK} strokeWidth="2.4" />
      {/* White tuxedo shirt & crimson bow tie */}
      <polygon points="90,120 104,154 118,120" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
      <polygon points="95,122 104,127 95,132" fill={CORAL} stroke={INK} strokeWidth="1.5" />
      <polygon points="113,122 104,127 113,132" fill={CORAL} stroke={INK} strokeWidth="1.5" />
      <circle cx="104" cy="127" r="2.5" fill="#b91c1c" />
      {/* Boutonniere rose on lapel */}
      <circle cx="122" cy="136" r="4.2" fill="#fb7185" stroke={INK} strokeWidth="1.3" />
      <PortraitFace cx={104} cy={88} r={21.5} skin={SKIN_WARM} />
      <path d="M 82 80 C 84 54 124 54 126 80 Q 106 69 82 80 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="2" />

      {/* Muted Bride silhouette with veil on right */}
      <path d="M 186 84 C 178 110 176 144 180 160 L 252 160 C 256 144 254 110 246 84 Z" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M 184 162 C 188 122 244 122 248 162 Z" fill="#e2e8f0" stroke={MUTED_INK} strokeWidth="2" />
      <PortraitFace cx={216} cy={92} r={20} muted />
    </VocabSvgCanvas>
  ),

  'partner': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />
      {/* Ego on left + Highlighted Partner on right joining two matching jigsaw puzzle pieces */}
      <EgoPinBadge cx={84} cy={52} />
      <path d="M 52 162 C 56 122 112 122 116 162 Z" fill="#93c5fd" stroke={BLUE} strokeWidth="2.2" />
      <PortraitFace cx={84} cy={92} r={19.5} skin="#dbeafe" muted />
      <path d="M 65 84 C 67 64 101 64 103 84 Z" fill="#3b82f6" stroke={BLUE} strokeWidth="1.8" />

      {/* Interlocking Jigsaw Puzzle Pieces at center */}
      <rect x="116" y="102" width="28" height="28" rx="4" fill={BLUE} stroke={INK} strokeWidth="2.1" />
      <circle cx="144" cy="116" r="6.5" fill={BLUE} stroke={INK} strokeWidth="2.1" />
      <g className="vv-box vv-anim-slide-left">
        <path
          d="M 152 102 L 180 102 A 4 4 0 0 1 184 106 L 184 126 A 4 4 0 0 1 180 130 L 152 130 L 152 122.5 A 6.5 6.5 0 1 0 152 109.5 Z"
          fill={AMBER}
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </g>

      {/* Highlighted Partner on right */}
      <CalloutHalo cx={218} cy={106} rx={48} ry={54} color={TEAL} />
      <DirectionArrow x1={276} y1={52} x2={252} y2={68} color={TEAL} width={3.2} head={7} />
      <path d="M 184 162 C 188 120 248 120 252 162 Z" fill={TEAL} stroke={INK} strokeWidth="2.4" />
      <path d="M 204 122 L 218 138 L 232 122" fill="#fef3c7" stroke={INK} strokeWidth="1.7" />
      <PortraitFace cx={218} cy={90} r={20.5} skin={SKIN} />
      <path d="M 197 83 C 200 58 236 58 239 83 Q 218 72 197 83 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'spouse': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Left: Ego reference node */}
      <TreeNode cx={48} cy={104} r={20} role="man" ego />

      {/* Center: Sealed Official Marriage Certificate + Interlocking Gold Rings */}
      <rect x="88" y="64" width="68" height="82" rx="8" fill="#fffbeb" stroke={INK} strokeWidth="2.2" />
      <WeddingRings cx={122} cy={46} scale={1.05} sparkle />
      <line x1="100" y1="84" x2="144" y2="84" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="100" y1="95" x2="144" y2="95" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="100" y1="106" x2="132" y2="106" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
      {/* Ribbon & crimson wax seal */}
      <polygon points="118,126 112,142 120,138" fill={CORAL} />
      <polygon points="126,126 132,142 124,138" fill={CORAL} />
      <circle cx="122" cy="124" r="9" fill={CORAL} stroke={INK} strokeWidth="1.7" />
      <HeartGlyph cx={122} cy={124} s={4.2} fill="#fde047" stroke="#fde047" />

      <line x1="69" y1="104" x2="88" y2="104" stroke={AMBER} strokeWidth="3" />
      <DirectionArrow x1={156} y1={104} x2={176} y2={104} color={CORAL} width={3} head={6.5} />

      {/* Right: Highlighted Spouse Dual Card (Husband OR Wife) */}
      <CalloutHalo cx={234} cy={104} rx={54} ry={52} color={CORAL} />
      <rect x="184" y="58" width="100" height="92" rx="14" fill="#ffffff" stroke={CORAL} strokeWidth="2.4" />
      <line x1="234" y1="66" x2="234" y2="142" stroke="#e2e8f0" strokeWidth="1.8" strokeDasharray="4 3" />
      {/* Husband half */}
      <TreeNode cx={209} cy={104} r={18} role="man" />
      {/* Wife half */}
      <TreeNode cx={259} cy={104} r={18} role="woman" />
    </VocabSvgCanvas>
  ),

  'wife': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={96} ry={8} />
      <WeddingRings cx={150} cy={34} scale={1.15} sparkle />

      {/* Muted Groom in tuxedo on left */}
      <path d="M 56 162 C 60 120 118 120 122 162 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="2.1" />
      <PortraitFace cx={89} cy={92} r={20} muted />
      <path d="M 70 84 C 72 63 106 63 108 84 Z" fill={MUTED_DARK} stroke={MUTED_INK} strokeWidth="1.8" />

      {/* Highlighted Bride / Wife in white gown, veil & bouquet on right */}
      <CalloutHalo cx={202} cy={108} rx={54} ry={56} color={ROSE} />
      <DirectionArrow x1={276} y1={56} x2={250} y2={72} color={ROSE} width={3.2} head={7} />
      {/* Flowing white bridal veil */}
      <path
        d="M 170 78 C 158 106 156 142 162 162 L 242 162 C 248 142 246 106 234 78 Z"
        fill="#ffffff"
        stroke="#94a3b8"
        strokeWidth="1.8"
      />
      <path d="M 166 162 C 170 118 234 118 238 162 Z" fill="#fffbeb" stroke={INK} strokeWidth="2.4" />
      {/* Pearl necklace */}
      {[-9, -4.5, 0, 4.5, 9].map((dx) => (
        <circle key={dx} cx={202 + dx} cy={120} r="2.2" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      ))}
      <PortraitFace cx={202} cy={89} r={21} skin={SKIN} />
      <path d="M 181 83 C 184 58 220 58 223 83 Q 202 72 181 83 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.9" />
      {/* Bridal crown tiara */}
      <path d="M 187 68 Q 202 58 217 68" fill="none" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
      {/* Bridal bouquet */}
      <g className="vv-box vv-anim-float">
        <circle cx="194" cy="148" r="7" fill="#fda4af" stroke={INK} strokeWidth="1.6" />
        <circle cx="210" cy="148" r="7" fill="#fbcfe8" stroke={INK} strokeWidth="1.6" />
        <circle cx="202" cy="142" r="7.5" fill={ROSE} stroke={INK} strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Age and gender terms (8 terms)
     ======================================================================== */

  'adults': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left life-stage height chart highlighting tall 18+ Adult stage */}
      <rect x="16" y="24" width="88" height="144" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.1" />
      <rect x="26" y="136" width="12" height="20" rx="4" fill="#e2e8f0" />
      <rect x="44" y="120" width="12" height="36" rx="4" fill="#cbd5e1" />
      <rect x="62" y="96" width="12" height="60" rx="4" fill="#94a3b8" />
      <rect x="80" y="64" width="14" height="92" rx="4" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <rect x="68" y="36" width="30" height="20" rx="10" fill={CORAL} />
      <text x="83" y="50" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">18+</text>

      {/* Right: Three tall grown-up adults in professional / smart attire */}
      <GroundShadow cx={204} cy={168} rx={78} ry={8} />
      {/* Adult 1: Woman in teal blazer with glasses */}
      <path d="M 126 164 C 128 112 174 112 176 164 Z" fill={TEAL} stroke={INK} strokeWidth="2.2" />
      <polygon points="144,116 151,134 158,116" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
      <PortraitFace cx={151} cy={84} r={17} skin={SKIN} glasses />
      <path d="M 134 78 C 136 58 166 58 168 78 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="1.8" />

      {/* Adult 2: Tall man in navy suit & tie with briefcase */}
      <path d="M 178 164 C 180 106 230 106 232 164 Z" fill="#1e3a8a" stroke={INK} strokeWidth="2.4" />
      <polygon points="198,110 205,130 212,110" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
      <polygon points="203,116 207,116 208,142 202,142" fill={CORAL} />
      <PortraitFace cx={205} cy={76} r={18} skin={SKIN_WARM} mustache />
      <path d="M 187 70 C 189 50 221 50 223 70 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.9" />
      <path d="M 218 142 L 218 137 L 228 137 L 228 142" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="211" y="142" width="24" height="17" rx="3" fill="#92400e" stroke={INK} strokeWidth="1.8" />
      <rect x="221" y="148" width="4" height="4" rx="1" fill="#fbbf24" />

      {/* Adult 3: Woman in amber trenchcoat holding coffee cup */}
      <path d="M 234 164 C 236 112 282 112 284 164 Z" fill="#d97706" stroke={INK} strokeWidth="2.2" />
      <PortraitFace cx={259} cy={85} r={17} skin={SKIN_DEEP} />
      <circle cx={259} cy={60} r="7.5" fill={HAIR_DARK} stroke={INK} strokeWidth="1.7" />
      <path d="M 242 79 C 244 61 274 61 276 79 Z" fill={HAIR_DARK} />
      <rect x="255" y="138" width="12" height="16" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <rect x="253" y="134" width="16" height="4.5" rx="1.8" fill="#1e293b" stroke={INK} strokeWidth="1.2" />
      <rect x="255" y="144" width="12" height="5" fill="#fbbf24" stroke={INK} strokeWidth="1.1" />
    </VocabSvgCanvas>
  ),

  'baby': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={78} ry={9} />
      {/* Nursery hanging star mobile */}
      <line x1="152" y1="8" x2="152" y2="26" stroke="#94a3b8" strokeWidth="2" />
      <line x1="118" y1="26" x2="186" y2="26" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      <StarFourPoint cx={118} cy={38} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={186} cy={38} r={6.5} fill="#38bdf8" className="vv-anim-twinkle-2" />

      {/* Milk bottle on left */}
      <rect x="36" y="114" width="24" height="44" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <rect x="40" y="130" width="16" height="24" rx="4" fill="#fef3c7" />
      <rect x="39" y="106" width="18" height="8" rx="3" fill="#60a5fa" stroke={INK} strokeWidth="1.8" />
      <path d="M 44 106 C 44 96 52 96 52 106 Z" fill="#f59e0b" stroke={INK} strokeWidth="1.7" />

      {/* Swaddled Baby gently rocking in cozy bassinet */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 132px' }}>
        <ellipse cx="152" cy="126" rx="58" ry="40" fill="#dbeafe" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="152" cy="124" rx="48" ry="31" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.8" />
        {/* Swaddle body */}
        <ellipse cx="164" cy="126" rx="28" ry="20" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
        <path d="M 146 112 L 176 140 M 146 140 L 176 112" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
        {/* Round baby head with curly hair wisp & pacifier */}
        <circle cx="130" cy="118" r="21" fill={SKIN} stroke={INK} strokeWidth="2.3" />
        <path d="M 114 102 C 110 92 124 92 120 103" fill="none" stroke={HAIR_BROWN} strokeWidth="3" strokeLinecap="round" />
        {/* Happy sleepy eyes */}
        <path d="M 118 115 Q 123 119 128 115" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <path d="M 134 115 Q 139 119 144 115" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx="117" cy="123" r="3.5" fill="#fda4af" opacity="0.6" />
        <circle cx="145" cy="123" r="3.5" fill="#fda4af" opacity="0.6" />
        {/* Pacifier */}
        <ellipse cx="131" cy="128" rx="6.5" ry="5" fill={ROSE} stroke={INK} strokeWidth="1.7" />
        <circle cx="131" cy="132" r="4.5" fill="none" stroke="#fde047" strokeWidth="2.2" />
      </g>

      {/* Baby rattle on right */}
      <line x1="246" y1="130" x2="262" y2="154" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="242" cy="122" r="13" fill="#f472b6" stroke={INK} strokeWidth="2.1" />
      <circle cx="264" cy="156" r="5" fill="#fde047" stroke={INK} strokeWidth="1.7" />
    </VocabSvgCanvas>
  ),

  'boy': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <path d="M 0 152 Q 152 140 304 152 L 304 192 L 0 192 Z" fill="#dcfce7" />
      <GroundShadow cx={142} cy={168} rx={56} ry={8} />
      <SunWithRays cx={256} cy={40} r={16} rayLen={6} />

      {/* Energetic standalone school-age Boy kicking a bouncing soccer ball */}
      <rect x="116" y="138" width="11" height="24" rx="5" fill={SKIN_WARM} stroke={INK} strokeWidth="2" />
      <rect x="139" y="132" width="11" height="22" rx="5" transform="rotate(-24 144 142)" fill={SKIN_WARM} stroke={INK} strokeWidth="2" />
      <rect x="112" y="156" width="18" height="9" rx="4" fill={CORAL} stroke={INK} strokeWidth="2" />
      <rect x="143" y="147" width="18" height="9" rx="4" transform="rotate(-24 152 151)" fill={CORAL} stroke={INK} strokeWidth="2" />
      {/* Balance arms for kicking */}
      <line x1="114" y1="106" x2="92" y2="118" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <line x1="114" y1="106" x2="92" y2="118" stroke={SKIN_WARM} strokeWidth="6" strokeLinecap="round" />
      <line x1="114" y1="106" x2="104" y2="111" stroke="#3b82f6" strokeWidth="6.5" strokeLinecap="round" />
      <line x1="148" y1="106" x2="168" y2="116" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <line x1="148" y1="106" x2="168" y2="116" stroke={SKIN_WARM} strokeWidth="6" strokeLinecap="round" />
      <line x1="148" y1="106" x2="158" y2="111" stroke="#3b82f6" strokeWidth="6.5" strokeLinecap="round" />
      {/* Denim shorts & striped sporty tee */}
      <rect x="112" y="122" width="38" height="20" rx="5" fill="#1e40af" stroke={INK} strokeWidth="2.2" />
      <path d="M 106 126 C 109 92 153 92 156 126 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.3" />
      <line x1="111" y1="112" x2="151" y2="112" stroke="#fde047" strokeWidth="4" />
      <PortraitFace cx={131} cy={72} r={21} skin={SKIN_WARM} freckles />
      {/* Spiky hair + backward baseball cap */}
      <path d="M 110 64 C 112 41 150 41 152 64 Z" fill={CORAL} stroke={INK} strokeWidth="2.1" />
      <path d="M 108 62 L 92 65 Q 94 57 110 57 Z" fill="#b91c1c" stroke={INK} strokeWidth="1.8" />

      {/* Bouncing soccer ball */}
      <g className="vv-box vv-anim-bounce">
        <circle cx={198} cy={136} r="17" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <polygon points="198,127 206,133 203,142 193,142 190,133" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'female': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      {/* Left: Sculptural Venus Female Symbol */}
      <circle cx={86} cy={82} r={44} fill="#fbcfe8" opacity="0.55" className="vv-box vv-anim-pulse-ring" />
      <g stroke={INK} strokeWidth="13.6" strokeLinecap="round" fill="none">
        <circle cx={86} cy={74} r={30} />
        <line x1="86" y1="104" x2="86" y2="154" />
        <line x1="66" y1="132" x2="106" y2="132" />
      </g>
      <g stroke={ROSE} strokeWidth="9.2" strokeLinecap="round" fill="none">
        <circle cx={86} cy={74} r={30} />
        <line x1="86" y1="104" x2="86" y2="154" />
        <line x1="66" y1="132" x2="106" y2="132" />
      </g>

      {/* Right Top: Stylized Female Human Bust */}
      <rect x="156" y="20" width="128" height="72" rx="14" fill="#ffffff" stroke="#f9a8d4" strokeWidth="2.2" />
      <TreeNode cx={194} cy={56} r={20} role="woman" highlight accent={ROSE} />
      <TreeNode cx={250} cy={56} r={16} role="man" muted />

      {/* Right Bottom: Biological Female (Lioness highlighted vs Muted Male Lion with mane) */}
      <rect x="156" y="102" width="128" height="72" rx="14" fill="#ffffff" stroke="#f9a8d4" strokeWidth="2.2" />
      {/* Highlighted Lioness (no mane) */}
      <CalloutHalo cx={194} cy={138} rx={24} ry={24} color={ROSE} />
      <circle cx={182} cy={123} r="5.5" fill="#f59e0b" stroke={INK} strokeWidth="1.6" />
      <circle cx={206} cy={123} r="5.5" fill="#f59e0b" stroke={INK} strokeWidth="1.6" />
      <circle cx={194} cy={138} r="15.5" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <circle cx={189} cy={135} r="2" fill={INK} />
      <circle cx={199} cy={135} r="2" fill={INK} />
      <polygon points="191,140 197,140 194,144" fill={ROSE} />
      {/* Muted Male Lion (mane) */}
      <circle cx={252} cy={138} r="20" fill="#cbd5e1" stroke={MUTED_INK} strokeWidth="1.6" />
      <circle cx={252} cy={138} r="12.5" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'girl': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <path d="M 0 152 Q 152 140 304 152 L 304 192 L 0 192 Z" fill="#dcfce7" />
      <GroundShadow cx={142} cy={168} rx={54} ry={8} />

      {/* Joyful standalone school-age Girl with twin ponytails & spinning pinwheel */}
      <rect x="120" y="142" width="10" height="20" rx="5" fill={SKIN} stroke={INK} strokeWidth="2" />
      <rect x="140" y="142" width="10" height="20" rx="5" fill={SKIN} stroke={INK} strokeWidth="2" />
      <ellipse cx="125" cy="163" rx="8" ry="4.5" fill={INK} />
      <ellipse cx="145" cy="163" rx="8" ry="4.5" fill={INK} />

      {/* Twin ponytails */}
      <path d="M 110 64 C 92 60 88 84 100 94 C 106 86 108 74 110 64 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="2" />
      <path d="M 160 64 C 178 60 182 84 170 94 C 164 86 162 74 160 64 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="2" />
      <circle cx={110} cy={65} r="4.2" fill={ROSE} stroke={INK} strokeWidth="1.4" />
      <circle cx={160} cy={65} r="4.2" fill={ROSE} stroke={INK} strokeWidth="1.4" />

      {/* Connected arms -- right hand holding pinwheel handle */}
      <line x1="119" y1="106" x2="100" y2="124" stroke={INK} strokeWidth="9.5" strokeLinecap="round" />
      <line x1="119" y1="106" x2="100" y2="124" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" />
      <line x1="151" y1="106" x2="168" y2="118" stroke={INK} strokeWidth="9.5" strokeLinecap="round" />
      <line x1="151" y1="106" x2="168" y2="118" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" />
      {/* Sunny A-line dress */}
      <polygon points="118,96 152,96 166,144 104,144" fill="#fbbf24" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M 122 96 Q 135 106 148 96" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
      <PortraitFace cx={135} cy={72} r={20.5} skin={SKIN} />
      <path d="M 115 66 C 118 44 152 44 155 66 Q 135 56 115 66 Z" fill={HAIR_BROWN} stroke={INK} strokeWidth="1.9" />

      {/* Spinning colorful pinwheel held cleanly in right hand */}
      <line x1="164" y1="120" x2="206" y2="76" stroke="#92400e" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="169" cy="117" r="5" fill={SKIN} stroke={INK} strokeWidth="1.8" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '206px 76px' }}>
        <path d="M 206 76 L 206 50 Q 222 54 216 76 Z" fill={ROSE} stroke={INK} strokeWidth="1.6" />
        <path d="M 206 76 L 232 76 Q 228 92 206 86 Z" fill="#38bdf8" stroke={INK} strokeWidth="1.6" />
        <path d="M 206 76 L 206 102 Q 190 98 196 76 Z" fill="#4ade80" stroke={INK} strokeWidth="1.6" />
        <path d="M 206 76 L 180 76 Q 184 60 206 66 Z" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
        <circle cx="206" cy="76" r="4" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'male': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Left: Sculptural Mars Male Symbol */}
      <circle cx={82} cy={104} r={44} fill="#bfdbfe" opacity="0.6" className="vv-box vv-anim-pulse-ring" />
      <g stroke={INK} strokeWidth="13.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <circle cx={74} cy={112} r={30} />
        <line x1="96" y1="90" x2="128" y2="58" />
        <polyline points="104,58 128,58 128,82" />
      </g>
      <g stroke={BLUE} strokeWidth="9.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <circle cx={74} cy={112} r={30} />
        <line x1="96" y1="90" x2="128" y2="58" />
        <polyline points="104,58 128,58 128,82" />
      </g>

      {/* Right Top: Stylized Male Human Bust */}
      <rect x="156" y="20" width="128" height="72" rx="14" fill="#ffffff" stroke="#93c5fd" strokeWidth="2.2" />
      <TreeNode cx={194} cy={56} r={20} role="man" highlight accent={BLUE} />
      <TreeNode cx={250} cy={56} r={16} role="woman" muted />

      {/* Right Bottom: Biological Male (Lion with full golden mane highlighted vs Muted Lioness) */}
      <rect x="156" y="102" width="128" height="72" rx="14" fill="#ffffff" stroke="#93c5fd" strokeWidth="2.2" />
      <CalloutHalo cx={194} cy={138} rx={26} ry={26} color={BLUE} />
      <circle cx={194} cy={138} r="21" fill="#d97706" stroke={INK} strokeWidth="2" />
      <circle cx={194} cy={138} r="13.5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <circle cx={189} cy={135} r="2" fill={INK} />
      <circle cx={199} cy={135} r="2" fill={INK} />
      <polygon points="191,140 197,140 194,144" fill={INK} />
      {/* Muted Lioness */}
      <circle cx={252} cy={138} r="14" fill={MUTED_FILL} stroke={MUTED_INK} strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'teenagers': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={162} cy={170} rx={96} ry={8} />
      {/* Numeric 13-19 age range badge */}
      <rect x="18" y="20" width="64" height="28" rx="14" fill={PURPLE} stroke={INK} strokeWidth="2" />
      <text x="50" y="38.5" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">13-19</text>

      {/* Teenager 1: Teen boy in hoodie, over-ear headphones & skateboard */}
      {/* Skateboard with wheels & deck stripe tucked under arm */}
      <g transform="rotate(-12 72 139)">
        <circle cx="63" cy="126" r="4" fill="#1e293b" stroke={INK} strokeWidth="1.5" />
        <circle cx="63" cy="152" r="4" fill="#1e293b" stroke={INK} strokeWidth="1.5" />
        <rect x="64" y="112" width="16" height="54" rx="8" fill="#f97316" stroke={INK} strokeWidth="2" />
        <rect x="69" y="118" width="6" height="42" rx="3" fill="#fde047" />
      </g>
      <path d="M 78 164 C 82 114 146 114 150 164 Z" fill={PURPLE} stroke={INK} strokeWidth="2.4" />
      <path d="M 98 118 Q 114 132 130 118" fill="#ede9fe" stroke={INK} strokeWidth="1.7" />
      <circle cx="77" cy="138" r="6" fill={SKIN_WARM} stroke={INK} strokeWidth="1.8" />
      <PortraitFace cx={114} cy={88} r={20} skin={SKIN_WARM} />
      <path d="M 94 82 C 96 58 132 58 134 82 L 122 74 L 112 80 L 102 74 Z" fill={HAIR_DARK} stroke={INK} strokeWidth="1.9" />
      {/* Headphones */}
      <path d="M 91 86 A 23 24 0 0 1 137 86" fill="none" stroke="#38bdf8" strokeWidth="4.2" />
      <rect x="86" y="80" width="8" height="16" rx="4" fill="#0284c7" stroke={INK} strokeWidth="1.6" />
      <rect x="134" y="80" width="8" height="16" rx="4" fill="#0284c7" stroke={INK} strokeWidth="1.6" />

      {/* Teenager 2: Teen girl with backpack straps & smartphone held in hand */}
      <line x1="234" y1="142" x2="253" y2="124" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <line x1="234" y1="142" x2="253" y2="124" stroke={TEAL} strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 182 92 C 180 58 242 58 240 92 L 246 128 L 176 128 Z" fill={HAIR_AUBURN} stroke={INK} strokeWidth="2.1" />
      <path d="M 178 164 C 182 116 242 116 246 164 Z" fill={TEAL} stroke={INK} strokeWidth="2.4" />
      {/* Backpack straps */}
      <path d="M 192 120 L 188 162 M 232 120 L 236 162" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
      <PortraitFace cx={211} cy={89} r={19.5} skin={SKIN} />
      <path d="M 192 82 C 195 60 227 60 230 82 Q 211 72 192 82 Z" fill={HAIR_AUBURN} />
      {/* Smartphone held cleanly in hand */}
      <rect x="248" y="104" width="16" height="26" rx="3.5" transform="rotate(10 256 117)" fill="#1e293b" stroke={INK} strokeWidth="1.8" />
      <rect x="250.5" y="107.5" width="11" height="18" rx="1.5" transform="rotate(10 256 117)" fill="#38bdf8" />
      <circle cx="253" cy="124" r="5.5" fill={SKIN} stroke={INK} strokeWidth="1.8" />

      {/* Floating music notes */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="58" r="4" fill={PURPLE} />
        <line x1="155" y1="58" x2="155" y2="42" stroke={PURPLE} strokeWidth="2.4" />
        <line x1="155" y1="42" x2="165" y2="45" stroke={PURPLE} strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'toddler': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Playroom rug */}
      <ellipse cx="152" cy="162" rx="118" ry="18" fill="#fef3c7" stroke="#fde68a" strokeWidth="2.2" />

      {/* Stacked toy blocks on left (1, 2, 3) */}
      <rect x="32" y="136" width="24" height="24" rx="4" fill={CORAL} stroke={INK} strokeWidth="2" />
      <text x="44" y="152" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">1</text>
      <rect x="58" y="136" width="24" height="24" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="2" />
      <text x="70" y="152" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">2</text>
      <rect x="45" y="112" width="24" height="24" rx="4" fill={GREEN} stroke={INK} strokeWidth="2" />
      <text x="57" y="128" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">3</text>

      {/* Wobbly Toddler taking first steps with arms held out wide */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '150px 158px' }}>
        {/* Wide-stance little legs & sneakers */}
        <rect x="132" y="136" width="11" height="20" rx="5" transform="rotate(12 137 146)" fill={SKIN} stroke={INK} strokeWidth="2" />
        <rect x="156" y="136" width="11" height="20" rx="5" transform="rotate(-14 161 146)" fill={SKIN} stroke={INK} strokeWidth="2" />
        <ellipse cx="134" cy="158" rx="9" ry="5" fill={CORAL} stroke={INK} strokeWidth="1.9" />
        <ellipse cx="166" cy="157" rx="9" ry="5" fill={CORAL} stroke={INK} strokeWidth="1.9" />
        {/* Outstretched balance arms */}
        <rect x="104" y="102" width="24" height="10" rx="5" transform="rotate(-18 116 107)" fill={SKIN} stroke={INK} strokeWidth="2" />
        <rect x="172" y="102" width="24" height="10" rx="5" transform="rotate(18 184 107)" fill={SKIN} stroke={INK} strokeWidth="2" />
        {/* Striped shirt & blue bib overalls */}
        <rect x="126" y="96" width="48" height="42" rx="14" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
        <path d="M 130 110 L 170 110 L 172 140 L 128 140 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <line x1="136" y1="98" x2="136" y2="112" stroke="#3b82f6" strokeWidth="4.5" />
        <line x1="164" y1="98" x2="164" y2="112" stroke="#3b82f6" strokeWidth="4.5" />
        <circle cx="136" cy="112" r="2.3" fill="#fde047" />
        <circle cx="164" cy="112" r="2.3" fill="#fde047" />
        {/* Big round toddler head with two tiny hair tufts */}
        <PortraitFace cx={150} cy={72} r={22} skin={SKIN} />
        <path d="M 144 50 Q 150 40 156 50" fill="none" stroke={HAIR_BROWN} strokeWidth="3.4" strokeLinecap="round" />
      </g>

      {/* Pull-along wooden duck toy on right */}
      <line x1="194" y1="112" x2="232" y2="144" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="3 2" />
      <ellipse cx="248" cy="144" rx="16" ry="11" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <circle cx="236" cy="131" r="9" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <polygon points="227,131 220,134 227,136" fill="#f97316" stroke={INK} strokeWidth="1.5" />
      <circle cx="234" cy="129" r="1.8" fill={INK} />
      <circle cx="238" cy="156" r="5" fill={CORAL} stroke={INK} strokeWidth="1.8" />
      <circle cx="258" cy="156" r="5" fill={CORAL} stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
