import React from 'react'
import RoutineCanvas from '../routine04/RoutineCanvas'
import {Travel44Art,travel44StaticTerms} from './Travel44Context'
import {travel44Motion} from './travel44Motion.js'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 44: Transportation and travel (58 terms)
   Shared local geometric helpers for crisp vehicles, rails, water, and skies
   ========================================================================== */

const INK = '#1e2f47'

function SoftCloud({ cx, cy, s = 1, fill = '#ffffff', opacity = 0.9 }) {
  return (
    <path
      d={`M ${cx - 22 * s} ${cy + 8 * s}
          A ${10 * s} ${10 * s} 0 0 1 ${cx - 14 * s} ${cy - 9 * s}
          A ${13 * s} ${13 * s} 0 0 1 ${cx + 10 * s} ${cy - 11 * s}
          A ${10 * s} ${10 * s} 0 0 1 ${cx + 22 * s} ${cy + 8 * s} Z`}
      fill={fill}
      opacity={opacity}
    />
  )
}

function RoadStrip({ y = 148, h = 28, dashed = true, curb = false }) {
  return (
    <g>
      {curb && (
        <rect x="0" y={y - 8} width="304" height="8" fill="#dce6f2" stroke="#94a3b8" strokeWidth="1.4" />
      )}
      <rect x="0" y={y} width="304" height={h} fill="#334155" />
      <line x1="0" y1={y} x2="304" y2={y} stroke="#1e2f47" strokeWidth="2.2" />
      {dashed && (
        <line
          x1="12"
          y1={y + h * 0.52}
          x2="292"
          y2={y + h * 0.52}
          stroke="#f8fafc"
          strokeWidth="2.6"
          strokeDasharray="16 14"
          strokeLinecap="round"
          opacity="0.85"
        />
      )}
    </g>
  )
}

function RailTrack({ y = 152 }) {
  return (
    <g>
      <rect x="0" y={y + 4} width="304" height="14" fill="#cbd5e1" />
      {Array.from({ length: 15 }, (_, i) => (
        <rect
          key={i}
          x={8 + i * 20}
          y={y + 2}
          width="8"
          height="10"
          rx="1.5"
          fill="#85532c"
          stroke={INK}
          strokeWidth="1.3"
        />
      ))}
      <line x1="0" y1={y} x2="304" y2={y} stroke="#475569" strokeWidth="3.2" />
      <line x1="0" y1={y - 1.2} x2="304" y2={y - 1.2} stroke="#e2e8f0" strokeWidth="1.1" />
    </g>
  )
}

function AutoWheel({ cx, cy, r = 16, rim = '#dbeafe', spin = false }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <circle cx={cx} cy={cy} r={r * 0.56} fill={rim} stroke={INK} strokeWidth="1.8" />
      <g
        className={spin ? 'vv-pivot vv-anim-spin-fast' : undefined}
        style={spin ? { transformOrigin: `${cx}px ${cy}px` } : undefined}
      >
        <line x1={cx - r * 0.42} y1={cy} x2={cx + r * 0.42} y2={cy} stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />
        <line x1={cx} y1={cy - r * 0.42} x2={cx} y2={cy + r * 0.42} stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <circle cx={cx} cy={cy} r={r * 0.2} fill={INK} />
    </g>
  )
}

function BikeWheel({ cx, cy, r = 27, spin = false }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth="4.2" />
      <circle cx={cx} cy={cy} r={r - 3.4} fill="none" stroke="#94a3b8" strokeWidth="1.5" />
      <g
        className={spin ? 'vv-pivot vv-anim-spin-fast' : undefined}
        style={spin ? { transformOrigin: `${cx}px ${cy}px` } : undefined}
      >
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1={cx - (r - 4) * Math.cos((deg * Math.PI) / 180)}
            y1={cy - (r - 4) * Math.sin((deg * Math.PI) / 180)}
            x2={cx + (r - 4) * Math.cos((deg * Math.PI) / 180)}
            y2={cy + (r - 4) * Math.sin((deg * Math.PI) / 180)}
            stroke="#64748b"
            strokeWidth="1.4"
          />
        ))}
      </g>
      <circle cx={cx} cy={cy} r="4.2" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
    </g>
  )
}

function WaterBand({ y = 140, deep = false }) {
  return (
    <g>
      <rect x="0" y={y} width="304" height={192 - y} fill={deep ? '#0369a1' : '#0ea5e9'} />
      <path
        d={`M -16 ${y} Q 18 ${y - 7} 52 ${y} T 120 ${y} T 188 ${y} T 256 ${y} T 324 ${y} L 324 192 L -16 192 Z`}
        fill={deep ? '#0284c7' : '#38bdf8'}
        opacity="0.72"
      />
      <path
        d={`M 18 ${y + 14} Q 42 ${y + 8} 66 ${y + 14} T 114 ${y + 14} M 176 ${y + 18} Q 202 ${y + 12} 228 ${y + 18} T 280 ${y + 18}`}
        stroke="#bae6fd"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave"
      />
      <path
        d={`M 82 ${y + 28} Q 108 ${y + 22} 134 ${y + 28} T 186 ${y + 28}`}
        stroke="#e0f2fe"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave-delay"
      />
    </g>
  )
}

