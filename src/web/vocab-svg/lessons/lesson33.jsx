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
   Lesson 33: Eating in and eating out (61 terms)
   Standard viewBox="0 0 304 192" (center = 152, 96)
   Zero alphabetic English recall leaks; >=90% (100%) distinct vector scenes.
   ========================================================================== */

const INK = '#1e2f47'

function SteamPlume({ x, y, h = 22, color = '#94a3b8', delay = false }) {
  return (
    <path
      d={`M ${x} ${y} C ${x - 6} ${y - h * 0.35} ${x + 6} ${y - h * 0.68} ${x} ${y - h}`}
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      className={delay ? 'vv-anim-steam-2' : 'vv-anim-steam'}
    />
  )
}

function GasFlame({ cx, cy, scale = 1 }) {
  const w = 8 * scale
  const h = 14 * scale
  return (
    <g className="vv-box vv-anim-flame">
      <path
        d={`M ${cx} ${cy - h} C ${cx + w} ${cy - h * 0.4} ${cx + w} ${cy} ${cx} ${cy} C ${cx - w} ${cy} ${cx - w} ${cy - h * 0.4} ${cx} ${cy - h} Z`}
        fill="#f97316"
      />
      <path
        d={`M ${cx} ${cy - h * 0.62} C ${cx + w * 0.55} ${cy - h * 0.22} ${cx + w * 0.55} ${cy} ${cx} ${cy} C ${cx - w * 0.55} ${cy} ${cx - w * 0.55} ${cy - h * 0.22} ${cx} ${cy - h * 0.62} Z`}
        fill="#38bdf8"
      />
    </g>
  )
}

