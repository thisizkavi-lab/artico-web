import React from 'react'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 39: Working (35 terms)
   Geometric & Animated Vector Illustrations (viewBox="0 0 304 192")
   ========================================================================== */

function Briefcase({ x, y, scale = 1, fill = '#b47b4c', clasp = '#fbbf24' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M -8 -12 L -8 -16 A 3 3 0 0 1 -5 -19 L 5 -19 A 3 3 0 0 1 8 -16 L 8 -12"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect x="-18" y="-12" width="36" height="25" rx="4.5" fill={fill} stroke="#1e2f47" strokeWidth="2.2" />
      <path d="M -18 -2 L 18 -2" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="-4" y="-5" width="8" height="6" rx="1.5" fill={clasp} stroke="#1e2f47" strokeWidth="1.6" />
    </g>
  )
}

function GearIcon({ cx, cy, r = 18, teeth = 8, fill = '#3b82f6', holeFill = '#ffffff', className = '' }) {
  const outer = r + 4.5
  return (
    <g
      className={className ? `vv-pivot ${className}` : undefined}
      style={className ? { transformOrigin: `${cx}px ${cy}px` } : undefined}
    >
      {Array.from({ length: teeth }, (_, i) => {
        const deg = (i * 360) / teeth
        return (
          <rect
            key={i}
            x={cx - 3.6}
            y={cy - outer}
            width="7.2"
            height={outer * 2}
            rx="2"
            fill={fill}
            stroke="#1e2f47"
            strokeWidth="1.8"
            transform={`rotate(${deg} ${cx} ${cy})`}
          />
        )
      })}
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx={cx} cy={cy} r={r * 0.42} fill={holeFill} stroke="#1e2f47" strokeWidth="2" />
    </g>
  )
}

