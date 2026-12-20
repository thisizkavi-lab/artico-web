import React from 'react'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

function CheckBadge({ cx, cy, r = 11 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
      <path
        d={`M ${cx - r * 0.42} ${cy + r * 0.04} L ${cx - r * 0.1} ${cy + r * 0.36} L ${cx + r * 0.46} ${cy - r * 0.32}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function CrossBadge({ cx, cy, r = 11 }) {
  const d = r * 0.36
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <path
        d={`M ${cx - d} ${cy - d} L ${cx + d} ${cy + d} M ${cx + d} ${cy - d} L ${cx - d} ${cy + d}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Nutrients and nutrition (16 terms)
     ======================================================================== */

  'calcium': (uid) => (
    <VocabSvgCanvas bg="#eef6ff">
      <defs>
        <linearGradient id={`${uid}-milk`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2eeff" />
        </linearGradient>
      </defs>
      <GroundShadow cx={92} cy={162} rx={34} ry={7} />
      <GroundShadow cx={198} cy={162} rx={52} ry={8} />

      {/* Tall glass of milk on the left */}
      <path
        d="M 64 46 L 120 46 L 113 156 Q 92 161 71 156 Z"
        fill="#dbeafe"
        opacity="0.55"
        {...ST}
      />
      <path
        d="M 67 66 Q 92 71 117 66 L 111 153 Q 92 157 73 153 Z"
        fill={`url(#${uid}-milk)`}
        stroke="#93c5fd"
        strokeWidth="1.6"
      />
      <ellipse cx="92" cy="66" rx="25" ry="5" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" />
      <line x1="73" y1="56" x2="77" y2="142" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />

      {/* Strong anatomical femur bone + protective strength shield on the right */}
      <circle cx="198" cy="96" r="52" fill="#dbeafe" opacity="0.65" />
      <g transform="rotate(-28 198 96)">
        <path
          d="M 152 88 C 142 76 130 82 134 94 C 130 106 142 112 152 104 L 244 104 C 254 112 266 106 262 94 C 266 82 254 76 244 88 Z"
          fill="#ffffff"
          {...ST}
        />
        <line x1="162" y1="93" x2="230" y2="93" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Mineral shield badge */}
      <path
        d="M 226 112 L 252 120 L 252 138 C 252 151 239 160 226 164 C 213 160 200 151 200 138 L 200 120 Z"
        fill="#285bcc"
        {...ST}
      />
      <path d="M 218 138 L 224 144 L 236 131" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <StarFourPoint cx={162} cy={48} r={8} fill="#38bdf8" className="vv-anim-twinkle" />
      <StarFourPoint cx={244} cy={56} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'calories': (uid) => (
    <VocabSvgCanvas bg="#fff8ed">
      <defs>
        <linearGradient id={`${uid}-flame`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />

      {/* Nutrition energy meter card */}
      <rect x="44" y="24" width="216" height="140" rx="18" fill="#ffffff" {...ST} />
      <rect x="60" y="40" width="96" height="108" rx="14" fill="#fff7ed" stroke="#fdba74" strokeWidth="2" />

      {/* Animated burning energy flame inside meter */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 108 134 C 84 134 74 114 82 94 C 86 84 96 78 96 66 C 108 74 116 86 114 98 C 120 94 124 86 122 78 C 134 90 138 112 126 126 C 121 131 115 134 108 134 Z"
          fill={`url(#${uid}-flame)`}
          {...ST}
        />
        <path
          d="M 108 130 C 97 130 92 120 97 110 C 100 104 106 100 107 92 C 114 99 119 110 115 122 C 113 127 111 130 108 130 Z"
          fill="#fef08a"
        />
      </g>

      {/* Numeric energy readout + segmented burn bars */}
      <rect x="170" y="42" width="74" height="34" rx="8" fill="#1e2f47" />
      <text x="207" y="65" textAnchor="middle" fill="#fbbf24" fontSize="19" fontWeight="800">250</text>

      {[
        [88, 68, '#22c55e'],
        [106, 56, '#f59e0b'],
        [124, 72, '#ef4444'],
      ].map(([y, w, col], idx) => (
        <g key={idx}>
          <rect x="170" y={y} width="74" height="11" rx="5.5" fill="#f1f5f9" />
          <rect x="170" y={y} width={w} height="11" rx="5.5" fill={col} />
        </g>
      ))}

      {/* Small red apple reference on top-left corner */}
      <circle cx="52" cy="36" r="15" fill="#ef4444" {...ST} />
      <path d="M 52 21 Q 57 13 64 17 Q 59 24 52 21 Z" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'carbohydrates / carbs (informal)': () => (
    <VocabSvgCanvas bg="#fef9ee">
      <GroundShadow cx={152} cy={164} rx={114} ry={9} />

      {/* Wooden serving board */}
      <rect x="34" y="138" width="236" height="18" rx="9" fill="#d99b66" {...ST} />

      {/* Artisan sliced bread loaf (left-back) */}
      <path
        d="M 52 94 C 46 68 68 52 100 52 C 132 52 150 68 144 94 L 142 138 L 54 138 Z"
        fill="#d97706"
        {...ST}
      />
      <path
        d="M 74 98 C 70 76 86 62 110 62 C 134 62 148 76 144 98 L 142 138 L 76 138 Z"
        fill="#fef3c7"
        {...ST}
      />
      {/* Bread score marks */}
      <path d="M 76 62 Q 86 56 96 60" stroke="#92400e" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="96" cy="96" r="2.2" fill="#eab308" />
      <circle cx="118" cy="108" r="2.5" fill="#eab308" />
      <circle cx="104" cy="120" r="2" fill="#eab308" />

      {/* Fluffy white rice in ceramic bowl (right) */}
      <path
        d="M 164 98 C 164 74 248 74 248 98 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 182 86 Q 190 80 198 86" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      <path d="M 208 82 Q 216 77 224 83" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M 158 98 L 254 98 C 250 128 232 138 206 138 C 180 138 162 128 158 98 Z"
        fill="#3b82f6"
        {...ST}
      />
      <line x1="166" y1="108" x2="246" y2="108" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />

      {/* Farfalle bow-tie pasta in front center */}
      <g transform="translate(142, 126) rotate(-8)">
        <path
          d="M -22 -12 L -4 -4 L -4 4 L -22 12 Q -18 0 -22 -12 Z M 22 -12 L 4 -4 L 4 4 L 22 12 Q 18 0 22 -12 Z"
          fill="#fcd34d"
          {...ST_THIN}
        />
        <rect x="-5" y="-6" width="10" height="12" rx="3" fill="#f59e0b" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'cholesterol': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={166} rx={108} ry={8} />

      {/* Cutaway arterial blood vessel */}
      <rect x="30" y="54" width="244" height="84" rx="22" fill="#be123c" {...ST} />
      <rect x="36" y="64" width="232" height="64" rx="14" fill="#881337" />

      {/* Yellow waxy cholesterol plaque deposits narrowing the inner vessel wall */}
      <path
        d="M 78 64 Q 112 64 128 82 Q 152 94 182 78 Q 204 64 228 64 Z"
        fill="#facc15"
        stroke="#a16207"
        strokeWidth="2"
      />
      <path
        d="M 84 128 Q 118 128 136 108 Q 160 98 190 114 Q 210 128 232 128 Z"
        fill="#fde047"
        stroke="#a16207"
        strokeWidth="2"
      />
      {/* Highlight sheen on waxy plaque */}
      <path d="M 122 72 Q 148 82 174 72" stroke="#fef9c3" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 134 119 Q 158 109 184 119" stroke="#fef9c3" strokeWidth="2.4" strokeLinecap="round" />

      {/* Flowing red blood cells squeezing through narrowed lumen */}
      <g className="vv-box vv-anim-slide-right">
        <ellipse cx="66" cy="96" rx="13" ry="9" fill="#fb7185" stroke="#4c0519" strokeWidth="2" />
        <ellipse cx="66" cy="96" rx="6" ry="3.5" fill="#e11d48" />
        <ellipse cx="154" cy="96" rx="11" ry="6.5" fill="#fb7185" stroke="#4c0519" strokeWidth="2" />
        <ellipse cx="234" cy="96" rx="13" ry="9" fill="#fb7185" stroke="#4c0519" strokeWidth="2" />
        <ellipse cx="234" cy="96" rx="6" ry="3.5" fill="#e11d48" />
      </g>

      {/* Focal indicator pointing directly at the yellow cholesterol buildup */}
      <DirectionArrow x1={152} y1={22} x2={152} y2={58} color="#d97706" width={3.4} head={8} />
      <circle cx="152" cy="20" r="6" fill="#facc15" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'energy': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={166} rx={84} ry={8} />

      {/* Expanding vitality pulse ring */}
      <circle
        cx="152"
        cy="94"
        r="52"
        fill="none"
        stroke="#4ade80"
        strokeWidth="3"
        className="vv-box vv-anim-pulse-ring"
      />

      {/* Full green vitality battery on left */}
      <rect x="56" y="46" width="68" height="104" rx="12" fill="#ffffff" {...ST} />
      <rect x="76" y="36" width="28" height="10" rx="4" fill="#94a3b8" {...ST} />
      {[122, 98, 74, 52].map((y, idx) => (
        <rect key={idx} x="64" y={y} width="52" height="19" rx="5" fill={idx === 3 ? '#4ade80' : '#16a34a'} />
      ))}

      {/* Dynamic lightning bolt + bounding energetic figure on right */}
      <g className="vv-box vv-anim-bounce">
        {/* Radiant golden lightning bolt */}
        <polygon
          points="178,30 146,94 174,94 160,152 214,80 184,80 202,30"
          fill="#fbbf24"
          {...ST}
        />
        {/* Energetic leaping runner silhouette */}
        <circle cx="238" cy="56" r="11" fill="#3b82f6" {...ST} />
        <path
          d="M 234 69 L 226 102 L 206 122 M 226 102 L 248 128 M 214 82 L 234 74 L 254 62"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'fat': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={116} cy={160} rx={68} ry={8} />
      <GroundShadow cx={224} cy={160} rx={36} ry={7} />

      {/* Porcelain butter dish + golden block of butter + sliced pat */}
      <ellipse cx="114" cy="144" rx="72" ry="14" fill="#ffffff" {...ST} />
      <path
        d="M 66 112 L 132 98 L 154 110 L 154 136 L 88 148 L 66 136 Z"
        fill="#fde047"
        {...ST}
      />
      <path d="M 66 112 L 88 124 L 154 110" fill="none" {...ST_THIN} />
      <line x1="88" y1="124" x2="88" y2="148" {...ST_THIN} />
      {/* Sliced square butter pat */}
      <rect x="142" y="122" width="22" height="22" rx="3" fill="#facc15" {...ST} />

      {/* Magnifying loupe showing spherical golden lipid/fat droplets */}
      <circle cx="222" cy="86" r="42" fill="#fef9c3" {...ST} />
      <line x1="252" y1="116" x2="274" y2="138" stroke="#1e2f47" strokeWidth="7" strokeLinecap="round" />
      <g className="vv-box vv-anim-float">
        <circle cx="210" cy="76" r="14" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
        <circle cx="205" cy="71" r="4" fill="#fef08a" />
        <circle cx="236" cy="92" r="10" fill="#f59e0b" stroke="#b45309" strokeWidth="1.8" />
        <circle cx="233" cy="89" r="3" fill="#fef08a" />
        <circle cx="212" cy="104" r="7.5" fill="#fcd34d" stroke="#b45309" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'fiber': (uid) => (
    <VocabSvgCanvas bg="#f3faf3">
      <defs>
        <clipPath id={`${uid}-lens`}>
          <circle cx="196" cy="96" r="46" />
        </clipPath>
      </defs>
      <GroundShadow cx={148} cy={164} rx={98} ry={8} />

      {/* Crisp green celery stalks + oat grain sprig on left */}
      <path
        d="M 56 146 C 54 102 66 64 82 40 L 98 46 C 84 72 76 108 78 148 Z"
        fill="#4ade80"
        {...ST}
      />
      <path
        d="M 80 150 C 82 108 94 72 112 48 L 128 56 C 112 80 102 114 102 152 Z"
        fill="#22c55e"
        {...ST}
      />
      {/* Visible lengthwise plant strands on celery */}
      <path d="M 68 140 Q 72 96 86 52" stroke="#15803d" strokeWidth="1.6" strokeDasharray="5 3" />
      <path d="M 92 144 Q 98 102 114 60" stroke="#14532d" strokeWidth="1.6" strokeDasharray="5 3" />

      {/* Leaf tops */}
      <path d="M 82 40 Q 72 24 88 24 Q 98 30 92 44 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 112 48 Q 114 28 130 34 Q 134 46 122 54 Z" fill="#16a34a" {...ST_THIN} />

      {/* Magnified circular zoom lens revealing woven plant fiber filaments */}
      <circle cx="196" cy="96" r="48" fill="#ffffff" {...ST} />
      <g clipPath={`url(#${uid}-lens)`}>
        <rect x="148" y="48" width="96" height="96" fill="#ecfdf5" />
        {[-24, -12, 0, 12, 24].map((dy, i) => (
          <path
            key={i}
            d={`M 146 ${96 + dy} Q 172 ${84 + dy} 196 ${96 + dy} T 246 ${96 + dy}`}
            fill="none"
            stroke={i % 2 === 0 ? '#16a34a' : '#84cc16'}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        ))}
        {[-18, 0, 18].map((dx, i) => (
          <path
            key={`v-${i}`}
            d={`M ${196 + dx} 46 Q ${188 + dx} 72 ${196 + dx} 96 T ${196 + dx} 146`}
            fill="none"
            stroke="#d97706"
            strokeWidth="2.4"
            strokeDasharray="6 5"
            opacity="0.75"
          />
        ))}
      </g>
      <circle cx="196" cy="96" r="46" fill="none" stroke="#16a34a" strokeWidth="3.2" />
      <line x1="120" y1="96" x2="148" y2="96" stroke="#1e2f47" strokeWidth="2.4" strokeDasharray="4 4" />
    </VocabSvgCanvas>
  ),

  'iron': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={102} cy={162} rx={58} ry={8} />
      <GroundShadow cx={216} cy={162} rx={48} ry={8} />

      {/* Rich spinach leaves + kidney beans on left */}
      <path
        d="M 54 134 C 38 104 54 64 88 58 C 114 54 128 84 112 116 C 102 134 74 142 54 134 Z"
        fill="#15803d"
        {...ST}
      />
      <path d="M 52 144 Q 76 112 94 72" fill="none" stroke="#86efac" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M 92 144 C 84 118 102 86 130 86 C 152 86 158 114 140 136 C 126 150 104 152 92 144 Z"
        fill="#22c55e"
        {...ST}
      />
      <path d="M 94 148 Q 114 124 128 98" fill="none" stroke="#dcfce7" strokeWidth="2.2" strokeLinecap="round" />

      {/* Oxygen-rich red blood cells + solid dark metallic ingot/dumbbell symbol on right */}
      <circle cx="212" cy="84" r="44" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.4" />
      <g className="vv-box vv-anim-float">
        <ellipse cx="196" cy="74" rx="15" ry="10" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
        <ellipse cx="196" cy="74" rx="7" ry="4" fill="#b91c1c" />
        <ellipse cx="228" cy="92" rx="14" ry="9.5" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
        <ellipse cx="228" cy="92" rx="6.5" ry="3.8" fill="#b91c1c" />
      </g>

      {/* Heavy dark-steel dumbbell badge representing mineral strength */}
      <g transform="translate(212, 144)">
        <rect x="-22" y="-5" width="44" height="10" rx="3" fill="#64748b" {...ST} />
        <rect x="-34" y="-14" width="14" height="28" rx="4" fill="#334155" {...ST} />
        <rect x="20" y="-14" width="14" height="28" rx="4" fill="#334155" {...ST} />
      </g>
      <StarFourPoint cx={250} cy={46} r={7} fill="#94a3b8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'minerals': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={164} rx={96} ry={8} />

      {/* Soft nutrition aura circle */}
      <circle cx="152" cy="98" r="60" fill="#ccfbf1" opacity="0.55" />

      {/* Multi-faceted crystalline dietary mineral cluster */}
      {/* Center tall emerald-teal crystal */}
      <polygon
        points="152,30 174,58 168,144 136,144 130,58"
        fill="#14b8a6"
        {...ST}
      />
      <polygon points="152,30 174,58 152,68 130,58" fill="#5eead4" {...ST_THIN} />
      <line x1="152" y1="68" x2="152" y2="144" {...ST_THIN} />

      {/* Left sky-blue crystal */}
      <polygon
        points="98,58 122,74 128,144 96,144 84,84"
        fill="#38bdf8"
        {...ST}
      />
      <polygon points="98,58 122,74 104,88 84,84" fill="#bae6fd" {...ST_THIN} />

      {/* Right amethyst-amber mineral crystals */}
      <polygon
        points="206,54 224,80 210,144 176,144 184,72"
        fill="#8b5cf6"
        {...ST}
      />
      <polygon points="206,54 224,80 202,88 184,72" fill="#ddd6fe" {...ST_THIN} />

      {/* Front golden-amber crystal */}
      <polygon
        points="152,92 172,112 166,152 138,152 132,112"
        fill="#fbbf24"
        {...ST}
      />

      {/* Pure mineral water drop + sparkles */}
      <path
        d="M 62 114 C 62 114 48 132 48 141 A 14 14 0 0 0 76 141 C 76 132 62 114 62 114 Z"
        fill="#60a5fa"
        {...ST}
      />
      <StarFourPoint cx={118} cy={40} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={236} cy={52} r={7} fill="#2dd4bf" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'nutrition': () => (
    <VocabSvgCanvas bg="#f2fbf6">
      <GroundShadow cx={152} cy={168} rx={94} ry={8} />

      {/* Nutrition assessment clipboard */}
      <rect x="46" y="28" width="122" height="136" rx="14" fill="#ffffff" {...ST} />
      <rect x="82" y="20" width="50" height="16" rx="6" fill="#64748b" {...ST} />

      {/* Nutrient pie wheel inside clipboard */}
      <circle cx="107" cy="78" r="28" fill="#22c55e" {...ST} />
      <path d="M 107 78 L 107 50 A 28 28 0 0 1 135 78 Z" fill="#3b82f6" {...ST_THIN} />
      <path d="M 107 78 L 135 78 A 28 28 0 0 1 107 106 Z" fill="#fbbf24" {...ST_THIN} />
      <line x1="68" y1="122" x2="146" y2="122" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="68" y1="136" x2="130" y2="136" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Nourishing apple + glowing vitality heart on right */}
      <DirectionArrow x1={174} y1={96} x2={198} y2={96} color="#16a34a" width={3.2} head={7} />
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 234 62 C 216 56 202 72 204 94 C 206 118 220 136 234 134 C 248 136 262 118 264 94 C 266 72 252 56 234 62 Z"
          fill="#ef4444"
          {...ST}
        />
        <path d="M 234 62 L 234 48" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
        <path d="M 234 54 Q 246 42 256 50 Q 248 62 234 54 Z" fill="#22c55e" {...ST_THIN} />
        {/* Medical/vitality cross inside apple */}
        <path d="M 234 86 L 234 108 M 223 97 L 245 97" stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'protein': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={136} cy={162} rx={94} ry={9} />

      {/* Round white platter of protein-rich foods */}
      <ellipse cx="130" cy="134" rx="88" ry="26" fill="#ffffff" {...ST} />
      <ellipse cx="130" cy="134" rx="72" ry="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Coral-pink salmon fillet with white fat striations */}
      <path
        d="M 64 126 L 122 104 L 140 118 L 82 142 Z"
        fill="#fb7185"
        {...ST}
      />
      <line x1="82" y1="120" x2="94" y2="134" stroke="#ffe4e6" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="98" y1="114" x2="110" y2="128" stroke="#ffe4e6" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="114" y1="108" x2="126" y2="122" stroke="#ffe4e6" strokeWidth="2.2" strokeLinecap="round" />

      {/* Roasted chicken drumstick */}
      <path
        d="M 124 136 C 122 114 152 104 170 116 C 180 124 176 140 158 144 C 142 146 126 144 124 136 Z"
        fill="#d97706"
        {...ST}
      />
      <path d="M 172 128 L 194 134" stroke="#fef3c7" strokeWidth="6" strokeLinecap="round" />
      <circle cx="196" cy="131" r="4.5" fill="#ffffff" {...ST_THIN} />
      <circle cx="195" cy="138" r="4.5" fill="#ffffff" {...ST_THIN} />

      {/* Sunny-side-up egg */}
      <ellipse cx="114" cy="142" rx="22" ry="12" fill="#ffffff" {...ST_THIN} />
      <circle cx="114" cy="140" r="8" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />

      {/* Flexed bicep strength medallion (top-right) */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="236" cy="68" r="36" fill="#dbeafe" {...ST} />
        <path
          d="M 218 84 C 214 68 220 50 230 46 C 236 44 240 50 236 56 L 228 66 C 236 62 248 64 252 74 C 256 84 244 92 226 90 Z"
          fill="#fbd3b4"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  'salt': () => (
    <VocabSvgCanvas bg="#eef2f9">
      <GroundShadow cx={186} cy={158} rx={58} ry={8} />

      {/* Dark slate board on bottom right to make white salt crystals pop */}
      <ellipse cx="188" cy="152" rx="56" ry="12" fill="#334155" {...ST} />
      {/* Mound of white salt on slate */}
      <path d="M 156 151 Q 188 132 220 151 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />

      {/* Tilted glass salt shaker on top-left */}
      <g transform="translate(106, 72) rotate(128)">
        <path
          d="M -22 -32 L 22 -32 L 16 26 L -16 26 Z"
          fill="#e2e8f0"
          {...ST}
        />
        <path
          d="M -18 -26 L 18 -26 L 13 14 L -13 14 Z"
          fill="#ffffff"
        />
        {/* Perforated silver dome cap */}
        <path
          d="M -17 26 L 17 26 C 17 40 -17 40 -17 26 Z"
          fill="#94a3b8"
          {...ST}
        />
      </g>

      {/* Falling cubic white salt crystals */}
      <g className="vv-anim-snow">
        <rect x="148" y="102" width="5" height="5" rx="1" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
        <rect x="164" y="114" width="5" height="5" rx="1" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
        <rect x="156" y="126" width="4.5" height="4.5" rx="1" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
      </g>
      <g className="vv-anim-snow-2">
        <rect x="172" y="106" width="5" height="5" rx="1" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
        <rect x="180" y="122" width="4.5" height="4.5" rx="1" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'saturated fat': () => (
    <VocabSvgCanvas bg="#fff5f2">
      <GroundShadow cx={108} cy={160} rx={68} ry={8} />

      {/* Marbled fatty steak & solid butter block on left */}
      <path
        d="M 46 116 C 42 88 74 72 116 78 C 150 82 164 104 152 128 C 140 148 96 152 64 142 C 50 136 48 128 46 116 Z"
        fill="#ef4444"
        {...ST}
      />
      {/* White solid fat cap & marbling veins */}
      <path
        d="M 48 106 C 52 84 82 74 120 79 C 138 82 150 90 154 100 C 138 92 108 88 78 94 C 62 98 54 102 48 106 Z"
        fill="#fef2f2"
        {...ST_THIN}
      />
      <path d="M 70 114 Q 92 108 108 122 M 98 104 Q 118 112 134 108" stroke="#fee2e2" strokeWidth="3.2" strokeLinecap="round" />

      {/* Solid yellow butter cube alongside */}
      <rect x="120" y="122" width="44" height="28" rx="4" fill="#fde047" {...ST} />

      {/* Right science panel: tightly-packed straight horizontal molecular chains (solid at room temp) + amber caution */}
      <rect x="184" y="34" width="94" height="122" rx="14" fill="#ffffff" {...ST} />
      {[56, 74, 92, 110].map((y) => (
        <g key={y}>
          <line x1="198" y1={y} x2="264" y2={y} stroke="#d97706" strokeWidth="3.4" strokeLinecap="round" />
          {[202, 218, 234, 250, 262].map((cx) => (
            <circle key={cx} cx={cx} cy={y} r="3.4" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.3" />
          ))}
        </g>
      ))}
      {/* Caution triangle badge */}
      <polygon points="231,122 245,146 217,146" fill="#f59e0b" {...ST_THIN} />
      <line x1="231" y1="130" x2="231" y2="138" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="231" cy="142.5" r="1.4" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'sugar': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={120} cy={158} rx={64} ry={8} />
      <GroundShadow cx={222} cy={156} rx={44} ry={7} />

      {/* Stacked 3D white sugar cubes on left */}
      {[
        [68, 118],
        [106, 118],
        [87, 84],
      ].map(([x, y], idx) => (
        <g key={idx}>
          <rect x={x} y={y} width="34" height="32" rx="4" fill="#ffffff" {...ST} />
          <path d={`M ${x} ${y + 4} L ${x + 9} ${y - 6} L ${x + 41} ${y - 6} L ${x + 34} ${y + 4}`} fill="#f8fafc" {...ST_THIN} />
          <circle cx={x + 11} cy={y + 12} r="1.4" fill="#cbd5e1" />
          <circle cx={x + 23} cy={y + 20} r="1.4" fill="#cbd5e1" />
        </g>
      ))}

      {/* Silver spoon heaped with sparkling white sugar granules on right (dark outline FIRST) */}
      <path d="M 228 128 L 284 96" stroke="#1e2f47" strokeWidth="11.4" strokeLinecap="round" />
      <path d="M 228 128 L 284 96" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="204" cy="136" rx="34" ry="13" fill="#cbd5e1" {...ST} />
      <path d="M 174 134 Q 204 102 234 134 Z" fill="#ffffff" {...ST} />
      <StarFourPoint cx={196} cy={104} r={6.5} fill="#f472b6" className="vv-anim-twinkle" />
      <StarFourPoint cx={222} cy={110} r={5.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'unsaturated fat': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={106} cy={160} rx={68} ry={8} />

      {/* Halved green avocado + glass olive oil cruet dripping liquid golden oil */}
      <path
        d="M 62 66 C 48 88 42 122 58 142 C 72 156 100 154 110 136 C 120 116 106 82 90 66 C 80 56 70 56 62 66 Z"
        fill="#15803d"
        {...ST}
      />
      <path
        d="M 66 72 C 54 90 50 120 63 137 C 74 148 96 146 104 132 C 112 115 100 85 87 72 C 79 64 72 64 66 72 Z"
        fill="#bef264"
        {...ST_THIN}
      />
      <circle cx="81" cy="116" r="15" fill="#92400e" {...ST} />
      <circle cx="76" cy="111" r="4" fill="#b45309" />

      {/* Olive oil bottle + animated golden oil droplet */}
      <path
        d="M 134 52 L 146 52 L 148 76 L 164 96 L 164 146 L 116 146 L 116 96 L 132 76 Z"
        fill="#fde047"
        {...ST}
      />
      <path d="M 146 58 L 168 50" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M 168 60 C 168 60 162 70 162 74 A 6 6 0 0 0 174 74 C 174 70 168 60 168 60 Z"
        fill="#eab308"
        stroke="#1e2f47"
        strokeWidth="1.6"
        className="vv-anim-drip"
      />

      {/* Right science panel: bent/kinked fluid lipid chains + green healthy check */}
      <rect x="186" y="34" width="92" height="122" rx="14" fill="#ffffff" {...ST} />
      {[58, 86].map((y) => (
        <g key={y}>
          <path
            d={`M 198 ${y} L 228 ${y} L 252 ${y + 16} L 266 ${y + 16}`}
            fill="none"
            stroke="#16a34a"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="228" cy={y} r="4" fill="#4ade80" stroke="#1e2f47" strokeWidth="1.4" />
          <circle cx="252" cy={y + 16} r="4" fill="#4ade80" stroke="#1e2f47" strokeWidth="1.4" />
        </g>
      ))}
      <CheckBadge cx={232} cy={134} r={12} />
    </VocabSvgCanvas>
  ),

  'vitamins': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={106} cy={160} rx={58} ry={8} />
      <GroundShadow cx={212} cy={160} rx={48} ry={7} />

      {/* Bright citrus orange wheel on left */}
      <circle cx="102" cy="106" r="46" fill="#f97316" {...ST} />
      <circle cx="102" cy="106" r="39" fill="#fff7ed" />
      {Array.from({ length: 8 }, (_, i) => {
        const a1 = (i * Math.PI) / 4 + 0.08
        const a2 = ((i + 1) * Math.PI) / 4 - 0.08
        const r = 35
        const x1 = 102 + Math.cos(a1) * r
        const y1 = 106 + Math.sin(a1) * r
        const x2 = 102 + Math.cos(a2) * r
        const y2 = 106 + Math.sin(a2) * r
        return (
          <path
            key={i}
            d={`M 102 106 L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
            fill="#fb923c"
          />
        )
      })}
      <circle cx="102" cy="106" r="5" fill="#fff7ed" />

      {/* Floating glossy two-tone vitamin capsules & golden softgel on right */}
      <g className="vv-box vv-anim-float">
        {/* Capsule 1 (coral + white) */}
        <g transform="translate(202, 74) rotate(-28)">
          <rect x="-26" y="-12" width="52" height="24" rx="12" fill="#ffffff" {...ST} />
          <path d="M 0 -12 L -14 -12 A 12 12 0 0 0 -14 12 L 0 12 Z" fill="#ef4444" {...ST} />
          <line x1="-16" y1="-6" x2="14" y2="-6" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
        </g>

        {/* Capsule 2 (emerald + yellow) */}
        <g transform="translate(224, 122) rotate(18)">
          <rect x="-26" y="-12" width="52" height="24" rx="12" fill="#fde047" {...ST} />
          <path d="M 0 -12 L -14 -12 A 12 12 0 0 0 -14 12 L 0 12 Z" fill="#16a34a" {...ST} />
        </g>

        {/* Translucent amber softgel */}
        <ellipse cx="176" cy="134" rx="16" ry="10" transform="rotate(-15 176 134)" fill="#f59e0b" {...ST} />
      </g>

      <StarFourPoint cx={166} cy={46} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={254} cy={82} r={6.5} fill="#34d399" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Foods and food groups (10 terms)
     ======================================================================== */

  'convenience food': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={164} rx={98} ry={9} />

      {/* Divided black plastic ready-meal microwave tray */}
      <rect x="38" y="64" width="192" height="94" rx="16" fill="#334155" {...ST} />
      <rect x="46" y="72" width="84" height="78" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.6" />
      <rect x="138" y="72" width="84" height="36" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.6" />
      <rect x="138" y="114" width="84" height="36" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.6" />

      {/* Compartment 1: Golden nuggets / pasta */}
      <circle cx="72" cy="100" r="13" fill="#f59e0b" {...ST_THIN} />
      <circle cx="98" cy="96" r="13" fill="#fbbf24" {...ST_THIN} />
      <circle cx="86" cy="122" r="13" fill="#d97706" {...ST_THIN} />

      {/* Compartment 2: Green peas */}
      {[154, 170, 186, 202].map((cx, i) => (
        <circle key={i} cx={cx} cy={90 + (i % 2) * 4} r="5.5" fill="#22c55e" />
      ))}

      {/* Compartment 3: Mashed potato scoop */}
      <ellipse cx="180" cy="132" rx="28" ry="11" fill="#fef3c7" />

      {/* Peeling translucent plastic film lid corner */}
      <path
        d="M 42 68 L 176 68 Q 160 98 196 112 L 42 152 Z"
        fill="#dbeafe"
        opacity="0.32"
        stroke="#93c5fd"
        strokeWidth="1.8"
      />
      <path d="M 176 68 Q 160 98 196 112 Q 186 80 176 68 Z" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" />

      {/* Rising microwave steam */}
      <path d="M 88 56 Q 82 44 90 32" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 114 58 Q 108 46 116 34" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Quick 3-minute timer dial on top right */}
      <AnalogClockDial cx={254} cy={56} r={26} hourAngle={0} minuteAngle={60} sectorStart={0} sectorEnd={60} animateMinute />
    </VocabSvgCanvas>
  ),

  'dairy': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={162} rx={106} ry={9} />

      {/* Classic milk carton (left) */}
      <rect x="56" y="64" width="58" height="90" rx="4" fill="#ffffff" {...ST} />
      <polygon points="56,64 85,40 114,64" fill="#dbeafe" {...ST} />
      <rect x="70" y="32" width="30" height="10" rx="2" fill="#ffffff" {...ST} />
      <rect x="56" y="92" width="58" height="32" fill="#3b82f6" />
      <circle cx="85" cy="108" r="9" fill="#ffffff" />

      {/* Swiss cheese wedge with holes (center-front) */}
      <polygon points="118,122 192,102 192,154 118,154" fill="#facc15" {...ST} />
      <polygon points="118,122 156,92 192,102 118,122" fill="#fde047" {...ST} />
      <circle cx="144" cy="136" r="6.5" fill="#eab308" stroke="#ca8a04" strokeWidth="1.5" />
      <circle cx="172" cy="124" r="5" fill="#eab308" stroke="#ca8a04" strokeWidth="1.5" />
      <circle cx="168" cy="143" r="4" fill="#eab308" stroke="#ca8a04" strokeWidth="1.5" />

      {/* Creamy yogurt cup with spoon (right) */}
      <path d="M 200 96 L 254 96 L 246 150 L 208 150 Z" fill="#ffffff" {...ST} />
      <rect x="196" y="90" width="62" height="8" rx="4" fill="#60a5fa" {...ST} />
      <path d="M 208 90 Q 227 72 246 90 Z" fill="#f8fafc" {...ST_THIN} />
      <line x1="236" y1="82" x2="254" y2="58" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'fruit': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={164} rx={94} ry={9} />

      {/* Curved yellow bananas (back-left) */}
      <path
        d="M 64 114 C 58 76 92 48 134 54 C 112 66 94 88 94 118 Z"
        fill="#facc15"
        {...ST}
      />
      <path
        d="M 78 118 C 76 84 106 60 144 64 C 124 76 108 94 108 120 Z"
        fill="#fde047"
        {...ST}
      />

      {/* Red apple (center-left) */}
      <circle cx="122" cy="104" r="24" fill="#ef4444" {...ST} />
      <path d="M 122 80 L 122 70" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 122 75 Q 134 66 140 74 Q 132 82 122 75 Z" fill="#22c55e" {...ST_THIN} />

      {/* Orange + purple grape cluster (right) */}
      <circle cx="172" cy="104" r="22" fill="#f97316" {...ST} />
      {[
        [204, 96], [218, 96], [232, 98],
        [210, 108], [224, 108], [217, 118],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="9" fill="#8b5cf6" {...ST_THIN} />
      ))}

      {/* Ceramic fruit bowl in front */}
      <path
        d="M 64 114 L 240 114 C 232 152 198 160 152 160 C 106 160 72 152 64 114 Z"
        fill="#ffffff"
        {...ST}
      />
      <line x1="76" y1="126" x2="228" y2="126" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />

      {/* Watermelon wedge resting in front right */}
      <path d="M 178 158 L 248 158 A 36 36 0 0 1 178 158 Z" fill="#16a34a" />
      <path d="M 180 158 A 36 34 0 0 1 252 158 Z" fill="#16a34a" {...ST} />
      <path d="M 186 158 A 30 28 0 0 1 246 158 Z" fill="#fb7185" />
      <circle cx="206" cy="148" r="1.8" fill="#1e2f47" />
      <circle cx="216" cy="144" r="1.8" fill="#1e2f47" />
      <circle cx="226" cy="148" r="1.8" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'legumes': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={164} rx={102} ry={8} />

      {/* Botanical vine stem & green leaf */}
      <path d="M 52 62 Q 112 38 176 58" fill="none" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 88 48 Q 76 26 98 24 Q 112 32 98 48 Z" fill="#22c55e" {...ST_THIN} />

      {/* Open fresh green pea pod revealing row of round peas */}
      <path
        d="M 54 118 C 86 72 166 64 226 92 C 186 138 106 146 54 118 Z"
        fill="#16a34a"
        {...ST}
      />
      <path
        d="M 66 116 C 96 86 162 80 212 96 C 178 126 112 132 66 116 Z"
        fill="#bbf7d0"
        {...ST_THIN}
      />
      {[96, 120, 144, 168, 190].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy={106 - i * 1.5} r="10.5" fill="#22c55e" {...ST_THIN} />
          <circle cx={cx - 3} cy={102 - i * 1.5} r="2.5" fill="#86efac" />
        </g>
      ))}

      {/* Textured peanut pod (legume in shell) at bottom right */}
      <g transform="translate(212, 142) rotate(-14)">
        <path
          d="M -34 0 C -34 -14 -14 -16 -2 -8 C 10 -16 34 -14 34 0 C 34 14 10 16 -2 8 C -14 16 -34 14 -34 0 Z"
          fill="#eab308"
          {...ST}
        />
        <line x1="-22" y1="-4" x2="22" y2="-4" stroke="#a16207" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="-20" y1="4" x2="20" y2="4" stroke="#a16207" strokeWidth="1.4" strokeDasharray="3 3" />
      </g>
    </VocabSvgCanvas>
  ),

  'processed food': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={166} rx={114} ry={8} />

      {/* Factory conveyor belt */}
      <rect x="28" y="132" width="248" height="22" rx="11" fill="#475569" {...ST} />
      {[50, 100, 152, 204, 254].map((cx) => (
        <circle key={cx} cx={cx} cy="143" r="6" fill="#cbd5e1" {...ST_THIN} />
      ))}

      {/* Spinning industrial factory gear overhead */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '64px 52px' }}>
        <circle cx="64" cy="52" r="18" fill="#94a3b8" {...ST} />
        {[0, 45, 90, 135].map((deg) => (
          <rect
            key={deg}
            x="60"
            y="28"
            width="8"
            height="48"
            rx="2"
            fill="#94a3b8"
            stroke="#1e2f47"
            strokeWidth="1.8"
            transform={`rotate(${deg} 64 52)`}
          />
        ))}
        <circle cx="64" cy="52" r="8" fill="#f8fafc" {...ST_THIN} />
      </g>

      {/* Tin food can */}
      <rect x="64" y="84" width="44" height="48" rx="4" fill="#cbd5e1" {...ST} />
      <rect x="64" y="96" width="44" height="24" fill="#ef4444" />
      <ellipse cx="86" cy="84" rx="22" ry="5" fill="#e2e8f0" {...ST_THIN} />

      {/* Crinkle foil chips bag */}
      <path d="M 126 70 L 178 70 L 174 132 L 130 132 Z" fill="#f59e0b" {...ST} />
      <circle cx="152" cy="102" r="13" fill="#fef3c7" stroke="#b45309" strokeWidth="1.6" />

      {/* Fizzy soda can + hot dog sausage */}
      <rect x="196" y="78" width="36" height="54" rx="6" fill="#3b82f6" {...ST} />
      <path d="M 196 102 Q 214 92 232 102" stroke="#ffffff" strokeWidth="3" fill="none" />
      <path d="M 238 118 C 248 110 266 112 270 124 C 264 132 246 132 238 118 Z" fill="#b91c1c" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'pulses': () => (
    <VocabSvgCanvas bg="#fdf8f0">
      <GroundShadow cx={80} cy={156} rx={36} ry={7} />
      <GroundShadow cx={152} cy={156} rx={36} ry={7} />
      <GroundShadow cx={224} cy={156} rx={36} ry={7} />

      {/* Three rustic bowls filled with distinct dried edible seeds (kidney beans, chickpeas, lentils) */}
      {/* Bowl 1: Dried dark-red kidney beans */}
      <g>
        <ellipse cx="80" cy="108" rx="34" ry="18" fill="#fef2f2" {...ST} />
        {[
          [66, 104], [80, 100], [94, 105], [73, 112], [88, 112],
        ].map(([cx, cy], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="7.5" ry="4.8" transform={`rotate(${i * 25 - 20} ${cx} ${cy})`} fill="#991b1b" stroke="#450a0a" strokeWidth="1.4" />
        ))}
        <path d="M 46 108 L 114 108 C 110 142 96 150 80 150 C 64 150 50 142 46 108 Z" fill="#d99b66" {...ST} />
      </g>

      {/* Bowl 2: Dried golden-beige chickpeas */}
      <g>
        <ellipse cx="152" cy="108" rx="34" ry="18" fill="#fffbeb" {...ST} />
        {[
          [138, 104], [150, 99], [164, 103], [144, 111], [158, 111], [168, 109],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="6" fill="#f59e0b" stroke="#92400e" strokeWidth="1.4" />
        ))}
        <path d="M 118 108 L 186 108 C 182 142 168 150 152 150 C 136 150 122 142 118 108 Z" fill="#b47b4c" {...ST} />
      </g>

      {/* Bowl 3: Dried orange & green lentils */}
      <g>
        <ellipse cx="224" cy="108" rx="34" ry="18" fill="#fff7ed" {...ST} />
        {[
          [208, 104, '#ea580c'], [218, 100, '#65a30d'], [228, 102, '#f97316'],
          [238, 105, '#ea580c'], [214, 111, '#f97316'], [226, 111, '#65a30d'], [236, 111, '#f97316'],
        ].map(([cx, cy, col], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="5" ry="3.2" fill={col} stroke="#1e2f47" strokeWidth="1.1" />
        ))}
        <path d="M 190 108 L 258 108 C 254 142 240 150 224 150 C 208 150 194 142 190 108 Z" fill="#d99b66" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'superfoods': () => (
    <VocabSvgCanvas bg="#eef2ff">
      <GroundShadow cx={152} cy={166} rx={82} ry={8} />

      {/* Heroic golden-emerald shield crest behind nutrient-dense superfoods */}
      <path
        d="M 152 22 L 222 44 L 222 100 C 222 136 190 156 152 168 C 114 156 82 136 82 100 L 82 44 Z"
        fill="#fef3c7"
        stroke="#f59e0b"
        strokeWidth="3.2"
      />
      <path
        d="M 152 32 L 210 50 L 210 98 C 210 128 184 146 152 156 C 120 146 94 128 94 98 L 94 50 Z"
        fill="#ffffff"
      />

      {/* Curly dark-green kale leaf + indigo blueberries + avocado inside crest */}
      <g className="vv-box vv-anim-float">
        {/* Kale leaf */}
        <path
          d="M 118 124 C 104 104 110 74 132 64 C 148 58 164 70 158 94 C 154 112 136 126 118 124 Z"
          fill="#15803d"
          {...ST}
        />
        <path d="M 120 122 Q 134 96 142 72" stroke="#86efac" strokeWidth="2.4" strokeLinecap="round" />

        {/* Halved avocado */}
        <ellipse cx="176" cy="102" rx="20" ry="26" transform="rotate(14 176 102)" fill="#84cc16" {...ST} />
        <circle cx="174" cy="108" r="9.5" fill="#92400e" {...ST_THIN} />

        {/* Plump indigo blueberries */}
        <circle cx="138" cy="122" r="13" fill="#4338ca" {...ST} />
        <circle cx="160" cy="128" r="12" fill="#4f46e5" {...ST} />
        <circle cx="134" cy="118" r="3" fill="#a5b4fc" />
        <circle cx="156" cy="124" r="2.8" fill="#a5b4fc" />
      </g>

      <StarFourPoint cx={62} cy={58} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={242} cy={62} r={8} fill="#10b981" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={152} cy={46} r={7.5} fill="#f59e0b" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'vegetables': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={162} rx={108} ry={9} />

      {/* Broccoli floret tree (left) */}
      <path d="M 78 112 L 88 148 L 104 148 L 110 112 Z" fill="#86efac" {...ST} />
      <circle cx="74" cy="96" r="18" fill="#16a34a" {...ST} />
      <circle cx="112" cy="96" r="18" fill="#16a34a" {...ST} />
      <circle cx="93" cy="82" r="21" fill="#15803d" {...ST} />

      {/* Glossy purple eggplant (back-right) */}
      <path
        d="M 178 68 C 194 64 226 84 234 118 C 240 142 218 156 198 148 C 178 140 168 96 178 68 Z"
        fill="#7e22ce"
        {...ST}
      />
      <path d="M 174 74 L 182 56 L 192 70 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 206 90 Q 220 108 220 130" stroke="#c084fc" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Tapered orange carrot with green tops (front diagonal) */}
      <path d="M 196 108 Q 214 94 224 98 M 196 108 Q 212 108 226 114" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M 198 102 C 204 110 202 122 190 126 L 106 154 C 98 156 96 148 104 144 L 184 102 Z"
        fill="#f97316"
        {...ST}
      />
      <line x1="168" y1="114" x2="172" y2="124" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
      <line x1="146" y1="126" x2="150" y2="134" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />

      {/* Ripe red tomato (center) */}
      <circle cx="152" cy="118" r="22" fill="#ef4444" {...ST} />
      <path d="M 142 98 L 152 103 L 162 98 M 152 93 L 152 104" stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="144" cy="112" r="4" fill="#fca5a5" />
    </VocabSvgCanvas>
  ),

  'water': () => (
    <VocabSvgCanvas bg="#eef8ff">
      <GroundShadow cx={186} cy={164} rx={44} ry={8} />

      {/* Tilted clear pitcher pouring water (top-left) */}
      <g transform="translate(96, 62) rotate(32)">
        <path d="M -26 -28 L 28 -34 L 22 28 L -22 28 Z" fill="#dbeafe" {...ST} />
        <path d="M -36 -20 Q -48 -10 -36 12" fill="none" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <path d="M -20 -6 L 22 -12 L 19 24 L -19 24 Z" fill="#60a5fa" opacity="0.65" />
      </g>

      {/* Sparkling stream + falling water droplet into glass */}
      <path
        d="M 134 62 Q 168 74 176 112"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M 188 68 C 188 68 181 80 181 85 A 7 7 0 0 0 195 85 C 195 80 188 68 188 68 Z"
        fill="#38bdf8"
        stroke="#0284c7"
        strokeWidth="1.8"
        className="vv-anim-drip"
      />

      {/* Tall drinking glass filling with crystal blue water */}
      <path d="M 152 74 L 220 74 L 212 158 L 160 158 Z" fill="#ffffff" opacity="0.7" {...ST} />
      <path d="M 156 106 Q 172 100 186 106 T 216 106 L 210 155 L 162 155 Z" fill="#38bdf8" opacity="0.78" />
      <path
        d="M 158 106 Q 172 100 186 106 T 214 106"
        fill="none"
        stroke="#0284c7"
        strokeWidth="2.6"
        strokeLinecap="round"
        className="vv-anim-wave"
      />
      <line x1="164" y1="84" x2="168" y2="148" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'whole grains': () => (
    <VocabSvgCanvas bg="#fef9ee">
      <GroundShadow cx={96} cy={162} rx={52} ry={8} />
      <GroundShadow cx={214} cy={162} rx={48} ry={8} />

      {/* Golden wheat stalks + brown whole-grain bowl on left */}
      <g>
        <path d="M 64 148 Q 74 96 96 42" fill="none" stroke="#b45309" strokeWidth="2.8" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${92 - i * 5}, ${48 + i * 13}) rotate(-22)`}>
            <ellipse cx="-6" cy="0" rx="4.5" ry="8" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
            <ellipse cx="6" cy="2" rx="4.5" ry="8" fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
          </g>
        ))}

        {/* Bowl of brown oats / wild rice */}
        <ellipse cx="108" cy="124" rx="38" ry="14" fill="#d97706" {...ST} />
        <path d="M 70 124 L 146 124 C 142 152 126 158 108 158 C 90 158 74 152 70 124 Z" fill="#92400e" {...ST} />
      </g>

      {/* Magnified intact whole-grain kernel diagram (bran + endosperm + germ) on right */}
      <circle cx="214" cy="96" r="52" fill="#ffffff" {...ST} />
      {/* Outer bran layer */}
      <path
        d="M 214 52 C 238 64 244 106 226 132 C 218 140 210 140 202 132 C 184 106 190 64 214 52 Z"
        fill="#b45309"
        {...ST}
      />
      {/* Inner endosperm */}
      <path
        d="M 214 60 C 231 70 235 104 221 124 C 216 130 212 130 207 124 C 193 104 197 70 214 60 Z"
        fill="#fef3c7"
      />
      {/* Sprouting germ core */}
      <ellipse cx="214" cy="116" rx="8" ry="11" fill="#eab308" stroke="#78350f" strokeWidth="1.6" />
      <CheckBadge cx={252} cy={134} r={12} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Diet, allergies, and dietary choices (11 terms)
     ======================================================================== */

  'allergic to something': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={82} cy={160} rx={44} ry={7} />
      <GroundShadow cx={214} cy={162} rx={52} ry={8} />

      {/* Trigger food on plate (peanuts) inside red warning ring */}
      <circle cx="80" cy="108" r="38" fill="#ffffff" stroke="#ef4444" strokeWidth="3" strokeDasharray="6 4" />
      <g transform="translate(80, 108) rotate(-18)">
        <path
          d="M -22 0 C -22 -10 -8 -12 -2 -6 C 6 -12 22 -10 22 0 C 22 10 6 12 -2 6 C -8 12 -22 10 -22 0 Z"
          fill="#eab308"
          {...ST}
        />
      </g>

      {/* Trigger arrow connecting food to reactive person */}
      <DirectionArrow x1={124} y1={104} x2={158} y2={96} color="#ef4444" width={3.2} head={8} />

      {/* Person experiencing allergic reaction (red hives/spots + raised stop hand) */}
      <g className="vv-box vv-anim-shiver">
        {/* Shoulders */}
        <path d="M 172 158 C 176 128 194 118 218 118 C 242 118 258 128 262 158 Z" fill="#3b82f6" {...ST} />
        {/* Head */}
        <circle cx="218" cy="82" r="28" fill="#fbd3b4" {...ST} />
        <path d="M 190 76 C 192 52 244 52 246 76 C 236 66 202 66 190 76 Z" fill="#78350f" {...ST} />
        {/* Worried eyes & mouth */}
        <circle cx="208" cy="82" r="2.6" fill="#1e2f47" />
        <circle cx="228" cy="82" r="2.6" fill="#1e2f47" />
        <path d="M 210 98 Q 218 92 226 98" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        {/* Red allergic rash spots on cheeks/neck */}
        <circle cx="198" cy="90" r="3.5" fill="#ef4444" />
        <circle cx="204" cy="95" r="2.4" fill="#ef4444" />
        <circle cx="236" cy="90" r="3.5" fill="#ef4444" />
        <circle cx="231" cy="96" r="2.4" fill="#ef4444" />

        {/* Connected arm & defensive stop palm with thumb */}
        <path d="M 188 134 L 173 118" fill="none" stroke="#1e2f47" strokeWidth="14.4" strokeLinecap="round" />
        <path d="M 188 134 L 173 118" fill="none" stroke="#3b82f6" strokeWidth="10" strokeLinecap="round" />
        <path
          d="M 164 115 L 164 100 A 3 3 0 0 1 170 100 L 170 96 A 3 3 0 0 1 176 96 L 176 98 A 3 3 0 0 1 182 98 L 182 108 Q 189 105 188 112 Q 186 121 174 121 C 167 121 164 118 164 115 Z"
          fill="#fbd3b4"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  'allergy / allergies': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Medical food-allergen chart card */}
      <rect x="46" y="24" width="212" height="140" rx="16" fill="#ffffff" {...ST} />
      <rect x="46" y="24" width="212" height="28" rx="16" fill="#ef4444" />
      <rect x="46" y="38" width="212" height="14" fill="#ef4444" />
      {/* Medical cross in header */}
      <circle cx="152" cy="38" r="10" fill="#ffffff" />
      <path d="M 152 33 L 152 43 M 147 38 L 157 38" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />

      {/* 4 common allergen tiles: peanut, shrimp, milk, egg */}
      {/* 1. Peanut */}
      <rect x="62" y="64" width="82" height="40" rx="8" fill="#fff1f2" stroke="#fca5a5" strokeWidth="1.8" />
      <ellipse cx="88" cy="84" rx="12" ry="7" fill="#eab308" {...ST_THIN} />
      <circle cx="126" cy="84" r="9" fill="#ef4444" />
      <text x="126" y="88" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">!</text>

      {/* 2. Shellfish / shrimp */}
      <rect x="160" y="64" width="82" height="40" rx="8" fill="#fff1f2" stroke="#fca5a5" strokeWidth="1.8" />
      <path d="M 194 74 A 11 11 0 1 0 194 94" fill="none" stroke="#fb7185" strokeWidth="6" strokeLinecap="round" />
      <circle cx="224" cy="84" r="9" fill="#ef4444" />
      <text x="224" y="88" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">!</text>

      {/* 3. Milk */}
      <rect x="62" y="112" width="82" height="40" rx="8" fill="#fff1f2" stroke="#fca5a5" strokeWidth="1.8" />
      <rect x="80" y="120" width="16" height="24" rx="3" fill="#dbeafe" {...ST_THIN} />
      <circle cx="126" cy="132" r="9" fill="#ef4444" />
      <text x="126" y="136" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">!</text>

      {/* 4. Egg */}
      <rect x="160" y="112" width="82" height="40" rx="8" fill="#fff1f2" stroke="#fca5a5" strokeWidth="1.8" />
      <ellipse cx="188" cy="132" rx="10" ry="13" fill="#fef3c7" {...ST_THIN} />
      <circle cx="224" cy="132" r="9" fill="#ef4444" className="vv-box vv-anim-heartbeat" />
      <text x="224" y="136" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">!</text>
    </VocabSvgCanvas>
  ),

  'balanced diet': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />

      {/* Level equilibrium fulcrum & balance beam beneath divided healthy plate */}
      <polygon points="152,140 134,166 170,166" fill="#285bcc" {...ST} />
      <rect x="66" y="134" width="172" height="8" rx="4" fill="#64748b" {...ST} />

      {/* Divided healthy plate in 4 balanced proportions */}
      <circle cx="152" cy="84" r="52" fill="#ffffff" {...ST} />
      {/* Top-left: Green vegetables */}
      <path d="M 152 84 L 108 84 A 44 44 0 0 1 152 40 Z" fill="#22c55e" {...ST_THIN} />
      {/* Bottom-left: Red/orange fruits */}
      <path d="M 152 84 L 152 128 A 44 44 0 0 1 108 84 Z" fill="#fb7185" {...ST_THIN} />
      {/* Top-right: Golden whole grains */}
      <path d="M 152 84 L 152 40 A 44 44 0 0 1 196 84 Z" fill="#fbbf24" {...ST_THIN} />
      {/* Bottom-right: Protein */}
      <path d="M 152 84 L 196 84 A 44 44 0 0 1 152 128 Z" fill="#60a5fa" {...ST_THIN} />

      {/* Fork & knife flanking plate */}
      <path d="M 78 54 L 78 114 M 73 54 L 73 72 M 83 54 L 83 72" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 226 54 L 226 114 M 226 54 C 234 58 234 78 226 82" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'calorie-controlled diet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={102} cy={162} rx={58} ry={8} />
      <GroundShadow cx={222} cy={162} rx={48} ry={7} />

      {/* Digital kitchen food scale weighing measured meal bowl (left) */}
      <rect x="52" y="124" width="100" height="32" rx="10" fill="#e2e8f0" {...ST} />
      <rect x="74" y="132" width="56" height="16" rx="4" fill="#1e2f47" />
      <text x="102" y="144" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="800">450</text>
      <rect x="68" y="116" width="68" height="8" rx="3" fill="#94a3b8" {...ST_THIN} />

      {/* Measured green salad & protein bowl on scale */}
      <path d="M 66 88 Q 102 68 138 88 Z" fill="#22c55e" {...ST_THIN} />
      <circle cx="92" cy="84" r="6" fill="#ef4444" />
      <circle cx="114" cy="82" r="6" fill="#fbbf24" />
      <path d="M 62 88 L 142 88 C 138 112 122 116 102 116 C 82 116 66 112 62 88 Z" fill="#ffffff" {...ST} />

      {/* Daily intake cap gauge on right (capped strictly at green limit line) */}
      <rect x="174" y="34" width="96" height="122" rx="14" fill="#ffffff" {...ST} />
      <text x="222" y="56" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">1800</text>
      {/* Target ceiling line */}
      <line x1="186" y1="66" x2="258" y2="66" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="5 3" />
      {/* Controlled intake bars neatly below limit */}
      {[194, 216, 238].map((x, idx) => (
        <rect
          key={idx}
          x={x}
          y={74 + (idx % 2) * 8}
          width="14"
          height={64 - (idx % 2) * 8}
          rx="4"
          fill="#16a34a"
          stroke="#15803d"
          strokeWidth="1.4"
        />
      ))}
      <CheckBadge cx={258} cy={40} r={10} />
    </VocabSvgCanvas>
  ),

  'dairy-free': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={166} rx={88} ry={8} />

      {/* Central prohibition seal crossing out milk bottle + cheese */}
      <circle cx="126" cy="96" r="54" fill="#ffffff" stroke="#ef4444" strokeWidth="6" />
      {/* Milk bottle inside */}
      <path d="M 104 58 L 120 58 L 124 74 L 124 124 L 100 124 L 100 74 Z" fill="#dbeafe" {...ST_THIN} />
      {/* Cheese wedge inside */}
      <polygon points="128,104 162,92 162,124 128,124" fill="#fde047" {...ST_THIN} />
      <circle cx="148" cy="112" r="4" fill="#eab308" />
      {/* Diagonal prohibition slash */}
      <line x1="88" y1="58" x2="164" y2="134" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />

      {/* Plant-based alternative (oat/almond glass with green leaf) on right */}
      <path d="M 206 76 L 254 76 L 248 144 L 212 144 Z" fill="#fef3c7" {...ST} />
      <path d="M 230 76 Q 230 50 250 44 Q 254 64 230 76 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 230 76 Q 210 56 212 42 Q 230 50 230 76 Z" fill="#22c55e" {...ST_THIN} />
      <CheckBadge cx={250} cy={138} r={11} />
    </VocabSvgCanvas>
  ),

  'detox': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <GroundShadow cx={96} cy={162} rx={44} ry={8} />
      <GroundShadow cx={212} cy={162} rx={48} ry={8} />

      {/* Green detox smoothie mason jar with straw, cucumber & lemon slice (left) */}
      <line x1="104" y1="34" x2="88" y2="136" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
      <rect x="66" y="64" width="60" height="88" rx="12" fill="#4ade80" {...ST} />
      <rect x="72" y="54" width="48" height="12" rx="4" fill="#cbd5e1" {...ST} />
      {/* Cucumber wheel & mint leaf */}
      <circle cx="126" cy="68" r="13" fill="#fef08a" stroke="#eab308" strokeWidth="2.4" />
      <path d="M 74 54 Q 60 38 76 36 Q 86 44 74 54 Z" fill="#16a34a" {...ST_THIN} />
      <line x1="76" y1="78" x2="76" y2="138" stroke="#bbf7d0" strokeWidth="3.2" strokeLinecap="round" />

      {/* Body silhouette with rotating turquoise cleansing cycle flushing impurities */}
      <path
        d="M 192 78 C 192 64 232 64 232 78 L 238 142 L 186 142 Z"
        fill="#ccfbf1"
        stroke="#0d9488"
        strokeWidth="2.2"
      />
      <circle cx="212" cy="50" r="14" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2.2" />

      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '212px 104px' }}>
        <path d="M 176 104 A 36 36 0 0 1 242 84" fill="none" stroke="#0d9488" strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="246,88 244,76 234,84" fill="#0d9488" />
        <path d="M 248 104 A 36 36 0 0 1 182 124" fill="none" stroke="#14b8a6" strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="178,120 180,132 190,124" fill="#14b8a6" />
      </g>

      <StarFourPoint cx={256} cy={58} r={7.5} fill="#2dd4bf" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'diet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} />

      {/* Weekly eating regimen meal planner board (left/back) */}
      <rect x="36" y="28" width="154" height="122" rx="14" fill="#ffffff" {...ST} />
      <rect x="36" y="28" width="154" height="24" rx="14" fill="#285bcc" />
      <rect x="36" y="40" width="154" height="12" fill="#285bcc" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const x = 48 + col * 34
          const y = 62 + row * 26
          const colors = ['#dcfce7', '#fef3c7', '#dbeafe', '#ffe4e6']
          return (
            <rect
              key={`${row}-${col}`}
              x={x}
              y={y}
              width="26"
              height="19"
              rx="5"
              fill={colors[(row + col) % 4]}
              stroke="#94a3b8"
              strokeWidth="1.3"
            />
          )
        }),
      )}

      {/* Fresh salad bowl + yellow measuring tape wrapped around base (front-right) */}
      <path d="M 176 112 Q 222 82 268 112 Z" fill="#22c55e" {...ST} />
      <circle cx="206" cy="104" r="7" fill="#ef4444" />
      <circle cx="236" cy="102" r="7" fill="#fbbf24" />
      <path d="M 172 112 L 272 112 C 266 146 248 156 222 156 C 196 156 178 146 172 112 Z" fill="#ffffff" {...ST} />
      {/* Measuring tape ribbon */}
      <rect x="176" y="126" width="92" height="12" rx="3" fill="#facc15" {...ST_THIN} />
      {[186, 196, 206, 216, 226, 236, 246, 256].map((tx) => (
        <line key={tx} x1={tx} y1="126" x2={tx} y2="132" stroke="#1e2f47" strokeWidth="1.4" />
      ))}
    </VocabSvgCanvas>
  ),

  'gluten-free': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={166} rx={86} ry={8} />

      {/* Circular gluten-free seal with crossed-out wheat stalk */}
      <circle cx="132" cy="96" r="54" fill="#ffffff" stroke="#ef4444" strokeWidth="6" />
      <path d="M 110 132 Q 128 96 152 60" fill="none" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${146 - i * 8}, ${68 + i * 14}) rotate(32)`}>
          <ellipse cx="-6" cy="0" rx="4.5" ry="8" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
          <ellipse cx="6" cy="2" rx="4.5" ry="8" fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
        </g>
      ))}
      <line x1="94" y1="58" x2="170" y2="134" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />

      {/* Safe rice/seed loaf slice with green check on right */}
      <path
        d="M 206 94 C 202 78 214 68 232 68 C 250 68 262 78 258 94 L 256 140 L 208 140 Z"
        fill="#fde68a"
        {...ST}
      />
      <circle cx="224" cy="102" r="2" fill="#92400e" />
      <circle cx="240" cy="114" r="2" fill="#92400e" />
      <circle cx="228" cy="124" r="2" fill="#92400e" />
      <CheckBadge cx={256} cy={138} r={12} />
    </VocabSvgCanvas>
  ),

  'pescatarian': () => (
    <VocabSvgCanvas bg="#eef8ff">
      <GroundShadow cx={118} cy={162} rx={76} ry={8} />

      {/* Main plate: Grilled blue-silver fish + lemon + green broccoli (ALLOWED) */}
      <ellipse cx="118" cy="112" rx="76" ry="44" fill="#ffffff" {...ST} />
      {/* Fish */}
      <path
        d="M 66 112 C 84 90 124 90 148 112 C 124 134 84 134 66 112 Z"
        fill="#60a5fa"
        {...ST}
      />
      <polygon points="146,112 164,98 164,126" fill="#3b82f6" {...ST} />
      <circle cx="82" cy="108" r="3" fill="#1e2f47" />
      <path d="M 96 102 Q 102 112 96 122" fill="none" stroke="#1e3a8a" strokeWidth="2" />
      {/* Broccoli & lemon */}
      <circle cx="112" cy="84" r="10" fill="#16a34a" {...ST_THIN} />
      <circle cx="126" cy="86" r="9" fill="#22c55e" {...ST_THIN} />
      <path d="M 88 134 A 12 12 0 0 0 112 134 Z" fill="#fde047" {...ST_THIN} />
      <CheckBadge cx={172} cy={78} r={12} />

      {/* Right panel: Red meat steak & poultry drumstick CROSSED OUT */}
      <circle cx="242" cy="106" r="36" fill="#fff1f2" stroke="#ef4444" strokeWidth="3.5" />
      <ellipse cx="242" cy="106" rx="22" ry="14" fill="#ef4444" {...ST_THIN} />
      <circle cx="234" cy="104" r="4" fill="#fee2e2" />
      <line x1="217" y1="81" x2="267" y2="131" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
      <CrossBadge cx={268} cy={78} r={11} />
    </VocabSvgCanvas>
  ),

  'vegan': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <GroundShadow cx={114} cy={162} rx={68} ry={8} />

      {/* Pure 100% plant-based bowl + twin sprouting green leaves on left */}
      <circle cx="114" cy="100" r="52" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
      <path d="M 114 106 Q 88 94 84 68 Q 110 70 114 106 Z" fill="#16a34a" {...ST} />
      <path d="M 114 106 Q 140 94 144 68 Q 118 70 114 106 Z" fill="#22c55e" {...ST} />
      <line x1="114" y1="92" x2="114" y2="128" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
      <text x="114" y="142" textAnchor="middle" fill="#15803d" fontSize="13" fontWeight="800">100%</text>
      <CheckBadge cx={154} cy={62} r={12} />

      {/* ALL animal products crossed out on right: meat, fish, dairy milk, egg */}
      {[
        [206, 62, 'meat'],
        [254, 62, 'fish'],
        [206, 122, 'milk'],
        [254, 122, 'egg'],
      ].map(([cx, cy, kind]) => (
        <g key={kind}>
          <circle cx={cx} cy={cy} r="21" fill="#ffffff" stroke="#ef4444" strokeWidth="2.8" />
          {kind === 'meat' && <ellipse cx={cx} cy={cy} rx="12" ry="8" fill="#f87171" stroke="#1e2f47" strokeWidth="1.4" />}
          {kind === 'fish' && <ellipse cx={cx} cy={cy} rx="12" ry="6" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.4" />}
          {kind === 'milk' && <rect x={cx - 7} y={cy - 11} width="14" height="22" rx="2" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.4" />}
          {kind === 'egg' && <ellipse cx={cx} cy={cy} rx="8" ry="11" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.4" />}
          <line x1={cx - 14} y1={cy - 14} x2={cx + 14} y2={cy + 14} stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'vegetarian': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={116} cy={162} rx={76} ry={8} />

      {/* Platter allowing vegetables + eggs + cheese (dairy/eggs INCLUDED!) */}
      <ellipse cx="116" cy="108" rx="74" ry="46" fill="#ffffff" {...ST} />
      {/* Leafy greens & carrot */}
      <circle cx="88" cy="96" r="16" fill="#22c55e" {...ST_THIN} />
      <path d="M 76 124 L 116 112 L 112 130 Z" fill="#f97316" {...ST_THIN} />
      {/* Sunny-side egg + Swiss cheese wedge on same plate */}
      <ellipse cx="136" cy="94" rx="18" ry="13" fill="#f8fafc" {...ST_THIN} />
      <circle cx="136" cy="94" r="6.5" fill="#f59e0b" />
      <polygon points="124,116 158,108 158,132 124,132" fill="#fde047" {...ST_THIN} />
      <CheckBadge cx={170} cy={72} r={12} />

      {/* Right side: ONLY meat & fish crossed out */}
      {[
        [240, 68, '#f87171'],
        [240, 126, '#60a5fa'],
      ].map(([cx, cy, col], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="23" fill="#fff1f2" stroke="#ef4444" strokeWidth="3" />
          <ellipse cx={cx} cy={cy} rx="14" ry="8" fill={col} {...ST_THIN} />
          <line x1={cx - 16} y1={cy - 16} x2={cx + 16} y2={cy + 16} stroke="#ef4444" strokeWidth="3.6" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Describing food and eating habits (9 terms)
     ======================================================================== */

  'cut down on something': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={166} rx={108} ry={8} />

      {/* Step-down columns of sugary soda/cubes: 3 -> 2 -> 1 (gradual reduction, NOT zero) */}
      {[0, 1, 2].map((i) => (
        <rect key={`c1-${i}`} x="56" y={126 - i * 28} width="38" height="24" rx="5" fill="#f97316" {...ST} />
      ))}
      {[0, 1].map((i) => (
        <rect key={`c2-${i}`} x="132" y={126 - i * 28} width="38" height="24" rx="5" fill="#fbbf24" {...ST} />
      ))}
      <rect x="208" y="126" width="38" height="24" rx="5" fill="#4ade80" {...ST} />

      {/* Downward reduction arrow */}
      <DirectionArrow x1={74} y1={42} x2={228} y2={106} color="#285bcc" width={3.6} head={9} />

      {/* Animated scissors snipping down excess */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '152px 56px' }}>
        <line x1="136" y1="46" x2="178" y2="64" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        <line x1="136" y1="66" x2="178" y2="48" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="132" cy="44" r="7" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="132" cy="68" r="7" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'eat something in moderation': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={108} ry={8} />

      {/* Top semi-circular moderation spectrum meter: Left (excess), Middle (green sweet spot!), Right (empty) */}
      <path d="M 88 78 A 64 64 0 0 1 216 78" fill="none" stroke="#e2e8f0" strokeWidth="14" strokeLinecap="round" />
      <path d="M 122 24 A 64 64 0 0 1 182 24" fill="none" stroke="#22c55e" strokeWidth="14" />
      {/* Needle pointing straight up into balanced middle zone */}
      <line x1="152" y1="78" x2="152" y2="30" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <circle cx="152" cy="78" r="6" fill="#1e2f47" />

      {/* Left faded panel: huge pile of 4 donuts (too much) */}
      <g opacity="0.42">
        <ellipse cx="64" cy="144" rx="34" ry="8" fill="#cbd5e1" />
        {[134, 122, 110, 98].map((y, idx) => (
          <rect key={idx} x="44" y={y} width="40" height="10" rx="5" fill="#f472b6" stroke="#1e2f47" strokeWidth="1.5" />
        ))}
      </g>

      {/* Center highlighted card: ONE sensible small slice of cake */}
      <rect x="112" y="92" width="80" height="68" rx="14" fill="#ecfdf5" stroke="#16a34a" strokeWidth="2.8" />
      <ellipse cx="152" cy="144" rx="26" ry="7" fill="#ffffff" {...ST_THIN} />
      <polygon points="136,140 168,140 168,118 136,128" fill="#fde047" {...ST_THIN} />
      <path d="M 136 128 L 168 118" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
      <circle cx="162" cy="113" r="4" fill="#ef4444" />
      <CheckBadge cx={184} cy={98} r={10} />

      {/* Right faded panel: bare empty plate */}
      <g opacity="0.42">
        <ellipse cx="240" cy="144" rx="32" ry="9" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'give something up / give up something': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={164} rx={104} ry={8} />

      {/* Resolute arm entering cleanly from left edge pushing away junk food completely */}
      <rect x="-8" y="82" width="90" height="24" rx="6" fill="#285bcc" {...ST} />
      <rect x="76" y="80" width="9" height="28" rx="3" fill="#ffffff" {...ST_THIN} />
      <path
        d="M 85 83 L 94 74 C 98 70 104 72 104 78 L 104 114 C 104 122 96 126 88 122 L 85 108 Z"
        fill="#fbd3b4"
        {...ST}
      />
      <line x1="96" y1="84" x2="103" y2="84" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="96" y1="95" x2="103" y2="95" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="96" y1="106" x2="103" y2="106" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />

      {/* Bold vertical stop barrier */}
      <line x1="128" y1="36" x2="128" y2="156" stroke="#ef4444" strokeWidth="4" strokeDasharray="7 5" />

      {/* Frosted donut + fizzy soda sliding away to the right */}
      <g className="vv-box vv-anim-slide-right">
        {/* Soda cup with straw */}
        <path d="M 168 74 L 204 74 L 198 142 L 174 142 Z" fill="#ef4444" {...ST} />
        <rect x="164" y="68" width="44" height="7" rx="3" fill="#ffffff" {...ST_THIN} />
        <line x1="186" y1="68" x2="196" y2="48" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />

        {/* Frosted pink donut */}
        <circle cx="236" cy="120" r="22" fill="#f59e0b" {...ST} />
        <circle cx="236" cy="120" r="18" fill="#f472b6" />
        <circle cx="236" cy="120" r="7" fill="#fff1f2" {...ST_THIN} />
      </g>

      <CrossBadge cx={128} cy={46} r={13} />
    </VocabSvgCanvas>
  ),

  'good source of something': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={84} cy={160} rx={48} ry={8} />
      <GroundShadow cx={224} cy={160} rx={44} ry={8} />

      {/* Rich whole food (bright orange + spinach leaf) radiating abundant nutrient orbs */}
      <path d="M 46 124 C 36 96 52 68 78 68 C 98 68 106 96 90 120 Z" fill="#16a34a" {...ST} />
      <circle cx="94" cy="116" r="32" fill="#f97316" {...ST} />
      <circle cx="84" cy="106" r="6" fill="#fed7aa" opacity="0.7" />

      {/* Streaming golden-green nutrient orbs flowing into reservoir */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="144" cy="92" r="7" fill="#fbbf24" stroke="#b45309" strokeWidth="1.8" />
        <circle cx="164" cy="108" r="5.5" fill="#22c55e" stroke="#15803d" strokeWidth="1.8" />
        <circle cx="176" cy="84" r="6.5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.8" />
      </g>

      {/* High-rating nutrient badge (+ + +) on right */}
      <circle cx="226" cy="98" r="42" fill="#ffffff" stroke="#16a34a" strokeWidth="3.5" />
      <text x="226" y="106" textAnchor="middle" fill="#16a34a" fontSize="24" fontWeight="900">+++</text>
      <StarFourPoint cx={258} cy={56} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'healthy': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <GroundShadow cx={152} cy={168} rx={64} ry={8} />

      {/* Soft green health aura */}
      <circle cx="152" cy="98" r="64" fill="#bbf7d0" opacity="0.55" />

      {/* Cheerful radiant person with strong posture & glowing heart */}
      <path
        d="M 102 162 C 106 122 126 110 152 110 C 178 110 198 122 202 162 Z"
        fill="#22c55e"
        {...ST}
      />
      {/* Raised upbeat arms (dark outline FIRST) */}
      <path d="M 110 128 Q 84 106 90 80" fill="none" stroke="#1e2f47" strokeWidth="16.4" strokeLinecap="round" />
      <path d="M 110 128 Q 84 106 90 80" fill="none" stroke="#fbd3b4" strokeWidth="11.8" strokeLinecap="round" />
      <path d="M 194 128 Q 220 106 214 80" fill="none" stroke="#1e2f47" strokeWidth="16.4" strokeLinecap="round" />
      <path d="M 194 128 Q 220 106 214 80" fill="none" stroke="#fbd3b4" strokeWidth="11.8" strokeLinecap="round" />

      {/* Smiling head with rosy cheeks */}
      <circle cx="152" cy="70" r="28" fill="#fbd3b4" {...ST} />
      <path d="M 124 66 C 126 40 178 40 180 66 C 166 54 138 54 124 66 Z" fill="#1e2f47" />
      <circle cx="142" cy="68" r="2.6" fill="#1e2f47" />
      <circle cx="162" cy="68" r="2.6" fill="#1e2f47" />
      <circle cx="135" cy="75" r="4" fill="#fb7185" opacity="0.55" />
      <circle cx="169" cy="75" r="4" fill="#fb7185" opacity="0.55" />
      <path d="M 143 79 Q 152 88 161 79" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />

      {/* Warm beating heart on chest */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 152 148 C 134 136 136 120 145 120 C 149 120 152 124 152 127 C 152 124 155 120 159 120 C 168 120 170 136 152 148 Z"
          fill="#ef4444"
          stroke="#ffffff"
          strokeWidth="2"
        />
      </g>

      <StarFourPoint cx={86} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={218} cy={52} r={7.5} fill="#10b981" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'healthy eating': () => (
    <VocabSvgCanvas bg="#f4fbf7">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />

      {/* Tabletop */}
      <rect x="28" y="138" width="248" height="16" rx="8" fill="#e2e8f0" {...ST} />

      {/* Person happily eating a fresh wholesome meal with fork & water glass */}
      <path d="M 110 138 C 114 106 130 96 152 96 C 174 96 190 106 194 138 Z" fill="#3b82f6" {...ST} />
      <circle cx="152" cy="64" r="24" fill="#fbd3b4" {...ST} />
      <path d="M 128 58 C 132 36 172 36 176 58 C 164 48 140 48 128 58 Z" fill="#78350f" {...ST} />
      <circle cx="144" cy="64" r="2.4" fill="#1e2f47" />
      <circle cx="160" cy="64" r="2.4" fill="#1e2f47" />
      <path d="M 145 73 Q 152 80 159 73" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />

      {/* Connected arm & hand lifting fork with crisp broccoli floret */}
      <path d="M 118 118 Q 98 116 98 98" fill="none" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" />
      <path d="M 118 118 Q 98 116 98 98" fill="none" stroke="#3b82f6" strokeWidth="9" strokeLinecap="round" />
      <line x1="98" y1="98" x2="128" y2="82" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="98" cy="98" r="6" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="132" cy="78" r="7" fill="#16a34a" {...ST_THIN} />

      {/* Colorful wholesome bowl on table */}
      <path d="M 114 120 Q 152 98 190 120 Z" fill="#22c55e" {...ST_THIN} />
      <circle cx="138" cy="116" r="6" fill="#ef4444" />
      <circle cx="164" cy="115" r="6" fill="#fbbf24" />
      <path d="M 110 120 L 194 120 C 190 136 174 140 152 140 C 130 140 114 136 110 120 Z" fill="#ffffff" {...ST} />

      {/* Tall glass of water + red apple beside plate */}
      <path d="M 216 102 L 240 102 L 237 138 L 219 138 Z" fill="#bae6fd" {...ST} />
      <circle cx="74" cy="124" r="14" fill="#ef4444" {...ST} />

      {/* Floating green speech/thought heart bubble */}
      <g className="vv-box vv-anim-float">
        <circle cx="212" cy="48" r="16" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
        <path
          d="M 212 56 C 202 48 203 40 208 40 C 210 40 212 42 212 44 C 212 42 214 40 216 40 C 221 40 222 48 212 56 Z"
          fill="#16a34a"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'high in something': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Left: Food package nutrition facts panel */}
      <rect x="44" y="34" width="106" height="124" rx="14" fill="#ffffff" {...ST} />
      <rect x="58" y="48" width="78" height="14" rx="4" fill="#1e2f47" />
      <line x1="58" y1="76" x2="136" y2="76" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <rect x="58" y="90" width="78" height="16" rx="5" fill="#ffedd5" stroke="#f97316" strokeWidth="2" />
      <rect x="61" y="93" width="70" height="10" rx="3" fill="#f97316" />
      <line x1="58" y1="120" x2="122" y2="120" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <line x1="58" y1="136" x2="112" y2="136" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Right: Vertical concentration meter filled HIGH (90% to top!) + upward focal arrow */}
      <rect x="176" y="28" width="42" height="136" rx="21" fill="#ffffff" {...ST} />
      <rect x="183" y="40" width="28" height="117" rx="14" fill="#ef4444" />
      <circle cx="197" cy="44" r="14" fill="none" stroke="#fbbf24" strokeWidth="3" strokeDasharray="5 3" />

      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={246} y1={134} x2={246} y2={42} color="#ef4444" width={4.2} head={11} />
      </g>
    </VocabSvgCanvas>
  ),

  'low in something': () => (
    <VocabSvgCanvas bg="#eef8ff">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Left: Matching food package nutrition facts panel */}
      <rect x="44" y="34" width="106" height="124" rx="14" fill="#ffffff" {...ST} />
      <rect x="58" y="48" width="78" height="14" rx="4" fill="#1e2f47" />
      <line x1="58" y1="76" x2="136" y2="76" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <rect x="58" y="90" width="78" height="16" rx="5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
      <rect x="61" y="93" width="14" height="10" rx="3" fill="#0ea5e9" />
      <line x1="58" y1="120" x2="122" y2="120" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <line x1="58" y1="136" x2="112" y2="136" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Right: Vertical concentration meter filled LOW (tiny sliver at bottom!) + downward focal arrow */}
      <rect x="176" y="28" width="42" height="136" rx="21" fill="#ffffff" {...ST} />
      <rect x="183" y="135" width="28" height="22" rx="11" fill="#0ea5e9" />
      <circle cx="197" cy="146" r="16" fill="none" stroke="#0284c7" strokeWidth="3" strokeDasharray="5 3" />

      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={246} y1={54} x2={246} y2={146} color="#0284c7" width={4.2} head={11} />
      </g>
    </VocabSvgCanvas>
  ),

  'portion': () => (
    <VocabSvgCanvas bg="#fef9ee">
      <GroundShadow cx={96} cy={156} rx={62} ry={9} />
      <GroundShadow cx={224} cy={156} rx={44} ry={8} />

      {/* Whole savory pie / dish on left with ONE clean wedge cut out (exact 298-deg clockwise arc) */}
      <path
        d="M 96 108 L 138.9 136.3 A 56 44 0 1 1 147.9 91.5 Z"
        fill="#f59e0b"
        {...ST}
      />
      <path
        d="M 96 108 L 132.0 131.1 A 47 36 0 1 1 139.6 94.5 Z"
        fill="#fde047"
      />
      {/* Subtle savory pie lattice marks */}
      <line x1="64" y1="92" x2="108" y2="78" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <line x1="60" y1="112" x2="94" y2="100" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <line x1="74" y1="128" x2="112" y2="116" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" opacity="0.55" />

      {/* Individual serving plate on right */}
      <ellipse cx="224" cy="134" rx="44" ry="22" fill="#ffffff" {...ST} />
      <ellipse cx="224" cy="134" rx="32" ry="15" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Single measured portion wedge lifted onto individual plate (exact matching 62-deg wedge) */}
      <g className="vv-box vv-anim-float">
        <line x1="164" y1="88" x2="196" y2="112" stroke="#1e2f47" strokeWidth="7.5" strokeLinecap="round" />
        <line x1="164" y1="88" x2="196" y2="112" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M 190 120 L 240.1 104.3 A 54 42 0 0 1 231.4 147.0 Z"
          fill="#f59e0b"
          {...ST}
        />
        <path
          d="M 190 120 L 231.7 107.3 A 45 34 0 0 1 224.5 141.9 Z"
          fill="#fde047"
        />
      </g>

      {/* Focal dashed callout ring around the single serving */}
      <circle cx="220" cy="122" r="36" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="6 4" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
