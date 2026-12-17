import React from 'react'
import {Office37Art,office37Terms} from './Office37Context'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  ST,
  ST_THIN,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 37: Office equipment (52 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

function GemPaperClip({ x = 0, y = 0, rot = 0, scale = 1, color = '#285bcc' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <path
        d="M -11 -18 L -11 24 A 11 11 0 0 0 11 24 L 11 -26 A 8 8 0 0 0 -5 -26 L -5 17 A 4.8 4.8 0 0 0 4.6 17 L 4.6 -14"
        fill="none"
        stroke="#0f172a"
        strokeWidth="5.8"
        strokeLinecap="round"
        opacity="0.14"
        transform="translate(1.5 2.5)"
      />
      <path
        d="M -11 -18 L -11 24 A 11 11 0 0 0 11 24 L 11 -26 A 8 8 0 0 0 -5 -26 L -5 17 A 4.8 4.8 0 0 0 4.6 17 L 4.6 -14"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="5.4"
        strokeLinecap="round"
      />
      <path
        d="M -11 -18 L -11 24 A 11 11 0 0 0 11 24 L 11 -26 A 8 8 0 0 0 -5 -26 L -5 17 A 4.8 4.8 0 0 0 4.6 17 L 4.6 -14"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Furniture and workspace (8 terms)
     ======================================================================== */

  'chair': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={58} ry={8} />
      {/* 5-star caster legs */}
      <path d="M 152 150 L 106 161 M 152 150 L 128 164 M 152 150 L 152 165 M 152 150 L 176 164 M 152 150 L 198 161" {...ST} strokeWidth="4.2" />
      {[
        [106, 165],
        [128, 168],
        [152, 169],
        [176, 168],
        [198, 165],
      ].map(([wx, wy], i) => (
        <g key={i}>
          <circle cx={wx} cy={wy} r="5" fill="#334155" {...ST_THIN} />
          <circle cx={wx} cy={wy} r="1.8" fill="#cbd5e1" />
        </g>
      ))}
      {/* Pneumatic lift & tilt lever */}
      <rect x="147" y="120" width="10" height="32" rx="3" fill="#64748b" {...ST} />
      <line x1="157" y1="125" x2="178" y2="129" {...ST} strokeWidth="2.8" />
      <circle cx="180" cy="130" r="3.5" fill="#1e2f47" />
      {/* Backrest spine */}
      <rect x="146" y="88" width="12" height="24" rx="4" fill="#334155" {...ST} />
      {/* Armrests */}
      <path d="M 114 112 L 104 112 Q 98 112 98 104 L 98 84" fill="none" {...ST} strokeWidth="4.5" />
      <rect x="91" y="79" width="20" height="7" rx="3.5" fill="#334155" {...ST_THIN} />
      <path d="M 190 112 L 200 112 Q 206 112 206 104 L 206 84" fill="none" {...ST} strokeWidth="4.5" />
      <rect x="193" y="79" width="20" height="7" rx="3.5" fill="#334155" {...ST_THIN} />
      {/* Ergonomic sculpted backrest */}
      <path
        d="M 122 24 L 182 24 Q 194 24 192 38 L 186 84 Q 184 96 172 96 L 132 96 Q 120 96 118 84 L 112 38 Q 110 24 122 24 Z"
        fill="#285bcc"
        {...ST}
      />
      <path
        d="M 127 31 L 177 31 Q 184 31 182 40 L 178 78 Q 176 87 168 87 L 136 87 Q 128 87 126 78 L 122 40 Q 120 31 127 31 Z"
        fill="#3b82f6"
      />
      <path d="M 128 36 L 166 36" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" />
      {/* Plush waterfall seat cushion */}
      <rect x="108" y="103" width="88" height="18" rx="9" fill="#285bcc" {...ST} />
      <path d="M 118 108 L 186 108" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'desk': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Modesty panel */}
      <rect x="62" y="80" width="180" height="44" fill="#cbd5e1" {...ST_THIN} />
      {/* Steel legs */}
      <rect x="54" y="78" width="10" height="86" rx="2" fill="#334155" {...ST} />
      <rect x="240" y="78" width="10" height="86" rx="2" fill="#334155" {...ST} />
      <rect x="50" y="162" width="18" height="5" rx="2.5" fill="#64748b" {...ST_THIN} />
      <rect x="236" y="162" width="18" height="5" rx="2.5" fill="#64748b" {...ST_THIN} />
      {/* Under-desk side cabinet */}
      <rect x="176" y="82" width="64" height="68" rx="3" fill="#e2e8f0" {...ST} />
      <rect x="182" y="88" width="52" height="25" rx="2" fill="#f8fafc" {...ST_THIN} />
      <line x1="200" y1="100" x2="216" y2="100" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="182" y="118" width="52" height="26" rx="2" fill="#f8fafc" {...ST_THIN} />
      <line x1="200" y1="131" x2="216" y2="131" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      {/* Warm wood desktop surface */}
      <polygon points="38,76 62,54 242,54 266,76" fill="#d99b66" {...ST} />
      <line x1="78" y1="62" x2="146" y2="62" stroke="#f5ead6" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
      <line x1="170" y1="67" x2="226" y2="67" stroke="#f5ead6" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      <rect x="38" y="76" width="228" height="10" rx="3" fill="#b47b4c" {...ST} />
      {/* Minimal desk blotter & cup for scale */}
      <polygon points="108,71 116,60 184,60 192,71" fill="#334155" {...ST_THIN} />
      <rect x="74" y="42" width="14" height="18" rx="3" fill="#0d9488" {...ST_THIN} />
      <line x1="79" y1="42" x2="76" y2="33" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="84" y1="42" x2="87" y2="34" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'drawer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={169} rx={96} ry={8} />
      {/* Wooden cabinet body */}
      <polygon points="48,44 82,24 208,24 174,44" fill="#d99b66" {...ST} />
      <polygon points="174,44 208,24 208,144 174,164" fill="#85532c" {...ST} />
      <rect x="48" y="44" width="126" height="120" rx="3" fill="#b47b4c" {...ST} />
      {/* Closed upper drawer (muted context) */}
      <rect x="58" y="54" width="106" height="36" rx="3" fill="#cfa072" {...ST_THIN} />
      <line x1="98" y1="72" x2="124" y2="72" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      {/* Dark interior recess for open lower drawer */}
      <rect x="58" y="98" width="106" height="44" fill="#5c3a1e" {...ST_THIN} />
      {/* Pulled-out focal drawer in 3D isometric projection */}
      <polygon points="58,100 164,100 218,122 112,122" fill="#fef3c7" {...ST} />
      {/* Organised items inside open drawer */}
      <polygon points="86,105 122,105 138,112 102,112" fill="#93c5fd" {...ST_THIN} />
      <polygon points="134,106 160,106 182,115 156,115" fill="#86efac" {...ST_THIN} />
      {/* Right side wall of open drawer */}
      <polygon points="164,100 218,122 218,158 164,136" fill="#fde68a" {...ST} />
      {/* Highlighted front face of open drawer */}
      <rect x="112" y="122" width="106" height="38" rx="4" fill="#fbbf24" {...ST} strokeWidth="2.8" />
      <rect x="118" y="127" width="94" height="28" rx="2" fill="none" stroke="#fef08a" strokeWidth="1.8" />
      <path d="M 148 141 C 148 147 182 147 182 141" fill="none" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      {/* Outward pull arrow */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={228} y1={138} x2={268} y2={152} color="#285bcc" width={3.4} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  'filing cabinet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={173} rx={68} ry={8} />
      {/* Tall steel 3D cabinet */}
      <polygon points="94,28 114,18 218,18 198,28" fill="#e2e8f0" {...ST} />
      <polygon points="198,28 218,18 218,160 198,170" fill="#94a3b8" {...ST} />
      <rect x="94" y="28" width="104" height="142" rx="4" fill="#cbd5e1" {...ST} />
      <circle cx="188" cy="36" r="3" fill="#475569" />
      {/* Top drawer pulled open with colorful file tabs */}
      <rect x="102" y="42" width="88" height="36" fill="#475569" {...ST_THIN} />
      <polygon points="82,52 102,42 102,76 82,86" fill="#94a3b8" {...ST_THIN} />
      {/* Hanging files inside open top drawer */}
      <rect x="92" y="38" width="76" height="18" rx="2" fill="#ef4444" {...ST_THIN} />
      <rect x="98" y="34" width="22" height="6" rx="2" fill="#ef4444" {...ST_THIN} />
      <rect x="90" y="43" width="78" height="18" rx="2" fill="#fbbf24" {...ST_THIN} />
      <rect x="122" y="39" width="22" height="6" rx="2" fill="#fbbf24" {...ST_THIN} />
      <rect x="88" y="48" width="80" height="18" rx="2" fill="#3b82f6" {...ST_THIN} />
      <rect x="144" y="44" width="22" height="6" rx="2" fill="#3b82f6" {...ST_THIN} />
      {/* Open top drawer front */}
      <rect x="82" y="52" width="90" height="36" rx="3" fill="#f8fafc" {...ST} />
      <rect x="114" y="58" width="26" height="10" rx="2" fill="#ffffff" {...ST_THIN} />
      <line x1="112" y1="76" x2="142" y2="76" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      {/* Middle & bottom closed drawers */}
      {[92, 131].map((y, idx) => (
        <g key={idx}>
          <rect x="102" y={y} width="88" height="33" rx="3" fill="#e2e8f0" {...ST} />
          <rect x="133" y={y + 6} width="26" height="10" rx="2" fill="#ffffff" {...ST_THIN} />
          <line x1="131" y1={y + 23} x2="161" y2={y + 23} stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'lamp': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="176" y1="62" x2="206" y2="164" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <GroundShadow cx={102} cy={166} rx={44} ry={7} />
      <ellipse cx="204" cy="163" rx="52" ry="10" fill="#fde047" opacity="0.45" />
      {/* Warm light cone */}
      <polygon points="164,72 204,52 256,163 152,163" fill={`url(#${uid}-beam)`} className="vv-box vv-anim-dawn-glow" />
      {/* Articulated arms & tension springs */}
      <line x1="100" y1="154" x2="72" y2="92" {...ST} strokeWidth="5.5" />
      <line x1="108" y1="154" x2="82" y2="94" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="72" y1="92" x2="154" y2="36" {...ST} strokeWidth="5.5" />
      <line x1="82" y1="96" x2="152" y2="45" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      {/* Weighted desk base */}
      <path d="M 68 164 Q 72 150 102 150 Q 132 150 136 164 Z" fill="#334155" {...ST} />
      <rect x="64" y="162" width="76" height="6" rx="3" fill="#475569" {...ST_THIN} />
      {/* Pivot joints */}
      <circle cx="72" cy="92" r="7" fill="#f59e0b" {...ST} />
      <circle cx="154" cy="36" r="6.5" fill="#f59e0b" {...ST} />
      {/* Glowing warm bulb */}
      <circle cx="186" cy="65" r="10" fill="#fde047" stroke="#eab308" strokeWidth="2" />
      {/* Dome bell shade */}
      <path d="M 152 40 L 164 32 L 174 44 L 160 52 Z" fill="#334155" {...ST_THIN} />
      <path
        d="M 154 46 C 148 58 152 68 160 76 L 208 52 C 198 40 184 36 168 40 Z"
        fill="#285bcc"
        {...ST}
      />
      <path d="M 164 47 Q 178 43 191 49" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <StarFourPoint cx={214} cy={92} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'office equipment': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="20" y="22" width="264" height="148" rx="20" fill="#eaf3ff" stroke="#cbd5e1" strokeWidth="2" />
      {/* Workspace credenza counter */}
      <rect x="28" y="138" width="248" height="10" rx="4" fill="#b47b4c" {...ST} />
      <rect x="36" y="148" width="232" height="16" rx="3" fill="#cbd5e1" {...ST_THIN} />
      {/* Left: Office copier / printer */}
      <rect x="52" y="68" width="38" height="18" rx="2" fill="#ffffff" {...ST_THIN} />
      <polygon points="44,84 96,76 102,84 44,88" fill="#64748b" {...ST_THIN} />
      <rect x="40" y="86" width="62" height="52" rx="5" fill="#f8fafc" {...ST} />
      <rect x="46" y="92" width="50" height="9" rx="2" fill="#334155" />
      <circle cx="88" cy="96.5" r="2.5" fill="#22c55e" />
      <rect x="50" y="108" width="42" height="11" rx="2" fill="#e2e8f0" {...ST_THIN} />
      <rect x="50" y="123" width="42" height="11" rx="2" fill="#e2e8f0" {...ST_THIN} />
      {/* Center: Desktop monitor */}
      <rect x="148" y="120" width="14" height="18" fill="#64748b" {...ST_THIN} />
      <rect x="132" y="133" width="46" height="5" rx="2.5" fill="#94a3b8" {...ST_THIN} />
      <rect x="112" y="54" width="86" height="66" rx="6" fill="#1e2f47" {...ST} />
      <rect x="118" y="60" width="74" height="52" rx="3" fill="#dbeafe" />
      <rect x="126" y="88" width="12" height="16" rx="2" fill="#285bcc" />
      <rect x="143" y="76" width="12" height="28" rx="2" fill="#3b82f6" />
      <rect x="160" y="68" width="12" height="36" rx="2" fill="#16a34a" />
      {/* Right: Desk telephone & stapler */}
      <rect x="210" y="92" width="52" height="46" rx="6" fill="#334155" {...ST} />
      <rect x="214" y="86" width="15" height="52" rx="7" fill="#1e2f47" {...ST_THIN} />
      <rect x="234" y="98" width="22" height="9" rx="2" fill="#bae6fd" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}-${c}`} x={234 + c * 8} y={112 + r * 7} width="5" height="4.5" rx="1" fill="#e2e8f0" />
        )),
      )}
    </VocabSvgCanvas>
  ),

  'trays': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={88} ry={8} />
      {/* Vertical riser posts connecting the 3 stacked trays */}
      <line x1="88" y1="42" x2="88" y2="148" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <line x1="216" y1="42" x2="216" y2="148" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      {[32, 76, 120].map((y, idx) => {
        const trayColors = ['#3b82f6', '#2563eb', '#1d4ed8']
        return (
          <g key={idx}>
            {/* Tray floor */}
            <polygon points={`80,${y + 6} 224,${y + 6} 238,${y + 24} 66,${y + 24}`} fill="#dbeafe" {...ST} />
            {/* Stacked crisp paper inside each tray */}
            <polygon points={`92,${y + 4} 210,${y + 4} 220,${y + 20} 84,${y + 20}`} fill="#ffffff" {...ST_THIN} />
            <line x1="104" y1={y + 10} x2="184" y2={y + 10} stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="100" y1={y + 15} x2="162" y2={y + 15} stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
            {/* Front sculpted tray lip with central scoop cutout */}
            <path
              d={`M 66 ${y + 18} L 122 ${y + 18} Q 130 ${y + 28} 152 ${y + 28} Q 174 ${y + 28} 182 ${y + 18} L 238 ${y + 18} L 238 ${y + 34} Q 238 ${y + 38} 232 ${y + 38} L 72 ${y + 38} Q 66 ${y + 38} 66 ${y + 34} Z`}
              fill={trayColors[idx]}
              {...ST}
            />
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  'trash can / bin (UK, for a trash can)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={54} ry={8} />
      {/* Trajectory arc */}
      <path d="M 78 36 Q 108 12 138 34" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="5 5" strokeLinecap="round" />
      {/* Animated bouncing crumpled paper ball dropping in */}
      <g className="vv-box vv-anim-bounce">
        <polygon points="148,20 162,24 166,38 154,46 140,42 138,28" fill="#ffffff" {...ST} />
        <path d="M 142 30 L 154 34 L 160 25 M 154 34 L 153 44" fill="none" stroke="#94a3b8" strokeWidth="1.6" />
      </g>
      {/* Open bin interior */}
      <ellipse cx="152" cy="68" rx="48" ry="11" fill="#334155" {...ST} />
      {/* Crumpled papers peeking inside */}
      <polygon points="122,64 136,55 148,63 142,73 124,72" fill="#f8fafc" {...ST_THIN} />
      <polygon points="154,62 170,54 182,64 174,73 156,72" fill="#ffffff" {...ST_THIN} />
      {/* Tapered wire-ribbed wastebasket body */}
      <path d="M 104 68 L 118 162 Q 152 172 186 162 L 200 68 Q 152 80 104 68 Z" fill="#cbd5e1" {...ST} />
      {[-28, -14, 0, 14, 28].map((dx, i) => (
        <line key={i} x1={152 + dx * 1.35} y1="76" x2={152 + dx} y2="164" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
      ))}
      <path d="M 110 102 Q 152 110 194 102" fill="none" stroke="#64748b" strokeWidth="1.8" />
      <path d="M 114 134 Q 152 142 190 134" fill="none" stroke="#64748b" strokeWidth="1.8" />
      {/* Rolled top rim */}
      <path d="M 100 68 Q 152 81 204 68" fill="none" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 102 67 Q 152 80 202 67" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Computers and technology (16 terms)
     ======================================================================== */

  'cell phone': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-phone`} x1="114" y1="24" x2="190" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={176} rx={44} ry={6} />
      {/* Notification / signal pulse */}
      <circle cx="194" cy="30" r="14" fill="none" stroke="#3b82f6" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      {/* Side hardware buttons */}
      <rect x="195" y="54" width="4" height="16" rx="2" fill="#334155" />
      <rect x="195" y="76" width="4" height="12" rx="2" fill="#334155" />
      {/* Sleek smartphone body */}
      <rect x="106" y="16" width="92" height="156" rx="16" fill="#1e2f47" {...ST} />
      <rect x="113" y="23" width="78" height="142" rx="11" fill={`url(#${uid}-phone)`} />
      {/* Dynamic speaker island */}
      <rect x="139" y="28" width="26" height="5.5" rx="2.75" fill="#0f172a" />
      {/* Glass sheen */}
      <polygon points="113,52 156,23 178,23 113,76" fill="#ffffff" opacity="0.16" />
      {/* Colorful geometric app icon grid */}
      {[
        ['#ef4444', '#fbbf24', '#22c55e'],
        ['#ffffff', '#a855f7', '#f97316'],
        ['#14b8a6', '#ec4899', '#fde047'],
      ].map((row, rIdx) =>
        row.map((col, cIdx) => (
          <rect
            key={`${rIdx}-${cIdx}`}
            x={123 + cIdx * 22}
            y={46 + rIdx * 24}
            width="14"
            height="14"
            rx="4"
            fill={col}
          />
        )),
      )}
      {/* Bottom dock & home bar */}
      <rect x="120" y="136" width="64" height="16" rx="8" fill="#ffffff" opacity="0.28" />
      <line x1="138" y1="159" x2="166" y2="159" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'charger': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={98} ry={8} />
      {/* Wall power brick & metal prongs */}
      <rect x="22" y="80" width="18" height="6" rx="2" fill="#94a3b8" {...ST_THIN} />
      <rect x="22" y="100" width="18" height="6" rx="2" fill="#94a3b8" {...ST_THIN} />
      <rect x="38" y="64" width="58" height="58" rx="12" fill="#ffffff" {...ST} />
      <rect x="45" y="71" width="44" height="44" rx="8" fill="#f1f5f9" />
      <circle cx="67" cy="93" r="6" fill="#dbeafe" />
      {/* S-curved power cable */}
      <path d="M 96 93 C 138 93 120 152 174 152 C 198 152 212 140 212 122" fill="none" stroke="#1e2f47" strokeWidth="4.6" strokeLinecap="round" />
      {/* USB-C plug connector */}
      <rect x="205" y="108" width="14" height="16" rx="3" fill="#285bcc" {...ST_THIN} />
      <rect x="208" y="101" width="8" height="8" rx="1.5" fill="#94a3b8" {...ST_THIN} />
      {/* Device receiving charge */}
      <rect x="172" y="20" width="80" height="84" rx="12" fill="#1e2f47" {...ST} />
      <rect x="179" y="27" width="66" height="70" rx="7" fill="#eff6ff" />
      {/* Battery level & animated charging bolt */}
      <rect x="206" y="37" width="12" height="4" rx="1.5" fill="#16a34a" />
      <rect x="195" y="41" width="34" height="46" rx="6" fill="#ffffff" stroke="#16a34a" strokeWidth="2.4" />
      <rect x="199" y="59" width="26" height="24" rx="3" fill="#22c55e" />
      <g className="vv-box vv-anim-twinkle">
        <polygon points="215,44 203,63 212,63 209,81 223,60 214,60" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'computer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={114} ry={8} />
      {/* Desktop PC tower */}
      <rect x="38" y="34" width="56" height="114" rx="7" fill="#334155" {...ST} />
      <rect x="45" y="42" width="42" height="10" rx="2.5" fill="#1e293b" />
      <circle cx="66" cy="68" r="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.4" />
      {[94, 103, 112, 121, 130].map((vy) => (
        <line key={vy} x1="48" y1={vy} x2="84" y2={vy} stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      ))}
      {/* Widescreen monitor */}
      <rect x="164" y="114" width="18" height="22" fill="#64748b" {...ST} />
      <rect x="142" y="134" width="62" height="6" rx="3" fill="#94a3b8" {...ST_THIN} />
      <rect x="108" y="30" width="130" height="86" rx="8" fill="#1e2f47" {...ST} />
      <rect x="115" y="37" width="116" height="70" rx="4" fill="#dbeafe" />
      <rect x="123" y="45" width="64" height="44" rx="4" fill="#ffffff" {...ST_THIN} />
      <rect x="123" y="45" width="64" height="10" rx="4" fill="#285bcc" />
      <rect x="195" y="45" width="28" height="26" rx="4" fill="#93c5fd" />
      <rect x="195" y="77" width="28" height="22" rx="4" fill="#fde68a" />
      {/* Keyboard & mouse in foreground */}
      <polygon points="106,146 216,146 226,162 96,162" fill="#e2e8f0" {...ST} />
      <line x1="112" y1="152" x2="210" y2="152" stroke="#64748b" strokeWidth="2" strokeDasharray="6 4" />
      <line x1="108" y1="157" x2="214" y2="157" stroke="#64748b" strokeWidth="2" strokeDasharray="8 4" />
      <ellipse cx="250" cy="154" rx="13" ry="9" fill="#ffffff" {...ST} />
      <line x1="250" y1="146" x2="250" y2="153" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'copier / photocopier': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={171} rx={96} ry={8} />
      {/* Lifted angled feeder cover + cyan scan glow */}
      <polygon points="62,60 174,20 190,32 82,62" fill="#cbd5e1" {...ST} />
      <polygon points="66,58 172,24 182,31 78,60" fill="#f8fafc" />
      <g className="vv-box vv-anim-wave">
        <line x1="82" y1="58" x2="176" y2="58" stroke="#06b6d4" strokeWidth="4.5" strokeLinecap="round" />
      </g>
      {/* Heavy floor/office copier cabinet */}
      <rect x="56" y="60" width="142" height="108" rx="6" fill="#f1f5f9" {...ST} />
      <rect x="66" y="68" width="122" height="16" rx="3" fill="#1e2f47" />
      <rect x="74" y="72" width="38" height="8" rx="2" fill="#38bdf8" />
      <circle cx="174" cy="76" r="4.5" fill="#22c55e" />
      {/* Dual paper cassette drawers */}
      {[106, 136].map((dy, idx) => (
        <g key={idx}>
          <rect x="68" y={dy} width="118" height="24" rx="3" fill="#e2e8f0" {...ST_THIN} />
          <rect x="112" y={dy + 8} width="30" height="8" rx="2" fill="#94a3b8" />
        </g>
      ))}
      {/* Output catch tray + duplicate pages emerging */}
      <polygon points="198,98 268,108 264,116 198,108" fill="#64748b" {...ST} />
      <g className="vv-box vv-anim-slide-right">
        <polygon points="204,76 244,82 240,104 200,98" fill="#ffffff" {...ST_THIN} />
        <circle cx="222" cy="90" r="6" fill="#3b82f6" />
        <polygon points="216,84 256,90 252,112 212,106" fill="#ffffff" {...ST_THIN} />
        <circle cx="234" cy="98" r="6" fill="#3b82f6" />
      </g>
    </VocabSvgCanvas>
  ),

  'headset': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={62} ry={7} />
      {/* Padded headband arch */}
      <path d="M 88 98 A 64 64 0 0 1 216 98" fill="none" stroke="#1e2f47" strokeWidth="7" strokeLinecap="round" />
      <path d="M 116 39 A 64 64 0 0 1 188 39" fill="none" stroke="#285bcc" strokeWidth="11" strokeLinecap="round" />
      {/* Left & right earcups */}
      <rect x="70" y="84" width="20" height="46" rx="9" fill="#334155" {...ST} />
      <rect x="86" y="88" width="11" height="38" rx="5.5" fill="#64748b" {...ST_THIN} />
      <rect x="214" y="84" width="20" height="46" rx="9" fill="#334155" {...ST} />
      <rect x="207" y="88" width="11" height="38" rx="5.5" fill="#64748b" {...ST_THIN} />
      {/* Boom microphone arm & pop filter */}
      <path d="M 80 128 C 84 154 116 158 148 154" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="144" y="146" width="24" height="14" rx="7" fill="#1e2f47" {...ST_THIN} />
      {/* Animated voice & audio arcs */}
      <g className="vv-box vv-anim-twinkle">
        <path d="M 176 146 A 12 12 0 0 1 176 160" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 110 98 A 14 14 0 0 1 110 116" fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-twinkle-2">
        <path d="M 184 141 A 20 20 0 0 1 184 165" fill="none" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 194 98 A 14 14 0 0 0 194 116" fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'keyboard': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={118} ry={8} />
      {/* Detached braided cord at top */}
      <path d="M 152 52 C 152 34 176 34 182 18" fill="none" stroke="#475569" strokeWidth="3.6" strokeLinecap="round" />
      {/* Anodized aluminum keyboard deck */}
      <rect x="26" y="52" width="252" height="102" rx="12" fill="#cbd5e1" {...ST} />
      <rect x="34" y="60" width="236" height="86" rx="8" fill="#94a3b8" />
      {/* Row 1: Esc + function keys + LEDs */}
      <rect x="40" y="65" width="16" height="12" rx="3" fill="#ef4444" {...ST_THIN} />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={`r1-${i}`} x={62 + i * 17.5} y="65" width="14" height="12" rx="3" fill="#ffffff" {...ST_THIN} />
      ))}
      <circle cx="246" cy="71" r="2.5" fill="#22c55e" />
      <circle cx="256" cy="71" r="2.5" fill="#38bdf8" />
      {/* Row 2: Number row + Backspace */}
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={`r2-${i}`} x={40 + i * 17.5} y="82" width="14" height="13" rx="3" fill="#ffffff" {...ST_THIN} />
      ))}
      <rect x="233" y="82" width="31" height="13" rx="3" fill="#e2e8f0" {...ST_THIN} />
      {/* Row 3: Tab + QWERTY + Blue Enter */}
      <rect x="40" y="99" width="22" height="13" rx="3" fill="#e2e8f0" {...ST_THIN} />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={`r3-${i}`} x={66 + i * 17.5} y="99" width="14" height="13" rx="3" fill="#ffffff" {...ST_THIN} />
      ))}
      <rect x="224" y="99" width="40" height="13" rx="3" fill="#285bcc" {...ST_THIN} />
      {/* Row 4: Shift + home/bottom row */}
      <rect x="40" y="116" width="28" height="12" rx="3" fill="#e2e8f0" {...ST_THIN} />
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={`r4-${i}`} x={72 + i * 17.5} y="116" width="14" height="12" rx="3" fill="#ffffff" {...ST_THIN} />
      ))}
      <rect x="213" y="116" width="51" height="12" rx="3" fill="#e2e8f0" {...ST_THIN} />
      {/* Row 5: Modifiers + Spacebar + Arrows */}
      <rect x="40" y="131" width="18" height="11" rx="3" fill="#e2e8f0" {...ST_THIN} />
      <rect x="62" y="131" width="18" height="11" rx="3" fill="#e2e8f0" {...ST_THIN} />
      <rect x="84" y="131" width="18" height="11" rx="3" fill="#e2e8f0" {...ST_THIN} />
      <rect x="106" y="131" width="92" height="11" rx="3" fill="#ffffff" {...ST_THIN} />
      <rect x="202" y="131" width="18" height="11" rx="3" fill="#dbeafe" {...ST_THIN} />
      <rect x="224" y="131" width="18" height="11" rx="3" fill="#dbeafe" {...ST_THIN} />
      <rect x="246" y="131" width="18" height="11" rx="3" fill="#dbeafe" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'laptop': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-lap`} x1="72" y1="30" x2="232" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#eff6ff" />
          <stop offset="100%" stopColor="#bfdbfe" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={165} rx={110} ry={8} />
      {/* Clamshell display lid */}
      <rect x="66" y="24" width="172" height="104" rx="9" fill="#1e2f47" {...ST} />
      <circle cx="152" cy="29.5" r="2" fill="#64748b" />
      <rect x="74" y="34" width="156" height="86" rx="4" fill={`url(#${uid}-lap)`} />
      {/* App window inside screen */}
      <rect x="92" y="46" width="120" height="62" rx="6" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.8" />
      <circle cx="102" cy="55" r="2.5" fill="#ef4444" />
      <circle cx="110" cy="55" r="2.5" fill="#fbbf24" />
      <circle cx="118" cy="55" r="2.5" fill="#22c55e" />
      <rect x="102" y="66" width="44" height="32" rx="4" fill="#dbeafe" />
      <line x1="154" y1="70" x2="198" y2="70" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="154" y1="80" x2="190" y2="80" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="154" y1="90" x2="180" y2="90" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      {/* Perspective keyboard deck & trackpad */}
      <polygon points="66,128 238,128 268,153 36,153" fill="#e2e8f0" {...ST} />
      <polygon points="78,132 226,132 238,143 66,143" fill="#334155" />
      <polygon points="128,145 176,145 180,151 124,151" fill="#cbd5e1" />
      <rect x="36" y="153" width="232" height="7" rx="3.5" fill="#cbd5e1" {...ST} />
      <rect x="136" y="153" width="32" height="3.5" rx="1.75" fill="#64748b" />
    </VocabSvgCanvas>
  ),

  'monitor': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-mclip`}>
          <rect x="55" y="29" width="194" height="96" rx="4" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={170} rx={58} ry={7} />
      {/* Adjustable neck & flat V-stand */}
      <rect x="140" y="136" width="24" height="24" fill="#64748b" {...ST} />
      <rect x="148" y="141" width="8" height="12" rx="4" fill="#f4f8fd" {...ST_THIN} />
      <rect x="104" y="158" width="96" height="8" rx="4" fill="#94a3b8" {...ST} />
      {/* Standalone widescreen bezel */}
      <rect x="48" y="22" width="208" height="116" rx="9" fill="#1e2f47" {...ST} />
      <g clipPath={`url(#${uid}-mclip)`}>
        <rect x="55" y="29" width="194" height="96" fill="#bae6fd" />
        <circle cx="206" cy="54" r="14" fill="#fbbf24" />
        <polygon points="55,125 112,68 172,125" fill="#3b82f6" />
        <polygon points="124,125 182,60 249,125" fill="#1d4ed8" />
        <polygon points="55,29 138,29 82,125 55,125" fill="#ffffff" opacity="0.2" />
      </g>
      <circle cx="240" cy="131.5" r="2.5" fill="#22c55e" />
    </VocabSvgCanvas>
  ),

  'mouse': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={136} cy={164} rx={48} ry={8} />
      {/* Wireless signal arcs */}
      <path d="M 106 38 A 22 22 0 0 1 134 30" fill="none" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 98 30 A 32 32 0 0 1 138 20" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
      {/* Sculpted pebble computer mouse */}
      <g transform="rotate(-16 134 104)">
        <rect x="98" y="48" width="72" height="112" rx="36" fill="#ffffff" {...ST} strokeWidth="2.6" />
        <path d="M 134 48 A 36 36 0 0 1 170 84 L 170 124 A 36 36 0 0 1 134 160 Z" fill="#e2e8f0" opacity="0.55" />
        <rect x="98" y="48" width="72" height="112" rx="36" fill="none" {...ST} strokeWidth="2.6" />
        <path d="M 98 96 Q 134 103 170 96" fill="none" {...ST} />
        <line x1="134" y1="48" x2="134" y2="99" {...ST} />
        <rect x="128" y="63" width="12" height="24" rx="6" fill="#285bcc" {...ST_THIN} />
      </g>
      {/* Floating pointer cursor */}
      <g className="vv-box vv-anim-float">
        <polygon
          points="204,42 204,86 216,75 225,94 233,90 224,71 240,71"
          fill="#285bcc"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'password': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={98} ry={8} />
      {/* Sturdy golden padlock */}
      <path d="M 134 56 L 134 38 A 18 18 0 0 1 170 38 L 170 56" fill="none" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
      <path d="M 134 56 L 134 38 A 18 18 0 0 1 170 38 L 170 56" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="122" y="52" width="60" height="46" rx="10" fill="#fbbf24" {...ST} />
      <path d="M 130 58 L 172 58" stroke="#fef08a" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="152" cy="71" r="5.5" fill="#1e2f47" />
      <path d="M 150 74 L 148 86 L 156 86 L 154 74 Z" fill="#1e2f47" />
      {/* Password input box with focus halo */}
      <rect x="42" y="108" width="220" height="50" rx="14" fill="#dbeafe" />
      <rect x="46" y="112" width="212" height="42" rx="11" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />
      {/* Masked password dots + blinking cursor + check shield */}
      {[74, 100, 126, 152, 178].map((cx) => (
        <circle key={cx} cx={cx} cy="133" r="6" fill="#1e2f47" />
      ))}
      <line x1="198" y1="121" x2="198" y2="145" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-dusk-fade" />
      <circle cx="234" cy="133" r="12" fill="#22c55e" {...ST_THIN} />
      <path d="M 228 133 L 232.5 137.5 L 240 129" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'phone / telephone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={162} cy={168} rx={86} ry={8} />
      {/* Coiled curly handset cord */}
      <path
        d="M 94 146 C 72 152 54 142 58 130 C 62 120 76 126 68 114 C 60 104 48 112 52 98 C 56 86 72 94 66 82 C 62 74 78 72 88 80"
        fill="none"
        stroke="#334155"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Desk telephone base */}
      <rect x="84" y="50" width="156" height="112" rx="14" fill="#334155" {...ST} />
      <rect x="90" y="56" width="144" height="100" rx="10" fill="#475569" />
      {/* LCD caller strip */}
      <rect x="142" y="64" width="82" height="22" rx="4" fill="#bae6fd" {...ST_THIN} />
      <line x1="150" y1="75" x2="204" y2="75" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      {/* 3x4 numeric keypad */}
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={146 + c * 25}
            y={94 + r * 14}
            width="18"
            height="10"
            rx="2.5"
            fill="#e2e8f0"
            {...ST_THIN}
          />
        )),
      )}
      <circle cx="220" cy="144" r="5" fill="#ef4444" {...ST_THIN} />
      {/* Vibrating corded handset + acoustic ring arcs */}
      <g className="vv-box vv-anim-shiver">
        <rect x="88" y="38" width="40" height="122" rx="16" fill="#1e2f47" {...ST} />
        <path d="M 99 52 L 99 144" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-twinkle">
        <path d="M 94 28 A 18 18 0 0 1 122 28" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 86 20 A 28 28 0 0 1 130 20" fill="none" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'printer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />
      {/* Rear input tray & blank sheet */}
      <polygon points="96,26 208,26 202,64 102,64" fill="#64748b" {...ST_THIN} />
      <rect x="108" y="18" width="88" height="48" rx="3" fill="#ffffff" {...ST} />
      {/* Sleek two-tone desktop printer */}
      <rect x="64" y="60" width="176" height="74" rx="14" fill="#ffffff" {...ST} />
      <path d="M 64 96 L 240 96 L 240 120 Q 240 134 226 134 L 78 134 Q 64 134 64 120 Z" fill="#334155" {...ST} />
      <rect x="90" y="108" width="124" height="14" rx="4" fill="#0f172a" />
      {/* Status LED & CMYK ink dots */}
      <circle cx="84" cy="76" r="4.5" fill="#22c55e" />
      <circle cx="192" cy="76" r="3.5" fill="#06b6d4" />
      <circle cx="202" cy="76" r="3.5" fill="#ec4899" />
      <circle cx="212" cy="76" r="3.5" fill="#eab308" />
      <circle cx="222" cy="76" r="3.5" fill="#1e2f47" />
      {/* Printed colorful document emerging */}
      <g className="vv-box vv-anim-slide-down">
        <polygon points="104,114 200,114 212,164 92,164" fill="#ffffff" {...ST} />
        <rect x="112" y="124" width="66" height="8" rx="2" fill="#3b82f6" />
        <rect x="110" y="136" width="82" height="8" rx="2" fill="#22c55e" />
        <rect x="108" y="148" width="54" height="8" rx="2" fill="#f97316" />
      </g>
    </VocabSvgCanvas>
  ),

  'projector': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-proj`} x1="128" y1="104" x2="246" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <GroundShadow cx={78} cy={142} rx={52} ry={7} />
      {/* Projected light cone */}
      <polygon points="130,98 244,34 244,158 130,114" fill={`url(#${uid}-proj)`} className="vv-anim-dusk-fade" />
      {/* Pull-down projection screen on right */}
      <line x1="238" y1="24" x2="282" y2="24" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <rect x="242" y="26" width="36" height="136" rx="3" fill="#ffffff" {...ST} />
      <circle cx="260" cy="76" r="13" fill="#3b82f6" {...ST_THIN} />
      <path d="M 260 76 L 260 63 A 13 13 0 0 1 273 76 Z" fill="#f97316" {...ST_THIN} />
      <polyline points="248,132 256,118 263,124 272,106" fill="none" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Multimedia projector unit on left */}
      <rect x="108" y="128" width="8" height="10" rx="2" fill="#475569" {...ST_THIN} />
      <rect x="40" y="128" width="12" height="7" rx="2" fill="#475569" {...ST_THIN} />
      <rect x="26" y="84" width="100" height="44" rx="10" fill="#ffffff" {...ST} />
      <rect x="34" y="96" width="38" height="20" rx="3" fill="#e2e8f0" />
      {[40, 48, 56, 64].map((vx) => (
        <line key={vx} x1={vx} y1="100" x2={vx} y2="112" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      ))}
      <rect x="120" y="92" width="14" height="28" rx="4" fill="#1e2f47" {...ST} />
      <ellipse cx="132" cy="106" rx="4" ry="10" fill="#38bdf8" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'scanner': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-sclip`}>
          <polygon points="74,126 106,86 236,86 210,126" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={156} rx={98} ry={8} />
      {/* Hinged lifted scanner lid */}
      <polygon points="100,82 118,22 258,22 248,82" fill="#e2e8f0" {...ST} />
      <polygon points="108,78 124,28 250,28 241,78" fill="#ffffff" />
      {/* Flatbed scanner deck */}
      <polygon points="56,132 98,82 250,82 222,132" fill="#cbd5e1" {...ST} />
      <polygon points="74,126 106,86 236,86 210,126" fill="#bae6fd" {...ST_THIN} />
      {/* Face-down document + sweeping emerald optical scan bar */}
      <g clipPath={`url(#${uid}-sclip)`}>
        <polygon points="108,122 128,92 204,92 188,122" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.6" />
        <g className="vv-anim-scan">
          <rect x="68" y="102" width="174" height="8" fill="#34d399" opacity="0.55" />
          <line x1="68" y1="106" x2="242" y2="106" stroke="#10b981" strokeWidth="3.2" />
        </g>
      </g>
      {/* Front & side thickness */}
      <rect x="56" y="132" width="166" height="16" rx="3" fill="#94a3b8" {...ST} />
      <polygon points="222,132 250,82 250,98 222,148" fill="#64748b" {...ST} />
      <circle cx="204" cy="140" r="4" fill="#22c55e" />
    </VocabSvgCanvas>
  ),

  'shredder': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-shred`}>
          <rect x="112" y="100" width="80" height="58" rx="6" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={173} rx={62} ry={8} />
      {/* Intact document feeding into top slot */}
      <rect x="116" y="16" width="72" height="50" rx="3" fill="#ffffff" {...ST} />
      <rect x="126" y="25" width="28" height="6" rx="2" fill="#fca5a5" />
      <line x1="126" y1="38" x2="176" y2="38" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="126" y1="47" x2="170" y2="47" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="126" y1="56" x2="162" y2="56" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      {/* Shredder bin & viewing window */}
      <rect x="98" y="88" width="108" height="80" rx="8" fill="#cbd5e1" {...ST} />
      <rect x="112" y="100" width="80" height="58" rx="6" fill="#1e293b" {...ST_THIN} />
      <g clipPath={`url(#${uid}-shred)`}>
        {/* Shredded pile at bottom */}
        <path d="M 110 158 Q 132 142 152 150 T 194 146 L 194 162 L 110 162 Z" fill="#e2e8f0" />
        {/* Animated falling paper strips */}
        <g className="vv-box vv-anim-slide-down">
          {[118, 129, 140, 151, 162, 173, 182].map((sx, idx) => (
            <rect
              key={sx}
              x={sx}
              y="88"
              width="6"
              height={idx % 2 === 0 ? '48' : '40'}
              rx="1.5"
              fill={idx % 2 === 0 ? '#ffffff' : '#dbeafe'}
            />
          ))}
        </g>
      </g>
      {/* Dark cutter head */}
      <rect x="92" y="62" width="120" height="28" rx="8" fill="#334155" {...ST} />
      <line x1="108" y1="68" x2="196" y2="68" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
      <circle cx="196" cy="78" r="3.5" fill="#38bdf8" />
    </VocabSvgCanvas>
  ),

  'spreadsheet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={108} ry={8} />
      {/* Spreadsheet window */}
      <rect x="34" y="22" width="236" height="146" rx="12" fill="#ffffff" {...ST} />
      <rect x="34" y="22" width="236" height="26" rx="12" fill="#16a34a" />
      <rect x="34" y="36" width="236" height="12" fill="#16a34a" />
      <circle cx="50" cy="35" r="3.5" fill="#bbf7d0" />
      <circle cx="62" cy="35" r="3.5" fill="#bbf7d0" />
      {/* Sigma formula bar */}
      <rect x="36" y="48" width="232" height="18" fill="#f8fafc" />
      <path d="M 53 52 L 45 52 L 49.5 57 L 45 62 L 53 62" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="62" y1="57" x2="156" y2="57" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      {/* Header strips & grid */}
      <rect x="58" y="66" width="210" height="16" fill="#dcfce7" />
      <rect x="36" y="66" width="22" height="100" fill="#f1f5f9" />
      {[66, 82, 104, 126, 148].map((gy) => (
        <line key={gy} x1="36" y1={gy} x2="268" y2={gy} stroke="#cbd5e1" strokeWidth="1.5" />
      ))}
      {[58, 110, 162, 214].map((gx) => (
        <line key={gx} x1={gx} y1="66" x2={gx} y2="166" stroke="#cbd5e1" strokeWidth="1.5" />
      ))}
      {/* Cell data bars + active selected cell */}
      <line x1="68" y1="93" x2="98" y2="93" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="68" y1="115" x2="94" y2="115" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="68" y1="137" x2="100" y2="137" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="120" y1="93" x2="150" y2="93" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      <rect x="110" y="104" width="52" height="22" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.6" />
      <rect x="159" y="123" width="6" height="6" fill="#16a34a" />
      {/* Floating chart card */}
      <rect x="182" y="96" width="76" height="62" rx="8" fill="#ffffff" {...ST_THIN} />
      <g className="vv-box vv-anim-grow">
        <rect x="194" y="128" width="12" height="22" rx="2" fill="#3b82f6" />
        <rect x="214" y="116" width="12" height="34" rx="2" fill="#16a34a" />
        <rect x="234" y="106" width="12" height="44" rx="2" fill="#f59e0b" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Paper, files, and planning (11 terms)
     ======================================================================== */

  'bulletin board / notice board (also used in the UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={112} ry={8} />
      {/* Wooden frame & warm cork surface */}
      <rect x="30" y="22" width="244" height="146" rx="10" fill="#b47b4c" {...ST} />
      <rect x="42" y="34" width="220" height="122" rx="4" fill="#d99b66" {...ST_THIN} />
      {/* Cork speckles */}
      {[
        [62, 142],
        [98, 146],
        [156, 102],
        [238, 46],
        [246, 144],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2" fill="#85532c" opacity="0.35" />
      ))}
      {/* Note 1: Pinned white memo */}
      <g transform="rotate(-6 88 86)">
        <rect x="56" y="48" width="64" height="76" rx="3" fill="#ffffff" {...ST_THIN} />
        <rect x="64" y="58" width="48" height="8" rx="2" fill="#dbeafe" />
        <line x1="64" y1="76" x2="110" y2="76" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="64" y1="88" x2="104" y2="88" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="64" y1="100" x2="96" y2="100" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="88" cy="52" r="5.5" fill="#ef4444" {...ST_THIN} />
      </g>
      {/* Note 2: Yellow reminder square */}
      <g transform="rotate(5 162 70)">
        <rect x="136" y="44" width="52" height="52" rx="3" fill="#fef08a" {...ST_THIN} />
        <path d="M 152 72 L 159 79 L 173 64" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="162" cy="48" r="5.5" fill="#285bcc" {...ST_THIN} />
      </g>
      {/* Note 3: Sky-blue flyer */}
      <g transform="rotate(-3 222 96)">
        <rect x="196" y="58" width="54" height="74" rx="3" fill="#dbeafe" {...ST_THIN} />
        <rect x="204" y="68" width="38" height="28" rx="2" fill="#ffffff" />
        <circle cx="232" cy="77" r="4.5" fill="#fbbf24" />
        <polygon points="204,96 218,80 232,96" fill="#3b82f6" />
        <line x1="204" y1="106" x2="240" y2="106" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="204" y1="116" x2="232" y2="116" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="223" cy="62" r="5.5" fill="#16a34a" {...ST_THIN} />
      </g>
      {/* Note 4: Coral card at bottom */}
      <rect x="122" y="108" width="62" height="38" rx="3" fill="#fee2e2" {...ST_THIN} />
      <line x1="132" y1="124" x2="174" y2="124" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="132" y1="134" x2="162" y2="134" stroke="#f87171" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="153" cy="112" r="5.5" fill="#f59e0b" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'calendar': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={84} ry={8} />
      {/* Calendar page body & crimson header */}
      <rect x="62" y="28" width="180" height="138" rx="14" fill="#ffffff" {...ST} />
      <rect x="62" y="28" width="180" height="34" rx="14" fill="#ef4444" />
      <rect x="62" y="46" width="180" height="16" fill="#ef4444" />
      <line x1="62" y1="62" x2="242" y2="62" {...ST} />
      {/* Top spiral rings */}
      {[84, 111, 138, 165, 192, 219].map((rx) => (
        <rect key={rx} x={rx - 4} y="18" width="8" height="18" rx="4" fill="#334155" {...ST_THIN} />
      ))}
      {/* 7x4 date grid */}
      {Array.from({ length: 28 }, (_, idx) => {
        const col = idx % 7
        const row = Math.floor(idx / 7)
        const x = 75 + col * 22
        const y = 72 + row * 21
        const isTarget = col === 3 && row === 1
        const isWeekend = col === 0 || col === 6
        return (
          <g key={idx}>
            <rect
              x={x}
              y={y}
              width="17"
              height="16"
              rx="3.5"
              fill={isTarget ? '#285bcc' : isWeekend ? '#fee2e2' : '#eff4fb'}
              stroke={isTarget ? '#1e3a8a' : '#cbd5e1'}
              strokeWidth="1.4"
            />
            {isTarget && (
              <circle cx={x + 8.5} cy={y + 8} r="13" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="68 12" />
            )}
          </g>
        )
      })}
      {/* Curled bottom-right corner */}
      <polygon points="214,166 242,138 242,166" fill="#e2e8f0" />
      <path d="M 214 166 L 242 138 L 214 138 Z" fill="#cbd5e1" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'clipboard': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={175} rx={62} ry={7} />
      {/* Hardboard backing */}
      <rect x="86" y="28" width="132" height="142" rx="12" fill="#b47b4c" {...ST} />
      {/* Clipped white checklist sheets */}
      <rect x="99" y="43" width="108" height="115" rx="4" fill="#e2e8f0" {...ST_THIN} />
      <rect x="96" y="40" width="108" height="115" rx="4" fill="#ffffff" {...ST} />
      {/* Top chrome spring clip */}
      <circle cx="152" cy="22" r="9" fill="#cbd5e1" {...ST} />
      <circle cx="152" cy="22" r="3.8" fill="#f4f8fd" {...ST_THIN} />
      <rect x="120" y="26" width="64" height="20" rx="5" fill="#cbd5e1" {...ST} />
      <line x1="128" y1="33" x2="176" y2="33" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      {/* Checklist items */}
      {[62, 86, 110, 134].map((ry, idx) => {
        const checked = idx < 3
        return (
          <g key={ry}>
            <rect
              x="108"
              y={ry - 7}
              width="14"
              height="14"
              rx="3.5"
              fill={checked ? '#dcfce7' : '#f8fafc'}
              stroke={checked ? '#16a34a' : '#94a3b8'}
              strokeWidth="1.8"
            />
            {checked && (
              <path
                d={`M 111 ${ry} L 114 ${ry + 3} L 119.5 ${ry - 3.5}`}
                fill="none"
                stroke="#16a34a"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <line
              x1="130"
              y1={ry}
              x2={idx === 1 ? '186' : '192'}
              y2={ry}
              stroke={checked ? '#475569' : '#285bcc'}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  'diary': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={173} rx={58} ry={7} />
      {/* Satin bookmark ribbon */}
      <polygon points="136,156 136,178 143,172 150,178 150,156" fill="#ef4444" {...ST_THIN} />
      {/* Cream page block */}
      <rect x="96" y="26" width="114" height="136" rx="8" fill="#fef9c3" {...ST} />
      {/* Royal-purple personal hardcover */}
      <rect x="88" y="22" width="114" height="136" rx="10" fill="#7c3aed" {...ST} />
      <path d="M 88 32 A 10 10 0 0 1 98 22 L 106 22 L 106 158 L 98 158 A 10 10 0 0 1 88 148 Z" fill="#5b21b6" {...ST} />
      {/* Personal heart emblem embossed on cover */}
      <circle cx="150" cy="84" r="24" fill="#ede9fe" stroke="#c4b5fd" strokeWidth="2" />
      <path
        d="M 150 96 C 134 86 136 72 144 72 C 148 72 150 76 150 78 C 150 76 152 72 156 72 C 164 72 166 86 150 96 Z"
        fill="#ec4899"
        stroke="#be185d"
        strokeWidth="1.8"
      />
      {/* Brass strap & personal lock */}
      <rect x="184" y="78" width="30" height="18" rx="5" fill="#fbbf24" {...ST} />
      <circle cx="204" cy="102" r="9.5" fill="#f59e0b" {...ST} />
      <circle cx="204" cy="101" r="2.2" fill="#1e2f47" />
      <line x1="204" y1="102" x2="204" y2="106" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'envelope': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={96} ry={8} />
      {/* Envelope body & crisp folded flaps */}
      <rect x="52" y="44" width="200" height="108" rx="8" fill="#fffbeb" {...ST} />
      <polygon points="54,48 134,100 54,148" fill="#fef3c7" />
      <polygon points="250,48 170,100 250,148" fill="#fef3c7" />
      <path d="M 56 150 L 128 96 L 176 96 L 248 150" fill="#fde68a" {...ST} />
      {/* Top closure flap */}
      <path d="M 56 50 L 152 118 L 248 50" fill="none" stroke="#0f172a" strokeWidth="4" opacity="0.1" />
      <path d="M 54 46 L 152 114 L 250 46 Z" fill="#fef08a" {...ST} />
      {/* Crimson wax seal */}
      <circle cx="152" cy="110" r="14" fill="#ef4444" {...ST} />
      <circle cx="152" cy="110" r="9" fill="none" stroke="#fecaca" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'file / files': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={171} rx={96} ry={8} />
      {/* Two upright lever-arch spines on left */}
      {[
        [52, '#285bcc'],
        [90, '#0d9488'],
      ].map(([fx, col], idx) => (
        <g key={idx}>
          <rect x={fx} y="28" width="34" height="136" rx="4" fill={col} {...ST} />
          <rect x={fx + 6} y="40" width="22" height="44" rx="2" fill="#ffffff" {...ST_THIN} />
          <line x1={fx + 10} y1="52" x2={fx + 24} y2="52" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          <line x1={fx + 10} y1="62" x2={fx + 22} y2="62" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <circle cx={fx + 17} cy="142" r="6.5" fill="#cbd5e1" {...ST_THIN} />
          <circle cx={fx + 17} cy="142" r="3" fill="#1e2f47" />
        </g>
      ))}
      {/* Open ring-binder file on right */}
      <rect x="134" y="30" width="112" height="134" rx="6" fill="#1e3a8a" {...ST} />
      <rect x="134" y="30" width="18" height="134" rx="4" fill="#172554" {...ST} />
      {/* Divider tabs & 2-ring punched pages */}
      <rect x="234" y="46" width="16" height="22" rx="3" fill="#ef4444" {...ST_THIN} />
      <rect x="234" y="74" width="16" height="22" rx="3" fill="#fbbf24" {...ST_THIN} />
      <rect x="234" y="102" width="16" height="22" rx="3" fill="#22c55e" {...ST_THIN} />
      <rect x="150" y="38" width="88" height="118" rx="3" fill="#ffffff" {...ST} />
      <line x1="168" y1="58" x2="224" y2="58" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="168" y1="76" x2="220" y2="76" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="168" y1="92" x2="216" y2="92" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="168" y1="108" x2="222" y2="108" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      {/* Silver binder D-rings */}
      {[68, 124].map((ry) => (
        <g key={ry}>
          <circle cx="160" cy={ry} r="4" fill="#cbd5e1" {...ST_THIN} />
          <path d={`M 144 ${ry} Q 152 ${ry - 8} 160 ${ry}`} fill="none" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          <path d={`M 144 ${ry} Q 152 ${ry - 8} 160 ${ry}`} fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'folder / folders': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={98} ry={8} />
      {/* Rear sky-blue tabbed folder */}
      <path
        d="M 52 44 L 142 44 L 148 30 Q 150 26 156 26 L 208 26 Q 214 26 216 32 L 220 44 L 228 44 Q 234 44 234 50 L 234 140 L 52 140 Z"
        fill="#3b82f6"
        {...ST}
      />
      <rect x="66" y="38" width="154" height="92" rx="3" fill="#eff6ff" {...ST_THIN} />
      {/* Front golden manila tabbed folder */}
      <path
        d="M 68 56 L 68 42 Q 68 36 74 36 L 130 36 Q 136 36 140 44 L 144 52 L 240 52 Q 246 52 246 58 L 246 156 L 68 156 Z"
        fill="#f59e0b"
        {...ST}
      />
      {/* Crisp white sheets tucked inside */}
      <polygon points="80,58 234,54 238,148 76,148" fill="#ffffff" {...ST_THIN} />
      <polygon points="88,63 240,60 242,150 82,150" fill="#f8fafc" {...ST_THIN} />
      {/* Open angled front leaf */}
      <path
        d="M 68 156 L 80 70 Q 81 64 88 64 L 250 64 Q 256 64 255 70 L 246 156 Z"
        fill="#fbbf24"
        {...ST}
      />
      <rect x="178" y="78" width="54" height="16" rx="3" fill="#ffffff" {...ST_THIN} />
      <line x1="186" y1="86" x2="222" y2="86" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'letter': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={158} cy={173} rx={78} ry={8} />
      {/* Muted envelope corner behind for mail context */}
      <g transform="rotate(-9 102 68)">
        <rect x="44" y="34" width="116" height="72" rx="6" fill="#fde68a" {...ST_THIN} />
        <path d="M 46 36 L 102 76 L 158 36" fill="none" {...ST_THIN} />
      </g>
      {/* Unfolded correspondence letter sheet */}
      <g transform="rotate(3 166 96)">
        <rect x="98" y="22" width="136" height="148" rx="5" fill="#ffffff" {...ST} />
        {/* Tri-fold creases */}
        <line x1="102" y1="71" x2="230" y2="71" stroke="#e2e8f0" strokeWidth="1.6" strokeDasharray="4 4" />
        <line x1="102" y1="120" x2="230" y2="120" stroke="#e2e8f0" strokeWidth="1.6" strokeDasharray="4 4" />
        {/* Header crest & date line */}
        <circle cx="118" cy="38" r="6" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
        <line x1="186" y1="38" x2="218" y2="38" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        {/* Salutation & body paragraphs */}
        <line x1="112" y1="56" x2="148" y2="56" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        {[78, 90, 102, 114, 128].map((ly, idx) => (
          <line
            key={ly}
            x1="112"
            y1={ly}
            x2={idx === 4 ? '184' : '218'}
            y2={ly}
            stroke="#64748b"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ))}
        {/* Handwritten fountain-pen signature flourish */}
        <path
          d="M 162 150 Q 170 138 174 150 T 188 145 Q 196 138 202 149 T 220 146"
          fill="none"
          stroke="#285bcc"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'notepad': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={64} ry={7} />
      {/* Stacked pad edge */}
      <rect x="91" y="26" width="126" height="142" rx="5" fill="#eab308" {...ST} />
      {/* Canary yellow ruled notepad */}
      <rect x="86" y="22" width="126" height="142" rx="5" fill="#fef08a" {...ST} />
      <line x1="108" y1="38" x2="108" y2="164" stroke="#f87171" strokeWidth="1.8" />
      {[56, 70, 84, 98, 112, 126, 140].map((ry) => (
        <line key={ry} x1="88" y1={ry} x2="210" y2={ry} stroke="#60a5fa" strokeWidth="1.5" />
      ))}
      {/* Wavy handwritten notes on top lines */}
      <path d="M 116 53 Q 130 49 144 53 T 176 53" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 116 67 Q 134 63 152 67 T 192 67" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 116 81 Q 128 78 140 81 T 164 81" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
      {/* Top dark head-strip binding */}
      <rect x="86" y="20" width="126" height="18" rx="4" fill="#1e2f47" {...ST} />
      <line x1="112" y1="29" x2="124" y2="29" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="174" y1="29" x2="186" y2="29" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      {/* Bottom-right curl */}
      <polygon points="184,164 212,136 212,164" fill="#ca8a04" />
      <path d="M 184 164 Q 188 140 212 136 Z" fill="#fde047" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'planner': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={114} ry={8} />
      {/* Index tabs sticking out right */}
      <rect x="262" y="42" width="12" height="20" rx="3" fill="#ef4444" {...ST_THIN} />
      <rect x="262" y="68" width="12" height="20" rx="3" fill="#fbbf24" {...ST_THIN} />
      <rect x="262" y="94" width="12" height="20" rx="3" fill="#22c55e" {...ST_THIN} />
      <rect x="262" y="120" width="12" height="20" rx="3" fill="#3b82f6" {...ST_THIN} />
      {/* Open leatherette cover & two-page spread */}
      <rect x="34" y="28" width="234" height="136" rx="10" fill="#1e2f47" {...ST} />
      <rect x="42" y="34" width="104" height="124" rx="4" fill="#ffffff" {...ST_THIN} />
      <rect x="158" y="34" width="102" height="124" rx="4" fill="#ffffff" {...ST_THIN} />
      {/* Left page: Time-slot schedule blocks */}
      <circle cx="56" cy="48" r="6" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
      <polyline points="56,44 56,48 59,49" fill="none" stroke="#285bcc" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="68" y1="48" x2="132" y2="48" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      {[
        [64, '#dbeafe', '#2563eb'],
        [92, '#dcfce7', '#16a34a'],
        [120, '#fef3c7', '#d97706'],
      ].map(([by, bg, bar], idx) => (
        <g key={idx}>
          <rect x="52" y={by} width="84" height="20" rx="4" fill={bg} />
          <rect x="52" y={by} width="5" height="20" rx="2.5" fill={bar} />
        </g>
      ))}
      {/* Right page: Weekly boxes & priorities */}
      {[46, 74].map((wy) => (
        <rect key={wy} x="170" y={wy} width="80" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
      ))}
      {[108, 126, 142].map((ty, idx) => (
        <g key={ty}>
          <circle cx="176" cy={ty} r="4" fill={idx === 0 ? '#22c55e' : '#cbd5e1'} />
          <line x1="186" y1={ty} x2="244" y2={ty} stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
      {/* Center wire-O binding rings */}
      {[44, 62, 80, 98, 116, 134, 148].map((ry) => (
        <rect key={ry} x="142" y={ry} width="20" height="5" rx="2.5" fill="#94a3b8" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  'sticky notes': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={102} cy={164} rx={56} ry={7} />
      {/* Thick stacked yellow sticky-note pad */}
      <rect x="54" y="60" width="98" height="96" rx="3" fill="#ca8a04" {...ST} />
      <rect x="50" y="54" width="98" height="96" rx="3" fill="#fde047" {...ST} />
      <rect x="52" y="56" width="94" height="14" fill="#facc15" />
      <path d="M 50 150 L 118 150 Q 136 148 148 132 L 148 54" fill="none" {...ST} />
      <line x1="66" y1="86" x2="128" y2="86" stroke="#854d0e" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="66" y1="102" x2="116" y2="102" stroke="#a16207" strokeWidth="2.6" strokeLinecap="round" />
      {/* Peeled pink note at top-right */}
      <g transform="rotate(6 206 60)">
        <path d="M 172 94 Q 208 102 242 88 L 240 98 Q 206 108 172 96 Z" fill="#0f172a" opacity="0.12" />
        <path d="M 170 26 L 242 26 L 242 86 Q 214 96 170 92 Z" fill="#fbcfe8" {...ST} />
        <rect x="172" y="28" width="68" height="11" fill="#f472b6" opacity="0.45" />
        <line x1="184" y1="54" x2="228" y2="54" stroke="#9d174d" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="184" y1="68" x2="218" y2="68" stroke="#be185d" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Peeled sky-blue note at bottom-right */}
      <g transform="rotate(-5 216 132)">
        <path d="M 180 162 Q 216 170 252 156 L 250 166 Q 216 174 180 164 Z" fill="#0f172a" opacity="0.12" />
        <path d="M 178 98 L 252 98 L 252 156 Q 222 166 178 162 Z" fill="#bae6fd" {...ST} />
        <rect x="180" y="100" width="70" height="11" fill="#38bdf8" opacity="0.45" />
        <path d="M 202 132 L 211 141 L 230 121" fill="none" stroke="#0369a1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Writing and desk supplies (17 terms)
     ======================================================================== */

  'adhesive tape': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={164} rx={98} ry={8} />
      {/* Translucent amber-gold tape roll */}
      <circle cx="114" cy="92" r="44" fill="#fde68a" {...ST} />
      <circle cx="114" cy="92" r="34" fill="none" stroke="#f59e0b" strokeWidth="1.6" />
      <circle cx="114" cy="92" r="22" fill="#ffffff" {...ST} />
      <circle cx="114" cy="92" r="12" fill="#f4f8fd" {...ST_THIN} />
      {/* Stretched translucent tape strip going to serrated cutter */}
      <polygon points="134,53 242,96 258,84 252,78 240,89 144,50" fill="#fef08a" opacity="0.85" {...ST_THIN} />
      {/* Serrated steel cutter teeth */}
      <polyline points="236,96 240,90 243,97 247,91 250,99" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Weighted royal-blue dispenser body */}
      <path
        d="M 48 134 C 48 96 74 88 96 104 C 114 118 138 118 160 108 C 186 96 212 94 242 98 L 246 108 L 246 150 Q 246 158 238 158 L 56 158 Q 48 158 48 150 Z"
        fill="#285bcc"
        {...ST}
      />
      <path d="M 62 146 L 232 146" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
      <path d="M 60 116 Q 76 104 94 114" fill="none" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'binder clip': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={88} ry={8} />
      {/* Rear chrome wire loop */}
      <path
        d="M 140 84 L 148 32 Q 150 22 162 22 L 184 22 Q 196 22 192 34 L 174 84"
        fill="none"
        stroke="#64748b"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      {/* Clamped white paper stack */}
      <rect x="66" y="138" width="172" height="22" rx="4" fill="#ffffff" {...ST} />
      <line x1="74" y1="145" x2="230" y2="145" stroke="#cbd5e1" strokeWidth="1.8" />
      <line x1="74" y1="152" x2="230" y2="152" stroke="#cbd5e1" strokeWidth="1.8" />
      {/* Black spring-steel triangular wedge body */}
      <polygon points="100,140 124,82 180,82 204,140" fill="#1e2f47" {...ST} />
      <polygon points="108,136 128,88 152,88 142,136" fill="#334155" />
      {/* Rolled pinch cylinders */}
      <circle cx="102" cy="140" r="6" fill="#475569" {...ST_THIN} />
      <circle cx="202" cy="140" r="6" fill="#475569" {...ST_THIN} />
      {/* Front gleaming silver wire handle */}
      <path
        d="M 134 88 L 122 30 Q 120 18 134 18 L 166 18 Q 180 18 178 30 L 168 88"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="6.4"
        strokeLinecap="round"
      />
      <path
        d="M 134 88 L 122 30 Q 120 18 134 18 L 166 18 Q 180 18 178 30 L 168 88"
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  'correction fluid': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={169} rx={104} ry={8} />
      {/* Ruled paper with dark ink mistake covered by bright white-out strip */}
      <rect x="112" y="88" width="154" height="74" rx="6" fill="#ffffff" {...ST} />
      <line x1="120" y1="108" x2="256" y2="108" stroke="#93c5fd" strokeWidth="1.5" />
      <line x1="120" y1="128" x2="256" y2="128" stroke="#93c5fd" strokeWidth="1.5" />
      <line x1="120" y1="148" x2="256" y2="148" stroke="#93c5fd" strokeWidth="1.5" />
      <path d="M 128 126 Q 144 116 158 126 T 192 124 T 242 126" fill="none" stroke="#1e2f47" strokeWidth="3.6" strokeLinecap="round" />
      {/* Opaque white correction patch */}
      <rect x="156" y="115" width="56" height="20" rx="7" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.8" />
      <StarFourPoint cx={210} cy={108} r={6.5} fill="#38bdf8" className="vv-anim-twinkle" />
      {/* Correction fluid bottle on left */}
      <rect x="64" y="64" width="24" height="12" rx="3" fill="#cbd5e1" {...ST} />
      <path d="M 50 92 L 62 76 L 90 76 L 102 92 L 102 154 Q 102 162 94 162 L 58 162 Q 50 162 50 154 Z" fill="#ffffff" {...ST} />
      <rect x="52" y="106" width="48" height="28" fill="#285bcc" />
      <rect x="52" y="106" width="48" height="6" fill="#ef4444" />
      {/* Angled brush applicator wand */}
      <g transform="rotate(28 168 78)">
        <rect x="154" y="24" width="24" height="36" rx="5" fill="#ef4444" {...ST} />
        <line x1="160" y1="30" x2="160" y2="54" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" />
        <line x1="166" y1="60" x2="166" y2="104" stroke="#334155" strokeWidth="4" />
        <path d="M 161 104 L 171 104 L 169 120 Q 166 124 163 120 Z" fill="#ffffff" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'thumbtack / drawing pin (mainly UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={108} ry={8} />
      {/* Cork board & memo strip at bottom */}
      <rect x="44" y="138" width="216" height="28" rx="8" fill="#d99b66" {...ST} />
      <rect x="64" y="131" width="176" height="9" rx="2" fill="#ffffff" {...ST_THIN} />
      {/* Left: Flanged red pushpin / thumbtack */}
      <g transform="rotate(-14 106 94)">
        <polygon points="102,102 106,138 110,102" fill="#cbd5e1" {...ST_THIN} />
        <ellipse cx="106" cy="98" rx="22" ry="8" fill="#dc2626" {...ST} />
        <path d="M 92 68 L 90 96 L 122 96 L 120 68 Z" fill="#ef4444" {...ST} />
        <ellipse cx="106" cy="68" rx="18" ry="7" fill="#f87171" {...ST} />
      </g>
      {/* Right: Classic UK flat-domed brass drawing pin */}
      <g transform="rotate(14 198 94)">
        <polygon points="194,86 198,134 202,86" fill="#cbd5e1" {...ST_THIN} />
        <ellipse cx="198" cy="76" rx="28" ry="12" fill="#fbbf24" {...ST} />
        <path d="M 180 73 A 18 7 0 0 1 214 71" fill="none" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="198" cy="76" r="3" fill="#d97706" />
      </g>
    </VocabSvgCanvas>
  ),

  'eraser / rubber (UK, for an eraser)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={171} rx={108} ry={8} />
      {/* Paper sheet showing half-erased graphite line + crumbs */}
      <rect x="38" y="116" width="228" height="48" rx="6" fill="#ffffff" {...ST} />
      <path d="M 56 140 Q 80 128 104 140 T 146 138" fill="none" stroke="#334155" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M 146 138 Q 168 134 188 140" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="4 5" strokeLinecap="round" />
      <circle cx="192" cy="148" r="2.8" fill="#cbd5e1" />
      <circle cx="204" cy="143" r="2.2" fill="#94a3b8" />
      <circle cx="199" cy="153" r="2" fill="#cbd5e1" />
      {/* Angled block eraser in blue-and-red sleeve */}
      <g transform="rotate(-28 172 88)">
        <rect x="114" y="64" width="116" height="46" rx="10" fill="#ffffff" {...ST} />
        <path d="M 114 98 L 230 98 A 10 10 0 0 1 220 110 L 124 110 A 10 10 0 0 1 114 98 Z" fill="#e2e8f0" />
        <rect x="152" y="62" width="78" height="50" rx="5" fill="#285bcc" {...ST} />
        <rect x="164" y="62" width="12" height="50" fill="#ef4444" {...ST_THIN} />
        <rect x="176" y="62" width="8" height="50" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'highlighter': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={108} ry={8} />
      {/* Paper with neon yellow highlighted text line */}
      <rect x="38" y="114" width="228" height="50" rx="7" fill="#ffffff" {...ST} />
      <rect x="56" y="127" width="136" height="24" rx="4" fill="#fde047" />
      <line x1="66" y1="139" x2="226" y2="139" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <StarFourPoint cx={186} cy={118} r={7} fill="#eab308" className="vv-anim-twinkle" />
      {/* Angled chisel-tip neon highlighter */}
      <g transform="rotate(-34 206 84)">
        {/* Chisel felt nib */}
        <polygon points="140,80 156,75 156,91 138,89" fill="#eab308" {...ST} />
        {/* Dark nozzle collar */}
        <rect x="156" y="73" width="16" height="20" rx="2" fill="#334155" {...ST} />
        {/* Chunky fluorescent yellow barrel */}
        <rect x="172" y="67" width="92" height="32" rx="7" fill="#facc15" {...ST} />
        <line x1="182" y1="75" x2="250" y2="75" stroke="#fef9c3" strokeWidth="3" strokeLinecap="round" />
        {/* Posted dark end-cap */}
        <rect x="254" y="69" width="18" height="28" rx="5" fill="#1e2f47" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'hole punch': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={166} rx={104} ry={8} />
      {/* Punched white paper sheet on right showing 2 crisp round holes */}
      <g transform="rotate(7 222 118)">
        <rect x="176" y="68" width="88" height="100" rx="4" fill="#ffffff" {...ST} />
        <circle cx="192" cy="96" r="6.5" fill="#f4f8fd" {...ST} />
        <circle cx="192" cy="138" r="6.5" fill="#f4f8fd" {...ST} />
        <line x1="210" y1="96" x2="250" y2="96" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="210" y1="117" x2="246" y2="117" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="210" y1="138" x2="248" y2="138" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Heavy-duty two-hole punch */}
      <rect x="46" y="128" width="144" height="26" rx="8" fill="#334155" {...ST} />
      <rect x="86" y="92" width="10" height="36" fill="#cbd5e1" {...ST} />
      <rect x="142" y="92" width="10" height="36" fill="#cbd5e1" {...ST} />
      <path d="M 60 128 L 60 84 Q 60 74 72 74 L 84 74 L 84 128 Z" fill="#475569" {...ST} />
      <path
        d="M 56 84 Q 124 40 198 64 Q 208 68 202 80 Q 130 66 66 98 Z"
        fill="#285bcc"
        {...ST}
      />
      <circle cx="72" cy="88" r="4.5" fill="#e2e8f0" {...ST_THIN} />
      {/* Punched confetti dots */}
      <circle cx="114" cy="162" r="5" fill="#dbeafe" {...ST_THIN} />
      <circle cx="132" cy="164" r="5" fill="#fde047" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'paper clips': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Note card corner clipped on left */}
      <rect x="36" y="48" width="96" height="108" rx="6" fill="#ffffff" {...ST} />
      <line x1="52" y1="86" x2="114" y2="86" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="52" y1="102" x2="108" y2="102" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="52" y1="118" x2="98" y2="118" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      {/* Three Gem-style wire paper clips */}
      <GemPaperClip x={84} y={52} rot={0} scale={0.95} color="#285bcc" />
      <GemPaperClip x={174} y={98} rot={26} scale={1.38} color="#94a3b8" />
      <GemPaperClip x={238} y={110} rot={-20} scale={1.15} color="#ef4444" />
    </VocabSvgCanvas>
  ),

  'pen': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={96} ry={7} />
      {/* Smooth royal-blue ink flourish */}
      <path
        d="M 62 146 C 92 122 118 160 152 140 C 178 124 200 152 232 136"
        fill="none"
        stroke="#2563eb"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Sleek executive click ballpoint pen */}
      <g transform="rotate(-34 156 88)">
        {/* Ballpoint nib & chrome cone */}
        <line x1="56" y1="88" x2="64" y2="88" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <polygon points="62,88 86,80 86,96" fill="#cbd5e1" {...ST} />
        {/* Contoured dark grip */}
        <rect x="86" y="80" width="42" height="16" fill="#334155" {...ST} />
        {[94, 102, 110, 118].map((gx) => (
          <line key={gx} x1={gx} y1="82" x2={gx} y2="94" stroke="#64748b" strokeWidth="1.8" />
        ))}
        {/* Gold accent ring + sapphire barrel */}
        <rect x="128" y="79" width="7" height="18" fill="#fbbf24" {...ST_THIN} />
        <rect x="135" y="80" width="102" height="16" rx="4" fill="#1d4ed8" {...ST} />
        <line x1="144" y1="85" x2="226" y2="85" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
        {/* Pocket clip & click plunger */}
        <path d="M 226 80 L 226 72 L 176 72 Q 170 72 170 76" fill="none" stroke="#cbd5e1" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 226 80 L 226 72 L 176 72 Q 170 72 170 76" fill="none" stroke="#1e2f47" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="237" y="83" width="14" height="10" rx="3" fill="#cbd5e1" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'pencil': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={96} ry={7} />
      {/* Graphite sketch curve */}
      <path d="M 56 146 Q 88 128 120 146 T 186 142" fill="none" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      {/* Classic hexagonal #2 wooden pencil */}
      <g transform="rotate(-34 156 88)">
        {/* Sharpened cedar wood cone & graphite lead */}
        <polygon points="56,88 92,77 92,99" fill="#fbd3b4" {...ST} />
        <polygon points="56,88 70,83.5 70,92.5" fill="#1e2f47" />
        {/* Three hexagonal yellow facets */}
        <rect x="92" y="77" width="124" height="7" fill="#fef08a" />
        <rect x="92" y="84" width="124" height="8" fill="#facc15" />
        <rect x="92" y="92" width="124" height="7" fill="#eab308" />
        <path d="M 92 77 L 216 77 L 216 99 L 92 99 Q 86 95 92 91 Q 86 88 92 84 Q 86 80 92 77 Z" fill="none" {...ST} />
        <line x1="92" y1="84" x2="216" y2="84" stroke="#ca8a04" strokeWidth="1.4" />
        <line x1="92" y1="92" x2="216" y2="92" stroke="#a16207" strokeWidth="1.4" />
        {/* Metal ferrule & pink eraser */}
        <rect x="216" y="77" width="16" height="22" fill="#cbd5e1" {...ST} />
        <line x1="221" y1="78" x2="221" y2="98" stroke="#64748b" strokeWidth="1.6" />
        <line x1="227" y1="78" x2="227" y2="98" stroke="#64748b" strokeWidth="1.6" />
        <path d="M 232 77 L 244 77 A 8 8 0 0 1 252 85 L 252 91 A 8 8 0 0 1 244 99 L 232 99 Z" fill="#f472b6" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'pencil sharpener': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={158} cy={166} rx={86} ry={8} />
      {/* Pencil tip entering left side */}
      <rect x="26" y="82" width="76" height="22" fill="#facc15" {...ST} />
      <line x1="28" y1="89" x2="100" y2="89" stroke="#fef08a" strokeWidth="3" />
      <polygon points="102,82 128,90 128,96 102,104" fill="#fbd3b4" {...ST} />
      {/* Scalloped wood & graphite pencil shaving curling out */}
      <path
        d="M 174 86 C 204 54 248 64 248 98 C 248 130 210 148 184 134 C 170 126 174 106 192 104 C 208 102 222 114 214 126 L 198 112 Z"
        fill="#fbd3b4"
        {...ST}
      />
      <path
        d="M 186 74 C 212 52 252 64 252 98 C 252 128 220 148 190 138"
        fill="none"
        stroke="#eab308"
        strokeWidth="4.5"
        strokeDasharray="10 6"
        strokeLinecap="round"
      />
      {/* Handheld blue wedge sharpener */}
      <rect x="108" y="60" width="90" height="66" rx="10" fill="#3b82f6" {...ST} />
      <circle cx="153" cy="60" r="14" fill="#2563eb" opacity="0.45" />
      {/* Angled steel blade & slotted screw */}
      <polygon points="122,74 186,70 186,106 122,100" fill="#e2e8f0" {...ST} />
      <line x1="124" y1="97" x2="184" y2="103" stroke="#94a3b8" strokeWidth="3" />
      <circle cx="156" cy="87" r="6" fill="#64748b" {...ST_THIN} />
      <line x1="152" y1="85" x2="160" y2="89" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'rubber band': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={164} rx={88} ry={8} />
      {/* Background rolled paper scroll bound by an elastic band */}
      <g transform="rotate(-10 206 58)">
        <rect x="150" y="42" width="110" height="28" rx="14" fill="#ffffff" {...ST} />
        <ellipse cx="252" cy="56" rx="8" ry="14" fill="#e2e8f0" {...ST_THIN} />
        <rect x="198" y="39" width="10" height="34" rx="4" fill="#ef4444" {...ST} />
      </g>
      {/* Foreground stretchy tan/amber elastic rubber band */}
      <path
        d="M 52 118 C 46 86 88 78 122 98 C 154 116 196 86 216 112 C 234 136 198 160 160 144 C 126 130 60 154 52 118 Z"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 52 118 C 46 86 88 78 122 98 C 154 116 196 86 216 112 C 234 136 198 160 160 144 C 126 130 60 154 52 118 Z"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="8.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 60 100 C 78 88 102 90 120 100"
        fill="none"
        stroke="#fef08a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  'ruler': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={104} ry={7} />
      {/* Angled translucent acrylic ruler */}
      <g transform="rotate(-18 152 96)">
        {/* Measured guideline above */}
        <line x1="40" y1="56" x2="220" y2="56" stroke="#285bcc" strokeWidth="2.2" strokeDasharray="5 4" />
        <line x1="40" y1="50" x2="40" y2="62" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="220" y1="50" x2="220" y2="62" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
        {/* Ruler body */}
        <rect x="26" y="70" width="252" height="52" rx="6" fill="#bae6fd" {...ST} />
        <rect x="28" y="72" width="248" height="16" rx="3" fill="#e0f2fe" />
        <circle cx="260" cy="96" r="7" fill="#f4f8fd" {...ST_THIN} />
        {/* Graduation ticks + pure numeric marks */}
        {Array.from({ length: 16 }, (_, i) => {
          const tx = 42 + i * 13
          const major = i % 5 === 0
          return (
            <g key={i}>
              <line
                x1={tx}
                y1="70"
                x2={tx}
                y2={major ? '87' : i % 2 === 0 ? '82' : '78'}
                stroke="#1e2f47"
                strokeWidth={major ? '2.2' : '1.5'}
              />
              {major && (
                <text x={tx} y="102" textAnchor="middle" fill="#1e2f47" fontSize="10.5" fontWeight="800">
                  {i}
                </text>
              )}
            </g>
          )
        })}
      </g>
    </VocabSvgCanvas>
  ),

  'scissors': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Paper sheet being cut cleanly along dashed line */}
      <path d="M 164 34 L 268 34 L 268 158 L 208 158 L 204 102 L 196 158 L 164 158 Z" fill="#ffffff" {...ST} />
      <line x1="204" y1="38" x2="204" y2="96" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 5" />
      {/* Lower steel blade */}
      <polygon points="122,110 226,64 218,56 116,96" fill="#94a3b8" {...ST} />
      {/* Upper steel blade */}
      <polygon points="122,84 228,128 220,136 116,98" fill="#e2e8f0" {...ST} />
      {/* Pivot screw */}
      <circle cx="140" cy="97" r="5" fill="#334155" {...ST_THIN} />
      <circle cx="140" cy="97" r="1.8" fill="#cbd5e1" />
      {/* Ergonomic coral-orange ring handles */}
      <g>
        <path
          d="M 122 88 L 94 64 C 76 48 46 56 48 76 C 50 94 78 96 98 86 Z"
          fill="#ef4444"
          {...ST}
        />
        <ellipse cx="74" cy="73" rx="14" ry="9" transform="rotate(14 74 73)" fill="#f4f8fd" {...ST_THIN} />
        <path
          d="M 122 106 L 94 130 C 74 148 44 138 48 116 C 52 98 80 98 98 108 Z"
          fill="#f97316"
          {...ST}
        />
        <ellipse cx="74" cy="121" rx="15" ry="10" transform="rotate(-14 74 121)" fill="#f4f8fd" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'stapler': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={160} rx={102} ry={8} />
      {/* Paper corner slipped into stapler jaw */}
      <polygon points="24,118 98,118 94,128 24,128" fill="#ffffff" {...ST_THIN} />
      {/* Steel base, rubber foot & front anvil */}
      <rect x="54" y="134" width="194" height="14" rx="5" fill="#334155" {...ST} />
      <rect x="66" y="130" width="38" height="5" rx="2" fill="#cbd5e1" {...ST_THIN} />
      <path d="M 212 134 L 218 94 L 240 94 L 242 134 Z" fill="#475569" {...ST} />
      {/* Hinged magazine channel & sculpted red handle */}
      <polygon points="62,92 232,108 230,120 60,104" fill="#cbd5e1" {...ST} />
      <path
        d="M 56 92 Q 56 66 88 68 L 232 88 Q 244 90 240 110 L 62 92 Z"
        fill="#ef4444"
        {...ST}
      />
      <path d="M 76 76 L 216 93" stroke="#fca5a5" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="229" cy="103" r="4.5" fill="#e2e8f0" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'staples': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={164} rx={96} ry={8} />
      {/* Cohesive isometric refill strip of silver staples */}
      <polygon points="56,82 184,42 218,56 90,96" fill="#e2e8f0" {...ST} />
      <polygon points="56,82 90,96 90,124 82,121 82,100 64,93 64,114 56,110" fill="#94a3b8" {...ST} />
      <polygon points="90,96 218,56 218,84 90,124" fill="#cbd5e1" {...ST} />
      {Array.from({ length: 12 }, (_, i) => {
        const t = (i + 1) / 13
        const xTop = 90 + t * 128
        const yTop = 96 - t * 40
        const xBack = 56 + t * 128
        const yBack = 82 - t * 40
        return (
          <g key={i}>
            <line x1={xBack} y1={yBack} x2={xTop} y2={yTop} stroke="#94a3b8" strokeWidth="1.2" />
            <line x1={xTop} y1={yTop} x2={xTop} y2={yTop + 28} stroke="#64748b" strokeWidth="1.2" />
          </g>
        )
      })}
      {/* Two individual U-shaped wire staples in front */}
      <path d="M 64 152 L 64 126 L 118 126 L 118 152" fill="none" stroke="#1e2f47" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 64 152 L 64 126 L 118 126 L 118 152" fill="none" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 138 158 L 138 132 L 192 132 L 192 158" fill="none" stroke="#1e2f47" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 138 158 L 138 132 L 192 132 L 192 158" fill="none" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Stapled white paper corner on right */}
      <polygon points="212,102 276,102 276,158 212,158" fill="#ffffff" {...ST} />
      <line x1="224" y1="118" x2="246" y2="108" stroke="#475569" strokeWidth="3.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'stationery': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Left: Ruled yellow memo pad + eraser */}
      <g transform="rotate(-7 82 126)">
        <rect x="46" y="92" width="68" height="68" rx="4" fill="#fef08a" {...ST} />
        <rect x="46" y="92" width="68" height="11" rx="3" fill="#1e2f47" />
        <line x1="54" y1="116" x2="104" y2="116" stroke="#60a5fa" strokeWidth="1.6" />
        <line x1="54" y1="130" x2="104" y2="130" stroke="#60a5fa" strokeWidth="1.6" />
        <line x1="54" y1="144" x2="94" y2="144" stroke="#60a5fa" strokeWidth="1.6" />
      </g>
      <rect x="76" y="146" width="38" height="18" rx="4" fill="#ffffff" {...ST} />
      <rect x="92" y="146" width="22" height="18" rx="3" fill="#285bcc" {...ST} />
      {/* Tools fanning out of desk caddy: ruler, scissors, pencil, pen */}
      <g transform="rotate(-14 148 76)">
        <rect x="136" y="28" width="20" height="72" rx="3" fill="#fde047" {...ST} />
        {[38, 48, 58, 68, 78].map((ty) => (
          <line key={ty} x1="136" y1={ty} x2="144" y2={ty} stroke="#1e2f47" strokeWidth="1.6" />
        ))}
      </g>
      <g>
        <line x1="168" y1="54" x2="164" y2="96" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
        <line x1="176" y1="54" x2="174" y2="96" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
        <circle cx="163" cy="44" r="9" fill="none" stroke="#f97316" strokeWidth="4.2" />
        <circle cx="180" cy="44" r="9" fill="none" stroke="#ef4444" strokeWidth="4.2" />
      </g>
      <g transform="rotate(14 192 78)">
        <rect x="186" y="34" width="11" height="64" fill="#facc15" {...ST} />
        <rect x="186" y="26" width="11" height="8" rx="2" fill="#f472b6" {...ST} />
      </g>
      <g transform="rotate(24 204 84)">
        <rect x="198" y="42" width="10" height="56" rx="3" fill="#2563eb" {...ST} />
        <line x1="208" y1="48" x2="212" y2="66" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Teal desk organizer cup */}
      <ellipse cx="172" cy="90" rx="38" ry="8" fill="#115e59" {...ST} />
      <path d="M 134 90 L 142 160 Q 172 168 202 160 L 210 90 Q 172 99 134 90 Z" fill="#0d9488" {...ST} />
      <path d="M 146 104 L 151 152" stroke="#5eead4" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      {/* Right: Pink sticky note & paper clip */}
      <g transform="rotate(6 244 138)">
        <rect x="220" y="116" width="46" height="44" rx="3" fill="#fbcfe8" {...ST} />
        <line x1="228" y1="132" x2="256" y2="132" stroke="#be185d" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="228" y1="144" x2="248" y2="144" stroke="#db2777" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),
  ...Object.fromEntries(office37Terms.map(kind=>[kind,()=> <Office37Art kind={kind}/>])),
}

export default LESSON_VECTORS
