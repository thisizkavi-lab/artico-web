import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

const INK = '#1e2f47'

/* Shared wheel sub-element for side-profile cars */
function AlloyWheel({ cx, cy, r = 18 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <circle cx={cx} cy={cy} r={r * 0.62} fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />
      {[0, 72, 144, 216, 288].map((deg) => {
        const a = (deg * Math.PI) / 180
        return (
          <line
            key={deg}
            x1={cx}
            y1={cy}
            x2={(cx + Math.cos(a) * r * 0.56).toFixed(1)}
            y2={(cy + Math.sin(a) * r * 0.56).toFixed(1)}
            stroke="#64748b"
            strokeWidth="2"
            strokeLinecap="round"
          />
        )
      })}
      <circle cx={cx} cy={cy} r={r * 0.22} fill="#334155" />
    </g>
  )
}

/* Shared top-down vehicle sub-element for road & parking maneuvers */
function TopDownCar({
  x,
  y,
  w = 56,
  h = 30,
  body = '#285bcc',
  roof = '#60a5fa',
  glass = '#dbeafe',
  rotate = 0,
  brakeGlow = false,
  blinkRight = false,
  blinkLeft = false,
}) {
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g transform={rotate ? `rotate(${rotate} ${cx} ${cy})` : undefined}>
      {/* Tires */}
      <rect x={x + 7} y={y - 2.5} width="11" height="4" rx="2" fill="#0f172a" />
      <rect x={x + w - 18} y={y - 2.5} width="11" height="4" rx="2" fill="#0f172a" />
      <rect x={x + 7} y={y + h - 1.5} width="11" height="4" rx="2" fill="#0f172a" />
      <rect x={x + w - 18} y={y + h - 1.5} width="11" height="4" rx="2" fill="#0f172a" />
      {/* Body */}
      <rect x={x} y={y} width={w} height={h} rx={h * 0.36} fill={body} stroke={INK} strokeWidth="2.1" />
      {/* Cabin glass & roof */}
      <path
        d={`M ${x + w * 0.22} ${y + 4} L ${x + w * 0.74} ${y + 4} Q ${x + w * 0.8} ${y + h / 2} ${x + w * 0.74} ${y + h - 4} L ${x + w * 0.22} ${y + h - 4} Q ${x + w * 0.17} ${y + h / 2} ${x + w * 0.22} ${y + 4} Z`}
        fill={glass}
        stroke={INK}
        strokeWidth="1.5"
      />
      <rect
        x={x + w * 0.31}
        y={y + 5.5}
        width={w * 0.3}
        height={h - 11}
        rx="4"
        fill={roof}
        stroke={INK}
        strokeWidth="1.4"
      />
      {/* Headlights (right = front) */}
      <rect x={x + w - 3.5} y={y + 4} width="3.5" height="5.5" rx="1.5" fill="#fef08a" />
      <rect x={x + w - 3.5} y={y + h - 9.5} width="3.5" height="5.5" rx="1.5" fill="#fef08a" />
      {/* Taillights (left = rear) */}
      <rect x={x + 0.5} y={y + 4} width="3.5" height="6" rx="1.5" fill={brakeGlow ? '#ff2d2d' : '#ef4444'} />
      <rect x={x + 0.5} y={y + h - 10} width="3.5" height="6" rx="1.5" fill={brakeGlow ? '#ff2d2d' : '#ef4444'} />
      {brakeGlow && (
        <g opacity="0.55">
          <circle cx={x - 1} cy={y + 7} r="5.5" fill="#ef4444" />
          <circle cx={x - 1} cy={y + h - 7} r="5.5" fill="#ef4444" />
        </g>
      )}
      {blinkRight && (
        <g className="vv-box vv-anim-twinkle">
          <circle cx={x + w - 2} cy={y + h - 3} r="4.5" fill="#fbbf24" />
          <circle cx={x + 3} cy={y + h - 3} r="4.5" fill="#fbbf24" />
        </g>
      )}
      {blinkLeft && (
        <g className="vv-box vv-anim-twinkle">
          <circle cx={x + w - 2} cy={y + 3} r="4.5" fill="#fbbf24" />
          <circle cx={x + 3} cy={y + 3} r="4.5" fill="#fbbf24" />
        </g>
      )}
    </g>
  )
}