function PersonHead({ cx, cy, r = 11, skin = '#fbd3b4', hair = '#1e2f47', mood = 'smile' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={skin} stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d={`M ${cx - r} ${cy - 1} A ${r} ${r} 0 0 1 ${cx + r} ${cy - 1} Q ${cx + r * 0.4} ${cy - r * 0.55} ${cx - r * 0.3} ${cy - r * 0.45} Q ${cx - r * 0.8} ${cy - r * 0.4} ${cx - r} ${cy - 1} Z`}
        fill={hair}
      />
      <circle cx={cx - r * 0.32} cy={cy + 1} r="1.4" fill="#1e2f47" />
      <circle cx={cx + r * 0.32} cy={cy + 1} r="1.4" fill="#1e2f47" />
      {mood === 'smile' && (
        <path
          d={`M ${cx - 3.5} ${cy + 4.5} Q ${cx} ${cy + 7.5} ${cx + 3.5} ${cy + 4.5}`}
          fill="none"
          stroke="#1e2f47"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      )}
      {mood === 'sad' && (
        <path
          d={`M ${cx - 3.5} ${cy + 6.5} Q ${cx} ${cy + 3.5} ${cx + 3.5} ${cy + 6.5}`}
          fill="none"
          stroke="#1e2f47"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      )}
      {mood === 'stern' && (
        <line
          x1={cx - 3.8}
          y1={cy + 5.2}
          x2={cx + 3.8}
          y2={cy + 5.2}
          stroke="#1e2f47"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
      {mood === 'shock' && (
        <ellipse cx={cx} cy={cy + 5.5} rx="2.4" ry="3" fill="#1e2f47" />
      )}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Careers and job progression (9 terms)
     ======================================================================== */
  'bottom of the career ladder': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-col`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#eff6ff" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect x="112" y="14" width="90" height="158" rx="14" fill={`url(#${uid}-col)`} />
      <GroundShadow cx={146} cy={172} rx={86} ry={8} />

      {/* Distant golden star at the very top */}
      <StarFourPoint cx={157} cy={22} r={9} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Tall corporate ladder */}
      <line x1="126" y1="168" x2="140" y2="34" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      <line x1="174" y1="168" x2="176" y2="34" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      {[46, 72, 98, 124].map((ry, i) => {
        const lx = 139 - i * 3
        const rx = 175
        return (
          <line
            key={ry}
            x1={lx}
            y1={ry}
            x2={rx}
            y2={ry}
            stroke="#b47b4c"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        )
      })}

      {/* Highlighted BOTTOM rung with pulse ring */}
      <circle cx="151" cy="150" r="24" fill="none" stroke="#f59e0b" strokeWidth="2.5" className="vv-box vv-anim-pulse-ring" />
      <rect x="124" y="146" width="53" height="8" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Entry-level worker standing at the bottom rung */}
      <g>
        <line x1="78" y1="142" x2="74" y2="168" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 90 142 L 106 150 L 124 150" fill="none" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="70" y="110" width="26" height="34" rx="8" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="83,114 80,128 83,132 86,128" fill="#ef4444" />
        {/* Left arm holding briefcase + right arm reaching ladder */}
        <path d="M 72 118 L 62 130" stroke="#1e2f47" strokeWidth="8.5" strokeLinecap="round" fill="none" />
        <path d="M 72 118 L 62 130" stroke="#3b82f6" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M 94 118 L 122 134" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M 94 118 L 122 134" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="123" cy="134" r="4" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
        <PersonHead cx={83} cy={95} r={11} mood="smile" />
        <Briefcase x={60} y={142} scale={0.72} />
        <circle cx="60" cy="131" r="3.6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
      </g>

      {/* Bright focal pointer arrow pointing directly at the bottom rung */}
      <g className="vv-box vv-anim-wave">
        <DirectionArrow x1={246} y1={150} x2={188} y2={150} color="#ef4444" width={4} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  'career path': (uid) => (
    <VocabSvgCanvas bg="#eef6ff">
      <defs>
        <linearGradient id={`${uid}-road`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#285bcc" />
        </linearGradient>
      </defs>
      {/* Layered soft hills */}
      <path d="M 0 132 Q 86 98 178 118 T 304 92 L 304 192 L 0 192 Z" fill="#dbeafe" />
      <path d="M 0 154 Q 108 128 212 146 T 304 130 L 304 192 L 0 192 Z" fill="#bfdbfe" />

      {/* Winding S-curve career path */}
      <path
        d="M 42 174 C 48 136, 126 146, 138 112 C 150 78, 224 88, 242 46"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="24"
        strokeLinecap="round"
      />
      <path
        d="M 42 174 C 48 136, 126 146, 138 112 C 150 78, 224 88, 242 46"
        fill="none"
        stroke={`url(#${uid}-road)`}
        strokeWidth="19"
        strokeLinecap="round"
      />
      <path
        d="M 42 174 C 48 136, 126 146, 138 112 C 150 78, 224 88, 242 46"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />

      {/* Milestone 1: Entry badge */}
      <circle cx="58" cy="154" r="15" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
      <Briefcase x={58} y={158} scale={0.52} />

      {/* Milestone 2: Mid-career laptop */}
      <circle cx="138" cy="112" r="15" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
      <rect x="129" y="104" width="18" height="12" rx="2" fill="#38bdf8" stroke="#1e2f47" strokeWidth="1.8" />
      <line x1="126" y1="118" x2="150" y2="118" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />

      {/* Milestone 3: Summit goal flag */}
      <circle cx="242" cy="46" r="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.8" />
      <line x1="238" y1="54" x2="238" y2="24" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 238 25 L 258 31 L 238 38 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" className="vv-box vv-anim-wave" />
      <StarFourPoint cx={268} cy={26} r={7} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Animated progression arrow along path */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={164} y1={94} x2={198} y2={76} color="#fbbf24" width={4} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  'dead-end job': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Corridor floor */}
      <polygon points="0,152 204,152 204,192 0,192" fill="#dbe5f2" />
      <line x1="0" y1="152" x2="204" y2="152" stroke="#1e2f47" strokeWidth="2.4" />
      <GroundShadow cx={112} cy={168} rx={58} ry={7} />

      {/* Massive impenetrable brick wall blocking progress */}
      <rect x="202" y="18" width="76" height="156" rx="4" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.6" />
      {[38, 58, 78, 98, 118, 138, 158].map((by, idx) => (
        <g key={by}>
          <line x1="202" y1={by} x2="278" y2={by} stroke="#fecaca" strokeWidth="2" />
          <line
            x1={idx % 2 === 0 ? 236 : 252}
            y1={by - 20}
            x2={idx % 2 === 0 ? 236 : 252}
            y2={by}
            stroke="#fecaca"
            strokeWidth="2"
          />
        </g>
      ))}

      {/* Geometric T-bar Dead-End diamond sign on the wall */}
      <polygon points="240,56 264,80 240,104 216,80" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="240" y1="94" x2="240" y2="74" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="229" y1="73" x2="251" y2="73" stroke="#ef4444" strokeWidth="4.6" strokeLinecap="round" />

      {/* Blocked arrow hitting vertical stop bar */}
      <line x1="142" y1="114" x2="188" y2="114" stroke="#64748b" strokeWidth="3.2" strokeDasharray="5 4" strokeLinecap="round" />
      <line x1="190" y1="100" x2="190" y2="128" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />

      {/* Stuck worker with slumped shoulders and briefcase */}
      <g>
        <line x1="94" y1="138" x2="90" y2="168" stroke="#1e2f47" strokeWidth="4.8" strokeLinecap="round" />
        <line x1="108" y1="138" x2="112" y2="168" stroke="#1e2f47" strokeWidth="4.8" strokeLinecap="round" />
        <path d="M 86 104 Q 102 100 114 106 L 116 140 L 86 140 Z" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="102,106 99,122 102,126 105,122" fill="#1e2f47" />
        <line x1="92" y1="112" x2="80" y2="136" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        <PersonHead cx={104} cy={88} r={11.5} mood="sad" />
        <Briefcase x={78} y={148} scale={0.78} fill="#78350f" />
        {/* Animated sweat drop */}
        <path d="M 124 76 Q 128 83 124 86 Q 120 83 124 76 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.4" className="vv-anim-drip" />
      </g>
    </VocabSvgCanvas>
  ),

  'get ahead': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Three parallel career track lanes */}
      <rect x="20" y="42" width="264" height="114" rx="14" fill="#e8f1fc" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="24" y1="80" x2="280" y2="80" stroke="#ffffff" strokeWidth="2.4" strokeDasharray="7 5" />
      <line x1="24" y1="118" x2="280" y2="118" stroke="#ffffff" strokeWidth="2.4" strokeDasharray="7 5" />
      <line x1="162" y1="42" x2="162" y2="156" stroke="#93c5fd" strokeWidth="2" strokeDasharray="4 4" />

      {/* Background runner 1 (top lane, slower) */}
      <g opacity="0.72">
        <circle cx="76" cy="54" r="7.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="68" y="62" width="16" height="15" rx="5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Background runner 2 (bottom lane, mid) */}
      <g opacity="0.78">
        <circle cx="108" cy="128" r="7.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="100" y="136" width="16" height="15" rx="5" fill="#64748b" stroke="#1e2f47" strokeWidth="1.8" />
      </g>

      {/* Protagonist surging decisively into the lead (middle lane) */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="142" y1="96" x2="172" y2="96" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="150" y1="104" x2="176" y2="104" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
        {/* Legs in stride */}
        <path d="M 192 108 L 178 118" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M 198 108 L 214 116" stroke="#1e2f47" strokeWidth="4.2" strokeLinecap="round" />
        {/* Leaning royal blue suit torso */}
        <path d="M 186 84 L 206 84 L 202 109 L 184 109 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Flying red tie */}
        <path d="M 196 86 L 180 91 L 184 95 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.4" />
        {/* Forward arm carrying briefcase */}
        <path d="M 204 90 L 218 89" stroke="#1e2f47" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M 204 90 L 218 89" stroke="#285bcc" strokeWidth="4.2" strokeLinecap="round" fill="none" />
        <PersonHead cx={200} cy={72} r={9.5} mood="smile" />
        <Briefcase x={218} y={98} scale={0.58} />
        <circle cx="218" cy="89" r="3.2" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.5" />
        <DirectionArrow x1={232} y1={96} x2={266} y2={96} color="#f59e0b" width={4} head={9} />
      </g>
      <StarFourPoint cx={258} cy={66} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'hold a position': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Framed credentials on office wall */}
      <rect x="44" y="28" width="42" height="32" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <line x1="52" y1="38" x2="78" y2="38" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="52" y1="46" x2="72" y2="46" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="76" cy="50" r="4" fill="#f59e0b" />

      <rect x="218" y="28" width="42" height="32" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <rect x="233" y="34" width="12" height="8" rx="2" fill="#285bcc" />
      <line x1="239" y1="42" x2="239" y2="47" stroke="#64748b" strokeWidth="1.8" />
      <rect x="225" y="47" width="10" height="7" rx="1.5" fill="#93c5fd" />
      <rect x="243" y="47" width="10" height="7" rx="1.5" fill="#93c5fd" />

      <GroundShadow cx={152} cy={172} rx={98} ry={8} />

      {/* High-back executive leather chair */}
      <rect x="118" y="40" width="68" height="78" rx="14" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="124" y="46" width="56" height="64" rx="10" fill="#475569" />

      {/* Confident figure occupying official post */}
      <path d="M 122 118 C 122 92, 182 92, 182 118 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="152,96 144,118 160,118" fill="#ffffff" />
      <polygon points="152,98 149,112 152,117 155,112" fill="#ef4444" />
      {/* Gold lapel badge */}
      <circle cx="166" cy="106" r="4.2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.4" />
      <PersonHead cx={152} cy={74} r={14} mood="smile" />

      {/* Executive desk with official brass nameplate */}
      <rect x="64" y="118" width="176" height="50" rx="8" fill="#9a5b32" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="58" y="114" width="188" height="10" rx="5" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Brass title plaque */}
      <rect x="108" y="134" width="88" height="22" rx="4" fill="#fef08a" stroke="#b45309" strokeWidth="2.2" />
      <polygon points="122,140 124,144 128,145 125,148 126,152 122,150 118,152 119,148 116,145 120,144" fill="#d97706" />
      <line x1="135" y1="142" x2="184" y2="142" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
      <line x1="135" y1="149" x2="172" y2="149" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" />

      <StarFourPoint cx={206} cy={98} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'promote': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={108} ry={8} />

      {/* 3 ascending corporate podium tiers */}
      <rect x="44" y="136" width="66" height="32" rx="4" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="110" y="104" width="66" height="64" rx="4" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="176" y="68" width="76" height="100" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="176" y="68" width="76" height="10" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />

      {/* Curved upward promotion arrow from step 2 to step 3 */}
      <path d="M 82 118 Q 112 66 164 56" fill="none" stroke="#16a34a" strokeWidth="3.5" strokeDasharray="5 4" strokeLinecap="round" />
      <DirectionArrow x1={150} y1={60} x2={168} y2={54} color="#16a34a" width={3.8} head={9} />

      {/* Double rank-up golden chevrons on front of top step */}
      <path d="M 202 114 L 214 102 L 226 114" fill="none" stroke="#fef08a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 202 128 L 214 116 L 226 128" fill="none" stroke="#fef08a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Employee celebrating atop top podium */}
      <g className="vv-box vv-anim-bounce">
        <path d="M 200 48 L 186 34" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" fill="none" />
        <path d="M 200 48 L 186 34" stroke="#ffffff" strokeWidth="5.2" strokeLinecap="round" fill="none" />
        <path d="M 228 48 L 242 34" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" fill="none" />
        <path d="M 228 48 L 242 34" stroke="#ffffff" strokeWidth="5.2" strokeLinecap="round" fill="none" />
        <circle cx="185" cy="33" r="4" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
        <circle cx="243" cy="33" r="4" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="200" y="42" width="28" height="26" rx="7" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="214,45 211,59 214,64 217,59" fill="#f59e0b" />
        <PersonHead cx={214} cy={28} r={10.5} mood="smile" />
      </g>

      <StarFourPoint cx={254} cy={26} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={180} cy={24} r={6} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'set your sights on something': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Translucent sightline cone */}
      <polygon points="106,96 228,28 228,104" fill="#fbbf24" opacity="0.16" />
      <line x1="108" y1="92" x2="226" y2="42" stroke="#285bcc" strokeWidth="2" strokeDasharray="6 5" strokeLinecap="round" />
      <line x1="108" y1="100" x2="226" y2="90" stroke="#285bcc" strokeWidth="2" strokeDasharray="6 5" strokeLinecap="round" />

      {/* Target crosshair reticle around golden career goal */}
      <g>
        <circle cx="228" cy="66" r="38" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />
        <circle cx="228" cy="66" r="28" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="228" cy="66" r="36" fill="none" stroke="#ef4444" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
        {/* Reticle ticks */}
        <line x1="228" y1="20" x2="228" y2="34" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="228" y1="98" x2="228" y2="112" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="182" y1="66" x2="196" y2="66" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="260" y1="66" x2="274" y2="66" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />

        {/* Golden trophy inside target */}
        <path d="M 216 52 L 240 52 L 236 70 A 8 8 0 0 1 220 70 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <line x1="228" y1="74" x2="228" y2="82" stroke="#1e2f47" strokeWidth="3" />
        <rect x="219" y="82" width="18" height="5" rx="2" fill="#b45309" stroke="#1e2f47" strokeWidth="1.8" />
        <StarFourPoint cx={228} cy={61} r={5} fill="#ffffff" className="vv-anim-twinkle" />
      </g>

      {/* Focused professional looking through binoculars on the left */}
      <GroundShadow cx={72} cy={170} rx={36} ry={6} />
      <g>
        <rect x="54" y="114" width="34" height="52" rx="10" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        <PersonHead cx={71} cy={96} r={14} mood="smile" />
        {/* Arms holding binoculars */}
        <path d="M 66 126 L 92 102" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 66 126 L 92 102" stroke="#3b82f6" strokeWidth="6.8" strokeLinecap="round" fill="none" />
        {/* Sleek dark binoculars */}
        <g transform="translate(80, 92) rotate(-14)">
          <rect x="0" y="-5" width="28" height="11" rx="3" fill="#1e2f47" />
          <rect x="24" y="-7" width="8" height="15" rx="2" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'step down': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={108} ry={8} />

      {/* Descending stairs from left leadership podium down to right */}
      <rect x="42" y="72" width="74" height="96" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="42" y="72" width="74" height="9" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <rect x="116" y="104" width="58" height="64" rx="4" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="174" y="136" width="62" height="32" rx="4" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Relinquished golden crown resting on cushion atop podium */}
      <rect x="58" y="62" width="42" height="10" rx="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <polygon
        points="64,62 64,44 73,52 79,41 85,52 94,44 94,62"
        fill="#fbbf24"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Curved downward-right arrow */}
      <path d="M 108 42 Q 168 42 204 94" fill="none" stroke="#f59e0b" strokeWidth="3.2" strokeDasharray="5 4" strokeLinecap="round" />
      <DirectionArrow x1={194} y1={78} x2={206} y2={96} color="#f59e0b" width={3.6} head={9} />

      {/* Former leader stepping gracefully down the steps */}
      <g className="vv-box vv-anim-slide-down">
        <line x1="144" y1="100" x2="140" y2="122" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="156" y1="100" x2="168" y2="124" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="136" y="70" width="26" height="32" rx="8" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="149,74 146,88 149,92 152,88" fill="#38bdf8" />
        <path d="M 136 78 L 122 68" stroke="#1e2f47" strokeWidth="8.5" strokeLinecap="round" fill="none" />
        <path d="M 136 78 L 122 68" stroke="#475569" strokeWidth="4.4" strokeLinecap="round" fill="none" />
        <circle cx="121" cy="67" r="3.6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.5" />
        <PersonHead cx={149} cy={56} r={10.5} hair="#64748b" mood="smile" />
      </g>
    </VocabSvgCanvas>
  ),

  'take off': (uid) => (
    <VocabSvgCanvas bg="#eaf3ff">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bfdbfe" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />

      {/* Runway baseline and skyrocketing trajectory curve */}
      <line x1="24" y1="162" x2="280" y2="162" stroke="#cbd5e1" strokeWidth="2.4" />
      <path
        d="M 34 156 L 98 154 Q 158 150 212 62"
        fill="none"
        stroke="#285bcc"
        strokeWidth="4"
        strokeDasharray="7 5"
        strokeLinecap="round"
      />

      {/* Launch puff clouds */}
      <circle cx="114" cy="154" r="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
      <circle cx="132" cy="150" r="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
      <circle cx="150" cy="155" r="11" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />

      {/* Twinkling sky stars */}
      <StarFourPoint cx={86} cy={44} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={88} r={6.5} fill="#f59e0b" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={162} cy={30} r={6} fill="#fbbf24" className="vv-anim-twinkle-3" />

      {/* Ascending career rocket with briefcase badge */}
      <g className="vv-box vv-anim-slide-up">
        <g transform="translate(216, 66) rotate(32)">
          {/* Exhaust flame */}
          <path
            d="M -9 30 Q 0 58 9 30 Z"
            fill="#f97316"
            stroke="#ea580c"
            strokeWidth="1.8"
            className="vv-box vv-anim-flame"
          />
          <path d="M -5 30 Q 0 46 5 30 Z" fill="#fef08a" />
          {/* Fins */}
          <polygon points="-14,16 -26,30 -12,28" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="14,16 26,30 12,28" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
          {/* Rocket body */}
          <path
            d="M 0 -36 C 16 -18, 16 12, 12 28 L -12 28 C -16 12, -16 -18, 0 -36 Z"
            fill="#ffffff"
            stroke="#1e2f47"
            strokeWidth="2.4"
          />
          <path d="M 0 -36 C 8 -26, 11 -18, 12 -12 L -12 -12 C -11 -18, -8 -26, 0 -36 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
          {/* Briefcase emblem on fuselage */}
          <Briefcase x={0} y={8} scale={0.48} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Hiring and leaving (11 terms)
     ======================================================================== */
  'apply': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={224} cy={168} rx={44} ry={7} />

      {/* Company hiring portal / submission slot on the right */}
      <rect x="188" y="34" width="76" height="130" rx="12" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="198" y="46" width="56" height="28" rx="6" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Building icon inside portal header */}
      <rect x="218" y="51" width="16" height="18" rx="2" fill="#285bcc" />
      <circle cx="226" cy="58" r="3" fill="#fbbf24" />
      {/* Vertical intake slot */}
      <rect x="196" y="84" width="10" height="66" rx="4" fill="#0f172a" />

      {/* Sliding resume / application sheet + pen on the left */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="42" y="28" width="104" height="132" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Applicant avatar & profile lines */}
        <circle cx="68" cy="54" r="13" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
        <circle cx="68" cy="50" r="4.5" fill="#285bcc" />
        <path d="M 59 63 Q 68 56 77 63" fill="#285bcc" />
        <line x1="90" y1="48" x2="132" y2="48" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <line x1="90" y1="58" x2="122" y2="58" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />

        {/* Qualification check rows */}
        {[82, 102, 122].map((ry) => (
          <g key={ry}>
            <rect x="56" y={ry - 6} width="12" height="12" rx="3" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.8" />
            <path d={`M 59 ${ry} L 61.5 ${ry + 3} L 66 ${ry - 3}`} fill="none" stroke="#15803d" strokeWidth="2" strokeLinecap="round" />
            <line x1="76" y1={ry} x2="132" y2={ry} stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        ))}

        {/* Fountain pen signing bottom right */}
        <g transform="translate(124, 142) rotate(-35)">
          <rect x="-4" y="-22" width="8" height="24" rx="2" fill="#1e2f47" />
          <polygon points="-4,2 4,2 0,10" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.4" />
        </g>

        <DirectionArrow x1={154} y1={108} x2={188} y2={108} color="#16a34a" width={4} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  'fire': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={92} cy={170} rx={56} ry={7} />

      {/* Open red exit doorway on the right */}
      <rect x="216" y="28" width="60" height="138" rx="4" fill="#fee2e2" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="216,28 244,38 244,156 216,166" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="238" cy="98" r="2.8" fill="#fbbf24" />
      {/* Small retreating silhouette */}
      <circle cx="260" cy="88" r="6.5" fill="#94a3b8" />
      <path d="M 252 96 L 266 96 L 268 122 L 254 122 Z" fill="#64748b" />

      {/* Jagged dismissal bolt + red ejection arrow */}
      <g className="vv-box vv-anim-shiver">
        <polygon
          points="164,46 150,70 164,70 152,94 180,64 165,64"
          fill="#ef4444"
          stroke="#991b1b"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      <DirectionArrow x1={152} y1={104} x2={208} y2={104} color="#ef4444" width={4.2} head={10} />

      {/* Stern boss behind desk pointing employee out */}
      <g>
        <path d="M 62 122 C 62 92, 114 92, 114 122 Z" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="88,96 84,116 88,120 92,116" fill="#ef4444" />
        {/* Extended pointing arm */}
        <path d="M 106 102 L 146 96" stroke="#1e2f47" strokeWidth="7" strokeLinecap="round" />
        <circle cx="150" cy="95" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <PersonHead cx={88} cy={76} r={13} mood="stern" />
        {/* Furrowed angry eyebrows */}
        <line x1="81" y1="71" x2="86" y2="74" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="95" y1="71" x2="90" y2="74" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Boss desk */}
      <rect x="36" y="122" width="112" height="46" rx="6" fill="#85532c" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="32" y="118" width="120" height="8" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'fired': () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Sidewalk & closed glass office doors behind */}
      <rect x="0" y="154" width="304" height="38" fill="#cbd5e1" />
      <line x1="0" y1="154" x2="304" y2="154" stroke="#1e2f47" strokeWidth="2.2" />

      <rect x="34" y="22" width="84" height="132" rx="4" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="76" y1="22" x2="76" y2="154" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="46" y1="42" x2="62" y2="26" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <rect x="69" y="84" width="5" height="16" rx="2" fill="#475569" />
      <rect x="78" y="84" width="5" height="16" rx="2" fill="#475569" />

      <GroundShadow cx={188} cy={168} rx={52} ry={7} />

      {/* Red termination X badge */}
      <circle cx="242" cy="48" r="18" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.6" />
      <line x1="234" y1="40" x2="250" y2="56" stroke="#ef4444" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="250" y1="40" x2="234" y2="56" stroke="#ef4444" strokeWidth="3.6" strokeLinecap="round" />

      {/* Dismissed worker carrying cardboard desk-clearout box */}
      <g>
        <line x1="178" y1="134" x2="172" y2="166" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
        <line x1="196" y1="134" x2="202" y2="166" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
        <rect x="170" y="88" width="34" height="48" rx="9" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
        <PersonHead cx={187} cy={70} r={13} mood="sad" />
        {/* Animated tear/sweat drop */}
        <path d="M 206 64 Q 210 72 206 75 Q 202 72 206 64 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.4" className="vv-anim-drip" />

        {/* Cardboard box with personal desk plant & mug */}
        <g transform="translate(184, 114)">
          {/* Swaying desk plant sticking out */}
          <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '0px -8px' }}>
            <line x1="-8" y1="-8" x2="-8" y2="-24" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-15" cy="-22" rx="7" ry="4" transform="rotate(-25 -15 -22)" fill="#22c55e" stroke="#14532d" strokeWidth="1.6" />
            <ellipse cx="-1" cy="-24" rx="7" ry="4" transform="rotate(25 -1 -24)" fill="#4ade80" stroke="#14532d" strokeWidth="1.6" />
          </g>
          {/* Mug & photo frame */}
          <rect x="6" y="-18" width="12" height="12" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
          <rect x="-24" y="-16" width="12" height="12" rx="1.5" fill="#fef08a" stroke="#1e2f47" strokeWidth="1.6" />
          {/* Brown cardboard box */}
          <rect x="-28" y="-8" width="56" height="32" rx="4" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" />
          <line x1="-28" y1="2" x2="28" y2="2" stroke="#92400e" strokeWidth="1.8" />
          <rect x="-8" y="6" width="16" height="6" rx="3" fill="#78350f" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'hire': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />

      {/* Top green approval seal */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="152" cy="36" r="17" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 144 36 L 150 42 L 161 30" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Signed contract & new employee ID badge in background center */}
      <rect x="126" y="118" width="52" height="38" rx="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="134" y1="128" x2="170" y2="128" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="134" y1="136" x2="162" y2="136" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <circle cx="166" cy="146" r="4.5" fill="#22c55e" />

      {/* Left recruiter in navy blazer */}
      <g>
        <path d="M 52 164 L 56 102 C 56 90, 94 90, 94 102 L 98 164 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="75,96 71,114 75,118 79,114" fill="#38bdf8" />
        <PersonHead cx={75} cy={74} r={13} mood="smile" />
      </g>

      {/* Right welcomed new hire with blue lanyard */}
      <g>
        <path d="M 206 164 L 210 102 C 210 90, 248 90, 248 102 L 252 164 Z" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
        {/* New ID lanyard */}
        <path d="M 221 94 L 229 116 L 237 94" fill="none" stroke="#bae6fd" strokeWidth="2.2" />
        <rect x="223" y="116" width="12" height="15" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
        <PersonHead cx={229} cy={74} r={13} skin="#dfa378" mood="smile" />
      </g>

      {/* Warm central handshake */}
      <g className="vv-box vv-anim-float">
        <path d="M 90 108 L 138 104" stroke="#1e3a8a" strokeWidth="9" strokeLinecap="round" />
        <path d="M 214 108 L 166 104" stroke="#0d9488" strokeWidth="9" strokeLinecap="round" />
        <ellipse cx="152" cy="105" rx="16" ry="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="145" y1="103" x2="159" y2="103" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="146" y1="108" x2="158" y2="108" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      <StarFourPoint cx={194} cy={52} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'lay off': () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Left: Downsizing revenue chart + budget scissors */}
      <rect x="24" y="28" width="112" height="104" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="38" y="64" width="16" height="54" rx="3" fill="#93c5fd" />
      <rect x="62" y="78" width="16" height="40" rx="3" fill="#fca5a5" />
      <rect x="86" y="94" width="16" height="24" rx="3" fill="#f87171" />
      <rect x="110" y="106" width="14" height="12" rx="3" fill="#ef4444" />
      <path d="M 42 52 L 70 68 L 94 82 L 118 98" fill="none" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
      <DirectionArrow x1={104} y1={89} x2={120} y2={100} color="#ef4444" width={3.4} head={8} />

      {/* Budget-cut scissors icon */}
      <g transform="translate(80, 152)">
        <circle cx="-12" cy="-5" r="6" fill="none" stroke="#ef4444" strokeWidth="2.6" />
        <circle cx="-12" cy="7" r="6" fill="none" stroke="#ef4444" strokeWidth="2.6" />
        <line x1="-6" y1="-3" x2="18" y2="7" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        <line x1="-6" y1="5" x2="18" y2="-5" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Vertical red downsizing cut line */}
      <line x1="154" y1="26" x2="154" y2="166" stroke="#ef4444" strokeWidth="3" strokeDasharray="6 5" />

      {/* Group of workers separated outward due to staff cuts */}
      <g className="vv-box vv-anim-slide-right">
        {[
          [184, 74, '#64748b'],
          [222, 86, '#475569'],
          [260, 74, '#94a3b8'],
        ].map(([wx, wy, col], idx) => (
          <g key={idx}>
            <circle cx={wx} cy={wy} r="10" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
            <rect x={wx - 12} y={wy + 12} width="24" height="36" rx="7" fill={col} stroke="#1e2f47" strokeWidth="2" />
          </g>
        ))}
        <DirectionArrow x1={194} y1={148} x2={252} y2={148} color="#ef4444" width={3.6} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  'laid off': () => (
    <VocabSvgCanvas bg="#eef2f6">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {/* Shuttered factory building behind locked gate */}
      <polygon
        points="28,162 28,62 58,42 58,62 88,42 88,62 118,42 118,162"
        fill="#94a3b8"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Tall iron gate across factory */}
      <rect x="40" y="84" width="92" height="78" rx="4" fill="#cbd5e1" fillOpacity="0.65" stroke="#1e2f47" strokeWidth="2.4" />
      {[56, 72, 88, 104, 120].map((gx) => (
        <line key={gx} x1={gx} y1="84" x2={gx} y2="162" stroke="#334155" strokeWidth="2.4" />
      ))}
      {/* Heavy brass padlock locking the gate */}
      <path d="M 79 116 L 79 108 A 7 7 0 0 1 93 108 L 93 116" fill="none" stroke="#1e2f47" strokeWidth="3.2" />
      <rect x="75" y="116" width="22" height="18" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="86" cy="125" r="2.5" fill="#1e2f47" />

      {/* Two laid-off workers standing outside holding notice envelopes */}
      {[
        [184, '#285bcc', '#fbbf24'],
        [240, '#0f766e', null],
      ].map(([wx, coat, helmet], idx) => (
        <g key={idx}>
          <line x1={wx - 6} y1="138" x2={wx - 8} y2="166" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
          <line x1={wx + 6} y1="138" x2={wx + 8} y2="166" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
          <rect x={wx - 15} y="96" width="30" height="44" rx="8" fill={coat} stroke="#1e2f47" strokeWidth="2.2" />
          <PersonHead cx={wx} cy={80} r={11.5} mood="sad" />
          {helmet && (
            <path d={`M ${wx - 13} 77 A 13 12 0 0 1 ${wx + 13} 77 Z`} fill={helmet} stroke="#1e2f47" strokeWidth="2" />
          )}
          {/* White notice envelope */}
          <rect x={wx - 11} y="110" width="22" height="15" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
          <polyline points={`${wx - 10},111 ${wx},119 ${wx + 10},111`} fill="none" stroke="#ef4444" strokeWidth="1.6" />
        </g>
      ))}

      {/* Floating uncertainty symbol */}
      <g className="vv-box vv-anim-float">
        <circle cx="212" cy="44" r="14" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
        <text x="212" y="50" textAnchor="middle" fill="#ef4444" fontSize="17" fontWeight="800">?</text>
      </g>
    </VocabSvgCanvas>
  ),

  'made redundant': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: Automated robotic arm efficiently working the conveyor */}
      <rect x="24" y="138" width="134" height="22" rx="10" fill="#334155" stroke="#1e2f47" strokeWidth="2.4" />
      {[42, 74, 106, 138].map((cx) => (
        <circle key={cx} cx={cx} cy={149} r="5.5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.8" />
      ))}
      <rect x="108" y="114" width="28" height="24" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />

      {/* Robotic base & swinging articulated arm */}
      <rect x="46" y="114" width="32" height="24" rx="4" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '62px 114px' }}>
        <line x1="62" y1="114" x2="82" y2="68" stroke="#f97316" strokeWidth="9" strokeLinecap="round" />
        <line x1="82" y1="68" x2="118" y2="86" stroke="#f97316" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="82" cy="68" r="6.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Gripper claw */}
        <path d="M 114 92 L 122 104 M 126 84 L 130 98" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={124} cy={62} r={6.5} fill="#38bdf8" className="vv-anim-twinkle" />

      {/* Right: Dashed-out obsolete human role slot */}
      <rect
        x="184"
        y="34"
        width="92"
        height="130"
        rx="12"
        fill="#f8fafc"
        stroke="#94a3b8"
        strokeWidth="2.4"
        strokeDasharray="6 5"
      />
      {/* Unplugged cord showing role disconnected */}
      <path d="M 158 148 Q 172 148 174 134" fill="none" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="170" y="124" width="8" height="10" rx="2" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Replaced human worker faded inside obsolete slot */}
      <g opacity="0.68">
        <PersonHead cx={230} cy={72} r={12} mood="sad" />
        <rect x="214" y="86" width="32" height="42" rx="8" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
        <Briefcase x={230} y={142} scale={0.62} fill="#94a3b8" clasp="#cbd5e1" />
      </g>
      {/* Diagonal red slash over obsolete slot corner */}
      <circle cx="268" cy="42" r="12" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
      <line x1="262" y1="42" x2="274" y2="42" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'quit': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: Cluttered grey desk left behind */}
      <rect x="26" y="122" width="88" height="44" rx="5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="38" y="98" width="30" height="24" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" transform="rotate(-6 53 110)" />
      <rect x="72" y="104" width="26" height="18" rx="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.8" />

      {/* Tossed necktie & ID badge floating behind in mid-air */}
      <g className="vv-box vv-anim-float">
        <path d="M 118 66 L 132 54 L 138 60 L 122 76 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="102" y="80" width="16" height="20" rx="3" fill="#ffffff" stroke="#285bcc" strokeWidth="1.8" transform="rotate(-18 110 90)" />
      </g>

      {/* Right: Open sunlit exit door to fresh outdoors */}
      <rect x="192" y="22" width="84" height="146" rx="6" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.6" />
      <path d="M 192 142 Q 234 132 276 144 L 276 168 L 192 168 Z" fill="#4ade80" />
      <SunWithRays cx={252} cy={48} r={13} rayLen={5} />

      {/* Worker striding happily out the door with raised arms */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="176" y1="132" x2="162" y2="162" stroke="#1e2f47" strokeWidth="4.8" strokeLinecap="round" />
        <line x1="188" y1="132" x2="206" y2="160" stroke="#1e2f47" strokeWidth="4.8" strokeLinecap="round" />
        <rect x="170" y="92" width="28" height="42" rx="9" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.2" />
        {/* Cheerful raised arms */}
        <path d="M 172 100 L 154 80" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M 172 100 L 154 80" stroke="#3b82f6" strokeWidth="5.8" strokeLinecap="round" fill="none" />
        <circle cx="153" cy="79" r="4" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
        <path d="M 196 100 L 214 78" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M 196 100 L 214 78" stroke="#3b82f6" strokeWidth="5.8" strokeLinecap="round" fill="none" />
        <circle cx="215" cy="77" r="4" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
        <PersonHead cx={184} cy={76} r={12} mood="smile" />
      </g>
    </VocabSvgCanvas>
  ),

  'resign': () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Polished mahogany desk surface */}
      <rect x="0" y="106" width="304" height="86" fill="#9a5b32" />
      <line x1="0" y1="106" x2="304" y2="106" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="0" y="108" width="304" height="8" fill="#b47b4c" opacity="0.55" />

      {/* Neatly returned office key & ID pass on right of desk */}
      <g transform="translate(238, 138)">
        <rect x="-18" y="-14" width="32" height="22" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="-8" cy="-3" r="4" fill="#93c5fd" />
        <line x1="0" y1="-5" x2="10" y2="-5" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        {/* Brass key */}
        <circle cx="-10" cy="20" r="6.5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <line x1="-3" y1="20" x2="16" y2="20" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="12" y1="20" x2="12" y2="25" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Suited hand sliding formal signed resignation letter & sealed envelope */}
      <g className="vv-box vv-anim-slide-right">
        {/* Formal letter sheet */}
        <rect x="96" y="34" width="96" height="118" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
        <line x1="112" y1="52" x2="152" y2="52" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="112" y1="66" x2="176" y2="66" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="112" y1="78" x2="176" y2="78" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="112" y1="90" x2="162" y2="90" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        {/* Cursive signature flourish + blue ribbon seal */}
        <path d="M 114 114 Q 124 104 130 114 T 148 112" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="168" cy="114" r="8" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" />
        <polygon points="165,121 162,132 168,128 174,132 171,121" fill="#3b82f6" />

        {/* Fountain pen resting beside letter */}
        <g transform="translate(198, 98) rotate(18)">
          <rect x="-3.5" y="-32" width="7" height="44" rx="3" fill="#1e2f47" />
          <polygon points="-3.5,12 3.5,12 0,21" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.4" />
        </g>

        {/* Formal suited cuff & hand placing letter */}
        <rect x="26" y="76" width="52" height="26" rx="6" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="76" y="78" width="8" height="22" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <ellipse cx="94" cy="89" rx="12" ry="9" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'take on someone': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Team circle network expanding with an open slot */}
      <circle cx="108" cy="96" r="56" fill="#eff6ff" stroke="#93c5fd" strokeWidth="2.4" />
      <circle cx="108" cy="96" r="16" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <Briefcase x={108} y={100} scale={0.44} fill="#fbbf24" clasp="#ffffff" />

      {/* 3 existing connected team members */}
      {[
        [72, 54, '#3b82f6'],
        [68, 134, '#0d9488'],
        [136, 50, '#6366f1'],
      ].map(([mx, my, col], idx) => (
        <g key={idx}>
          <line x1="108" y1="96" x2={mx} y2={my} stroke="#93c5fd" strokeWidth="2.4" />
          <circle cx={mx} cy={my} r="15" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
          <circle cx={mx} cy={my - 3} r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.5" />
          <path d={`M ${mx - 9} ${my + 10} Q ${mx} ${my + 2} ${mx + 9} ${my + 10}`} fill={col} stroke="#1e2f47" strokeWidth="1.5" />
        </g>
      ))}

      {/* Glowing open + team slot at bottom-right of hub */}
      <line x1="108" y1="96" x2="148" y2="132" stroke="#16a34a" strokeWidth="2.8" strokeDasharray="4 4" />
      <circle cx="148" cy="132" r="20" fill="none" stroke="#16a34a" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="148" cy="132" r="16" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" strokeDasharray="5 3" />
      <line x1="142" y1="132" x2="154" y2="132" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <line x1="148" y1="126" x2="148" y2="138" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />

      {/* Incoming candidate joining the team */}
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={212} y1={120} x2={174} y2={128} color="#16a34a" width={3.8} head={9} />
        <circle cx="244" cy="108" r="26" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />
        <PersonHead cx={244} cy={100} r={10.5} mood="smile" />
        <path d="M 228 124 Q 244 112 260 124" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'take someone on': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Welcoming studio archway in background */}
      <path d="M 88 168 L 88 68 A 64 52 0 0 1 216 68 L 216 168 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />

      {/* Cheerful +1 onboarding badge */}
      <g className="vv-box vv-anim-bounce">
        <rect x="132" y="24" width="40" height="24" rx="12" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
        <text x="152" y="41" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">+1</text>
      </g>

      {/* Experienced mentor on the left welcoming apprentice */}
      <g>
        <line x1="78" y1="138" x2="76" y2="168" stroke="#1e2f47" strokeWidth="4.8" strokeLinecap="round" />
        <line x1="94" y1="138" x2="96" y2="168" stroke="#1e2f47" strokeWidth="4.8" strokeLinecap="round" />
        <path d="M 102 108 L 130 112" stroke="#1e2f47" strokeWidth="10.5" strokeLinecap="round" fill="none" />
        <path d="M 102 108 L 130 112" stroke="#285bcc" strokeWidth="6.2" strokeLinecap="round" fill="none" />
        <circle cx="132" cy="112" r="4.8" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="68" y="90" width="36" height="50" rx="10" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        <PersonHead cx={86} cy={70} r={13} hair="#475569" mood="smile" />
      </g>

      {/* Eager newcomer on the right */}
      <g>
        <line x1="210" y1="140" x2="208" y2="168" stroke="#1e2f47" strokeWidth="4.6" strokeLinecap="round" />
        <line x1="224" y1="140" x2="226" y2="168" stroke="#1e2f47" strokeWidth="4.6" strokeLinecap="round" />
        <path d="M 202 112 L 174 114" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M 202 112 L 174 114" stroke="#f59e0b" strokeWidth="5.8" strokeLinecap="round" fill="none" />
        <circle cx="172" cy="114" r="4.6" fill="#dfa378" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="200" y="96" width="34" height="46" rx="9" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />
        <PersonHead cx={217} cy={76} r={12} skin="#dfa378" mood="smile" />
      </g>

      {/* Handing over work toolkit & welcome clipboard */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="134" y="94" width="34" height="40" rx="5" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="144" y="90" width="14" height="7" rx="2" fill="#475569" />
        <line x1="141" y1="106" x2="161" y2="106" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="141" y1="115" x2="157" y2="115" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 143 124 L 148 128 L 158 120" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={182} cy={58} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Tasks and workload (10 terms)
     ======================================================================== */
  'deadline': () => (
    <VocabSvgCanvas bg="#fff8f6">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />

      {/* Calendar page with final date circled in urgent red */}
      <rect x="30" y="32" width="118" height="128" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 30 44 A 12 12 0 0 1 42 32 L 136 32 A 12 12 0 0 1 148 44 L 148 58 L 30 58 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="54" y="24" width="8" height="16" rx="4" fill="#1e2f47" />
      <rect x="116" y="24" width="8" height="16" rx="4" fill="#1e2f47" />

      {Array.from({ length: 12 }, (_, i) => {
        const col = i % 4
        const row = Math.floor(i / 4)
        const gx = 42 + col * 25
        const gy = 70 + row * 27
        const isLast = i === 11
        return (
          <g key={i}>
            <rect
              x={gx}
              y={gy}
              width="19"
              height="19"
              rx="4"
              fill={isLast ? '#fee2e2' : '#f1f5f9'}
              stroke={isLast ? '#ef4444' : '#cbd5e1'}
              strokeWidth={isLast ? '2.4' : '1.5'}
            />
            {!isLast && (
              <g stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round">
                <line x1={gx + 5} y1={gy + 5} x2={gx + 14} y2={gy + 14} />
                <line x1={gx + 14} y1={gy + 5} x2={gx + 5} y2={gy + 14} />
              </g>
            )}
            {isLast && (
              <circle cx={gx + 9.5} cy={gy + 9.5} r="14" fill="none" stroke="#ef4444" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
            )}
          </g>
        )
      })}

      {/* Ticking twin-bell red alarm clock on right */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 184 56 A 14 14 0 0 1 206 46 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 256 56 A 14 14 0 0 0 234 46 Z" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      <line x1="194" y1="146" x2="186" y2="160" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="246" y1="146" x2="254" y2="160" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />

      <AnalogClockDial
        cx={220}
        cy={104}
        r={46}
        hourAngle={330}
        minuteAngle={348}
        secondAngle={30}
        animateSecond
        rimColor="#ef4444"
        sectorStart={312}
        sectorEnd={359}
        sectorFill="rgba(239, 68, 68, 0.25)"
      />

      {/* Urgent ! badge */}
      <circle cx="268" cy="46" r="13" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <text x="268" y="52" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="900">!</text>
    </VocabSvgCanvas>
  ),

  'have your hands full': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={84} ry={8} />

      {/* Central busy worker torso & legs */}
      <line x1="142" y1="142" x2="138" y2="170" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      <line x1="162" y1="142" x2="166" y2="170" stroke="#1e2f47" strokeWidth="5" strokeLinecap="round" />
      <rect x="132" y="96" width="40" height="48" rx="10" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="152,100 148,118 152,124 156,118" fill="#fbbf24" />
      <PersonHead cx={152} cy={76} r={14} mood="shock" />
      <path d="M 172 64 Q 176 72 172 75 Q 168 72 172 64 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.4" className="vv-anim-drip" />

      {/* Wobbling outstretched arms carrying overloaded stacks in BOTH hands */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 112px' }}>
        {/* Left arm + towering binder stack + ringing phone */}
        <path d="M 132 108 L 76 116" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 132 108 L 76 116" stroke="#285bcc" strokeWidth="7.8" strokeLinecap="round" fill="none" />
        <circle cx="72" cy="116" r="6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        <rect x="44" y="100" width="52" height="12" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
        <rect x="48" y="86" width="48" height="12" rx="3" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <rect x="42" y="72" width="50" height="12" rx="3" fill="#38bdf8" stroke="#1e2f47" strokeWidth="2" />
        <rect x="50" y="58" width="44" height="12" rx="3" fill="#a855f7" stroke="#1e2f47" strokeWidth="2" />
        {/* Ringing phone handset */}
        <path d="M 56 46 Q 72 36 88 46" fill="none" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />

        {/* Right arm + open laptop + steaming mug + parcel */}
        <path d="M 172 108 L 228 116" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 172 108 L 228 116" stroke="#285bcc" strokeWidth="7.8" strokeLinecap="round" fill="none" />
        <circle cx="232" cy="116" r="6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
        {/* Parcel */}
        <rect x="206" y="92" width="52" height="20" rx="3" fill="#d97706" stroke="#1e2f47" strokeWidth="2" />
        {/* Open laptop */}
        <line x1="204" y1="90" x2="242" y2="90" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
        <polygon points="208,90 214,68 244,68 238,90" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
        {/* Coffee mug + steam */}
        <rect x="246" y="72" width="16" height="18" rx="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 251 66 Q 254 58 251 52" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
        <path d="M 258 68 Q 261 60 258 54" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />
      </g>
    </VocabSvgCanvas>
  ),

  'lead': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Ascending team pathway */}
      <path d="M 20 164 L 284 128 L 284 192 L 20 192 Z" fill="#dbeafe" />
      <line x1="20" y1="164" x2="284" y2="128" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" />

      {/* Three aligned team members following in formation */}
      {[
        [58, 158, '#64748b'],
        [104, 152, '#3b82f6'],
        [150, 146, '#0d9488'],
      ].map(([fx, fy, col], idx) => (
        <g key={idx}>
          <line x1={fx - 4} y1={fy - 18} x2={fx - 8} y2={fy} stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
          <line x1={fx + 4} y1={fy - 18} x2={fx + 8} y2={fy - 2} stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
          <rect x={fx - 11} y={fy - 48} width="22" height="32" rx="7" fill={col} stroke="#1e2f47" strokeWidth="2" />
          <PersonHead cx={fx} cy={fy - 60} r={9.5} mood="smile" />
        </g>
      ))}

      {/* Leader at the front holding golden beacon flag & pointing forward */}
      <g>
        <line x1="208" y1="116" x2="198" y2="138" stroke="#1e2f47" strokeWidth="4.8" strokeLinecap="round" />
        <line x1="220" y1="116" x2="230" y2="134" stroke="#1e2f47" strokeWidth="4.8" strokeLinecap="round" />
        <rect x="200" y="76" width="28" height="42" rx="8" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="214,80 211,94 214,98 217,94" fill="#ef4444" />
        {/* Pointing forward arm */}
        <line x1="226" y1="86" x2="254" y2="80" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <line x1="226" y1="86" x2="254" y2="80" stroke="#285bcc" strokeWidth="5.8" strokeLinecap="round" />
        <circle cx="256" cy="80" r="4" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
        {/* Holding high golden flag */}
        <line x1="202" y1="90" x2="192" y2="30" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        <circle cx="199" cy="76" r="4.2" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.6" />
        <path
          d="M 192 32 L 226 40 L 194 50 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
          className="vv-box vv-anim-wave"
        />
        <PersonHead cx={214} cy={61} r={11.5} mood="smile" />
      </g>

      <DirectionArrow x1={244} y1={62} x2={278} y2={56} color="#f59e0b" width={4} head={9} />
    </VocabSvgCanvas>
  ),

  'manage': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Connecting workflow lines from central manager to 3 modules */}
      <path d="M 152 108 L 70 58" stroke="#3b82f6" strokeWidth="2.6" strokeDasharray="5 4" />
      <path d="M 152 108 L 152 48" stroke="#16a34a" strokeWidth="2.6" strokeDasharray="5 4" />
      <path d="M 152 108 L 234 58" stroke="#0d9488" strokeWidth="2.6" strokeDasharray="5 4" />

      {/* Module 1 (top-left): Operations gear card */}
      <rect x="34" y="28" width="72" height="54" rx="10" fill="#ffffff" stroke="#285bcc" strokeWidth="2.2" />
      <GearIcon cx={70} cy={55} r={13} teeth={8} fill="#3b82f6" className="vv-anim-spin" />

      {/* Module 2 (top-center): Performance growth bars */}
      <rect x="116" y="16" width="72" height="50" rx="10" fill="#ffffff" stroke="#16a34a" strokeWidth="2.2" />
      <g className="vv-box vv-anim-grow">
        <rect x="130" y="42" width="10" height="16" rx="2" fill="#86efac" />
        <rect x="147" y="34" width="10" height="24" rx="2" fill="#22c55e" />
        <rect x="164" y="24" width="10" height="34" rx="2" fill="#15803d" />
      </g>

      {/* Module 3 (top-right): Schedule & checklist card */}
      <rect x="198" y="28" width="72" height="54" rx="10" fill="#ffffff" stroke="#0d9488" strokeWidth="2.2" />
      {[42, 55, 68].map((ly) => (
        <g key={ly}>
          <circle cx="214" cy={ly} r="3.5" fill="#14b8a6" />
          <line x1="223" y1={ly} x2="256" y2={ly} stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}

      <GroundShadow cx={152} cy={172} rx={78} ry={7} />

      {/* Composed central manager coordinating at console */}
      <path d="M 122 146 C 122 114, 182 114, 182 146 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="152,118 148,136 152,140 156,136" fill="#fbbf24" />
      <PersonHead cx={152} cy={98} r={13} mood="smile" />
      {/* Curved control console */}
      <rect x="88" y="144" width="128" height="24" rx="8" fill="#1e2f47" />
      <circle cx="116" cy="156" r="4" fill="#4ade80" />
      <circle cx="152" cy="156" r="4" fill="#38bdf8" />
      <circle cx="188" cy="156" r="4" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'project': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={114} ry={7} />

      {/* Large Kanban & Gantt planning board */}
      <rect x="28" y="20" width="248" height="148" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <path d="M 28 32 A 12 12 0 0 1 40 20 L 264 20 A 12 12 0 0 1 276 32 L 276 46 L 28 46 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Milestone diamonds in header */}
      {[52, 72, 92].map((dx, i) => (
        <polygon
          key={dx}
          points={`${dx},27 ${dx + 6},33 ${dx},39 ${dx - 6},33`}
          fill={['#fbbf24', '#38bdf8', '#4ade80'][i]}
        />
      ))}

      {/* Three structured Kanban columns */}
      <rect x="40" y="54" width="68" height="72" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.6" />
      <rect x="118" y="54" width="68" height="72" rx="6" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.6" />
      <rect x="196" y="54" width="68" height="72" rx="6" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.6" />

      {/* Column 1 cards */}
      <rect x="48" y="62" width="52" height="22" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.8" />
      <rect x="48" y="92" width="52" height="22" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.6" />

      {/* Animated card advancing into In-Progress column */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="114" y="68" width="54" height="26" rx="4" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
        <line x1="122" y1="78" x2="158" y2="78" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="122" y1="86" x2="146" y2="86" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Column 3 completed cards */}
      {[62, 92].map((cy) => (
        <g key={cy}>
          <rect x="204" y={cy} width="52" height="22" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.8" />
          <path d={`M 212 ${cy + 11} L 216 ${cy + 15} L 224 ${cy + 7}`} fill="none" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}

      {/* Bottom Gantt timeline strip */}
      <line x1="40" y1="134" x2="264" y2="134" stroke="#e2e8f0" strokeWidth="1.8" />
      <rect x="44" y="140" width="64" height="8" rx="4" fill="#3b82f6" />
      <rect x="102" y="152" width="84" height="8" rx="4" fill="#f59e0b" />
      <rect x="180" y="140" width="78" height="8" rx="4" fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'snowed under': () => (
    <VocabSvgCanvas bg="#e6f0fc">
      {/* Buried wooden desk edges peeking at very bottom */}
      <rect x="46" y="150" width="212" height="22" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Worker head & SOS hand barely poking above giant paper mountain */}
      <PersonHead cx={152} cy={70} r={14} mood="shock" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '190px 92px' }}>
        <line x1="190" y1="92" x2="204" y2="48" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="204,48 226,54 202,62" fill="#ffffff" stroke="#ef4444" strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* Towering snowdrift mountain composed of stacked white documents */}
      <path
        d="M 28 168 L 84 96 L 126 82 L 152 86 L 182 80 L 228 102 L 276 168 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Layered paper sheet edges inside the mountain */}
      {[
        [76, 128, -18],
        [114, 110, 12],
        [152, 122, -8],
        [192, 114, 16],
        [132, 144, 6],
        [176, 146, -12],
      ].map(([px, py, rot], idx) => (
        <g key={idx} transform={`translate(${px}, ${py}) rotate(${rot})`}>
          <rect x="-18" y="-12" width="36" height="24" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.6" />
          <line x1="-12" y1="-4" x2="12" y2="-4" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          <line x1="-12" y1="4" x2="8" y2="4" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}

      {/* Fluttering documents drifting down from sky like snow */}
      <g className="vv-anim-snow">
        <rect x="64" y="26" width="24" height="17" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" transform="rotate(-15 76 34)" />
      </g>
      <g className="vv-anim-snow-2">
        <rect x="138" y="18" width="24" height="17" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" transform="rotate(12 150 26)" />
      </g>
      <g className="vv-anim-snow-3">
        <rect x="234" y="30" width="24" height="17" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" transform="rotate(-20 246 38)" />
      </g>
    </VocabSvgCanvas>
  ),

  'tackle something head-on': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={162} cy={168} rx={106} ry={8} />

      {/* Giant faceted obstacle boulder on the right */}
      <polygon
        points="192,164 184,88 206,40 258,46 276,98 268,164"
        fill="#334155"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <polygon points="206,40 234,76 184,88" fill="#475569" />
      {/* Hazard triangle emblem on obstacle */}
      <polygon points="232,82 250,114 214,114" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <text x="232" y="110" textAnchor="middle" fill="#1e2f47" fontSize="15" fontWeight="900">!</text>

      {/* Impact sparks at collision face */}
      <StarFourPoint cx={180} cy={76} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={176} cy={126} r={7.5} fill="#f97316" className="vv-anim-twinkle-2" />

      {/* Determined worker charging squarely head-on into the obstacle */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="34" y1="96" x2="72" y2="96" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
        <line x1="44" y1="112" x2="78" y2="112" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" />

        {/* Driving legs */}
        <line x1="98" y1="120" x2="64" y2="158" stroke="#1e2f47" strokeWidth="5.2" strokeLinecap="round" />
        <line x1="114" y1="120" x2="128" y2="158" stroke="#1e2f47" strokeWidth="5.2" strokeLinecap="round" />
        {/* Forward-leaning royal blue torso */}
        <polygon points="92,98 148,88 152,118 96,124" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Braced driving arms */}
        <line x1="142" y1="102" x2="176" y2="102" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <line x1="142" y1="102" x2="176" y2="102" stroke="#285bcc" strokeWidth="6.8" strokeLinecap="round" />
        <circle cx="178" cy="102" r="5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.8" />
        <PersonHead cx={158} cy={78} r={11.5} mood="stern" />
      </g>
    </VocabSvgCanvas>
  ),

  'task': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={72} ry={7} />

      {/* Classic wooden clipboard centered */}
      <rect x="88" y="26" width="124" height="142" rx="12" fill="#d97706" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="98" y="38" width="104" height="120" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      {/* Metallic top clip */}
      <rect x="126" y="18" width="48" height="16" rx="5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="150" cy="24" r="3" fill="#ffffff" />

      {/* Single focused highlighted task card */}
      <rect x="108" y="58" width="84" height="54" rx="8" fill="#eff6ff" stroke="#285bcc" strokeWidth="2.4" />
      <rect x="116" y="71" width="24" height="24" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <g className="vv-box vv-anim-bounce">
        <path d="M 121 83 L 126 89 L 136 75" fill="none" stroke="#15803d" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <line x1="148" y1="77" x2="182" y2="77" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <line x1="148" y1="89" x2="174" y2="89" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />

      {/* Completion bar at bottom of sheet */}
      <rect x="110" y="128" width="80" height="10" rx="5" fill="#e2e8f0" />
      <rect x="110" y="128" width="58" height="10" rx="5" fill="#16a34a" />

      {/* Sharp yellow pencil poised on right */}
      <g transform="translate(232, 102) rotate(16)">
        <rect x="-6" y="-44" width="12" height="74" rx="2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="-6" y="-52" width="12" height="10" rx="2" fill="#f472b6" stroke="#1e2f47" strokeWidth="2" />
        <polygon points="-6,30 6,30 0,44" fill="#fde68a" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="-2,39 2,39 0,44" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'up to your ears': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <clipPath id={`${uid}-tank`}>
          <rect x="64" y="20" width="176" height="152" rx="14" />
        </clipPath>
      </defs>

      {/* Glass workload tank containing character */}
      <rect x="64" y="20" width="176" height="152" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />

      <g clipPath={`url(#${uid}-tank)`}>
        {/* Character head & shoulders with prominent sculpted EARS at y=88 */}
        <rect x="118" y="114" width="68" height="60" rx="14" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        {/* Left & right ears */}
        <circle cx="118" cy="88" r="8.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="186" cy="88" r="8.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="152" cy="86" r="30" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.4" />
        <path d="M 122 80 A 30 28 0 0 1 182 80 Q 162 66 136 68 Z" fill="#1e2f47" />
        <circle cx="141" cy="84" r="3" fill="#1e2f47" />
        <circle cx="163" cy="84" r="3" fill="#1e2f47" />
        <path d="M 144 98 Q 152 93 160 98" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />

        {/* Rising sea of folders & blue workload wave right up to y=88 (ear level!) */}
        <path
          d="M 52 90 Q 102 82 152 90 T 252 90 L 252 180 L 52 180 Z"
          fill="#60a5fa"
          fillOpacity="0.65"
          stroke="#2563eb"
          strokeWidth="2.2"
          className="vv-anim-wave"
        />
        {[
          [92, 128, '#fef08a'],
          [146, 138, '#ffffff'],
          [202, 126, '#fde68a'],
          [116, 156, '#ffffff'],
          [178, 156, '#dbeafe'],
        ].map(([fx, fy, col], idx) => (
          <rect key={idx} x={fx - 20} y={fy - 12} width="40" height="24" rx="3" fill={col} stroke="#1e2f47" strokeWidth="1.8" />
        ))}
      </g>

      {/* Coral level line + focal rings & arrows pointing directly at BOTH EARS */}
      <line x1="48" y1="88" x2="256" y2="88" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="5 4" />
      <circle cx="118" cy="88" r="13" fill="none" stroke="#ef4444" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="186" cy="88" r="13" fill="none" stroke="#ef4444" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <DirectionArrow x1={26} y1={88} x2={102} y2={88} color="#ef4444" width={3.6} head={8} />
      <DirectionArrow x1={278} y1={88} x2={202} y2={88} color="#ef4444" width={3.6} head={8} />
    </VocabSvgCanvas>
  ),

  'up to your eyeballs': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <clipPath id={`${uid}-frame`}>
          <rect x="34" y="18" width="236" height="156" rx="16" />
        </clipPath>
      </defs>

      <rect x="34" y="18" width="236" height="156" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />

      <g clipPath={`url(#${uid}-frame)`}>
        {/* Close-up head almost completely submerged, wide-open EYEBALLS at y=64 */}
        <circle cx="152" cy="76" r="44" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.6" />
        <path d="M 108 66 A 44 42 0 0 1 196 66 Q 172 42 132 44 Z" fill="#1e2f47" />

        {/* Two huge wide-open eyeballs right above the paper flood */}
        {[134, 170].map((ex) => (
          <g key={ex}>
            <circle cx={ex} cy="64" r="13.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
            <circle cx={ex} cy="64" r="6" fill="#3b82f6" />
            <circle cx={ex} cy="64" r="2.8" fill="#0f172a" />
            <circle cx={ex - 2} cy="61" r="1.8" fill="#ffffff" />
          </g>
        ))}

        {/* Towering wall of manila folders, papers & waves reaching y=76 (right beneath eyeballs!) */}
        <path
          d="M 24 78 Q 88 70 152 78 T 280 78 L 280 182 L 24 182 Z"
          fill="#f59e0b"
          fillOpacity="0.35"
          stroke="#d97706"
          strokeWidth="2.4"
          className="vv-anim-wave-delay"
        />
        {[
          [66, 98, -8, '#fef3c7'],
          [116, 102, 5, '#ffffff'],
          [168, 98, -4, '#dbeafe'],
          [224, 100, 9, '#fef08a'],
          [86, 134, 6, '#ffffff'],
          [148, 138, -6, '#fee2e2'],
          [208, 136, 4, '#ffffff'],
          [120, 162, 0, '#e2e8f0'],
          [184, 162, 0, '#fef3c7'],
        ].map(([px, py, rot, col], idx) => (
          <g key={idx} transform={`translate(${px}, ${py}) rotate(${rot})`}>
            <rect x="-26" y="-16" width="52" height="32" rx="3" fill={col} stroke="#1e2f47" strokeWidth="1.9" />
            <line x1="-18" y1="-6" x2="18" y2="-6" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <line x1="-18" y1="4" x2="12" y2="4" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* Eyeball-level gauge markers & arrows */}
      <line x1="22" y1="64" x2="114" y2="64" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="4 4" />
      <line x1="190" y1="64" x2="282" y2="64" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="4 4" />
      <DirectionArrow x1={52} y1={64} x2={114} y2={64} color="#ef4444" width={3.6} head={8} />
      <DirectionArrow x1={252} y1={64} x2={190} y2={64} color="#ef4444" width={3.6} head={8} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Experience and working relationships (5 terms)
     ======================================================================== */
  'give and take': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Subtle balance beam & fulcrum underneath */}
      <polygon points="152,152 140,172 164,172" fill="#64748b" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <line x1="56" y1="152" x2="248" y2="152" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />

      {/* Left coworker in royal blue */}
      <g>
        <rect x="52" y="96" width="36" height="54" rx="10" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
        <PersonHead cx={70} cy={76} r={13} mood="smile" />
      </g>

      {/* Right coworker in emerald-teal */}
      <g>
        <rect x="216" y="96" width="36" height="54" rx="10" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
        <PersonHead cx={234} cy={76} r={13} skin="#dfa378" mood="smile" />
      </g>

      {/* Upper exchange arc: giving golden parcel left -> right */}
      <path d="M 102 62 Q 152 30 202 62" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="5 4" />
      <DirectionArrow x1={188} y1={53} x2={204} y2={63} color="#f59e0b" width={3.4} head={8} />
      <g className="vv-box vv-anim-slide-right">
        <rect x="138" y="34" width="28" height="24" rx="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
        <line x1="152" y1="34" x2="152" y2="58" stroke="#ef4444" strokeWidth="3" />
        <line x1="138" y1="46" x2="166" y2="46" stroke="#ef4444" strokeWidth="3" />
      </g>

      {/* Lower exchange arc: taking/receiving blue parcel right -> left */}
      <path d="M 202 118 Q 152 146 102 118" fill="none" stroke="#0d9488" strokeWidth="2.8" strokeDasharray="5 4" />
      <DirectionArrow x1={116} y1={126} x2={100} y2={117} color="#0d9488" width={3.4} head={8} />
      <g className="vv-box vv-anim-slide-left">
        <rect x="138" y="114" width="28" height="24" rx="5" fill="#99f6e4" stroke="#1e2f47" strokeWidth="2" />
        <circle cx="152" cy="126" r="5.5" fill="#0d9488" />
      </g>
    </VocabSvgCanvas>
  ),

  'go the extra mile': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Standard track up to x=146, then radiant golden EXTRA stretch beyond! */}
      <rect x="18" y="132" width="128" height="32" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="146" y="132" width="140" height="32" rx="4" fill="#fde047" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="26" y1="148" x2="140" y2="148" stroke="#ffffff" strokeWidth="2.4" strokeDasharray="7 5" />
      <line x1="154" y1="148" x2="278" y2="148" stroke="#b45309" strokeWidth="2.4" strokeDasharray="7 5" />

      {/* Standard finish flag at x=146 (already passed!) */}
      <line x1="146" y1="132" x2="146" y2="54" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <g>
        <rect x="114" y="56" width="32" height="20" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="114" y="56" width="8" height="10" fill="#1e2f47" />
        <rect x="130" y="56" width="8" height="10" fill="#1e2f47" />
        <rect x="122" y="66" width="8" height="10" fill="#1e2f47" />
        <rect x="138" y="66" width="8" height="10" fill="#1e2f47" />
      </g>

      {/* Green highway +1 milestone marker ahead */}
      <line x1="264" y1="132" x2="264" y2="86" stroke="#1e2f47" strokeWidth="3" />
      <rect x="246" y="62" width="36" height="26" rx="5" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
      <text x="264" y="80" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">+1</text>

      {/* Energetic professional sprinting well past the finish flag */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="194" y1="118" x2="178" y2="140" stroke="#1e2f47" strokeWidth="4.6" strokeLinecap="round" />
        <line x1="206" y1="118" x2="224" y2="138" stroke="#1e2f47" strokeWidth="4.6" strokeLinecap="round" />
        <polygon points="190,86 214,86 210,120 188,120" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="204,88 190,94 194,98" fill="#ef4444" />
        <path d="M 212 96 L 224 96" stroke="#1e2f47" strokeWidth="8.5" strokeLinecap="round" fill="none" />
        <path d="M 212 96 L 224 96" stroke="#285bcc" strokeWidth="4.4" strokeLinecap="round" fill="none" />
        <PersonHead cx={206} cy={72} r={11} mood="smile" />
        <Briefcase x={224} y={106} scale={0.6} />
        <circle cx="224" cy="96" r="3.4" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.5" />
      </g>

      <StarFourPoint cx={182} cy={44} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={234} cy={40} r={6.5} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'hands-on experience': () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Wooden craft workbench surface */}
      <rect x="18" y="118" width="268" height="58" rx="10" fill="#d97706" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="28" y1="134" x2="276" y2="134" stroke="#b45309" strokeWidth="2" />

      {/* Mechanical housing plate & interlocking animated gears */}
      <rect x="88" y="54" width="128" height="84" rx="12" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.4" />
      <GearIcon cx={130} cy={96} r={22} teeth={8} fill="#285bcc" className="vv-anim-spin" />
      <GearIcon cx={178} cy={88} r={15} teeth={7} fill="#f59e0b" className="vv-anim-spin-ccw" />

      {/* Left human hand in rolled-up sleeve steadying mechanism */}
      <g>
        <polygon points="18,142 66,104 80,122 34,164" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <ellipse cx="82" cy="108" rx="14" ry="11" transform="rotate(-24 82 108)" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      </g>

      {/* Right human hand actively turning chrome wrench on gear */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '178px 88px' }}>
        {/* Chrome wrench */}
        <path
          d="M 178 88 L 228 118"
          stroke="#1e2f47"
          strokeWidth="13.5"
          strokeLinecap="round"
        />
        <path
          d="M 178 88 L 228 118"
          stroke="#94a3b8"
          strokeWidth="8.6"
          strokeLinecap="round"
        />
        <circle cx="178" cy="88" r="10" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
        <circle cx="178" cy="88" r="4.5" fill="#f59e0b" />
        {/* Skilled right hand & cuff */}
        <ellipse cx="222" cy="114" rx="14" ry="11" transform="rotate(24 222 114)" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="230,108 282,140 268,162 218,128" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      </g>

      <StarFourPoint cx={154} cy={34} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={206} cy={42} r={6} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'nine-to-five': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />
      <rect x="20" y="28" width="264" height="136" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />

      {/* Left: 9:00 AM morning clock + sun + numeral 9 */}
      <SunWithRays cx={78} cy={46} r={8} rayLen={4} />
      <AnalogClockDial
        cx={78}
        cy={98}
        r={36}
        hourAngle={-90}
        minuteAngle={0}
        rimColor="#285bcc"
        sectorStart={270}
        sectorEnd={359}
        sectorFill="rgba(59, 130, 246, 0.16)"
      />
      <rect x="64" y="140" width="28" height="18" rx="6" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.6" />
      <text x="78" y="153" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="800">9</text>

      {/* Center: Workday briefcase + animated timeline arrow */}
      <Briefcase x={152} y={86} scale={0.85} />
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={126} y1={118} x2={178} y2={118} color="#285bcc" width={3.8} head={9} />
      </g>

      {/* Right: 5:00 PM afternoon clock + warm amber orb + numeral 5 */}
      <circle cx="226" cy="46" r="8.5" fill="#f97316" stroke="#c2410c" strokeWidth="1.8" />
      <AnalogClockDial
        cx={226}
        cy={98}
        r={36}
        hourAngle={150}
        minuteAngle={0}
        rimColor="#f59e0b"
        sectorStart={0}
        sectorEnd={150}
        sectorFill="rgba(245, 158, 11, 0.2)"
      />
      <rect x="212" y="140" width="28" height="18" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
      <text x="226" y="153" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800">5</text>
    </VocabSvgCanvas>
  ),

  'train': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={112} ry={8} />

      {/* Training whiteboard showing 1 -> 2 -> 3 workflow + rising skill bar */}
      <rect x="34" y="22" width="144" height="94" rx="8" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />
      <rect x="34" y="112" width="144" height="6" rx="3" fill="#94a3b8" />
      {[
        [52, '1', '#dbeafe'],
        [96, '2', '#fef08a'],
        [140, '3', '#dcfce7'],
      ].map(([bx, num, col], idx) => (
        <g key={num}>
          <rect x={bx} y="38" width="26" height="26" rx="6" fill={col} stroke="#1e2f47" strokeWidth="1.8" />
          <text x={bx + 13} y="56" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">{num}</text>
          {idx < 2 && <DirectionArrow x1={bx + 29} y1={51} x2={bx + 41} y2={51} color="#64748b" width={2.2} head={5} />}
        </g>
      ))}
      {/* Skill mastery bar on whiteboard */}
      <rect x="52" y="82" width="76" height="10" rx="5" fill="#e2e8f0" />
      <rect x="52" y="82" width="58" height="10" rx="5" fill="#16a34a" />
      <g className="vv-box vv-anim-grow">
        <rect x="144" y="72" width="16" height="26" rx="3" fill="#22c55e" stroke="#15803d" strokeWidth="1.6" />
      </g>

      {/* Instructor on the left pointing stick at whiteboard */}
      <g>
        <line x1="58" y1="140" x2="56" y2="168" stroke="#1e2f47" strokeWidth="4.6" strokeLinecap="round" />
        <line x1="72" y1="140" x2="74" y2="168" stroke="#1e2f47" strokeWidth="4.6" strokeLinecap="round" />
        <rect x="48" y="96" width="34" height="46" rx="9" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
        <PersonHead cx={65} cy={78} r={11.5} mood="smile" />
        {/* Swinging pointer stick */}
        <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '80px 104px' }}>
          <line x1="80" y1="104" x2="108" y2="62" stroke="#85532c" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="108" cy="62" r="3" fill="#ef4444" />
          <circle cx="81" cy="103" r="4.5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="1.7" />
        </g>
      </g>

      {/* Trainee seated at desk on right practicing on laptop */}
      <g>
        <rect x="190" y="130" width="84" height="38" rx="6" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="220" y="98" width="32" height="34" rx="8" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.2" />
        <PersonHead cx={236} cy={80} r={11.5} skin="#dfa378" mood="smile" />
        {/* Trainee laptop */}
        <polygon points="198,130 204,110 230,110 224,130" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
        <line x1="196" y1="130" x2="234" y2="130" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
        {/* Lightbulb / mastery star lighting up above trainee */}
        <StarFourPoint cx={258} cy={56} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