const previousLessonVectors = {
  /* ========================================================================
     Group 0: Places and people
     ======================================================================== */

  'bar (pub)': (uid) => (
    <VocabSvgCanvas bg="#17233b">
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="30%" r="55%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="152" cy="54" r="92" fill={`url(#${uid}-glow)`} />

      {/* Backlit pub bottle shelf */}
      <rect x="44" y="34" width="216" height="48" rx="6" fill="#233554" stroke="#3b5278" strokeWidth="2" />
      <line x1="48" y1="62" x2="256" y2="62" stroke="#85532c" strokeWidth="3" />
      {[66, 86, 108, 196, 218, 238].map((bx, i) => (
        <g key={bx}>
          <rect
            x={bx - 6}
            y="42"
            width="12"
            height="19"
            rx="3"
            fill={i % 2 === 0 ? '#10b981' : '#d97706'}
            stroke={INK}
            strokeWidth="1.6"
          />
          <rect x={bx - 2.5} y="36" width="5" height="7" rx="1.5" fill={i % 2 === 0 ? '#34d399' : '#fbbf24'} />
        </g>
      ))}

      {/* Warm pendant lamp */}
      <line x1="152" y1="0" x2="152" y2="22" stroke="#cbd5e1" strokeWidth="2.2" />
      <path d="M 132 34 Q 152 16 172 34 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="152" cy="35" r="5" fill="#fef08a" className="vv-box vv-anim-rays" />

      {/* Brass beer tap tower & pint mug on counter */}
      <rect x="136" y="76" width="12" height="32" rx="3" fill="#eab308" stroke={INK} strokeWidth="2.2" />
      <path d="M 148 84 L 162 84 L 162 92" fill="none" stroke="#eab308" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="145" y1="76" x2="151" y2="63" stroke="#1e2f47" strokeWidth="3.8" strokeLinecap="round" />

      {/* Frothy pint glass */}
      <rect x="155" y="92" width="20" height="22" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <path d="M 175 96 C 182 96 182 108 175 108" fill="none" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 153 93 Q 158 86 165 89 Q 172 86 177 93 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" />

      {/* Polished wooden bar counter */}
      <rect x="24" y="108" width="256" height="12" rx="5" fill="#d99b66" stroke={INK} strokeWidth="2.4" />
      <rect x="32" y="120" width="240" height="52" rx="4" fill="#85532c" stroke={INK} strokeWidth="2.4" />
      {[68, 124, 180, 236].map((px) => (
        <rect key={px - 18} x={px - 18} y="128" width="36" height="36" rx="3" fill="#6f4221" />
      ))}
      <line x1="26" y1="164" x2="278" y2="164" stroke="#eab308" strokeWidth="3.4" strokeLinecap="round" />

      {/* High barstools */}
      {[92, 212].map((sx) => (
        <g key={sx}>
          <line x1={sx - 10} y1="136" x2={sx - 15} y2="178" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
          <line x1={sx + 10} y1="136" x2={sx + 15} y2="178" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
          <line x1={sx - 12} y1="156" x2={sx + 12} y2="156" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
          <rect x={sx - 18} y="126" width="36" height="11" rx="5.5" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'café': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={118} ry={8} />
      {/* Sidewalk café facade */}
      <rect x="38" y="24" width="228" height="134" rx="10" fill="#fffbeb" stroke={INK} strokeWidth="2.4" />
      <rect x="56" y="58" width="112" height="72" rx="6" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      <line x1="112" y1="58" x2="112" y2="130" stroke={INK} strokeWidth="2" />
      <path d="M 66 72 L 82 58" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      {/* Café door on right */}
      <rect x="184" y="62" width="62" height="96" rx="5" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      <rect x="194" y="72" width="42" height="44" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
      <circle cx="238" cy="118" r="3" fill="#fbbf24" />

      {/* Striped Parisian awning */}
      {Array.from({ length: 8 }, (_, i) => {
        const x = 34 + i * 29.5
        const isRed = i % 2 === 0
        return (
          <g key={i}>
            <path
              d={`M ${x} 22 L ${x + 29.5} 22 L ${x + 29.5} 48 A 14.75 9 0 0 1 ${x} 48 Z`}
              fill={isRed ? '#ef4444' : '#ffffff'}
              stroke={INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        )
      })}

      {/* Outdoor bistro chairs & round table with coffee + croissant */}
      <path d="M 62 122 Q 56 146 62 172 M 84 146 L 58 146 M 82 146 L 86 172" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 162 122 Q 168 146 162 172 M 140 146 L 166 146 M 142 146 L 138 172" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      {/* Bistro table */}
      <line x1="112" y1="132" x2="112" y2="170" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 96 172 Q 112 165 128 172" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="112" cy="131" rx="34" ry="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Steaming espresso cup & golden croissant */}
      <SteamPlume x={100} y={113} h={16} />
      <path d="M 92 117 L 108 117 L 106 128 L 94 128 Z" fill="#285bcc" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 108 119 C 113 119 113 125 107 125" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M 118 127 C 121 119 133 119 136 127 C 131 125 123 125 118 127 Z" fill="#f59e0b" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'chef': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <GroundShadow cx={152} cy={174} rx={78} ry={8} />
      {/* Tall pleated white chef toque */}
      <path
        d="M 108 62 C 94 56 96 30 116 30 C 122 16 144 14 152 24 C 160 14 182 16 188 30 C 208 30 210 56 196 62 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <line x1="128" y1="34" x2="131" y2="58" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      <line x1="152" y1="30" x2="152" y2="58" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      <line x1="176" y1="34" x2="173" y2="58" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      <rect x="112" y="58" width="80" height="16" rx="4" fill="#f8fafc" stroke={INK} strokeWidth="2.4" />

      {/* Friendly chef face */}
      <path d="M 120 74 L 120 96 A 32 30 0 0 0 184 96 L 184 74 Z" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <circle cx="139" cy="88" r="3" fill={INK} />
      <circle cx="165" cy="88" r="3" fill={INK} />
      <path d="M 138 99 Q 152 106 166 99" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      {/* Classic curled mustache */}
      <path d="M 152 95 Q 142 92 135 97 M 152 95 Q 162 92 169 97" fill="none" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />

      {/* Double-breasted chef jacket & red neckerchief */}
      <path d="M 96 170 L 104 124 Q 112 114 132 114 L 172 114 Q 192 114 200 124 L 208 170 Z" fill="#ffffff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M 134 114 L 152 132 L 170 114" fill="#ef4444" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 148 128 L 143 144 L 152 139 L 161 144 L 156 128 Z" fill="#dc2626" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="134" y1="136" x2="134" y2="170" stroke="#cbd5e1" strokeWidth="2" />
      {[142, 156].map((by) => (
        <g key={by}>
          <circle cx="140" cy={by} r="2.6" fill={INK} />
          <circle cx="164" cy={by} r="2.6" fill={INK} />
        </g>
      ))}

      {/* Connected white chef sleeve & raised hand presenting domed silver dish */}
      <path d="M 196 132 Q 222 152 236 134" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" />
      <path d="M 196 132 Q 222 152 236 134" fill="none" stroke="#ffffff" strokeWidth="12.2" strokeLinecap="round" />
      <circle cx="236" cy="133" r="7" fill="#fbd3b4" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="236" cy="125" rx="31" ry="5" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <SteamPlume x={236} y={96} h={16} />
      <StarFourPoint cx={256} cy={88} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
      <g className="vv-box vv-anim-float">
        <path d="M 210 123 A 26 22 0 0 1 262 123 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
        <circle cx="236" cy="99" r="4" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'food stall': () => (
    <VocabSvgCanvas bg="#fef7ec">
      <GroundShadow cx={152} cy={173} rx={104} ry={8} />

      {/* Support poles */}
      <line x1="68" y1="48" x2="68" y2="112" stroke="#85532c" strokeWidth="4.5" />
      <line x1="236" y1="48" x2="236" y2="112" stroke="#85532c" strokeWidth="4.5" />

      {/* Hanging warm lantern swaying gently */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '94px 50px' }}>
        <line x1="94" y1="50" x2="94" y2="60" stroke={INK} strokeWidth="2" />
        <ellipse cx="94" cy="69" rx="9" ry="11" fill="#fb7185" stroke={INK} strokeWidth="2" />
        <line x1="89" y1="59" x2="99" y2="59" stroke="#fbbf24" strokeWidth="2.5" />
        <line x1="89" y1="79" x2="99" y2="79" stroke="#fbbf24" strokeWidth="2.5" />
      </g>

      {/* Sizzling street-food griddle & skewers */}
      <SteamPlume x={144} y={92} h={20} />
      <SteamPlume x={168} y={94} h={18} delay />
      <rect x="122" y="98" width="68" height="14" rx="3" fill="#334155" stroke={INK} strokeWidth="2.2" />
      {[136, 154, 172].map((kx) => (
        <g key={kx}>
          <line x1={kx} y1="98" x2={kx + 5} y2="82" stroke="#b47b4c" strokeWidth="2" strokeLinecap="round" />
          <circle cx={kx + 2} cy="92" r="4.5" fill="#ea580c" stroke={INK} strokeWidth="1.6" />
          <circle cx={kx + 4} cy="85" r="4" fill="#f59e0b" stroke={INK} strokeWidth="1.6" />
        </g>
      ))}

      {/* Condiment squeeze bottles */}
      <rect x="204" y="94" width="11" height="18" rx="2.5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <polygon points="207,94 212,94 209.5,87" fill="#ef4444" stroke={INK} strokeWidth="1.5" />
      <rect x="219" y="94" width="11" height="18" rx="2.5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <polygon points="222,94 227,94 224.5,87" fill="#fbbf24" stroke={INK} strokeWidth="1.5" />

      {/* Striped canopy roof */}
      {Array.from({ length: 7 }, (_, i) => {
        const x = 52 + i * 28.5
        return (
          <path
            key={i}
            d={`M ${x + 4} 24 L ${x + 28.5} 24 L ${x + 28.5} 50 A 14.25 8 0 0 1 ${x} 50 L ${x} 38 Z`}
            fill={i % 2 === 0 ? '#f97316' : '#fffbeb'}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        )
      })}

      {/* Wheeled wooden street cart body */}
      <rect x="56" y="110" width="192" height="10" rx="4" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <rect x="64" y="120" width="176" height="40" rx="5" fill="#d97706" stroke={INK} strokeWidth="2.4" />
      <rect x="78" y="128" width="148" height="24" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="1.8" />
      <path d="M 240 124 L 260 124" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Cart spoked wheels */}
      <circle cx="98" cy="160" r="14" fill="#475569" stroke={INK} strokeWidth="2.5" />
      <circle cx="98" cy="160" r="5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <circle cx="206" cy="160" r="14" fill="#475569" stroke={INK} strokeWidth="2.5" />
      <circle cx="206" cy="160" r="5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'restaurant': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={173} rx={124} ry={8} />
      {/* Classic restaurant architectural building */}
      <rect x="34" y="28" width="236" height="140" rx="8" fill="#f8fafc" stroke={INK} strokeWidth="2.5" />
      <rect x="28" y="22" width="248" height="12" rx="4" fill="#285bcc" stroke={INK} strokeWidth="2.4" />

      {/* Emblem medallion above entrance */}
      <circle cx="152" cy="48" r="13" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      {/* Crossed fork & spoon icon inside emblem */}
      <line x1="147" y1="43" x2="157" y2="53" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <line x1="157" y1="43" x2="147" y2="53" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Warm dining windows on left & right */}
      {[50, 194].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="74" width="60" height="62" rx="6" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
          <path d={`M ${wx} 74 Q ${wx + 30} 60 ${wx + 60} 74 Z`} fill="#1e3a8a" stroke={INK} strokeWidth="2.2" />
          {/* Silhouette of white tablecloth & warm candle inside */}
          <path d={`M ${wx + 12} 136 L ${wx + 18} 116 L ${wx + 42} 116 L ${wx + 48} 136 Z`} fill="#ffffff" stroke="#94a3b8" strokeWidth="1.6" />
          <circle cx={wx + 30} cy="108" r="3.5" fill="#f97316" className="vv-box vv-anim-rays" />
        </g>
      ))}

      {/* Arched double entrance doors */}
      <path d="M 124 168 L 124 92 A 28 24 0 0 1 180 92 L 180 168 Z" fill="#1e3a8a" stroke={INK} strokeWidth="2.5" />
      <line x1="152" y1="68" x2="152" y2="168" stroke={INK} strokeWidth="2.2" />
      <rect x="131" y="96" width="15" height="36" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.6" />
      <rect x="158" y="96" width="15" height="36" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.6" />
      <circle cx="148" cy="138" r="2.2" fill="#fbbf24" />
      <circle cx="156" cy="138" r="2.2" fill="#fbbf24" />

      {/* Potted topiary & outdoor menu lectern */}
      <rect x="38" y="150" width="16" height="18" rx="2" fill="#b47b4c" stroke={INK} strokeWidth="2" />
      <circle cx="46" cy="140" r="11" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <line x1="258" y1="146" x2="258" y2="168" stroke={INK} strokeWidth="2.6" />
      <rect x="247" y="132" width="22" height="16" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'server': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={174} rx={72} ry={8} />
      {/* Friendly gender-neutral restaurant server */}
      {/* Hair & head */}
      <path d="M 104 62 C 102 38 148 36 148 60 C 148 48 112 46 104 62 Z" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <circle cx="126" cy="64" r="21" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 105 58 Q 126 42 147 56 C 145 42 109 42 105 58 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      <circle cx="119" cy="64" r="2.6" fill={INK} />
      <circle cx="135" cy="64" r="2.6" fill={INK} />
      <path d="M 120 73 Q 127 78 134 73" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />

      {/* Crisp white dress shirt, bow tie, dark vest & waist apron */}
      <path d="M 92 168 L 98 100 Q 104 90 116 90 L 136 90 Q 148 90 154 100 L 160 168 Z" fill="#ffffff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 98 100 L 116 90 L 126 120 L 136 90 L 154 100 L 156 142 L 96 142 Z" fill="#1e293b" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Red bow tie */}
      <polygon points="118,90 126,95 118,100" fill="#ef4444" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="134,90 126,95 134,100" fill="#ef4444" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {/* White half apron with order pad */}
      <path d="M 95 138 L 157 138 L 161 168 L 91 168 Z" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      <rect x="132" y="145" width="16" height="17" rx="2" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />

      {/* Raised serving arm holding silver tray with domed dish & goblet */}
      <path d="M 152 104 Q 186 116 206 94" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
      <path d="M 152 104 Q 186 116 206 94" fill="none" stroke="#ffffff" strokeWidth="11.5" strokeLinecap="round" />
      <circle cx="209" cy="91" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />

      <ellipse cx="214" cy="84" rx="46" ry="6.5" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" />
      {/* Cloche dome gently lifting aroma */}
      <g className="vv-box vv-anim-float">
        <path d="M 176 82 A 24 21 0 0 1 224 82 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
        <circle cx="200" cy="59" r="3.8" fill="#94a3b8" stroke={INK} strokeWidth="2" />
        <path d="M 186 74 A 15 13 0 0 1 202 66" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Stemmed drink glass */}
      <path d="M 234 58 L 248 58 L 245 71 L 237 71 Z" fill="#bae6fd" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <line x1="241" y1="71" x2="241" y2="81" stroke={INK} strokeWidth="2" />
      <line x1="236" y1="81" x2="246" y2="81" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'table': () => (
    <VocabSvgCanvas bg="#f5f8fc">
      <GroundShadow cx={152} cy={168} rx={116} ry={9} />
      {/* Left & right dining chairs */}
      <path d="M 46 62 L 46 162 M 46 118 L 84 118 L 84 162 M 58 118 L 58 162" fill="none" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 46 62 L 46 162 M 46 118 L 84 118 L 84 162" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M 258 62 L 258 162 M 258 118 L 220 118 L 220 162 M 246 118 L 246 162" fill="none" stroke="#85532c" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 258 62 L 258 162 M 258 118 L 220 118 L 220 162" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Dining table legs & draped white tablecloth */}
      <rect x="96" y="102" width="9" height="64" rx="2" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      <rect x="199" y="102" width="9" height="64" rx="2" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      <polygon points="74,94 230,94 242,106 62,106" fill="#d99b66" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Crisp white tablecloth overhang */}
      <path d="M 80 94 L 224 94 L 230 124 Q 192 118 152 125 Q 112 118 74 124 Z" fill="#ffffff" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />

      {/* Table settings: two plates, two glasses, center flower vase */}
      <ellipse cx="108" cy="96" rx="20" ry="5" fill="#eff6ff" stroke={INK} strokeWidth="2" />
      <ellipse cx="196" cy="96" rx="20" ry="5" fill="#eff6ff" stroke={INK} strokeWidth="2" />
      <rect x="128" y="76" width="10" height="16" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
      <rect x="166" y="76" width="10" height="16" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />

      {/* Centerpiece rose in bud vase */}
      <path d="M 147 93 L 149 74 L 155 74 L 157 93 Z" fill="#3b82f6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <line x1="152" y1="74" x2="152" y2="60" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="152" cy="57" r="6.5" fill="#f43f5e" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Meals and menu items
     ======================================================================== */

  'appetizer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={160} rx={108} ry={9} />
      {/* Course sequence progress indicator at top: 1 highlighted out of 3 */}
      <line x1="108" y1="32" x2="196" y2="32" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <circle cx="108" cy="32" r="11" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <text x="108" y="36" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">1</text>
      <circle cx="152" cy="32" r="7" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.8" />
      <circle cx="196" cy="32" r="7" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.8" />

      {/* Rectangular porcelain starter tray */}
      <rect x="40" y="92" width="224" height="64" rx="16" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="52" y="100" width="200" height="48" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Three dainty bruschetta bites + olive skewers */}
      {[84, 146, 208].map((bx) => (
        <g key={bx}>
          {/* Cocktail toothpick */}
          <line x1={bx} y1="70" x2={bx} y2="108" stroke="#b47b4c" strokeWidth="2" strokeLinecap="round" />
          <circle cx={bx} cy="70" r="3" fill="#f59e0b" />
          {/* Toasted baguette round */}
          <ellipse cx={bx} cy="124" rx="22" ry="13" fill="#d97706" stroke={INK} strokeWidth="2.2" />
          <ellipse cx={bx} cy="122" rx="18" ry="10" fill="#fde68a" />
          {/* Diced ruby tomatoes & green basil leaf */}
          <circle cx={bx - 6} cy="118" r="4.5" fill="#ef4444" stroke={INK} strokeWidth="1.4" />
          <circle cx={bx + 6} cy="119" r="4.5" fill="#ef4444" stroke={INK} strokeWidth="1.4" />
          <circle cx={bx} cy="114" r="4.5" fill="#dc2626" stroke={INK} strokeWidth="1.4" />
          <path d={`M ${bx} 112 Q ${bx + 10} 104 ${bx + 12} 114 Q ${bx + 4} 116 ${bx} 112 Z`} fill="#16a34a" stroke={INK} strokeWidth="1.4" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'breakfast': () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Bright morning sun in top-right */}
      <SunWithRays cx={254} cy={42} r={18} rayLen={7} />
      <GroundShadow cx={142} cy={166} rx={110} ry={9} />

      {/* Glass of fresh orange juice & steaming coffee cup */}
      <path d="M 42 54 L 68 54 L 65 110 L 45 110 Z" fill="#fb923c" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="43" y="46" width="24" height="10" rx="2" fill="#ffffff" stroke={INK} strokeWidth="2.2" />

      <SteamPlume x={238} y={96} h={16} />
      <path d="M 220 102 L 254 102 L 250 132 A 14 8 0 0 1 224 132 Z" fill="#285bcc" stroke={INK} strokeWidth="2.3" />
      <path d="M 253 108 C 263 108 263 124 251 124" fill="none" stroke={INK} strokeWidth="2.4" />

      {/* Main breakfast plate */}
      <ellipse cx="138" cy="128" rx="78" ry="38" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="138" cy="128" rx="62" ry="28" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Golden toast slice */}
      <path d="M 88 122 C 84 108 112 104 120 114 L 116 138 L 90 136 Z" fill="#d97706" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="97" y="118" width="9" height="8" rx="2" fill="#fde047" />

      {/* Sunny-side-up egg */}
      <path d="M 122 124 C 122 108 164 106 172 122 C 180 136 154 148 134 144 C 120 142 122 132 122 124 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="148" cy="126" r="10.5" fill="#f59e0b" stroke="#d97706" strokeWidth="1.8" />
      <circle cx="145" cy="123" r="3" fill="#fef08a" />

      {/* Wavy crispy bacon strips */}
      <path d="M 152 106 Q 164 102 174 108 T 192 108" fill="none" stroke="#b91c1c" strokeWidth="6" strokeLinecap="round" />
      <path d="M 152 106 Q 164 102 174 108 T 192 108" fill="none" stroke="#fca5a5" strokeWidth="1.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'brunch': () => (
    <VocabSvgCanvas bg="#fef9ee">
      <GroundShadow cx={162} cy={168} rx={108} ry={8} />
      {/* Late-morning 11:00 clock dial */}
      <AnalogClockDial cx={58} cy={54} r={28} hourAngle={-30} minuteAngle={0} rimColor="#d97706" />

      {/* Tall champagne mimosa flute with rising bubbles */}
      <path d="M 234 42 L 254 42 L 250 108 A 6 6 0 0 1 238 108 Z" fill="#fde047" stroke={INK} strokeWidth="2.2" />
      <rect x="234" y="42" width="20" height="10" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="255" cy="44" r="8" fill="#fb923c" stroke={INK} strokeWidth="1.8" />
      <line x1="244" y1="112" x2="244" y2="148" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="244" cy="150" rx="14" ry="4" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <circle cx="242" cy="88" r="2.2" fill="#ffffff" className="vv-box vv-anim-float" />
      <circle cx="247" cy="72" r="1.8" fill="#ffffff" className="vv-box vv-anim-float-delay" />

      {/* Brunch platter: fluffy pancake stack + avocado toast */}
      <ellipse cx="148" cy="142" rx="76" ry="26" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Fluffy stacked pancakes with syrup drip & berries */}
      {[134, 122, 110].map((py) => (
        <ellipse key={py} cx="122" cy={py} rx="32" ry="9" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      ))}
      <path d="M 104 108 Q 122 102 140 108 Q 138 122 132 122 Q 128 114 122 118 Q 114 126 110 116 Z" fill="#92400e" stroke={INK} strokeWidth="1.6" />
      <circle cx="118" cy="103" r="5" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
      <circle cx="127" cy="104" r="4" fill="#3b2f63" stroke={INK} strokeWidth="1.5" />

      {/* Savory avocado & poached-egg toast beside it */}
      <polygon points="160,136 202,130 206,144 164,150" fill="#b47b4c" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="183" cy="136" rx="18" ry="7" fill="#4ade80" stroke={INK} strokeWidth="1.8" />
      <ellipse cx="183" cy="132" rx="10" ry="5.5" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <circle cx="183" cy="131" r="3.5" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'buffet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={126} ry={8} />
      {/* Long buffet table */}
      <rect x="20" y="128" width="264" height="10" rx="4" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />
      <path d="M 26 138 L 278 138 L 274 168 L 30 168 Z" fill="#285bcc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Stack of clean self-serve plates at left */}
      {[124, 119, 114, 109].map((py) => (
        <ellipse key={py} cx="46" cy={py} rx="18" ry="4.5" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
      ))}

      {/* Two stainless chafing dishes over sterno warmers with open hinged lids */}
      {[114, 212].map((cx, idx) => (
        <g key={cx}>
          {/* Frame legs & sterno flame */}
          <line x1={cx - 30} y1="104" x2={cx - 34} y2="128" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
          <line x1={cx + 30} y1="104" x2={cx + 34} y2="128" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
          <rect x={cx - 7} y="120" width="14" height="8" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="1.6" />
          <GasFlame cx={cx} cy={120} scale={0.68} />

          {/* Food pan */}
          <path d={`M ${cx - 36} 94 L ${cx + 36} 94 L ${cx + 30} 110 L ${cx - 30} 110 Z`} fill="#cbd5e1" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Warm food inside */}
          <ellipse cx={cx} cy="93" rx="30" ry="6" fill={idx === 0 ? '#f97316' : '#22c55e'} stroke={INK} strokeWidth="1.8" />
          <SteamPlume x={cx - 8} y={84} h={16} delay={idx === 1} />

          {/* Tilted hinged dome lid */}
          <g transform={`rotate(-34 ${cx + 34} 92)`}>
            <path d={`M ${cx - 32} 92 A 33 22 0 0 1 ${cx + 34} 92 Z`} fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
            <circle cx={cx + 1} cy="68" r="3.5" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />
          </g>
        </g>
      ))}

      {/* Serving tongs reaching toward first chafing dish */}
      <g className="vv-box vv-anim-float">
        <path d="M 78 52 L 106 80 M 84 46 L 112 74" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="81" cy="49" r="5" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'dessert / desserts': () => (
    <VocabSvgCanvas bg="#fdf4f8">
      <GroundShadow cx={152} cy={166} rx={118} ry={9} />
      <StarFourPoint cx={66} cy={46} r={7} fill="#f472b6" className="vv-anim-twinkle" />
      <StarFourPoint cx={244} cy={42} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />

      {/* 1. Left: Layered strawberry shortcake slice on saucer */}
      <ellipse cx="78" cy="146" rx="38" ry="10" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <polygon points="52,142 104,132 104,104 52,114" fill="#fef3c7" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="52" y1="128" x2="104" y2="118" stroke="#f43f5e" strokeWidth="4" />
      <polygon points="52,114 78,94 104,104" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="78" cy="92" r="6.5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />

      {/* 2. Center: Ice cream sundae coupe with wafer stick */}
      <ellipse cx="154" cy="156" rx="22" ry="6" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <line x1="154" y1="128" x2="154" y2="154" stroke={INK} strokeWidth="3" />
      <line x1="164" y1="88" x2="178" y2="56" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
      <circle cx="144" cy="96" r="15" fill="#fbcfe8" stroke={INK} strokeWidth="2.2" />
      <circle cx="164" cy="96" r="15" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
      <circle cx="154" cy="82" r="14" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <circle cx="154" cy="68" r="5.5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <path d="M 126 98 L 182 98 Q 178 128 154 128 Q 130 128 126 98 Z" fill="#bae6fd" stroke={INK} strokeWidth="2.3" opacity="0.92" />

      {/* 3. Right: Rich chocolate cupcake with swirled frosting */}
      <ellipse cx="230" cy="146" rx="34" ry="9" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <polygon points="210,120 250,120 244,144 216,144" fill="#f472b6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 206 120 C 206 104 254 104 254 120 Z" fill="#78350f" stroke={INK} strokeWidth="2.2" />
      <path d="M 214 108 C 214 94 246 94 246 108 Z" fill="#92400e" stroke={INK} strokeWidth="2.2" />
      <circle cx="230" cy="92" r="5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'dinner': () => (
    <VocabSvgCanvas bg="#14213d">
      {/* Evening window with moon & stars */}
      <rect x="28" y="20" width="76" height="68" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="2.2" />
      <CrescentMoon cx={58} cy={50} r={14} />
      <StarFourPoint cx={86} cy={36} r={4.5} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={44} cy={72} r={4} fill="#fef08a" className="vv-anim-twinkle-2" />

      {/* Warm evening table surface */}
      <path d="M 0 124 L 304 124 L 304 192 L 0 192 Z" fill="#293855" />
      <line x1="0" y1="124" x2="304" y2="124" stroke="#475569" strokeWidth="2.2" />

      {/* Taper candle in brass holder casting warm glow */}
      <circle cx="250" cy="64" r="24" fill="#fbbf24" opacity="0.18" className="vv-box vv-anim-rays" />
      <GasFlame cx={250} cy={68} scale={0.85} />
      <rect x="245" y="68" width="10" height="44" rx="2" fill="#fef3c7" stroke={INK} strokeWidth="2" />
      <path d="M 236 118 L 264 118 L 256 112 L 244 112 Z" fill="#eab308" stroke={INK} strokeWidth="2" />

      {/* Red wine goblet */}
      <path d="M 198 76 L 222 76 Q 224 104 210 104 Q 196 104 198 76 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <path d="M 200 88 L 220 88 Q 221 103 210 103 Q 199 103 200 88 Z" fill="#be123c" />
      <line x1="210" y1="104" x2="210" y2="124" stroke="#cbd5e1" strokeWidth="2.2" />
      <ellipse cx="210" cy="125" rx="12" ry="3.5" fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />

      {/* Hearty evening dinner plate: seared steak, mashed potatoes, asparagus */}
      <ellipse cx="128" cy="146" rx="76" ry="30" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="128" cy="146" rx="60" ry="22" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
      {/* Seared steak */}
      <ellipse cx="114" cy="146" rx="28" ry="14" fill="#7c2d12" stroke={INK} strokeWidth="2.2" />
      <line x1="102" y1="138" x2="112" y2="154" stroke="#451a03" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="114" y1="137" x2="124" y2="153" stroke="#451a03" strokeWidth="2.4" strokeLinecap="round" />
      {/* Golden potato mound & green asparagus spears */}
      <circle cx="156" cy="140" r="11" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      <line x1="138" y1="158" x2="172" y2="148" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
      <line x1="142" y1="162" x2="176" y2="152" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
      <SteamPlume x={114} y={124} h={16} color="#cbd5e1" />
    </VocabSvgCanvas>
  ),

  'entrée / entree': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={166} cy={166} rx={94} ry={9} />
      {/* Small menu card on left highlighting the main featured section */}
      <rect x="24" y="34" width="66" height="92" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <rect x="32" y="46" width="50" height="8" rx="3" fill="#e2e8f0" />
      <rect x="30" y="64" width="54" height="24" rx="5" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <line x1="36" y1="73" x2="76" y2="73" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="36" y1="81" x2="64" y2="81" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
      <rect x="32" y="98" width="50" height="8" rx="3" fill="#e2e8f0" />

      <DirectionArrow x1={96} y1={76} x2={122} y2={98} color="#285bcc" width={3} head={7} />

      {/* Plated restaurant signature dish with lifting silver cloche */}
      <ellipse cx="192" cy="142" rx="74" ry="26" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="192" cy="142" rx="58" ry="19" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {/* Sauce swoosh & herb-crusted salmon/fillet */}
      <path d="M 150 146 Q 190 158 232 138" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
      <rect x="164" y="124" width="52" height="22" rx="8" fill="#fb7185" stroke={INK} strokeWidth="2.2" />
      <path d="M 186 124 Q 194 114 202 122" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <SteamPlume x={190} y={114} h={16} />

      {/* Silver cloche dome lifting upward to reveal the dish */}
      <g className="vv-box vv-anim-slide-up">
        <path d="M 134 90 A 58 44 0 0 1 250 90 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
        <path d="M 152 72 A 40 28 0 0 1 190 54" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="192" cy="42" r="6" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'fast food': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={170} rx={118} ry={9} />
      {/* Red fast-food liner tray */}
      <polygon points="38,144 266,144 280,164 24,164" fill="#ef4444" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="48,148 256,148 264,158 40,158" fill="#fef2f2" />

      {/* 1. Striped soda cup with dome lid & bent straw (back-right) */}
      <polygon points="200,66 248,66 241,148 207,148" fill="#ffffff" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="214,66 234,66 231,148 217,148" fill="#3b82f6" />
      <rect x="196" y="60" width="56" height="8" rx="4" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <path d="M 224 60 L 224 34 L 242 28" fill="none" stroke="#ef4444" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* 2. Iconic carton of golden french fries (back-left) */}
      {[68, 78, 88, 98, 108].map((fx, i) => (
        <rect
          key={fx}
          x={fx}
          y={54 + (i % 2) * 8}
          width="8"
          height="42"
          rx="2"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="1.8"
        />
      ))}
      <path d="M 60 88 Q 92 98 124 88 L 118 148 L 66 148 Z" fill="#dc2626" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M 78 118 A 14 14 0 0 1 106 118" fill="none" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" />

      {/* 3. Tall sesame cheeseburger (front-center) */}
      {/* Bottom bun */}
      <path d="M 106 142 L 194 142 A 10 10 0 0 1 184 154 L 116 154 A 10 10 0 0 1 106 142 Z" fill="#d97706" stroke={INK} strokeWidth="2.3" />
      {/* Beef patty */}
      <rect x="102" y="128" width="96" height="14" rx="7" fill="#78350f" stroke={INK} strokeWidth="2.2" />
      {/* Melted cheddar triangle */}
      <polygon points="104,128 196,128 154,139 138,128" fill="#fbbf24" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Tomato & wavy lettuce */}
      <rect x="108" y="121" width="84" height="7" rx="3" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <path d="M 100 120 Q 112 113 124 120 T 148 120 T 172 120 T 198 120" fill="none" stroke="#22c55e" strokeWidth="5.5" strokeLinecap="round" />
      {/* Sesame dome bun */}
      <path d="M 104 116 C 104 82 196 82 196 116 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
      {[[132, 98], [150, 94], [168, 99], [142, 106], [160, 106]].map(([sx, sy], i) => (
        <ellipse key={i} cx={sx} cy={sy} rx="3" ry="1.6" fill="#fef3c7" />
      ))}
    </VocabSvgCanvas>
  ),

  'fixed menu': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={86} ry={8} />
      {/* Framed menu board */}
      <rect x="64" y="18" width="176" height="152" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <rect x="64" y="18" width="176" height="28" rx="12" fill="#1e3a8a" />
      <rect x="64" y="34" width="176" height="12" fill="#1e3a8a" />

      {/* Padlock icon on header indicating fixed, non-substitutable choices */}
      <path d="M 147 28 V 24 A 5 5 0 0 1 157 24 V 28" fill="none" stroke="#fde047" strokeWidth="2.2" />
      <rect x="144" y="28" width="16" height="12" rx="2.5" fill="#fbbf24" />

      {/* Three locked sequential courses linked to one single fixed price */}
      {[
        [62, '#dcfce7', '#16a34a'],
        [92, '#dbeafe', '#285bcc'],
        [122, '#fce7f3', '#db2777'],
      ].map(([y, fill, dot], idx) => (
        <g key={y}>
          <rect x="82" y={y - 10} width="106" height="22" rx="6" fill={fill} stroke={INK} strokeWidth="1.8" />
          <circle cx="96" cy={y + 1} r="6" fill={dot} />
          <text x="96" y={y + 4.5} textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">{idx + 1}</text>
          <line x1="110" y1={y + 1} x2="174" y2={y + 1} stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}

      {/* Bracket unifying all 3 rows to a single fixed $25 price badge */}
      <path d="M 194 62 L 202 62 L 202 124 L 194 124 M 202 93 L 210 93" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="196" y="138" width="34" height="22" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <text x="213" y="153" textAnchor="middle" fill={INK} fontSize="12" fontWeight="800">$25</text>
    </VocabSvgCanvas>
  ),

  'leftovers': () => (
    <VocabSvgCanvas bg="#f0f7ff">
      <GroundShadow cx={152} cy={166} rx={114} ry={8} />
      {/* Nearly empty dinner plate in back-left with just crumbs & fork */}
      <ellipse cx="86" cy="108" rx="52" ry="22" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <ellipse cx="86" cy="108" rx="38" ry="15" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
      <circle cx="76" cy="106" r="2.2" fill="#d97706" />
      <circle cx="92" cy="112" r="1.8" fill="#d97706" />
      <circle cx="84" cy="103" r="1.5" fill="#16a34a" />
      <line x1="56" y1="122" x2="108" y2="96" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />

      {/* Arrow transferring remaining meal into storage container */}
      <DirectionArrow x1={112} y1={78} x2={152} y2={78} color="#285bcc" width={3} head={7} />

      {/* Clear snap-lock glass food container saving leftovers */}
      <rect x="134" y="102" width="132" height="56" rx="10" fill="#dbeafe" fillOpacity="0.65" stroke={INK} strokeWidth="2.4" />
      {/* Saved pasta, broccoli, and meatball inside container */}
      <path d="M 148 144 C 154 122 184 122 196 144 Z" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <circle cx="176" cy="134" r="9" fill="#9a3412" stroke={INK} strokeWidth="1.8" />
      <circle cx="212" cy="136" r="10" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
      <circle cx="232" cy="140" r="8" fill="#fb923c" stroke={INK} strokeWidth="1.8" />

      {/* Snap-lock airtight lid closing on top */}
      <g className="vv-box vv-anim-slide-down">
        <rect x="128" y="86" width="144" height="12" rx="5" fill="#3b82f6" stroke={INK} strokeWidth="2.3" />
        <rect x="124" y="92" width="10" height="12" rx="3" fill="#2563eb" stroke={INK} strokeWidth="2" />
        <rect x="266" y="92" width="10" height="12" rx="3" fill="#2563eb" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'lunch': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={156} cy={166} rx={114} ry={9} />
      {/* High midday 12:30 clock + bright sun */}
      <AnalogClockDial cx={56} cy={50} r={26} hourAngle={15} minuteAngle={180} rimColor="#0284c7" />
      <SunWithRays cx={256} cy={40} r={15} rayLen={6} />

      {/* Crisp green apple */}
      <circle cx="246" cy="134" r="20" fill="#4ade80" stroke={INK} strokeWidth="2.3" />
      <path d="M 246 114 Q 248 105 253 106" fill="none" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 247 112 Q 258 106 259 114 Q 252 117 247 112 Z" fill="#16a34a" stroke={INK} strokeWidth="1.6" />

      {/* Midday sandwich & tomato soup plate */}
      <ellipse cx="140" cy="142" rx="82" ry="26" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Warm cup of tomato soup */}
      <path d="M 74 114 L 118 114 A 22 22 0 0 1 74 114 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="96" cy="114" rx="22" ry="6" fill="#ef4444" stroke={INK} strokeWidth="2" />

      {/* Diagonal multi-layer club sandwich */}
      <polygon points="128,144 196,144 166,104" fill="#fef3c7" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="134" y1="138" x2="190" y2="138" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="138" y1="133" x2="186" y2="133" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="142" y1="128" x2="182" y2="128" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      <line x1="164" y1="92" x2="164" y2="116" stroke="#b47b4c" strokeWidth="2" strokeLinecap="round" />
      <circle cx="164" cy="91" r="3.5" fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'main course': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={84} ry={9} />
      {/* Left muted starter bowl */}
      <g opacity="0.48">
        <ellipse cx="48" cy="118" rx="28" ry="12" fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />
        <path d="M 28 108 L 68 108 A 20 16 0 0 1 28 108 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Right muted dessert slice */}
      <g opacity="0.48">
        <ellipse cx="256" cy="118" rx="28" ry="12" fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />
        <polygon points="242,114 270,108 270,94 242,100" fill="#fbcfe8" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Bright focal highlight arrow & ring on the centerpiece main course */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={24} x2={152} y2={52} color="#285bcc" width={3.6} head={9} />
      </g>
      <ellipse cx="152" cy="122" rx="68" ry="34" fill="none" stroke="#3b82f6" strokeWidth="2.8" strokeDasharray="7 5" />

      {/* Large centerpiece dinner plate */}
      <ellipse cx="152" cy="122" rx="58" ry="27" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="152" cy="122" rx="45" ry="20" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
      {/* Herb-crusted roast fillet, golden potatoes & greens */}
      <ellipse cx="142" cy="122" rx="24" ry="12" fill="#9a3412" stroke={INK} strokeWidth="2.2" />
      <path d="M 132 118 L 152 126 M 138 114 L 154 120" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="176" cy="116" r="7" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <circle cx="174" cy="128" r="6.5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <circle cx="122" cy="112" r="6" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
      <SteamPlume x={144} y={96} h={16} />
    </VocabSvgCanvas>
  ),

  'meals': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sweeping daily timeline connecting the 3 daily meals */}
      <path d="M 62 72 Q 152 34 242 72" fill="none" stroke="#93c5fd" strokeWidth="2.6" strokeDasharray="6 5" />
      <DirectionArrow x1={104} y1={56} x2={122} y2={52} color="#285bcc" width={2.6} head={6} />
      <DirectionArrow x1={182} y1={52} x2={200} y2={56} color="#285bcc" width={2.6} head={6} />

      {/* 1. Morning meal medallion */}
      <circle cx="58" cy="112" r="38" fill="#fffbeb" stroke={INK} strokeWidth="2.4" />
      <circle cx="58" cy="84" r="7" fill="#fbbf24" stroke="#d97706" strokeWidth="1.6" />
      <ellipse cx="58" cy="120" rx="24" ry="13" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="58" cy="119" r="6.5" fill="#f59e0b" />

      {/* 2. Midday meal medallion */}
      <circle cx="152" cy="100" r="38" fill="#f0f9ff" stroke={INK} strokeWidth="2.4" />
      <SunWithRays cx={152} cy={72} r={6.5} rayLen={3.5} />
      <polygon points="134,118 170,118 152,92" fill="#fde68a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <line x1="138" y1="113" x2="166" y2="113" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />

      {/* 3. Evening meal medallion */}
      <circle cx="246" cy="112" r="38" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <CrescentMoon cx={246} cy={83} r={7.5} />
      <ellipse cx="246" cy="122" rx="24" ry="13" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <ellipse cx="242" cy="122" rx="12" ry="6.5" fill="#b45309" stroke={INK} strokeWidth="1.5" />
      <circle cx="258" cy="120" r="4.5" fill="#22c55e" />
    </VocabSvgCanvas>
  ),

  'menu': () => (
    <VocabSvgCanvas bg="#f5f7fb">
      <GroundShadow cx={152} cy={170} rx={104} ry={9} />
      {/* Open bi-fold leather restaurant menu */}
      <path d="M 48 30 L 152 38 L 256 30 L 256 156 L 152 164 L 48 156 Z" fill="#7f1d1d" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      {/* Cream inner menu pages */}
      <path d="M 56 36 L 150 43 L 150 157 L 56 150 Z" fill="#fffbeb" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M 248 36 L 154 43 L 154 157 L 248 150 Z" fill="#fffbeb" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="152" y1="38" x2="152" y2="164" stroke={INK} strokeWidth="2.6" />

      {/* Gold ribbon bookmark at spine */}
      <polygon points="148,162 156,162 156,180 152,175 148,180" fill="#fbbf24" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />

      {/* Left page: culinary crest & dish entries */}
      <circle cx="103" cy="58" r="10" fill="#fde68a" stroke="#b45309" strokeWidth="1.8" />
      {[84, 108, 132].map((ry) => (
        <g key={ry}>
          <rect x="66" y={ry - 6} width="14" height="12" rx="3" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.4" />
          <line x1="86" y1={ry - 2} x2="124" y2={ry} stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="86" y1={ry + 4} x2="112" y2={ry + 5} stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="136" cy={ry} r="2.2" fill="#b45309" />
        </g>
      ))}

      {/* Right page: dish rows & price dots */}
      {[58, 84, 110, 136].map((ry) => (
        <g key={ry}>
          <line x1="166" y1={ry} x2="216" y2={ry - 3} stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="166" y1={ry + 6} x2="202" y2={ry + 4} stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
          <text x="234" y={ry + 2} textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="800">$</text>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'pudding': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={160} rx={94} ry={9} />
      {/* Scalloped porcelain dessert saucer */}
      <ellipse cx="152" cy="142" rx="82" ry="22" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="152" cy="142" rx="64" ry="15" fill="#fef3c7" stroke="#fde68a" strokeWidth="1.8" />
      {/* Pool of glossy amber caramel syrup */}
      <ellipse cx="152" cy="141" rx="52" ry="11" fill="#b45309" />

      {/* Golden custard pudding dome with gentle jiggle */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 104 138 L 116 82 C 120 72 184 72 188 82 L 200 138 C 188 148 116 148 104 138 Z"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Rich dark caramel glaze cap dripping down */}
        <path
          d="M 116 82 C 120 72 184 72 188 82 L 191 96 C 182 96 180 108 174 108 C 168 108 168 94 158 95 C 150 96 148 112 141 112 C 134 112 134 95 125 96 C 118 96 116 102 113 96 Z"
          fill="#78350f"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Specular shine */}
        <path d="M 124 84 Q 140 78 158 80" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
        {/* Whipped cream swirl & cherry + mint leaf */}
        <path d="M 140 76 C 140 64 164 64 164 76 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <circle cx="152" cy="62" r="5.5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
        <path d="M 157 66 Q 168 60 169 68 Q 162 72 157 66 Z" fill="#16a34a" stroke={INK} strokeWidth="1.5" />
      </g>

      {/* Silver dessert spoon on saucer */}
      <ellipse cx="212" cy="148" rx="9" ry="4.5" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
      <line x1="220" y1="149" x2="254" y2="156" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'set menu': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={112} ry={9} />
      {/* Coordinated rectangular wooden set-meal tray */}
      <rect x="38" y="42" width="228" height="118" rx="14" fill="#d99b66" stroke={INK} strokeWidth="2.6" />
      <rect x="48" y="50" width="208" height="102" rx="9" fill="#f5ead6" stroke="#85532c" strokeWidth="1.8" />

      {/* Main dish plate (top-left) */}
      <ellipse cx="104" cy="84" rx="40" ry="24" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="98" cy="84" rx="22" ry="11" fill="#ea580c" stroke={INK} strokeWidth="1.8" />
      <circle cx="126" cy="80" r="6" fill="#22c55e" stroke={INK} strokeWidth="1.6" />
      <circle cx="124" cy="91" r="5" fill="#ef4444" stroke={INK} strokeWidth="1.6" />

      {/* Steamed grain bowl (bottom-left) */}
      <circle cx="84" cy="128" r="18" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <circle cx="84" cy="128" r="13" fill="#ffffff" />

      {/* Warm broth bowl (bottom-center) */}
      <circle cx="136" cy="128" r="18" fill="#9a3412" stroke={INK} strokeWidth="2.2" />
      <circle cx="136" cy="128" r="13" fill="#f59e0b" />
      <rect x="132" y="124" width="5" height="5" rx="1" fill="#ffffff" />
      <circle cx="141" cy="131" r="2.5" fill="#16a34a" />

      {/* Small side dish saucer (top-right) */}
      <rect x="164" y="62" width="38" height="32" rx="6" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <circle cx="177" cy="78" r="5.5" fill="#4ade80" stroke={INK} strokeWidth="1.5" />
      <circle cx="189" cy="78" r="5.5" fill="#fbbf24" stroke={INK} strokeWidth="1.5" />

      {/* Drink cup (top-far-right) */}
      <circle cx="228" cy="78" r="15" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="228" cy="78" r="10" fill="#84cc16" />

      {/* Chopsticks / cutlery & unified "+" set badge */}
      <line x1="172" y1="134" x2="238" y2="134" stroke="#85532c" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="172" y1="140" x2="238" y2="140" stroke="#85532c" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="205" cy="112" r="10" fill="#285bcc" stroke="#ffffff" strokeWidth="2" />
      <path d="M 201 112 H 209 M 205 108 V 116" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'side': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={160} rx={108} ry={9} />
      {/* Wide oval platter holding main sandwich (muted left) + highlighted side portion (right) */}
      <ellipse cx="152" cy="122" rx="102" ry="38" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="152" cy="122" rx="84" ry="28" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Muted main burger on the left half of the plate */}
      <g opacity="0.45">
        <rect x="74" y="122" width="58" height="10" rx="5" fill="#78350f" stroke={INK} strokeWidth="1.8" />
        <path d="M 74 122 C 74 96 132 96 132 122 Z" fill="#d97706" stroke={INK} strokeWidth="2" />
      </g>

      {/* Focal highlight ring & pointer arrow targeting the SIDE portion on the plate */}
      <DirectionArrow x1={222} y1={38} x2={200} y2={78} color="#285bcc" width={3.4} head={8} className="vv-box vv-anim-bounce" />
      <ellipse cx="192" cy="120" rx="40" ry="24" fill="#fef3c7" fillOpacity="0.6" stroke="#285bcc" strokeWidth="2.8" strokeDasharray="6 4" />

      {/* Crisp golden side fries & slaw ramekin on the right side */}
      {[168, 178, 188, 198, 208].map((fx, i) => (
        <rect
          key={fx}
          x={fx}
          y={104 + (i % 2) * 5}
          width="7"
          height="28"
          rx="2"
          transform={`rotate(${(i - 2) * 8} ${fx + 3.5} 120)`}
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="1.9"
        />
      ))}
    </VocabSvgCanvas>
  ),

  'side dish': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={186} cy={164} rx={68} ry={8} />
      {/* Background main entrée plate softly receded at upper-left */}
      <g opacity="0.42">
        <ellipse cx="96" cy="86" rx="60" ry="25" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <ellipse cx="92" cy="86" rx="28" ry="12" fill="#9a3412" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Focal pointer onto the separate accompaniment side dish bowl in foreground */}
      <DirectionArrow x1={194} y1={36} x2={194} y2={68} color="#16a34a" width={3.4} head={8} className="vv-box vv-anim-bounce" />

      {/* Dedicated ceramic side-dish bowl of colorful garden salad / roasted veggies */}
      <ellipse cx="194" cy="118" rx="56" ry="22" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" strokeDasharray="6 4" />
      <circle cx="176" cy="110" r="13" fill="#4ade80" stroke={INK} strokeWidth="2" />
      <circle cx="198" cy="106" r="14" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <circle cx="214" cy="112" r="12" fill="#4ade80" stroke={INK} strokeWidth="2" />
      <circle cx="186" cy="116" r="6.5" fill="#ef4444" stroke={INK} strokeWidth="1.7" />
      <circle cx="206" cy="116" r="6" fill="#fbbf24" stroke={INK} strokeWidth="1.7" />
      <path d="M 146 118 L 242 118 Q 234 156 194 156 Q 154 156 146 118 Z" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <path d="M 154 128 H 234" stroke="#3b82f6" strokeWidth="3" />
    </VocabSvgCanvas>
  ),

  'side order': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={114} ry={8} />
      {/* Existing main meal plate on left */}
      <ellipse cx="90" cy="126" rx="56" ry="24" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="90" cy="124" rx="28" ry="13" fill="#b45309" stroke={INK} strokeWidth="2" />
      <circle cx="116" cy="120" r="6" fill="#22c55e" stroke={INK} strokeWidth="1.6" />

      {/* "+1" extra order ticket badge in top center */}
      <rect x="130" y="32" width="44" height="32" rx="8" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <text x="152" y="53" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">+1</text>

      {/* Extra basket of crispy onion rings sliding in as an added side order */}
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={258} y1={84} x2={218} y2={84} color="#285bcc" width={3} head={7} />
        <ellipse cx="216" cy="124" rx="14" ry="9" fill="none" stroke="#f59e0b" strokeWidth="6" />
        <ellipse cx="216" cy="124" rx="14" ry="9" fill="none" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="234" cy="120" rx="14" ry="9" fill="none" stroke="#d97706" strokeWidth="6" />
        <ellipse cx="234" cy="120" rx="14" ry="9" fill="none" stroke={INK} strokeWidth="1.8" />
        <polygon points="184,126 262,126 252,152 194,152" fill="#ef4444" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <polygon points="190,126 206,114 222,126" fill="#fef2f2" stroke={INK} strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'snack': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={158} cy={164} rx={104} ry={8} />
      {/* Afternoon 3:30 clock showing between-meals time */}
      <AnalogClockDial cx={54} cy={48} r={24} hourAngle={105} minuteAngle={180} rimColor="#eab308" />

      {/* Napkin with two chocolate-chip cookies */}
      <polygon points="62,136 142,122 162,154 80,166" fill="#dbeafe" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="102" cy="140" r="19" fill="#d97706" stroke={INK} strokeWidth="2.2" />
      {[[95, 134], [107, 135], [100, 145], [110, 144], [93, 143]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.4" fill="#451a03" />
      ))}
      <circle cx="132" cy="146" r="18" fill="#b45309" stroke={INK} strokeWidth="2.2" />
      {[[126, 141], [137, 140], [132, 151], [140, 149]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.4" fill="#451a03" />
      ))}

      {/* Small snack bowl of pretzels/nuts & sweet banana */}
      <circle cx="204" cy="108" r="9" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
      <circle cx="220" cy="106" r="9" fill="#d97706" stroke={INK} strokeWidth="1.8" />
      <circle cx="234" cy="110" r="9" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
      <path d="M 184 112 L 254 112 Q 248 144 219 144 Q 190 144 184 112 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.3" />

      {/* Curved yellow banana */}
      <path d="M 168 68 C 184 96 226 96 248 74 C 228 84 192 84 176 62 Z" fill="#fde047" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'specials (menu)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={86} ry={8} />
      {/* Wooden sidewalk A-frame chalkboard easel */}
      <line x1="158" y1="24" x2="226" y2="170" stroke="#85532c" strokeWidth="7" strokeLinecap="round" />
      <line x1="158" y1="24" x2="226" y2="170" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="156" y1="120" x2="202" y2="120" stroke={INK} strokeWidth="3" />

      {/* Front angled wooden frame & dark slate chalkboard */}
      <polygon points="86,22 194,22 180,170 72,170" fill="#b47b4c" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <polygon points="95,32 184,32 172,154 83,154" fill="#1e293b" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Twinkling star banner on chalkboard */}
      <StarFourPoint cx={138} cy={48} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={114} cy={50} r={5.5} fill="#fde68a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={162} cy={50} r={5.5} fill="#fde68a" className="vv-anim-twinkle-3" />
      <line x1="100" y1="63" x2="172" y2="63" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />

      {/* Chalk-drawn featured chef's dish illustration */}
      <ellipse cx="132" cy="98" rx="28" ry="12" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      <path d="M 114 96 C 122 86 140 86 148 96 C 140 104 122 104 114 96 Z" fill="#38bdf8" fillOpacity="0.35" stroke="#bae6fd" strokeWidth="2" />
      <polygon points="148,96 156,90 156,102" fill="none" stroke="#bae6fd" strokeWidth="2" strokeLinejoin="round" />
      <SteamPlume x={132} y={82} h={13} color="#fde047" />

      {/* Chalk price highlight */}
      <rect x="104" y="122" width="52" height="22" rx="6" fill="none" stroke="#fde047" strokeWidth="2.2" />
      <text x="130" y="137" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="800">$14!</text>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Preparing ingredients
     ======================================================================== */

  'add': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={78} ry={8} />
      {/* Bold "+" badge */}
      <circle cx="84" cy="54" r="16" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <path d="M 77 54 H 91 M 84 47 V 61" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />

      {/* Tilted small ingredient bowl at top-right dropping berries/herbs into mixing bowl */}
      <g transform="rotate(-32 206 48)">
        <path d="M 180 38 L 232 38 Q 226 64 206 64 Q 186 64 180 38 Z" fill="#fef3c7" stroke={INK} strokeWidth="2.3" />
      </g>

      {/* Ingredients falling downward into the main bowl */}
      <g className="vv-box vv-anim-slide-down">
        <circle cx="168" cy="72" r="5.5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
        <circle cx="154" cy="86" r="5" fill="#22c55e" stroke={INK} strokeWidth="1.8" />
        <circle cx="172" cy="96" r="5.5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Large ceramic mixing bowl below */}
      <ellipse cx="152" cy="116" rx="62" ry="14" fill="#fde68a" stroke={INK} strokeWidth="2.4" />
      <path d="M 90 116 L 214 116 Q 206 166 152 166 Q 98 166 90 116 Z" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <path d="M 96 132 H 208" stroke="#3b82f6" strokeWidth="3.5" />
    </VocabSvgCanvas>
  ),

  'chop': () => (
    <VocabSvgCanvas bg="#f6f9fc">
      <GroundShadow cx={152} cy={166} rx={114} ry={8} />
      {/* Thick wooden chopping block */}
      <rect x="44" y="136" width="216" height="22" rx="6" fill="#d99b66" stroke={INK} strokeWidth="2.5" />
      <line x1="46" y1="148" x2="258" y2="148" stroke="#85532c" strokeWidth="2" />

      {/* Whole carrot half on left + chunky chopped rounds on right */}
      <path d="M 68 124 Q 54 118 50 108 M 68 126 Q 52 126 48 122 M 68 128 Q 56 134 52 136" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <path d="M 68 118 L 154 121 L 154 135 L 68 135 A 8 8 0 0 1 68 118 Z" fill="#f97316" stroke={INK} strokeWidth="2.3" />

      {/* Chopped chunky carrot pieces */}
      <ellipse cx="182" cy="128" rx="9" ry="8" fill="#fb923c" stroke={INK} strokeWidth="2" />
      <ellipse cx="204" cy="129" rx="9" ry="7.5" fill="#f97316" stroke={INK} strokeWidth="2" />
      <g className="vv-box vv-anim-bounce">
        <ellipse cx="226" cy="125" rx="8.5" ry="7.5" fill="#fb923c" stroke={INK} strokeWidth="2" />
      </g>

      {/* Heavy chef's knife pivoting at handle to chop cleanly down */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '78px 86px' }}>
        <rect x="54" y="80" width="42" height="12" rx="5" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        <circle cx="66" cy="86" r="2" fill="#cbd5e1" />
        <circle cx="82" cy="86" r="2" fill="#cbd5e1" />
        <path d="M 96 78 L 194 78 C 194 104 166 114 96 110 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="106" y1="84" x2="180" y2="84" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'cut (food preparation)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={106} ry={8} />
      {/* Wooden cutting board */}
      <rect x="50" y="136" width="204" height="18" rx="5" fill="#d99b66" stroke={INK} strokeWidth="2.4" />

      {/* Juicy red tomato cleanly cut in two separating halves */}
      {/* Left half */}
      <path d="M 144 92 A 30 28 0 0 0 112 136 L 144 136 Z" fill="#ef4444" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M 138 102 A 20 18 0 0 0 120 130" fill="none" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" />
      <path d="M 134 92 L 128 84 M 140 92 L 138 82" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />

      {/* Right half */}
      <path d="M 160 92 A 30 28 0 0 1 192 136 L 160 136 Z" fill="#ef4444" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M 166 102 A 20 18 0 0 1 184 130" fill="none" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" />
      <path d="M 164 92 L 166 82 M 170 92 L 176 84" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />

      {/* Outward arrows showing separation into two parts */}
      <DirectionArrow x1={102} y1={116} x2={82} y2={116} color="#285bcc" width={2.8} head={6} />
      <DirectionArrow x1={202} y1={116} x2={222} y2={116} color="#285bcc" width={2.8} head={6} />

      {/* Kitchen knife slicing straight down the center */}
      <g className="vv-box vv-anim-slide-down">
        <rect x="147" y="22" width="10" height="32" rx="4" fill="#334155" stroke={INK} strokeWidth="2.2" />
        <polygon points="148,54 156,54 154,124 150,128" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'grate': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={166} rx={98} ry={8} />
      {/* White plate catching golden cheese shreds */}
      <ellipse cx="152" cy="152" rx="84" ry="16" fill="#ffffff" stroke={INK} strokeWidth="2.4" />

      {/* Stainless box grater */}
      <path d="M 124 44 L 156 44 L 172 146 L 108 146 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 130 44 V 32 A 10 8 0 0 1 150 32 V 44" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      {/* Grater holes */}
      {[62, 78, 94, 110, 126].map((gy) => (
        <g key={gy}>
          <ellipse cx="132" cy={gy} rx="3.2" ry="2.2" fill="#475569" />
          <ellipse cx="148" cy={gy} rx="3.2" ry="2.2" fill="#475569" />
        </g>
      ))}

      {/* Cheddar wedge rubbing down the sloped right edge of grater */}
      <g className="vv-box vv-anim-slide-down">
        <polygon points="162,64 210,52 214,84 167,92" fill="#fbbf24" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="192" cy="70" r="3.5" fill="#d97706" />
        <circle cx="203" cy="78" r="2.5" fill="#d97706" />
      </g>

      {/* Falling cheese shreds + fluffy pile below */}
      <line x1="178" y1="108" x2="182" y2="118" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="192" y1="112" x2="188" y2="122" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" className="vv-anim-rain-2" />
      <path d="M 156 150 Q 186 126 216 150 Z" fill="#fde047" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'mash': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={168} rx={84} ry={8} />
      {/* Potato masher plunging vertically */}
      <g className="vv-box vv-anim-bounce">
        <rect x="146" y="20" width="12" height="36" rx="5" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
        <line x1="142" y1="56" x2="130" y2="108" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <line x1="162" y1="56" x2="174" y2="108" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <path d="M 122 108 Q 132 100 142 108 T 162 108 T 182 108" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      </g>

      {/* Wide ceramic bowl with fluffy mashed potatoes & whole potato chunk */}
      <circle cx="118" cy="116" r="14" fill="#d97706" stroke={INK} strokeWidth="2" />
      <path d="M 96 124 Q 124 102 152 114 Q 182 100 208 124 Z" fill="#fef08a" stroke={INK} strokeWidth="2.2" />
      <rect x="158" y="108" width="12" height="8" rx="2" fill="#fbbf24" stroke="#d97706" strokeWidth="1.4" />
      <path d="M 86 122 L 218 122 Q 208 166 152 166 Q 96 166 86 122 Z" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <line x1="94" y1="136" x2="210" y2="136" stroke="#eab308" strokeWidth="3.2" />
    </VocabSvgCanvas>
  ),

  'mince': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={112} ry={8} />
      {/* Wooden cutting board */}
      <rect x="44" y="134" width="216" height="18" rx="5" fill="#d99b66" stroke={INK} strokeWidth="2.4" />

      {/* Peeled garlic cloves on left -> fine minced granules in center/right */}
      <path d="M 66 132 C 64 118 78 114 82 126 C 84 132 72 135 66 132 Z" fill="#fef9c3" stroke={INK} strokeWidth="2" />
      <path d="M 84 133 C 84 120 96 118 98 128 C 99 133 89 135 84 133 Z" fill="#fef9c3" stroke={INK} strokeWidth="2" />
      <DirectionArrow x1={104} y1={124} x2={122} y2={124} color="#285bcc" width={2.4} head={5} />

      {/* Heap of super-fine tiny minced bits */}
      {[
        [142, 130], [150, 128], [158, 131], [166, 129], [174, 131], [182, 128],
        [146, 124], [154, 122], [162, 124], [170, 123], [178, 125], [160, 118],
        [192, 131], [198, 128], [206, 131],
      ].map(([gx, gy], i) => (
        <rect key={i} x={gx} y={gy} width="4.5" height="4" rx="1" fill="#fef08a" stroke={INK} strokeWidth="1.2" />
      ))}

      {/* Curved two-handled rocking mezzaluna mincing blade */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '166px 86px' }}>
        <path d="M 118 78 Q 166 142 214 78 Q 166 96 118 78 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="108" y="54" width="12" height="26" rx="5" transform="rotate(-18 114 67)" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        <rect x="212" y="54" width="12" height="26" rx="5" transform="rotate(18 218 67)" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'mix': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={78} ry={8} />
      {/* Wire balloon whisk swinging in glass mixing bowl */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 46px' }}>
        <rect x="146" y="20" width="12" height="34" rx="5" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
        <ellipse cx="152" cy="86" rx="16" ry="32" fill="none" stroke="#475569" strokeWidth="2.2" />
        <ellipse cx="152" cy="86" rx="8" ry="32" fill="none" stroke="#475569" strokeWidth="2" />
        <line x1="152" y1="54" x2="152" y2="118" stroke="#475569" strokeWidth="2" />
      </g>

      {/* Translucent glass bowl showing two distinct batters blending together */}
      <path d="M 84 108 L 220 108 Q 210 166 152 166 Q 94 166 84 108 Z" fill="#dbeafe" fillOpacity="0.48" stroke={INK} strokeWidth="2.5" />
      {/* Yellow egg batter + brown cocoa swirl blending */}
      <path d="M 94 126 Q 130 116 152 132 Q 182 148 210 126 Q 202 160 152 160 Q 102 160 94 126 Z" fill="#fde047" stroke={INK} strokeWidth="1.8" />
      <path d="M 112 136 Q 148 122 188 142 Q 168 154 134 150 Z" fill="#92400e" />
      <ellipse cx="152" cy="108" rx="68" ry="11" fill="none" stroke={INK} strokeWidth="2.4" />
    </VocabSvgCanvas>
  ),

  'peel': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={144} cy={166} rx={66} ry={8} />
      {/* Whole golden-brown potato / crisp red apple exposing creamy peeled strip */}
      <ellipse cx="142" cy="104" rx="44" ry="52" fill="#ef4444" stroke={INK} strokeWidth="2.5" />
      <path d="M 142 52 Q 145 40 152 42" fill="none" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
      <path d="M 144 48 Q 130 38 126 48 Q 134 54 144 48 Z" fill="#16a34a" stroke={INK} strokeWidth="1.8" />

      {/* Exposed pale-yellow flesh strip where skin was peeled */}
      <path d="M 156 58 C 176 74 178 126 158 148 C 148 134 148 76 156 58 Z" fill="#fef9c3" stroke={INK} strokeWidth="2" />

      {/* Curling red skin ribbon peeling off */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 170 112 C 198 112 204 136 186 144 C 174 148 178 164 202 162"
          fill="none"
          stroke="#ef4444"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M 170 112 C 198 112 204 136 186 144 C 174 148 178 164 202 162"
          fill="none"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Y-shaped vegetable peeler gliding downward */}
      <g className="vv-box vv-anim-slide-down">
        <line x1="158" y1="88" x2="184" y2="82" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
        <path d="M 184 72 L 158 84 M 186 94 L 158 92" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <rect x="184" y="76" width="42" height="12" rx="6" transform="rotate(-10 205 82)" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'pour': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={188} cy={168} rx={62} ry={8} />
      {/* Tilted clear pitcher at upper-left */}
      <g transform="rotate(42 96 62)">
        <path d="M 72 34 L 118 34 L 122 92 A 10 10 0 0 1 112 102 L 82 102 A 10 10 0 0 1 72 92 Z" fill="#dbeafe" stroke={INK} strokeWidth="2.4" />
        <path d="M 76 58 L 118 58 L 120 92 L 74 92 Z" fill="#f59e0b" />
        {/* Pouring spout & handle */}
        <polygon points="118,34 130,28 120,46" fill="#dbeafe" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 72 44 C 54 44 54 80 72 80" fill="none" stroke={INK} strokeWidth="2.8" />
      </g>

      {/* Smooth golden liquid stream & animated droplets */}
      <path d="M 134 62 Q 168 82 178 134" fill="none" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
      <path d="M 134 62 Q 168 82 178 134" fill="none" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="172" cy="96" r="4" fill="#f59e0b" className="vv-anim-drip" />

      {/* Ceramic bowl filling below */}
      <ellipse cx="188" cy="132" rx="50" ry="12" fill="#fde68a" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="180" cy="134" rx="16" ry="4" fill="none" stroke="#d97706" strokeWidth="1.8" />
      <path d="M 138 132 L 238 132 Q 230 166 188 166 Q 146 166 138 132 Z" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
    </VocabSvgCanvas>
  ),

  'roll (action)': () => (
    <VocabSvgCanvas bg="#fef9ee">
      <GroundShadow cx={152} cy={168} rx={116} ry={8} />
      {/* Floured pastry board in perspective */}
      <polygon points="48,74 256,74 274,158 30,158" fill="#d99b66" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />

      {/* Flattened golden pastry dough circle */}
      <ellipse cx="152" cy="118" rx="74" ry="28" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
      <circle cx="72" cy="138" r="2.5" fill="#ffffff" opacity="0.8" />
      <circle cx="234" cy="134" r="3" fill="#ffffff" opacity="0.8" />

      {/* Bidirectional horizontal rolling motion arrows */}
      <DirectionArrow x1={144} y1={54} x2={112} y2={54} color="#285bcc" width={2.8} head={6} />
      <DirectionArrow x1={160} y1={54} x2={192} y2={54} color="#285bcc" width={2.8} head={6} />

      {/* Classic cylindrical wooden rolling pin rolling left & right across dough */}
      <g className="vv-box vv-anim-wave">
        <rect x="147" y="64" width="10" height="18" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
        <rect x="147" y="152" width="10" height="18" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
        <rect x="140" y="82" width="24" height="70" rx="7" fill="#f59e0b" stroke={INK} strokeWidth="2.4" />
        <line x1="147" y1="90" x2="147" y2="144" stroke="#fef3c7" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'slice': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={116} ry={8} />
      {/* Wooden bread board */}
      <rect x="38" y="138" width="228" height="16" rx="5" fill="#d99b66" stroke={INK} strokeWidth="2.4" />

      {/* Crusty artisan loaf on left */}
      <path d="M 56 138 L 56 102 C 56 80 154 80 154 102 L 154 138 Z" fill="#d97706" stroke={INK} strokeWidth="2.4" />
      <path d="M 80 88 L 92 98 M 106 86 L 118 96 M 130 88 L 140 98" stroke="#fef3c7" strokeWidth="2.6" strokeLinecap="round" />

      {/* Four thin, flat uniform slices fanned neatly on right */}
      {[164, 182, 200, 218].map((sx, idx) => (
        <g key={sx} transform={`rotate(${idx * 6} ${sx} 138)`}>
          <path
            d={`M ${sx} 138 L ${sx} 102 C ${sx} 88 ${sx + 16} 88 ${sx + 16} 102 L ${sx + 16} 138 Z`}
            fill="#fef3c7"
            stroke="#b45309"
            strokeWidth="3.2"
          />
          <path
            d={`M ${sx} 138 L ${sx} 102 C ${sx} 88 ${sx + 16} 88 ${sx + 16} 102 L ${sx + 16} 138 Z`}
            fill="none"
            stroke={INK}
            strokeWidth="1.8"
          />
        </g>
      ))}

      {/* Serrated bread knife gliding smoothly */}
      <g className="vv-box vv-anim-wave">
        <rect x="66" y="48" width="38" height="11" rx="5" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        <circle cx="76" cy="53.5" r="1.8" fill="#cbd5e1" />
        <circle cx="92" cy="53.5" r="1.8" fill="#cbd5e1" />
        <path
          d="M 104 50 L 218 68 L 214 80 L 205 76 L 198 78 L 190 73 L 183 75 L 175 71 L 168 73 L 160 69 L 153 71 L 145 66 L 138 68 L 130 64 L 123 66 L 115 62 L 104 62 Z"
          fill="#e2e8f0"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="112" y1="54" x2="206" y2="69" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'stir': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={84} ry={9} />
      <SteamPlume x={118} y={80} h={18} />
      <SteamPlume x={186} y={82} h={16} delay />

      {/* Circular motion arrows showing continuous stirring */}
      <path d="M 96 86 A 64 18 0 0 1 208 86" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="5 4" />
      <DirectionArrow x1={198} y1={82} x2={210} y2={88} color="#285bcc" width={2.6} head={6} />

      {/* Soup pot with side handles */}
      <path d="M 76 112 H 92 M 212 112 H 228" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M 88 102 L 216 102 L 208 162 A 12 12 0 0 1 196 168 L 108 168 A 12 12 0 0 1 96 162 Z" fill="#475569" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="152" cy="102" rx="64" ry="18" fill="#ea580c" stroke={INK} strokeWidth="2.4" />
      {/* Spiral cream swirl inside soup */}
      <path d="M 152 102 C 164 98 176 104 162 108 C 142 112 126 102 144 96 C 166 92 188 102 174 110" fill="none" stroke="#fef3c7" strokeWidth="2.8" strokeLinecap="round" />

      {/* Wooden spoon stirring horizontally through the soup */}
      <g className="vv-box vv-anim-wave">
        <line x1="154" y1="102" x2="188" y2="32" stroke={INK} strokeWidth="10.2" strokeLinecap="round" />
        <line x1="154" y1="102" x2="188" y2="32" stroke="#b47b4c" strokeWidth="5.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Cooking methods
     ======================================================================== */

  'bake': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={172} rx={98} ry={8} />
      {/* Kitchen oven front cutaway */}
      <rect x="64" y="20" width="176" height="148" rx="12" fill="#e2e8f0" stroke={INK} strokeWidth="2.6" />
      {/* Control panel with dials */}
      <rect x="64" y="20" width="176" height="28" rx="12" fill="#334155" stroke={INK} strokeWidth="2.4" />
      {[94, 120, 210].map((kx) => (
        <circle key={kx} cx={kx} cy="34" r="5.5" fill="#94a3b8" stroke="#ffffff" strokeWidth="1.4" />
      ))}
      <rect x="140" y="28" width="46" height="12" rx="3" fill="#0f172a" />
      <text x="163" y="37" textAnchor="middle" fill="#4ade80" fontSize="9" fontWeight="800">180°</text>

      {/* Warm glowing oven window */}
      <rect x="82" y="60" width="140" height="90" rx="8" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
      {/* Even top & bottom baking heat bars */}
      <line x1="94" y1="68" x2="210" y2="68" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="94" y1="142" x2="210" y2="142" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" />

      {/* Wire baking rack with rising bread loaf & golden cupcakes */}
      <line x1="84" y1="122" x2="220" y2="122" stroke="#64748b" strokeWidth="2.6" />
      <g className="vv-box vv-anim-float">
        {/* Golden baked bread loaf */}
        <rect x="98" y="102" width="54" height="20" rx="3" fill="#d97706" stroke={INK} strokeWidth="2" />
        <path d="M 94 104 C 94 84 156 84 156 104 Z" fill="#f59e0b" stroke={INK} strokeWidth="2" />
        {/* Two golden cupcakes */}
        <polygon points="168,108 186,108 183,122 171,122" fill="#fb7185" stroke={INK} strokeWidth="1.8" />
        <path d="M 166 108 C 166 96 188 96 188 108 Z" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
        <polygon points="192,108 210,108 207,122 195,122" fill="#fb7185" stroke={INK} strokeWidth="1.8" />
        <path d="M 190 108 C 190 96 212 96 212 108 Z" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'boil': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={144} cy={170} rx={86} ry={8} />
      {/* High 100°C temperature indicator */}
      <rect x="228" y="54" width="50" height="26" rx="8" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <text x="253" y="71" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">100°</text>

      {/* Heavy steam clouds */}
      <SteamPlume x={116} y={56} h={24} />
      <SteamPlume x={144} y={52} h={26} delay />
      <SteamPlume x={172} y={56} h={24} />

      {/* Stove flames underneath */}
      {[110, 132, 156, 178].map((fx) => (
        <GasFlame key={fx} cx={fx} cy={164} scale={0.9} />
      ))}

      {/* Uncovered stainless stockpot */}
      <path d="M 74 88 H 90 M 198 88 H 214" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="88" y="72" width="112" height="80" rx="8" fill="#cbd5e1" fillOpacity="0.6" stroke={INK} strokeWidth="2.5" />
      {/* Turbulent boiling water */}
      <path d="M 90 92 Q 108 84 126 92 T 162 92 T 198 92 L 198 148 L 90 148 Z" fill="#60a5fa" fillOpacity="0.65" />

      {/* Vigorous rolling bubbles rising rapidly */}
      <g className="vv-box vv-anim-slide-up">
        <circle cx="114" cy="128" r="6.5" fill="#ffffff" stroke="#2563eb" strokeWidth="1.8" />
        <circle cx="144" cy="116" r="8" fill="#ffffff" stroke="#2563eb" strokeWidth="1.8" />
        <circle cx="174" cy="126" r="7" fill="#ffffff" stroke="#2563eb" strokeWidth="1.8" />
        <circle cx="130" cy="96" r="6" fill="#ffffff" stroke="#2563eb" strokeWidth="1.8" />
        <circle cx="160" cy="94" r="6.5" fill="#ffffff" stroke="#2563eb" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'broil': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Cutaway broiler chamber emphasizing intense TOP-DOWN radiant heat */}
      <rect x="54" y="26" width="196" height="140" rx="12" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      <rect x="66" y="36" width="172" height="118" rx="6" fill="#334155" />

      {/* Blazing red-orange zig-zag broiler element mounted on the CEILING */}
      <path
        d="M 78 46 Q 96 54 114 46 T 150 46 T 186 46 T 226 46"
        fill="none"
        stroke="#ef4444"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M 78 46 Q 96 54 114 46 T 150 46 T 186 46 T 226 46"
        fill="none"
        stroke="#fde047"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Intense downward radiant heat arrows */}
      <g className="vv-box vv-anim-rays">
        {[98, 134, 170, 206].map((ax) => (
          <DirectionArrow key={ax} x1={ax} y1={58} x2={ax} y2={88} color="#fb923c" width={3} head={7} />
        ))}
      </g>

      {/* Elevated upper rack with fish/gratin searing right beneath top element */}
      <line x1="70" y1="118" x2="234" y2="118" stroke="#cbd5e1" strokeWidth="3" />
      <rect x="98" y="108" width="108" height="10" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      <path d="M 112 108 C 116 90 188 90 192 108 Z" fill="#fb7185" stroke={INK} strokeWidth="2.2" />
      {/* browned blistered crust on top */}
      <path d="M 124 96 Q 152 90 180 96" fill="none" stroke="#9a3412" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'fry': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={136} cy={166} rx={96} ry={8} />
      {/* Burner flames beneath skillet */}
      {[92, 128, 164].map((fx) => (
        <GasFlame key={fx} cx={fx} cy={156} scale={0.85} />
      ))}

      {/* Sizzling oil pop droplets & steam */}
      <SteamPlume x={102} y={80} h={18} />
      <SteamPlume x={156} y={78} h={20} delay />
      <g className="vv-box vv-anim-bounce">
        <circle cx="88" cy="88" r="3" fill="#f59e0b" />
        <circle cx="134" cy="82" r="3.5" fill="#fbbf24" />
        <circle cx="172" cy="86" r="3" fill="#f59e0b" />
      </g>

      {/* Long-handled frying pan / skillet */}
      <rect x="206" y="106" width="70" height="11" rx="5.5" transform="rotate(-8 206 111)" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <path d="M 48 112 L 210 112 L 198 140 L 60 140 Z" fill="#334155" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="129" cy="112" rx="81" ry="16" fill="#fde047" stroke={INK} strokeWidth="2.4" />

      {/* Crispy breaded cutlet & sizzling fried egg in golden oil */}
      <ellipse cx="104" cy="112" rx="28" ry="10" fill="#d97706" stroke={INK} strokeWidth="2" />
      <ellipse cx="160" cy="112" rx="22" ry="9" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <circle cx="160" cy="111" r="6" fill="#f97316" />
    </VocabSvgCanvas>
  ),

  'grill': () => (
    <VocabSvgCanvas bg="#fef3c7">
      <GroundShadow cx={152} cy={174} rx={82} ry={8} />
      <SteamPlume x={122} y={62} h={22} />
      <SteamPlume x={178} y={64} h={20} delay />

      {/* Kettle BBQ grill legs & bowl */}
      <line x1="118" y1="142" x2="104" y2="174" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="186" y1="142" x2="200" y2="174" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 76 98 L 228 98 A 76 54 0 0 1 76 98 Z" fill="#1e293b" stroke={INK} strokeWidth="2.6" />

      {/* Glowing red charcoal embers & flames underneath grate */}
      <ellipse cx="152" cy="100" rx="68" ry="12" fill="#991b1b" />
      <GasFlame cx={126} cy={98} scale={0.9} />
      <GasFlame cx={156} cy={100} scale={1} />
      <GasFlame cx={182} cy={98} scale={0.85} />

      {/* Heavy parallel iron grill grate bars */}
      <ellipse cx="152" cy="96" rx="76" ry="16" fill="none" stroke={INK} strokeWidth="3" />
      {[-52, -32, -12, 8, 28, 48].map((dx) => (
        <line key={dx} x1={152 + dx - 8} y1="82" x2={152 + dx + 8} y2="110" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
      ))}

      {/* Steak & corn cob with dark sear grill marks */}
      <ellipse cx="128" cy="94" rx="26" ry="11" fill="#b45309" stroke={INK} strokeWidth="2.2" />
      <line x1="116" y1="88" x2="124" y2="100" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="128" y1="88" x2="136" y2="100" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="166" y="86" width="38" height="14" rx="7" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <line x1="176" y1="88" x2="176" y2="98" stroke="#92400e" strokeWidth="2.2" />
      <line x1="190" y1="88" x2="190" y2="98" stroke="#92400e" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'poach': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />
      {/* Tiny gentle stove flame */}
      <GasFlame cx={152} cy={162} scale={0.65} />
      <SteamPlume x={132} y={76} h={16} />

      {/* Wide shallow saucepan filled with calm swirling hot water */}
      <rect x="218" y="106" width="58" height="9" rx="4.5" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <path d="M 76 104 L 220 104 L 214 150 L 82 150 Z" fill="#cbd5e1" fillOpacity="0.65" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 80 114 Q 114 110 148 114 T 216 114 L 213 148 L 83 148 Z" fill="#bae6fd" fillOpacity="0.8" />
      <path d="M 102 132 Q 148 126 194 132" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />

      {/* Slotted spoon gently cradling a silky shell-less poached egg */}
      <g className="vv-box vv-anim-float">
        <line x1="148" y1="124" x2="96" y2="42" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="152" cy="126" rx="28" ry="9" fill="#94a3b8" stroke={INK} strokeWidth="2" />
        {/* Silky white poached egg with glowing golden yolk */}
        <ellipse cx="152" cy="118" rx="22" ry="13" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <circle cx="152" cy="116" r="7.5" fill="#fbbf24" opacity="0.85" />
      </g>
    </VocabSvgCanvas>
  ),

  'roast': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={166} rx={112} ry={9} />
      <SteamPlume x={128} y={56} h={20} />
      <SteamPlume x={168} y={54} h={22} delay />

      {/* Whole plump golden-brown roasted bird with crispy drumsticks */}
      <path d="M 96 124 C 92 72 184 68 196 118 Z" fill="#d97706" stroke={INK} strokeWidth="2.5" />
      <path d="M 114 88 Q 146 76 172 90" fill="none" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      {/* Crispy golden drumstick + white paper frill */}
      <ellipse cx="176" cy="108" rx="22" ry="12" transform="rotate(-18 176 108)" fill="#b45309" stroke={INK} strokeWidth="2.2" />
      <line x1="194" y1="102" x2="212" y2="96" stroke="#fde68a" strokeWidth="6" strokeLinecap="round" />
      <circle cx="215" cy="95" r="6" fill="#ffffff" stroke={INK} strokeWidth="1.8" />

      {/* Roasted carrots, potatoes, and rosemary around the roast */}
      <circle cx="88" cy="122" r="9" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <circle cx="214" cy="122" r="9" fill="#f97316" stroke={INK} strokeWidth="1.8" />
      <circle cx="196" cy="126" r="8" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <line x1="106" y1="126" x2="132" y2="122" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />

      {/* Heavy dark oval roasting pan with side handles */}
      <path d="M 42 128 H 60 M 244 128 H 262" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M 56 122 L 248 122 L 236 154 L 68 154 Z" fill="#334155" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'simmer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={170} rx={88} ry={8} />
      {/* Low-heat dial badge on right showing gentle minimum heat */}
      <circle cx="248" cy="68" r="18" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <line x1="248" y1="68" x2="236" y2="76" stroke="#285bcc" strokeWidth="3" strokeLinecap="round" />
      <circle cx="248" cy="68" r="3" fill={INK} />

      {/* Tiny single low flame */}
      <GasFlame cx={148} cy={164} scale={0.58} />
      {/* Single gentle wisp of steam escaping tilted lid */}
      <SteamPlume x={202} y={76} h={18} />

      {/* Red enameled cast-iron Dutch oven */}
      <path d="M 74 104 H 90 M 206 104 H 222" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="88" y="92" width="120" height="60" rx="10" fill="#dc2626" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="148" cy="92" rx="60" ry="10" fill="#b45309" stroke={INK} strokeWidth="2.2" />

      {/* Just 3 tiny delicate simmer bubbles */}
      <circle cx="174" cy="91" r="2.8" fill="#fef3c7" className="vv-box vv-anim-float" />
      <circle cx="186" cy="93" r="2.2" fill="#fef3c7" className="vv-box vv-anim-float-delay" />
      <circle cx="162" cy="94" r="2" fill="#fef3c7" className="vv-box vv-anim-float" />

      {/* Heavy lid tilted slightly ajar */}
      <g transform="rotate(-9 92 88)">
        <path d="M 88 88 Q 148 68 206 88 Z" fill="#ef4444" stroke={INK} strokeWidth="2.4" />
        <rect x="140" y="70" width="16" height="6" rx="3" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Ordering, reservations, and payment
     ======================================================================== */

  'check (restaurant)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Open black leather restaurant check presenter folder */}
      <rect x="64" y="24" width="176" height="142" rx="10" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      <line x1="152" y1="24" x2="152" y2="166" stroke="#0f172a" strokeWidth="3" />

      {/* Left interior credit-card pocket with blue card peeking out */}
      <rect x="78" y="42" width="58" height="36" rx="5" fill="#3b82f6" stroke={INK} strokeWidth="2" />
      <rect x="84" y="50" width="12" height="9" rx="2" fill="#fbbf24" />
      <rect x="74" y="64" width="66" height="92" rx="4" fill="#334155" stroke="#475569" strokeWidth="1.6" />

      {/* Right interior itemized restaurant check slip */}
      <rect x="162" y="34" width="68" height="118" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
      {[52, 68, 84, 100].map((ly) => (
        <g key={ly}>
          <line x1="170" y1={ly} x2="204" y2={ly} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          <line x1="212" y1={ly} x2="222" y2={ly} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <line x1="168" y1="116" x2="224" y2="116" stroke={INK} strokeWidth="2" />
      <rect x="170" y="124" width="52" height="18" rx="4" fill="#fef3c7" />
      <text x="196" y="137" textAnchor="middle" fill={INK} fontSize="12" fontWeight="800">$38</text>
      {/* Corner pocket flap */}
      <polygon points="162,126 186,152 162,152" fill="#334155" stroke={INK} strokeWidth="1.8" />

      {/* Sleek pen resting diagonally across presenter */}
      <g transform="rotate(-26 152 108)">
        <rect x="116" y="104" width="84" height="7" rx="3.5" fill="#eab308" stroke={INK} strokeWidth="2" />
        <polygon points="116,104 106,107.5 116,111" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'dine in': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={118} ry={8} />
      {/* Cozy indoor restaurant dining arch & pendant light */}
      <path d="M 38 168 L 38 72 A 114 54 0 0 1 266 72 L 266 168 Z" fill="#fffbeb" stroke={INK} strokeWidth="2.5" />
      <line x1="152" y1="20" x2="152" y2="46" stroke={INK} strokeWidth="2.2" />
      <path d="M 134 56 Q 152 40 170 56 Z" fill="#f59e0b" stroke={INK} strokeWidth="2" />

      {/* "Stay inside" location pin pointing down at the indoor table */}
      <g className="vv-box vv-anim-bounce">
        <path d="M 152 94 C 140 80 138 66 152 66 C 166 66 164 80 152 94 Z" fill="#285bcc" stroke={INK} strokeWidth="2" />
        <circle cx="152" cy="75" r="3.5" fill="#ffffff" />
      </g>

      {/* Two happy diners seated across an indoor table */}
      <circle cx="88" cy="96" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 70 168 L 74 116 Q 88 110 102 116 L 106 168 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />

      <circle cx="216" cy="96" r="14" fill="#dfa378" stroke={INK} strokeWidth="2.2" />
      <path d="M 198 168 L 202 116 Q 216 110 230 116 L 234 168 Z" fill="#10b981" stroke={INK} strokeWidth="2.2" />

      {/* Set table between them */}
      <rect x="108" y="128" width="88" height="8" rx="3" fill="#85532c" stroke={INK} strokeWidth="2.2" />
      <line x1="152" y1="136" x2="152" y2="168" stroke="#85532c" strokeWidth="5" />
      <ellipse cx="128" cy="126" rx="14" ry="4" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <ellipse cx="176" cy="126" rx="14" ry="4" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <SteamPlume x={128} y={118} h={12} />
      <SteamPlume x={176} y={118} h={12} delay />
    </VocabSvgCanvas>
  ),

  'make a reservation': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={74} cy={166} rx={42} ry={7} />
      <GroundShadow cx={222} cy={166} rx={58} ry={7} />

      {/* Smartphone calling / booking ahead on left */}
      <circle cx="74" cy="96" r="38" fill="none" stroke="#3b82f6" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <rect x="46" y="42" width="56" height="108" rx="10" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <rect x="52" y="54" width="44" height="82" rx="4" fill="#ffffff" />
      {/* Phone handset icon on screen */}
      <path d="M 66 80 C 64 94 74 106 84 104 L 88 98 L 82 94 L 79 97 C 74 95 71 90 70 86 L 74 83 L 70 76 Z" fill="#285bcc" />

      {/* Action arrow booking the table */}
      <DirectionArrow x1={114} y1={96} x2={156} y2={96} color="#285bcc" width={3.4} head={8} />

      {/* Calendar + dining table card confirmed with green checkmark */}
      <rect x="166" y="42" width="112" height="108" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="166" y="42" width="112" height="24" rx="12" fill="#285bcc" />
      <rect x="166" y="54" width="112" height="12" fill="#285bcc" />
      {/* Mini set table inside booking card */}
      <ellipse cx="222" cy="108" rx="32" ry="9" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <line x1="222" y1="117" x2="222" y2="138" stroke={INK} strokeWidth="3.2" />
      <line x1="208" y1="138" x2="236" y2="138" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* Green confirmation badge */}
      <circle cx="266" cy="52" r="14" fill="#16a34a" stroke="#ffffff" strokeWidth="2.4" />
      <path d="M 260 52 L 264 56 L 272 47" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'napkin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={164} rx={84} ry={9} />
      {/* Edge of white dinner plate & gleaming silver fork on right */}
      <circle cx="268" cy="106" r="58" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <circle cx="268" cy="106" r="42" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="192" y1="74" x2="192" y2="148" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 186 52 V 70 Q 192 76 198 70 V 52 M 192 52 V 70" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />

      {/* Crisp diamond-folded coral linen cloth napkin in gold napkin ring */}
      <polygon points="116,32 168,84 116,158 64,96" fill="#fda4af" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="116,44 156,84 116,144 76,96" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="4 3" />
      {/* Layered fold flap */}
      <polygon points="116,32 146,84 116,112 86,84" fill="#fb7185" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Polished gold napkin ring cinching waist */}
      <rect x="92" y="88" width="48" height="16" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      <line x1="98" y1="93" x2="132" y2="93" stroke="#fef9c3" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'order': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={112} ry={8} />
      {/* Seated diner holding open menu on left */}
      <circle cx="76" cy="76" r="18" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <circle cx="82" cy="74" r="2.5" fill={INK} />
      <path d="M 78 83 Q 84 87 88 83" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 50 164 L 56 106 Q 76 98 96 106 L 102 164 Z" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      {/* Small open menu held in diner's sleeve & hand */}
      <polygon points="88,116 126,108 126,144 88,150" fill="#7f1d1d" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 68 124 Q 76 138 94 134" fill="none" stroke={INK} strokeWidth="11.5" strokeLinecap="round" />
      <path d="M 68 124 Q 76 138 94 134" fill="none" stroke="#3b82f6" strokeWidth="7" strokeLinecap="round" />
      <circle cx="96" cy="133" r="5" fill="#fbd3b4" stroke={INK} strokeWidth="1.9" />

      {/* Speech bubble with steaming dish selection floating toward server */}
      <g className="vv-box vv-anim-float">
        <rect x="116" y="32" width="72" height="48" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <polygon points="126,80 112,90 138,80" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="127" y1="80" x2="137" y2="80" stroke="#ffffff" strokeWidth="3" />
        <ellipse cx="152" cy="64" rx="20" ry="7" fill="#fb923c" stroke={INK} strokeWidth="1.8" />
        <path d="M 136 62 A 16 12 0 0 1 168 62 Z" fill="#fde047" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Server on right writing down the selection on order pad */}
      <circle cx="228" cy="74" r="18" fill="#dfa378" stroke={INK} strokeWidth="2.4" />
      <circle cx="222" cy="72" r="2.5" fill={INK} />
      <path d="M 204 164 L 210 104 Q 228 96 246 104 L 252 164 Z" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      {/* Server's supporting sleeve & hand holding order pad */}
      <path d="M 210 130 Q 196 142 186 134" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <path d="M 210 130 Q 196 142 186 134" fill="none" stroke="#334155" strokeWidth="6.5" strokeLinecap="round" />
      <rect x="180" y="108" width="28" height="36" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <line x1="186" y1="118" x2="202" y2="118" stroke="#64748b" strokeWidth="2" />
      <line x1="186" y1="126" x2="200" y2="126" stroke="#64748b" strokeWidth="2" />
      <circle cx="184" cy="133" r="4.8" fill="#dfa378" stroke={INK} strokeWidth="1.8" />
      {/* Animated writing arm, hand & yellow pencil jotting */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '218px 118px' }}>
        <path d="M 220 118 L 207 112" fill="none" stroke={INK} strokeWidth="10.5" strokeLinecap="round" />
        <path d="M 220 118 L 207 112" fill="none" stroke="#334155" strokeWidth="6.2" strokeLinecap="round" />
        <line x1="194" y1="126" x2="212" y2="106" stroke="#eab308" strokeWidth="4" strokeLinecap="round" />
        <circle cx="206" cy="112" r="4.8" fill="#dfa378" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'pay separately': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Clear vertical separation divider down center */}
      <line x1="152" y1="22" x2="152" y2="170" stroke="#94a3b8" strokeWidth="2.6" strokeDasharray="6 5" />

      {/* Person 1's own check + blue payment card on left */}
      <g className="vv-box vv-anim-float">
        <rect x="34" y="36" width="84" height="68" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <line x1="48" y1="54" x2="96" y2="54" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="48" y1="66" x2="86" y2="66" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <text x="76" y="90" textAnchor="middle" fill={INK} fontSize="14" fontWeight="800">$14</text>

        <rect x="40" y="116" width="72" height="44" rx="7" fill="#285bcc" stroke={INK} strokeWidth="2.3" />
        <rect x="50" y="128" width="13" height="10" rx="2" fill="#fbbf24" />
        <circle cx="104" cy="36" r="11" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
        <path d="M 99 36 L 103 40 L 109 32" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Person 2's own distinct check + emerald payment card on right */}
      <g className="vv-box vv-anim-float-delay">
        <rect x="186" y="36" width="84" height="68" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <line x1="200" y1="54" x2="250" y2="54" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="200" y1="66" x2="238" y2="66" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <text x="228" y="90" textAnchor="middle" fill={INK} fontSize="14" fontWeight="800">$19</text>

        <rect x="192" y="116" width="72" height="44" rx="7" fill="#0d9488" stroke={INK} strokeWidth="2.3" />
        <rect x="202" y="128" width="13" height="10" rx="2" fill="#fbbf24" />
        <circle cx="256" cy="36" r="11" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
        <path d="M 251 36 L 255 40 L 261 32" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'receipt': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={78} ry={8} />
      {/* POS printer slot at bottom */}
      <rect x="78" y="142" width="148" height="26" rx="8" fill="#334155" stroke={INK} strokeWidth="2.5" />
      <line x1="94" y1="148" x2="210" y2="148" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />

      {/* Printed thermal paper receipt with serrated zig-zag top edge */}
      <path
        d="M 98 148 L 98 26 L 107 33 L 116 26 L 125 33 L 134 26 L 143 33 L 152 26 L 161 33 L 170 26 L 179 33 L 188 26 L 197 33 L 206 26 L 206 148 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Paid checkmark badge at top of receipt */}
      <circle cx="152" cy="52" r="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <path d="M 147 52 L 151 56 L 158 48" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Itemized lines & barcode at bottom */}
      {[74, 88, 102].map((ly) => (
        <g key={ly}>
          <line x1="112" y1={ly} x2="168" y2={ly} stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="178" y1={ly} x2="192" y2={ly} stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
      <line x1="110" y1="114" x2="194" y2="114" stroke={INK} strokeWidth="1.8" strokeDasharray="3 3" />
      {[114, 120, 124, 131, 136, 142, 149, 154, 160, 167, 172, 179, 184, 190].map((bx, i) => (
        <line key={bx} x1={bx} y1="122" x2={bx} y2="138" stroke={INK} strokeWidth={i % 3 === 0 ? 2.4 : 1.3} />
      ))}
    </VocabSvgCanvas>
  ),

  'reservation': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={116} ry={9} />
      {/* White-tablecloth dining table */}
      <path d="M 34 128 L 270 128 L 284 166 L 20 166 Z" fill="#ffffff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />

      {/* Wine glasses & cutlery waiting on the held table */}
      <path d="M 56 84 L 78 84 Q 80 108 67 108 Q 54 108 56 84 Z" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <line x1="67" y1="108" x2="67" y2="132" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="67" cy="133" rx="11" ry="3" fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />

      <path d="M 226 84 L 248 84 Q 250 108 237 108 Q 224 108 226 84 Z" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <line x1="237" y1="108" x2="237" y2="132" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="237" cy="133" rx="11" ry="3" fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />

      {/* Tent-style folded table card holding the table for 7:30 */}
      <polygon points="186,62 204,136 178,144" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="100,62 186,62 178,144 92,144" fill="#fffbeb" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="102" y="72" width="74" height="6" fill="#eab308" />
      {/* Lock + booked time 7:30 on tent card */}
      <circle cx="140" cy="96" r="10" fill="#285bcc" />
      <path d="M 136 96 L 139 99 L 145 92" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <text x="139" y="128" textAnchor="middle" fill={INK} fontSize="18" fontWeight="800">7:30</text>
    </VocabSvgCanvas>
  ),

  'service charge': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={142} cy={170} rx={82} ry={8} />
      {/* Bill slip */}
      <rect x="64" y="22" width="148" height="144" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Normal meal rows (muted) */}
      {[46, 66, 86].map((ly) => (
        <g key={ly}>
          <line x1="82" y1={ly} x2="156" y2={ly} stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          <line x1="172" y1={ly} x2="194" y2={ly} stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}

      {/* Spotlighted added +10% fee row */}
      <rect x="74" y="104" width="128" height="28" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="2.3" />
      {/* Tiny cloche/server icon inside the highlighted fee row */}
      <path d="M 84 122 A 10 8 0 0 1 104 122 Z" fill="#f59e0b" stroke={INK} strokeWidth="1.7" />
      <line x1="82" y1="123" x2="106" y2="123" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <text x="168" y="123" textAnchor="middle" fill="#b45309" fontSize="14" fontWeight="800">+10%</text>

      <line x1="82" y1="146" x2="194" y2="146" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />

      {/* Focal pointer arrow calling out the added percentage line */}
      <DirectionArrow x1={256} y1={118} x2={210} y2={118} color="#285bcc" width={3.4} head={8} className="vv-box vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'split the check / split the bill': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Top total bill ($40) */}
      <rect x="106" y="18" width="92" height="54" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <line x1="120" y1="34" x2="184" y2="34" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      <text x="152" y="58" textAnchor="middle" fill={INK} fontSize="16" fontWeight="800">$40</text>
      {/* Dashed split line down the middle */}
      <line x1="152" y1="18" x2="152" y2="72" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="4 3" />

      {/* Division badge & two branching arrows */}
      <circle cx="152" cy="92" r="13" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <text x="152" y="97" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">÷2</text>
      <DirectionArrow x1={136} y1={96} x2={88} y2={118} color="#285bcc" width={3} head={7} />
      <DirectionArrow x1={168} y1={96} x2={216} y2={118} color="#285bcc" width={3} head={7} />

      {/* Two equal $20 halves below */}
      <rect x="44" y="122" width="76" height="48" rx="8" fill="#dbeafe" stroke={INK} strokeWidth="2.3" />
      <text x="82" y="152" textAnchor="middle" fill="#1e3a8a" fontSize="16" fontWeight="800">$20</text>

      <rect x="184" y="122" width="76" height="48" rx="8" fill="#dbeafe" stroke={INK} strokeWidth="2.3" />
      <text x="222" y="152" textAnchor="middle" fill="#1e3a8a" fontSize="16" fontWeight="800">$20</text>
    </VocabSvgCanvas>
  ),

  'take out': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={118} ry={8} />
      {/* Restaurant storefront doorway on left */}
      <rect x="24" y="26" width="108" height="142" rx="6" fill="#fffbeb" stroke={INK} strokeWidth="2.4" />
      <path d="M 20 26 L 136 26 L 136 44 L 20 44 Z" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <rect x="48" y="64" width="60" height="104" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />

      {/* Bold outward exit arrow */}
      <DirectionArrow x1={124} y1={92} x2={176} y2={92} color="#285bcc" width={3.6} head={9} />

      {/* Person walking AWAY / OUTWARD carrying packaged food bag */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="216" cy="58" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
        <circle cx="222" cy="56" r="2.2" fill={INK} />
        <path d="M 204 122 L 208 78 Q 216 74 226 78 L 230 122 Z" fill="#285bcc" stroke={INK} strokeWidth="2.3" />
        {/* Walking legs */}
        <line x1="212" y1="122" x2="198" y2="164" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <line x1="222" y1="122" x2="238" y2="164" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        {/* Extended arm carrying kraft food bag */}
        <line x1="224" y1="90" x2="252" y2="98" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
        <path d="M 248 98 V 90 A 6 6 0 0 1 260 90 V 98" fill="none" stroke="#85532c" strokeWidth="2.2" />
        <rect x="240" y="98" width="28" height="34" rx="3" fill="#d99b66" stroke={INK} strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'takeout': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={168} rx={112} ry={9} />
      {/* Kraft paper carry bag in back-left */}
      <path d="M 80 56 V 42 A 12 12 0 0 1 104 42 V 56" fill="none" stroke="#85532c" strokeWidth="2.8" />
      <polygon points="56,56 128,56 132,154 52,154" fill="#d99b66" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="56" y1="70" x2="128" y2="70" stroke="#b47b4c" strokeWidth="2" />

      {/* Lidded soup cup on right */}
      <polygon points="200,98 248,98 242,154 206,154" fill="#fef3c7" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="196" y="90" width="56" height="10" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <SteamPlume x={224} y={84} h={16} />

      {/* Iconic folded white paper takeout carton with wire handle in front-center */}
      <SteamPlume x={162} y={66} h={16} delay />
      <path d="M 128 92 C 132 62 192 62 196 92" fill="none" stroke="#64748b" strokeWidth="2.2" />
      <polygon points="122,88 202,88 192,158 132,158" fill="#ffffff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="122,88 162,102 202,88 188,78 136,78" fill="#f8fafc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Red decorative geometric stripes on carton */}
      <rect x="136" y="114" width="52" height="6" rx="2" fill="#ef4444" />
      <rect x="142" y="126" width="40" height="5" rx="2" fill="#ef4444" />

      {/* Sealed wooden chopsticks resting in foreground */}
      <rect x="92" y="156" width="120" height="9" rx="3" fill="#fde68a" stroke={INK} strokeWidth="2" />
      <rect x="92" y="156" width="28" height="9" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'tip': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={164} rx={104} ry={9} />
      {/* Appreciative sparkle & warm heart above gratuity */}
      <StarFourPoint cx={216} cy={52} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 152 62 C 138 50 140 36 148 36 C 152 36 152 41 152 42 C 152 41 152 36 156 36 C 164 36 166 50 152 62 Z"
          fill="#fb7185"
          stroke={INK}
          strokeWidth="2"
        />
      </g>

      {/* Finished espresso cup on left of tabletop */}
      <ellipse cx="78" cy="134" rx="28" ry="8" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <path d="M 62 106 L 94 106 L 90 132 L 66 132 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <path d="M 94 112 C 102 112 102 124 91 124" fill="none" stroke={INK} strokeWidth="2.2" />

      {/* Small tip tray holding folded green banknote + gleaming gold coins */}
      <ellipse cx="176" cy="142" rx="64" ry="20" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="176" cy="142" rx="50" ry="14" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.6" />

      {/* Green banknote */}
      <polygon points="132,136 196,120 212,142 148,156" fill="#4ade80" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="172" cy="138" r="9" fill="#bbf7d0" stroke="#15803d" strokeWidth="1.8" />
      <text x="172" y="142" textAnchor="middle" fill="#14532d" fontSize="11" fontWeight="800">$</text>

      {/* Gold coins (one dropping gently onto stack) */}
      <ellipse cx="204" cy="142" rx="13" ry="6" fill="#eab308" stroke={INK} strokeWidth="2" />
      <ellipse cx="204" cy="136" rx="13" ry="6" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="204" cy="102" r="12" fill="#fde047" stroke={INK} strokeWidth="2.2" />
        <text x="204" y="106" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="800">$</text>
      </g>
    </VocabSvgCanvas>
  ),
}

export const LESSON_VECTORS = previousLessonVectors
export default LESSON_VECTORS
