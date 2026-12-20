import React from 'react'
import {
  AnalogClockDial,
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 75: Urban life (35 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   ========================================================================== */

function CloudPuff({ x, y, scale = 1, fill = '#ffffff', opacity = 0.92, className = '' }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      className={className || undefined}
      opacity={opacity}
    >
      <path
        d="M -22 6 H 24 A 9 9 0 0 0 24 -12 A 13 13 0 0 0 0 -17 A 11 11 0 0 0 -20 -10 A 8 8 0 0 0 -22 6 Z"
        fill={fill}
      />
    </g>
  )
}

function SedanSide({ x, y, body = '#3b82f6', roof = '#dbeafe', flip = false, brakeGlow = false }) {
  return (
    <g transform={`translate(${x} ${y}) ${flip ? 'scale(-1 1)' : ''}`}>
      <rect x="-24" y="-4" width="48" height="13" rx="5" fill={body} stroke="#1e2f47" strokeWidth="2" />
      <path
        d="M -15 -4 L -9 -14 H 10 L 17 -4 Z"
        fill={body}
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M -12 -4 L -7 -12 H 8 L 13 -4 Z" fill={roof} stroke="#1e2f47" strokeWidth="1.4" />
      <line x1="1" y1="-12" x2="1" y2="-4" stroke="#1e2f47" strokeWidth="1.4" />
      <circle cx="-13" cy="9" r="5" fill="#1e2f47" />
      <circle cx="-13" cy="9" r="2" fill="#cbd5e1" />
      <circle cx="13" cy="9" r="5" fill="#1e2f47" />
      <circle cx="13" cy="9" r="2" fill="#cbd5e1" />
      <rect x="21" y="-1" width="3.5" height="4" rx="1.5" fill="#fde047" />
      <rect x="-24.5" y="-1" width="3.5" height="4.5" rx="1.5" fill="#ef4444" />
      {brakeGlow && <circle cx="-24" cy="1" r="6" fill="#ef4444" opacity="0.42" />}
    </g>
  )
}

function BustPerson({ x, y, skin = '#fbd3b4', hair = '#1e2f47', shirt = '#285bcc', scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M -17 26 C -17 11 -10 5 0 5 C 10 5 17 11 17 26 Z"
        fill={shirt}
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="-7" r="9.5" fill={skin} stroke="#1e2f47" strokeWidth="2.1" />
      <path
        d="M -9.5 -8 C -9.5 -16 9.5 -16 9.5 -8 C 7 -12 -7 -12 -9.5 -8 Z"
        fill={hair}
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Places and urban communities (14 terms)
     ======================================================================== */
  'apartment': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <CloudPuff x={52} y={40} scale={0.85} />
      <CloudPuff x={256} y={34} scale={0.75} />
      <GroundShadow cx={158} cy={170} rx={86} ry={8} />

      {/* Residential apartment block */}
      <rect x="92" y="24" width="132" height="142" rx="6" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="86" y="18" width="144" height="10" rx="4" fill="#435b7a" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="92" y1="60" x2="224" y2="60" stroke="#c9d8eb" strokeWidth="1.8" />
      <line x1="92" y1="96" x2="224" y2="96" stroke="#c9d8eb" strokeWidth="1.8" />
      <line x1="92" y1="132" x2="224" y2="132" stroke="#c9d8eb" strokeWidth="1.8" />

      {/* Neighboring apartment windows (muted cool glass) */}
      {[
        [104, 34], [166, 34],
        [166, 68],
        [104, 104], [166, 104],
      ].map(([wx, wy], i) => (
        <g key={i}>
          <rect x={wx} y={wy} width="46" height="20" rx="3" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.8" />
          <line x1={wx + 23} y1={wy} x2={wx + 23} y2={wy + 20} stroke="#1e2f47" strokeWidth="1.5" />
          <rect x={wx - 2} y={wy + 18} width="50" height="4" rx="1.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.4" />
        </g>
      ))}

      {/* Highlighted single family apartment unit (2nd floor down on left) */}
      <rect x="96" y="62" width="62" height="32" rx="5" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.6" />
      {/* Mini cozy interior: sofa + lamp + balcony plant */}
      <rect x="105" y="79" width="24" height="9" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.4" />
      <line x1="138" y1="70" x2="138" y2="88" stroke="#1e2f47" strokeWidth="1.6" />
      <polygon points="133,71 143,71 141,66 135,66" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.3" />
      {/* Balcony railing */}
      <rect x="94" y="88" width="66" height="6" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      {[102, 112, 122, 132, 142, 152].map((bx) => (
        <line key={bx} x1={bx} y1="84" x2={bx} y2="94" stroke="#1e2f47" strokeWidth="1.4" />
      ))}
      <line x1="94" y1="84" x2="160" y2="84" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="150" cy="81" r="4.5" fill="#16a34a" />

      {/* Ground floor entrance lobby + side windows */}
      <rect x="104" y="140" width="28" height="16" rx="3" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="184" y="140" width="28" height="16" rx="3" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="142" y="138" width="32" height="28" rx="4" fill="#435b7a" stroke="#1e2f47" strokeWidth="2" />
      <line x1="158" y1="138" x2="158" y2="166" stroke="#ffffff" strokeWidth="1.6" />
      <rect x="136" y="134" width="44" height="6" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Focal callout ring & arrow pointing to the one apartment unit */}
      <rect
        x="91"
        y="58"
        width="72"
        height="40"
        rx="8"
        fill="none"
        stroke="#285bcc"
        strokeWidth="2.4"
        strokeDasharray="6 4"
      />
      <DirectionArrow x1={34} y1={78} x2={82} y2={78} color="#285bcc" width={3.6} className="vv-anim-slide-right" />
      <StarFourPoint cx={116} cy={70} r={5.5} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'city': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfe4ff" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
      </defs>
      <rect width="304" height="154" fill={`url(#${uid}-sky)`} />
      <CloudPuff x={66} y={32} scale={0.9} className="vv-anim-wave" />
      <CloudPuff x={238} y={28} scale={0.8} className="vv-anim-wave-delay" />

      {/* Distant skyscraper silhouettes */}
      <path
        d="M 10 150 V 92 H 34 V 74 H 58 V 150 M 108 150 V 64 H 134 V 150 M 196 150 V 70 H 222 V 86 H 244 V 150 M 266 150 V 82 H 294 V 150"
        fill="#cbd5e1"
      />

      {/* Mid & foreground varied skyscrapers */}
      {/* Left blue glass tower */}
      <rect x="28" y="62" width="38" height="88" rx="3" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 32 66 L 62 96 V 76 L 46 66 Z" fill="#93c5fd" opacity="0.55" />
      {[76, 90, 104, 118, 132].map((wy) => (
        <line key={wy} x1="34" y1={wy} x2="60" y2={wy} stroke="#dbeafe" strokeWidth="1.8" />
      ))}

      {/* Stepped Art-Deco empire spire */}
      <line x1="95" y1="14" x2="95" y2="30" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="95" cy="14" r="3" fill="#ef4444" className="vv-box vv-anim-twinkle" />
      <rect x="85" y="28" width="20" height="12" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
      <rect x="74" y="40" width="42" height="110" rx="2" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />
      {[82, 95, 108].map((wx) => (
        <line key={wx} x1={wx} y1="48" x2={wx} y2="142" stroke="#64748b" strokeWidth="2" />
      ))}

      {/* Slanted modern cyan glass tower */}
      <polygon points="128,44 172,26 172,150 128,150" fill="#0ea5e9" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="133,46 154,38 142,146 133,146" fill="#bae6fd" opacity="0.45" />
      {[56, 72, 88, 104, 120, 136].map((wy) => (
        <line key={wy} x1="134" y1={wy} x2="166" y2={wy} stroke="#e0f2fe" strokeWidth="1.6" />
      ))}

      {/* Warm amber sandstone high-rise */}
      <rect x="180" y="56" width="38" height="94" rx="2" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.2" />
      {Array.from({ length: 10 }, (_, i) => {
        const c = i % 2
        const r = Math.floor(i / 2)
        return <rect key={i} x={187 + c * 14} y={64 + r * 16} width="10" height="10" rx="1.5" fill="#435b7a" />
      })}

      {/* Right twin indigo tower */}
      <rect x="226" y="46" width="46" height="104" rx="4" fill="#6366f1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="234" y="54" width="12" height="88" rx="2" fill="#a5b4fc" opacity="0.65" />
      <rect x="252" y="54" width="12" height="88" rx="2" fill="#a5b4fc" opacity="0.65" />

      {/* Suspension bridge promenade & river waterfront */}
      <rect x="0" y="150" width="304" height="8" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <rect x="0" y="158" width="304" height="34" fill="#2563eb" />
      <path d="M 24 170 Q 52 165 80 170 T 136 170" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />
      <path d="M 168 178 Q 198 173 228 178 T 284 178" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave-delay" />
    </VocabSvgCanvas>
  ),

  'community': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <ellipse cx="152" cy="148" rx="110" ry="26" fill="#dbeafe" opacity="0.65" />
      <circle cx="152" cy="96" r="60" fill="#ffffff" stroke="#93c5fd" strokeWidth="2.2" strokeDasharray="6 4" />

      {/* Connecting neighborly arc */}
      <circle cx="152" cy="96" r="44" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" opacity="0.6" />

      {/* 5 diverse community members arranged around shared center */}
      <BustPerson x={152} y={36} skin="#fbd3b4" hair="#78350f" shirt="#285bcc" scale={0.92} />
      <BustPerson x={84} y={76} skin="#8d5524" hair="#0f172a" shirt="#ef4444" scale={0.95} />
      <BustPerson x={220} y={76} skin="#f3c6a5" hair="#d97706" shirt="#16a34a" scale={0.95} />
      <BustPerson x={104} y={142} skin="#dfa378" hair="#1e2f47" shirt="#f59e0b" scale={0.98} />
      <BustPerson x={200} y={142} skin="#c68642" hair="#312e81" shirt="#7c3aed" scale={0.98} />

      {/* Central shared community home-heart emblem */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="152" cy="98" r="24" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.6" />
        <path
          d="M 152 112 C 134 100 135 84 145 84 C 149 84 152 88 152 91 C 152 88 155 84 159 84 C 169 84 170 100 152 112 Z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="2"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'cosmopolitan': (uid) => (
    <VocabSvgCanvas bg="#eef4ff">
      <defs>
        <clipPath id={`${uid}-earth`}>
          <circle cx="152" cy="88" r="40" />
        </clipPath>
      </defs>

      {/* Orbital connection ring */}
      <ellipse cx="152" cy="88" rx="84" ry="56" fill="none" stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />

      {/* Central Earth globe */}
      <g clipPath={`url(#${uid}-earth)`}>
        <circle cx="152" cy="88" r="40" fill="#38bdf8" />
        <path d="M 120 58 Q 140 64 136 88 Q 130 108 142 124 L 112 122 Z" fill="#22c55e" />
        <path d="M 158 54 Q 184 62 182 92 Q 174 114 160 118 Q 154 96 158 54 Z" fill="#16a34a" />
        <ellipse cx="152" cy="88" rx="20" ry="40" fill="none" stroke="#ffffff" strokeWidth="1.3" opacity="0.5" />
        <line x1="112" y1="88" x2="192" y2="88" stroke="#ffffff" strokeWidth="1.3" opacity="0.5" />
      </g>
      <circle cx="152" cy="88" r="40" fill="none" stroke="#1e2f47" strokeWidth="2.4" />

      {/* International flag medallions around the globe */}
      {/* Top-left: Red sun disc flag */}
      <g className="vv-box vv-anim-float">
        <rect x="52" y="38" width="32" height="22" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="68" cy="49" r="5.5" fill="#ef4444" />
      </g>
      {/* Top-right: Vertical tricolor flag */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="220" y="38" width="32" height="22" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <rect x="221" y="39" width="10" height="20" rx="2" fill="#2563eb" />
        <rect x="241" y="39" width="10" height="20" rx="2" fill="#ef4444" />
      </g>
      {/* Mid-left: Green & gold diamond flag */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="40" y="92" width="32" height="22" rx="4" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="56,95 68,103 56,111 44,103" fill="#facc15" />
        <circle cx="56" cy="103" r="3.5" fill="#1d4ed8" />
      </g>
      {/* Mid-right: Horizontal gold-red-black stripes */}
      <g className="vv-box vv-anim-float">
        <rect x="232" y="92" width="32" height="22" rx="4" fill="#facc15" stroke="#1e2f47" strokeWidth="2" />
        <rect x="233" y="93" width="30" height="7" rx="2" fill="#1e2f47" />
        <rect x="233" y="100" width="30" height="7" fill="#ef4444" />
      </g>

      {/* Jet plane arcing above globe */}
      <g className="vv-box vv-anim-wave">
        <path d="M 144 24 L 162 24 L 167 27 L 162 30 L 144 30 L 140 25 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <polygon points="150,24 155,16 158,24" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.5" />
      </g>

      {/* Diverse world citizens in foreground */}
      <BustPerson x={88} y={156} skin="#8d5524" hair="#0f172a" shirt="#f59e0b" scale={0.95} />
      <BustPerson x={130} y={156} skin="#fbd3b4" hair="#b45309" shirt="#ef4444" scale={0.95} />
      <BustPerson x={174} y={156} skin="#dfa378" hair="#1e2f47" shirt="#0d9488" scale={0.95} />
      <BustPerson x={216} y={156} skin="#f3c6a5" hair="#312e81" shirt="#7c3aed" scale={0.95} />
    </VocabSvgCanvas>
  ),

  'downtown': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Faded outer low-rise ring on far left & right */}
      <g opacity="0.45">
        <polygon points="14,138 32,122 50,138" fill="#94a3b8" />
        <rect x="18" y="138" width="28" height="22" fill="#cbd5e1" />
        <polygon points="254,138 272,122 290,138" fill="#94a3b8" />
        <rect x="258" y="138" width="28" height="22" fill="#cbd5e1" />
      </g>

      {/* Spotlight halo behind dense commercial center */}
      <circle cx="152" cy="96" r="68" fill="#fef3c7" opacity="0.55" />

      {/* Dense central commercial skyscrapers */}
      <rect x="86" y="54" width="38" height="106" rx="3" fill="#1e40af" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="180" y="48" width="38" height="112" rx="3" fill="#0284c7" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="122" y="34" width="60" height="126" rx="4" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Bright commercial billboards & neon signs */}
      <rect x="92" y="72" width="26" height="18" rx="3" fill="#ec4899" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="186" y="68" width="26" height="20" rx="3" fill="#22c55e" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="134" y="46" width="36" height="24" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      <text x="152" y="64" textAnchor="middle" fill="#1e2f47" fontSize="16" fontWeight="800">$</text>

      {/* Illuminated ground storefronts */}
      <rect x="90" y="136" width="28" height="24" rx="2" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="130" y="132" width="44" height="28" rx="2" fill="#fde047" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="186" y="136" width="28" height="24" rx="2" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Perspective central avenue */}
      <polygon points="118,160 186,160 228,192 76,192" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <line x1="152" y1="163" x2="152" y2="190" stroke="#fbbf24" strokeWidth="2.6" strokeDasharray="6 5" />

      {/* Bouncing location pin pointing into downtown center */}
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 152 30 C 142 18 140 6 152 6 C 164 6 162 18 152 30 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2"
        />
        <circle cx="152" cy="14" r="3.5" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'green spaces': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <SunWithRays cx={256} cy={38} r={16} rayLen={6} />
      <CloudPuff x={74} y={32} scale={0.85} />

      {/* Subtle pale city skyline framing the urban park */}
      <path
        d="M 12 114 V 66 H 38 V 52 H 68 V 114 M 92 114 V 58 H 124 V 114 M 156 114 V 64 H 188 V 78 H 214 V 114"
        fill="#cbd5e1"
        opacity="0.7"
      />

      {/* Lush layered emerald park lawns */}
      <path d="M 0 112 Q 86 92 174 108 T 304 102 L 304 192 L 0 192 Z" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
      <path d="M 0 138 Q 108 118 206 136 T 304 128 L 304 192 L 0 192 Z" fill="#22c55e" />

      {/* Winding sandy walking path */}
      <path
        d="M 128 106 Q 104 132 142 152 Q 178 170 144 192 L 106 192 Q 142 168 110 148 Q 78 128 108 106 Z"
        fill="#f5ead6"
        stroke="#d6c3a5"
        strokeWidth="1.6"
      />

      {/* Ornamental park pond with animated water ripple */}
      <ellipse cx="228" cy="154" rx="46" ry="17" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
      <ellipse cx="228" cy="154" rx="22" ry="8" fill="none" stroke="#e0f2fe" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />

      {/* Lush park trees */}
      <rect x="44" y="102" width="8" height="30" rx="2" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="36" cy="96" r="16" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="58" cy="98" r="15" fill="#15803d" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="48" cy="82" r="18" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />

      <rect x="180" y="92" width="7" height="26" rx="2" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="183.5,56 164,98 203,98" fill="#15803d" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="183.5,48 168,80 199,80" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />

      {/* Wooden park bench */}
      <rect x="64" y="138" width="38" height="6" rx="2" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="62" y="146" width="42" height="5" rx="2" fill="#85532c" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="68" y1="151" x2="68" y2="160" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="98" y1="151" x2="98" y2="160" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'historic buildings': () => (
    <VocabSvgCanvas bg="#f7f4eb">
      <GroundShadow cx={152} cy={172} rx={114} ry={8} />

      {/* Classical copper-patina heritage dome & lantern */}
      <line x1="152" y1="14" x2="152" y2="26" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="152" cy="14" r="3" fill="#d97706" />
      <rect x="142" y="24" width="20" height="12" rx="3" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 108 66 A 44 36 0 0 1 196 66 Z" fill="#14b8a6" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 130 66 A 22 35 0 0 1 152 30 A 22 35 0 0 1 174 66" fill="none" stroke="#0f766e" strokeWidth="1.8" />

      {/* Side stone masonry wings with arched windows */}
      <rect x="44" y="82" width="216" height="70" rx="3" fill="#efe2c8" stroke="#1e2f47" strokeWidth="2.4" />
      {[62, 224].map((wx) => (
        <path
          key={wx}
          d={`M ${wx} 134 V 106 A 9 9 0 0 1 ${wx + 18} 106 V 134 Z`}
          fill="#435b7a"
          stroke="#1e2f47"
          strokeWidth="2"
        />
      ))}

      {/* Greco-Roman triangular pediment & entablature */}
      <polygon points="82,78 152,44 222,78" fill="#f5ead6" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="94,74 152,50 210,74" fill="#e2cfb0" stroke="#85532c" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="152" cy="65" r="6.5" fill="#d97706" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="86" y="78" width="132" height="9" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Portico recess & arched oak heritage doors */}
      <rect x="94" y="87" width="116" height="65" fill="#d6c3a5" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 138 152 V 114 A 14 14 0 0 1 166 114 V 152 Z" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="152" y1="100" x2="152" y2="152" stroke="#1e2f47" strokeWidth="1.8" />

      {/* 4 Fluted classical columns */}
      {[100, 128, 166, 194].map((cx) => (
        <g key={cx}>
          <rect x={cx - 2} y="87" width="14" height="5" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
          <rect x={cx} y="92" width="10" height="55" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
          <line x1={cx + 5} y1="95" x2={cx + 5} y2="144" stroke="#cbd5e1" strokeWidth="1.4" />
          <rect x={cx - 2} y="147" width="14" height="5" rx="1.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        </g>
      ))}

      {/* Grand stone steps */}
      <rect x="74" y="152" width="156" height="6" rx="2" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
      <rect x="64" y="158" width="176" height="6" rx="2" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
      <rect x="54" y="164" width="196" height="6" rx="2" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'infrastructure': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Above-ground Layer: Cable-stayed bridge + high-voltage power grid */}
      {/* Bridge pylon & cables */}
      <rect x="74" y="24" width="10" height="72" rx="2" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      {[[32, 88], [52, 88], [108, 88], [134, 88], [160, 88]].map(([tx, ty], i) => (
        <line key={i} x1="79" y1="32" x2={tx} y2={ty} stroke="#64748b" strokeWidth="1.6" />
      ))}
      <rect x="14" y="86" width="168" height="10" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <SedanSide x={128} y={76} body="#f59e0b" flip={false} />

      {/* Steel lattice electrical power pylon */}
      <polygon points="244,22 228,96 260,96" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="224" y1="42" x2="264" y2="42" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="220" y1="62" x2="268" y2="62" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="234" y1="42" x2="254" y2="62" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="254" y1="42" x2="234" y2="62" stroke="#1e2f47" strokeWidth="1.6" />
      <path d="M 168 44 Q 196 56 224 42" fill="none" stroke="#475569" strokeWidth="1.6" />
      <path d="M 264 42 Q 284 52 304 44" fill="none" stroke="#475569" strokeWidth="1.6" />
      <polygon
        points="204,22 196,36 203,36 199,48 211,32 204,32"
        fill="#fbbf24"
        stroke="#b45309"
        strokeWidth="1.4"
        className="vv-box vv-anim-twinkle"
      />

      {/* Street surface divider */}
      <rect x="0" y="96" width="304" height="10" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <line x1="12" y1="101" x2="292" y2="101" stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />

      {/* Below-ground Earth Cutaway: Subway tunnel + water & utility pipelines */}
      <rect x="0" y="106" width="304" height="86" fill="#6b4c35" />
      <path d="M 0 156 Q 90 148 180 160 T 304 152 L 304 192 L 0 192 Z" fill="#4e3624" />

      {/* Underground circular subway tunnel */}
      <circle cx="76" cy="148" r="31" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="76" cy="148" r="25" fill="#0f172a" />
      <rect x="58" y="130" width="36" height="30" rx="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.8" />
      <rect x="63" y="135" width="26" height="11" rx="2" fill="#e0f2fe" />
      <circle cx="66" cy="153" r="3" fill="#fef08a" className="vv-box vv-anim-twinkle" />
      <circle cx="86" cy="153" r="3" fill="#fef08a" className="vv-box vv-anim-twinkle" />

      {/* Underground fiber/power conduit */}
      <rect x="132" y="120" width="156" height="10" rx="5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="196" cy="125" r="3.5" fill="#fef9c3" className="vv-box vv-anim-slide-right" />

      {/* Underground main water pipe & valve */}
      <rect x="132" y="148" width="156" height="18" rx="4" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="168" y="145" width="8" height="24" rx="2" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="242" y="145" width="8" height="24" rx="2" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="208" y1="138" x2="208" y2="148" stroke="#1e2f47" strokeWidth="2.6" />
      <ellipse cx="208" cy="138" rx="11" ry="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <DirectionArrow x1={186} y1={157} x2={228} y2={157} color="#dbeafe" width={2.4} head={5} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'local': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Neighborhood street map grid */}
      <rect x="16" y="16" width="272" height="160" rx="14" fill="#e2ecf7" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="16" y1="74" x2="288" y2="74" stroke="#ffffff" strokeWidth="10" />
      <line x1="16" y1="134" x2="288" y2="134" stroke="#ffffff" strokeWidth="10" />
      <line x1="88" y1="16" x2="88" y2="176" stroke="#ffffff" strokeWidth="10" />
      <line x1="216" y1="16" x2="216" y2="176" stroke="#ffffff" strokeWidth="10" />

      {/* Faded distant blocks outside local zone */}
      <rect x="30" y="30" width="36" height="28" rx="4" fill="#cbd5e1" opacity="0.55" />
      <rect x="236" y="144" width="36" height="22" rx="4" fill="#cbd5e1" opacity="0.55" />

      {/* Highlighted Local Radius Circle */}
      <circle cx="152" cy="102" r="58" fill="#dbeafe" opacity="0.72" />
      <circle cx="152" cy="102" r="58" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeDasharray="7 5" />
      <circle cx="152" cy="102" r="58" fill="none" stroke="#3b82f6" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />

      {/* Cozy local corner shop with striped awning */}
      <rect x="104" y="88" width="44" height="36" rx="3" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 100 88 L 106 76 H 146 L 152 88 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <rect x="114" y="100" width="16" height="24" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="139" cy="116" r="5" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.5" />

      {/* Local home next door */}
      <polygon points="160,94 180,76 200,94" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <rect x="164" y="94" width="32" height="30" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <rect x="176" y="108" width="9" height="16" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.5" />

      {/* Bouncing Local Map Pin */}
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 152 72 C 136 54 134 32 152 32 C 170 32 168 54 152 72 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.4"
        />
        <circle cx="152" cy="46" r="6" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'neighborhood': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SunWithRays cx={42} cy={34} r={14} rayLen={5} />
      <CloudPuff x={196} y={28} scale={0.85} className="vv-anim-wave" />

      {/* Sidewalk, lawn strip & quiet residential street */}
      <rect x="0" y="144" width="304" height="10" fill="#86efac" />
      <rect x="0" y="154" width="304" height="10" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="0" y="164" width="304" height="28" fill="#64748b" />
      <line x1="16" y1="178" x2="288" y2="178" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="10 8" />

      {/* Street trees tucked between neighbor houses */}
      {[[108, 114], [198, 112]].map(([tx, ty], idx) => (
        <g key={idx}>
          <rect x={tx - 3} y={ty + 8} width="6" height="26" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />
          <circle cx={tx} cy={ty} r="15" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
          <circle cx={tx - 5} cy={ty - 4} r="6" fill="#86efac" opacity="0.6" />
        </g>
      ))}

      {/* House 1 (Warm coral cottage) */}
      <rect x="74" y="68" width="9" height="20" fill="#991b1b" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="24,94 60,64 96,94" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="30" y="94" width="60" height="54" rx="2" fill="#fee2e2" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="38" y="104" width="16" height="14" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
      <rect x="66" y="104" width="16" height="14" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
      <rect x="52" y="124" width="16" height="24" rx="2" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.8" />

      {/* House 2 (Sunny cream center house) */}
      <polygon points="116,88 152,56 188,88" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="122" y="88" width="60" height="60" rx="2" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="76" r="6" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="130" y="98" width="16" height="15" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
      <rect x="158" y="98" width="16" height="15" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
      <rect x="144" y="122" width="16" height="26" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />

      {/* House 3 (Sky-blue clapboard house + mailbox) */}
      <polygon points="208,94 244,66 280,94" fill="#b45309" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="214" y="94" width="60" height="54" rx="2" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="222" y="104" width="16" height="14" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
      <rect x="250" y="104" width="16" height="14" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
      <rect x="236" y="124" width="16" height="24" rx="2" fill="#16a34a" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Mailbox */}
      <line x1="284" y1="134" x2="284" y2="152" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 277 136 H 291 V 129 A 7 7 0 0 0 277 129 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.7" />
    </VocabSvgCanvas>
  ),

  'restaurant': () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Striped bistro awning along top */}
      {Array.from({ length: 8 }, (_, i) => {
        const x = i * 38
        const isRed = i % 2 === 0
        return (
          <path
            key={i}
            d={`M ${x} 0 H ${x + 38} V 26 A 19 12 0 0 1 ${x} 26 Z`}
            fill={isRed ? '#ef4444' : '#ffffff'}
            stroke="#1e2f47"
            strokeWidth="2"
          />
        )
      })}

      {/* Warm hanging pendant lamps */}
      {[78, 226].map((lx) => (
        <g key={lx}>
          <line x1={lx} y1="34" x2={lx} y2="56" stroke="#1e2f47" strokeWidth="2" />
          <polygon points={`${lx - 18},72 ${lx + 18},72 ${lx + 8},56 ${lx - 8},56`} fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
          <polygon points={`${lx - 16},73 ${lx + 16},73 ${lx + 32},120 ${lx - 32},120`} fill="#fef08a" opacity="0.32" />
        </g>
      ))}

      {/* Dining table with crisp white tablecloth */}
      <GroundShadow cx={152} cy={178} rx={94} ry={7} />
      <rect x="64" y="136" width="176" height="44" rx="8" fill="#fecaca" stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d="M 58 136 H 246 V 154 Q 222 166 198 154 Q 175 166 152 154 Q 129 166 106 154 Q 82 166 58 154 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.2"
      />

      {/* Aroma steam curls rising above gourmet cloche */}
      <path d="M 140 78 Q 134 68 142 58" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 162 76 Q 168 66 160 56" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam-2" />

      {/* Silver serving cloche on porcelain platter */}
      <ellipse cx="152" cy="134" rx="46" ry="7" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 112 131 A 40 38 0 0 1 192 131 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 124 126 A 28 28 0 0 1 148 100" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="152" cy="89" r="5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />

      {/* Left fork & right knife */}
      <line x1="88" y1="110" x2="88" y2="134" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 84 102 V 110 H 92 V 102 M 88 102 V 110" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 206 100 C 211 102 211 116 206 118 V 134" fill="none" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />

      {/* Stemmed ruby wine glass */}
      <path d="M 218 92 H 236 L 234 108 A 7 7 0 0 1 220 108 Z" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 219.5 100 H 234.5 L 233.5 108 A 6.5 6.5 0 0 1 220.5 108 Z" fill="#e11d48" />
      <line x1="227" y1="114" x2="227" y2="131" stroke="#1e2f47" strokeWidth="2" />
      <line x1="220" y1="131" x2="234" y2="131" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'suburb': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <CloudPuff x={88} y={32} scale={0.9} />
      {/* Distant muted downtown skyline on far horizon right */}
      <g opacity="0.65">
        <rect x="218" y="48" width="18" height="44" fill="#94a3b8" />
        <rect x="240" y="34" width="22" height="58" fill="#64748b" />
        <rect x="266" y="54" width="18" height="38" fill="#94a3b8" />
      </g>

      {/* Spacious rolling green suburban hills */}
      <path d="M 0 96 Q 110 78 214 92 T 304 88 L 304 192 L 0 192 Z" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.8" />
      <path d="M 0 126 Q 96 108 196 126 T 304 122 L 304 192 L 0 192 Z" fill="#4ade80" />

      {/* Winding road from distant city out to the suburb */}
      <path
        d="M 250 90 Q 222 114 252 138 Q 278 160 226 192 L 184 192 Q 242 158 220 136 Q 198 114 236 90 Z"
        fill="#64748b"
        stroke="#1e2f47"
        strokeWidth="1.8"
      />

      {/* Spacious detached suburban house with garage & driveway */}
      <polygon points="124,152 168,152 184,192 118,192" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Main 2-story gable */}
      <polygon points="34,98 78,64 122,98" fill="#b45309" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="42" y="98" width="74" height="54" rx="2" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="52" y="108" width="24" height="18" rx="2" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="86" y="122" width="16" height="30" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Attached suburban garage wing */}
      <polygon points="116,112 146,92 178,112" fill="#92400e" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="116" y="112" width="56" height="40" rx="2" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="124" y="122" width="40" height="30" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="124" y1="132" x2="164" y2="132" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="124" y1="142" x2="164" y2="142" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Yard tree */}
      <rect x="21" y="124" width="6" height="26" fill="#78350f" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="24" cy="114" r="16" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />

      {/* Focal indicator pointing to the suburb */}
      <DirectionArrow x1={96} y1={32} x2={96} y2={58} color="#16a34a" width={3.4} className="vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'tourist attraction': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <CloudPuff x={66} y={34} scale={0.85} className="vv-anim-wave" />
      <GroundShadow cx={152} cy={166} rx={98} ry={8} />

      {/* Iconic lattice monument tower */}
      <line x1="152" y1="14" x2="152" y2="28" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <polygon
        points="146,28 158,28 168,88 188,158 170,158 162,126 142,126 134,158 116,158 136,88"
        fill="#d97706"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Archway cutout at base */}
      <path d="M 136 158 A 16 24 0 0 1 168 158 Z" fill="#eaf3ff" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Observation decks & lattice */}
      <rect x="130" y="86" width="44" height="7" rx="2" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
      <rect x="140" y="52" width="24" height="6" rx="2" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="142" y1="58" x2="162" y2="86" stroke="#78350f" strokeWidth="1.6" />
      <line x1="162" y1="58" x2="142" y2="86" stroke="#78350f" strokeWidth="1.6" />

      {/* Velvet rope stanchions */}
      {[96, 208].map((px) => (
        <g key={px}>
          <line x1={px} y1="140" x2={px} y2="164" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx={px} cy="138" r="3.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
        </g>
      ))}
      <path d="M 96 144 Q 124 156 152 144 Q 180 156 208 144" fill="none" stroke="#ef4444" strokeWidth="2.6" />

      {/* Tourist on right taking a photo with camera + flash */}
      <BustPerson x={246} y={142} skin="#fbd3b4" hair="#78350f" shirt="#3b82f6" scale={1.05} />
      <path d="M 237 154 L 227 134" fill="none" stroke="#1e2f47" strokeWidth="10.4" strokeLinecap="round" />
      <path d="M 237 154 L 227 134" fill="none" stroke="#3b82f6" strokeWidth="6.2" strokeLinecap="round" />
      <rect x="206" y="120" width="24" height="17" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="218" cy="128.5" r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="222" y="116" width="6" height="4" rx="1" fill="#fbbf24" />
      <circle cx="227" cy="133" r="4.4" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Bright camera flash burst */}
      <StarFourPoint cx={194} cy={110} r={11} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={182} cy={96} r={6} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'urban life': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Sleek modern skyscrapers & cafe backdrop */}
      <rect x="22" y="20" width="54" height="118" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <rect x="86" y="34" width="64" height="104" rx="4" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2" />
      <rect x="162" y="16" width="56" height="122" rx="4" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" />
      <rect x="228" y="42" width="54" height="96" rx="4" fill="#fde68a" stroke="#1e2f47" strokeWidth="2" />

      {/* Streetlamp */}
      <line x1="58" y1="56" x2="58" y2="138" stroke="#1e2f47" strokeWidth="2.6" />
      <path d="M 58 56 Q 70 48 76 58" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="76" cy="61" r="6" fill="#fef08a" stroke="#eab308" strokeWidth="1.8" />

      {/* Perspective zebra crosswalk */}
      <rect x="0" y="138" width="304" height="54" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      {[30, 82, 134, 186, 238].map((zx) => (
        <polygon key={zx} points={`${zx + 8},146 ${zx + 32},146 ${zx + 38},184 ${zx},184`} fill="#f8fafc" />
      ))}

      {/* Stylish city dweller striding with headphones, takeaway coffee & tote bag */}
      <g className="vv-box vv-anim-float">
        {/* Legs striding */}
        <line x1="146" y1="132" x2="134" y2="166" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="158" y1="132" x2="170" y2="166" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />
        {/* Coat torso */}
        <path d="M 138 92 H 166 L 170 134 H 134 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Head & red headphones */}
        <circle cx="152" cy="76" r="12" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 139 76 A 13 13 0 0 1 165 76" fill="none" stroke="#ef4444" strokeWidth="3.2" />
        <rect x="136" y="72" width="5" height="9" rx="2.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.4" />
        <rect x="163" y="72" width="5" height="9" rx="2.5" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.4" />
        {/* Takeaway coffee cup + steam */}
        <line x1="164" y1="100" x2="180" y2="104" stroke="#1e2f47" strokeWidth="8.6" strokeLinecap="round" />
        <line x1="164" y1="100" x2="180" y2="104" stroke="#285bcc" strokeWidth="4.6" strokeLinecap="round" />
        <polygon points="180,96 192,96 190,112 182,112" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="181" y="101" width="10" height="5" fill="#b47b4c" />
        <rect x="179" y="93" width="14" height="3.5" rx="1.5" fill="#1e2f47" />
        <path d="M 186 88 Q 189 82 185 77" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" className="vv-anim-steam" />
        <circle cx="180.5" cy="104.5" r="3.6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
        {/* Shopping tote bag */}
        <line x1="140" y1="100" x2="124" y2="109" stroke="#1e2f47" strokeWidth="8.6" strokeLinecap="round" />
        <line x1="140" y1="100" x2="124" y2="109" stroke="#285bcc" strokeWidth="4.6" strokeLinecap="round" />
        <rect x="112" y="114" width="22" height="24" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 118 114 V 108 A 5 5 0 0 1 128 108 V 114" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="123" cy="109" r="3.6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Getting around the city (7 terms)
     ======================================================================== */
  'commute': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: Cozy Home */}
      <ellipse cx="52" cy="138" rx="36" ry="9" fill="#bbf7d0" />
      <polygon points="22,94 52,68 82,94" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="28" y="94" width="48" height="42" rx="3" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="36" y="104" width="14" height="13" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.7" />
      <rect x="56" y="112" width="12" height="24" rx="2" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.7" />

      {/* Right: Office Skyscraper with briefcase emblem */}
      <ellipse cx="252" cy="138" rx="36" ry="9" fill="#dbeafe" />
      <rect x="226" y="42" width="52" height="94" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      {[54, 70, 86, 102, 118].map((wy) => (
        <rect key={wy} x="234" y={wy} width="36" height="8" rx="1.5" fill="#dbeafe" />
      ))}
      {/* Briefcase badge */}
      <rect x="240" y="20" width="24" height="17" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 248 20 V 16 H 256 V 20" fill="none" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Connecting transit track & commuter train */}
      <line x1="76" y1="128" x2="226" y2="128" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <g className="vv-box vv-anim-wave">
        <rect x="104" y="98" width="96" height="26" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="106" y="112" width="92" height="5" fill="#285bcc" />
        {[116, 136, 156, 176].map((wx) => (
          <rect key={wx} x={wx} y="103" width="14" height="8" rx="2" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.3" />
        ))}
        <circle cx="122" cy="126" r="4" fill="#1e2f47" />
        <circle cx="182" cy="126" r="4" fill="#1e2f47" />
      </g>

      {/* Morning outbound arrow (Sun -> Work) */}
      <SunWithRays cx={96} cy={38} r={11} rayLen={4} />
      <DirectionArrow x1={118} y1={38} x2={196} y2={38} color="#f59e0b" width={3.4} className="vv-anim-slide-right" />

      {/* Evening return arrow (Work -> Home) */}
      <CrescentMoon cx={208} cy={164} r={10} />
      <DirectionArrow x1={188} y1={164} x2={108} y2={164} color="#285bcc" width={3.4} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'parking': () => (
    <VocabSvgCanvas bg="#e2e8f0">
      {/* Sidewalk curb & coin parking meter */}
      <rect x="0" y="0" width="304" height="56" fill="#eef4fb" />
      <rect x="0" y="50" width="304" height="10" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      {/* Parking meter post */}
      <line x1="152" y1="28" x2="152" y2="52" stroke="#475569" strokeWidth="3" />
      <path d="M 142 30 V 18 A 10 10 0 0 1 162 18 V 30 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 146 23 A 6 6 0 0 1 158 23 Z" fill="#fef9c3" stroke="#1e2f47" strokeWidth="1.3" />
      <line x1="152" y1="23" x2="155" y2="19" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" />

      {/* Asphalt parking lot with painted white bay lines */}
      <rect x="0" y="60" width="304" height="132" fill="#475569" />
      {[34, 112, 192, 270].map((lx) => (
        <line key={lx} x1={lx} y1="62" x2={lx} y2="164" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      ))}
      {/* Yellow concrete wheel-stop blocks */}
      {[50, 128, 208].map((bx) => (
        <rect key={bx} x={bx} y="68" width="46" height="7" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.6" />
      ))}

      {/* Bay 1: Parked top-down blue car */}
      <rect x="52" y="82" width="42" height="72" rx="12" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="57" y="96" width="32" height="38" rx="6" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Bay 2: Open highlighted bay + coral car backing/gliding into spot */}
      <rect
        x="120"
        y="78"
        width="64"
        height="84"
        rx="8"
        fill="#22c55e"
        opacity="0.18"
      />
      <rect
        x="120"
        y="78"
        width="64"
        height="84"
        rx="8"
        fill="none"
        stroke="#4ade80"
        strokeWidth="2.2"
        strokeDasharray="6 4"
      />
      <g className="vv-box vv-anim-slide-up">
        <rect x="131" y="98" width="42" height="72" rx="12" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="136" y="112" width="32" height="38" rx="6" fill="#fee2e2" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="136" y="99" width="8" height="4" rx="1.5" fill="#fef08a" />
        <rect x="160" y="99" width="8" height="4" rx="1.5" fill="#fef08a" />
      </g>
      <DirectionArrow x1={152} y1={184} x2={152} y2={166} color="#4ade80" width={3} className="vv-anim-slide-up" />

      {/* Bay 3: Parked silver sedan */}
      <rect x="210" y="82" width="42" height="72" rx="12" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="215" y="96" width="32" height="38" rx="6" fill="#f8fafc" stroke="#1e2f47" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'public transportation': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Colored transit network route lines in background */}
      <path d="M 16 42 H 288" stroke="#285bcc" strokeWidth="3" opacity="0.25" />
      <path d="M 24 166 Q 152 140 284 166" fill="none" stroke="#16a34a" strokeWidth="3" opacity="0.25" />

      {/* Tier 1: Elevated sleek metro / rail train */}
      <rect x="18" y="58" width="268" height="7" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
      {[56, 152, 248].map((px) => (
        <rect key={px} x={px - 5} y="65" width="10" height="22" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.6" />
      ))}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 58 58 H 236 C 248 58 254 50 242 36 L 228 30 H 58 A 6 6 0 0 0 52 36 V 52 A 6 6 0 0 0 58 58 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.2"
        />
        <rect x="54" y="47" width="190" height="5" fill="#285bcc" />
        {[68, 96, 124, 152, 180, 208].map((wx) => (
          <rect key={wx} x={wx} y="35" width="18" height="9" rx="2" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.3" />
        ))}
      </g>

      {/* Roadway base for tram & city bus */}
      <rect x="0" y="158" width="304" height="34" fill="#475569" />
      <line x1="0" y1="88" x2="148" y2="88" stroke="#64748b" strokeWidth="1.6" />

      {/* Tier 2 Left: Electric teal tram / streetcar with pantograph */}
      <polygon points="82,88 92,98 82,106 72,98" fill="none" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="26" y="106" width="112" height="46" rx="8" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="28" y="132" width="108" height="8" fill="#ccfbf1" />
      {[36, 62, 88, 112].map((wx) => (
        <rect key={wx} x={wx} y="113" width="18" height="15" rx="3" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
      <circle cx="48" cy="154" r="6" fill="#1e2f47" />
      <circle cx="116" cy="154" r="6" fill="#1e2f47" />

      {/* Tier 2 Right: Classic amber city transit bus */}
      <rect x="160" y="102" width="122" height="50" rx="8" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      {[170, 196, 222, 248].map((wx) => (
        <rect key={wx} x={wx} y="110" width="20" height="17" rx="3" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.6" />
      ))}
      <rect x="268" y="110" width="12" height="34" rx="2" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="186" cy="154" r="7.5" fill="#1e2f47" />
      <circle cx="186" cy="154" r="3" fill="#cbd5e1" />
      <circle cx="254" cy="154" r="7.5" fill="#1e2f47" />
      <circle cx="254" cy="154" r="3" fill="#cbd5e1" />
    </VocabSvgCanvas>
  ),

  'road work / roadworks': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-bar`}>
          <rect x="94" y="88" width="112" height="20" rx="4" />
        </clipPath>
      </defs>

      {/* Sidewalk & asphalt roadway */}
      <rect x="0" y="104" width="304" height="10" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="0" y="114" width="304" height="78" fill="#475569" />

      {/* Excavated asphalt trench & dirt mound */}
      <polygon points="104,142 132,134 184,136 206,148 188,166 118,168" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
      <path d="M 176 144 Q 202 122 224 146 Z" fill="#92400e" stroke="#1e2f47" strokeWidth="2" />

      {/* Yellow diamond warning road-work sign */}
      <line x1="50" y1="68" x2="50" y2="128" stroke="#334155" strokeWidth="3" />
      <polygon points="50,24 78,52 50,80 22,52" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      {/* Geometric digging worker symbol inside sign */}
      <circle cx="48" cy="42" r="3.5" fill="#1e2f47" />
      <path d="M 46 47 L 43 58 M 46 47 L 52 58 M 42 51 L 56 56" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="55,54 62,58 56,60" fill="#1e2f47" />

      {/* Sawhorse barrier with orange & white stripes + flashing beacon */}
      <line x1="108" y1="106" x2="100" y2="138" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="192" y1="106" x2="200" y2="138" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <g clipPath={`url(#${uid}-bar)`}>
        <rect x="94" y="88" width="112" height="20" fill="#ffffff" />
        {[84, 108, 132, 156, 180, 204].map((sx) => (
          <polygon key={sx} points={`${sx},88 ${sx + 12},88 ${sx + 2},108 ${sx - 10},108`} fill="#f97316" />
        ))}
      </g>
      <rect x="94" y="88" width="112" height="20" rx="4" fill="none" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Flashing amber warning beacon */}
      <circle cx="150" cy="78" r="13" fill="#fbbf24" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <path d="M 143 88 V 78 A 7 7 0 0 1 157 78 V 88 Z" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2" />

      {/* Bright orange safety cones */}
      {[[66, 156], [248, 154]].map(([cx, cy], idx) => (
        <g key={idx}>
          <rect x={cx - 14} y={cy + 12} width="28" height="5" rx="2" fill="#ea580c" stroke="#1e2f47" strokeWidth="1.8" />
          <polygon points={`${cx},${cy - 16} ${cx - 11},${cy + 12} ${cx + 11},${cy + 12}`} fill="#f97316" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
          <polygon points={`${cx - 5},${cy - 3} ${cx + 5},${cy - 3} ${cx + 7.5},${cy + 3} ${cx - 7.5},${cy + 3}`} fill="#ffffff" />
        </g>
      ))}

      {/* Vibrating pneumatic jackhammer */}
      <g className="vv-box vv-anim-shiver">
        <line x1="214" y1="68" x2="238" y2="68" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="219" y="70" width="14" height="28" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <rect x="223" y="98" width="6" height="14" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="226" y1="112" x2="226" y2="136" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'rush hour': () => (
    <VocabSvgCanvas bg="#fff7ed">
      {/* Urgent peak-hour clock (8:00 AM / PM red sector) */}
      <circle cx="72" cy="68" r="48" fill="#ef4444" opacity="0.16" className="vv-box vv-anim-pulse-ring" />
      <AnalogClockDial
        cx={72}
        cy={68}
        r={40}
        hourAngle={-120}
        minuteAngle={0}
        secondAngle={90}
        animateMinute={true}
        animateSecond={true}
        rimColor="#ef4444"
        sectorStart={-120}
        sectorEnd={-60}
        sectorFill="rgba(239, 68, 68, 0.28)"
      />

      {/* Packed subway carriage doors in background right */}
      <rect x="134" y="28" width="154" height="84" rx="8" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="148" y="40" width="52" height="72" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="220" y="40" width="52" height="72" fill="#e0f2fe" stroke="#1e2f47" strokeWidth="1.8" />
      {[162, 184, 234, 256].map((px) => (
        <circle key={px} cx={px} cy="68" r="8" fill="#64748b" opacity="0.65" />
      ))}

      {/* Hurrying commuters surging forward with speed lines */}
      <rect x="0" y="156" width="304" height="36" fill="#e2e8f0" />
      <g className="vv-anim-slide-right">
        <line x1="28" y1="132" x2="78" y2="132" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
        <line x1="42" y1="146" x2="96" y2="146" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {[
        [118, '#285bcc', '#fbd3b4'],
        [176, '#ef4444', '#8d5524'],
        [234, '#0d9488', '#dfa378'],
      ].map(([cx, coat, skin], idx) => (
        <g key={idx} transform={`translate(${cx} 136) rotate(12)`}>
          <line x1="-4" y1="14" x2="-14" y2="34" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="4" y1="14" x2="14" y2="32" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M -10 -12 H 10 L 12 16 H -12 Z" fill={coat} stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="2" cy="-22" r="9" fill={skin} stroke="#1e2f47" strokeWidth="2" />
          <path d="M 7 -6 L 16 3" fill="none" stroke="#1e2f47" strokeWidth="7.6" strokeLinecap="round" />
          <path d="M 7 -6 L 16 3" fill="none" stroke={coat} strokeWidth="4" strokeLinecap="round" />
          <path d="M 14 7 V 3.5 H 20 V 7" fill="none" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="9" y="6.5" width="16" height="12" rx="2" fill="#85532c" stroke="#1e2f47" strokeWidth="1.6" />
          <circle cx="17" cy="4" r="3.2" fill={skin} stroke="#1e2f47" strokeWidth="1.5" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'traffic': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Subtle skyline horizon */}
      <path d="M 110 82 V 52 H 138 V 62 H 166 V 42 H 196 V 82 M 224 82 V 56 H 256 V 82" fill="#cbd5e1" />

      {/* Multi-lane 2-way highway */}
      <rect x="0" y="82" width="304" height="96" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <line x1="0" y1="128" x2="304" y2="128" stroke="#fbbf24" strokeWidth="2.4" />
      <line x1="0" y1="132" x2="304" y2="132" stroke="#fbbf24" strokeWidth="2.4" />
      <line x1="12" y1="105" x2="292" y2="105" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="10 10" opacity="0.6" />
      <line x1="12" y1="155" x2="292" y2="155" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="10 10" opacity="0.6" />

      {/* Smoothly flowing cars in opposite lanes */}
      <g className="vv-box vv-anim-slide-left">
        <SedanSide x={118} y={96} body="#0d9488" flip={true} />
        <SedanSide x={228} y={114} body="#6366f1" flip={true} />
      </g>
      <g className="vv-box vv-anim-slide-right">
        <SedanSide x={86} y={146} body="#f59e0b" flip={false} />
        <SedanSide x={204} y={162} body="#ef4444" flip={false} />
      </g>

      {/* Overhead traffic signal post showing glowing GREEN light */}
      <path d="M 32 82 V 22 H 92" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="76" y="14" width="22" height="48" rx="6" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="87" cy="24" r="4.5" fill="#7f1d1d" />
      <circle cx="87" cy="38" r="4.5" fill="#78350f" />
      <circle cx="87" cy="52" r="9" fill="#22c55e" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <circle cx="87" cy="52" r="5" fill="#4ade80" />
    </VocabSvgCanvas>
  ),

  'traffic jam': () => (
    <VocabSvgCanvas bg="#fef2f2">
      {/* Red stop signal on post */}
      <line x1="268" y1="20" x2="268" y2="68" stroke="#334155" strokeWidth="3.5" />
      <rect x="256" y="14" width="24" height="44" rx="6" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="268" cy="25" r="10" fill="#ef4444" opacity="0.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="268" cy="25" r="5.5" fill="#ef4444" />
      <circle cx="268" cy="37" r="4" fill="#78350f" />
      <circle cx="268" cy="49" r="4" fill="#14532d" />

      {/* 3-lane highway completely gridlocked bumper-to-bumper */}
      <rect x="0" y="68" width="304" height="114" fill="#334155" stroke="#1e2f47" strokeWidth="2" />
      <line x1="0" y1="106" x2="304" y2="106" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="8 6" />
      <line x1="0" y1="144" x2="304" y2="144" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="8 6" />

      {/* Lane 1 packed bumper-to-bumper */}
      <SedanSide x={36} y={86} body="#3b82f6" brakeGlow={true} />
      <SedanSide x={90} y={86} body="#f59e0b" brakeGlow={true} />
      <SedanSide x={144} y={86} body="#ef4444" brakeGlow={true} />
      <SedanSide x={198} y={86} body="#0d9488" brakeGlow={true} />
      <SedanSide x={252} y={86} body="#6366f1" brakeGlow={true} />

      {/* Lane 2 vibrating stuck cars */}
      <g className="vv-box vv-anim-shiver">
        <SedanSide x={42} y={124} body="#ec4899" brakeGlow={true} />
        <SedanSide x={96} y={124} body="#22c55e" brakeGlow={true} />
        <SedanSide x={150} y={124} body="#38bdf8" brakeGlow={true} />
        <SedanSide x={204} y={124} body="#f97316" brakeGlow={true} />
        <SedanSide x={258} y={124} body="#cbd5e1" brakeGlow={true} />
      </g>

      {/* Lane 3 packed bumper-to-bumper */}
      <SedanSide x={34} y={162} body="#eab308" brakeGlow={true} />
      <SedanSide x={88} y={162} body="#7c3aed" brakeGlow={true} />
      <SedanSide x={142} y={162} body="#ef4444" brakeGlow={true} />
      <SedanSide x={196} y={162} body="#3b82f6" brakeGlow={true} />
      <SedanSide x={250} y={162} body="#14b8a6" brakeGlow={true} />

      {/* Exhaust smoke & honking sound waves */}
      <circle cx="62" cy="54" r="7" fill="#94a3b8" opacity="0.65" className="vv-anim-steam" />
      <circle cx="172" cy="52" r="8" fill="#94a3b8" opacity="0.65" className="vv-anim-steam-2" />
      <g className="vv-box vv-anim-pulse-ring">
        <path d="M 134 56 A 12 12 0 0 1 154 56" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 129 50 A 18 18 0 0 1 159 50" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Life, culture, and housing (7 terms)
     ======================================================================== */
  'carnival': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Festive pennant bunting across top */}
      <path d="M 0 18 Q 152 42 304 18" fill="none" stroke="#fde047" strokeWidth="2" />
      {[
        [28, 22, '#ef4444'],
        [68, 27, '#22c55e'],
        [108, 30, '#38bdf8'],
        [148, 31, '#f59e0b'],
        [188, 30, '#ec4899'],
        [228, 27, '#a855f7'],
        [268, 22, '#4ade80'],
      ].map(([bx, by, col], idx) => (
        <polygon key={idx} points={`${bx - 11},${by} ${bx + 11},${by} ${bx},${by + 18}`} fill={col} />
      ))}

      {/* Falling confetti & sparkles */}
      <rect x="44" y="64" width="7" height="12" rx="2" fill="#facc15" className="vv-anim-snow" />
      <circle cx="256" cy="72" r="5" fill="#38bdf8" className="vv-anim-snow-2" />
      <rect x="74" y="132" width="8" height="8" rx="2" fill="#ec4899" className="vv-anim-snow-3" />
      <StarFourPoint cx={238} cy={136} r={7} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={58} cy={98} r={6} fill="#f472b6" className="vv-anim-twinkle-2" />

      {/* Flamboyant fan of carnival plumage feathers */}
      {[
        [-54, '#06b6d4'],
        [-36, '#22c55e'],
        [-18, '#ec4899'],
        [0, '#f59e0b'],
        [18, '#ec4899'],
        [36, '#8b5cf6'],
        [54, '#06b6d4'],
      ].map(([deg, col], idx) => (
        <g key={idx} transform={`rotate(${deg} 152 126)`}>
          <path
            d="M 152 126 C 134 92 136 46 152 38 C 168 46 170 92 152 126 Z"
            fill={col}
            stroke="#fde047"
            strokeWidth="1.8"
          />
          <line x1="152" y1="50" x2="152" y2="116" stroke="#fef9c3" strokeWidth="1.5" opacity="0.7" />
        </g>
      ))}

      {/* Ornate gold & violet masquerade mask */}
      <path
        d="M 92 118 C 92 94 124 94 152 108 C 180 94 212 94 212 118 C 212 142 182 152 164 138 L 152 148 L 140 138 C 122 152 92 142 92 118 Z"
        fill="#fbbf24"
        stroke="#fef08a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="124" cy="120" rx="16" ry="9" transform="rotate(-10 124 120)" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="2.4" />
      <ellipse cx="180" cy="120" rx="16" ry="9" transform="rotate(10 180 120)" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="2.4" />
      <polygon points="152,98 159,109 152,120 145,109" fill="#ec4899" stroke="#ffffff" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'fast-paced': () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Fast-spinning clock wheel on left */}
      <circle cx="78" cy="84" r="38" fill="#ffffff" stroke="#285bcc" strokeWidth="3.2" />
      <path d="M 78 40 A 44 44 0 0 1 122 84" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 4" />
      <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '78px 84px' }}>
        <line x1="78" y1="84" x2="78" y2="54" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="78" y1="84" x2="100" y2="84" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <circle cx="78" cy="84" r="4" fill="#1e2f47" />

      {/* Kinetic horizontal speed streaks */}
      <g className="vv-anim-slide-right">
        <line x1="24" y1="138" x2="112" y2="138" stroke="#3b82f6" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="54" y1="152" x2="136" y2="152" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <line x1="118" y1="44" x2="176" y2="44" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Dynamic forward-leaning sprinter with briefcase */}
      <g transform="translate(188 106) rotate(22)">
        {/* Trailing tie */}
        <path d="M -4 -18 L -28 -22 L -24 -14 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.5" />
        {/* Sprinting legs */}
        <path d="M -2 18 L -22 40 L -34 32" fill="none" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 4 18 L 24 34 L 14 48" fill="none" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Suit torso */}
        <rect x="-10" y="-18" width="20" height="38" rx="7" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Pumping arms + briefcase */}
        <path d="M 4 -10 L 24 -2 L 18 -14" fill="none" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 4 -10 L 24 -2 L 18 -14" fill="none" stroke="#285bcc" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="-14.5" r="3.6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
        <path d="M -6 -8 L -22 4" fill="none" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <path d="M -6 -8 L -22 4" fill="none" stroke="#285bcc" strokeWidth="5" strokeLinecap="round" />
        <path d="M -27 5 V 1.5 H -21 V 5" fill="none" stroke="#1e2f47" strokeWidth="1.7" strokeLinejoin="round" />
        <rect x="-34" y="4.5" width="20" height="14" rx="2.5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.8" />
        <circle cx="-23" cy="3.5" r="3.6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="2" cy="-30" r="10.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      </g>

      {/* Fast-forward chevrons >>> */}
      <g className="vv-anim-slide-right">
        {[240, 256, 272].map((cx, i) => (
          <path
            key={cx}
            d={`M ${cx} 76 L ${cx + 10} 88 L ${cx} 100`}
            fill="none"
            stroke={i === 2 ? '#ef4444' : '#f59e0b'}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'greater choice': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Branching arrows from decision hub to 5 vibrant option cards */}
      {[
        [46, 94, '#ef4444'],
        [96, 56, '#f59e0b'],
        [152, 42, '#285bcc'],
        [208, 56, '#16a34a'],
        [258, 94, '#7c3aed'],
      ].map(([tx, ty, col], idx) => (
        <DirectionArrow key={idx} x1={152} y1={144} x2={tx} y2={ty + 24} color={col} width={2.6} head={6} />
      ))}

      {/* Option 1: Dining cloche */}
      <g className="vv-box vv-anim-float">
        <rect x="24" y="72" width="44" height="40" rx="10" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.2" />
        <path d="M 34 98 A 12 11 0 0 1 58 98 Z" fill="#ef4444" />
        <line x1="31" y1="100" x2="61" y2="100" stroke="#991b1b" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Option 2: Shopping bag */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="74" y="34" width="44" height="40" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.2" />
        <rect x="86" y="48" width="20" height="18" rx="3" fill="#f59e0b" />
        <path d="M 91 48 V 44 A 5 5 0 0 1 101 44 V 48" fill="none" stroke="#92400e" strokeWidth="2" />
      </g>

      {/* Option 3: Music / Culture (center featured) */}
      <g className="vv-box vv-anim-float">
        <rect x="128" y="18" width="48" height="44" rx="11" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.5" />
        <circle cx="146" cy="48" r="4.5" fill="#285bcc" />
        <circle cx="160" cy="45" r="4.5" fill="#285bcc" />
        <path d="M 150 48 V 32 L 164 29 V 45" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinejoin="round" />
        <StarFourPoint cx={176} cy={20} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
      </g>

      {/* Option 4: Green nature leaf */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="186" y="34" width="44" height="40" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
        <path d="M 200 62 Q 198 44 218 44 Q 218 64 200 62 Z" fill="#16a34a" />
        <line x1="199" y1="63" x2="213" y2="49" stroke="#dcfce7" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Option 5: Career / Arts */}
      <g className="vv-box vv-anim-float">
        <rect x="236" y="72" width="44" height="40" rx="10" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.2" />
        <polygon points="258,82 271,89 258,96 245,89" fill="#7c3aed" />
        <rect x="251" y="94" width="14" height="7" rx="2" fill="#7c3aed" />
      </g>

      {/* Person choosing happily at bottom center */}
      <BustPerson x={152} y={158} skin="#fbd3b4" hair="#1e2f47" shirt="#285bcc" scale={1.08} />
    </VocabSvgCanvas>
  ),

  'lively nightlife': () => (
    <VocabSvgCanvas bg="#0f172a">
      <CrescentMoon cx={264} cy={32} r={14} />
      <StarFourPoint cx={44} cy={28} r={5} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={198} cy={24} r={5} fill="#f472b6" className="vv-anim-twinkle-2" />

      {/* Sweeping concert/club spotlight beams */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '96px 158px' }}>
        <polygon points="96,158 46,8 118,8" fill="#ec4899" opacity="0.2" />
      </g>
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '208px 158px' }}>
        <polygon points="208,158 182,8 254,8" fill="#38bdf8" opacity="0.2" />
      </g>

      {/* Nighttime entertainment facades */}
      <rect x="24" y="68" width="76" height="94" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <rect x="108" y="54" width="88" height="108" rx="4" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2.2" />
      <rect x="204" y="64" width="76" height="98" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />

      {/* Left: Glowing neon pink cocktail sign */}
      <rect x="38" y="80" width="48" height="42" rx="6" fill="#0f172a" stroke="#ec4899" strokeWidth="2" />
      <polygon points="48,88 76,88 62,104" fill="none" stroke="#f472b6" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="62" y1="104" x2="62" y2="115" stroke="#f472b6" strokeWidth="2.2" />
      <line x1="55" y1="115" x2="69" y2="115" stroke="#f472b6" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="66" cy="93" r="3" fill="#4ade80" />

      {/* Center: Music club marquee + floating neon notes + warm light spill */}
      <g className="vv-box vv-anim-float">
        <circle cx="142" cy="82" r="5" fill="#22d3ee" />
        <circle cx="160" cy="78" r="5" fill="#22d3ee" />
        <path d="M 147 82 V 64 L 165 60 V 78" fill="none" stroke="#22d3ee" strokeWidth="2.6" />
      </g>
      <path d="M 132 162 V 120 A 20 20 0 0 1 172 120 V 162 Z" fill="#fef08a" stroke="#f59e0b" strokeWidth="2.2" />
      {/* Dancing silhouettes in glowing club doorway */}
      <circle cx="144" cy="138" r="5" fill="#1e1b4b" />
      <path d="M 136 128 L 144 144 L 152 130 M 144 144 V 160" fill="none" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="160" cy="140" r="5" fill="#1e1b4b" />
      <path d="M 153 132 L 160 146 L 168 132 M 160 146 V 160" fill="none" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />

      {/* Right: Equalizer bars pulsing */}
      {[218, 232, 246, 260].map((bx, i) => (
        <rect
          key={bx}
          x={bx}
          y={84 + (i % 2) * 10}
          width="8"
          height={34 - (i % 2) * 10}
          rx="3"
          fill={i % 2 === 0 ? '#a855f7' : '#fbbf24'}
          className="vv-box vv-anim-grow"
        />
      ))}

      {/* Night boulevard */}
      <rect x="0" y="162" width="304" height="30" fill="#090f1f" />
      <ellipse cx="152" cy="172" rx="44" ry="7" fill="#fde047" opacity="0.28" />
    </VocabSvgCanvas>
  ),

  'pace of life': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Tempo spectrum arc: Calm green-teal (left) to Fast coral-amber (right) */}
      <path d="M 52 136 A 100 100 0 0 1 152 36" fill="none" stroke="#14b8a6" strokeWidth="12" strokeLinecap="round" opacity="0.35" />
      <path d="M 152 36 A 100 100 0 0 1 252 136" fill="none" stroke="#f97316" strokeWidth="12" strokeLinecap="round" opacity="0.35" />

      {/* Left slow-tempo symbol (serene leaf) */}
      <path d="M 42 104 Q 40 84 62 84 Q 62 106 42 104 Z" fill="#14b8a6" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Right fast-tempo symbol (lightning bolt) */}
      <polygon points="256,78 244,96 254,96 248,112 266,92 256,92" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Classic geometric Metronome setting the rhythm */}
      <GroundShadow cx={152} cy={166} rx={58} ry={7} />
      <polygon points="112,162 136,48 168,48 192,162" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="126,148 142,58 162,58 178,148" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      {[74, 90, 106, 122, 138].map((ty) => (
        <line key={ty} x1="146" y1={ty} x2="158" y2={ty} stroke="#94a3b8" strokeWidth="1.6" />
      ))}

      {/* Swinging metronome pendulum arm + brass weight */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 146px' }}>
        <line x1="152" y1="146" x2="152" y2="54" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <polygon points="143,82 161,82 158,96 146,96" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      <circle cx="152" cy="146" r="5" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'quiet': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Peaceful pastel dusk hills & tranquil cottage */}
      <CrescentMoon cx={256} cy={36} r={14} />
      <StarFourPoint cx={216} cy={28} r={4.5} fill="#fde68a" className="vv-anim-twinkle" />
      <path d="M 0 138 Q 92 122 188 136 T 304 128 L 304 192 L 0 192 Z" fill="#cbd5e1" opacity="0.55" />
      <path d="M 0 154 Q 112 144 216 154 T 304 150 L 304 192 L 0 192 Z" fill="#bfdbfe" />

      {/* Quiet sleeping cottage on right */}
      <polygon points="190,112 220,88 250,112" fill="#435b7a" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <rect x="196" y="112" width="48" height="38" rx="2" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" />
      <rect x="206" y="122" width="12" height="12" rx="2" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.5" />
      <rect x="226" y="126" width="10" height="24" rx="1.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.5" />

      {/* Gently floating white feather symbolizing pin-drop silence */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 152 156 Q 168 140 184 146 Q 170 162 152 156 Z"
          fill="#ffffff"
          stroke="#64748b"
          strokeWidth="1.6"
        />
        <line x1="146" y1="160" x2="180" y2="148" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Prominent Muted-Sound Medallion */}
      <circle cx="98" cy="88" r="44" fill="#ffffff" stroke="#93c5fd" strokeWidth="2.5" />
      {/* Speaker icon */}
      <polygon
        points="74,80 86,80 98,68 98,108 86,96 74,96"
        fill="#435b7a"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Faint silenced sound arcs */}
      <path d="M 108 78 A 14 14 0 0 1 108 98" fill="none" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 4" />
      <path d="M 116 70 A 24 24 0 0 1 116 106" fill="none" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 4" />
      {/* Crisp coral mute slash */}
      <line x1="70" y1="114" x2="124" y2="62" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'rent': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={78} cy={158} rx={48} ry={7} />
      <GroundShadow cx={224} cy={158} rx={50} ry={7} />

      {/* Left: Rental house / apartment unit + dangling brass key */}
      <polygon points="30,86 76,50 122,86" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="38" y="86" width="76" height="66" rx="3" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="48" y="98" width="20" height="18" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="78" y="106" width="22" height="46" rx="2" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="94" cy="130" r="2.2" fill="#1e2f47" />

      {/* Swinging brass house key */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '118px 66px' }}>
        <circle cx="118" cy="74" r="9" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="118" cy="74" r="3.5" fill="#f4f8fd" stroke="#1e2f47" strokeWidth="1.5" />
        <rect x="115.5" y="83" width="5" height="24" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="120.5" y="95" width="6" height="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
        <rect x="120.5" y="102" width="8" height="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      </g>

      {/* Exchange arrow */}
      <DirectionArrow x1={134} y1={116} x2={170} y2={116} color="#16a34a" width={3.2} className="vv-anim-slide-right" />

      {/* Right: Monthly calendar (1st of month) + banknotes & $ coin */}
      <rect x="182" y="36" width="88" height="74" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M 182 46 A 10 10 0 0 1 192 36 H 260 A 10 10 0 0 1 270 46 V 56 H 182 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="200" y="30" width="6" height="12" rx="3" fill="#1e2f47" />
      <rect x="246" y="30" width="6" height="12" rx="3" fill="#1e2f47" />
      <circle cx="206" cy="74" r="11" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
      <text x="206" y="78" textAnchor="middle" fill="#b91c1c" fontSize="13" fontWeight="800">1</text>
      {[228, 250].map((cx) => (
        <rect key={cx} x={cx - 7} y="68" width="14" height="11" rx="2" fill="#eff4fb" />
      ))}
      {[206, 228, 250].map((cx) => (
        <rect key={cx} x={cx - 7} y="90" width="14" height="11" rx="2" fill="#eff4fb" />
      ))}

      {/* Banknotes & gold $ coin */}
      <g className="vv-box vv-anim-float">
        <rect x="180" y="122" width="68" height="30" rx="5" fill="#4ade80" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="186" y="127" width="56" height="20" rx="3" fill="#dcfce7" stroke="#15803d" strokeWidth="1.5" />
        <circle cx="254" cy="138" r="16" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <text x="254" y="144" textAnchor="middle" fill="#1e2f47" fontSize="16" fontWeight="800">$</text>
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Urban challenges and safety (7 terms)
     ======================================================================== */
  'crime rate': (uid) => (
    <VocabSvgCanvas bg="#f8fafc">
      <defs>
        <clipPath id={`${uid}-tape`}>
          <rect x="164" y="138" width="122" height="22" rx="4" />
        </clipPath>
      </defs>

      {/* Statistical rate chart frame */}
      <rect x="30" y="26" width="186" height="134" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <text x="48" y="48" textAnchor="middle" fill="#435b7a" fontSize="14" fontWeight="800">%</text>
      {[60, 90, 120].map((gy) => (
        <line key={gy} x1="48" y1={gy} x2="200" y2={gy} stroke="#e2e8f0" strokeWidth="1.6" />
      ))}

      {/* Rising crimson bar columns */}
      {[
        [62, 108, 36, '#fecaca'],
        [96, 90, 54, '#fca5a5'],
        [130, 98, 46, '#f87171'],
        [164, 58, 86, '#ef4444'],
      ].map(([bx, by, bh, fill], idx) => (
        <rect
          key={idx}
          x={bx}
          y={by}
          width="22"
          height={bh}
          rx="4"
          fill={fill}
          stroke="#1e2f47"
          strokeWidth="1.8"
          className={idx === 3 ? 'vv-box vv-anim-grow' : undefined}
        />
      ))}

      {/* Statistical trend line */}
      <polyline
        points="73,100 107,80 141,88 175,48"
        fill="none"
        stroke="#b91c1c"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[[73, 100], [107, 80], [141, 88], [175, 48]].map(([px, py], i) => (
        <circle key={i} cx={px} cy={py} r="4" fill="#ffffff" stroke="#b91c1c" strokeWidth="2.2" />
      ))}

      {/* Flashing emergency police siren dome */}
      <circle cx="250" cy="68" r="26" fill="#ef4444" opacity="0.24" className="vv-box vv-anim-pulse-ring" />
      <path d="M 232 84 V 64 A 18 18 0 0 1 250 46 V 84 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 250 46 A 18 18 0 0 1 268 64 V 84 H 250 Z" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
      <rect x="226" y="84" width="48" height="9" rx="3" fill="#334155" stroke="#1e2f47" strokeWidth="2" />

      {/* Yellow & black diagonal caution tape */}
      <g clipPath={`url(#${uid}-tape)`}>
        <rect x="164" y="138" width="122" height="22" fill="#fbbf24" />
        {[156, 180, 204, 228, 252, 276].map((sx) => (
          <polygon key={sx} points={`${sx},138 ${sx + 12},138 ${sx + 2},160 ${sx - 10},160`} fill="#1e2f47" />
        ))}
      </g>
      <rect x="164" y="138" width="122" height="22" rx="4" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'crowded': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Transit/public interior rail & grab handles */}
      <rect x="16" y="20" width="272" height="156" rx="14" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="20" y1="36" x2="284" y2="36" stroke="#64748b" strokeWidth="3.5" />
      {[56, 104, 152, 200, 248].map((hx) => (
        <g key={hx}>
          <line x1={hx} y1="36" x2={hx} y2="48" stroke="#475569" strokeWidth="2" />
          <polygon points={`${hx - 6},58 ${hx + 6},58 ${hx + 4},48 ${hx - 4},48`} fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        </g>
      ))}

      {/* Back row of packed crowd */}
      {[46, 88, 130, 172, 214, 256].map((px, i) => (
        <BustPerson
          key={px}
          x={px}
          y={94}
          skin={i % 2 === 0 ? '#dfa378' : '#fbd3b4'}
          hair="#334155"
          shirt={['#64748b', '#0284c7', '#7c3aed', '#0d9488', '#d97706', '#4f46e5'][i]}
          scale={0.95}
        />
      ))}

      {/* Middle row shifting shoulder-to-shoulder */}
      <g className="vv-box vv-anim-wave">
        {[66, 110, 152, 194, 238].map((px, i) => (
          <BustPerson
            key={px}
            x={px}
            y={122}
            skin={['#8d5524', '#fbd3b4', '#c68642', '#f3c6a5', '#dfa378'][i]}
            hair="#0f172a"
            shirt={['#ef4444', '#16a34a', '#f59e0b', '#ec4899', '#285bcc'][i]}
            scale={1.02}
          />
        ))}
      </g>

      {/* Front row packed wall-to-wall */}
      {[44, 88, 132, 176, 220, 260].map((px, i) => (
        <BustPerson
          key={px}
          x={px}
          y={152}
          skin={['#fbd3b4', '#f3c6a5', '#8d5524', '#dfa378', '#fbd3b4', '#c68642'][i]}
          hair="#1e2f47"
          shirt={['#285bcc', '#f97316', '#0d9488', '#ef4444', '#7c3aed', '#eab308'][i]}
          scale={1.08}
        />
      ))}
    </VocabSvgCanvas>
  ),

  'derelict buildings': () => (
    <VocabSvgCanvas bg="#dde5ed">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      <rect x="0" y="158" width="304" height="34" fill="#94a3b8" />

      {/* Left abandoned crumbling brick/concrete shell */}
      <polygon
        points="48,158 48,46 88,42 104,54 128,40 156,48 156,158"
        fill="#cbd5e1"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Exposed rafters on broken roof */}
      <line x1="88" y1="42" x2="108" y2="32" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="100" y1="48" x2="118" y2="34" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
      {/* Wall masonry crack */}
      <polyline points="116,52 110,72 118,86 112,104" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

      {/* Shattered dark windows & X-boarded planks */}
      <rect x="62" y="64" width="28" height="28" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <polygon points="62,64 74,64 66,76" fill="#93c5fd" opacity="0.55" />
      <line x1="58" y1="68" x2="94" y2="88" stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />
      <line x1="94" y1="68" x2="58" y2="88" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />

      <rect x="114" y="68" width="28" height="28" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <polygon points="142,68 132,72 142,84" fill="#93c5fd" opacity="0.55" />

      {/* Boarded doorway */}
      <rect x="86" y="114" width="28" height="44" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <line x1="82" y1="126" x2="118" y2="132" stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />
      <line x1="82" y1="144" x2="118" y2="138" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />

      {/* Right sagging annex with hanging broken gutter */}
      <polygon
        points="156,158 156,74 206,84 254,72 254,158"
        fill="#b8c4d0"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="176" y="98" width="26" height="26" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <rect x="214" y="98" width="26" height="26" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <line x1="210" y1="104" x2="244" y2="120" stroke="#b47b4c" strokeWidth="5" strokeLinecap="round" />
      {/* Exposed brick patch */}
      <rect x="172" y="136" width="14" height="6" rx="1" fill="#9a3412" />
      <rect x="180" y="144" width="14" height="6" rx="1" fill="#9a3412" />

      {/* Overgrown weeds & creeping ivy vines */}
      <path d="M 48 158 Q 56 130 68 118 Q 62 104 72 98" fill="none" stroke="#4d7c0f" strokeWidth="2.6" strokeLinecap="round" />
      {[42, 54, 152, 164, 248, 260].map((wx) => (
        <path
          key={wx}
          d={`M ${wx} 160 L ${wx - 5} 146 M ${wx} 160 L ${wx + 1} 143 M ${wx} 160 L ${wx + 6} 148`}
          stroke="#4d7c0f"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}
    </VocabSvgCanvas>
  ),

  'overcrowding': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={136} cy={170} rx={82} ry={8} />

      {/* Straining residential block bulging outward beyond capacity */}
      <path
        d="M 80 38 Q 54 102 80 164 H 192 Q 218 102 192 38 Z"
        fill="#fde68a"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="74" y="30" width="124" height="10" rx="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />

      {/* People crammed into every window + spilling onto roof */}
      {[100, 122, 144, 166].map((rx, i) => (
        <g key={rx}>
          <circle cx={rx} cy="20" r="6" fill={i % 2 === 0 ? '#fbd3b4' : '#dfa378'} stroke="#1e2f47" strokeWidth="1.6" />
          <path d={`M ${rx - 7} 30 A 7 7 0 0 1 ${rx + 7} 30 Z`} fill={['#285bcc', '#ef4444', '#16a34a', '#7c3aed'][i]} stroke="#1e2f47" strokeWidth="1.5" />
        </g>
      ))}

      {[50, 88, 126].map((wy) => (
        <g key={wy}>
          {[84, 140].map((wx) => (
            <g key={wx}>
              <rect x={wx} y={wy} width="44" height="26" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
              <circle cx={wx + 11} cy={wy + 13} r="5.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.4" />
              <circle cx={wx + 22} cy={wy + 11} r="5.5" fill="#8d5524" stroke="#1e2f47" strokeWidth="1.4" />
              <circle cx={wx + 33} cy={wy + 13} r="5.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="1.4" />
            </g>
          ))}
        </g>
      ))}

      {/* Outward pressure strain arrows */}
      <DirectionArrow x1={62} y1={102} x2={26} y2={102} color="#ef4444" width={3.4} className="vv-anim-slide-left" />
      <DirectionArrow x1={210} y1={102} x2={238} y2={102} color="#ef4444" width={3.4} className="vv-anim-slide-right" />

      {/* Red capacity overload meter on right */}
      <rect x="254" y="48" width="20" height="114" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="257" y="52" width="14" height="106" rx="7" fill="#ef4444" />
      <line x1="246" y1="78" x2="282" y2="78" stroke="#1e2f47" strokeWidth="2.2" strokeDasharray="4 3" />

      {/* Pulsing overload warning badge (!) */}
      <g className="vv-box vv-anim-heartbeat">
        <polygon points="264,14 282,42 246,42" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="264" y1="23" x2="264" y2="33" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="264" cy="38" r="1.8" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'pollution': () => (
    <VocabSvgCanvas bg="#ebe7d9">
      {/* Billowing dark toxic smog plumes in sky */}
      <g className="vv-anim-wave">
        <circle cx="96" cy="48" r="22" fill="#64748b" opacity="0.82" />
        <circle cx="128" cy="38" r="26" fill="#475569" opacity="0.85" />
        <circle cx="166" cy="44" r="24" fill="#64748b" opacity="0.8" />
        <circle cx="204" cy="52" r="20" fill="#94a3b8" opacity="0.75" />
      </g>
      <circle cx="68" cy="64" r="14" fill="#475569" className="vv-anim-steam" />
      <circle cx="110" cy="62" r="15" fill="#334155" className="vv-anim-steam-2" />

      {/* Factory & tall industrial smokestacks */}
      <polygon points="56,148 62,74 76,74 82,148" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="60" y="82" width="18" height="7" fill="#ef4444" />
      <polygon points="96,148 102,68 118,68 124,148" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="100" y="76" width="20" height="7" fill="#ef4444" />
      <polygon points="34,154 34,112 64,98 64,112 94,98 94,112 146,112 146,154" fill="#64748b" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />

      {/* Idling car belching tailpipe exhaust */}
      <SedanSide x={242} y={138} body="#78716c" flip={false} />
      <circle cx="206" cy="136" r="9" fill="#57534e" className="vv-anim-steam" />
      <circle cx="192" cy="126" r="12" fill="#78716c" className="vv-anim-steam-2" />

      {/* Murky polluted river & sludge discharge pipe */}
      <rect x="0" y="154" width="304" height="38" fill="#5c6b43" stroke="#1e2f47" strokeWidth="2" />
      <rect x="128" y="144" width="26" height="14" rx="2" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="156" cy="158" r="4.5" fill="#84cc16" className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  'safe': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={94} cy={160} rx={64} ry={7} />

      {/* Warm streetlamp & peaceful neighborhood home */}
      <line x1="150" y1="48" x2="150" y2="156" stroke="#1e2f47" strokeWidth="2.6" />
      <polygon points="150,54 122,154 178,154" fill="#fef08a" opacity="0.38" />
      <circle cx="150" cy="48" r="7" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />

      <polygon points="32,96 82,58 132,96" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="42" y="96" width="80" height="60" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="54" y="108" width="22" height="20" rx="2" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="88" y="118" width="20" height="38" rx="2" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.8" />

      {/* Protective Emerald Security Shield with crisp checkmark */}
      <circle cx="222" cy="98" r="50" fill="#4ade80" opacity="0.26" className="vv-box vv-anim-pulse-ring" />
      <path
        d="M 222 42 L 266 58 V 96 C 266 128 246 146 222 156 C 198 146 178 128 178 96 V 58 Z"
        fill="#16a34a"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M 222 49 L 258 62 V 95 C 258 122 242 138 222 147 Z"
        fill="#22c55e"
      />
      <path
        d="M 222 50 L 258 63 V 95 C 258 122 242 138 222 147 C 202 138 186 122 186 95 V 63 Z"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polyline
        points="204,98 217,112 242,84"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <StarFourPoint cx={264} cy={46} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'vandalism': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <rect x="0" y="154" width="304" height="38" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />

      {/* Public masonry wall */}
      <rect x="28" y="36" width="154" height="118" rx="3" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="28" y1="66" x2="182" y2="66" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="28" y1="96" x2="182" y2="96" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="28" y1="126" x2="182" y2="126" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Messy abstract neon spray-paint graffiti & drips (zero letters) */}
      <circle cx="82" cy="78" r="18" fill="#ec4899" opacity="0.85" />
      <circle cx="102" cy="72" r="13" fill="#ec4899" opacity="0.85" />
      <line x1="76" y1="92" x2="76" y2="114" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="98" y1="84" x2="98" y2="106" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />
      <polyline
        points="48,96 72,56 92,98 118,58 136,96 158,68"
        fill="none"
        stroke="#22c55e"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 56 118 Q 96 102 146 122" fill="none" stroke="#7c3aed" strokeWidth="4.5" strokeLinecap="round" />

      {/* Smashed public bus-shelter glass panel on right */}
      <rect x="190" y="34" width="84" height="120" rx="4" fill="#38bdf8" opacity="0.32" />
      <rect x="190" y="34" width="84" height="120" rx="4" fill="none" stroke="#334155" strokeWidth="4" />
      <rect x="184" y="28" width="96" height="8" rx="3" fill="#1e2f47" />
      {/* Jagged shattered hole + spiderweb cracks */}
      <polygon
        points="232,74 248,82 244,102 228,112 214,98 218,80"
        fill="#1e293b"
        stroke="#ffffff"
        strokeWidth="1.8"
      />
      {[[194, 44], [270, 48], [270, 138], [194, 140], [232, 36], [230, 152]].map(([cx, cy], idx) => (
        <line key={idx} x1="232" y1="94" x2={cx} y2={cy} stroke="#ffffff" strokeWidth="1.8" />
      ))}
      {/* Fallen broken glass shards on pavement */}
      <polygon points="206,162 218,158 214,170" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.4" />
      <polygon points="234,164 248,160 242,172" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.4" />
      <polygon points="256,160 266,166 254,170" fill="#bae6fd" stroke="#1e2f47" strokeWidth="1.4" />

      {/* Aerosol spray-paint can with mist puff */}
      <circle cx="144" cy="108" r="10" fill="#f472b6" opacity="0.55" className="vv-anim-steam" />
      <g transform="translate(156 138) rotate(-26)">
        <rect x="-10" y="-14" width="20" height="32" rx="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <path d="M -8 -14 A 8 6 0 0 1 8 -14 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="-3" y="-21" width="6" height="5" rx="1" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
        <circle cx="0" cy="2" r="5" fill="#fde047" />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
