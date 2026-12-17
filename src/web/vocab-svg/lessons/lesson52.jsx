import React from 'react'
import {Geography52Art,geography52Terms} from './Geography52Context'
import {
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 52: Geographical features (43 terms)
   Standard viewBox="0 0 304 192" (center = 152, 96)
   Zero text labels, scoped gradient/clip IDs, purposeful motion.
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ------------------------------------------------------------------------
     Group 0: Mountains and landforms (13 terms)
     ------------------------------------------------------------------------ */

  'canyon': (uid) => (
    <VocabSvgCanvas bg="#fde68a">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
      </defs>
      <rect width="304" height="106" fill={`url(#${uid}-sky)`} />
      {/* Distant flat mesa */}
      <path d="M 114 68 L 124 52 L 180 52 L 190 68 Z" fill="#f97316" opacity="0.55" />
      {/* Back canyon walls */}
      <path d="M 0 54 L 116 54 L 144 96 L 144 192 L 0 192 Z" fill="#ea580c" {...ST} />
      <path d="M 304 54 L 188 54 L 160 96 L 160 192 L 304 192 Z" fill="#c2410c" {...ST} />
      {/* Winding turquoise canyon river at the chasm floor */}
      <path
        d="M 144 96 L 160 96 C 166 118 134 138 164 162 C 176 172 178 182 184 192 L 120 192 C 128 178 148 166 136 146 C 124 128 142 112 144 96 Z"
        fill="#06b6d4"
        {...ST_THIN}
      />
      <g className="vv-anim-wave">
        <path d="M 146 116 Q 152 113 157 116" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" />
        <path d="M 142 148 Q 150 144 158 148" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 138 176 Q 152 171 166 176" stroke="#cffafe" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Mid stepped terracotta canyon ledges + strata */}
      <path
        d="M 0 74 L 84 74 L 98 98 L 118 104 L 130 146 L 116 192 L 0 192 Z"
        fill="#c2410c"
        {...ST}
      />
      <path d="M 0 94 L 94 94 M 0 122 L 122 122 M 0 152 L 124 152" stroke="#fb923c" strokeWidth="2.2" opacity="0.65" />
      <path
        d="M 304 70 L 222 70 L 204 96 L 184 104 L 172 148 L 188 192 L 304 192 Z"
        fill="#9a3412"
        {...ST}
      />
      <path d="M 206 94 L 304 94 M 180 124 L 304 124 M 176 156 L 304 156" stroke="#ea580c" strokeWidth="2.2" opacity="0.55" />
      {/* Foreground steep canyon rims */}
      <path d="M 0 108 L 48 108 L 66 142 L 82 192 L 0 192 Z" fill="#7c2d12" {...ST} />
      <path d="M 304 104 L 254 104 L 236 140 L 222 192 L 304 192 Z" fill="#7c2d12" {...ST} />
    </VocabSvgCanvas>
  ),

  'cave': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <radialGradient id={`${uid}-cavern`} cx="50%" cy="58%" r="54%">
          <stop offset="0%" stopColor="#091122" />
          <stop offset="65%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#334155" />
        </radialGradient>
      </defs>
      {/* Exterior limestone rock cliff */}
      <path
        d="M 0 192 L 0 42 L 38 22 L 98 12 L 164 10 L 236 18 L 284 36 L 304 54 L 304 192 Z"
        fill="#64748b"
        {...ST}
      />
      {/* Lit rock facets on mountainside */}
      <path d="M 38 22 L 98 12 L 84 48 L 24 58 Z" fill="#94a3b8" />
      <path d="M 164 10 L 236 18 L 218 46 L 170 38 Z" fill="#94a3b8" />
      {/* Grass tufts on upper rock */}
      <path d="M 22 40 Q 38 26 62 30 M 234 26 Q 258 20 278 36" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
      {/* Cave floor ground */}
      <rect x="0" y="166" width="304" height="26" fill="#475569" {...ST} />
      {/* Arched dark cavern opening */}
      <path
        d="M 52 168 C 52 74 92 42 152 42 C 212 42 252 74 252 168 Z"
        fill={`url(#${uid}-cavern)`}
        {...ST}
      />
      {/* Deeper recessed arch inside cave */}
      <path
        d="M 86 168 C 86 98 114 74 152 74 C 190 74 218 98 218 168 Z"
        fill="#0b1324"
      />
      {/* Stalactites hanging from cave roof */}
      <path
        d="M 96 62 L 104 102 L 112 56 M 126 46 L 134 94 L 142 44 M 162 44 L 170 98 L 179 48 M 196 58 L 203 92 L 210 66"
        fill="#94a3b8"
        {...ST_THIN}
      />
      {/* Stalagmites rising from cave floor */}
      <path
        d="M 74 168 L 84 128 L 94 168 M 112 168 L 120 138 L 128 168 M 214 168 L 224 124 L 236 168"
        fill="#64748b"
        {...ST_THIN}
      />
      {/* Subterranean puddle + dripping water */}
      <ellipse cx="170" cy="168" rx="30" ry="6" fill="#0ea5e9" stroke="#38bdf8" strokeWidth="1.5" />
      <ellipse cx="170" cy="168" rx="14" ry="3" fill="none" stroke="#bae6fd" strokeWidth="1.4" className="vv-box vv-anim-pulse-ring" />
      <path
        d="M 170 104 C 174 110 174 115 170 115 C 166 115 166 110 170 104 Z"
        fill="#38bdf8"
        className="vv-box vv-anim-drip"
      />
    </VocabSvgCanvas>
  ),

  'cliff': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      {/* Coastal sky + gliding seabirds */}
      <g className="vv-box vv-anim-float">
        <path d="M 212 40 Q 218 33 224 39 Q 230 33 236 40" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <path d="M 248 54 Q 253 49 258 53 Q 263 49 268 54" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Sea crashing at the cliff base */}
      <rect x="118" y="138" width="186" height="54" fill={`url(#${uid}-sea)`} />
      <line x1="118" y1="138" x2="304" y2="138" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Sheer vertical rock cliff on left */}
      <path
        d="M 0 36 L 138 38 L 144 58 L 138 92 L 142 124 L 132 168 L 0 168 Z"
        fill="#78716c"
        {...ST}
      />
      {/* Shaded vertical cliff facets & strata */}
      <path d="M 96 38 L 138 38 L 144 58 L 138 92 L 142 124 L 132 168 L 104 168 L 112 114 L 102 74 Z" fill="#57534e" />
      <path d="M 0 68 L 140 70 M 0 102 L 139 104 M 0 134 L 136 136" stroke="#44403c" strokeWidth="2" opacity="0.55" />
      {/* Re-stroke sheer cliff face edge */}
      <path d="M 138 38 L 144 58 L 138 92 L 142 124 L 132 168" fill="none" {...ST} />
      {/* Lush green clifftop turf */}
      <path
        d="M 0 28 Q 52 24 104 30 Q 126 32 140 38 L 134 46 Q 76 42 0 44 Z"
        fill="#22c55e"
        {...ST}
      />
      {/* Crashing white wave foam at cliff foot */}
      <g className="vv-anim-wave">
        <path
          d="M 126 162 Q 138 150 150 160 Q 162 152 174 162 Q 188 155 204 163 L 124 168 Z"
          fill="#ffffff"
          stroke="#bae6fd"
          strokeWidth="1.6"
        />
        <path d="M 196 152 Q 218 147 240 152 T 284 152" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Focal sheer-drop vertical arrow */}
      <DirectionArrow x1={164} y1={42} x2={164} y2={124} color="#ef4444" width={3} head={8} />
    </VocabSvgCanvas>
  ),

  'hill': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={252} cy={40} r={17} rayLen={7} />
      {/* Drifting soft cloud */}
      <g className="vv-anim-wave">
        <path
          d="M 46 48 A 11 11 0 0 1 64 38 A 14 14 0 0 1 90 42 A 10 10 0 0 1 98 58 L 46 58 A 8 8 0 0 1 46 48 Z"
          fill="#ffffff"
          stroke="#bae6fd"
          strokeWidth="1.8"
        />
      </g>
      {/* Flat surrounding pasture baseline */}
      <rect x="0" y="152" width="304" height="40" fill="#22c55e" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Gentle, low, smooth rounded green hill */}
      <path
        d="M 20 156 Q 152 54 284 156 Z"
        fill="#4ade80"
        {...ST}
      />
      {/* Subtle shaded lower contour */}
      <path
        d="M 152 105 Q 218 112 284 156 L 20 156 Q 94 134 152 105 Z"
        fill="#22c55e"
        opacity="0.55"
      />
      {/* Winding sandy footpath up the gentle hill */}
      <path
        d="M 122 156 C 118 140 164 132 154 116 C 148 108 152 104 156 104 C 162 104 162 110 166 118 C 176 134 140 142 146 156 Z"
        fill="#fde68a"
        stroke="#ca8a04"
        strokeWidth="1.5"
      />
      {/* Cozy rounded tree on the hillside */}
      <rect x="184" y="92" width="5" height="16" rx="2" fill="#85532c" {...ST_THIN} />
      <circle cx="186.5" cy="84" r="13" fill="#16a34a" {...ST} />
      <circle cx="182" cy="80" r="5" fill="#4ade80" />
      {/* Scattered wildflowers */}
      <circle cx="88" cy="138" r="3" fill="#fbbf24" />
      <circle cx="104" cy="128" r="2.6" fill="#ffffff" />
      <circle cx="212" cy="132" r="3" fill="#fbbf24" />
      <circle cx="228" cy="142" r="2.6" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'mountain': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#eff6ff" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      {/* Towering steep rocky mountain massif */}
      <polygon points="24,174 88,78 112,96 152,18 276,174" fill="#94a3b8" {...ST} />
      {/* Shaded right rock face */}
      <polygon points="152,18 144,58 158,92 142,134 158,174 276,174" fill="#475569" {...ST} />
      <polygon points="88,78 96,118 112,96" fill="#64748b" />
      {/* Crisp snow-capped summit */}
      <polygon
        points="152,18 119,82 134,72 146,86 158,70 174,84 191,67"
        fill="#ffffff"
        {...ST}
      />
      <polygon
        points="152,18 144,58 154,74 158,70 174,84 191,67"
        fill="#dbeafe"
        {...ST_THIN}
      />
      {/* Left shoulder snow patch */}
      <polygon points="88,78 73,102 86,96 96,104 103,90" fill="#ffffff" {...ST_THIN} />
      {/* Evergreen pine treeline at base */}
      <rect x="0" y="170" width="304" height="22" fill="#15803d" {...ST} />
      {[32, 54, 78, 222, 246, 270].map((tx) => (
        <polygon
          key={tx}
          points={`${tx},150 ${tx - 9},172 ${tx + 9},172`}
          fill="#166534"
          stroke="#1e2f47"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      ))}
      {/* Drifting alpine clouds halfway up the mountain */}
      <g className="vv-box vv-anim-float">
        <rect x="44" y="56" width="52" height="13" rx="6.5" fill="#ffffff" opacity="0.9" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="196" y="74" width="60" height="14" rx="7" fill="#ffffff" opacity="0.88" />
      </g>
    </VocabSvgCanvas>
  ),

  'mountain range': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Panoramic horizontal span indicator at top */}
      <line x1="26" y1="22" x2="278" y2="22" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="5 4" />
      <DirectionArrow x1={76} y1={22} x2={24} y2={22} color="#285bcc" width={2.6} head={7} />
      <DirectionArrow x1={228} y1={22} x2={280} y2={22} color="#285bcc" width={2.6} head={7} />
      {/* Back distant range */}
      <path
        d="M 0 142 L 32 76 L 68 114 L 112 58 L 154 108 L 198 54 L 242 106 L 278 68 L 304 108 L 304 172 L 0 172 Z"
        fill="#93c5fd"
        stroke="#64748b"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Mid mountain range */}
      <path
        d="M 0 156 L 18 96 L 58 64 L 98 118 L 146 46 L 194 114 L 236 60 L 278 116 L 304 86 L 304 176 L 0 176 Z"
        fill="#64748b"
        {...ST}
      />
      {/* Snow caps on mid peaks */}
      <polygon points="58,64 46,84 58,79 71,84" fill="#ffffff" {...ST_THIN} />
      <polygon points="146,46 131,72 145,65 161,72" fill="#ffffff" {...ST_THIN} />
      <polygon points="236,60 222,82 236,76 250,82" fill="#ffffff" {...ST_THIN} />
      {/* Foreground connected chain of jagged peaks */}
      <path
        d="M -6 176 L 30 92 L 66 136 L 106 78 L 150 132 L 192 74 L 234 134 L 272 88 L 310 176 Z"
        fill="#475569"
        {...ST}
      />
      {/* Snow caps on foreground chain */}
      <polygon points="30,92 20,114 30,108 41,114" fill="#f8fafc" {...ST_THIN} />
      <polygon points="106,78 93,102 106,96 119,102" fill="#f8fafc" {...ST_THIN} />
      <polygon points="192,74 179,100 192,93 205,100" fill="#f8fafc" {...ST_THIN} />
      <polygon points="272,88 260,111 272,105 284,111" fill="#f8fafc" {...ST_THIN} />
      {/* Foothill ground strip */}
      <rect x="0" y="170" width="304" height="22" fill="#15803d" {...ST} />
    </VocabSvgCanvas>
  ),

  'peak': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Sharp pointed summit rising above a sea of clouds */}
      <polygon points="58,176 152,38 246,176" fill="#cbd5e1" {...ST} />
      <polygon points="152,38 148,94 162,134 152,176 246,176" fill="#475569" {...ST} />
      {/* Razor-sharp snow apex */}
      <polygon points="152,38 114,94 134,84 150,98 166,82 190,94" fill="#ffffff" {...ST} />
      <polygon points="152,38 150,98 166,82 190,94" fill="#dbeafe" {...ST_THIN} />
      {/* Pulsing highlight ring on the exact apex point */}
      <circle
        cx="152"
        cy="38"
        r="17"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2.4"
        className="vv-box vv-anim-pulse-ring"
      />
      {/* Summit flag planted right on the peak */}
      <line x1="152" y1="38" x2="152" y2="14" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M 152 15 L 174 20 L 152 26 Z"
        fill="#ef4444"
        stroke="#991b1b"
        strokeWidth="1.6"
        strokeLinejoin="round"
        className="vv-box vv-anim-wave"
      />
      {/* Focal pointer arrow to the summit tip */}
      <DirectionArrow x1={88} y1={52} x2={132} y2={40} color="#ef4444" width={3} head={8} />
      {/* Sea of fluffy clouds below the peak */}
      <path
        d="M 0 156 A 26 20 0 0 1 46 148 A 32 24 0 0 1 104 146 A 28 22 0 0 1 156 150 A 32 24 0 0 1 214 146 A 28 22 0 0 1 266 150 A 26 20 0 0 1 304 156 L 304 192 L 0 192 Z"
        fill="#ffffff"
        stroke="#94a3b8"
        strokeWidth="2"
      />
    </VocabSvgCanvas>
  ),

  'plain (landscape)': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#eff6ff" />
        </linearGradient>
        <linearGradient id={`${uid}-land`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="100%" stopColor="#4d7c0f" />
        </linearGradient>
      </defs>
      {/* Vast open sky (upper two-thirds) */}
      <rect width="304" height="118" fill={`url(#${uid}-sky)`} />
      {/* Perspective clouds receding toward flat horizon */}
      <rect x="34" y="28" width="66" height="14" rx="7" fill="#ffffff" opacity="0.9" />
      <rect x="196" y="42" width="54" height="11" rx="5.5" fill="#ffffff" opacity="0.85" />
      <rect x="118" y="68" width="38" height="7" rx="3.5" fill="#ffffff" opacity="0.75" />
      <rect x="218" y="88" width="26" height="5" rx="2.5" fill="#ffffff" opacity="0.65" />
      <rect x="64" y="96" width="24" height="4.5" rx="2.2" fill="#ffffff" opacity="0.6" />
      {/* Tiny lone tree on horizon showing vast flat scale */}
      <line x1="224" y1="118" x2="224" y2="110" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="224" cy="107" r="5" fill="#15803d" stroke="#1e2f47" strokeWidth="1.4" />
      {/* Completely flat uninterrupted plain */}
      <rect x="0" y="118" width="304" height="74" fill={`url(#${uid}-land)`} />
      <line x1="0" y1="118" x2="304" y2="118" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Subtle perspective depth lines across the flat plain */}
      <path
        d="M 152 118 L 18 192 M 152 118 L 96 192 M 152 118 L 208 192 M 152 118 L 286 192"
        stroke="#bef264"
        strokeWidth="1.5"
        opacity="0.45"
      />
      <line x1="0" y1="138" x2="304" y2="138" stroke="#bef264" strokeWidth="1.3" opacity="0.4" />
      <line x1="0" y1="162" x2="304" y2="162" stroke="#bef264" strokeWidth="1.5" opacity="0.35" />
      {/* Gentle horizontal wind streak across open plain */}
      <g className="vv-anim-wave">
        <line x1="74" y1="148" x2="128" y2="148" stroke="#ecfccb" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <line x1="178" y1="174" x2="236" y2="174" stroke="#ecfccb" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  ),

  'plateau': () => (
    <VocabSvgCanvas bg="#fef3c7">
      {/* Low flat arid surrounding plain */}
      <rect x="0" y="152" width="304" height="40" fill="#fde68a" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Elevated flat-topped plateau / tableland */}
      <polygon
        points="38,156 68,66 236,66 266,156"
        fill="#d97706"
        {...ST}
      />
      {/* Flat horizontal top tableland plane */}
      <polygon
        points="68,66 84,54 220,54 236,66"
        fill="#84cc16"
        {...ST}
      />
      {/* Shaded fluted vertical cliff facets on plateau sides */}
      <polygon points="152,66 158,156 266,156 236,66" fill="#b45309" {...ST} />
      <path
        d="M 96 66 L 82 156 M 124 66 L 118 156 M 184 66 L 194 156 M 212 66 L 230 156"
        stroke="#78350f"
        strokeWidth="2"
        opacity="0.6"
      />
      <line x1="55" y1="106" x2="249" y2="106" stroke="#92400e" strokeWidth="1.8" opacity="0.5" />
      {/* Focal highlight bracket showing the elevated flat top */}
      <path
        d="M 72 42 L 72 35 L 232 35 L 232 42"
        stroke="#285bcc"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <DirectionArrow x1={30} y1={144} x2={30} y2={68} color="#285bcc" width={2.6} head={7} />
    </VocabSvgCanvas>
  ),

  'rocks': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={114} ry={14} opacity={0.13} />
      {/* Large left-center faceted granite boulder */}
      <polygon
        points="54,148 64,84 106,54 154,68 168,148"
        fill="#94a3b8"
        {...ST}
      />
      <polygon points="106,54 154,68 168,148 118,148 112,96" fill="#64748b" {...ST_THIN} />
      <polygon points="64,84 106,54 112,96 76,108" fill="#cbd5e1" />
      {/* Medium-large warm slate boulder on right */}
      <polygon
        points="146,150 158,92 198,74 238,96 246,150"
        fill="#a8a29e"
        {...ST}
      />
      <polygon points="198,74 238,96 246,150 196,150 192,108" fill="#57534e" {...ST_THIN} />
      {/* Foreground angular dark boulder */}
      <polygon
        points="98,158 112,114 148,104 182,122 188,158"
        fill="#64748b"
        {...ST}
      />
      <polygon points="148,104 182,122 188,158 144,158" fill="#334155" {...ST_THIN} />
      {/* Smaller cobbles & moss accents */}
      <polygon points="38,154 44,132 66,128 76,154" fill="#cbd5e1" {...ST} />
      <polygon points="228,158 238,136 262,138 268,158" fill="#94a3b8" {...ST} />
      <ellipse cx="88" cy="158" rx="14" ry="7" fill="#475569" {...ST_THIN} />
      {/* Touch of green moss in boulder crevice */}
      <path d="M 106 114 Q 118 106 132 112" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'sand dune': () => (
    <VocabSvgCanvas bg="#ffedd5">
      <circle cx="68" cy="42" r="19" fill="#fbbf24" opacity="0.85" />
      {/* Background golden dune */}
      <path
        d="M 0 124 Q 68 82 134 108 T 304 92 L 304 192 L 0 192 Z"
        fill="#f59e0b"
        {...ST_THIN}
      />
      {/* Main hero S-crested wind-sculpted sand dune: sunlit windward face */}
      <path
        d="M 0 144 Q 88 106 164 68 C 142 98 182 136 146 192 L 0 192 Z"
        fill="#fde047"
        {...ST}
      />
      {/* Shaded leeward slip-face */}
      <path
        d="M 164 68 C 216 96 262 118 304 126 L 304 192 L 146 192 C 182 136 142 98 164 68 Z"
        fill="#d97706"
        {...ST}
      />
      {/* Wind-ripple contours on sunlit slope */}
      <path
        d="M 28 152 Q 82 132 132 112 M 46 168 Q 96 148 144 132 M 72 182 Q 112 168 142 156"
        stroke="#eab308"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Wind-blown sand wisps streaming off the sharp dune crest */}
      <g className="vv-anim-slide-right">
        <path d="M 166 68 Q 192 64 214 72" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 160 84 Q 186 80 206 88" stroke="#fcd34d" strokeWidth="2" strokeLinecap="round" />
        <circle cx="222" cy="74" r="2" fill="#f59e0b" />
      </g>
    </VocabSvgCanvas>
  ),

  'valley': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Lush green valley floor nestled low in the center */}
      <path d="M 64 138 Q 152 152 240 138 L 304 192 L 0 192 Z" fill="#4ade80" />
      <path
        d="M 152 146 C 142 158 164 170 148 192 L 164 192 C 176 170 154 158 158 146 Z"
        fill="#38bdf8"
      />
      {/* Steep flanking mountain on Left */}
      <polygon points="0,26 36,20 140,148 56,192 0,192" fill="#64748b" {...ST} />
      <polygon points="36,20 14,68 34,60 52,72 68,60" fill="#ffffff" {...ST_THIN} />
      {/* Steep flanking mountain on Right */}
      <polygon points="304,30 268,22 164,148 248,192 304,192" fill="#475569" {...ST} />
      <polygon points="268,22 238,62 254,72 270,60 290,68" fill="#ffffff" {...ST_THIN} />
      {/* Crisp green valley basin rim */}
      <path
        d="M 56 192 Q 112 144 152 146 Q 192 144 248 192"
        fill="none"
        stroke="#15803d"
        strokeWidth="2.6"
      />
      {/* Bouncing focal arrow pointing straight into the low valley */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={54} x2={152} y2={122} color="#ef4444" width={3.6} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  'volcano': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Rising volcanic ash & smoke plumes */}
      <g className="vv-box vv-anim-steam">
        <circle cx="138" cy="40" r="16" fill="#64748b" opacity="0.85" />
        <circle cx="158" cy="30" r="20" fill="#475569" opacity="0.85" />
        <circle cx="174" cy="44" r="14" fill="#64748b" opacity="0.8" />
      </g>
      <g className="vv-box vv-anim-steam-2">
        <circle cx="152" cy="52" r="15" fill="#94a3b8" opacity="0.7" />
      </g>
      {/* Fiery crater eruption */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 134 74 Q 140 44 152 38 Q 164 44 170 74 Z"
          fill="#f97316"
        />
        <path
          d="M 142 74 Q 146 52 152 48 Q 158 52 162 74 Z"
          fill="#fde047"
        />
        <circle cx="122" cy="48" r="3" fill="#fbbf24" />
        <circle cx="182" cy="52" r="2.8" fill="#f97316" />
      </g>
      {/* Steep dark basalt volcanic cone */}
      <path
        d="M 28 180 L 126 70 Q 152 78 178 70 L 276 180 Z"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 152 74 L 178 70 L 276 180 L 160 180 Z" fill="#1e293b" />
      {/* Glowing magma rim & flowing lava streams */}
      <ellipse cx="152" cy="71" rx="26" ry="6" fill="#ef4444" stroke="#fbbf24" strokeWidth="2" />
      <path
        d="M 142 75 C 136 102 114 126 102 168 M 156 76 C 160 108 178 134 186 174 M 150 76 C 148 104 140 122 144 146"
        stroke="#ef4444"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M 142 75 C 136 102 114 126 102 168 M 156 76 C 160 108 178 134 186 174"
        stroke="#fde047"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect x="0" y="176" width="304" height="16" fill="#0f172a" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 1: Landscapes and habitats (14 terms)
     ------------------------------------------------------------------------ */

  'countryside': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Soft sky clouds */}
      <rect x="36" y="26" width="54" height="13" rx="6.5" fill="#ffffff" />
      <rect x="128" y="36" width="44" height="11" rx="5.5" fill="#ffffff" opacity="0.85" />
      {/* Rolling patchwork pastoral hills */}
      <path d="M 0 112 Q 86 76 178 102 T 304 88 L 304 192 L 0 192 Z" fill="#86efac" {...ST} />
      <path d="M 0 132 Q 112 104 212 128 T 304 122 L 304 192 L 0 192 Z" fill="#4ade80" {...ST} />
      <path d="M 0 156 Q 94 138 196 160 T 304 150 L 304 192 L 0 192 Z" fill="#22c55e" {...ST} />
      {/* Winding rural country lane */}
      <path
        d="M 188 122 C 162 134 114 142 136 164 C 148 176 124 184 106 192 L 74 192 C 94 180 120 172 112 158 C 98 138 148 128 176 120 Z"
        fill="#fde68a"
        stroke="#b45309"
        strokeWidth="1.6"
      />
      {/* Cozy rural cottage + chimney puff */}
      <g className="vv-box vv-anim-steam">
        <circle cx="216" cy="64" r="5" fill="#ffffff" opacity="0.85" />
        <circle cx="222" cy="55" r="6.5" fill="#ffffff" opacity="0.7" />
      </g>
      <rect x="212" y="72" width="7" height="14" fill="#991b1b" {...ST_THIN} />
      <rect x="178" y="92" width="44" height="30" rx="2" fill="#fffbeb" {...ST} />
      <polygon points="172,94 200,72 228,94" fill="#ef4444" {...ST} />
      <rect x="195" y="106" width="10" height="16" fill="#85532c" {...ST_THIN} />
      <rect x="183" y="99" width="8" height="8" fill="#fde047" {...ST_THIN} />
      {/* Country trees & wooden fence */}
      <rect x="52" y="104" width="5" height="18" fill="#85532c" />
      <circle cx="54.5" cy="96" r="14" fill="#16a34a" {...ST} />
      {[20, 44, 68].map((fx) => (
        <rect key={fx} x={fx} y="154" width="4" height="22" rx="1" fill="#85532c" {...ST_THIN} />
      ))}
      <line x1="16" y1="160" x2="76" y2="160" stroke="#85532c" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="16" y1="168" x2="76" y2="168" stroke="#85532c" strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'desert': (uid) => (
    <VocabSvgCanvas bg="#fef3c7">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
      </defs>
      <rect width="304" height="122" fill={`url(#${uid}-sky)`} />
      <SunWithRays cx={244} cy={40} r={19} rayLen={8} fill="#fbbf24" rayColor="#f97316" />
      {/* Rising desert heat shimmer */}
      <g className="vv-box vv-anim-steam">
        <path d="M 148 106 Q 144 96 148 86 T 148 66" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      </g>
      <g className="vv-box vv-anim-steam-2">
        <path d="M 176 110 Q 180 100 176 90 T 176 70" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </g>
      {/* Distant dry mesa */}
      <polygon points="18,120 30,98 72,98 84,120" fill="#ea580c" opacity="0.45" />
      {/* Sun-baked desert floor + dry earth cracks */}
      <path d="M 0 120 Q 96 112 198 120 T 304 116 L 304 192 L 0 192 Z" fill="#f59e0b" {...ST} />
      <path
        d="M 144 162 L 166 154 L 188 164 L 174 178 Z M 188 164 L 214 158 L 228 174 M 166 154 L 162 142"
        stroke="#b45309"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Tall ribbed saguaro cactus on left-center */}
      <path
        d="M 92 158 L 92 66 A 8 8 0 0 1 108 66 L 108 158 Z"
        fill="#16a34a"
        {...ST}
      />
      <path
        d="M 92 114 L 74 114 A 8 8 0 0 1 66 106 L 66 86 A 6 6 0 0 1 78 86 L 78 102 L 92 102"
        fill="#16a34a"
        {...ST}
      />
      <path
        d="M 108 104 L 124 104 A 8 8 0 0 0 132 96 L 132 76 A 6 6 0 0 0 120 76 L 120 92 L 108 92"
        fill="#16a34a"
        {...ST}
      />
      <line x1="100" y1="66" x2="100" y2="154" stroke="#15803d" strokeWidth="1.6" />
      {/* Smaller background saguaro on right */}
      <path
        d="M 226 138 L 226 92 A 5 5 0 0 1 236 92 L 236 138 Z"
        fill="#15803d"
        {...ST_THIN}
      />
      <path d="M 236 116 L 246 116 L 246 102" stroke="#15803d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 236 116 L 246 116 L 246 102" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'farmland': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Red barn & grain silo on horizon */}
      <rect x="242" y="42" width="18" height="44" fill="#cbd5e1" {...ST_THIN} />
      <path d="M 242 42 A 9 9 0 0 1 260 42 Z" fill="#94a3b8" {...ST_THIN} />
      <rect x="196" y="58" width="42" height="28" fill="#ef4444" {...ST} />
      <polygon points="192,60 206,44 228,44 242,60" fill="#b91c1c" {...ST} />
      <rect x="210" y="68" width="14" height="18" fill="#ffffff" {...ST_THIN} />
      <line x1="210" y1="68" x2="224" y2="86" stroke="#ef4444" strokeWidth="1.6" />
      <line x1="224" y1="68" x2="210" y2="86" stroke="#ef4444" strokeWidth="1.6" />
      {/* Cultivated perspective soil & crop rows */}
      <rect x="0" y="86" width="304" height="106" fill="#78350f" {...ST} />
      {[
        [-30, 60, 42, '#65a30d'],
        [42, 102, 108, '#92400e'],
        [108, 144, 168, '#84cc16'],
        [168, 186, 232, '#92400e'],
        [232, 228, 320, '#65a30d'],
      ].map(([bx1, tx, bx2, color], idx) => (
        <polygon
          key={idx}
          points={`${tx},86 ${tx + 36},86 ${bx2},192 ${bx1},192`}
          fill={color}
          stroke="#1e2f47"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      ))}
      {/* Neat green crop sprouts along rows */}
      {[106, 128, 152, 176].map((cy, i) => (
        <g key={cy}>
          <circle cx={142 - i * 4} cy={cy} r={3.5 + i * 0.8} fill="#22c55e" stroke="#14532d" strokeWidth="1.3" />
          <circle cx={68 - i * 10} cy={cy} r={3.5 + i * 0.8} fill="#22c55e" stroke="#14532d" strokeWidth="1.3" />
          <circle cx={246 + i * 8} cy={cy} r={3.5 + i * 0.8} fill="#22c55e" stroke="#14532d" strokeWidth="1.3" />
        </g>
      ))}
      {/* Tractor cultivating the farmland */}
      <g className="vv-anim-slide-right">
        <rect x="88" y="96" width="24" height="14" rx="3" fill="#2563eb" {...ST_THIN} />
        <rect x="90" y="86" width="14" height="12" rx="2" fill="#bae6fd" {...ST_THIN} />
        <line x1="108" y1="96" x2="108" y2="88" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="94" cy="112" r="8" fill="#1e293b" stroke="#fbbf24" strokeWidth="2.4" />
        <circle cx="110" cy="114" r="5.5" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'field (land)': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Drifting cloud */}
      <g className="vv-anim-wave">
        <rect x="188" y="28" width="62" height="15" rx="7.5" fill="#ffffff" />
      </g>
      {/* Distant treeline boundary along back of field */}
      <path
        d="M 0 92 Q 24 72 48 88 Q 76 68 106 88 Q 138 72 168 88 Q 202 70 234 88 Q 268 72 304 90 L 304 100 L 0 100 Z"
        fill="#15803d"
        {...ST_THIN}
      />
      {/* Open lush green enclosed field */}
      <rect x="0" y="94" width="304" height="98" fill="#4ade80" {...ST} />
      <path d="M 0 136 Q 152 122 304 138 L 304 192 L 0 192 Z" fill="#22c55e" opacity="0.55" />
      {/* Grass tufts inside the open field */}
      {[
        [68, 118],
        [146, 114],
        [226, 120],
        [108, 134],
        [194, 136],
      ].map(([gx, gy], idx) => (
        <path
          key={idx}
          d={`M ${gx - 5} ${gy} L ${gx - 7} ${gy - 6} M ${gx} ${gy} L ${gx} ${gy - 8} M ${gx + 5} ${gy} L ${gx + 7} ${gy - 6}`}
          stroke="#15803d"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ))}
      {/* Rustic wooden fence + farm gate enclosing the field */}
      <line x1="16" y1="150" x2="112" y2="150" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <line x1="16" y1="164" x2="112" y2="164" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <line x1="192" y1="150" x2="288" y2="150" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <line x1="192" y1="164" x2="288" y2="164" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      {/* Central farm gate */}
      <rect x="112" y="146" width="80" height="24" fill="none" stroke="#b47b4c" strokeWidth="3.5" />
      <line x1="112" y1="170" x2="192" y2="146" stroke="#b47b4c" strokeWidth="3" />
      <line x1="112" y1="158" x2="192" y2="158" stroke="#b47b4c" strokeWidth="2.6" />
      {[24, 68, 112, 192, 236, 280].map((px) => (
        <rect key={px} x={px - 4} y="140" width="8" height="36" rx="2" fill="#85532c" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  'forest': (uid) => (
    <VocabSvgCanvas bg="#dcfce7">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bbf7d0" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-bg)`} />
      {/* Sunbeams filtering through dense canopy */}
      <polygon points="88,0 124,0 168,172 118,172" fill="#fef08a" opacity="0.22" />
      <polygon points="184,0 212,0 254,172 216,172" fill="#fef08a" opacity="0.18" />
      {/* Background misty woodland silhouettes */}
      {[28, 72, 118, 166, 214, 262].map((tx) => (
        <polygon key={tx} points={`${tx},34 ${tx - 24},156 ${tx + 24},156`} fill="#15803d" opacity="0.45" />
      ))}
      {/* Forest floor */}
      <rect x="0" y="160" width="304" height="32" fill="#14532d" {...ST} />
      {/* Dense multi-layered pine & broadleaf forest */}
      {[
        [44, 26, 1.05, '#166534'],
        [102, 38, 0.92, '#15803d'],
        [156, 18, 1.12, '#16a34a'],
        [212, 34, 0.96, '#15803d'],
        [264, 24, 1.06, '#166534'],
      ].map(([cx, topY, sc, shade], idx) => (
        <g key={idx}>
          <rect x={cx - 5} y={128} width="10" height="40" rx="2" fill="#78350f" {...ST_THIN} />
          <polygon
            points={`${cx},${topY + 38} ${cx - 28 * sc},134 ${cx + 28 * sc},134`}
            fill={shade}
            {...ST}
          />
          <polygon
            points={`${cx},${topY + 18} ${cx - 23 * sc},104 ${cx + 23 * sc},104`}
            fill="#16a34a"
            {...ST}
          />
          <polygon
            points={`${cx},${topY} ${cx - 17 * sc},74 ${cx + 17 * sc},74`}
            fill="#22c55e"
            {...ST}
          />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'geographical features': () => (
    <VocabSvgCanvas bg="#eef5ff">
      <GroundShadow cx={146} cy={168} rx={108} ry={12} opacity={0.12} />
      {/* Isometric 3D terrain diorama cutaway block */}
      <g className="vv-box vv-anim-float">
        {/* Left earth cross-section slab */}
        <polygon points="34,122 146,162 146,178 34,138" fill="#92400e" {...ST} />
        {/* Right sea cross-section slab */}
        <polygon points="146,162 258,122 258,138 146,178" fill="#0369a1" {...ST} />
        {/* Top isometric surface: land + sea */}
        <polygon points="34,122 146,82 258,122 146,162" fill="#4ade80" {...ST} />
        {/* Sea corner on right half of diorama */}
        <polygon points="164,88 258,122 146,162 128,155" fill="#0ea5e9" {...ST_THIN} />
        {/* Sandy beach strip */}
        <polygon points="158,86 168,90 132,157 122,153" fill="#fde68a" />
        {/* Snow-capped mountain peak on diorama */}
        <polygon points="66,118 112,38 158,108" fill="#64748b" {...ST} />
        <polygon points="112,38 94,69 110,63 128,70" fill="#ffffff" {...ST_THIN} />
        {/* Flat plateau & green hill */}
        <polygon points="134,104 146,84 176,84 186,104" fill="#d97706" {...ST_THIN} />
        {/* Winding blue river flowing from mountain to sea */}
        <path
          d="M 118 96 C 128 112 114 124 144 136"
          stroke="#38bdf8"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Tiny offshore island */}
        <ellipse cx="204" cy="126" rx="11" ry="6" fill="#22c55e" stroke="#fde68a" strokeWidth="2" />
      </g>
      {/* Pure geometric compass rose badge (zero text) */}
      <circle cx="262" cy="40" r="20" fill="#ffffff" {...ST} />
      <polygon points="262,23 266,40 258,40" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.3" />
      <polygon points="262,57 266,40 258,40" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.3" />
      <polygon points="245,40 262,36 262,44" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.3" />
      <polygon points="279,40 262,36 262,44" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.3" />
      <circle cx="262" cy="40" r="2.5" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'grassland': (uid) => (
    <VocabSvgCanvas bg="#fef9c3">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
      </defs>
      <rect width="304" height="114" fill={`url(#${uid}-sky)`} />
      {/* Characteristic flat-topped savanna acacia silhouette on horizon */}
      <path d="M 226 114 L 226 88 L 214 78 M 226 92 L 238 80" stroke="#713f12" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="226" cy="76" rx="28" ry="8" fill="#3f6212" {...ST_THIN} />
      <ellipse cx="208" cy="80" rx="14" ry="5" fill="#4d7c0f" />
      {/* Wide open savanna grassland plain */}
      <rect x="0" y="114" width="304" height="78" fill="#a3e635" {...ST} />
      <rect x="0" y="138" width="304" height="54" fill="#84cc16" />
      {/* Tall swaying prairie grass clusters across the foreground */}
      {[28, 66, 106, 148, 190, 232, 272].map((gx, idx) => (
        <g
          key={gx}
          className="vv-pivot vv-anim-swing"
          style={{ transformOrigin: `${gx}px 186px` }}
        >
          <path
            d={`M ${gx - 10} 186 Q ${gx - 18} 152 ${gx - 14} 126 M ${gx} 188 Q ${gx + 4} 148 ${gx + 2} 118 M ${gx + 10} 186 Q ${gx + 18} 154 ${gx + 15} 130`}
            stroke={idx % 2 === 0 ? '#3f6212' : '#4d7c0f'}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <ellipse cx={gx + 2} cy="116" rx="2.6" ry="6" fill="#eab308" />
          <ellipse cx={gx - 14} cy="124" rx="2.2" ry="5" fill="#ca8a04" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'hedge': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Stone garden walkway */}
      <rect x="0" y="150" width="304" height="42" fill="#e2e8f0" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#94a3b8" strokeWidth="2" />
      {[42, 108, 178, 246].map((sx) => (
        <rect key={sx} x={sx - 20} y="160" width="44" height="18" rx="6" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
      ))}
      <GroundShadow cx={152} cy={156} rx={126} ry={9} opacity={0.14} />
      {/* Manicured 3D leafy green hedge wall */}
      {/* Top trimmed face */}
      <polygon
        points="28,74 46,56 276,56 258,74"
        fill="#4ade80"
        {...ST}
      />
      {/* Right shaded end face */}
      <polygon
        points="258,74 276,56 276,140 258,154"
        fill="#15803d"
        {...ST}
      />
      {/* Front dense foliage face */}
      <rect
        x="28"
        y="74"
        width="230"
        height="80"
        rx="6"
        fill="#16a34a"
        {...ST}
      />
      {/* Leafy cluster textures across the hedge */}
      {[48, 86, 124, 162, 200, 236].map((lx, i) => (
        <g key={lx}>
          <path
            d={`M ${lx - 10} 96 A 10 9 0 0 1 ${lx + 10} 96`}
            stroke="#86efac"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d={`M ${lx - 6} 122 A 11 9 0 0 1 ${lx + 14} 122`}
            stroke="#4ade80"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d={`M ${lx - 12} 142 A 9 8 0 0 1 ${lx + 6} 142`}
            stroke="#14532d"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {i % 2 === 0 && <circle cx={lx + 4} cy="86" r="3" fill="#bbf7d0" />}
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'landscape': (uid) => (
    <VocabSvgCanvas bg="#fef3c7">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="55%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fca5a5" />
        </linearGradient>
      </defs>
      <rect width="304" height="148" fill={`url(#${uid}-sky)`} />
      <circle cx="196" cy="54" r="18" fill="#fef08a" stroke="#f59e0b" strokeWidth="2" />
      {/* Distant purple-indigo mountain vista */}
      <path
        d="M 0 112 L 54 62 L 106 96 L 164 56 L 218 98 L 268 72 L 304 98 L 304 148 L 0 148 Z"
        fill="#6366f1"
        opacity="0.7"
      />
      {/* Midground emerald rolling hills + reflective river */}
      <path d="M 0 124 Q 94 92 186 118 T 304 108 L 304 162 L 0 162 Z" fill="#10b981" {...ST} />
      <path
        d="M 186 118 C 164 128 196 138 172 156 L 146 156 C 172 138 148 128 174 118 Z"
        fill="#fde68a"
        stroke="#047857"
        strokeWidth="1.5"
      />
      {/* Cypress silhouettes */}
      <ellipse cx="58" cy="108" rx="6" ry="16" fill="#065f46" {...ST_THIN} />
      <ellipse cx="74" cy="114" rx="5" ry="13" fill="#065f46" {...ST_THIN} />
      {/* Scenic overlook wooden railing in foreground */}
      <rect x="0" y="152" width="304" height="40" fill="#064e3b" opacity="0.25" />
      {[36, 114, 190, 268].map((px) => (
        <rect key={px} x={px - 5} y="150" width="10" height="42" rx="2" fill="#85532c" {...ST} />
      ))}
      <rect x="0" y="150" width="304" height="10" fill="#b47b4c" {...ST} />
      <rect x="0" y="170" width="304" height="7" fill="#9a6338" {...ST_THIN} />
      {/* Panoramic vista viewfinder corners */}
      <path
        d="M 18 32 L 18 18 L 34 18 M 270 18 L 286 18 L 286 32 M 18 126 L 18 140 L 34 140 M 270 140 L 286 140 L 286 126"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'meadow': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Sunny meadow hills */}
      <path d="M 0 106 Q 88 82 184 98 T 304 90 L 304 192 L 0 192 Z" fill="#4ade80" {...ST} />
      <path d="M 0 136 Q 134 116 304 134 L 304 192 L 0 192 Z" fill="#22c55e" />
      {/* Vibrant wildflowers blanketing the meadow */}
      {[
        [32, 128, '#ef4444', 5.5],
        [58, 152, '#ffffff', 6.5],
        [82, 118, '#fbbf24', 5],
        [98, 168, '#a855f7', 6.5],
        [124, 136, '#ec4899', 6],
        [148, 114, '#ffffff', 5],
        [158, 162, '#ef4444', 7],
        [186, 126, '#fbbf24', 5.5],
        [204, 154, '#ffffff', 6.5],
        [232, 116, '#a855f7', 5],
        [248, 166, '#fbbf24', 6.5],
        [274, 138, '#ef4444', 6],
        [44, 174, '#fbbf24', 6],
        [218, 178, '#ec4899', 6],
      ].map(([fx, fy, petal, r], idx) => (
        <g key={idx}>
          <line x1={fx} y1={fy} x2={fx} y2={fy + 14} stroke="#15803d" strokeWidth="2" strokeLinecap="round" />
          <circle cx={fx - r * 0.65} cy={fy} r={r * 0.58} fill={petal} />
          <circle cx={fx + r * 0.65} cy={fy} r={r * 0.58} fill={petal} />
          <circle cx={fx} cy={fy - r * 0.65} r={r * 0.58} fill={petal} />
          <circle cx={fx} cy={fy + r * 0.65} r={r * 0.58} fill={petal} />
          <circle cx={fx} cy={fy} r={r * 0.42} fill={petal === '#fbbf24' ? '#92400e' : '#fbbf24'} />
        </g>
      ))}
      {/* Fluttering meadow butterflies */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="106" cy="64" rx="7" ry="5" transform="rotate(-25 106 64)" fill="#f97316" stroke="#1e2f47" strokeWidth="1.5" />
        <ellipse cx="116" cy="64" rx="7" ry="5" transform="rotate(25 116 64)" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
        <line x1="111" y1="58" x2="111" y2="70" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <ellipse cx="210" cy="52" rx="6" ry="4.5" transform="rotate(-25 210 52)" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.5" />
        <ellipse cx="219" cy="52" rx="6" ry="4.5" transform="rotate(25 219 52)" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.5" />
        <line x1="214.5" y1="47" x2="214.5" y2="57" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'oasis': () => (
    <VocabSvgCanvas bg="#fef3c7">
      {/* Surrounding dry golden desert dunes */}
      <path d="M 0 108 Q 76 74 156 98 T 304 86 L 304 192 L 0 192 Z" fill="#fcd34d" {...ST_THIN} />
      <path d="M 0 132 Q 92 114 204 128 T 304 120 L 304 192 L 0 192 Z" fill="#f59e0b" {...ST} />
      {/* Lush green grass ring amidst the sand */}
      <ellipse cx="152" cy="146" rx="92" ry="28" fill="#22c55e" {...ST} />
      {/* Crystal-clear turquoise spring pool */}
      <ellipse cx="152" cy="147" rx="68" ry="18" fill="#06b6d4" {...ST} />
      <ellipse cx="152" cy="146" rx="52" ry="12" fill="#38bdf8" />
      <g className="vv-anim-wave">
        <line x1="126" y1="145" x2="164" y2="145" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="144" y1="152" x2="178" y2="152" stroke="#e0f2fe" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={116} cy={144} r={6} fill="#ffffff" className="vv-anim-twinkle" />
      {/* Curving oasis date palm trees */}
      {/* Left palm */}
      <path d="M 88 138 Q 72 96 92 56" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />
      <path d="M 88 138 Q 72 96 92 56" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M 92 56 Q 62 48 54 66 M 92 56 Q 68 34 58 44 M 92 56 Q 94 28 112 34 M 92 56 Q 118 44 124 62 M 92 56 Q 108 64 114 78"
        stroke="#16a34a"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Right palm */}
      <path d="M 214 136 Q 228 98 208 62" stroke="#85532c" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 214 136 Q 228 98 208 62" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M 208 62 Q 182 54 176 70 M 208 62 Q 192 36 178 44 M 208 62 Q 214 34 232 42 M 208 62 Q 236 52 242 68"
        stroke="#15803d"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  'polar region': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <rect width="304" height="110" fill={`url(#${uid}-sky)`} />
      {/* Shimmering polar aurora borealis ribbons */}
      <g className="vv-anim-wave">
        <path
          d="M 18 48 Q 84 20 152 44 T 286 34"
          stroke="#34d399"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.48"
        />
        <path
          d="M 32 62 Q 98 36 168 58 T 278 48"
          stroke="#2dd4bf"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>
      <StarFourPoint cx={54} cy={26} r={5} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={246} cy={22} r={4.5} fill="#bae6fd" className="vv-anim-twinkle-2" />
      {/* Distant snow-covered icy peaks */}
      <polygon points="0,110 42,76 86,110 132,68 184,110 238,80 304,110" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.6" />
      {/* Frigid dark polar ocean */}
      <rect x="0" y="110" width="304" height="82" fill="#172554" />
      <line x1="0" y1="110" x2="304" y2="110" stroke="#60a5fa" strokeWidth="1.8" />
      {/* Floating flat white pack-ice floes */}
      <g>
        <polygon points="18,144 46,134 108,138 118,150 68,158 22,152" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="22,152 68,158 118,150 118,157 68,165 22,159" fill="#7dd3fc" stroke="#1e2f47" strokeWidth="1.8" />

        <polygon points="154,128 206,122 278,130 264,146 172,144" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="172,144 264,146 278,130 278,137 264,153 172,151" fill="#7dd3fc" stroke="#1e2f47" strokeWidth="1.8" />

        <polygon points="94,168 148,162 212,170 196,182 108,182" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
      </g>
      {/* Drifting polar snow */}
      <circle cx="96" cy="72" r="2.6" fill="#ffffff" className="vv-box vv-anim-snow" />
      <circle cx="204" cy="64" r="2.4" fill="#ffffff" className="vv-box vv-anim-snow-2" />
    </VocabSvgCanvas>
  ),

  'rain forest / rainforest': (uid) => (
    <VocabSvgCanvas bg="#d1fae5">
      <defs>
        <linearGradient id={`${uid}-mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a7f3d0" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-mist)`} />
      {/* Background tall jungle canopy trunks & hanging liana vines */}
      <rect x="64" y="0" width="16" height="192" fill="#422006" opacity="0.65" />
      <rect x="224" y="0" width="18" height="192" fill="#422006" opacity="0.65" />
      <path
        d="M 118 0 Q 108 54 124 98 M 184 0 Q 196 46 178 92 M 148 0 Q 156 38 146 74"
        stroke="#15803d"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Rising humid jungle mist */}
      <g className="vv-box vv-anim-steam">
        <rect x="86" y="114" width="132" height="16" rx="8" fill="#ecfdf5" opacity="0.38" />
      </g>
      {/* Lush oversized tropical palm & broadleaf foliage */}
      <path d="M 0 36 Q 68 22 114 68 Q 52 64 0 82 Z" fill="#15803d" {...ST} />
      <path d="M 304 32 Q 232 20 190 66 Q 248 64 304 80 Z" fill="#15803d" {...ST} />
      {/* Foreground giant tropical leaves */}
      <path d="M -8 192 Q 22 108 98 118 Q 74 168 18 192 Z" fill="#22c55e" {...ST} />
      <line x1="8" y1="184" x2="84" y2="124" stroke="#14532d" strokeWidth="2.2" />
      <path d="M 312 192 Q 282 106 204 118 Q 228 168 286 192 Z" fill="#16a34a" {...ST} />
      <line x1="296" y1="184" x2="218" y2="124" stroke="#14532d" strokeWidth="2.2" />
      {/* Vibrant scarlet tropical bromeliad flower in center foreground */}
      <path d="M 130 192 Q 152 146 174 192 Z" fill="#15803d" {...ST_THIN} />
      <path
        d="M 152 132 L 164 156 L 152 150 L 140 156 Z M 136 142 L 152 154 L 142 164 Z M 168 142 L 152 154 L 162 164 Z"
        fill="#ef4444"
        stroke="#991b1b"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="152" cy="148" r="4" fill="#fbbf24" />
      {/* Falling tropical rain */}
      <g stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round">
        <line x1="92" y1="34" x2="84" y2="50" className="vv-anim-rain" />
        <line x1="156" y1="26" x2="148" y2="42" className="vv-anim-rain-2" />
        <line x1="214" y1="38" x2="206" y2="54" className="vv-anim-rain-3" />
        <line x1="124" y1="78" x2="116" y2="94" className="vv-anim-rain-3" />
        <line x1="186" y1="74" x2="178" y2="90" className="vv-anim-rain" />
      </g>
    </VocabSvgCanvas>
  ),

  'swamp': () => (
    <VocabSvgCanvas bg="#d9f99d">
      {/* Hazy marsh horizon */}
      <rect width="304" height="114" fill="#ecfccb" />
      {/* Murky olive-teal swamp water */}
      <rect x="0" y="114" width="304" height="78" fill="#115e59" {...ST} />
      <rect x="0" y="138" width="304" height="54" fill="#134e4a" />
      {/* Gnarled cypress / mangrove trees standing in the water with arched roots */}
      {/* Left cypress */}
      <path
        d="M 52 136 Q 66 112 66 24 L 80 24 Q 80 112 96 136 L 84 136 Q 73 118 73 136 Z"
        fill="#57534e"
        {...ST}
      />
      <path d="M 68 48 L 36 32 M 78 54 L 114 38" stroke="#57534e" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="72" cy="26" rx="46" ry="14" fill="#3f6212" {...ST} />
      {/* Hanging Spanish moss strands */}
      <path
        d="M 44 38 L 44 66 M 56 36 L 56 60 M 98 40 L 98 68 M 110 42 L 110 62"
        stroke="#84cc16"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Right mangrove roots */}
      <path
        d="M 218 142 Q 232 114 232 42 L 244 42 Q 244 114 260 142"
        fill="#44403c"
        {...ST}
      />
      <path d="M 228 118 Q 208 124 206 144 M 248 118 Q 268 124 270 144" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="238" cy="40" rx="36" ry="12" fill="#4d7c0f" {...ST} />
      {/* Cattails / marsh reeds + lily pads */}
      {[142, 156, 170].map((rx, i) => (
        <g key={rx}>
          <line x1={rx} y1={154} x2={rx + (i - 1) * 3} y2={98} stroke="#4d7c0f" strokeWidth="2.2" strokeLinecap="round" />
          <rect x={rx + (i - 1) * 3 - 3} y="102" width="6" height="16" rx="3" fill="#78350f" />
        </g>
      ))}
      <ellipse cx="116" cy="162" rx="16" ry="5" fill="#65a30d" stroke="#1e2f47" strokeWidth="1.4" />
      <ellipse cx="196" cy="170" rx="18" ry="5.5" fill="#65a30d" stroke="#1e2f47" strokeWidth="1.4" />
      {/* Eerie marsh mist drifting across water */}
      <g className="vv-anim-wave">
        <rect x="34" y="122" width="96" height="9" rx="4.5" fill="#ecfccb" opacity="0.45" />
      </g>
      <g className="vv-anim-wave-delay">
        <rect x="166" y="144" width="102" height="9" rx="4.5" fill="#ecfccb" opacity="0.4" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 2: Rivers, lakes, and waterfalls (7 terms)
     ------------------------------------------------------------------------ */

  'geyser': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Billowing white steam clouds around the erupting jet */}
      <g className="vv-box vv-anim-steam">
        <circle cx="128" cy="54" r="18" fill="#ffffff" opacity="0.88" />
        <circle cx="176" cy="48" r="20" fill="#ffffff" opacity="0.88" />
        <circle cx="152" cy="34" r="22" fill="#f8fafc" opacity="0.92" />
      </g>
      <g className="vv-box vv-anim-steam-2">
        <circle cx="120" cy="88" r="14" fill="#ffffff" opacity="0.78" />
        <circle cx="184" cy="84" r="15" fill="#ffffff" opacity="0.78" />
      </g>
      {/* Geothermal rocky ground & mineral sinter mound */}
      <rect x="0" y="148" width="304" height="44" fill="#d6d3d1" {...ST} />
      <ellipse cx="152" cy="162" rx="82" ry="16" fill="#f59e0b" opacity="0.55" />
      <ellipse cx="152" cy="160" rx="64" ry="12" fill="#06b6d4" {...ST_THIN} />
      {/* High-pressure vertical boiling water column */}
      <g className="vv-box vv-anim-grow">
        <path
          d="M 138 158 L 128 38 Q 152 22 176 38 L 166 158 Z"
          fill="#38bdf8"
          stroke="#0284c7"
          strokeWidth="2"
        />
        <path
          d="M 144 158 L 138 42 Q 152 30 166 42 L 160 158 Z"
          fill="#ffffff"
        />
      </g>
      {/* Splashing hot droplets */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="108" cy="64" r="3.5" fill="#38bdf8" />
        <circle cx="196" cy="58" r="3.5" fill="#38bdf8" />
        <circle cx="114" cy="112" r="3" fill="#0ea5e9" />
        <circle cx="190" cy="108" r="3" fill="#0ea5e9" />
      </g>
      {/* Rocky geothermal vent rim */}
      <path
        d="M 106 164 L 122 148 L 140 154 L 164 154 L 182 148 L 198 164 Z"
        fill="#78716c"
        {...ST}
      />
    </VocabSvgCanvas>
  ),

  'lake': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Distant mountain reflected in the lake */}
      <polygon points="88,82 152,26 216,82" fill="#64748b" {...ST} />
      <polygon points="152,26 134,48 152,43 170,48" fill="#ffffff" {...ST_THIN} />
      {/* Forested hills completely encircling the inland lake */}
      <rect x="0" y="80" width="304" height="112" fill="#22c55e" {...ST} />
      {[34, 56, 78, 226, 248, 270].map((tx) => (
        <polygon key={tx} points={`${tx},60 ${tx - 10},84 ${tx + 10},84`} fill="#15803d" {...ST_THIN} />
      ))}
      {/* Large calm oval inland lake */}
      <ellipse cx="152" cy="130" rx="122" ry="40" fill="#fde68a" {...ST_THIN} />
      <ellipse cx="152" cy="130" rx="116" ry="36" fill="#0ea5e9" {...ST} />
      {/* Subtle mountain reflection & calm water shimmer */}
      <polygon points="122,98 152,132 182,98" fill="#bae6fd" opacity="0.32" />
      <g className="vv-anim-wave">
        <line x1="98" y1="122" x2="144" y2="122" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" />
        <line x1="158" y1="138" x2="206" y2="138" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Small wooden lakeside dock + rowboat */}
      <polygon points="48,144 82,136 88,142 54,152" fill="#b47b4c" {...ST_THIN} />
      <g className="vv-box vv-anim-float">
        <path d="M 88 144 L 110 144 L 106 151 L 92 151 Z" fill="#ef4444" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'pond': () => (
    <VocabSvgCanvas bg="#dcfce7">
      {/* Intimate grassy garden bank */}
      <rect width="304" height="192" fill="#86efac" />
      {/* Cattails / pond reeds */}
      <line x1="56" y1="92" x2="52" y2="38" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="49" y="44" width="6" height="18" rx="3" fill="#78350f" />
      <line x1="66" y1="94" x2="68" y2="48" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="65" y="54" width="6" height="16" rx="3" fill="#78350f" />
      <line x1="246" y1="96" x2="250" y2="46" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="247" y="52" width="6" height="17" rx="3" fill="#78350f" />
      {/* Enclosed garden pond water */}
      <ellipse cx="152" cy="116" rx="104" ry="50" fill="#0d9488" {...ST} />
      <ellipse cx="152" cy="116" rx="92" ry="42" fill="#14b8a6" />
      {/* Smooth garden border pebbles around the pond */}
      {[56, 86, 122, 184, 218, 248].map((px, idx) => (
        <ellipse
          key={px}
          cx={px}
          cy={idx < 3 ? 72 - (idx % 2) * 5 : 162 - (idx % 2) * 5}
          rx="12"
          ry="6"
          fill="#94a3b8"
          {...ST_THIN}
        />
      ))}
      {/* Concentric water ripple ring */}
      <ellipse
        cx="164"
        cy="118"
        rx="28"
        ry="12"
        fill="none"
        stroke="#99f6e4"
        strokeWidth="1.8"
        className="vv-box vv-anim-pulse-ring"
      />
      {/* Notched green lily pads + pink lotus + cute green frog */}
      <path d="M 164 118 L 184 113 A 22 11 0 1 1 180 109 Z" fill="#22c55e" {...ST_THIN} />
      {/* Blooming pink lotus flower */}
      <path
        d="M 164 104 L 172 114 L 164 118 L 156 114 Z M 152 108 L 164 118 L 156 120 Z M 176 108 L 164 118 L 172 120 Z"
        fill="#f472b6"
        stroke="#be185d"
        strokeWidth="1.4"
      />
      {/* Second lily pad with frog */}
      <path d="M 106 126 L 126 122 A 22 11 0 1 1 122 118 Z" fill="#22c55e" {...ST_THIN} />
      <ellipse cx="104" cy="121" rx="9" ry="7" fill="#16a34a" {...ST_THIN} />
      <circle cx="100" cy="114" r="3" fill="#4ade80" {...ST_THIN} />
      <circle cx="108" cy="114" r="3" fill="#4ade80" {...ST_THIN} />
      <circle cx="100" cy="114" r="1.2" fill="#1e2f47" />
      <circle cx="108" cy="114" r="1.2" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'rapids': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Sloping rocky gorge banks */}
      <polygon points="0,34 156,74 304,116 304,0 0,0" fill="#bbf7d0" />
      <polygon points="184,34 174,60 194,60" fill="#15803d" {...ST_THIN} />
      <polygon points="222,46 212,72 232,72" fill="#166534" {...ST_THIN} />
      {/* Turbulent whitewater chute sloping swiftly downhill */}
      <polygon
        points="0,46 304,114 304,192 0,136"
        fill="#0284c7"
        {...ST}
      />
      <polygon points="0,66 304,132 304,174 0,114" fill="#06b6d4" />
      {/* Dark wet river boulders sticking out of the torrent */}
      {[
        [76, 98, 20, 13],
        [154, 126, 24, 15],
        [234, 144, 20, 13],
      ].map(([bx, by, rx, ry], idx) => (
        <g key={idx}>
          <ellipse cx={bx} cy={by} rx={rx} ry={ry} fill="#334155" {...ST} />
          <path
            d={`M ${bx - rx - 6} ${by + 4} Q ${bx} ${by + ry + 10} ${bx + rx + 12} ${by + 6}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* Fast rushing whitewater foam streaks & spray */}
      <g className="vv-anim-slide-right">
        <path d="M 24 72 Q 52 78 78 86" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <path d="M 102 104 Q 132 112 162 118" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 184 128 Q 214 136 248 142" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-bounce">
        <circle cx="96" cy="84" r="3.5" fill="#ffffff" />
        <circle cx="178" cy="108" r="4" fill="#ffffff" />
        <circle cx="256" cy="128" r="3.5" fill="#ffffff" />
      </g>
      {/* Foreground rocky river bank */}
      <polygon points="0,132 142,168 238,192 0,192" fill="#64748b" {...ST} />
    </VocabSvgCanvas>
  ),

  'river': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Distant hills */}
      <path d="M 0 64 Q 82 38 168 58 T 304 48 L 304 72 L 0 72 Z" fill="#86efac" {...ST_THIN} />
      {/* Green landscape */}
      <rect x="0" y="64" width="304" height="128" fill="#4ade80" {...ST} />
      {/* Sandy riverbanks framing the wide S-curving river */}
      <path
        d="M 164 64 C 138 78 78 86 84 110 C 90 132 214 134 218 158 C 220 172 198 184 188 192 L 54 192 C 74 176 154 166 150 150 C 146 134 46 128 52 102 C 58 78 128 74 150 64 Z"
        fill="#fde68a"
        stroke="#ca8a04"
        strokeWidth="1.6"
      />
      {/* Wide meandering blue river */}
      <path
        d="M 160 64 C 134 78 84 86 90 110 C 96 132 208 134 212 158 C 214 172 192 184 182 192 L 64 192 C 84 176 160 166 156 150 C 152 134 54 128 60 102 C 66 78 132 74 152 64 Z"
        fill="#0ea5e9"
        {...ST}
      />
      {/* Flowing river current lines */}
      <g className="vv-anim-wave">
        <path d="M 74 104 Q 82 114 104 120" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 168 148 Q 186 156 178 168" stroke="#bae6fd" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 114 178 Q 138 174 156 182" stroke="#e0f2fe" strokeWidth="2.8" strokeLinecap="round" />
      </g>
      {/* Riverside trees */}
      <circle cx="236" cy="96" r="12" fill="#16a34a" {...ST} />
      <circle cx="256" cy="104" r="10" fill="#15803d" {...ST} />
      <circle cx="34" cy="148" r="13" fill="#16a34a" {...ST} />
    </VocabSvgCanvas>
  ),

  'stream': () => (
    <VocabSvgCanvas bg="#dcfce7">
      {/* Lush mossy woodland banks occupying left & right */}
      <rect width="304" height="192" fill="#4ade80" />
      <path d="M 0 0 L 118 0 Q 86 96 104 192 L 0 192 Z" fill="#22c55e" />
      <path d="M 304 0 L 186 0 Q 214 96 196 192 L 304 192 Z" fill="#22c55e" />
      {/* Narrow, shallow woodland brook / stream */}
      <path
        d="M 138 0 C 122 48 164 96 132 144 C 122 162 126 178 122 192 L 174 192 C 178 176 172 158 182 140 C 208 92 168 46 178 0 Z"
        fill="#7dd3fc"
        {...ST}
      />
      {/* Submerged pebbles visible through shallow clear water */}
      <circle cx="152" cy="48" r="4" fill="#38bdf8" />
      <circle cx="164" cy="156" r="5" fill="#38bdf8" />
      <circle cx="144" cy="172" r="4" fill="#38bdf8" />
      {/* Flat grey stepping stones crossing the narrow stream */}
      {[124, 146, 168, 188].map((sx, idx) => (
        <ellipse
          key={sx}
          cx={sx}
          cy={98 + (idx % 2) * 6}
          rx="9.5"
          ry="6.5"
          fill="#cbd5e1"
          {...ST}
        />
      ))}
      {/* Delicate babbling brook ripples */}
      <g className="vv-anim-wave">
        <path d="M 146 32 Q 156 28 164 32" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        <path d="M 146 132 Q 158 128 168 132" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Woodland ferns & bank pebbles */}
      <ellipse cx="96" cy="64" rx="10" ry="6" fill="#94a3b8" {...ST_THIN} />
      <ellipse cx="204" cy="148" rx="11" ry="6.5" fill="#94a3b8" {...ST_THIN} />
      <path d="M 68 146 Q 52 130 44 138 M 68 146 Q 58 122 68 120 M 68 146 Q 82 128 88 136" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 234 58 Q 222 40 214 48 M 234 58 Q 234 36 244 36 M 234 58 Q 250 44 256 52" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'waterfall': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Upper river feeding the waterfall */}
      <rect x="96" y="24" width="112" height="18" fill="#0ea5e9" {...ST_THIN} />
      {/* Steep rocky cliff walls on Left & Right */}
      <polygon points="0,24 114,24 118,156 0,156" fill="#475569" {...ST} />
      <polygon points="190,24 304,24 304,156 186,156" fill="#334155" {...ST} />
      {/* Green foliage on cliff tops */}
      <path d="M 0 24 Q 34 10 68 24 Q 92 14 114 24 Z" fill="#22c55e" {...ST} />
      <path d="M 190 24 Q 218 12 248 24 Q 278 10 304 24 Z" fill="#16a34a" {...ST} />
      {/* Plunge pool at bottom */}
      <rect x="0" y="152" width="304" height="40" fill="#0284c7" {...ST} />
      {/* Tall vertical curtain of plunging water */}
      <rect x="114" y="26" width="76" height="130" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
      <g className="vv-anim-slide-down">
        <line x1="128" y1="42" x2="128" y2="82" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <line x1="152" y1="58" x2="152" y2="108" stroke="#e0f2fe" strokeWidth="5" strokeLinecap="round" />
        <line x1="174" y1="38" x2="174" y2="88" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <line x1="140" y1="102" x2="140" y2="138" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* Subtle mist rainbow arc */}
      <path d="M 88 152 A 64 48 0 0 1 216 152" stroke="#ef4444" strokeWidth="3" opacity="0.45" />
      <path d="M 93 152 A 59 44 0 0 1 211 152" stroke="#fbbf24" strokeWidth="3" opacity="0.45" />
      <path d="M 98 152 A 54 40 0 0 1 206 152" stroke="#22c55e" strokeWidth="3" opacity="0.45" />
      {/* Billowing white spray clouds at the base */}
      <g className="vv-box vv-anim-steam">
        <circle cx="122" cy="152" r="15" fill="#ffffff" opacity="0.92" />
        <circle cx="152" cy="148" r="18" fill="#ffffff" opacity="0.95" />
        <circle cx="182" cy="152" r="15" fill="#ffffff" opacity="0.92" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 3: Coasts, oceans, and ice (9 terms)
     ------------------------------------------------------------------------ */

  'beach': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={58} cy={36} r={16} rayLen={6} />
      {/* Turquoise ocean surf on left */}
      <rect x="0" y="72" width="304" height="120" fill="#06b6d4" />
      <line x1="0" y1="72" x2="304" y2="72" stroke="#0284c7" strokeWidth="2" />
      {/* Warm golden sandy beach sweeping diagonally across right & foreground */}
      <path
        d="M 164 72 C 138 106 88 136 0 162 L 0 192 L 304 192 L 304 72 Z"
        fill="#fde68a"
        {...ST}
      />
      {/* Animated lacy white surf foam washing onto the sand */}
      <g className="vv-anim-wave">
        <path
          d="M 156 72 C 130 106 80 136 -6 162"
          stroke="#ffffff"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 134 78 C 110 104 68 128 8 148"
          stroke="#bae6fd"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      {/* Beach towel + striped umbrella */}
      <polygon points="184,142 238,132 254,154 198,166" fill="#38bdf8" {...ST_THIN} />
      <GroundShadow cx={218} cy={138} rx="26" ry="6" opacity={0.14} />
      <line x1="224" y1="84" x2="212" y2="144" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 184 88 A 42 32 0 0 1 264 98 Z" fill="#ef4444" {...ST} />
      <path d="M 204 74 A 24 28 0 0 1 244 78 L 224 93 Z" fill="#ffffff" {...ST_THIN} />
      {/* Coral starfish on the sand */}
      <polygon
        points="132,162 135,169 143,169 137,174 139,181 132,177 125,181 127,174 121,169 129,169"
        fill="#f97316"
        stroke="#9a3412"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'coast': () => (
    <VocabSvgCanvas bg="#0ea5e9">
      {/* Deep azure coastal sea filling right side */}
      <rect width="304" height="192" fill="#0284c7" />
      {/* Animated surf ribbons hugging the curving coastline */}
      <g className="vv-anim-wave">
        <path
          d="M 118 0 C 148 28 192 48 186 78 C 180 108 118 112 126 144 C 132 168 176 176 190 192"
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 112 0 C 142 28 186 48 180 78 C 174 108 112 112 120 144 C 126 168 170 176 184 192"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      {/* Rocky cliff rim + curving green coastal land with headlands & coves */}
      <path
        d="M 0 0 L 108 0 C 138 28 182 48 176 78 C 170 108 108 112 116 144 C 122 168 166 176 180 192 L 0 192 Z"
        fill="#a8a29e"
        {...ST}
      />
      <path
        d="M 0 0 L 98 0 C 128 28 172 48 166 78 C 160 108 98 112 106 144 C 112 168 156 176 170 192 L 0 192 Z"
        fill="#22c55e"
        {...ST}
      />
      {/* Red-and-white lighthouse on the coastal headland */}
      <g className="vv-box vv-anim-rays">
        <polygon points="154,50 208,34 208,66" fill="#fef08a" opacity="0.45" />
      </g>
      <polygon points="146,78 150,50 158,50 162,78" fill="#ffffff" {...ST_THIN} />
      <polygon points="148,66 149,56 159,56 160,66" fill="#ef4444" />
      <rect x="150" y="44" width="8" height="6" fill="#fef08a" {...ST_THIN} />
      <polygon points="148,44 154,38 160,44" fill="#ef4444" {...ST_THIN} />
      {/* Tiny sailboat offshore */}
      <g className="vv-box vv-anim-float">
        <polygon points="244,126 244,106 256,124" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.4" />
        <path d="M 236 126 L 258 126 L 254 132 L 240 132 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'glacier': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Dark jagged alpine valley walls */}
      <polygon points="0,156 0,34 52,18 118,86 84,156" fill="#334155" {...ST} />
      <polygon points="304,156 304,38 252,20 186,86 220,156" fill="#1e293b" {...ST} />
      {/* Massive slow-moving river of compressed blue-white glacier ice */}
      <path
        d="M 124 44 L 180 44 C 186 78 206 108 228 134 L 228 158 L 76 158 L 76 134 C 98 108 118 78 124 44 Z"
        fill="#f8fafc"
        {...ST}
      />
      {/* Vertical icy terminus cliff wall */}
      <polygon
        points="76,134 104,128 132,136 156,126 184,136 208,128 228,134 228,158 76,158"
        fill="#7dd3fc"
        {...ST}
      />
      {/* Glacial crevasses & flow moraine lines */}
      <path
        d="M 138 56 Q 134 88 112 122 M 166 56 Q 170 88 192 122 M 126 84 L 146 88 M 160 102 L 184 98 M 114 112 L 138 116"
        stroke="#0284c7"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Cold fjord water + calved ice chunks */}
      <rect x="0" y="156" width="304" height="36" fill="#0c4a6e" {...ST} />
      <g className="vv-box vv-anim-float">
        <polygon points="106,174 116,166 132,170 128,178 108,178" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="1.5" />
        <polygon points="184,178 194,170 208,174 204,181 186,181" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'high tide': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Lunar tidal pull in twilight sky */}
      <CrescentMoon cx={248} cy={36} r={17} />
      <StarFourPoint cx={188} cy={28} r={4.5} fill="#fef08a" className="vv-anim-twinkle" />
      {/* Coastal cliff & wooden pier pilings (same reference landmarks as low tide) */}
      <polygon points="0,58 56,58 74,192 0,192" fill="#57534e" {...ST} />
      <rect x="44" y="64" width="112" height="9" rx="2" fill="#b47b4c" {...ST} />
      <rect x="78" y="73" width="11" height="119" fill="#85532c" {...ST} />
      <rect x="130" y="73" width="11" height="119" fill="#85532c" {...ST} />
      {/* HIGH risen ocean water submerging the pilings up near the pier deck (y=86) */}
      <rect x="58" y="86" width="246" height="106" fill="#0284c7" opacity="0.9" />
      <g className="vv-anim-wave">
        <path
          d="M 56 86 Q 78 78 100 86 T 144 86 T 188 86 T 232 86 T 276 86 T 312 86 L 312 98 L 56 98 Z"
          fill="#38bdf8"
          stroke="#bae6fd"
          strokeWidth="2"
        />
      </g>
      <line x1="158" y1="86" x2="288" y2="86" stroke="#fde047" strokeWidth="2.2" strokeDasharray="5 4" />
      {/* Focal upward arrow showing risen high tide */}
      <g className="vv-anim-slide-up">
        <DirectionArrow x1={222} y1={154} x2={222} y2={98} color="#fde047" width={3.6} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  'iceberg': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-deep`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#082f49" />
        </linearGradient>
      </defs>
      {/* Split ocean cross-section below y=76 */}
      <rect x="0" y="76" width="304" height="116" fill={`url(#${uid}-deep)`} />
      {/* Floating iceberg: ~20% white tip above water, ~80% massive cyan-blue mass submerged */}
      <g className="vv-box vv-anim-float">
        {/* Submerged 80% ice hull */}
        <polygon
          points="110,76 78,108 92,152 146,178 206,158 226,112 194,76"
          fill="#38bdf8"
          stroke="#0c4a6e"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon points="152,76 146,178 206,158 226,112 194,76" fill="#0ea5e9" />
        <polygon points="110,76 152,76 132,126 92,152 78,108" fill="#7dd3fc" opacity="0.65" />
        {/* Above-water 20% snowy white tip */}
        <polygon
          points="110,76 126,44 148,26 172,40 194,76"
          fill="#ffffff"
          {...ST}
        />
        <polygon points="148,26 154,76 194,76 172,40" fill="#bae6fd" {...ST_THIN} />
      </g>
      {/* Crisp ocean waterline across the split view */}
      <g className="vv-anim-wave">
        <path
          d="M -8 76 Q 18 71 44 76 T 96 76 T 148 76 T 200 76 T 252 76 T 312 76"
          stroke="#bae6fd"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'island': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* 360-degree surrounding open sea */}
      <rect x="0" y="62" width="304" height="130" fill="#0284c7" />
      <line x1="0" y1="62" x2="304" y2="62" stroke="#0369a1" strokeWidth="2" />
      {/* Shallow turquoise lagoon halo completely encircling the island */}
      <ellipse cx="152" cy="132" rx="110" ry="34" fill="#06b6d4" />
      <ellipse
        cx="152"
        cy="132"
        rx="92"
        ry="27"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        className="vv-box vv-anim-pulse-ring"
      />
      {/* Sandy island beach ring */}
      <ellipse cx="152" cy="130" rx="72" ry="20" fill="#fde68a" {...ST} />
      {/* Green central island hill */}
      <path d="M 96 128 Q 152 84 208 128 Q 152 138 96 128 Z" fill="#22c55e" {...ST} />
      <path d="M 152 106 Q 182 108 208 128 Q 176 134 152 133 Z" fill="#16a34a" />
      {/* Two leaning island palm trees */}
      <path d="M 142 112 Q 130 80 116 56" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" />
      <path
        d="M 116 56 Q 94 50 88 64 M 116 56 Q 102 36 90 42 M 116 56 Q 124 34 138 42 M 116 56 Q 138 50 142 64"
        stroke="#15803d"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path d="M 164 114 Q 176 86 188 66" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M 188 66 Q 168 60 164 72 M 188 66 Q 184 46 200 50 M 188 66 Q 210 58 214 72"
        stroke="#16a34a"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  'low tide': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Same coastal cliff & wooden pier pilings as high tide */}
      <polygon points="0,58 56,58 74,192 0,192" fill="#78716c" {...ST} />
      <rect x="44" y="64" width="112" height="9" rx="2" fill="#b47b4c" {...ST} />
      {/* Exposed wet-dark barnacle zone on pilings below high-tide mark (y=86..154) */}
      <rect x="78" y="73" width="11" height="86" fill="#b47b4c" {...ST} />
      <rect x="78" y="86" width="11" height="73" fill="#5c3a21" {...ST_THIN} />
      <rect x="130" y="73" width="11" height="86" fill="#b47b4c" {...ST} />
      <rect x="130" y="86" width="11" height="73" fill="#5c3a21" {...ST_THIN} />
      {/* Dashed previous high-water reference line */}
      <line x1="74" y1="86" x2="278" y2="86" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
      {/* Exposed damp sandy seabed & tide pool uncovered at low tide */}
      <path d="M 64 148 Q 148 144 218 158 L 246 192 L 64 192 Z" fill="#fcd34d" {...ST} />
      <ellipse cx="114" cy="172" rx="22" ry="6" fill="#38bdf8" stroke="#ca8a04" strokeWidth="1.5" />
      <circle cx="162" cy="168" r="4" fill="#f97316" />
      {/* LOW receded ocean water far down at bottom-right (y=156) */}
      <rect x="186" y="156" width="118" height="36" fill="#0284c7" {...ST} />
      <g className="vv-anim-wave">
        <path d="M 196 166 Q 218 161 240 166 T 288 166" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Focal downward arrow showing receded low tide */}
      <g className="vv-anim-slide-down">
        <DirectionArrow x1={222} y1={92} x2={222} y2={146} color="#ef4444" width={3.6} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  'ocean': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-ocean`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="55%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      {/* Vast landless horizon: pure open pelagic ocean */}
      <rect x="0" y="64" width="304" height="128" fill={`url(#${uid}-ocean)`} />
      <line x1="0" y1="64" x2="304" y2="64" stroke="#1e40af" strokeWidth="2.2" />
      {/* Breaching whale tail fluke showing immense pelagic scale */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 146 126 C 146 106 140 94 116 86 C 128 80 144 86 152 96 C 160 86 176 80 188 86 C 164 94 158 106 158 126 Z"
          fill="#334155"
          {...ST}
        />
        <circle cx="114" cy="96" r="2.2" fill="#bae6fd" />
        <circle cx="190" cy="96" r="2.2" fill="#bae6fd" />
      </g>
      {/* Deep rolling ocean swells */}
      <g className="vv-anim-wave">
        <path
          d="M -12 124 Q 36 112 84 124 T 180 124 T 276 124 T 324 124"
          stroke="#60a5fa"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
      <g className="vv-anim-wave-delay">
        <path
          d="M -12 156 Q 42 142 96 156 T 204 156 T 312 156"
          stroke="#93c5fd"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'sea': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      <SunWithRays cx={56} cy={34} r={15} rayLen={6} />
      {/* Distant coastal peninsulas framing the sea */}
      <path d="M 0 82 L 0 68 Q 36 62 72 82 Z" fill="#64748b" opacity="0.55" />
      <path d="M 304 82 L 304 66 Q 268 62 236 82 Z" fill="#64748b" opacity="0.55" />
      {/* Sparkling cerulean sea */}
      <rect x="0" y="82" width="304" height="110" fill={`url(#${uid}-sea)`} />
      <line x1="0" y1="82" x2="304" y2="82" stroke="#0284c7" strokeWidth="2.2" />
      {/* Sailboat gliding across the sea */}
      <g className="vv-box vv-anim-float">
        <polygon points="184,96 184,56 208,94" fill="#ffffff" {...ST_THIN} />
        <polygon points="180,96 180,64 164,94" fill="#fef3c7" {...ST_THIN} />
        <path d="M 158 98 L 212 98 L 204 108 L 166 108 Z" fill="#ef4444" {...ST_THIN} />
      </g>
      {/* Sun-glints & rhythmic azure sea waves */}
      <StarFourPoint cx={86} cy={110} r={5.5} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={126} cy={132} r={4.5} fill="#ffffff" className="vv-anim-twinkle-2" />
      <g className="vv-anim-wave">
        <path
          d="M 18 124 Q 38 116 58 124 T 98 124 M 156 130 Q 178 122 200 130 T 244 130"
          stroke="#bae6fd"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>
      <g className="vv-anim-wave-delay">
        <path
          d="M 42 158 Q 68 148 94 158 T 146 158 M 192 162 Q 218 152 244 162 T 292 162"
          stroke="#e0f2fe"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </VocabSvgCanvas>
  ),
  ...Object.fromEntries(geography52Terms.map(kind=>[kind,()=> <Geography52Art kind={kind}/>])),
}

export default LESSON_VECTORS
