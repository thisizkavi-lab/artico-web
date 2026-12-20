import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 76: Technology and gadgets (46 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   Every term has bespoke geometric illustration, layered depth, and
   targeted GPU-safe CSS animations where motion clarifies meaning.
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ------------------------------------------------------------------------
     Group 0: Devices and gadgets (16 terms)
     ------------------------------------------------------------------------ */

  'battery': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-bat-shell`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="35%" stopColor="#2b4c7e" />
          <stop offset="100%" stopColor="#162a45" />
        </linearGradient>
        <linearGradient id={`${uid}-bat-cap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="50%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={170} rx={52} ry={8} />
      {/* Positive top terminal nub */}
      <rect x="134" y="22" width="36" height="14" rx="5" fill={`url(#${uid}-bat-cap)`} stroke="#1e2f47" strokeWidth="2.4" />
      {/* Metallic top collar */}
      <rect x="108" y="34" width="88" height="16" rx="8" fill={`url(#${uid}-bat-cap)`} stroke="#1e2f47" strokeWidth="2.4" />
      {/* Main cylindrical body */}
      <rect x="108" y="44" width="88" height="114" rx="12" fill={`url(#${uid}-bat-shell)`} stroke="#1e2f47" strokeWidth="2.5" />
      {/* Metallic base rim */}
      <path d="M 108 146 L 196 146 L 196 150 A 8 8 0 0 1 188 158 L 116 158 A 8 8 0 0 1 108 150 Z" fill={`url(#${uid}-bat-cap)`} stroke="#1e2f47" strokeWidth="2.4" />
      {/* Left specular highlight */}
      <rect x="115" y="50" width="8" height="90" rx="4" fill="#ffffff" opacity="0.16" />
      {/* Plus symbol at top */}
      <line x1="124" y1="58" x2="134" y2="58" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="129" y1="53" x2="129" y2="63" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" />
      {/* Minus symbol near base */}
      <line x1="124" y1="138" x2="134" y2="138" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
      {/* Charge level gauge window */}
      <rect x="142" y="54" width="42" height="84" rx="7" fill="#0f172a" stroke="#475569" strokeWidth="1.8" />
      <rect x="147" y="118" width="32" height="15" rx="3.5" fill="#16a34a" />
      <rect x="147" y="99" width="32" height="15" rx="3.5" fill="#22c55e" />
      <rect x="147" y="80" width="32" height="15" rx="3.5" fill="#4ade80" />
      <g className="vv-box vv-anim-twinkle">
        <rect x="147" y="61" width="32" height="15" rx="3.5" fill="#86efac" />
      </g>
      {/* Energy bolt badge on right */}
      <circle cx="218" cy="84" r="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.2" />
      <path d="M 220 73 L 212 85 L 219 85 L 216 95 L 225 82 L 218 82 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.4" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'bulb': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <radialGradient id={`${uid}-bulb-glow`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#fbbf24" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-bulb-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="65%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={173} rx={36} ry={6} />
      {/* Warm ambient halo and rays */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 76px' }}>
        <circle cx="152" cy="76" r="64" fill={`url(#${uid}-bulb-glow)`} />
        {[-150, -120, -90, -60, -30, 0, 180].map((deg) => {
          const rad = (deg * Math.PI) / 180
          const x1 = 152 + Math.cos(rad) * 48
          const y1 = 76 + Math.sin(rad) * 48
          const x2 = 152 + Math.cos(rad) * 61
          const y2 = 76 + Math.sin(rad) * 61
          return (
            <line
              key={deg}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke="#f59e0b"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )
        })}
      </g>
      {/* Pear-shaped glass envelope */}
      <path
        d="M 133 124 C 133 107 112 97 112 73 A 40 40 0 1 1 192 73 C 192 97 171 107 171 124 Z"
        fill={`url(#${uid}-bulb-glass)`}
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Specular curved glass highlight */}
      <path
        d="M 124 66 A 30 30 0 0 1 146 43"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.82"
      />
      {/* Glowing inner filament stem and coil */}
      <path d="M 143 124 L 140 84" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 161 124 L 164 84" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M 140 84 C 143 72 148 72 149 82 C 150 72 154 72 155 82 C 156 72 161 72 164 84"
        stroke="#ea580c"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Threaded metallic screw base */}
      <rect x="133" y="124" width="38" height="28" rx="5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="133" y1="133" x2="171" y2="131" stroke="#475569" strokeWidth="2.2" />
      <line x1="133" y1="141" x2="171" y2="139" stroke="#475569" strokeWidth="2.2" />
      <line x1="133" y1="148" x2="171" y2="146" stroke="#475569" strokeWidth="2.2" />
      {/* Bottom electrical contact tip */}
      <path d="M 141 152 L 163 152 L 158 161 L 146 161 Z" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'camera': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <radialGradient id={`${uid}-cam-lens`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="45%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#0f172a" />
        </radialGradient>
      </defs>
      <GroundShadow cx={152} cy={164} rx={88} ry={9} />
      {/* Shutter button and top mode dial */}
      <rect x="82" y="44" width="20" height="8" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <rect x="196" y="42" width="24" height="10" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      {/* Viewfinder pentaprism hump */}
      <path d="M 120 52 L 131 34 L 173 34 L 184 52 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="142" y="38" width="20" height="8" rx="2" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Main camera body */}
      <rect x="66" y="52" width="172" height="100" rx="16" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Brushed silver top deck */}
      <path d="M 66 68 L 66 66 A 14 14 0 0 1 80 52 L 224 52 A 14 14 0 0 1 238 66 L 238 74 L 66 74 Z" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Left ergonomic textured grip */}
      <rect x="66" y="74" width="28" height="78" rx="8" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.2" />
      {/* AF assist lamp */}
      <circle cx="106" cy="86" r="4" fill="#ef4444" />
      {/* Concentric optical camera lens */}
      <circle cx="156" cy="105" r="40" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.6" />
      <circle cx="156" cy="105" r="33" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="156" cy="105" r="24" fill={`url(#${uid}-cam-lens)`} stroke="#0f172a" strokeWidth="2" />
      <circle cx="156" cy="105" r="10" fill="#090d16" opacity="0.65" />
      {/* Optical reflections */}
      <path d="M 140 93 A 18 18 0 0 1 158 87" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      <circle cx="166" cy="115" r="3.5" fill="#bae6fd" opacity="0.7" />
      {/* Camera flash sparkle */}
      <StarFourPoint cx={224} cy={30} r={11} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'computer': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-comp-scr`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#eff6ff" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />
      {/* Monitor neck and base */}
      <path d="M 140 118 L 164 118 L 170 136 L 134 136 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="116" y="135" width="72" height="7" rx="3.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      {/* All-in-one computer monitor */}
      <rect x="68" y="20" width="168" height="100" rx="11" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="75" y="27" width="154" height="78" rx="6" fill={`url(#${uid}-comp-scr)`} />
      {/* Bottom chin with power indicator */}
      <circle cx="152" cy="112" r="2.6" fill="#60a5fa" />
      {/* OS window inside screen */}
      <rect x="84" y="35" width="92" height="60" rx="5" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.6" />
      <rect x="84" y="35" width="92" height="12" rx="5" fill="#285bcc" />
      <circle cx="91" cy="41" r="2" fill="#fca5a5" />
      <circle cx="97" cy="41" r="2" fill="#fde047" />
      <circle cx="103" cy="41" r="2" fill="#86efac" />
      {/* Mini bar chart and lines inside OS window */}
      <rect x="92" y="74" width="10" height="14" rx="2" fill="#60a5fa" />
      <rect x="106" y="64" width="10" height="24" rx="2" fill="#3b82f6" />
      <rect x="120" y="56" width="10" height="32" rx="2" fill="#285bcc" />
      <rect x="138" y="56" width="28" height="5" rx="2.5" fill="#cbd5e1" />
      <rect x="138" y="66" width="22" height="5" rx="2.5" fill="#cbd5e1" />
      <rect x="138" y="76" width="26" height="5" rx="2.5" fill="#93c5fd" />
      {/* Side widget card */}
      <rect x="184" y="35" width="36" height="28" rx="5" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" />
      <circle cx="202" cy="49" r="8" fill="#dcfce7" stroke="#22c55e" strokeWidth="2" />
      <rect x="184" y="69" width="36" height="26" rx="5" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" />
      {/* Front keyboard and mouse */}
      <polygon points="82,148 194,148 202,165 74,165" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="88" y1="154" x2="188" y2="154" stroke="#64748b" strokeWidth="2.2" strokeDasharray="7 4" strokeLinecap="round" />
      <line x1="84" y1="160" x2="192" y2="160" stroke="#64748b" strokeWidth="2.2" strokeDasharray="10 4" strokeLinecap="round" />
      <rect x="214" y="147" width="22" height="18" rx="9" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="225" y1="148" x2="225" y2="154" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'desktop computer': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-dt-case`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      {/* Desk surface line */}
      <line x1="22" y1="158" x2="282" y2="158" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <GroundShadow cx={154} cy={164} rx={116} ry={7} />
      {/* Connecting display cable between monitor and desktop tower */}
      <path d="M 164 118 C 182 118 182 138 196 138" stroke="#475569" strokeWidth="3" fill="none" />
      {/* Desktop Monitor on left */}
      <path d="M 98 122 L 118 122 L 122 142 L 94 142 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="78" y="141" width="60" height="6" rx="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      <rect x="38" y="38" width="140" height="86" rx="8" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="44" y="44" width="128" height="72" rx="4" fill="#dbeafe" />
      <rect x="52" y="52" width="68" height="44" rx="4" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.5" />
      <rect x="52" y="52" width="68" height="10" rx="4" fill="#285bcc" />
      <rect x="126" y="52" width="38" height="54" rx="4" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
      {/* Compact desk keyboard + mouse */}
      <rect x="44" y="150" width="96" height="8" rx="3" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
      <rect x="150" y="149" width="18" height="9" rx="4.5" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
      {/* Prominent Upright ATX Desktop Tower PC on right */}
      <rect x="194" y="26" width="72" height="132" rx="9" fill={`url(#${uid}-dt-case)`} stroke="#1e2f47" strokeWidth="2.6" />
      {/* Front drive bays & glowing power button */}
      <rect x="202" y="36" width="56" height="10" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1.4" />
      <circle cx="214" cy="58" r="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
      <rect x="228" y="55" width="10" height="5" rx="1.5" fill="#38bdf8" />
      <rect x="242" y="55" width="10" height="5" rx="1.5" fill="#64748b" />
      {/* Side/front tempered window showing spinning cooling fan */}
      <rect x="204" y="72" width="52" height="52" rx="8" fill="#09111f" stroke="#3b82f6" strokeWidth="1.8" />
      <circle cx="230" cy="98" r="20" fill="none" stroke="#1d4ed8" strokeWidth="1.8" />
      <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '230px 98px' }}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={deg}
            d="M 230 98 Q 238 84 228 80 Q 223 86 230 98 Z"
            fill="#38bdf8"
            opacity="0.85"
            transform={`rotate(${deg} 230 98)`}
          />
        ))}
        <circle cx="230" cy="98" r="5" fill="#e2e8f0" />
      </g>
      {/* Lower air vent slots */}
      {[134, 140, 146].map((vy) => (
        <line key={vy} x1="206" y1={vy} x2="254" y2={vy} stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      ))}
    </VocabSvgCanvas>
  ),

  'e-reader': () => (
    <VocabSvgCanvas bg="#f5f3ef">
      <GroundShadow cx={152} cy={176} rx={58} ry={7} />
      {/* Matte charcoal e-reader frame */}
      <rect x="92" y="16" width="120" height="156" rx="14" fill="#334155" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Physical page-turn side buttons */}
      <line x1="206" y1="76" x2="206" y2="96" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="206" y1="104" x2="206" y2="116" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      {/* Warm glare-free matte e-ink paper screen */}
      <rect x="103" y="27" width="96" height="126" rx="5" fill="#f7f2e4" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Red bookmark ribbon at top right */}
      <path d="M 180 27 L 191 27 L 191 49 L 185.5 43 L 180 49 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="1.4" strokeLinejoin="round" />
      {/* Illuminated drop-cap box and chapter ornament */}
      <rect x="112" y="40" width="18" height="18" rx="3" fill="#e7dec8" stroke="#64748b" strokeWidth="1.5" />
      <path d="M 117 53 L 121 44 L 125 53 M 118.5 50.5 L 123.5 50.5" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="136" y1="44" x2="174" y2="44" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="136" y1="53" x2="186" y2="53" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      {/* Crisp book text lines */}
      {[66, 75, 84, 93, 106, 115, 124, 133].map((ly, idx) => (
        <line
          key={ly}
          x1="112"
          y1={ly}
          x2={idx === 3 || idx === 7 ? '164' : '189'}
          y2={ly}
          stroke="#475569"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
      {/* Subtle page-turn curl at bottom-right of e-ink screen */}
      <path d="M 183 153 L 199 137 L 183 137 Z" fill="#dfd6be" stroke="#64748b" strokeWidth="1.4" strokeLinejoin="round" />
      {/* Matte chin home emblem (tiny open book icon) */}
      <path d="M 145 161 Q 152 164 152 164 Q 152 164 159 161" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'earphones': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={68} ry={7} />
      {/* Sound waves radiating from left and right earbuds */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 68px' }}>
        <path d="M 62 56 A 18 18 0 0 0 62 80" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M 52 48 A 28 28 0 0 0 52 88" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M 242 56 A 18 18 0 0 1 242 80" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M 252 48 A 28 28 0 0 1 252 88" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>
      {/* Floating musical notes */}
      <g className="vv-box vv-anim-float">
        <circle cx="144" cy="48" r="4.5" fill="#285bcc" />
        <path d="M 148 48 L 148 30 L 160 27 L 160 44" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="156" cy="44" r="4.5" fill="#285bcc" />
      </g>
      {/* Flowing Y-cable and audio jack */}
      <path
        d="M 108 94 C 108 128 148 120 152 140 M 196 94 C 196 128 156 120 152 140 L 152 162 C 152 172 178 172 192 164"
        stroke="#334155"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Inline remote microphone pill */}
      <rect x="184" y="106" width="10" height="24" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="189" y1="112" x2="189" y2="124" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
      {/* Gold 3.5mm audio plug */}
      <rect x="190" y="158" width="16" height="10" rx="3" transform="rotate(-22 190 158)" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <line x1="205" y1="157" x2="220" y2="151" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
      {/* Left ergonomic in-ear bud */}
      <ellipse cx="78" cy="68" rx="11" ry="14" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 86 58 L 112 54 A 14 14 0 0 1 116 80 L 112 94 L 103 94 L 103 78 L 86 78 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Right ergonomic in-ear bud */}
      <ellipse cx="226" cy="68" rx="11" ry="14" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 218 58 L 192 54 A 14 14 0 0 0 188 80 L 192 94 L 201 94 L 201 78 L 218 78 Z" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'gadgets': () => (
    <VocabSvgCanvas bg="#eef5ff">
      {/* Circular flat-lay mat uniting multiple gadgets */}
      <circle cx="152" cy="96" r="82" fill="#dbeafe" opacity="0.55" />
      <circle cx="152" cy="96" r="64" fill="none" stroke="#93c5fd" strokeWidth="1.8" strokeDasharray="5 5" />
      {/* 1. Tablet top-left */}
      <rect x="44" y="28" width="76" height="54" rx="8" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="50" y="34" width="64" height="42" rx="4" fill="#60a5fa" />
      <rect x="56" y="40" width="26" height="16" rx="3" fill="#ffffff" opacity="0.85" />
      <rect x="86" y="40" width="22" height="30" rx="3" fill="#dbeafe" />
      {/* 2. Smartphone top-center */}
      <rect x="134" y="18" width="40" height="72" rx="8" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="138" y="24" width="32" height="58" rx="4" fill="#eff6ff" />
      <rect x="142" y="30" width="10" height="10" rx="2.5" fill="#ef4444" />
      <rect x="156" y="30" width="10" height="10" rx="2.5" fill="#22c55e" />
      <rect x="142" y="44" width="10" height="10" rx="2.5" fill="#f59e0b" />
      <rect x="156" y="44" width="10" height="10" rx="2.5" fill="#7c3aed" />
      {/* 3. Compact camera top-right */}
      <rect x="190" y="36" width="66" height="46" rx="9" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="198" y="31" width="14" height="5" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      <circle cx="226" cy="59" r="15" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="226" cy="59" r="8" fill="#38bdf8" />
      {/* 4. Smartwatch bottom-left */}
      <rect x="78" y="96" width="20" height="72" rx="6" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" />
      <rect x="68" y="112" width="40" height="40" rx="10" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="88" cy="132" r="11" fill="none" stroke="#4ade80" strokeWidth="3" />
      {/* 5. Handheld game controller / wireless gadget bottom-right */}
      <rect x="134" y="110" width="114" height="50" rx="24" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="164" y="118" width="54" height="34" rx="5" fill="#1e293b" />
      <line x1="149" y1="129" x2="149" y2="141" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="143" y1="135" x2="155" y2="135" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="231" cy="129" r="4" fill="#ef4444" />
      <circle cx="237" cy="136" r="4" fill="#fbbf24" />
      <StarFourPoint cx={126} cy={98} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={96} r={8} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'GPS': (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      <defs>
        <clipPath id={`${uid}-gps-map`}>
          <path d="M 20 112 Q 152 82 284 112 L 284 178 L 20 178 Z" />
        </clipPath>
      </defs>
      {/* Curved global coordinate map surface at bottom */}
      <g clipPath={`url(#${uid}-gps-map)`}>
        <rect x="20" y="82" width="264" height="98" fill="#dcfce7" />
        <path d="M 18 136 L 286 118 M 96 86 L 138 180 M 204 86 L 182 180" stroke="#ffffff" strokeWidth="8" />
        <path d="M 18 136 L 286 118" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="7 5" />
        <path d="M 40 158 Q 152 134 270 158" stroke="#86efac" strokeWidth="1.6" fill="none" />
      </g>
      <path d="M 20 112 Q 152 82 284 112" stroke="#38bdf8" strokeWidth="2.8" fill="none" />
      {/* Orbiting GPS satellite in upper-left sky */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(-24 82 46)">
          <rect x="34" y="38" width="32" height="16" rx="2" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.8" />
          <line x1="50" y1="38" x2="50" y2="54" stroke="#93c5fd" strokeWidth="1.2" />
          <rect x="98" y="38" width="32" height="16" rx="2" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.8" />
          <line x1="114" y1="38" x2="114" y2="54" stroke="#93c5fd" strokeWidth="1.2" />
          <rect x="70" y="34" width="24" height="24" rx="4" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.8" />
          <path d="M 74 58 A 10 10 0 0 0 90 58" fill="#cbd5e1" stroke="#ffffff" strokeWidth="1.6" />
        </g>
      </g>
      {/* Radio positioning signal arcs from satellite to pin */}
      <path d="M 100 66 A 26 26 0 0 1 118 48" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M 110 78 A 42 42 0 0 1 136 52" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
      <line x1="96" y1="60" x2="184" y2="128" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.65" />
      {/* Pulsing GPS target ring on map */}
      <g className="vv-pivot vv-anim-pulse-ring" style={{ transformOrigin: '188px 132px' }}>
        <ellipse cx="188" cy="132" rx="24" ry="10" fill="none" stroke="#ef4444" strokeWidth="2.5" />
      </g>
      <ellipse cx="188" cy="132" rx="11" ry="5" fill="#ef4444" opacity="0.35" />
      {/* Bouncing red GPS location pin */}
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 188 130 C 188 130 166 104 166 88 A 22 22 0 1 1 210 88 C 210 104 188 130 188 130 Z"
          fill="#ef4444"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="188" cy="88" r="8" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'laptop': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-lap-scr`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      {/* Open laptop lid & screen */}
      <rect x="68" y="22" width="168" height="104" rx="9" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="152" cy="27" r="2" fill="#64748b" />
      <rect x="75" y="31" width="154" height="88" rx="4" fill={`url(#${uid}-lap-scr)`} />
      {/* App windows on laptop screen */}
      <rect x="85" y="40" width="84" height="58" rx="5" fill="#ffffff" opacity="0.96" />
      <rect x="85" y="40" width="84" height="11" rx="5" fill="#dbeafe" />
      <rect x="93" y="59" width="46" height="5" rx="2.5" fill="#3b82f6" />
      <rect x="93" y="69" width="64" height="5" rx="2.5" fill="#cbd5e1" />
      <rect x="93" y="79" width="52" height="5" rx="2.5" fill="#cbd5e1" />
      <rect x="177" y="40" width="42" height="42" rx="5" fill="#fef3c7" />
      <circle cx="198" cy="61" r="11" fill="#f59e0b" />
      {/* Diagonal screen gloss */}
      <polygon points="186,31 214,31 174,119 146,119" fill="#ffffff" opacity="0.1" />
      {/* Perspective aluminum keyboard deck */}
      <polygon points="68,126 236,126 268,158 36,158" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Chiclet keyboard trapezoid & keys */}
      <polygon points="74,131 230,131 246,147 58,147" fill="#334155" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="68" y1="136" x2="236" y2="136" stroke="#e2e8f0" strokeWidth="1.4" />
      <line x1="63" y1="141.5" x2="241" y2="141.5" stroke="#e2e8f0" strokeWidth="1.4" />
      {/* Centered trackpad */}
      <polygon points="130,149 174,149 179,156 125,156" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.4" />
      {/* Front base lip with thumb notch */}
      <path d="M 36 158 L 268 158 L 264 165 L 40 165 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 136 158 L 168 158 L 165 162 L 139 162 Z" fill="#64748b" />
    </VocabSvgCanvas>
  ),

  'satnav': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <clipPath id={`${uid}-cab`}>
          <rect x="0" y="0" width="304" height="192" />
        </clipPath>
      </defs>
      {/* Windshield highway view ahead */}
      <polygon points="118,54 186,54 256,126 48,126" fill="#94a3b8" />
      <line x1="152" y1="54" x2="152" y2="126" stroke="#ffffff" strokeWidth="3" strokeDasharray="10 8" />
      <path d="M 0 54 L 304 54" stroke="#93c5fd" strokeWidth="1.5" />
      {/* Car dashboard and clipped steering wheel rim */}
      <path d="M 0 124 Q 152 108 304 124 L 304 192 L 0 192 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
      <g clipPath={`url(#${uid}-cab)`}>
        <line x1="24" y1="176" x2="120" y2="176" stroke="#0f172a" strokeWidth="12" strokeLinecap="round" />
        <line x1="24" y1="176" x2="120" y2="176" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="72" cy="182" r="52" fill="none" stroke="#0f172a" strokeWidth="16.4" />
        <circle cx="72" cy="182" r="52" fill="none" stroke="#334155" strokeWidth="11.6" />
        <circle cx="72" cy="182" r="15" fill="#475569" stroke="#0f172a" strokeWidth="2.4" />
      </g>
      {/* Suction mount arm on dashboard */}
      <rect x="158" y="126" width="20" height="22" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      <ellipse cx="168" cy="150" rx="22" ry="6" fill="#0f172a" stroke="#475569" strokeWidth="1.8" />
      {/* Widescreen in-car Satnav device */}
      <rect x="98" y="42" width="140" height="88" rx="11" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.8" />
      <rect x="106" y="50" width="124" height="72" rx="5" fill="#dcfce7" />
      {/* 3D map roads inside satnav */}
      <path d="M 106 96 L 230 96 M 156 50 L 142 122" stroke="#ffffff" strokeWidth="14" />
      {/* Highlighted blue turn-by-turn route */}
      <path d="M 145 122 L 151 96 L 222 96" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <DirectionArrow x1={188} y1={96} x2={220} y2={96} color="#2563eb" width={4} head={9} />
      {/* Top green turn-instruction banner */}
      <rect x="110" y="54" width="46" height="22" rx="4" fill="#15803d" />
      <path d="M 122 70 L 122 62 L 138 62 M 133 57 L 139 62 L 133 67" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Moving vehicle position chevron */}
      <g className="vv-box vv-anim-float">
        <circle cx="147" cy="111" r="10" fill="#3b82f6" opacity="0.25" />
        <polygon points="147,102 154,117 147,113 140,117" fill="#ef4444" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'screen': (uid) => (
    <VocabSvgCanvas bg="#eef4fc">
      <defs>
        <linearGradient id={`${uid}-scr-art`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      {/* Focal corner brackets emphasizing the display screen panel */}
      <path d="M 38 42 L 38 24 L 56 24" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 248 24 L 266 24 L 266 42" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 38 148 L 38 166 L 56 166" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 248 166 L 266 166 L 266 148" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Ultra-thin bezel display panel */}
      <rect x="48" y="34" width="208" height="122" rx="9" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Vivid high-resolution display surface */}
      <rect x="54" y="40" width="196" height="110" rx="5" fill={`url(#${uid}-scr-art)`} />
      {/* Crisp vector landscape on display */}
      <circle cx="196" cy="70" r="16" fill="#fde047" opacity="0.92" />
      <polygon points="54,150 116,92 174,150" fill="#1e1b4b" opacity="0.55" />
      <polygon points="124,150 182,102 250,150" fill="#312e81" opacity="0.72" />
      {/* Diagonal glass reflection streaks */}
      <polygon points="78,40 108,40 68,150 54,150 54,106" fill="#ffffff" opacity="0.22" />
      <polygon points="118,40 130,40 90,150 78,150" fill="#ffffff" opacity="0.14" />
      {/* RGB pixel swatch badge at top-left of screen */}
      <rect x="64" y="50" width="32" height="12" rx="3" fill="#0f172a" opacity="0.65" />
      <circle cx="72" cy="56" r="3" fill="#ef4444" />
      <circle cx="80" cy="56" r="3" fill="#22c55e" />
      <circle cx="88" cy="56" r="3" fill="#3b82f6" />
      <StarFourPoint cx={234} cy={54} r={7} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'smartphone': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-ph-wall`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="50%" stopColor="#e0e7ff" />
          <stop offset="100%" stopColor="#fae8ff" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={178} rx={48} ry={7} />
      {/* Side buttons */}
      <rect x="195" y="60" width="4" height="18" rx="2" fill="#475569" />
      <rect x="105" y="54" width="4" height="12" rx="2" fill="#475569" />
      <rect x="105" y="72" width="4" height="16" rx="2" fill="#475569" />
      {/* Upright modern smartphone chassis */}
      <rect x="108" y="16" width="88" height="158" rx="18" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="113" y="21" width="78" height="148" rx="14" fill={`url(#${uid}-ph-wall)`} />
      {/* Top dynamic island cutout */}
      <rect x="139" y="26" width="26" height="6" rx="3" fill="#0f172a" />
      {/* App icon grid */}
      {[
        [122, 42, '#ef4444'],
        [144, 42, '#3b82f6'],
        [166, 42, '#22c55e'],
        [122, 66, '#f59e0b'],
        [144, 66, '#8b5cf6'],
        [166, 66, '#06b6d4'],
        [122, 90, '#ec4899'],
        [144, 90, '#14b8a6'],
      ].map(([ax, ay, col], i) => (
        <rect key={i} x={ax} y={ay} width="16" height="16" rx="4.5" fill={col} />
      ))}
      {/* Weather/clock widget card */}
      <rect x="122" y="114" width="60" height="22" rx="6" fill="#ffffff" opacity="0.85" />
      <circle cx="133" cy="125" r="5" fill="#fbbf24" />
      <line x1="144" y1="122" x2="174" y2="122" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="144" y1="129" x2="164" y2="129" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      {/* Bottom frosted dock */}
      <rect x="119" y="144" width="66" height="16" rx="8" fill="#ffffff" opacity="0.78" />
      {[128, 144, 160, 176].map((dx, i) => (
        <circle key={i} cx={dx} cy="152" r="4.5" fill={['#22c55e', '#3b82f6', '#f97316', '#6366f1'][i]} />
      ))}
      {/* Glass sheen */}
      <polygon points="164,21 182,21 142,169 124,169" fill="#ffffff" opacity="0.18" />
    </VocabSvgCanvas>
  ),

  'smartwatch': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={180} rx={38} ry={6} />
      {/* Top and bottom silicone sport straps */}
      <path d="M 128 50 L 133 14 L 171 14 L 176 50 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="129" y="30" width="46" height="7" rx="3" fill="#115e59" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 128 142 L 133 178 L 171 178 L 176 142 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {[152, 161, 170].map((hy) => (
        <circle key={hy} cx="152" cy={hy} r="2.2" fill="#134e4a" />
      ))}
      {/* Digital crown and side button */}
      <rect x="195" y="68" width="7" height="18" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="195" y="96" width="5" height="14" rx="2.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
      {/* Rounded-square metallic smartwatch case */}
      <rect x="108" y="48" width="88" height="96" rx="22" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="115" y="55" width="74" height="82" rx="16" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
      {/* Fitness activity arcs on OLED watch face */}
      <circle cx="152" cy="86" r="21" fill="none" stroke="#334155" strokeWidth="4" />
      <path d="M 152 65 A 21 21 0 1 1 133 95" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
      <path d="M 152 71 A 15 15 0 1 1 139 93" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
      {/* Beating heart icon in center */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 152 93 C 143 86 143 78 148 78 C 150.5 78 152 80.5 152 81.5 C 152 80.5 153.5 78 156 78 C 161 78 161 86 152 93 Z"
          fill="#fb7185"
        />
      </g>
      {/* Pulse ECG line at bottom of watch face */}
      <polyline
        points="126,122 140,122 145,114 150,129 155,118 160,122 178,122"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'tablet (gadget)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-tab-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eff6ff" />
          <stop offset="100%" stopColor="#e0e7ff" />
        </linearGradient>
      </defs>
      <GroundShadow cx={148} cy={170} rx={98} ry={8} />
      {/* Large sleek touchscreen tablet */}
      <rect x="46" y="30" width="196" height="132" rx="14" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="55" y="39" width="178" height="114" rx="7" fill={`url(#${uid}-tab-bg)`} />
      <circle cx="50.5" cy="96" r="2" fill="#64748b" />
      {/* Creative tool palette on left of tablet screen */}
      <rect x="62" y="46" width="22" height="100" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
      {[56, 72, 88, 104, 120].map((cy, idx) => (
        <circle key={cy} cx="73" cy={cy} r="5" fill={['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#8b5cf6'][idx]} />
      ))}
      {/* Drawing canvas area */}
      <rect x="90" y="46" width="134" height="100" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
      {/* Smooth creative curve being drawn */}
      <path
        d="M 104 126 C 122 68 156 138 184 98"
        fill="none"
        stroke="#285bcc"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="104" cy="126" r="4" fill="#ef4444" />
      {/* Touch ripple where stylus meets screen */}
      <g className="vv-pivot vv-anim-pulse-ring" style={{ transformOrigin: '184px 98px' }}>
        <circle cx="184" cy="98" r="12" fill="none" stroke="#3b82f6" strokeWidth="2" />
      </g>
      {/* Digital stylus pen */}
      <g transform="rotate(-42 184 98)">
        <polygon points="184,98 193,94 193,102" fill="#334155" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="193" y="93" width="84" height="10" rx="3" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="265" y="93" width="12" height="10" rx="3" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'technology': () => (
    <VocabSvgCanvas bg="#0f1d3a">
      {/* Orbital network ellipse */}
      <ellipse
        cx="152"
        cy="96"
        rx="114"
        ry="42"
        transform="rotate(-18 152 96)"
        fill="none"
        stroke="#1d4ed8"
        strokeWidth="1.8"
        strokeDasharray="6 5"
      />
      {/* Symmetric PCB circuit traces and glowing terminal nodes */}
      {[
        ['M 120 76 L 78 76 L 58 56', 58, 56, '#38bdf8'],
        ['M 120 96 L 46 96', 46, 96, '#fbbf24'],
        ['M 120 116 L 82 116 L 62 138', 62, 138, '#38bdf8'],
        ['M 184 76 L 226 76 L 246 56', 246, 56, '#fbbf24'],
        ['M 184 96 L 258 96', 258, 96, '#38bdf8'],
        ['M 184 116 L 222 116 L 242 138', 242, 138, '#fbbf24'],
        ['M 140 64 L 140 30', 140, 30, '#38bdf8'],
        ['M 164 64 L 164 30', 164, 30, '#fbbf24'],
        ['M 140 128 L 140 162', 140, 162, '#fbbf24'],
        ['M 164 128 L 164 162', 164, 162, '#38bdf8'],
      ].map(([d, nx, ny, col], i) => (
        <g key={i}>
          <path d={d} stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.78" />
          <circle cx={nx} cy={ny} r="5.5" fill="#0f1d3a" stroke={col} strokeWidth="2.4" />
        </g>
      ))}
      {/* Gold microchip pins on all 4 sides */}
      {[74, 88, 104, 118].map((py) => (
        <g key={py}>
          <rect x="111" y={py - 3} width="10" height="6" rx="1.5" fill="#fbbf24" />
          <rect x="183" y={py - 3} width="10" height="6" rx="1.5" fill="#fbbf24" />
        </g>
      ))}
      {[132, 146, 158, 172].map((px) => (
        <g key={px}>
          <rect x={px - 3} y="55" width="6" height="10" rx="1.5" fill="#fbbf24" />
          <rect x={px - 3} y="127" width="6" height="10" rx="1.5" fill="#fbbf24" />
        </g>
      ))}
      {/* Central processor microchip */}
      <rect x="120" y="64" width="64" height="64" rx="11" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.6" />
      <rect x="130" y="74" width="44" height="44" rx="6" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.6" />
      {/* Pulsing quantum/AI core */}
      <g className="vv-pivot vv-anim-pulse-ring" style={{ transformOrigin: '152px 96px' }}>
        <circle cx="152" cy="96" r="15" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
      </g>
      <polygon points="152,82 166,96 152,110 138,96" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.6" />
      <circle cx="152" cy="96" r="4.5" fill="#ffffff" />
      <StarFourPoint cx={96} cy={42} r={6} fill="#38bdf8" className="vv-anim-twinkle" />
      <StarFourPoint cx={212} cy={148} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 1: Computer equipment and storage (10 terms)
     ------------------------------------------------------------------------ */

  'computer desk': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* Subtle ghosted monitor above so context is immediate while desk stays focal */}
      <rect x="82" y="28" width="84" height="44" rx="5" fill="#e2ecf9" stroke="#94a3b8" strokeWidth="1.8" />
      <rect x="118" y="72" width="12" height="8" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.6" />
      {/* Left steel leg and rear modesty panel */}
      <rect x="54" y="88" width="144" height="36" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" />
      <rect x="48" y="88" width="11" height="78" rx="2" fill="#475569" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Right storage pedestal (top drawer + lower tower cubby) */}
      <rect x="190" y="88" width="66" height="78" rx="3" fill="#c88d5d" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="196" y="94" width="54" height="20" rx="2" fill="#d9a273" stroke="#1e2f47" strokeWidth="2" />
      <line x1="216" y1="104" x2="230" y2="104" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="196" y="120" width="54" height="40" rx="2" fill="#7c4d28" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="206" y="126" width="26" height="34" rx="3" fill="#334155" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Sliding pull-out keyboard tray */}
      <line x1="76" y1="96" x2="76" y2="106" stroke="#334155" strokeWidth="2.4" />
      <line x1="172" y1="96" x2="172" y2="106" stroke="#334155" strokeWidth="2.4" />
      <rect x="70" y="104" width="108" height="8" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="86" y="99" width="62" height="5" rx="2" fill="#475569" />
      {/* Spacious warm-oak computer desk top slab */}
      <rect x="36" y="78" width="232" height="11" rx="4" fill="#d99b66" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Cable management grommet hole on desktop */}
      <ellipse cx="234" cy="83.5" rx="7" ry="2.5" fill="#1e2f47" />
      {/* Focal highlight arrow pointing to the desk */}
      <DirectionArrow x1={26} y1={56} x2={44} y2={74} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'hard drive': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-hdd-platter`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="45%" stopColor="#cbd5e1" />
          <stop offset="55%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={176} rx={64} ry={7} />
      {/* Metallic 3.5-inch HDD enclosure */}
      <rect x="88" y="18" width="128" height="154" rx="12" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="95" y="25" width="114" height="136" rx="8" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
      {/* Corner torx screws */}
      {[
        [102, 32],
        [202, 32],
        [102, 154],
        [202, 154],
      ].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r="3" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.2" />
      ))}
      {/* Spinning magnetic disk platter */}
      <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '152px 84px' }}>
        <circle cx="152" cy="84" r="46" fill={`url(#${uid}-hdd-platter)`} stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 152 84 L 122 49 A 46 46 0 0 1 182 49 Z" fill="#ffffff" opacity="0.55" />
        <path d="M 152 84 L 182 119 A 46 46 0 0 1 122 119 Z" fill="#38bdf8" opacity="0.22" />
        <circle cx="152" cy="84" r="30" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="8 6" />
        <circle cx="152" cy="84" r="12" fill="#475569" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="152" cy="84" r="4.5" fill="#e2e8f0" />
      </g>
      {/* Pivoting metallic read/write actuator arm */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '184px 140px' }}>
        <polygon points="180,140 190,136 160,88 156,90" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="158" cy="89" r="3" fill="#f59e0b" />
      </g>
      <circle cx="184" cy="140" r="11" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="184" cy="140" r="4" fill="#475569" />
      {/* Green activity LED & bottom SATA gold pins */}
      <circle cx="114" cy="142" r="4" fill="#22c55e" />
      <rect x="126" y="164" width="44" height="8" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'keyboard': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={124} ry={9} />
      {/* Keyboard wireless/braided cord stub */}
      <path d="M 152 48 C 152 30 176 26 196 30" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      {/* 3D bottom bezel shadow */}
      <rect x="28" y="54" width="248" height="96" rx="12" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Aluminum top keyboard plate */}
      <rect x="28" y="48" width="248" height="94" rx="12" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Row 1: Esc + Function keys */}
      <rect x="38" y="57" width="18" height="13" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={62 + i * 20.5} y="57" width="16" height="13" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
      {/* Row 2: Number row */}
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={38 + i * 19} y="75" width="15.5" height="14" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
      <rect x="247" y="75" width="19" height="14" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.5" />
      {/* Row 3: QWERTY + Blue Enter key */}
      <rect x="38" y="93" width="22" height="14" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.5" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={64 + i * 19} y="93" width="15.5" height="14" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
      <rect x="236" y="93" width="30" height="14" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Row 4: Shift + ZXCV row */}
      <rect x="38" y="111" width="28" height="14" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.5" />
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={70 + i * 19} y="111" width="15.5" height="14" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
      <rect x="224" y="111" width="42" height="14" rx="3" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.5" />
      {/* Row 5: Modifiers + Wide Spacebar + Arrow keys */}
      <rect x="38" y="128" width="20" height="10" rx="2.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.5" />
      <rect x="62" y="128" width="20" height="10" rx="2.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.5" />
      <rect x="86" y="128" width="106" height="10" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="196" y="128" width="20" height="10" rx="2.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.5" />
      <rect x="220" y="128" width="14" height="10" rx="2.5" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.5" />
      <rect x="236" y="128" width="14" height="10" rx="2.5" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.5" />
      <rect x="252" y="128" width="14" height="10" rx="2.5" fill="#93c5fd" stroke="#1e2f47" strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'power cord': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} />
      {/* Coiled heavy-duty AC computer power cord */}
      <ellipse cx="152" cy="96" rx="54" ry="38" fill="none" stroke="#1e293b" strokeWidth="11" />
      <ellipse cx="152" cy="96" rx="54" ry="38" fill="none" stroke="#475569" strokeWidth="3" opacity="0.45" />
      <ellipse cx="152" cy="102" rx="44" ry="30" fill="none" stroke="#0f172a" strokeWidth="9" />
      {/* Left lead to 3-prong AC wall plug */}
      <path d="M 98 96 C 84 96 86 72 68 72" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
      {/* Right lead to IEC C13 computer coupler */}
      <path d="M 206 96 C 220 96 216 122 234 122" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
      {/* Cable tie wrap in middle */}
      <rect x="145" y="52" width="14" height="22" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      {/* Molded AC Wall Plug on left */}
      <rect x="44" y="54" width="28" height="36" rx="6" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="28" y1="64" x2="44" y2="64" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      <line x1="28" y1="80" x2="44" y2="80" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      <line x1="32" y1="72" x2="44" y2="72" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
      {/* Molded IEC C13 Computer Power Connector on right */}
      <polygon points="232,104 268,100 268,144 232,140" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* 3 recessed C13 slot apertures */}
      <rect x="256" y="108" width="6" height="7" rx="1" fill="#0f172a" />
      <rect x="247" y="118.5" width="6" height="7" rx="1" fill="#0f172a" />
      <rect x="256" y="129" width="6" height="7" rx="1" fill="#0f172a" />
      {/* High-voltage lightning tag */}
      <circle cx="152" cy="100" r="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
      <path d="M 154 90 L 147 101 L 153 101 L 150 110 L 158 99 L 152 99 Z" fill="#f59e0b" />
    </VocabSvgCanvas>
  ),

  'lead (electrical)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={230} cy={166} rx={42} ry={7} />
      <GroundShadow cx={58} cy={156} rx={30} ry={6} />
      {/* Sweeping flexible insulated electrical lead (highlighted in bright blue) */}
      <path
        d="M 78 134 C 134 170 124 34 198 66"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 78 134 C 134 170 124 34 198 66"
        fill="none"
        stroke="#3b82f6"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* UK-style 3-pin plug on bottom-left */}
      <rect x="36" y="112" width="44" height="38" rx="7" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="22" y="118" width="14" height="5" rx="1.5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="24" y="130" width="12" height="4.5" rx="1.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="24" y="139" width="12" height="4.5" rx="1.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="50" y="124" width="18" height="8" rx="2" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.4" />
      {/* Multi-socket UK extension bar on right */}
      <rect x="198" y="32" width="66" height="128" rx="11" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Glowing neon power switch */}
      <rect x="218" y="42" width="26" height="12" rx="3" fill="#ef4444" stroke="#991b1b" strokeWidth="1.8" />
      {/* Three 3-slot UK sockets */}
      {[72, 104, 136].map((sy) => (
        <g key={sy}>
          <rect x="210" y={sy - 11} width="42" height="24" rx="5" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="229" y={sy - 7} width="4" height="6" rx="1" fill="#1e2f47" />
          <rect x="219" y={sy + 3} width="6" height="3.5" rx="1" fill="#1e2f47" />
          <rect x="237" y={sy + 3} width="6" height="3.5" rx="1" fill="#1e2f47" />
        </g>
      ))}
      {/* Focal highlight arrow pointing directly at the flexible electrical lead */}
      <DirectionArrow x1={104} y1={56} x2={132} y2={92} color="#f59e0b" width={3.2} head={8} />
      <StarFourPoint cx={142} cy={88} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'memory card': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={176} rx={56} ry={7} />
      {/* Classic SD card polygon with notched top-right corner & left lock cutout */}
      <path
        d="M 96 26 A 6 6 0 0 1 102 20 L 180 20 L 208 48 L 208 162 A 6 6 0 0 1 202 168 L 102 168 A 6 6 0 0 1 96 162 L 96 98 L 101 98 L 101 76 L 96 76 Z"
        fill="#1e3a8a"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Yellow write-protect lock slider on left notch */}
      <rect x="95" y="79" width="6" height="11" rx="1.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      {/* 8 metallic gold contact pins across top */}
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x={108 + i * 10.5}
          y={i === 7 ? 42 : 30}
          width="7.5"
          height={i === 7 ? 24 : 34}
          rx="2"
          fill="#fbbf24"
          stroke="#b45309"
          strokeWidth="1.3"
        />
      ))}
      {/* Label sticker with photo/storage emblem */}
      <rect x="108" y="78" width="88" height="76" rx="7" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.6" />
      <rect x="118" y="88" width="68" height="40" rx="5" fill="#dbeafe" />
      <circle cx="170" cy="100" r="6" fill="#fbbf24" />
      <polygon points="122,126 142,102 158,126" fill="#3b82f6" />
      <polygon points="144,126 162,108 182,126" fill="#2563eb" />
      {/* Capacity segmented bar */}
      <rect x="118" y="136" width="68" height="8" rx="4" fill="#cbd5e1" />
      <rect x="118" y="136" width="48" height="8" rx="4" fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'mouse (computer)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={48} ry={8} />
      {/* Braided cord curving gracefully out top */}
      <path d="M 152 44 C 152 22 184 16 208 26" fill="none" stroke="#475569" strokeWidth="3.4" strokeLinecap="round" />
      {/* Sculpted ergonomic computer mouse body */}
      <rect x="108" y="44" width="88" height="124" rx="44" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Side shading for 3D curvature */}
      <path d="M 184 62 A 40 56 0 0 1 164 162" fill="none" stroke="#dbeafe" strokeWidth="6" strokeLinecap="round" />
      {/* Left/Right click button seam */}
      <path d="M 109 98 Q 152 104 195 98" fill="none" stroke="#94a3b8" strokeWidth="2" />
      <line x1="152" y1="44" x2="152" y2="101" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Ridged scroll wheel */}
      <rect x="145" y="58" width="14" height="28" rx="7" fill="#1e293b" stroke="#1e2f47" strokeWidth="2" />
      <line x1="148" y1="66" x2="156" y2="66" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="148" y1="72" x2="156" y2="72" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="148" y1="78" x2="156" y2="78" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
      {/* DPI button & glowing cyan RGB palm strip */}
      <polygon points="152,90 156,94 152,98 148,94" fill="#3b82f6" />
      <path d="M 126 150 A 32 24 0 0 0 178 150" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'mouse pad / mouse mat (often UK)': () => (
    <VocabSvgCanvas bg="#f5ead6">
      {/* Cushioned rubber non-slip base thickness */}
      <polygon
        points="42,142 74,58 262,58 238,142"
        transform="translate(0 7)"
        fill="#0f172a"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Perspective cloth mouse mat surface */}
      <polygon
        points="42,142 74,58 262,58 238,142"
        fill="#1e3a8a"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Precision stitched border inset */}
      <polygon
        points="51,136 79,64 253,64 231,136"
        fill="none"
        stroke="#60a5fa"
        strokeWidth="1.6"
        strokeDasharray="5 4"
        strokeLinejoin="round"
      />
      {/* Smooth glide motion trail on the mat */}
      <path d="M 92 118 Q 142 86 196 102" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="6 5" strokeLinecap="round" />
      {/* Secondary compact mouse resting in upper-right for immediate context */}
      <ellipse cx="204" cy="96" rx="18" ry="25" transform="rotate(10 204 96)" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" opacity="0.92" />
      <line x1="206" y1="72" x2="204" y2="88" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="202" y="76" width="5" height="10" rx="2.5" fill="#334155" />
      {/* Focal highlight arrow pointing directly to the mat/pad */}
      <DirectionArrow x1={96} y1={28} x2={122} y2={76} color="#f59e0b" width={3.6} head={9} />
      <circle cx="122" cy="76" r="5" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'USB drive': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={142} rx={106} ry={8} />
      {/* Lanyard cord loop on left */}
      <path d="M 52 96 C 24 80 24 112 52 96" fill="none" stroke="#475569" strokeWidth="3" />
      <rect x="48" y="84" width="12" height="24" rx="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Sculpted royal-blue USB flash drive body */}
      <rect x="56" y="68" width="114" height="56" rx="12" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="66" y="75" width="92" height="10" rx="5" fill="#ffffff" opacity="0.2" />
      {/* USB trident symbol on body */}
      <line x1="88" y1="98" x2="132" y2="98" stroke="#dbeafe" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="136,98 129,94 129,102" fill="#dbeafe" />
      <path d="M 98 98 L 106 89 L 116 89" fill="none" stroke="#dbeafe" strokeWidth="2" strokeLinecap="round" />
      <circle cx="118" cy="89" r="2.5" fill="#dbeafe" />
      <path d="M 104 98 L 112 107 L 120 107" fill="none" stroke="#dbeafe" strokeWidth="2" strokeLinecap="round" />
      <rect x="120" y="104.5" width="5" height="5" fill="#dbeafe" />
      {/* Protruding metallic USB-A connector with twin square holes */}
      <rect x="170" y="78" width="46" height="36" rx="3" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="184" y="84" width="11" height="9" rx="1.5" fill="#1e293b" />
      <rect x="184" y="99" width="11" height="9" rx="1.5" fill="#1e293b" />
      {/* Detached protective cap resting on right */}
      <rect x="232" y="72" width="38" height="48" rx="9" fill="#bfdbfe" fillOpacity="0.65" stroke="#1e2f47" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'charger': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={216} cy={166} rx={46} ry={7} />
      {/* Subtle wall socket plate on left */}
      <rect x="28" y="48" width="22" height="68" rx="5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      {/* Prongs plugged into wall */}
      <line x1="46" y1="72" x2="58" y2="72" stroke="#64748b" strokeWidth="4" />
      <line x1="46" y1="92" x2="58" y2="92" stroke="#64748b" strokeWidth="4" />
      {/* White USB-C wall charger power brick */}
      <rect x="56" y="56" width="52" height="52" rx="11" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 83 72 L 77 83 L 83 83 L 80 92 L 88 80 L 82 80 Z" fill="#f59e0b" />
      {/* USB-C cable collar and charging cord */}
      <rect x="108" y="77" width="10" height="10" rx="2" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <path
        d="M 118 82 C 154 82 142 174 216 174 L 216 158"
        fill="none"
        stroke="#3b82f6"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <rect x="211" y="152" width="10" height="10" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      {/* Smartphone being charged on right */}
      <rect x="180" y="32" width="72" height="122" rx="14" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="186" y="39" width="60" height="108" rx="9" fill="#0f172a" />
      {/* Active green battery + pulsing charge glow */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '216px 93px' }}>
        <circle cx="216" cy="93" r="28" fill="#22c55e" opacity="0.2" />
      </g>
      <rect x="209" y="64" width="14" height="5" rx="2" fill="#4ade80" />
      <rect x="200" y="69" width="32" height="50" rx="6" fill="#14532d" stroke="#4ade80" strokeWidth="2.2" />
      <rect x="204" y="83" width="24" height="32" rx="3" fill="#22c55e" />
      <path d="M 218 77 L 210 93 L 217 93 L 213 108 L 223 91 L 216 91 Z" fill="#fef08a" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 2: Online services and connections (9 terms)
     ------------------------------------------------------------------------ */

  'app': (uid) => (
    <VocabSvgCanvas bg="#eef4fc">
      <defs>
        <linearGradient id={`${uid}-app-grad`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="55%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      {/* Muted phone backdrop framing the popped-out app icon */}
      <rect x="92" y="16" width="120" height="160" rx="20" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2.2" />
      <rect x="100" y="24" width="104" height="144" rx="14" fill="#f8fafc" />
      {/* Faint background home-screen icons */}
      {[
        [110, 36],
        [142, 36],
        [174, 36],
        [110, 134],
        [142, 134],
        [174, 134],
      ].map(([bx, by], i) => (
        <rect key={i} x={bx} y={by} width="20" height="20" rx="5" fill="#e2e8f0" />
      ))}
      {/* Drop shadow for floating hero App squircle */}
      <ellipse cx="152" cy="144" rx="38" ry="8" fill="#1e293b" opacity="0.18" />
      {/* Floating hero 3D App Icon */}
      <g className="vv-box vv-anim-float">
        <rect x="108" y="50" width="88" height="88" rx="22" fill={`url(#${uid}-app-grad)`} stroke="#1e2f47" strokeWidth="2.6" />
        {/* Top glossy bevel */}
        <path d="M 114 72 A 16 16 0 0 1 130 56 L 174 56 A 16 16 0 0 1 190 72" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        {/* Crisp white paper-plane / launch glyph inside app icon */}
        <polygon points="128,96 176,74 162,118 148,103" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="148" y1="103" x2="176" y2="74" stroke="#6366f1" strokeWidth="2" />
        {/* Red notification badge */}
        <circle cx="192" cy="54" r="12" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" />
        <text x="192" y="58.5" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">1</text>
      </g>
    </VocabSvgCanvas>
  ),

  'browser': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={114} ry={8} />
      {/* Browser application window */}
      <rect x="30" y="22" width="244" height="146" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Top tab strip */}
      <path d="M 30 50 L 30 34 A 12 12 0 0 1 42 22 L 262 22 A 12 12 0 0 1 274 34 L 274 50 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Window traffic lights */}
      <circle cx="45" cy="36" r="3.8" fill="#ef4444" />
      <circle cx="57" cy="36" r="3.8" fill="#fbbf24" />
      <circle cx="69" cy="36" r="3.8" fill="#22c55e" />
      {/* Active open browser tab + second background tab + '+' button */}
      <path d="M 84 50 L 90 29 L 156 29 L 162 50 Z" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 164 50 L 169 32 L 216 32 L 221 50 Z" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="232" y1="37" x2="232" y2="45" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="228" y1="41" x2="236" y2="41" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      {/* Browser navigation & URL address toolbar */}
      <rect x="31.5" y="50" width="241" height="28" fill="#f8fafc" />
      <line x1="30" y1="78" x2="274" y2="78" stroke="#cbd5e1" strokeWidth="2" />
      {/* Back, forward, reload icons */}
      <path d="M 48 64 L 41 64 M 44 60 L 40 64 L 44 68" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 58 64 L 65 64 M 62 60 L 66 64 L 62 68" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 81 59.5 A 5.5 5.5 0 1 0 83.5 66 M 78.5 59.5 L 81.5 59.5 L 81.5 62.5" stroke="#475569" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Highlighted URL address bar */}
      <rect x="94" y="55" width="152" height="18" rx="9" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
      <circle cx="106" cy="63.5" r="3.5" fill="none" stroke="#285bcc" strokeWidth="1.8" />
      <line x1="108.5" y1="66" x2="111.5" y2="69" stroke="#285bcc" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="118" y1="64" x2="196" y2="64" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
      <StarFourPoint cx={258} cy={64} r={5.5} fill="#fbbf24" />
      {/* Browser compass emblem + search box in new-tab viewport */}
      <circle cx="152" cy="113" r="20" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
      <g transform="rotate(38 152 113)">
        <polygon points="152,98 156.5,113 147.5,113" fill="#ef4444" />
        <polygon points="147.5,113 156.5,113 152,128" fill="#285bcc" />
        <circle cx="152" cy="113" r="2.2" fill="#ffffff" />
      </g>
      <rect x="102" y="141" width="100" height="14" rx="7" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'email': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={84} ry={8} />
      {/* Back of open envelope */}
      <polygon points="70,76 152,24 234,76 234,160 70,160" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Rising message sheet bearing crisp vector '@' emblem */}
      <g className="vv-box vv-anim-float">
        <rect x="92" y="42" width="120" height="94" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        {/* Crisp geometric '@' symbol centered at (152, 74) */}
        <circle cx="152" cy="74" r="8" fill="none" stroke="#285bcc" strokeWidth="3" />
        <path
          d="M 160 66 L 160 77 A 6 6 0 0 0 171 74 A 19 19 0 1 0 162 90"
          fill="none"
          stroke="#285bcc"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line x1="112" y1="103" x2="192" y2="103" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        <line x1="122" y1="112" x2="182" y2="112" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Front folded flaps of envelope */}
      <polygon points="70,76 152,126 70,160" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="234,76 152,126 234,160" fill="#bfdbfe" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="70,160 152,114 234,160" fill="#eff6ff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Notification badge */}
      <circle cx="232" cy="54" r="11" fill="#ef4444" stroke="#ffffff" strokeWidth="2.4" />
      <StarFourPoint cx={60} cy={52} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'login': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={176} rx={68} ry={7} />
      {/* Account Login Credentials Form Card */}
      <rect x="86" y="18" width="132" height="152" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Circular user avatar header */}
      <circle cx="152" cy="52" r="20" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.2" />
      <circle cx="152" cy="46" r="6.5" fill="#285bcc" />
      <path d="M 139 64 A 13 11 0 0 1 165 64" fill="#285bcc" />
      {/* Username / ID input field */}
      <rect x="102" y="82" width="100" height="22" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.8" />
      <circle cx="113" cy="91" r="3" fill="#64748b" />
      <path d="M 108 98 A 5 4 0 0 1 118 98" fill="#64748b" />
      <line x1="125" y1="93" x2="182" y2="93" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
      {/* Masked password input field */}
      <rect x="102" y="111" width="100" height="22" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.8" />
      <rect x="109" y="121" width="8" height="7" rx="1.5" fill="#64748b" />
      <path d="M 110.5 121 L 110.5 118.5 A 2.5 2.5 0 0 1 115.5 118.5 L 115.5 121" fill="none" stroke="#64748b" strokeWidth="1.5" />
      {[129, 140, 151, 162, 173].map((dx) => (
        <circle key={dx} cx={dx} cy="122" r="2.8" fill="#1e2f47" />
      ))}
      {/* Submit button with arrow */}
      <rect x="102" y="141" width="100" height="19" rx="7" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" />
      <DirectionArrow x1={141} y1={150.5} x2={163} y2={150.5} color="#ffffff" width={2.6} head={6} />
    </VocabSvgCanvas>
  ),

  'password': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Highlighted secret password box */}
      <rect x="32" y="64" width="184" height="50" rx="12" fill="#ffffff" stroke="#285bcc" strokeWidth="3" />
      <rect x="37" y="69" width="174" height="40" rx="8" fill="#eff6ff" />
      {/* Five crisp 6-spoke vector asterisks (* * * * *) */}
      {[62, 92, 122, 152, 182].map((ax) => (
        <g key={ax}>
          {[0, 60, 120].map((deg) => (
            <line
              key={deg}
              x1={ax}
              y1="81"
              x2={ax}
              y2="97"
              stroke="#1e2f47"
              strokeWidth="2.8"
              strokeLinecap="round"
              transform={`rotate(${deg} ${ax} 89)`}
            />
          ))}
        </g>
      ))}
      {/* Blinking input caret */}
      <g className="vv-box vv-anim-twinkle">
        <line x1="199" y1="76" x2="199" y2="102" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {/* Golden security padlock on right */}
      <path d="M 225 78 L 225 60 A 16 16 0 0 1 257 60 L 257 78" fill="none" stroke="#1e2f47" strokeWidth="10.4" strokeLinecap="round" />
      <path d="M 225 78 L 225 60 A 16 16 0 0 1 257 60 L 257 78" fill="none" stroke="#cbd5e1" strokeWidth="5.8" strokeLinecap="round" />
      <rect x="214" y="76" width="54" height="48" rx="10" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="241" cy="96" r="5.5" fill="#1e2f47" />
      <path d="M 239 99 L 237 111 L 245 111 L 243 99 Z" fill="#1e2f47" />
      {/* Golden key beneath input box */}
      <g transform="rotate(-12 138 142)">
        <circle cx="104" cy="142" r="14" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="104" cy="142" r="5" fill="#f4f8fd" stroke="#1e2f47" strokeWidth="2" />
        <rect x="118" y="138" width="56" height="8" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="154" y="146" width="7" height="8" rx="1.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <rect x="165" y="146" width="7" height="11" rx="1.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'router': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} />
      {/* Pulsing signal rings radiating from central antenna */}
      <g className="vv-pivot vv-anim-pulse-ring" style={{ transformOrigin: '152px 42px' }}>
        <circle cx="152" cy="42" r="22" fill="none" stroke="#06b6d4" strokeWidth="2.2" />
      </g>
      <path d="M 126 52 A 28 28 0 0 1 126 32" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 178 52 A 28 28 0 0 0 178 32" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
      {/* Three articulated dual-band external antennas */}
      <polygon points="80,122 86,48 91,48 94,122" fill="#334155" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="147,122 149,42 155,42 157,122" fill="#334155" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="210,122 213,48 218,48 224,122" fill="#334155" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      {/* Angled top chassis of router hardware */}
      <polygon points="66,118 238,118 254,142 50,142" fill="#334155" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="94" y1="126" x2="210" y2="126" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      <line x1="88" y1="133" x2="216" y2="133" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      {/* Front router face with glowing status LEDs */}
      <rect x="50" y="140" width="204" height="20" rx="6" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.5" />
      {[82, 102, 122, 142].map((lx, idx) => (
        <circle key={lx} cx={lx} cy="150" r="3.4" fill={idx === 0 ? '#22c55e' : '#38bdf8'} />
      ))}
      {/* Ethernet LAN port indicator block on right */}
      <rect x="206" y="145" width="32" height="10" rx="2" fill="#1e293b" stroke="#475569" strokeWidth="1.4" />
      {/* Rubber router feet */}
      <rect x="68" y="160" width="18" height="4" rx="2" fill="#1e2f47" />
      <rect x="218" y="160" width="18" height="4" rx="2" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'text': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={180} rx={52} ry={6} />
      {/* Smartphone chat backdrop */}
      <rect x="94" y="16" width="116" height="160" rx="18" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="100" y="24" width="104" height="144" rx="12" fill="#f8fafc" />
      {/* Incoming speech bubble on top-left */}
      <path
        d="M 60 40 L 174 40 A 12 12 0 0 1 186 52 L 186 72 A 12 12 0 0 1 174 84 L 78 84 L 62 94 L 65 84 L 60 84 A 12 12 0 0 1 48 72 L 48 52 A 12 12 0 0 1 60 40 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line x1="64" y1="56" x2="144" y2="56" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="64" y1="68" x2="122" y2="68" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="164" cy="62" r="9" fill="#fde047" stroke="#eab308" strokeWidth="1.6" />
      <circle cx="161" cy="60" r="1.3" fill="#1e2f47" />
      <circle cx="167" cy="60" r="1.3" fill="#1e2f47" />
      <path d="M 160.5 64.5 Q 164 68 167.5 64.5" fill="none" stroke="#1e2f47" strokeWidth="1.5" strokeLinecap="round" />
      {/* Outgoing blue SMS message bubble on right */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 130 94 L 244 94 A 12 12 0 0 1 256 106 L 256 126 A 12 12 0 0 1 244 138 L 239 138 L 242 148 L 226 138 L 130 138 A 12 12 0 0 1 118 126 L 118 106 A 12 12 0 0 1 130 94 Z"
          fill="#285bcc"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="134" y1="110" x2="226" y2="110" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="134" y1="122" x2="196" y2="122" stroke="#bfdbfe" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      {/* Typing indicator pill at bottom */}
      <rect x="108" y="144" width="44" height="16" rx="8" fill="#e2e8f0" />
      <circle cx="120" cy="152" r="2.6" fill="#64748b" />
      <circle cx="130" cy="152" r="2.6" fill="#64748b" />
      <g className="vv-box vv-anim-twinkle">
        <circle cx="140" cy="152" r="2.6" fill="#285bcc" />
      </g>
    </VocabSvgCanvas>
  ),

  'website': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={176} rx={112} ry={8} />
      {/* Published webpage canvas */}
      <rect x="38" y="24" width="228" height="144" rx="11" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Website header navigation bar */}
      <rect x="39.5" y="25.5" width="225" height="24" rx="9" fill="#f8fafc" />
      <line x1="38" y1="50" x2="266" y2="50" stroke="#e2e8f0" strokeWidth="2" />
      <rect x="54" y="33" width="26" height="9" rx="4.5" fill="#285bcc" />
      <line x1="168" y1="37.5" x2="188" y2="37.5" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="198" y1="37.5" x2="218" y2="37.5" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="228" y="32" width="26" height="11" rx="5.5" fill="#3b82f6" />
      {/* Hero section banner */}
      <rect x="50" y="58" width="204" height="50" rx="8" fill="#dbeafe" />
      <line x1="62" y1="72" x2="132" y2="72" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="62" y1="83" x2="116" y2="83" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="62" y="91" width="38" height="10" rx="5" fill="#285bcc" />
      <circle cx="218" cy="74" r="9" fill="#fbbf24" />
      <polygon points="168,108 194,78 218,108" fill="#60a5fa" />
      <polygon points="196,108 222,84 246,108" fill="#3b82f6" />
      {/* 3-column content grid */}
      {[50, 120, 190].map((cx, idx) => (
        <g key={cx}>
          <rect x={cx} y="116" width="64" height="42" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x={cx + 6} y="122" width="52" height="18" rx="3" fill={['#dcfce7', '#fef3c7', '#ede9fe'][idx]} />
          <line x1={cx + 6} y1="147" x2={cx + 46} y2="147" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
      {/* World Wide Web wireframe globe badge */}
      <circle cx="40" cy="30" r="18" fill="#285bcc" stroke="#ffffff" strokeWidth="2.5" />
      <circle cx="40" cy="30" r="12" fill="none" stroke="#ffffff" strokeWidth="1.6" />
      <ellipse cx="40" cy="30" rx="6" ry="12" fill="none" stroke="#ffffff" strokeWidth="1.5" />
      <line x1="28" y1="30" x2="52" y2="30" stroke="#ffffff" strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  'Wi-Fi': () => (
    <VocabSvgCanvas bg="#eef5ff">
      {/* Soft concentric signal aura */}
      <circle cx="152" cy="112" r="78" fill="#dbeafe" opacity="0.55" />
      {/* Iconic centered Wi-Fi wireless fan arcs */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 142px' }}>
        <path
          d="M 86 76 A 93 93 0 0 1 218 76"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 106 96 A 65 65 0 0 1 198 96"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 126 116 A 37 37 0 0 1 178 116"
          fill="none"
          stroke="#285bcc"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </g>
      {/* Crisp structural outlines on the Wi-Fi arcs and base dot */}
      <circle cx="152" cy="142" r="12" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="149" cy="139" r="3.5" fill="#93c5fd" />
    </VocabSvgCanvas>
  ),

  /* ------------------------------------------------------------------------
     Group 3: Using devices and files (11 action/verb terms)
     ------------------------------------------------------------------------ */

  'back up': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={78} cy={156} rx={48} ry={7} />
      <GroundShadow cx={224} cy={156} rx={52} ry={7} />
      {/* Left: Local laptop holding original file card */}
      <rect x="36" y="68" width="84" height="58" rx="6" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="42" y="74" width="72" height="46" rx="3" fill="#dbeafe" />
      <polygon points="28,126 128,126 136,136 20,136" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Original document inside laptop */}
      <rect x="62" y="80" width="32" height="36" rx="4" fill="#ffffff" stroke="#285bcc" strokeWidth="1.8" />
      <line x1="68" y1="90" x2="88" y2="90" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="68" y1="98" x2="84" y2="98" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      {/* Animated duplicate file transferring across to backup cloud */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={132} y1={96} x2={168} y2={96} color="#285bcc" width={3.6} head={8} />
      </g>
      {/* Right: Cloud backup vault holding identical copy + protective green shield */}
      <path
        d="M 184 120 A 20 20 0 0 1 182 82 A 28 28 0 0 1 236 74 A 22 22 0 0 1 264 114 Q 264 124 252 124 L 188 124 Z"
        fill="#dbeafe"
        stroke="#285bcc"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Backed-up duplicate file cards safe inside cloud */}
      <rect x="204" y="74" width="32" height="36" rx="4" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1.6" />
      <rect x="198" y="80" width="32" height="36" rx="4" fill="#ffffff" stroke="#285bcc" strokeWidth="2" />
      <line x1="204" y1="90" x2="224" y2="90" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="204" y1="98" x2="220" y2="98" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      {/* Protective green checkmark shield */}
      <path
        d="M 250 102 L 268 109 L 268 124 C 268 136 250 145 250 145 C 250 145 232 136 232 124 L 232 109 Z"
        fill="#22c55e"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <polyline points="243,123 248,128 258,117" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'click': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Interactive 3D button being pressed */}
      <rect x="68" y="96" width="136" height="44" rx="14" fill="#1e3a8a" />
      <rect x="68" y="88" width="136" height="44" rx="14" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.5" />
      <line x1="94" y1="110" x2="178" y2="110" stroke="#dbeafe" strokeWidth="4" strokeLinecap="round" />
      {/* Expanding click ripple and radial burst lines at pointer tip (136, 98) */}
      <g className="vv-pivot vv-anim-pulse-ring" style={{ transformOrigin: '136px 98px' }}>
        <circle cx="136" cy="98" r="24" fill="none" stroke="#f59e0b" strokeWidth="2.8" />
      </g>
      {[-155, -115, -75, -35, 195].map((deg) => {
        const r = (deg * Math.PI) / 180
        return (
          <line
            key={deg}
            x1={(136 + Math.cos(r) * 14).toFixed(1)}
            y1={(98 + Math.sin(r) * 14).toFixed(1)}
            x2={(136 + Math.cos(r) * 25).toFixed(1)}
            y2={(98 + Math.sin(r) * 25).toFixed(1)}
            stroke="#f59e0b"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )
      })}
      {/* Classic crisp arrow cursor clicking */}
      <polygon
        points="136,98 142,148 154,135 166,156 175,151 163,130 180,128"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Mini mouse reference in upper-right highlighting left-button press */}
      <rect x="224" y="28" width="44" height="62" rx="22" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <g className="vv-box vv-anim-twinkle">
        <path d="M 224 50 L 224 50 A 22 22 0 0 1 246 28 L 246 54 L 224 54 Z" fill="#fbbf24" />
      </g>
      <path d="M 224 50 A 22 22 0 0 1 246 28 L 246 54 L 224 54 Z" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="224" y1="54" x2="268" y2="54" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'delete': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={172} rx={58} ry={8} />
      {/* Document file sliding downward into the trash bin */}
      <g className="vv-box vv-anim-slide-down">
        <path
          d="M 128 24 L 162 24 L 174 36 L 174 78 L 128 78 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <polyline points="162,24 162,36 174,36" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <line x1="136" y1="46" x2="164" y2="46" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="136" y1="56" x2="158" y2="56" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Tilted open trash can lid */}
      <g transform="rotate(26 196 90)">
        <rect x="108" y="82" width="88" height="10" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 140 82 L 143 74 L 161 74 L 164 82" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      </g>
      {/* Metallic trash bin body */}
      <polygon points="110,94 194,94 184,166 120,166" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <line x1="134" y1="108" x2="138" y2="154" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="152" y1="108" x2="152" y2="154" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="170" y1="108" x2="166" y2="154" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      {/* Red 'X' delete badge */}
      <circle cx="206" cy="142" r="18" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="199" y1="135" x2="213" y2="149" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="213" y1="135" x2="199" y2="149" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'download': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={174} rx={78} ry={7} />
      {/* Source cloud at top */}
      <path
        d="M 102 74 A 20 20 0 0 1 104 36 A 28 28 0 0 1 158 26 A 24 24 0 0 1 198 44 A 18 18 0 0 1 202 78 Z"
        fill="#ffffff"
        stroke="#285bcc"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Local storage tray at bottom */}
      <path
        d="M 86 132 L 86 160 A 6 6 0 0 0 92 166 L 212 166 A 6 6 0 0 0 218 160 L 218 132"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Downloaded green progress bar inside tray */}
      <rect x="100" y="148" width="104" height="10" rx="5" fill="#dbeafe" />
      <rect x="100" y="148" width="76" height="10" rx="5" fill="#16a34a" />
      {/* Animated downward arrow transferring file from cloud into tray */}
      <g className="vv-box vv-anim-slide-down">
        <polygon
          points="142,68 162,68 162,106 178,106 152,134 126,106 142,106"
          fill="#285bcc"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'log in': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={194} cy={172} rx={68} ry={7} />
      {/* Open active account portal on right */}
      <rect x="134" y="28" width="124" height="136" rx="14" fill="#ffffff" stroke="#16a34a" strokeWidth="2.6" />
      <rect x="144" y="38" width="104" height="116" rx="9" fill="#dcfce7" />
      {/* Active unlocked user profile inside portal */}
      <circle cx="202" cy="82" r="20" fill="#ffffff" stroke="#16a34a" strokeWidth="2.2" />
      <circle cx="202" cy="76" r="6.5" fill="#16a34a" />
      <path d="M 189 94 A 13 11 0 0 1 215 94" fill="#16a34a" />
      {/* Green checkmark session pill */}
      <rect x="174" y="114" width="56" height="20" rx="10" fill="#16a34a" />
      <polyline points="195,124 200,129 210,119" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Universal entry door bracket on left edge of portal */}
      <path d="M 156 46 L 134 46 L 134 146 L 156 146" fill="none" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Animated bold green arrow entering into the account */}
      <g className="vv-box vv-anim-slide-right">
        <polygon
          points="44,86 112,86 112,70 144,96 112,122 112,106 44,106"
          fill="#22c55e"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'log out': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={108} cy={172} rx={68} ry={7} />
      {/* Dimmed closing account window on left */}
      <rect x="44" y="28" width="124" height="136" rx="14" fill="#f1f5f9" stroke="#64748b" strokeWidth="2.5" />
      <circle cx="100" cy="82" r="20" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.2" />
      <circle cx="100" cy="76" r="6.5" fill="#94a3b8" />
      <path d="M 87 94 A 13 11 0 0 1 113 94" fill="#94a3b8" />
      {/* Closed padlock showing session locked/ended */}
      <path d="M 94 118 L 94 113 A 6 6 0 0 1 106 113 L 106 118" fill="none" stroke="#64748b" strokeWidth="2.4" />
      <rect x="90" y="118" width="20" height="16" rx="4" fill="#94a3b8" stroke="#475569" strokeWidth="1.8" />
      {/* Universal exit door bracket on right edge of window */}
      <path d="M 146 46 L 168 46 L 168 146 L 146 146" fill="none" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Animated bold coral-red arrow stepping OUT of the account */}
      <g className="vv-box vv-anim-slide-right">
        <polygon
          points="154,86 222,86 222,70 254,96 222,122 222,106 154,106"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'plug in': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Wall vertical trim & electrical outlet faceplate on right */}
      <rect x="206" y="34" width="64" height="124" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="238" cy="46" r="2.5" fill="#94a3b8" />
      <circle cx="238" cy="146" r="2.5" fill="#94a3b8" />
      {/* Recessed outlet receptacle */}
      <rect x="218" y="66" width="40" height="60" rx="14" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
      <rect x="228" y="80" width="5" height="12" rx="1.5" fill="#1e2f47" />
      <rect x="228" y="100" width="5" height="12" rx="1.5" fill="#1e2f47" />
      <path d="M 243 92 A 4 4 0 0 1 243 100 Z" fill="#1e2f47" />
      {/* Guiding action arrow */}
      <DirectionArrow x1={96} y1={52} x2={166} y2={52} color="#285bcc" width={3.4} head={8} />
      {/* Animated electrical cord and 2-prong plug sliding into the wall socket */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 18 96 C 48 96 54 96 82 96" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
        <rect x="80" y="86" width="16" height="20" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 96 72 L 136 72 A 8 8 0 0 1 144 80 L 144 112 A 8 8 0 0 1 136 120 L 96 120 Z" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.5" />
        {/* Metal prongs */}
        <rect x="144" y="82" width="24" height="6" rx="2" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="144" y="104" width="24" height="6" rx="2" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      {/* Connection sparks at the socket */}
      <StarFourPoint cx={194} cy={76} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={116} r={6} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'turn off': () => (
    <VocabSvgCanvas bg="#eaeff7">
      <GroundShadow cx={152} cy={172} rx={78} ry={7} />
      {/* Dimmed powered-down IEC power button emblem */}
      <circle cx="152" cy="58" r="28" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 140 46 A 17 17 0 1 0 164 46" fill="none" stroke="#64748b" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="152" y1="38" x2="152" y2="56" stroke="#ef4444" strokeWidth="3.8" strokeLinecap="round" />
      {/* Large tactile OFF toggle switch */}
      <rect x="76" y="106" width="152" height="54" rx="27" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.6" />
      {/* 'O' off-state symbol on right side of track */}
      <circle cx="194" cy="133" r="9" fill="none" stroke="#e2e8f0" strokeWidth="3" />
      {/* Switch thumb resting on LEFT (OFF) + leftward motion arrow */}
      <circle cx="105" cy="133" r="21" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={172} y1={96} x2={126} y2={96} color="#ef4444" width={3.2} head={7} />
      </g>
    </VocabSvgCanvas>
  ),

  'turn on': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={172} rx={78} ry={7} />
      {/* Radiant glowing green IEC power button emblem */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 58px' }}>
        <circle cx="152" cy="58" r="38" fill="#86efac" opacity="0.45" />
      </g>
      <circle cx="152" cy="58" r="28" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 140 46 A 17 17 0 1 0 164 46" fill="none" stroke="#ffffff" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="152" y1="38" x2="152" y2="56" stroke="#ffffff" strokeWidth="3.8" strokeLinecap="round" />
      {/* Large vibrant green ON toggle switch */}
      <rect x="76" y="106" width="152" height="54" rx="27" fill="#22c55e" stroke="#1e2f47" strokeWidth="2.6" />
      {/* '|' on-state vertical bar on left side of track */}
      <line x1="108" y1="123" x2="108" y2="143" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
      {/* Switch thumb on RIGHT (ON) + rightward motion arrow */}
      <circle cx="199" cy="133" r="21" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={132} y1={96} x2={178} y2={96} color="#16a34a" width={3.2} head={7} />
      </g>
    </VocabSvgCanvas>
  ),

  'update': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={94} ry={8} />
      {/* Software/system update window */}
      <rect x="58" y="22" width="188" height="146" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 58 46 L 58 36 A 14 14 0 0 1 72 22 L 232 22 A 14 14 0 0 1 246 36 L 246 46 Z" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="74" cy="34" r="3.5" fill="#ef4444" />
      <circle cx="86" cy="34" r="3.5" fill="#fbbf24" />
      <circle cx="98" cy="34" r="3.5" fill="#22c55e" />
      {/* Version upgrade badges: 1 -> spinning sync -> 2 */}
      <rect x="76" y="76" width="28" height="28" rx="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <text x="90" y="95" textAnchor="middle" fill="#64748b" fontSize="15" fontWeight="800">1</text>
      <rect x="200" y="76" width="28" height="28" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <text x="214" y="95" textAnchor="middle" fill="#15803d" fontSize="15" fontWeight="800">2</text>
      <StarFourPoint cx={230} cy={72} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      {/* Spinning dual-arrow circular refresh ring */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 90px' }}>
        <path d="M 128 84 A 25 25 0 0 1 174 78" fill="none" stroke="#285bcc" strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="179,84 166,80 176,70" fill="#285bcc" />
        <path d="M 176 96 A 25 25 0 0 1 130 102" fill="none" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="125,96 138,100 128,110" fill="#16a34a" />
      </g>
      {/* Update progress bar */}
      <rect x="84" y="134" width="136" height="14" rx="7" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.6" />
      <rect x="84" y="134" width="102" height="14" rx="7" fill="#285bcc" />
    </VocabSvgCanvas>
  ),

  'upload': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={152} cy={174} rx={78} ry={7} />
      {/* Destination cloud at top */}
      <path
        d="M 102 74 A 20 20 0 0 1 104 36 A 28 28 0 0 1 158 26 A 24 24 0 0 1 198 44 A 18 18 0 0 1 202 78 Z"
        fill="#ede9fe"
        stroke="#7c3aed"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Local source device tray at bottom */}
      <path
        d="M 86 136 L 86 160 A 6 6 0 0 0 92 166 L 212 166 A 6 6 0 0 0 218 160 L 218 136"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="104" y="148" width="96" height="10" rx="5" fill="#ddd6fe" />
      {/* Animated upward arrow sending file from local tray up into the cloud */}
      <g className="vv-box vv-anim-slide-up">
        <polygon
          points="152,62 178,90 162,90 162,130 142,130 142,90 126,90"
          fill="#7c3aed"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
      <StarFourPoint cx={210} cy={42} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
