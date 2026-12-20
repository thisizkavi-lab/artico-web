import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 53: Environmental concerns (28 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

const INK = '#1e2f47'

function HazardTriangle({ cx, cy, size = 20, fill = '#fbbf24', mark = '#1e2f47', className = '' }) {
  const h = size * 0.88
  const half = size * 0.98
  return (
    <g className={className || undefined}>
      <path
        d={`M ${cx} ${cy - h} L ${cx + half} ${cy + h * 0.78} L ${cx - half} ${cy + h * 0.78} Z`}
        fill={fill}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line
        x1={cx}
        y1={cy - h * 0.36}
        x2={cx}
        y2={cy + h * 0.18}
        stroke={mark}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy + h * 0.46} r="2" fill={mark} />
    </g>
  )
}

function CarbonTriad({ cx, cy, scale = 1 }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <line x1="-11" y1="0" x2="11" y2="0" stroke={INK} strokeWidth="2.4" />
      <circle cx="-12" cy="0" r="5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <circle cx="12" cy="0" r="5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <circle cx="0" cy="0" r="6.4" fill="#334155" stroke={INK} strokeWidth="1.9" />
      <circle cx="-2" cy="-2" r="1.5" fill="#94a3b8" />
    </g>
  )
}

function FootprintShape({ fill, stroke, dash = undefined, fillOpacity = 1 }) {
  return (
    <g fill={fill} fillOpacity={fillOpacity} stroke={stroke} strokeWidth="2.3" strokeDasharray={dash}>
      <path
        d="M 102 78 C 120 76 129 91 124 111 C 121 124 122 137 117 148 C 111 158 95 158 90 147 C 86 137 89 124 85 110 C 80 91 84 80 102 78 Z"
        strokeLinejoin="round"
      />
      <ellipse cx="83" cy="68" rx="3.8" ry="5.5" transform="rotate(-18 83 68)" />
      <ellipse cx="92" cy="62" rx="4.3" ry="6.4" transform="rotate(-9 92 62)" />
      <ellipse cx="102" cy="59" rx="4.8" ry="7.2" />
      <ellipse cx="113" cy="61" rx="5.4" ry="8.1" transform="rotate(9 113 61)" />
      <ellipse cx="125" cy="66" rx="6.4" ry="9.4" transform="rotate(18 125 66)" />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Climate and environmental impacts
     ======================================================================== */

  'carbon emissions': (uid) => (
    <VocabSvgCanvas bg="#eef3f9">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <rect x="0" y="158" width="304" height="34" fill="#dbe4f0" />
      <line x1="0" y1="158" x2="304" y2="158" stroke="#94a3b8" strokeWidth="2" />

      {/* Rising smoke plumes */}
      <g className="vv-box vv-anim-steam">
        <circle cx="76" cy="64" r="16" fill="#94a3b8" opacity="0.55" />
        <circle cx="96" cy="50" r="20" fill="#64748b" opacity="0.48" />
        <circle cx="124" cy="40" r="18" fill="#94a3b8" opacity="0.4" />
      </g>
      <g className="vv-box vv-anim-steam-2">
        <circle cx="132" cy="70" r="15" fill="#64748b" opacity="0.52" />
        <circle cx="154" cy="52" r="19" fill="#94a3b8" opacity="0.45" />
        <circle cx="204" cy="118" r="12" fill="#64748b" opacity="0.5" />
        <circle cx="192" cy="100" r="15" fill="#94a3b8" opacity="0.42" />
      </g>

      {/* Factory & twin smokestacks */}
      <GroundShadow cx={104} cy={162} rx={68} ry={7} />
      <rect x="64" y="80" width="24" height="78" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      <rect x="64" y="86" width="24" height="8" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <rect x="118" y="88" width="22" height="70" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      <rect x="118" y="94" width="22" height="8" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <path
        d="M 44 158 L 44 118 L 76 104 L 76 118 L 108 104 L 108 118 L 154 118 L 154 158 Z"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {[58, 86, 114, 134].map((wx) => (
        <rect key={wx} x={wx} y="130" width="12" height="14" rx="2" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      ))}

      {/* Exhaust car on right */}
      <GroundShadow cx={246} cy={162} rx={38} ry={6} />
      <rect x="206" y="138" width="14" height="6" rx="2" fill="#475569" stroke={INK} strokeWidth="2" />
      <path
        d="M 216 146 L 222 128 C 224 123 229 120 236 120 L 260 120 C 266 120 271 124 274 130 L 282 136 L 282 150 L 216 150 Z"
        fill="#3b82f6"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 230 134 L 235 124 L 262 124 L 268 134 Z" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      <circle cx="232" cy="151" r="8" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <circle cx="268" cy="151" r="8" fill="#334155" stroke={INK} strokeWidth="2.2" />

      {/* Floating carbon molecule triads + upward emission arrows */}
      <g className="vv-box vv-anim-slide-up">
        <CarbonTriad cx={90} cy={38} scale={0.92} />
        <CarbonTriad cx={166} cy={44} scale={0.88} />
        <CarbonTriad cx={208} cy={78} scale={0.82} />
        <DirectionArrow x1={42} y1={74} x2={42} y2={34} color="#ef4444" width={3} head={7} />
        <DirectionArrow x1={246} y1={94} x2={246} y2={54} color="#ef4444" width={3} head={7} />
      </g>
    </VocabSvgCanvas>
  ),

  'climate change': (uid) => (
    <VocabSvgCanvas bg="#e2ecf9">
      <defs>
        <clipPath id={`${uid}-left`}>
          <polygon points="0,0 166,0 138,192 0,192" />
        </clipPath>
        <clipPath id={`${uid}-right`}>
          <polygon points="166,0 304,0 304,192 138,192" />
        </clipPath>
        <clipPath id={`${uid}-earth`}>
          <circle cx="152" cy="96" r="42" />
        </clipPath>
      </defs>

      {/* Left half: extreme storm, dark sky, torrential rain & sea */}
      <g clipPath={`url(#${uid}-left)`}>
        <rect width="304" height="192" fill="#1e293b" />
        <path d="M 0 144 Q 44 134 88 145 T 176 144 L 176 192 L 0 192 Z" fill="#0369a1" stroke={INK} strokeWidth="2" />
        <path
          d="M 22 58 C 22 44 35 36 48 39 C 54 27 72 26 80 37 C 94 37 102 47 100 58 Z"
          fill="#475569"
          stroke={INK}
          strokeWidth="2.3"
        />
        <polygon points="62,58 50,82 61,82 54,104 76,75 64,75 72,58" fill="#fbbf24" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="34" y1="68" x2="28" y2="82" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain" />
        <line x1="84" y1="68" x2="78" y2="82" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-2" />
        <line x1="42" y1="92" x2="36" y2="106" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-rain-2" />
      </g>

      {/* Right half: scorching drought, blazing sun & cracked desert */}
      <g clipPath={`url(#${uid}-right)`}>
        <rect width="304" height="192" fill="#ffedd5" />
        <SunWithRays cx={254} cy={46} r={18} rayLen={8} fill="#fb923c" rayColor="#ea580c" />
        <path d="M 130 146 Q 210 134 304 148 L 304 192 L 130 192 Z" fill="#eab308" stroke={INK} strokeWidth="2.2" />
        <path d="M 214 152 L 228 166 L 220 184 M 228 166 L 248 172 M 266 154 L 256 174 L 274 188" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
        {/* Bare dead tree */}
        <path d="M 248 144 L 248 108 M 248 124 L 236 112 M 248 118 L 262 106" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Diagonal divider */}
      <line x1="166" y1="0" x2="138" y2="192" stroke="#ffffff" strokeWidth="3.2" />

      {/* Center Earth + shifting climate cycle arrows */}
      <circle cx="152" cy="96" r="45" fill="#ffffff" opacity="0.92" />
      <g clipPath={`url(#${uid}-earth)`}>
        <circle cx="152" cy="96" r="42" fill="#38bdf8" />
        <path d="M 122 72 Q 142 66 148 82 Q 154 96 138 112 Q 124 118 116 98 Z" fill="#22c55e" />
        <path d="M 164 68 Q 186 74 184 98 Q 178 118 162 122 Q 156 104 164 68 Z" fill="#f59e0b" />
      </g>
      <circle cx="152" cy="96" r="42" fill="none" stroke={INK} strokeWidth="2.6" />

      {/* Rotating shift ring */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <path d="M 102 82 A 52 52 0 0 1 196 68" fill="none" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="199,73 198,60 187,67" fill="#f97316" />
        <path d="M 202 110 A 52 52 0 0 1 108 124" fill="none" stroke="#38bdf8" strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="105,119 106,132 117,125" fill="#38bdf8" />
      </g>
    </VocabSvgCanvas>
  ),

  'destruction': () => (
    <VocabSvgCanvas bg="#f7f3ec">
      <path d="M 0 148 L 304 148 L 304 192 L 0 192 Z" fill="#d6c5ad" />
      <path d="M 0 148 L 304 148" stroke={INK} strokeWidth="2.4" />
      {/* Ground fracture cracks */}
      <path d="M 158 148 L 170 162 L 162 178 M 170 162 L 188 168" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />

      {/* Dust clouds */}
      <g className="vv-box vv-anim-steam">
        <circle cx="168" cy="138" r="13" fill="#cbd5e1" opacity="0.7" />
        <circle cx="188" cy="140" r="10" fill="#cbd5e1" opacity="0.6" />
      </g>

      {/* Chopped tree stumps & falling shattered tree on right */}
      <path d="M 254 148 L 254 132 L 272 132 L 272 148 Z" fill="#92400e" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="263" cy="132" rx="9" ry="3.5" fill="#fde68a" stroke={INK} strokeWidth="1.8" />
      <path d="M 192 148 L 192 130 L 210 130 L 210 148 Z" fill="#92400e" stroke={INK} strokeWidth="2.2" />
      <path d="M 192 130 L 198 123 L 204 131 L 210 125" fill="#fde68a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Toppling broken tree */}
      <g transform="rotate(42 204 124)">
        <rect x="198" y="76" width="11" height="46" rx="2" fill="#854d0e" stroke={INK} strokeWidth="2.2" />
        <polygon points="203,34 176,82 230,82" fill="#16a34a" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <polygon points="203,20 182,58 224,58" fill="#22c55e" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      </g>

      {/* Flying wood splinters */}
      <g className="vv-box vv-anim-bounce">
        <polygon points="172,102 182,98 178,108" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
        <polygon points="188,88 196,93 187,96" fill="#d97706" stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Heavy yellow bulldozer + swinging wrecking arm */}
      <GroundShadow cx={88} cy={154} rx={58} ry={7} />
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '116px 104px' }}>
        <path d="M 114 104 L 154 74 L 178 98" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 114 104 L 154 74 L 178 98" fill="none" stroke="#f59e0b" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="154" cy="74" r="4.5" fill="#334155" stroke={INK} strokeWidth="1.8" />
        {/* Wrecking claw/blade */}
        <path d="M 170 92 L 190 96 L 184 116 L 166 108 Z" fill="#475569" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      </g>

      <rect x="40" y="96" width="76" height="36" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      <path d="M 52 96 L 58 68 L 98 68 L 106 96 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="62,92 66,74 94,74 99,92" fill="#dbeafe" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="34" y="130" width="90" height="20" rx="10" fill="#334155" stroke={INK} strokeWidth="2.4" />
      {[48, 68, 88, 108].map((cx) => (
        <circle key={cx} cx={cx} cy="140" r="5.5" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />
      ))}
    </VocabSvgCanvas>
  ),

  'dire consequences': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={166} rx={118} ry={8} />
      {/* Crumbling cliff ledge */}
      <path d="M 18 154 L 210 154 L 198 176 L 18 176 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="216,158 232,162 224,176" fill="#94a3b8" stroke={INK} strokeWidth="2" strokeLinejoin="round" className="vv-box vv-anim-slide-down" />

      {/* Chain-reaction tipping dominoes */}
      <g transform="rotate(18 56 152)">
        <rect x="44" y="102" width="22" height="50" rx="4" fill="#fde68a" stroke={INK} strokeWidth="2.3" />
        <circle cx="55" cy="118" r="4" fill="#d97706" />
      </g>
      <g transform="rotate(31 102 152)">
        <rect x="88" y="88" width="25" height="64" rx="4" fill="#fdba74" stroke={INK} strokeWidth="2.3" />
        <circle cx="100.5" cy="108" r="4.5" fill="#ea580c" />
        <circle cx="100.5" cy="126" r="4.5" fill="#ea580c" />
      </g>
      <g transform="rotate(44 154 152)">
        <rect x="138" y="72" width="28" height="80" rx="5" fill="#f87171" stroke={INK} strokeWidth="2.4" />
        <circle cx="152" cy="94" r="5" fill="#991b1b" />
        <circle cx="152" cy="112" r="5" fill="#991b1b" />
        <circle cx="152" cy="130" r="5" fill="#991b1b" />
      </g>

      {/* Curved cascade arrow */}
      <DirectionArrow x1={48} y1={62} x2={182} y2={62} color="#dc2626" width={3.2} head={8} />

      {/* Catastrophic impact zone on right */}
      <circle cx="242" cy="104" r="34" fill="none" stroke="#ef4444" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      <circle cx="242" cy="104" r="38" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.4" strokeDasharray="6 4" />
      <HazardTriangle cx={242} cy={104} size={28} fill="#ef4444" mark="#ffffff" className="vv-box vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'drought': (uid) => (
    <VocabSvgCanvas bg="#fef3c7">
      <defs>
        <linearGradient id={`${uid}-arid`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="62%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-arid)`} />

      {/* Glaring desert sun */}
      <SunWithRays cx={74} cy={48} r={24} rayLen={11} rays={10} fill="#f59e0b" rayColor="#ea580c" />

      {/* Rising heat shimmer waves */}
      <path d="M 136 92 Q 142 82 136 72 T 136 52" fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" className="vv-box vv-anim-steam" />
      <path d="M 164 96 Q 170 86 164 76 T 164 56" fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" className="vv-box vv-anim-steam-2" />

      {/* Parched cracked earth horizon */}
      <path d="M 0 118 Q 92 110 184 118 T 304 114 L 304 192 L 0 192 Z" fill="#d97706" stroke={INK} strokeWidth="2.3" />
      <path d="M 0 124 L 304 124 L 304 192 L 0 192 Z" fill="#eab308" opacity="0.38" />

      {/* Empty dried-up riverbed */}
      <path d="M 118 116 C 134 134 94 154 116 192 L 154 192 C 134 154 168 134 144 116 Z" fill="#b45309" stroke={INK} strokeWidth="2" />
      <ellipse cx="128" cy="158" rx="6" ry="3.5" fill="#d6d3d1" stroke={INK} strokeWidth="1.6" />
      <ellipse cx="138" cy="176" rx="5" ry="3" fill="#a8a29e" stroke={INK} strokeWidth="1.6" />

      {/* Polygonal mud-crack network */}
      <path
        d="M 24 136 L 54 150 L 42 178 M 54 150 L 88 144 L 96 172 M 176 138 L 208 154 L 196 184 M 208 154 L 248 146 L 268 176 M 248 146 L 284 134"
        fill="none"
        stroke="#78350f"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Withered bare tree */}
      <path
        d="M 226 122 L 226 68 M 226 98 L 204 80 M 214 88 L 208 74 M 226 86 L 248 68 M 238 76 L 248 60"
        fill="none"
        stroke="#78350f"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Crossed-out water droplet badge */}
      <circle cx="264" cy="48" r="21" fill="#fffbeb" stroke={INK} strokeWidth="2.2" />
      <path d="M 264 34 C 264 34 254 47 254 53 A 10 10 0 0 0 274 53 C 274 47 264 34 264 34 Z" fill="#93c5fd" stroke={INK} strokeWidth="1.9" />
      <line x1="249" y1="63" x2="279" y2="33" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'environment': (uid) => (
    <VocabSvgCanvas bg="#e8f5ff">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#f0f9ff" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />

      <SunWithRays cx={250} cy={42} r={17} rayLen={7} fill="#fbbf24" rayColor="#f59e0b" />

      {/* Soft floating clouds */}
      <g className="vv-box vv-anim-float">
        <path d="M 42 52 C 42 43 52 38 60 41 C 65 33 78 33 83 41 C 92 41 97 47 95 54 Z" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.8" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <path d="M 148 40 C 148 33 156 30 162 32 C 166 26 176 26 180 32 C 187 32 190 37 189 42 Z" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.8" />
      </g>

      {/* Soaring birds */}
      <path d="M 112 56 Q 117 50 122 56 Q 127 50 132 56" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 134 66 Q 138 61 142 66 Q 146 61 150 66" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />

      {/* Snow-capped distant mountains */}
      <polygon points="18,128 76,58 134,128" fill="#64748b" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="76,58 58,80 68,84 76,76 85,84 94,80" fill="#ffffff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="94,128 156,50 218,128" fill="#475569" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="156,50 136,76 148,72 156,80 165,72 176,76" fill="#ffffff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

      {/* Lush layered green hills */}
      <path d="M 0 126 Q 82 104 166 124 T 304 116 L 304 192 L 0 192 Z" fill="#22c55e" stroke={INK} strokeWidth="2.2" />
      <path d="M 0 144 Q 98 128 196 146 T 304 138 L 304 192 L 0 192 Z" fill="#16a34a" stroke={INK} strokeWidth="2.2" />

      {/* Winding crystal river */}
      <path
        d="M 148 124 C 164 138 118 152 138 192 L 194 192 C 168 154 202 138 168 124 Z"
        fill="#38bdf8"
        stroke={INK}
        strokeWidth="2.2"
      />
      <path d="M 150 156 Q 160 152 170 156" fill="none" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 148 176 Q 162 171 176 176" fill="none" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave-delay" />

      {/* Pine & broadleaf trees */}
      {[
        [44, 138],
        [74, 144],
      ].map(([tx, ty], i) => (
        <g key={i}>
          <rect x={tx - 3} y={ty} width="6" height="12" fill="#78350f" stroke={INK} strokeWidth="1.8" />
          <polygon points={`${tx},${ty - 28} ${tx - 14},${ty + 2} ${tx + 14},${ty + 2}`} fill="#15803d" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </g>
      ))}
      <g>
        <rect x="242" y="132" width="7" height="16" fill="#78350f" stroke={INK} strokeWidth="1.8" />
        <circle cx="245.5" cy="120" r="16" fill="#4ade80" stroke={INK} strokeWidth="2.2" />
        <circle cx="235" cy="126" r="11" fill="#22c55e" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'flood': () => (
    <VocabSvgCanvas bg="#cbd5e1">
      {/* Storm clouds & heavy rain */}
      <path
        d="M 28 48 C 28 34 42 26 56 30 C 64 18 86 18 94 30 C 108 30 118 40 116 50 Z"
        fill="#475569"
        stroke={INK}
        strokeWidth="2.3"
      />
      <path
        d="M 176 46 C 176 33 190 25 204 29 C 212 17 232 17 240 29 C 254 29 262 39 260 48 Z"
        fill="#475569"
        stroke={INK}
        strokeWidth="2.3"
      />
      {[44, 72, 100, 192, 220, 248].map((rx, idx) => (
        <line
          key={rx}
          x1={rx}
          y1="56"
          x2={rx - 6}
          y2="72"
          stroke="#2563eb"
          strokeWidth="2.4"
          strokeLinecap="round"
          className={idx % 2 === 0 ? 'vv-anim-rain' : 'vv-anim-rain-2'}
        />
      ))}

      {/* Half-submerged house & streetlamp */}
      <rect x="58" y="96" width="76" height="58" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
      <polygon points="48,98 96,62 144,98" fill="#dc2626" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="84" y="106" width="24" height="18" rx="2" fill="#fde047" stroke={INK} strokeWidth="2" />
      <line x1="96" y1="106" x2="96" y2="124" stroke={INK} strokeWidth="1.8" />

      {/* Streetlamp nearly underwater */}
      <path d="M 168 140 L 168 78 Q 168 68 180 68" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="182" cy="70" r="5" fill="#fde047" stroke={INK} strokeWidth="1.8" />

      {/* Back surging flood wave */}
      <g className="vv-anim-wave-delay">
        <path
          d="M -16 122 Q 24 112 64 122 T 144 122 T 224 122 T 320 122 L 320 192 L -16 192 Z"
          fill="#0284c7"
          stroke={INK}
          strokeWidth="2.2"
        />
      </g>

      {/* Tilted floating car in floodwaters */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(-14 232 132)">
          <path
            d="M 198 136 L 206 118 L 246 118 L 258 132 L 258 144 L 198 144 Z"
            fill="#f97316"
            stroke={INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <polygon points="210,130 215,121 242,121 249,130" fill="#dbeafe" stroke={INK} strokeWidth="1.7" />
        </g>
      </g>

      {/* Foreground surging flood wave */}
      <g className="vv-anim-wave">
        <path
          d="M -16 138 Q 28 126 72 138 T 160 138 T 248 138 T 320 138 L 320 192 L -16 192 Z"
          fill="#0369a1"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path d="M 32 158 Q 52 150 72 158 M 148 164 Q 170 156 192 164 M 234 156 Q 254 148 274 156" fill="none" stroke="#7dd3fc" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'global warming': (uid) => (
    <VocabSvgCanvas bg="#fff4ed">
      <defs>
        <clipPath id={`${uid}-globe`}>
          <circle cx="114" cy="100" r="48" />
        </clipPath>
      </defs>

      {/* Pulsing red-orange heat aura around Earth */}
      <circle cx="114" cy="100" r="56" fill="#fed7aa" opacity="0.65" />
      <circle cx="114" cy="100" r="52" fill="none" stroke="#f97316" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />

      {/* Rising heat waves above Earth */}
      <path d="M 88 38 Q 93 28 88 18" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" className="vv-box vv-anim-steam" />
      <path d="M 114 34 Q 119 24 114 14" fill="none" stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" className="vv-box vv-anim-steam-2" />
      <path d="M 140 38 Q 145 28 140 18" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" className="vv-box vv-anim-steam" />

      {/* Overheating Earth + melting polar ice cap */}
      <GroundShadow cx={114} cy={166} rx={52} ry={7} />
      <g clipPath={`url(#${uid}-globe)`}>
        <circle cx="114" cy="100" r="48" fill="#0ea5e9" />
        <path d="M 74 82 Q 96 74 106 92 Q 112 114 92 128 Q 76 126 70 104 Z" fill="#22c55e" />
        <path d="M 126 76 Q 154 80 152 108 Q 146 130 128 132 Q 120 110 126 76 Z" fill="#16a34a" />
        {/* Warm orange-red heat overlay */}
        <circle cx="114" cy="100" r="48" fill="#ef4444" opacity="0.22" />
        {/* Melting polar cap */}
        <path d="M 72 52 L 156 52 L 156 68 Q 142 74 132 66 Q 122 78 114 68 Q 102 76 92 66 Q 80 72 72 66 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      </g>
      <circle cx="114" cy="100" r="48" fill="none" stroke={INK} strokeWidth="2.6" />

      {/* Dripping meltwater drop */}
      <path d="M 114 148 C 114 148 109 156 109 160 A 5 5 0 0 0 119 160 C 119 156 114 148 114 148 Z" fill="#38bdf8" stroke={INK} strokeWidth="1.6" className="vv-box vv-anim-drip" />

      {/* Tall rising mercury thermometer on right */}
      <GroundShadow cx={222} cy={166} rx={28} ry={6} />
      <rect x="210" y="28" width="24" height="112" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <circle cx="222" cy="144" r="20" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      {/* Scale ticks */}
      {[44, 58, 72, 86, 100, 114].map((ty, i) => (
        <line key={ty} x1="238" y1={ty} x2={i < 2 ? 248 : 244} y2={ty} stroke={i < 2 ? '#dc2626' : INK} strokeWidth="2.2" strokeLinecap="round" />
      ))}
      {/* Red mercury column */}
      <rect x="217" y="42" width="10" height="96" rx="5" fill="#ef4444" />
      <circle cx="222" cy="144" r="13" fill="#ef4444" className="vv-box vv-anim-heartbeat" />
      <circle cx="217" cy="139" r="3.5" fill="#fecaca" />

      {/* Upward temperature surge arrow */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={264} y1={108} x2={264} y2={42} color="#dc2626" width={3.4} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  'greenhouse gases': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Space / upper sky top */}
      <rect x="0" y="0" width="304" height="62" fill="#dbeafe" />

      {/* Sun in upper left */}
      <SunWithRays cx={44} cy={34} r={16} rayLen={7} fill="#fbbf24" rayColor="#f59e0b" />

      {/* Arched greenhouse-gas atmospheric blanket dome */}
      <path
        d="M 0 88 Q 152 30 304 88 L 304 114 Q 152 58 0 114 Z"
        fill="#cbd5e1"
        fillOpacity="0.65"
        stroke="#64748b"
        strokeWidth="2.2"
        strokeDasharray="6 4"
      />
      {/* Subtle glasshouse lattice ribs along the gas dome */}
      {[56, 104, 152, 200, 248].map((gx) => (
        <line key={gx} x1={gx} y1="64" x2={gx} y2="90" stroke="#94a3b8" strokeWidth="1.4" opacity="0.55" />
      ))}

      {/* Floating greenhouse gas molecules inside the dome */}
      <g className="vv-box vv-anim-float">
        <CarbonTriad cx={96} cy={78} scale={0.76} />
        <CarbonTriad cx={206} cy={76} scale={0.76} />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <CarbonTriad cx={152} cy={66} scale={0.84} />
        <circle cx="254" cy="88" r="5.5" fill="#a855f7" stroke={INK} strokeWidth="1.8" />
        <circle cx="52" cy="90" r="5.5" fill="#a855f7" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Incoming solar beam passing through */}
      <DirectionArrow x1={62} y1={48} x2={114} y2={142} color="#f59e0b" width={3} head={8} />

      {/* Trapped infrared heat rays bouncing off the gas blanket back down to Earth */}
      <path
        d="M 122 142 L 154 80 L 186 140"
        fill="none"
        stroke="#ef4444"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="189,144 189,131 178,138" fill="#ef4444" />

      <path
        d="M 194 142 L 224 84 L 252 140"
        fill="none"
        stroke="#f97316"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="255,144 255,131 244,138" fill="#f97316" />

      {/* Warm trapped glow beneath dome */}
      <path d="M 0 114 Q 152 58 304 114 L 304 156 L 0 156 Z" fill="#fb923c" opacity="0.14" className="vv-anim-dusk-fade" />

      {/* Curved Earth surface at bottom */}
      <path d="M 0 156 Q 152 128 304 156 L 304 192 L 0 192 Z" fill="#0ea5e9" stroke={INK} strokeWidth="2.4" />
      <path d="M 42 152 Q 96 140 144 150 Q 132 170 84 174 Q 46 168 42 152 Z" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
      <path d="M 188 148 Q 238 142 272 156 Q 254 176 204 172 Z" fill="#16a34a" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'harmful to the environment': () => (
    <VocabSvgCanvas bg="#f6f7fb">
      {/* Split ground: left stained grey-brown, right green meadow */}
      <path d="M 0 146 L 166 146 L 150 192 L 0 192 Z" fill="#94a3b8" />
      <path d="M 166 146 L 304 146 L 304 192 L 150 192 Z" fill="#86efac" />
      <line x1="0" y1="146" x2="304" y2="146" stroke={INK} strokeWidth="2.2" />

      {/* Tipped toxic yellow drum leaking purple-green chemical sludge */}
      <GroundShadow cx={78} cy={154} rx={48} ry={7} />
      <g transform="rotate(24 76 118)">
        <rect x="42" y="88" width="68" height="48" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
        <line x1="62" y1="88" x2="62" y2="136" stroke={INK} strokeWidth="2.2" />
        <line x1="88" y1="88" x2="88" y2="136" stroke={INK} strokeWidth="2.2" />
        {/* Toxic diamond on barrel */}
        <polygon points="75,100 86,112 75,124 64,112" fill="#1e2f47" />
        <circle cx="75" cy="112" r="3" fill="#a3e635" />
      </g>

      {/* Spreading toxic puddle + dripping sludge */}
      <path
        d="M 104 134 C 118 134 122 146 142 148 C 168 150 184 156 178 166 C 170 176 112 174 98 162 C 90 154 94 134 104 134 Z"
        fill="#84cc16"
        stroke={INK}
        strokeWidth="2.2"
      />
      <circle cx="114" cy="128" r="4.5" fill="#84cc16" stroke={INK} strokeWidth="1.7" className="vv-box vv-anim-drip" />

      {/* Noxious fumes drifting right toward tree */}
      <g className="vv-box vv-anim-steam">
        <circle cx="122" cy="86" r="11" fill="#a855f7" opacity="0.38" />
        <circle cx="144" cy="74" r="14" fill="#84cc16" opacity="0.36" />
        <circle cx="168" cy="68" r="11" fill="#a855f7" opacity="0.32" />
      </g>

      {/* Half-damaged tree & leaf on right (left side withered brown, right side healthy green) */}
      <GroundShadow cx={228} cy={154} rx={42} ry={6} />
      <rect x="222" y="108" width="12" height="40" rx="2" fill="#78350f" stroke={INK} strokeWidth="2.3" />
      {/* Damaged left crown */}
      <path
        d="M 228 54 C 198 54 184 78 192 102 C 198 116 214 116 228 114 Z"
        fill="#a16207"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Healthy right crown */}
      <path
        d="M 228 54 C 258 54 272 78 264 102 C 258 116 242 116 228 114 Z"
        fill="#22c55e"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Falling withered leaf */}
      <ellipse cx="192" cy="126" rx="7" ry="4" transform="rotate(32 192 126)" fill="#ca8a04" stroke={INK} strokeWidth="1.7" className="vv-box vv-anim-slide-down" />

      {/* Prominent harm warning badge at center-top */}
      <circle cx="156" cy="40" r="20" fill="none" stroke="#ef4444" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <HazardTriangle cx={156} cy={40} size={20} fill="#ef4444" mark="#ffffff" />
    </VocabSvgCanvas>
  ),

  'irreversible change': () => (
    <VocabSvgCanvas bg="#f0f7ff">
      <GroundShadow cx={72} cy={158} rx={48} ry={7} />
      <GroundShadow cx={232} cy={158} rx={48} ry={7} />

      {/* Left card: Intact towering polar glacier */}
      <rect x="20" y="38" width="104" height="116" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <rect x="22" y="126" width="100" height="26" rx="10" fill="#0284c7" />
      <polygon
        points="34,128 52,66 68,82 84,52 110,128"
        fill="#bae6fd"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <polygon points="84,52 74,78 88,88 98,128 110,128" fill="#7dd3fc" />
      <polygon
        points="34,128 52,66 68,82 84,52 110,128"
        fill="none"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />

      {/* Center: One-way forward arrow + crossed-out Undo/Return arrow */}
      <DirectionArrow x1={132} y1={70} x2={172} y2={70} color="#1e2f47" width={3.4} head={8} />

      {/* Crossed-out U-turn / Undo badge */}
      <circle cx="152" cy="118" r="22" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.6" />
      <path
        d="M 162 124 A 11 11 0 1 0 144 110"
        fill="none"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <polygon points="140,115 142,104 151,111" fill={INK} />
      <line x1="136" y1="134" x2="168" y2="102" stroke="#dc2626" strokeWidth="3.4" strokeLinecap="round" />

      {/* Right card: Permanently melted open water + vanishing tiny shard */}
      <rect x="180" y="38" width="104" height="116" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <SunWithRays cx={256} cy={62} r={11} rayLen={5} fill="#fb923c" rayColor="#ea580c" />
      <path d="M 182 108 Q 208 102 232 108 T 282 108 L 282 142 A 12 12 0 0 1 270 152 L 194 152 A 12 12 0 0 1 182 142 Z" fill="#0284c7" />
      <path d="M 184 108 Q 208 102 232 108 T 280 108" fill="none" stroke={INK} strokeWidth="2.2" className="vv-anim-wave" />
      {/* Tiny last melting ice fragment */}
      <polygon points="214,108 222,98 230,108" fill="#e0f2fe" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="222" cy="90" r="2.5" fill="#38bdf8" className="vv-box vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  'plastic waste': () => (
    <VocabSvgCanvas bg="#eaf6ff">
      {/* Ocean water & sandy shore corner */}
      <path d="M 0 112 Q 76 104 152 112 T 304 110 L 304 192 L 0 192 Z" fill="#38bdf8" stroke={INK} strokeWidth="2.2" />
      <path d="M 0 144 Q 90 134 180 146 T 304 142 L 304 192 L 0 192 Z" fill="#0284c7" opacity="0.55" />

      {/* Drifting disposable plastic shopping bag */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 42 74 C 38 56 48 48 54 64 L 62 64 C 68 48 78 56 74 74 L 84 114 C 70 122 46 122 32 114 Z"
          fill="#ffffff"
          fillOpacity="0.88"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M 47 64 C 48 56 52 56 53 64 M 63 64 C 64 56 68 56 69 64" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <path d="M 46 88 L 68 96 M 48 102 L 64 100" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Crushed translucent plastic water bottle floating center */}
      <g className="vv-box vv-anim-float-delay">
        <g transform="rotate(-24 148 106)">
          <rect x="112" y="92" width="64" height="28" rx="8" fill="#dbeafe" fillOpacity="0.92" stroke={INK} strokeWidth="2.4" />
          <path d="M 176 98 L 188 101 L 188 111 L 176 114 Z" fill="#bfdbfe" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="188" y="99" width="7" height="14" rx="2" fill="#ef4444" stroke={INK} strokeWidth="2" />
          <rect x="132" y="92" width="16" height="28" fill="#3b82f6" fillOpacity="0.65" stroke={INK} strokeWidth="1.8" />
          <line x1="122" y1="96" x2="122" y2="116" stroke="#93c5fd" strokeWidth="2" />
          <line x1="158" y1="96" x2="158" y2="116" stroke="#93c5fd" strokeWidth="2" />
        </g>
      </g>

      {/* Plastic takeaway cup + bent striped straw on right */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(16 238 98)">
          <polygon points="218,78 258,78 250,124 226,124" fill="#f8fafc" fillOpacity="0.9" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M 216 78 A 22 14 0 0 1 260 78 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
          <path d="M 238 82 L 238 52 L 254 46" fill="none" stroke={INK} strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 238 82 L 238 52 L 254 46" fill="none" stroke="#fb7185" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* Plastic 6-pack rings floating in foreground */}
      <g className="vv-anim-wave" opacity="0.92">
        {[92, 114, 136].map((cx) => (
          <ellipse key={cx} cx={cx} cy="154" rx="10" ry="6" fill="none" stroke="#f8fafc" strokeWidth="2.4" />
        ))}
        {[98, 120, 142].map((cx) => (
          <ellipse key={cx} cx={cx} cy="166" rx="10" ry="6" fill="none" stroke="#e2e8f0" strokeWidth="2.4" />
        ))}
      </g>

      {/* Second bobbing bottle cap & wrapper */}
      <rect x="206" y="152" width="12" height="8" rx="2" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
      <polygon points="244,154 270,148 264,168 240,164" fill="#fde047" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'pollution': (uid) => (
    <VocabSvgCanvas bg="#e7ebf0">
      <defs>
        <linearGradient id={`${uid}-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="60%" stopColor="#dce2ea" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-haze)`} />

      {/* Thick grey-brown smog layer in sky */}
      <g className="vv-box vv-anim-steam">
        <path
          d="M 52 54 C 52 38 70 30 88 36 C 98 22 126 22 136 36 C 154 34 170 46 166 60 L 54 60 Z"
          fill="#64748b"
          opacity="0.72"
        />
      </g>
      <g className="vv-box vv-anim-steam-2">
        <path
          d="M 134 62 C 134 48 150 40 166 44 C 176 32 200 32 210 46 C 226 44 238 54 234 66 L 136 66 Z"
          fill="#475569"
          opacity="0.6"
        />
      </g>

      {/* Factory bank */}
      <path d="M 0 118 L 194 118 L 170 142 L 0 142 Z" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <rect x="34" y="64" width="18" height="54" fill="#64748b" stroke={INK} strokeWidth="2.3" />
      <rect x="66" y="56" width="20" height="62" fill="#64748b" stroke={INK} strokeWidth="2.3" />
      <rect x="24" y="90" width="84" height="28" rx="3" fill="#475569" stroke={INK} strokeWidth="2.3" />

      {/* Polluted river at bottom */}
      <path d="M 0 138 L 304 138 L 304 192 L 0 192 Z" fill="#0ea5e9" stroke={INK} strokeWidth="2.3" />
      {/* Spreading murky olive-brown contamination plume in water */}
      <path
        d="M 122 138 C 156 138 214 140 246 156 C 266 166 254 192 210 192 L 88 192 C 94 166 108 148 122 138 Z"
        fill="#657353"
      />

      {/* Rusty drainage pipe pouring sludge into river */}
      <rect x="104" y="110" width="42" height="22" rx="3" fill="#78716c" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="146" cy="121" rx="5" ry="11" fill="#292524" stroke={INK} strokeWidth="2.2" />
      <path d="M 144 116 C 156 122 158 134 156 148 L 136 148 C 138 134 140 124 144 116 Z" fill="#65a30d" stroke={INK} strokeWidth="1.9" />
      <circle cx="148" cy="156" r="4" fill="#84cc16" className="vv-box vv-anim-drip" />

      {/* Scum bubbles & distressed fish */}
      <circle cx="168" cy="166" r="4.5" fill="#bef264" opacity="0.8" />
      <circle cx="184" cy="174" r="3" fill="#bef264" opacity="0.8" />
      <g transform="translate(248 166)">
        <ellipse cx="0" cy="0" rx="13" ry="7" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
        <polygon points="12,0 21,-6 21,6" fill="#94a3b8" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <line x1="-7" y1="-2" x2="-3" y2="2" stroke={INK} strokeWidth="1.8" />
        <line x1="-3" y1="-2" x2="-7" y2="2" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'wildfire': (uid) => (
    <VocabSvgCanvas bg="#2b1615">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1f1218" />
          <stop offset="55%" stopColor="#7c2d12" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />

      {/* Billowing dark smoke clouds */}
      <g className="vv-box vv-anim-steam">
        <circle cx="96" cy="36" r="24" fill="#1e293b" opacity="0.65" />
        <circle cx="136" cy="28" r="28" fill="#334155" opacity="0.58" />
        <circle cx="182" cy="34" r="24" fill="#1e293b" opacity="0.62" />
      </g>

      {/* Pine forest silhouettes */}
      {[34, 72, 232, 268].map((tx, idx) => (
        <g key={tx}>
          <rect x={tx - 3} y="138" width="6" height="22" fill="#1c1917" />
          <polygon points={`${tx},${68 + (idx % 2) * 12} ${tx - 20},142 ${tx + 20},142`} fill="#291512" stroke="#1c1917" strokeWidth="2" />
          <polygon points={`${tx},${52 + (idx % 2) * 12} ${tx - 15},112 ${tx + 15},112`} fill="#3b1b14" />
        </g>
      ))}

      {/* Roaring multi-layered wildfire flames */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 52 162 C 44 128 68 102 82 78 C 88 98 96 104 106 82 C 114 60 132 42 146 28 C 154 58 168 68 178 48 C 194 74 202 98 214 78 C 232 104 248 130 238 162 Z"
          fill="#dc2626"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M 74 162 C 70 134 88 114 102 96 C 110 112 120 112 130 88 C 138 68 148 58 154 48 C 162 76 174 84 184 70 C 198 96 216 128 212 162 Z"
          fill="#f97316"
        />
        <path
          d="M 98 162 C 96 140 112 124 124 112 C 132 124 142 118 148 96 C 158 116 170 116 176 104 C 188 124 194 142 190 162 Z"
          fill="#fde047"
        />
      </g>

      {/* Charred pine trunks amid the fire */}
      <path d="M 118 162 L 118 96 M 118 120 L 106 108 M 168 162 L 168 90 M 168 114 L 180 102" stroke="#1c1917" strokeWidth="4.5" strokeLinecap="round" />

      {/* Rising glowing embers */}
      <g className="vv-box vv-anim-slide-up">
        <circle cx="96" cy="64" r="2.8" fill="#fde047" />
        <circle cx="152" cy="36" r="3.2" fill="#fbbf24" />
        <circle cx="204" cy="58" r="2.6" fill="#fde047" />
        <circle cx="128" cy="48" r="2.2" fill="#fed7aa" />
      </g>

      {/* Dark scorched foreground ridge */}
      <path d="M 0 156 Q 92 146 184 156 T 304 152 L 304 192 L 0 192 Z" fill="#1c1917" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Energy sources
     ======================================================================== */

  'alternative energy': () => (
    <VocabSvgCanvas bg="#f3f8fc">
      <GroundShadow cx={152} cy={170} rx={116} ry={7} />

      {/* Forking path from bottom-left: grey dead-end vs vibrant green alternative branch */}
      {/* Upper greyed-out conventional coal/oil branch */}
      <path
        d="M 28 118 L 96 118 Q 124 118 144 90 L 194 56"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 28 118 L 96 118 Q 124 118 144 90 L 194 56"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />

      {/* Crossed-out grey oil/coal card on upper right */}
      <rect x="198" y="20" width="82" height="62" rx="12" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2.2" />
      <rect x="224" y="34" width="30" height="36" rx="4" fill="#64748b" stroke={INK} strokeWidth="2" />
      <line x1="224" y1="45" x2="254" y2="45" stroke={INK} strokeWidth="1.8" />
      <line x1="224" y1="58" x2="254" y2="58" stroke={INK} strokeWidth="1.8" />
      <circle cx="268" cy="30" r="10" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <path d="M 264 26 L 272 34 M 272 26 L 264 34" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />

      {/* Active bright green alternative branch switching downward-right */}
      <path
        d="M 28 118 L 96 118 Q 128 118 150 134 L 194 134"
        fill="none"
        stroke="#bbf7d0"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M 28 118 L 96 118 Q 128 118 150 134 L 188 134"
        fill="none"
        stroke="#16a34a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g className="vv-box vv-anim-slide-right">
        <polygon points="192,134 178,125 178,143" fill="#16a34a" />
      </g>

      {/* Switch node junction on left */}
      <circle cx="96" cy="118" r="11" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <circle cx="96" cy="118" r="5" fill="#16a34a" />

      {/* Highlighted Clean Alternative Energy Hub on lower right */}
      <rect x="196" y="96" width="88" height="74" rx="14" fill="#ecfdf5" stroke="#16a34a" strokeWidth="2.8" />
      {/* Wind turbine + glowing lightning leaf */}
      <line x1="226" y1="124" x2="226" y2="158" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '226px 124px' }}>
        {[0, 120, 240].map((deg) => (
          <path
            key={deg}
            d="M 226 124 L 223 105 L 229 105 Z"
            fill="#38bdf8"
            stroke={INK}
            strokeWidth="1.6"
            transform={`rotate(${deg} 226 124)`}
          />
        ))}
        <circle cx="226" cy="124" r="3.5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* Clean power bolt badge */}
      <polygon points="262,112 250,134 260,134 254,154 272,128 261,128" fill="#fbbf24" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <StarFourPoint cx={272} cy={108} r={6} fill="#4ade80" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'fossil fuels': () => (
    <VocabSvgCanvas bg="#f8f5ef">
      {/* Above-ground extraction: pumpjack, oil barrel, coal pile, natural gas flame */}
      {/* Nodding oil pumpjack on left */}
      <path d="M 42 106 L 58 64 L 74 106 M 48 90 L 68 90" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '58px 64px' }}>
        <line x1="34" y1="68" x2="84" y2="58" stroke={INK} strokeWidth="9.5" strokeLinecap="round" />
        <line x1="34" y1="68" x2="84" y2="58" stroke="#f59e0b" strokeWidth="5.2" strokeLinecap="round" />
        <path d="M 82 50 C 92 54 92 68 82 72 Z" fill="#334155" stroke={INK} strokeWidth="2.2" />
      </g>
      <line x1="86" y1="68" x2="86" y2="156" stroke={INK} strokeWidth="2.4" strokeDasharray="4 3" />

      {/* Oil barrel */}
      <rect x="122" y="54" width="44" height="52" rx="5" fill="#334155" stroke={INK} strokeWidth="2.4" />
      <rect x="120" y="68" width="48" height="6" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <rect x="120" y="88" width="48" height="6" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <path d="M 144 74 C 144 74 139 81 139 84 A 5 5 0 0 0 149 84 C 149 81 144 74 144 74 Z" fill="#fbbf24" />

      {/* Black coal pile */}
      <polygon points="180,106 192,84 212,80 228,92 234,106" fill="#1e293b" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="194,90 208,86 214,96 198,98" fill="#475569" />

      {/* Blue natural gas burner flame on right */}
      <rect x="248" y="92" width="26" height="14" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <g className="vv-box vv-anim-flame">
        <path d="M 261 90 C 248 76 252 58 261 48 C 270 58 274 76 261 90 Z" fill="#38bdf8" stroke={INK} strokeWidth="2" />
        <path d="M 261 88 C 255 78 257 68 261 60 C 265 68 267 78 261 88 Z" fill="#bae6fd" />
      </g>

      {/* Underground sedimentary rock strata */}
      <rect x="0" y="106" width="304" height="22" fill="#c29b6c" stroke={INK} strokeWidth="2.2" />
      <rect x="0" y="128" width="304" height="28" fill="#9a6b3e" stroke={INK} strokeWidth="2.2" />
      <rect x="0" y="156" width="304" height="36" fill="#5c3d24" stroke={INK} strokeWidth="2.2" />

      {/* Underground black oil pocket + prehistoric ammonite & fish bone fossils */}
      <ellipse cx="86" cy="172" rx="42" ry="11" fill="#0f172a" stroke="#475569" strokeWidth="1.8" />

      {/* Fossilized fish skeleton in middle stratum */}
      <g stroke="#fef3c7" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <line x1="176" y1="142" x2="220" y2="142" />
        {[184, 192, 200, 208].map((bx) => (
          <path key={bx} d={`M ${bx} 135 Q ${bx + 3} 142 ${bx} 149`} />
        ))}
        <polygon points="174,142 164,136 164,148" fill="#fef3c7" strokeLinejoin="round" />
        <polygon points="220,142 228,136 228,148" strokeLinejoin="round" />
      </g>

      {/* Spiral ammonite shell fossil */}
      <path
        d="M 264 172 A 4 4 0 1 1 268 176 A 8 8 0 1 1 258 168 A 12 12 0 1 1 274 182"
        fill="none"
        stroke="#fde68a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  'green energy sources': () => (
    <VocabSvgCanvas bg="#eefbf3">
      {/* Three side-by-side green energy source cards feeding a unified green plug */}
      {/* Card 1: Wind */}
      <rect x="20" y="22" width="78" height="98" rx="12" fill="#ffffff" stroke="#16a34a" strokeWidth="2.2" />
      <rect x="22" y="96" width="74" height="22" rx="10" fill="#bbf7d0" />
      <line x1="59" y1="62" x2="59" y2="104" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '59px 62px' }}>
        {[0, 120, 240].map((deg) => (
          <path
            key={deg}
            d="M 59 62 L 55 36 L 63 36 Z"
            fill="#38bdf8"
            stroke={INK}
            strokeWidth="1.8"
            transform={`rotate(${deg} 59 62)`}
          />
        ))}
        <circle cx="59" cy="62" r="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
      </g>

      {/* Card 2: Hydro / Water */}
      <rect x="113" y="22" width="78" height="98" rx="12" fill="#ffffff" stroke="#16a34a" strokeWidth="2.2" />
      <path d="M 126 40 L 154 40 C 166 40 166 68 172 96 L 138 96 C 138 72 136 52 126 40 Z" fill="#38bdf8" stroke={INK} strokeWidth="2" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '142px 86px' }}>
        <circle cx="142" cy="86" r="14" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        {[0, 60, 120].map((deg) => (
          <line key={deg} x1="142" y1="70" x2="142" y2="102" stroke={INK} strokeWidth="2" transform={`rotate(${deg} 142 86)`} />
        ))}
      </g>

      {/* Card 3: Solar + Bio/Geothermal */}
      <rect x="206" y="22" width="78" height="98" rx="12" fill="#ffffff" stroke="#16a34a" strokeWidth="2.2" />
      <SunWithRays cx={232} cy={46} r={11} rayLen={5} fill="#fbbf24" rayColor="#f59e0b" />
      <polygon points="222,98 234,72 272,72 262,98" fill="#2563eb" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <line x1="248" y1="72" x2="242" y2="98" stroke="#93c5fd" strokeWidth="1.6" />
      <line x1="228" y1="85" x2="267" y2="85" stroke="#93c5fd" strokeWidth="1.6" />

      {/* Converging green power conduits */}
      <path d="M 59 120 L 59 154 L 128 154 M 152 120 L 152 140 M 245 120 L 245 154 L 176 154" fill="none" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Central green leaf + electric plug emblem */}
      <circle cx="152" cy="154" r="24" fill="#16a34a" stroke={INK} strokeWidth="2.4" />
      <path
        d="M 140 162 C 140 144 154 138 166 142 C 166 156 156 166 140 162 Z"
        fill="#bbf7d0"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M 140 162 Q 152 154 160 146" fill="none" stroke="#15803d" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'renewable energy': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={68} ry={7} />

      {/* Continuous circular replenishment arrows */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <path d="M 94 74 A 62 62 0 0 1 206 66" fill="none" stroke="#16a34a" strokeWidth="4.2" strokeLinecap="round" />
        <polygon points="211,72 209,57 197,66" fill="#16a34a" />
        <path d="M 210 118 A 62 62 0 0 1 98 126" fill="none" stroke="#0d9488" strokeWidth="4.2" strokeLinecap="round" />
        <polygon points="93,120 95,135 107,126" fill="#0d9488" />
      </g>

      {/* Natural inexhaustible badges on the outer ring: Sun (left) & Wind/Wave (right) */}
      <SunWithRays cx={52} cy={52} r={15} rayLen={6} fill="#fbbf24" rayColor="#f59e0b" />
      <g>
        <path d="M 232 138 Q 252 128 270 138 A 6 6 0 1 0 264 128" fill="none" stroke="#0284c7" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-wave" />
        <path d="M 236 152 Q 256 144 276 152" fill="none" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-wave-delay" />
      </g>

      {/* Central perpetually recharging green battery */}
      <rect x="140" y="48" width="24" height="8" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <rect x="122" y="56" width="60" height="86" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      {[118, 98, 78, 62].map((by, idx) => (
        <rect
          key={by}
          x="129"
          y={by}
          width="46"
          height="14"
          rx="4"
          fill={idx === 3 ? '#4ade80' : '#22c55e'}
        />
      ))}
      <polygon
        points="156,74 143,98 153,98 148,120 163,94 153,94"
        fill="#fef08a"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
        className="vv-box vv-anim-heartbeat"
      />
    </VocabSvgCanvas>
  ),

  'solar panel': () => (
    <VocabSvgCanvas bg="#eef5ff">
      <GroundShadow cx={152} cy={164} rx={88} ry={9} />

      {/* Mounting stand & base plate */}
      <rect x="114" y="154" width="76" height="10" rx="5" fill="#94a3b8" stroke={INK} strokeWidth="2.3" />
      <polygon points="142,122 162,122 168,154 136,154" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="186" y1="108" x2="174" y2="154" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />

      {/* Angled aluminum outer frame (3D depth lip + top face) */}
      <polygon
        points="54,126 232,126 254,54 84,54"
        fill="#94a3b8"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <polygon
        points="54,126 58,133 236,133 258,61 254,54 232,126"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />

      {/* Deep cobalt photovoltaic wafer surface */}
      <polygon
        points="65,119 225,119 244,61 89,61"
        fill="#1d4ed8"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Silicon cell grid lines (4 columns x 3 rows) */}
      <line x1="104" y1="119" x2="127" y2="61" stroke="#93c5fd" strokeWidth="1.9" />
      <line x1="145" y1="119" x2="166" y2="61" stroke="#93c5fd" strokeWidth="1.9" />
      <line x1="185" y1="119" x2="205" y2="61" stroke="#93c5fd" strokeWidth="1.9" />
      <line x1="72" y1="100" x2="231" y2="100" stroke="#93c5fd" strokeWidth="1.9" />
      <line x1="80" y1="80" x2="238" y2="80" stroke="#93c5fd" strokeWidth="1.9" />

      {/* White diamond wafer corner nodes */}
      {[
        [111, 100],
        [152, 100],
        [192, 100],
        [119, 80],
        [159, 80],
        [198, 80],
      ].map(([dx, dy], i) => (
        <polygon key={i} points={`${dx},${dy - 3} ${dx + 3},${dy} ${dx},${dy + 3} ${dx - 3},${dy}`} fill="#e0f2fe" />
      ))}

      {/* Specular glass reflection band + sparkle */}
      <polygon points="96,61 114,61 88,119 72,119" fill="#ffffff" opacity="0.22" />
      <StarFourPoint cx={224} cy={72} r={8} fill="#fef08a" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'solar power': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <path d="M 0 154 Q 152 146 304 154 L 304 192 L 0 192 Z" fill="#bbf7d0" stroke={INK} strokeWidth="2.2" />

      {/* Radiant sun in upper-left sending solar energy rays */}
      <SunWithRays cx={52} cy={44} r={21} rayLen={9} fill="#fbbf24" rayColor="#f59e0b" />

      {/* Animated solar energy beams from sun to rooftop */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={84} y1={56} x2={142} y2={78} color="#f59e0b" width={3} head={7} />
        <DirectionArrow x1={78} y1={72} x2={132} y2={92} color="#fbbf24" width={2.8} head={7} />
      </g>

      {/* Modern eco-home powered by sunlight */}
      <GroundShadow cx={208} cy={158} rx={68} ry={7} />
      <rect x="150" y="102" width="116" height="54" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <polygon points="138,104 208,56 278,104" fill="#334155" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Rooftop solar array on left roof slope */}
      <polygon points="150,98 202,63 218,74 166,101" fill="#2563eb" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <line x1="176" y1="81" x2="192" y2="88" stroke="#93c5fd" strokeWidth="1.5" />

      {/* Glowing amber power cable into inverter + bright lit windows */}
      <path d="M 164 102 L 164 128 L 178 128" fill="none" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="178" y="114" width="24" height="28" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      <polygon
        points="192,118 185,129 191,129 188,139 196,127 190,127"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="1.5"
        className="vv-box vv-anim-heartbeat"
      />

      {/* Glowing warm lit window + lamp inside house */}
      <rect x="218" y="114" width="32" height="24" rx="3" fill="#fde047" stroke={INK} strokeWidth="2.2" />
      <line x1="234" y1="114" x2="234" y2="138" stroke={INK} strokeWidth="1.8" />
      <line x1="218" y1="126" x2="250" y2="126" stroke={INK} strokeWidth="1.8" />
      <StarFourPoint cx={264} cy={112} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Conservation and sustainable actions
     ======================================================================== */

  'conservation': () => (
    <VocabSvgCanvas bg="#edf9f2">
      <GroundShadow cx={152} cy={172} rx={76} ry={7} />

      {/* Translucent protective sanctuary dome */}
      <circle cx="152" cy="92" r="58" fill="none" stroke="#22c55e" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="92" r="56" fill="#ffffff" stroke="#16a34a" strokeWidth="2.6" />

      {/* Protected thriving mini-ecosystem inside */}
      <path d="M 98 106 Q 152 94 206 106 A 56 56 0 0 1 98 106 Z" fill="#22c55e" />
      <path d="M 140 102 C 150 116 134 130 146 146 L 166 146 C 154 130 168 116 156 102 Z" fill="#38bdf8" stroke={INK} strokeWidth="1.8" />

      {/* Protected pine & broadleaf trees + bird */}
      <rect x="119" y="92" width="5" height="12" fill="#78350f" />
      <polygon points="121.5,64 109,94 134,94" fill="#15803d" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="176" y="92" width="5" height="12" fill="#78350f" />
      <circle cx="178.5" cy="82" r="13" fill="#4ade80" stroke={INK} strokeWidth="2" />
      <path d="M 146 58 Q 151 52 156 58 Q 161 52 166 58" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <StarFourPoint cx={152} cy={46} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Two warm cupped protective hands cradling the ecosystem */}
      <path
        d="M 62 108 C 58 138 86 164 140 164 L 146 152 C 108 150 86 130 82 104 C 80 94 64 96 62 108 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 242 108 C 246 138 218 164 164 164 L 158 152 C 196 150 218 130 222 104 C 224 94 240 96 242 108 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'consume': () => (
    <VocabSvgCanvas bg="#f8f6f2">
      <GroundShadow cx={96} cy={166} rx={52} ry={7} />
      <GroundShadow cx={232} cy={166} rx={42} ry={7} />

      {/* Resource tank draining rapidly from full dashed line down to low warning level */}
      <rect x="52" y="28" width="88" height="132" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      {/* Former full level dashed line */}
      <line x1="60" y1="48" x2="132" y2="48" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
      {/* Drained low resource level */}
      <path
        d="M 54 118 Q 76 113 96 118 T 138 118 L 138 146 A 12 12 0 0 1 126 158 L 66 158 A 12 12 0 0 1 54 146 Z"
        fill="#f59e0b"
      />
      <path d="M 54 118 Q 76 113 96 118 T 138 118" fill="none" stroke={INK} strokeWidth="2.2" />

      {/* Downward depletion arrows inside tank */}
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={82} y1={58} x2={82} y2={102} color="#ef4444" width={3.2} head={8} />
        <DirectionArrow x1={110} y1={58} x2={110} y2={102} color="#ef4444" width={3.2} head={8} />
      </g>

      {/* Wide suction pipe drawing resources into consumer vortex on right */}
      <rect x="140" y="128" width="58" height="20" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      <g className="vv-box vv-anim-slide-right">
        <circle cx="156" cy="138" r="4.5" fill="#f59e0b" />
        <circle cx="174" cy="138" r="4.5" fill="#38bdf8" />
        <rect x="158" y="90" width="16" height="16" rx="3" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
      </g>
      <DirectionArrow x1={148} y1={114} x2={192} y2={114} color={INK} width={2.8} head={7} />

      {/* Hungry intake funnel + power/shopping demand machine on right */}
      <polygon points="196,96 216,112 216,154 196,162" fill="#64748b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="216" y="76" width="58" height="84" rx="10" fill="#334155" stroke={INK} strokeWidth="2.5" />
      <circle cx="245" cy="112" r="18" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      <polygon points="247,98 238,113 245,113 241,126 253,110 246,110" fill="#ef4444" />
      <rect x="228" y="140" width="34" height="8" rx="4" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'recycling': () => (
    <VocabSvgCanvas bg="#eefbf3">
      <GroundShadow cx={96} cy={166} rx={50} ry={7} />
      <GroundShadow cx={222} cy={166} rx={44} ry={7} />

      {/* Iconic rotating 3-arrow green recycling triangle on left */}
      <circle cx="96" cy="96" r="54" fill="#ffffff" stroke="#bbf7d0" strokeWidth="3" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '96px 96px' }}>
        {[0, 120, 240].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 96 96)`}>
            <path
              d="M 77 81 L 90 58 Q 96 48 102 58 L 110 72"
              fill="none"
              stroke="#16a34a"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="115,80 117,67 102,75" fill="#16a34a" />
          </g>
        ))}
      </g>

      {/* Wheeled green recycling bin with clean sorted bottle & cardboard on right */}
      {/* Bottle & can peeking at top of bin */}
      <g className="vv-box vv-anim-float">
        <rect x="198" y="42" width="16" height="28" rx="4" fill="#93c5fd" stroke={INK} strokeWidth="2" />
        <rect x="202" y="36" width="8" height="6" rx="1.5" fill="#2563eb" stroke={INK} strokeWidth="1.8" />
        <rect x="224" y="46" width="22" height="24" rx="3" fill="#fcd34d" stroke={INK} strokeWidth="2" />
      </g>

      <polygon
        points="184,70 260,70 252,158 192,158"
        fill="#22c55e"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="178" y="62" width="88" height="12" rx="5" fill="#15803d" stroke={INK} strokeWidth="2.4" />
      {/* Mini white loop icon on bin front */}
      <circle cx="222" cy="114" r="16" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeDasharray="24 9" />
      <StarFourPoint cx={268} cy={46} r={7} fill="#4ade80" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'reduce your carbon footprint': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={104} cy={170} rx={56} ry={7} />
      <GroundShadow cx={228} cy={166} rx={44} ry={7} />

      {/* Outer dashed grey footprint (large old carbon footprint) */}
      <g transform="translate(104 108) scale(1.32) translate(-104 -108)">
        <FootprintShape fill="#cbd5e1" stroke="#64748b" dash="6 4" fillOpacity={0.35} />
      </g>

      {/* Inner shrunken vibrant green footprint */}
      <g transform="translate(104 108) scale(0.84) translate(-104 -108)">
        <FootprintShape fill="#22c55e" stroke={INK} />
      </g>

      {/* Inward green reduction arrows shrinking the footprint */}
      <g className="vv-box vv-anim-heartbeat">
        <DirectionArrow x1={48} y1={56} x2={72} y2={76} color="#15803d" width={3} head={7} />
        <DirectionArrow x1={160} y1={56} x2={136} y2={76} color="#15803d" width={3} head={7} />
        <DirectionArrow x1={48} y1={156} x2={72} y2={138} color="#15803d" width={3} head={7} />
        <DirectionArrow x1={160} y1={156} x2={136} y2={138} color="#15803d" width={3} head={7} />
      </g>

      {/* Eco action card on right: Bicycle + green leaf + downward gauge arrow */}
      <rect x="184" y="42" width="94" height="118" rx="16" fill="#ffffff" stroke="#16a34a" strokeWidth="2.4" />
      <DirectionArrow x1={258} y1={58} x2={258} y2={92} color="#16a34a" width={3.2} head={8} className="vv-box vv-anim-slide-down" />
      <path d="M 204 78 C 204 60 218 54 232 58 C 232 72 220 82 204 78 Z" fill="#4ade80" stroke={INK} strokeWidth="2" />

      {/* Clean geometric bicycle */}
      <circle cx="208" cy="134" r="13" fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx="252" cy="134" r="13" fill="none" stroke={INK} strokeWidth="2.4" />
      <path
        d="M 208 134 L 224 114 L 246 114 L 230 134 Z M 246 114 L 252 134 M 224 114 L 220 106 M 215 106 L 226 106 M 246 114 L 243 106 L 250 106"
        fill="none"
        stroke="#16a34a"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'sustainable': () => (
    <VocabSvgCanvas bg="#f2fbf6">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />

      {/* Green infinity loop above balance scale representing endless long-term balance */}
      <path
        d="M 152 46 C 138 30 114 30 114 46 C 114 62 138 62 152 46 C 166 30 190 30 190 46 C 190 62 166 62 152 46 Z"
        fill="none"
        stroke="#16a34a"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Central balance fulcrum & upright pillar */}
      <rect x="118" y="158" width="68" height="10" rx="5" fill="#64748b" stroke={INK} strokeWidth="2.3" />
      <line x1="152" y1="78" x2="152" y2="158" stroke={INK} strokeWidth="4" strokeLinecap="round" />

      {/* Gently balanced horizontal beam holding Human Needs (left) & Thriving Nature (right) */}
      <g>
        <line x1="68" y1="84" x2="236" y2="84" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="152" cy="84" r="6" fill="#22c55e" stroke={INK} strokeWidth="2.2" />

        {/* Left scale pan: Clean human home & industry */}
        <line x1="68" y1="84" x2="50" y2="124" stroke="#64748b" strokeWidth="1.8" />
        <line x1="68" y1="84" x2="86" y2="124" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 42 124 L 94 124 A 26 10 0 0 1 42 124 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
        <rect x="54" y="102" width="28" height="22" fill="#dbeafe" stroke={INK} strokeWidth="2" />
        <polygon points="50,104 68,89 86,104" fill="#3b82f6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

        {/* Right scale pan: Regrowing forest & water */}
        <line x1="236" y1="84" x2="218" y2="124" stroke="#64748b" strokeWidth="1.8" />
        <line x1="236" y1="84" x2="254" y2="124" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 210 124 L 262 124 A 26 10 0 0 1 210 124 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
        <g className="vv-box vv-anim-grow">
          <rect x="233" y="110" width="6" height="14" fill="#78350f" stroke={INK} strokeWidth="1.8" />
          <polygon points="236,86 220,112 252,112" fill="#22c55e" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'tackle pollution': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Left murky zone transitioning into sparkling clean sky & water on right */}
      <rect x="0" y="0" width="136" height="192" fill="#dce3ec" />
      <path d="M 0 138 L 142 138 L 130 192 L 0 192 Z" fill="#64748b" />
      <path d="M 142 138 L 304 138 L 304 192 L 130 192 Z" fill="#38bdf8" />
      <line x1="0" y1="138" x2="304" y2="138" stroke={INK} strokeWidth="2.3" />

      {/* Shrinking dark smog cloud & floating trash on left being captured */}
      <path
        d="M 28 76 C 28 60 44 52 58 58 C 66 46 88 46 96 58 C 110 58 118 68 114 80 L 30 80 Z"
        fill="#64748b"
        stroke={INK}
        strokeWidth="2.2"
      />
      <rect x="52" y="148" width="24" height="12" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="1.9" />

      {/* Central green air/water purification shield & active cleanup skimmer */}
      <rect x="128" y="30" width="26" height="146" rx="8" fill="#16a34a" stroke={INK} strokeWidth="2.5" />
      {[48, 74, 100, 126, 152].map((fy) => (
        <line key={fy} x1="134" y1={fy} x2="148" y2={fy} stroke="#bbf7d0" strokeWidth="3" strokeLinecap="round" />
      ))}

      {/* Swinging skimmer net / scrubber actively sweeping waste */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '141px 96px' }}>
        <line x1="141" y1="96" x2="94" y2="121" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
        <line x1="141" y1="96" x2="94" y2="121" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="80" cy="128" rx="17" ry="11.5" fill="#fef3c7" fillOpacity="0.82" stroke={INK} strokeWidth="2.3" />
        {/* Woven skimmer mesh lattice */}
        <path
          d="M 68 122 L 92 134 M 74 118 L 94 128 M 66 128 L 86 138 M 68 134 L 92 122 M 74 138 L 94 128 M 66 128 L 86 118"
          stroke="#92400e"
          strokeWidth="1.2"
          opacity="0.65"
        />
        <ellipse cx="80" cy="128" rx="17" ry="11.5" fill="none" stroke={INK} strokeWidth="2.3" />
      </g>

      {/* Clean sparkling air & water on right */}
      <DirectionArrow x1={164} y1={72} x2={228} y2={72} color="#0ea5e9" width={3.2} head={8} />
      <StarFourPoint cx={248} cy={52} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={212} cy={104} r={7} fill="#38bdf8" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={256} cy={162} r={7.5} fill="#ffffff" className="vv-anim-twinkle" />
      <path d="M 184 156 Q 208 148 232 156" fill="none" stroke="#e0f2fe" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Species at risk (relational pair: endangered vs extinct)
     ======================================================================== */

  'endangered': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={104} cy={166} rx={58} ry={8} />

      {/* Sparse bamboo stalks */}
      <line x1="42" y1="30" x2="42" y2="162" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
      <line x1="38" y1="74" x2="46" y2="74" stroke="#dcfce7" strokeWidth="2" />
      <line x1="38" y1="118" x2="46" y2="118" stroke="#dcfce7" strokeWidth="2" />
      <ellipse cx="52" cy="64" rx="9" ry="4" transform="rotate(-24 52 64)" fill="#22c55e" stroke={INK} strokeWidth="1.6" />

      {/* Pulsing amber-coral warning ring around the LIVING giant panda */}
      <circle cx="106" cy="106" r="52" fill="none" stroke="#f59e0b" strokeWidth="2.8" className="vv-box vv-anim-pulse-ring" />

      {/* Living Giant Panda (gentle breathing heartbeat) */}
      <g className="vv-box vv-anim-heartbeat">
        {/* Body & legs */}
        <ellipse cx="106" cy="134" rx="34" ry="28" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
        <path d="M 76 118 Q 106 128 136 118 L 132 106 L 80 106 Z" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        <circle cx="84" cy="152" r="11" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        <circle cx="128" cy="152" r="11" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        {/* Ears & Head */}
        <circle cx="82" cy="62" r="10" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
        <circle cx="130" cy="62" r="10" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
        <circle cx="106" cy="86" r="28" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
        {/* Eye patches, eyes, nose */}
        <ellipse cx="94" cy="84" rx="7" ry="9" transform="rotate(20 94 84)" fill="#1e293b" />
        <ellipse cx="118" cy="84" rx="7" ry="9" transform="rotate(-20 118 84)" fill="#1e293b" />
        <circle cx="95" cy="82" r="2.3" fill="#ffffff" />
        <circle cx="117" cy="82" r="2.3" fill="#ffffff" />
        <ellipse cx="106" cy="94" rx="5" ry="3.5" fill="#1e293b" />
        <path d="M 101 101 Q 106 105 111 101" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Right panel: Dwindling population indicator (4 vanished, ONLY 1 still alive!) + Hazard badge */}
      <rect x="176" y="34" width="106" height="124" rx="14" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.5" />
      <HazardTriangle cx={229} cy={62} size={20} fill="#fbbf24" mark={INK} />

      {/* 5 population dots: 4 greyed/crossed out, 1 bright green pulsing */}
      {[0, 1, 2, 3, 4].map((idx) => {
        const cx = 193 + idx * 18
        const alive = idx === 4
        return (
          <g key={idx}>
            <circle
              cx={cx}
              cy="108"
              r="6.5"
              fill={alive ? '#22c55e' : '#e2e8f0'}
              stroke={alive ? '#15803d' : '#94a3b8'}
              strokeWidth="2"
            />
            {!alive && <line x1={cx - 4} y1="104" x2={cx + 4} y2="112" stroke="#94a3b8" strokeWidth="1.8" />}
          </g>
        )
      })}
      {/* Downward red risk bar */}
      <rect x="190" y="130" width="78" height="10" rx="5" fill="#fee2e2" />
      <rect x="190" y="130" width="18" height="10" rx="5" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'extinct': () => (
    <VocabSvgCanvas bg="#f1efe9">
      {/* Excavated sedimentary rock slab containing a dinosaur fossil */}
      <GroundShadow cx={108} cy={166} rx={72} ry={8} />
      <path
        d="M 24 58 L 172 52 L 184 156 L 30 160 Z"
        fill="#a89984"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 36 68 L 162 64 L 170 146 L 40 148 Z"
        fill="#786b59"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Ivory dinosaur skull & curved spine fossil */}
      <path
        d="M 54 96 C 54 78 76 74 96 78 L 118 86 L 116 100 L 82 98 L 82 104 L 112 106 L 108 114 L 64 112 C 56 110 54 104 54 96 Z"
        fill="#fef3c7"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Eye socket & teeth */}
      <circle cx="72" cy="88" r="5.5" fill="#786b59" stroke={INK} strokeWidth="1.8" />
      {[88, 96, 104].map((tx) => (
        <polygon key={tx} points={`${tx},98 ${tx + 3},103 ${tx + 6},98`} fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      ))}
      {/* Fossilized vertebrae & ribs */}
      <path d="M 68 116 Q 92 138 148 130" fill="none" stroke="#fef3c7" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 5" />
      {[92, 108, 124, 140].map((rx) => (
        <path key={rx} d={`M ${rx} 130 Q ${rx + 4} 118 ${rx + 10} 114`} fill="none" stroke="#fef3c7" strokeWidth="2.8" strokeLinecap="round" />
      ))}

      {/* Right panel: Ghosted dodo silhouette + ZERO remaining */}
      <rect x="196" y="34" width="90" height="124" rx="14" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.4" />
      {/* Dashed faded dodo silhouette */}
      <path
        d="M 224 98 C 216 98 214 84 226 80 C 234 78 238 72 238 64 C 238 56 248 54 254 60 L 262 62 C 264 66 258 70 252 68 C 250 76 258 84 256 96 C 254 106 234 106 224 98 Z"
        fill="#e2e8f0"
        stroke="#64748b"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      {/* Bold red cross-out badge + 0 count */}
      <line x1="214" y1="104" x2="268" y2="56" stroke="#dc2626" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="212" y="120" width="58" height="24" rx="12" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <text x="241" y="137" textAnchor="middle" fill="#991b1b" fontSize="15" fontWeight="800">0</text>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
