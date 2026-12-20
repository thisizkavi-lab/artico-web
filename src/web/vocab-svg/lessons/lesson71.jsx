import React from 'react'
import {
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

/* ==========================================================================
   Lesson 71: Fitness and well-being (53 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   Every term renders bespoke geometric & animated vector illustration.
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Exercise and training (23 terms)
     ======================================================================== */

  aerobics: (uid) => (
    <VocabSvgCanvas bg="#fdf4ff">
      <defs>
        <linearGradient id={`${uid}-step`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#db2777" />
        </linearGradient>
      </defs>
      <rect x="0" y="152" width="304" height="40" fill="#f3e8ff" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#d8b4fe" strokeWidth="2" />
      <GroundShadow cx={152} cy={169} rx={72} ry={8} />

      {/* Studio speaker on left */}
      <rect x="28" y="96" width="34" height="54" rx="6" fill="#334155" {...ST} />
      <circle cx="45" cy="112" r="7" fill="#64748b" {...ST_THIN} />
      <circle cx="45" cy="133" r="10" fill="#ec4899" {...ST_THIN} />
      <circle cx="45" cy="133" r="4" fill="#1e2f47" />

      {/* Floating musical rhythm notes */}
      <g className="vv-box vv-anim-float">
        <circle cx="76" cy="68" r="5" fill="#7c3aed" />
        <path d="M 80 68 L 80 46 L 92 50 L 92 56 L 80 52" fill="#7c3aed" stroke="#7c3aed" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="230" cy="62" r="4.5" fill="#ec4899" />
        <circle cx="246" cy="57" r="4.5" fill="#ec4899" />
        <path d="M 234 62 L 234 42 L 250 37 L 250 57" fill="none" stroke="#ec4899" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Aerobic step platform */}
      <rect x="96" y="154" width="22" height="12" rx="3" fill="#0d9488" {...ST} />
      <rect x="186" y="154" width="22" height="12" rx="3" fill="#0d9488" {...ST} />
      <rect x="92" y="142" width="120" height="13" rx="5" fill={`url(#${uid}-step)`} {...ST} />
      <line x1="108" y1="146" x2="196" y2="146" stroke="#fbcfe8" strokeWidth="2" strokeLinecap="round" />

      {/* Energetic aerobics dancer */}
      <g className="vv-box vv-anim-bounce">
        {/* Legs stepping onto platform */}
        <path d="M 144 108 L 134 126 L 136 142" fill="none" stroke="#1e3a8a" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 160 108 L 174 128 L 168 148" fill="none" stroke="#1e3a8a" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="128" y="138" width="15" height="6" rx="3" fill="#ffffff" {...ST_THIN} />
        <rect x="162" y="146" width="15" height="6" rx="3" fill="#ffffff" {...ST_THIN} />

        {/* Sporty leotard / top */}
        <path d="M 138 72 L 166 72 L 162 110 L 142 110 Z" fill="#14b8a6" {...ST} />
        <path d="M 141 96 L 163 96" stroke="#fde047" strokeWidth="3.5" />

        {/* Raised V-arms with wristbands */}
        <path d="M 140 76 L 116 44" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
        <path d="M 164 76 L 188 44" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
        <line x1="120" y1="50" x2="114" y2="43" stroke="#ec4899" strokeWidth="8" strokeLinecap="round" />
        <line x1="184" y1="50" x2="190" y2="43" stroke="#ec4899" strokeWidth="8" strokeLinecap="round" />

        {/* Head + neon sweatband */}
        <circle cx="152" cy="52" r="14" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 138 47 Q 152 43 166 47" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" />
        <circle cx="147" cy="53" r="1.6" fill="#1e2f47" />
        <circle cx="157" cy="53" r="1.6" fill="#1e2f47" />
        <path d="M 147 59 Q 152 63 157 59" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'boot camp': (uid) => (
    <VocabSvgCanvas bg="#f4f8ec">
      <defs>
        <linearGradient id={`${uid}-turf`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9f99d" />
          <stop offset="100%" stopColor="#bef264" />
        </linearGradient>
      </defs>
      <rect x="0" y="152" width="304" height="40" fill={`url(#${uid}-turf)`} />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#65a30d" strokeWidth="2.2" />
      <GroundShadow cx={162} cy={164} rx={86} ry={8} opacity={0.13} />

      {/* Orange field drill cone */}
      <polygon points="48,118 34,154 62,154" fill="#f97316" {...ST} />
      <polygon points="43,131 53,131 56,139 40,139" fill="#ffffff" />
      <rect x="29" y="153" width="38" height="5" rx="2" fill="#ea580c" {...ST_THIN} />

      {/* Coach whistle badge top-right */}
      <g>
        <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '250px 44px' }}>
          <line x1="224" y1="36" x2="215" y2="31" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="222" y1="46" x2="212" y2="47" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="227" y1="55" x2="219" y2="61" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        </g>
        <path d="M 232 40 L 254 40 A 11 11 0 1 1 246 53 L 232 47 Z" fill="#cbd5e1" {...ST} />
        <circle cx="255" cy="46" r="4" fill="#475569" />
        <circle cx="268" cy="46" r="3.5" fill="none" stroke="#1e2f47" strokeWidth="2" />
      </g>

      {/* Athlete driving low to flip heavy tractor tire */}
      <g>
        {/* Legs driving hard */}
        <path d="M 102 114 L 78 134 L 66 154" fill="none" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 108 114 L 124 132 L 118 154" fill="none" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="59" y="151" width="14" height="6" rx="2.5" fill="#4d7c0f" {...ST_THIN} />
        <rect x="113" y="151" width="14" height="6" rx="2.5" fill="#4d7c0f" {...ST_THIN} />

        {/* Olive military-fitness shirt */}
        <path d="M 96 114 L 126 90 L 136 102 L 108 122 Z" fill="#4d7c0f" {...ST} />
        {/* Arms pushing under tire */}
        <path d="M 128 95 L 154 106 L 166 96" fill="none" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {/* Head + camo cap */}
        <circle cx="132" cy="76" r="12" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 120 73 A 12 11 0 0 1 144 73 L 151 75 L 120 75 Z" fill="#3f6212" {...ST_THIN} />
      </g>

      {/* Massive heavy tractor tire tilted mid-flip */}
      <g transform="rotate(-36 192 118)">
        <ellipse cx="192" cy="118" rx="44" ry="20" fill="#334155" {...ST} />
        <ellipse cx="192" cy="108" rx="44" ry="20" fill="#475569" {...ST} />
        <ellipse cx="192" cy="108" rx="21" ry="9" fill="#1e293b" {...ST_THIN} />
        {/* Rugged tire tread lugs */}
        {[-30, -16, 0, 16, 30].map((dx) => (
          <line key={dx} x1={192 + dx} y1="125" x2={192 + dx} y2="135" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
        ))}
      </g>

      {/* Upward flip trajectory arrow */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={182} y1={72} x2={198} y2={42} color="#ea580c" width={3.6} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  cardio: (uid) => (
    <VocabSvgCanvas bg="#fef2f2">
      <defs>
        <linearGradient id={`${uid}-shoe`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={166} rx={98} ry={9} />

      {/* Circular aerobic endurance ring */}
      <circle cx="96" cy="94" r="52" fill="#ffffff" stroke="#fecaca" strokeWidth="5" />
      <path d="M 96 42 A 52 52 0 1 1 48 114" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />

      {/* Beating heart inside cardio emblem */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 96 124 C 60 100 62 68 81 68 C 90 68 96 76 96 81 C 96 76 102 68 111 68 C 130 68 132 100 96 124 Z"
          fill="#ef4444"
          {...ST}
        />
        <path d="M 74 82 A 10 10 0 0 1 84 74" fill="none" stroke="#fecaca" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Connecting ECG energy pulse line */}
      <path
        d="M 134 98 L 152 98 L 159 80 L 167 114 L 175 72 L 183 106 L 191 98 L 208 98"
        fill="none"
        stroke="#ef4444"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Dynamic running shoe in stride */}
      <g className="vv-box vv-anim-bounce">
        <g transform="rotate(-14 226 108)">
          <path
            d="M 184 114 L 196 86 L 214 94 L 236 96 C 254 97 268 106 270 116 L 182 118 Z"
            fill={`url(#${uid}-shoe)`}
            {...ST}
          />
          {/* White cushioned sole */}
          <path d="M 180 116 L 272 116 C 273 123 267 126 258 126 L 184 126 C 179 126 178 120 180 116 Z" fill="#ffffff" {...ST} />
          {/* Shoe stripes & laces */}
          <path d="M 208 114 L 222 100 L 232 100 L 218 114 Z" fill="#fbbf24" />
          <line x1="216" y1="93" x2="222" y2="89" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="225" y1="95" x2="231" y2="91" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        {/* Motion lines */}
        <line x1="176" y1="134" x2="196" y2="134" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="188" y1="142" x2="216" y2="142" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'circuit training': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Stadium circuit loop track */}
      <rect x="46" y="34" width="212" height="124" rx="54" fill="none" stroke="#cbd5e1" strokeWidth="6" strokeDasharray="8 7" />

      {/* Clockwise transition arrows */}
      <DirectionArrow x1={134} y1={34} x2={170} y2={34} color="#285bcc" width={3.4} head={8} />
      <DirectionArrow x1={258} y1={82} x2={258} y2={112} color="#285bcc" width={3.4} head={8} />
      <DirectionArrow x1={170} y1={158} x2={134} y2={158} color="#285bcc" width={3.4} head={8} />
      <DirectionArrow x1={46} y1={112} x2={46} y2={82} color="#285bcc" width={3.4} head={8} />

      {/* Center interval stopwatch */}
      <rect x="147" y="65" width="10" height="6" rx="2" fill="#1e2f47" />
      <circle cx="152" cy="96" r="24" fill="#ffffff" stroke="#285bcc" strokeWidth="3.5" />
      <path d="M 152 96 L 152 76 A 20 20 0 0 1 170 104 Z" fill="#dbeafe" />
      <g className="vv-pivot vv-anim-clock-sec" style={{ transformOrigin: '152px 96px' }}>
        <line x1="152" y1="96" x2="152" y2="78" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <circle cx="152" cy="96" r="3" fill="#1e2f47" />

      {/* Station 1 (Top-Left): Kettlebell */}
      <g>
        <circle cx="76" cy="52" r="22" fill="#ffffff" stroke="#f97316" strokeWidth="2.6" />
        <path d="M 69 47 A 7 7 0 0 1 83 47" fill="none" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <circle cx="76" cy="56" r="9.5" fill="#f97316" {...ST_THIN} />
        <circle cx="56" cy="36" r="8" fill="#f97316" />
        <text x="56" y="40" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">1</text>
      </g>

      {/* Station 2 (Top-Right): Jump Rope */}
      <g>
        <circle cx="228" cy="52" r="22" fill="#ffffff" stroke="#16a34a" strokeWidth="2.6" />
        <path d="M 218 60 C 216 38 240 38 238 60" fill="none" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="215" y="56" width="5" height="9" rx="2" fill="#1e2f47" />
        <rect x="236" y="56" width="5" height="9" rx="2" fill="#1e2f47" />
        <circle cx="248" cy="36" r="8" fill="#16a34a" />
        <text x="248" y="40" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">2</text>
      </g>

      {/* Station 3 (Bottom-Right): Dumbbell */}
      <g>
        <circle cx="228" cy="140" r="22" fill="#ffffff" stroke="#7c3aed" strokeWidth="2.6" />
        <line x1="215" y1="140" x2="241" y2="140" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
        <rect x="213" y="133" width="6" height="14" rx="2" fill="#7c3aed" {...ST_THIN} />
        <rect x="237" y="133" width="6" height="14" rx="2" fill="#7c3aed" {...ST_THIN} />
        <circle cx="248" cy="124" r="8" fill="#7c3aed" />
        <text x="248" y="128" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">3</text>
      </g>

      {/* Station 4 (Bottom-Left): Aerobic Step / Push-up */}
      <g>
        <circle cx="76" cy="140" r="22" fill="#ffffff" stroke="#ec4899" strokeWidth="2.6" />
        <rect x="62" y="138" width="28" height="6" rx="2" fill="#ec4899" {...ST_THIN} />
        <rect x="64" y="144" width="6" height="5" rx="1" fill="#0d9488" {...ST_THIN} />
        <rect x="82" y="144" width="6" height="5" rx="1" fill="#0d9488" {...ST_THIN} />
        <circle cx="56" cy="124" r="8" fill="#ec4899" />
        <text x="56" y="128" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">4</text>
      </g>
    </VocabSvgCanvas>
  ),

  'cool down': () => (
    <VocabSvgCanvas bg="#eff8ff">
      <GroundShadow cx={116} cy={166} rx={58} ry={8} />

      {/* Gentle cooling breeze lines */}
      <path d="M 32 62 Q 56 54 78 62" fill="none" stroke="#7dd3fc" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 26 80 Q 50 72 72 80" fill="none" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-wave-delay" />

      {/* Relaxed post-workout athlete with neck towel & chilled water */}
      <g>
        <line x1="106" y1="126" x2="102" y2="160" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <line x1="126" y1="126" x2="130" y2="160" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="94" y="158" width="15" height="6" rx="3" fill="#ffffff" {...ST_THIN} />
        <rect x="124" y="158" width="15" height="6" rx="3" fill="#ffffff" {...ST_THIN} />

        {/* Cool blue shirt */}
        <rect x="98" y="82" width="36" height="46" rx="10" fill="#3b82f6" {...ST} />

        {/* Ice-blue cooling towel draped around shoulders */}
        <path d="M 96 84 Q 116 78 136 84 L 138 110 L 128 110 L 127 90 L 105 90 L 104 112 L 94 112 Z" fill="#bae6fd" {...ST_THIN} />

        {/* Left arm relaxed, right arm holding cool water bottle */}
        <path d="M 98 88 L 84 114" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
        <path d="M 134 88 L 154 102 L 146 84" fill="none" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        {/* Chilled sports bottle */}
        <rect x="142" y="68" width="14" height="26" rx="4" fill="#38bdf8" {...ST_THIN} />
        <rect x="146" y="63" width="6" height="5" rx="1.5" fill="#1e2f47" />
        <line x1="145" y1="74" x2="145" y2="88" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" />

        {/* Calm smiling head */}
        <circle cx="116" cy="60" r="15" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 101 56 C 103 42 129 42 131 56 Z" fill="#334155" {...ST_THIN} />
        <path d="M 110 65 Q 116 69 122 65" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Cooling thermometer gauge on right */}
      <rect x="218" y="34" width="18" height="96" rx="9" fill="#ffffff" {...ST} />
      <circle cx="227" cy="138" r="17" fill="#ffffff" {...ST} />
      {/* Low cool-blue mercury */}
      <rect x="223" y="96" width="8" height="36" rx="4" fill="#0ea5e9" />
      <circle cx="227" cy="138" r="11.5" fill="#0ea5e9" />
      <circle cx="223" cy="134" r="3" fill="#bae6fd" />
      {[48, 62, 76, 90, 104].map((ty) => (
        <line key={ty} x1="236" y1={ty} x2="243" y2={ty} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      ))}

      {/* Downward cooling arrow + ice crystal */}
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={264} y1={52} x2={264} y2={106} color="#0284c7" width={3.8} head={9} />
      </g>
      <g className="vv-box vv-anim-float">
        <line x1="194" y1="44" x2="194" y2="62" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="186" y1="48" x2="202" y2="58" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="202" y1="48" x2="186" y2="58" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  exercise: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="36" y1="164" x2="268" y2="164" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <GroundShadow cx={152} cy={166} rx={58} ry={8} />

      {/* Bilateral jumping-jack motion arcs */}
      <path d="M 94 128 A 66 66 0 0 1 108 38" fill="none" stroke="#60a5fa" strokeWidth="2.8" strokeDasharray="6 5" strokeLinecap="round" />
      <path d="M 210 128 A 66 66 0 0 0 196 38" fill="none" stroke="#60a5fa" strokeWidth="2.8" strokeDasharray="6 5" strokeLinecap="round" />
      <StarFourPoint cx={74} cy={64} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={230} cy={64} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Full-body jumping jack figure */}
      <g className="vv-box vv-anim-bounce">
        {/* Wide star legs */}
        <line x1="143" y1="114" x2="120" y2="156" stroke={VV_PALETTE.skin} strokeWidth="7.5" strokeLinecap="round" />
        <line x1="161" y1="114" x2="184" y2="156" stroke={VV_PALETTE.skin} strokeWidth="7.5" strokeLinecap="round" />
        <path d="M 136 106 L 168 106 L 173 126 L 156 126 L 152 116 L 148 126 L 131 126 Z" fill="#1e3a8a" {...ST} />
        <rect x="111" y="153" width="16" height="6.5" rx="3" fill="#ef4444" {...ST_THIN} />
        <rect x="177" y="153" width="16" height="6.5" rx="3" fill="#ef4444" {...ST_THIN} />

        {/* Overhead sweeping arms */}
        <path d="M 138 78 Q 116 58 112 36" fill="none" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
        <path d="M 166 78 Q 188 58 192 36" fill="none" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />

        {/* Coral athletic t-shirt */}
        <path d="M 134 72 L 170 72 L 166 108 L 138 108 Z" fill="#ef4444" {...ST} />
        <path d="M 143 72 Q 152 80 161 72" fill="none" stroke="#ffffff" strokeWidth="2.4" />

        {/* Cheerful head */}
        <circle cx="152" cy="52" r="14" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 139 48 C 141 35 163 35 165 48 Z" fill="#1e2f47" />
        <circle cx="147" cy="53" r="1.6" fill="#1e2f47" />
        <circle cx="157" cy="53" r="1.6" fill="#1e2f47" />
        <path d="M 147 59 Q 152 63 157 59" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'exercise class': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Studio wall mirror panel */}
      <rect x="20" y="20" width="264" height="98" rx="10" fill="#e2ecf9" stroke="#cbd5e1" strokeWidth="2.2" />
      <line x1="46" y1="108" x2="94" y2="30" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
      <line x1="62" y1="108" x2="104" y2="40" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      <rect x="0" y="132" width="304" height="60" fill="#eef2f6" />
      <line x1="0" y1="132" x2="304" y2="132" stroke="#cbd5e1" strokeWidth="2" />

      {/* Instructor platform on left */}
      <rect x="26" y="148" width="76" height="14" rx="4" fill="#b47b4c" {...ST} />
      <g className="vv-box vv-anim-bounce">
        {/* Instructor */}
        <line x1="56" y1="116" x2="52" y2="148" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
        <line x1="72" y1="116" x2="76" y2="148" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
        <rect x="50" y="84" width="28" height="34" rx="7" fill="#ef4444" {...ST} />
        <line x1="50" y1="90" x2="34" y2="64" stroke={VV_PALETTE.skin} strokeWidth="6" strokeLinecap="round" />
        <line x1="78" y1="90" x2="94" y2="102" stroke={VV_PALETTE.skin} strokeWidth="6" strokeLinecap="round" />
        <circle cx="64" cy="68" r="11.5" fill={VV_PALETTE.skin} {...ST} />
        {/* Instructor headset mic */}
        <path d="M 55 68 Q 60 75 65 73" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Three synchronized class members on mats */}
      {[
        { cx: 146, cy: 158, shirt: '#0d9488', mat: '#5eead4' },
        { cx: 202, cy: 148, shirt: '#3b82f6', mat: '#93c5fd' },
        { cx: 256, cy: 158, shirt: '#7c3aed', mat: '#c4b5fd' },
      ].map((m, idx) => (
        <g key={idx}>
          <ellipse cx={m.cx} cy={m.cy + 4} rx="26" ry="6" fill={m.mat} {...ST_THIN} />
          <g className="vv-box vv-anim-bounce">
            <line x1={m.cx - 6} y1={m.cy - 26} x2={m.cx - 10} y2={m.cy + 2} stroke="#334155" strokeWidth="5.8" strokeLinecap="round" />
            <line x1={m.cx + 6} y1={m.cy - 26} x2={m.cx + 10} y2={m.cy + 2} stroke="#334155" strokeWidth="5.8" strokeLinecap="round" />
            <rect x={m.cx - 12} y={m.cy - 54} width="24" height="30" rx="6" fill={m.shirt} {...ST_THIN} />
            {/* Synchronized raised arm matching instructor */}
            <line x1={m.cx - 12} y1={m.cy - 48} x2={m.cx - 24} y2={m.cy - 70} stroke={VV_PALETTE.skin} strokeWidth="5.2" strokeLinecap="round" />
            <line x1={m.cx + 12} y1={m.cy - 48} x2={m.cx + 24} y2={m.cy - 38} stroke={VV_PALETTE.skin} strokeWidth="5.2" strokeLinecap="round" />
            <circle cx={m.cx} cy={m.cy - 67} r="9.5" fill={VV_PALETTE.skin} {...ST_THIN} />
          </g>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  fitness: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={76} ry={8} />

      {/* Three concentric fitness vitality rings */}
      <circle cx="152" cy="94" r="62" fill="#ffffff" stroke="#fee2e2" strokeWidth="8" />
      <path d="M 152 32 A 62 62 0 1 1 94 116" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />

      <circle cx="152" cy="94" r="49" fill="none" stroke="#dcfce7" strokeWidth="8" />
      <path d="M 152 45 A 49 49 0 1 1 108 72" fill="none" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" />

      <circle cx="152" cy="94" r="36" fill="none" stroke="#dbeafe" strokeWidth="8" />
      <path d="M 152 58 A 36 36 0 1 1 122 114" fill="none" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />

      {/* Central vibrant athletic figure */}
      <circle cx="152" cy="79" r="7.5" fill="#1e2f47" />
      <path d="M 137 86 Q 152 98 167 86" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 152 88 L 152 106 L 142 118 M 152 106 L 162 118" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Left satellite: Dumbbell icon */}
      <g className="vv-box vv-anim-float">
        <circle cx="52" cy="94" r="22" fill="#ffffff" {...ST} />
        <line x1="39" y1="94" x2="65" y2="94" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="37" y="86" width="6" height="16" rx="2" fill="#2563eb" {...ST_THIN} />
        <rect x="61" y="86" width="6" height="16" rx="2" fill="#2563eb" {...ST_THIN} />
      </g>

      {/* Right satellite: Heart + rising stamina bars */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="252" cy="68" r="20" fill="#ffffff" {...ST} />
        <path d="M 252 79 C 238 69 239 56 246 56 C 250 56 252 60 252 62 C 252 60 254 56 258 56 C 265 56 266 69 252 79 Z" fill="#ef4444" />
      </g>
      <g>
        <rect x="236" y="122" width="8" height="16" rx="2" fill="#4ade80" {...ST_THIN} />
        <rect x="248" y="114" width="8" height="24" rx="2" fill="#22c55e" {...ST_THIN} />
        <rect x="260" y="104" width="8" height="34" rx="2" fill="#16a34a" className="vv-box vv-anim-grow" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  jog: () => (
    <VocabSvgCanvas bg="#eef8f3">
      {/* Park grass & sandy jogging path */}
      <rect x="0" y="138" width="304" height="54" fill="#bbf7d0" />
      <rect x="0" y="150" width="304" height="42" fill="#fde68a" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#ca8a04" strokeWidth="2" />

      {/* Park tree in background */}
      <rect x="52" y="116" width="9" height="26" rx="2" fill="#85532c" {...ST_THIN} />
      <circle cx="56" cy="100" r="20" fill="#4ade80" {...ST_THIN} />
      <circle cx="44" cy="108" r="14" fill="#22c55e" {...ST_THIN} />
      <circle cx="68" cy="108" r="14" fill="#22c55e" {...ST_THIN} />

      <GroundShadow cx={154} cy={166} rx={44} ry={6.5} />

      {/* Steady moderate-pace jogger (upright torso, 90-deg bent elbows, moderate stride) */}
      <g className="vv-box vv-anim-bounce">
        {/* Back leg & front leg in gentle trot */}
        <path d="M 148 112 L 132 132 L 116 146" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 156 112 L 174 130 L 172 154" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="108" y="142" width="14" height="6" rx="3" transform="rotate(-32 115 145)" fill="#ffffff" {...ST_THIN} />
        <rect x="167" y="152" width="16" height="6" rx="3" fill="#ffffff" {...ST_THIN} />

        {/* Back arm bent 90 deg */}
        <path d="M 148 80 L 136 96 L 150 100" fill="none" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 148 80 L 136 96 L 150 100" fill="none" stroke={VV_PALETTE.skinDeep} strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Teal zip jogging top */}
        <path d="M 140 72 L 166 74 L 162 114 L 138 112 Z" fill="#0d9488" {...ST} />

        {/* Front arm bent cleanly at 90 deg */}
        <path d="M 156 80 L 146 98 L 168 96" fill="none" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 156 80 L 146 98 L 168 96" fill="none" stroke={VV_PALETTE.skin} strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Head with hair & sleek over-ear headphones positioned cleanly at ear */}
        <circle cx="156" cy="54" r="13.5" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 143 50 C 144 37 167 37 168 48 C 160 44 149 45 143 50 Z" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 149 50 C 149 35 162 35 162 42" fill="none" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="146" y="49" width="6.5" height="10" rx="3.2" fill="#3b82f6" {...ST_THIN} />
        <circle cx="163" cy="53" r="1.7" fill="#1e2f47" />
        <path d="M 160 59 Q 164 62 167 59" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
      </g>

      {/* Double steady-pace chevrons (>>) */}
      <path d="M 224 88 L 234 98 L 224 108" fill="none" stroke="#0d9488" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 238 88 L 248 98 L 238 108" fill="none" stroke="#0d9488" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'jump rope': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="42" y1="166" x2="262" y2="166" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
      <GroundShadow cx={152} cy={166} rx={44} ry={6} opacity={0.12} />

      {/* Ghost lower pass of rope */}
      <path d="M 98 98 C 102 178 202 178 206 98" fill="none" stroke="#fdba74" strokeWidth="2.6" strokeDasharray="6 5" />

      {/* Jumper mid-air with overhead spinning rope */}
      <g className="vv-box vv-anim-bounce">
        {/* Overhead orange rope arch */}
        <path d="M 98 98 C 92 12 212 12 206 98" fill="none" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" />

        {/* Legs together mid-hop */}
        <line x1="146" y1="112" x2="146" y2="146" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
        <line x1="158" y1="112" x2="158" y2="146" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
        <rect x="138" y="104" width="28" height="18" rx="4" fill="#1e3a8a" {...ST} />
        <rect x="139" y="144" width="12" height="6" rx="3" fill="#3b82f6" {...ST_THIN} />
        <rect x="153" y="144" width="12" height="6" rx="3" fill="#3b82f6" {...ST_THIN} />

        {/* Arms out holding rope handles */}
        <path d="M 138 78 L 112 96" stroke={VV_PALETTE.skin} strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 166 78 L 192 96" stroke={VV_PALETTE.skin} strokeWidth="6.5" strokeLinecap="round" />
        <rect x="94" y="94" width="18" height="7" rx="3" fill="#ef4444" {...ST_THIN} />
        <rect x="192" y="94" width="18" height="7" rx="3" fill="#ef4444" {...ST_THIN} />

        {/* Torso & head */}
        <rect x="138" y="70" width="28" height="36" rx="7" fill="#fbbf24" {...ST} />
        <circle cx="152" cy="51" r="13.5" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 139 47 C 142 35 162 35 165 47 Z" fill="#1e2f47" />
        <circle cx="147" cy="52" r="1.6" fill="#1e2f47" />
        <circle cx="157" cy="52" r="1.6" fill="#1e2f47" />
        <path d="M 147 58 Q 152 62 157 58" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'keep fit': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={88} ry={8} />

      {/* Weekly consistency tracker strip at top */}
      <rect x="30" y="20" width="244" height="46" rx="12" fill="#ffffff" {...ST} />
      {Array.from({ length: 7 }, (_, i) => {
        const cx = 56 + i * 32
        const done = i < 6
        return (
          <g key={i}>
            <circle
              cx={cx}
              cy="43"
              r="11.5"
              fill={done ? '#16a34a' : '#e2e8f0'}
              stroke={done ? '#15803d' : '#94a3b8'}
              strokeWidth="2"
            />
            {done && (
              <path
                d={`M ${cx - 5} 43 L ${cx - 1.5} 46.5 L ${cx + 5.5} 39.5`}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        )
      })}

      {/* Fit person curling light dumbbells consistently */}
      <g className="vv-box vv-anim-bounce">
        <line x1="126" y1="136" x2="122" y2="164" stroke="#1e293b" strokeWidth="7.5" strokeLinecap="round" />
        <line x1="146" y1="136" x2="150" y2="164" stroke="#1e293b" strokeWidth="7.5" strokeLinecap="round" />
        <rect x="118" y="98" width="36" height="40" rx="9" fill="#2563eb" {...ST} />
        <path d="M 118 106 L 98 116 L 102 96" fill="none" stroke={VV_PALETTE.skin} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 154 106 L 174 116 L 170 96" fill="none" stroke={VV_PALETTE.skin} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Light hand weights */}
        <line x1="94" y1="94" x2="110" y2="94" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <line x1="162" y1="94" x2="178" y2="94" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <circle cx="94" cy="94" r="4.5" fill="#06b6d4" {...ST_THIN} />
        <circle cx="110" cy="94" r="4.5" fill="#06b6d4" {...ST_THIN} />
        <circle cx="162" cy="94" r="4.5" fill="#06b6d4" {...ST_THIN} />
        <circle cx="178" cy="94" r="4.5" fill="#06b6d4" {...ST_THIN} />

        <circle cx="136" cy="80" r="13" fill={VV_PALETTE.skin} {...ST} />
        <circle cx="132" cy="79" r="1.5" fill="#1e2f47" />
        <circle cx="141" cy="79" r="1.5" fill="#1e2f47" />
        <path d="M 132 85 Q 136 89 141 85" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Glowing green health-shield badge on right */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 228 84 L 256 94 L 256 120 C 256 138 242 150 228 156 C 214 150 200 138 200 120 L 200 94 Z"
          fill="#dcfce7"
          stroke="#16a34a"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M 228 134 C 212 122 213 106 221 106 C 225 106 228 111 228 113 C 228 111 231 106 235 106 C 243 106 244 122 228 134 Z"
          fill="#16a34a"
        />
      </g>
    </VocabSvgCanvas>
  ),

  Pilates: () => (
    <VocabSvgCanvas bg="#f8f7ff">
      <GroundShadow cx={166} cy={166} rx={98} ry={8} />

      {/* Swiss stability ball on left */}
      <circle cx="64" cy="126" r="30" fill="#c4b5fd" {...ST} />
      <path d="M 35 120 Q 64 132 93 120" fill="none" stroke="#a78bfa" strokeWidth="2.2" />
      <path d="M 38 136 Q 64 146 90 136" fill="none" stroke="#a78bfa" strokeWidth="2.2" />
      <path d="M 46 106 A 18 18 0 0 1 64 100" fill="none" stroke="#ede9fe" strokeWidth="3" strokeLinecap="round" />

      {/* Teal Pilates mat */}
      <rect x="98" y="152" width="176" height="9" rx="4.5" fill="#14b8a6" {...ST} />

      {/* Core engagement aura */}
      <circle cx="176" cy="126" r="18" fill="none" stroke="#f59e0b" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />

      {/* Classic Pilates Teaser V-sit pose */}
      <g>
        {/* Elongated straight V-legs */}
        <line x1="176" y1="146" x2="242" y2="86" stroke="#312e81" strokeWidth="9" strokeLinecap="round" />
        <path d="M 242 86 L 254 82" stroke={VV_PALETTE.skin} strokeWidth="6" strokeLinecap="round" />

        {/* Straight controlled spine */}
        <line x1="176" y1="146" x2="132" y2="96" stroke="#7c3aed" strokeWidth="13" strokeLinecap="round" />
        <circle cx="176" cy="146" r="7" fill="#312e81" />

        {/* Parallel reaching arms */}
        <line x1="140" y1="104" x2="206" y2="96" stroke={VV_PALETTE.skin} strokeWidth="6.5" strokeLinecap="round" />

        {/* Head aligned with spine */}
        <circle cx="120" cy="80" r="12.5" fill={VV_PALETTE.skin} {...ST} />
        <circle cx="109" cy="76" r="5" fill="#1e2f47" />
        <path d="M 122 83 Q 126 85 129 82" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'push-up / press-up (often UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={98} ry={7} />
      <rect x="48" y="154" width="208" height="8" rx="4" fill="#3b82f6" {...ST} />

      {/* Dashed lower chest position outline */}
      <line x1="76" y1="148" x2="210" y2="134" stroke="#94a3b8" strokeWidth="4" strokeDasharray="6 5" strokeLinecap="round" />

      {/* Solid straight-body push-up figure */}
      <g>
        {/* Feet planted on toes */}
        <path d="M 74 136 L 68 153 L 82 153" fill="none" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        {/* Straight legs & glutes */}
        <line x1="74" y1="138" x2="146" y2="112" stroke="#1e293b" strokeWidth="10" strokeLinecap="round" />
        {/* Rigid plank torso */}
        <line x1="146" y1="112" x2="204" y2="92" stroke="#2563eb" strokeWidth="13" strokeLinecap="round" />
        {/* Arms pressing vertically into mat */}
        <path d="M 198 94 L 194 124 L 200 152" fill="none" stroke={VV_PALETTE.skin} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="196" y1="152" x2="212" y2="152" stroke={VV_PALETTE.skin} strokeWidth="6" strokeLinecap="round" />

        {/* Head aligned with spine */}
        <circle cx="222" cy="84" r="12.5" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 212 78 C 216 68 232 70 234 80 Z" fill="#1e2f47" />
      </g>

      {/* Upward press-up arrow */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={146} y1={88} x2={146} y2={48} color="#285bcc" width={3.8} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  run: () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Red athletic running track with lane lines */}
      <rect x="0" y="144" width="304" height="48" fill="#ea580c" />
      <line x1="0" y1="144" x2="304" y2="144" stroke="#ffffff" strokeWidth="2.5" />
      <line x1="0" y1="164" x2="304" y2="164" stroke="#fed7aa" strokeWidth="2" strokeDasharray="18 10" />
      <GroundShadow cx={166} cy={158} rx={48} ry={6} opacity={0.16} />

      {/* High-speed wind lines */}
      <g className="vv-box vv-anim-slide-left">
        <line x1="34" y1="68" x2="96" y2="68" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
        <line x1="22" y1="92" x2="84" y2="92" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
        <line x1="42" y1="116" x2="92" y2="116" stroke="#fdba74" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Fast forward-leaning sprinter */}
      <g className="vv-box vv-anim-bounce">
        {/* Back arm & extended drive leg */}
        <path d="M 164 78 L 132 82 L 118 68" fill="none" stroke={VV_PALETTE.skinDeep} strokeWidth="6.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 152 108 L 122 126 L 96 138" fill="none" stroke={VV_PALETTE.skinDeep} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="86" y="132" width="15" height="6" rx="3" transform="rotate(-38 94 135)" fill="#fbbf24" {...ST_THIN} />

        {/* High-knee front leg */}
        <path d="M 158 108 L 198 104 L 190 136" fill="none" stroke={VV_PALETTE.skin} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="184" y="134" width="17" height="6.5" rx="3" fill="#fbbf24" {...ST_THIN} />
        <path d="M 142 100 L 168 102 L 178 114 L 138 114 Z" fill="#1e293b" {...ST} />

        {/* Forward-leaning sprint singlet */}
        <path d="M 158 68 L 182 76 L 166 108 L 142 100 Z" fill="#ef4444" {...ST} />

        {/* Front pumping arm */}
        <path d="M 174 76 L 194 94 L 214 78" fill="none" stroke={VV_PALETTE.skin} strokeWidth="6.8" strokeLinecap="round" strokeLinejoin="round" />

        {/* Sprinter head */}
        <circle cx="186" cy="54" r="13" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 173 50 C 176 38 196 40 198 51 Z" fill="#1e2f47" />
        <circle cx="193" cy="53" r="1.6" fill="#1e2f47" />
      </g>

      {/* Triple sprint chevrons (>>>) */}
      {[240, 254, 268].map((x) => (
        <path key={x} d={`M ${x} 78 L ${x + 11} 90 L ${x} 102`} fill="none" stroke="#dc2626" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </VocabSvgCanvas>
  ),

  'sit-up': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={166} rx={98} ry={7} />
      <rect x="46" y="152" width="212" height="9" rx="4.5" fill="#2563eb" {...ST} />

      {/* Dashed flat supine starting outline */}
      <line x1="78" y1="143" x2="152" y2="145" stroke="#94a3b8" strokeWidth="6" strokeDasharray="6 5" strokeLinecap="round" />
      <circle cx="66" cy="141" r="10" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="4 4" />

      {/* Curved crunch trajectory arrow */}
      <g className="vv-box vv-anim-slide-up">
        <path d="M 76 116 A 58 58 0 0 1 118 64" fill="none" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 109 64 L 119 63 L 117 73" fill="none" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Sit-up figure with bent knees & hands behind head */}
      <g>
        {/* Bent knees & planted sneakers */}
        <path d="M 158 144 L 200 104 L 232 148" fill="none" stroke="#1e293b" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="226" y="145" width="18" height="7" rx="3" fill="#ffffff" {...ST_THIN} />

        {/* Crunching torso + glowing core highlight */}
        <line x1="158" y1="144" x2="122" y2="100" stroke="#0d9488" strokeWidth="14" strokeLinecap="round" />
        <circle cx="146" cy="126" r="12" fill="none" stroke="#fbbf24" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />

        {/* Head & bent elbow behind ear */}
        <circle cx="110" cy="84" r="12.5" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 126 102 L 138 76 L 114 80" fill="none" stroke={VV_PALETTE.skin} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  skip: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="156" width="304" height="36" fill="#e2e8f0" />
      <line x1="0" y1="156" x2="304" y2="156" stroke="#94a3b8" strokeWidth="2" />

      {/* Dotted playful multi-hop skipping trail */}
      <path
        d="M 28 156 Q 58 110 88 156 Q 118 110 148 156 Q 172 120 190 140"
        fill="none"
        stroke="#3b82f6"
        strokeWidth="3"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <circle cx="28" cy="156" r="3.5" fill="#3b82f6" />
      <circle cx="88" cy="156" r="3.5" fill="#3b82f6" />
      <circle cx="148" cy="156" r="3.5" fill="#3b82f6" />

      <GroundShadow cx={206} cy={164} rx={36} ry={5.5} />

      {/* Light playful skipping figure hopping on one foot with high knee */}
      <g className="vv-box vv-anim-bounce">
        {/* Hopping leg + raised front knee */}
        <path d="M 198 106 L 194 128 L 188 148" fill="none" stroke={VV_PALETTE.skin} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 206 106 L 230 98 L 224 122" fill="none" stroke={VV_PALETTE.skin} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="180" y="145" width="15" height="6" rx="3" fill="#ec4899" {...ST_THIN} />
        <rect x="218" y="120" width="15" height="6" rx="3" fill="#ec4899" {...ST_THIN} />
        <rect x="190" y="96" width="24" height="16" rx="4" fill="#1e3a8a" {...ST} />

        {/* Cheerful swinging arms */}
        <path d="M 196 72 L 174 88" stroke={VV_PALETTE.skin} strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 210 72 L 236 62" stroke={VV_PALETTE.skin} strokeWidth="6.5" strokeLinecap="round" />

        {/* Bright yellow tee & smiling head */}
        <rect x="190" y="66" width="24" height="32" rx="7" fill="#fbbf24" {...ST} />
        <circle cx="204" cy="48" r="13" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 192 44 C 195 33 213 33 216 44 Z" fill="#85532c" {...ST_THIN} />
        <circle cx="210" cy="48" r="1.6" fill="#1e2f47" />
        <path d="M 206 54 Q 210 58 214 54" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  squat: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={158} cy={166} rx={64} ry={7} />
      <rect x="92" y="158" width="132" height="7" rx="3.5" fill="#475569" {...ST_THIN} />

      {/* Subtle standing starting outline */}
      <circle cx="156" cy="36" r="11" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="156" y1="48" x2="156" y2="96" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="5 5" />

      {/* Bidirectional vertical squat arrow */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={84} y1={66} x2={84} y2={128} color="#285bcc" width={3.6} head={8} />
        <DirectionArrow x1={84} y1={128} x2={84} y2={66} color="#285bcc" width={3.6} head={8} />
      </g>

      {/* Deep parallel squat side-profile */}
      <g>
        {/* Shins & horizontal thighs */}
        <path d="M 164 155 L 184 122 L 130 122" fill="none" stroke={VV_PALETTE.skin} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 130 122 L 160 122" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" />
        <rect x="158" y="152" width="22" height="7" rx="3" fill="#ef4444" {...ST_THIN} />

        {/* Proud flat angled torso */}
        <line x1="130" y1="120" x2="158" y2="78" stroke="#2563eb" strokeWidth="14" strokeLinecap="round" />

        {/* Extended horizontal counterbalance arms */}
        <line x1="158" y1="80" x2="212" y2="82" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />

        {/* Head looking straight forward */}
        <circle cx="166" cy="58" r="13" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 154 53 C 157 42 175 42 178 53 Z" fill="#1e2f47" />
        <circle cx="173" cy="58" r="1.6" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  stretch: () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={166} rx={78} ry={7} />
      <rect x="74" y="156" width="156" height="8" rx="4" fill="#a855f7" {...ST} />

      {/* Opposing elongation arrows */}
      <DirectionArrow x1={146} y1={28} x2={96} y2={28} color="#ec4899" width={3.2} head={7} />
      <DirectionArrow x1={158} y1={28} x2={208} y2={28} color="#ec4899" width={3.2} head={7} />

      {/* Supple lateral overhead side-stretch */}
      <g>
        {/* Wide planted legs */}
        <line x1="142" y1="112" x2="112" y2="156" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <line x1="158" y1="112" x2="192" y2="156" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />

        {/* Curved lateral-bending torso */}
        <path d="M 150 112 Q 154 88 170 76" fill="none" stroke="#ec4899" strokeWidth="15" strokeLinecap="round" />

        {/* Lower hand sliding down right leg */}
        <line x1="172" y1="82" x2="184" y2="126" stroke={VV_PALETTE.skin} strokeWidth="6.5" strokeLinecap="round" />

        {/* Sweeping overhead stretch arm */}
        <g className="vv-box vv-anim-wave">
          <path d="M 158 74 Q 168 42 214 56" fill="none" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
          <path d="M 148 56 Q 174 28 218 46" fill="none" stroke="#f472b6" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
        </g>

        {/* Tilted relaxed head */}
        <circle cx="178" cy="60" r="12.5" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 174 63 Q 178 66 183 63" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  train: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="148" width="304" height="44" fill="#e2ecf9" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#93c5fd" strokeWidth="2" />

      {/* Top-left progressive training metrics card */}
      <rect x="24" y="22" width="66" height="50" rx="10" fill="#ffffff" {...ST} />
      <rect x="34" y="50" width="9" height="14" rx="2" fill="#86efac" />
      <rect x="48" y="40" width="9" height="24" rx="2" fill="#4ade80" />
      <rect x="62" y="29" width="9" height="35" rx="2" fill="#16a34a" className="vv-box vv-anim-grow" />

      {/* Agility drill path + 3 numbered cones */}
      <path d="M 42 162 Q 92 128 142 162 T 236 154" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="6 5" />
      {[
        { x: 56, n: '1' },
        { x: 118, n: '2' },
        { x: 180, n: '3' },
      ].map((c) => (
        <g key={c.n}>
          <polygon points={`${c.x},134 ${c.x - 10},160 ${c.x + 10},160`} fill="#f97316" {...ST_THIN} />
          <text x={c.x} y="156" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">{c.n}</text>
        </g>
      ))}

      {/* Athlete running structured agility drill */}
      <g className="vv-box vv-anim-bounce">
        <path d="M 142 104 L 126 126 L 116 144" fill="none" stroke="#1e293b" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 150 104 L 172 108 L 168 134" fill="none" stroke="#1e293b" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="136" y="68" width="24" height="36" rx="7" fill="#2563eb" {...ST} />
        <path d="M 140 76 L 124 90 M 158 76 L 176 68" stroke={VV_PALETTE.skin} strokeWidth="6.2" strokeLinecap="round" />
        <circle cx="150" cy="50" r="12" fill={VV_PALETTE.skin} {...ST} />
      </g>

      {/* Goal bullseye on right */}
      <circle cx="250" cy="72" r="26" fill="#ffffff" stroke="#ef4444" strokeWidth="4" />
      <circle cx="250" cy="72" r="16" fill="#ffffff" stroke="#ef4444" strokeWidth="4" />
      <circle cx="250" cy="72" r="6.5" fill="#ef4444" />
      <line x1="250" y1="98" x2="250" y2="158" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'warm up': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={116} cy={166} rx={58} ry={8} />

      {/* Warm radiant heat arcs around body */}
      <path d="M 66 78 A 56 56 0 0 0 66 132" fill="none" stroke="#fb923c" strokeWidth="2.8" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />
      <path d="M 166 78 A 56 56 0 0 1 166 132" fill="none" stroke="#fb923c" strokeWidth="2.8" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />

      {/* Athlete doing dynamic arm-circle / torso warm-up */}
      <g>
        <line x1="104" y1="124" x2="96" y2="160" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <line x1="128" y1="124" x2="136" y2="160" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="88" y="158" width="15" height="6" rx="3" fill="#f97316" {...ST_THIN} />
        <rect x="130" y="158" width="15" height="6" rx="3" fill="#f97316" {...ST_THIN} />

        {/* Warm orange athletic jersey */}
        <rect x="98" y="80" width="36" height="46" rx="10" fill="#f97316" {...ST} />

        {/* Dynamic wide arm circles */}
        <line x1="98" y1="88" x2="68" y2="82" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
        <line x1="134" y1="88" x2="164" y2="82" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
        <circle cx="66" cy="82" r="14" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="4 4" />
        <circle cx="166" cy="82" r="14" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="4 4" />

        <circle cx="116" cy="58" r="15" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 102 54 C 105 40 127 40 130 54 Z" fill="#1e2f47" />
        <path d="M 110 63 Q 116 67 122 63" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Rising warm thermometer gauge on right */}
      <rect x="218" y="34" width="18" height="96" rx="9" fill="#ffffff" {...ST} />
      <circle cx="227" cy="138" r="17" fill="#ffffff" {...ST} />
      {/* High warm-red mercury */}
      <rect x="223" y="48" width="8" height="84" rx="4" fill="#ef4444" />
      <circle cx="227" cy="138" r="11.5" fill="#ef4444" />
      <circle cx="223" cy="134" r="3" fill="#fecaca" />
      {[48, 62, 76, 90, 104].map((ty) => (
        <line key={ty} x1="236" y1={ty} x2="243" y2={ty} stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
      ))}

      {/* Upward warming arrow + mini sun */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={264} y1={108} x2={264} y2={50} color="#ea580c" width={3.8} head={9} />
      </g>
      <SunWithRays cx={192} cy={46} r={10} rayLen={5} rays={8} />
    </VocabSvgCanvas>
  ),

  walk: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Soft drifting cloud */}
      <g className="vv-box vv-anim-float">
        <path d="M 46 48 A 12 12 0 0 1 68 42 A 14 14 0 0 1 94 46 A 10 10 0 0 1 94 64 L 46 64 A 9 9 0 0 1 46 48 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
      </g>

      {/* Park grass & paved walking path */}
      <rect x="0" y="138" width="304" height="54" fill="#bbf7d0" />
      <rect x="0" y="152" width="304" height="40" fill="#e2e8f0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#94a3b8" strokeWidth="2" />

      {/* Leafy park tree on right */}
      <rect x="246" y="114" width="10" height="30" rx="2" fill="#85532c" {...ST_THIN} />
      <circle cx="251" cy="96" r="22" fill="#22c55e" {...ST_THIN} />
      <circle cx="237" cy="106" r="14" fill="#4ade80" {...ST_THIN} />

      <GroundShadow cx={142} cy={164} rx={40} ry={6} />

      {/* Relaxed upright walker (both feet touching path in calm stride) */}
      <g>
        <line x1="136" y1="112" x2="118" y2="156" stroke="#334155" strokeWidth="8.5" strokeLinecap="round" />
        <line x1="146" y1="112" x2="164" y2="156" stroke="#475569" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="110" y="153" width="16" height="6" rx="3" fill="#ffffff" {...ST_THIN} />
        <rect x="159" y="151" width="16" height="6" rx="3" transform="rotate(-15 167 154)" fill="#ffffff" {...ST_THIN} />

        {/* Back gentle arm swing */}
        <line x1="138" y1="78" x2="124" y2="108" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" />

        {/* Upright jacket */}
        <rect x="128" y="70" width="26" height="44" rx="8" fill="#3b82f6" {...ST} />

        {/* Front gentle arm swing */}
        <line x1="146" y1="78" x2="162" y2="106" stroke="#60a5fa" strokeWidth="7" strokeLinecap="round" />
        <circle cx="163" cy="108" r="4" fill={VV_PALETTE.skin} />

        {/* Calm upright head */}
        <circle cx="142" cy="51" r="13.5" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 129 48 C 132 35 152 35 155 48 Z" fill="#85532c" {...ST_THIN} />
        <circle cx="148" cy="51" r="1.6" fill="#1e2f47" />
        <path d="M 145 57 Q 149 60 152 57" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
      </g>

      {/* Single calm pace chevron (>) */}
      <path d="M 194 94 L 204 104 L 194 114" fill="none" stroke="#3b82f6" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  workout: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="28" y1="162" x2="276" y2="162" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
      <GroundShadow cx={152} cy={166} rx={94} ry={8} />

      {/* Left gym prop: heavy kettlebell */}
      <path d="M 52 136 A 10 10 0 0 1 72 136" fill="none" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <circle cx="62" cy="148" r="14" fill="#334155" {...ST} />
      <circle cx="58" cy="144" r="3" fill="#64748b" />

      {/* Right gym props: shaker bottle & folded towel */}
      <rect x="224" y="130" width="16" height="32" rx="3" fill="#06b6d4" {...ST} />
      <path d="M 222 130 L 242 130 L 239 122 L 225 122 Z" fill="#1e2f47" />
      <rect x="246" y="150" width="26" height="12" rx="4" fill="#fde047" {...ST_THIN} />

      {/* Flying sweat droplets */}
      <path d="M 118 46 Q 114 54 118 57 A 4 4 0 0 0 122 53 Z" fill="#38bdf8" className="vv-anim-drip" />
      <path d="M 186 46 Q 190 54 186 57 A 4 4 0 0 1 182 53 Z" fill="#38bdf8" className="vv-anim-drip" />

      {/* Intense overhead dumbbell press athlete */}
      <g className="vv-box vv-anim-bounce">
        <line x1="140" y1="124" x2="134" y2="160" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <line x1="164" y1="124" x2="170" y2="160" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="134" y="84" width="36" height="42" rx="8" fill="#ef4444" {...ST} />

        {/* Overhead pressing arms */}
        <path d="M 134 90 L 114 74 L 116 46" fill="none" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 170 90 L 190 74 L 188 46" fill="none" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        {/* Pair of hex dumbbells */}
        <line x1="102" y1="44" x2="130" y2="44" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <rect x="98" y="36" width="8" height="16" rx="2" fill="#1e293b" {...ST_THIN} />
        <rect x="126" y="36" width="8" height="16" rx="2" fill="#1e293b" {...ST_THIN} />

        <line x1="174" y1="44" x2="202" y2="44" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <rect x="170" y="36" width="8" height="16" rx="2" fill="#1e293b" {...ST_THIN} />
        <rect x="198" y="36" width="8" height="16" rx="2" fill="#1e293b" {...ST_THIN} />

        <circle cx="152" cy="64" r="13.5" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 139 60 Q 152 56 165 60" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  yoga: () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={152} cy={168} rx={68} ry={7} />

      {/* Soft lotus mandala backdrop */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 96px' }}>
        <path d="M 152 34 Q 178 66 152 98 Q 126 66 152 34 Z" fill="#ede9fe" stroke="#ddd6fe" strokeWidth="1.8" />
        <path d="M 104 54 Q 142 66 152 98 Q 114 92 104 54 Z" fill="#f3e8ff" stroke="#ddd6fe" strokeWidth="1.8" />
        <path d="M 200 54 Q 162 66 152 98 Q 190 92 200 54 Z" fill="#f3e8ff" stroke="#ddd6fe" strokeWidth="1.8" />
        <path d="M 88 94 Q 126 88 152 106 Q 118 122 88 94 Z" fill="#ede9fe" stroke="#ddd6fe" strokeWidth="1.8" />
        <path d="M 216 94 Q 178 88 152 106 Q 186 122 216 94 Z" fill="#ede9fe" stroke="#ddd6fe" strokeWidth="1.8" />
      </g>

      {/* Purple yoga mat */}
      <rect x="88" y="160" width="128" height="7" rx="3.5" fill="#7c3aed" {...ST} />

      {/* Iconic Yoga Tree Pose (Vrksasana) */}
      <g>
        {/* Standing left leg + bent right tree leg */}
        <line x1="148" y1="108" x2="148" y2="159" stroke="#312e81" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M 156 108 L 182 124 L 154 132" fill="none" stroke="#312e81" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

        {/* Serene teal yoga tank */}
        <path d="M 138 72 L 166 72 L 162 110 L 142 110 Z" fill="#0d9488" {...ST} />

        {/* Prayer hands (Anjali Mudra) overhead / at heart */}
        <path d="M 138 78 L 126 94 L 152 88" fill="none" stroke={VV_PALETTE.skin} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 166 78 L 178 94 L 152 88" fill="none" stroke={VV_PALETTE.skin} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

        {/* Calm head with top-bun */}
        <circle cx="152" cy="34" r="5.5" fill="#1e2f47" />
        <circle cx="152" cy="52" r="13" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 145 52 Q 148 55 150 52 M 154 52 Q 157 55 159 52" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 148 59 Q 152 62 156 59" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Fitness equipment and facilities (10 terms)
     ======================================================================== */

  'changing room': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="158" width="304" height="34" fill="#e2e8f0" />
      <line x1="0" y1="158" x2="304" y2="158" stroke="#94a3b8" strokeWidth="2" />

      {/* Changing cubicle frame */}
      <rect x="44" y="20" width="216" height="142" rx="6" fill="#ffffff" {...ST} />

      {/* Interior dressing mirror on right wall */}
      <rect x="220" y="42" width="28" height="106" rx="4" fill="#dbeafe" stroke="#64748b" strokeWidth="2.2" />
      <line x1="226" y1="126" x2="242" y2="58" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />

      {/* Wall coat hooks + hanging t-shirt & gym bag */}
      <line x1="130" y1="52" x2="208" y2="52" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="154" cy="52" r="3" fill="#1e2f47" />
      <circle cx="192" cy="52" r="3" fill="#1e2f47" />
      {/* Shirt on hanger */}
      <path d="M 154 55 L 142 64 L 166 64 Z" fill="none" stroke="#475569" strokeWidth="2" />
      <path d="M 138 64 L 170 64 L 174 76 L 166 78 L 166 98 L 142 98 L 142 78 L 134 76 Z" fill="#f97316" {...ST_THIN} />
      {/* Hanging towel */}
      <path d="M 188 55 L 196 55 L 198 94 L 186 94 Z" fill="#5eead4" {...ST_THIN} />

      {/* Wooden bench + sneakers */}
      <rect x="128" y="132" width="84" height="8" rx="3" fill="#b47b4c" {...ST_THIN} />
      <line x1="138" y1="140" x2="138" y2="160" stroke="#85532c" strokeWidth="4" />
      <line x1="202" y1="140" x2="202" y2="160" stroke="#85532c" strokeWidth="4" />
      <rect x="152" y="153" width="16" height="7" rx="3" fill="#ef4444" {...ST_THIN} />
      <rect x="172" y="153" width="16" height="7" rx="3" fill="#ef4444" {...ST_THIN} />

      {/* Overhead rod + drawn royal-blue privacy curtain */}
      <line x1="48" y1="30" x2="256" y2="30" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M 52 30 L 126 30 Q 116 94 128 158 L 52 158 Z"
        fill="#2563eb"
        {...ST}
      />
      {[70, 88, 106].map((cx) => (
        <line key={cx} x1={cx} y1="32" x2={cx - 3} y2="156" stroke="#1d4ed8" strokeWidth="2.2" />
      ))}
      {[58, 74, 90, 106, 122].map((rx) => (
        <circle key={rx} cx={rx} cy="30" r="3.2" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
    </VocabSvgCanvas>
  ),

  'elliptical / cross-trainer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />

      {/* Base stabilizer frame */}
      <rect x="60" y="158" width="184" height="8" rx="4" fill="#334155" {...ST} />
      <rect x="56" y="155" width="16" height="12" rx="4" fill="#1e2f47" />
      <rect x="232" y="155" width="16" height="12" rx="4" fill="#1e2f47" />

      {/* Rear enclosed flywheel casing */}
      <ellipse cx="94" cy="134" rx="28" ry="24" fill="#cbd5e1" {...ST} />
      <ellipse cx="94" cy="134" rx="15" ry="13" fill="#2563eb" {...ST_THIN} />

      {/* Angled console mast + LCD display */}
      <line x1="208" y1="158" x2="194" y2="54" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
      <path d="M 182 36 L 214 30 L 218 52 L 186 58 Z" fill="#1e293b" {...ST} />
      <path d="M 188 41 L 210 37 L 212 48 L 190 52 Z" fill="#38bdf8" />

      {/* Dashed elliptical foot-path orbit */}
      <ellipse cx="144" cy="136" rx="42" ry="12" fill="none" stroke="#06b6d4" strokeWidth="2.2" strokeDasharray="5 4" />

      {/* Dual moving upper-body handlebars + suspended foot pedals */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '196px 76px' }}>
        <path d="M 188 38 L 196 76 L 178 144" fill="none" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="94" y1="138" x2="184" y2="144" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="132" y="136" width="32" height="9" rx="3" fill="#f97316" {...ST_THIN} />
      </g>
      <path d="M 204 42 L 196 76 L 164 134" fill="none" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  'exercise bike': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={88} ry={8} />

      {/* Stabilizer base */}
      <rect x="70" y="158" width="164" height="8" rx="4" fill="#334155" {...ST} />
      <rect x="66" y="155" width="16" height="12" rx="4" fill="#1e2f47" />
      <rect x="222" y="155" width="16" height="12" rx="4" fill="#1e2f47" />

      {/* Front weighted spin flywheel */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '204px 128px' }}>
        <circle cx="204" cy="128" r="28" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="4" />
        <circle cx="204" cy="128" r="20" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="8 6" />
        <line x1="178" y1="128" x2="230" y2="128" stroke="#64748b" strokeWidth="2.4" />
        <line x1="204" y1="102" x2="204" y2="154" stroke="#64748b" strokeWidth="2.4" />
      </g>
      <circle cx="204" cy="128" r="5" fill="#2563eb" {...ST_THIN} />

      {/* Bike frame geometry */}
      <path d="M 104 76 L 136 132 L 204 128 L 188 68 L 120 96" fill="none" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="136" y1="132" x2="112" y2="158" stroke="#334155" strokeWidth="7" strokeLinecap="round" />

      {/* Red resistance brake knob */}
      <rect x="160" y="72" width="10" height="8" rx="2" fill="#ef4444" {...ST_THIN} />

      {/* Adjustable saddle seat */}
      <path d="M 86 72 C 86 65 118 67 122 74 C 122 79 90 80 86 72 Z" fill="#1e293b" {...ST} />

      {/* Stationary handlebars + console */}
      <path d="M 188 68 L 184 48 L 208 42" fill="none" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="198" y="32" width="22" height="16" rx="3" fill="#0f172a" {...ST_THIN} />
      <rect x="201" y="35" width="16" height="10" rx="1.5" fill="#34d399" />

      {/* Belt housing & pedal crank */}
      <path d="M 124 120 L 168 122 A 10 10 0 0 1 168 142 L 124 144 A 12 12 0 0 1 124 120 Z" fill="#1e293b" {...ST} />
      <circle cx="134" cy="132" r="6" fill="#cbd5e1" />
      <line x1="134" y1="132" x2="146" y2="150" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
      <rect x="138" y="148" width="16" height="5" rx="2" fill="#f97316" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'exercise mat': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-mat`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={146} rx={104} ry={16} opacity={0.1} />

      {/* Cushioned isometric mat thickness edge */}
      <path
        d="M 42 124 L 114 162 L 260 104 L 260 112 L 114 170 L 42 132 Z"
        fill="#0f766e"
        {...ST}
      />

      {/* Top non-slip mat surface */}
      <polygon
        points="42,124 188,66 260,104 114,162"
        fill={`url(#${uid}-mat)`}
        {...ST}
      />
      <line x1="74" y1="124" x2="188" y2="79" stroke="#5eead4" strokeWidth="1.8" strokeDasharray="5 5" />
      <line x1="94" y1="135" x2="208" y2="90" stroke="#5eead4" strokeWidth="1.8" strokeDasharray="5 5" />

      {/* Rolled spiral cylinder on upper-right edge */}
      <path
        d="M 180 54 C 190 48 202 56 196 68 L 252 98 C 260 88 250 78 238 82 Z"
        fill="#14b8a6"
        {...ST}
      />
      <path
        d="M 184 52 L 254 88 A 12 12 0 0 1 244 108 L 174 72 A 12 12 0 0 1 184 52 Z"
        fill="#14b8a6"
        {...ST}
      />
      <circle cx="249" cy="98" r="11" fill="#0f766e" {...ST} />
      <path d="M 249 91 A 7 7 0 1 1 243 101 A 4 4 0 1 0 249 95" fill="none" stroke="#99f6e4" strokeWidth="2" strokeLinecap="round" />

      {/* Black elastic carry-strap bands wrapped neatly around rolled mat */}
      <path d="M 204 62 A 12 12 0 0 0 194 82" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 226 74 A 12 12 0 0 0 216 94" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  gym: () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Panoramic gym windows */}
      <rect x="22" y="20" width="260" height="88" rx="8" fill="#dbeafe" stroke="#94a3b8" strokeWidth="2.2" />
      <line x1="108" y1="20" x2="108" y2="108" stroke="#94a3b8" strokeWidth="2.2" />
      <line x1="196" y1="20" x2="196" y2="108" stroke="#94a3b8" strokeWidth="2.2" />
      <line x1="40" y1="98" x2="78" y2="32" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.65" />

      {/* Rubberized gym floor */}
      <rect x="0" y="124" width="304" height="68" fill="#334155" />
      <line x1="0" y1="124" x2="304" y2="124" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Left zone: Dumbbell rack */}
      <path d="M 28 158 L 36 112 L 94 112 L 102 158" fill="none" stroke="#94a3b8" strokeWidth="4" strokeLinejoin="round" />
      <line x1="33" y1="132" x2="97" y2="132" stroke="#94a3b8" strokeWidth="4" />
      {[44, 64, 84].map((dx) => (
        <g key={dx}>
          <circle cx={dx} cy="108" r="5" fill="#1e2f47" stroke="#e2e8f0" strokeWidth="1.4" />
          <circle cx={dx} cy="128" r="6" fill="#2563eb" stroke="#e2e8f0" strokeWidth="1.4" />
        </g>
      ))}

      {/* Center zone: Squat / Bench press rack with loaded barbell */}
      <line x1="128" y1="68" x2="128" y2="158" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
      <line x1="176" y1="68" x2="176" y2="158" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
      <line x1="112" y1="96" x2="192" y2="96" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="116" y="84" width="7" height="24" rx="2" fill="#ef4444" {...ST_THIN} />
      <rect x="181" y="84" width="7" height="24" rx="2" fill="#ef4444" {...ST_THIN} />
      <rect x="136" y="138" width="32" height="8" rx="3" fill="#f97316" {...ST_THIN} />
      <line x1="144" y1="146" x2="144" y2="162" stroke="#cbd5e1" strokeWidth="3.5" />
      <line x1="160" y1="146" x2="160" y2="162" stroke="#cbd5e1" strokeWidth="3.5" />

      {/* Right zone: Treadmill + hanging heavy bag */}
      <line x1="258" y1="20" x2="258" y2="48" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="246" y="48" width="24" height="58" rx="9" fill="#ef4444" {...ST} />
      <path d="M 206 156 L 236 150 L 232 114 L 242 110" fill="none" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="204" y1="158" x2="240" y2="154" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'locker room': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Perspective floor & ceiling lines */}
      <polygon points="0,192 108,128 196,128 304,192" fill="#e2e8f0" />
      <line x1="0" y1="192" x2="108" y2="128" stroke="#94a3b8" strokeWidth="2" />
      <line x1="304" y1="192" x2="196" y2="128" stroke="#94a3b8" strokeWidth="2" />

      {/* Back shower doorway */}
      <rect x="128" y="44" width="48" height="84" rx="4" fill="#bae6fd" {...ST} />
      <path d="M 146 58 L 154 58 L 158 64" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="156" y1="68" x2="154" y2="74" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="2 2" />
      <line x1="160" y1="68" x2="159" y2="74" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="2 2" />

      {/* Left perspective row of lockers */}
      <polygon points="16,22 108,44 108,128 16,166" fill="#93c5fd" {...ST} />
      <line x1="52" y1="31" x2="52" y2="151" stroke="#1e2f47" strokeWidth="2" />
      <line x1="82" y1="38" x2="82" y2="139" stroke="#1e2f47" strokeWidth="2" />

      {/* Right perspective row of lockers */}
      <polygon points="288,22 196,44 196,128 288,166" fill="#93c5fd" {...ST} />
      <line x1="252" y1="31" x2="252" y2="151" stroke="#1e2f47" strokeWidth="2" />
      <line x1="222" y1="38" x2="222" y2="139" stroke="#1e2f47" strokeWidth="2" />

      {/* Center wooden locker-room bench + gym duffel bag */}
      <GroundShadow cx={152} cy={172} rx={76} ry={7} />
      <rect x="84" y="144" width="136" height="10" rx="3" fill="#d97706" {...ST} />
      <rect x="98" y="154" width="8" height="16" rx="2" fill="#475569" {...ST_THIN} />
      <rect x="198" y="154" width="8" height="16" rx="2" fill="#475569" {...ST_THIN} />

      {/* Sports duffel bag & folded white towel on bench */}
      <rect x="108" y="122" width="44" height="22" rx="8" fill="#ef4444" {...ST} />
      <path d="M 120 122 A 10 8 0 0 1 140 122" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="164" y="132" width="28" height="12" rx="4" fill="#ffffff" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  lockers: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />

      {/* Outer steel 3-locker cabinet */}
      <rect x="48" y="24" width="208" height="144" rx="6" fill="#cbd5e1" {...ST} />

      {/* Locker 1 (closed) */}
      <rect x="54" y="30" width="62" height="132" rx="3" fill="#dbeafe" {...ST} />
      {[40, 45, 50, 144, 149].map((ly) => (
        <line key={ly} x1="68" y1={ly} x2="102" y2={ly} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      ))}
      <rect x="76" y="58" width="18" height="13" rx="2" fill="#ffffff" {...ST_THIN} />
      <text x="85" y="68" textAnchor="middle" fill="#1e2f47" fontSize="9.5" fontWeight="800">1</text>
      <rect x="104" y="90" width="6" height="14" rx="2" fill="#475569" />

      {/* Locker 2 (slightly ajar revealing hanging jacket & shelf) */}
      <rect x="121" y="30" width="62" height="132" rx="3" fill="#334155" {...ST} />
      <line x1="121" y1="62" x2="183" y2="62" stroke="#64748b" strokeWidth="2.5" />
      <rect x="132" y="44" width="12" height="17" rx="2" fill="#38bdf8" />
      <path d="M 152 68 L 138 82 L 142 126 L 164 126 L 166 82 Z" fill="#f97316" {...ST_THIN} />
      <polygon points="121,30 154,36 154,156 121,162" fill="#93c5fd" {...ST} />
      <text x="137" y="68" textAnchor="middle" fill="#1e2f47" fontSize="9.5" fontWeight="800">2</text>

      {/* Locker 3 (locked with bright padlock focal highlight) */}
      <rect x="188" y="30" width="62" height="132" rx="3" fill="#dbeafe" {...ST} />
      {[40, 45, 50, 144, 149].map((ly) => (
        <line key={ly} x1="202" y1={ly} x2="236" y2={ly} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      ))}
      <rect x="210" y="58" width="18" height="13" rx="2" fill="#ffffff" {...ST_THIN} />
      <text x="219" y="68" textAnchor="middle" fill="#1e2f47" fontSize="9.5" fontWeight="800">3</text>

      {/* Gold padlock highlight */}
      <path d="M 232 95 V 89 A 6 6 0 0 1 244 89 V 95" fill="none" stroke="#475569" strokeWidth="3" />
      <rect x="229" y="94" width="18" height="15" rx="3" fill="#fbbf24" {...ST} />
      <circle cx="238" cy="101" r="2" fill="#1e2f47" />
      <StarFourPoint cx={249} cy={82} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'rowing machine': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={166} rx={114} ry={7} />

      {/* Front & rear stabilizer legs */}
      <path d="M 68 124 L 54 162 L 82 162 Z" fill="#334155" {...ST} />
      <path d="M 254 136 L 244 162 L 268 162 Z" fill="#334155" {...ST} />

      {/* Long horizontal aluminum monorail */}
      <polygon points="88,122 266,134 266,142 88,132" fill="#cbd5e1" {...ST} />

      {/* Front circular air-flywheel cage */}
      <circle cx="68" cy="108" r="28" fill="#1e293b" {...ST} />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '68px 108px' }}>
        {[0, 60, 120].map((deg) => (
          <line
            key={deg}
            x1="68"
            y1="84"
            x2="68"
            y2="132"
            transform={`rotate(${deg} 68 108)`}
            stroke="#60a5fa"
            strokeWidth="2.6"
          />
        ))}
      </g>
      <circle cx="68" cy="108" r="8" fill="#2563eb" {...ST_THIN} />

      {/* Performance monitor arm */}
      <line x1="88" y1="100" x2="104" y2="58" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="96" y="42" width="22" height="18" rx="3" fill="#0f172a" {...ST_THIN} />
      <rect x="99" y="45" width="16" height="12" rx="1.5" fill="#38bdf8" />

      {/* Angled footrest straps */}
      <line x1="116" y1="114" x2="108" y2="140" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />

      {/* Sliding seat + horizontal pull chain & handle */}
      <g className="vv-box vv-anim-wave">
        <line x1="94" y1="98" x2="170" y2="98" stroke="#64748b" strokeWidth="2.4" strokeDasharray="3 2" />
        <rect x="168" y="90" width="6" height="16" rx="2.5" fill="#f97316" {...ST_THIN} />
        <path d="M 190 120 Q 204 114 218 122 L 216 129 L 192 128 Z" fill="#1e293b" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'skipping rope': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={156} rx={88} ry={10} opacity={0.08} />

      {/* Coiled braided PVC rope loops */}
      <ellipse cx="152" cy="88" rx="74" ry="42" fill="none" stroke="#ef4444" strokeWidth="5.5" />
      <ellipse cx="152" cy="88" rx="74" ry="42" fill="none" stroke="#fca5a5" strokeWidth="1.6" />
      <ellipse cx="152" cy="94" rx="58" ry="32" fill="none" stroke="#dc2626" strokeWidth="5" />

      {/* Cord ends connecting smoothly into swivel handles */}
      <path d="M 94 94 C 86 116 96 130 112 136" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
      <path d="M 210 94 C 218 116 208 130 192 136" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />

      {/* Left contoured ball-bearing handle */}
      <g transform="rotate(16 132 142)">
        <rect x="108" y="135" width="8" height="12" rx="2" fill="#cbd5e1" {...ST_THIN} />
        <rect x="116" y="133" width="44" height="16" rx="7" fill="#1e293b" {...ST} />
        {[126, 136, 146].map((gx) => (
          <line key={gx} x1={gx} y1="135" x2={gx} y2="147" stroke="#3b82f6" strokeWidth="2.5" />
        ))}
      </g>

      {/* Right contoured ball-bearing handle */}
      <g transform="rotate(-16 172 142)">
        <rect x="188" y="135" width="8" height="12" rx="2" fill="#cbd5e1" {...ST_THIN} />
        <rect x="144" y="133" width="44" height="16" rx="7" fill="#1e293b" {...ST} />
        {[154, 164, 174].map((gx) => (
          <line key={gx} x1={gx} y1="135" x2={gx} y2="147" stroke="#3b82f6" strokeWidth="2.5" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  treadmill: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={104} ry={8} />

      {/* Cushioned running deck + dark moving belt */}
      <polygon points="48,150 218,136 234,150 62,164" fill="#334155" {...ST} />
      <polygon points="58,149 206,137 218,147 70,159" fill="#0f172a" />

      {/* Moving belt tread chevrons */}
      <g className="vv-box vv-anim-slide-left">
        {[92, 126, 160, 192].map((bx) => (
          <line key={bx} x1={bx} y1="146" x2={bx + 8} y2="152" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        ))}
      </g>

      {/* Front motor hood */}
      <path d="M 184 138 L 228 134 L 234 150 L 190 154 Z" fill="#cbd5e1" {...ST} />
      <line x1="192" y1="144" x2="224" y2="141" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />

      {/* Upright masts + side handrails */}
      <line x1="208" y1="136" x2="198" y2="56" stroke="#475569" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M 198 74 L 146 82" fill="none" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />

      {/* Wide angled LED console + red safety clip */}
      <polygon points="180,38 228,32 234,58 186,64" fill="#1e293b" {...ST} />
      <polygon points="187,43 223,38 227,53 191,58" fill="#0f172a" />
      <rect x="193" y="48" width="6" height="6" fill="#22c55e" />
      <rect x="202" y="45" width="6" height="9" fill="#22c55e" />
      <rect x="211" y="42" width="6" height="12" fill="#38bdf8" />
      <circle cx="208" cy="59" r="3" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Well-being, rest, and recovery (17 terms)
     ======================================================================== */

  acupuncture: () => (
    <VocabSvgCanvas bg="#fdf8f3">
      {/* Draped white spa sheet & curved human upper back */}
      <path
        d="M 32 168 L 32 132 Q 72 104 148 102 Q 222 100 272 132 L 272 168 Z"
        fill={VV_PALETTE.skin}
        {...ST}
      />
      <path d="M 32 168 L 32 128 Q 62 118 88 124 L 88 168 Z" fill="#ffffff" {...ST} />
      {/* Subtle spine contour */}
      <path d="M 96 130 Q 168 122 254 142" fill="none" stroke={VV_PALETTE.skinDeep} strokeWidth="2.2" strokeLinecap="round" />

      {/* Meridian guide curve */}
      <path d="M 106 114 Q 168 104 234 118" fill="none" stroke="#14b8a6" strokeWidth="1.8" strokeDasharray="4 4" />

      {/* Five delicate acupuncture needles + healing acupoint ripples */}
      {[
        { x: 118, y: 112, ang: -12 },
        { x: 146, y: 107, ang: -6 },
        { x: 174, y: 106, ang: 0 },
        { x: 202, y: 109, ang: 7 },
        { x: 228, y: 116, ang: 14 },
      ].map((pt, idx) => (
        <g key={idx}>
          <ellipse cx={pt.x} cy={pt.y} rx="9" ry="4" fill="none" stroke="#0d9488" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />
          <circle cx={pt.x} cy={pt.y} r="2.5" fill="#0d9488" />
          <g transform={`rotate(${pt.ang} ${pt.x} ${pt.y})`}>
            <line x1={pt.x} y1={pt.y} x2={pt.x} y2={pt.y - 44} stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" />
            <rect x={pt.x - 2} y={pt.y - 54} width="4" height="12" rx="2" fill="#d97706" stroke="#1e2f47" strokeWidth="1.1" />
          </g>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  aromatherapy: () => (
    <VocabSvgCanvas bg="#f6faf7">
      <GroundShadow cx={152} cy={164} rx={96} ry={8} />

      {/* Fragrant purple-tinted mist plumes */}
      <path d="M 148 68 Q 138 50 150 34 Q 160 22 148 14" fill="none" stroke="#a78bfa" strokeWidth="3.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 160 72 Q 170 54 158 38 Q 150 26 162 18" fill="none" stroke="#c4b5fd" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Ceramic & wood ultrasonic oil diffuser */}
      <path d="M 116 142 C 116 106 138 88 146 70 L 160 70 C 168 88 190 106 190 142 Z" fill="#ffffff" {...ST} />
      <path d="M 116 142 L 190 142 C 188 156 176 162 153 162 C 130 162 118 156 116 142 Z" fill="#b47b4c" {...ST} />
      <line x1="118" y1="140" x2="188" y2="140" stroke="#fbbf24" strokeWidth="3" />

      {/* Left: Amber essential oil dropper bottle + lavender sprigs */}
      <path d="M 52 154 Q 44 122 36 96" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
      {[100, 108, 116].map((ly, i) => (
        <ellipse key={i} cx={36 + i * 3} cy={ly} rx="5" ry="3.5" fill="#7c3aed" />
      ))}
      <rect x="66" y="118" width="28" height="42" rx="5" fill="#d97706" {...ST} />
      <rect x="74" y="108" width="12" height="10" rx="2" fill="#1e293b" {...ST_THIN} />
      <path d="M 76 108 V 100 A 4 4 0 0 1 84 100 V 108" fill="#475569" {...ST_THIN} />
      <rect x="70" y="130" width="20" height="16" rx="2" fill="#fef3c7" />

      {/* Right: Botanical chamomile spa blossom */}
      <g transform="translate(226, 146)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-11" rx="6" ry="10" transform={`rotate(${deg})`} fill="#ffffff" {...ST_THIN} />
        ))}
        <circle cx="0" cy="0" r="6" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'chill out': () => (
    <VocabSvgCanvas bg="#eef8ff">
      <rect x="0" y="158" width="304" height="34" fill="#dcfce7" />
      <line x1="0" y1="158" x2="304" y2="158" stroke="#86efac" strokeWidth="2" />

      {/* Left & right wooden hammock posts */}
      <rect x="24" y="42" width="12" height="122" rx="4" fill="#85532c" {...ST} />
      <rect x="268" y="42" width="12" height="122" rx="4" fill="#85532c" {...ST} />
      <GroundShadow cx={152} cy={166} rx={76} ry={7} />

      {/* Gently floating woven hammock + chilling person */}
      <g className="vv-box vv-anim-float">
        <line x1="36" y1="64" x2="68" y2="88" stroke="#94a3b8" strokeWidth="2.4" />
        <line x1="268" y1="64" x2="236" y2="88" stroke="#94a3b8" strokeWidth="2.4" />

        {/* Relaxed person lounging inside hammock with sunglasses & iced drink */}
        <circle cx="96" cy="86" r="13" fill={VV_PALETTE.skin} {...ST} />
        {/* Cool sunglasses */}
        <rect x="93" y="81" width="11" height="5" rx="1.5" fill="#0f172a" />
        <path d="M 110 98 L 166 108 L 214 88" fill="none" stroke="#3b82f6" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />

        {/* Chilled iced drink with straw */}
        <rect x="144" y="76" width="13" height="18" rx="2.5" fill="#fde047" {...ST_THIN} />
        <path d="M 152 76 L 155 66 L 160 66" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />

        {/* Striped teal hammock cradle */}
        <path
          d="M 66 86 Q 152 154 238 86 Q 152 122 66 86 Z"
          fill="#14b8a6"
          {...ST}
        />
        <path d="M 96 104 Q 152 138 208 104" fill="none" stroke="#ccfbf1" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Chill breeze & floating music note */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="198" cy="48" r="4.5" fill="#0284c7" />
        <path d="M 202 48 V 30 L 213 34 V 40 L 202 36" fill="#0284c7" stroke="#0284c7" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  counseling: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <rect x="0" y="156" width="304" height="36" fill="#f1f5f9" />
      <line x1="0" y1="156" x2="304" y2="156" stroke="#cbd5e1" strokeWidth="2" />

      {/* Connected empathy speech bubbles: tangled worry -> clear calm path */}
      <g className="vv-box vv-anim-float">
        {/* Client bubble on right (tangled knot) */}
        <rect x="164" y="22" width="88" height="46" rx="14" fill="#ffffff" {...ST} />
        <polygon points="212,68 222,80 226,68" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <path
          d="M 182 46 C 178 30 212 30 198 52 C 186 60 224 28 228 46 C 232 58 202 56 234 38"
          fill="none"
          stroke="#64748b"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Bridge arrow */}
        <DirectionArrow x1={160} y1={45} x2={142} y2={45} color="#16a34a" width={2.8} head={6} />

        {/* Counselor bubble on left (untangled calm heart/wave) */}
        <rect x="52" y="22" width="86" height="46" rx="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
        <polygon points="82,68 74,80 94,68" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 68 46 Q 82 34 95 46 T 122 46" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Left armchair + attentive counselor with notepad */}
      <path d="M 38 104 L 54 104 L 58 136 L 94 136 L 94 150 L 38 150 Z" fill="#0d9488" {...ST} />
      <line x1="46" y1="150" x2="42" y2="162" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <line x1="86" y1="150" x2="90" y2="162" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <circle cx="72" cy="92" r="11.5" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 66 106 L 84 128 L 106 132 L 108 158" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="88" y="112" width="14" height="18" rx="2" transform="rotate(-18 95 121)" fill="#fef3c7" {...ST_THIN} />

      {/* Center side table with tissues & plant */}
      <rect x="134" y="142" width="36" height="5" rx="2" fill="#b47b4c" {...ST_THIN} />
      <line x1="152" y1="147" x2="152" y2="162" stroke="#85532c" strokeWidth="4" />
      <rect x="142" y="133" width="18" height="9" rx="2" fill="#93c5fd" {...ST_THIN} />
      <path d="M 148 133 Q 151 124 156 133" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Right armchair + client */}
      <path d="M 266 104 L 250 104 L 246 136 L 210 136 L 210 150 L 266 150 Z" fill="#f59e0b" {...ST} />
      <line x1="258" y1="150" x2="262" y2="162" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <line x1="218" y1="150" x2="214" y2="162" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <circle cx="232" cy="92" r="11.5" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 238 106 L 220 128 L 198 132 L 196 158" fill="none" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'deep breathing': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      {/* Side-profile head & chest cutaway */}
      <path
        d="M 64 176 L 64 118 C 64 96 86 92 94 92 L 94 82 C 80 80 76 62 78 46 C 82 28 108 26 120 38 C 126 44 128 54 134 60 L 128 66 C 130 74 124 82 114 82 L 114 94 C 134 98 144 118 144 176 Z"
        fill="#e2e8f0"
        {...ST}
      />

      {/* Expanding lungs inside chest */}
      <g className="vv-box vv-anim-heartbeat">
        <path d="M 102 96 L 102 116 M 102 110 L 90 120 M 102 110 L 114 120" stroke="#0d9488" strokeWidth="3" strokeLinecap="round" />
        <path d="M 96 112 C 78 112 74 152 94 154 C 100 154 100 126 96 112 Z" fill="#fda4af" stroke="#e11d48" strokeWidth="2" />
        <path d="M 108 112 C 126 112 130 152 110 154 C 104 154 104 126 108 112 Z" fill="#fda4af" stroke="#e11d48" strokeWidth="2" />
      </g>

      {/* Luminous rhythmic inhale / exhale breath streams */}
      <g className="vv-box vv-anim-wave">
        <path d="M 256 54 C 218 42 186 68 146 62" fill="none" stroke="#06b6d4" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 154 57 L 144 62 L 153 68" fill="none" stroke="#06b6d4" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="vv-box vv-anim-wave-delay">
        <path d="M 144 76 C 184 74 214 98 258 88 A 10 10 0 1 0 248 74" fill="none" stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 152 92 C 188 94 212 116 248 112" fill="none" stroke="#7dd3fc" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'hot tub': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={154} cy={168} rx={112} ry={9} />

      {/* Wooden entry steps on left */}
      <rect x="28" y="144" width="28" height="20" rx="2" fill="#b47b4c" {...ST} />
      <rect x="42" y="128" width="22" height="16" rx="2" fill="#d97706" {...ST} />

      {/* Cedar barrel exterior of hot tub */}
      <path d="M 60 104 L 60 154 C 60 166 248 166 248 154 L 248 104 Z" fill="#b47b4c" {...ST} />
      {[84, 108, 132, 156, 180, 204, 228].map((sx) => (
        <line key={sx} x1={sx} y1="108" x2={sx} y2="161" stroke="#85532c" strokeWidth="1.8" />
      ))}
      <path d="M 60 126 C 60 138 248 138 248 126" fill="none" stroke="#475569" strokeWidth="4" />
      <path d="M 60 146 C 60 158 248 158 248 146" fill="none" stroke="#475569" strokeWidth="4" />

      {/* Molded white acrylic rim + turquoise bubbling water */}
      <ellipse cx="154" cy="104" rx="96" ry="24" fill="#ffffff" {...ST} />
      <ellipse cx="154" cy="104" rx="82" ry="17" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />

      {/* Frothy hydro-jet bubbles */}
      <g className="vv-box vv-anim-float">
        {[98, 122, 152, 182, 208].map((bx, i) => (
          <circle key={i} cx={bx} cy={104 + (i % 2 ? 3 : -3)} r={i % 2 ? 6 : 8} fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.5" />
        ))}
      </g>

      {/* Rising hot steam wisps */}
      <path d="M 118 76 Q 110 58 120 42" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 154 72 Q 164 54 152 36" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" className="vv-anim-steam-2" />
      <path d="M 190 76 Q 182 58 192 42" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" className="vv-anim-steam" />
    </VocabSvgCanvas>
  ),

  massage: () => (
    <VocabSvgCanvas bg="#faf7f2">
      <GroundShadow cx={154} cy={170} rx={108} ry={8} />

      {/* Massage therapist standing behind the table in serene teal spa tunic */}
      <g>
        <path d="M 104 114 L 111 58 Q 132 52 153 58 L 160 114 Z" fill="#0d9488" {...ST} />
        <polygon points="124,56 132,70 140,56" fill="#ccfbf1" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Therapist head & tied bun */}
        <circle cx="144" cy="26" r="6" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="132" cy="36" r="14" fill={VV_PALETTE.skinDeep} {...ST} />
        <path d="M 118 33 C 120 19 144 19 146 33 C 138 27 126 27 118 33 Z" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 125 36 Q 128 38 130 36 M 134 36 Q 137 38 139 36" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 128 43 Q 132 46 136 43" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Wooden massage table */}
      <line x1="72" y1="136" x2="72" y2="168" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      <line x1="242" y1="136" x2="242" y2="168" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      <line x1="72" y1="154" x2="242" y2="154" stroke="#b47b4c" strokeWidth="4" />
      <rect x="58" y="124" width="204" height="13" rx="6" fill="#e2e8f0" {...ST} />
      {/* Face cradle cushion */}
      <ellipse cx="48" cy="128" rx="13" ry="6" fill="#cbd5e1" {...ST} />

      {/* Relaxed person lying face-down with white draped spa towel */}
      <circle cx="52" cy="118" r="11" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 66 124 Q 122 102 182 114 L 182 124 Z" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 176 112 Q 222 108 256 124 L 176 124 Z" fill="#ffffff" {...ST} />
      <line x1="184" y1="112" x2="184" y2="124" stroke="#14b8a6" strokeWidth="3" />

      {/* Soothing warm pressure ripples */}
      <ellipse cx="132" cy="108" rx="22" ry="7" fill="none" stroke="#f59e0b" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />

      {/* Connected therapist arms & hands kneading upper back */}
      <g className="vv-box vv-anim-float">
        <path d="M 111 66 L 106 88 L 120 104" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 111 66 L 106 88 L 120 104" fill="none" stroke={VV_PALETTE.skinDeep} strokeWidth="8.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 153 66 L 158 88 L 144 104" fill="none" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 153 66 L 158 88 L 144 104" fill="none" stroke={VV_PALETTE.skinDeep} strokeWidth="8.2" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="121" cy="106" rx="7.5" ry="4.5" fill={VV_PALETTE.skinDeep} stroke="#1e2f47" strokeWidth="2" />
        <ellipse cx="143" cy="106" rx="7.5" ry="4.5" fill={VV_PALETTE.skinDeep} stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  meditate: () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={166} rx={72} ry={8} />

      {/* Calm concentric mindfulness halo around head */}
      <circle cx="152" cy="58" r="28" fill="#ede9fe" stroke="#c4b5fd" strokeWidth="2" />
      <circle cx="152" cy="58" r="34" fill="none" stroke="#a78bfa" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <StarFourPoint cx={96} cy={46} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={208} cy={46} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Round meditation cushion (zafu) */}
      <ellipse cx="152" cy="154" rx="58" ry="12" fill="#4f46e5" {...ST} />

      {/* Seated cross-legged lotus practitioner */}
      <g>
        {/* Crossed lotus legs */}
        <path d="M 106 144 Q 152 162 198 144 Q 186 128 152 136 Q 118 128 106 144 Z" fill="#312e81" {...ST} />

        {/* Upright sage tunic */}
        <path d="M 134 82 L 170 82 L 176 136 L 128 136 Z" fill="#10b981" {...ST} />

        {/* Arms resting on knees in Gyan Mudra */}
        <path d="M 134 88 L 106 132" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
        <path d="M 170 88 L 198 132" stroke={VV_PALETTE.skin} strokeWidth="7" strokeLinecap="round" />
        <circle cx="103" cy="134" r="4.5" fill={VV_PALETTE.skin} {...ST_THIN} />
        <circle cx="201" cy="134" r="4.5" fill={VV_PALETTE.skin} {...ST_THIN} />

        {/* Peaceful closed-eyes head */}
        <circle cx="152" cy="58" r="15" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 137 54 C 140 38 164 38 167 54 Z" fill="#1e2f47" />
        <path d="M 144 59 Q 147 62 150 59 M 154 59 Q 157 62 160 59" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M 148 66 Q 152 69 156 66" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  reflexology: () => (
    <VocabSvgCanvas bg="#fdfbf7">
      {/* Left foot sole with mapped reflexology organ zones */}
      <g transform="translate(110, 96)">
        <path
          d="M -18 -36 C -30 -36 -30 4 -22 24 C -18 38 -20 56 -6 58 C 10 60 16 42 14 22 C 12 2 24 -36 -18 -36 Z"
          fill={VV_PALETTE.skin}
          {...ST}
        />
        {/* 5 toes */}
        <ellipse cx="10" cy="-48" rx="6.5" ry="8.5" fill="#c4b5fd" {...ST_THIN} />
        <ellipse cx="-2" cy="-49" rx="5" ry="7" fill="#c4b5fd" {...ST_THIN} />
        <ellipse cx="-12" cy="-47" rx="4.5" ry="6.5" fill="#c4b5fd" {...ST_THIN} />
        <ellipse cx="-21" cy="-43" rx="4.2" ry="5.8" fill="#c4b5fd" {...ST_THIN} />
        <ellipse cx="-28" cy="-36" rx="3.8" ry="5" fill="#c4b5fd" {...ST_THIN} />
        {/* Color-coded reflexology zones */}
        <ellipse cx="-4" cy="-22" rx="16" ry="10" fill="#38bdf8" opacity="0.75" />
        <ellipse cx="-6" cy="2" rx="13" ry="11" fill="#34d399" opacity="0.75" />
        <ellipse cx="-6" cy="24" rx="11" ry="9" fill="#fbbf24" opacity="0.8" />
        <circle cx="-5" cy="44" r="10" fill="#fb923c" opacity="0.75" />
      </g>

      {/* Right foot sole with mapped zones + active acupressure point */}
      <g transform="translate(194, 96) scale(-1, 1)">
        <path
          d="M -18 -36 C -30 -36 -30 4 -22 24 C -18 38 -20 56 -6 58 C 10 60 16 42 14 22 C 12 2 24 -36 -18 -36 Z"
          fill={VV_PALETTE.skin}
          {...ST}
        />
        <ellipse cx="10" cy="-48" rx="6.5" ry="8.5" fill="#c4b5fd" {...ST_THIN} />
        <ellipse cx="-2" cy="-49" rx="5" ry="7" fill="#c4b5fd" {...ST_THIN} />
        <ellipse cx="-12" cy="-47" rx="4.5" ry="6.5" fill="#c4b5fd" {...ST_THIN} />
        <ellipse cx="-21" cy="-43" rx="4.2" ry="5.8" fill="#c4b5fd" {...ST_THIN} />
        <ellipse cx="-28" cy="-36" rx="3.8" ry="5" fill="#c4b5fd" {...ST_THIN} />
        <ellipse cx="-4" cy="-22" rx="16" ry="10" fill="#f87171" opacity="0.75" />
        <ellipse cx="-6" cy="2" rx="13" ry="11" fill="#34d399" opacity="0.75" />
        <ellipse cx="-6" cy="24" rx="11" ry="9" fill="#fbbf24" opacity="0.8" />
        <circle cx="-5" cy="44" r="10" fill="#fb923c" opacity="0.75" />
      </g>

      {/* Glowing acupressure pulse + connected therapist sleeve & thumb pressing foot arch */}
      <circle cx="198" cy="98" r="13" fill="none" stroke="#ef4444" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="198" cy="98" r="4" fill="#ef4444" />
      <path d="M 310 176 L 250 135" fill="none" stroke="#1e2f47" strokeWidth="21" strokeLinecap="round" />
      <path d="M 310 176 L 250 135" fill="none" stroke="#0d9488" strokeWidth="16.5" strokeLinecap="round" />
      <ellipse cx="242" cy="134" rx="14" ry="11" transform="rotate(34 242 134)" fill={VV_PALETTE.skinDeep} stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 240 128 L 204 102" fill="none" stroke="#1e2f47" strokeWidth="14.2" strokeLinecap="round" />
      <path d="M 240 128 L 204 102" fill="none" stroke={VV_PALETTE.skinDeep} strokeWidth="9.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  relax: () => (
    <VocabSvgCanvas bg="#fefce8">
      <rect x="0" y="158" width="304" height="34" fill="#f5ead6" />
      <line x1="0" y1="158" x2="304" y2="158" stroke="#d6c5a9" strokeWidth="2" />
      <GroundShadow cx={136} cy={166} rx={88} ry={7} />

      {/* Plush reclining armchair + ottoman */}
      <path d="M 46 84 L 70 84 L 84 132 L 132 132 L 132 150 L 54 150 Z" fill="#f59e0b" {...ST} />
      <line x1="62" y1="150" x2="56" y2="164" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="122" y1="150" x2="128" y2="164" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="148" y="136" width="44" height="14" rx="5" fill="#fbbf24" {...ST} />
      <line x1="158" y1="150" x2="154" y2="164" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />
      <line x1="182" y1="150" x2="186" y2="164" stroke="#85532c" strokeWidth="4" strokeLinecap="round" />

      {/* Deeply relaxed person with feet up & hands behind head */}
      <path d="M 94 126 L 138 124 L 176 132" fill="none" stroke="#1e3a8a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="78" y1="98" x2="96" y2="126" stroke="#14b8a6" strokeWidth="13" strokeLinecap="round" />
      <path d="M 78 96 L 60 80 L 76 74" fill="none" stroke={VV_PALETTE.skin} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="80" cy="76" r="12.5" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 80 76 Q 84 79 87 76" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M 80 82 Q 84 85 88 82" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinecap="round" />

      {/* Side table with steaming herbal tea & leafy plant */}
      <rect x="218" y="132" width="48" height="5" rx="2" fill="#b47b4c" {...ST_THIN} />
      <line x1="242" y1="137" x2="242" y2="164" stroke="#85532c" strokeWidth="4.5" />
      <rect x="228" y="114" width="16" height="18" rx="3" fill="#ffffff" {...ST_THIN} />
      <path d="M 244 118 A 5 5 0 0 1 244 128" fill="none" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 234 108 Q 230 98 236 90" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 256 132 Q 252 108 268 96 Q 272 116 256 132 Z" fill="#22c55e" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  sauna: () => (
    <VocabSvgCanvas bg="#fed7aa">
      {/* Horizontal Finnish cedar-plank walls */}
      {[32, 56, 80, 104, 128, 152].map((wy) => (
        <line key={wy} x1="0" y1={wy} x2="304" y2={wy} stroke="#c2410c" strokeWidth="1.6" opacity="0.38" />
      ))}
      <rect x="0" y="162" width="304" height="30" fill="#9a3412" />

      {/* Wall sauna thermometer */}
      <circle cx="122" cy="48" r="18" fill="#fef3c7" {...ST} />
      <path d="M 110 54 A 13 13 0 1 1 134 54" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <line x1="122" y1="48" x2="132" y2="40" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />

      {/* Two-tier slatted wooden sauna benches */}
      <rect x="18" y="108" width="162" height="10" rx="3" fill="#d97706" {...ST} />
      <rect x="34" y="138" width="146" height="10" rx="3" fill="#b45309" {...ST} />
      <line x1="48" y1="118" x2="48" y2="162" stroke="#78350f" strokeWidth="5" />
      <line x1="162" y1="118" x2="162" y2="162" stroke="#78350f" strokeWidth="5" />
      {/* Rolled white sauna towel on top bench + wooden bucket & ladle */}
      <rect x="38" y="96" width="38" height="12" rx="5" fill="#ffffff" {...ST_THIN} />
      <polygon points="74,138 104,138 100,162 78,162" fill="#f59e0b" {...ST} />
      <line x1="76" y1="148" x2="102" y2="148" stroke="#78350f" strokeWidth="2.2" />
      <line x1="94" y1="138" x2="106" y2="122" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />

      {/* Sauna heater stove + glowing hot volcanic stones */}
      <rect x="206" y="98" width="68" height="64" rx="5" fill="#475569" {...ST} />
      {/* Glowing ember slots */}
      <g className="vv-box vv-anim-flame">
        <rect x="218" y="114" width="44" height="6" rx="3" fill="#ef4444" />
        <rect x="218" y="128" width="44" height="6" rx="3" fill="#f97316" />
      </g>
      {/* Pile of dark volcanic sauna stones on top */}
      {[216, 230, 244, 258, 224, 238, 252].map((rx, idx) => (
        <circle key={idx} cx={rx} cy={idx < 4 ? 95 : 88} r="7.5" fill="#1e293b" stroke="#ef4444" strokeWidth="1.4" />
      ))}

      {/* Rising dry heat waves */}
      <path d="M 226 74 Q 220 56 228 38" fill="none" stroke="#ea580c" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 250 74 Q 256 56 248 38" fill="none" stroke="#ea580c" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'sleep well': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={142} cy={170} rx={102} ry={8} />

      {/* Restorative golden sparkles */}
      <StarFourPoint cx={66} cy={46} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={148} cy={38} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={268} cy={96} r={7} fill="#fbbf24" className="vv-anim-twinkle-3" />

      {/* Glowing 100% restorative sleep-quality badge */}
      <g className="vv-box vv-anim-float">
        <rect x="184" y="26" width="92" height="44" rx="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.6" />
        <rect x="196" y="39" width="28" height="18" rx="4" fill="#16a34a" />
        <rect x="224" y="44" width="3.5" height="8" rx="1" fill="#16a34a" />
        <text x="252" y="53" textAnchor="middle" fill="#15803d" fontSize="12" fontWeight="800">100%</text>
      </g>

      {/* Cozy headboard & cloud-soft bed */}
      <rect x="36" y="80" width="16" height="86" rx="5" fill="#b47b4c" {...ST} />
      <rect x="36" y="144" width="206" height="16" rx="4" fill="#d97706" {...ST} />
      <line x1="234" y1="126" x2="234" y2="166" stroke="#b47b4c" strokeWidth="10" strokeLinecap="round" />

      {/* Plump pillow + peaceful smiling sleeper */}
      <rect x="52" y="106" width="46" height="24" rx="10" fill="#ffffff" {...ST} />
      <circle cx="82" cy="112" r="14" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 69 107 C 72 95 92 95 95 107 Z" fill="#85532c" {...ST_THIN} />
      <path d="M 78 112 Q 82 115 86 112" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 80 119 Q 85 123 90 118" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Quilted sky-blue duvet */}
      <path d="M 98 110 C 138 98 198 104 230 124 L 230 144 L 52 144 L 52 128 L 98 128 Z" fill="#60a5fa" {...ST} />
      <path d="M 98 110 L 114 144 M 146 105 L 158 144 M 190 110 L 198 144" stroke="#93c5fd" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  spa: () => (
    <VocabSvgCanvas bg="#f0fdfa">
      {/* Calm reflective water surface */}
      <rect x="0" y="138" width="304" height="54" fill="#ccfbf1" />
      <line x1="0" y1="138" x2="304" y2="138" stroke="#5eead4" strokeWidth="2" />
      <ellipse cx="104" cy="154" rx="56" ry="8" fill="none" stroke="#5eead4" strokeWidth="1.8" />
      <ellipse cx="212" cy="154" rx="58" ry="8" fill="none" stroke="#5eead4" strokeWidth="1.8" />

      {/* Stacked Zen basalt hot stones */}
      <ellipse cx="104" cy="136" rx="40" ry="15" fill="#1e293b" {...ST} />
      <path d="M 76 131 A 26 8 0 0 1 112 126" fill="none" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />

      <ellipse cx="106" cy="112" rx="31" ry="13" fill="#334155" {...ST} />
      <path d="M 84 108 A 20 6 0 0 1 112 104" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />

      <ellipse cx="102" cy="91" rx="22" ry="10" fill="#1e293b" {...ST} />
      <ellipse cx="104" cy="75" rx="13" ry="7" fill="#475569" {...ST} />

      {/* Rolled white plush spa towels + green bamboo leaf */}
      <rect x="172" y="118" width="66" height="22" rx="11" fill="#ffffff" {...ST} />
      <circle cx="227" cy="129" r="10" fill="#f1f5f9" {...ST_THIN} />
      <path d="M 227 124 A 5 5 0 1 1 223 131" fill="none" stroke="#94a3b8" strokeWidth="1.6" />

      <rect x="180" y="98" width="54" height="20" rx="10" fill="#ffffff" {...ST} />
      <circle cx="224" cy="108" r="9" fill="#f1f5f9" {...ST_THIN} />
      <path d="M 192 98 Q 178 78 198 72 Q 204 88 192 98 Z" fill="#16a34a" {...ST_THIN} />

      {/* Glowing tea-light candle on left */}
      <rect x="34" y="132" width="22" height="12" rx="3" fill="#fef3c7" {...ST_THIN} />
      <path
        d="M 45 114 C 51 122 50 130 45 130 C 40 130 39 122 45 114 Z"
        fill="#fbbf24"
        stroke="#f59e0b"
        strokeWidth="1.5"
        className="vv-box vv-anim-flame"
      />

      {/* Floating pink lotus blossom on right */}
      <g className="vv-box vv-anim-float">
        <path d="M 258 146 Q 240 134 246 122 Q 256 130 258 146 Z" fill="#f472b6" {...ST_THIN} />
        <path d="M 258 146 Q 276 134 270 122 Q 260 130 258 146 Z" fill="#f472b6" {...ST_THIN} />
        <path d="M 258 146 Q 248 124 258 114 Q 268 124 258 146 Z" fill="#fbcfe8" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'steam room': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Ceramic mosaic tile grid walls */}
      {[48, 96, 144, 192, 240].map((gx) => (
        <line key={gx} x1={gx} y1="0" x2={gx} y2="192" stroke="#bae6fd" strokeWidth="1.5" />
      ))}
      {[38, 76, 114, 152].map((gy) => (
        <line key={gy} x1="0" y1={gy} x2="304" y2={gy} stroke="#bae6fd" strokeWidth="1.5" />
      ))}

      {/* Frosted glass door on left with condensation droplets */}
      <rect x="24" y="18" width="76" height="154" rx="4" fill="#f0f9ff" {...ST} />
      <rect x="86" y="78" width="5" height="28" rx="2.5" fill="#64748b" />
      <circle cx="48" cy="54" r="3" fill="#38bdf8" className="vv-anim-drip" />
      <circle cx="68" cy="92" r="3.5" fill="#38bdf8" className="vv-anim-drip" />

      {/* Built-in aqua tiled bench on right */}
      <path d="M 148 120 L 284 120 L 284 172 L 148 172 Z" fill="#38bdf8" {...ST} />
      <rect x="144" y="114" width="142" height="10" rx="4" fill="#0284c7" {...ST} />

      {/* Wall brass steam vent nozzle */}
      <rect x="114" y="138" width="16" height="12" rx="3" fill="#f59e0b" {...ST_THIN} />

      {/* Thick billowing wet white vapor clouds */}
      <g className="vv-anim-steam">
        <path
          d="M 124 136 C 102 128 106 98 130 96 C 134 74 166 72 178 90 C 202 86 214 114 192 128 Z"
          fill="#ffffff"
          opacity="0.9"
          stroke="#cbd5e1"
          strokeWidth="1.8"
        />
      </g>
      <g className="vv-anim-steam-2">
        <path
          d="M 158 92 C 142 82 148 54 172 54 C 180 34 216 36 222 58 C 246 58 250 88 226 96 Z"
          fill="#ffffff"
          opacity="0.86"
          stroke="#cbd5e1"
          strokeWidth="1.8"
        />
      </g>
    </VocabSvgCanvas>
  ),

  sleep: () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Night bedroom window with crescent moon & twinkling stars */}
      <rect x="192" y="20" width="84" height="78" rx="8" fill="#1e1b4b" stroke="#475569" strokeWidth="3" />
      <CrescentMoon cx={232} cy={54} r={16} />
      <StarFourPoint cx={208} cy={38} r={5} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={258} cy={74} r={4.5} fill="#fef08a" className="vv-anim-twinkle-2" />
      <line x1="192" y1="98" x2="276" y2="98" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />

      {/* Geometric sleep Z paths (no alphabetic <text>) */}
      <g className="vv-anim-steam">
        <path d="M 112 90 L 126 90 L 112 104 L 126 104" fill="none" stroke="#93c5fd" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="vv-anim-steam-2">
        <path d="M 136 62 L 154 62 L 136 80 L 154 80" fill="none" stroke="#bfdbfe" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Cozy dark-wood bed + sleeping person */}
      <rect x="30" y="96" width="16" height="78" rx="4" fill="#85532c" stroke="#0f172a" strokeWidth="2.2" />
      <rect x="30" y="152" width="198" height="16" rx="4" fill="#b47b4c" stroke="#0f172a" strokeWidth="2.2" />

      {/* White pillow + peacefully sleeping head */}
      <rect x="46" y="118" width="44" height="22" rx="9" fill="#f8fafc" {...ST_THIN} />
      <circle cx="76" cy="124" r="13.5" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 63 119 C 66 107 86 107 89 119 Z" fill="#1e2f47" />
      <path d="M 73 125 Q 77 128 81 125" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Periwinkle night blanket */}
      <path d="M 92 122 C 134 110 186 116 218 134 L 218 152 L 46 152 L 46 138 L 92 138 Z" fill="#6366f1" stroke="#1e1b4b" strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  stress: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={172} rx={72} ry={8} />

      {/* Overhead chaotic scribble storm-knot + lightning bolts */}
      <g className="vv-box vv-anim-shiver">
        <path
          d="M 106 52 C 92 26 146 18 136 48 C 122 66 176 16 168 48 C 160 68 208 26 196 54 C 186 72 118 68 106 52 Z"
          fill="#334155"
          stroke="#1e293b"
          strokeWidth="2.4"
        />
        <path
          d="M 118 44 C 128 24 158 60 150 32 C 144 18 182 58 186 38"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Left & right jagged stress bolts */}
        <polygon points="86,62 104,74 96,78 112,92 90,82 97,77" fill="#f59e0b" stroke="#b45309" strokeWidth="1.4" />
        <polygon points="218,62 200,74 208,78 192,92 214,82 207,77" fill="#f59e0b" stroke="#b45309" strokeWidth="1.4" />
      </g>

      {/* Stressed figure clutching both temples */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 110 168 L 118 128 L 186 128 L 194 168 Z" fill="#475569" {...ST} />

        {/* Hunched arms pressing hands to temples (crisp dark outline FIRST) */}
        <path d="M 118 134 L 94 110 L 122 98" fill="none" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 118 134 L 94 110 L 122 98" fill="none" stroke={VV_PALETTE.skin} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 186 134 L 210 110 L 182 98" fill="none" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 186 134 L 210 110 L 182 98" fill="none" stroke={VV_PALETTE.skin} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="124" cy="98" r="6" fill={VV_PALETTE.skin} stroke="#1e2f47" strokeWidth="2" />
        <circle cx="180" cy="98" r="6" fill={VV_PALETTE.skin} stroke="#1e2f47" strokeWidth="2" />

        {/* Tense head & worried expression */}
        <circle cx="152" cy="102" r="22" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 131 92 C 136 74 168 74 173 92 Z" fill="#1e2f47" />
        {/* Furrowed brows */}
        <line x1="139" y1="96" x2="147" y2="100" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="165" y1="96" x2="157" y2="100" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="144" cy="104" r="2" fill="#1e2f47" />
        <circle cx="160" cy="104" r="2" fill="#1e2f47" />
        {/* Wavy stressed mouth */}
        <path d="M 142 114 Q 147 110 152 114 T 162 114" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  wellness: () => (
    <VocabSvgCanvas bg="#f4fbf7">
      {/* Harmonious mind-body-nature orbit circle */}
      <circle cx="152" cy="100" r="64" fill="none" stroke="#86efac" strokeWidth="2.4" strokeDasharray="6 5" />
      <circle cx="152" cy="102" r="38" fill="#dcfce7" stroke="#10b981" strokeWidth="2.2" />

      {/* Radiant central balanced figure */}
      <circle cx="152" cy="86" r="10" fill={VV_PALETTE.skin} {...ST} />
      <path d="M 130 96 Q 152 108 174 96" fill="none" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
      <path d="M 142 98 L 162 98 L 166 128 L 138 128 Z" fill="#10b981" {...ST} />
      <StarFourPoint cx={124} cy={72} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={180} cy={72} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Pillar 1 (Top): Mind & Sunlight clarity */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="34" r="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" />
        <circle cx="152" cy="34" r="7.5" fill="#fbbf24" stroke="#d97706" strokeWidth="1.8" />
      </g>

      {/* Pillar 2 (Bottom-Left): Nutrition & Nature leaf */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="88" cy="134" r="18" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
        <path d="M 80 142 Q 80 124 96 124 Q 96 142 80 142 Z" fill="#22c55e" {...ST_THIN} />
        <line x1="80" y1="142" x2="93" y2="129" stroke="#14532d" strokeWidth="1.6" />
      </g>

      {/* Pillar 3 (Bottom-Right): Emotional & Heart vitality */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="216" cy="134" r="18" fill="#ffe4e6" stroke="#f43f5e" strokeWidth="2.4" />
        <path d="M 216 144 C 204 135 205 124 211 124 C 214 124 216 128 216 129 C 216 128 218 124 221 124 C 227 124 228 135 216 144 Z" fill="#f43f5e" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Training support and measurements (3 terms)
     ======================================================================== */

  'heart rate': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/*Radiating pulse arcs flanking watch */}
      <path d="M 64 70 A 42 42 0 0 0 64 122" fill="none" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />
      <path d="M 240 70 A 42 42 0 0 1 240 122" fill="none" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />

      {/* Top & bottom sport smartwatch silicone bands */}
      <rect x="118" y="14" width="68" height="32" rx="6" fill="#334155" {...ST} />
      <rect x="118" y="146" width="68" height="32" rx="6" fill="#334155" {...ST} />
      <circle cx="152" cy="26" r="3" fill="#64748b" />
      <circle cx="152" cy="160" r="3" fill="#64748b" />
      <circle cx="152" cy="170" r="3" fill="#64748b" />

      {/* Metallic smartwatch bezel & side crown */}
      <rect x="216" y="76" width="7" height="18" rx="3" fill="#64748b" {...ST_THIN} />
      <rect x="86" y="40" width="132" height="112" rx="26" fill="#cbd5e1" {...ST} />
      <rect x="94" y="48" width="116" height="96" rx="20" fill="#0f172a" {...ST_THIN} />

      {/* Beating heart icon + numeric pulse value (digits only) */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 122 86 C 108 76 109 62 117 62 C 120 62 122 66 122 68 C 122 66 124 62 127 62 C 135 62 136 76 122 86 Z"
          fill="#ef4444"
        />
      </g>
      <text x="168" y="82" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">128</text>

      {/* Live neon ECG trace across watch display */}
      <path
        d="M 102 118 L 122 118 L 128 108 L 134 124 L 143 90 L 151 132 L 159 112 L 166 118 L 202 118"
        fill="none"
        stroke="#fb7185"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="143" cy="90" r="3.5" fill="#fecdd3" />
    </VocabSvgCanvas>
  ),

  'personal trainer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="28" y1="162" x2="276" y2="162" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
      <GroundShadow cx={92} cy={166} rx={40} ry={6} />
      <GroundShadow cx={208} cy={166} rx={44} ry={6} />

      {/* Coaching feedback badge between trainer & client */}
      <g className="vv-box vv-anim-float">
        <rect x="132" y="28" width="40" height="32" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
        <path d="M 143 44 L 150 51 L 162 37" fill="none" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Left: Personal Trainer with whistle & training clipboard */}
      <g>
        <line x1="84" y1="122" x2="80" y2="160" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <line x1="102" y1="122" x2="106" y2="160" stroke="#1e293b" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="74" y="78" width="38" height="46" rx="9" fill="#2563eb" {...ST} />
        {/* Lanyard + silver coach whistle */}
        <path d="M 86 78 L 93 96 L 100 78" fill="none" stroke="#fbbf24" strokeWidth="2" />
        <circle cx="93" cy="99" r="3.5" fill="#e2e8f0" {...ST_THIN} />

        {/* Left hand holding clipboard, right arm coaching client */}
        <line x1="74" y1="86" x2="58" y2="104" stroke="#1e2f47" strokeWidth="10.4" strokeLinecap="round" />
        <line x1="74" y1="86" x2="58" y2="104" stroke={VV_PALETTE.skin} strokeWidth="6.4" strokeLinecap="round" />
        <rect x="46" y="94" width="20" height="26" rx="3" fill="#b47b4c" {...ST_THIN} />
        <rect x="49" y="98" width="14" height="19" rx="1" fill="#ffffff" />
        <line x1="52" y1="104" x2="60" y2="104" stroke="#2563eb" strokeWidth="1.8" />
        <line x1="52" y1="110" x2="60" y2="110" stroke="#2563eb" strokeWidth="1.8" />

        <path d="M 112 86 L 136 74" stroke="#1e2f47" strokeWidth="10.4" strokeLinecap="round" />
        <path d="M 112 86 L 136 74" stroke={VV_PALETTE.skin} strokeWidth="6.4" strokeLinecap="round" />

        <circle cx="93" cy="58" r="14" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 80 54 A 13 12 0 0 1 106 54 L 112 56 L 80 56 Z" fill="#1d4ed8" {...ST_THIN} />
      </g>

      {/* Right: Trainee curling recognizable weighted dumbbells on mat */}
      <rect x="168" y="158" width="82" height="6" rx="3" fill="#14b8a6" {...ST_THIN} />
      <g className="vv-box vv-anim-bounce">
        <line x1="200" y1="124" x2="196" y2="158" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
        <line x1="218" y1="124" x2="222" y2="158" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
        <rect x="192" y="84" width="34" height="42" rx="8" fill="#f97316" {...ST} />
        <path d="M 192 92 L 174 104 L 178 82" fill="none" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 192 92 L 174 104 L 178 82" fill="none" stroke={VV_PALETTE.skin} strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 226 92 L 244 104 L 240 82" fill="none" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 226 92 L 244 104 L 240 82" fill="none" stroke={VV_PALETTE.skin} strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Dumbbells with visible end weight plates */}
        <line x1="168" y1="80" x2="188" y2="80" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <rect x="165" y="73" width="5" height="14" rx="2" fill="#334155" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="186" y="73" width="5" height="14" rx="2" fill="#334155" stroke="#1e2f47" strokeWidth="1.6" />
        <line x1="230" y1="80" x2="250" y2="80" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
        <rect x="227" y="73" width="5" height="14" rx="2" fill="#334155" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="248" y="73" width="5" height="14" rx="2" fill="#334155" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="209" cy="64" r="13" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 204 69 Q 209 73 214 69" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  strength: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={88} ry={8} />

      {/* Golden upward strength chevrons behind athlete */}
      <path d="M 118 134 L 152 106 L 186 134" fill="none" stroke="#fde68a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 118 114 L 152 86 L 186 114" fill="none" stroke="#fcd34d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <StarFourPoint cx={86} cy={98} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={218} cy={98} r={7.5} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* Heavy Olympic Barbell hoisted overhead + muscular power lift */}
      <g className="vv-box vv-anim-float">
        {/* Slightly flexing steel barbell shaft */}
        <path d="M 24 54 Q 152 44 280 54" fill="none" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />

        {/* Left triple bumper plates */}
        <rect x="38" y="28" width="11" height="52" rx="3" fill="#1e293b" {...ST} />
        <rect x="51" y="32" width="10" height="44" rx="3" fill="#ef4444" {...ST} />
        <rect x="63" y="37" width="9" height="34" rx="2.5" fill="#2563eb" {...ST} />

        {/* Right triple bumper plates */}
        <rect x="255" y="28" width="11" height="52" rx="3" fill="#1e293b" {...ST} />
        <rect x="243" y="32" width="10" height="44" rx="3" fill="#ef4444" {...ST} />
        <rect x="232" y="37" width="9" height="34" rx="2.5" fill="#2563eb" {...ST} />

        {/* Powerful flexed arms gripping barbell */}
        <path d="M 124 118 L 96 96 L 102 50" fill="none" stroke={VV_PALETTE.skin} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 180 118 L 208 96 L 202 50" fill="none" stroke={VV_PALETTE.skin} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        {/* Sculpted bicep peaks */}
        <circle cx="106" cy="96" r="9" fill={VV_PALETTE.skin} {...ST_THIN} />
        <circle cx="198" cy="96" r="9" fill={VV_PALETTE.skin} {...ST_THIN} />

        {/* Strong broad-shouldered torso */}
        <polygon points="120,108 184,108 172,162 132,162" fill="#dc2626" {...ST} />
        <rect x="130" y="152" width="44" height="10" rx="3" fill="#fbbf24" {...ST_THIN} />

        {/* Determined head */}
        <circle cx="152" cy="88" r="15" fill={VV_PALETTE.skin} {...ST} />
        <path d="M 138 83 C 141 69 163 69 166 83 Z" fill="#1e2f47" />
        <circle cx="147" cy="88" r="1.8" fill="#1e2f47" />
        <circle cx="157" cy="88" r="1.8" fill="#1e2f47" />
        <path d="M 146 95 Q 152 99 158 95" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