/* Checkmark icon helper */
function CheckMark({ cx, cy, r = 10, bg = '#16a34a' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={bg} stroke={INK} strokeWidth="1.8" />
      <path
        d={`M ${cx - r * 0.42} ${cy + 0.5} L ${cx - r * 0.1} ${cy + r * 0.36} L ${cx + r * 0.46} ${cy - r * 0.34}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Vehicle parts (13 terms)
     ======================================================================== */

  battery: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-case`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={165} rx={78} ry={9} />
      {/* Carry handle */}
      <path
        d="M 104 64 L 104 44 Q 104 36 112 36 L 192 36 Q 200 36 200 44 L 200 64"
        fill="none"
        stroke="#475569"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Left negative terminal (-) */}
      <rect x="96" y="48" width="20" height="16" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <rect x="92" y="56" width="28" height="9" rx="3" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
      {/* Right positive terminal (+) */}
      <rect x="188" y="48" width="20" height="16" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <rect x="184" y="56" width="28" height="9" rx="3" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      {/* Sparks above terminals */}
      <g className="vv-box vv-anim-twinkle">
        <path d="M 198 30 L 194 40 L 201 40 L 196 48" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="vv-box vv-anim-twinkle-2">
        <StarFourPoint cx={216} cy={38} r={6} fill="#fbbf24" />
      </g>
      {/* Main casing */}
      <rect x="76" y="72" width="152" height="88" rx="10" fill={`url(#${uid}-case)`} stroke={INK} strokeWidth="2.6" />
      {/* Top blue lid */}
      <rect x="72" y="63" width="160" height="18" rx="6" fill="#285bcc" stroke={INK} strokeWidth="2.5" />
      <line x1="82" y1="69" x2="144" y2="69" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      {/* Vent cell caps */}
      {[118, 140, 164, 186].map((cx) => (
        <circle key={cx} cx={cx} cy="72" r="4" fill="#1e40af" stroke={INK} strokeWidth="1.5" />
      ))}
      {/* Minus and Plus badges */}
      <circle cx="104" cy="100" r="12" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <line x1="99" y1="100" x2="109" y2="100" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="200" cy="100" r="12" fill="#fee2e2" stroke={INK} strokeWidth="2" />
      <line x1="195" y1="100" x2="205" y2="100" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
      <line x1="200" y1="95" x2="200" y2="105" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
      {/* Center lightning bolt emblem */}
      <g className="vv-box vv-anim-rays">
        <polygon
          points="157,88 139,117 151,117 146,143 167,112 154,112"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
      {/* Side structural ribs */}
      <line x1="88" y1="126" x2="122" y2="126" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="88" y1="136" x2="122" y2="136" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="182" y1="126" x2="216" y2="126" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="182" y1="136" x2="216" y2="136" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  brakes: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <radialGradient id={`${uid}-disc`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="72%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </radialGradient>
      </defs>
      <GroundShadow cx={114} cy={166} rx={58} ry={8} />
      {/* Ventilated steel brake disc rotor */}
      <g>
        <circle cx="114" cy="98" r="56" fill={`url(#${uid}-disc)`} stroke={INK} strokeWidth="2.6" />
        <circle cx="114" cy="98" r="46" fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="6 6" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4
          const rx = 114 + Math.cos(a) * 36
          const ry = 98 + Math.sin(a) * 36
          return <circle key={i} cx={rx.toFixed(1)} cy={ry.toFixed(1)} r="3.2" fill="#475569" />
        })}
        <circle cx="114" cy="98" r="22" fill="#64748b" stroke={INK} strokeWidth="2.2" />
        {[0, 72, 144, 216, 288].map((deg) => {
          const a = (deg * Math.PI) / 180
          return (
            <circle
              key={deg}
              cx={(114 + Math.cos(a) * 13).toFixed(1)}
              cy={(98 + Math.sin(a) * 13).toFixed(1)}
              r="2.6"
              fill="#e2e8f0"
            />
          )
        })}
        <circle cx="114" cy="98" r="6" fill="#1e293b" />
      </g>
      {/* Red hydraulic brake caliper clamping left/top-left arc */}
      <path
        d="M 60 66 C 68 42 94 32 118 36 L 116 58 C 98 56 84 65 78 82 L 56 86 Z"
        fill="#ef4444"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="84" cy="56" r="4.5" fill="#fca5a5" stroke={INK} strokeWidth="1.6" />
      <circle cx="102" cy="48" r="4.5" fill="#fca5a5" stroke={INK} strokeWidth="1.6" />
      {/* Friction heat glow sparks at pad contact */}
      <g className="vv-box vv-anim-twinkle">
        <StarFourPoint cx={66} cy={92} r={7} fill="#fbbf24" />
        <line x1="56" y1="96" x2="46" y2="102" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Right panel: foot pressing brake pedal */}
      <rect x="188" y="34" width="92" height="126" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="234" y1="44" x2="220" y2="96" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '234px 44px' }}>
        <rect x="200" y="92" width="38" height="22" rx="5" fill="#334155" stroke={INK} strokeWidth="2.2" />
        <line x1="207" y1="98" x2="231" y2="98" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="207" y1="104" x2="231" y2="104" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        {/* Shoe pressing pedal */}
        <path
          d="M 254 58 L 268 72 L 236 98 C 226 104 214 98 218 88 L 244 62 Z"
          fill="#285bcc"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
      <DirectionArrow x1={219} y1={122} x2={219} y2={146} color="#ef4444" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  car: (uid) => (
    <VocabSvgCanvas bg="#eef5fc">
      <defs>
        <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      {/* Soft road strip & horizon */}
      <rect x="0" y="148" width="304" height="44" fill="#dbe5f0" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#94a3b8" strokeWidth="2" />
      <GroundShadow cx={152} cy={152} rx={104} ry={9} opacity={0.16} />
      {/* Sleek modern sedan profile */}
      <path
        d="M 46 124 L 46 106 Q 46 96 58 94 L 88 90 L 114 60 Q 122 52 136 52 L 188 52 Q 202 52 214 64 L 236 88 L 260 94 Q 272 98 272 110 L 272 126 Q 272 134 262 134 L 56 134 Q 46 134 46 124 Z"
        fill={`url(#${uid}-body)`}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Specular beltline highlight */}
      <path d="M 62 98 L 254 98" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      {/* Cabin windows */}
      <path
        d="M 100 88 L 120 62 Q 125 58 134 58 L 156 58 L 156 88 Z"
        fill="#dbeafe"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M 162 58 L 186 58 Q 198 58 208 68 L 226 88 L 162 88 Z"
        fill="#dbeafe"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Glass shine */}
      <line x1="176" y1="64" x2="192" y2="82" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      <line x1="126" y1="64" x2="138" y2="80" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      {/* Side mirror & door handles */}
      <path d="M 218 84 L 228 81 Q 232 84 228 89 L 218 89 Z" fill="#1e40af" stroke={INK} strokeWidth="1.8" />
      <line x1="138" y1="102" x2="148" y2="102" stroke="#e2e8f0" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="174" y1="102" x2="184" y2="102" stroke="#e2e8f0" strokeWidth="2.6" strokeLinecap="round" />
      {/* Lights & bumpers */}
      <path d="M 258 98 L 271 102 L 271 112 L 258 110 Z" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      <path d="M 46 100 L 56 100 L 56 112 L 46 112 Z" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <rect x="42" y="122" width="16" height="8" rx="4" fill="#334155" stroke={INK} strokeWidth="1.8" />
      <rect x="258" y="122" width="18" height="8" rx="4" fill="#334155" stroke={INK} strokeWidth="1.8" />
      {/* Wheels */}
      <AlloyWheel cx={96} cy={134} r={20} />
      <AlloyWheel cx={224} cy={134} r={20} />
    </VocabSvgCanvas>
  ),

  engine: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-block`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={84} ry={9} />
      {/* Exhaust manifold pipes on left */}
      <path
        d="M 88 86 L 64 86 Q 54 86 54 96 L 54 122 Q 54 132 68 132 L 88 132"
        fill="none"
        stroke="#64748b"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 88 86 L 64 86 Q 54 86 54 96 L 54 122 Q 54 132 68 132 L 88 132"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Air intake filter housing on right */}
      <rect x="214" y="66" width="38" height="32" rx="8" fill="#334155" stroke={INK} strokeWidth="2.3" />
      <line x1="222" y1="74" x2="244" y2="74" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="222" y1="82" x2="244" y2="82" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="222" y1="90" x2="244" y2="90" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <path d="M 198 78 L 214 78" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      {/* Main engine cylinder block & oil sump */}
      <path
        d="M 86 68 L 204 68 L 208 132 L 188 154 L 104 154 L 82 132 Z"
        fill={`url(#${uid}-block)`}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Top blue valve cover & oil cap */}
      <rect x="82" y="48" width="126" height="22" rx="7" fill="#285bcc" stroke={INK} strokeWidth="2.5" />
      <rect x="102" y="36" width="24" height="12" rx="4" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      {[140, 156, 172, 188].map((x) => (
        <line key={x} x1={x} y1="53" x2={x} y2="65" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
      ))}
      {/* Serpentine belt triangle */}
      <polygon
        points="145,86 116,130 176,130"
        fill="none"
        stroke="#1e293b"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Top water-pump pulley (spinning) */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '145px 86px' }}>
        <circle cx="145" cy="86" r="14" fill="#475569" stroke={INK} strokeWidth="2.2" />
        <line x1="135" y1="86" x2="155" y2="86" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="145" y1="76" x2="145" y2="96" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Bottom-left alternator pulley (spinning fast) */}
      <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '116px 130px' }}>
        <circle cx="116" cy="130" r="13" fill="#475569" stroke={INK} strokeWidth="2.2" />
        <line x1="107" y1="130" x2="125" y2="130" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="116" y1="121" x2="116" y2="139" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Bottom-right crankshaft pulley (spinning) */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '176px 130px' }}>
        <circle cx="176" cy="130" r="17" fill="#334155" stroke={INK} strokeWidth="2.2" />
        <circle cx="176" cy="130" r="6" fill="#94a3b8" />
        <line x1="163" y1="130" x2="189" y2="130" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  headlight: (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#fde047" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Night sky stars */}
      <circle cx="196" cy="28" r="1.8" fill="#e2e8f0" opacity="0.7" />
      <circle cx="254" cy="40" r="2.2" fill="#fef08a" opacity="0.8" />
      <circle cx="144" cy="22" r="1.5" fill="#cbd5e1" opacity="0.6" />
      {/* Night asphalt road */}
      <rect x="0" y="138" width="304" height="54" fill="#1e293b" />
      <line x1="138" y1="162" x2="178" y2="162" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="204" y1="162" x2="244" y2="162" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="268" y1="162" x2="296" y2="162" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
      {/* Luminous headlight beam cone */}
      <g className="vv-box vv-anim-rays">
        <polygon points="122,96 298,48 298,156 122,114" fill={`url(#${uid}-beam)`} />
        <polygon points="122,100 286,74 286,136 122,110" fill={`url(#${uid}-beam)`} />
      </g>
      {/* Front half of sleek car on left */}
      <path
        d="M 0 60 L 42 60 Q 58 60 72 74 L 92 90 L 120 96 Q 130 100 130 112 L 130 134 L 0 134 Z"
        fill="#285bcc"
        stroke="#93c5fd"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M 0 66 L 40 66 Q 52 66 64 78 L 76 88 L 0 88 Z" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="1.6" />
      {/* Glowing projector headlight assembly */}
      <path
        d="M 98 95 L 126 99 Q 130 106 126 114 L 100 113 Q 94 105 98 95 Z"
        fill="#fef9c3"
        stroke="#fbbf24"
        strokeWidth="2.4"
      />
      <circle cx="116" cy="105" r="7" fill="#ffffff" />
      <AlloyWheel cx={52} cy={136} r={22} />
    </VocabSvgCanvas>
  ),

  'hood (car)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-hood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={146} cy={156} rx={102} ry={9} />
      {/* Muted slate car body facing right */}
      <path
        d="M 42 128 L 42 106 Q 42 96 54 94 L 82 90 L 108 62 Q 116 54 130 54 L 178 54 Q 192 54 204 68 L 222 90 L 258 96 Q 266 100 266 114 L 266 134 L 42 134 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Engine bay recess exposed under front hood */}
      <path d="M 218 90 L 260 96 L 256 108 L 216 104 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      <rect x="226" y="90" width="22" height="10" rx="3" fill="#64748b" stroke={INK} strokeWidth="1.6" />
      {/* Windows */}
      <path d="M 94 88 L 114 62 L 150 62 L 150 88 Z" fill="#f1f5f9" stroke={INK} strokeWidth="1.8" />
      <path d="M 156 62 L 180 62 Q 190 62 200 72 L 214 88 L 156 88 Z" fill="#f1f5f9" stroke={INK} strokeWidth="1.8" />
      {/* Prop rod holding hood up */}
      <line x1="248" y1="96" x2="244" y2="58" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      {/* HIGHLIGHTED RAISED FRONT HOOD */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 216 88 L 260 44 Q 266 40 270 46 L 224 92 Z"
          fill={`url(#${uid}-hood)`}
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </g>
      {/* Focal highlight badge & arrow targeting the front hood */}
      <DirectionArrow x1={206} y1={28} x2={236} y2={54} color="#ef4444" width={3.4} head={9} />
      <AlloyWheel cx={88} cy={136} r={19} />
      <AlloyWheel cx={216} cy={136} r={19} />
    </VocabSvgCanvas>
  ),

  'turn signal / indicator (UK, for a turn signal)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-fender`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={126} cy={166} rx={78} ry={8} />
      {/* Close-up car front-right corner fender */}
      <path
        d="M 30 62 L 146 62 Q 186 62 202 92 L 210 144 Q 210 154 198 154 L 30 154 Z"
        fill={`url(#${uid}-fender)`}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Wheel arch cutout on left */}
      <path d="M 30 154 A 42 42 0 0 1 102 154 Z" fill="#0f172a" stroke={INK} strokeWidth="2.2" />
      <path d="M 30 154 A 28 28 0 0 1 86 154 Z" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
      {/* Main white headlight housing adjacent */}
      <path d="M 122 86 L 166 86 L 162 114 L 118 114 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <circle cx="144" cy="100" r="9" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.8" />
      {/* AMBER TURN SIGNAL LAMP + pulsing light rings */}
      <g className="vv-box vv-anim-pulse-ring">
        <circle cx="186" cy="102" r="24" fill="none" stroke="#f59e0b" strokeWidth="3" />
      </g>
      <path
        d="M 166 86 L 194 90 Q 204 102 198 116 L 162 114 Z"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <g className="vv-box vv-anim-twinkle">
        <circle cx="182" cy="102" r="8" fill="#fef08a" />
        {[ -32, 0, 32 ].map((deg) => {
          const a = (deg * Math.PI) / 180
          return (
            <line
              key={deg}
              x1={(208 + Math.cos(a) * 4).toFixed(1)}
              y1={(102 + Math.sin(a) * 4).toFixed(1)}
              x2={(208 + Math.cos(a) * 16).toFixed(1)}
              y2={(102 + Math.sin(a) * 16).toFixed(1)}
              stroke="#f59e0b"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )
        })}
      </g>
      {/* Dashboard cluster blinker pill in top-right */}
      <rect x="192" y="22" width="90" height="42" rx="12" fill="#0f172a" stroke={INK} strokeWidth="2.2" />
      <g className="vv-box vv-anim-twinkle">
        <polygon points="206,43 220,31 220,38 230,38 230,48 220,48 220,55" fill="#22c55e" />
        <polygon points="268,43 254,31 254,38 244,38 244,48 254,48 254,55" fill="#22c55e" />
      </g>
    </VocabSvgCanvas>
  ),

  'oil (car)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-jug`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={76} ry={8} />
      {/* Tilted motor oil jug pouring golden oil */}
      <g transform="rotate(24 128 92)">
        {/* Jug body with cutout handle */}
        <path
          d="M 86 42 L 116 42 L 126 56 L 160 62 Q 170 64 170 76 L 170 138 Q 170 148 158 148 L 84 148 Q 74 148 74 138 L 74 56 Q 74 42 86 42 Z"
          fill={`url(#${uid}-jug)`}
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Ergonomic handle hole */}
        <rect x="138" y="74" width="18" height="42" rx="8" fill="#f4f8fd" stroke={INK} strokeWidth="2.2" />
        {/* Pour spout & screw neck */}
        <rect x="90" y="24" width="20" height="18" rx="3" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
        {/* Label with car-gear & oil-drop icon */}
        <rect x="86" y="74" width="42" height="54" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <path
          d="M 107 84 C 107 84 117 98 117 105 A 10 10 0 1 1 97 105 C 97 98 107 84 107 84 Z"
          fill="#f59e0b"
          stroke={INK}
          strokeWidth="1.6"
        />
      </g>
      {/* Pouring golden stream & animated oil droplet */}
      <path d="M 150 48 Q 186 58 196 96" fill="none" stroke="#f59e0b" strokeWidth="5.5" strokeLinecap="round" />
      <g className="vv-box vv-anim-drip">
        <path
          d="M 196 98 C 196 98 205 110 205 116 A 9 9 0 1 1 187 116 C 187 110 196 98 196 98 Z"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2"
        />
      </g>
      {/* Engine funnel & valve port at bottom-right */}
      <polygon points="172,132 220,132 204,154 188,154" fill="#3b82f6" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="166" y="154" width="60" height="14" rx="4" fill="#475569" stroke={INK} strokeWidth="2.3" />
    </VocabSvgCanvas>
  ),

  seatbelt: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-seat`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>
      <GroundShadow cx={116} cy={170} rx={62} ry={8} />
      {/* Bucket car seat on left */}
      <rect x="86" y="20" width="52" height="28" rx="10" fill="#475569" stroke={INK} strokeWidth="2.4" />
      <line x1="100" y1="48" x2="100" y2="56" stroke={INK} strokeWidth="3" />
      <line x1="124" y1="48" x2="124" y2="56" stroke={INK} strokeWidth="3" />
      <path
        d="M 70 64 Q 70 54 84 54 L 140 54 Q 154 54 154 64 L 148 144 L 76 144 Z"
        fill={`url(#${uid}-seat)`}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="64" y="140" width="96" height="24" rx="9" fill="#334155" stroke={INK} strokeWidth="2.5" />
      {/* Diagonal & lap seatbelt webbing across seat */}
      <path d="M 68 58 L 148 140" stroke="#0f172a" strokeWidth="13" strokeLinecap="round" />
      <path d="M 68 58 L 148 140" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="5 5" />
      <path d="M 70 138 L 148 138" stroke="#0f172a" strokeWidth="11" strokeLinecap="round" />
      {/* Zoomed foreground callout circle showing metal tongue clicking into red buckle */}
      <circle cx="222" cy="98" r="54" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />
      {/* Buckle base (bottom-right of circle) */}
      <g transform="rotate(-36 222 98)">
        <rect x="224" y="82" width="42" height="32" rx="6" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
        <rect x="228" y="88" width="14" height="20" rx="3" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
        {/* Sliding metal tongue & strap clicking in */}
        <g className="vv-box vv-anim-slide-right">
          <rect x="166" y="87" width="32" height="22" fill="#0f172a" stroke={INK} strokeWidth="2" />
          <path
            d="M 198 89 L 216 89 Q 221 89 221 94 L 221 102 Q 221 107 216 107 L 198 107 Z"
            fill="#e2e8f0"
            stroke={INK}
            strokeWidth="2.2"
          />
          <rect x="206" y="94" width="8" height="8" rx="1.5" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
        </g>
      </g>
      <CheckMark cx={258} cy={54} r={12} />
    </VocabSvgCanvas>
  ),

  'steering wheel': (uid) => (
    <VocabSvgCanvas bg="#eef4fb">
      <defs>
        <radialGradient id={`${uid}-dash`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </radialGradient>
      </defs>
      {/* Subtle instrument binnacle behind wheel */}
      <path d="M 68 88 A 84 62 0 0 1 236 88 L 246 112 L 58 112 Z" fill={`url(#${uid}-dash)`} stroke={INK} strokeWidth="2.2" />
      <circle cx="122" cy="76" r="18" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.65" />
      <circle cx="182" cy="76" r="18" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.65" />
      {/* Curved left/right turn guide arrows above */}
      <DirectionArrow x1={122} y1={26} x2={88} y2={36} color="#285bcc" width={2.8} head={7} />
      <DirectionArrow x1={182} y1={26} x2={216} y2={36} color="#285bcc" width={2.8} head={7} />
      {/* Rotating 3-spoke steering wheel */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 104px' }}>
        <circle cx="152" cy="108" r="60" fill="#0f172a" opacity="0.1" />
        {/* Spokes */}
        <path
          d="M 100 98 L 134 100 L 144 156 L 160 156 L 170 100 L 204 98 L 204 112 L 176 116 L 164 160 L 140 160 L 128 116 L 100 112 Z"
          fill="#94a3b8"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Outer thick leather wheel rim */}
        <circle cx="152" cy="104" r="58" fill="none" stroke={INK} strokeWidth="15" />
        <circle cx="152" cy="104" r="58" fill="none" stroke="#334155" strokeWidth="10.5" />
        <circle cx="152" cy="104" r="53" fill="none" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />
        {/* Top center rally stripe */}
        <line x1="152" y1="40" x2="152" y2="52" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
        {/* Center horn airbag pad */}
        <circle cx="152" cy="104" r="22" fill="#1e293b" stroke={INK} strokeWidth="2.5" />
        <circle cx="152" cy="104" r="10" fill="#285bcc" stroke="#93c5fd" strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  tire: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-tread`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={166} rx={72} ry={10} opacity={0.15} />
      {/* 3D wide tire tread cylinder shoulder on right */}
      <path
        d="M 138 34 L 178 34 A 48 64 0 0 1 178 162 L 138 162 Z"
        fill={`url(#${uid}-tread)`}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Angled rubber tread blocks along outer crown */}
      {[46, 62, 78, 94, 110, 126, 142].map((y) => (
        <g key={y}>
          <path d={`M 164 ${y} L 184 ${y + 6}`} stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
          <path d={`M 192 ${y + 6} L 208 ${y}`} stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      ))}
      {/* Front sidewall ellipse */}
      <ellipse cx="138" cy="98" rx="52" ry="64" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="138" cy="98" rx="44" ry="55" fill="none" stroke="#475569" strokeWidth="1.6" />
      {/* Alloy 5-spoke rim */}
      <ellipse cx="138" cy="98" rx="33" ry="42" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="138" cy="98" rx="26" ry="33" fill="#94a3b8" stroke={INK} strokeWidth="1.6" />
      {[0, 72, 144, 216, 288].map((deg) => {
        const a = (deg * Math.PI) / 180
        return (
          <line
            key={deg}
            x1="138"
            y1="98"
            x2={(138 + Math.cos(a) * 26).toFixed(1)}
            y2={(98 + Math.sin(a) * 33).toFixed(1)}
            stroke="#f8fafc"
            strokeWidth="6"
            strokeLinecap="round"
          />
        )
      })}
      <ellipse cx="138" cy="98" rx="10" ry="12" fill="#285bcc" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'trunk (car)': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-trunk`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={150} cy={156} rx={102} ry={9} />
      {/* Car facing LEFT so rear trunk is prominently on the RIGHT */}
      <path
        d="M 42 134 L 42 112 Q 42 98 54 94 L 86 88 L 106 66 Q 118 54 134 54 L 180 54 Q 194 54 204 66 L 222 88 L 258 92 L 262 134 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Open rear cargo trunk interior + stowed suitcase */}
      <path d="M 216 88 L 258 92 L 256 112 L 214 110 Z" fill="#fef3c7" stroke={INK} strokeWidth="2" />
      <rect x="224" y="82" width="24" height="20" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="2" />
      <path d="M 231 82 L 231 77 L 241 77 L 241 82" fill="none" stroke={INK} strokeWidth="1.8" />
      {/* Muted windows */}
      <path d="M 94 88 L 110 64 Q 118 60 128 60 L 152 60 L 152 88 Z" fill="#f1f5f9" stroke={INK} strokeWidth="1.8" />
      <path d="M 158 60 L 182 60 Q 192 60 200 70 L 212 88 L 158 88 Z" fill="#f1f5f9" stroke={INK} strokeWidth="1.8" />
      {/* Gas strut holding trunk lid open */}
      <line x1="224" y1="88" x2="236" y2="56" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      {/* HIGHLIGHTED RAISED REAR TRUNK LID */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 214 86 L 256 42 Q 264 40 266 48 L 224 90 Z"
          fill={`url(#${uid}-trunk)`}
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </g>
      <rect x="252" y="102" width="10" height="12" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <DirectionArrow x1={202} y1={28} x2={234} y2={54} color="#ef4444" width={3.4} head={9} />
      <AlloyWheel cx={90} cy={136} r={19} />
      <AlloyWheel cx={214} cy={136} r={19} />
    </VocabSvgCanvas>
  ),

  windshield: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={94} ry={9} />
      {/* Side mirrors */}
      <rect x="52" y="82" width="18" height="12" rx="5" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <rect x="234" y="82" width="18" height="12" rx="5" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      {/* Front-facing car body & tires (muted so windshield pops) */}
      <rect x="68" y="138" width="24" height="28" rx="6" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <rect x="212" y="138" width="24" height="28" rx="6" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <path
        d="M 62 120 Q 62 98 80 94 L 224 94 Q 242 98 242 120 L 242 146 Q 242 154 232 154 L 72 154 Q 62 154 62 146 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.5"
      />
      <rect x="74" y="114" width="28" height="14" rx="5" fill="#fef9c3" stroke={INK} strokeWidth="2" />
      <rect x="202" y="114" width="28" height="14" rx="5" fill="#fef9c3" stroke={INK} strokeWidth="2" />
      <rect x="114" y="118" width="76" height="16" rx="5" fill="#475569" stroke={INK} strokeWidth="2" />
      {/* Roof frame + HIGHLIGHTED TRAPEZOIDAL WINDSHIELD */}
      <path
        d="M 80 94 L 98 44 Q 102 36 114 36 L 190 36 Q 202 36 206 44 L 224 94 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M 88 90 L 103 44 L 201 44 L 216 90 Z"
        fill={`url(#${uid}-glass)`}
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Glass diagonal reflections */}
      <line x1="116" y1="52" x2="104" y2="82" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
      <line x1="126" y1="52" x2="118" y2="74" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      {/* Dual sweeping windshield wipers */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '126px 90px' }}>
        <line x1="126" y1="90" x2="118" y2="56" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '178px 90px' }}>
        <line x1="178" y1="90" x2="170" y2="56" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={188} cy={56} r={7} fill="#ffffff" className="vv-anim-twinkle" />
      <DirectionArrow x1={256} y1={46} x2={216} y2={62} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Fuel and maintenance (14 terms)
     ======================================================================== */

  'auto repair shop': () => (
    <VocabSvgCanvas bg="#eef5fc">
      {/* Forecourt ground */}
      <rect x="0" y="152" width="304" height="40" fill="#cbd5e1" />
      <line x1="0" y1="152" x2="304" y2="152" stroke={INK} strokeWidth="2.2" />
      {/* Two-bay auto service building */}
      <rect x="28" y="54" width="248" height="98" rx="4" fill="#f8fafc" stroke={INK} strokeWidth="2.5" />
      {/* Blue fascia roof band */}
      <rect x="22" y="42" width="260" height="18" rx="5" fill="#285bcc" stroke={INK} strokeWidth="2.5" />
      {/* Rooftop circular wrench-and-gear emblem */}
      <circle cx="152" cy="32" r="20" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      <path
        d="M 144 40 L 156 28 M 154 24 A 5 5 0 1 1 160 30"
        fill="none"
        stroke={INK}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Left open bay with car elevated on hydraulic lift */}
      <rect x="44" y="74" width="104" height="78" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <line x1="66" y1="118" x2="66" y2="152" stroke="#94a3b8" strokeWidth="4" />
      <line x1="126" y1="118" x2="126" y2="152" stroke="#94a3b8" strokeWidth="4" />
      <line x1="56" y1="118" x2="136" y2="118" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M 60 112 L 66 96 L 82 86 L 112 86 L 126 98 L 132 112 Z"
        fill="#ef4444"
        stroke="#ffffff"
        strokeWidth="1.6"
      />
      <circle cx="74" cy="112" r="7" fill="#cbd5e1" />
      <circle cx="118" cy="112" r="7" fill="#cbd5e1" />
      {/* Right service bay with partially rolled-up shutter + office window */}
      <rect x="164" y="74" width="66" height="78" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      {[84, 96, 108, 120, 132, 142].map((y) => (
        <line key={y} x1="164" y1={y} x2="230" y2={y} stroke="#94a3b8" strokeWidth="1.8" />
      ))}
      <rect x="240" y="82" width="24" height="32" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="2" />
      {/* Stacked spare tires outside */}
      <rect x="242" y="138" width="24" height="7" rx="3" fill="#1e293b" stroke={INK} strokeWidth="1.8" />
      <rect x="242" y="145" width="24" height="7" rx="3" fill="#1e293b" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'car wash': () => (
    <VocabSvgCanvas bg="#e6f6fe">
      <GroundShadow cx={152} cy={164} rx={104} ry={8} />
      {/* Overhead spray arch frame */}
      <path
        d="M 44 162 L 44 30 Q 44 20 56 20 L 248 20 Q 260 20 260 30 L 260 162"
        fill="none"
        stroke="#0284c7"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* Top water spray jets */}
      <line x1="116" y1="28" x2="124" y2="54" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain" />
      <line x1="152" y1="28" x2="152" y2="56" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain-2" />
      <line x1="188" y1="28" x2="180" y2="54" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-rain-3" />
      {/* Front-facing red car in center */}
      <rect x="98" y="136" width="18" height="22" rx="5" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <rect x="188" y="136" width="18" height="22" rx="5" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <path
        d="M 92 114 Q 92 98 106 94 L 198 94 Q 212 98 212 114 L 212 142 L 92 142 Z"
        fill="#ef4444"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path d="M 106 94 L 118 62 L 186 62 L 198 94 Z" fill="#bae6fd" stroke={INK} strokeWidth="2.3" />
      <circle cx="112" cy="116" r="7" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      <circle cx="192" cy="116" r="7" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      {/* Left spinning foamy brush roller */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '72px 104px' }}>
        <circle cx="72" cy="104" r="28" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.2" strokeDasharray="7 4" />
        <circle cx="72" cy="104" r="16" fill="#bae6fd" />
      </g>
      <line x1="72" y1="24" x2="72" y2="160" stroke={INK} strokeWidth="3.5" />
      {/* Right spinning foamy brush roller */}
      <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '232px 104px' }}>
        <circle cx="232" cy="104" r="28" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.2" strokeDasharray="7 4" />
        <circle cx="232" cy="104" r="16" fill="#bae6fd" />
      </g>
      <line x1="232" y1="24" x2="232" y2="160" stroke={INK} strokeWidth="3.5" />
      {/* Floating soap bubbles & clean sparkle */}
      <circle cx="110" cy="48" r="6" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.8" className="vv-box vv-anim-float" />
      <circle cx="198" cy="46" r="8" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.8" className="vv-box vv-anim-float-delay" />
      <StarFourPoint cx={152} cy={78} r={8} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'check the oil': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Engine dipstick tube in bottom-left */}
      <rect x="24" y="132" width="76" height="44" rx="8" fill="#475569" stroke={INK} strokeWidth="2.4" />
      <path d="M 70 132 L 82 108" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
      <path d="M 70 132 L 82 108" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      {/* Magnified inspection callout circle on right */}
      <circle cx="210" cy="84" r="52" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />
      {/* Hand gripping yellow dipstick ring pull on left */}
      <circle cx="58" cy="64" r="14" fill="none" stroke="#f59e0b" strokeWidth="6" />
      <circle cx="58" cy="64" r="14" fill="none" stroke={INK} strokeWidth="2" />
      <rect x="30" y="54" width="24" height="20" rx="8" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      {/* Long steel dipstick blade extending into magnifier */}
      <line x1="72" y1="66" x2="246" y2="90" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
      {/* Golden-amber oil film between two min/max notch lines */}
      <line x1="194" y1="83" x2="244" y2="90" stroke="#f59e0b" strokeWidth="6.5" strokeLinecap="round" />
      <line x1="194" y1="75" x2="192" y2="91" stroke={INK} strokeWidth="2.2" />
      <line x1="228" y1="80" x2="226" y2="96" stroke={INK} strokeWidth="2.2" />
      {/* Dripping oil drop from dipstick tip */}
      <g className="vv-box vv-anim-drip">
        <path
          d="M 244 96 C 244 96 250 105 250 110 A 6 6 0 1 1 238 110 C 238 105 244 96 244 96 Z"
          fill="#f59e0b"
          stroke={INK}
          strokeWidth="1.8"
        />
      </g>
      <CheckMark cx={246} cy={46} r={12} />
    </VocabSvgCanvas>
  ),

  'check the tires': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={96} cy={168} rx={68} ry={8} />
      {/* Close-up car tire arc on left */}
      <circle cx="84" cy="112" r="56" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      <circle cx="84" cy="112" r="34" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <circle cx="84" cy="112" r="12" fill="#475569" stroke={INK} strokeWidth="1.8" />
      {/* Brass valve stem sticking out right-top of rim */}
      <line x1="116" y1="98" x2="138" y2="90" stroke="#eab308" strokeWidth="5" strokeLinecap="round" />
      {/* Hose connecting valve stem to pressure gauge dial */}
      <path d="M 138 90 C 166 80 168 122 198 112" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      {/* Hand holding circular tire pressure gauge */}
      <rect x="200" y="114" width="24" height="36" rx="8" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <circle cx="212" cy="78" r="42" fill="#ffffff" stroke="#285bcc" strokeWidth="3.2" />
      {/* Red low zone & green safe pressure zone arcs */}
      <path d="M 182 94 A 34 34 0 0 1 196 48" fill="none" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
      <path d="M 200 46 A 34 34 0 0 1 242 64" fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      {/* Animated gauge needle pointing to green safe zone */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '212px 78px' }}>
        <line x1="212" y1="78" x2="226" y2="52" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <circle cx="212" cy="78" r="4.5" fill={INK} />
      <CheckMark cx={254} cy={42} r={11} />
    </VocabSvgCanvas>
  ),

  diesel: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-dcan`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#eab308" />
        </linearGradient>
      </defs>
      <GroundShadow cx={148} cy={168} rx={88} ry={8} />
      {/* Heavy-duty yellow diesel canister on left */}
      <rect x="56" y="54" width="98" height="108" rx="12" fill={`url(#${uid}-dcan)`} stroke={INK} strokeWidth="2.6" />
      <rect x="74" y="40" width="38" height="14" rx="5" fill="#eab308" stroke={INK} strokeWidth="2.2" />
      <path d="M 122 54 L 138 34 L 148 40 L 136 54" fill="#15803d" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Heavy semi-truck silhouette badge on diesel container */}
      <rect x="68" y="76" width="74" height="62" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect x="74" y="92" width="36" height="24" rx="3" fill="#15803d" stroke={INK} strokeWidth="1.8" />
      <path d="M 112 98 L 128 98 L 134 108 L 134 116 L 112 116 Z" fill="#285bcc" stroke={INK} strokeWidth="1.8" />
      <circle cx="84" cy="118" r="5.5" fill={INK} />
      <circle cx="100" cy="118" r="5.5" fill={INK} />
      <circle cx="124" cy="118" r="5.5" fill={INK} />
      {/* Green/black diesel dispenser nozzle & thick amber droplet on right */}
      <path
        d="M 184 96 L 218 72 L 236 86 L 204 114 Z"
        fill="#15803d"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 218 72 L 256 54" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
      <path d="M 188 108 C 178 134 196 158 220 162" fill="none" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
      <g className="vv-box vv-anim-drip">
        <path
          d="M 256 66 C 256 66 266 80 266 87 A 10 10 0 1 1 246 87 C 246 80 256 66 256 66 Z"
          fill="#d97706"
          stroke={INK}
          strokeWidth="2"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'fill up': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={108} cy={166} rx={72} ry={8} />
      {/* Car rear fender on left with open fuel tank door */}
      <path
        d="M 24 72 L 136 72 Q 156 72 162 94 L 166 156 L 24 156 Z"
        fill="#3b82f6"
        stroke={INK}
        strokeWidth="2.5"
      />
      <path d="M 24 156 A 38 38 0 0 1 92 156 Z" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <circle cx="106" cy="108" r="15" fill="#0f172a" stroke={INK} strokeWidth="2.2" />
      {/* Fuel pump nozzle inserted into tank */}
      <path d="M 108 108 L 146 92" stroke="#cbd5e1" strokeWidth="7" strokeLinecap="round" />
      <path
        d="M 142 84 L 182 74 L 188 96 L 148 106 Z"
        fill="#16a34a"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 184 88 C 206 96 206 144 228 156" fill="none" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
      {/* Animated fuel pulse chevrons flowing into tank */}
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={140} y1={60} x2={112} y2={60} color="#16a34a" width={3} head={7} />
      </g>
      {/* Prominent FULL fuel-gauge card on top-right */}
      <rect x="184" y="22" width="100" height="86" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.3" />
      <path d="M 202 82 A 34 34 0 0 1 266 82" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
      <path d="M 202 82 A 34 34 0 0 1 266 82" fill="none" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" />
      {/* Needle pointing all the way right to FULL */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '234px 82px' }}>
        <line x1="234" y1="82" x2="260" y2="62" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
      </g>
      <circle cx="234" cy="82" r="5" fill={INK} />
      <CheckMark cx={268} cy={36} r={10} />
    </VocabSvgCanvas>
  ),

  fuel: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-jerry`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      <GroundShadow cx={120} cy={168} rx={64} ry={8} />
      {/* Classic red steel jerrycan on left */}
      <path
        d="M 68 48 L 138 48 L 160 68 L 160 152 Q 160 162 150 162 L 68 162 Q 58 162 58 152 L 58 58 Q 58 48 68 48 Z"
        fill={`url(#${uid}-jerry)`}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Top carry handle cutout & angled spout */}
      <rect x="70" y="56" width="46" height="12" rx="5" fill="#f4f8fd" stroke={INK} strokeWidth="2.2" />
      <path d="M 144 54 L 164 34 L 174 42 L 154 62 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      {/* Embossed X reinforcement ribs */}
      <rect x="72" y="80" width="74" height="68" rx="8" fill="#b91c1c" opacity="0.35" />
      <line x1="78" y1="86" x2="140" y2="142" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" />
      <line x1="140" y1="86" x2="78" y2="142" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" />
      <circle cx="109" cy="114" r="10" fill="#ef4444" stroke="#fca5a5" strokeWidth="2.4" />
      {/* Right side: glowing golden fuel droplet containing animated energy flame */}
      <path
        d="M 226 46 C 226 46 266 94 266 118 A 40 40 0 1 1 186 118 C 186 94 226 46 226 46 Z"
        fill="#fef3c7"
        stroke="#f59e0b"
        strokeWidth="3"
      />
      <g className="vv-box vv-anim-flame">
        <path
          d="M 226 78 C 238 96 246 106 246 120 A 20 20 0 1 1 206 120 C 206 106 214 96 226 78 Z"
          fill="#f97316"
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M 226 98 C 232 108 236 114 236 122 A 10 10 0 1 1 216 122 C 216 114 220 108 226 98 Z"
          fill="#fbbf24"
        />
      </g>
    </VocabSvgCanvas>
  ),

  garage: () => (
    <VocabSvgCanvas bg="#eef5fc">
      {/* Driveway & lawn */}
      <rect x="0" y="148" width="304" height="44" fill="#bbf7d0" />
      <polygon points="74,148 230,148 258,192 46,192" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      {/* Residential gabled garage building */}
      <rect x="52" y="64" width="200" height="86" fill="#f8fafc" stroke={INK} strokeWidth="2.5" />
      <polygon points="38,68 152,20 266,68" fill="#475569" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="152" cy="46" r="9" fill="#bae6fd" stroke={INK} strokeWidth="2" />
      {/* Dark interior bay with parked blue car inside */}
      <rect x="76" y="78" width="152" height="72" fill="#1e293b" stroke={INK} strokeWidth="2.3" />
      {/* Front-facing parked car snugly inside garage */}
      <rect x="110" y="134" width="14" height="16" rx="3" fill="#0f172a" />
      <rect x="180" y="134" width="14" height="16" rx="3" fill="#0f172a" />
      <path d="M 106 118 L 118 98 L 186 98 L 198 118 L 198 140 L 106 140 Z" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.6" />
      <path d="M 120 116 L 126 102 L 178 102 L 184 116 Z" fill="#dbeafe" />
      <circle cx="120" cy="126" r="5" fill="#fef08a" />
      <circle cx="184" cy="126" r="5" fill="#fef08a" />
      {/* Segmented overhead garage door raised partway at top */}
      <rect x="76" y="78" width="152" height="22" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <line x1="76" y1="89" x2="228" y2="89" stroke="#94a3b8" strokeWidth="2" />
      {/* Exterior wall sconce lights */}
      <circle cx="64" cy="92" r="5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <circle cx="240" cy="92" r="5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'gasoline / gas': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-gas`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={196} cy={168} rx={58} ry={8} />
      {/* Coiled hose & classic red/blue gasoline pump nozzle on left */}
      <path d="M 26 154 C 46 154 52 108 74 96" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
      <path
        d="M 68 88 L 122 58 L 136 80 L 84 110 Z"
        fill="#ef4444"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Trigger guard */}
      <path d="M 88 106 L 106 118 L 128 104 L 122 88" fill="none" stroke="#94a3b8" strokeWidth="3.2" strokeLinejoin="round" />
      {/* Curved aluminum spout */}
      <path d="M 128 68 L 176 58 Q 188 58 190 72" fill="none" stroke="#cbd5e1" strokeWidth="7" strokeLinecap="round" />
      <path d="M 128 68 L 176 58 Q 188 58 190 72" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* Falling amber gasoline stream & droplet into clear tank cylinder */}
      <line x1="190" y1="76" x2="190" y2="124" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
      <g className="vv-box vv-anim-drip">
        <circle cx="190" cy="92" r="5" fill="#f59e0b" />
      </g>
      {/* Translucent graduated fuel cylinder on right */}
      <rect x="154" y="88" width="84" height="74" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="157" y="116" width="78" height="43" rx="8" fill={`url(#${uid}-gas)`} />
      {/* Subtle volatile vapor waves */}
      <path d="M 178 108 Q 182 100 178 94" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 206 108 Q 210 100 206 94" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />
      {[102, 118, 134, 148].map((y) => (
        <line key={y} x1="224" y1={y} x2="234" y2={y} stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      ))}
    </VocabSvgCanvas>
  ),

  'gas station': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Forecourt asphalt */}
      <rect x="0" y="148" width="304" height="44" fill="#cbd5e1" />
      <line x1="0" y1="148" x2="304" y2="148" stroke={INK} strokeWidth="2.2" />
      {/* Canopy pillars */}
      <rect x="52" y="54" width="12" height="94" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <rect x="176" y="54" width="12" height="94" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      {/* Tall flat canopy with blue & red stripes */}
      <rect x="20" y="28" width="198" height="26" rx="6" fill="#285bcc" stroke={INK} strokeWidth="2.5" />
      <rect x="20" y="38" width="198" height="7" fill="#ef4444" />
      {/* Two fuel pumps on island */}
      <rect x="78" y="92" width="28" height="56" rx="4" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      <rect x="83" y="100" width="18" height="14" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.5" />
      <path d="M 106 112 C 114 118 114 138 106 140" fill="none" stroke={INK} strokeWidth="2.5" />
      <rect x="132" y="92" width="28" height="56" rx="4" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      <rect x="137" y="100" width="18" height="14" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.5" />
      {/* Compact car pulled up at pump */}
      <path d="M 40 144 L 44 128 L 62 114 L 96 114 L 112 128 L 116 144 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <circle cx="58" cy="146" r="10" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <circle cx="98" cy="146" r="10" fill="#1e293b" stroke={INK} strokeWidth="2" />
      {/* Roadside numeric price pylon sign on right (numbers + $ only) */}
      <rect x="254" y="98" width="8" height="50" fill="#64748b" stroke={INK} strokeWidth="2" />
      <rect x="230" y="32" width="56" height="68" rx="7" fill="#0f172a" stroke={INK} strokeWidth="2.4" />
      <circle cx="258" cy="48" r="9" fill="#fbbf24" />
      <text x="258" y="72" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="800">$3.49</text>
      <text x="258" y="89" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="800">$3.79</text>
    </VocabSvgCanvas>
  ),

  mechanic: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={78} ry={8} />
      {/* Subtle car silhouette in background */}
      <path d="M 28 134 L 40 112 L 88 112 L 102 134 Z" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />
      {/* Mechanic torso in blue coveralls */}
      <path
        d="M 102 164 L 108 108 Q 110 94 126 94 L 178 94 Q 194 94 196 108 L 202 164 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* White undershirt collar & coverall straps */}
      <polygon points="138,94 166,94 152,114" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect x="122" y="122" width="22" height="20" rx="3" fill="#1d4ed8" stroke={INK} strokeWidth="1.8" />
      {/* Head & smiling face */}
      <circle cx="152" cy="66" r="24" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <circle cx="144" cy="66" r="2.5" fill={INK} />
      <circle cx="160" cy="66" r="2.5" fill={INK} />
      <path d="M 145 76 Q 152 82 159 76" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      {/* Blue peaked mechanic cap */}
      <path d="M 128 58 A 24 22 0 0 1 176 58 Z" fill="#1d4ed8" stroke={INK} strokeWidth="2.4" />
      <path d="M 126 58 L 186 58 Q 188 52 174 52 L 128 54 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      {/* Raised right arm holding chrome open-end wrench */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '196px 112px' }}>
        <path d="M 192 114 L 222 86" stroke={INK} strokeWidth="20" strokeLinecap="round" />
        <path d="M 192 114 L 222 86" stroke="#285bcc" strokeWidth="15.5" strokeLinecap="round" />
        <line x1="226" y1="82" x2="244" y2="44" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <line x1="226" y1="82" x2="244" y2="44" stroke="#cbd5e1" strokeWidth="5.8" strokeLinecap="round" />
        <path d="M 238 36 A 10 10 0 1 1 252 46 L 245 42 L 242 45 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
        <circle cx="226" cy="82" r="8" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      </g>
      {/* Red tool chest beside mechanic */}
      <rect x="44" y="128" width="46" height="36" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <line x1="48" y1="140" x2="86" y2="140" stroke={INK} strokeWidth="1.8" />
      <line x1="48" y1="152" x2="86" y2="152" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'oil change': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Car underside lifted at top of frame */}
      <rect x="34" y="20" width="144" height="30" rx="8" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
      <rect x="64" y="50" width="84" height="20" rx="5" fill="#475569" stroke={INK} strokeWidth="2.3" />
      <circle cx="48" cy="48" r="14" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <circle cx="164" cy="48" r="14" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      {/* Used dark oil draining from oil pan plug into catch pan */}
      <rect x="98" y="70" width="16" height="7" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />
      <line x1="106" y1="78" x2="106" y2="136" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      <g className="vv-box vv-anim-drip">
        <circle cx="106" cy="98" r="5" fill="#1e293b" />
      </g>
      <polygon points="68,138 144,138 134,162 78,162" fill="#64748b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <ellipse cx="106" cy="138" rx="34" ry="5" fill="#1e293b" />
      {/* Replacement arrow -> fresh golden oil jug + clean blue oil filter on right */}
      <DirectionArrow x1={160} y1={112} x2={194} y2={112} color="#16a34a" width={3.4} head={8} />
      <rect x="206" y="78" width="54" height="78" rx="9" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      <rect x="216" y="66" width="18" height="12" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <path
        d="M 233 98 C 233 98 243 112 243 118 A 10 10 0 1 1 223 118 C 223 112 233 98 233 98 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.8"
      />
      {/* Spin-on new oil filter cylinder */}
      <rect x="250" y="122" width="28" height="38" rx="5" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <CheckMark cx={264} cy={58} r={11} />
    </VocabSvgCanvas>
  ),

  'repair shop': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Workshop interior wall & concrete floor */}
      <rect x="0" y="146" width="304" height="46" fill="#cbd5e1" />
      <line x1="0" y1="146" x2="304" y2="146" stroke={INK} strokeWidth="2.2" />
      {/* Hanging shop lamp */}
      <line x1="152" y1="0" x2="152" y2="24" stroke={INK} strokeWidth="2.4" />
      <polygon points="132,38 172,38 162,24 142,24" fill="#475569" stroke={INK} strokeWidth="2.2" />
      <polygon points="132,38 172,38 202,94 102,94" fill="#fef08a" opacity="0.28" />
      {/* Wall pegboard with hung tools */}
      <rect x="24" y="34" width="74" height="52" rx="5" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <line x1="40" y1="44" x2="40" y2="74" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="44" x2="60" y2="70" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <circle cx="80" cy="56" r="9" fill="none" stroke="#ef4444" strokeWidth="3.5" />
      {/* Rolling red multi-drawer tool cabinet on left */}
      <rect x="28" y="96" width="58" height="50" rx="4" fill="#ef4444" stroke={INK} strokeWidth="2.3" />
      <line x1="32" y1="112" x2="82" y2="112" stroke={INK} strokeWidth="1.8" />
      <line x1="32" y1="128" x2="82" y2="128" stroke={INK} strokeWidth="1.8" />
      {/* Car inside bay with open hood + hydraulic floor jack lifting front */}
      <path
        d="M 106 130 L 110 108 L 140 104 L 162 80 L 222 80 L 242 104 L 270 110 L 270 132 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path d="M 108 106 L 78 72 L 84 68 L 118 104 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.3" />
      {/* Hydraulic floor jack under front axle */}
      <rect x="96" y="140" width="42" height="8" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <line x1="122" y1="140" x2="132" y2="128" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <AlloyWheel cx={142} cy={128} r={16} />
      <AlloyWheel cx={236} cy={132} r={16} />
    </VocabSvgCanvas>
  ),

  'service the car': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={112} cy={156} rx={78} ry={8} />
      {/* Diagnostic orbit ring around car */}
      <ellipse cx="112" cy="116" rx="84" ry="44" fill="none" stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />
      {/* Crisp compact blue car on left */}
      <path
        d="M 42 132 L 46 112 L 68 108 L 88 86 L 138 86 L 156 108 L 180 112 L 180 132 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 76 106 L 92 90 L 134 90 L 148 106 Z" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      <AlloyWheel cx={72} cy={134} r={15} />
      <AlloyWheel cx={152} cy={134} r={15} />
      {/* Floating multi-point inspection badges above car */}
      <g className="vv-box vv-anim-float">
        <circle cx="62" cy="54" r="15" fill="#fef3c7" stroke={INK} strokeWidth="2" />
        <path d="M 62 46 C 62 46 68 54 68 58 A 6 6 0 1 1 56 58 C 56 54 62 46 62 46 Z" fill="#f59e0b" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="112" cy="44" r="15" fill="#dbeafe" stroke={INK} strokeWidth="2" />
        <circle cx="112" cy="44" r="6" fill="none" stroke="#285bcc" strokeWidth="3" strokeDasharray="3 2" />
      </g>
      <g className="vv-box vv-anim-float">
        <circle cx="162" cy="54" r="15" fill="#fee2e2" stroke={INK} strokeWidth="2" />
        <line x1="158" y1="54" x2="166" y2="54" stroke="#dc2626" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="162" y1="50" x2="162" y2="58" stroke="#dc2626" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {/* Service checklist clipboard on right */}
      <rect x="202" y="34" width="80" height="124" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="224" y="26" width="36" height="14" rx="5" fill="#64748b" stroke={INK} strokeWidth="2" />
      {[64, 96, 128].map((y) => (
        <g key={y}>
          <CheckMark cx={222} cy={y} r={9} />
          <line x1="238" y1={y - 3} x2="268" y2={y - 3} stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="238" y1={y + 4} x2="258" y2={y + 4} stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Driving and maneuvers (10 terms)
     ======================================================================== */

  driving: () => (
    <VocabSvgCanvas bg="#cfe8ff">
      <SunWithRays cx={248} cy={38} r={14} rayLen={6} />
      {/* Green hills & perspective road through windshield */}
      <path d="M 0 92 Q 86 72 152 88 T 304 82 L 304 192 L 0 192 Z" fill="#4ade80" />
      <polygon points="130,88 174,88 264,154 40,154" fill="#475569" stroke={INK} strokeWidth="2" />
      {/* Animated road center dashes rushing toward viewer */}
      <g className="vv-box vv-anim-slide-down">
        <line x1="152" y1="94" x2="152" y2="106" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        <line x1="152" y1="116" x2="152" y2="136" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* Dashboard cockpit frame */}
      <path d="M 0 132 Q 152 118 304 132 L 304 192 L 0 192 Z" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      <rect x="196" y="138" width="66" height="34" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
      <polyline points="206,162 224,148 242,152 252,144" fill="none" stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" />
      {/* Steering wheel neatly inside 0..192 + connected driver sleeves & hands at 10-and-2 */}
      <g>
        <circle cx="112" cy="148" r="36" fill="none" stroke={INK} strokeWidth="12" />
        <circle cx="112" cy="148" r="36" fill="none" stroke="#475569" strokeWidth="7.5" />
        <line x1="78" y1="146" x2="146" y2="146" stroke="#64748b" strokeWidth="6.5" />
        <line x1="112" y1="148" x2="112" y2="182" stroke="#64748b" strokeWidth="7" />
        <circle cx="112" cy="148" r="11" fill="#475569" stroke={INK} strokeWidth="2.2" />
        {/* Connected sleeves flush at bottom edge */}
        <polygon points="40,192 71,134 85,140 58,192" fill="#285bcc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="184,192 153,134 139,140 166,192" fill="#285bcc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        {/* Hands gripping wheel */}
        <circle cx="79" cy="134" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <circle cx="145" cy="134" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'drop someone off': () => (
    <VocabSvgCanvas bg="#eef5fc">
      {/* Sidewalk curb & building entrance on right */}
      <rect x="0" y="128" width="304" height="64" fill="#64748b" />
      <rect x="164" y="24" width="140" height="104" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <rect x="236" y="48" width="44" height="80" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
      <rect x="156" y="116" width="148" height="14" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      {/* Stopped yellow/blue car on left with open door */}
      <path
        d="M 18 148 L 22 126 L 44 122 L 64 98 L 118 98 L 136 122 L 154 126 L 154 148 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.4"
      />
      {/* Open passenger door swung outward */}
      <polygon points="104,102 126,94 126,138 104,144" fill="#60a5fa" stroke={INK} strokeWidth="2.2" />
      <AlloyWheel cx={46} cy={150} r={14} />
      <AlloyWheel cx={128} cy={150} r={14} />
      {/* Passenger stepping AWAY toward building */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="196" cy="72" r="10" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 196 82 L 196 106" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" />
        <rect x="184" y="84" width="8" height="16" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="1.6" />
        <line x1="196" y1="106" x2="188" y2="122" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="196" y1="106" x2="206" y2="122" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* Clear arrow from car door to sidewalk */}
      <DirectionArrow x1={134} y1={84} x2={176} y2={84} color="#ef4444" width={3.4} head={8} />
    </VocabSvgCanvas>
  ),

  indicate: () => (
    <VocabSvgCanvas bg="#dce8d6">
      {/* Top-down T-intersection road */}
      <rect x="0" y="64" width="304" height="68" fill="#475569" />
      <rect x="168" y="64" width="76" height="128" fill="#475569" />
      <line x1="0" y1="64" x2="304" y2="64" stroke="#f8fafc" strokeWidth="2.5" />
      <line x1="0" y1="132" x2="168" y2="132" stroke="#f8fafc" strokeWidth="2.5" />
      <line x1="244" y1="132" x2="304" y2="132" stroke="#f8fafc" strokeWidth="2.5" />
      <line x1="168" y1="132" x2="168" y2="192" stroke="#f8fafc" strokeWidth="2.5" />
      <line x1="244" y1="132" x2="244" y2="192" stroke="#f8fafc" strokeWidth="2.5" />
      <line x1="14" y1="98" x2="154" y2="98" stroke="#fbbf24" strokeWidth="2.4" strokeDasharray="10 8" />
      <line x1="206" y1="140" x2="206" y2="186" stroke="#fbbf24" strokeWidth="2.4" strokeDasharray="10 8" />
      {/* Dotted amber turn trajectory curving into right side road */}
      <path
        d="M 146 114 Q 192 114 192 168"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="3.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <polygon points="192,176 185,164 199,164" fill="#fbbf24" />
      {/* Car signaling right turn with pulsing amber rings */}
      <TopDownCar x={82} y={100} w={58} h={28} body="#285bcc" blinkRight />
      <g className="vv-box vv-anim-pulse-ring">
        <circle cx="138" cy="126" r="14" fill="none" stroke="#fbbf24" strokeWidth="2.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'pass (overtake) / overtake': () => (
    <VocabSvgCanvas bg="#dce8d6">
      {/* Two-lane highway */}
      <rect x="0" y="42" width="304" height="108" fill="#475569" />
      <line x1="0" y1="42" x2="304" y2="42" stroke="#f8fafc" strokeWidth="2.6" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#f8fafc" strokeWidth="2.6" />
      <line x1="0" y1="96" x2="304" y2="96" stroke="#fbbf24" strokeWidth="2.6" strokeDasharray="12 10" />
      {/* Slow gray cargo truck in lower lane */}
      <rect x="116" y="106" width="76" height="34" rx="5" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <rect x="192" y="110" width="22" height="26" rx="4" fill="#64748b" stroke={INK} strokeWidth="2.2" />
      {/* Curved overtaking path from behind truck, around in upper lane, and ahead */}
      <path
        d="M 48 122 C 82 122 82 68 134 68 L 204 68 C 242 68 242 114 274 114"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="3.5"
        strokeDasharray="7 5"
        strokeLinecap="round"
      />
      <polygon points="282,114 270,107 270,121" fill="#38bdf8" />
      {/* Sporty red car overtaking in the passing lane */}
      <g className="vv-box vv-anim-slide-right">
        <TopDownCar x={142} y={54} w={56} h={28} body="#ef4444" roof="#f87171" />
      </g>
    </VocabSvgCanvas>
  ),

  'park (vehicle)': () => (
    <VocabSvgCanvas bg="#e8eef6">
      {/* Asphalt lot with 3 vertical parking bays along top */}
      <rect x="0" y="20" width="304" height="172" fill="#475569" />
      <rect x="0" y="14" width="304" height="14" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      {/* White painted bay lines */}
      {[48, 118, 188, 258].map((x) => (
        <line key={x} x1={x} y1="28" x2={x} y2="108" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      ))}
      {/* Highlighted target center parking bay */}
      <rect x="122" y="32" width="62" height="72" rx="6" fill="#22c55e" opacity="0.22" stroke="#4ade80" strokeWidth="2" strokeDasharray="5 4" />
      {/* Left & right already parked muted cars */}
      <TopDownCar x={55} y={52} w={56} h={30} body="#94a3b8" roof="#cbd5e1" rotate={-90} />
      <TopDownCar x={195} y={52} w={56} h={30} body="#94a3b8" roof="#cbd5e1" rotate={-90} />
      {/* Curved parking maneuver arrow into center bay */}
      <path
        d="M 86 150 Q 153 150 153 88"
        fill="none"
        stroke="#4ade80"
        strokeWidth="3.6"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <polygon points="153,78 146,90 160,90" fill="#4ade80" />
      {/* Blue car turning smoothly into the parking bay */}
      <g className="vv-box vv-anim-float">
        <TopDownCar x={108} y={122} w={56} h={30} body="#285bcc" rotate={-38} />
      </g>
    </VocabSvgCanvas>
  ),

  'pick someone up': () => (
    <VocabSvgCanvas bg="#eef5fc">
      {/* Sidewalk curb & lamppost on left, road below */}
      <rect x="0" y="128" width="304" height="64" fill="#64748b" />
      <rect x="0" y="114" width="160" height="16" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <line x1="36" y1="36" x2="36" y2="114" stroke="#334155" strokeWidth="4" />
      <circle cx="36" cy="34" r="9" fill="#fef08a" stroke={INK} strokeWidth="2" />
      {/* Waiting passenger with small suitcase stepping INTO the arrived car */}
      <g className="vv-box vv-anim-slide-right">
        <circle cx="96" cy="70" r="10" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 96 80 L 96 102" stroke="#16a34a" strokeWidth="10" strokeLinecap="round" />
        <line x1="96" y1="102" x2="90" y2="114" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="96" y1="102" x2="104" y2="114" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <rect x="74" y="96" width="14" height="18" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* Arrow pointing FROM sidewalk INTO the open car door */}
      <DirectionArrow x1={116} y1={84} x2={158} y2={84} color="#16a34a" width={3.4} head={8} />
      {/* Arrived car on right with open passenger door welcoming them */}
      <path
        d="M 152 148 L 156 126 L 178 122 L 198 98 L 252 98 L 270 122 L 288 126 L 288 148 Z"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="2.4"
      />
      <polygon points="188,102 166,94 166,138 188,144" fill="#fde047" stroke={INK} strokeWidth="2.2" />
      <AlloyWheel cx={180} cy={150} r={14} />
      <AlloyWheel cx={262} cy={150} r={14} />
    </VocabSvgCanvas>
  ),

  'set off': () => (
    <VocabSvgCanvas bg="#eaf4ff">
      <SunWithRays cx={262} cy={38} r={15} rayLen={6} />
      {/* Distant green hills & winding road leading away from home */}
      <path d="M 0 128 Q 96 106 196 122 T 304 114 L 304 192 L 0 192 Z" fill="#86efac" />
      <path
        d="M 64 156 Q 158 156 218 134 T 304 122 L 304 148 Q 232 154 168 176 L 54 176 Z"
        fill="#475569"
        stroke={INK}
        strokeWidth="2"
      />
      {/* Cozy departure house on left */}
      <rect x="20" y="82" width="56" height="52" fill="#f8fafc" stroke={INK} strokeWidth="2.3" />
      <polygon points="14,84 48,54 82,84" fill="#ef4444" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="40" y="106" width="16" height="28" fill="#b47b4c" stroke={INK} strokeWidth="1.8" />
      {/* Departure location pin above house */}
      <path d="M 48 44 C 48 44 58 32 58 25 A 10 10 0 1 0 38 25 C 38 32 48 44 48 44 Z" fill="#285bcc" stroke={INK} strokeWidth="1.8" />
      <circle cx="48" cy="25" r="3.5" fill="#ffffff" />
      {/* Packed car with roof luggage box setting off down the road */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="94" y1="144" x2="108" y2="144" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="88" y1="152" x2="104" y2="152" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="136" y="106" width="38" height="11" rx="5" fill="#f59e0b" stroke={INK} strokeWidth="2" />
        <path
          d="M 112 154 L 116 136 L 132 132 L 146 116 L 182 116 L 196 132 L 212 136 L 212 154 Z"
          fill="#285bcc"
          stroke={INK}
          strokeWidth="2.3"
        />
        <path d="M 138 132 L 148 120 L 180 120 L 190 132 Z" fill="#dbeafe" stroke={INK} strokeWidth="1.6" />
        <AlloyWheel cx={134} cy={154} r={12} />
        <AlloyWheel cx={190} cy={154} r={12} />
      </g>
      <DirectionArrow x1={222} y1={106} x2={258} y2={98} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  signal: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left panel: steering column blinker stalk flicking up to signal */}
      <rect x="22" y="30" width="114" height="132" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <circle cx="106" cy="98" r="24" fill="#334155" stroke={INK} strokeWidth="2.4" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '100px 98px' }}>
        <line x1="100" y1="98" x2="42" y2="76" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
        <circle cx="40" cy="75" r="7" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      </g>
      <DirectionArrow x1={52} y1={116} x2={48} y2={54} color="#f59e0b" width={2.8} head={7} />
      {/* Right side: car transmitting visual light/turn signal waves to another road user */}
      <GroundShadow cx={218} cy={154} rx={62} ry={7} />
      <path
        d="M 156 140 L 160 122 L 178 118 L 194 100 L 236 100 L 252 118 L 270 122 L 270 140 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.3"
      />
      <path d="M 184 118 L 196 104 L 232 104 L 244 118 Z" fill="#dbeafe" stroke={INK} strokeWidth="1.6" />
      <AlloyWheel cx={180} cy={142} r={13} />
      <AlloyWheel cx={246} cy={142} r={13} />
      {/* Radiating amber signal arcs */}
      <g className="vv-box vv-anim-pulse-ring">
        <circle cx="272" cy="126" r="14" fill="none" stroke="#f59e0b" strokeWidth="3" />
      </g>
      <path d="M 278 112 A 22 22 0 0 1 278 140" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <path d="M 286 104 A 32 32 0 0 1 286 148" fill="none" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'slow down': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="152" width="304" height="40" fill="#dbe5f0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#94a3b8" strokeWidth="2" />
      <GroundShadow cx={128} cy={156} rx={78} ry={8} />
      {/* Speedometer dial at top-right with needle dropping LEFT (decelerating) */}
      <circle cx="228" cy="64" r="42" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <path d="M 196 78 A 34 34 0 0 1 260 78" fill="none" stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
      <path d="M 196 78 A 34 34 0 0 1 220 46" fill="none" stroke="#3b82f6" strokeWidth="7" strokeLinecap="round" />
      <DirectionArrow x1={246} y1={44} x2={208} y2={48} color="#3b82f6" width={2.8} head={7} />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '228px 74px' }}>
        <line x1="228" y1="74" x2="202" y2="62" stroke="#285bcc" strokeWidth="3.4" strokeLinecap="round" />
      </g>
      <circle cx="228" cy="74" r="4.5" fill={INK} />
      {/* Car pitched gently nose-down with glowing red brake tail-light */}
      <g transform="rotate(2.5 124 132)">
        <path
          d="M 46 138 L 50 118 L 74 114 L 96 92 L 148 92 L 168 114 L 194 120 L 194 140 Z"
          fill="#3b82f6"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path d="M 84 114 L 100 96 L 144 96 L 160 114 Z" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
        {/* Bright red brake glow at rear */}
        <circle cx="46" cy="124" r="12" fill="#ef4444" opacity="0.38" className="vv-box vv-anim-twinkle" />
        <rect x="44" y="118" width="8" height="12" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
        <AlloyWheel cx={78} cy={140} r={16} />
        <AlloyWheel cx={164} cy={140} r={16} />
      </g>
    </VocabSvgCanvas>
  ),

  'speed up': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="152" width="304" height="40" fill="#dbe5f0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#94a3b8" strokeWidth="2" />
      <GroundShadow cx={172} cy={156} rx={82} ry={8} />
      {/* Speedometer dial at top-left with needle surging RIGHT (accelerating) */}
      <circle cx="76" cy="64" r="42" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <path d="M 44 78 A 34 34 0 0 1 108 78" fill="none" stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
      <path d="M 80 44 A 34 34 0 0 1 108 78" fill="none" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
      <DirectionArrow x1={58} y1={48} x2={96} y2={44} color="#ef4444" width={2.8} head={7} />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '76px 74px' }}>
        <line x1="76" y1="74" x2="104" y2="58" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
      </g>
      <circle cx="76" cy="74" r="4.5" fill={INK} />
      {/* Fast wind streaks behind car */}
      <g className="vv-box vv-anim-slide-left">
        <line x1="48" y1="120" x2="88" y2="120" stroke="#60a5fa" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="34" y1="132" x2="82" y2="132" stroke="#3b82f6" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="56" y1="144" x2="90" y2="144" stroke="#93c5fd" strokeWidth="2.8" strokeLinecap="round" />
      </g>
      {/* Sporty red car surging forward */}
      <g className="vv-box vv-anim-slide-right">
        <g transform="rotate(-2.5 180 132)">
          <path
            d="M 104 140 L 108 120 L 132 114 L 156 92 L 208 92 L 230 114 L 258 118 L 258 138 Z"
            fill="#ef4444"
            stroke={INK}
            strokeWidth="2.4"
          />
          <path d="M 142 114 L 160 96 L 204 96 L 222 114 Z" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
          <AlloyWheel cx={136} cy={140} r={16} />
          <AlloyWheel cx={224} cy={140} r={16} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Roads, parking, and traffic (10 terms)
     ======================================================================== */

  'parking attendant': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <rect x="0" y="152" width="304" height="40" fill="#cbd5e1" />
      <line x1="0" y1="152" x2="304" y2="152" stroke={INK} strokeWidth="2.2" />
      {/* Parking booth & red-white striped barrier gate on left */}
      <rect x="22" y="64" width="58" height="88" rx="6" fill="#f8fafc" stroke={INK} strokeWidth="2.4" />
      <rect x="30" y="76" width="42" height="32" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
      <rect x="88" y="114" width="16" height="38" rx="3" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <g transform="rotate(-24 96 120)">
        <rect x="96" y="116" width="92" height="8" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <rect x="112" y="116" width="16" height="8" fill="#ef4444" />
        <rect x="144" y="116" width="16" height="8" fill="#ef4444" />
        <rect x="172" y="116" width="16" height="8" fill="#ef4444" />
      </g>
      {/* Parking attendant in high-visibility safety vest waving glowing wand */}
      <GroundShadow cx={216} cy={166} rx={42} ry={7} />
      <path
        d="M 184 162 L 190 104 Q 192 92 206 92 L 226 92 Q 240 92 242 104 L 248 162 Z"
        fill="#a3e635"
        stroke={INK}
        strokeWidth="2.5"
      />
      {/* Reflective silver vest stripes */}
      <line x1="188" y1="126" x2="244" y2="126" stroke="#f8fafc" strokeWidth="5" />
      <line x1="186" y1="142" x2="246" y2="142" stroke="#f8fafc" strokeWidth="5" />
      <circle cx="216" cy="66" r="21" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 195 60 A 21 18 0 0 1 237 60 Z" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <line x1="192" y1="60" x2="242" y2="60" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="210" cy="68" r="2.3" fill={INK} />
      <circle cx="222" cy="68" r="2.3" fill={INK} />
      <path d="M 210 76 Q 216 81 222 76" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* Arm waving orange marshaling baton */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '242px 104px' }}>
        <line x1="242" y1="104" x2="266" y2="82" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
        <line x1="268" y1="80" x2="282" y2="46" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'parking lot': () => (
    <VocabSvgCanvas bg="#dcfce7">
      {/* Paved parking lot court bordered by green grass & trees */}
      <rect x="20" y="18" width="264" height="156" rx="12" fill="#475569" stroke={INK} strokeWidth="2.4" />
      {/* Top row of 5 stalls */}
      {[68, 114, 160, 206, 252].map((x) => (
        <line key={`t-${x}`} x1={x} y1="20" x2={x} y2="72" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      ))}
      {/* Bottom row of 5 stalls */}
      {[68, 114, 160, 206, 252].map((x) => (
        <line key={`b-${x}`} x1={x} y1="120" x2={x} y2="172" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      ))}
      {/* Center driving aisle arrows */}
      <DirectionArrow x1={48} y1={96} x2={98} y2={96} color="#fbbf24" width={2.8} head={7} />
      <DirectionArrow x1={188} y1={96} x2={238} y2={96} color="#fbbf24" width={2.8} head={7} />
      {/* Parked colorful cars across stalls */}
      <TopDownCar x={22} y={34} w={46} h={24} body="#3b82f6" rotate={-90} />
      <TopDownCar x={68} y={34} w={46} h={24} body="#ef4444" roof="#fca5a5" rotate={-90} />
      <TopDownCar x={160} y={34} w={46} h={24} body="#f59e0b" roof="#fde047" rotate={-90} />
      <TopDownCar x={206} y={34} w={46} h={24} body="#0d9488" roof="#5eead4" rotate={-90} />
      <TopDownCar x={68} y={134} w={46} h={24} body="#f8fafc" roof="#cbd5e1" rotate={90} />
      <TopDownCar x={114} y={134} w={46} h={24} body="#7c3aed" roof="#c4b5fd" rotate={90} />
      <TopDownCar x={206} y={134} w={46} h={24} body="#285bcc" rotate={90} />
      {/* Ornamental corner trees */}
      <circle cx="16" cy="22" r="12" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <circle cx="288" cy="168" r="12" fill="#16a34a" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'parking meter': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Curb & street bottom */}
      <rect x="0" y="158" width="304" height="34" fill="#cbd5e1" />
      <line x1="0" y1="158" x2="304" y2="158" stroke={INK} strokeWidth="2.4" />
      <GroundShadow cx={152} cy={166} rx={48} ry={7} />
      {/* Steel post */}
      <rect x="144" y="128" width="16" height="36" fill="#64748b" stroke={INK} strokeWidth="2.4" />
      {/* Domed meter housing */}
      <path
        d="M 106 72 A 46 46 0 0 1 198 72 L 194 128 Q 194 134 186 134 L 118 134 Q 110 134 110 128 Z"
        fill="#94a3b8"
        stroke={INK}
        strokeWidth="2.6"
      />
      {/* Arched display window */}
      <path d="M 118 74 A 34 32 0 0 1 186 74 L 186 86 L 118 86 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <path d="M 126 76 A 26 24 0 0 1 178 76" fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      <line x1="152" y1="80" x2="168" y2="62" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <circle cx="152" cy="80" r="3.5" fill={INK} />
      {/* Digital minutes & coin slot */}
      <rect x="122" y="94" width="36" height="18" rx="3" fill="#0f172a" />
      <text x="140" y="107" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="800">0:45</text>
      <rect x="172" y="96" width="6" height="18" rx="2" fill="#1e293b" />
      {/* Gold coin dropping toward coin slot */}
      <g className="vv-box vv-anim-slide-down">
        <circle cx="218" cy="72" r="14" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
        <text x="218" y="77" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800">$</text>
      </g>
      <DirectionArrow x1={202} y1={88} x2={184} y2={100} color="#f59e0b" width={2.6} head={6} />
    </VocabSvgCanvas>
  ),

  'parking ticket': (uid) => (
    <VocabSvgCanvas bg="#e0effe">
      <defs>
        <linearGradient id={`${uid}-ws`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
      {/* Close-up car hood & slanted windshield glass */}
      <rect x="0" y="0" width="304" height="156" fill={`url(#${uid}-ws)`} />
      <path d="M 0 144 Q 152 132 304 144 L 304 192 L 0 192 Z" fill="#285bcc" stroke={INK} strokeWidth="2.6" />
      <line x1="42" y1="24" x2="18" y2="96" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
      {/* Yellow violation citation slip tucked under wiper */}
      <g transform="rotate(-10 156 88)" className="vv-box vv-anim-float">
        <rect x="110" y="26" width="92" height="122" rx="6" fill="#fef08a" stroke={INK} strokeWidth="2.5" />
        <rect x="110" y="26" width="92" height="22" rx="6" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
        {/* Warning triangle + numeric fine ($50) */}
        <polygon points="156,56 142,80 170,80" fill="#fbbf24" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <text x="156" y="77" textAnchor="middle" fill={INK} fontSize="13" fontWeight="900">!</text>
        <text x="156" y="102" textAnchor="middle" fill="#b91c1c" fontSize="17" fontWeight="900">$50</text>
        <line x1="124" y1="116" x2="188" y2="116" stroke="#a16207" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="124" y1="128" x2="174" y2="128" stroke="#a16207" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Black windshield wiper blade clamping across the ticket */}
      <path d="M 46 156 L 236 104" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
      <path d="M 104 132 L 244 96" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'pedestrian crossing': () => (
    <VocabSvgCanvas bg="#e8f3fc">
      {/* Sidewalks top and bottom + asphalt road */}
      <rect x="0" y="0" width="304" height="44" fill="#cbd5e1" />
      <rect x="0" y="44" width="304" height="114" fill="#475569" stroke={INK} strokeWidth="2.2" />
      <rect x="0" y="158" width="304" height="34" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      {/* Stop line on left + stopped polite blue car */}
      <line x1="108" y1="48" x2="108" y2="154" stroke="#ffffff" strokeWidth="4" />
      <TopDownCar x={26} y={96} w={64} h={34} body="#285bcc" />
      {/* Bold white zebra stripes across road */}
      {[134, 152, 170, 188, 206].map((y, idx) => (
        <rect key={idx} x="132" y={52 + idx * 21} width="84" height="12" rx="2" fill="#ffffff" />
      ))}
      {/* Person striding briskly across zebra stripes */}
      <g className="vv-box vv-anim-bounce">
        <ellipse cx="174" cy="126" rx="14" ry="5" fill="#0f172a" opacity="0.22" />
        <circle cx="174" cy="68" r="11" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 174 80 L 174 104" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" />
        <line x1="174" y1="86" x2="160" y2="98" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="174" y1="86" x2="188" y2="96" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="174" y1="104" x2="162" y2="124" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <line x1="174" y1="104" x2="186" y2="124" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'road sign': () => (
    <VocabSvgCanvas bg="#eaf4ff">
      {/* Rolling green roadside verge */}
      <path d="M 0 152 Q 152 138 304 152 L 304 192 L 0 192 Z" fill="#86efac" stroke={INK} strokeWidth="2" />
      {/* Left sign: Blue circular turn-ahead mandatory arrow sign */}
      <line x1="72" y1="92" x2="72" y2="156" stroke="#64748b" strokeWidth="5" />
      <circle cx="72" cy="70" r="28" fill="#285bcc" stroke="#ffffff" strokeWidth="3" />
      <circle cx="72" cy="70" r="28" fill="none" stroke={INK} strokeWidth="2.2" />
      <path d="M 64 82 L 64 66 Q 64 58 72 58 L 82 58" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <polygon points="88,58 78,52 78,64" fill="#ffffff" />
      {/* Center tall sign: Yellow diamond winding-road warning sign */}
      <line x1="154" y1="96" x2="154" y2="154" stroke="#64748b" strokeWidth="6" />
      <g transform="rotate(45 154 58)">
        <rect x="126" y="30" width="56" height="56" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2.6" />
      </g>
      <path
        d="M 150 76 Q 142 66 154 58 Q 166 50 156 42"
        fill="none"
        stroke={INK}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <polygon points="154,36 148,45 161,44" fill={INK} />
      {/* Right sign: Red-bordered warning triangle */}
      <line x1="236" y1="96" x2="236" y2="156" stroke="#64748b" strokeWidth="5" />
      <polygon points="236,38 204,94 268,94" fill="#ffffff" stroke="#ef4444" strokeWidth="6" strokeLinejoin="round" />
      <polygon points="236,35 201,96 271,96" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <line x1="236" y1="58" x2="236" y2="76" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="236" cy="85" r="2.6" fill={INK} />
    </VocabSvgCanvas>
  ),

  'speed camera': () => (
    <VocabSvgCanvas bg="#eef5fc">
      {/* Road below */}
      <rect x="0" y="138" width="304" height="54" fill="#475569" />
      <line x1="0" y1="138" x2="304" y2="138" stroke={INK} strokeWidth="2.2" />
      <line x1="20" y1="165" x2="80" y2="165" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      <line x1="120" y1="165" x2="180" y2="165" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      {/* Tall roadside enforcement pole & yellow camera unit on left */}
      <rect x="54" y="68" width="12" height="74" fill="#64748b" stroke={INK} strokeWidth="2.2" />
      <g transform="rotate(14 72 52)">
        <rect x="38" y="28" width="66" height="46" rx="7" fill="#fbbf24" stroke={INK} strokeWidth="2.5" />
        <rect x="96" y="34" width="14" height="34" rx="3" fill="#1e293b" stroke={INK} strokeWidth="2" />
        <circle cx="74" cy="51" r="12" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
        <circle cx="74" cy="51" r="5" fill="#38bdf8" />
        <circle cx="52" cy="44" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      </g>
      {/* Radar wave arcs & bright camera flash toward speeding car */}
      <g className="vv-box vv-anim-pulse-ring">
        <circle cx="116" cy="64" r="18" fill="none" stroke="#38bdf8" strokeWidth="2.6" />
      </g>
      <StarFourPoint cx={122} cy={58} r={14} fill="#fef08a" className="vv-anim-twinkle" />
      <polygon points="114,62 246,118 176,154" fill="#fef08a" opacity="0.28" />
      {/* Fast car captured below */}
      <g className="vv-box vv-anim-slide-right">
        <path
          d="M 158 156 L 162 140 L 180 136 L 196 120 L 236 120 L 252 136 L 268 140 L 268 156 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.2"
        />
        <AlloyWheel cx={182} cy={156} r={12} />
        <AlloyWheel cx={246} cy={156} r={12} />
      </g>
    </VocabSvgCanvas>
  ),

  'speed limit': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Roadside & highway lane */}
      <rect x="0" y="146" width="304" height="46" fill="#475569" />
      <rect x="0" y="136" width="304" height="12" fill="#86efac" stroke={INK} strokeWidth="2" />
      {/* Prominent circular red-ringed 50 speed limit sign */}
      <rect x="102" y="106" width="10" height="44" fill="#64748b" stroke={INK} strokeWidth="2.2" />
      <circle cx="107" cy="68" r="46" fill="#ffffff" stroke="#ef4444" strokeWidth="11" />
      <circle cx="107" cy="68" r="52" fill="none" stroke={INK} strokeWidth="2.2" />
      <text x="107" y="83" textAnchor="middle" fill={INK} fontSize="42" fontWeight="900">50</text>
      {/* Car driving steadily within the speed cap */}
      <path
        d="M 176 164 L 180 148 L 198 144 L 214 128 L 254 128 L 270 144 L 286 148 L 286 164 Z"
        fill="#285bcc"
        stroke={INK}
        strokeWidth="2.2"
      />
      <path d="M 204 144 L 216 132 L 250 132 L 262 144 Z" fill="#dbeafe" stroke={INK} strokeWidth="1.5" />
      <AlloyWheel cx={200} cy={164} r={12} />
      <AlloyWheel cx={264} cy={164} r={12} />
      {/* Matching max-cap gauge badge top-right */}
      <rect x="192" y="34" width="84" height="54" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <path d="M 208 74 A 26 26 0 0 1 260 74" fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      <line x1="234" y1="74" x2="234" y2="50" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="234" y1="42" x2="234" y2="50" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'traffic jam': () => (
    <VocabSvgCanvas bg="#e2e8f0">
      {/* Packed 3-lane highway */}
      <rect x="0" y="26" width="304" height="140" fill="#475569" stroke={INK} strokeWidth="2.2" />
      <line x1="0" y1="72" x2="304" y2="72" stroke="#f8fafc" strokeWidth="2" strokeDasharray="10 8" />
      <line x1="0" y1="118" x2="304" y2="118" stroke="#f8fafc" strokeWidth="2" strokeDasharray="10 8" />
      {/* Bumper-to-bumper stuck vehicles with glowing red brake lights */}
      <g className="vv-box vv-anim-shiver">
        {/* Lane 1 */}
        <TopDownCar x={14} y={35} w={54} h={28} body="#3b82f6" brakeGlow />
        <TopDownCar x={78} y={35} w={54} h={28} body="#f59e0b" roof="#fde047" brakeGlow />
        <TopDownCar x={142} y={35} w={58} h={28} body="#ef4444" roof="#fca5a5" brakeGlow />
        <TopDownCar x={210} y={35} w={54} h={28} body="#0d9488" roof="#5eead4" brakeGlow />
        {/* Lane 2 (with bus) */}
        <TopDownCar x={8} y={81} w={54} h={28} body="#7c3aed" roof="#c4b5fd" brakeGlow />
        <rect x="72" y="80" width="92" height="30" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
        <rect x="72" y="84" width="4" height="22" fill="#ff2d2d" />
        <TopDownCar x={174} y={81} w={54} h={28} body="#f8fafc" roof="#cbd5e1" brakeGlow />
        <TopDownCar x={238} y={81} w={54} h={28} body="#285bcc" brakeGlow />
        {/* Lane 3 */}
        <TopDownCar x={20} y={127} w={54} h={28} body="#ec4899" roof="#fbcfe8" brakeGlow />
        <TopDownCar x={84} y={127} w={54} h={28} body="#3b82f6" brakeGlow />
        <TopDownCar x={148} y={127} w={54} h={28} body="#16a34a" roof="#86efac" brakeGlow />
        <TopDownCar x={212} y={127} w={54} h={28} body="#f97316" roof="#fdba74" brakeGlow />
      </g>
      {/* Horn & frustration steam waves */}
      <path d="M 118 22 Q 122 12 118 6" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 202 22 Q 206 12 202 6" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'traffic lights': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={176} rx={44} ry={6} />
      {/* Steel pole */}
      <rect x="145" y="148" width="14" height="34" fill="#64748b" stroke={INK} strokeWidth="2.4" />
      {/* Classic 3-aspect vertical signal head */}
      <rect x="112" y="18" width="80" height="132" rx="18" fill="#1e293b" stroke={INK} strokeWidth="2.8" />
      <rect x="118" y="24" width="68" height="120" rx="13" fill="#0f172a" />
      {/* Visor hoods + Red, Amber, Green glowing lenses */}
      <path d="M 132 46 A 20 14 0 0 1 172 46" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <circle cx="152" cy="48" r="15" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <circle cx="147" cy="43" r="4" fill="#fca5a5" opacity="0.8" />

      <path d="M 132 82 A 20 14 0 0 1 172 82" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <circle cx="152" cy="84" r="15" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <circle cx="147" cy="79" r="4" fill="#fef08a" opacity="0.8" />

      <path d="M 132 118 A 20 14 0 0 1 172 118" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      {/* Bright active green lens with luminous halo */}
      <g className="vv-box vv-anim-rays">
        <circle cx="152" cy="120" r="22" fill="#22c55e" opacity="0.32" />
      </g>
      <circle cx="152" cy="120" r="15" fill="#22c55e" stroke={INK} strokeWidth="2" />
      <circle cx="147" cy="115" r="4.5" fill="#bbf7d0" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 4: Documents and problems (7 terms)
     ======================================================================== */

  'break down': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Roadside asphalt & grass verge */}
      <rect x="0" y="148" width="304" height="44" fill="#cbd5e1" />
      <line x1="0" y1="148" x2="304" y2="148" stroke={INK} strokeWidth="2.2" />
      <GroundShadow cx={182} cy={154} rx={82} ry={8} />
      {/* Red reflective warning triangle placed behind broken-down car */}
      <polygon points="48,118 26,154 70,154" fill="#ffffff" stroke="#ef4444" strokeWidth="5" strokeLinejoin="round" />
      <polygon points="48,115 23,156 73,156" fill="none" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="48" y1="130" x2="48" y2="142" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="48" cy="148" r="2" fill={INK} />
      {/* Billowing engine smoke clouds */}
      <g className="vv-box vv-anim-steam">
        <circle cx="238" cy="72" r="14" fill="#94a3b8" opacity="0.75" />
        <circle cx="252" cy="56" r="18" fill="#cbd5e1" opacity="0.8" />
      </g>
      <g className="vv-box vv-anim-steam-2">
        <circle cx="228" cy="50" r="15" fill="#e2e8f0" opacity="0.85" />
      </g>
      {/* Stranded car with raised front hood & flashing hazard light */}
      <path
        d="M 96 140 L 100 118 L 122 114 L 144 90 L 196 90 L 214 112 L 254 118 L 254 140 Z"
        fill="#0d9488"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path d="M 130 112 L 146 94 L 192 94 L 208 112 Z" fill="#ccfbf1" stroke={INK} strokeWidth="1.8" />
      {/* Popped open hood */}
      <path d="M 212 110 L 252 74 L 258 80 L 220 114 Z" fill="#14b8a6" stroke={INK} strokeWidth="2.4" />
      <circle cx="100" cy="126" r="6" fill="#fbbf24" className="vv-box vv-anim-twinkle" />
      <AlloyWheel cx={128} cy={142} r={16} />
      <AlloyWheel cx={220} cy={142} r={16} />
    </VocabSvgCanvas>
  ),

  'car accident': () => (
    <VocabSvgCanvas bg="#eef3f9">
      {/* Asphalt road scene */}
      <rect x="0" y="142" width="304" height="50" fill="#64748b" />
      <line x1="0" y1="142" x2="304" y2="142" stroke={INK} strokeWidth="2.2" />
      {/* Emergency responder light bar beacon in background */}
      <rect x="132" y="32" width="40" height="12" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="140" cy="38" r="8" fill="#ef4444" opacity="0.7" className="vv-box vv-anim-twinkle" />
      <circle cx="164" cy="38" r="8" fill="#3b82f6" opacity="0.7" className="vv-box vv-anim-twinkle-2" />
      {/* Smoke rising from crumpled bumpers */}
      <circle cx="152" cy="84" r="12" fill="#cbd5e1" className="vv-box vv-anim-steam" />
      {/* Left blue car tilted nose-up at crumpled front */}
      <g transform="rotate(-7 88 128)">
        <path
          d="M 20 140 L 24 120 L 44 116 L 62 96 L 106 96 L 122 114 L 146 116 L 142 138 Z"
          fill="#285bcc"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path d="M 52 114 L 66 100 L 102 100 L 116 114 Z" fill="#dbeafe" stroke={INK} strokeWidth="1.6" />
        <AlloyWheel cx={48} cy={140} r={14} />
        <AlloyWheel cx={118} cy={140} r={14} />
      </g>
      {/* Right orange car tilted nose-up into collision */}
      <g transform="rotate(7 216 128)">
        <path
          d="M 162 138 L 158 116 L 182 114 L 198 96 L 242 96 L 260 116 L 280 120 L 284 140 Z"
          fill="#f97316"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path d="M 188 114 L 202 100 L 238 100 L 252 114 Z" fill="#ffedd5" stroke={INK} strokeWidth="1.6" />
        <AlloyWheel cx={186} cy={140} r={14} />
        <AlloyWheel cx={256} cy={140} r={14} />
      </g>
      {/* Orange traffic cones cordoning scene */}
      <polygon points="88,150 78,176 98,176" fill="#f97316" stroke={INK} strokeWidth="2" />
      <line x1="82" y1="164" x2="94" y2="164" stroke="#ffffff" strokeWidth="3" />
      <polygon points="216,150 206,176 226,176" fill="#f97316" stroke={INK} strokeWidth="2" />
      <line x1="210" y1="164" x2="222" y2="164" stroke="#ffffff" strokeWidth="3" />
    </VocabSvgCanvas>
  ),

  "driver's license": (uid) => (
    <VocabSvgCanvas bg="#eef4fb">
      <defs>
        <linearGradient id={`${uid}-card`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eff6ff" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Plastic ID card */}
      <rect x="38" y="28" width="228" height="136" rx="14" fill={`url(#${uid}-card)`} stroke={INK} strokeWidth="2.6" />
      <path d="M 38 42 Q 38 28 52 28 L 252 28 Q 266 28 266 42 L 266 56 L 38 56 Z" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      {/* Steering-wheel + car emblem in header proving driving privilege */}
      <circle cx="62" cy="42" r="9" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <circle cx="62" cy="42" r="4" fill="none" stroke={INK} strokeWidth="1.6" />
      <line x1="82" y1="42" x2="168" y2="42" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" />
      {/* Left photo portrait box */}
      <rect x="54" y="70" width="66" height="78" rx="8" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <circle cx="87" cy="96" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <path d="M 72 90 A 15 13 0 0 1 102 90 Z" fill="#334155" />
      <path d="M 64 146 Q 66 118 87 118 Q 108 118 110 146 Z" fill="#3b82f6" stroke={INK} strokeWidth="2" />
      {/* Right structured data bars + car category icon + holographic star */}
      <line x1="136" y1="76" x2="212" y2="76" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="136" y1="92" x2="196" y2="92" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="136" y1="106" x2="204" y2="106" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
      {/* Small car class icon box */}
      <rect x="136" y="120" width="52" height="26" rx="6" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
      <path d="M 144 138 L 148 130 L 176 130 L 180 138 Z" fill="#285bcc" />
      <circle cx="151" cy="139" r="3.5" fill={INK} />
      <circle cx="173" cy="139" r="3.5" fill={INK} />
      {/* Gold holographic security seal */}
      <circle cx="236" cy="130" r="15" fill="#fef08a" stroke="#f59e0b" strokeWidth="2.2" />
      <StarFourPoint cx={236} cy={130} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'flat tire': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <rect x="0" y="152" width="304" height="40" fill="#cbd5e1" />
      <line x1="0" y1="152" x2="304" y2="152" stroke={INK} strokeWidth="2.4" />
      <GroundShadow cx={142} cy={156} rx={78} ry={8} opacity={0.18} />
      {/* Tilted blue car fender resting low */}
      <path d="M 28 54 L 228 74 L 228 134 L 28 118 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.5" />
      <path d="M 68 126 A 64 58 0 0 1 196 134" fill="#0f172a" stroke={INK} strokeWidth="2.4" />
      {/* Deflated tire squashed flat into wide pancake bulge at bottom */}
      <path
        d="M 92 104 A 44 40 0 1 1 172 104 C 178 128 192 140 192 148 Q 192 154 176 154 L 88 154 Q 72 154 72 148 C 72 140 86 128 92 104 Z"
        fill="#1e293b"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Alloy rim sitting low near asphalt */}
      <circle cx="132" cy="116" r="26" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <circle cx="132" cy="116" r="9" fill="#475569" />
      {/* Sharp nail sticking out & hissing air puffs */}
      <line x1="184" y1="146" x2="202" y2="134" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="200" y1="130" x2="205" y2="138" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
      <g className="vv-box vv-anim-slide-right">
        <path d="M 206 132 Q 226 120 242 126" fill="none" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 208 140 Q 230 136 248 142" fill="none" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'have a car accident': () => (
    <VocabSvgCanvas bg="#fef2f2">
      {/* Top-down/angled dynamic collision moment with curved tire skid marks */}
      <rect x="0" y="34" width="304" height="128" fill="#475569" stroke={INK} strokeWidth="2.2" />
      {/* Curved black tire skid marks leading into crash */}
      <path d="M 14 70 Q 68 72 114 92" fill="none" stroke="#0f172a" strokeWidth="4" strokeDasharray="8 4" />
      <path d="M 14 88 Q 68 90 114 108" fill="none" stroke="#0f172a" strokeWidth="4" strokeDasharray="8 4" />
      <path d="M 290 124 Q 232 122 188 104" fill="none" stroke="#0f172a" strokeWidth="4" strokeDasharray="8 4" />
      {/* Two cars jolting on impact */}
      <g className="vv-box vv-anim-shiver">
        <TopDownCar x={68} y={82} w={68} h={34} body="#285bcc" rotate={14} />
        <TopDownCar x={166} y={80} w={68} h={34} body="#ef4444" roof="#fca5a5" rotate={196} />
      </g>
      {/* Jagged golden-red collision starburst at impact point */}
      <g className="vv-box vv-anim-heartbeat">
        <polygon
          points="152,62 160,82 182,74 168,94 186,108 164,108 158,130 146,110 124,116 138,96 122,78 144,84"
          fill="#fbbf24"
          stroke="#dc2626"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
      {/* Exclamation shock badge above driver's cab */}
      <circle cx="98" cy="48" r="16" fill="#ffffff" stroke="#ef4444" strokeWidth="2.5" />
      <text x="98" y="54" textAnchor="middle" fill="#dc2626" fontSize="19" fontWeight="900">!</text>
    </VocabSvgCanvas>
  ),

  insurance: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-shield`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <GroundShadow cx={176} cy={168} rx={78} ry={8} />
      {/* Policy document with gold seal on left */}
      <rect x="34" y="42" width="76" height="104" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <line x1="48" y1="62" x2="96" y2="62" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="48" y1="78" x2="94" y2="78" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="48" y1="92" x2="88" y2="92" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="72" cy="120" r="11" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      {/* Glowing protective aura */}
      <circle cx="192" cy="96" r="66" fill="#dbeafe" className="vv-box vv-anim-dawn-glow" />
      {/* Large royal-blue protective shield */}
      <path
        d="M 192 24 L 252 44 L 252 94 C 252 132 224 156 192 168 C 160 156 132 132 132 94 L 132 44 Z"
        fill={`url(#${uid}-shield)`}
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Protected white/gold car silhouette + green checkmark inside shield */}
      <path
        d="M 154 118 L 158 104 L 170 100 L 180 86 L 206 86 L 216 100 L 228 104 L 230 118 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2"
      />
      <circle cx="170" cy="120" r="9" fill="#1e293b" stroke="#ffffff" strokeWidth="2" />
      <circle cx="214" cy="120" r="9" fill="#1e293b" stroke="#ffffff" strokeWidth="2" />
      <CheckMark cx={192} cy={60} r={14} bg="#16a34a" />
    </VocabSvgCanvas>
  ),

  registration: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={168} rx={96} ry={8} />
      {/* Official stamped vehicle registration certificate on left */}
      <rect x="34" y="24" width="118" height="136" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="34" y="24" width="118" height="22" rx="8" fill="#0d9488" stroke={INK} strokeWidth="2.2" />
      {/* Mini car diagram + VIN barcode bars on certificate */}
      <path d="M 54 78 L 62 64 L 96 64 L 106 78 Z" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
      <circle cx="64" cy="80" r="5" fill={INK} />
      <circle cx="94" cy="80" r="5" fill={INK} />
      <line x1="50" y1="98" x2="128" y2="98" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="112" x2="114" y2="112" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      {/* Official red circular stamp */}
      <circle cx="120" cy="134" r="15" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="3 2" />
      <CheckMark cx={120} cy={134} r={8} bg="#dc2626" />
      {/* Foreground metallic vehicle license plate with highlighted renewal tab */}
      <rect x="116" y="88" width="156" height="74" rx="10" fill="#f8fafc" stroke={INK} strokeWidth="2.6" />
      <rect x="122" y="94" width="144" height="14" rx="4" fill="#285bcc" />
      {/* Highlighted colored registration sticker in top-right of plate */}
      <rect x="242" y="95" width="20" height="12" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
      <StarFourPoint cx={266} cy={88} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      {/* Numeric plate digits only */}
      <text x="194" y="142" textAnchor="middle" fill={INK} fontSize="26" fontWeight="900">45-802</text>
      {/* Corner bolt holes */}
      {[ [128, 152], [260, 152] ].map(([bx, by], i) => (
        <circle key={i} cx={bx} cy={by} r="3" fill="#94a3b8" stroke={INK} strokeWidth="1.4" />
      ))}
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
