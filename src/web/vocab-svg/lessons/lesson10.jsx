import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 10: Kitchen implements and toiletries (53 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   Zero alphabetic text labels; 100% distinct geometric & animated vectors.
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Preparing and cooking food (24 terms)
     ======================================================================== */

  'kitchen implements': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={236} cy={166} rx={34} ry={7} />
      {/* Subtle kitchen tile backsplash lines */}
      <line x1="28" y1="68" x2="276" y2="68" stroke="#efe6d8" strokeWidth="1.5" />
      <line x1="28" y1="104" x2="276" y2="104" stroke="#efe6d8" strokeWidth="1.5" />
      <line x1="28" y1="158" x2="276" y2="158" stroke="#dfd2be" strokeWidth="2" />

      {/* Stainless steel hanging rail + wall mounts */}
      <rect x="34" y="30" width="172" height="7" rx="3.5" fill="#cbd5e1" {...ST} />
      <circle cx="44" cy="33.5" r="6" fill="#94a3b8" {...ST} />
      <circle cx="196" cy="33.5" r="6" fill="#94a3b8" {...ST} />

      {/* Hook 1: Slotted turner */}
      <path d="M 64 30 C 64 24 70 24 70 30 L 67 44" fill="none" {...ST_THIN} />
      <rect x="63" y="44" width="8" height="24" rx="4" fill="#334155" {...ST_THIN} />
      <line x1="67" y1="68" x2="67" y2="102" {...ST} />
      <path d="M 53 102 L 81 102 L 85 136 L 49 136 Z" fill="#e2e8f0" {...ST} />
      <line x1="59" y1="109" x2="58" y2="129" {...ST_THIN} />
      <line x1="67" y1="109" x2="67" y2="129" {...ST_THIN} />
      <line x1="75" y1="109" x2="76" y2="129" {...ST_THIN} />

      {/* Hook 2: Balloon wire whisk */}
      <path d="M 106 30 C 106 24 112 24 112 30 L 109 44" fill="none" {...ST_THIN} />
      <rect x="105" y="44" width="8" height="26" rx="4" fill="#ef4444" {...ST_THIN} />
      <path d="M 109 70 C 92 94 94 136 109 138 C 124 136 126 94 109 70 Z" fill="none" {...ST_THIN} />
      <path d="M 109 70 C 99 96 100 134 109 138 C 118 134 119 96 109 70 Z" fill="none" {...ST_THIN} />
      <line x1="109" y1="70" x2="109" y2="138" {...ST_THIN} />

      {/* Hook 3: Soup ladle */}
      <path d="M 146 30 C 146 24 152 24 152 30 L 149 44" fill="none" {...ST_THIN} />
      <rect x="145" y="44" width="8" height="22" rx="4" fill="#334155" {...ST_THIN} />
      <line x1="149" y1="66" x2="149" y2="116" {...ST} />
      <path d="M 131 116 A 18 16 0 0 0 167 116 Z" fill="#cbd5e1" {...ST} />

      {/* Hook 4: Wooden spoon */}
      <path d="M 180 30 C 180 24 186 24 186 30 L 183 44" fill="none" {...ST_THIN} />
      <rect x="180" y="44" width="6" height="62" rx="3" fill="#d97706" {...ST_THIN} />
      <ellipse cx="183" cy="118" rx="11" ry="16" fill="#f59e0b" {...ST} />
      <ellipse cx="183" cy="118" rx="6" ry="10" fill="#d97706" opacity="0.45" />

      {/* Countertop terracotta utensil crock with tongs & brush */}
      <path d="M 218 68 L 232 104" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="216" cy="65" rx="7" ry="10" transform="rotate(-20 216 65)" fill="#0d9488" {...ST_THIN} />
      <path d="M 254 62 L 242 104" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="255" cy="60" r="6" fill="#fbbf24" {...ST_THIN} />
      <rect x="212" y="102" width="48" height="58" rx="8" fill="#ea580c" {...ST} />
      <rect x="209" y="100" width="54" height="10" rx="5" fill="#f97316" {...ST} />
      <line x1="220" y1="122" x2="252" y2="122" stroke="#fed7aa" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'blender': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-jar`}>
          <path d="M 108 42 L 196 42 L 186 122 L 118 122 Z" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={169} rx={56} ry={8} />

      {/* Pitcher side handle */}
      <path
        d="M 193 52 L 214 52 C 222 52 224 60 222 72 L 216 104 C 214 112 206 114 188 114"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="11.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 193 52 L 214 52 C 222 52 224 60 222 72 L 216 104 C 214 112 206 114 188 114"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Glass pitcher */}
      <path d="M 102 42 L 196 42 L 186 122 L 118 122 L 110 54 Z" fill="#e0f2fe" {...ST} />

      {/* Swirling fruit smoothie inside */}
      <g clipPath={`url(#${uid}-jar)`}>
        <g className="vv-box vv-anim-wave">
          <path
            d="M 92 72 Q 116 62 140 72 T 188 72 T 220 72 L 220 126 L 92 126 Z"
            fill="#fb7185"
          />
          <path
            d="M 92 84 Q 122 76 152 84 T 212 84 L 212 126 L 92 126 Z"
            fill="#f43f5e"
          />
        </g>
        {/* Spinning 4-blade assembly */}
        <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '152px 108px' }}>
          <path d="M 152 94 L 157 108 L 152 122 L 147 108 Z" fill="#f8fafc" {...ST_THIN} />
          <path d="M 136 108 L 152 103 L 168 108 L 152 113 Z" fill="#cbd5e1" {...ST_THIN} />
          <circle cx="152" cy="108" r="4" fill="#1e2f47" />
        </g>
      </g>

      {/* Pitcher outline & measurement ticks */}
      <path d="M 102 42 L 196 42 L 186 122 L 118 122 L 110 54 Z" fill="none" {...ST} />
      {[58, 72, 86, 100].map((y) => (
        <line key={y} x1="126" y1={y} x2="136" y2={y} stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      <line x1="118" y1="50" x2="123" y2="112" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />

      {/* Lid & feeder cap */}
      <rect x="100" y="33" width="98" height="10" rx="5" fill="#334155" {...ST} />
      <rect x="138" y="24" width="28" height="10" rx="4" fill="#bae6fd" {...ST} />

      {/* Collar & motor base */}
      <rect x="114" y="121" width="76" height="9" rx="3" fill="#475569" {...ST} />
      <path d="M 112 130 L 192 130 L 202 164 L 102 164 Z" fill="#ffffff" {...ST} />
      <circle cx="152" cy="147" r="11" fill="#dbeafe" {...ST} />
      <line x1="152" y1="147" x2="158" y2="140" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="122" cy="148" r="4.5" fill="#22c55e" {...ST_THIN} />
      <circle cx="182" cy="148" r="4.5" fill="#ef4444" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'bottle opener': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={110} cy={172} rx={42} ry={6} />

      {/* Effervescent fizz bubbles rising */}
      <circle cx="104" cy="64" r="3.5" fill="#fbbf24" className="vv-anim-steam" />
      <circle cx="116" cy="56" r="4.5" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.4" className="vv-anim-steam-2" />
      <circle cx="96" cy="52" r="2.8" fill="#fbbf24" className="vv-anim-steam-2" />

      {/* Glass soda bottle neck & shoulder */}
      <path
        d="M 88 90 L 124 90 L 126 118 C 128 134 146 144 146 168 L 66 168 C 66 144 84 134 86 118 Z"
        fill="#b45309"
        {...ST}
      />
      <path
        d="M 74 166 C 74 148 90 138 92 122 L 120 122 C 122 138 138 148 138 166 Z"
        fill="#f59e0b"
        opacity="0.55"
      />
      {/* Bottle lip collar */}
      <rect x="85" y="88" width="42" height="8" rx="4" fill="#92400e" {...ST} />
      <path d="M 78 144 Q 84 132 90 116" stroke="#fde68a" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />

      {/* Pivoting bottle opener prying crimped crown cap */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '106px 84px' }}>
        {/* Crimped metal crown cap lifting */}
        <g transform="rotate(-18 106 84)">
          <path
            d="M 83 84 L 87 74 L 125 74 L 129 84 L 123 87 L 117 83 L 111 87 L 105 83 L 99 87 L 93 83 L 87 87 Z"
            fill="#fbbf24"
            {...ST}
          />
        </g>

        {/* Stainless opener head + warm wood handle */}
        <g transform="rotate(-22 106 84)">
          <path
            d="M 98 78 C 98 64 122 60 138 66 L 168 72 L 166 86 L 132 86 C 120 88 106 88 102 82 Z"
            fill="#e2e8f0"
            {...ST}
          />
          <ellipse cx="122" cy="75" rx="11" ry="5.5" fill="#fbf7f0" {...ST_THIN} />
          <rect x="164" y="68" width="84" height="22" rx="11" fill="#b47b4c" {...ST} />
          <line x1="176" y1="74" x2="226" y2="74" stroke="#d6a173" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="236" cy="79" r="4.5" fill="#fbf7f0" {...ST_THIN} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'can opener / tin opener (UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={116} cy={168} rx={52} ry={8} />

      {/* Cylindrical tin can */}
      <path d="M 68 76 L 68 156 A 48 12 0 0 0 164 156 L 164 76 Z" fill="#e2e8f0" {...ST} />
      {/* Tomato red band label */}
      <path d="M 68 98 L 68 140 A 48 11 0 0 0 164 140 L 164 98 A 48 11 0 0 1 68 98 Z" fill="#ef4444" {...ST} />
      <circle cx="116" cy="122" r="11" fill="#fca5a5" opacity="0.7" />
      <ellipse cx="116" cy="76" rx="48" ry="12" fill="#94a3b8" {...ST} />
      <ellipse cx="116" cy="76" rx="42" ry="9" fill="#b91c1c" />

      {/* Raised cut circular metal lid */}
      <ellipse
        cx="110"
        cy="61"
        rx="38"
        ry="9"
        transform="rotate(-20 110 61)"
        fill="#f1f5f9"
        {...ST}
      />
      <ellipse
        cx="110"
        cy="61"
        rx="30"
        ry="6"
        transform="rotate(-20 110 61)"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="1.5"
      />

      {/* Clamped dual-handle rotary can opener */}
      <path d="M 164 72 L 248 48 C 256 46 260 56 252 60 L 172 84 Z" fill="#285bcc" {...ST} />
      <path d="M 164 82 L 252 96 C 260 98 258 108 248 107 L 170 94 Z" fill="#285bcc" {...ST} />
      <rect x="150" y="64" width="26" height="34" rx="7" fill="#cbd5e1" {...ST} />
      <circle cx="163" cy="81" r="9" fill="#94a3b8" {...ST_THIN} />

      {/* Spinning butterfly wing knob */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '163px 81px' }}>
        <rect x="143" y="77" width="40" height="8" rx="4" fill="#f59e0b" {...ST} />
        <circle cx="163" cy="81" r="4" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'cutting board / chopping board (UK)': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={154} cy={156} rx={104} ry={12} />

      {/* 3D lower wooden thickness edge */}
      <path
        d="M 42 104 L 42 118 Q 42 126 52 128 L 214 152 Q 226 154 234 146 L 266 94 L 266 80 Z"
        fill="#85532c"
        {...ST}
      />

      {/* Angled honey-oak top board surface */}
      <path
        d="M 78 46 Q 86 38 98 40 L 256 64 Q 270 66 264 78 L 232 132 Q 226 140 212 138 L 50 114 Q 38 112 44 100 Z"
        fill="#d69e66"
        {...ST}
      />

      {/* Routed juice groove inset */}
      <path
        d="M 86 55 L 246 78 L 220 124 L 60 101 Z"
        fill="none"
        stroke="#9a6334"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity="0.7"
      />

      {/* Thumb / hanging cutout hole on left */}
      <ellipse
        cx="72"
        cy="79"
        rx="7"
        ry="13"
        transform="rotate(28 72 79)"
        fill="#fbf7f0"
        {...ST}
      />

      {/* Subtle natural wood grain lines */}
      <path d="M 102 68 Q 154 76 218 86" stroke="#b47b4c" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
      <path d="M 92 86 Q 148 96 206 104" stroke="#b47b4c" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
      <path d="M 118 58 Q 170 65 228 74" stroke="#f5d5b0" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />

      {/* Freshly sliced veggie coins resting on corner for clear prep context */}
      <ellipse cx="186" cy="96" rx="13" ry="8" fill="#f97316" {...ST_THIN} />
      <ellipse cx="186" cy="96" rx="6" ry="3.5" fill="#fdba74" />
      <ellipse cx="204" cy="105" rx="13" ry="8" fill="#fb923c" {...ST_THIN} />
      <ellipse cx="204" cy="105" rx="6" ry="3.5" fill="#fed7aa" />
      <ellipse cx="168" cy="104" rx="12" ry="7.5" fill="#22c55e" {...ST_THIN} />
      <ellipse cx="168" cy="104" rx="7" ry="4.2" fill="#bbf7d0" />
    </VocabSvgCanvas>
  ),

  'colander': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={58} ry={7} />

      {/* Rinsing water droplets draining from perforations */}
      <path d="M 132 136 C 132 136 128 143 132 146 C 136 143 132 136 132 136 Z" fill="#38bdf8" className="vv-anim-drip" />
      <path d="M 152 140 C 152 140 148 147 152 150 C 156 147 152 140 152 140 Z" fill="#0ea5e9" className="vv-anim-drip" />
      <path d="M 172 136 C 172 136 168 143 172 146 C 176 143 172 136 172 136 Z" fill="#38bdf8" className="vv-anim-drip" />

      {/* Side loop handles */}
      <path d="M 84 74 C 58 72 58 98 88 98" fill="none" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
      <path d="M 84 74 C 58 72 58 98 88 98" fill="none" stroke="#0d9488" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 220 74 C 246 72 246 98 216 98" fill="none" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
      <path d="M 220 74 C 246 72 246 98 216 98" fill="none" stroke="#0d9488" strokeWidth="6.5" strokeLinecap="round" />

      {/* Footed ring base */}
      <path d="M 122 128 L 116 142 L 188 142 L 182 128 Z" fill="#0f766e" {...ST} />

      {/* Hemispherical enameled colander body */}
      <path d="M 82 68 A 70 64 0 0 0 222 68 Z" fill="#2dd4bf" {...ST} />
      <path d="M 94 78 A 58 50 0 0 0 132 122" stroke="#99f6e4" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />

      {/* Fresh red berries inside rim */}
      <ellipse cx="152" cy="68" rx="70" ry="15" fill="#115e59" {...ST} />
      {[
        [124, 65, 11],
        [144, 61, 12],
        [164, 63, 11],
        [180, 67, 10],
        [136, 69, 10],
        [156, 69, 10],
      ].map(([bx, by, br], idx) => (
        <circle key={idx} cx={bx} cy={by} r={br} fill="#ef4444" {...ST_THIN} />
      ))}

      {/* Rim front lip */}
      <path d="M 80 68 A 72 15 0 0 0 224 68" fill="none" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <path d="M 80 68 A 72 15 0 0 0 224 68" fill="none" stroke="#ccfbf1" strokeWidth="4.8" strokeLinecap="round" />

      {/* Characteristic curved rows of drainage holes */}
      {[114, 132, 152, 172, 190].map((hx) => (
        <circle key={`r1-${hx}`} cx={hx} cy={92 + Math.abs(hx - 152) * -0.06} r="3.2" fill="#1e2f47" />
      ))}
      {[122, 137, 152, 167, 182].map((hx) => (
        <circle key={`r2-${hx}`} cx={hx} cy={106 + Math.abs(hx - 152) * -0.05} r="3.2" fill="#1e2f47" />
      ))}
      {[134, 152, 170].map((hx) => (
        <circle key={`r3-${hx}`} cx={hx} cy={119} r="3" fill="#1e2f47" />
      ))}
    </VocabSvgCanvas>
  ),

  'corkscrew': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      {/* Dark green wine bottle neck at bottom */}
      <path d="M 128 134 L 176 134 L 180 184 L 124 184 Z" fill="#14532d" {...ST} />
      <rect x="125" y="132" width="54" height="10" rx="4" fill="#9f1239" {...ST} />
      <line x1="134" y1="146" x2="132" y2="178" stroke="#4ade80" strokeWidth="2.4" strokeLinecap="round" opacity="0.45" />

      {/* Natural speckled cork emerging from bottle */}
      <rect x="138" y="98" width="28" height="36" rx="5" fill="#d6a87c" {...ST} />
      <circle cx="145" cy="108" r="1.4" fill="#85532c" />
      <circle cx="158" cy="116" r="1.4" fill="#85532c" />
      <circle cx="148" cy="124" r="1.4" fill="#85532c" />

      {/* Helical spiral steel worm twisting into cork */}
      <path
        d="M 152 66 C 162 71 142 77 152 82 C 162 87 142 93 152 98 C 160 102 146 107 152 111"
        fill="none"
        stroke="#475569"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Winged twin-lever corkscrew frame & raised arms */}
      <g className="vv-box vv-anim-float">
        {/* Left & right raised lever wings */}
        <path
          d="M 140 62 L 96 38 C 88 34 84 44 92 50 L 138 72 Z"
          fill="#cbd5e1"
          {...ST}
        />
        <path
          d="M 164 62 L 208 38 C 216 34 220 44 212 50 L 166 72 Z"
          fill="#cbd5e1"
          {...ST}
        />
        {/* Central collar & top circular twist ring */}
        <rect x="138" y="54" width="28" height="20" rx="5" fill="#94a3b8" {...ST} />
        <line x1="152" y1="38" x2="152" y2="54" stroke="#1e2f47" strokeWidth="4" />
        <circle cx="152" cy="26" r="13" fill="none" stroke="#1e2f47" strokeWidth="6" />
        <circle cx="152" cy="26" r="13" fill="none" stroke="#e2e8f0" strokeWidth="2.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'fish slice': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={136} cy={156} rx={78} ry={9} />

      {/* Subtle pan base line */}
      <ellipse cx="122" cy="144" rx="76" ry="14" fill="#cbd5e1" opacity="0.45" />

      {/* Lifted slotted metal turner + crispy golden fish fillet */}
      <g className="vv-box vv-anim-float">
        {/* Wide flat slotted metal head */}
        <path
          d="M 52 122 L 154 98 L 178 128 L 74 150 Z"
          fill="#e2e8f0"
          {...ST}
        />
        {/* 4 classic fish-slice drainage slots */}
        {[
          [74, 122, 92, 141],
          [94, 117, 112, 136],
          [114, 113, 132, 132],
          [134, 108, 152, 127],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#1e2f47"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        ))}

        {/* Golden pan-seared fish fillet resting partially on the turner */}
        <path
          d="M 62 114 C 82 92 132 88 152 104 C 138 118 96 126 62 114 Z"
          fill="#f59e0b"
          {...ST}
        />
        <path d="M 88 104 L 96 112 M 108 100 L 116 109 M 128 99 L 134 106" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />

        {/* Cranked offset stainless neck + riveted handle */}
        <path d="M 166 113 L 190 92 L 204 74" fill="none" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 166 113 L 190 92 L 204 74" fill="none" stroke="#94a3b8" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M 198 70 L 254 34 C 262 29 270 40 262 46 L 206 82 Z"
          fill="#1e293b"
          {...ST}
        />
        <circle cx="216" cy="67" r="2.2" fill="#e2e8f0" />
        <circle cx="234" cy="55" r="2.2" fill="#e2e8f0" />
        <circle cx="254" cy="42" r="3" fill="#f4f8fd" />
      </g>
    </VocabSvgCanvas>
  ),

  'frying pan': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={124} cy={154} rx={78} ry={11} />

      {/* Sizzling heat steam wisps */}
      <path d="M 102 68 Q 96 56 104 44 Q 110 34 102 24" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 136 64 Q 130 52 138 40 Q 144 30 136 20" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Long skillet handle extending right */}
      <path
        d="M 190 96 L 268 62 C 277 58 282 70 272 75 L 194 110 Z"
        fill="#334155"
        {...ST}
      />
      <circle cx="266" cy="69" r="3.5" fill="#fbf7f0" {...ST_THIN} />

      {/* Shallow flared skillet exterior wall */}
      <path
        d="M 46 104 L 58 132 A 66 20 0 0 0 190 132 L 202 104 Z"
        fill="#1e293b"
        {...ST}
      />
      {/* Skillet open top ellipse */}
      <ellipse cx="124" cy="104" rx="78" ry="26" fill="#334155" {...ST} />
      <ellipse cx="124" cy="106" rx="68" ry="21" fill="#0f172a" />

      {/* Sunny-side-up egg sizzling inside */}
      <path
        d="M 88 106 C 84 96 102 90 118 92 C 136 90 156 96 152 108 C 148 118 128 122 112 120 C 96 120 90 114 88 106 Z"
        fill="#ffffff"
        {...ST_THIN}
      />
      <ellipse cx="122" cy="104" rx="14" ry="9" fill="#fbbf24" stroke="#d97706" strokeWidth="1.8" />
      <ellipse cx="118" cy="101" rx="4" ry="2.2" fill="#fef9c3" />
    </VocabSvgCanvas>
  ),

  'grater': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={146} cy={164} rx={72} ry={9} />

      {/* Top arched black grip handle */}
      <path d="M 106 44 C 106 20 158 20 158 44" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
      <path d="M 106 44 C 106 20 158 20 158 44" fill="none" {...ST} />

      {/* 4-sided stainless box grater in 3/4 view */}
      {/* Front coarse shredding face */}
      <polygon points="96,44 156,44 166,144 86,144" fill="#e2e8f0" {...ST} />
      {/* Right fine zester face */}
      <polygon points="156,44 188,52 196,136 166,144" fill="#cbd5e1" {...ST} />
      {/* Non-slip base trim */}
      <path d="M 84 144 L 166 144 L 198 136" fill="none" stroke="#334155" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Coarse teardrop holes on front face */}
      {[62, 82, 102, 122].map((ry) =>
        [108, 126, 144].map((rx) => (
          <ellipse key={`${rx}-${ry}`} cx={rx} cy={ry} rx="3.4" ry="5" fill="#475569" />
        )),
      )}
      {/* Fine zester dots on right face */}
      {[68, 86, 104, 120].map((ry) => (
        <circle key={ry} cx="175" cy={ry} r="2" fill="#475569" />
      ))}

      {/* Block of cheddar cheese sliding down front grater face */}
      <g className="vv-box vv-anim-slide-down">
        <polygon points="62,76 106,68 112,98 68,104" fill="#fbbf24" {...ST} />
        <circle cx="82" cy="86" r="3.5" fill="#d97706" opacity="0.5" />
        <circle cx="96" cy="90" r="2.5" fill="#d97706" opacity="0.5" />
      </g>

      {/* Fluffy heap of freshly grated cheese shreds at base */}
      <path d="M 96 156 Q 112 146 128 156 M 114 160 Q 132 148 148 158 M 136 156 Q 154 146 168 156 M 106 163 Q 126 155 144 163" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 104 159 Q 122 150 138 159 M 126 162 Q 144 152 160 161" fill="none" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'kettle': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={158} cy={165} rx={64} ry={8} />

      {/* Brisk white steam puffs rising from spout */}
      <g className="vv-anim-steam">
        <circle cx="72" cy="64" r="9" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
        <circle cx="62" cy="54" r="11" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
      </g>
      <g className="vv-anim-steam-2">
        <circle cx="80" cy="48" r="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
        <circle cx="68" cy="36" r="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
      </g>

      {/* Heating base plate */}
      <rect x="102" y="152" width="112" height="10" rx="5" fill="#334155" {...ST} />

      {/* Sweeping arched top handle */}
      <path
        d="M 118 88 C 114 38 202 38 198 88"
        fill="none"
        stroke="#1e293b"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M 118 88 C 114 38 202 38 198 88" fill="none" {...ST} />

      {/* Curved pouring spout on left */}
      <path
        d="M 112 122 C 94 118 88 94 78 78 L 90 74 C 102 88 108 102 120 106 Z"
        fill="#0ea5e9"
        {...ST}
      />

      {/* Domed teal-blue kettle body */}
      <path
        d="M 104 152 C 100 104 116 78 158 78 C 200 78 216 104 212 152 Z"
        fill="#0284c7"
        {...ST}
      />
      {/* Lid & round knob */}
      <path d="M 128 82 Q 158 72 188 82" fill="#e2e8f0" {...ST} />
      <circle cx="158" cy="70" r="6.5" fill="#1e293b" {...ST} />

      {/* Water level gauge window & specular highlight */}
      <rect x="168" y="102" width="12" height="36" rx="6" fill="#bae6fd" {...ST_THIN} />
      <rect x="169" y="116" width="10" height="21" rx="5" fill="#38bdf8" />
      <path d="M 120 140 C 120 112 128 96 140 90" stroke="#7dd3fc" strokeWidth="3.5" strokeLinecap="round" opacity="0.75" />
    </VocabSvgCanvas>
  ),

  'kitchen knife': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-chef`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={148} cy={158} rx={92} ry={8} />

      {/* Chef's knife: broad curved blade + steel bolster + 3-rivet walnut handle */}
      <g transform="rotate(-18 152 96)">
        {/* Broad triangular chef blade */}
        <path
          d="M 38 104 C 76 128 142 130 186 120 L 186 84 L 38 104 Z"
          fill={`url(#${uid}-chef)`}
          {...ST}
        />
        {/* Keen bevel edge line */}
        <path
          d="M 46 105 C 82 123 140 125 182 116"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Forged steel bolster */}
        <rect x="184" y="83" width="10" height="37" rx="2" fill="#94a3b8" {...ST} />
        {/* Full-tang contoured dark wood handle with 3 rivets */}
        <path
          d="M 194 84 L 260 82 C 268 82 270 98 262 106 C 254 102 214 102 194 106 Z"
          fill="#5c3a21"
          {...ST}
        />
        <circle cx="208" cy="94" r="2.6" fill="#e2e8f0" {...ST_THIN} />
        <circle cx="228" cy="93" r="2.6" fill="#e2e8f0" {...ST_THIN} />
        <circle cx="248" cy="92" r="2.6" fill="#e2e8f0" {...ST_THIN} />
      </g>

      {/* Sharp edge glint + freshly diced green scallion rings */}
      <StarFourPoint cx={86} cy={126} r={7} fill="#38bdf8" className="vv-anim-twinkle" />
      <ellipse cx="196" cy="144" rx="9" ry="5" fill="#22c55e" {...ST_THIN} />
      <ellipse cx="212" cy="148" rx="8" ry="4.5" fill="#4ade80" {...ST_THIN} />
      <ellipse cx="182" cy="149" rx="7.5" ry="4" fill="#16a34a" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'ladle': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={122} cy={166} rx={58} ry={7} />

      {/* Warm soup surface ripple at bottom + savory drop falling */}
      <ellipse cx="122" cy="162" rx="46" ry="8" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.8" />
      <path d="M 94 128 C 94 128 90 135 94 138 C 98 135 94 128 94 128 Z" fill="#f59e0b" className="vv-anim-drip" />
      <path d="M 118 86 Q 112 74 120 62" fill="none" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />

      {/* Long angled stainless stem with classic hooked handle end */}
      <path
        d="M 150 104 L 222 30 C 228 24 238 30 232 40 L 225 48"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 150 104 L 222 30 C 228 24 238 30 232 40 L 225 48"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Deep hemispherical ladle bowl */}
      <path d="M 84 106 A 38 36 0 0 0 160 106 Z" fill="#cbd5e1" {...ST} />
      <path d="M 96 116 A 26 24 0 0 0 124 136" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.75" />

      {/* Rich golden soup inside ladle bowl */}
      <ellipse cx="122" cy="106" rx="38" ry="11" fill="#f59e0b" {...ST} />
      <ellipse cx="118" cy="105" rx="22" ry="5" fill="#fde047" opacity="0.55" />
    </VocabSvgCanvas>
  ),

  'microwave': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} />

      {/* Rubber appliance feet */}
      <rect x="58" y="152" width="16" height="8" rx="3" fill="#1e293b" {...ST_THIN} />
      <rect x="230" y="152" width="16" height="8" rx="3" fill="#1e293b" {...ST_THIN} />

      {/* Outer microwave oven cabinet */}
      <rect x="44" y="38" width="216" height="116" rx="12" fill="#e2e8f0" {...ST} />
      <rect x="52" y="46" width="144" height="100" rx="8" fill="#ffffff" {...ST} />

      {/* Warm illuminated oven window */}
      <rect x="62" y="56" width="116" height="80" rx="8" fill="#1e293b" {...ST} />
      <rect x="68" y="62" width="104" height="68" rx="5" fill="#fef3c7" />

      {/* Radiating warm heating pulse + dish on glass turntable */}
      <circle cx="120" cy="98" r="22" fill="none" stroke="#f59e0b" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <ellipse cx="120" cy="120" rx="36" ry="5" fill="#bae6fd" {...ST_THIN} />
      <path d="M 98 106 A 22 14 0 0 0 142 106 Z" fill="#ef4444" {...ST_THIN} />
      <path d="M 114 96 Q 110 88 116 80" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 126 96 Q 122 88 128 80" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Door pull handle */}
      <rect x="184" y="56" width="7" height="80" rx="3.5" fill="#94a3b8" {...ST_THIN} />

      {/* Digital control panel on right (numeric digits only!) */}
      <rect x="204" y="48" width="48" height="96" rx="6" fill="#cbd5e1" {...ST_THIN} />
      <rect x="210" y="55" width="36" height="18" rx="3" fill="#0f172a" />
      <text x="228" y="68" textAnchor="middle" fill="#4ade80" fontSize="10.5" fontWeight="800" fontFamily="monospace">
        01:30
      </text>
      {[82, 96, 110].map((py) =>
        [216, 230, 240].map((px, ci) => (
          <circle key={`${px}-${py}`} cx={215 + ci * 13} cy={py} r="3.4" fill="#64748b" />
        )),
      )}
      <rect x="212" y="124" width="32" height="12" rx="6" fill="#22c55e" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'mortar': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={162} cy={162} rx={64} ry={9} />

      {/* Muted dashed pestle context above so learner knows this card targets the BOWL */}
      <path
        d="M 176 34 C 184 28 196 36 190 46 L 166 86 C 160 94 146 88 152 78 Z"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2"
        strokeDasharray="4 4"
        opacity="0.5"
      />

      {/* Focal highlight arrow pointing directly at the stone mortar bowl */}
      <DirectionArrow x1={48} y1={96} x2={92} y2={114} color="#285bcc" width={3.4} head={9} className="vv-box vv-anim-wave" />

      {/* Heavy thick-walled granite stone mortar bowl */}
      <path d="M 122 146 L 116 158 L 208 158 L 202 146 Z" fill="#64748b" {...ST} />
      <path
        d="M 100 94 C 100 132 118 150 162 150 C 206 150 224 132 224 94 Z"
        fill="#94a3b8"
        {...ST}
      />
      {/* Carved horizontal stone band & granite speckles */}
      <path d="M 104 112 Q 162 122 220 112" fill="none" stroke="#64748b" strokeWidth="2.4" />
      <circle cx="132" cy="128" r="1.8" fill="#475569" />
      <circle cx="158" cy="136" r="2" fill="#475569" />
      <circle cx="188" cy="126" r="1.8" fill="#f8fafc" />
      <circle cx="144" cy="122" r="1.6" fill="#f8fafc" />

      {/* Thick flat stone rim & deep dark grinding basin */}
      <ellipse cx="162" cy="94" rx="62" ry="16" fill="#cbd5e1" {...ST} />
      <ellipse cx="162" cy="95" rx="46" ry="10.5" fill="#475569" {...ST} />
    </VocabSvgCanvas>
  ),

  'peeler': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={154} cy={160} rx={84} ry={8} />

      {/* Crisp orange carrot angled across bottom */}
      <path d="M 228 118 C 244 106 258 108 264 114 M 230 122 C 248 118 260 122 266 128 M 226 126 C 242 128 252 136 256 142" fill="none" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M 56 138 C 50 136 52 126 62 124 L 222 108 C 234 108 238 134 224 136 L 60 142 Z"
        fill="#f97316"
        {...ST}
      />
      {/* Freshly peeled pale-orange top strip on carrot */}
      <path d="M 96 121 L 194 111 L 194 118 L 96 127 Z" fill="#fed7aa" />
      <line x1="82" y1="133" x2="86" y2="138" stroke="#c2410c" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="142" y1="129" x2="146" y2="135" stroke="#c2410c" strokeWidth="1.8" strokeLinecap="round" />

      {/* Y-shaped swivel vegetable peeler gliding left + curling ribbon */}
      <g className="vv-box vv-anim-slide-left">
        {/* Curling orange peel ribbon */}
        <path
          d="M 136 114 C 122 102 102 100 98 88 C 96 78 112 76 114 86"
          fill="none"
          stroke="#ea580c"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Slotted stainless swivel blade */}
        <rect x="128" y="96" width="38" height="8" rx="3" transform="rotate(14 147 100)" fill="#e2e8f0" {...ST_THIN} />
        {/* Teal ergonomic Y-frame handle */}
        <path
          d="M 130 96 L 146 66 L 154 34 C 156 26 170 28 168 38 L 160 68 L 166 104"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="13.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 130 96 L 146 66 L 154 34 C 156 26 170 28 168 38 L 160 68 L 166 104"
          fill="none"
          stroke="#0d9488"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'pestle': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Muted dashed mortar bowl context below so learner knows this card targets the PESTLE */}
      <ellipse cx="152" cy="128" rx="54" ry="12" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" opacity="0.45" />
      <path
        d="M 98 128 C 98 158 118 170 152 170 C 186 170 206 158 206 128"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2"
        strokeDasharray="4 4"
        opacity="0.45"
      />

      {/* Focal highlight arrow pointing directly at the club-shaped stone pestle */}
      <DirectionArrow x1={58} y1={62} x2={122} y2={74} color="#285bcc" width={3.4} head={9} className="vv-box vv-anim-wave" />

      {/* Solid heavy club-shaped granite/marble pestle */}
      <g transform="rotate(26 168 78)">
        <path
          d="M 156 26 C 156 16 180 16 180 26 L 184 96 C 188 116 186 132 168 132 C 150 132 148 116 152 96 Z"
          fill="#94a3b8"
          {...ST}
        />
        {/* Polished specular sheen & granite flecks */}
        <path d="M 162 32 L 159 102" stroke="#f8fafc" strokeWidth="3.2" strokeLinecap="round" opacity="0.75" />
        <path d="M 152 106 Q 168 114 184 106" fill="none" stroke="#64748b" strokeWidth="2" />
        <circle cx="173" cy="116" r="2" fill="#475569" />
        <circle cx="163" cy="120" r="1.6" fill="#475569" />
        <circle cx="174" cy="72" r="1.8" fill="#475569" />
      </g>
    </VocabSvgCanvas>
  ),

  'pestle and mortar': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={152} cy={166} rx={64} ry={9} />

      {/* Fragrant crushed herb flecks floating up */}
      <g className="vv-box vv-anim-float">
        <circle cx="116" cy="72" r="3" fill="#22c55e" />
        <circle cx="192" cy="68" r="2.6" fill="#16a34a" />
        <circle cx="132" cy="58" r="2.2" fill="#15803d" />
      </g>

      {/* Back rim of stone mortar */}
      <ellipse cx="152" cy="102" rx="60" ry="15" fill="#cbd5e1" {...ST} />
      <ellipse cx="152" cy="103" rx="45" ry="10" fill="#475569" {...ST} />

      {/* Fresh green basil leaves & spices inside mortar */}
      <ellipse cx="132" cy="102" rx="12" ry="6" transform="rotate(-18 132 102)" fill="#22c55e" {...ST_THIN} />
      <ellipse cx="170" cy="103" rx="11" ry="5.5" transform="rotate(15 170 103)" fill="#16a34a" {...ST_THIN} />
      <circle cx="148" cy="106" r="3" fill="#fef08a" />

      {/* Actively rocking stone pestle inside the mortar */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 108px' }}>
        <path
          d="M 168 32 C 172 22 192 28 188 40 L 166 106 C 162 116 142 114 144 102 Z"
          fill="#94a3b8"
          {...ST}
        />
        <line x1="173" y1="38" x2="154" y2="96" stroke="#f8fafc" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Front stone mortar wall overlapping pestle base */}
      <path d="M 114 150 L 108 162 L 196 162 L 190 150 Z" fill="#64748b" {...ST} />
      <path
        d="M 92 102 A 60 15 0 0 0 212 102 C 212 138 194 154 152 154 C 110 154 92 138 92 102 Z"
        fill="#94a3b8"
        {...ST}
      />
      <path d="M 98 120 Q 152 130 206 120" fill="none" stroke="#64748b" strokeWidth="2.2" />
      <circle cx="128" cy="136" r="2" fill="#475569" />
      <circle cx="176" cy="134" r="2" fill="#f8fafc" />
    </VocabSvgCanvas>
  ),

  'rolling pin': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      {/* Rolled-out golden pastry dough sheet on dusted surface */}
      <path
        d="M 52 126 C 44 106 82 94 128 98 C 176 92 246 98 254 122 C 260 146 214 162 156 158 C 98 162 58 148 52 126 Z"
        fill="#fde68a"
        stroke="#d97706"
        strokeWidth="2.2"
      />
      {/* White flour dust specks */}
      <circle cx="72" cy="154" r="2.2" fill="#ffffff" />
      <circle cx="238" cy="150" r="2.6" fill="#ffffff" />
      <circle cx="246" cy="96" r="2" fill="#ffffff" />

      {/* Wooden cylindrical barrel rolling pin gently rolling across dough */}
      <g className="vv-box vv-anim-wave">
        <g transform="rotate(-10 152 94)">
          {/* Left & right turned grip handles */}
          <rect x="36" y="87" width="38" height="14" rx="7" fill="#ef4444" {...ST} />
          <rect x="230" y="87" width="38" height="14" rx="7" fill="#ef4444" {...ST} />
          {/* Steel axle washers */}
          <rect x="74" y="85" width="6" height="18" rx="2" fill="#cbd5e1" {...ST_THIN} />
          <rect x="224" y="85" width="6" height="18" rx="2" fill="#cbd5e1" {...ST_THIN} />
          {/* Smooth maple barrel cylinder */}
          <rect x="80" y="74" width="144" height="40" rx="8" fill="#d69e66" {...ST} />
          <line x1="92" y1="83" x2="212" y2="83" stroke="#f5d5b0" strokeWidth="3.5" strokeLinecap="round" opacity="0.75" />
          <path d="M 104 98 Q 152 104 202 96" fill="none" stroke="#9a6334" strokeWidth="1.8" opacity="0.6" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'saucepan': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={126} cy={164} rx={62} ry={8} />

      {/* Simmering steam escaping under tilted lid */}
      <path d="M 82 62 Q 74 48 84 36 Q 90 26 82 18" fill="none" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 102 56 Q 96 42 104 30 Q 110 20 102 14" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Single long straight heatproof side handle */}
      <rect x="174" y="84" width="6" height="14" fill="#94a3b8" {...ST_THIN} />
      <path
        d="M 180 84 L 266 78 C 274 78 274 92 266 93 L 180 98 Z"
        fill="#1e293b"
        {...ST}
      />
      <circle cx="261" cy="85.5" r="2.8" fill="#f4f8fd" />

      {/* Deep straight-sided stainless saucepan + copper base */}
      <path d="M 74 78 L 74 144 A 52 12 0 0 0 178 144 L 178 78 Z" fill="#e2e8f0" {...ST} />
      <path d="M 74 134 L 74 146 A 52 12 0 0 0 178 146 L 178 134 A 52 11 0 0 1 74 134 Z" fill="#d97706" {...ST} />
      <line x1="88" y1="88" x2="88" y2="128" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />

      {/* Simmering red sauce bubbles at rim */}
      <ellipse cx="126" cy="78" rx="52" ry="10" fill="#dc2626" {...ST} />
      <circle cx="96" cy="76" r="4" fill="#fca5a5" />
      <circle cx="112" cy="75" r="3" fill="#fca5a5" />

      {/* Tilted domed glass & steel lid */}
      <g transform="rotate(8 134 72)">
        <path d="M 74 72 C 82 50 170 50 178 72 Z" fill="#bae6fd" fillOpacity="0.82" {...ST} />
        <path d="M 114 54 C 114 42 138 42 138 54" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'scissors': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={78} ry={7} />

      {/* Stationary lower blade + coral finger loop */}
      <g>
        <path
          d="M 148 98 L 50 118 C 56 106 72 98 148 90 Z"
          fill="#cbd5e1"
          {...ST}
        />
        <path
          d="M 148 94 L 194 114 C 216 124 248 122 252 102 C 256 84 228 76 206 86 L 166 92 Z"
          fill="#ef4444"
          {...ST}
        />
        <ellipse cx="222" cy="101" rx="18" ry="11" transform="rotate(10 222 101)" fill="#f4f8fd" {...ST} />
      </g>

      {/* Pivoting upper blade + coral thumb loop */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '148px 94px' }}>
        <path
          d="M 148 90 L 52 68 C 58 80 74 90 148 98 Z"
          fill="#f1f5f9"
          {...ST}
        />
        <path
          d="M 148 96 L 194 74 C 216 62 248 64 252 84 C 256 102 228 110 206 100 L 166 96 Z"
          fill="#f43f5e"
          {...ST}
        />
        <ellipse cx="222" cy="85" rx="18" ry="11" transform="rotate(-10 222 85)" fill="#f4f8fd" {...ST} />
      </g>

      {/* Central stainless pivot screw */}
      <circle cx="148" cy="94" r="5.5" fill="#fbbf24" {...ST} />
      <line x1="145" y1="94" x2="151" y2="94" stroke="#1e2f47" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'sieve': (uid) => (
    <VocabSvgCanvas bg="#fbf7f0">
      <defs>
        <clipPath id={`${uid}-mesh`}>
          <path d="M 76 72 A 54 46 0 0 0 184 72 Z" />
        </clipPath>
      </defs>
      <GroundShadow cx={130} cy={166} rx={56} ry={7} />

      {/* Sifted fine white flour drifting down onto a soft mound */}
      <circle cx="112" cy="128" r="2.4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" className="vv-anim-snow" />
      <circle cx="130" cy="132" r="2.6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" className="vv-anim-snow-2" />
      <circle cx="148" cy="126" r="2.4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" className="vv-anim-snow-3" />
      <circle cx="122" cy="138" r="2.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" className="vv-anim-snow-3" />
      <circle cx="140" cy="136" r="2.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" className="vv-anim-snow" />

      {/* Soft white flour heap below */}
      <path d="M 86 164 Q 130 132 174 164 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />

      {/* Front resting ear hooks on left rim */}
      <path d="M 76 68 C 62 66 62 76 76 76" fill="none" {...ST} />

      {/* Long single handle extending right */}
      <path d="M 182 68 L 258 58 C 266 57 268 68 258 70 L 182 76 Z" fill="#b47b4c" {...ST} />
      <circle cx="254" cy="64" r="2.8" fill="#fbf7f0" />

      {/* Hemispherical fine wire-mesh strainer bowl */}
      <path d="M 76 72 A 54 46 0 0 0 184 72 Z" fill="#e2e8f0" fillOpacity="0.65" {...ST} />
      <g clipPath={`url(#${uid}-mesh)`} opacity="0.65">
        {Array.from({ length: 11 }, (_, i) => {
          const x = 74 + i * 11
          return (
            <g key={i}>
              <line x1={x} y1="70" x2={x + 28} y2="122" stroke="#475569" strokeWidth="1.2" />
              <line x1={x + 28} y1="70" x2={x} y2="122" stroke="#475569" strokeWidth="1.2" />
            </g>
          )
        })}
      </g>
      <path d="M 76 72 A 54 46 0 0 0 184 72" fill="none" {...ST} />

      {/* Stainless rim collar with white flour inside */}
      <ellipse cx="130" cy="72" rx="55" ry="13" fill="#cbd5e1" {...ST} />
      <ellipse cx="130" cy="73" rx="46" ry="9" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
    </VocabSvgCanvas>
  ),

  'spatula': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={128} cy={162} rx={68} ry={8} />

      {/* Glossy pink frosting / batter swirl being smoothed */}
      <path
        d="M 54 142 C 58 124 94 118 124 128 C 148 136 144 156 112 156 C 82 156 50 154 54 142 Z"
        fill="#fbcfe8"
        stroke="#ec4899"
        strokeWidth="2.2"
      />
      <path d="M 74 140 Q 98 132 118 142" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

      {/* Warm beechwood handle */}
      <path
        d="M 158 84 L 240 28 C 248 22 258 34 248 42 L 168 96 Z"
        fill="#d69e66"
        {...ST}
      />
      <circle cx="238" cy="37" r="3.2" fill="#fbf7f0" {...ST_THIN} />

      {/* Flexible teal silicone scraper head (one straight edge, one curved bowl-contour edge) */}
      <path
        d="M 152 80 L 172 100 L 128 138 C 110 152 90 140 88 122 L 152 80 Z"
        fill="#14b8a6"
        {...ST}
      />
      {/* Subtle silicone center ridge & gloss highlight */}
      <line x1="154" y1="92" x2="118" y2="118" stroke="#0f766e" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      <path d="M 144 90 L 100 120" stroke="#99f6e4" strokeWidth="2.8" strokeLinecap="round" opacity="0.8" />
    </VocabSvgCanvas>
  ),

  'toaster': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={150} cy={166} rx={78} ry={8} />

      {/* Two golden-crusted toast slices popping upward */}
      <g className="vv-box vv-anim-bounce">
        {/* Back toast slice */}
        <path
          d="M 106 86 L 106 50 C 102 36 122 30 136 38 C 150 30 170 36 166 50 L 166 86 Z"
          fill="#d97706"
          {...ST}
        />
        <rect x="112" y="44" width="48" height="38" rx="6" fill="#fcd34d" />
        {/* Front toast slice */}
        <path
          d="M 126 92 L 126 56 C 122 42 142 36 156 44 C 170 36 190 42 186 56 L 186 92 Z"
          fill="#b45309"
          {...ST}
        />
        <rect x="132" y="50" width="48" height="38" rx="6" fill="#fde68a" />
      </g>

      {/* Retro pastel-sky & chrome 2-slice toaster body */}
      <rect x="82" y="152" width="16" height="8" rx="3" fill="#1e293b" {...ST_THIN} />
      <rect x="196" y="152" width="16" height="8" rx="3" fill="#1e293b" {...ST_THIN} />
      <path
        d="M 74 96 C 74 82 86 78 100 78 L 194 78 C 208 78 220 82 220 96 L 220 154 L 74 154 Z"
        fill="#bae6fd"
        {...ST}
      />
      {/* Chrome side accent band & crumb tray */}
      <path d="M 74 144 L 220 144 L 220 154 L 74 154 Z" fill="#cbd5e1" {...ST} />
      <line x1="90" y1="92" x2="90" y2="136" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />

      {/* Browning dial & side push carriage lever */}
      <circle cx="188" cy="122" r="11" fill="#ffffff" {...ST} />
      <line x1="188" y1="122" x2="194" y2="116" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="220" y="96" width="6" height="34" rx="2" fill="#64748b" {...ST_THIN} />
      <rect x="224" y="98" width="16" height="9" rx="4.5" fill="#1e293b" {...ST} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Eating and serving (12 terms)
     ======================================================================== */

  'bowl / bowl (container) (same sense)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={56} ry={9} />

      {/* Porcelain footed base ring */}
      <path d="M 116 138 L 112 150 A 40 7 0 0 0 192 150 L 188 138 Z" fill="#e2e8f0" {...ST} />

      {/* Deep hemispherical ceramic bowl exterior */}
      <path d="M 76 78 C 76 126 108 144 152 144 C 196 144 228 126 228 78 Z" fill="#2563eb" {...ST} />

      {/* Decorative cobalt & white geometric stripe around belly */}
      <path d="M 80 96 Q 152 112 224 96" fill="none" stroke="#ffffff" strokeWidth="4.5" />
      <path d="M 84 105 Q 152 121 220 105" fill="none" stroke="#93c5fd" strokeWidth="2.2" />
      <path d="M 94 114 C 102 128 118 136 134 138" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" opacity="0.6" />

      {/* Smooth warm cream concave bowl interior */}
      <ellipse cx="152" cy="78" rx="76" ry="20" fill="#f8fafc" {...ST} />
      <ellipse cx="152" cy="80" rx="66" ry="15" fill="#e2e8f0" />
    </VocabSvgCanvas>
  ),

  'chopsticks': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={156} cy={154} rx={82} ry={8} />

      {/* Smooth teal ceramic chopstick rest (hashioki) */}
      <rect x="172" y="96" width="22" height="44" rx="10" transform="rotate(24 183 118)" fill="#2dd4bf" {...ST} />

      {/* Maki sushi bite neatly held between tips */}
      <ellipse cx="78" cy="130" rx="18" ry="12" fill="#1e293b" {...ST} />
      <ellipse cx="78" cy="127" rx="15" ry="9" fill="#ffffff" {...ST_THIN} />
      <circle cx="75" cy="127" r="4.5" fill="#ef4444" />
      <circle cx="83" cy="127" r="3.5" fill="#22c55e" />

      {/* Upper tapered lacquered chopstick */}
      <polygon points="62,118 244,38 249,46 64,122" fill="#7c2d12" {...ST} />
      <line x1="224" y1="47" x2="228" y2="54" stroke="#fbbf24" strokeWidth="3" />
      <line x1="232" y1="44" x2="236" y2="51" stroke="#fbbf24" strokeWidth="2" />

      {/* Lower tapered lacquered chopstick */}
      <polygon points="68,136 256,66 260,75 70,140" fill="#9a3412" {...ST} />
      <line x1="236" y1="74" x2="239" y2="82" stroke="#fbbf24" strokeWidth="3" />
      <line x1="244" y1="71" x2="247" y2="79" stroke="#fbbf24" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'crockery': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      {/* Open wooden kitchen display shelf */}
      <rect x="34" y="146" width="236" height="12" rx="4" fill="#b47b4c" {...ST} />
      <path d="M 56 158 L 56 168 M 248 158 L 248 168" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />

      {/* Left: Stack of 3 glazed earthenware plates */}
      {[138, 130, 122].map((py, idx) => (
        <g key={py}>
          <ellipse cx="88" cy={py} rx="40" ry="8" fill={idx === 1 ? '#fed7aa' : '#fef3c7'} {...ST} />
        </g>
      ))}

      {/* Center: Two nested speckled stoneware pottery bowls */}
      <path d="M 134 118 C 134 140 148 146 166 146 C 184 146 198 140 198 118 Z" fill="#d97706" {...ST} />
      <ellipse cx="166" cy="118" rx="32" ry="7" fill="#fef3c7" {...ST} />
      <path d="M 138 98 C 138 116 150 122 166 122 C 182 122 194 116 194 98 Z" fill="#0d9488" {...ST} />
      <ellipse cx="166" cy="98" rx="28" ry="6.5" fill="#ccfbf1" {...ST} />

      {/* Right: Glazed ceramic pitcher / creamer jug */}
      <path d="M 244 88 C 262 88 262 124 244 126" fill="none" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
      <path d="M 244 88 C 262 88 262 124 244 126" fill="none" stroke="#fffbeb" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M 206 76 L 214 82 C 206 102 204 128 212 146 L 242 146 C 250 128 248 102 242 80 L 244 74 Z"
        fill="#fffbeb"
        {...ST}
      />
      <path d="M 208 112 Q 227 118 246 112" fill="none" stroke="#2563eb" strokeWidth="3.5" />
      <path d="M 209 120 Q 227 126 245 120" fill="none" stroke="#ea580c" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'cup': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={148} cy={156} rx={72} ry={9} />

      {/* Delicate tea steam wisp */}
      <path d="M 148 58 Q 140 44 150 32 Q 158 22 148 14" fill="none" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />

      {/* Matching fluted porcelain saucer */}
      <ellipse cx="148" cy="140" rx="68" ry="15" fill="#ffffff" {...ST} />
      <ellipse cx="148" cy="140" rx="58" ry="11" fill="none" stroke="#60a5fa" strokeWidth="1.6" />
      <ellipse cx="148" cy="141" rx="34" ry="7" fill="#e2e8f0" />

      {/* Graceful dainty ear handle */}
      <path
        d="M 192 84 C 218 78 222 114 186 118"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M 192 84 C 218 78 222 114 186 118"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Curved porcelain teacup body */}
      <path d="M 100 76 C 100 122 120 138 148 138 C 176 138 196 122 196 76 Z" fill="#ffffff" {...ST} />
      <path d="M 103 88 Q 148 98 193 88" fill="none" stroke="#fbbf24" strokeWidth="2.8" />
      <circle cx="132" cy="108" r="4" fill="#f43f5e" opacity="0.75" />
      <circle cx="148" cy="111" r="4" fill="#3b82f6" opacity="0.75" />
      <circle cx="164" cy="108" r="4" fill="#f43f5e" opacity="0.75" />

      {/* Warm amber tea inside */}
      <ellipse cx="148" cy="76" rx="48" ry="12" fill="#f8fafc" {...ST} />
      <ellipse cx="148" cy="78" rx="40" ry="8.5" fill="#d97706" />
    </VocabSvgCanvas>
  ),

  'cutlery': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={86} ry={8} />

      {/* 3-slot warm oak wooden drawer organizer tray */}
      <rect x="64" y="22" width="176" height="148" rx="14" fill="#d69e66" {...ST} />
      <rect x="74" y="32" width="48" height="128" rx="7" fill="#f5ead6" {...ST_THIN} />
      <rect x="128" y="32" width="48" height="128" rx="7" fill="#f5ead6" {...ST_THIN} />
      <rect x="182" y="32" width="48" height="128" rx="7" fill="#f5ead6" {...ST_THIN} />

      {/* Slot 1: Stainless fork */}
      <rect x="94" y="84" width="8" height="64" rx="4" fill="#cbd5e1" {...ST} />
      <path d="M 88 46 L 88 74 C 88 82 108 82 108 74 L 108 46" fill="#e2e8f0" {...ST} />
      <line x1="94" y1="46" x2="94" y2="68" {...ST_THIN} />
      <line x1="102" y1="46" x2="102" y2="68" {...ST_THIN} />

      {/* Slot 2: Stainless table knife */}
      <rect x="148" y="94" width="8" height="54" rx="4" fill="#cbd5e1" {...ST} />
      <path d="M 146 44 C 146 42 158 46 158 60 L 156 94 L 148 94 Z" fill="#f1f5f9" {...ST} />

      {/* Slot 3: Stainless spoon */}
      <rect x="202" y="86" width="8" height="62" rx="4" fill="#cbd5e1" {...ST} />
      <ellipse cx="206" cy="64" rx="13" ry="20" fill="#e2e8f0" {...ST} />
      <path d="M 201 54 A 7 12 0 0 0 201 74" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'dinnerware': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Woven slate-blue formal table placemat */}
      <rect x="38" y="30" width="228" height="134" rx="14" fill="#dbeafe" stroke="#60a5fa" strokeWidth="2.2" />
      <rect x="46" y="38" width="212" height="118" rx="9" fill="none" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Side bread & butter plate at upper left */}
      <ellipse cx="78" cy="66" rx="24" ry="18" fill="#ffffff" {...ST} />
      <ellipse cx="78" cy="66" rx="16" ry="11.5" fill="none" stroke="#0d9488" strokeWidth="1.6" />

      {/* Matching teacup & saucer at upper right */}
      <ellipse cx="224" cy="66" rx="26" ry="19" fill="#ffffff" {...ST} />
      <ellipse cx="224" cy="63" rx="15" ry="11" fill="#f0fdfa" {...ST} />
      <path d="M 239 61 C 246 61 246 69 238 69" fill="none" {...ST_THIN} />

      {/* Coordinated nested dinner plate + salad plate + soup bowl */}
      <ellipse cx="148" cy="110" rx="64" ry="42" fill="#ffffff" {...ST} />
      <ellipse cx="148" cy="110" rx="56" ry="36" fill="none" stroke="#0d9488" strokeWidth="2.2" />
      <ellipse cx="148" cy="108" rx="44" ry="28" fill="#f8fafc" {...ST} />
      <ellipse cx="148" cy="108" rx="37" ry="23" fill="none" stroke="#f59e0b" strokeWidth="1.6" />
      <path d="M 118 100 C 118 122 132 128 148 128 C 164 128 178 122 178 100 Z" fill="#0d9488" {...ST} />
      <ellipse cx="148" cy="100" rx="30" ry="14" fill="#ffffff" {...ST} />
    </VocabSvgCanvas>
  ),

  'fork / fork (cutlery) (same sense)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-fork`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={160} rx={84} ry={7} />

      {/* Polished 4-tine table fork at heroic diagonal */}
      <g transform="rotate(52 152 96)">
        {/* Contoured teardrop handle & slender neck */}
        <path
          d="M 146 92 L 142 158 C 142 168 162 168 162 158 L 158 92 C 158 84 168 78 168 66 L 168 24 L 163 24 L 163 58 L 156 58 L 156 24 L 151 24 L 151 58 L 144 58 L 144 24 L 139 24 L 139 66 C 139 78 146 84 146 92 Z"
          fill={`url(#${uid}-fork)`}
          {...ST}
        />
        <line x1="152" y1="100" x2="152" y2="154" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      </g>
      <StarFourPoint cx={188} cy={52} r={7.5} fill="#60a5fa" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'knife': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-dknife`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={160} rx={84} ry={7} />

      {/* Sleek round-tipped silver table/dinner knife centered cleanly to match fork & spoon */}
      <g transform="rotate(52 152 96)">
        {/* Rounded-tip dinner blade */}
        <path
          d="M 144 96 L 144 30 C 144 16 160 20 161 38 L 159 96 Z"
          fill={`url(#${uid}-dknife)`}
          {...ST}
        />
        {/* Micro-serration ticks along upper edge */}
        {[36, 43, 50, 57, 64].map((ky) => (
          <line key={ky} x1="158" y1={ky} x2="161" y2={ky + 2} stroke="#64748b" strokeWidth="1.4" />
        ))}
        {/* Bolster ring + monobloc silver handle */}
        <rect x="142" y="94" width="19" height="6" rx="3" fill="#94a3b8" {...ST_THIN} />
        <path
          d="M 145 100 L 141 160 C 141 170 162 170 162 160 L 158 100 Z"
          fill="#cbd5e1"
          {...ST}
        />
        <line x1="150" y1="108" x2="149" y2="156" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      </g>
      <StarFourPoint cx={188} cy={52} r={7.5} fill="#60a5fa" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'mug': () => (
    <VocabSvgCanvas bg="#fbf7f0">
      <GroundShadow cx={142} cy={164} rx={56} ry={8} />

      {/* Cozy coffee steam wisps */}
      <path d="M 128 46 Q 120 34 128 22 Q 134 14 126 8" fill="none" stroke="#cbd5e1" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 154 48 Q 146 36 154 24 Q 160 16 152 10" fill="none" stroke="#cbd5e1" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Sturdy thick D-shaped mug handle */}
      <path
        d="M 188 76 L 210 76 C 224 76 224 132 208 132 L 188 132"
        fill="none"
        stroke="#ea580c"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 188 70 L 210 70 C 230 70 230 138 208 138 L 188 138"
        fill="none"
        {...ST}
      />
      <path
        d="M 188 82 L 206 82 C 216 82 216 126 206 126 L 188 126"
        fill="none"
        {...ST}
      />

      {/* Tall heavy cylindrical stoneware mug (no saucer!) */}
      <path d="M 96 58 L 96 146 A 46 11 0 0 0 188 146 L 188 58 Z" fill="#f97316" {...ST} />

      {/* Geometric Nordic cream pattern band */}
      <path d="M 96 102 A 46 9 0 0 0 188 102 L 188 122 A 46 9 0 0 1 96 122 Z" fill="#fffbeb" {...ST_THIN} />
      {[106, 124, 142, 160, 178].map((mx) => (
        <circle key={mx} cx={mx} cy="115" r="3.2" fill="#0d9488" />
      ))}

      {/* Thick stoneware lip & rich dark roast coffee inside */}
      <ellipse cx="142" cy="58" rx="46" ry="11" fill="#fffbeb" {...ST} />
      <ellipse cx="142" cy="60" rx="38" ry="7.5" fill="#451a03" />
      <line x1="108" y1="74" x2="108" y2="96" stroke="#fed7aa" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  'plate': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={146} rx={92} ry={14} />

      {/* Classic round flat white porcelain dinner plate in 3/4 view */}
      <ellipse cx="152" cy="100" rx="94" ry="50" fill="#ffffff" {...ST} />

      {/* Cobalt-blue double rim pinstripe */}
      <ellipse cx="152" cy="99" rx="85" ry="44" fill="none" stroke="#2563eb" strokeWidth="2.4" />
      <ellipse cx="152" cy="99" rx="80" ry="41" fill="none" stroke="#93c5fd" strokeWidth="1.4" />

      {/* Recessed center well with soft depth shading & rim glint */}
      <ellipse cx="152" cy="101" rx="58" ry="29" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M 104 94 A 50 24 0 0 1 196 90" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'silverware': (uid) => (
    <VocabSvgCanvas bg="#f6f4fc">
      <defs>
        <linearGradient id={`${uid}-sterling`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={164} rx={98} ry={8} />

      {/* Royal purple velvet presentation cloth */}
      <path
        d="M 46 54 Q 152 44 258 54 L 266 150 Q 152 160 38 150 Z"
        fill="#4c1d95"
        {...ST}
      />
      <path d="M 56 62 Q 152 54 248 62 L 254 142 Q 152 150 50 142 Z" fill="none" stroke="#a78bfa" strokeWidth="1.4" opacity="0.6" />
      {/* Velvet ribbon band across handles */}
      <rect x="52" y="110" width="200" height="12" rx="4" fill="#6d28d9" opacity="0.7" />

      {/* Ornate sterling silver fork */}
      <path d="M 88 92 L 85 138 C 83 144 97 144 95 138 L 92 92 Z" fill={`url(#${uid}-sterling)`} {...ST_THIN} />
      <circle cx="90" cy="140" r="5" fill={`url(#${uid}-sterling)`} {...ST_THIN} />
      <path d="M 82 58 L 82 82 C 82 88 98 88 98 82 L 98 58" fill={`url(#${uid}-sterling)`} {...ST_THIN} />
      <line x1="87" y1="58" x2="87" y2="78" {...ST_THIN} />
      <line x1="93" y1="58" x2="93" y2="78" {...ST_THIN} />

      {/* Ornate sterling silver knife */}
      <path d="M 134 96 L 131 138 C 129 144 143 144 141 138 L 138 96 Z" fill={`url(#${uid}-sterling)`} {...ST_THIN} />
      <circle cx="136" cy="140" r="5" fill={`url(#${uid}-sterling)`} {...ST_THIN} />
      <path d="M 132 54 C 132 50 142 54 142 66 L 140 96 L 132 96 Z" fill={`url(#${uid}-sterling)`} {...ST_THIN} />

      {/* Ornate sterling silver soup spoon */}
      <path d="M 180 92 L 177 138 C 175 144 189 144 187 138 L 184 92 Z" fill={`url(#${uid}-sterling)`} {...ST_THIN} />
      <circle cx="182" cy="140" r="5" fill={`url(#${uid}-sterling)`} {...ST_THIN} />
      <ellipse cx="182" cy="72" rx="12" ry="18" fill={`url(#${uid}-sterling)`} {...ST_THIN} />

      {/* Petite sterling silver teaspoon */}
      <path d="M 222 98 L 220 134 C 219 139 229 139 228 134 L 226 98 Z" fill={`url(#${uid}-sterling)`} {...ST_THIN} />
      <ellipse cx="224" cy="82" rx="8.5" ry="13" fill={`url(#${uid}-sterling)`} {...ST_THIN} />

      {/* Twinkling sterling silver sparkles */}
      <StarFourPoint cx={68} cy={72} r={7} fill="#fde68a" className="vv-anim-twinkle" />
      <StarFourPoint cx={160} cy={58} r={6.5} fill="#ffffff" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={240} cy={70} r={7.5} fill="#fde68a" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'spoon': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-spoon`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={160} rx={84} ry={7} />

      {/* Polished oval spoon at heroic diagonal */}
      <g transform="rotate(52 152 96)">
        <path
          d="M 148 82 L 143 158 C 143 168 161 168 161 158 L 156 82 Z"
          fill={`url(#${uid}-spoon)`}
          {...ST}
        />
        <ellipse cx="152" cy="52" rx="22" ry="31" fill={`url(#${uid}-spoon)`} {...ST} />
        {/* Concave bowl inner sheen */}
        <path d="M 140 38 A 14 22 0 0 0 142 68" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 161 40 A 14 22 0 0 1 160 68" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Bathroom and personal care (17 terms)
     ======================================================================== */

  'bathroom equipment': () => (
    <VocabSvgCanvas bg="#eef8fb">
      {/* Subtle bathroom tile grid */}
      <line x1="24" y1="108" x2="280" y2="108" stroke="#d5ecf2" strokeWidth="1.5" />

      {/* Left: Round framed bathroom mirror + ceramic sink basin + chrome faucet */}
      <circle cx="96" cy="54" r="28" fill="#bae6fd" stroke="#64748b" strokeWidth="4" />
      <circle cx="96" cy="54" r="28" fill="none" {...ST} />
      <line x1="82" y1="42" x2="96" y2="28" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <line x1="88" y1="54" x2="108" y2="34" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

      {/* Chrome gooseneck tap + falling water drop */}
      <path d="M 96 116 L 96 96 C 96 86 112 86 112 96" fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
      <path d="M 112 100 C 112 100 109 105 112 108 C 115 105 112 100 112 100 Z" fill="#38bdf8" className="vv-anim-drip" />

      {/* Pedestal sink basin */}
      <rect x="84" y="142" width="24" height="30" fill="#f8fafc" {...ST} />
      <path d="M 48 116 L 144 116 C 142 138 124 144 96 144 C 68 144 50 138 48 116 Z" fill="#ffffff" {...ST} />

      {/* Top right: Chrome wall shower head */}
      <path d="M 274 28 L 244 28 L 234 38" fill="none" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="222,36 244,48 238,54 216,42" fill="#cbd5e1" {...ST_THIN} />
      <line x1="222" y1="50" x2="216" y2="62" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="3 3" className="vv-anim-rain" />
      <line x1="230" y1="54" x2="224" y2="66" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="3 3" className="vv-anim-rain-2" />

      {/* Lower right: Wall-mounted chrome towel bar + striped cotton towel */}
      <line x1="172" y1="88" x2="266" y2="88" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="172" cy="88" r="4.5" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="266" cy="88" r="4.5" fill="#cbd5e1" {...ST_THIN} />
      <rect x="186" y="84" width="66" height="68" rx="4" fill="#38bdf8" {...ST} />
      <rect x="186" y="132" width="66" height="8" fill="#ffffff" />
      <rect x="186" y="144" width="66" height="8" fill="#bae6fd" />
    </VocabSvgCanvas>
  ),

  'conditioner': () => (
    <VocabSvgCanvas bg="#f6f4fc">
      <GroundShadow cx={104} cy={164} rx={36} ry={7} />

      {/* Left: Inverted lavender squeeze bottle standing on flat flip-top cap */}
      <rect x="84" y="144" width="40" height="14" rx="4" fill="#7c3aed" {...ST} />
      <path
        d="M 74 44 L 134 44 C 136 82 128 122 124 144 L 84 144 C 80 122 72 82 74 44 Z"
        fill="#ddd6fe"
        {...ST}
      />
      <line x1="74" y1="52" x2="134" y2="52" stroke="#a78bfa" strokeWidth="2" />
      {/* Silky S-wave icon on bottle (zero text!) */}
      <path d="M 96 76 C 112 84 94 98 110 108" fill="none" stroke="#7c3aed" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 102 76 C 118 84 100 98 116 108" fill="none" stroke="#a78bfa" strokeWidth="2.4" strokeLinecap="round" />

      {/* Right: Flowing silky hair locks + wide-tooth comb gliding smoothly down */}
      <path
        d="M 178 34 C 162 64 196 96 178 130 C 172 142 180 152 188 156 C 206 144 218 118 206 90 C 196 66 214 48 204 34 Z"
        fill="#92400e"
        {...ST}
      />
      <path d="M 188 42 C 176 68 204 96 188 128" fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />

      <g className="vv-box vv-anim-slide-down">
        <rect x="196" y="72" width="52" height="12" rx="5" fill="#14b8a6" {...ST_THIN} />
        {[202, 210, 218, 226, 234].map((tx) => (
          <line key={tx} x1={tx} y1="84" x2={tx} y2="96" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        ))}
      </g>
      <StarFourPoint cx={234} cy={50} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'dental floss': () => (
    <VocabSvgCanvas bg="#eef8fb">
      <GroundShadow cx={106} cy={162} rx={42} ry={7} />

      {/* Compact mint-teal dental floss dispenser case */}
      {/* Open hinged flip lid */}
      <path d="M 74 70 L 66 40 C 64 32 118 26 124 38 L 130 70 Z" fill="#99f6e4" {...ST} />
      {/* Dispenser body */}
      <rect x="72" y="68" width="68" height="86" rx="18" fill="#14b8a6" {...ST} />
      {/* Clear circular spool window */}
      <circle cx="106" cy="112" r="22" fill="#f0fdfa" {...ST} />
      <circle cx="106" cy="112" r="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="106" cy="112" r="6" fill="#0d9488" />
      {/* Metal cutter tab */}
      <rect x="118" y="62" width="10" height="8" rx="2" fill="#cbd5e1" {...ST_THIN} />

      {/* Clean white molar tooth silhouette on right */}
      <path
        d="M 184 94 C 184 76 204 76 212 84 C 220 76 240 76 240 94 C 240 112 234 138 226 138 C 220 138 218 120 212 120 C 206 120 204 138 198 138 C 190 138 184 112 184 94 Z"
        fill="#ffffff"
        {...ST}
      />

      {/* Taut white floss strand pulled from cutter to tooth */}
      <path
        d="M 123 62 C 148 38 176 52 212 84 C 224 94 246 92 256 82"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M 123 62 C 148 38 176 52 212 84 C 224 94 246 92 256 82"
        fill="none"
        stroke="#0284c7"
        strokeWidth="1.6"
        strokeDasharray="6 3"
        strokeLinecap="round"
      />
      <StarFourPoint cx={242} cy={66} r={7.5} fill="#38bdf8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'deodorant': () => (
    <VocabSvgCanvas bg="#eef8fb">
      <GroundShadow cx={124} cy={164} rx={38} ry={7} />
      <GroundShadow cx={206} cy={164} rx={28} ry={6} />

      {/* Smooth translucent aqua roll-on ball at top */}
      <circle cx="124" cy="68" r="21" fill="#67e8f9" {...ST} />
      <path d="M 112 60 A 14 14 0 0 1 132 54" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

      {/* Upright contoured roll-on deodorant bottle */}
      <path
        d="M 96 72 L 152 72 C 156 98 150 132 152 158 L 96 158 C 98 132 92 98 96 72 Z"
        fill="#0284c7"
        {...ST}
      />
      {/* Twist base dial & emblem */}
      <rect x="95" y="146" width="58" height="12" rx="4" fill="#e0f2fe" {...ST} />
      <circle cx="124" cy="110" r="14" fill="#bae6fd" {...ST_THIN} />
      <path d="M 118 112 Q 124 100 130 112 Q 124 118 118 112 Z" fill="#10b981" />

      {/* Translucent protective dome cap resting beside it */}
      <path d="M 182 158 L 184 124 A 22 20 0 0 1 228 124 L 230 158 Z" fill="#bae6fd" fillOpacity="0.65" {...ST} />

      {/* Fresh cooling breeze waves + mint sparkle */}
      <path d="M 160 54 Q 178 44 196 54 T 228 52" fill="none" stroke="#06b6d4" strokeWidth="2.8" strokeLinecap="round" className="vv-box vv-anim-wave" />
      <path d="M 166 70 Q 184 62 202 70 T 232 68" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" className="vv-box vv-anim-wave-delay" />
      <StarFourPoint cx={186} cy={34} r={7} fill="#2dd4bf" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'face wash': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={96} cy={164} rx={32} ry={6} />

      {/* Left: Pastel foaming cleanser squeeze tube */}
      <rect x="78" y="144" width="36" height="14" rx="4" fill="#ffffff" {...ST} />
      <polygon points="68,46 124,46 114,144 78,144" fill="#7dd3fc" {...ST} />
      <line x1="68" y1="53" x2="124" y2="53" stroke="#0284c7" strokeWidth="2" />
      <circle cx="96" cy="94" r="13" fill="#ffffff" opacity="0.85" />
      <circle cx="92" cy="92" r="4" fill="#38bdf8" />
      <circle cx="101" cy="97" r="3" fill="#38bdf8" />

      {/* Right: Serene stylized face silhouette with airy cleansing foam clouds on cheeks */}
      <ellipse cx="198" cy="96" rx="36" ry="44" fill="#fbd3b4" {...ST} />
      {/* Closed peaceful eyelashes & gentle smile */}
      <path d="M 178 88 Q 185 93 192 88" fill="none" {...ST_THIN} />
      <path d="M 204 88 Q 211 93 218 88" fill="none" {...ST_THIN} />
      <path d="M 192 116 Q 198 121 204 116" fill="none" {...ST_THIN} />

      {/* Fluffy white cleansing foam clouds on forehead & cheeks */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 166 64 A 12 12 0 0 1 188 52 A 14 14 0 0 1 214 52 A 12 12 0 0 1 230 66 Q 198 74 166 64 Z"
          fill="#ffffff"
          {...ST_THIN}
        />
        <circle cx="170" cy="108" r="12" fill="#ffffff" {...ST_THIN} />
        <circle cx="180" cy="112" r="9" fill="#ffffff" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="226" cy="108" r="12" fill="#ffffff" {...ST_THIN} />
        <circle cx="216" cy="112" r="9" fill="#ffffff" />
        <path d="M 150 82 C 150 82 146 89 150 92 C 154 89 150 82 150 82 Z" fill="#38bdf8" />
      </g>
    </VocabSvgCanvas>
  ),

  'moisturizer': () => (
    <VocabSvgCanvas bg="#fdf4f7">
      <GroundShadow cx={126} cy={162} rx={58} ry={8} />

      {/* Dewy hydration glow ring & moisture droplet at upper right */}
      <circle cx="216" cy="58" r="20" fill="none" stroke="#f472b6" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <path d="M 216 42 C 216 42 204 58 216 68 C 228 58 216 42 216 42 Z" fill="#38bdf8" {...ST_THIN} />

      {/* Wide luxury frosted-rose cream jar */}
      <rect x="70" y="96" width="112" height="60" rx="16" fill="#fbcfe8" {...ST} />
      <rect x="80" y="106" width="92" height="40" rx="10" fill="#fdf2f8" stroke="#f472b6" strokeWidth="1.5" />

      {/* Whipped white cream peak swirling above open jar rim */}
      <path
        d="M 80 96 C 84 78 108 78 118 82 C 126 66 146 66 144 82 C 160 80 170 86 172 96 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 104 88 Q 126 80 148 88" fill="none" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />

      {/* Unscrewed gold-trimmed jar lid resting beside it */}
      <g transform="rotate(28 218 134)">
        <rect x="184" y="124" width="68" height="20" rx="7" fill="#fbbf24" {...ST} />
        <line x1="188" y1="131" x2="248" y2="131" stroke="#fef3c7" strokeWidth="2.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'mouthwash': (uid) => (
    <VocabSvgCanvas bg="#eef8fb">
      <defs>
        <clipPath id={`${uid}-cup`}>
          <polygon points="180,108 228,108 222,156 186,156" />
        </clipPath>
      </defs>
      <GroundShadow cx={116} cy={164} rx={44} ry={7} />
      <GroundShadow cx={204} cy={164} rx={28} ry={6} />

      {/* Clear faceted mouthwash bottle */}
      <rect x="102" y="24" width="28" height="18" rx="4" fill="#ffffff" {...ST} />
      <line x1="108" y1="26" x2="108" y2="40" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="116" y1="26" x2="116" y2="40" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="124" y1="26" x2="124" y2="40" stroke="#94a3b8" strokeWidth="1.5" />

      <path
        d="M 102 42 L 130 42 L 150 64 L 150 156 C 150 160 82 160 82 156 L 82 64 Z"
        fill="#e0f2fe"
        {...ST}
      />
      {/* Bright cool-mint aqua liquid inside bottle */}
      <path d="M 85 74 L 147 74 L 147 154 L 85 154 Z" fill="#2dd4bf" />
      {/* Front label with fresh green mint leaf icon */}
      <rect x="94" y="90" width="44" height="44" rx="6" fill="#ffffff" {...ST_THIN} />
      <path d="M 108 120 C 106 104 120 98 126 102 C 128 114 118 122 108 120 Z" fill="#16a34a" {...ST_THIN} />
      <line x1="108" y1="120" x2="122" y2="106" stroke="#bbf7d0" strokeWidth="1.5" />

      {/* Small dosing cup on right with sloshing aqua mouthwash */}
      <polygon points="180,108 228,108 222,156 186,156" fill="#f8fafc" {...ST} />
      <g clipPath={`url(#${uid}-cup)`}>
        <g className="vv-box vv-anim-wave">
          <path d="M 168 126 Q 186 120 204 126 T 240 126 L 240 160 L 168 160 Z" fill="#2dd4bf" />
        </g>
      </g>
      <polygon points="180,108 228,108 222,156 186,156" fill="none" {...ST} />

      {/* Fresh breath sparkles */}
      <StarFourPoint cx={188} cy={78} r={7.5} fill="#14b8a6" className="vv-anim-twinkle" />
      <StarFourPoint cx={216} cy={64} r={6} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'razor': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Clean diagonal swipe path cleared through soft white foam */}
      <path
        d="M 52 138 C 46 116 68 102 88 110 L 182 146 C 168 162 72 162 52 138 Z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="2"
      />

      {/* Ergonomic T-shaped 3-blade cartridge razor */}
      <g transform="rotate(-28 152 92)">
        {/* Contoured chrome & cobalt-blue rubber grip handle */}
        <path
          d="M 145 70 L 141 162 C 141 172 163 172 163 162 L 159 70 Z"
          fill="#2563eb"
          {...ST}
        />
        <rect x="147" y="88" width="10" height="58" rx="5" fill="#93c5fd" />
        {/* Y-shaped neck yoke */}
        <path d="M 148 72 L 134 54 M 156 72 L 170 54" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
        {/* Wide 3-blade cartridge head */}
        <rect x="110" y="32" width="84" height="24" rx="6" fill="#f97316" {...ST} />
        <rect x="116" y="35" width="72" height="4" rx="2" fill="#38bdf8" />
        <line x1="116" y1="43" x2="188" y2="43" stroke="#f8fafc" strokeWidth="2.4" />
        <line x1="116" y1="48" x2="188" y2="48" stroke="#f8fafc" strokeWidth="2.4" />
        <line x1="116" y1="53" x2="188" y2="53" stroke="#f8fafc" strokeWidth="2.4" />
      </g>
      <StarFourPoint cx={182} cy={46} r={7} fill="#38bdf8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'shampoo': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={102} cy={164} rx={36} ry={7} />

      {/* Left: Upright sky-blue pump shampoo bottle */}
      <path d="M 102 56 L 102 36 L 124 36 L 128 42" fill="none" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 102 56 L 102 36 L 124 36 L 128 42" fill="none" stroke="#ffffff" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="92" y="52" width="20" height="10" rx="3" fill="#e2e8f0" {...ST} />
      <path
        d="M 74 78 C 74 64 86 62 102 62 C 118 62 130 64 130 78 L 130 152 C 130 158 74 158 74 152 Z"
        fill="#38bdf8"
        {...ST}
      />
      {/* Bubble motif on front label */}
      <rect x="84" y="88" width="36" height="44" rx="8" fill="#ffffff" {...ST_THIN} />
      <circle cx="99" cy="108" r="7" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
      <circle cx="109" cy="116" r="4.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />

      {/* Right: Stylized head crown topped with rich frothy shampoo lather bubbles */}
      <path d="M 164 156 C 164 122 180 106 204 106 C 228 106 244 122 244 156 Z" fill="#fbd3b4" {...ST} />
      <path d="M 166 132 C 166 106 184 96 204 96 C 224 96 242 106 242 132" fill="#78350f" {...ST} />

      <g className="vv-box vv-anim-float">
        <circle cx="182" cy="96" r="14" fill="#ffffff" {...ST} />
        <circle cx="204" cy="86" r="18" fill="#ffffff" {...ST} />
        <circle cx="226" cy="96" r="14" fill="#ffffff" {...ST} />
        <circle cx="194" cy="102" r="12" fill="#ffffff" />
        <circle cx="214" cy="102" r="12" fill="#ffffff" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="176" cy="64" r="6.5" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.6" />
        <circle cx="234" cy="66" r="8" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.6" />
        <circle cx="212" cy="54" r="5" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'shaving foam': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={106} cy={164} rx={36} ry={7} />
      <GroundShadow cx={202} cy={160} rx={48} ry={8} />

      {/* Tall pressurized metal aerosol shaving canister */}
      <path d="M 96 44 L 96 30 L 116 30 L 122 36 L 116 44 Z" fill="#ffffff" {...ST} />
      <path d="M 78 60 C 78 46 92 44 106 44 C 120 44 134 46 134 60 Z" fill="#cbd5e1" {...ST} />
      <rect x="78" y="58" width="56" height="100" rx="6" fill="#1d4ed8" {...ST} />
      {/* Classic diagonal barber stripes */}
      <polygon points="78,86 134,68 134,84 78,102" fill="#ef4444" />
      <polygon points="78,108 134,90 134,102 78,120" fill="#ffffff" />
      <rect x="78" y="58" width="56" height="100" rx="6" fill="none" {...ST} />

      {/* Spraying nozzle stream */}
      <line x1="128" y1="36" x2="152" y2="44" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="3 3" strokeLinecap="round" />

      {/* Fluffy whipped white shaving foam cloud swirl */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 156 146 C 144 146 144 124 158 120 C 154 104 172 94 186 100 C 192 82 218 82 222 100 C 238 96 252 110 244 124 C 256 130 252 146 238 146 Z"
          fill="#ffffff"
          {...ST}
        />
        <path d="M 174 128 Q 198 116 224 128" fill="none" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 188 112 Q 204 104 218 112" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'shower gel': () => (
    <VocabSvgCanvas bg="#eef8fb">
      <GroundShadow cx={98} cy={164} rx={34} ry={7} />
      <GroundShadow cx={204} cy={162} rx={38} ry={7} />

      {/* Overhead falling shower water droplets */}
      <line x1="184" y1="30" x2="178" y2="46" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="208" y1="26" x2="202" y2="42" stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="230" y1="32" x2="224" y2="48" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-rain-3" />

      {/* Contoured ergonomic body-wash bottle */}
      <rect x="84" y="42" width="28" height="14" rx="4" fill="#0f766e" {...ST} />
      <path
        d="M 74 56 L 122 56 C 130 74 120 96 124 118 C 128 136 126 156 120 158 L 76 158 C 70 156 68 136 72 118 C 76 96 66 74 74 56 Z"
        fill="#f59e0b"
        {...ST}
      />
      <ellipse cx="98" cy="108" rx="14" ry="20" fill="#fef3c7" {...ST_THIN} />
      <path d="M 98 96 C 98 96 90 108 98 116 C 106 108 98 96 98 96 Z" fill="#14b8a6" />

      {/* Ruffled coral-pink mesh shower loofah pouf + cord loop */}
      <path d="M 224 94 C 244 76 254 96 234 108" fill="none" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      <path d="M 224 94 C 244 76 254 96 234 108" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <g className="vv-box vv-anim-float">
        {[0, 45, 90, 135].map((deg) => (
          <ellipse
            key={deg}
            cx="202"
            cy="120"
            rx="34"
            ry="18"
            transform={`rotate(${deg} 202 120)`}
            fill="#fb7185"
            stroke="#be123c"
            strokeWidth="1.8"
          />
        ))}
        <circle cx="202" cy="120" r="12" fill="#fda4af" stroke="#be123c" strokeWidth="1.6" />
        <circle cx="174" cy="96" r="6" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.5" />
        <circle cx="230" cy="142" r="5" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.5" />
      </g>
    </VocabSvgCanvas>
  ),

  'soap': () => (
    <VocabSvgCanvas bg="#fdf4f7">
      <GroundShadow cx={152} cy={156} rx={78} ry={10} />

      {/* Slotted white ceramic soap dish */}
      <ellipse cx="152" cy="134" rx="76" ry="22" fill="#ffffff" {...ST} />
      <ellipse cx="152" cy="132" rx="60" ry="15" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Smooth rounded pastel-rose bar of soap */}
      <g transform="rotate(-7 152 114)">
        <path
          d="M 98 112 C 98 130 206 130 206 112 L 206 104 C 206 88 98 88 98 104 Z"
          fill="#f472b6"
          {...ST}
        />
        <ellipse cx="152" cy="104" rx="54" ry="19" fill="#fbcfe8" {...ST} />
        <ellipse cx="152" cy="104" rx="36" ry="11" fill="none" stroke="#ec4899" strokeWidth="1.8" />
        <path d="M 116 98 A 38 12 0 0 1 176 94" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Iridescent floating soap bubbles */}
      <g className="vv-box vv-anim-float">
        <circle cx="106" cy="64" r="13" fill="#e0f2fe" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="2" />
        <path d="M 99 59 A 7 7 0 0 1 106 55" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="188" cy="54" r="16" fill="#fce7f3" fillOpacity="0.7" stroke="#ec4899" strokeWidth="2" />
        <path d="M 180 47 A 9 9 0 0 1 189 43" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="148" cy="42" r="9" fill="#e0f2fe" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="1.8" />
        <circle cx="212" cy="78" r="7" fill="#e0f2fe" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'sponge': () => (
    <VocabSvgCanvas bg="#eef8fb">
      <GroundShadow cx={152} cy={156} rx={72} ry={9} />

      {/* Water droplets dripping from squeezed porous sponge */}
      <path d="M 126 134 C 126 134 122 141 126 144 C 130 141 126 134 126 134 Z" fill="#38bdf8" className="vv-anim-drip" />
      <path d="M 176 132 C 176 132 172 139 176 142 C 180 139 176 132 176 132 Z" fill="#0ea5e9" className="vv-anim-drip" />

      {/* Thick 3D golden-yellow porous bath sponge */}
      {/* Lower 3D cushion side */}
      <path
        d="M 78 92 L 78 118 C 78 134 114 138 148 134 C 182 138 226 132 226 114 L 226 88 Z"
        fill="#eab308"
        {...ST}
      />
      {/* Contoured peanut-cushion top face */}
      <path
        d="M 78 92 C 74 72 108 62 144 68 C 162 72 176 62 204 66 C 228 70 230 92 222 100 C 210 112 176 112 152 108 C 126 114 82 112 78 92 Z"
        fill="#fde047"
        {...ST}
      />

      {/* Signature organic sponge pores */}
      {[
        [102, 86, 6, 3.5],
        [124, 94, 5, 3],
        [136, 80, 4.5, 2.8],
        [162, 88, 6.5, 3.5],
        [188, 80, 5.5, 3.2],
        [204, 92, 5, 3],
        [106, 118, 4.5, 4],
        [152, 122, 5, 4],
        [196, 118, 4.5, 4],
      ].map(([px, py, rx, ry], idx) => (
        <ellipse key={idx} cx={px} cy={py} rx={rx} ry={ry} fill="#ca8a04" />
      ))}

      {/* Soft white suds perched on corner */}
      <g className="vv-box vv-anim-float">
        <circle cx="94" cy="70" r="9" fill="#ffffff" {...ST_THIN} />
        <circle cx="106" cy="68" r="7" fill="#ffffff" {...ST_THIN} />
        <circle cx="86" cy="76" r="6" fill="#ffffff" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'toilet paper': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={166} rx={62} ry={7} />

      {/* Chrome wall holder bar */}
      <path d="M 76 58 L 76 80 L 94 80" fill="none" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="76" cy="58" r="7" fill="#cbd5e1" {...ST} />
      <path d="M 218 58 L 218 80 L 198 80" fill="none" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="218" cy="58" r="7" fill="#cbd5e1" {...ST} />

      {/* Loose hanging perforated paper sheet on right */}
      <path
        d="M 198 76 L 198 156 L 122 156 L 122 114"
        fill="#ffffff"
        {...ST}
      />
      <line x1="126" y1="130" x2="194" y2="130" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 4" />

      {/* Plump cylindrical white toilet paper roll */}
      <path
        d="M 98 46 L 180 46 A 18 36 0 0 1 180 118 L 98 118 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* Side roll spiral + hollow brown cardboard inner tube core */}
      <ellipse cx="98" cy="82" rx="18" ry="36" fill="#f8fafc" {...ST} />
      <ellipse cx="98" cy="82" rx="13" ry="26" fill="none" stroke="#cbd5e1" strokeWidth="1.4" />
      <ellipse cx="98" cy="82" rx="7.5" ry="15" fill="#b47b4c" {...ST} />
    </VocabSvgCanvas>
  ),

  'toiletries': () => (
    <VocabSvgCanvas bg="#eef8fb">
      <GroundShadow cx={152} cy={164} rx={88} ry={8} />

      {/* Assorted personal-care items neatly peeking out of open travel washbag */}
      {/* 1. Angled coral toothbrush */}
      <g transform="rotate(-14 96 68)">
        <rect x="92" y="42" width="7" height="58" rx="3.5" fill="#f43f5e" {...ST_THIN} />
        <rect x="99" y="42" width="9" height="18" rx="2" fill="#ffffff" {...ST_THIN} />
      </g>
      {/* 2. Mini mint toothpaste tube */}
      <g transform="rotate(-4 128 74)">
        <polygon points="116,52 140,52 136,98 120,98" fill="#ffffff" {...ST_THIN} />
        <rect x="118" y="64" width="20" height="10" fill="#14b8a6" />
      </g>
      {/* 3. Lavender travel lotion pump bottle */}
      <rect x="158" y="42" width="12" height="10" rx="2" fill="#f8fafc" {...ST_THIN} />
      <path d="M 164 42 L 164 34 L 176 34" fill="none" {...ST_THIN} />
      <rect x="148" y="52" width="32" height="48" rx="8" fill="#c4b5fd" {...ST} />
      {/* 4. Golden wide-tooth pocket comb */}
      <g transform="rotate(14 204 72)">
        <rect x="194" y="44" width="12" height="54" rx="4" fill="#fbbf24" {...ST_THIN} />
        {[48, 55, 62, 69, 76, 83].map((cy) => (
          <line key={cy} x1="206" y1={cy} x2="216" y2={cy} stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        ))}
      </g>

      {/* Unzipped navy & teal canvas travel toiletry bag */}
      <path d="M 236 108 L 256 108 C 262 108 262 124 256 124 L 236 124" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M 66 92 Q 152 82 238 92 L 232 154 C 230 160 74 160 72 154 Z"
        fill="#0284c7"
        {...ST}
      />
      {/* Open zipper teeth trim & brass pull */}
      <path d="M 66 92 Q 152 102 238 92" fill="none" stroke="#fde047" strokeWidth="4" strokeDasharray="4 3" />
      <path d="M 66 92 Q 152 102 238 92" fill="none" {...ST} />
      <rect x="146" y="114" width="32" height="18" rx="4" fill="#bae6fd" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'toothbrush': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={158} rx={94} ry={7} />

      {/* Solo close-up of ergonomic toothbrush & dense multi-height bristles */}
      <g transform="rotate(-16 152 102)">
        {/* Multi-level blue & white nylon bristle rows */}
        <path
          d="M 48 92 L 54 72 L 60 92 L 66 70 L 72 92 L 78 72 L 84 92 L 90 70 L 96 92 L 102 72 L 108 92 Z"
          fill="#38bdf8"
          {...ST_THIN}
        />
        <rect x="52" y="76" width="52" height="16" rx="2" fill="#ffffff" opacity="0.6" />
        <path
          d="M 48 92 L 54 72 L 60 92 L 66 70 L 72 92 L 78 72 L 84 92 L 90 70 L 96 92 L 102 72 L 108 92"
          fill="none"
          {...ST_THIN}
        />

        {/* Contoured white & cobalt-blue non-slip handle */}
        <path
          d="M 44 92 L 112 92 L 136 98 L 254 94 C 266 94 266 110 254 110 L 134 108 L 110 102 L 44 102 C 38 102 38 92 44 92 Z"
          fill="#ffffff"
          {...ST}
        />
        <path
          d="M 144 98 L 250 96 C 258 96 258 108 250 108 L 144 106 Z"
          fill="#2563eb"
        />
        <ellipse cx="132" cy="103" rx="7" ry="3" fill="#38bdf8" />
      </g>

      <StarFourPoint cx={82} cy={68} r={8} fill="#38bdf8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'toothpaste': () => (
    <VocabSvgCanvas bg="#eef8fb">
      <GroundShadow cx={148} cy={156} rx={92} ry={8} />

      {/* Crimped-end squeeze tube angled slightly */}
      <g transform="rotate(8 124 96)">
        {/* Crimped tail seam */}
        <rect x="42" y="64" width="10" height="56" rx="2" fill="#cbd5e1" {...ST} />
        {[72, 82, 92, 102, 112].map((ty) => (
          <line key={ty} x1="44" y1={ty} x2="50" y2={ty} stroke="#64748b" strokeWidth="1.6" />
        ))}
        {/* Tapered white tube body with aqua-mint wave graphics */}
        <polygon points="52,66 178,78 178,106 52,118" fill="#ffffff" {...ST} />
        <path d="M 66 86 Q 116 74 166 88 L 166 100 Q 116 88 66 100 Z" fill="#14b8a6" />
        <path d="M 66 98 Q 116 86 166 98 L 166 104 L 66 108 Z" fill="#38bdf8" />
        <polygon points="52,66 178,78 178,106 52,118" fill="none" {...ST} />

        {/* Threaded nozzle neck */}
        <polygon points="178,80 192,85 192,99 178,104" fill="#e2e8f0" {...ST} />
        <rect x="192" y="86" width="10" height="12" rx="2" fill="#f8fafc" {...ST_THIN} />
      </g>

      {/* Glossy S-curved striped mint toothpaste dollop emerging */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 200 104 C 216 104 220 86 238 88 C 254 90 258 108 242 114 C 228 118 214 114 200 112 Z"
          fill="#ffffff"
          {...ST}
        />
        <path d="M 204 108 C 218 108 224 94 242 98" fill="none" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />
        <path d="M 208 111 C 222 111 228 101 244 104" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Unscrewed ribbed white cap resting below */}
      <rect x="208" y="130" width="26" height="18" rx="4" fill="#ffffff" {...ST} />
      <line x1="215" y1="132" x2="215" y2="146" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="221" y1="132" x2="221" y2="146" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="227" y1="132" x2="227" y2="146" stroke="#94a3b8" strokeWidth="1.5" />

      <StarFourPoint cx={254} cy={76} r={7.5} fill="#2dd4bf" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
