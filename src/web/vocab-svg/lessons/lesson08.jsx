import React from 'react'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 08: Common English idioms (27 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   Zero alphabetic target words in <text>; all defs scoped with ${uid}.
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Decisions, effort, and time
     ======================================================================== */

  'against the clock': () => (
    <VocabSvgCanvas bg="#fff7f7">
      <GroundShadow cx={104} cy={166} rx={58} ry={8} />
      <GroundShadow cx={226} cy={162} rx={46} ry={8} />

      {/* Urgent speed lines behind runner */}
      <g className="vv-anim-slide-right">
        <line x1="22" y1="68" x2="62" y2="68" stroke="#f87171" strokeWidth="3" strokeLinecap="round" />
        <line x1="16" y1="96" x2="52" y2="96" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
        <line x1="26" y1="126" x2="58" y2="126" stroke="#f87171" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Dashed red deadline line */}
      <line x1="166" y1="28" x2="166" y2="168" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="6 5" strokeLinecap="round" />

      {/* Vibrating alarm bells above clock */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 192 50 A 13 13 0 0 1 214 38 Z" fill="#fbbf24" {...ST} />
        <path d="M 260 50 A 13 13 0 0 0 238 38 Z" fill="#fbbf24" {...ST} />
        <line x1="226" y1="36" x2="226" y2="48" {...ST} />
        <circle cx="226" cy="34" r="3.5" fill="#ef4444" {...ST_THIN} />
      </g>

      {/* Ticking red countdown clock */}
      <AnalogClockDial
        cx={226}
        cy={98}
        r={44}
        hourAngle={-30}
        minuteAngle={330}
        secondAngle={20}
        animateSecond={true}
        animateMinute={true}
        rimColor="#dc2626"
        sectorStart={300}
        sectorEnd={360}
        sectorFill="rgba(239, 68, 68, 0.24)"
      />

      {/* Sprinter racing forward with briefcase */}
      <g className="vv-box vv-anim-bounce">
        {/* Back leg pushing off */}
        <path d="M 94 112 L 70 134 L 52 154" fill="none" stroke="#1e3a8a" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 46 154 L 60 158 L 56 148 Z" fill="#ef4444" {...ST_THIN} />

        {/* Front leg driving toward deadline */}
        <path d="M 102 112 L 136 120 L 146 150" fill="none" stroke="#285bcc" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 142 150 L 158 150 L 150 142 Z" fill="#ef4444" {...ST_THIN} />

        {/* Back arm holding briefcase */}
        <path d="M 106 78 L 80 86 L 68 78" fill="none" stroke="#285bcc" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="44" y="76" width="28" height="20" rx="4" fill="#b47b4c" {...ST} />
        <path d="M 53 76 L 53 72 L 63 72 L 63 76" fill="none" {...ST_THIN} />

        {/* Leaning torso & flying tie */}
        <path d="M 88 108 L 112 70 L 126 78 L 104 116 Z" fill="#285bcc" {...ST} />
        <path d="M 118 76 Q 96 68 82 60 L 88 68 Q 102 74 116 80 Z" fill="#ef4444" {...ST_THIN} />

        {/* Front pumping arm */}
        <path d="M 120 78 L 142 90 L 154 78" fill="none" stroke="#3b82f6" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="155" cy="77" r="4.5" fill="#fbd3b4" {...ST_THIN} />

        {/* Head + sweat drop */}
        <circle cx="128" cy="54" r="14" fill="#fbd3b4" {...ST} />
        <path d="M 115 48 Q 124 36 140 44 Q 134 48 118 50 Z" fill="#1e2f47" />
        <circle cx="134" cy="54" r="2" fill="#1e2f47" />
        <path d="M 131 49 L 138 51" {...ST_THIN} />
        <path d="M 131 61 Q 135 59 138 62" fill="none" {...ST_THIN} />
        <path d="M 108 42 Q 103 48 106 52 Q 110 53 111 49 Z" fill="#38bdf8" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'be on the fence / on the fence / sit on the fence': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Split choice zones */}
      <rect x="0" y="0" width="152" height="192" fill="#ecfdf5" opacity="0.65" />
      <rect x="152" y="0" width="152" height="192" fill="#eff6ff" opacity="0.75" />
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />

      {/* Left signpost (Option A - green) */}
      <line x1="46" y1="68" x2="46" y2="164" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <polygon points="68,72 32,72 20,84 32,96 68,96" fill="#22c55e" {...ST} />
      <path d="M 38 84 L 44 90 L 56 78" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right signpost (Option B - blue) */}
      <line x1="258" y1="68" x2="258" y2="164" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <polygon points="236,72 272,72 284,84 272,96 236,96" fill="#3b82f6" {...ST} />
      <circle cx="256" cy="84" r="6" fill="none" stroke="#ffffff" strokeWidth="2.6" />

      {/* Wooden picket fence across center */}
      <rect x="78" y="116" width="148" height="9" rx="3" fill="#d97706" {...ST} />
      <rect x="78" y="144" width="148" height="9" rx="3" fill="#d97706" {...ST} />
      {[88, 114, 140, 164, 190, 216].map((px) => (
        <polygon
          key={px}
          points={`${px - 7},166 ${px - 7},108 ${px},96 ${px + 7},108 ${px + 7},166`}
          fill="#fef3c7"
          {...ST}
        />
      ))}

      {/* Swaying undecided character perched on top of the fence */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 106px' }}>
        {/* Straddling legs */}
        <path d="M 144 102 L 134 130 L 128 132" fill="none" stroke="#1e3a8a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 160 102 L 170 130 L 176 132" fill="none" stroke="#1e3a8a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="127" cy="133" rx="6" ry="3.5" fill="#85532c" {...ST_THIN} />
        <ellipse cx="177" cy="133" rx="6" ry="3.5" fill="#85532c" {...ST_THIN} />

        {/* Balancing arms outstretched */}
        <path d="M 140 74 L 108 68" stroke="#f59e0b" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 164 74 L 196 68" stroke="#f59e0b" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="106" cy="68" r="4.5" fill="#fbd3b4" {...ST_THIN} />
        <circle cx="198" cy="68" r="4.5" fill="#fbd3b4" {...ST_THIN} />

        {/* Torso */}
        <rect x="138" y="64" width="28" height="38" rx="10" fill="#f59e0b" {...ST} />

        {/* Head with puzzled expression */}
        <circle cx="152" cy="46" r="15" fill="#fbd3b4" {...ST} />
        <path d="M 138 42 Q 152 28 166 42 Z" fill="#435b7a" {...ST_THIN} />
        <circle cx="147" cy="46" r="1.8" fill="#1e2f47" />
        <circle cx="157" cy="46" r="1.8" fill="#1e2f47" />
        <path d="M 147 54 Q 150 52 152 54 T 157 54" fill="none" {...ST_THIN} />
      </g>

      {/* Floating question badges */}
      <g className="vv-box vv-anim-float">
        <circle cx="100" cy="36" r="13" fill="#ffffff" {...ST} />
        <text x="100" y="41" textAnchor="middle" fill="#16a34a" fontSize="16" fontWeight="800">?</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="204" cy="36" r="13" fill="#ffffff" {...ST} />
        <text x="204" y="41" textAnchor="middle" fill="#285bcc" fontSize="16" fontWeight="800">?</text>
      </g>
    </VocabSvgCanvas>
  ),

  'cold feet / get cold feet': (uid) => (
    <VocabSvgCanvas bg="#f0f7ff">
      <defs>
        <linearGradient id={`${uid}-ice`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      {/* Pool / big plunge threshold on right */}
      <rect x="196" y="152" width="108" height="40" fill="#38bdf8" opacity="0.35" />
      <path d="M 200 162 Q 224 156 248 162 T 296 162" fill="none" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      {/* Diving board / stage platform */}
      <rect x="28" y="150" width="202" height="12" rx="5" fill="#e2e8f0" {...ST} />
      <rect x="184" y="150" width="46" height="12" rx="4" fill="#fbbf24" {...ST} />
      <DirectionArrow x1={206} y1={118} x2={256} y2={118} color="#ef4444" width={3.2} head={9} className="vv-anim-slide-right" />

      {/* Nervous person recoiling from the edge */}
      <g>
        {/* Legs going down into ice blocks */}
        <line x1="108" y1="104" x2="108" y2="144" stroke="#1e3a8a" strokeWidth="8" strokeLinecap="round" />
        <line x1="132" y1="104" x2="132" y2="144" stroke="#1e3a8a" strokeWidth="8" strokeLinecap="round" />

        {/* Torso leaning back */}
        <path d="M 100 106 L 92 64 L 126 64 L 138 106 Z" fill="#6366f1" {...ST} />

        {/* Hands raised nervously */}
        <path d="M 96 76 L 78 68 L 84 56" fill="none" stroke="#6366f1" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 124 76 L 144 68 L 138 56" fill="none" stroke="#6366f1" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="84" cy="55" r="4.5" fill="#fbd3b4" {...ST_THIN} />
        <circle cx="138" cy="55" r="4.5" fill="#fbd3b4" {...ST_THIN} />

        {/* Worried head + sweat drop */}
        <circle cx="110" cy="42" r="16" fill="#fbd3b4" {...ST} />
        <path d="M 95 36 Q 110 22 125 36 Z" fill="#78350f" {...ST_THIN} />
        <circle cx="105" cy="42" r="2.3" fill="#1e2f47" />
        <circle cx="117" cy="42" r="2.3" fill="#1e2f47" />
        <path d="M 105 50 Q 111 46 117 50" fill="none" {...ST_THIN} />
        <path d="M 134 32 Q 130 40 134 44 Q 138 44 138 39 Z" fill="#38bdf8" {...ST_THIN} className="vv-anim-drip" />
      </g>

      {/* Shivering frozen ice-block feet */}
      <g className="vv-box vv-anim-shiver">
        {/* Bare feet inside ice */}
        <ellipse cx="110" cy="146" rx="11" ry="5.5" fill="#93c5fd" {...ST_THIN} />
        <ellipse cx="136" cy="146" rx="11" ry="5.5" fill="#93c5fd" {...ST_THIN} />

        {/* Translucent ice blocks encasing both feet */}
        <rect x="92" y="124" width="32" height="30" rx="5" fill={`url(#${uid}-ice)`} opacity="0.82" {...ST} />
        <rect x="122" y="124" width="32" height="30" rx="5" fill={`url(#${uid}-ice)`} opacity="0.82" {...ST} />
        <line x1="98" y1="130" x2="108" y2="142" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="128" y1="130" x2="138" y2="142" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />

        {/* Shiver vibration marks */}
        <path d="M 82 132 L 86 138 L 81 144" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
        <path d="M 164 132 L 160 138 L 165 144" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
      </g>

      <StarFourPoint cx={82} cy={116} r={6} fill="#38bdf8" className="vv-anim-twinkle" />
      <StarFourPoint cx={164} cy={114} r={6} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'cut corners': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={94} ry={8} />

      {/* Proper rectangular route / craft sheet with top-right corner sliced off */}
      <polygon
        points="62,152 62,42 146,42 230,118 230,152"
        fill="#ffffff"
        {...ST}
      />
      {/* Subtle blueprint grid lines inside */}
      <line x1="62" y1="78" x2="184" y2="78" stroke="#dbeafe" strokeWidth="1.5" />
      <line x1="62" y1="114" x2="224" y2="114" stroke="#dbeafe" strokeWidth="1.5" />
      <line x1="104" y1="42" x2="104" y2="152" stroke="#dbeafe" strokeWidth="1.5" />
      <line x1="146" y1="42" x2="146" y2="152" stroke="#dbeafe" strokeWidth="1.5" />

      {/* Proper full route shown faint/dashed where the corner SHOULD be */}
      <polyline
        points="146,42 230,42 230,118"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2.2"
        strokeDasharray="5 5"
      />

      {/* Snipped-off triangular corner drifting away */}
      <g className="vv-box vv-anim-float">
        <polygon
          points="162,28 246,28 246,104"
          fill="#fee2e2"
          stroke="#ef4444"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="222" cy="52" r="9" fill="#ffffff" stroke="#ef4444" strokeWidth="2" />
        <text x="222" y="57" textAnchor="middle" fill="#ef4444" fontSize="13" fontWeight="800">!</text>
      </g>

      {/* Careless shortcut arrow cutting diagonally across */}
      <path d="M 78 136 L 78 58 L 138 58" fill="none" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      <DirectionArrow x1={78} y1={136} x2={208} y2={122} color="#ef4444" width={3.6} head={9} />
      <line x1="146" y1="42" x2="230" y2="118" stroke="#ef4444" strokeWidth="2.8" strokeDasharray="6 4" strokeLinecap="round" />

      {/* Animated scissors snipping along the diagonal cut */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '188px 80px' }}>
        {/* Blade 1 */}
        <polygon points="188,80 148,46 156,42 194,76" fill="#cbd5e1" {...ST_THIN} />
        {/* Blade 2 */}
        <polygon points="188,80 154,66 158,58 194,76" fill="#94a3b8" {...ST_THIN} />
        {/* Handles */}
        <circle cx="206" cy="90" r="10" fill="none" stroke="#f97316" strokeWidth="4.5" />
        <circle cx="198" cy="104" r="10" fill="none" stroke="#f97316" strokeWidth="4.5" />
        <circle cx="188" cy="80" r="3.2" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'call it a day': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <linearGradient id={`${uid}-dusk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="55%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <clipPath id={`${uid}-win`}>
          <rect x="34" y="22" width="92" height="86" rx="10" />
        </clipPath>
      </defs>

      {/* Sunset window on the left */}
      <g clipPath={`url(#${uid}-win)`}>
        <rect x="34" y="22" width="92" height="86" fill={`url(#${uid}-dusk)`} />
        <g className="vv-box vv-anim-sunset">
          <circle cx="80" cy="76" r="18" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />
        </g>
        <path d="M 30 92 Q 62 76 92 90 T 130 86 L 130 112 L 30 112 Z" fill="#4c1d95" />
      </g>
      <rect x="34" y="22" width="92" height="86" rx="10" fill="none" {...ST} />
      <line x1="80" y1="22" x2="80" y2="108" {...ST_THIN} />
      <line x1="34" y1="65" x2="126" y2="65" {...ST_THIN} />

      {/* Desk surface */}
      <GroundShadow cx={176} cy={168} rx={104} ry={8} />
      <rect x="24" y="144" width="256" height="14" rx="5" fill="#b47b4c" {...ST} />

      {/* Switched-off desk lamp on right */}
      <path d="M 244 144 L 254 92 L 230 82" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="216,88 236,74 244,92" fill="#94a3b8" {...ST} />
      <rect x="232" y="138" width="26" height="6" rx="3" fill="#475569" {...ST_THIN} />

      {/* Neat stack of finished notebooks */}
      <rect x="64" y="132" width="48" height="12" rx="3" fill="#38bdf8" {...ST_THIN} />
      <rect x="68" y="122" width="44" height="10" rx="3" fill="#fbbf24" {...ST_THIN} />

      {/* Sleek laptop closed flat */}
      <rect x="128" y="135" width="88" height="9" rx="4" fill="#cbd5e1" {...ST} />
      <rect x="132" y="129" width="80" height="6" rx="3" fill="#64748b" {...ST} />

      {/* Floating green done checkmark badge above closed laptop */}
      <g className="vv-box vv-anim-float">
        <circle cx="172" cy="92" r="20" fill="#22c55e" {...ST} />
        <path d="M 163 92 L 170 99 L 183 85" fill="none" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <StarFourPoint cx={202} cy={72} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'face the music': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <GroundShadow cx={78} cy={166} rx={36} ry={7} />
      <GroundShadow cx={232} cy={164} rx={44} ry={7} />

      {/* Broken terracotta vase on the floor (the mistake being owned up to) */}
      <polygon points="118,162 114,144 126,140 132,148 138,142 144,162" fill="#ea580c" {...ST_THIN} />
      <polyline points="126,140 123,152 130,156 127,162" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="146,162 154,154 158,162" fill="#f97316" {...ST_THIN} />

      {/* Person standing upright on left, bravely facing the blasting horn */}
      <g>
        <line x1="72" y1="118" x2="70" y2="160" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <line x1="86" y1="118" x2="88" y2="160" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <ellipse cx="73" cy="162" rx="7" ry="3.5" fill="#475569" {...ST_THIN} />
        <ellipse cx="91" cy="162" rx="7" ry="3.5" fill="#475569" {...ST_THIN} />

        {/* Arms clasped respectfully behind back */}
        <path d="M 74 80 L 62 104 L 72 110" fill="none" stroke="#285bcc" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="66" y="74" width="26" height="46" rx="10" fill="#3b82f6" {...ST} />

        {/* Head facing right into the music */}
        <circle cx="80" cy="54" r="15" fill="#fbd3b4" {...ST} />
        <path d="M 65 52 Q 68 34 92 42 Q 84 48 68 50 Z" fill="#1e2f47" />
        <circle cx="87" cy="53" r="2" fill="#1e2f47" />
        <path d="M 83 48 L 91 50" {...ST_THIN} />
        <line x1="83" y1="61" x2="90" y2="61" {...ST_THIN} />
        <path d="M 68 48 Q 65 54 68 57 Q 71 57 71 53 Z" fill="#38bdf8" {...ST_THIN} />
      </g>

      {/* Sonic blast rings & flying music notes */}
      <ellipse cx="182" cy="88" rx="14" ry="28" fill="none" stroke="#ef4444" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-box vv-anim-slide-left">
        {/* Beamed eighth notes */}
        <circle cx="132" cy="76" r="5" fill="#ef4444" {...ST_THIN} />
        <circle cx="150" cy="70" r="5" fill="#ef4444" {...ST_THIN} />
        <polyline points="136,76 136,54 154,48 154,70" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Single note */}
        <circle cx="144" cy="108" r="5" fill="#285bcc" {...ST_THIN} />
        <path d="M 149 108 L 149 88 Q 158 91 157 98" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Giant brass loudspeaker / tuba horn on right */}
      <rect x="228" y="122" width="10" height="40" rx="3" fill="#64748b" {...ST} />
      <rect x="214" y="158" width="38" height="7" rx="3.5" fill="#475569" {...ST} />
      <path
        d="M 186 52 Q 222 72 258 76 L 268 76 Q 276 76 276 88 Q 276 100 268 100 L 258 100 Q 222 104 186 124 Z"
        fill={`url(#${uid}-brass)`}
        {...ST}
      />
      <ellipse cx="186" cy="88" rx="9" ry="36" fill="#fde047" {...ST} />
      <ellipse cx="186" cy="88" rx="4.5" ry="20" fill="#78350f" />
    </VocabSvgCanvas>
  ),

  'get the hang of it': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={208} cy={170} rx={48} ry={7} />

      {/* Left: faded wobbly early attempt */}
      <g opacity="0.46">
        <circle cx="58" cy="142" r="18" fill="none" stroke="#64748b" strokeWidth="3" />
        <line x1="58" y1="142" x2="48" y2="110" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="44" cy="96" r="9" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
        <path d="M 30 122 Q 36 114 32 106" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        <path d="M 76 118 Q 82 110 78 102" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Upward green mastery curve connecting practice to mastery */}
      <path d="M 88 136 Q 124 134 152 106" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="6 5" strokeLinecap="round" />
      <DirectionArrow x1={134} y1={118} x2={156} y2={98} color="#16a34a" width={3.2} head={8} />

      {/* Right: confident rider smoothly mastering unicycle + juggling */}
      <g>
        {/* Spinning spoked wheel */}
        <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '208px 144px' }}>
          <circle cx="208" cy="144" r="24" fill="#ffffff" stroke="#1e2f47" strokeWidth="4" />
          <circle cx="208" cy="144" r="18" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <line x1="208" y1="120" x2="208" y2="168" stroke="#94a3b8" strokeWidth="1.8" />
          <line x1="184" y1="144" x2="232" y2="144" stroke="#94a3b8" strokeWidth="1.8" />
          <line x1="191" y1="127" x2="225" y2="161" stroke="#94a3b8" strokeWidth="1.8" />
          <line x1="225" y1="127" x2="191" y2="161" stroke="#94a3b8" strokeWidth="1.8" />
        </g>

        {/* Unicycle seatpost & saddle */}
        <line x1="208" y1="144" x2="208" y2="106" stroke="#285bcc" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="208" cy="144" r="4.5" fill="#f59e0b" {...ST_THIN} />
        <rect x="196" y="102" width="24" height="7" rx="3.5" fill="#1e2f47" />

        {/* Balanced rider */}
        <path d="M 202 102 L 194 124 L 200 138" fill="none" stroke="#1e3a8a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 214 102 L 222 124 L 216 138" fill="none" stroke="#1e3a8a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="196" y="68" width="24" height="35" rx="9" fill="#0d9488" {...ST} />
        <path d="M 196 76 L 174 68" stroke="#0d9488" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 220 76 L 242 68" stroke="#0d9488" strokeWidth="5.5" strokeLinecap="round" />

        {/* Smiling head */}
        <circle cx="208" cy="50" r="13" fill="#fbd3b4" {...ST} />
        <circle cx="204" cy="49" r="1.8" fill="#1e2f47" />
        <circle cx="212" cy="49" r="1.8" fill="#1e2f47" />
        <path d="M 203 55 Q 208 60 213 55" fill="none" {...ST_THIN} />

        {/* Aha! glowing lightbulb & juggling orbs */}
        <g className="vv-box vv-anim-bounce">
          <circle cx="174" cy="52" r="6" fill="#fbbf24" {...ST_THIN} />
          <circle cx="242" cy="52" r="6" fill="#f43f5e" {...ST_THIN} />
        </g>
        <circle cx="208" cy="22" r="8" fill="#fde047" {...ST_THIN} />
        <rect x="205" y="29" width="6" height="4" rx="1" fill="#94a3b8" {...ST_THIN} />
        <StarFourPoint cx={226} cy={20} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      </g>
    </VocabSvgCanvas>
  ),

  'hit the road': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SunWithRays cx={256} cy={38} r={16} rayLen={6} />

      {/* Rolling green hills on horizon */}
      <path d="M 0 112 Q 78 88 164 106 T 304 98 L 304 192 L 0 192 Z" fill="#86efac" />
      <path d="M 0 124 Q 104 104 206 118 T 304 112 L 304 192 L 0 192 Z" fill="#4ade80" />

      {/* Open highway perspective */}
      <polygon points="16,192 162,192 264,106 232,106" fill="#334155" {...ST} />
      <line x1="92" y1="192" x2="248" y2="106" stroke="#fbbf24" strokeWidth="3.2" strokeDasharray="12 9" strokeLinecap="round" />

      {/* Forward departure arrow */}
      <DirectionArrow x1={188} y1={146} x2={232} y2={122} color="#ffffff" width={3.2} head={8} className="vv-anim-slide-right" />

      {/* Exhaust puffs trailing behind car */}
      <circle cx="42" cy="148" r="8" fill="#ffffff" opacity="0.85" className="vv-anim-steam" />
      <circle cx="28" cy="154" r="6" fill="#ffffff" opacity="0.7" className="vv-anim-steam-2" />

      {/* Packed road-trip car bouncing onto the road */}
      <g className="vv-box vv-anim-bounce">
        {/* Strapped rooftop suitcase */}
        <rect x="86" y="84" width="40" height="16" rx="4" fill="#b47b4c" {...ST} />
        <line x1="98" y1="84" x2="98" y2="100" stroke="#fde047" strokeWidth="2.4" />
        <line x1="114" y1="84" x2="114" y2="100" stroke="#fde047" strokeWidth="2.4" />

        {/* Car cabin & body */}
        <path d="M 72 122 L 84 100 L 132 100 L 148 122 Z" fill="#ef4444" {...ST} />
        <polygon points="88,104 108,104 108,120 79,120" fill="#bae6fd" {...ST_THIN} />
        <polygon points="113,104 129,104 141,120 113,120" fill="#bae6fd" {...ST_THIN} />
        <rect x="58" y="120" width="108" height="26" rx="10" fill="#ef4444" {...ST} />
        <rect x="158" y="126" width="9" height="9" rx="3" fill="#fde047" {...ST_THIN} />

        {/* Wheels */}
        <circle cx="82" cy="148" r="13" fill="#1e2f47" />
        <circle cx="82" cy="148" r="6" fill="#e2e8f0" />
        <circle cx="140" cy="148" r="13" fill="#1e2f47" />
        <circle cx="140" cy="148" r="6" fill="#e2e8f0" />
      </g>
    </VocabSvgCanvas>
  ),

  'once in a blue moon': (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      <defs>
        <radialGradient id={`${uid}-bmoon`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </radialGradient>
      </defs>

      {/* Night hills */}
      <path d="M 0 158 Q 84 138 176 154 T 304 144 L 304 192 L 0 192 Z" fill="#172554" />
      <path d="M 0 170 Q 112 152 214 166 T 304 160 L 304 192 L 0 192 Z" fill="#1e293b" />

      {/* Twinkling stars */}
      <StarFourPoint cx={44} cy={30} r={5.5} fill="#fde68a" className="vv-anim-twinkle" />
      <StarFourPoint cx={136} cy={26} r={6.5} fill="#bae6fd" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={274} cy={38} r={5.5} fill="#fde68a" className="vv-anim-twinkle-3" />
      <StarFourPoint cx={268} cy={124} r={5} fill="#bae6fd" className="vv-anim-twinkle" />

      {/* Radiant sapphire-blue full moon */}
      <circle cx="206" cy="78" r="46" fill="none" stroke="#38bdf8" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="206" cy="78" r="38" fill={`url(#${uid}-bmoon)`} stroke="#93c5fd" strokeWidth="2.4" />
      <circle cx="192" cy="66" r="7" fill="#1e40af" opacity="0.28" />
      <circle cx="218" cy="88" r="9.5" fill="#1e40af" opacity="0.26" />
      <circle cx="198" cy="96" r="5" fill="#1e40af" opacity="0.24" />

      {/* Mini calendar showing 1 single rare highlighted blue day among blank days */}
      <rect x="28" y="50" width="104" height="96" rx="12" fill="#1e293b" stroke="#60a5fa" strokeWidth="2.2" />
      <rect x="28" y="50" width="104" height="22" rx="12" fill="#1d4ed8" />
      <rect x="28" y="62" width="104" height="10" fill="#1d4ed8" />
      {Array.from({ length: 16 }, (_, idx) => {
        const col = idx % 4
        const row = Math.floor(idx / 4)
        const x = 39 + col * 21
        const y = 80 + row * 15
        const isRare = idx === 10
        return (
          <rect
            key={idx}
            x={x}
            y={y}
            width="15"
            height="10"
            rx="3"
            fill={isRare ? '#38bdf8' : '#334155'}
            stroke={isRare ? '#e0f2fe' : 'none'}
            strokeWidth={isRare ? '1.6' : '0'}
          />
        )
      })}
    </VocabSvgCanvas>
  ),

  'piece of cake': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={142} cy={156} rx={88} ry={12} />

      {/* Porcelain dessert plate */}
      <ellipse cx="142" cy="144" rx="84" ry="20" fill="#ffffff" {...ST} />
      <ellipse cx="142" cy="144" rx="64" ry="13" fill="none" stroke="#dbeafe" strokeWidth="1.8" />

      {/* Layered triangular sponge cake slice */}
      <g>
        {/* Top cream frosting wedge */}
        <polygon points="86,104 166,68 194,96 86,104" fill="#fff1f2" {...ST} />
        {/* Sponge & strawberry cream side layers */}
        <polygon points="86,104 194,96 194,136 86,140" fill="#fde68a" {...ST} />
        {/* Berry jam stripes */}
        <polygon points="86,115 194,108 194,115 86,121" fill="#fb7185" />
        <polygon points="86,127 194,121 194,128 86,133" fill="#fb7185" />
        {/* Back crust frosting trim */}
        <path d="M 166 68 Q 174 62 180 72 Q 188 68 190 80 Q 198 78 196 92 L 194 136" fill="#fda4af" {...ST} />

        {/* Glossy red cherry bouncing on top */}
        <g className="vv-box vv-anim-bounce">
          <path d="M 156 68 Q 162 44 176 38" fill="none" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="154" cy="72" r="11" fill="#ef4444" {...ST} />
          <circle cx="150" cy="68" r="3" fill="#ffffff" opacity="0.85" />
        </g>
      </g>

      {/* Effortless green checkmark badge & sparkles */}
      <g className="vv-box vv-anim-float">
        <circle cx="238" cy="62" r="21" fill="#22c55e" {...ST} />
        <path d="M 228 62 L 235 69 L 249 54" fill="none" stroke="#ffffff" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <StarFourPoint cx={66} cy={66} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={268} cy={94} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: People and relationships
     ======================================================================== */

  'have a heart of gold / heart of gold': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="45%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>

      {/* Warm friendly figure */}
      <path d="M 80 184 Q 86 106 152 106 Q 218 106 224 184 Z" fill="#285bcc" {...ST} />
      <circle cx="152" cy="54" r="24" fill="#fbd3b4" {...ST} />
      <path d="M 128 50 Q 134 24 172 32 Q 178 42 176 50 Q 160 40 130 48 Z" fill="#78350f" {...ST_THIN} />
      {/* Gentle happy closed eyes & warm smile */}
      <path d="M 140 53 Q 144 49 148 53" fill="none" {...ST_THIN} />
      <path d="M 156 53 Q 160 49 164 53" fill="none" {...ST_THIN} />
      <circle cx="137" cy="59" r="3.5" fill="#fda4af" opacity="0.7" />
      <circle cx="167" cy="59" r="3.5" fill="#fda4af" opacity="0.7" />
      <path d="M 145 62 Q 152 68 159 62" fill="none" {...ST_THIN} />

      {/* Radiant pulse aura */}
      <circle cx="152" cy="130" r="36" fill="none" stroke="#f59e0b" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />

      {/* Faceted 24k golden heart beating warmly at center chest */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 152 162 C 112 138 114 102 134 102 C 145 102 152 111 152 116 C 152 111 159 102 170 102 C 190 102 192 138 152 162 Z"
          fill={`url(#${uid}-gold)`}
          {...ST}
        />
        {/* Crisp gold gem bevel lines & highlight */}
        <line x1="152" y1="116" x2="152" y2="162" stroke="#b45309" strokeWidth="1.6" opacity="0.55" />
        <line x1="124" y1="118" x2="152" y2="134" stroke="#fef9c3" strokeWidth="1.8" opacity="0.85" />
        <line x1="180" y1="118" x2="152" y2="134" stroke="#b45309" strokeWidth="1.6" opacity="0.45" />
        <path d="M 128 112 A 10 10 0 0 1 140 108" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      <StarFourPoint cx={94} cy={92} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={212} cy={90} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={204} cy={142} r={6} fill="#fde047" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'head over heels': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={170} rx={68} ry={8} />

      {/* Somersault flip arc */}
      <path
        d="M 62 132 A 90 82 0 0 1 242 132"
        fill="none"
        stroke="#fb7185"
        strokeWidth="2.6"
        strokeDasharray="7 6"
        strokeLinecap="round"
      />
      <DirectionArrow x1={230} y1={110} x2={242} y2={134} color="#f43f5e" width={3} head={8} />

      {/* Upside-down tumbling smitten character (heels high above head!) */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 98px' }}>
        {/* Legs & bright heels kicked high at the top */}
        <path d="M 146 78 L 132 42" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M 158 78 L 176 46" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M 122 40 L 140 36 L 138 45 L 122 46 Z" fill="#ef4444" {...ST_THIN} />
        <path d="M 170 44 L 188 42 L 186 51 L 170 50 Z" fill="#ef4444" {...ST_THIN} />

        {/* Torso & joyful outstretched arms */}
        <path d="M 138 78 L 166 78 L 162 116 L 142 116 Z" fill="#0d9488" {...ST} />
        <path d="M 140 108 L 110 98" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
        <path d="M 164 108 L 194 98" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
        <circle cx="108" cy="97" r="4.5" fill="#fbd3b4" {...ST_THIN} />
        <circle cx="196" cy="97" r="4.5" fill="#fbd3b4" {...ST_THIN} />

        {/* Blushing upside-down head near bottom */}
        <circle cx="152" cy="134" r="16" fill="#fbd3b4" {...ST} />
        <path d="M 136 138 Q 152 156 168 138 Z" fill="#435b7a" {...ST_THIN} />
        <circle cx="146" cy="133" r="2" fill="#1e2f47" />
        <circle cx="158" cy="133" r="2" fill="#1e2f47" />
        <path d="M 146 126 Q 152 121 158 126" fill="none" {...ST_THIN} />
      </g>

      {/* Floating love hearts */}
      <g className="vv-box vv-anim-float">
        <path d="M 76 86 C 62 74 64 58 72 58 C 75 58 76 62 76 64 C 76 62 77 58 80 58 C 88 58 90 74 76 86 Z" fill="#f43f5e" {...ST_THIN} />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <path d="M 228 82 C 214 70 216 54 224 54 C 227 54 228 58 228 60 C 228 58 229 54 232 54 C 240 54 242 70 228 82 Z" fill="#ec4899" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'pain in the neck': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Exasperated person rubbing sore back of neck */}
      <path d="M 74 184 Q 82 130 132 130 Q 178 130 186 184 Z" fill="#475569" {...ST} />

      {/* Exposed tilted neck */}
      <path d="M 118 100 L 142 102 L 138 134 L 114 134 Z" fill="#fbd3b4" {...ST} />

      {/* Throbbing red pain ring & sharp lightning sparks right on the neck */}
      <circle cx="112" cy="112" r="18" fill="#fecaca" opacity="0.7" className="vv-box vv-anim-pulse-ring" />
      <circle cx="112" cy="112" r="9" fill="#ef4444" opacity="0.85" />
      <g className="vv-box vv-anim-shiver">
        <polyline points="98,98 86,92 92,86 78,78" fill="none" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="94,114 80,114 85,120 70,122" fill="none" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="102,126 90,136 96,140 84,148" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Hand reaching back to rub the neck */}
      <path d="M 90 156 L 74 132 L 106 114" fill="none" stroke="#64748b" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="110" cy="113" r="6.5" fill="#fbd3b4" {...ST} />

      {/* Grimacing head tilted forward */}
      <circle cx="144" cy="72" r="24" fill="#fbd3b4" {...ST} />
      <path d="M 120 66 Q 128 40 166 52 Q 154 58 122 64 Z" fill="#1e2f47" />
      {/* Squinted annoyed eye & wavy grimace */}
      <polyline points="150,68 158,72 150,76" fill="none" {...ST} />
      <path d="M 146 84 Q 151 81 155 84 T 163 84" fill="none" {...ST_THIN} />

      {/* Pesky buzzing nuisance bug on right */}
      <path d="M 192 98 C 216 116 254 96 238 72 C 222 48 198 76 218 82" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 4" />
      <g className="vv-box vv-anim-bounce">
        <ellipse cx="226" cy="64" rx="8" ry="11" transform="rotate(-35 226 64)" fill="#ffffff" {...ST_THIN} />
        <ellipse cx="236" cy="62" rx="8" ry="11" transform="rotate(35 236 62)" fill="#ffffff" {...ST_THIN} />
        <ellipse cx="230" cy="72" rx="9" ry="6" fill="#1e2f47" />
        <line x1="221" y1="72" x2="213" y2="72" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'pulling your leg': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={82} cy={166} rx={36} ry={7} />
      <GroundShadow cx={224} cy={166} rx={36} ry={7} />

      {/* Playful joke bubble above winking prankster */}
      <g className="vv-box vv-anim-float">
        <rect x="92" y="20" width="48" height="32" rx="12" fill="#fef3c7" {...ST} />
        <polygon points="104,52 98,62 114,52" fill="#fef3c7" {...ST_THIN} />
        <path d="M 106 34 Q 116 44 126 34" fill="none" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="110" cy="29" r="2" fill="#d97706" />
        <path d="M 120 29 L 125 29" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Animated tugged leg & arm anchored deep inside torsos so they never detach during wave */}
      <g className="vv-box vv-anim-wave">
        {/* Friend's horizontal lifted leg */}
        <line x1="222" y1="120" x2="148" y2="116" stroke="#1e3a8a" strokeWidth="8" strokeLinecap="round" />
        <path d="M 148 110 L 136 112 L 138 124 L 150 122 Z" fill="#ef4444" {...ST} />
        {/* Prankster's arms & hands playfully pulling the ankle */}
        <line x1="80" y1="92" x2="142" y2="114" stroke="#f97316" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="144" cy="116" r="5.5" fill="#fbd3b4" {...ST} />
      </g>

      {/* Left: Grinning prankster winking and tugging */}
      <g>
        <line x1="72" y1="122" x2="62" y2="162" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <line x1="88" y1="122" x2="96" y2="162" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <rect x="66" y="78" width="28" height="46" rx="10" fill="#f97316" {...ST} />
        <circle cx="80" cy="58" r="15" fill="#fbd3b4" {...ST} />
        {/* Playful wink & grin */}
        <circle cx="76" cy="56" r="2" fill="#1e2f47" />
        <path d="M 83 56 Q 87 53 90 56" fill="none" {...ST_THIN} />
        <path d="M 75 64 Q 82 70 89 63" fill="none" {...ST_THIN} />
      </g>

      {/* Right: Surprised-smiling friend hopping on one leg */}
      <g>
        {/* Standing right leg */}
        <line x1="226" y1="122" x2="230" y2="162" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <ellipse cx="232" cy="163" rx="7" ry="3.5" fill="#334155" {...ST_THIN} />
        <rect x="206" y="78" width="28" height="46" rx="10" fill="#0d9488" {...ST} />
        <path d="M 232 88 L 252 74" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
        <circle cx="220" cy="58" r="15" fill="#fbd3b4" {...ST} />
        <circle cx="214" cy="56" r="2" fill="#1e2f47" />
        <circle cx="224" cy="56" r="2" fill="#1e2f47" />
        <circle cx="218" cy="64" r="3" fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'teacher\u2019s pet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Classroom green chalkboard with non-alphabetic math */}
      <rect x="30" y="16" width="244" height="78" rx="8" fill="#14532d" stroke="#b47b4c" strokeWidth="4" />
      <text x="86" y="58" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="700" opacity="0.85">1 + 2 = 3</text>
      <polygon points="156,68 176,36 196,68" fill="none" stroke="#fde68a" strokeWidth="2" opacity="0.8" />

      <GroundShadow cx={152} cy={172} rx={108} ry={7} />

      {/* Student desk */}
      <rect x="52" y="132" width="112" height="10" rx="4" fill="#d97706" {...ST} />
      <line x1="68" y1="142" x2="68" y2="170" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="148" y1="142" x2="148" y2="170" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />

      {/* Eager front-row student with floating halo & raised hand */}
      <g>
        <g className="vv-box vv-anim-float">
          <ellipse cx="94" cy="58" rx="17" ry="4.5" fill="none" stroke="#fbbf24" strokeWidth="3.2" />
        </g>
        <rect x="78" y="102" width="32" height="30" rx="8" fill="#3b82f6" {...ST} />
        {/* Hand raised high */}
        <path d="M 80 110 L 62 78" stroke="#3b82f6" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="61" cy="75" r="4.5" fill="#fbd3b4" {...ST_THIN} />
        <circle cx="94" cy="84" r="15" fill="#fbd3b4" {...ST} />
        <path d="M 79 80 Q 94 66 109 80 Z" fill="#78350f" {...ST_THIN} />
        <circle cx="90" cy="84" r="1.8" fill="#1e2f47" />
        <circle cx="99" cy="84" r="1.8" fill="#1e2f47" />
        <path d="M 89 91 Q 94 96 100 91" fill="none" {...ST_THIN} />
      </g>

      {/* Glossy red apple gifted on the desk */}
      <g>
        <path d="M 140 110 Q 144 102 150 104" fill="none" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="147" cy="105" rx="5" ry="2.5" fill="#22c55e" />
        <circle cx="140" cy="121" r="11" fill="#ef4444" {...ST} />
        <circle cx="136" cy="117" r="2.8" fill="#ffffff" opacity="0.85" />
      </g>

      {/* Smiling teacher with glasses awarding a gold star */}
      <g>
        <path d="M 206 172 L 210 104 L 248 104 L 252 172 Z" fill="#7c3aed" {...ST} />
        <path d="M 212 114 L 178 104" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <path d="M 212 114 L 178 104" stroke="#7c3aed" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="176" cy="103" r="4.8" fill="#fbd3b4" {...ST_THIN} />
        <circle cx="228" cy="80" r="17" fill="#fbd3b4" {...ST} />
        <circle cx="221" cy="80" r="5" fill="#ffffff" {...ST_THIN} />
        <circle cx="233" cy="80" r="5" fill="#ffffff" {...ST_THIN} />
        <line x1="226" y1="80" x2="228" y2="80" {...ST_THIN} />
        <path d="M 222 90 Q 228 94 234 90" fill="none" {...ST_THIN} />
      </g>

      <StarFourPoint cx={170} cy={96} r={11} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'break the ice': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={166} rx={114} ry={8} />

      {/* Left friendly person */}
      <path d="M 26 168 Q 30 116 58 116 Q 86 116 90 168 Z" fill="#285bcc" {...ST} />
      <circle cx="58" cy="92" r="16" fill="#fbd3b4" {...ST} />
      <circle cx="63" cy="90" r="2" fill="#1e2f47" />
      <path d="M 57 98 Q 63 103 68 98" fill="none" {...ST_THIN} />

      {/* Right friendly person */}
      <path d="M 214 168 Q 218 116 246 116 Q 274 116 278 168 Z" fill="#ec4899" {...ST} />
      <circle cx="246" cy="92" r="16" fill="#fbd3b4" {...ST} />
      <circle cx="241" cy="90" r="2" fill="#1e2f47" />
      <path d="M 236 98 Q 241 103 247 98" fill="none" {...ST_THIN} />

      {/* Warm friendly chat bubbles */}
      <g className="vv-box vv-anim-float">
        <rect x="64" y="34" width="44" height="26" rx="10" fill="#fef3c7" {...ST} />
        <line x1="74" y1="44" x2="98" y2="44" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="74" y1="51" x2="90" y2="51" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="196" y="34" width="44" height="26" rx="10" fill="#dcfce7" {...ST} />
        <line x1="206" y1="44" x2="230" y2="44" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="206" y1="51" x2="222" y2="51" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Cracking ice block splitting apart in center */}
      <polygon points="108,160 112,92 148,92 142,114 150,132 144,160" fill="#7dd3fc" opacity="0.88" {...ST} />
      <polygon points="196,160 192,92 156,92 162,114 154,132 160,160" fill="#bae6fd" opacity="0.88" {...ST} />
      <line x1="118" y1="102" x2="132" y2="124" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="184" y1="102" x2="170" y2="124" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />

      {/* Warm spark revealed inside the broken ice */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="126" r="9" fill="#fbbf24" {...ST_THIN} />
      </g>

      {/* Ice-breaker mallet tapping top of ice */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '188px 54px' }}>
        <line x1="188" y1="54" x2="152" y2="82" stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />
        <rect x="140" y="72" width="22" height="14" rx="3" transform="rotate(-36 151 79)" fill="#64748b" {...ST} />
      </g>

      {/* Flying ice crystals */}
      <polygon points="134,78 126,72 132,68" fill="#38bdf8" className="vv-box vv-anim-slide-left" />
      <polygon points="170,78 178,72 172,68" fill="#38bdf8" className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'lend a hand': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Stepped stone ledge on the right */}
      <path d="M 0 166 L 166 166 L 166 102 Q 166 94 174 94 L 304 94 L 304 192 L 0 192 Z" fill="#cbd5e1" {...ST} />
      <rect x="166" y="90" width="138" height="10" rx="4" fill="#4ade80" {...ST} />

      {/* Upward lift arrow */}
      <DirectionArrow x1={116} y1={82} x2={140} y2={58} color="#16a34a" width={3.2} head={8} className="vv-anim-slide-up" />

      {/* Lower climber reaching up */}
      <g>
        <line x1="88" y1="138" x2="78" y2="164" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <line x1="102" y1="138" x2="124" y2="156" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <rect x="70" y="106" width="14" height="26" rx="5" fill="#ea580c" {...ST_THIN} />
        <rect x="82" y="102" width="26" height="38" rx="9" fill="#285bcc" {...ST} />
        <circle cx="96" cy="82" r="14" fill="#fbd3b4" {...ST} />
        <circle cx="101" cy="80" r="2" fill="#1e2f47" />
        <path d="M 96 87 Q 101 91 105 87" fill="none" {...ST_THIN} />
        {/* Reaching arm */}
        <line x1="104" y1="110" x2="146" y2="92" stroke="#285bcc" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Upper helper kneeling and extending a helping hand */}
      <g>
        <path d="M 218 76 L 238 88 L 254 88" fill="none" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="200" y="46" width="28" height="36" rx="9" fill="#f59e0b" {...ST} />
        <circle cx="204" cy="30" r="14" fill="#fbd3b4" {...ST} />
        <circle cx="199" cy="29" r="2" fill="#1e2f47" />
        <path d="M 196 36 Q 201 40 206 36" fill="none" {...ST_THIN} />
        {/* Extending helping arm */}
        <line x1="202" y1="56" x2="156" y2="88" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Focal highlight on the clasped helping hands */}
      <circle cx="151" cy="90" r="18" fill="none" stroke="#fbbf24" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      <circle cx="148" cy="91" r="6" fill="#fbd3b4" {...ST} />
      <circle cx="154" cy="89" r="6" fill="#dfa378" {...ST} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Knowledge, secrets, and judgment
     ======================================================================== */

  'hear something on the grapevine': () => (
    <VocabSvgCanvas bg="#f7fee7">
      {/* Left: Clear whispering face profile (hair, eye, nose, open whispering mouth) + cupped hand */}
      <path
        d="M 14 54 C 42 52 50 72 48 84 L 56 91 L 47 96 L 51 101 L 44 105 C 44 120 34 126 14 128 Z"
        fill="#fbd3b4"
        {...ST}
      />
      <path d="M 14 54 C 34 46 50 56 49 70 C 38 64 26 68 14 76 Z" fill="#334155" {...ST_THIN} />
      <circle cx="38" cy="79" r="2.2" fill="#1e2f47" />
      <ellipse cx="47" cy="99" rx="3" ry="3.8" fill="#1e2f47" />
      {/* Cupped whispering hand next to mouth */}
      <path d="M 40 116 Q 58 112 60 95" fill="none" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <path d="M 40 116 Q 58 112 60 95" fill="none" stroke="#fbd3b4" strokeWidth="5.2" strokeLinecap="round" />

      {/* Whisper soundwaves traveling along the vine */}
      <g className="vv-anim-slide-right">
        <path d="M 66 84 A 12 12 0 0 1 66 104" fill="none" stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 76 78 A 18 18 0 0 1 76 110" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Winding green grapevine spanning from mouth to ear */}
      <path
        d="M 60 94 C 96 52 136 138 172 86 C 198 48 222 118 246 94"
        fill="none"
        stroke="#15803d"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Curling tendrils & green grape leaves */}
      <path d="M 98 76 C 94 58 112 56 108 68" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
      <path d="M 188 74 C 186 56 204 54 200 66" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="144" cy="84" rx="13" ry="8" transform="rotate(-28 144 84)" fill="#22c55e" {...ST_THIN} />
      <ellipse cx="212" cy="82" rx="13" ry="8" transform="rotate(24 212 82)" fill="#22c55e" {...ST_THIN} />

      {/* Hanging purple grape clusters */}
      <g className="vv-box vv-anim-float">
        {[
          [108, 102], [120, 102], [132, 102],
          [114, 113], [126, 113],
          [120, 124],
        ].map(([gx, gy], i) => (
          <circle key={i} cx={gx} cy={gy} r="7.5" fill="#7c3aed" {...ST_THIN} />
        ))}
      </g>
      <g className="vv-box vv-anim-float-delay">
        {[
          [178, 104], [190, 104],
          [184, 115],
        ].map(([gx, gy], i) => (
          <circle key={i} cx={gx} cy={gy} r="7" fill="#9333ea" {...ST_THIN} />
        ))}
      </g>

      {/* Right: Listening human ear + gossip ! bubble */}
      <path
        d="M 254 76 C 244 62 276 54 280 82 C 284 106 266 126 254 116 C 248 112 252 104 256 106"
        fill="#fbd3b4"
        {...ST}
      />
      <path d="M 262 78 C 272 78 272 102 260 102" fill="none" {...ST_THIN} />
      <g className="vv-box vv-anim-bounce">
        <circle cx="264" cy="40" r="12" fill="#ffffff" {...ST} />
        <text x="264" y="45" textAnchor="middle" fill="#7c3aed" fontSize="16" fontWeight="800">!</text>
      </g>
    </VocabSvgCanvas>
  ),

  'hit the nail on the head': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={176} rx={112} ry={6} />

      {/* Sturdy wooden timber beam */}
      <rect x="40" y="138" width="224" height="32" rx="6" fill="#b47b4c" {...ST} />
      <path d="M 56 150 Q 112 144 168 152 T 248 148" fill="none" stroke="#85532c" strokeWidth="1.8" />
      <path d="M 64 160 Q 134 156 218 162" fill="none" stroke="#85532c" strokeWidth="1.8" />

      {/* Steel nail standing straight up in the center */}
      <polygon points="139,94 149,94 147,154 144,162 141,154" fill="#cbd5e1" {...ST} />
      <rect x="130" y="88" width="28" height="7" rx="3" fill="#e2e8f0" {...ST} />

      {/* Bullseye impact burst right on the nail head */}
      <circle cx="144" cy="88" r="24" fill="none" stroke="#f59e0b" strokeWidth="2.8" className="vv-box vv-anim-pulse-ring" />
      <StarFourPoint cx={114} cy={76} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={174} cy={72} r={7} fill="#ef4444" className="vv-anim-twinkle-2" />

      {/* Precision hammer striking squarely onto the nail head */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '246px 118px' }}>
        <line x1="246" y1="118" x2="156" y2="70" stroke="#85532c" strokeWidth="9" strokeLinecap="round" />
        {/* Forged steel hammer head */}
        <path
          d="M 134 84 L 156 84 L 166 56 Q 176 52 184 60 L 172 68 L 160 68 L 154 84 Z"
          fill="#334155"
          {...ST}
        />
        <rect x="134" y="64" width="24" height="22" rx="3" fill="#475569" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'keep an eye on': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <GroundShadow cx={224} cy={164} rx={48} ry={8} />

      {/* Watchful sightline cone */}
      <polygon points="116,74 218,48 218,156 116,90" fill={`url(#${uid}-beam)`} />
      <line x1="116" y1="74" x2="210" y2="52" stroke="#285bcc" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" />
      <line x1="116" y1="90" x2="210" y2="152" stroke="#285bcc" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" />

      {/* Large attentive guardian eye on left */}
      <g>
        <path
          d="M 28 82 Q 74 42 120 82 Q 74 122 28 82 Z"
          fill="#ffffff"
          {...ST}
        />
        <g className="vv-box vv-anim-wave">
          <circle cx="80" cy="82" r="18" fill="#285bcc" {...ST_THIN} />
          <circle cx="80" cy="82" r="9" fill="#1e2f47" />
          <circle cx="85" cy="76" r="4" fill="#ffffff" />
        </g>
        <path d="M 34 62 Q 74 36 114 58" fill="none" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      </g>

      {/* Simmering pot on stove being closely watched */}
      <rect x="184" y="150" width="80" height="12" rx="4" fill="#475569" {...ST} />
      <circle cx="204" cy="146" r="3" fill="#38bdf8" />
      <circle cx="224" cy="146" r="3" fill="#38bdf8" />
      <circle cx="244" cy="146" r="3" fill="#38bdf8" />

      {/* Rising steam puffs */}
      <path d="M 212 88 Q 206 76 214 66" fill="none" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 234 86 Q 240 74 232 64" fill="none" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Pot body + rattling lid */}
      <rect x="192" y="102" width="64" height="42" rx="8" fill="#ef4444" {...ST} />
      <path d="M 182 114 L 192 114" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <path d="M 256 114 L 266 114" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <g className="vv-box vv-anim-shiver">
        <path d="M 190 100 Q 224 88 258 100 Z" fill="#cbd5e1" {...ST} />
        <circle cx="224" cy="90" r="4.5" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'let the cat out of the bag': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={64} ry={9} />

      {/* Popped unlocked padlock showing escaped secret */}
      <g className="vv-box vv-anim-float">
        <path d="M 74 78 L 74 68 A 8 8 0 0 1 90 68" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <rect x="70" y="78" width="22" height="18" rx="4" fill="#fbbf24" {...ST_THIN} />
      </g>

      {/* Ginger tabby cat springing joyfully UP out of the bag */}
      <g className="vv-box vv-anim-bounce">
        {/* Striped tail */}
        <path d="M 172 104 Q 198 92 194 72" fill="none" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
        {/* Torso & outstretched front paws */}
        <ellipse cx="152" cy="88" rx="22" ry="24" fill="#fb923c" {...ST} />
        <path d="M 134 78 L 112 64" stroke="#fb923c" strokeWidth="8" strokeLinecap="round" />
        <path d="M 170 78 L 192 64" stroke="#fb923c" strokeWidth="8" strokeLinecap="round" />
        <circle cx="111" cy="63" r="5" fill="#ffffff" {...ST_THIN} />
        <circle cx="193" cy="63" r="5" fill="#ffffff" {...ST_THIN} />

        {/* Cat head & pointy ears */}
        <polygon points="132,46 136,24 148,38" fill="#fb923c" {...ST} />
        <polygon points="172,46 168,24 156,38" fill="#fb923c" {...ST} />
        <circle cx="152" cy="52" r="20" fill="#fb923c" {...ST} />
        {/* Tabby stripes */}
        <line x1="152" y1="34" x2="152" y2="41" stroke="#c2410c" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="146" y1="36" x2="148" y2="42" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
        <line x1="158" y1="36" x2="156" y2="42" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
        {/* Wide bright eyes & open meow */}
        <circle cx="144" cy="50" r="3.2" fill="#16a34a" />
        <circle cx="160" cy="50" r="3.2" fill="#16a34a" />
        <polygon points="152,56 149,53 155,53" fill="#f43f5e" />
        <path d="M 146 60 Q 152 66 158 60" fill="#ef4444" {...ST_THIN} />
      </g>

      {/* Open burlap bag with untied red ribbon */}
      <path
        d="M 110 104 Q 98 138 106 164 Q 152 172 198 164 Q 206 138 194 104 Q 152 114 110 104 Z"
        fill="#dfc192"
        {...ST}
      />
      <path d="M 106 104 Q 128 94 152 106 Q 176 94 198 104" fill="#c7a26b" {...ST} />
      <path d="M 112 112 Q 96 122 92 136" fill="none" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 192 112 Q 208 122 212 136" fill="none" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />

      <StarFourPoint cx={218} cy={46} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'on the ball': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={48} ry={8} />

      {/* Large geometric striped balance ball */}
      <circle cx="152" cy="140" r="30" fill="#285bcc" {...ST} />
      <path d="M 132 118 Q 152 140 132 162" fill="none" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" />
      <path d="M 172 118 Q 152 140 172 162" fill="none" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" />
      <circle cx="142" cy="128" r="4" fill="#ffffff" opacity="0.7" />

      {/* Sharp, alert person poised effortlessly on top of the ball */}
      <g className="vv-box vv-anim-float">
        <line x1="148" y1="88" x2="146" y2="110" stroke="#1e3a8a" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 156 88 L 168 98 L 158 108" fill="none" stroke="#1e3a8a" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="138" y="56" width="28" height="34" rx="9" fill="#0d9488" {...ST} />
        <path d="M 138 64 L 114 54" stroke="#0d9488" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 166 64 L 190 54" stroke="#0d9488" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="152" cy="38" r="13" fill="#fbd3b4" {...ST} />
        <circle cx="148" cy="37" r="1.8" fill="#1e2f47" />
        <circle cx="156" cy="37" r="1.8" fill="#1e2f47" />
        <path d="M 147 43 Q 152 47 157 43" fill="none" {...ST_THIN} />
      </g>

      {/* Three orbiting sharpness/task badges (check, lightning, bullseye) */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="86" cy="64" r="15" fill="#22c55e" {...ST} />
        <path d="M 80 64 L 85 69 L 93 59" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="218" cy="64" r="15" fill="#fbbf24" {...ST} />
        <polygon points="220,54 212,65 218,65 216,74 225,63 219,63" fill="#ffffff" />
      </g>
      <StarFourPoint cx={184} cy={24} r={7} fill="#38bdf8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'over the top': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={74} cy={166} rx={30} ry={6} />
      <GroundShadow cx={198} cy={166} rx={48} ry={8} />

      {/* Calm normal baseline bar/cup on left */}
      <rect x="54" y="114" width="40" height="48" rx="6" fill="#93c5fd" {...ST} />

      {/* Horizontal red normal-limit threshold line */}
      <line x1="28" y1="96" x2="276" y2="96" stroke="#ef4444" strokeWidth="2.8" strokeDasharray="7 5" strokeLinecap="round" />

      {/* Extravagant, excessive column blasting way OVER the top limit */}
      <rect x="168" y="34" width="60" height="128" rx="8" fill="#f43f5e" {...ST} />
      <rect x="168" y="64" width="60" height="32" fill="#fbbf24" {...ST_THIN} />
      <rect x="168" y="96" width="60" height="32" fill="#8b5cf6" {...ST_THIN} />

      {/* Giant golden crown + fireworks erupting way above the top */}
      <g className="vv-box vv-anim-slide-up">
        <polygon
          points="174,36 170,16 186,26 198,12 210,26 226,16 222,36"
          fill="#fde047"
          {...ST}
        />
        <DirectionArrow x1={250} y1={86} x2={250} y2={26} color="#ef4444" width={3.6} head={9} />
      </g>

      <circle cx="198" cy="28" r="26" fill="none" stroke="#ec4899" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <StarFourPoint cx={142} cy={38} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={256} cy={56} r={7.5} fill="#ec4899" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={148} cy={72} r={6} fill="#a855f7" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'take something with a pinch of salt': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={248} cy={168} rx={28} ry={6} />

      {/* Left: Exaggerated tall-tale speech bubble (giant fish claim!) */}
      <rect x="24" y="38" width="144" height="96" rx="16" fill="#ffffff" {...ST} />
      <polygon points="52,134 40,152 70,134" fill="#ffffff" {...ST} />
      <line x1="53" y1="134" x2="69" y2="134" stroke="#ffffff" strokeWidth="3" />
      {/* Giant exaggerated blue fish inside speech bubble */}
      <path
        d="M 42 86 C 68 54 118 54 138 86 C 118 118 68 118 42 86 Z"
        fill="#3b82f6"
        {...ST}
      />
      <polygon points="136,86 156,68 156,104" fill="#60a5fa" {...ST} />
      <circle cx="62" cy="80" r="3.5" fill="#ffffff" />
      <circle cx="62" cy="80" r="1.8" fill="#1e2f47" />
      <text x="96" y="58" textAnchor="middle" fill="#ef4444" fontSize="14" fontWeight="800">!!!</text>

      {/* Right top: Sleeve cuff + pinching fingers entering cleanly from right edge */}
      <g>
        <path d="M 278 28 L 228 46 Q 214 50 214 58 Q 224 62 238 56 L 278 46 Z" fill="#fbd3b4" {...ST} />
        <path d="M 244 54 Q 222 68 214 64 Q 212 58 228 54" fill="#dfa378" {...ST} />
        <polygon points="274,24 308,16 308,42 276,49" fill="#285bcc" {...ST} />
        <polygon points="270,26 278,24 280,48 272,50" fill="#ffffff" {...ST_THIN} />
      </g>

      {/* Falling white/cyan salt crystals */}
      <rect x="206" y="76" width="5" height="5" transform="rotate(45 208 78)" fill="#38bdf8" className="vv-anim-snow" />
      <rect x="218" y="84" width="5" height="5" transform="rotate(25 220 86)" fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" className="vv-anim-snow-2" />
      <rect x="198" y="92" width="4.5" height="4.5" transform="rotate(45 200 94)" fill="#38bdf8" className="vv-anim-snow-3" />

      {/* Classic glass salt shaker at bottom right */}
      <path d="M 232 120 L 264 120 L 268 162 L 228 162 Z" fill="#e0f2fe" {...ST} />
      <polygon points="231,140 265,140 267,160 229,160" fill="#ffffff" />
      <path d="M 232 120 A 16 12 0 0 1 264 120 Z" fill="#94a3b8" {...ST} />

      {/* Skeptical raised-eyebrow face badge */}
      <circle cx="196" cy="144" r="16" fill="#fef3c7" {...ST} />
      <line x1="188" y1="138" x2="194" y2="139" {...ST_THIN} />
      <path d="M 199 136 Q 203 132 207 136" fill="none" {...ST_THIN} />
      <circle cx="191" cy="143" r="1.8" fill="#1e2f47" />
      <circle cx="203" cy="143" r="1.8" fill="#1e2f47" />
      <line x1="191" y1="151" x2="202" y2="149" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'spill the beans': () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Tabletop */}
      <rect x="18" y="136" width="268" height="36" rx="8" fill="#f5ead6" {...ST} />

      {/* Tipped-over glass jar on left */}
      <g transform="rotate(68 92 102)">
        <rect x="68" y="64" width="48" height="68" rx="10" fill="#e0f2fe" opacity="0.88" {...ST} />
        <rect x="74" y="54" width="36" height="10" rx="3" fill="#94a3b8" {...ST} />
        <line x1="76" y1="76" x2="76" y2="118" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Tumbling mid-air beans pouring from the jar mouth */}
      <g className="vv-box vv-anim-slide-right">
        <ellipse cx="144" cy="116" rx="9" ry="6" transform="rotate(24 144 116)" fill="#b45309" {...ST_THIN} />
        <ellipse cx="164" cy="124" rx="9" ry="6" transform="rotate(-18 164 124)" fill="#9a3412" {...ST_THIN} />
      </g>

      {/* Spilled glossy beans scattered across table */}
      {[
        [152, 146, -15, '#9a3412'],
        [174, 142, 22, '#b45309'],
        [194, 150, -28, '#dc2626'],
        [214, 143, 14, '#9a3412'],
        [236, 152, -12, '#b45309'],
        [182, 156, 8, '#78350f'],
        [252, 144, 30, '#dc2626'],
      ].map(([bx, by, rot, color], idx) => (
        <g key={idx} transform={`rotate(${rot} ${bx} ${by})`}>
          <ellipse cx={bx} cy={by} rx="9.5" ry="6" fill={color} {...ST_THIN} />
          <path d={`M ${bx - 3} ${by - 2} Q ${bx} ${by - 4} ${bx + 3} ${by - 2}`} fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}

      {/* Secret-revealed exclamation burst above spilled beans */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="204" cy="84" r="16" fill="#ffffff" {...ST} />
        <text x="204" y="90" textAnchor="middle" fill="#ef4444" fontSize="19" fontWeight="800">!</text>
      </g>
      <path d="M 176 74 L 166 64" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 232 74 L 242 64" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Well-being and relaxing
     ======================================================================== */

  'feel under the weather': () => (
    <VocabSvgCanvas bg="#edf2f7">
      <GroundShadow cx={152} cy={170} rx={82} ry={8} />

      {/* Drizzling raindrop lines under personal cloud */}
      <line x1="126" y1="68" x2="120" y2="82" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="152" y1="70" x2="146" y2="84" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="178" y1="68" x2="172" y2="82" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain-3" />

      {/* Personal dark gray raincloud hovering directly overhead */}
      <path
        d="M 106 58 Q 92 58 92 44 Q 92 32 108 30 Q 116 16 138 18 Q 156 10 174 22 Q 194 20 198 36 Q 212 38 210 52 Q 208 60 194 60 Z"
        fill="#64748b"
        {...ST}
      />

      {/* Huddled person wrapped in warm blanket + thermometer */}
      <g className="vv-box vv-anim-shiver">
        {/* Cozy amber quilt dome */}
        <path
          d="M 94 166 Q 96 104 152 104 Q 208 104 210 166 Z"
          fill="#fbbf24"
          {...ST}
        />
        <path d="M 116 122 Q 152 132 188 122" fill="none" stroke="#d97706" strokeWidth="2" />

        {/* Tired face + blue ice pack + thermometer */}
        <circle cx="152" cy="108" r="21" fill="#fbd3b4" {...ST} />
        <rect x="134" y="80" width="36" height="11" rx="5" fill="#38bdf8" {...ST} />
        {/* Droopy eyes & flushed cheeks */}
        <line x1="141" y1="106" x2="148" y2="108" {...ST_THIN} />
        <line x1="163" y1="106" x2="156" y2="108" {...ST_THIN} />
        <circle cx="139" cy="114" r="4" fill="#f87171" opacity="0.65" />
        <circle cx="165" cy="114" r="4" fill="#f87171" opacity="0.65" />
        <path d="M 147 119 Q 152 115 157 119" fill="none" {...ST_THIN} />
        {/* Clinical thermometer */}
        <line x1="155" y1="118" x2="178" y2="128" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="155" y1="118" x2="178" y2="128" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="178" cy="128" r="3" fill="#ef4444" />
      </g>

      {/* Steaming mug of tea beside */}
      <path d="M 244 132 Q 240 122 246 114" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <rect x="234" y="140" width="22" height="24" rx="4" fill="#ffffff" {...ST} />
      <path d="M 256 146 A 6 6 0 0 1 256 158" fill="none" {...ST} />
    </VocabSvgCanvas>
  ),

  'let your hair down': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={182} cy={170} rx={72} ry={8} />

      {/* Left: Unclipped hair tie / scrunchie tossed freely aside + formal bag set down */}
      <rect x="38" y="132" width="40" height="28" rx="5" fill="#64748b" {...ST} />
      <path d="M 50 132 L 50 126 L 66 126 L 66 132" fill="none" {...ST_THIN} />
      <g className="vv-box vv-anim-float-delay">
        <circle cx="68" cy="76" r="11" fill="none" stroke="#ec4899" strokeWidth="5" strokeDasharray="18 8" />
      </g>

      {/* Plush teal lounge armchair */}
      <line x1="138" y1="154" x2="132" y2="168" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <line x1="226" y1="154" x2="232" y2="168" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <rect x="126" y="64" width="112" height="84" rx="26" fill="#14b8a6" {...ST} />
      <rect x="114" y="108" width="136" height="48" rx="18" fill="#0d9488" {...ST} />

      {/* Flowing unbound chestnut hair cascading in lush waves */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 156 68 C 134 78 128 112 138 134 C 148 142 160 128 162 114 L 202 114 C 204 128 216 142 226 134 C 236 112 230 78 208 68 Z"
          fill="#92400e"
          {...ST}
        />
        <path d="M 146 84 Q 138 104 146 122" fill="none" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 218 84 Q 226 104 218 122" fill="none" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Blissfully relaxed person leaning back */}
      <path d="M 152 146 Q 156 104 182 104 Q 208 104 212 146 Z" fill="#fb7185" {...ST} />
      <circle cx="182" cy="80" r="18" fill="#fbd3b4" {...ST} />
      <path d="M 164 74 Q 182 56 200 74 Q 188 68 164 74 Z" fill="#92400e" {...ST_THIN} />
      {/* Peaceful closed eyes & serene smile */}
      <path d="M 171 79 Q 175 83 179 79" fill="none" {...ST_THIN} />
      <path d="M 185 79 Q 189 83 193 79" fill="none" {...ST_THIN} />
      <path d="M 176 89 Q 182 94 188 89" fill="none" {...ST_THIN} />

      {/* Relaxing ambient music note & sparkle */}
      <g className="vv-box vv-anim-float">
        <circle cx="254" cy="54" r="4.5" fill="#a855f7" {...ST_THIN} />
        <path d="M 258 54 L 258 36 Q 268 39 266 46" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={116} cy={44} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