function TaxiCheckers({ x, y, cols = 8, size = 5 }) {
  return (
    <g>
      {Array.from({ length: cols * 2 }, (_, idx) => {
        const c = idx % cols
        const r = Math.floor(idx / cols)
        const dark = (c + r) % 2 === 0
        return (
          <rect
            key={idx}
            x={x + c * size}
            y={y + r * size}
            width={size}
            height={size}
            fill={dark ? INK : '#ffffff'}
          />
        )
      })}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Road vehicles and bicycles (10 terms)
     ======================================================================== */
  'bicycle / bike (in the bicycle sense)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="26" y1="158" x2="278" y2="158" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <GroundShadow cx={152} cy={159} rx={88} ry={7} />
      <BikeWheel cx={96} cy={128} r={28} />
      <BikeWheel cx={208} cy={128} r={28} />
      {/* Diamond frame */}
      <path
        d="M 96 128 L 130 82 L 188 82 L 146 128 Z"
        fill="none"
        stroke="#285bcc"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Seat post & front fork */}
      <line x1="146" y1="128" x2="124" y2="70" stroke="#285bcc" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M 208 128 L 184 68 L 172 64" fill="none" stroke="#285bcc" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Drop/city handlebars & grips */}
      <path d="M 184 68 Q 196 66 196 76" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <line x1="168" y1="64" x2="177" y2="64" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      {/* Saddle */}
      <path d="M 112 68 Q 126 64 137 69 Q 126 73 112 71 Z" fill={INK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {/* Chainring & pedal crank */}
      <circle cx="146" cy="128" r="9.5" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      <line x1="146" y1="128" x2="154" y2="142" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="149" y1="142" x2="159" y2="142" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      {/* Front lamp */}
      <circle cx="192" cy="79" r="3.5" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'bus': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <RoadStrip y={150} h={42} />
      <GroundShadow cx={152} cy={154} rx={108} ry={8} />
      {/* Bus body */}
      <rect x="34" y="54" width="234" height="84" rx="14" fill="#2563eb" stroke={INK} strokeWidth="2.6" />
      <path d="M 34 72 L 268 72 L 268 118 L 34 118 Z" fill="#ffffff" />
      <line x1="34" y1="72" x2="268" y2="72" stroke={INK} strokeWidth="2" />
      <line x1="34" y1="118" x2="268" y2="118" stroke={INK} strokeWidth="2" />
      {/* Route number LED display */}
      <rect x="218" y="58" width="38" height="10" rx="3" fill="#0f172a" />
      <text x="237" y="66" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="800">42</text>
      {/* Passenger windows */}
      {[46, 86, 126, 166].map((wx) => (
        <rect key={wx} x={wx} y="78" width="32" height="30" rx="5" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      ))}
      {/* Folding front boarding doors */}
      <rect x="206" y="78" width="26" height="54" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
      <line x1="219" y1="78" x2="219" y2="132" stroke={INK} strokeWidth="1.8" />
      {/* Front windshield & mirror */}
      <path d="M 240 78 L 268 78 L 268 110 L 240 110 Z" fill="#bfdbfe" stroke={INK} strokeWidth="2" />
      <path d="M 268 80 L 277 84 L 277 96" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Headlight, taillight & bumpers */}
      <rect x="260" y="123" width="8" height="8" rx="2" fill="#fde047" stroke={INK} strokeWidth="1.8" />
      <rect x="34" y="122" width="6" height="9" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <AutoWheel cx={86} cy={138} r={17} />
      <AutoWheel cx={216} cy={138} r={17} />
    </VocabSvgCanvas>
  ),

  'car': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <RoadStrip y={148} h={44} />
      <GroundShadow cx={152} cy={151} rx={92} ry={8} />
      {/* Sleek 4-door sedan */}
      <path
        d="M 48 116 L 56 98 L 88 94 L 112 66 Q 118 60 128 60 L 182 60 Q 194 60 204 70 L 226 94 L 254 100 Q 262 103 262 114 L 262 132 Q 262 136 256 136 L 54 136 Q 48 136 48 130 Z"
        fill="#ef4444"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Specular roof/hood highlight */}
      <path d="M 124 65 L 182 65" stroke="#fecaca" strokeWidth="2.8" strokeLinecap="round" />
      {/* Cabin glass */}
      <path d="M 96 94 L 116 68 L 152 68 L 152 94 Z" fill="#dbeafe" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 158 68 L 190 68 L 216 94 L 158 94 Z" fill="#dbeafe" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {/* Door line & handles */}
      <line x1="155" y1="94" x2="155" y2="132" stroke={INK} strokeWidth="1.8" />
      <line x1="134" y1="104" x2="144" y2="104" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="168" y1="104" x2="178" y2="104" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {/* Lights & bumper */}
      <path d="M 248 106 L 261 108 L 261 116 L 248 116 Z" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      <rect x="48" y="106" width="7" height="10" rx="2" fill="#b91c1c" stroke={INK} strokeWidth="1.8" />
      <AutoWheel cx={94} cy={136} r={17} />
      <AutoWheel cx={214} cy={136} r={17} />
    </VocabSvgCanvas>
  ),

  'coach': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Distant mountain highway backdrop for intercity tour coach */}
      <path d="M 0 132 L 58 84 L 114 124 L 182 76 L 248 122 L 304 94 L 304 150 L 0 150 Z" fill="#bfdbfe" />
      <RoadStrip y={148} h={44} />
      <GroundShadow cx={152} cy={152} rx={112} ry={8} />
      {/* High-deck luxury highway motor coach */}
      <path
        d="M 32 58 Q 32 48 44 48 L 244 48 Q 258 48 266 68 L 272 98 L 272 134 L 32 134 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Sweeping tour livery stripe */}
      <path d="M 32 94 L 194 94 Q 230 94 268 112 L 272 124 L 32 124 Z" fill="#0d9488" />
      <path d="M 32 94 L 198 94 Q 232 94 269 112" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
      {/* High panoramic upper-deck windows */}
      <path d="M 42 56 L 228 56 L 228 86 L 42 86 Z" fill="#cffafe" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {[88, 134, 180].map((lx) => (
        <line key={lx} x1={lx} y1="56" x2={lx} y2="86" stroke={INK} strokeWidth="2" />
      ))}
      {/* Aerodynamic sloped touring windshield */}
      <path d="M 234 56 L 260 56 L 269 92 L 234 92 Z" fill="#bae6fd" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Under-floor intercity luggage bay hatches */}
      {[106, 144, 182].map((bx) => (
        <g key={bx}>
          <rect x={bx} y="102" width="32" height="24" rx="3" fill="#0f766e" stroke={INK} strokeWidth="1.8" />
          <line x1={bx + 11} y1="121" x2={bx + 21} y2="121" stroke="#ccfbf1" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      {/* Front coach door & wheels */}
      <rect x="234" y="98" width="20" height="36" rx="3" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <AutoWheel cx={74} cy={136} r={16} />
      <AutoWheel cx={98} cy={136} r={16} />
      <AutoWheel cx={218} cy={136} r={16} />
    </VocabSvgCanvas>
  ),

  'moped': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <RoadStrip y={150} h={42} />
      <GroundShadow cx={154} cy={152} rx={74} ry={7} />
      <AutoWheel cx={102} cy={132} r={18} rim="#e2e8f0" />
      <AutoWheel cx={204} cy={132} r={18} rim="#e2e8f0" />
      {/* Kickstand */}
      <line x1="146" y1="132" x2="134" y2="150" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      {/* Step-through scooter body & curved front leg shield */}
      <path
        d="M 82 126 Q 82 98 112 96 L 138 96 L 142 122 L 176 122 L 186 74 L 198 76 L 192 126 Q 190 132 180 132 L 126 132 Z"
        fill="#14b8a6"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Rear wheel fender curve */}
      <path d="M 80 124 A 24 22 0 0 1 124 124" fill="none" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
      {/* Front wheel fender */}
      <path d="M 186 120 A 22 20 0 0 1 222 122" fill="#14b8a6" stroke={INK} strokeWidth="2.2" />
      {/* Dual step-through seat */}
      <path d="M 96 90 Q 118 84 144 92 L 140 98 L 96 98 Z" fill={INK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {/* Rear top box */}
      <rect x="68" y="72" width="24" height="18" rx="5" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      <line x1="68" y1="81" x2="92" y2="81" stroke="#ef4444" strokeWidth="2.4" />
      {/* Handlebar & retro round lamp */}
      <line x1="186" y1="74" x2="174" y2="66" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="198" cy="70" r="6.5" fill="#fef08a" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'motorbike / motorcycle': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <RoadStrip y={150} h={42} />
      <GroundShadow cx={152} cy={153} rx={86} ry={7} />
      <AutoWheel cx={92} cy={126} r={24} rim="#cbd5e1" />
      <AutoWheel cx={214} cy={126} r={24} rim="#cbd5e1" />
      {/* Brake rotor rings */}
      <circle cx="92" cy="126" r="10" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 2" />
      <circle cx="214" cy="126" r="10" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 2" />
      {/* Exposed engine block & chrome exhaust pipe */}
      <rect x="132" y="98" width="34" height="26" rx="4" fill="#64748b" stroke={INK} strokeWidth="2.3" />
      <line x1="136" y1="105" x2="162" y2="105" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="136" y1="112" x2="162" y2="112" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M 148 122 L 112 128 L 66 118 L 68 111 L 114 121" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Tubular chassis & front telescopic fork */}
      <line x1="92" y1="126" x2="132" y2="114" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="214" y1="126" x2="180" y2="66" stroke="#94a3b8" strokeWidth="4.6" strokeLinecap="round" />
      <line x1="214" y1="126" x2="180" y2="66" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Sculpted orange fuel tank & tail cowl */}
      <path
        d="M 136 96 Q 144 74 178 78 L 186 92 L 154 98 Z"
        fill="#f97316"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 86 88 L 136 96 L 128 104 L 96 98 Z" fill="#f97316" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Stepped saddle */}
      <path d="M 100 84 Q 118 82 138 94 L 128 98 L 96 90 Z" fill={INK} />
      {/* Handlebars & angled headlight */}
      <line x1="180" y1="66" x2="166" y2="64" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
      <path d="M 186 72 L 200 76 L 196 86 L 184 82 Z" fill="#fef08a" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'rideshare': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <RoadStrip y={150} h={42} curb />
      {/* Smartphone app card on left with route & pin */}
      <rect x="28" y="22" width="76" height="114" rx="12" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <rect x="34" y="32" width="64" height="90" rx="6" fill="#dbeafe" />
      {/* Mini map roads */}
      <path d="M 34 66 L 98 66 M 62 32 L 62 122 M 34 98 L 98 84" stroke="#ffffff" strokeWidth="4" />
      <path d="M 46 104 L 62 94 L 62 66 L 82 66" fill="none" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="82" cy="66" r="9" fill="#7c3aed" opacity="0.3" className="vv-box vv-anim-pulse-ring" />
      <path d="M 82 66 C 76 58 76 50 82 50 C 88 50 88 58 82 66 Z" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
      <circle cx="82" cy="55" r="2.2" fill="#ffffff" />

      {/* Dashed wireless rideshare match arc */}
      <path d="M 108 58 Q 152 30 194 64" fill="none" stroke="#7c3aed" strokeWidth="2.6" strokeDasharray="5 5" strokeLinecap="round" />

      {/* Sleek silver rideshare sedan arriving on right */}
      <GroundShadow cx={202} cy={153} rx={74} ry={7} />
      <circle cx="198" cy="70" r="14" fill="#7c3aed" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <rect x="190" y="66" width="16" height="8" rx="4" fill="#8b5cf6" stroke={INK} strokeWidth="2" />
      <path
        d="M 128 120 L 136 102 L 160 98 L 178 74 L 222 74 L 242 98 L 268 104 L 270 136 L 128 136 Z"
        fill="#f8fafc"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 166 98 L 182 80 L 218 80 L 234 98 Z" fill="#bae6fd" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <line x1="199" y1="80" x2="199" y2="132" stroke={INK} strokeWidth="1.8" />
      <AutoWheel cx={162} cy={136} r={15} />
      <AutoWheel cx={240} cy={136} r={15} />
    </VocabSvgCanvas>
  ),

  'taxi': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <RoadStrip y={148} h={44} />
      <GroundShadow cx={152} cy={152} rx={92} ry={8} />
      {/* Glowing taxi roof sign (no alphabetic text) */}
      <circle cx="154" cy="52" r="16" fill="#fef08a" opacity="0.55" className="vv-box vv-anim-rays" />
      <path d="M 138 60 L 142 48 L 166 48 L 170 60 Z" fill="#fef08a" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <circle cx="154" cy="54" r="2.6" fill={INK} />
      {/* Yellow cab body */}
      <path
        d="M 48 116 L 56 98 L 88 94 L 112 60 L 190 60 L 218 94 L 254 100 Q 262 103 262 114 L 262 136 L 48 136 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Cabin windows */}
      <path d="M 96 94 L 116 67 L 152 67 L 152 94 Z" fill="#dbeafe" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 158 67 L 186 67 L 210 94 L 158 94 Z" fill="#dbeafe" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {/* Classic black-and-white checkered taxi band */}
      <TaxiCheckers x={108} y={106} cols={16} size={5.5} />
      <rect x="108" y="106" width="88" height="11" fill="none" stroke={INK} strokeWidth="1.4" />
      {/* Lights & wheels */}
      <rect x="250" y="106" width="11" height="9" rx="2" fill="#fef9c3" stroke={INK} strokeWidth="1.8" />
      <rect x="48" y="106" width="7" height="10" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <AutoWheel cx={94} cy={136} r={17} />
      <AutoWheel cx={214} cy={136} r={17} />
    </VocabSvgCanvas>
  ),

  'truck': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <RoadStrip y={150} h={42} />
      <GroundShadow cx={152} cy={153} rx={114} ry={8} />
      {/* Corrugated freight cargo box trailer */}
      <rect x="28" y="44" width="154" height="84" rx="6" fill="#f8fafc" stroke={INK} strokeWidth="2.6" />
      {[62, 80, 98, 114].map((ry) => (
        <line key={ry} x1="34" y1={ry} x2="176" y2={ry} stroke="#cbd5e1" strokeWidth="2" />
      ))}
      <rect x="28" y="120" width="154" height="8" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      {/* Chrome exhaust stack */}
      <path d="M 188 124 L 188 42 Q 188 36 194 34" fill="none" stroke="#94a3b8" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M 188 124 L 188 42 Q 188 36 194 34" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Heavy red tractor cab */}
      <path
        d="M 194 62 L 232 62 L 246 92 L 272 96 Q 276 98 276 106 L 276 134 L 194 134 Z"
        fill="#dc2626"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 202 70 L 228 70 L 239 92 L 202 92 Z" fill="#dbeafe" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {/* Front chrome grille */}
      <rect x="266" y="102" width="10" height="22" rx="2" fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />
      {/* Chassis beam */}
      <rect x="44" y="128" width="218" height="7" fill="#334155" stroke={INK} strokeWidth="1.8" />
      {/* Multi-axle truck wheels */}
      <AutoWheel cx={64} cy={138} r={16} />
      <AutoWheel cx={102} cy={138} r={16} />
      <AutoWheel cx={242} cy={138} r={16} />
    </VocabSvgCanvas>
  ),

  'van': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <RoadStrip y={148} h={44} />
      <GroundShadow cx={152} cy={151} rx={94} ry={8} />
      {/* Roof utility rack */}
      <line x1="74" y1="50" x2="196" y2="50" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="92" y1="50" x2="92" y2="56" stroke={INK} strokeWidth="2.6" />
      <line x1="178" y1="50" x2="178" y2="56" stroke={INK} strokeWidth="2.6" />
      {/* Boxy unibody cargo/passenger van */}
      <path
        d="M 52 64 Q 52 56 62 56 L 204 56 Q 216 56 226 72 L 244 98 L 258 104 Q 262 106 262 114 L 262 136 L 52 136 Z"
        fill="#3b82f6"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Rear cargo panel recess + middle sliding door window + front window */}
      <rect x="64" y="68" width="54" height="32" rx="5" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="1.8" />
      <rect x="128" y="66" width="46" height="32" rx="5" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <path d="M 182 66 L 214 66 L 234 98 L 182 98 Z" fill="#dbeafe" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {/* Sliding side door rail & vertical seam */}
      <line x1="124" y1="60" x2="124" y2="134" stroke={INK} strokeWidth="1.8" />
      <line x1="178" y1="60" x2="178" y2="134" stroke={INK} strokeWidth="1.8" />
      <line x1="74" y1="108" x2="174" y2="108" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <rect x="250" y="108" width="11" height="9" rx="2" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      <AutoWheel cx={96} cy={136} r={17} />
      <AutoWheel cx={216} cy={136} r={17} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Trains and rail (3 terms)
     ======================================================================== */
  'subway': () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Street surface soil/pavement layer at top showing we are underground */}
      <rect x="0" y="0" width="304" height="22" fill="#64748b" />
      <rect x="0" y="18" width="304" height="7" fill="#92400e" />
      <line x1="0" y1="25" x2="304" y2="25" stroke={INK} strokeWidth="2.2" />
      {/* Underground tiled station wall on right + dark tunnel portal on left */}
      <rect x="116" y="26" width="188" height="114" fill="#334155" />
      {[52, 78, 104].map((ty) => (
        <line key={ty} x1="116" y1={ty} x2="304" y2={ty} stroke="#475569" strokeWidth="1.3" />
      ))}
      {/* Glowing ceiling fluorescent fixtures */}
      <rect x="148" y="32" width="44" height="5" rx="2.5" fill="#fef9c3" />
      <rect x="224" y="32" width="44" height="5" rx="2.5" fill="#fef9c3" />
      {/* Dark arched subterranean tunnel mouth */}
      <path d="M 0 26 L 128 26 L 128 150 L 0 150 Z" fill="#0f172a" />
      <path d="M 16 150 L 16 82 A 48 48 0 0 1 112 82 L 112 150 Z" fill="#020617" stroke="#64748b" strokeWidth="4" />

      {/* Sleek silver metro car emerging from tunnel */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 48 76 L 232 76 Q 246 76 250 92 L 254 136 L 48 136 Z"
          fill="#e2e8f0"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="48" y="108" width="204" height="10" fill="#2563eb" />
        {[66, 108, 150, 192].map((wx) => (
          <rect key={wx} x={wx} y="84" width="28" height="20" rx="4" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
        ))}
        <path d="M 228 84 L 246 84 L 250 104 L 228 104 Z" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
        <circle cx="248" cy="126" r="4" fill="#fde047" />
      </g>

      {/* Underground platform edge with yellow safety strip */}
      <rect x="0" y="142" width="304" height="50" fill="#475569" stroke={INK} strokeWidth="2.2" />
      <rect x="0" y="142" width="304" height="6" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'train': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SoftCloud cx={74} cy={40} s={0.9} />
      <SoftCloud cx={224} cy={34} s={1.05} />
      {/* Rolling green countryside hills */}
      <path d="M 0 132 Q 84 98 168 124 T 304 114 L 304 154 L 0 154 Z" fill="#86efac" />
      <RailTrack y={148} />
      {/* Speed wind streaks */}
      <line x1="16" y1="84" x2="48" y2="84" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="10" y1="104" x2="38" y2="104" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-slide-left" />

      {/* Coupled passenger carriage + aerodynamic express locomotive */}
      <rect x="22" y="80" width="96" height="56" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="22" y="110" width="96" height="10" fill="#285bcc" />
      {[34, 64, 92].map((wx) => (
        <rect key={wx} x={wx} y="90" width="20" height="15" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      ))}
      {/* Coupler */}
      <rect x="118" y="118" width="10" height="8" fill={INK} />
      {/* Front bullet locomotive */}
      <path
        d="M 128 80 L 222 80 Q 254 80 278 112 Q 284 120 280 130 L 274 136 L 128 136 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 128 110 L 268 110 L 278 120 L 128 120 Z" fill="#285bcc" />
      {[140, 170, 200].map((wx) => (
        <rect key={wx} x={wx} y="90" width="22" height="15" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      ))}
      <path d="M 230 88 L 254 92 L 266 106 L 230 106 Z" fill="#93c5fd" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {/* Bogie wheels */}
      {[44, 96, 152, 232].map((cx) => (
        <AutoWheel key={cx} cx={cx} cy={140} r={8.5} spin />
      ))}
    </VocabSvgCanvas>
  ),

  'tram': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Overhead catenary power wire */}
      <line x1="0" y1="28" x2="304" y2="28" stroke="#475569" strokeWidth="2.2" />
      <line x1="44" y1="0" x2="44" y2="28" stroke="#94a3b8" strokeWidth="2" />
      <line x1="260" y1="0" x2="260" y2="28" stroke="#94a3b8" strokeWidth="2" />
      {/* Electric contact twinkle on pantograph */}
      <StarFourPoint cx={152} cy={28} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
      {/* Signature diamond pantograph */}
      <path
        d="M 136 28 L 168 28 M 152 28 L 134 46 L 152 64 L 170 46 Z"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cobblestone/street rail base */}
      <rect x="0" y="150" width="304" height="42" fill="#cbd5e1" />
      <line x1="0" y1="150" x2="304" y2="150" stroke="#475569" strokeWidth="3.2" />

      {/* Classic city streetcar body (green & cream) */}
      <rect x="52" y="64" width="200" height="76" rx="14" fill="#fefce8" stroke={INK} strokeWidth="2.6" />
      <path d="M 52 108 L 252 108 L 252 126 Q 252 140 238 140 L 66 140 Q 52 140 52 126 Z" fill="#16a34a" stroke={INK} strokeWidth="2.4" />
      {/* Arched tram roof monitor */}
      <rect x="86" y="56" width="132" height="8" rx="4" fill="#15803d" stroke={INK} strokeWidth="2" />
      {/* Symmetrical arched streetcar windows & center doors */}
      {[64, 94, 182, 212].map((wx) => (
        <rect key={wx} x={wx} y="74" width="24" height="26" rx="5" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      ))}
      <rect x="128" y="74" width="48" height="60" rx="5" fill="#dcfce7" stroke={INK} strokeWidth="2.2" />
      <line x1="152" y1="74" x2="152" y2="134" stroke={INK} strokeWidth="2" />
      {/* Round center tramlamps */}
      <circle cx="62" cy="122" r="5" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      <circle cx="242" cy="122" r="5" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      {/* Steel bogie wheels */}
      {[88, 114, 190, 216].map((cx) => (
        <circle key={cx} cx={cx} cy={144} r="6.5" fill="#334155" stroke={INK} strokeWidth="2" />
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Water transportation (3 terms)
     ======================================================================== */
  'boat': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SunWithRays cx={250} cy={40} r={15} rayLen={6} />
      <SoftCloud cx={74} cy={42} s={0.95} />
      {/* Bobbing small wooden rowboat with oars */}
      <g className="vv-box vv-anim-float">
        {/* Back oar */}
        <line x1="138" y1="104" x2="112" y2="150" stroke="#85532c" strokeWidth="3.5" strokeLinecap="round" />
        {/* Wooden clinker hull */}
        <path
          d="M 64 104 L 240 104 Q 230 138 198 142 L 106 142 Q 74 138 64 104 Z"
          fill="#b47b4c"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M 70 116 L 234 116" stroke="#85532c" strokeWidth="2" />
        <path d="M 62 104 L 242 104" stroke="#fef3c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M 62 104 L 242 104" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        {/* Wooden bench seats */}
        <rect x="114" y="99" width="18" height="6" rx="2" fill="#d97706" stroke={INK} strokeWidth="1.6" />
        <rect x="172" y="99" width="18" height="6" rx="2" fill="#d97706" stroke={INK} strokeWidth="1.6" />
        {/* Front oar & blade */}
        <line x1="158" y1="96" x2="196" y2="152" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="200" cy="157" rx="6" ry="12" transform="rotate(-34 200 157)" fill="#f59e0b" stroke={INK} strokeWidth="2" />
        <circle cx="164" cy="103" r="3.5" fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />
      </g>
      <WaterBand y={136} />
    </VocabSvgCanvas>
  ),

  'ferry': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SoftCloud cx={66} cy={34} s={0.85} />
      <SoftCloud cx={236} cy={38} s={0.95} />
      <g className="vv-box vv-anim-float">
        {/* Radar mast & wheelhouse bridge */}
        <line x1="152" y1="32" x2="152" y2="52" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="142" y1="38" x2="162" y2="38" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 114 52 L 190 52 L 198 72 L 106 72 Z" fill="#ffffff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="118" y="57" width="68" height="10" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.6" />

        {/* Upper passenger observation deck */}
        <rect x="64" y="72" width="176" height="26" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        {[76, 104, 132, 160, 188, 214].map((wx) => (
          <rect key={wx} x={wx} y="78" width="18" height="12" rx="2.5" fill="#dbeafe" stroke={INK} strokeWidth="1.6" />
        ))}
        {/* Life rings */}
        <circle cx="96" cy="95" r="4.5" fill="#ffffff" stroke="#ef4444" strokeWidth="2.8" />
        <circle cx="208" cy="95" r="4.5" fill="#ffffff" stroke="#ef4444" strokeWidth="2.8" />

        {/* Lower open vehicle roll-on/roll-off deck showing two tiny cars inside */}
        <rect x="52" y="98" width="200" height="24" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
        {/* Tiny red car & yellow car parked on ferry vehicle deck */}
        <rect x="92" y="106" width="38" height="12" rx="3" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
        <circle cx="100" cy="119" r="3.5" fill={INK} />
        <circle cx="122" cy="119" r="3.5" fill={INK} />
        <rect x="166" y="106" width="38" height="12" rx="3" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
        <circle cx="174" cy="119" r="3.5" fill={INK} />
        <circle cx="196" cy="119" r="3.5" fill={INK} />

        {/* Wide symmetrical double-ended ferry hull + vehicle loading ramps */}
        <path d="M 38 118 L 266 118 L 248 142 L 56 142 Z" fill="#285bcc" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <line x1="48" y1="127" x2="256" y2="127" stroke="#ffffff" strokeWidth="2.6" />
      </g>
      <WaterBand y={136} />
    </VocabSvgCanvas>
  ),

  'ship': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Steam puffs rising from ocean liner funnels */}
      <circle cx="116" cy="34" r="7" fill="#ffffff" opacity="0.85" className="vv-anim-steam" />
      <circle cx="154" cy="30" r="8" fill="#ffffff" opacity="0.85" className="vv-anim-steam-2" />

      <g className="vv-box vv-anim-float">
        {/* Two angled red-and-navy smokestack funnels */}
        <path d="M 112 72 L 118 44 L 134 44 L 128 72 Z" fill="#ef4444" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 116 52 L 132 52 L 134 44 L 118 44 Z" fill={INK} />
        <path d="M 150 72 L 156 44 L 172 44 L 166 72 Z" fill="#ef4444" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 154 52 L 170 52 L 172 44 L 156 44 Z" fill={INK} />

        {/* Multi-tiered white superstructure decks */}
        <path d="M 78 72 L 204 72 L 214 90 L 72 90 Z" fill="#ffffff" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M 58 90 L 228 90 L 238 108 L 54 108 Z" fill="#f8fafc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        {[84, 108, 132, 156, 180, 204].map((wx) => (
          <line key={wx} x1={wx} y1="98" x2={wx + 12} y2="98" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" />
        ))}

        {/* Deep ocean hull with sharp raked bow & red waterline stripe */}
        <path
          d="M 38 108 L 274 104 L 250 142 L 52 142 Z"
          fill="#0f172a"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M 48 132 L 257 132 L 250 142 L 52 142 Z" fill="#dc2626" />
        {/* Row of brass/illuminated portholes */}
        {[72, 98, 124, 150, 176, 202, 228].map((px) => (
          <circle key={px} cx={px} cy={120} r="3.2" fill="#fef08a" />
        ))}
      </g>
      <WaterBand y={136} deep />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Air transportation (3 terms)
     ======================================================================== */
  'airplane / plane': () => (
    <VocabSvgCanvas bg="#dbeafe">
      <SoftCloud cx={62} cy={146} s={1.2} />
      <SoftCloud cx={232} cy={150} s={1.35} />
      <SoftCloud cx={84} cy={42} s={0.85} opacity={0.75} />

      <g className="vv-box vv-anim-float">
        <g transform="rotate(-10 152 94)">
          {/* Far-side wing */}
          <path d="M 132 88 L 106 50 L 126 50 L 164 86 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          {/* Vertical tail stabilizer & horizontal tailplane */}
          <path d="M 52 86 L 34 46 L 56 46 L 84 86 Z" fill="#2563eb" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Sleek commercial fuselage */}
          <path
            d="M 44 84 L 228 84 Q 258 84 268 98 Q 258 110 226 110 L 58 110 Q 42 110 44 94 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M 50 100 L 258 100" stroke="#2563eb" strokeWidth="3.2" />
          {/* Cockpit glass */}
          <path d="M 238 88 L 254 92 L 248 97 L 234 96 Z" fill="#0ea5e9" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Cabin windows */}
          {[96, 114, 132, 150, 168, 186, 204, 220].map((wx) => (
            <rect key={wx} x={wx} y="90" width="6" height="7" rx="3" fill="#93c5fd" stroke={INK} strokeWidth="1.2" />
          ))}
          {/* Near-side swept wing & under-wing turbofan engine */}
          <path d="M 126 98 L 96 144 L 122 144 L 172 100 Z" fill="#f1f5f9" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="132" y="114" width="26" height="12" rx="6" fill="#2563eb" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="158" cy="120" rx="3" ry="5.5" fill="#94a3b8" stroke={INK} strokeWidth="1.5" />
          {/* Horizontal tail winglet */}
          <path d="M 58 98 L 42 116 L 58 116 L 74 100 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'helicopter': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SoftCloud cx={60} cy={148} s={1.1} />
      <SoftCloud cx={240} cy={46} s={0.9} />

      <g className="vv-box vv-anim-float">
        {/* Main rotor mast & whirling main blades */}
        <line x1="162" y1="48" x2="162" y2="66" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <g className="vv-anim-shiver">
          <ellipse cx="162" cy="48" rx="92" ry="4.5" fill="#94a3b8" opacity="0.38" />
          <line x1="72" y1="48" x2="252" y2="48" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        </g>
        <circle cx="162" cy="48" r="5" fill="#ef4444" stroke={INK} strokeWidth="2" />

        {/* Landing skids */}
        <line x1="138" y1="122" x2="134" y2="138" stroke={INK} strokeWidth="3" />
        <line x1="188" y1="122" x2="192" y2="138" stroke={INK} strokeWidth="3" />
        <path d="M 114 138 L 212 138 Q 222 138 226 130" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />

        {/* Tail boom & fin */}
        <path d="M 56 88 L 122 82 L 122 100 L 58 96 Z" fill="#ef4444" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M 56 88 L 44 68 L 56 68 L 66 88 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

        {/* Bubble helicopter fuselage */}
        <path
          d="M 116 82 Q 116 64 156 64 L 188 64 Q 228 64 234 98 Q 236 124 198 124 L 132 124 Q 116 124 116 102 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.6"
        />
        <path d="M 118 104 L 232 104" stroke="#ffffff" strokeWidth="6" />
        {/* Large curved bubble cockpit glass */}
        <path d="M 172 70 L 194 70 Q 222 72 228 98 L 172 98 Z" fill="#bae6fd" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="136" y="76" width="26" height="22" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2" />

        {/* Fast-spinning tail rotor */}
        <circle cx="54" cy="90" r="14" fill="#94a3b8" opacity="0.25" />
        <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: '54px 90px' }}>
          <line x1="54" y1="77" x2="54" y2="103" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="41" y1="90" x2="67" y2="90" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        </g>
        <circle cx="54" cy="90" r="3.2" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'hot air balloon': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <clipPath id={`${uid}-env`}>
          <path d="M 152 18 C 198 18 214 56 196 92 C 186 110 172 122 168 130 L 136 130 C 132 122 118 110 108 92 C 90 56 106 18 152 18 Z" />
        </clipPath>
      </defs>
      <SoftCloud cx={58} cy={62} s={0.95} />
      <SoftCloud cx={246} cy={120} s={1.05} />

      <g className="vv-box vv-anim-float">
        {/* Striped colorful balloon envelope */}
        <g clipPath={`url(#${uid}-env)`}>
          <rect x="90" y="16" width="124" height="118" fill="#ef4444" />
          <ellipse cx="152" cy="70" rx="38" ry="62" fill="#fbbf24" stroke={INK} strokeWidth="2" />
          <ellipse cx="152" cy="70" rx="18" ry="62" fill="#2563eb" stroke={INK} strokeWidth="2" />
          <path d="M 90 72 Q 152 84 214 72" fill="none" stroke="#ffffff" strokeWidth="4" opacity="0.85" />
        </g>
        <path
          d="M 152 18 C 198 18 214 56 196 92 C 186 110 172 122 168 130 L 136 130 C 132 122 118 110 108 92 C 90 56 106 18 152 18 Z"
          fill="none"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Suspension cables & flickering burner flame */}
        <line x1="140" y1="130" x2="142" y2="148" stroke={INK} strokeWidth="1.8" />
        <line x1="164" y1="130" x2="162" y2="148" stroke={INK} strokeWidth="1.8" />
        <g className="vv-box vv-anim-flame">
          <path d="M 152 132 C 157 137 156 144 152 144 C 148 144 147 137 152 132 Z" fill="#f97316" />
          <circle cx="152" cy="140" r="2.2" fill="#fef08a" />
        </g>

        {/* Woven wicker gondola basket */}
        <rect x="138" y="148" width="28" height="22" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.3" />
        <line x1="138" y1="156" x2="166" y2="156" stroke="#85532c" strokeWidth="1.8" />
        <line x1="138" y1="163" x2="166" y2="163" stroke="#85532c" strokeWidth="1.8" />
        <line x1="147" y1="148" x2="147" y2="170" stroke="#85532c" strokeWidth="1.6" />
        <line x1="157" y1="148" x2="157" y2="170" stroke="#85532c" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Animals used for transportation (2 terms)
     ======================================================================== */
  'camel': () => (
    <VocabSvgCanvas bg="#fef9ec">
      <SunWithRays cx={60} cy={40} r={15} rayLen={6} />
      {/* Warm desert sand dunes */}
      <path d="M 0 144 Q 78 122 162 140 T 304 132 L 304 192 L 0 192 Z" fill="#fcd34d" />
      <path d="M 0 154 Q 108 136 212 152 T 304 146 L 304 192 L 0 192 Z" fill="#f59e0b" opacity="0.45" />
      <GroundShadow cx={154} cy={162} rx={68} ry={7} />

      {/* Back legs */}
      <path d="M 122 114 L 118 158 M 176 114 L 182 158" stroke="#b47b4c" strokeWidth="7" strokeLinecap="round" />
      <path d="M 122 114 L 118 158 M 176 114 L 182 158" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Camel body, prominent hump, curved U-neck & head */}
      <path
        d="M 102 104 C 102 88 118 86 126 84 C 134 56 164 56 172 84 C 184 86 194 94 198 82 C 204 66 206 48 214 48 C 228 48 236 54 234 62 C 232 68 220 68 216 68 C 214 86 208 108 190 114 L 114 114 C 104 114 102 108 102 104 Z"
        fill="#dfa378"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Tail */}
      <path d="M 102 98 Q 92 108 94 122" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      {/* Ear & eye */}
      <path d="M 212 48 L 208 40 L 216 44 Z" fill="#dfa378" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="222" cy="55" r="2.2" fill={INK} />

      {/* Ornate woven desert saddle blanket over hump */}
      <path d="M 130 78 Q 149 60 168 78 L 172 106 L 126 106 Z" fill="#dc2626" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="134" y="88" width="30" height="10" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />

      {/* Front legs & padded feet */}
      <path d="M 112 112 L 108 160 M 186 112 L 192 160" stroke="#dfa378" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M 112 112 L 108 160 M 186 112 L 192 160" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
      <ellipse cx="108" cy="161" rx="6" ry="2.8" fill="#85532c" stroke={INK} strokeWidth="1.8" />
      <ellipse cx="192" cy="161" rx="6" ry="2.8" fill="#85532c" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'horse': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Pasture fence & meadow ground */}
      <rect x="0" y="146" width="304" height="46" fill="#86efac" />
      <line x1="0" y1="146" x2="304" y2="146" stroke="#15803d" strokeWidth="2.2" />
      <GroundShadow cx={154} cy={160} rx={66} ry={7} />

      {/* Flowing dark tail */}
      <path d="M 98 92 Q 78 96 76 128 Q 88 122 94 106 Z" fill="#3b1d0e" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Far-side legs */}
      <path d="M 118 114 L 114 156 M 176 114 L 172 156" stroke="#78350f" strokeWidth="6.5" strokeLinecap="round" />

      {/* Chestnut horse torso, arched neck & noble head */}
      <path
        d="M 96 96 C 96 82 116 80 136 82 L 174 82 C 184 74 192 50 202 44 L 208 36 L 214 44 L 230 58 C 232 64 226 70 218 68 L 208 64 C 204 82 198 106 184 114 L 112 114 C 100 114 96 106 96 96 Z"
        fill="#9a4e24"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Dark mane */}
      <path d="M 202 44 Q 186 52 178 78" fill="none" stroke="#3b1d0e" strokeWidth="6.5" strokeLinecap="round" />
      {/* Eye & bridle reins */}
      <circle cx="215" cy="52" r="2.2" fill={INK} />
      <path d="M 206 46 L 224 62 M 220 64 Q 192 78 164 78" fill="none" stroke={INK} strokeWidth="1.9" />

      {/* Riding saddle */}
      <path d="M 134 78 Q 152 88 168 78 L 164 96 Q 150 100 136 94 Z" fill="#451a03" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Near-side legs & hooves */}
      <path d="M 108 112 L 104 158 M 184 112 L 190 158" stroke="#9a4e24" strokeWidth="7" strokeLinecap="round" />
      <path d="M 108 112 L 104 158 M 184 112 L 190 158" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <rect x="99" y="154" width="9" height="6" rx="1.5" fill={INK} />
      <rect x="186" y="154" width="9" height="6" rx="1.5" fill={INK} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 5: Places and vehicle parts (10 terms)
     ======================================================================== */
  'airport': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SoftCloud cx={116} cy={36} s={0.9} />
      {/* Runway apron at bottom */}
      <rect x="0" y="142" width="304" height="50" fill="#334155" />
      <line x1="0" y1="142" x2="304" y2="142" stroke={INK} strokeWidth="2.2" />
      <line x1="16" y1="166" x2="288" y2="166" stroke="#f8fafc" strokeWidth="3" strokeDasharray="18 14" strokeLinecap="round" />

      {/* Air traffic control tower on left */}
      <rect x="44" y="76" width="20" height="66" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      <path d="M 32 52 L 76 52 L 68 76 L 40 76 Z" fill="#38bdf8" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="28" y="46" width="52" height="6" rx="2" fill="#1e293b" stroke={INK} strokeWidth="2" />
      {/* Rotating radar dish on tower roof */}
      <line x1="54" y1="34" x2="54" y2="46" stroke={INK} strokeWidth="2.4" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '54px 34px' }}>
        <path d="M 44 30 Q 54 38 64 30" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Glass terminal building */}
      <path d="M 76 100 Q 128 88 184 100 L 184 142 L 76 142 Z" fill="#f8fafc" stroke={INK} strokeWidth="2.4" />
      <rect x="86" y="108" width="88" height="26" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
      {[108, 130, 152].map((vx) => (
        <line key={vx} x1={vx} y1="108" x2={vx} y2="134" stroke={INK} strokeWidth="1.6" />
      ))}

      {/* Jet taking off steeply from runway */}
      <DirectionArrow x1={184} y1={128} x2={244} y2={88} color="#2563eb" width={2.8} className="vv-anim-slide-up" />
      <g className="vv-box vv-anim-float">
        <g transform="translate(226 62) rotate(-26)">
          <path d="M -32 0 L 28 0 Q 40 0 44 6 Q 38 12 26 12 L -28 12 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
          <path d="M -28 0 L -38 -14 L -26 -14 L -18 0 Z" fill="#2563eb" stroke={INK} strokeWidth="2" />
          <path d="M -6 8 L -18 26 L -6 26 L 8 8 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'bus stop': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <RoadStrip y={150} h={42} curb />
      {/* Sidewalk bus shelter */}
      <rect x="48" y="64" width="122" height="78" rx="4" fill="#dbeafe" opacity="0.55" stroke={INK} strokeWidth="2.3" />
      <line x1="109" y1="64" x2="109" y2="142" stroke={INK} strokeWidth="2" />
      {/* Shelter roof canopy */}
      <path d="M 38 64 Q 109 52 180 64 L 176 70 L 42 70 Z" fill="#2563eb" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Wooden waiting bench inside shelter */}
      <rect x="64" y="118" width="90" height="7" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2" />
      <line x1="76" y1="125" x2="76" y2="142" stroke={INK} strokeWidth="2.4" />
      <line x1="142" y1="125" x2="142" y2="142" stroke={INK} strokeWidth="2.4" />

      {/* Prominent roadside Bus Stop sign pole (focal point) */}
      <circle cx="228" cy="54" r="26" fill="#fbbf24" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
      <line x1="228" y1="74" x2="228" y2="144" stroke="#475569" strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="228" cy="54" r="21" fill="#2563eb" stroke="#ffffff" strokeWidth="3" />
      <circle cx="228" cy="54" r="21" fill="none" stroke={INK} strokeWidth="2.4" />
      {/* Mini front-facing bus icon inside sign (zero text) */}
      <rect x="217" y="43" width="22" height="19" rx="4" fill="#ffffff" />
      <rect x="220" y="46" width="16" height="8" rx="1.5" fill="#2563eb" />
      <circle cx="221" cy="59" r="2" fill="#2563eb" />
      <circle cx="235" cy="59" r="2" fill="#2563eb" />
      <line x1="221" y1="62" x2="221" y2="65" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="235" y1="62" x2="235" y2="65" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'cockpit': (uid) => (
    <VocabSvgCanvas bg="#38bdf8">
      <defs>
        <clipPath id={`${uid}-att`}>
          <circle cx="152" cy="134" r="15" />
        </clipPath>
      </defs>
      {/* Sky & drifting clouds visible outside cockpit windshield */}
      <g className="vv-anim-wave">
        <SoftCloud cx={88} cy={54} s={1.05} />
        <SoftCloud cx={218} cy={48} s={1.1} />
      </g>

      {/* Angled cockpit frame pillars & overhead panel */}
      <path d="M 0 0 L 304 0 L 304 28 L 246 18 L 58 18 L 0 28 Z" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <line x1="152" y1="18" x2="152" y2="104" stroke="#1e293b" strokeWidth="7" />
      <line x1="0" y1="96" x2="48" y2="18" stroke="#1e293b" strokeWidth="14" />
      <line x1="304" y1="96" x2="256" y2="18" stroke="#1e293b" strokeWidth="14" />

      {/* Main avionics dashboard */}
      <path d="M 0 104 Q 152 94 304 104 L 304 192 L 0 192 Z" fill="#0f172a" stroke={INK} strokeWidth="2.8" />
      <path d="M 24 108 Q 152 100 280 108" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />

      {/* Artificial horizon dial in center */}
      <g clipPath={`url(#${uid}-att)`}>
        <rect x="134" y="116" width="36" height="18" fill="#38bdf8" />
        <rect x="134" y="134" width="36" height="18" fill="#b45309" />
        <line x1="134" y1="134" x2="170" y2="134" stroke="#ffffff" strokeWidth="2" />
      </g>
      <circle cx="152" cy="134" r="15" fill="none" stroke="#94a3b8" strokeWidth="2.2" />

      {/* Glowing green radar screen on right */}
      <circle cx="204" cy="134" r="15" fill="#064e3b" stroke="#94a3b8" strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '204px 134px' }}>
        <line x1="204" y1="134" x2="204" y2="120" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <circle cx="209" cy="128" r="2" fill="#34d399" />

      {/* Digital altitude/speed gauges on left */}
      <rect x="84" y="120" width="34" height="28" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
      <polyline points="89,140 96,132 104,135 113,126" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />

      {/* Dual pilot control yokes & center throttle levers */}
      <path d="M 52 150 C 52 172 94 172 94 150 M 73 166 L 73 192" fill="none" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
      <path d="M 210 150 C 210 172 252 172 252 150 M 231 166 L 231 192" fill="none" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
      <rect x="142" y="162" width="20" height="26" rx="3" fill="#334155" stroke="#64748b" strokeWidth="1.8" />
      <line x1="148" y1="156" x2="148" y2="174" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="156" y1="156" x2="156" y2="174" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'engine': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={78} ry={8} />
      {/* Tiny exhaust puff */}
      <circle cx="250" cy="72" r="8" fill="#cbd5e1" opacity="0.7" className="vv-anim-steam" />

      <g className="vv-box vv-anim-shiver">
        {/* Exhaust manifold pipe on right */}
        <path d="M 206 94 L 238 94 Q 248 94 248 82" fill="none" stroke="#64748b" strokeWidth="8" strokeLinecap="round" />
        <path d="M 206 94 L 238 94 Q 248 94 248 82" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

        {/* Air intake filter housing at top */}
        <rect x="116" y="34" width="72" height="18" rx="9" fill="#ef4444" stroke={INK} strokeWidth="2.4" />
        <rect x="142" y="52" width="20" height="10" fill="#94a3b8" stroke={INK} strokeWidth="2" />

        {/* Valve cover & main metallic cylinder block */}
        <rect x="96" y="60" width="112" height="20" rx="5" fill="#334155" stroke={INK} strokeWidth="2.5" />
        <rect x="108" y="54" width="14" height="6" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
        <rect x="92" y="80" width="120" height="58" rx="6" fill="#94a3b8" stroke={INK} strokeWidth="2.6" />
        {/* Cooling fins / spark plug boots */}
        {[114, 138, 162, 186].map((sx) => (
          <g key={sx}>
            <rect x={sx - 3} y="66" width="6" height="10" rx="2" fill="#f97316" />
            <line x1={sx} y1="90" x2={sx} y2="128" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        {/* Lower oil pan */}
        <path d="M 102 138 L 202 138 L 192 154 L 112 154 Z" fill="#475569" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

        {/* Front serpentine belt & three spinning pulleys */}
        <path
          d="M 76 86 L 106 118 L 62 126 Z"
          fill="none"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {[
          [76, 86, 12],
          [106, 118, 15],
          [62, 126, 11],
        ].map(([px, py, pr], idx) => (
          <g key={idx}>
            <circle cx={px} cy={py} r={pr} fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />
            <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: `${px}px ${py}px` }}>
              <line x1={px - pr * 0.6} y1={py} x2={px + pr * 0.6} y2={py} stroke={INK} strokeWidth="2" />
              <line x1={px} y1={py - pr * 0.6} x2={px} y2={py + pr * 0.6} stroke={INK} strokeWidth="2" />
            </g>
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'platform': () => (
    <VocabSvgCanvas bg="#eef4fc">
      {/* Overhead station canopy roof & support pillars */}
      <path d="M 0 18 L 236 18 L 214 42 L 0 42 Z" fill="#334155" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="48" y="42" width="10" height="68" fill="#64748b" stroke={INK} strokeWidth="2" />
      <rect x="160" y="42" width="10" height="68" fill="#64748b" stroke={INK} strokeWidth="2" />
      {/* Hanging platform number badge ("2") & clock */}
      <rect x="92" y="42" width="24" height="22" rx="4" fill="#2563eb" stroke={INK} strokeWidth="2" />
      <text x="104" y="58" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">2</text>
      <AnalogClockDial cx={200} cy={58} r={14} hourAngle={60} minuteAngle={180} />

      {/* Recessed track pit at bottom */}
      <rect x="0" y="148" width="304" height="44" fill="#1e293b" />
      <RailTrack y={168} />

      {/* Highlighted raised boarding platform deck & yellow tactile edge */}
      <rect x="0" y="106" width="254" height="26" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.8" />
      <rect x="0" y="124" width="254" height="8" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <rect x="0" y="132" width="254" height="22" fill="#64748b" stroke={INK} strokeWidth="2.4" />

      {/* Focal indicator arrow pointing right at the raised platform surface */}
      <DirectionArrow x1={278} y1={74} x2={236} y2={102} color="#ef4444" width={3.6} className="vv-anim-bounce" />
    </VocabSvgCanvas>
  ),

  'port': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SoftCloud cx={244} cy={32} s={0.9} />
      {/* Harbor quay concrete pier on left */}
      <rect x="0" y="122" width="166" height="70" fill="#94a3b8" stroke={INK} strokeWidth="2.4" />
      <rect x="0" y="122" width="166" height="8" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
      {/* Stacked colorful shipping containers on dock */}
      <rect x="14" y="98" width="38" height="24" rx="2" fill="#2563eb" stroke={INK} strokeWidth="2" />
      <rect x="54" y="98" width="38" height="24" rx="2" fill="#16a34a" stroke={INK} strokeWidth="2" />
      <rect x="32" y="74" width="38" height="24" rx="2" fill="#f59e0b" stroke={INK} strokeWidth="2" />

      {/* Tall red gantry port crane lifting a container */}
      <path d="M 106 122 L 116 32 L 134 32 L 144 122" fill="none" stroke="#dc2626" strokeWidth="4.5" strokeLinejoin="round" />
      <line x1="90" y1="42" x2="232" y2="42" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
      <line x1="125" y1="32" x2="206" y2="42" stroke={INK} strokeWidth="1.8" />
      {/* Suspended container over ship */}
      <g className="vv-box vv-anim-float">
        <line x1="196" y1="44" x2="196" y2="66" stroke={INK} strokeWidth="2" />
        <rect x="178" y="66" width="36" height="20" rx="2" fill="#ef4444" stroke={INK} strokeWidth="2" />
      </g>

      {/* Cargo ship moored in harbor water on right */}
      <rect x="234" y="78" width="34" height="28" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <rect x="240" y="84" width="22" height="8" rx="1.5" fill="#bae6fd" />
      <rect x="182" y="94" width="38" height="16" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
      <path d="M 170 106 L 292 106 L 278 136 L 176 136 Z" fill="#1e293b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Mooring bollard */}
      <rect x="150" y="114" width="8" height="8" rx="2" fill={INK} />

      <rect x="166" y="132" width="138" height="60" fill="#0284c7" />
      <path d="M 176 146 Q 204 140 232 146 T 288 146" stroke="#bae6fd" strokeWidth="2.4" fill="none" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'station': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sidewalk & plaza foreground */}
      <rect x="0" y="148" width="304" height="44" fill="#cbd5e1" />
      <line x1="0" y1="148" x2="304" y2="148" stroke={INK} strokeWidth="2.2" />
      <GroundShadow cx={152} cy={152} rx={110} ry={7} />

      {/* Modern glass-and-steel transit station concourse building */}
      <rect x="38" y="54" width="228" height="94" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      {/* Cantilevered curved transit station roof */}
      <path d="M 24 58 Q 152 34 280 58 L 274 66 Q 152 44 30 66 Z" fill="#285bcc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Central station clock */}
      <AnalogClockDial cx={152} cy={46} r={18} hourAngle={-60} minuteAngle={60} rimColor="#1e2f47" />

      {/* Glass concourse facade & automatic sliding entrance doors */}
      <rect x="52" y="76" width="56" height="44" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <rect x="196" y="76" width="56" height="44" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <rect x="118" y="80" width="68" height="68" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="2.4" />
      <line x1="152" y1="80" x2="152" y2="148" stroke={INK} strokeWidth="2.2" />
      {/* Turnstile gates silhouette glimpsed inside */}
      <rect x="130" y="122" width="8" height="24" rx="2" fill="#475569" />
      <rect x="166" y="122" width="8" height="24" rx="2" fill="#475569" />
    </VocabSvgCanvas>
  ),

  'tail (airplane)': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SoftCloud cx={70} cy={44} s={0.95} />
      <SoftCloud cx={246} cy={146} s={1.1} />

      {/* Rear fuselage entering from left so the tail assembly is the unmistakable hero */}
      <path
        d="M 0 104 L 166 104 Q 212 104 238 94 Q 214 126 164 130 L 0 130 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <line x1="0" y1="118" x2="210" y2="114" stroke="#94a3b8" strokeWidth="2.4" />
      {[22, 46, 70, 94].map((wx) => (
        <rect key={wx} x={wx} y="109" width="7" height="8" rx="3.5" fill="#bae6fd" stroke={INK} strokeWidth="1.4" />
      ))}

      {/* Prominent Vertical Stabilizer (Tail Fin) + Rudder + Horizontal Stabilizer */}
      <path
        d="M 142 104 L 196 28 L 228 28 L 214 99 Z"
        fill="#ef4444"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Rudder hinge seam & stripe */}
      <line x1="214" y1="28" x2="202" y2="101" stroke={INK} strokeWidth="2" />
      <path d="M 164 74 L 219 60" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
      {/* Swept horizontal tailplane */}
      <path
        d="M 166 112 L 214 136 L 236 136 L 204 108 Z"
        fill="#f87171"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Focal dashed callout ring & arrow highlighting the tail */}
      <circle cx="198" cy="78" r="56" fill="none" stroke="#2563eb" strokeWidth="2.6" strokeDasharray="7 5" />
      <DirectionArrow x1={116} y1={52} x2={156} y2={62} color="#2563eb" width={3.6} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'taxi stand / taxi rank (UK)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <RoadStrip y={144} h={48} curb />
      {/* Painted yellow taxi-rank bay markings on asphalt */}
      <rect x="24" y="146" width="218" height="24" rx="2" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeDasharray="8 6" />

      {/* Curbside Taxi Stand sign post on right */}
      <line x1="264" y1="62" x2="264" y2="136" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <rect x="244" y="34" width="40" height="30" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      <TaxiCheckers x={248} y={54} cols={8} size={4} />
      {/* Tiny car silhouette on sign (no alphabetic words) */}
      <path d="M 252 49 L 256 42 L 272 42 L 276 49 Z" fill={INK} />

      {/* Neat queue of THREE yellow taxis lined up waiting in order */}
      {[26, 98, 170].map((tx, idx) => (
        <g key={tx}>
          <rect x={tx + 24} y="96" width="12" height="5" rx="2" fill="#fef08a" stroke={INK} strokeWidth="1.6" />
          <path
            d={`M ${tx} 122 L ${tx + 6} 110 L ${tx + 16} 108 L ${tx + 22} 101 L ${tx + 44} 101 L ${tx + 52} 110 L ${tx + 64} 114 L ${tx + 64} 130 L ${tx} 130 Z`}
            fill="#fbbf24"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d={`M ${tx + 18} 109 L ${tx + 24} 104 L ${tx + 42} 104 L ${tx + 48} 109 Z`} fill="#dbeafe" stroke={INK} strokeWidth="1.5" />
          <TaxiCheckers x={tx + 18} y={116} cols={6} size={4} />
          <AutoWheel cx={tx + 15} cy={130} r={8.5} />
          <AutoWheel cx={tx + 50} cy={130} r={8.5} />
          {idx === 2 && (
            <DirectionArrow x1={tx + 32} y1={74} x2={tx + 32} y2={90} color="#285bcc" width={3} className="vv-anim-bounce" />
          )}
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'train station': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Classic brick-and-arched-iron railway terminal with train arrived at track */}
      <RailTrack y={154} />
      {/* Grand gabled brick station facade + arched glass train shed */}
      <rect x="26" y="58" width="136" height="90" fill="#dc2626" stroke={INK} strokeWidth="2.5" />
      <polygon points="20,58 94,22 168,58" fill="#334155" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <AnalogClockDial cx={94} cy={46} r={14} hourAngle={-90} minuteAngle={0} />
      {/* Arched windows & doors on brick building */}
      {[46, 82, 118].map((ax) => (
        <path key={ax} d={`M ${ax} 118 L ${ax} 92 A 12 12 0 0 1 ${ax + 24} 92 L ${ax + 24} 118 Z`} fill="#fef3c7" stroke={INK} strokeWidth="2" />
      ))}
      {/* Glass & iron train-shed arch on right */}
      <path d="M 162 148 L 162 76 A 58 46 0 0 1 278 76 L 278 148 Z" fill="#dbeafe" stroke={INK} strokeWidth="2.6" />
      <path d="M 176 148 L 176 82 A 44 34 0 0 1 264 82 L 264 148" fill="none" stroke="#64748b" strokeWidth="2" />

      {/* Front of express passenger train stopped right at the train station bay */}
      <rect x="188" y="88" width="64" height="54" rx="10" fill="#2563eb" stroke={INK} strokeWidth="2.6" />
      <rect x="196" y="96" width="48" height="18" rx="4" fill="#e0f2fe" stroke={INK} strokeWidth="2" />
      <rect x="188" y="120" width="64" height="8" fill="#fbbf24" />
      <circle cx="200" cy="133" r="4.5" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      <circle cx="240" cy="133" r="4.5" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
      <rect x="16" y="144" width="160" height="8" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 6: People and travel essentials (9 terms)
     ======================================================================== */
  'commuters': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Morning station concourse floor & 8:00 rush-hour clock */}
      <rect x="0" y="150" width="304" height="42" fill="#dce6f2" />
      <line x1="0" y1="150" x2="304" y2="150" stroke={INK} strokeWidth="2.2" />
      <AnalogClockDial cx={48} cy={44} r={20} hourAngle={-120} minuteAngle={0} />

      {/* Metro train door waiting on far right */}
      <rect x="234" y="42" width="70" height="108" rx="6" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      <rect x="246" y="58" width="36" height="92" fill="#bae6fd" stroke={INK} strokeWidth="2" />
      <line x1="264" y1="58" x2="264" y2="150" stroke={INK} strokeWidth="2" />

      {/* Three daily commuters walking briskly with briefcases & shoulder bags */}
      {[
        { x: 92, shirt: '#2563eb', bag: '#85532c' },
        { x: 146, shirt: '#0d9488', bag: '#1e293b' },
        { x: 198, shirt: '#7c3aed', bag: '#b45309' },
      ].map((c, idx) => (
        <g key={idx}>
          <GroundShadow cx={c.x} cy={154} rx={16} ry={4} />
          {/* Striding legs */}
          <line x1={c.x - 3} y1="118" x2={c.x - 12} y2="148" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
          <line x1={c.x + 3} y1="118" x2={c.x + 13} y2="148" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
          {/* Torso */}
          <rect x={c.x - 10} y="86" width="20" height="34" rx="8" fill={c.shirt} stroke={INK} strokeWidth="2.2" />
          {/* Head */}
          <circle cx={c.x + 2} cy="72" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
          <path d={`M ${c.x - 8} 70 A 10.5 10.5 0 0 1 ${c.x + 12} 69 Z`} fill={INK} />
          {/* Arm & briefcase */}
          <line x1={c.x + 2} y1="94" x2={c.x + 8} y2="114" stroke={c.shirt} strokeWidth="5" strokeLinecap="round" />
          <rect x={c.x + 1} y="114" width="18" height="13" rx="2.5" fill={c.bag} stroke={INK} strokeWidth="1.9" />
          <path d={`M ${c.x + 6} 114 L ${c.x + 6} 111 L ${c.x + 14} 111 L ${c.x + 14} 114`} fill="none" stroke={INK} strokeWidth="1.6" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'fare': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={116} cy={170} rx={58} ry={7} />
      {/* Transit farebox / contactless reader stand on left */}
      <rect x="66" y="34" width="96" height="132" rx="14" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      {/* Price display screen showing numeric $2.50 */}
      <rect x="80" y="48" width="68" height="28" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
      <text x="114" y="67" textAnchor="middle" fill="#6ee7b7" fontSize="15" fontWeight="800">$2.50</text>

      {/* Contactless tap target with pulsing payment wave */}
      <circle cx="114" cy="116" r="26" fill="#38bdf8" opacity="0.3" className="vv-box vv-anim-pulse-ring" />
      <circle cx="114" cy="116" r="22" fill="#2563eb" stroke="#93c5fd" strokeWidth="2.2" />
      {[10, 15, 20].map(( arcR ) => (
        <path
          key={arcR}
          d={`M ${108 + arcR * 0.4} ${116 - arcR * 0.5} A ${arcR} ${arcR} 0 0 1 ${108 + arcR * 0.4} ${116 + arcR * 0.5}`}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}

      {/* Transit card + golden coins paying the fare on right */}
      <g transform="rotate(-14 206 94)" className="vv-box vv-anim-float">
        <rect x="164" y="72" width="84" height="52" rx="8" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
        <rect x="174" y="84" width="14" height="11" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.5" />
        <rect x="164" y="104" width="84" height="10" fill="#1d4ed8" />
      </g>
      {/* Stack of gold coins */}
      {[
        [204, 148],
        [238, 138],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="17" fill="#fbbf24" stroke={INK} strokeWidth="2.3" />
          <circle cx={cx} cy={cy} r="12" fill="none" stroke="#d97706" strokeWidth="1.6" />
          <text x={cx} y={cy + 5} textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800">$</text>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'luggage': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={166} rx={104} ry={8} />
      {/* Tall cobalt rolling hardshell suitcase */}
      <line x1="94" y1="28" x2="94" y2="54" stroke="#475569" strokeWidth="3.5" />
      <line x1="116" y1="28" x2="116" y2="54" stroke="#475569" strokeWidth="3.5" />
      <rect x="88" y="24" width="34" height="7" rx="3.5" fill={INK} />
      <rect x="68" y="52" width="74" height="102" rx="12" fill="#2563eb" stroke={INK} strokeWidth="2.6" />
      {[84, 105, 126].map((gx) => (
        <line key={gx} x1={gx} y1="62" x2={gx} y2="144" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
      ))}
      {/* Travel sticker & spinner wheels */}
      <rect x="80" y="74" width="22" height="14" rx="3" transform="rotate(-12 91 81)" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
      <circle cx="80" cy="160" r="5.5" fill={INK} />
      <circle cx="130" cy="160" r="5.5" fill={INK} />

      {/* Leather travel trunk / briefcase in middle-right */}
      <path d="M 178 96 L 178 88 Q 178 83 184 83 L 204 83 Q 210 83 210 88 L 210 96" fill="none" stroke={INK} strokeWidth="3" />
      <rect x="148" y="96" width="92" height="64" rx="10" fill="#b47b4c" stroke={INK} strokeWidth="2.6" />
      <rect x="164" y="96" width="10" height="64" fill="#fde68a" stroke={INK} strokeWidth="1.8" />
      <rect x="214" y="96" width="10" height="64" fill="#fde68a" stroke={INK} strokeWidth="1.8" />
      {/* Hanging red luggage tag */}
      <line x1="210" y1="92" x2="224" y2="104" stroke={INK} strokeWidth="1.8" />
      <rect x="218" y="102" width="14" height="20" rx="3" transform="rotate(18 225 112)" fill="#ef4444" stroke={INK} strokeWidth="1.8" />

      {/* Small coral carry-on duffel perched on top */}
      <path d="M 162 96 Q 162 66 194 66 Q 226 66 226 96 Z" fill="#ef4444" stroke={INK} strokeWidth="2.4" />
      <path d="M 180 68 Q 194 52 208 68" fill="none" stroke={INK} strokeWidth="2.6" />
    </VocabSvgCanvas>
  ),

  'passengers': () => (
    <VocabSvgCanvas bg="#e2ecf9">
      {/* Cabin interior cutaway with overhead luggage rack & 3 seated passengers */}
      <rect x="18" y="20" width="268" height="152" rx="18" fill="#f8fafc" stroke={INK} strokeWidth="2.6" />
      {/* Overhead rack */}
      <line x1="30" y1="42" x2="274" y2="42" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
      <rect x="70" y="27" width="44" height="13" rx="4" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
      <rect x="184" y="27" width="48" height="13" rx="4" fill="#0d9488" stroke={INK} strokeWidth="1.8" />

      {/* Three panoramic vehicle cabin windows + seated passengers */}
      {[50, 128, 206].map((wx, idx) => {
        const shirts = ['#ef4444', '#2563eb', '#16a34a']
        return (
          <g key={wx}>
            {/* Rounded cabin window with sky & clouds */}
            <rect x={wx} y="54" width="48" height="58" rx="10" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
            <SoftCloud cx={wx + 24} cy={74} s={0.55} />
            {/* Cushioned high-back passenger seat */}
            <path
              d={`M ${wx - 6} 88 L ${wx + 6} 88 L ${wx + 12} 144 L ${wx + 44} 144 L ${wx + 44} 156 L ${wx - 2} 156 Z`}
              fill="#334155"
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Seated passenger */}
            <circle cx={wx + 22} cy="92" r="11" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
            <path d={`M ${wx + 11} 90 A 11 11 0 0 1 ${wx + 33} 90 Z`} fill={INK} />
            <path
              d={`M ${wx + 12} 106 Q ${wx + 24} 104 ${wx + 32} 112 L ${wx + 36} 140 L ${wx + 12} 140 Z`}
              fill={shirts[idx]}
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  'pedestrians': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Sidewalk + asphalt street + bold white zebra crosswalk stripes */}
      <rect x="0" y="96" width="304" height="96" fill="#334155" />
      <rect x="0" y="84" width="304" height="12" fill="#dce6f2" stroke={INK} strokeWidth="2" />
      {[106, 124, 142, 160, 178].map((zy) => (
        <polygon
          key={zy}
          points={`94,${zy} 206,${zy} 214,${zy + 10} 86,${zy + 10}`}
          fill="#f8fafc"
        />
      ))}

      {/* Glowing green walk-signal post */}
      <line x1="48" y1="36" x2="48" y2="92" stroke={INK} strokeWidth="3.5" />
      <rect x="34" y="20" width="28" height="32" rx="6" fill="#0f172a" stroke={INK} strokeWidth="2.2" />
      <circle cx="48" cy="36" r="9" fill="#22c55e" />

      {/* Three pedestrians striding across the zebra crosswalk */}
      {[
        { x: 118, y: 112, shirt: '#ef4444' },
        { x: 154, y: 126, shirt: '#2563eb' },
        { x: 188, y: 108, shirt: '#f59e0b' },
      ].map((p, idx) => (
        <g key={idx}>
          <GroundShadow cx={p.x} cy={p.y + 34} rx={14} ry={4} opacity={0.22} />
          <line x1={p.x - 2} y1={p.y + 8} x2={p.x - 11} y2={p.y + 32} stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <line x1={p.x + 3} y1={p.y + 8} x2={p.x + 12} y2={p.y + 32} stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <rect x={p.x - 9} y={p.y - 18} width="18" height="28" rx="7" fill={p.shirt} stroke={INK} strokeWidth="2.1" />
          <circle cx={p.x + 1} cy={p.y - 30} r="9.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.1" />
          <path d={`M ${p.x - 8} ${p.y - 31} A 9.5 9.5 0 0 1 ${p.x + 10} ${p.y - 31} Z`} fill={INK} />
        </g>
      ))}

      {/* Waiting car stopped respectfully behind stop line on right */}
      <line x1="232" y1="100" x2="232" y2="188" stroke="#fbbf24" strokeWidth="3.5" />
      <path d="M 244 138 L 258 118 L 304 118 L 304 156 L 244 156 Z" fill="#94a3b8" stroke={INK} strokeWidth="2.3" />
      <AutoWheel cx={266} cy={156} r={11} />
    </VocabSvgCanvas>
  ),

  'schedule': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={104} ry={7} />
      {/* Departure timetable board */}
      <rect x="36" y="20" width="232" height="146" rx="14" fill="#0f172a" stroke={INK} strokeWidth="2.6" />
      <rect x="36" y="20" width="232" height="30" rx="14" fill="#285bcc" />
      <rect x="36" y="36" width="232" height="14" fill="#285bcc" />
      {/* Mini clock + train icon in header */}
      <circle cx="62" cy="35" r="8" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <polyline points="62,30 62,35 66,35" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="84" y1="35" x2="180" y2="35" stroke="#bfdbfe" strokeWidth="4" strokeLinecap="round" />

      {/* Four timetable rows with numeric departure times & track numbers */}
      {[
        ['08:15', '#22c55e', '1'],
        ['09:00', '#38bdf8', '2'],
        ['09:45', '#fbbf24', '3'],
        ['10:30', '#a78bfa', '4'],
      ].map(([time, color, plat], idx) => {
        const y = 60 + idx * 24
        return (
          <g key={time}>
            <rect x="48" y={y} width="208" height="18" rx="4" fill="#1e293b" />
            <circle cx="60" cy={y + 9} r="4.5" fill={color} />
            <text x="98" y={y + 13} textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="800">{time}</text>
            <line x1="132" y1={y + 9} x2="212" y2={y + 9} stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
            <rect x="228" y={y + 2} width="20" height="14" rx="3" fill={color} />
            <text x="238" y={y + 13} textAnchor="middle" fill={INK} fontSize="10" fontWeight="800">{plat}</text>
          </g>
        )
      })}

      {/* Animated scanning indicator line */}
      <g className="vv-anim-scan">
        <rect x="44" y="92" width="216" height="22" rx="5" fill="none" stroke="#fbbf24" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'ticket': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={102} ry={9} />
      <g transform="rotate(-6 152 96)">
        {/* Notched perforated boarding ticket */}
        <path
          d="M 38 52 L 204 52 A 9 9 0 0 0 222 52 L 266 52 Q 274 52 274 60 L 274 132 Q 274 140 266 140 L 222 140 A 9 9 0 0 0 204 140 L 38 140 Q 30 140 30 132 L 30 60 Q 30 52 38 52 Z"
          fill="#fef3c7"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Left accent header band */}
        <path d="M 30 60 Q 30 52 38 52 L 66 52 L 66 140 L 38 140 Q 30 140 30 132 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
        <StarFourPoint cx={48} cy={96} r={10} fill="#fbbf24" />

        {/* Dashed tear-off perforation */}
        <line x1="213" y1="62" x2="213" y2="130" stroke={INK} strokeWidth="2" strokeDasharray="5 5" />

        {/* Mini airplane/route emblem in center (no alphabetic words) */}
        <circle cx="94" cy="84" r="5" fill="#285bcc" />
        <path d="M 102 84 Q 138 68 174 84" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeDasharray="4 4" />
        <circle cx="182" cy="84" r="5" fill="#ef4444" />
        <path d="M 132 76 L 146 76 L 140 68 Z" fill="#285bcc" />

        <line x1="86" y1="108" x2="154" y2="108" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        <text x="182" y="114" textAnchor="middle" fill={INK} fontSize="14" fontWeight="800">12</text>

        {/* Barcode stripes on stub */}
        {[228, 234, 238, 244, 249, 255, 260].map((bx, i) => (
          <line key={bx} x1={bx} y1="68" x2={bx} y2="124" stroke={INK} strokeWidth={i % 2 === 0 ? 3 : 1.6} />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'transportation': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* 4-quadrant multi-modal emblem: Air, Rail, Road, Sea united by central hub */}
      <rect x="24" y="20" width="122" height="72" rx="12" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      <rect x="158" y="20" width="122" height="72" rx="12" fill="#dcfce7" stroke={INK} strokeWidth="2.2" />
      <rect x="24" y="100" width="122" height="72" rx="12" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      <rect x="158" y="100" width="122" height="72" rx="12" fill="#e0f2fe" stroke={INK} strokeWidth="2.2" />

      {/* Top-Left: Airplane */}
      <g transform="translate(84 56) rotate(-14)">
        <path d="M -30 -4 L 24 -4 Q 34 -4 36 2 Q 32 8 22 8 L -28 8 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <path d="M -26 -4 L -34 -16 L -22 -16 L -14 -4 Z" fill="#2563eb" stroke={INK} strokeWidth="1.8" />
        <path d="M -6 4 L -16 20 L -4 20 L 8 4 Z" fill="#93c5fd" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Top-Right: Express Train */}
      <line x1="170" y1="74" x2="268" y2="74" stroke="#15803d" strokeWidth="3" />
      <path d="M 176 46 L 244 46 Q 260 46 266 68 L 176 68 Z" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="176" y="58" width="86" height="5" fill="#16a34a" />
      <rect x="186" y="50" width="18" height="7" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.4" />
      <rect x="212" y="50" width="18" height="7" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.4" />

      {/* Bottom-Left: Car */}
      <line x1="36" y1="154" x2="134" y2="154" stroke="#92400e" strokeWidth="3" />
      <path d="M 48 144 L 58 130 L 72 118 L 100 118 L 114 132 L 124 136 L 124 148 L 48 148 Z" fill="#ef4444" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="66" cy="148" r="7" fill={INK} />
      <circle cx="108" cy="148" r="7" fill={INK} />

      {/* Bottom-Right: Ship */}
      <path d="M 172 154 Q 196 148 220 154 T 268 154" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
      <rect x="198" y="116" width="38" height="14" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <rect x="210" y="108" width="10" height="8" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
      <path d="M 182 130 L 258 130 L 246 148 L 192 148 Z" fill="#1e293b" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Central connecting transit hub badge */}
      <circle cx="152" cy="96" r="16" fill="#285bcc" stroke="#ffffff" strokeWidth="3" />
      <circle cx="152" cy="96" r="5" fill="#fbbf24" />
    </VocabSvgCanvas>
  ),

  'travel': (uid) => (
    <VocabSvgCanvas bg="#eef5fc">
      <defs>
        <clipPath id={`${uid}-world`}>
          <circle cx="118" cy="100" r="52" />
        </clipPath>
      </defs>
      <GroundShadow cx={154} cy={166} rx={98} ry={8} />

      {/* Terrestrial globe with continents & latitude lines */}
      <g clipPath={`url(#${uid}-world)`}>
        <circle cx="118" cy="100" r="52" fill="#38bdf8" />
        <path d="M 74 62 Q 98 66 96 92 Q 86 112 100 138 L 66 136 Z" fill="#22c55e" />
        <path d="M 124 56 Q 156 64 154 96 Q 146 124 128 132 Q 118 106 124 56 Z" fill="#16a34a" />
        <ellipse cx="118" cy="100" rx="26" ry="52" fill="none" stroke="#e0f2fe" strokeWidth="1.4" opacity="0.65" />
        <line x1="66" y1="100" x2="170" y2="100" stroke="#e0f2fe" strokeWidth="1.4" opacity="0.65" />
      </g>
      <circle cx="118" cy="100" r="52" fill="none" stroke={INK} strokeWidth="2.6" />

      {/* Curved dashed global flight route & floating jet */}
      <path d="M 54 114 C 52 44 166 20 202 72" fill="none" stroke="#ef4444" strokeWidth="2.8" strokeDasharray="6 5" strokeLinecap="round" />
      <circle cx="54" cy="114" r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.8" />
      <g className="vv-box vv-anim-float">
        <g transform="translate(154 38) rotate(22)">
          <path d="M -14 -3 L 14 -3 L 18 0 L 14 3 L -14 3 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
          <path d="M -2 -3 L -8 -13 L 0 -13 L 6 -3 Z" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
          <path d="M -2 3 L -8 13 L 0 13 L 6 3 Z" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
        </g>
      </g>

      {/* Rolling travel suitcase + compass/passport card on right */}
      <line x1="222" y1="54" x2="222" y2="78" stroke="#475569" strokeWidth="3" />
      <line x1="240" y1="54" x2="240" y2="78" stroke="#475569" strokeWidth="3" />
      <rect x="218" y="50" width="26" height="6" rx="3" fill={INK} />
      <rect x="202" y="76" width="58" height="80" rx="10" fill="#f59e0b" stroke={INK} strokeWidth="2.5" />
      <line x1="218" y1="86" x2="218" y2="146" stroke="#b45309" strokeWidth="2.2" />
      <line x1="244" y1="86" x2="244" y2="146" stroke="#b45309" strokeWidth="2.2" />
      <circle cx="212" cy="160" r="4.5" fill={INK} />
      <circle cx="250" cy="160" r="4.5" fill={INK} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 7: Travel actions (18 terms)
     ======================================================================== */
  'catch a train': () => (
    <VocabSvgCanvas bg="#eef5fc">
      {/* Platform floor */}
      <rect x="0" y="146" width="304" height="46" fill="#cbd5e1" />
      <rect x="0" y="146" width="304" height="6" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />

      {/* Stationary train on right with WIDE OPEN welcoming doors */}
      <rect x="148" y="38" width="156" height="108" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <rect x="148" y="116" width="156" height="12" fill="#2563eb" />
      <rect x="160" y="56" width="28" height="36" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      {/* Open doorway glowing warm green/gold */}
      <rect x="202" y="52" width="54" height="94" rx="3" fill="#dcfce7" stroke={INK} strokeWidth="2.4" />
      <rect x="194" y="52" width="10" height="94" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />
      <rect x="254" y="52" width="10" height="94" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />
      {/* Green success badge above open door */}
      <circle cx="229" cy="26" r="12" fill="#16a34a" stroke="#ffffff" strokeWidth="2.2" />
      <polyline points="223,26 227,30 235,21" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Eager runner making it right into the open train door */}
      <DirectionArrow x1={122} y1={98} x2={212} y2={98} color="#16a34a" width={3.8} className="vv-anim-slide-right" />
      <g className="vv-box vv-anim-wave">
        <circle cx="96" cy="68" r="11" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 85 66 A 11 11 0 0 1 107 66 Z" fill={INK} />
        <path d="M 84 82 L 106 82 L 100 114 L 82 114 Z" fill="#2563eb" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <polyline points="86,114 70,132 58,124" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="98,114 116,128 120,144" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="98,88 116,94 124,84" fill="none" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'commute': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: Cozy Home */}
      <rect x="24" y="84" width="54" height="46" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="2.4" />
      <polygon points="18,84 51,54 84,84" fill="#ef4444" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="44" y="104" width="14" height="26" rx="2" fill="#b47b4c" stroke={INK} strokeWidth="1.8" />

      {/* Right: Downtown Office Tower */}
      <rect x="224" y="42" width="56" height="88" rx="5" fill="#dbeafe" stroke={INK} strokeWidth="2.4" />
      <rect x="224" y="42" width="56" height="12" rx="4" fill="#285bcc" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect
          key={i}
          x={233 + (i % 3) * 14}
          y={62 + Math.floor(i / 3) * 18}
          width="9"
          height="11"
          rx="1.5"
          fill="#60a5fa"
          stroke={INK}
          strokeWidth="1.3"
        />
      ))}

      {/* Bidirectional daily commuting loop: morning Home -> Office, evening Office -> Home */}
      <path d="M 90 66 Q 152 30 214 66" fill="none" stroke="#285bcc" strokeWidth="2.8" strokeDasharray="6 5" strokeLinecap="round" />
      <DirectionArrow x1={134} y1={46} x2={172} y2={46} color="#285bcc" width={3.6} className="vv-anim-slide-right" />

      <path d="M 214 134 Q 152 168 90 134" fill="none" stroke="#0d9488" strokeWidth="2.8" strokeDasharray="6 5" strokeLinecap="round" />
      <DirectionArrow x1={172} y1={154} x2={134} y2={154} color="#0d9488" width={3.6} className="vv-anim-slide-left" />

      {/* Gliding commuter train in the center of the loop */}
      <g className="vv-box vv-anim-wave">
        <rect x="114" y="84" width="76" height="32" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <rect x="114" y="102" width="76" height="6" fill="#285bcc" />
        <rect x="124" y="90" width="16" height="9" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.4" />
        <rect x="144" y="90" width="16" height="9" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.4" />
        <rect x="164" y="90" width="16" height="9" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'drive a car': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Open highway vanishing to horizon seen through car windshield */}
      <path d="M 0 92 Q 86 72 152 84 T 304 78 L 304 114 L 0 114 Z" fill="#86efac" />
      <polygon points="134,84 170,84 264,126 40,126" fill="#475569" stroke={INK} strokeWidth="2" />
      <line x1="152" y1="86" x2="152" y2="122" stroke="#fbbf24" strokeWidth="3" strokeDasharray="8 6" className="vv-anim-slide-down" />

      {/* Rearview mirror at top */}
      <line x1="152" y1="0" x2="152" y2="18" stroke={INK} strokeWidth="4" />
      <rect x="116" y="16" width="72" height="18" rx="7" fill="#bae6fd" stroke={INK} strokeWidth="2.4" />

      {/* Car dashboard */}
      <path d="M 0 116 Q 152 102 304 116 L 304 192 L 0 192 Z" fill="#1e293b" stroke={INK} strokeWidth="2.8" />
      {/* Speedometer & gauges */}
      <circle cx="108" cy="144" r="18" fill="#0f172a" stroke="#60a5fa" strokeWidth="2.2" />
      <line x1="108" y1="144" x2="118" y2="134" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />

      {/* Steering wheel + both hands gripping the wheel with gentle steering motion */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '108px 154px' }}>
        <circle cx="108" cy="154" r="40" fill="none" stroke="#334155" strokeWidth="9" />
        <circle cx="108" cy="154" r="40" fill="none" stroke={INK} strokeWidth="2.5" />
        <line x1="68" y1="154" x2="148" y2="154" stroke="#334155" strokeWidth="7" />
        <line x1="108" y1="154" x2="108" y2="192" stroke="#334155" strokeWidth="8" />
        <circle cx="108" cy="154" r="11" fill="#475569" stroke={INK} strokeWidth="2.2" />
        {/* Driver's hands at 10 & 2 o'clock */}
        <circle cx="72" cy="138" r="8.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <circle cx="144" cy="138" r="8.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      </g>
      {/* Arms extending from bottom */}
      <line x1="48" y1="192" x2="72" y2="144" stroke="#2563eb" strokeWidth="11" strokeLinecap="round" />
      <line x1="168" y1="192" x2="144" y2="144" stroke="#2563eb" strokeWidth="11" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'get in a taxi': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <RoadStrip y={150} h={42} curb />
      <GroundShadow cx={196} cy={154} rx={82} ry={7} />

      {/* Yellow taxicab parked on right with open passenger doorway */}
      <path d="M 184 56 L 188 46 L 208 46 L 212 56 Z" fill="#fef08a" stroke={INK} strokeWidth="2.2" />
      <path
        d="M 110 116 L 118 96 L 144 92 L 166 56 L 236 56 L 258 92 L 284 98 L 286 136 L 110 136 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 210 64 L 232 64 L 250 92 L 210 92 Z" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      {/* Dark interior backseat cavity where door is swung open */}
      <rect x="158" y="66" width="46" height="64" rx="4" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <TaxiCheckers x={212} y={104} cols={8} size={5} />
      <AutoWheel cx={142} cy={136} r={16} />
      <AutoWheel cx={254} cy={136} r={16} />

      {/* Person ducking forward from sidewalk INTO the open taxi */}
      <circle cx="122" cy="80" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 112 78 A 10.5 10.5 0 0 1 132 78 Z" fill={INK} />
      <path d="M 98 92 Q 116 88 128 102 L 118 122 L 96 116 Z" fill="#2563eb" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="102" y1="118" x2="92" y2="142" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <line x1="116" y1="118" x2="146" y2="122" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />

      {/* Bold arrow arching INTO the open taxi cabin */}
      <DirectionArrow x1={54} y1={94} x2={176} y2={94} color="#16a34a" width={4} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'get off a bus': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <RoadStrip y={152} h={40} curb />
      {/* Stopped city bus on left with open front doors & steps */}
      <rect x="14" y="42" width="164" height="98" rx="12" fill="#2563eb" stroke={INK} strokeWidth="2.6" />
      <rect x="14" y="64" width="112" height="44" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect x="26" y="70" width="38" height="28" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      <rect x="74" y="70" width="38" height="28" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      {/* Open doorway & steps */}
      <rect x="132" y="62" width="38" height="76" rx="3" fill="#0f172a" stroke={INK} strokeWidth="2.2" />
      <rect x="136" y="128" width="32" height="8" fill="#cbd5e1" />
      <AutoWheel cx={66} cy={140} r={16} />

      {/* Person stepping DOWN and OUT onto the sidewalk on right */}
      <circle cx="196" cy="74" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 186 72 A 10.5 10.5 0 0 1 206 72 Z" fill={INK} />
      <rect x="184" y="88" width="20" height="32" rx="7" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <line x1="188" y1="118" x2="164" y2="130" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <line x1="198" y1="118" x2="210" y2="142" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />

      {/* Bold arrow pointing OUT of the bus onto the curb */}
      <DirectionArrow x1={146} y1={100} x2={256} y2={100} color="#ef4444" width={4} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'get on a bus': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <RoadStrip y={152} h={40} curb />
      {/* Stopped city bus on right with open front doors & steps */}
      <rect x="128" y="42" width="162" height="98" rx="12" fill="#2563eb" stroke={INK} strokeWidth="2.6" />
      <rect x="180" y="64" width="110" height="44" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect x="192" y="70" width="38" height="28" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      <rect x="240" y="70" width="38" height="28" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      {/* Open doorway & steps on left side of bus */}
      <rect x="136" y="62" width="38" height="76" rx="3" fill="#0f172a" stroke={INK} strokeWidth="2.2" />
      <rect x="138" y="128" width="32" height="8" fill="#cbd5e1" />
      <AutoWheel cx={236} cy={140} r={16} />

      {/* Person stepping UP from sidewalk INTO the open bus door */}
      <circle cx="110" cy="72" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 100 70 A 10.5 10.5 0 0 1 120 70 Z" fill={INK} />
      <rect x="98" y="86" width="20" height="32" rx="7" fill="#16a34a" stroke={INK} strokeWidth="2.2" />
      <line x1="102" y1="116" x2="92" y2="142" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <line x1="114" y1="116" x2="142" y2="128" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />

      {/* Bold arrow pointing FROM sidewalk INTO the open bus door */}
      <DirectionArrow x1={42} y1={100} x2={156} y2={100} color="#16a34a" width={4} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'get out of a taxi': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <RoadStrip y={150} h={42} curb />
      <GroundShadow cx={108} cy={154} rx={82} ry={7} />

      {/* Yellow taxicab parked on left with open passenger doorway */}
      <path d="M 88 56 L 92 46 L 112 46 L 116 56 Z" fill="#fef08a" stroke={INK} strokeWidth="2.2" />
      <path
        d="M 18 116 L 24 96 L 46 92 L 68 56 L 138 56 L 162 92 L 190 98 L 192 136 L 18 136 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 52 92 L 72 64 L 94 64 L 94 92 Z" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      {/* Open interior cavity */}
      <rect x="100" y="66" width="46" height="64" rx="4" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <TaxiCheckers x={46} y={104} cols={8} size={5} />
      <AutoWheel cx={52} cy={136} r={16} />
      <AutoWheel cx={160} cy={136} r={16} />

      {/* Person emerging OUTWARD from open taxi onto sidewalk curb on right */}
      <circle cx="204" cy="74" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 194 72 A 10.5 10.5 0 0 1 214 72 Z" fill={INK} />
      <rect x="192" y="88" width="20" height="32" rx="7" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <line x1="196" y1="118" x2="176" y2="132" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <line x1="206" y1="118" x2="218" y2="142" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />

      {/* Bold arrow pointing OUT of the taxi onto the sidewalk */}
      <DirectionArrow x1={126} y1={94} x2={258} y2={94} color="#ef4444" width={4} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'give someone a ride': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <RoadStrip y={150} h={42} curb />
      <GroundShadow cx={124} cy={154} rx={84} ry={7} />

      {/* Friendly convertible/open-window car pulled up to curb */}
      <path
        d="M 28 112 L 38 96 L 74 92 L 98 66 L 166 66 L 188 92 L 216 98 L 218 136 L 28 136 Z"
        fill="#3b82f6"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <rect x="86" y="72" width="84" height="24" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      {/* Smiling driver at wheel gesturing toward empty passenger seat */}
      <circle cx="152" cy="82" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <path d="M 143 80 A 9 9 0 0 1 161 80 Z" fill={INK} />
      <line x1="162" y1="88" x2="174" y2="80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <AutoWheel cx={66} cy={136} r={15} />
      <AutoWheel cx={182} cy={136} r={15} />

      {/* Welcoming speech bubble with heart + invitation arrow to seat */}
      <rect x="134" y="28" width="44" height="28" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <path d="M 156 47 C 148 41 149 34 153 34 C 155 34 156 36 156 37 C 156 36 157 34 159 34 C 163 34 164 41 156 47 Z" fill="#ef4444" />

      {/* Grateful friend on sidewalk waving & walking toward the passenger door */}
      <circle cx="256" cy="74" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 246 72 A 10.5 10.5 0 0 1 266 72 Z" fill="#85532c" />
      <rect x="246" y="88" width="20" height="32" rx="7" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '248px 92px' }}>
        <line x1="248" y1="92" x2="234" y2="76" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      </g>
      <line x1="252" y1="120" x2="246" y2="142" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <line x1="260" y1="120" x2="266" y2="142" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <DirectionArrow x1={236} y1={108} x2={122} y2={88} color="#16a34a" width={3.4} className="vv-anim-slide-left" />
    </VocabSvgCanvas>
  ),

  'hitchhike': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Open country highway receding to mountains */}
      <path d="M 0 108 L 70 72 L 136 102 L 214 66 L 304 104 L 304 114 L 0 114 Z" fill="#bfdbfe" />
      <rect x="0" y="112" width="304" height="80" fill="#fde68a" />
      <polygon points="154,112 184,112 304,192 84,192" fill="#475569" stroke={INK} strokeWidth="2.2" />
      <line x1="169" y1="114" x2="206" y2="190" stroke="#f8fafc" strokeWidth="2.6" strokeDasharray="10 8" />

      {/* Distant car approaching down the highway */}
      <rect x="160" y="118" width="26" height="14" rx="4" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <rect x="164" y="113" width="18" height="7" rx="2" fill="#dbeafe" stroke={INK} strokeWidth="1.5" />

      {/* Backpacker by the roadside extending arm with prominent THUMBS-UP */}
      <GroundShadow cx={74} cy={174} rx={26} ry={5} />
      {/* Hiking backpack */}
      <rect x="44" y="88" width="20" height="36" rx="6" fill="#16a34a" stroke={INK} strokeWidth="2.2" />
      {/* Legs & torso */}
      <line x1="68" y1="130" x2="64" y2="170" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      <line x1="78" y1="130" x2="84" y2="170" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      <rect x="60" y="88" width="24" height="44" rx="9" fill="#2563eb" stroke={INK} strokeWidth="2.3" />
      <circle cx="72" cy="70" r="12" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <path d="M 60 68 A 12 12 0 0 1 84 68 Z" fill="#85532c" />

      {/* Outstretched arm + enlarged clear thumbs-up hand */}
      <line x1="82" y1="96" x2="118" y2="92" stroke="#2563eb" strokeWidth="6.5" strokeLinecap="round" />
      <g className="vv-box vv-anim-bounce">
        <circle cx="128" cy="91" r="16" fill="#fbbf24" opacity="0.28" />
        <rect x="120" y="85" width="14" height="13" rx="4" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 124 85 L 124 72 Q 124 68 129 68 Q 132 68 132 74 L 131 85" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'miss a train': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Platform floor & late clock */}
      <rect x="0" y="148" width="304" height="44" fill="#cbd5e1" />
      <rect x="0" y="148" width="304" height="6" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
      <AnalogClockDial cx={50} cy={42} r={19} hourAngle={-60} minuteAngle={30} rimColor="#ef4444" />

      {/* Train on right ALREADY SPEEDING AWAY with closed doors & glowing red tail lights */}
      <line x1="146" y1="78" x2="180" y2="78" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-slide-right" />
      <line x1="154" y1="102" x2="184" y2="102" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-slide-right" />
      <rect x="192" y="54" width="112" height="86" rx="10" fill="#e2e8f0" stroke={INK} strokeWidth="2.6" />
      <rect x="192" y="114" width="112" height="10" fill="#2563eb" />
      {/* Closed doors & glowing red departure tail-lights on rear end */}
      <rect x="234" y="68" width="32" height="72" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <line x1="250" y1="68" x2="250" y2="140" stroke={INK} strokeWidth="2" />
      <circle cx="202" cy="128" r="5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <DirectionArrow x1={204} y1={38} x2={278} y2={38} color="#ef4444" width={3.6} className="vv-anim-slide-right" />

      {/* Dismayed traveler left behind on platform + falling sweat drop */}
      <path d="M 116 64 C 119 69 119 74 116 74 C 113 74 113 69 116 64 Z" fill="#38bdf8" className="vv-anim-drip" />
      <circle cx="96" cy="76" r="11" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 85 74 A 11 11 0 0 1 107 74 Z" fill={INK} />
      <rect x="86" y="90" width="20" height="32" rx="7" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <line x1="88" y1="96" x2="72" y2="76" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
      <line x1="104" y1="96" x2="122" y2="78" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
      <line x1="91" y1="122" x2="84" y2="146" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <line x1="101" y1="122" x2="108" y2="146" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'ride': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SoftCloud cx={72} cy={38} s={0.95} />
      <RoadStrip y={148} h={44} />
      {/* Passing breeze streaks */}
      <line x1="26" y1="80" x2="62" y2="80" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="18" y1="98" x2="48" y2="98" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-slide-left" />

      <GroundShadow cx={162} cy={152} rx={88} ry={8} />
      {/* Open-top turquoise cruiser with driver in front & highlighted happy rider enjoying the ride */}
      <g className="vv-box vv-anim-float">
        {/* Highlighted passenger relaxing hands-free in rear/passenger seat */}
        <circle cx="128" cy="74" r="18" fill="#fbbf24" opacity="0.28" />
        <circle cx="128" cy="76" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 118 74 A 10.5 10.5 0 0 1 138 74 Z" fill="#ef4444" />
        <rect x="118" y="88" width="20" height="20" rx="6" fill="#f59e0b" stroke={INK} strokeWidth="2" />

        {/* Driver silhouette at front wheel */}
        <circle cx="182" cy="78" r="9.5" fill="#dfa378" stroke={INK} strokeWidth="2" />
        <rect x="173" y="89" width="18" height="18" rx="5" fill="#475569" stroke={INK} strokeWidth="1.8" />
        <line x1="196" y1="96" x2="204" y2="84" stroke={INK} strokeWidth="3" strokeLinecap="round" />

        {/* Sloped windshield & convertible body */}
        <line x1="208" y1="98" x2="196" y2="70" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
        <path
          d="M 62 104 L 214 98 L 254 104 Q 262 106 262 116 L 262 136 L 62 136 Z"
          fill="#0d9488"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <line x1="68" y1="118" x2="254" y2="118" stroke="#ccfbf1" strokeWidth="3" strokeLinecap="round" />
      </g>
      <AutoWheel cx={104} cy={136} r={17} spin />
      <AutoWheel cx={220} cy={136} r={17} spin />
    </VocabSvgCanvas>
  ),

  'ride a bike': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      {/* Park cycle path & trees */}
      <rect x="0" y="148" width="304" height="44" fill="#94a3b8" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#15803d" strokeWidth="3" />
      <line x1="22" y1="86" x2="56" y2="86" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-slide-left" />
      <line x1="14" y1="106" x2="44" y2="106" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-slide-left" />

      <GroundShadow cx={158} cy={156} rx={76} ry={6} />
      {/* Spinning bike wheels */}
      <BikeWheel cx={108} cy={128} r={25} spin />
      <BikeWheel cx={208} cy={128} r={25} spin />
      {/* Frame */}
      <path d="M 108 128 L 138 90 L 190 90 L 154 128 Z" fill="none" stroke="#ef4444" strokeWidth="4.2" strokeLinejoin="round" />
      <line x1="208" y1="128" x2="188" y2="76" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
      <line x1="188" y1="76" x2="178" y2="74" stroke={INK} strokeWidth="4" strokeLinecap="round" />

      {/* Active helmeted cyclist leaning forward pedaling */}
      <polyline points="134,88 158,108 154,132" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 126 88 Q 140 64 158 68 L 146 92 Z" fill="#2563eb" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="154" y1="72" x2="180" y2="76" stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="164" cy="54" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      {/* Cycling helmet */}
      <path d="M 151 54 C 151 40 177 40 177 54 Z" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'ride a horse': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <rect x="0" y="148" width="304" height="44" fill="#86efac" />
      <line x1="0" y1="148" x2="304" y2="148" stroke="#15803d" strokeWidth="2.4" />
      <GroundShadow cx={154} cy={160} rx={68} ry={7} />

      {/* Trotting horse + rider seated upright in saddle holding reins */}
      <g className="vv-box vv-anim-bounce">
        {/* Tail */}
        <path d="M 94 98 Q 74 102 72 126 Q 86 122 92 108 Z" fill="#3b1d0e" stroke={INK} strokeWidth="2" />
        {/* Trotting legs */}
        <polyline points="110,116 98,136 106,154" fill="none" stroke="#9a4e24" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="124,116 132,154" fill="none" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        <polyline points="178,116 172,154" fill="none" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        <polyline points="188,114 206,132 198,150" fill="none" stroke="#9a4e24" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Horse body & head */}
        <path
          d="M 94 102 C 94 88 114 86 134 88 L 174 88 C 186 78 194 56 204 50 L 210 42 L 216 50 L 232 64 C 234 70 226 74 218 72 L 210 68 C 204 86 198 108 184 118 L 110 118 C 98 118 94 110 94 102 Z"
          fill="#9a4e24"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 204 50 Q 188 58 180 82" fill="none" stroke="#3b1d0e" strokeWidth="6" strokeLinecap="round" />

        {/* Saddle & Equestrian Rider */}
        <path d="M 132 84 Q 150 94 168 84 L 164 102 L 134 100 Z" fill="#451a03" stroke={INK} strokeWidth="2" />
        {/* Rider boot & bent leg in stirrup */}
        <polyline points="148,92 158,110 150,124" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        {/* Rider jacket & head with riding cap */}
        <rect x="138" y="56" width="20" height="34" rx="7" fill="#dc2626" stroke={INK} strokeWidth="2.2" />
        <circle cx="150" cy="42" r="10" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <path d="M 139 42 A 11 10 0 0 1 163 42 L 166 42 Z" fill={INK} stroke={INK} strokeWidth="1.8" />
        {/* Rider arm holding leather reins */}
        <line x1="152" y1="66" x2="174" y2="74" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <path d="M 174 74 Q 198 78 222 68" fill="none" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'take a flight': () => (
    <VocabSvgCanvas bg="#dbeafe">
      {/* Airport gate panoramic window on left + traveler with carry-on + ascending jet */}
      <rect x="0" y="148" width="142" height="44" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <line x1="142" y1="0" x2="142" y2="192" stroke="#475569" strokeWidth="5" />
      <line x1="0" y1="100" x2="142" y2="100" stroke="#94a3b8" strokeWidth="2.4" />

      {/* Traveler inside gate lounge holding boarding ticket & carry-on roller */}
      <rect x="34" y="116" width="22" height="32" rx="4" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <line x1="45" y1="102" x2="45" y2="116" stroke={INK} strokeWidth="2.2" />
      <circle cx="80" cy="78" r="10.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 70 76 A 10.5 10.5 0 0 1 90 76 Z" fill={INK} />
      <rect x="70" y="92" width="20" height="32" rx="7" fill="#2563eb" stroke={INK} strokeWidth="2.2" />
      <line x1="75" y1="124" x2="72" y2="148" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <line x1="85" y1="124" x2="88" y2="148" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="94" y="92" width="14" height="9" rx="2" transform="rotate(-18 101 96)" fill="#fef08a" stroke={INK} strokeWidth="1.6" />

      {/* Outside sky: jet climbing steeply along curved flight arc */}
      <SoftCloud cx={238} cy={138} s={1.1} />
      <path d="M 156 144 Q 196 122 246 68" fill="none" stroke="#2563eb" strokeWidth="2.8" strokeDasharray="6 5" strokeLinecap="round" />
      <DirectionArrow x1={182} y1={126} x2={216} y2={94} color="#2563eb" width={3.4} className="vv-anim-slide-up" />

      <g className="vv-box vv-anim-float">
        <g transform="translate(238 56) rotate(-32)">
          <path d="M -34 -5 L 28 -5 Q 40 -5 44 2 Q 38 9 26 9 L -30 9 Z" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
          <path d="M -28 -5 L -38 -20 L -24 -20 L -16 -5 Z" fill="#2563eb" stroke={INK} strokeWidth="2" />
          <path d="M -4 5 L -16 24 L -4 24 L 10 5 Z" fill="#93c5fd" stroke={INK} strokeWidth="2" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'take the bus': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Route progress bar at top from Pin A -> Pin B */}
      <line x1="48" y1="34" x2="256" y2="34" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" />
      <circle cx="48" cy="34" r="7" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
      <circle cx="256" cy="34" r="7" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
      <DirectionArrow x1={126} y1={34} x2={182} y2={34} color="#2563eb" width={3.4} className="vv-anim-slide-right" />

      <RoadStrip y={150} h={42} />
      <GroundShadow cx={152} cy={154} rx={98} ry={8} />

      {/* Moving city bus with highlighted happy passenger riding inside */}
      <rect x="46" y="64" width="212" height="74" rx="12" fill="#16a34a" stroke={INK} strokeWidth="2.6" />
      <rect x="46" y="80" width="212" height="36" fill="#ffffff" stroke={INK} strokeWidth="2" />
      {/* Highlighted window showing our traveler */}
      <rect x="116" y="76" width="44" height="36" rx="6" fill="#fef9c3" stroke="#f59e0b" strokeWidth="3" />
      <circle cx="138" cy="92" r="8" fill="#fbd3b4" stroke={INK} strokeWidth="1.9" />
      <path d="M 130 108 Q 138 100 146 108 Z" fill="#2563eb" stroke={INK} strokeWidth="1.8" />
      {/* Adjacent windows */}
      <rect x="62" y="84" width="42" height="24" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      <rect x="172" y="84" width="42" height="24" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      <rect x="224" y="84" width="34" height="28" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
      <AutoWheel cx={94} cy={138} r={16} spin />
      <AutoWheel cx={210} cy={138} r={16} spin />
    </VocabSvgCanvas>
  ),

  'take the train': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Route progress bar at top from Pin A -> Pin B */}
      <line x1="48" y1="30" x2="256" y2="30" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" />
      <circle cx="48" cy="30" r="7" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
      <circle cx="256" cy="30" r="7" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
      <DirectionArrow x1={126} y1={30} x2={182} y2={30} color="#2563eb" width={3.4} className="vv-anim-slide-right" />

      {/* Scenic arched stone railway viaduct bridge */}
      <path
        d="M 0 124 L 304 124 L 304 192 L 266 192 L 266 162 A 28 28 0 0 0 210 162 L 210 192 L 180 192 L 180 162 A 28 28 0 0 0 124 162 L 124 192 L 94 192 L 94 162 A 28 28 0 0 0 38 162 L 38 192 L 0 192 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.4"
      />

      {/* Express passenger train gliding across the viaduct with highlighted rider window */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 34 72 L 236 72 Q 264 72 276 102 L 274 120 L 34 120 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <rect x="34" y="104" width="240" height="8" fill="#ef4444" />
        <rect x="52" y="80" width="34" height="18" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
        {/* Highlighted traveler window */}
        <rect x="98" y="77" width="40" height="24" rx="5" fill="#fef9c3" stroke="#f59e0b" strokeWidth="2.8" />
        <circle cx="118" cy="89" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="1.7" />
        <rect x="150" y="80" width="34" height="18" rx="3" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
        <path d="M 200 80 L 244 80 L 258 98 L 200 98 Z" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
      </g>
    </VocabSvgCanvas>
  ),

  'transfer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Shared interchange platform */}
      <rect x="86" y="106" width="132" height="72" rx="6" fill="#dce6f2" stroke={INK} strokeWidth="2.2" />

      {/* Left: Blue Line 1 train */}
      <rect x="14" y="54" width="76" height="114" rx="12" fill="#2563eb" stroke={INK} strokeWidth="2.6" />
      <rect x="24" y="68" width="56" height="32" rx="5" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <circle cx="52" cy="126" r="13" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <text x="52" y="131" textAnchor="middle" fill="#2563eb" fontSize="14" fontWeight="800">1</text>

      {/* Right: Orange Line 2 train */}
      <rect x="214" y="54" width="76" height="114" rx="12" fill="#f97316" stroke={INK} strokeWidth="2.6" />
      <rect x="224" y="68" width="56" height="32" rx="5" fill="#ffedd5" stroke={INK} strokeWidth="2" />
      <circle cx="252" cy="126" r="13" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <text x="252" y="131" textAnchor="middle" fill="#ea580c" fontSize="14" fontWeight="800">2</text>

      {/* Prominent curved transfer arc from Line 1 to Line 2 */}
      <path d="M 66 44 Q 152 8 238 44" fill="none" stroke="#16a34a" strokeWidth="3.2" strokeDasharray="6 5" strokeLinecap="round" />
      <DirectionArrow x1={126} y1={28} x2={182} y2={28} color="#16a34a" width={4} className="vv-anim-slide-right" />

      {/* Traveler walking across the interchange platform from Train 1 to Train 2 */}
      <circle cx="152" cy="86" r="10" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 142 84 A 10 10 0 0 1 162 84 Z" fill={INK} />
      <rect x="143" y="98" width="18" height="28" rx="6" fill="#0d9488" stroke={INK} strokeWidth="2.1" />
      <line x1="148" y1="126" x2="138" y2="148" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <line x1="156" y1="126" x2="166" y2="148" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'walk': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <SunWithRays cx={254} cy={38} r={14} rayLen={6} />
      {/* Park footpath & trees */}
      <rect x="0" y="138" width="304" height="54" fill="#bbf7d0" />
      <rect x="0" y="148" width="304" height="26" fill="#fde68a" stroke="#d97706" strokeWidth="1.8" />
      {/* Park tree on left */}
      <rect x="44" y="96" width="10" height="44" rx="2" fill="#85532c" stroke={INK} strokeWidth="2" />
      <circle cx="49" cy="78" r="24" fill="#22c55e" stroke={INK} strokeWidth="2.3" />

      {/* Trailing footsteps on path */}
      {[78, 102, 126].map((fx, i) => (
        <ellipse key={fx} cx={fx} cy={160 + (i % 2) * 5} rx="5.5" ry="2.6" fill="#d97706" opacity="0.55" />
      ))}

      <GroundShadow cx={166} cy={164} rx={24} ry={5} />
      {/* Cheerful walker with animated swinging stride */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '166px 118px' }}>
        <line x1="166" y1="118" x2="150" y2="158" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
        <ellipse cx="152" cy="160" rx="7" ry="3.5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      </g>
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '166px 118px' }}>
        <line x1="166" y1="118" x2="184" y2="158" stroke="#334155" strokeWidth="6.5" strokeLinecap="round" />
        <ellipse cx="187" cy="160" rx="7" ry="3.5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Torso, swinging arms & smiling head */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '166px 86px' }}>
        <line x1="166" y1="86" x2="148" y2="112" stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" />
      </g>
      <rect x="154" y="76" width="24" height="44" rx="10" fill="#2563eb" stroke={INK} strokeWidth="2.4" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '166px 86px' }}>
        <line x1="166" y1="86" x2="186" y2="110" stroke="#3b82f6" strokeWidth="5.5" strokeLinecap="round" />
      </g>
      <circle cx="168" cy="58" r="12.5" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 155 56 A 12.5 12.5 0 0 1 180 56 Z" fill={INK} />
      <circle cx="173" cy="58" r="1.8" fill={INK} />
      <path d="M 169 63 Q 173 66 176 63" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),
  ...Object.fromEntries(travel44StaticTerms.map(kind=>[kind,()=> <Travel44Art kind={kind}/>])),
  ...Object.fromEntries(Object.entries(travel44Motion).map(([term,scene])=>[term,(_uid,_term,still)=> <RoutineCanvas scene={scene} still={still}/>])),
}

export default LESSON_VECTORS
