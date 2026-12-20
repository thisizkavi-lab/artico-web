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
   Lesson 06: Describing things: opinions (58 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   ========================================================================== */

function FiveStar({ cx, cy, r = 10, fill = '#fbbf24', stroke = '#b45309', strokeWidth = 1.8, className = '' }) {
  const rIn = r * 0.42
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rad = i % 2 === 0 ? r : rIn
    return `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  return (
    <polygon
      points={pts}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      className={className || undefined}
    />
  )
}

function HeartIcon({ cx, cy, s = 18, fill = '#f43f5e', stroke = '#be123c', strokeWidth = 2.2, className = '' }) {
  const d = `M ${cx} ${(cy + s * 0.72).toFixed(1)} C ${(cx - s * 1.1).toFixed(1)} ${(cy + s * 0.05).toFixed(1)} ${(cx - s * 0.95).toFixed(1)} ${(cy - s * 0.8).toFixed(1)} ${(cx - s * 0.42).toFixed(1)} ${(cy - s * 0.8).toFixed(1)} C ${(cx - s * 0.12).toFixed(1)} ${(cy - s * 0.8).toFixed(1)} ${cx} ${(cy - s * 0.5).toFixed(1)} ${cx} ${(cy - s * 0.36).toFixed(1)} C ${cx} ${(cy - s * 0.5).toFixed(1)} ${(cx + s * 0.12).toFixed(1)} ${(cy - s * 0.8).toFixed(1)} ${(cx + s * 0.42).toFixed(1)} ${(cy - s * 0.8).toFixed(1)} C ${(cx + s * 0.95).toFixed(1)} ${(cy - s * 0.8).toFixed(1)} ${(cx + s * 1.1).toFixed(1)} ${(cy + s * 0.05).toFixed(1)} ${cx} ${(cy + s * 0.72).toFixed(1)} Z`
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      className={className || undefined}
    />
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Positive opinions and impressions (25 terms)
     ======================================================================== */

  'amazing': (uid) => (
    <VocabSvgCanvas bg="#172554">
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#172554" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="152" cy="86" r="82" fill={`url(#${uid}-glow)`} />
      <GroundShadow cx={152} cy={170} rx={68} ry={8} opacity={0.35} />
      {/* Bursting wonder rays from magician hat */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 108px' }}>
        <line x1="152" y1="98" x2="96" y2="34" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="8 6" />
        <line x1="152" y1="98" x2="152" y2="20" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="10 6" />
        <line x1="152" y1="98" x2="208" y2="34" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="8 6" />
        <line x1="152" y1="98" x2="72" y2="68" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="6 6" />
        <line x1="152" y1="98" x2="232" y2="68" stroke="#f472b6" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="6 6" />
      </g>
      {/* Floating stars & prism gems */}
      <g className="vv-box vv-anim-float">
        <FiveStar cx={152} cy={46} r={16} fill="#fde047" stroke="#ca8a04" strokeWidth={2.2} />
        <polygon points="108,58 116,46 124,58 116,70" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
        <polygon points="184,56 192,44 200,56 192,68" fill="#f472b6" stroke="#db2777" strokeWidth="2" />
      </g>
      <StarFourPoint cx={78} cy={44} r={9} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={226} cy={42} r={10} fill="#fef08a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={130} cy={28} r={7} fill="#ffffff" className="vv-anim-twinkle-3" />
      {/* Upside-down magician top hat */}
      <path d="M 114 112 L 122 162 Q 152 168 182 162 L 190 112 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M 118 126 Q 152 132 186 126 L 184 137 Q 152 143 120 137 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      <ellipse cx="152" cy="112" rx="54" ry="12" fill="#334155" stroke="#0f172a" strokeWidth="2.6" />
      <ellipse cx="152" cy="112" rx="36" ry="7" fill="#0f172a" />
      {/* Magic wand */}
      <g transform="rotate(-24 212 102)">
        <rect x="176" y="99" width="66" height="7" rx="3.5" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
        <rect x="228" y="99" width="14" height="7" rx="2" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'beautiful': (uid) => (
    <VocabSvgCanvas bg="#fdf2f8">
      <defs>
        <linearGradient id={`${uid}-vase`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#93c5fd" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={171} rx={48} ry={7} />
      <circle cx="152" cy="84" r="64" fill="#fce7f3" opacity="0.7" />
      {/* Stem & emerald leaves */}
      <path d="M 152 86 Q 149 122 152 158" stroke="#15803d" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M 150 112 Q 118 102 114 84 Q 136 86 150 108 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 153 106 Q 186 96 190 78 Q 168 80 153 102 Z" fill="#4ade80" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Crystal glass vase */}
      <path d="M 134 118 L 170 118 L 164 132 C 180 144 176 166 152 166 C 128 166 124 144 140 132 Z" fill={`url(#${uid}-vase)`} fillOpacity="0.82" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 136 142 Q 152 146 168 142" stroke="#60a5fa" strokeWidth="1.8" fill="none" />
      <path d="M 136 126 L 132 152" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />
      {/* Layered blooming crimson-rose flower */}
      <g className="vv-box vv-anim-float">
        <path d="M 152 30 C 120 34 108 64 130 84 C 142 92 162 92 174 84 C 196 64 184 34 152 30 Z" fill="#fb7185" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 122 54 C 118 76 136 90 152 88 C 168 90 186 76 182 54 C 170 68 134 68 122 54 Z" fill="#f43f5e" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 134 46 C 134 28 170 28 170 46 C 170 64 134 64 134 46 Z" fill="#e11d48" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 142 45 C 146 38 158 38 162 45 C 158 53 146 53 142 45 Z" fill="#fda4af" stroke="#9f1239" strokeWidth="1.8" />
      </g>
      <StarFourPoint cx={96} cy={52} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={208} cy={46} r={8} fill="#ec4899" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={202} cy={112} r={6} fill="#f59e0b" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'breathtaking': (uid) => (
    <VocabSvgCanvas bg="#1e1b4b">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="58%" stopColor="#be185d" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      {/* Glowing horizon sun */}
      <circle cx="176" cy="108" r="42" fill="#fde047" opacity="0.35" className="vv-box vv-anim-dawn-glow" />
      <circle cx="176" cy="108" r="24" fill="#fef08a" />
      {/* Towering snow-capped alpine peaks */}
      <polygon points="86,152 166,34 248,152" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="166,34 140,72 154,68 166,80 179,66 192,72" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="178,152 234,64 296,152" fill="#1e293b" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="234,64 216,92 228,88 236,96 250,90" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Sea of clouds drifting */}
      <g className="vv-anim-wave" opacity="0.92">
        <path d="M 52 146 Q 76 130 104 142 Q 134 126 168 142 Q 204 128 238 142 Q 272 130 304 146 L 304 192 L 52 192 Z" fill="#fff1f2" />
      </g>
      {/* Foreground cliff overlook + awestruck viewer + gasp breath puff */}
      <path d="M 0 118 L 76 124 L 92 140 L 68 192 L 0 192 Z" fill="#0f172a" />
      <circle cx="56" cy="88" r="9" fill="#fbd3b4" stroke="#0f172a" strokeWidth="2.2" />
      <path d="M 46 122 L 50 98 L 62 98 L 66 122 Z" fill="#ef4444" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Breath gasp puff */}
      <g className="vv-anim-steam">
        <circle cx="75" cy="86" r="4.5" fill="#ffffff" opacity="0.85" />
        <circle cx="84" cy="82" r="6.5" fill="#ffffff" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  ),

  'brilliant': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <radialGradient id={`${uid}-shine`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="152" cy="96" r="88" fill={`url(#${uid}-shine)`} />
      {/* Radiant light beams */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 96px' }}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6
          const x1 = 152 + Math.cos(a) * 52
          const y1 = 96 + Math.sin(a) * 52
          const x2 = 152 + Math.cos(a) * (i % 2 === 0 ? 78 : 66)
          const y2 = 96 + Math.sin(a) * (i % 2 === 0 ? 78 : 66)
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke={i % 2 === 0 ? '#fde047' : '#7dd3fc'}
              strokeWidth="3"
              strokeLinecap="round"
            />
          )
        })}
      </g>
      {/* Precision-cut brilliant diamond */}
      <g className="vv-box vv-anim-float">
        <polygon points="112,56 192,56 216,84 152,154 88,84" fill="#bae6fd" stroke="#e0f2fe" strokeWidth="2.6" strokeLinejoin="round" />
        <polygon points="112,56 192,56 176,84 128,84" fill="#e0f2fe" />
        <polygon points="88,84 128,84 152,154" fill="#38bdf8" />
        <polygon points="128,84 176,84 152,154" fill="#7dd3fc" />
        <polygon points="176,84 216,84 152,154" fill="#0284c7" />
        <polyline points="88,84 216,84" stroke="#ffffff" strokeWidth="2" />
        <polyline points="112,56 128,84 152,154 176,84 192,56" stroke="#ffffff" strokeWidth="1.8" fill="none" />
      </g>
      <StarFourPoint cx={98} cy={46} r={10} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={210} cy={52} r={11} fill="#fde047" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={152} cy={68} r={8} fill="#ffffff" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'delicious': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={148} cy={168} rx={74} ry={9} />
      {/* Savory rising steam */}
      <path d="M 114 68 Q 106 52 116 38 Q 124 26 116 16" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 148 64 Q 140 48 150 34 Q 158 22 150 12" stroke="#f97316" strokeWidth="3" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />
      {/* Chopsticks lifting golden noodles */}
      <line x1="168" y1="28" x2="246" y2="18" stroke="#78350f" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="168" y1="38" x2="246" y2="34" stroke="#92400e" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M 176 34 Q 172 64 176 92 M 184 34 Q 180 64 184 92 M 192 35 Q 188 64 192 92" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {/* Ramen soup surface & toppings */}
      <ellipse cx="148" cy="96" rx="72" ry="22" fill="#fed7aa" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="148" cy="98" rx="64" ry="17" fill="#f59e0b" />
      {/* Soft-boiled egg half */}
      <ellipse cx="116" cy="96" rx="16" ry="11" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <ellipse cx="116" cy="96" rx="8" ry="6" fill="#ea580c" />
      {/* Narutomaki & scallions */}
      <circle cx="152" cy="101" r="10" fill="#ffffff" stroke="#ec4899" strokeWidth="2" />
      <path d="M 148 101 A 4 4 0 1 1 155 103" stroke="#ec4899" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="136" cy="90" r="4" fill="#16a34a" />
      <circle cx="168" cy="98" r="4" fill="#16a34a" />
      {/* Ceramic ramen bowl */}
      <path d="M 76 96 C 78 146 108 160 148 160 C 188 160 218 146 220 96 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="122" y="158" width="52" height="9" rx="4" fill="#b91c1c" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 84 114 Q 148 126 212 114" stroke="#fde047" strokeWidth="3" fill="none" />
      {/* Savoring heart badge */}
      <g className="vv-box vv-anim-heartbeat">
        <HeartIcon cx={68} cy={54} s={16} fill="#f43f5e" stroke="#1e2f47" strokeWidth={2.2} />
      </g>
    </VocabSvgCanvas>
  ),

  'exciting': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={170} rx={58} ry={8} />
      {/* Radiating celebration streamers & confetti */}
      <path d="M 132 94 Q 88 52 56 64" stroke="#ec4899" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M 172 94 Q 216 48 248 62" stroke="#3b82f6" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M 152 88 Q 148 38 124 22" stroke="#10b981" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <polygon points="74,40 84,34 82,46" fill="#f59e0b" />
      <polygon points="224,38 236,42 228,52" fill="#8b5cf6" />
      <circle cx="96" cy="78" r="4.5" fill="#3b82f6" />
      <circle cx="208" cy="76" r="4.5" fill="#ef4444" />
      {/* Bouncing popped gift lid & exclamation star */}
      <g className="vv-box vv-anim-bounce">
        <FiveStar cx={152} cy={48} r={17} fill="#fbbf24" stroke="#1e2f47" strokeWidth={2.2} />
        <g transform="rotate(-12 152 82)">
          <rect x="104" y="74" width="96" height="18" rx="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
          <rect x="144" y="74" width="16" height="18" fill="#fde047" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 152 74 C 134 56 124 68 144 74 C 164 68 170 56 152 74 Z" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
        </g>
      </g>
      {/* Gift box base */}
      <rect x="110" y="106" width="84" height="62" rx="8" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="144" y="106" width="16" height="62" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Exclamation bursts */}
      <g className="vv-box vv-anim-float">
        <circle cx="62" cy="108" r="14" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
        <text x="62" y="114" textAnchor="middle" fill="#285bcc" fontSize="18" fontWeight="900">!</text>
        <circle cx="242" cy="108" r="14" fill="#fce7f3" stroke="#db2777" strokeWidth="2.2" />
        <text x="242" y="114" textAnchor="middle" fill="#db2777" fontSize="18" fontWeight="900">!</text>
      </g>
    </VocabSvgCanvas>
  ),

  'extraordinary': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* Four ordinary uniform grey potted sprouts */}
      {[52, 102, 202, 252].map((cx) => (
        <g key={cx}>
          <line x1={cx} y1="138" x2={cx} y2="120" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx={cx - 6} cy="122" rx="6" ry="3.5" transform={`rotate(-25 ${cx - 6} 122)`} fill="#94a3b8" stroke="#475569" strokeWidth="1.6" />
          <ellipse cx={cx + 6} cy="122" rx="6" ry="3.5" transform={`rotate(25 ${cx + 6} 122)`} fill="#94a3b8" stroke="#475569" strokeWidth="1.6" />
          <polygon points={`${cx - 14},138 ${cx + 14},138 ${cx + 10},164 ${cx - 10},164`} fill="#cbd5e1" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
        </g>
      ))}
      {/* Center extraordinary towering luminous blossom */}
      <circle cx="152" cy="64" r="40" fill="#fef08a" opacity="0.55" className="vv-box vv-anim-rays" />
      <path d="M 152 136 C 148 106 156 88 152 68" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M 150 110 Q 124 100 122 84 Q 140 88 150 106 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 154 104 Q 180 94 182 78 Q 164 82 154 100 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
      <g className="vv-box vv-anim-float">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="152"
            cy="42"
            rx="9"
            ry="18"
            transform={`rotate(${deg} 152 60)`}
            fill={deg % 120 === 0 ? '#8b5cf6' : '#ec4899'}
            stroke="#1e2f47"
            strokeWidth="2"
          />
        ))}
        <circle cx="152" cy="60" r="11" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      <polygon points="134,136 170,136 164,166 140,166" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <StarFourPoint cx={114} cy={42} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={190} cy={40} r={8} fill="#8b5cf6" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'fantastic': (uid) => (
    <VocabSvgCanvas bg="#eef2ff">
      <defs>
        <linearGradient id={`${uid}-rb`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f43f5e" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      {/* Sweeping rainbow arc */}
      <path d="M 38 156 A 118 118 0 0 1 266 156" stroke={`url(#${uid}-rb)`} strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.75" />
      {/* Floating fairytale sky-island castle */}
      <g className="vv-box vv-anim-float">
        {/* Turrets & spires */}
        <rect x="114" y="68" width="22" height="44" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="110,68 125,42 140,68" fill="#8b5cf6" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="168" y="68" width="22" height="44" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="164,68 179,42 194,68" fill="#8b5cf6" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="134" y="54" width="36" height="58" fill="#ede9fe" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="130,54 152,20 174,54" fill="#ec4899" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="152" y1="20" x2="152" y2="10" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="152,10 166,15 152,20" fill="#fbbf24" />
        <path d="M 144 112 L 144 92 A 8 8 0 0 1 160 92 L 160 112 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        {/* Fluffy sky-cloud base */}
        <path d="M 94 118 Q 92 102 112 104 Q 124 94 144 102 Q 162 92 182 104 Q 208 100 208 118 Q 208 134 186 134 L 116 134 Q 94 134 94 118 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      </g>
      <StarFourPoint cx={74} cy={58} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={232} cy={54} r={9} fill="#ec4899" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'fun': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={142} cy={172} rx={78} ry={8} />
      {/* Ferris wheel support A-frame */}
      <line x1="136" y1="92" x2="104" y2="170" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="136" y1="92" x2="168" y2="170" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <rect x="92" y="166" width="88" height="8" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Spinning colorful Ferris wheel */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '136px 92px' }}>
        <circle cx="136" cy="92" r="54" stroke="#3b82f6" strokeWidth="3.5" fill="none" />
        <circle cx="136" cy="92" r="36" stroke="#93c5fd" strokeWidth="1.8" fill="none" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4
          const gx = 136 + Math.cos(a) * 54
          const gy = 92 + Math.sin(a) * 54
          const colors = ['#ef4444', '#f59e0b', '#10b981', '#8b5cf6']
          return (
            <g key={i}>
              <line x1="136" y1="92" x2={gx.toFixed(1)} y2={gy.toFixed(1)} stroke="#64748b" strokeWidth="2" />
              <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="8.5" fill={colors[i % 4]} stroke="#1e2f47" strokeWidth="2" />
            </g>
          )
        })}
      </g>
      <circle cx="136" cy="92" r="8" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Floating party balloons on right */}
      <g className="vv-box vv-anim-float">
        <path d="M 226 88 Q 222 118 232 142" stroke="#64748b" strokeWidth="1.8" fill="none" />
        <path d="M 252 74 Q 248 108 232 142" stroke="#64748b" strokeWidth="1.8" fill="none" />
        <ellipse cx="226" cy="68" rx="14" ry="18" fill="#f43f5e" stroke="#1e2f47" strokeWidth="2.2" />
        <ellipse cx="252" cy="54" rx="14" ry="18" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'good': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={171} rx={62} ry={8} />
      <circle cx="152" cy="96" r="64" fill="#dcfce7" stroke="#86efac" strokeWidth="2.6" />
      {/* Crisp thumbs-up hand */}
      <g className="vv-box vv-anim-float">
        {/* Sleeve cuff */}
        <rect x="88" y="88" width="26" height="48" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.6" />
        <circle cx="101" cy="124" r="3" fill="#ffffff" />
        {/* Palm + thumb + curled fingers */}
        <path
          d="M 114 92 L 126 92 C 128 74 134 50 145 50 C 154 50 156 62 152 84 L 182 84 C 190 84 192 95 184 97 C 192 99 192 110 183 111 C 190 113 189 123 180 124 C 186 126 184 136 174 136 L 114 136 Z"
          fill="#fbd3b4"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <line x1="168" y1="97" x2="183" y2="97" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <line x1="168" y1="111" x2="182" y2="111" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        <line x1="166" y1="124" x2="179" y2="124" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Green checkmark badge */}
      <circle cx="204" cy="50" r="18" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 196 50 L 202 56 L 213 44" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'great': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <linearGradient id={`${uid}-cup`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={172} rx={66} ry={8} />
      {/* Laurel wreath arcs */}
      <path d="M 88 128 C 68 100 76 58 104 42" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M 216 128 C 236 100 228 58 200 42" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {[56, 78, 100].map((y, idx) => (
        <g key={y}>
          <ellipse cx={80 - idx * 2} cy={y} rx="9" ry="4.5" transform={`rotate(-35 ${80 - idx * 2} ${y})`} fill="#22c55e" />
          <ellipse cx={224 + idx * 2} cy={y} rx="9" ry="4.5" transform={`rotate(35 ${224 + idx * 2} ${y})`} fill="#22c55e" />
        </g>
      ))}
      {/* Trophy handles */}
      <path d="M 112 52 C 84 52 86 92 118 96" stroke="#d97706" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M 192 52 C 220 52 218 92 186 96" stroke="#d97706" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Grand golden trophy cup */}
      <path d="M 108 38 L 196 38 C 196 92 176 114 152 114 C 128 114 108 92 108 38 Z" fill={`url(#${uid}-cup)`} stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M 120 48 L 124 84" stroke="#fef9c3" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      <FiveStar cx={152} cy={72} r={14} fill="#ffffff" stroke="#b45309" strokeWidth={2} />
      {/* Stem & stepped marble base */}
      <rect x="144" y="114" width="16" height="24" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="120" y="138" width="64" height="12" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="106" y="150" width="92" height="18" rx="5" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="134" y="155" width="36" height="8" rx="2" fill="#fbbf24" />
      <StarFourPoint cx={94} cy={30} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={212} cy={30} r={9} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'incredible': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={76} ry={8} />
      {/* Giant iron barbell held effortlessly overhead */}
      <g className="vv-box vv-anim-float">
        <line x1="46" y1="62" x2="258" y2="62" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" />
        {/* Left weight plates */}
        <rect x="54" y="28" width="18" height="68" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
        <rect x="74" y="36" width="14" height="52" rx="5" fill="#475569" stroke="#0f172a" strokeWidth="2.2" />
        {/* Right weight plates */}
        <rect x="232" y="28" width="18" height="68" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
        <rect x="216" y="36" width="14" height="52" rx="5" fill="#475569" stroke="#0f172a" strokeWidth="2.2" />
      </g>
      {/* Tiny determined red ant lifting the giant barbell */}
      <ellipse cx="152" cy="148" rx="11" ry="8" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="132" r="7.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="116" r="9" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="149" cy="114" r="1.8" fill="#ffffff" />
      <circle cx="155" cy="114" r="1.8" fill="#ffffff" />
      {/* Ant antennae */}
      <path d="M 148 108 Q 142 98 136 100" stroke="#1e2f47" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 156 108 Q 162 98 168 100" stroke="#1e2f47" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Tiny ant arms holding bar overhead */}
      <path d="M 145 128 L 134 64" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 159 128 L 170 64" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      {/* Ant legs */}
      <path d="M 144 152 L 132 168 M 160 152 L 172 168 M 142 144 L 128 152 M 162 144 L 176 152" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      {/* Shock / awe lines */}
      <line x1="112" y1="108" x2="98" y2="102" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <line x1="192" y1="108" x2="206" y2="102" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <StarFourPoint cx={152} cy={30} r={9} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'interesting': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={170} rx={88} ry={8} />
      {/* Open encyclopedia / specimen book with glowing ammonite spiral */}
      <path d="M 118 148 Q 158 138 198 148 L 266 138 L 250 86 Q 210 78 186 92 Q 156 78 118 90 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="186" y1="92" x2="198" y2="146" stroke="#cbd5e1" strokeWidth="2" />
      {/* Glowing golden spiral specimen on page */}
      <circle cx="218" cy="114" r="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
      <path d="M 218 114 A 4 4 0 0 1 222 118 A 7 7 0 0 1 213 122 A 11 11 0 0 1 212 104 A 14 14 0 0 1 230 116" stroke="#d97706" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Curious observer leaning in with magnifying glass */}
      <circle cx="84" cy="76" r="22" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 62 72 C 62 48 106 48 106 70 C 96 62 74 62 62 72 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="92" cy="76" r="2.8" fill="#1e2f47" />
      <path d="M 88 86 Q 94 90 98 86" stroke="#1e2f47" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 56 154 C 58 114 72 102 94 104 L 128 114 L 122 130 L 96 124 L 94 154 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Magnifying glass held over book */}
      <line x1="130" y1="120" x2="156" y2="104" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
      <circle cx="172" cy="94" r="20" fill="#dbeafe" fillOpacity="0.65" stroke="#285bcc" strokeWidth="3.2" />
      {/* Curiosity spark badge (?!) */}
      <g className="vv-box vv-anim-float">
        <circle cx="128" cy="40" r="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" />
        <text x="128" y="46" textAnchor="middle" fill="#b45309" fontSize="17" fontWeight="900">?!</text>
      </g>
    </VocabSvgCanvas>
  ),

  'lovely': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={168} rx={84} ry={8} />
      {/* Floating pastel hearts */}
      <g className="vv-box vv-anim-float">
        <HeartIcon cx={88} cy={48} s={13} fill="#fda4af" stroke="#e11d48" strokeWidth={2} />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <HeartIcon cx={216} cy={42} s={15} fill="#f43f5e" stroke="#be123c" strokeWidth={2} />
      </g>
      {/* Bouquet of pastel tulips in a ribbon-wrapped cone */}
      <g transform="rotate(-10 124 108)">
        <line x1="112" y1="74" x2="122" y2="118" stroke="#16a34a" strokeWidth="3" />
        <line x1="128" y1="68" x2="126" y2="118" stroke="#16a34a" strokeWidth="3" />
        <line x1="144" y1="76" x2="130" y2="118" stroke="#16a34a" strokeWidth="3" />
        <path d="M 102 62 C 100 80 124 80 122 62 L 116 68 L 112 58 L 108 68 Z" fill="#f472b6" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 118 54 C 116 72 140 72 138 54 L 132 60 L 128 50 L 124 60 Z" fill="#fb7185" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 134 64 C 132 82 156 82 154 64 L 148 70 L 144 60 L 140 70 Z" fill="#c084fc" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="98,98 154,98 132,160 120,160" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M 112 132 Q 126 126 140 132" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
      {/* Delicate porcelain teacup & saucer on right */}
      <ellipse cx="198" cy="156" rx="40" ry="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 224 124 C 240 124 240 144 222 144" stroke="#1e2f47" strokeWidth="3.2" fill="none" />
      <path d="M 170 116 L 226 116 C 224 146 212 154 198 154 C 184 154 172 146 170 116 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <HeartIcon cx={198} cy={134} s={8} fill="#fb7185" stroke="#be123c" strokeWidth={1.6} />
      <StarFourPoint cx={158} cy={38} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'magnificent': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={174} rx={114} ry={7} />
      {/* Radiant golden aura behind grand dome */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 86px' }}>
        {[-65, -40, -15, 15, 40, 65].map((deg) => (
          <line
            key={deg}
            x1="152"
            y1="86"
            x2={152 + Math.sin((deg * Math.PI) / 180) * 116}
            y2={86 - Math.cos((deg * Math.PI) / 180) * 76}
            stroke="#fde68a"
            strokeWidth="6"
            strokeLinecap="round"
          />
        ))}
      </g>
      {/* Grand classical palace / cathedral dome & symmetrical colonnade */}
      <line x1="152" y1="18" x2="152" y2="34" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
      <circle cx="152" cy="18" r="4" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
      <path d="M 112 76 A 40 42 0 0 1 192 76 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 134 76 A 18 40 0 0 1 170 76" stroke="#d97706" strokeWidth="1.8" fill="none" />
      {/* Twin side towers */}
      <rect x="58" y="68" width="26" height="84" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="54,68 71,44 88,68" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="220" y="68" width="26" height="84" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="216,68 233,44 250,68" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Main facade & classical pediment */}
      <rect x="84" y="92" width="136" height="60" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="78,92 152,66 226,92" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Marble columns & grand arch doorway */}
      {[96, 114, 190, 208].map((x) => (
        <rect key={x} x={x - 4} y="94" width="8" height="58" fill="#f1f5f9" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      <path d="M 136 152 L 136 118 A 16 16 0 0 1 168 118 L 168 152 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Stepped marble plaza */}
      <rect x="46" y="152" width="212" height="9" rx="2" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="34" y="161" width="236" height="10" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'nice': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={72} ry={8} />
      <SunWithRays cx={238} cy={46} r={16} rayLen={6} />
      {/* Friendly smiling greeting card / cozy note & warm cup */}
      <rect x="64" y="48" width="112" height="114" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="74" y="58" width="92" height="62" rx="10" fill="#dbeafe" />
      {/* Warm friendly smiling face emblem */}
      <circle cx="120" cy="89" r="22" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="112" cy="84" r="2.6" fill="#1e2f47" />
      <circle cx="128" cy="84" r="2.6" fill="#1e2f47" />
      <circle cx="107" cy="91" r="3.5" fill="#fb7185" opacity="0.55" />
      <circle cx="133" cy="91" r="3.5" fill="#fb7185" opacity="0.55" />
      <path d="M 111 94 Q 120 102 129 94" stroke="#1e2f47" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <line x1="88" y1="134" x2="152" y2="134" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="98" y1="146" x2="142" y2="146" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      {/* Warm mug beside it */}
      <g className="vv-box vv-anim-float">
        <path d="M 228 124 C 242 124 242 146 228 146" stroke="#1e2f47" strokeWidth="3.2" fill="none" />
        <rect x="188" y="114" width="40" height="46" rx="8" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.4" />
        <HeartIcon cx={208} cy={138} s={8} fill="#ffffff" stroke="#0284c7" strokeWidth={1.6} />
      </g>
    </VocabSvgCanvas>
  ),

  'outstanding': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={171} rx={114} ry={8} />
      {/* Spotlight cone illuminating the standout center figure */}
      <polygon points="152,10 106,166 198,166" fill="#fef08a" opacity="0.5" />
      {/* Four ordinary background figures */}
      {[54, 98, 206, 250].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="116" r="10" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
          <path d={`M ${cx - 14} 162 C ${cx - 14} 136 ${cx + 14} 136 ${cx + 14} 162 Z`} fill="#94a3b8" stroke="#64748b" strokeWidth="2" />
        </g>
      ))}
      {/* Elevated golden pedestal & standout star figure */}
      <rect x="122" y="132" width="60" height="34" rx="6" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />
      <text x="152" y="155" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="900">#1</text>
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="70" r="14" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 130 132 C 130 96 174 96 174 132 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Raised celebratory arms */}
        <path d="M 134 102 L 116 78" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" />
        <path d="M 170 102 L 188 78" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" />
        <FiveStar cx={152} cy={38} r={12} fill="#fbbf24" stroke="#1e2f47" strokeWidth={2} />
      </g>
    </VocabSvgCanvas>
  ),

  'pleasant': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      {/* Sunny park scene with leafy tree, wooden bench, gentle breeze & bird note */}
      <SunWithRays cx={62} cy={46} r={19} rayLen={7} />
      <path d="M 0 148 Q 92 134 196 146 T 304 142 L 304 192 L 0 192 Z" fill="#86efac" />
      <path d="M 0 158 Q 120 148 304 158 L 304 192 L 0 192 Z" fill="#4ade80" />
      {/* Leafy shade tree on right */}
      <rect x="218" y="96" width="16" height="62" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="204" cy="78" r="24" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="244" cy="80" r="22" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="226" cy="58" r="26" fill="#4ade80" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Cozy park bench */}
      <GroundShadow cx={128} cy={164} rx={52} ry={6} />
      <rect x="84" y="114" width="88" height="10" rx="3" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="84" y="128" width="88" height="8" rx="3" fill="#b45309" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="78" y="140" width="100" height="8" rx="3" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="92" y1="148" x2="92" y2="164" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="164" y1="148" x2="164" y2="164" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      {/* Gentle refreshing breeze swirls */}
      <path d="M 78 82 Q 116 72 146 84 A 7 7 0 1 0 140 72" stroke="#0d9488" strokeWidth="2.6" strokeLinecap="round" fill="none" className="vv-anim-wave" />
      <path d="M 96 96 Q 130 88 162 96" stroke="#2dd4bf" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-wave-delay" />
      {/* Floating musical chirp note */}
      <g className="vv-box vv-anim-float">
        <circle cx="174" cy="56" r="4.5" fill="#285bcc" />
        <line x1="178" y1="56" x2="178" y2="38" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 178 38 L 188 42 L 188 47 L 178 43 Z" fill="#285bcc" />
      </g>
    </VocabSvgCanvas>
  ),

  'pretty': () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={172} rx={58} ry={7} />
      {/* Ornate pastel oval mirror / frame */}
      <ellipse cx="152" cy="96" rx="76" ry="66" fill="#fae8ff" stroke="#d946ef" strokeWidth="2.6" />
      <ellipse cx="152" cy="96" rx="68" ry="58" fill="#ffffff" stroke="#f0abfc" strokeWidth="1.8" />
      {/* Dainty symmetrical pastel butterfly + cherry blossoms */}
      <g className="vv-box vv-anim-float">
        {/* Upper wings */}
        <path d="M 152 92 C 118 52 94 64 102 92 C 108 108 134 104 152 96 Z" fill="#f472b6" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 152 92 C 186 52 210 64 202 92 C 196 108 170 104 152 96 Z" fill="#f472b6" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Lower wings */}
        <path d="M 152 98 C 128 104 112 124 126 134 C 138 142 148 122 152 104 Z" fill="#c084fc" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 152 98 C 176 104 192 124 178 134 C 166 142 156 122 152 104 Z" fill="#c084fc" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Wing spots */}
        <circle cx="122" cy="84" r="6.5" fill="#fef08a" />
        <circle cx="182" cy="84" r="6.5" fill="#fef08a" />
        <circle cx="132" cy="120" r="4" fill="#ffffff" />
        <circle cx="172" cy="120" r="4" fill="#ffffff" />
        {/* Body & antennae */}
        <rect x="149" y="76" width="6" height="40" rx="3" fill="#1e2f47" />
        <path d="M 150 76 Q 142 62 136 64 M 154 76 Q 162 62 168 64" stroke="#1e2f47" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      {/* Top ribbon bow */}
      <path d="M 152 30 C 136 16 126 28 142 34 C 128 38 138 46 152 34 C 166 46 176 38 162 34 C 178 28 168 16 152 30 Z" fill="#ec4899" stroke="#1e2f47" strokeWidth="2" />
      <StarFourPoint cx={60} cy={54} r={8} fill="#ec4899" className="vv-anim-twinkle" />
      <StarFourPoint cx={244} cy={136} r={8} fill="#a855f7" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'relaxing': () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Calm turquoise lagoon water */}
      <rect x="0" y="142" width="304" height="50" fill="#99f6e4" />
      <path d="M 24 158 Q 88 150 152 158 T 280 158" stroke="#0d9488" strokeWidth="2.6" strokeLinecap="round" fill="none" className="vv-anim-wave" />
      <SunWithRays cx={248} cy={42} r={16} rayLen={6} />
      {/* Two wooden posts */}
      <rect x="38" y="54" width="12" height="114" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="254" y="54" width="12" height="114" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Gently floating hammock & resting person */}
      <g className="vv-box vv-anim-float">
        <line x1="50" y1="76" x2="82" y2="96" stroke="#94a3b8" strokeWidth="2.4" />
        <line x1="254" y1="76" x2="222" y2="96" stroke="#94a3b8" strokeWidth="2.4" />
        {/* Resting person inside hammock */}
        <circle cx="106" cy="90" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 101 89 Q 105 92 109 89" stroke="#1e2f47" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M 118 96 Q 156 108 198 94" stroke="#38bdf8" strokeWidth="12" strokeLinecap="round" fill="none" />
        {/* Hammock cradle */}
        <path d="M 80 94 Q 152 146 224 94 Q 152 118 80 94 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      </g>
      {/* Peaceful floating calm wave aura */}
      <path d="M 134 56 Q 152 48 170 56" stroke="#0d9488" strokeWidth="2.4" strokeLinecap="round" fill="none" className="vv-anim-float-delay" />
    </VocabSvgCanvas>
  ),

  'remarkable': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Plain grey pebbles scattered along ground */}
      {[56, 94, 198, 240].map((cx, i) => (
        <ellipse key={cx} cx={cx} cy={142 + (i % 2) * 6} rx="15" ry="10" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      ))}
      {/* Pulsing highlight target ring around the remarkable blue crystal gem */}
      <circle cx="144" cy="118" r="32" fill="none" stroke="#2563eb" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      {/* Rare glowing sapphire crystal cluster */}
      <polygon points="144,82 158,108 152,144 136,144 130,108" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="124,98 136,114 134,144 118,136" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="164,96 172,136 154,144 154,114" fill="#1d4ed8" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Magnifying lens zooming in from top-right */}
      <line x1="184" y1="78" x2="232" y2="34" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
      <circle cx="148" cy="112" r="44" fill="#dbeafe" fillOpacity="0.24" stroke="#1e2f47" strokeWidth="3.6" />
      {/* Red bookmark exclamation tag */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="92" cy="58" r="16" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
        <text x="92" y="64" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900">!</text>
      </g>
    </VocabSvgCanvas>
  ),

  'special': (uid) => (
    <VocabSvgCanvas bg="#faf5ff">
      <defs>
        <linearGradient id={`${uid}-bell`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.32" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={170} rx={72} ry={8} />
      {/* Golden pedestal & crimson velvet cushion */}
      <rect x="88" y="148" width="128" height="16" rx="6" fill="#d97706" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 102 148 Q 104 132 152 132 Q 200 132 202 148 Z" fill="#be123c" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Prized golden star-heart keepsake inside glass cloche dome */}
      <g className="vv-box vv-anim-float">
        <FiveStar cx={152} cy={98} r={24} fill="#fbbf24" stroke="#1e2f47" strokeWidth={2.4} />
        <HeartIcon cx={152} cy={100} s={9} fill="#ef4444" stroke="#991b1b" strokeWidth={1.6} />
      </g>
      {/* Glass cloche dome */}
      <circle cx="152" cy="30" r="8" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 100 148 L 100 88 A 52 52 0 0 1 204 88 L 204 148 Z" fill={`url(#${uid}-bell)`} stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 114 88 A 38 38 0 0 1 138 52" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <StarFourPoint cx={74} cy={66} r={9} fill="#a855f7" className="vv-anim-twinkle" />
      <StarFourPoint cx={230} cy={62} r={9} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'stunning': () => (
    <VocabSvgCanvas bg="#0f172a">
      <GroundShadow cx={152} cy={173} rx={78} ry={7} opacity={0.35} />
      {/* Full-fan iridescent peacock tail with sapphire, emerald & gold eye-feathers */}
      {[-75, -50, -25, 0, 25, 50, 75].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 152 146)`}>
          <path d="M 152 146 L 138 48 A 14 18 0 0 1 166 48 Z" fill="#0d9488" stroke="#134e4a" strokeWidth="1.8" />
          <ellipse cx="152" cy="52" rx="11" ry="14" fill="#fbbf24" />
          <ellipse cx="152" cy="54" rx="7" ry="9" fill="#2563eb" />
          <circle cx="152" cy="52" r="3.5" fill="#0f172a" />
        </g>
      ))}
      {/* Peacock royal-blue body & crest */}
      <ellipse cx="152" cy="142" rx="16" ry="24" fill="#1d4ed8" stroke="#e0f2fe" strokeWidth="2" />
      <rect x="148" y="96" width="8" height="32" rx="4" fill="#2563eb" />
      <circle cx="152" cy="92" r="9" fill="#2563eb" stroke="#e0f2fe" strokeWidth="1.8" />
      <polygon points="152,96 158,93 152,90" fill="#fbbf24" />
      <line x1="149" y1="83" x2="146" y2="74" stroke="#fbbf24" strokeWidth="1.8" />
      <line x1="152" y1="83" x2="152" y2="72" stroke="#fbbf24" strokeWidth="1.8" />
      <line x1="155" y1="83" x2="158" y2="74" stroke="#fbbf24" strokeWidth="1.8" />
      <StarFourPoint cx={56} cy={46} r={9} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={248} cy={46} r={9} fill="#fde047" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={152} cy={18} r={8} fill="#ffffff" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'superb': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={172} rx={84} ry={8} />
      {/* Five golden stars arched overhead */}
      {[
        [72, 68, 11],
        [110, 46, 13],
        [152, 36, 16],
        [194, 46, 13],
        [232, 68, 11],
      ].map(([cx, cy, r], idx) => (
        <FiveStar
          key={idx}
          cx={cx}
          cy={cy}
          r={r}
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth={2}
          className={idx === 2 ? 'vv-box vv-anim-twinkle' : ''}
        />
      ))}
      {/* Royal masterwork crown & ribbon seal */}
      <polygon points="122,152 108,176 124,170 132,180 142,152" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="182,152 196,176 180,170 172,180 162,152" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="152" cy="116" r="42" fill="#1e293b" stroke="#fbbf24" strokeWidth="4" />
      <circle cx="152" cy="116" r="34" fill="#285bcc" stroke="#93c5fd" strokeWidth="1.6" />
      {/* Golden royal crown inside seal */}
      <path d="M 128 128 L 124 102 L 138 114 L 152 96 L 166 114 L 180 102 L 176 128 Z" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="128" y="128" width="48" height="7" rx="2" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'thrilling': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Steep looping roller coaster track */}
      <circle cx="104" cy="108" r="44" fill="none" stroke="#64748b" strokeWidth="5" />
      <circle cx="104" cy="108" r="38" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 5" />
      <path d="M 18 152 L 104 152 M 104 152 C 146 152 152 44 192 44 C 228 44 252 126 292 158" stroke="#334155" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Track vertical struts */}
      {[176, 202, 228, 254].map((x, idx) => (
        <line key={x} x1={x} y1={52 + idx * 24} x2={x} y2="184" stroke="#cbd5e1" strokeWidth="2.6" />
      ))}
      {/* Plunging red coaster car with cheering riders */}
      <g transform="rotate(42 224 84)">
        <g className="vv-box vv-anim-bounce">
          {/* Riders with arms thrown up */}
          <circle cx="212" cy="64" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 206 62 L 198 48 M 218 62 L 222 48" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="234" cy="64" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
          <path d="M 228 62 L 224 48 M 240 62 L 246 48" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
          {/* Sleek red car */}
          <path d="M 196 70 L 252 70 C 258 70 258 86 248 86 L 200 86 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="208" cy="88" r="4.5" fill="#1e293b" />
          <circle cx="240" cy="88" r="4.5" fill="#1e293b" />
        </g>
      </g>
      {/* Speed lines */}
      <line x1="168" y1="30" x2="196" y2="26" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-slide-right" />
      <line x1="238" y1="44" x2="266" y2="66" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Negative opinions and impressions (17 terms)
     ======================================================================== */

  'annoying': () => (
    <VocabSvgCanvas bg="#fef2f2">
      {/* Annoyed person profile on left */}
      <circle cx="96" cy="108" r="38" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.6" />
      <path d="M 58 100 C 58 62 130 62 132 94 C 114 82 78 82 58 100 Z" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Furrowed brow & grimace */}
      <line x1="98" y1="94" x2="116" y2="100" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <circle cx="106" cy="105" r="2.8" fill="#1e2f47" />
      <path d="M 98 124 L 106 120 L 114 124 L 122 120" stroke="#1e2f47" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Ear with pulsing noise rings */}
      <circle cx="72" cy="110" r="9" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="164" cy="88" r="24" fill="none" stroke="#ef4444" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      {/* Dotted erratic flight path */}
      <path d="M 258 126 C 228 148 214 54 186 88" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="5 5" fill="none" />
      {/* Buzzing mosquito hovering near head */}
      <g className="vv-box vv-anim-shiver">
        <ellipse cx="182" cy="76" rx="10" ry="5" transform="rotate(-30 182 76)" fill="#dbeafe" stroke="#64748b" strokeWidth="1.6" />
        <ellipse cx="192" cy="76" rx="10" ry="5" transform="rotate(30 192 76)" fill="#dbeafe" stroke="#64748b" strokeWidth="1.6" />
        <ellipse cx="186" cy="88" rx="12" ry="6" fill="#1e293b" />
        <line x1="174" y1="88" x2="158" y2="92" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 182 94 L 176 104 M 188 94 L 194 104" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'awful': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Dark storm clouds & lightning */}
      <path d="M 38 56 Q 38 34 64 36 Q 82 18 112 32 Q 140 18 164 38 Q 188 36 188 56 Z" fill="#475569" stroke="#0f172a" strokeWidth="2.4" />
      <polygon points="116,56 102,84 116,84 106,110 132,76 118,76" fill="#fde047" stroke="#ca8a04" strokeWidth="1.6" />
      {/* Slanted pouring rain */}
      <line x1="68" y1="68" x2="56" y2="96" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="152" y1="68" x2="140" y2="96" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="226" y1="54" x2="214" y2="82" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-rain-3" />
      {/* Muddy puddle + spilled coffee cup */}
      <ellipse cx="114" cy="162" rx="64" ry="12" fill="#334155" />
      <ellipse cx="102" cy="162" rx="34" ry="7" fill="#78350f" />
      <g transform="rotate(-76 78 152)">
        <polygon points="68,138 88,138 85,164 71,164" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
        <rect x="69" y="146" width="18" height="9" fill="#b45309" />
      </g>
      {/* Inside-out broken umbrella blown by wind */}
      <g transform="rotate(18 206 112)">
        <path d="M 206 94 L 206 154 A 8 8 0 0 1 190 154" stroke="#e2e8f0" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M 164 68 Q 206 112 248 68 L 234 96 Q 206 106 178 96 Z" fill="#ef4444" stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="206" y1="98" x2="160" y2="62" stroke="#94a3b8" strokeWidth="2" />
        <line x1="206" y1="98" x2="252" y2="62" stroke="#94a3b8" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'bad': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={172} rx={62} ry={8} />
      <circle cx="152" cy="96" r="64" fill="#fee2e2" stroke="#fca5a5" strokeWidth="2.6" />
      {/* Crisp thumbs-down hand */}
      <rect x="88" y="56" width="26" height="48" rx="6" fill="#475569" stroke="#1e2f47" strokeWidth="2.6" />
      <circle cx="101" cy="68" r="3" fill="#ffffff" />
      <path
        d="M 114 100 L 126 100 C 128 118 134 142 145 142 C 154 142 156 130 152 108 L 182 108 C 190 108 192 97 184 95 C 192 93 192 82 183 81 C 190 79 189 69 180 68 C 186 66 184 56 174 56 L 114 56 Z"
        fill="#fbd3b4"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <line x1="168" y1="95" x2="183" y2="95" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <line x1="168" y1="81" x2="182" y2="81" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <line x1="166" y1="68" x2="179" y2="68" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Red cross X badge */}
      <circle cx="204" cy="138" r="18" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 197 131 L 211 145 M 211 131 L 197 145" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'boring': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Slowly ticking wall clock */}
      <AnalogClockDial cx={232} cy={58} r={30} hourAngle={90} minuteAngle={180} animateMinute rimColor="#64748b" />
      {/* Desk surface */}
      <rect x="28" y="144" width="248" height="14" rx="5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Slumped bored person resting chin in hand */}
      <path d="M 76 144 C 78 112 146 112 148 144 Z" fill="#64748b" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="112" cy="88" r="26" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Half-closed heavy eyelids */}
      <line x1="98" y1="84" x2="110" y2="84" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="116" y1="84" x2="128" y2="84" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 100 84 A 5 4 0 0 0 108 84 M 118 84 A 5 4 0 0 0 126 84" fill="#1e2f47" />
      {/* Flat yawn / sigh mouth & propped arm */}
      <ellipse cx="114" cy="100" rx="5" ry="3.5" fill="#1e2f47" />
      <path d="M 92 144 L 98 108" stroke="#1e2f47" strokeWidth="14.5" strokeLinecap="round" />
      <path d="M 92 144 L 98 108" stroke="#fbd3b4" strokeWidth="9.5" strokeLinecap="round" />
      {/* Floating drowsiness bubbles */}
      <g className="vv-box vv-anim-float">
        <circle cx="150" cy="68" r="5" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="164" cy="52" r="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="180" cy="34" r="11" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'confusing': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Tangled contradictory arrows looping everywhere */}
      <path d="M 52 96 C 52 32 184 24 196 76 C 206 118 108 118 116 68 C 122 36 244 48 248 106" stroke="#285bcc" strokeWidth="3.6" fill="none" strokeLinecap="round" />
      <DirectionArrow x1={246} y1={94} x2={248} y2={114} color="#285bcc" width={3.6} />
      <path d="M 244 62 C 198 22 86 128 62 72" stroke="#ef4444" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeDasharray="7 5" />
      <DirectionArrow x1={72} y1={84} x2={58} y2={66} color="#ef4444" width={3.4} />
      <DirectionArrow x1={96} y1={138} x2={54} y2={138} color="#f59e0b" width={3.4} />
      <DirectionArrow x1={208} y1={138} x2={250} y2={138} color="#10b981" width={3.4} />
      {/* Puzzled head in center */}
      <circle cx="152" cy="134" r="24" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="144" cy="130" r="2.6" fill="#1e2f47" />
      <circle cx="160" cy="128" r="3.4" fill="#1e2f47" />
      <line x1="139" y1="122" x2="148" y2="124" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 155 120 Q 160 116 165 121" stroke="#1e2f47" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M 145 143 Q 152 139 159 144" stroke="#1e2f47" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Floating question marks */}
      <g className="vv-box vv-anim-float">
        <text x="86" y="50" textAnchor="middle" fill="#7c3aed" fontSize="24" fontWeight="900">?</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <text x="218" y="48" textAnchor="middle" fill="#ef4444" fontSize="24" fontWeight="900">?</text>
      </g>
    </VocabSvgCanvas>
  ),

  'disappointing': () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Split comparison: Left = grand expectation thought bubble, Right = tiny flat reality */}
      <line x1="152" y1="24" x2="152" y2="168" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 5" />
      {/* Left: sparkling tall 3-tier cake expectation */}
      <rect x="26" y="28" width="110" height="136" rx="14" fill="#eff6ff" stroke="#93c5fd" strokeWidth="2.2" />
      <rect x="50" y="122" width="62" height="22" rx="4" fill="#f472b6" stroke="#1e2f47" strokeWidth="2" />
      <rect x="58" y="102" width="46" height="20" rx="4" fill="#fb7185" stroke="#1e2f47" strokeWidth="2" />
      <rect x="66" y="84" width="30" height="18" rx="4" fill="#fda4af" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="81" cy="76" r="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
      <StarFourPoint cx={50} cy={56} r={7} fill="#f59e0b" />
      <StarFourPoint cx={112} cy={56} r={7} fill="#f59e0b" />
      {/* Right: big fancy plate holding a tiny flat sad cupcake */}
      <rect x="168" y="28" width="110" height="136" rx="14" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2.2" />
      <ellipse cx="223" cy="142" rx="40" ry="9" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 213 140 Q 223 130 233 140 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      {/* Drooping downward arrow */}
      <DirectionArrow x1={223} y1={56} x2={223} y2={106} color="#ef4444" width={3.6} className="vv-anim-slide-down" />
    </VocabSvgCanvas>
  ),

  'disastrous': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={172} rx={108} ry={8} />
      {/* Smoke plumes rising from collapsed bridge / structure */}
      <circle cx="136" cy="76" r="14" fill="#94a3b8" opacity="0.6" className="vv-anim-steam" />
      <circle cx="168" cy="68" r="18" fill="#64748b" opacity="0.5" className="vv-anim-steam-2" />
      {/* Snapped collapsing bridge piers & falling blocks */}
      <rect x="38" y="106" width="26" height="62" fill="#475569" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="240" y="106" width="26" height="62" fill="#475569" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Broken bridge deck halves tilting into chasm */}
      <g transform="rotate(24 64 108)">
        <rect x="56" y="98" width="76" height="14" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" />
      </g>
      <g transform="rotate(-26 240 108)">
        <rect x="172" y="98" width="76" height="14" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" />
      </g>
      {/* Falling rubble cubes */}
      <rect x="134" y="138" width="16" height="16" transform="rotate(18 142 146)" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      <rect x="158" y="146" width="14" height="14" transform="rotate(-22 165 153)" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      {/* Red hazard triangle at top */}
      <g className="vv-box vv-anim-shiver">
        <polygon points="152,22 178,66 126,66" fill="#fbbf24" stroke="#dc2626" strokeWidth="3" strokeLinejoin="round" />
        <text x="152" y="60" textAnchor="middle" fill="#1e2f47" fontSize="22" fontWeight="900">!</text>
      </g>
    </VocabSvgCanvas>
  ),

  'disgusting': () => (
    <VocabSvgCanvas bg="#f7fee7">
      <GroundShadow cx={152} cy={168} rx={76} ry={8} />
      {/* Wavy green stink fumes rising */}
      <path d="M 118 86 Q 108 66 120 48 Q 130 32 118 18" stroke="#65a30d" strokeWidth="3.5" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 152 80 Q 142 60 154 42 Q 164 26 152 12" stroke="#4d7c0f" strokeWidth="3.5" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />
      <path d="M 186 86 Q 176 66 188 48 Q 198 32 186 18" stroke="#65a30d" strokeWidth="3.5" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      {/* Circling flies */}
      <g className="vv-anim-wave">
        <circle cx="96" cy="56" r="3.5" fill="#1e293b" />
        <ellipse cx="93" cy="52" rx="4" ry="2" fill="#cbd5e1" />
        <circle cx="208" cy="60" r="3.5" fill="#1e293b" />
        <ellipse cx="211" cy="56" rx="4" ry="2" fill="#cbd5e1" />
      </g>
      {/* Plate with spoiled moldy green-brown apple core & sludge */}
      <ellipse cx="152" cy="152" rx="76" ry="16" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="152" cy="150" rx="52" ry="9" fill="#84cc16" opacity="0.65" />
      {/* Spoiled lumpy apple with mold spots */}
      <path d="M 152 104 C 134 94 114 108 118 134 C 122 150 142 152 152 146 C 162 152 182 150 186 134 C 190 108 170 94 152 104 Z" fill="#78716c" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 152 104 Q 156 90 164 92" stroke="#3f6212" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <circle cx="134" cy="122" r="7" fill="#a3e635" opacity="0.85" />
      <circle cx="168" cy="130" r="9" fill="#84cc16" opacity="0.85" />
      <circle cx="148" cy="136" r="5" fill="#bef264" opacity="0.85" />
    </VocabSvgCanvas>
  ),

  'frightening': () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Looming jagged shadow monster with glowing eyes */}
      <path
        d="M 136 184 L 142 96 L 122 76 L 148 70 L 154 34 L 178 58 L 204 28 L 214 62 L 246 52 L 228 84 L 268 92 L 242 114 L 262 184 Z"
        fill="#1e1b4b"
        stroke="#4c1d95"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Glowing yellow predator eyes & sharp teeth */}
      <polygon points="168,78 188,84 172,90" fill="#fde047" />
      <polygon points="218,78 198,84 214,90" fill="#fde047" />
      <polygon points="172,106 180,118 188,106 196,118 204,106 212,118 220,106" fill="#f8fafc" />
      {/* Startled shivering character on left */}
      <g className="vv-box vv-anim-shiver">
        {/* Hair standing straight up */}
        <line x1="66" y1="88" x2="58" y2="74" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
        <line x1="76" y1="86" x2="76" y2="70" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
        <line x1="86" y1="88" x2="94" y2="74" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
        <circle cx="76" cy="108" r="20" fill="#fbd3b4" stroke="#e2e8f0" strokeWidth="2.2" />
        <circle cx="70" cy="105" r="4.5" fill="#ffffff" />
        <circle cx="71" cy="105" r="2" fill="#0f172a" />
        <circle cx="84" cy="105" r="4.5" fill="#ffffff" />
        <circle cx="85" cy="105" r="2" fill="#0f172a" />
        <ellipse cx="78" cy="118" rx="5" ry="6.5" fill="#0f172a" />
        <path d="M 56 176 C 56 138 96 138 96 176 Z" fill="#38bdf8" />
        {/* Sweat drop */}
        <path d="M 50 98 Q 46 108 50 110 Q 54 108 50 98 Z" fill="#7dd3fc" />
      </g>
    </VocabSvgCanvas>
  ),

  'horrible': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      <GroundShadow cx={152} cy={172} rx={72} ry={8} opacity={0.4} />
      {/* Eerie purple lightning & cobweb corner */}
      <path d="M 0 0 L 72 0 M 0 0 L 58 48 M 0 0 L 0 68 M 36 0 Q 32 22 26 22 Q 20 34 0 36" stroke="#64748b" strokeWidth="1.6" fill="none" />
      <polyline points="236,16 218,48 232,48 214,82" stroke="#c084fc" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Bubbling sinister cauldron oozing green slime */}
      <circle cx="136" cy="76" r="8" fill="#a3e635" className="vv-anim-float" />
      <circle cx="166" cy="68" r="11" fill="#84cc16" className="vv-anim-float-delay" />
      <ellipse cx="152" cy="96" rx="50" ry="12" fill="#84cc16" stroke="#0f172a" strokeWidth="2.4" />
      <path d="M 98 96 C 88 148 116 168 152 168 C 188 168 216 148 206 96 Z" fill="#334155" stroke="#0f172a" strokeWidth="2.6" />
      <ellipse cx="152" cy="96" rx="54" ry="10" fill="none" stroke="#1e293b" strokeWidth="5" />
      {/* Dripping slime over cauldron rim */}
      <path d="M 122 102 L 122 124 A 5 5 0 0 0 132 124 L 132 104 Z" fill="#a3e635" />
      <circle cx="127" cy="134" r="4.5" fill="#a3e635" className="vv-anim-drip" />
      {/* Skull emblem on cauldron front */}
      <circle cx="152" cy="132" r="13" fill="#e2e8f0" />
      <rect x="146" y="140" width="12" height="8" rx="2" fill="#e2e8f0" />
      <circle cx="147" cy="131" r="3" fill="#0f172a" />
      <circle cx="157" cy="131" r="3" fill="#0f172a" />
    </VocabSvgCanvas>
  ),

  'irritating': () => (
    <VocabSvgCanvas bg="#fff1f2">
      {/* Leaky chrome faucet endlessly dripping */}
      <rect x="44" y="42" width="66" height="18" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 110 42 C 142 42 152 56 152 80 L 134 80 C 134 66 126 60 110 60 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="70" y="26" width="14" height="16" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="54" y="20" width="46" height="8" rx="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Relentless falling water drop */}
      <path d="M 143 88 C 137 98 137 104 143 104 C 149 104 149 98 143 88 Z" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.8" className="vv-anim-drip" />
      {/* Concentric water ripples at bottom */}
      <ellipse cx="143" cy="154" rx="48" ry="12" fill="#dbeafe" />
      <ellipse cx="143" cy="154" rx="28" ry="7" fill="none" stroke="#3b82f6" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      {/* Red irritation anger-vein symbol pulsing */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="226" cy="72" r="28" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.4" />
        <path d="M 214 58 Q 222 68 212 70 M 238 58 Q 230 68 240 70 M 212 82 Q 222 76 214 88 M 240 82 Q 230 76 238 88" stroke="#dc2626" strokeWidth="3.6" fill="none" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'mediocre': (uid) => (
    <VocabSvgCanvas bg="#f8fafc">
      <defs>
        <clipPath id={`${uid}-half`}>
          <rect x="136" y="120" width="16" height="36" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={172} rx={84} ry={7} />
      {/* Speedometer / rating dial pointing dead-center lukewarm middle */}
      <path d="M 68 112 A 84 84 0 0 1 236 112" stroke="#e2e8f0" strokeWidth="20" fill="none" strokeLinecap="round" />
      <path d="M 68 112 A 84 84 0 0 1 114 40" stroke="#fca5a5" strokeWidth="20" fill="none" strokeLinecap="round" />
      <path d="M 118 38 A 84 84 0 0 1 186 38" stroke="#fde68a" strokeWidth="20" fill="none" />
      <path d="M 190 40 A 84 84 0 0 1 236 112" stroke="#86efac" strokeWidth="20" fill="none" strokeLinecap="round" />
      {/* Needle pointing straight up at mediocre middle */}
      <line x1="152" y1="112" x2="152" y2="42" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="152" cy="112" r="9" fill="#64748b" stroke="#1e2f47" strokeWidth="2.4" />
      {/* 2.5 out of 5 dull yellow stars */}
      {[88, 120, 152, 184, 216].map((cx, i) => (
        <g key={cx}>
          <FiveStar cx={cx} cy={142} r={12} fill={i < 2 ? '#eab308' : '#e2e8f0'} stroke="#64748b" strokeWidth={1.8} />
          {i === 2 && (
            <g clipPath={`url(#${uid}-half)`}>
              <FiveStar cx={cx} cy={142} r={12} fill="#eab308" stroke="#64748b" strokeWidth={1.8} />
            </g>
          )}
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'nasty': () => (
    <VocabSvgCanvas bg="#fef2f2">
      {/* Mean-spirited sneering face hurling a barbed dark speech bubble at a small flower */}
      <circle cx="94" cy="96" r="40" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Sharp V-shaped mean eyebrows & squinted eyes */}
      <line x1="74" y1="76" x2="90" y2="86" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="118" y1="76" x2="102" y2="86" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="84" cy="90" r="3" fill="#1e2f47" />
      <circle cx="108" cy="90" r="3" fill="#1e2f47" />
      {/* Sneering crooked smirk with sharp tooth */}
      <path d="M 80 114 Q 98 106 116 116 L 108 122 L 102 113 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Jagged spiky dark-red speech bubble */}
      <g className="vv-box vv-anim-shiver">
        <polygon
          points="138,88 158,66 172,74 190,54 202,72 226,62 218,86 236,98 212,108 218,124 194,114 176,126 168,108 148,112 156,96"
          fill="#1e293b"
          stroke="#dc2626"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polyline points="178,76 190,90 182,92 196,108" stroke="#ef4444" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      {/* Wilting small flower recoiling on right */}
      <path d="M 254 166 Q 256 142 268 138" stroke="#15803d" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="270" cy="140" r="8" fill="#fda4af" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'terrible': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={136} cy={168} rx={78} ry={8} />
      {/* Heavy dark smoke rising from burnt meal in skillet */}
      <circle cx="112" cy="66" r="14" fill="#475569" opacity="0.7" className="vv-anim-steam" />
      <circle cx="142" cy="52" r="18" fill="#334155" opacity="0.65" className="vv-anim-steam-2" />
      <circle cx="126" cy="34" r="15" fill="#64748b" opacity="0.5" className="vv-anim-steam" />
      {/* Scorching orange flame */}
      <path d="M 126 118 C 114 102 122 84 130 78 C 134 92 144 86 142 104 C 150 98 152 114 140 120 Z" fill="#f97316" stroke="#c2410c" strokeWidth="2" className="vv-box vv-anim-flame" />
      {/* Iron skillet & charred black food */}
      <rect x="192" y="124" width="66" height="10" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
      <path d="M 66 122 L 196 122 L 184 152 L 78 152 Z" fill="#334155" stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M 88 122 Q 108 102 132 112 Q 156 100 174 122 Z" fill="#0f172a" />
      {/* Zero-star red-crossed rating badge */}
      <rect x="196" y="42" width="76" height="46" rx="10" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.4" />
      <FiveStar cx={218} cy={65} r={10} fill="#cbd5e1" stroke="#64748b" strokeWidth={1.6} />
      <FiveStar cx={250} cy={65} r={10} fill="#cbd5e1" stroke="#64748b" strokeWidth={1.6} />
      <line x1="206" y1="50" x2="262" y2="80" stroke="#dc2626" strokeWidth="3.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'tiring': () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Steep endless stairs climbing to top-right */}
      <polygon points="24,174 68,174 68,148 112,148 112,122 156,122 156,96 200,96 200,70 244,70 244,44 284,44 284,174" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Exhausted hunched climber wiping sweat */}
      <circle cx="136" cy="68" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 104 118 Q 112 86 132 82 L 140 96 L 122 122" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="112" y1="118" x2="112" y2="146" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="126" y1="114" x2="144" y2="120" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      {/* Falling sweat drops */}
      <path d="M 154 68 Q 150 78 154 80 Q 158 78 154 68 Z" fill="#38bdf8" className="vv-anim-drip" />
      {/* Critical low-battery indicator at top-left */}
      <rect x="34" y="32" width="58" height="28" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="92" y="40" width="6" height="12" rx="2" fill="#1e2f47" />
      <rect x="40" y="38" width="12" height="16" rx="2" fill="#ef4444" className="vv-box vv-anim-heartbeat" />
    </VocabSvgCanvas>
  ),

  'ugly': () => (
    <VocabSvgCanvas bg="#f5f5f4">
      <GroundShadow cx={152} cy={170} rx={64} ry={8} />
      {/* Pedestal */}
      <rect x="104" y="152" width="96" height="16" rx="4" fill="#d6d3d1" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Lopsided, clashing, warty, asymmetric cracked pot/sculpture */}
      <path d="M 114 78 C 82 72 80 112 108 114" stroke="#7c2d12" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M 186 96 C 218 106 206 138 182 130" stroke="#4d7c0f" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path
        d="M 122 52 L 178 62 C 198 84 190 108 196 128 C 200 144 178 152 152 152 C 122 152 98 140 108 116 C 118 94 102 74 122 52 Z"
        fill="#a16207"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Clashing purple-green blotches, warts & jagged crack */}
      <circle cx="136" cy="92" r="11" fill="#84cc16" stroke="#1e2f47" strokeWidth="1.8" />
      <ellipse cx="168" cy="122" rx="14" ry="9" fill="#9333ea" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="114" cy="128" r="6" fill="#65a30d" stroke="#1e2f47" strokeWidth="1.8" />
      <polyline points="154,58 146,80 158,94 148,116" stroke="#1e2f47" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Crooked dead twig sticking out */}
      <polyline points="148,56 142,32 162,24" stroke="#44403c" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'unpleasant': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Blaring megaphone on left + dark exhaust smoke on right around grimacing person */}
      <g transform="rotate(-12 58 84)">
        <polygon points="32,76 78,56 78,104 32,88" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="22" y="76" width="12" height="14" rx="2" fill="#1e293b" />
      </g>
      <path d="M 90 66 Q 100 82 90 98" stroke="#ef4444" strokeWidth="3" fill="none" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />
      {/* Grimacing person covering both ears */}
      <circle cx="152" cy="98" r="28" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 138 92 L 146 96 L 138 100 M 166 92 L 158 96 L 166 100" stroke="#1e2f47" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 140 112 Q 152 104 164 112" stroke="#1e2f47" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* Torso & connected arms raised to press hands over ears */}
      <path d="M 118 168 C 120 132 184 132 186 168 Z" fill="#64748b" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 124 146 Q 108 124 122 98" fill="none" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
      <path d="M 124 146 Q 108 124 122 98" fill="none" stroke="#64748b" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M 180 146 Q 196 124 182 98" fill="none" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
      <path d="M 180 146 Q 196 124 182 98" fill="none" stroke="#64748b" strokeWidth="8.5" strokeLinecap="round" />
      {/* Hands pressed over ears */}
      <circle cx="122" cy="98" r="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="182" cy="98" r="8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Dark exhaust pipe & grey smoke on right */}
      <rect x="242" y="108" width="42" height="14" rx="3" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="224" cy="96" r="12" fill="#94a3b8" opacity="0.75" className="vv-anim-steam" />
      <circle cx="212" cy="76" r="15" fill="#64748b" opacity="0.6" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Other descriptions and reactions (14 terms)
     ======================================================================== */

  'grateful': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={172} rx={88} ry={8} />
      {/* Warm glowing heart between giver and grateful receiver */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="54" r="24" fill="#ffe4e6" />
        <HeartIcon cx={152} cy={56} s={16} fill="#f43f5e" stroke="#1e2f47" strokeWidth={2.2} />
      </g>
      {/* Helping hand entering from right edge offering wrapped gift */}
      <g>
        <rect x="242" y="108" width="66" height="24" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="234" y="110" width="10" height="20" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        {/* Connected palm cradling gift */}
        <path d="M 234 112 L 204 114 C 194 114 194 132 206 132 L 234 128 Z" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Wrapped gift box + ribbon & bow */}
        <rect x="180" y="84" width="42" height="36" rx="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="201" y1="84" x2="201" y2="120" stroke="#ef4444" strokeWidth="5" />
        <line x1="180" y1="102" x2="222" y2="102" stroke="#ef4444" strokeWidth="4.5" />
        <path d="M 201 84 C 190 72 182 80 194 84 C 208 80 212 72 201 84 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        {/* Fingers steadying side of gift */}
        <ellipse cx="222" cy="116" rx="7" ry="6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.1" />
      </g>
      {/* Grateful person bowing gently with connected arms & hands pressed over heart */}
      <g transform="rotate(8 98 118)">
        <circle cx="98" cy="78" r="22" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 90 76 Q 94 72 98 76 M 104 76 Q 108 72 112 76" stroke="#1e2f47" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M 94 86 Q 102 92 110 86" stroke="#1e2f47" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M 68 164 C 70 118 126 118 128 164 Z" fill="#10b981" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Connected arm folding warmly across chest */}
        <path d="M 78 140 Q 86 134 104 126" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" />
        <path d="M 78 140 Q 86 134 104 126" fill="none" stroke="#059669" strokeWidth="7.5" strokeLinecap="round" />
        {/* Hands folded warmly at chest */}
        <ellipse cx="108" cy="126" rx="10" ry="7.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'harmless': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={172} rx={64} ry={8} />
      {/* Soft green safety shield */}
      <path d="M 152 22 L 222 46 L 222 98 C 222 138 188 162 152 172 C 116 162 82 138 82 98 L 82 46 Z" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" strokeLinejoin="round" />
      {/* Gentle green leaf cradling a cute red ladybug inside the safety shield */}
      <path d="M 102 126 Q 148 98 202 114 Q 160 144 102 126 Z" fill="#4ade80" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 96 128 Q 148 118 190 116" fill="none" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
      {/* Cute harmless ladybug */}
      <g className="vv-box vv-anim-float">
        <circle cx="168" cy="96" r="9" fill="#1e293b" />
        <circle cx="171" cy="94" r="2" fill="#ffffff" />
        <path d="M 130 104 A 22 20 0 0 1 170 104 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="142" cy="94" r="3" fill="#1e293b" />
        <circle cx="154" cy="90" r="3" fill="#1e293b" />
        <circle cx="158" cy="98" r="2.5" fill="#1e293b" />
      </g>
      {/* Green safety checkmark badge */}
      <circle cx="204" cy="46" r="14" fill="#16a34a" stroke="#ffffff" strokeWidth="2.4" />
      <path d="M 198 46 L 203 51 L 211 41" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'important': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={172} rx={68} ry={8} />
      {/* Pulsing highlight ring behind top-priority document */}
      <circle cx="152" cy="96" r="68" fill="none" stroke="#f59e0b" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      {/* Official document with red pushpin & golden seal */}
      <rect x="94" y="30" width="116" height="136" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="108" y="54" width="88" height="14" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.8" />
      <line x1="108" y1="84" x2="196" y2="84" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="108" y1="100" x2="184" y2="100" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="108" y1="116" x2="162" y2="116" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
      {/* Red pushpin at top */}
      <circle cx="152" cy="28" r="10" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="152" y1="38" x2="152" y2="46" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      {/* Bold exclamation seal at bottom-right */}
      <circle cx="198" cy="144" r="22" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.6" />
      <text x="198" y="152" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900">!</text>
    </VocabSvgCanvas>
  ),

  'odd': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={118} ry={8} />
      {/* Three ordinary round red apples */}
      {[56, 114, 244].map((cx) => (
        <g key={cx}>
          <path d={`M ${cx} 112 Q ${cx + 4} 98 ${cx + 10} 100`} stroke="#78350f" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx={cx - 6} cy="104" rx="6" ry="3.5" transform={`rotate(-25 ${cx - 6} 104)`} fill="#22c55e" />
          <circle cx={cx} cy="132" r="20" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
          <circle cx={cx - 6} cy="125" r="4" fill="#fca5a5" opacity="0.7" />
        </g>
      ))}
      {/* One odd cubic blue apple standing out */}
      <g className="vv-box vv-anim-float">
        <path d="M 180 104 Q 184 88 192 90" stroke="#78350f" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <ellipse cx="172" cy="96" rx="7" ry="4" transform="rotate(-25 172 96)" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="158" y="106" width="44" height="44" rx="6" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.6" />
        <rect x="165" y="113" width="10" height="10" rx="2" fill="#93c5fd" />
        <text x="180" y="74" textAnchor="middle" fill="#285bcc" fontSize="22" fontWeight="900">?</text>
      </g>
    </VocabSvgCanvas>
  ),

  'old-fashioned': () => (
    <VocabSvgCanvas bg="#fef3c7">
      <GroundShadow cx={148} cy={170} rx={76} ry={8} />
      {/* Vintage wooden gramophone with brass horn */}
      <rect x="84" y="128" width="96" height="36" rx="6" fill="#85532c" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="92" y="136" width="80" height="20" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Crank handle */}
      <path d="M 180 146 L 198 146 L 198 132 L 206 132" stroke="#1e2f47" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Spinning vinyl disc on platter */}
      <ellipse cx="132" cy="124" rx="38" ry="8" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
      <ellipse cx="132" cy="124" rx="12" ry="3" fill="#ef4444" />
      {/* Curved brass neck & large fluted horn */}
      <path d="M 104 124 C 84 114 86 78 116 68" stroke="#d97706" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M 114 68 L 194 26 C 216 32 222 86 194 98 L 114 74 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <ellipse cx="198" cy="62" rx="14" ry="36" fill="#d97706" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Vintage musical notes drifting */}
      <g className="vv-box vv-anim-float">
        <circle cx="236" cy="54" r="4.5" fill="#78350f" />
        <line x1="240" y1="54" x2="240" y2="36" stroke="#78350f" strokeWidth="2.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'respectable': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={72} ry={8} />
      {/* Well-tailored dignified navy suit, crisp white collar, crimson tie & approval badge */}
      <path d="M 88 66 L 130 52 L 174 52 L 216 66 L 224 164 L 80 164 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      {/* White dress shirt V-neck & collar */}
      <polygon points="130,52 152,118 174,52" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="130,52 152,70 140,80 122,60" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="174,52 152,70 164,80 182,60" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Neat crimson tie */}
      <polygon points="146,70 158,70 160,108 152,120 144,108" fill="#dc2626" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Suit lapels & pocket square */}
      <polyline points="122,60 114,96 152,126 190,96 182,60" stroke="#1e2f47" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
      <polygon points="178,98 194,98 188,88" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="176" y1="98" x2="196" y2="98" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      {/* Golden seal of respectability */}
      <circle cx="222" cy="48" r="18" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 215 48 L 220 53 L 230 43" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'shocking': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* High-voltage starburst shock frame */}
      <polygon
        points="152,12 174,42 214,22 206,58 254,54 226,86 266,112 222,124 242,162 194,148 180,180 152,152 124,180 110,148 62,162 82,124 38,112 78,86 50,54 98,58 90,22 130,42"
        fill="#fde047"
        stroke="#ea580c"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Shocked wide-eyed gasped face */}
      <g className="vv-box vv-anim-shiver">
        <circle cx="152" cy="100" r="34" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.6" />
        <circle cx="139" cy="92" r="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="139" cy="92" r="3" fill="#1e2f47" />
        <circle cx="165" cy="92" r="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="165" cy="92" r="3" fill="#1e2f47" />
        <ellipse cx="152" cy="116" rx="8" ry="11" fill="#1e2f47" />
      </g>
      {/* Twin lightning bolts */}
      <polygon points="78,44 64,70 76,70 66,94 90,64 78,64" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="226,44 212,70 224,70 214,94 238,64 226,64" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'strange': () => (
    <VocabSvgCanvas bg="#eef2ff">
      {/* Green lawn at bottom */}
      <rect x="0" y="152" width="304" height="40" fill="#86efac" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#15803d" strokeWidth="2.4" />
      {/* Normal tree on left for reality anchor */}
      <rect x="48" y="114" width="12" height="38" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="54" cy="98" r="22" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Surreal upside-down house balanced on its roof peak! */}
      <g className="vv-box vv-anim-float">
        {/* House walls overhead */}
        <rect x="118" y="48" width="92" height="58" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Inverted door at top edge! */}
        <rect x="154" y="48" width="20" height="32" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="169" cy="64" r="2" fill="#fbbf24" />
        <rect x="128" y="62" width="16" height="16" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
        <rect x="184" y="62" width="16" height="16" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
        {/* Pitched red roof pointing DOWN onto grass */}
        <polygon points="108,106 220,106 164,152" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
        <rect x="192" y="120" width="12" height="22" fill="#78350f" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <text x="252" y="68" textAnchor="middle" fill="#7c3aed" fontSize="26" fontWeight="900">?</text>
      <text x="268" y="96" textAnchor="middle" fill="#285bcc" fontSize="20" fontWeight="900">?</text>
    </VocabSvgCanvas>
  ),

  'comfortable': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />
      {/* Warm floor lamp glow on left */}
      <line x1="58" y1="62" x2="58" y2="164" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="58" cy="164" rx="16" ry="5" fill="#78350f" />
      <polygon points="42,62 74,62 68,38 48,38" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Plush overstuffed velvet armchair + cozy cushion + footstool */}
      <rect x="108" y="48" width="88" height="74" rx="22" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Tufted button accents */}
      <circle cx="136" cy="76" r="3" fill="#1d4ed8" />
      <circle cx="168" cy="76" r="3" fill="#1d4ed8" />
      {/* Rolled armrests & deep seat cushion */}
      <rect x="90" y="88" width="28" height="54" rx="14" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="186" y="88" width="28" height="54" rx="14" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="112" y="108" width="80" height="34" rx="12" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Soft throw pillow */}
      <g transform="rotate(-12 138 98)">
        <rect x="122" y="84" width="32" height="28" rx="8" fill="#fde047" stroke="#1e2f47" strokeWidth="2" />
      </g>
      {/* Chair wooden legs */}
      <line x1="108" y1="142" x2="104" y2="164" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="196" y1="142" x2="200" y2="164" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
      {/* Padded ottoman footstool */}
      <rect x="224" y="128" width="46" height="22" rx="10" fill="#60a5fa" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="232" y1="150" x2="230" y2="164" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="262" y1="150" x2="264" y2="164" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <StarFourPoint cx={216} cy={52} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'expensive': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={142} cy={170} rx={78} ry={8} />
      {/* Luxury gold wristwatch on velvet display stand */}
      <rect x="64" y="54" width="26" height="96" rx="8" fill="#d97706" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="77" cy="102" r="24" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.8" />
      <circle cx="77" cy="102" r="18" fill="#1e293b" />
      <line x1="77" y1="102" x2="77" y2="90" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="77" y1="102" x2="88" y2="102" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      {/* Prominent price tag with $$$ */}
      <path d="M 101 98 Q 124 88 138 78" stroke="#92400e" strokeWidth="2.4" fill="none" />
      <g transform="rotate(-10 184 86)">
        <polygon points="132,62 224,62 242,86 224,110 132,110" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
        <circle cx="146" cy="86" r="5" fill="#fffbeb" stroke="#1e2f47" strokeWidth="2" />
        <text x="190" y="95" textAnchor="middle" fill="#fde047" fontSize="25" fontWeight="900">$$$</text>
      </g>
      {/* Rising cost bar on right */}
      <rect x="256" y="42" width="22" height="118" rx="5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" className="vv-box vv-anim-grow" />
      <StarFourPoint cx={108} cy={46} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'favorite': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Two plain unchosen mugs on left and right */}
      {[56, 240].map((cx) => (
        <g key={cx}>
          <path d={`M ${cx + 18} 118 C ${cx + 28} 118 ${cx + 28} 136 ${cx + 18} 136`} stroke="#64748b" strokeWidth="2.6" fill="none" />
          <rect x={cx - 18} y="110" width="36" height="42" rx="6" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
        </g>
      ))}
      {/* Center #1 chosen favorite card/mug elevated in golden aura with pulsing heart */}
      <rect x="110" y="34" width="84" height="126" rx="16" fill="#ffffff" stroke="#f59e0b" strokeWidth="3" />
      <g className="vv-box vv-anim-heartbeat">
        <HeartIcon cx={152} cy={62} s={16} fill="#f43f5e" stroke="#be123c" strokeWidth={2.2} />
      </g>
      <path d="M 172 106 C 184 106 184 126 172 126" stroke="#1e2f47" strokeWidth="3" fill="none" />
      <rect x="130" y="98" width="42" height="46" rx="8" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" />
      <FiveStar cx={151} cy={121} r={10} fill="#fde047" stroke="#1e2f47" strokeWidth={1.6} />
      <StarFourPoint cx={100} cy={44} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={204} cy={44} r={8} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'useful': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={84} ry={8} />
      {/* Unfolded Swiss-army multi-tool with blade, scissors, screwdriver & magnifier */}
      {/* Blade upper-left */}
      <path d="M 114 114 L 58 58 C 72 48 92 60 124 102 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Screwdriver upper-center */}
      <line x1="152" y1="108" x2="152" y2="38" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
      <rect x="145" y="30" width="14" height="10" rx="2" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      {/* Magnifier upper-right */}
      <line x1="186" y1="114" x2="218" y2="74" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="228" cy="60" r="16" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Bottle opener lower-left */}
      <path d="M 114 128 L 72 152 C 66 144 76 134 86 138 L 108 122 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Red multi-tool body */}
      <rect x="96" y="102" width="112" height="36" rx="18" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.8" />
      <circle cx="114" cy="120" r="4" fill="#e2e8f0" />
      <circle cx="190" cy="120" r="4" fill="#e2e8f0" />
      {/* White cross emblem */}
      <rect x="148" y="111" width="8" height="18" rx="1.5" fill="#ffffff" />
      <rect x="143" y="116" width="18" height="8" rx="1.5" fill="#ffffff" />
      {/* Green checkmark badge */}
      <circle cx="68" cy="108" r="16" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 61 108 L 66 113 L 76 103" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'useless': () => (
    <VocabSvgCanvas bg="#fef2f2">
      {/* Umbrella full of giant holes with rain pouring straight through! */}
      <path d="M 76 86 A 76 58 0 0 1 228 86 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Giant holes punched right through canopy */}
      <circle cx="118" cy="66" r="14" fill="#fef2f2" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="156" cy="54" r="16" fill="#fef2f2" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="192" cy="68" r="13" fill="#fef2f2" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Handle */}
      <path d="M 152 86 L 152 156 A 10 10 0 0 1 132 156" stroke="#1e2f47" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Rain streaming right through the holes */}
      <line x1="118" y1="22" x2="114" y2="136" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="10 8" className="vv-anim-rain" />
      <line x1="158" y1="18" x2="154" y2="136" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="10 8" className="vv-anim-rain-2" />
      <line x1="192" y1="24" x2="188" y2="136" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="10 8" className="vv-anim-rain-3" />
      {/* Red X badge */}
      <circle cx="242" cy="134" r="18" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 235 127 L 249 141 M 249 127 L 235 141" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'worth it': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={172} rx={78} ry={8} />
      {/* Brass balance scale showing coins outweighed/matched by gleaming diamond value */}
      <rect x="114" y="156" width="76" height="12" rx="4" fill="#d97706" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="146" y="48" width="12" height="108" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Slightly tilted balance beam favoring the treasure side */}
      <g transform="rotate(6 152 56)">
        <line x1="68" y1="56" x2="236" y2="56" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
        {/* Left pan: stacked gold coins ($) */}
        <line x1="74" y1="56" x2="58" y2="106" stroke="#64748b" strokeWidth="1.8" />
        <line x1="74" y1="56" x2="90" y2="106" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 48 106 Q 74 120 100 106 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <ellipse cx="74" cy="100" rx="14" ry="5" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
        <ellipse cx="74" cy="93" rx="14" ry="5" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
        {/* Right pan: radiant treasure gem */}
        <line x1="230" y1="56" x2="214" y2="106" stroke="#64748b" strokeWidth="1.8" />
        <line x1="230" y1="56" x2="246" y2="106" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 204 106 Q 230 120 256 106 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="216,84 244,84 252,94 230,108 208,94" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      {/* Green checkmark seal at fulcrum */}
      <circle cx="152" cy="52" r="15" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 146 52 L 151 57 L 159 47" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <StarFourPoint cx={256} cy={72} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Giving an opinion (2 terms)
     ======================================================================== */

  'opinions': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={116} ry={7} />
      {/* Three diverse people expressing three different opinions in speech bubbles */}
      {[
        [66, '#3b82f6', '#dbeafe'],
        [152, '#8b5cf6', '#ede9fe'],
        [238, '#f97316', '#ffedd5'],
      ].map(([cx, coat, bubble], idx) => (
        <g key={cx}>
          <circle cx={cx} cy="122" r="16" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
          <path d={`M ${cx - 24} 170 C ${cx - 24} 142 ${cx + 24} 142 ${cx + 24} 170 Z`} fill={coat} stroke="#1e2f47" strokeWidth="2.2" />
          {/* Distinct speech bubble overhead */}
          <g className={idx === 1 ? 'vv-box vv-anim-float-delay' : 'vv-box vv-anim-float'}>
            <rect x={cx - 32} y={idx === 1 ? 24 : 36} width="64" height="46" rx="12" fill={bubble} stroke="#1e2f47" strokeWidth="2.2" />
            <polygon
              points={`${cx - 6},${idx === 1 ? 70 : 82} ${cx + 6},${idx === 1 ? 70 : 82} ${cx},${idx === 1 ? 82 : 94}`}
              fill={bubble}
              stroke="#1e2f47"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {idx === 0 && <FiveStar cx={cx} cy={59} r={12} fill="#fbbf24" stroke="#1e2f47" strokeWidth={1.8} />}
            {idx === 1 && <HeartIcon cx={cx} cy={49} s={11} fill="#f43f5e" stroke="#be123c" strokeWidth={1.8} />}
            {idx === 2 && (
              <g>
                <circle cx={cx} cy="59" r="12" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
                <line x1={cx - 5} y1="59" x2={cx + 5} y2="59" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              </g>
            )}
          </g>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'in my opinion': () => (
    <VocabSvgCanvas bg="#eef2ff">
      <GroundShadow cx={112} cy={174} rx={58} ry={7} />
      {/* Single speaker pointing inward to self ("MY") while raising personal thought/speech bubble */}
      <circle cx="104" cy="96" r="24" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 80 88 C 80 66 128 66 128 88 C 116 80 92 80 80 88 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="100" cy="96" r="2.5" fill="#1e2f47" />
      <circle cx="114" cy="96" r="2.5" fill="#1e2f47" />
      <path d="M 102 106 Q 108 111 114 106" stroke="#1e2f47" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M 68 172 C 70 128 138 128 140 172 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Hand pointing directly at own chest ("my") with subtle highlight ring */}
      <circle cx="104" cy="144" r="16" fill="#fef08a" opacity="0.55" className="vv-box vv-anim-pulse-ring" />
      <path d="M 76 154 Q 84 146 98 144" fill="none" stroke="#1e2f47" strokeWidth="13" strokeLinecap="round" />
      <path d="M 76 154 Q 84 146 98 144" fill="none" stroke="#3b82f6" strokeWidth="8.5" strokeLinecap="round" />
      <circle cx="102" cy="144" r="7" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Prominent personal speech bubble containing lightbulb + star judgment */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 158 30 L 258 30 A 16 16 0 0 1 274 46 L 274 102 A 16 16 0 0 1 258 118 L 182 118 L 150 128 L 162 108 L 158 108 A 16 16 0 0 1 142 92 L 142 46 A 16 16 0 0 1 158 30 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Glowing lightbulb + rating star inside bubble */}
        <circle cx="192" cy="68" r="18" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="185" y="84" width="14" height="9" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
        <FiveStar cx={238} cy={72} r={14} fill="#3b82f6" stroke="#1e2f47" strokeWidth={2} />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
