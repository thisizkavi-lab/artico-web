import React from 'react'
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
   Lesson 09: Around the house (55 terms)
   Standard viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ------------------------------------------------------------------------
     Group 0: Homes and buildings
     ------------------------------------------------------------------------ */
  house: (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#f4f8fd" />
        </linearGradient>
      </defs>
      <rect width="304" height="152" fill={`url(#${uid}-sky)`} />
      <SunWithRays cx={256} cy={38} r={14} rayLen={6} />
      {/* Lawn & curved stone path */}
      <rect x="0" y="146" width="304" height="46" fill="#86efac" />
      <line x1="0" y1="146" x2="304" y2="146" stroke="#16a34a" strokeWidth="2.2" />
      <path d="M 138 148 L 166 148 L 182 192 L 122 192 Z" fill="#e2e8f0" {...ST_THIN} />
      <GroundShadow cx={152} cy={150} rx={86} ry={7} opacity={0.12} />

      {/* Chimney + smoke */}
      <path d="M 196 34 Q 202 24 196 16" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 204 30 Q 210 20 204 12" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />
      <rect x="190" y="38" width="18" height="32" rx="2" fill="#dc2626" {...ST} />
      <rect x="187" y="35" width="24" height="6" rx="2" fill="#b91c1c" {...ST_THIN} />

      {/* Small garden tree on left */}
      <rect x="46" y="118" width="8" height="30" rx="2" fill="#85532c" {...ST_THIN} />
      <circle cx="50" cy="104" r="20" fill="#22c55e" {...ST} />
      <circle cx="42" cy="96" r="10" fill="#4ade80" />

      {/* House walls */}
      <rect x="86" y="78" width="132" height="70" rx="3" fill="#fef8ec" {...ST} />
      <rect x="86" y="78" width="132" height="8" fill="#e5d5bc" />

      {/* Pitched shingle roof */}
      <polygon points="74,82 152,32 230,82" fill="#ef4444" {...ST} />
      <polyline points="84,78 152,35 220,78" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Arched front door */}
      <path d="M 139 148 L 139 112 A 13 13 0 0 1 165 112 L 165 148 Z" fill="#285bcc" {...ST} />
      <circle cx="160" cy="126" r="2.2" fill="#fbbf24" />
      <rect x="133" y="144" width="38" height="5" rx="2" fill="#cbd5e1" {...ST_THIN} />

      {/* Left & right windows with flower boxes */}
      {[98, 178].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="94" width="28" height="26" rx="3" fill="#bae6fd" {...ST_THIN} />
          <line x1={wx + 14} y1="94" x2={wx + 14} y2="120" {...ST_THIN} />
          <line x1={wx} y1="107" x2={wx + 28} y2="107" {...ST_THIN} />
          <rect x={wx - 2} y="120" width="32" height="6" rx="2" fill="#b47b4c" {...ST_THIN} />
        </g>
      ))}

      {/* Side bushes */}
      <path d="M 74 148 A 14 12 0 0 1 100 148 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 204 148 A 14 12 0 0 1 230 148 Z" fill="#16a34a" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  apartment: () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={158} cy={170} rx={94} ry={7} />
      {/* Muted surrounding multi-unit building */}
      <rect x="82" y="20" width="152" height="148" rx="6" fill="#dbe4f0" stroke="#64748b" strokeWidth="2.2" />
      <rect x="78" y="16" width="160" height="8" rx="3" fill="#94a3b8" stroke="#475569" strokeWidth="2" />

      {/* Dimmed neighboring apartment windows */}
      {[
        [96, 34], [142, 34], [188, 34],
        [96, 80],
        [96, 126], [142, 126], [188, 126],
      ].map(([wx, wy], i) => (
        <rect key={i} x={wx} y={wy} width="32" height="28" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.6" />
      ))}

      {/* Highlighted SINGLE family apartment unit cutaway */}
      <rect x="136" y="70" width="90" height="46" rx="6" fill="#fffbeb" stroke="#285bcc" strokeWidth="3.2" />
      {/* Mini sofa, lamp & plant inside the single apartment */}
      <line x1="138" y1="108" x2="224" y2="108" stroke="#d97706" strokeWidth="1.8" />
      <rect x="148" y="94" width="38" height="14" rx="4" fill="#3b82f6" {...ST_THIN} />
      <rect x="145" y="98" width="7" height="10" rx="2" fill="#2563eb" {...ST_THIN} />
      <rect x="182" y="98" width="7" height="10" rx="2" fill="#2563eb" {...ST_THIN} />
      {/* Floor lamp inside unit */}
      <line x1="202" y1="84" x2="202" y2="108" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="196,84 208,84 205,77 199,77" fill="#fbbf24" {...ST_THIN} />
      {/* Potted plant inside unit */}
      <rect x="212" y="100" width="7" height="8" rx="1.5" fill="#ea580c" />
      <circle cx="215.5" cy="96" r="5" fill="#16a34a" />

      {/* Highlight callout arrow pointing to the single apartment unit */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={32} y1={93} x2={72} y2={93} color="#ef4444" width={3.6} head={9} />
      </g>
      <circle cx="136" cy="93" r="4.5" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'apartment building / apartment block (UK)': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Drifting sky cloud */}
      <g className="vv-box vv-anim-wave" opacity="0.85">
        <path d="M 30 44 A 10 10 0 0 1 46 36 A 13 13 0 0 1 70 38 A 9 9 0 0 1 76 52 L 30 52 Z" fill="#ffffff" />
      </g>

      {/* Street & sidewalk */}
      <rect x="0" y="162" width="304" height="30" fill="#cbd5e1" />
      <line x1="0" y1="162" x2="304" y2="162" stroke="#64748b" strokeWidth="2.2" />
      <GroundShadow cx={152} cy={165} rx={88} ry={6} opacity={0.14} />

      {/* Rooftop utility housing */}
      <rect x="112" y="12" width="34" height="12" rx="2" fill="#94a3b8" {...ST_THIN} />
      <rect x="166" y="15" width="22" height="9" rx="2" fill="#cbd5e1" {...ST_THIN} />

      {/* Tall 5-story apartment block */}
      <rect x="86" y="24" width="132" height="138" rx="4" fill="#f8fafc" {...ST} />
      {/* Side architectural wing accent */}
      <rect x="86" y="24" width="18" height="138" fill="#e2e8f0" />
      <rect x="82" y="20" width="140" height="7" rx="3" fill="#334155" {...ST_THIN} />

      {/* 4 floors x 3 columns of windows & mini balconies */}
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2].map((col) => {
          const wx = 100 + col * 38
          const wy = 34 + row * 25
          const warm = (row + col) % 3 === 0
          return (
            <g key={`${row}-${col}`}>
              <rect
                x={wx}
                y={wy}
                width="26"
                height="16"
                rx="2"
                fill={warm ? '#fde68a' : '#bae6fd'}
                {...ST_THIN}
              />
              <line x1={wx + 13} y1={wy} x2={wx + 13} y2={wy + 16} stroke="#1e2f47" strokeWidth="1.3" />
              <line x1={wx - 2} y1={wy + 18} x2={wx + 28} y2={wy + 18} stroke="#475569" strokeWidth="2" strokeLinecap="round" />
            </g>
          )
        }),
      )}

      {/* Ground floor entrance canopy & glass lobby doors */}
      <rect x="126" y="134" width="52" height="6" rx="2" fill="#285bcc" {...ST_THIN} />
      <rect x="134" y="140" width="36" height="22" fill="#93c5fd" {...ST} />
      <line x1="152" y1="140" x2="152" y2="162" {...ST_THIN} />

      {/* Sidewalk trees */}
      {[52, 252].map((tx) => (
        <g key={tx}>
          <rect x={tx - 3} y="142" width="6" height="20" fill="#85532c" {...ST_THIN} />
          <circle cx={tx} cy="132" r="14" fill="#22c55e" {...ST} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 1: Rooms and levels
     ------------------------------------------------------------------------ */
  rooms: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={104} ry={7} />
      {/* Dollhouse cutaway roof */}
      <polygon points="50,52 152,14 254,52" fill="#ef4444" {...ST} />
      {/* Outer cutaway shell */}
      <rect x="60" y="52" width="184" height="116" rx="4" fill="#ffffff" {...ST} />

      {/* 4 distinct color-coded rooms */}
      {/* Top-left: Bedroom (soft lavender) */}
      <rect x="63" y="55" width="87" height="53" fill="#ede9fe" />
      <rect x="72" y="88" width="44" height="16" rx="3" fill="#7c3aed" {...ST_THIN} />
      <rect x="72" y="80" width="8" height="24" rx="2" fill="#85532c" {...ST_THIN} />
      <rect x="81" y="84" width="12" height="6" rx="2" fill="#ffffff" {...ST_THIN} />
      <rect x="126" y="66" width="16" height="16" rx="2" fill="#bae6fd" {...ST_THIN} />

      {/* Top-right: Bathroom (aqua) */}
      <rect x="154" y="55" width="87" height="53" fill="#ccfbf1" />
      <path d="M 164 92 L 204 92 L 200 105 L 168 105 Z" fill="#ffffff" {...ST_THIN} />
      <path d="M 168 92 L 168 82 A 4 4 0 0 1 176 82" stroke="#475569" strokeWidth="1.8" fill="none" />
      <rect x="218" y="68" width="14" height="18" rx="7" fill="#bae6fd" {...ST_THIN} />
      <rect x="216" y="92" width="18" height="14" rx="2" fill="#ffffff" {...ST_THIN} />

      {/* Bottom-left: Living room (warm cream) */}
      <rect x="63" y="112" width="87" height="53" fill="#fef3c7" />
      <rect x="74" y="142" width="48" height="18" rx="4" fill="#f97316" {...ST_THIN} />
      <rect x="74" y="135" width="48" height="10" rx="3" fill="#fb923c" {...ST_THIN} />
      <line x1="134" y1="132" x2="134" y2="160" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="128,132 140,132 137,124 131,124" fill="#fbbf24" {...ST_THIN} />

      {/* Bottom-right: Kitchen (sky tint) */}
      <rect x="154" y="112" width="87" height="53" fill="#dbeafe" />
      <rect x="164" y="138" width="42" height="24" rx="2" fill="#f8fafc" {...ST_THIN} />
      <rect x="212" y="122" width="20" height="40" rx="3" fill="#e2e8f0" {...ST_THIN} />
      <line x1="212" y1="136" x2="232" y2="136" {...ST_THIN} />

      {/* Structural partition walls & floor slab */}
      <line x1="60" y1="110" x2="244" y2="110" stroke="#1e2f47" strokeWidth="4" />
      <line x1="152" y1="52" x2="152" y2="168" stroke="#1e2f47" strokeWidth="4" />
    </VocabSvgCanvas>
  ),

  attic: () => (
    <VocabSvgCanvas bg="#eef2f8">
      {/* Faded lower floor walls for vertical context */}
      <rect x="52" y="130" width="200" height="62" fill="#dce5f0" opacity="0.7" />
      <rect x="74" y="146" width="34" height="28" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.6" />
      <rect x="196" y="146" width="34" height="28" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.6" />

      {/* Highlighted triangular attic under pitched roof */}
      <polygon points="34,130 152,18 270,130" fill="#fef3c7" {...ST} />
      {/* Thick roof rafters */}
      <polyline points="28,132 152,14 276,132" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <polyline points="28,132 152,14 276,132" stroke="#85532c" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <line x1="34" y1="130" x2="270" y2="130" stroke="#85532c" strokeWidth="6" />
      <line x1="34" y1="130" x2="270" y2="130" {...ST} />

      {/* Wooden collar beam */}
      <line x1="98" y1="68" x2="206" y2="68" stroke="#b47b4c" strokeWidth="5" />

      {/* Round gable window + warm sunbeam */}
      <polygon points="152,54 118,126 186,126" fill="#fde68a" opacity="0.45" />
      <circle cx="152" cy="54" r="14" fill="#bae6fd" {...ST} />
      <line x1="138" y1="54" x2="166" y2="54" {...ST_THIN} />
      <line x1="152" y1="40" x2="152" y2="68" {...ST_THIN} />
      <StarFourPoint cx={142} cy={88} r={5} fill="#f59e0b" className="vv-anim-twinkle" />

      {/* Cardboard boxes & vintage trunk in attic */}
      <rect x="86" y="102" width="28" height="25" rx="2" fill="#d97706" {...ST_THIN} />
      <line x1="86" y1="110" x2="114" y2="110" {...ST_THIN} />
      <rect x="92" y="84" width="20" height="18" rx="2" fill="#f59e0b" {...ST_THIN} />
      {/* Vintage trunk */}
      <rect x="182" y="104" width="38" height="23" rx="3" fill="#92400e" {...ST_THIN} />
      <line x1="182" y1="113" x2="220" y2="113" stroke="#fbbf24" strokeWidth="2" />
      <rect x="198" y="110" width="6" height="6" rx="1" fill="#fbbf24" />

      {/* Attic floor hatch + ladder top */}
      <line x1="134" y1="130" x2="162" y2="130" stroke="#1e2f47" strokeWidth="4" />
      <line x1="138" y1="130" x2="130" y2="166" stroke="#85532c" strokeWidth="3" strokeLinecap="round" />
      <line x1="156" y1="130" x2="148" y2="166" stroke="#85532c" strokeWidth="3" strokeLinecap="round" />
      <line x1="136" y1="142" x2="153" y2="142" stroke="#85532c" strokeWidth="2.2" />
      <line x1="133" y1="154" x2="150" y2="154" stroke="#85532c" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  basement: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Upper house above ground (muted context) */}
      <rect x="66" y="8" width="172" height="52" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
      <rect x="92" y="18" width="28" height="24" rx="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.6" />
      <rect x="184" y="18" width="28" height="24" rx="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.6" />

      {/* Green grass & underground soil cross-section */}
      <rect x="0" y="56" width="304" height="8" fill="#22c55e" />
      <rect x="0" y="64" width="304" height="128" fill="#78350f" />
      <line x1="0" y1="60" x2="304" y2="60" stroke="#15803d" strokeWidth="2.4" />
      {/* Soil pebbles */}
      {[
        [26, 94], [42, 136], [24, 162], [274, 88], [262, 128], [280, 158],
      ].map(([px, py], i) => (
        <ellipse key={i} cx={px} cy={py} rx="6" ry="3.5" fill="#92400e" />
      ))}

      {/* Brightly lit underground basement room */}
      <rect x="58" y="64" width="188" height="110" rx="4" fill="#f8fafc" stroke="#285bcc" strokeWidth="3.2" />
      <rect x="58" y="160" width="188" height="14" fill="#cbd5e1" />

      {/* High small ground-level hopper window */}
      <rect x="196" y="72" width="34" height="16" rx="2" fill="#bae6fd" {...ST_THIN} />
      <line x1="213" y1="72" x2="213" y2="88" {...ST_THIN} />

      {/* Wooden basement stairs descending from ground level */}
      <polygon points="62,68 118,160 62,160" fill="#e2e8f0" />
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <rect key={s} x={62 + s * 9} y={76 + s * 14} width="14" height="5" fill="#b47b4c" {...ST_THIN} />
      ))}
      <line x1="66" y1="68" x2="122" y2="158" stroke="#85532c" strokeWidth="3" strokeLinecap="round" />

      {/* Overhead glowing pull-chain bulb */}
      <circle cx="152" cy="84" r="18" fill="#fef08a" opacity="0.55" className="vv-box vv-anim-dawn-glow" />
      <line x1="152" y1="64" x2="152" y2="76" {...ST_THIN} />
      <circle cx="152" cy="81" r="5.5" fill="#fbbf24" {...ST_THIN} />

      {/* Storage shelving unit & boxes on right */}
      <line x1="176" y1="108" x2="176" y2="160" {...ST_THIN} />
      <line x1="230" y1="108" x2="230" y2="160" {...ST_THIN} />
      <line x1="174" y1="124" x2="232" y2="124" {...ST_THIN} />
      <line x1="174" y1="144" x2="232" y2="144" {...ST_THIN} />
      <rect x="182" y="110" width="18" height="14" rx="2" fill="#f59e0b" {...ST_THIN} />
      <rect x="205" y="128" width="20" height="16" rx="2" fill="#3b82f6" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  bathroom: () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Tiled bathroom wall */}
      <rect x="20" y="16" width="264" height="128" rx="6" fill="#e0f2fe" {...ST_THIN} />
      {[48, 80, 112].map((ty) => (
        <line key={ty} x1="20" y1={ty} x2="284" y2={ty} stroke="#bae6fd" strokeWidth="1.4" />
      ))}
      {[72, 124, 176, 228].map((tx) => (
        <line key={tx} x1={tx} y1="16" x2={tx} y2="144" stroke="#bae6fd" strokeWidth="1.4" />
      ))}
      {/* Tiled floor */}
      <polygon points="20,144 284,144 296,178 8,178" fill="#cbd5e1" {...ST_THIN} />

      {/* Left: Vanity sink + oval mirror */}
      <ellipse cx="68" cy="64" rx="20" ry="26" fill="#bae6fd" stroke="#285bcc" strokeWidth="2.4" />
      <line x1="58" y1="54" x2="72" y2="40" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="42" y="106" width="52" height="38" rx="3" fill="#ffffff" {...ST} />
      <path d="M 38 102 L 98 102 L 94 108 L 42 108 Z" fill="#f8fafc" {...ST_THIN} />
      <path d="M 68 102 L 68 93 A 4 4 0 0 1 75 93" stroke="#475569" strokeWidth="2" fill="none" />
      <line x1="68" y1="108" x2="68" y2="144" {...ST_THIN} />

      {/* Center: Toilet */}
      <rect x="116" y="96" width="28" height="22" rx="3" fill="#ffffff" {...ST} />
      <path d="M 114 118 L 148 118 Q 148 134 138 136 L 138 144 L 122 144 L 122 136 Q 114 132 114 118 Z" fill="#ffffff" {...ST} />

      {/* Right: Bathtub + shower head + coral towel */}
      <line x1="170" y1="30" x2="274" y2="30" stroke="#64748b" strokeWidth="2.2" />
      <path d="M 258 30 L 258 40 L 250 44" stroke="#475569" strokeWidth="2.2" fill="none" />
      <path d="M 172 112 L 274 112 L 268 144 L 178 144 Z" fill="#ffffff" {...ST} />
      <rect x="168" y="108" width="110" height="6" rx="3" fill="#f8fafc" {...ST_THIN} />
      {/* Shower curtain gathered on left of tub */}
      <rect x="174" y="32" width="24" height="78" rx="3" fill="#38bdf8" opacity="0.85" {...ST_THIN} />
      {/* Towel on rail */}
      <rect x="218" y="64" width="22" height="30" rx="3" fill="#fb7185" {...ST_THIN} />

      {/* Soft teal bath mat on floor */}
      <polygon points="106,154 196,154 202,168 100,168" fill="#14b8a6" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  bedroom: () => (
    <VocabSvgCanvas bg="#eef2ff">
      {/* Cozy bedroom wall & wooden floor */}
      <rect x="18" y="16" width="268" height="122" rx="6" fill="#e0e7ff" {...ST_THIN} />
      <polygon points="18,138 286,138 298,178 6,178" fill="#d6b48e" {...ST_THIN} />
      {/* Soft oval bedroom rug */}
      <ellipse cx="148" cy="162" rx="76" ry="11" fill="#c7d2fe" {...ST_THIN} />

      {/* Night window with curtains, crescent moon & twinkling star */}
      <rect x="206" y="30" width="56" height="58" rx="4" fill="#0f1d3a" {...ST} />
      <CrescentMoon cx={228} cy={52} r={10} />
      <StarFourPoint cx={248} cy={44} r={5} fill="#fde68a" className="vv-anim-twinkle" />
      <rect x="200" y="28" width="12" height="64" rx="4" fill="#6366f1" {...ST_THIN} />
      <rect x="256" y="28" width="12" height="64" rx="4" fill="#6366f1" {...ST_THIN} />

      {/* Framed artwork above bed */}
      <rect x="104" y="32" width="52" height="32" rx="3" fill="#ffffff" {...ST_THIN} />
      <polygon points="112,58 126,42 138,54 146,46 150,58" fill="#93c5fd" />

      {/* Bedside table + warm lamp on left */}
      <rect x="38" y="106" width="34" height="34" rx="3" fill="#b47b4c" {...ST} />
      <line x1="38" y1="120" x2="72" y2="120" {...ST_THIN} />
      <circle cx="55" cy="113" r="1.8" fill="#fbbf24" />
      <polygon points="43,92 67,92 62,76 48,76" fill="#fde68a" {...ST_THIN} />
      <line x1="55" y1="92" x2="55" y2="106" {...ST_THIN} />

      {/* Wide bed with headboard, pillows & duvet */}
      <rect x="82" y="76" width="96" height="40" rx="5" fill="#85532c" {...ST} />
      <rect x="92" y="88" width="34" height="16" rx="5" fill="#ffffff" {...ST_THIN} />
      <rect x="134" y="88" width="34" height="16" rx="5" fill="#ffffff" {...ST_THIN} />
      <rect x="78" y="102" width="104" height="40" rx="6" fill="#3b82f6" {...ST} />
      <rect x="78" y="102" width="104" height="11" rx="4" fill="#dbeafe" {...ST_THIN} />
      <rect x="84" y="142" width="8" height="10" rx="2" fill="#85532c" {...ST_THIN} />
      <rect x="168" y="142" width="8" height="10" rx="2" fill="#85532c" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'dining room': () => (
    <VocabSvgCanvas bg="#fdf8f0">
      {/* Wainscoting wall & floor */}
      <rect x="18" y="16" width="268" height="122" rx="6" fill="#fef3c7" {...ST_THIN} />
      <rect x="18" y="100" width="268" height="38" fill="#f5ead6" {...ST_THIN} />
      <polygon points="18,138 286,138 298,178 6,178" fill="#e2c6a4" {...ST_THIN} />
      <GroundShadow cx={152} cy={162} rx={98} ry={8} opacity={0.11} />

      {/* Hanging chandelier / pendant light */}
      <line x1="152" y1="16" x2="152" y2="42" {...ST} />
      <path d="M 126 52 A 26 14 0 0 1 178 52 Z" fill="#fbbf24" {...ST} />
      <polygon points="126,52 178,52 210,114 94,114" fill="#fef08a" opacity="0.28" />

      {/* Left & right dining chairs */}
      {/* Left outer chair */}
      <path d="M 58 84 L 58 154 M 58 122 L 86 122 L 86 154" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Left inner chair (tucked) */}
      <path d="M 114 82 L 114 146 M 114 116 L 136 116" stroke="#85532c" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Right inner chair (tucked) */}
      <path d="M 190 82 L 190 146 M 190 116 L 168 116" stroke="#85532c" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Right outer chair */}
      <path d="M 246 84 L 246 154 M 246 122 L 218 122 L 218 154" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Dining table */}
      <rect x="82" y="110" width="140" height="9" rx="3" fill="#b47b4c" {...ST} />
      <line x1="94" y1="119" x2="94" y2="158" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <line x1="210" y1="119" x2="210" y2="158" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      {/* White table runner */}
      <polygon points="136,110 168,110 164,128 140,128" fill="#ffffff" {...ST_THIN} />

      {/* Tableware & flower centerpiece */}
      <ellipse cx="110" cy="108" rx="13" ry="3.5" fill="#ffffff" {...ST_THIN} />
      <ellipse cx="194" cy="108" rx="13" ry="3.5" fill="#ffffff" {...ST_THIN} />
      <rect x="147" y="94" width="10" height="16" rx="3" fill="#285bcc" {...ST_THIN} />
      <circle cx="148" cy="89" r="5" fill="#fb7185" />
      <circle cx="156" cy="88" r="5" fill="#f59e0b" />
    </VocabSvgCanvas>
  ),

  kitchen: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Kitchen backsplash & wall */}
      <rect x="18" y="16" width="268" height="128" rx="6" fill="#eff6ff" {...ST_THIN} />
      {/* Tile backsplash strip */}
      <rect x="24" y="68" width="194" height="32" fill="#dbeafe" />
      {[64, 104, 144, 184].map((tx) => (
        <line key={tx} x1={tx} y1="68" x2={tx} y2="100" stroke="#93c5fd" strokeWidth="1.3" />
      ))}
      <line x1="24" y1="84" x2="218" y2="84" stroke="#93c5fd" strokeWidth="1.3" />

      {/* Floor */}
      <polygon points="18,144 286,144 298,178 6,178" fill="#e2e8f0" {...ST_THIN} />

      {/* Upper cabinets + range hood */}
      <rect x="28" y="24" width="84" height="40" rx="3" fill="#ffffff" {...ST} />
      <line x1="70" y1="24" x2="70" y2="64" {...ST_THIN} />
      {/* Range hood above stove */}
      <rect x="150" y="20" width="18" height="24" fill="#cbd5e1" {...ST_THIN} />
      <polygon points="130,56 188,56 174,42 144,42" fill="#94a3b8" {...ST} />

      {/* Countertop + lower cabinets + sink */}
      <rect x="28" y="100" width="96" height="48" rx="2" fill="#f8fafc" {...ST} />
      <rect x="26" y="96" width="100" height="6" rx="2" fill="#b47b4c" {...ST_THIN} />
      <line x1="76" y1="102" x2="76" y2="148" {...ST_THIN} />
      {/* Faucet at sink */}
      <path d="M 76 96 L 76 82 A 6 6 0 0 1 88 82 L 88 87" stroke="#475569" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* Stove + simmering pot with rising steam */}
      <rect x="128" y="100" width="64" height="48" rx="2" fill="#e2e8f0" {...ST} />
      <rect x="138" y="114" width="44" height="26" rx="3" fill="#334155" {...ST_THIN} />
      <rect x="144" y="84" width="28" height="16" rx="3" fill="#ef4444" {...ST_THIN} />
      <line x1="140" y1="84" x2="176" y2="84" {...ST} />
      <path d="M 152 78 Q 148 70 153 63" stroke="#64748b" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 162 78 Q 166 70 161 63" stroke="#64748b" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Tall fridge on right */}
      <rect x="202" y="34" width="68" height="114" rx="5" fill="#cbd5e1" {...ST} />
      <line x1="202" y1="78" x2="270" y2="78" {...ST} />
      <line x1="210" y1="48" x2="210" y2="68" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="210" y1="88" x2="210" y2="122" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'laundry room': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <rect x="18" y="16" width="268" height="128" rx="6" fill="#dbeafe" {...ST_THIN} />
      <polygon points="18,144 286,144 298,178 6,178" fill="#cbd5e1" {...ST_THIN} />

      {/* Wall shelf with detergent bottle & folded pastel towels */}
      <rect x="44" y="48" width="136" height="6" rx="2" fill="#b47b4c" {...ST_THIN} />
      {/* Detergent bottle */}
      <path d="M 56 48 L 56 28 L 72 28 L 76 36 L 76 48 Z" fill="#3b82f6" {...ST_THIN} />
      <rect x="59" y="23" width="9" height="5" rx="1" fill="#ef4444" {...ST_THIN} />
      {/* Folded towels */}
      <rect x="96" y="40" width="34" height="8" rx="3" fill="#ffffff" {...ST_THIN} />
      <rect x="96" y="32" width="34" height="8" rx="3" fill="#7dd3fc" {...ST_THIN} />
      <rect x="96" y="24" width="34" height="8" rx="3" fill="#fda4af" {...ST_THIN} />

      {/* Hanging rod + shirt on right */}
      <line x1="196" y1="34" x2="268" y2="34" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 232 34 L 222 44 L 242 44 Z" stroke="#1e2f47" strokeWidth="1.8" fill="none" />
      <path d="M 218 44 L 246 44 L 252 58 L 244 62 L 242 54 L 242 84 L 222 84 L 222 54 L 220 62 L 212 58 Z" fill="#fef08a" {...ST_THIN} />

      {/* Side-by-side Washer & Dryer under wooden folding counter */}
      <rect x="40" y="76" width="144" height="6" rx="2" fill="#b47b4c" {...ST_THIN} />
      {/* Left: Front-loading Washing Machine with spinning laundry */}
      <rect x="44" y="82" width="66" height="68" rx="4" fill="#ffffff" {...ST} />
      <line x1="44" y1="96" x2="110" y2="96" {...ST_THIN} />
      <circle cx="98" cy="89" r="3" fill="#285bcc" />
      <circle cx="77" cy="122" r="20" fill="#bae6fd" {...ST} />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '77px 122px' }}>
        <path d="M 61 122 Q 70 112 77 122 T 93 122 A 16 16 0 0 1 61 122 Z" fill="#3b82f6" />
        <circle cx="72" cy="116" r="4" fill="#fb7185" />
      </g>

      {/* Right: Dryer */}
      <rect x="116" y="82" width="66" height="68" rx="4" fill="#f8fafc" {...ST} />
      <line x1="116" y1="96" x2="182" y2="96" {...ST_THIN} />
      <circle cx="170" cy="89" r="3" fill="#f59e0b" />
      <circle cx="149" cy="122" r="18" fill="#e2e8f0" {...ST} />

      {/* Laundry basket on floor */}
      <polygon points="204,124 256,124 248,154 212,154" fill="#d97706" {...ST} />
      <path d="M 210 124 Q 222 114 232 122 Q 242 114 250 124 Z" fill="#93c5fd" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'living room': () => (
    <VocabSvgCanvas bg="#faf6f0">
      <rect x="18" y="16" width="268" height="122" rx="6" fill="#fef8ee" {...ST_THIN} />
      <polygon points="18,138 286,138 298,178 6,178" fill="#dec09c" {...ST_THIN} />

      {/* Patterned living room rug */}
      <polygon points="62,146 242,146 258,172 46,172" fill="#285bcc" {...ST_THIN} />
      <polygon points="78,150 226,150 238,168 66,168" fill="#dbeafe" />

      {/* Wall art frames */}
      <rect x="108" y="28" width="38" height="30" rx="2" fill="#ffffff" {...ST_THIN} />
      <circle cx="127" cy="43" r="8" fill="#fbbf24" />
      <rect x="156" y="28" width="38" height="30" rx="2" fill="#ffffff" {...ST_THIN} />
      <polygon points="162,52 175,36 188,52" fill="#0d9488" />

      {/* Tall arched floor lamp on left */}
      <ellipse cx="48" cy="144" rx="12" ry="4" fill="#334155" {...ST_THIN} />
      <path d="M 48 144 L 48 56 Q 48 36 72 38" stroke="#1e2f47" strokeWidth="2.4" fill="none" />
      <path d="M 62 48 A 12 10 0 0 1 84 48 Z" fill="#fbbf24" {...ST_THIN} />

      {/* Wide sofa in center */}
      <rect x="86" y="84" width="132" height="34" rx="7" fill="#0d9488" {...ST} />
      <line x1="130" y1="84" x2="130" y2="118" {...ST_THIN} />
      <line x1="174" y1="84" x2="174" y2="118" {...ST_THIN} />
      <rect x="78" y="102" width="14" height="36" rx="5" fill="#0f766e" {...ST} />
      <rect x="212" y="102" width="14" height="36" rx="5" fill="#0f766e" {...ST} />
      <rect x="90" y="110" width="124" height="28" rx="5" fill="#14b8a6" {...ST} />
      {/* Throw cushions */}
      <rect x="96" y="94" width="18" height="18" rx="4" transform="rotate(-10 105 103)" fill="#fbbf24" {...ST_THIN} />
      <rect x="190" y="94" width="18" height="18" rx="4" transform="rotate(10 199 103)" fill="#fb7185" {...ST_THIN} />

      {/* Potted plant on right */}
      <polygon points="244,118 268,118 264,142 248,142" fill="#ea580c" {...ST} />
      <path d="M 256 118 Q 240 96 244 82 Q 256 92 256 118 Z" fill="#16a34a" {...ST_THIN} />
      <path d="M 256 118 Q 274 96 268 80 Q 256 90 256 118 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 256 118 Q 256 88 256 74" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />

      {/* Low coffee table in foreground */}
      <rect x="116" y="142" width="72" height="7" rx="3" fill="#b47b4c" {...ST} />
      <line x1="126" y1="149" x2="122" y2="164" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="178" y1="149" x2="182" y2="164" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  study: () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <rect x="18" y="16" width="268" height="126" rx="6" fill="#ede9fe" {...ST_THIN} />
      <polygon points="18,142 286,142 298,178 6,178" fill="#d6b48e" {...ST_THIN} />

      {/* Left: Tall wooden bookcase lined with books */}
      <rect x="30" y="24" width="68" height="122" rx="3" fill="#85532c" {...ST} />
      {[54, 84, 114].map((sy, idx) => (
        <g key={sy}>
          <rect x="34" y={sy - 26} width="60" height="24" fill="#5c381c" />
          <line x1="32" y1={sy} x2="96" y2={sy} stroke="#b47b4c" strokeWidth="3" />
          <rect x={38 + idx * 3} y={sy - 20} width="8" height="18" rx="1" fill="#ef4444" />
          <rect x={48 + idx * 3} y={sy - 22} width="9" height="20" rx="1" fill="#3b82f6" />
          <rect x={59 + idx * 3} y={sy - 18} width="8" height="16" rx="1" fill="#fbbf24" />
          <rect x={70 + idx * 2} y={sy - 21} width="9" height="19" rx="1" fill="#10b981" />
        </g>
      ))}

      {/* Window on upper right */}
      <rect x="218" y="30" width="48" height="52" rx="3" fill="#bae6fd" {...ST} />
      <line x1="242" y1="30" x2="242" y2="82" {...ST_THIN} />
      <line x1="218" y1="56" x2="266" y2="56" {...ST_THIN} />

      {/* Study desk + banker's lamp + open book + globe */}
      <rect x="112" y="102" width="136" height="8" rx="2" fill="#b47b4c" {...ST} />
      <rect x="116" y="110" width="12" height="44" fill="#85532c" {...ST_THIN} />
      <rect x="204" y="110" width="38" height="44" rx="2" fill="#9a6438" {...ST} />
      <line x1="204" y1="124" x2="242" y2="124" {...ST_THIN} />
      <line x1="204" y1="138" x2="242" y2="138" {...ST_THIN} />

      {/* Green banker's lamp casting study light */}
      <polygon points="126,78 150,78 162,102 118,102" fill="#fef08a" opacity="0.45" />
      <line x1="138" y1="78" x2="138" y2="102" {...ST_THIN} />
      <path d="M 126 78 A 12 9 0 0 1 150 78 Z" fill="#16a34a" {...ST_THIN} />
      {/* Open study book on desk */}
      <path d="M 156 102 Q 168 96 176 101 Q 184 96 196 102 Z" fill="#ffffff" {...ST_THIN} />
      {/* Mini globe on desk */}
      <circle cx="224" cy="88" r="9" fill="#38bdf8" {...ST_THIN} />
      <path d="M 217 82 A 11 11 0 0 0 231 94 M 224 99 L 224 102 M 218 102 L 230 102" stroke="#85532c" strokeWidth="1.8" fill="none" />

      {/* Tucked study chair */}
      <rect x="152" y="88" width="34" height="24" rx="5" fill="#285bcc" {...ST} />
      <rect x="150" y="118" width="38" height="8" rx="3" fill="#1d4ed8" {...ST_THIN} />
      <line x1="169" y1="126" x2="169" y2="156" stroke="#334155" strokeWidth="3.5" />
      <line x1="154" y1="156" x2="184" y2="156" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  downstairs: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={100} ry={7} />
      {/* 2-story house cutaway */}
      <polygon points="54,48 152,14 250,48" fill="#94a3b8" {...ST} />
      <rect x="64" y="48" width="176" height="120" rx="4" fill="#ffffff" {...ST} />

      {/* Upper floor: dimmed / inactive */}
      <rect x="67" y="51" width="170" height="55" fill="#e2e8f0" />
      <rect x="82" y="64" width="26" height="22" rx="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="196" y="64" width="26" height="22" rx="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />

      {/* Lower floor (DOWNSTAIRS): brightly illuminated warm amber! */}
      <rect x="67" y="110" width="170" height="55" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.8" />
      {/* Cozy downstairs sofa & lamp */}
      <rect x="166" y="142" width="48" height="18" rx="4" fill="#285bcc" {...ST_THIN} />
      <rect x="82" y="124" width="26" height="24" rx="2" fill="#fde68a" {...ST_THIN} />

      {/* Floor divider slab */}
      <line x1="64" y1="108" x2="240" y2="108" stroke="#1e2f47" strokeWidth="4" />

      {/* Diagonal staircase connecting upper floor to downstairs */}
      <polygon points="116,108 164,164 116,164" fill="#f5ead6" />
      {[0, 1, 2, 3, 4].map((s) => (
        <rect key={s} x={116 + s * 9} y={114 + s * 10} width="12" height="4.5" fill="#b47b4c" {...ST_THIN} />
      ))}

      {/* Animated downward arrow pointing DOWNSTAIRS */}
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={122} y1={82} x2={156} y2={136} color="#ef4444" width={4} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  upstairs: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={100} ry={7} />
      {/* 2-story house cutaway */}
      <polygon points="54,48 152,14 250,48" fill="#ef4444" {...ST} />
      <rect x="64" y="48" width="176" height="120" rx="4" fill="#ffffff" {...ST} />

      {/* Upper floor (UPSTAIRS): brightly illuminated warm amber! */}
      <rect x="67" y="51" width="170" height="55" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.8" />
      {/* Cozy upstairs bed & glowing window */}
      <rect x="170" y="84" width="46" height="18" rx="3" fill="#3b82f6" {...ST_THIN} />
      <rect x="170" y="76" width="8" height="26" rx="2" fill="#85532c" {...ST_THIN} />
      <rect x="82" y="62" width="26" height="24" rx="2" fill="#fde68a" {...ST_THIN} />

      {/* Lower floor: dimmed / inactive */}
      <rect x="67" y="110" width="170" height="55" fill="#e2e8f0" />
      <rect x="82" y="124" width="26" height="24" rx="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />

      {/* Floor divider slab */}
      <line x1="64" y1="108" x2="240" y2="108" stroke="#1e2f47" strokeWidth="4" />

      {/* Diagonal staircase climbing UPSTAIRS */}
      <polygon points="116,164 164,108 164,164" fill="#cbd5e1" />
      {[0, 1, 2, 3, 4].map((s) => (
        <rect key={s} x={116 + s * 9} y={154 - s * 10} width="12" height="4.5" fill="#b47b4c" {...ST_THIN} />
      ))}

      {/* Animated upward arrow pointing UPSTAIRS */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={122} y1={142} x2={156} y2={82} color="#285bcc" width={4} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 2: Outside and structural features
     ------------------------------------------------------------------------ */
  'balcony (building)': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Upper building facade */}
      <rect x="48" y="0" width="208" height="192" fill="#f8fafc" {...ST} />
      <line x1="48" y1="152" x2="256" y2="152" stroke="#cbd5e1" strokeWidth="2" />

      {/* French double glass doors opening onto balcony */}
      <rect x="112" y="28" width="80" height="86" rx="4" fill="#bae6fd" {...ST} />
      <line x1="152" y1="28" x2="152" y2="114" {...ST} />
      <line x1="112" y1="58" x2="192" y2="58" {...ST_THIN} />
      <line x1="112" y1="86" x2="192" y2="86" {...ST_THIN} />

      {/* Projecting cantilevered balcony slab + corbel brackets */}
      <polygon points="88,124 106,124 106,144" fill="#94a3b8" {...ST_THIN} />
      <polygon points="216,124 198,124 198,144" fill="#94a3b8" {...ST_THIN} />
      <rect x="78" y="114" width="148" height="12" rx="3" fill="#cbd5e1" {...ST} />

      {/* Wrought-iron balcony railing & balusters */}
      <rect x="82" y="76" width="140" height="38" fill="none" {...ST} />
      <line x1="78" y1="76" x2="226" y2="76" stroke="#1e2f47" strokeWidth="3.6" strokeLinecap="round" />
      {[96, 110, 124, 138, 152, 166, 180, 194, 208].map((bx) => (
        <line key={bx} x1={bx} y1="76" x2={bx} y2="114" stroke="#1e2f47" strokeWidth="2" />
      ))}

      {/* Terracotta flower box overflowing with coral flowers */}
      <rect x="118" y="72" width="68" height="14" rx="3" fill="#ea580c" {...ST_THIN} />
      {[128, 142, 156, 170].map((fx, idx) => (
        <g key={fx}>
          <circle cx={fx} cy="68" r="6" fill="#22c55e" />
          <circle cx={fx + (idx % 2 ? 2 : -2)} cy="65" r="4.5" fill={idx % 2 ? '#fbbf24' : '#fb7185'} />
        </g>
      ))}

      {/* Focal indicator pointing to the balcony */}
      <DirectionArrow x1={22} y1={104} x2={68} y2={104} color="#285bcc" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  backyard: () => (
    <VocabSvgCanvas bg="#eaf6ff">
      {/* Rear edge of house on left */}
      <polygon points="0,34 86,34 98,54 0,54" fill="#ef4444" {...ST} />
      <rect x="0" y="54" width="84" height="72" fill="#fef8ec" {...ST} />
      <rect x="24" y="72" width="44" height="54" rx="2" fill="#bae6fd" {...ST_THIN} />
      <line x1="46" y1="72" x2="46" y2="126" {...ST_THIN} />

      {/* Wooden privacy fence enclosing the backyard */}
      <g>
        {Array.from({ length: 13 }, (_, i) => {
          const fx = 84 + i * 17
          return (
            <path
              key={i}
              d={`M ${fx} 126 L ${fx} 78 L ${fx + 8.5} 70 L ${fx + 17} 78 L ${fx + 17} 126 Z`}
              fill={i % 2 === 0 ? '#c99160' : '#b47b4c'}
              {...ST_THIN}
            />
          )
        })}
      </g>

      {/* Lush green backyard grass */}
      <rect x="0" y="124" width="304" height="68" fill="#4ade80" />
      <line x1="0" y1="124" x2="304" y2="124" stroke="#15803d" strokeWidth="2.2" />
      {/* Wooden back patio deck */}
      <polygon points="0,126 94,126 108,148 0,148" fill="#b47b4c" {...ST_THIN} />
      {/* Stepping stones across backyard */}
      <ellipse cx="122" cy="148" rx="12" ry="5" fill="#e2e8f0" {...ST_THIN} />
      <ellipse cx="154" cy="158" rx="13" ry="5.5" fill="#e2e8f0" {...ST_THIN} />
      <ellipse cx="190" cy="164" rx="14" ry="6" fill="#e2e8f0" {...ST_THIN} />

      {/* Backyard shade tree + swinging tire swing */}
      <rect x="234" y="64" width="16" height="74" rx="3" fill="#85532c" {...ST} />
      <line x1="234" y1="78" x2="192" y2="78" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />
      <circle cx="242" cy="46" r="32" fill="#16a34a" {...ST} />
      <circle cx="212" cy="54" r="22" fill="#22c55e" {...ST} />
      {/* Animated tire swing */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '202px 78px' }}>
        <line x1="202" y1="78" x2="202" y2="112" stroke="#475569" strokeWidth="2" />
        <circle cx="202" cy="122" r="11" fill="none" stroke="#1e293b" strokeWidth="6" />
      </g>
    </VocabSvgCanvas>
  ),

  driveway: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Lawn & horizon */}
      <rect x="0" y="92" width="304" height="100" fill="#86efac" />
      <line x1="0" y1="92" x2="304" y2="92" stroke="#16a34a" strokeWidth="2" />

      {/* House & garage in background */}
      <polygon points="74,48 152,16 230,48" fill="#ef4444" {...ST} />
      <rect x="84" y="48" width="136" height="46" fill="#fef8ec" {...ST} />
      {/* Wide paneled garage door */}
      <rect x="108" y="58" width="88" height="36" rx="2" fill="#ffffff" {...ST} />
      <line x1="108" y1="70" x2="196" y2="70" {...ST_THIN} />
      <line x1="108" y1="82" x2="196" y2="82" {...ST_THIN} />

      {/* Perspective paved concrete driveway leading from street to garage */}
      <polygon points="108,94 196,94 252,192 52,192" fill="#cbd5e1" {...ST} />
      {/* Concrete curbs */}
      <polygon points="102,94 108,94 52,192 42,192" fill="#f8fafc" {...ST_THIN} />
      <polygon points="196,94 202,94 262,192 252,192" fill="#f8fafc" {...ST_THIN} />
      {/* Expansion joint lines */}
      <line x1="92" y1="122" x2="212" y2="122" stroke="#94a3b8" strokeWidth="1.6" />
      <line x1="74" y1="154" x2="230" y2="154" stroke="#94a3b8" strokeWidth="1.6" />

      {/* Compact blue car parked on the driveway */}
      <ellipse cx="152" cy="154" rx="34" ry="8" fill="#0f172a" opacity="0.16" />
      <rect x="120" y="132" width="64" height="20" rx="6" fill="#285bcc" {...ST} />
      <path d="M 128 132 L 136 116 L 168 116 L 176 132 Z" fill="#3b82f6" {...ST} />
      <polygon points="134,130 140,120 164,120 170,130" fill="#bae6fd" />
      <rect x="126" y="138" width="10" height="5" rx="2" fill="#fde68a" />
      <rect x="168" y="138" width="10" height="5" rx="2" fill="#fde68a" />
      <rect x="122" y="148" width="11" height="8" rx="3" fill="#1e293b" />
      <rect x="171" y="148" width="11" height="8" rx="3" fill="#1e293b" />
    </VocabSvgCanvas>
  ),

  garden: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <SunWithRays cx={48} cy={38} r={14} rayLen={6} />
      {/* White picket fence in background */}
      <line x1="20" y1="98" x2="284" y2="98" stroke="#cbd5e1" strokeWidth="4" />
      <line x1="20" y1="118" x2="284" y2="118" stroke="#cbd5e1" strokeWidth="4" />
      {Array.from({ length: 11 }, (_, i) => {
        const px = 26 + i * 24
        return (
          <polygon
            key={i}
            points={`${px},130 ${px},86 ${px + 6},78 ${px + 12},86 ${px + 12},130`}
            fill="#ffffff"
            {...ST_THIN}
          />
        )
      })}

      {/* Rich cultivated soil bed + stone edging */}
      <rect x="16" y="128" width="272" height="36" rx="10" fill="#78350f" {...ST} />
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx={28 + i * 22.5} cy="164" rx="11" ry="6" fill="#cbd5e1" {...ST_THIN} />
      ))}

      {/* Blooming garden flowers & leafy vegetables */}
      {[54, 96, 138, 180].map((fx, idx) => (
        <g key={fx}>
          <line x1={fx} y1="134" x2={fx} y2="98" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
          <path d={`M ${fx} 120 Q ${fx - 12} 112 ${fx - 10} 104 Q ${fx - 2} 110 ${fx} 120 Z`} fill="#22c55e" />
          <path d={`M ${fx} 116 Q ${fx + 12} 108 ${fx + 10} 100 Q ${fx + 2} 106 ${fx} 116 Z`} fill="#22c55e" />
          <circle cx={fx} cy="92" r="11" fill={idx % 2 === 0 ? '#f43f5e' : '#fbbf24'} {...ST_THIN} />
          <circle cx={fx} cy="92" r="4.5" fill={idx % 2 === 0 ? '#fef08a' : '#92400e'} />
        </g>
      ))}

      {/* Teal watering can nourishing the garden */}
      <g transform="translate(226, 62) rotate(-22)">
        <path d="M 16 14 L 44 14 L 48 42 L 12 42 Z" fill="#0d9488" {...ST} />
        <path d="M 42 18 A 11 12 0 1 1 44 38" stroke="#0f766e" strokeWidth="3.5" fill="none" />
        <line x1="14" y1="30" x2="-8" y2="16" stroke="#0d9488" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="-10" cy="15" rx="4" ry="6" fill="#fbbf24" {...ST_THIN} />
      </g>
      {/* Animated water drops */}
      <circle cx="206" cy="90" r="2.6" fill="#38bdf8" className="vv-anim-drip" />
      <circle cx="198" cy="96" r="2.4" fill="#38bdf8" className="vv-anim-drip" />

      {/* Floating butterfly */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="114" cy="58" rx="6" ry="4" transform="rotate(-25 114 58)" fill="#a855f7" {...ST_THIN} />
        <ellipse cx="124" cy="58" rx="6" ry="4" transform="rotate(25 124 58)" fill="#a855f7" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  lawn: () => (
    <VocabSvgCanvas bg="#eaf6ff">
      {/* Trimmed hedge border along horizon */}
      <path d="M 0 86 Q 24 68 48 84 Q 76 66 104 84 Q 134 68 164 84 Q 194 66 224 84 Q 258 68 304 84 L 304 96 L 0 96 Z" fill="#15803d" {...ST_THIN} />

      {/* Manicured striped green turf lawn */}
      <rect x="0" y="92" width="304" height="100" fill="#22c55e" />
      {[0, 1, 2, 3].map((i) => {
        const xTop = 36 + i * 68
        const xBot = 8 + i * 82
        return (
          <polygon
            key={i}
            points={`${xTop},92 ${xTop + 34},92 ${xBot + 42},192 ${xBot},192`}
            fill="#4ade80"
          />
        )
      })}
      <line x1="0" y1="92" x2="304" y2="92" stroke="#15803d" strokeWidth="2.2" />

      {/* Crisp grass blade tufts in foreground */}
      {[42, 98, 158, 266].map((gx) => (
        <path
          key={gx}
          d={`M ${gx - 6} 168 L ${gx - 10} 156 M ${gx} 168 L ${gx} 153 M ${gx + 6} 168 L ${gx + 10} 157`}
          stroke="#15803d"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}

      {/* Red push lawnmower grooming the grass */}
      <GroundShadow cx={210} cy={148} rx={32} ry={6} opacity={0.18} />
      <line x1="224" y1="132" x2="254" y2="88" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="246" y1="88" x2="262" y2="88" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
      <path d="M 184 138 Q 186 122 206 122 L 228 122 Q 236 126 236 138 Z" fill="#ef4444" {...ST} />
      <circle cx="192" cy="140" r="8" fill="#1e293b" {...ST_THIN} />
      <circle cx="192" cy="140" r="3" fill="#cbd5e1" />
      <circle cx="228" cy="140" r="9" fill="#1e293b" {...ST_THIN} />
      <circle cx="228" cy="140" r="3.5" fill="#cbd5e1" />
    </VocabSvgCanvas>
  ),

  porch: () => (
    <VocabSvgCanvas bg="#fef9f2">
      <GroundShadow cx={152} cy={175} rx={108} ry={7} />
      {/* House front backdrop */}
      <rect x="44" y="18" width="216" height="126" rx="4" fill="#e2ecf9" {...ST_THIN} />
      {/* Front door under porch */}
      <rect x="132" y="68" width="40" height="68" rx="2" fill="#285bcc" {...ST} />
      <rect x="140" y="76" width="24" height="20" rx="2" fill="#bae6fd" {...ST_THIN} />
      <circle cx="165" cy="106" r="2.2" fill="#fbbf24" />

      {/* Projecting covered porch roof */}
      <polygon points="52,58 152,26 252,58" fill="#ef4444" {...ST} />
      <rect x="56" y="56" width="192" height="8" rx="2" fill="#ffffff" {...ST} />

      {/* White turned wooden porch columns */}
      {[68, 120, 184, 236].map((cx) => (
        <rect key={cx} x={cx - 4} y="64" width="8" height="72" fill="#ffffff" {...ST} />
      ))}

      {/* Side porch railings */}
      {[76, 86, 96, 106, 196, 206, 216, 226].map((bx) => (
        <line key={bx} x1={bx} y1="108" x2={bx} y2="136" stroke="#ffffff" strokeWidth="3" />
      ))}
      <line x1="68" y1="108" x2="120" y2="108" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="184" y1="108" x2="236" y2="108" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Hanging fern basket gently swaying under porch roof */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '94px 64px' }}>
        <line x1="94" y1="64" x2="94" y2="78" stroke="#475569" strokeWidth="1.6" />
        <path d="M 84 78 A 10 8 0 0 0 104 78 Z" fill="#b47b4c" {...ST_THIN} />
        <circle cx="88" cy="76" r="5" fill="#16a34a" />
        <circle cx="94" cy="74" r="5.5" fill="#22c55e" />
        <circle cx="100" cy="76" r="5" fill="#16a34a" />
      </g>

      {/* Wooden porch deck + 3 welcoming front steps */}
      <rect x="58" y="136" width="188" height="10" rx="2" fill="#b47b4c" {...ST} />
      <rect x="118" y="146" width="68" height="8" rx="1.5" fill="#c99160" {...ST} />
      <rect x="112" y="154" width="80" height="8" rx="1.5" fill="#b47b4c" {...ST} />
      <rect x="106" y="162" width="92" height="8" rx="1.5" fill="#9a6438" {...ST} />
    </VocabSvgCanvas>
  ),

  roof: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={170} rx={94} ry={6} opacity={0.09} />
      {/* Muted lower house walls so focus stays 100% on the ROOF */}
      <rect x="78" y="102" width="148" height="64" rx="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" opacity="0.65" />
      <rect x="138" y="128" width="28" height="38" rx="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.6" opacity="0.65" />

      {/* Brick chimney on roof */}
      <rect x="194" y="34" width="22" height="40" rx="2" fill="#b91c1c" {...ST} />
      <rect x="191" y="30" width="28" height="6" rx="2" fill="#7f1d1d" {...ST_THIN} />

      {/* Bold gabled shingle ROOF (focal subject) */}
      <polygon points="56,106 152,28 248,106" fill="#ef4444" {...ST} />
      {/* Layered scalloped shingle rows */}
      <line x1="104" y1="67" x2="200" y2="67" stroke="#b91c1c" strokeWidth="2" />
      <line x1="82" y1="85" x2="222" y2="85" stroke="#b91c1c" strokeWidth="2" />
      {/* Roof ridge & eaves trim */}
      <polyline points="52,108 152,26 252,108" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="152" cy="78" r="11" fill="#bae6fd" {...ST} />

      {/* Focal highlight arrow pointing directly at the roof */}
      <DirectionArrow x1={38} y1={50} x2={92} y2={62} color="#285bcc" width={3.6} head={9} />
    </VocabSvgCanvas>
  ),

  door: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wall & baseboard */}
      <rect x="34" y="14" width="236" height="142" rx="6" fill="#e8eff8" />
      <rect x="34" y="148" width="236" height="8" fill="#ffffff" {...ST_THIN} />
      <GroundShadow cx={152} cy={168} rx={68} ry={7} opacity={0.12} />

      {/* Outer white door casing frame */}
      <rect x="104" y="22" width="96" height="134" rx="2" fill="#ffffff" {...ST} />
      {/* Warm sunlit interior doorway revealed behind slightly ajar door */}
      <rect x="112" y="30" width="80" height="126" fill="#fef08a" {...ST_THIN} />

      {/* Classic 6-panel royal-blue wooden door slightly ajar in perspective */}
      <polygon points="112,30 180,36 180,162 112,156" fill="#285bcc" {...ST} />
      {/* Door panels */}
      {[42, 78, 114].map((py) => (
        <g key={py}>
          <polygon points={`120,${py} 141,${py + 2} 141,${py + 24} 120,${py + 22}`} fill="#1d4ed8" {...ST_THIN} />
          <polygon points={`149,${py + 3} 170,${py + 5} 170,${py + 27} 149,${py + 25}`} fill="#1d4ed8" {...ST_THIN} />
        </g>
      ))}
      {/* Brass door handle & keyhole plate */}
      <rect x="168" y="94" width="6" height="16" rx="2" fill="#fbbf24" {...ST_THIN} />
      <line x1="171" y1="100" x2="160" y2="100" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />

      {/* Coir welcome mat in front */}
      <polygon points="104,162 200,162 208,174 96,174" fill="#d97706" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  stairs: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={96} ry={7} />
      {/* Solid side profile under-stair wall */}
      <polygon points="68,162 224,50 224,162" fill="#e2e8f0" {...ST} />

      {/* 6 crisp 3D wooden treads & white risers */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const sx = 68 + i * 26
        const sy = 144 - i * 18
        return (
          <g key={i}>
            {/* White vertical riser */}
            <rect x={sx} y={sy} width="26" height="18" fill="#ffffff" {...ST_THIN} />
            {/* Warm oak horizontal tread overhang */}
            <rect x={sx - 3} y={sy - 5} width="32" height="6" rx="2" fill="#b47b4c" {...ST} />
          </g>
        )
      })}
      {/* Top landing */}
      <rect x="221" y="45" width="30" height="6" rx="2" fill="#b47b4c" {...ST} />

      {/* Balusters, newel posts, and diagonal oak handrail */}
      {[82, 108, 134, 160, 186, 212].map((bx, i) => {
        const topY = 104 - i * 18
        const botY = 139 - i * 18
        return <line key={bx} x1={bx} y1={topY} x2={bx} y2={botY} stroke="#475569" strokeWidth="2.2" />
      })}
      <rect x="66" y="102" width="7" height="40" rx="2" fill="#85532c" {...ST_THIN} />
      <rect x="226" y="14" width="7" height="34" rx="2" fill="#85532c" {...ST_THIN} />
      <line x1="68" y1="106" x2="230" y2="18" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <line x1="68" y1="106" x2="230" y2="18" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 3: Furniture and storage
     ------------------------------------------------------------------------ */
  furniture: () => (
    <VocabSvgCanvas bg="#f6f8fc">
      {/* Collective showroom platform grouping movable furniture pieces */}
      <ellipse cx={152} cy={156} rx={124} ry={22} fill="#e2ecf9" stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 4" />

      {/* 1. Tall wooden floor lamp (back-left) */}
      <line x1="62" y1="54" x2="62" y2="148" stroke="#85532c" strokeWidth="3" />
      <ellipse cx="62" cy="148" rx="12" ry="4" fill="#85532c" {...ST_THIN} />
      <polygon points="48,54 76,54 70,34 54,34" fill="#fbbf24" {...ST} />

      {/* 2. Tall wooden chest/cabinet (back-right) */}
      <rect x="206" y="64" width="52" height="82" rx="4" fill="#b47b4c" {...ST} />
      <line x1="206" y1="90" x2="258" y2="90" {...ST_THIN} />
      <line x1="206" y1="116" x2="258" y2="116" {...ST_THIN} />
      <circle cx="232" cy="77" r="2.2" fill="#fef3c7" />
      <circle cx="232" cy="103" r="2.2" fill="#fef3c7" />
      <circle cx="232" cy="129" r="2.2" fill="#fef3c7" />

      {/* 3. Mid-century blue sofa (center) */}
      <rect x="84" y="86" width="108" height="34" rx="7" fill="#285bcc" {...ST} />
      <line x1="138" y1="86" x2="138" y2="120" {...ST_THIN} />
      <rect x="76" y="102" width="12" height="34" rx="4" fill="#1d4ed8" {...ST} />
      <rect x="188" y="102" width="12" height="34" rx="4" fill="#1d4ed8" {...ST} />
      <rect x="86" y="112" width="104" height="24" rx="5" fill="#3b82f6" {...ST} />
      <line x1="92" y1="136" x2="88" y2="148" stroke="#85532c" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="184" y1="136" x2="188" y2="148" stroke="#85532c" strokeWidth="3.2" strokeLinecap="round" />

      {/* 4. Round oak coffee table (front) */}
      <ellipse cx="144" cy="146" rx="34" ry="8" fill="#c99160" {...ST} />
      <line x1="122" y1="152" x2="118" y2="168" stroke="#85532c" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="166" y1="152" x2="170" y2="168" stroke="#85532c" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  armchair: () => (
    <VocabSvgCanvas bg="#fdf6f0">
      <GroundShadow cx={152} cy={166} rx={68} ry={8} />
      {/* Tapered wooden legs */}
      <line x1="108" y1="142" x2="100" y2="164" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <line x1="196" y1="142" x2="204" y2="164" stroke="#85532c" strokeWidth="5" strokeLinecap="round" />
      <line x1="120" y1="142" x2="116" y2="158" stroke="#5c381c" strokeWidth="4" strokeLinecap="round" />
      <line x1="184" y1="142" x2="188" y2="158" stroke="#5c381c" strokeWidth="4" strokeLinecap="round" />

      {/* Plush rounded wingback backrest with button tufting */}
      <rect x="104" y="34" width="96" height="84" rx="22" fill="#ea580c" {...ST} />
      <circle cx="136" cy="64" r="2.8" fill="#9a3412" />
      <circle cx="168" cy="64" r="2.8" fill="#9a3412" />
      <circle cx="152" cy="82" r="2.8" fill="#9a3412" />

      {/* Prominent rolled padded ARMRESTS on both left and right */}
      <path d="M 84 94 A 16 16 0 1 1 116 96 L 116 142 L 92 142 Z" fill="#f97316" {...ST} />
      <path d="M 188 96 A 16 16 0 1 1 220 94 L 212 142 L 188 142 Z" fill="#f97316" {...ST} />
      <circle cx="98" cy="94" r="8" fill="#fdba74" {...ST_THIN} />
      <circle cx="206" cy="94" r="8" fill="#fdba74" {...ST_THIN} />

      {/* Plump 1-person seat cushion & lower apron */}
      <rect x="112" y="104" width="80" height="24" rx="9" fill="#fb923c" {...ST} />
      <rect x="108" y="128" width="88" height="16" rx="4" fill="#c2410c" {...ST} />
    </VocabSvgCanvas>
  ),

  bed: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={98} ry={9} />
      {/* Arched oak headboard */}
      <path d="M 68 118 L 68 54 Q 152 34 236 54 L 236 118 Z" fill="#85532c" {...ST} />
      <path d="M 78 106 L 78 60 Q 152 44 226 60 L 226 106 Z" fill="#b47b4c" {...ST_THIN} />

      {/* Two fluffy white pillows */}
      <rect x="84" y="72" width="60" height="26" rx="9" fill="#ffffff" {...ST} />
      <rect x="160" y="72" width="60" height="26" rx="9" fill="#ffffff" {...ST} />

      {/* White mattress + folded sky-blue duvet blanket */}
      <rect x="64" y="92" width="176" height="50" rx="8" fill="#3b82f6" {...ST} />
      <rect x="64" y="92" width="176" height="15" rx="6" fill="#dbeafe" {...ST} />
      {/* Quilted stitching detail */}
      <line x1="112" y1="107" x2="112" y2="142" stroke="#1d4ed8" strokeWidth="1.6" strokeDasharray="4 4" />
      <line x1="152" y1="107" x2="152" y2="142" stroke="#1d4ed8" strokeWidth="1.6" strokeDasharray="4 4" />
      <line x1="192" y1="107" x2="192" y2="142" stroke="#1d4ed8" strokeWidth="1.6" strokeDasharray="4 4" />

      {/* Wooden bed frame & 4 bedposts */}
      <rect x="60" y="138" width="184" height="12" rx="3" fill="#85532c" {...ST} />
      <rect x="66" y="150" width="10" height="14" rx="2" fill="#85532c" {...ST} />
      <rect x="228" y="150" width="10" height="14" rx="2" fill="#85532c" {...ST} />
    </VocabSvgCanvas>
  ),

  'bedside table': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={182} cy={166} rx={58} ry={8} />
      {/* Contextual edge of the BED on the left (softly secondary) */}
      <g opacity="0.72">
        <rect x="0" y="46" width="96" height="108" rx="4" fill="#94a3b8" stroke="#64748b" strokeWidth="2" />
        <rect x="12" y="72" width="64" height="24" rx="8" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" />
        <rect x="0" y="92" width="104" height="58" rx="6" fill="#93c5fd" stroke="#475569" strokeWidth="2" />
      </g>

      {/* Focal BEDSIDE TABLE / Nightstand right beside the bed */}
      <rect x="128" y="88" width="96" height="62" rx="4" fill="#b47b4c" {...ST} />
      <rect x="124" y="82" width="104" height="8" rx="3" fill="#c99160" {...ST} />
      {/* Top drawer */}
      <rect x="136" y="96" width="80" height="20" rx="2" fill="#9a6438" {...ST_THIN} />
      <circle cx="176" cy="106" r="3" fill="#fbbf24" {...ST_THIN} />
      {/* Open lower cubby with bedtime book */}
      <rect x="136" y="122" width="80" height="22" rx="2" fill="#5c381c" {...ST_THIN} />
      <rect x="148" y="134" width="36" height="8" rx="2" fill="#ef4444" {...ST_THIN} />
      {/* Nightstand legs */}
      <line x1="138" y1="150" x2="134" y2="164" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="214" y1="150" x2="218" y2="164" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />

      {/* Bedside lamp & round alarm clock on top */}
      <rect x="148" y="68" width="10" height="14" rx="2" fill="#285bcc" {...ST_THIN} />
      <polygon points="138,68 168,68 162,48 144,48" fill="#fde68a" {...ST} />
      <circle cx="198" cy="72" r="10" fill="#ffffff" {...ST_THIN} />
      <polyline points="198,66 198,72 203,72" stroke="#1e2f47" strokeWidth="1.6" fill="none" />

      {/* Highlight arrow pointing to the bedside table */}
      <DirectionArrow x1={276} y1={116} x2={236} y2={116} color="#285bcc" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  bookcase: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={172} rx={68} ry={7} />
      {/* Tall open-front walnut bookcase */}
      <rect x="92" y="18" width="120" height="150" rx="4" fill="#85532c" {...ST} />
      <rect x="88" y="14" width="128" height="7" rx="3" fill="#b47b4c" {...ST} />

      {/* 4 open shelves packed with colorful hardcover books */}
      {[0, 1, 2, 3].map((row) => {
        const sy = 26 + row * 35
        return (
          <g key={row}>
            <rect x="98" y={sy} width="108" height="29" fill="#5c381c" />
            <line x1="94" y1={sy + 30} x2="210" y2={sy + 30} stroke="#b47b4c" strokeWidth="3.5" />
            <rect x="102" y={sy + 5} width="10" height="24" rx="1.5" fill="#ef4444" {...ST_THIN} />
            <rect x="113" y={sy + 3} width="11" height="26" rx="1.5" fill="#3b82f6" {...ST_THIN} />
            <rect x="125" y={sy + 7} width="9" height="22" rx="1.5" fill="#fbbf24" {...ST_THIN} />
            <rect x="135" y={sy + 4} width="12" height="25" rx="1.5" fill="#10b981" {...ST_THIN} />
            {row % 2 === 0 ? (
              <g>
                <rect x="150" y={sy + 6} width="10" height="23" rx="1.5" fill="#8b5cf6" {...ST_THIN} />
                <rect x="164" y={sy + 6} width="10" height="23" rx="1.5" transform={`rotate(16 169 ${sy + 18})`} fill="#f97316" {...ST_THIN} />
                <circle cx="192" cy={sy + 20} r="7" fill="#38bdf8" {...ST_THIN} />
              </g>
            ) : (
              <g>
                <rect x="164" y={sy + 21} width="28" height="8" rx="1.5" fill="#ec4899" {...ST_THIN} />
                <rect x="166" y={sy + 13} width="24" height="8" rx="1.5" fill="#eab308" {...ST_THIN} />
                <rect x="194" y={sy + 5} width="9" height="24" rx="1.5" fill="#06b6d4" {...ST_THIN} />
              </g>
            )}
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  cabinet: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={84} ry={8} />
      {/* Tapered feet */}
      <line x1="84" y1="150" x2="80" y2="164" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="220" y1="150" x2="224" y2="164" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />

      {/* Multipurpose waist-high cabinet with top drawers & compartment doors */}
      <rect x="72" y="50" width="160" height="100" rx="4" fill="#334155" {...ST} />
      <rect x="68" y="44" width="168" height="8" rx="3" fill="#b47b4c" {...ST} />

      {/* Two top utility drawers */}
      <rect x="80" y="58" width="70" height="20" rx="2" fill="#475569" {...ST_THIN} />
      <rect x="154" y="58" width="70" height="20" rx="2" fill="#475569" {...ST_THIN} />
      <line x1="108" y1="68" x2="122" y2="68" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="182" y1="68" x2="196" y2="68" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />

      {/* Left closed paneled cabinet door */}
      <rect x="80" y="84" width="70" height="58" rx="2" fill="#475569" {...ST_THIN} />
      <rect x="88" y="92" width="54" height="42" rx="1" fill="#334155" {...ST_THIN} />
      <circle cx="143" cy="113" r="2.5" fill="#fbbf24" />

      {/* Right open cabinet compartment showing organized shelf dividers & boxes */}
      <rect x="154" y="84" width="70" height="58" rx="2" fill="#1e293b" {...ST_THIN} />
      <line x1="154" y1="113" x2="224" y2="113" stroke="#94a3b8" strokeWidth="2.2" />
      <rect x="162" y="93" width="22" height="18" rx="2" fill="#fbbf24" {...ST_THIN} />
      <rect x="188" y="95" width="24" height="16" rx="2" fill="#38bdf8" {...ST_THIN} />
      <rect x="164" y="120" width="48" height="18" rx="2" fill="#e2e8f0" {...ST_THIN} />
      {/* Open door leaf swung to the right */}
      <polygon points="224,84 252,92 252,150 224,142" fill="#64748b" {...ST} />
      <circle cx="230" cy="116" r="2.2" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  chair: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={46} ry={7} />
      {/* Classic armless 4-legged wooden chair in 3/4 view */}
      {/* Back legs & upright posts */}
      <line x1="120" y1="30" x2="120" y2="158" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="176" y1="26" x2="176" y2="152" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" />
      {/* Curved top backrest & vertical spindles */}
      <path d="M 118 34 Q 148 24 178 30 L 178 44 Q 148 36 118 48 Z" fill="#b47b4c" {...ST} />
      <line x1="134" y1="44" x2="134" y2="96" stroke="#85532c" strokeWidth="3" />
      <line x1="148" y1="41" x2="148" y2="94" stroke="#85532c" strokeWidth="3" />
      <line x1="162" y1="39" x2="162" y2="92" stroke="#85532c" strokeWidth="3" />

      {/* Contoured armless seat */}
      <polygon points="116,96 176,90 198,106 136,114" fill="#c99160" {...ST} />
      <polygon points="116,96 136,114 136,120 116,102" fill="#9a6438" {...ST_THIN} />
      <polygon points="136,114 198,106 198,112 136,120" fill="#85532c" {...ST_THIN} />

      {/* Front legs & stretcher rail */}
      <line x1="138" y1="118" x2="138" y2="168" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="194" y1="110" x2="194" y2="160" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="138" y1="142" x2="194" y2="134" stroke="#85532c" strokeWidth="3" />
      <line x1="120" y1="134" x2="138" y2="142" stroke="#85532c" strokeWidth="3" />
    </VocabSvgCanvas>
  ),

  'chest of drawers': () => (
    <VocabSvgCanvas bg="#faf7f2">
      <GroundShadow cx={152} cy={170} rx={64} ry={7} />
      {/* Tall vertical 5-drawer wooden bureau (no mirror) */}
      <rect x="96" y="22" width="112" height="142" rx="4" fill="#b47b4c" {...ST} />
      <rect x="92" y="16" width="120" height="8" rx="3" fill="#c99160" {...ST} />
      <rect x="102" y="164" width="10" height="8" rx="2" fill="#85532c" {...ST_THIN} />
      <rect x="192" y="164" width="10" height="8" rx="2" fill="#85532c" {...ST_THIN} />

      {/* Drawers 1, 2, 4, 5 closed */}
      {[28, 54, 110, 136].map((dy) => (
        <g key={dy}>
          <rect x="104" y={dy} width="96" height="22" rx="2" fill="#9a6438" {...ST_THIN} />
          <circle cx="126" cy={dy + 11} r="2.8" fill="#fbbf24" {...ST_THIN} />
          <circle cx="178" cy={dy + 11} r="2.8" fill="#fbbf24" {...ST_THIN} />
        </g>
      ))}

      {/* Middle 3rd drawer pulled open showing folded sweaters inside */}
      <rect x="104" y="80" width="96" height="22" fill="#5c381c" {...ST_THIN} />
      <polygon points="96,90 208,90 202,80 102,80" fill="#93c5fd" {...ST_THIN} />
      <polygon points="152,90 208,90 202,80 152,80" fill="#fda4af" {...ST_THIN} />
      <rect x="94" y="88" width="116" height="22" rx="2" fill="#c99160" {...ST} />
      <circle cx="122" cy="99" r="3" fill="#fbbf24" {...ST_THIN} />
      <circle cx="182" cy="99" r="3" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  closet: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wall surrounding built-in clothes closet */}
      <rect x="24" y="12" width="256" height="156" rx="6" fill="#e2ecf9" />
      <GroundShadow cx={152} cy={172} rx={94} ry={6} />

      {/* Recessed built-in closet interior */}
      <rect x="78" y="22" width="148" height="146" fill="#f8fafc" {...ST} />
      {/* Upper shelf with storage boxes */}
      <line x1="78" y1="50" x2="226" y2="50" stroke="#b47b4c" strokeWidth="4" />
      <rect x="102" y="30" width="32" height="18" rx="2" fill="#f59e0b" {...ST_THIN} />
      <rect x="156" y="32" width="36" height="16" rx="2" fill="#38bdf8" {...ST_THIN} />

      {/* Chrome clothes rod + hanging garments */}
      <line x1="78" y1="62" x2="226" y2="62" stroke="#64748b" strokeWidth="3.2" />
      {[114, 146, 178].map((hx, idx) => (
        <g key={hx}>
          <path d={`M ${hx} 62 L ${hx - 10} 72 L ${hx + 10} 72 Z`} stroke="#475569" strokeWidth="1.8" fill="none" />
          <path
            d={`M ${hx - 13} 72 L ${hx + 13} 72 L ${hx + 16} 122 L ${hx - 16} 122 Z`}
            fill={idx === 0 ? '#285bcc' : idx === 1 ? '#fb7185' : '#10b981'}
            {...ST_THIN}
          />
        </g>
      ))}

      {/* Pairs of shoes lined up on closet floor */}
      <ellipse cx="118" cy="158" rx="9" ry="5" fill="#85532c" {...ST_THIN} />
      <ellipse cx="136" cy="158" rx="9" ry="5" fill="#85532c" {...ST_THIN} />
      <ellipse cx="168" cy="158" rx="9" ry="5" fill="#ef4444" {...ST_THIN} />
      <ellipse cx="186" cy="158" rx="9" ry="5" fill="#ef4444" {...ST_THIN} />

      {/* White bi-fold closet doors folded open on left & right */}
      <polygon points="78,22 96,28 96,162 78,168" fill="#ffffff" {...ST} />
      <polygon points="226,22 208,28 208,162 226,168" fill="#ffffff" {...ST} />
    </VocabSvgCanvas>
  ),

  'couch / sofa': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={160} rx={114} ry={9} />
      {/* Wooden block feet */}
      <rect x="54" y="144" width="10" height="12" rx="2" fill="#85532c" {...ST_THIN} />
      <rect x="240" y="144" width="10" height="12" rx="2" fill="#85532c" {...ST_THIN} />

      {/* Long 3-seater upholstered sofa back cushions */}
      <rect x="52" y="60" width="66" height="52" rx="10" fill="#285bcc" {...ST} />
      <rect x="119" y="60" width="66" height="52" rx="10" fill="#285bcc" {...ST} />
      <rect x="186" y="60" width="66" height="52" rx="10" fill="#285bcc" {...ST} />

      {/* Left & right armrests */}
      <rect x="36" y="88" width="22" height="56" rx="8" fill="#1d4ed8" {...ST} />
      <rect x="246" y="88" width="22" height="56" rx="8" fill="#1d4ed8" {...ST} />

      {/* Accent throw pillows */}
      <rect x="58" y="78" width="24" height="24" rx="5" transform="rotate(-12 70 90)" fill="#fbbf24" {...ST_THIN} />
      <rect x="222" y="78" width="24" height="24" rx="5" transform="rotate(12 234 90)" fill="#fb7185" {...ST_THIN} />

      {/* 3 seat cushions & lower base frame */}
      <rect x="56" y="102" width="64" height="22" rx="6" fill="#3b82f6" {...ST} />
      <rect x="120" y="102" width="64" height="22" rx="6" fill="#3b82f6" {...ST} />
      <rect x="184" y="102" width="64" height="22" rx="6" fill="#3b82f6" {...ST} />
      <rect x="46" y="124" width="212" height="20" rx="5" fill="#1e40af" {...ST} />
    </VocabSvgCanvas>
  ),

  cupboard: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={78} ry={7} />
      {/* Kitchen dish cupboard (食器だな) */}
      <rect x="82" y="22" width="140" height="144" rx="4" fill="#fef8ec" {...ST} />
      <rect x="78" y="16" width="148" height="8" rx="3" fill="#b47b4c" {...ST} />

      {/* Upper open cupboard shelves displaying stacked plates, bowls & cups */}
      <rect x="90" y="30" width="124" height="68" fill="#dbeafe" {...ST_THIN} />
      <line x1="90" y1="64" x2="214" y2="64" stroke="#b47b4c" strokeWidth="3" />
      {/* Top shelf: teacups & bowls */}
      {[106, 130, 154].map((cx) => (
        <path key={cx} d={`M ${cx - 8} 48 L ${cx + 8} 48 Q ${cx + 7} 61 ${cx} 61 Q ${cx - 7} 61 ${cx - 8} 48 Z`} fill="#ffffff" {...ST_THIN} />
      ))}
      <path d="M 176 46 L 204 46 Q 200 61 190 61 Q 180 61 176 46 Z" fill="#fb7185" {...ST_THIN} />
      {/* Second shelf: stacked dinner plates & glasses */}
      {[0, 1, 2, 3].map((p) => (
        <rect key={p} x="102" y={90 - p * 4} width="38" height="4" rx="2" fill="#ffffff" {...ST_THIN} />
      ))}
      <rect x="158" y="76" width="12" height="18" rx="2" fill="#bae6fd" {...ST_THIN} />
      <rect x="176" y="76" width="12" height="18" rx="2" fill="#bae6fd" {...ST_THIN} />
      <rect x="194" y="76" width="12" height="18" rx="2" fill="#bae6fd" {...ST_THIN} />

      {/* Open upper cupboard doors swung outward left & right */}
      <polygon points="82,28 52,36 52,102 82,98" fill="#ffffff" {...ST} />
      <polygon points="222,28 252,36 252,102 222,98" fill="#ffffff" {...ST} />
      <circle cx="75" cy="66" r="2.2" fill="#b47b4c" />
      <circle cx="229" cy="66" r="2.2" fill="#b47b4c" />

      {/* Lower solid cupboard doors */}
      <rect x="90" y="106" width="60" height="52" rx="2" fill="#ffffff" {...ST_THIN} />
      <rect x="154" y="106" width="60" height="52" rx="2" fill="#ffffff" {...ST_THIN} />
      <circle cx="143" cy="132" r="2.5" fill="#b47b4c" />
      <circle cx="161" cy="132" r="2.5" fill="#b47b4c" />
    </VocabSvgCanvas>
  ),

  cushion: () => (
    <VocabSvgCanvas bg="#fef8f4">
      <GroundShadow cx={152} cy={158} rx={64} ry={10} />
      {/* Corner tassels */}
      <circle cx="92" cy="44" r="6" fill="#f59e0b" {...ST_THIN} />
      <circle cx="212" cy="44" r="6" fill="#f59e0b" {...ST_THIN} />
      <circle cx="88" cy="146" r="6" fill="#f59e0b" {...ST_THIN} />
      <circle cx="216" cy="146" r="6" fill="#f59e0b" {...ST_THIN} />

      {/* Plump pinched-corner square cushion */}
      <path
        d="M 94 46 Q 152 56 210 46 Q 200 96 214 144 Q 152 134 90 144 Q 104 96 94 46 Z"
        fill="#fb7185"
        {...ST}
      />
      {/* Quilted diamond pattern & central button */}
      <polygon points="152,62 186,95 152,128 118,95" fill="#fda4af" {...ST_THIN} />
      <line x1="112" y1="64" x2="152" y2="95" stroke="#be123c" strokeWidth="1.5" opacity="0.5" />
      <line x1="192" y1="64" x2="152" y2="95" stroke="#be123c" strokeWidth="1.5" opacity="0.5" />
      <line x1="112" y1="126" x2="152" y2="95" stroke="#be123c" strokeWidth="1.5" opacity="0.5" />
      <line x1="192" y1="126" x2="152" y2="95" stroke="#be123c" strokeWidth="1.5" opacity="0.5" />
      <circle cx="152" cy="95" r="7" fill="#fef08a" {...ST} />
    </VocabSvgCanvas>
  ),

  desk: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={102} ry={8} />
      {/* Writing/work desk with kneehole leg space & drawer pedestal */}
      {/* Left legs */}
      <rect x="62" y="88" width="9" height="76" rx="2" fill="#85532c" {...ST} />
      <rect x="78" y="88" width="7" height="66" rx="2" fill="#5c381c" />

      {/* Under-top center pencil drawer */}
      <rect x="72" y="88" width="96" height="16" fill="#9a6438" {...ST} />
      <line x1="112" y1="96" x2="128" y2="96" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />

      {/* Right 3-drawer storage pedestal */}
      <rect x="168" y="88" width="72" height="76" rx="2" fill="#b47b4c" {...ST} />
      {[92, 116, 140].map((dy) => (
        <g key={dy}>
          <rect x="174" y={dy} width="60" height="20" rx="2" fill="#9a6438" {...ST_THIN} />
          <line x1="198" y1={dy + 10} x2="210" y2={dy + 10} stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}

      {/* Wide wooden desktop */}
      <polygon points="52,88 252,88 240,76 64,76" fill="#c99160" {...ST} />
      <rect x="52" y="84" width="200" height="6" rx="2" fill="#b47b4c" {...ST} />

      {/* Open laptop & pencil cup on desktop */}
      <polygon points="104,80 148,80 154,54 110,54" fill="#334155" {...ST_THIN} />
      <polygon points="108,77 145,77 150,57 113,57" fill="#bae6fd" />
      <rect x="96" y="80" width="54" height="4" rx="2" fill="#94a3b8" {...ST_THIN} />
      {/* Pencil cup */}
      <rect x="196" y="64" width="14" height="18" rx="2" fill="#285bcc" {...ST_THIN} />
      <line x1="200" y1="64" x2="197" y2="52" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="206" y1="64" x2="209" y2="54" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  dresser: () => (
    <VocabSvgCanvas bg="#fdf8f6">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />
      {/* Attached arched vanity mirror mounted on top of bedroom dresser */}
      <path d="M 106 88 L 106 34 Q 152 16 198 34 L 198 88 Z" fill="#85532c" {...ST} />
      <path d="M 114 84 L 114 38 Q 152 24 190 38 L 190 84 Z" fill="#bae6fd" {...ST_THIN} />
      {/* Mirror reflection streaks */}
      <line x1="126" y1="68" x2="150" y2="40" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <line x1="140" y1="72" x2="160" y2="48" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Perfume bottle on dresser top */}
      <rect x="82" y="74" width="12" height="14" rx="3" fill="#f472b6" {...ST_THIN} />
      <circle cx="88" cy="71" r="3" fill="#fbbf24" {...ST_THIN} />

      {/* Wide 6-drawer bedroom dresser (2 columns x 3 rows) */}
      <rect x="68" y="88" width="168" height="74" rx="4" fill="#b47b4c" {...ST} />
      <rect x="64" y="84" width="176" height="6" rx="2" fill="#c99160" {...ST} />
      {[94, 116, 138].map((dy) => (
        <g key={dy}>
          <rect x="74" y={dy} width="76" height="18" rx="2" fill="#9a6438" {...ST_THIN} />
          <rect x="154" y={dy} width="76" height="18" rx="2" fill="#9a6438" {...ST_THIN} />
          <circle cx="112" cy={dy + 9} r="2.5" fill="#fbbf24" />
          <circle cx="192" cy={dy + 9} r="2.5" fill="#fbbf24" />
        </g>
      ))}
      <rect x="76" y="162" width="10" height="8" rx="2" fill="#85532c" {...ST_THIN} />
      <rect x="218" y="162" width="10" height="8" rx="2" fill="#85532c" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  rug: () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Subtle hardwood floor planks underneath */}
      {[42, 78, 114, 150].map((fy) => (
        <line key={fy} x1="16" y1={fy} x2="288" y2={fy} stroke="#e2e8f0" strokeWidth="1.6" />
      ))}

      {/* Knotted fringe tassels on left & right ends */}
      {[68, 80, 92, 104, 116, 128, 140].map((ty, idx) => {
        const lx = 66 - idx * 3.8
        const rx = 238 + idx * 3.8
        return (
          <g key={ty}>
            <line x1={lx} y1={ty} x2={lx - 12} y2={ty + 2} stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
            <line x1={rx} y1={ty} x2={rx + 12} y2={ty + 2} stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        )
      })}

      {/* Perspective woven area rug */}
      <polygon points="68,60 236,60 264,148 40,148" fill="#dc2626" {...ST} />
      {/* Cream & navy inner ornamental border */}
      <polygon points="80,68 224,68 246,138 58,138" fill="#fef3c7" {...ST_THIN} />
      <polygon points="90,75 214,75 232,130 72,130" fill="#1e3a8a" {...ST_THIN} />
      {/* Geometric central medallion */}
      <polygon points="152,82 192,102 152,124 112,102" fill="#f59e0b" {...ST_THIN} />
      <polygon points="152,91 172,102 152,114 132,102" fill="#fef3c7" />
    </VocabSvgCanvas>
  ),

  table: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={98} ry={9} />
      {/* Back legs in darker oak depth */}
      <rect x="82" y="88" width="9" height="62" rx="2" fill="#5c381c" {...ST_THIN} />
      <rect x="214" y="88" width="9" height="62" rx="2" fill="#5c381c" {...ST_THIN} />

      {/* Under-table apron frame */}
      <polygon points="62,98 242,98 242,108 62,108" fill="#85532c" {...ST_THIN} />

      {/* Front legs */}
      <rect x="60" y="98" width="11" height="66" rx="2" fill="#9a6438" {...ST} />
      <rect x="233" y="98" width="11" height="66" rx="2" fill="#9a6438" {...ST} />

      {/* Clean 3/4 perspective wooden tabletop */}
      <polygon points="74,66 230,66 256,96 48,96" fill="#c99160" {...ST} />
      <rect x="48" y="94" width="208" height="8" rx="2" fill="#b47b4c" {...ST} />
      {/* Subtle wood grain sheen */}
      <line x1="94" y1="76" x2="164" y2="76" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <line x1="136" y1="85" x2="216" y2="85" stroke="#fde68a" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 4: Household fixtures, appliances, and objects
     ------------------------------------------------------------------------ */
  bath: () => (
    <VocabSvgCanvas bg="#eef8ff">
      <GroundShadow cx={152} cy={168} rx={94} ry={8} />
      {/* Rising warm bath steam wisps */}
      <path d="M 104 68 Q 98 52 106 38" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 152 62 Q 158 46 150 32" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-steam-2" />
      <path d="M 196 68 Q 190 52 198 38" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-steam" />

      {/* Chrome bath faucet */}
      <path d="M 76 96 L 76 74 A 8 8 0 0 1 92 74 L 92 82" stroke="#64748b" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Fluffy soap bubbles brimming across the warm bath */}
      <g fill="#ffffff" {...ST_THIN}>
        <circle cx="92" cy="94" r="11" />
        <circle cx="110" cy="88" r="14" />
        <circle cx="132" cy="92" r="12" />
        <circle cx="154" cy="90" r="13" />
        <circle cx="178" cy="93" r="11" />
        <circle cx="204" cy="90" r="13" />
        <circle cx="222" cy="95" r="10" />
      </g>

      {/* Cheerful yellow rubber duck floating on bathwater */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="186" cy="88" rx="12" ry="8" fill="#fbbf24" {...ST_THIN} />
        <circle cx="193" cy="78" r="7" fill="#fbbf24" {...ST_THIN} />
        <polygon points="199,77 205,79 199,81" fill="#f97316" />
        <circle cx="195" cy="77" r="1.4" fill="#1e2f47" />
      </g>

      {/* Warm turquoise bathwater surface + porcelain tub */}
      <ellipse cx="152" cy="100" rx="84" ry="8" fill="#38bdf8" />
      <path d="M 62 100 L 242 100 Q 236 154 202 158 L 102 158 Q 68 154 62 100 Z" fill="#ffffff" {...ST} />
      <rect x="56" y="95" width="192" height="9" rx="4.5" fill="#f8fafc" {...ST} />
    </VocabSvgCanvas>
  ),

  bathtub: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={94} ry={8} />
      {/* Tall freestanding chrome floor-mounted mixer tap */}
      <line x1="68" y1="60" x2="68" y2="162" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <path d="M 68 60 A 12 12 0 0 1 92 60 L 92 70" stroke="#64748b" strokeWidth="4" fill="none" strokeLinecap="round" />
      <line x1="60" y1="84" x2="76" y2="84" stroke="#475569" strokeWidth="3" strokeLinecap="round" />

      {/* Empty sculpted freestanding clawfoot BATHTUB fixture */}
      {/* Inner porcelain rim depth showing empty dry tub */}
      <ellipse cx="156" cy="96" rx="82" ry="13" fill="#e2ecf9" {...ST} />
      <ellipse cx="156" cy="98" rx="72" ry="9" fill="#cbd5e1" />

      {/* Sculpted outer porcelain basin */}
      <path d="M 74 96 Q 78 152 114 156 L 198 156 Q 234 152 238 96 Q 156 112 74 96 Z" fill="#ffffff" {...ST} />
      {/* Rolled rim highlight */}
      <path d="M 72 95 Q 156 111 240 95" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" fill="none" />
      <path d="M 72 95 Q 156 111 240 95" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* Ornate gold/brass claw feet */}
      <path d="M 108 154 Q 104 166 96 166" stroke="#d97706" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M 204 154 Q 208 166 216 166" stroke="#d97706" strokeWidth="5" strokeLinecap="round" fill="none" />
      <StarFourPoint cx={212} cy={122} r={6} fill="#bae6fd" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  bin: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={52} ry={7} />
      {/* Sleek lidded household pedal bin */}
      {/* Cylindrical teal/slate body */}
      <path d="M 112 64 L 192 64 L 186 162 Q 152 168 118 162 Z" fill="#0d9488" {...ST} />
      {/* Specular vertical highlight */}
      <line x1="126" y1="74" x2="130" y2="154" stroke="#5eead4" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
      {/* Side handle */}
      <path d="M 192 80 L 200 80 L 200 96 L 190 96" stroke="#1e2f47" strokeWidth="2.4" fill="none" strokeLinejoin="round" />

      {/* Foot pedal at bottom */}
      <rect x="140" y="156" width="24" height="8" rx="3" fill="#334155" {...ST_THIN} />

      {/* Hinged domed lid tilted partway open */}
      <g transform="rotate(-18 114 62)">
        <path d="M 110 62 A 42 20 0 0 1 194 62 Z" fill="#14b8a6" {...ST} />
        <rect x="144" y="40" width="16" height="5" rx="2" fill="#1e2f47" />
      </g>

      {/* Crumpled paper ball dropping into the bin */}
      <g className="vv-box vv-anim-bounce">
        <polygon points="164,36 174,32 180,40 174,48 162,45" fill="#fef3c7" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  dishwasher: () => (
    <VocabSvgCanvas bg="#f0f7ff">
      <GroundShadow cx={152} cy={172} rx={78} ry={8} />
      {/* Stainless built-in dishwasher cabinet */}
      <rect x="92" y="24" width="120" height="122" rx="4" fill="#cbd5e1" {...ST} />
      {/* Top control panel with cycle dial & status LEDs */}
      <rect x="92" y="24" width="120" height="20" rx="4" fill="#334155" {...ST} />
      <circle cx="110" cy="34" r="3" fill="#4ade80" />
      <circle cx="122" cy="34" r="3" fill="#38bdf8" />
      <circle cx="192" cy="34" r="5" fill="#94a3b8" {...ST_THIN} />

      {/* Open aqua tub interior */}
      <rect x="100" y="48" width="104" height="90" fill="#bae6fd" {...ST_THIN} />

      {/* Upper rack with clean blue glasses & bowls */}
      <rect x="108" y="60" width="16" height="18" rx="2" fill="#38bdf8" {...ST_THIN} />
      <rect x="128" y="60" width="16" height="18" rx="2" fill="#38bdf8" {...ST_THIN} />
      <path d="M 154 64 L 188 64 Q 184 78 171 78 Q 158 78 154 64 Z" fill="#ffffff" {...ST_THIN} />
      <line x1="102" y1="80" x2="202" y2="80" stroke="#475569" strokeWidth="2.4" />

      {/* Lower pulled-out wire rack loaded with upright white plates */}
      {[114, 128, 142, 156, 170, 184].map((px) => (
        <ellipse key={px} cx={px} cy="112" rx="5" ry="16" fill="#ffffff" {...ST_THIN} />
      ))}
      <rect x="102" y="118" width="100" height="12" rx="2" fill="none" stroke="#475569" strokeWidth="2.2" />

      {/* Open front door folded down in perspective */}
      <polygon points="92,138 212,138 232,168 72,168" fill="#e2e8f0" {...ST} />
      <rect x="132" y="150" width="40" height="8" rx="2" fill="#94a3b8" {...ST_THIN} />

      {/* Clean dish sparkles */}
      <StarFourPoint cx={148} cy={56} r={6} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={194} cy={96} r={6} fill="#fef08a" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  freezer: () => (
    <VocabSvgCanvas bg="#eaf6ff">
      <GroundShadow cx={144} cy={170} rx={78} ry={7} />
      {/* Upright insulated freezer cabinet */}
      <rect x="76" y="24" width="112" height="142" rx="6" fill="#f8fafc" {...ST} />
      {/* Icy arctic-blue interior */}
      <rect x="84" y="32" width="96" height="126" rx="3" fill="#bae6fd" {...ST_THIN} />
      {/* Frosty shelves */}
      <line x1="84" y1="74" x2="180" y2="74" stroke="#ffffff" strokeWidth="4" />
      <line x1="84" y1="116" x2="180" y2="116" stroke="#ffffff" strokeWidth="4" />

      {/* Ice cube tray + frozen packages + popsicles */}
      <g>
        {[94, 108, 122].map((ix) => (
          <rect key={ix} x={ix} y="56" width="11" height="11" rx="2" fill="#e0f2fe" {...ST_THIN} />
        ))}
        <rect x="90" y="65" width="48" height="6" rx="2" fill="#0284c7" {...ST_THIN} />
        {/* Frozen box & popsicles on middle shelf */}
        <rect x="94" y="92" width="38" height="20" rx="2" fill="#38bdf8" {...ST_THIN} />
        <rect x="148" y="88" width="10" height="18" rx="5" fill="#fb7185" {...ST_THIN} />
        <line x1="153" y1="106" x2="153" y2="113" stroke="#b47b4c" strokeWidth="2.4" />
        <rect x="162" y="88" width="10" height="18" rx="5" fill="#fbbf24" {...ST_THIN} />
        <line x1="167" y1="106" x2="167" y2="113" stroke="#b47b4c" strokeWidth="2.4" />
        {/* Bottom frozen drawer */}
        <rect x="90" y="124" width="84" height="28" rx="3" fill="#e0f2fe" {...ST_THIN} />
      </g>

      {/* Open insulated freezer door swung right + spinning crystal snowflake */}
      <polygon points="188,24 238,38 238,154 188,166" fill="#ffffff" {...ST} />
      <line x1="230" y1="74" x2="230" y2="114" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />

      {/* Frost mist & crystal snowflake emblem */}
      <path d="M 72 98 Q 58 92 62 80" stroke="#7dd3fc" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-steam" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '50px 56px' }}>
        {[0, 60, 120].map((deg) => (
          <line
            key={deg}
            x1="50"
            y1="38"
            x2="50"
            y2="74"
            transform={`rotate(${deg} 50 56)`}
            stroke="#0284c7"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  lamp: () => (
    <VocabSvgCanvas bg="#f8f6f0">
      <GroundShadow cx={152} cy={166} rx={52} ry={8} />
      {/* Soft warm downward illumination cone */}
      <polygon points="112,92 192,92 224,166 80,166" fill="#fef08a" opacity="0.42" />

      {/* Turned ceramic base & brass stem */}
      <ellipse cx="152" cy="160" rx="28" ry="7" fill="#1e2f47" />
      <path d="M 134 158 Q 130 126 146 114 L 158 114 Q 174 126 170 158 Z" fill="#285bcc" {...ST} />
      <path d="M 140 148 Q 138 130 148 122" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <rect x="148" y="90" width="8" height="26" fill="#fbbf24" {...ST_THIN} />

      {/* Pull-chain switch */}
      <line x1="166" y1="92" x2="166" y2="112" stroke="#b45309" strokeWidth="1.8" strokeDasharray="2 2" />
      <circle cx="166" cy="114" r="3" fill="#fbbf24" {...ST_THIN} />

      {/* Pleated warm lampshade */}
      <polygon points="104,92 200,92 180,38 124,38" fill="#fde68a" {...ST} />
      <line x1="136" y1="38" x2="122" y2="92" stroke="#f59e0b" strokeWidth="1.5" opacity="0.55" />
      <line x1="152" y1="38" x2="152" y2="92" stroke="#f59e0b" strokeWidth="1.5" opacity="0.55" />
      <line x1="168" y1="38" x2="182" y2="92" stroke="#f59e0b" strokeWidth="1.5" opacity="0.55" />
      <ellipse cx="152" cy="38" rx="28" ry="4" fill="#fef9c3" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  light: () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Radiant room illumination cone & concentric warm halos */}
      <polygon points="152,66 36,192 268,192" fill="#fde68a" opacity="0.16" />
      <circle cx="152" cy="88" r="52" fill="#fbbf24" opacity="0.22" className="vv-box vv-anim-dawn-glow" />
      <circle cx="152" cy="88" r="32" fill="#fef08a" opacity="0.38" />

      {/* Pulsing light rays */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 88px' }}>
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg) => {
          const rad = (deg * Math.PI) / 180
          const x1 = 152 + Math.cos(rad) * 28
          const y1 = 88 + Math.sin(rad) * 28
          const x2 = 152 + Math.cos(rad) * 44
          const y2 = 88 + Math.sin(rad) * 44
          return (
            <line
              key={deg}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke="#fde047"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )
        })}
      </g>

      {/* Ceiling canopy, pendant cord & socket */}
      <path d="M 136 0 L 168 0 L 162 12 L 142 12 Z" fill="#94a3b8" {...ST_THIN} />
      <line x1="152" y1="12" x2="152" y2="54" stroke="#cbd5e1" strokeWidth="2.8" />
      <rect x="143" y="54" width="18" height="14" rx="3" fill="#fbbf24" {...ST} />

      {/* Bright glowing bulb */}
      <path d="M 143 68 C 128 76 130 108 152 108 C 174 108 176 76 161 68 Z" fill="#fef9c3" stroke="#f59e0b" strokeWidth="2.4" />
      <path d="M 146 68 L 148 86 L 152 80 L 156 86 L 158 68" stroke="#f59e0b" strokeWidth="2" fill="none" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'refrigerator / fridge (short form)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={172} rx={80} ry={7} />
      {/* Tall two-door kitchen refrigerator */}
      <rect x="84" y="18" width="108" height="150" rx="6" fill="#e2e8f0" {...ST} />

      {/* Top closed freezer door with magnets & pinned note */}
      <rect x="84" y="18" width="108" height="46" rx="6" fill="#cbd5e1" {...ST} />
      <line x1="94" y1="30" x2="94" y2="54" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="144" y="28" width="22" height="24" rx="2" fill="#fef08a" {...ST_THIN} />
      <circle cx="155" cy="30" r="3" fill="#ef4444" />
      <circle cx="126" cy="40" r="4" fill="#3b82f6" />

      {/* Open lit main refrigerator compartment */}
      <rect x="92" y="70" width="92" height="92" rx="2" fill="#fffbeb" {...ST_THIN} />
      <line x1="92" y1="100" x2="184" y2="100" stroke="#93c5fd" strokeWidth="2.8" />
      <line x1="92" y1="130" x2="184" y2="130" stroke="#93c5fd" strokeWidth="2.8" />

      {/* Chilled groceries inside: milk, orange juice, apples, crisper greens */}
      {/* Milk carton & juice */}
      <path d="M 102 100 L 102 80 L 110 74 L 118 80 L 118 100 Z" fill="#dbeafe" {...ST_THIN} />
      <rect x="126" y="78" width="14" height="22" rx="3" fill="#fb923c" {...ST_THIN} />
      {/* Bowl of red apples on middle shelf */}
      <circle cx="114" cy="120" r="6" fill="#ef4444" />
      <circle cx="126" cy="120" r="6" fill="#ef4444" />
      <path d="M 104 120 L 136 120 Q 132 129 120 129 Q 108 129 104 120 Z" fill="#ffffff" {...ST_THIN} />
      <rect x="148" y="114" width="24" height="14" rx="2" fill="#fde047" {...ST_THIN} />
      {/* Bottom crisper drawer with fresh greens */}
      <circle cx="118" cy="144" r="9" fill="#22c55e" />
      <circle cx="136" cy="146" r="8" fill="#16a34a" />
      <rect x="98" y="136" width="80" height="22" rx="2" fill="#bae6fd" opacity="0.65" {...ST_THIN} />

      {/* Open fridge door swung right with door shelves */}
      <polygon points="192,66 240,80 240,156 192,168" fill="#cbd5e1" {...ST} />
      <line x1="198" y1="106" x2="232" y2="115" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="198" y1="136" x2="232" y2="145" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  shower: () => (
    <VocabSvgCanvas bg="#ecfeff">
      {/* Tiled shower enclosure wall */}
      <rect x="44" y="12" width="216" height="168" rx="8" fill="#e0f2fe" {...ST_THIN} />
      {[48, 84, 120, 156].map((ty) => (
        <line key={ty} x1="44" y1={ty} x2="260" y2={ty} stroke="#bae6fd" strokeWidth="1.5" />
      ))}
      {[98, 152, 206].map((tx) => (
        <line key={tx} x1={tx} y1="12" x2={tx} y2="180" stroke="#bae6fd" strokeWidth="1.5" />
      ))}

      {/* Wall-mounted chrome shower arm & wide rain showerhead */}
      <rect x="64" y="30" width="10" height="22" rx="3" fill="#64748b" {...ST_THIN} />
      <path d="M 74 41 L 138 41 Q 152 41 152 54" stroke="#64748b" strokeWidth="5.5" fill="none" strokeLinecap="round" />
      <path d="M 122 64 A 30 12 0 0 1 182 64 Z" fill="#94a3b8" {...ST} />
      <ellipse cx="152" cy="65" rx="30" ry="5" fill="#475569" {...ST_THIN} />

      {/* Animated falling shower water spray */}
      {[130, 144, 158, 172].map((sx, idx) => (
        <g key={sx} className={idx % 2 === 0 ? 'vv-anim-rain' : 'vv-anim-rain-2'}>
          <line x1={sx} y1="76" x2={sx - 6} y2="96" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={sx - 4} y1="108" x2={sx - 10} y2="128" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={sx - 8} y1="140" x2={sx - 14} y2="160" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}

      {/* Hot/cold chrome mixer valve on left wall */}
      <circle cx="88" cy="120" r="13" fill="#cbd5e1" {...ST} />
      <line x1="88" y1="120" x2="104" y2="112" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="83" cy="114" r="2.2" fill="#ef4444" />
      <circle cx="83" cy="126" r="2.2" fill="#285bcc" />

      {/* Rising warm shower steam */}
      <path d="M 214 114 Q 222 96 212 80" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
    </VocabSvgCanvas>
  ),

  'sink (household fixture)': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={172} rx={48} ry={7} />
      {/* Porcelain pedestal column */}
      <path d="M 134 118 L 170 118 L 178 168 L 126 168 Z" fill="#e2e8f0" {...ST} />

      {/* Gooseneck chrome faucet + hot & cold handles */}
      <path d="M 152 78 L 152 44 A 14 14 0 0 1 180 44 L 180 56" stroke="#64748b" strokeWidth="5.5" fill="none" strokeLinecap="round" />
      {/* Left hot tap */}
      <rect x="114" y="68" width="12" height="10" rx="2" fill="#94a3b8" {...ST_THIN} />
      <line x1="110" y1="68" x2="130" y2="68" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <circle cx="120" cy="73" r="2" fill="#ef4444" />
      {/* Right cold tap */}
      <rect x="194" y="68" width="12" height="10" rx="2" fill="#94a3b8" {...ST_THIN} />
      <line x1="190" y1="68" x2="210" y2="68" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <circle cx="200" cy="73" r="2" fill="#285bcc" />

      {/* Wide white porcelain washbasin */}
      <path d="M 78 78 L 226 78 Q 222 122 152 122 Q 82 122 78 78 Z" fill="#ffffff" {...ST} />
      <ellipse cx="152" cy="80" rx="74" ry="11" fill="#dbeafe" {...ST} />
      {/* Pink soap bar on rim */}
      <rect x="92" y="72" width="18" height="8" rx="4" fill="#fb7185" {...ST_THIN} />

      {/* Running water stream & ripple */}
      <line x1="180" y1="58" x2="180" y2="83" stroke="#38bdf8" strokeWidth="3.8" strokeLinecap="round" />
      <circle cx="180" cy="66" r="2.8" fill="#bae6fd" className="vv-anim-drip" />
      <ellipse cx="180" cy="84" rx="10" ry="3" stroke="#0284c7" strokeWidth="1.6" fill="none" className="vv-box vv-anim-pulse-ring" />
    </VocabSvgCanvas>
  ),

  stove: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={172} rx={68} ry={8} />
      {/* Rising cooking steam */}
      <path d="M 122 40 Q 116 26 124 16" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 136 38 Q 142 24 134 14" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Copper saucepan on left burner */}
      <rect x="108" y="46" width="40" height="22" rx="3" fill="#ea580c" {...ST} />
      <ellipse cx="128" cy="46" rx="21" ry="4" fill="#fdba74" {...ST_THIN} />
      <line x1="108" y1="53" x2="86" y2="49" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />

      {/* Animated gas burner flames */}
      <g className="vv-box vv-anim-flame">
        <path d="M 114 74 L 120 66 L 126 74 L 132 65 L 138 74" stroke="#3b82f6" strokeWidth="2.6" strokeLinejoin="round" fill="none" />
        <path d="M 168 74 L 174 66 L 180 74 L 186 66 L 192 74" stroke="#f97316" strokeWidth="2.6" strokeLinejoin="round" fill="none" />
      </g>

      {/* Burner grates */}
      <line x1="104" y1="74" x2="150" y2="74" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="158" y1="74" x2="200" y2="74" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />

      {/* Freestanding kitchen range / stove body */}
      <rect x="94" y="76" width="116" height="90" rx="5" fill="#e2e8f0" {...ST} />
      <rect x="94" y="76" width="116" height="20" rx="4" fill="#334155" {...ST} />
      {/* 4 burner control knobs */}
      {[110, 132, 172, 194].map((kx) => (
        <circle key={kx} cx={kx} cy="86" r="4.5" fill="#f8fafc" {...ST_THIN} />
      ))}
      {/* Digital timer */}
      <rect x="143" y="81" width="18" height="10" rx="2" fill="#0f172a" />

      {/* Oven door with warm glowing window */}
      <rect x="104" y="104" width="96" height="52" rx="4" fill="#cbd5e1" {...ST_THIN} />
      <line x1="114" y1="111" x2="190" y2="111" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="114" y="120" width="76" height="28" rx="3" fill="#fef08a" {...ST_THIN} />
      <line x1="116" y1="136" x2="188" y2="136" stroke="#d97706" strokeWidth="2" strokeDasharray="4 3" />
    </VocabSvgCanvas>
  ),

  toilet: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={170} rx={52} ry={8} />
      {/* Wall-mounted toilet paper roll holder for unmistakable scale & context */}
      <line x1="216" y1="84" x2="244" y2="84" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <rect x="220" y="82" width="20" height="26" rx="3" fill="#ffffff" {...ST_THIN} />
      <ellipse cx="230" cy="82" rx="10" ry="3.5" fill="#e2e8f0" {...ST_THIN} />

      {/* Porcelain water tank / cistern at back */}
      <rect x="102" y="34" width="54" height="58" rx="4" fill="#ffffff" {...ST} />
      <rect x="98" y="28" width="62" height="8" rx="3" fill="#f8fafc" {...ST} />
      {/* Chrome flush lever */}
      <line x1="108" y1="44" x2="120" y2="44" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />

      {/* Raised oval lid */}
      <ellipse cx="148" cy="68" rx="9" ry="26" fill="#f1f5f9" {...ST} />

      {/* Contoured porcelain toilet bowl & pedestal base */}
      <path d="M 118 134 L 174 134 L 180 166 L 112 166 Z" fill="#e2e8f0" {...ST} />
      <path d="M 106 96 L 192 96 Q 192 136 154 138 L 122 138 Q 106 132 106 96 Z" fill="#ffffff" {...ST} />
      <ellipse cx="149" cy="96" rx="43" ry="9" fill="#ffffff" {...ST} />
      <ellipse cx="152" cy="96" rx="30" ry="5" fill="#bae6fd" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  towel: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Mounted chrome towel bar on wall */}
      <circle cx="72" cy="48" r="7" fill="#94a3b8" {...ST} />
      <circle cx="232" cy="48" r="7" fill="#94a3b8" {...ST} />
      <rect x="72" y="45" width="160" height="6" rx="3" fill="#cbd5e1" {...ST} />

      {/* Longer back fold of plush bath towel */}
      <rect x="104" y="48" width="102" height="114" rx="4" fill="#fb7185" {...ST} />
      <rect x="104" y="142" width="102" height="8" fill="#fef08a" />

      {/* Shorter front fold draped cleanly over the bar */}
      <path d="M 98 44 Q 149 38 200 44 L 200 132 L 98 132 Z" fill="#f43f5e" {...ST} />
      {/* Woven decorative jacquard band */}
      <rect x="98" y="110" width="102" height="10" fill="#ffffff" {...ST_THIN} />
      <line x1="98" y1="115" x2="200" y2="115" stroke="#fbbf24" strokeWidth="2.4" />
      {/* Bottom terrycloth fringe ticks */}
      {[106, 118, 130, 142, 154, 166, 178, 190].map((fx) => (
        <line key={fx} x1={fx} y1="132" x2={fx} y2="138" stroke="#be123c" strokeWidth="2" strokeLinecap="round" />
      ))}
    </VocabSvgCanvas>
  ),

  'trash can': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={54} ry={8} />
      {/* Crumpled paper & banana/apple trash peeking out at top */}
      <circle cx="136" cy="58" r="10" fill="#fef08a" {...ST_THIN} />
      <circle cx="158" cy="56" r="11" fill="#ffffff" {...ST_THIN} />
      <circle cx="172" cy="60" r="8" fill="#fca5a5" {...ST_THIN} />

      {/* Classic fluted cylindrical metal TRASH CAN with side D-handles */}
      <path d="M 110 66 L 100 66 L 102 84 L 112 84" stroke="#475569" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <path d="M 194 66 L 204 66 L 202 84 L 192 84" stroke="#475569" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <polygon points="108,62 196,62 186,164 118,164" fill="#94a3b8" {...ST} />
      <rect x="105" y="58" width="94" height="7" rx="3" fill="#cbd5e1" {...ST} />
      {/* Embossed vertical ribs */}
      {[124, 138, 152, 166, 180].map((rx) => (
        <line key={rx} x1={rx} y1="72" x2={152 + (rx - 152) * 0.85} y2="156" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
      ))}

      {/* Round corrugated metal lid perched at a jaunty angle */}
      <g transform="rotate(14 182 54)">
        <ellipse cx="156" cy="46" rx="48" ry="8" fill="#cbd5e1" {...ST} />
        <path d="M 144 42 L 146 33 L 166 33 L 168 42" stroke="#1e2f47" strokeWidth="2.6" fill="none" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  TV: () => (
    <VocabSvgCanvas bg="#eef3fa">
      {/* Low media console surface */}
      <rect x="34" y="156" width="236" height="12" rx="3" fill="#b47b4c" {...ST} />
      <GroundShadow cx={152} cy={156} rx={72} ry={5} opacity={0.18} />

      {/* Central V-stand */}
      <path d="M 144 136 L 136 152 M 160 136 L 168 152 M 120 154 L 184 154" stroke="#334155" strokeWidth="4" strokeLinecap="round" />

      {/* Sleek 16:9 widescreen flat-screen TV */}
      <rect x="52" y="28" width="200" height="110" rx="6" fill="#1e293b" {...ST} />
      {/* Vivid scenic broadcast display */}
      <rect x="60" y="36" width="184" height="92" rx="3" fill="#38bdf8" />
      <circle cx="212" cy="58" r="12" fill="#fde047" />
      <polygon points="60,128 118,76 168,128" fill="#15803d" />
      <polygon points="126,128 184,72 244,128" fill="#22c55e" />
      {/* Animated broadcast cloud / signal bar */}
      <g className="vv-box vv-anim-wave">
        <rect x="82" y="50" width="34" height="10" rx="5" fill="#ffffff" opacity="0.88" />
      </g>
      {/* Glass screen reflection diagonal */}
      <polygon points="68,36 96,36 74,128 60,128" fill="#ffffff" opacity="0.16" />
      {/* Power LED */}
      <circle cx="152" cy="133" r="2" fill="#4ade80" />

      {/* TV remote control resting in front */}
      <polygon points="204,150 232,150 236,156 200,156" fill="#334155" {...ST_THIN} />
      <circle cx="209" cy="153" r="1.5" fill="#ef4444" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
