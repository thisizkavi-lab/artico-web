import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

const INK = '#1e2f47'

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Balls, bats, rackets, and other playing equipment
     ======================================================================== */

  ball: (uid) => (
    <VocabSvgCanvas bg="#eef6ff">
      <defs>
        <clipPath id={`${uid}-ball-clip`}>
          <circle cx="152" cy="88" r="44" />
        </clipPath>
        <radialGradient id={`${uid}-ball-shade`} cx="36%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#e2ecf9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
      </defs>
      <path d="M 30 156 Q 152 148 274 156 L 304 192 L 0 192 Z" fill="#dcfce7" />
      <line x1="24" y1="156" x2="280" y2="156" stroke="#86efac" strokeWidth="2" strokeLinecap="round" />
      <GroundShadow cx={152} cy={160} rx={44} ry={8} opacity={0.14} />

      {/* Bounce trajectory arcs */}
      <path
        d="M 74 146 Q 96 76 116 92"
        stroke="#60a5fa"
        strokeWidth="2.2"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />
      <path
        d="M 188 92 Q 208 76 230 146"
        stroke="#60a5fa"
        strokeWidth="2.2"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />

      <g className="vv-box vv-anim-bounce">
        <g clipPath={`url(#${uid}-ball-clip)`}>
          <circle cx="152" cy="88" r="44" fill={`url(#${uid}-ball-shade)`} />
          {/* Seam lines */}
          <line x1="152" y1="72" x2="152" y2="44" stroke={INK} strokeWidth="2" />
          <line x1="167" y1="83" x2="194" y2="73" stroke={INK} strokeWidth="2" />
          <line x1="161" y1="101" x2="180" y2="125" stroke={INK} strokeWidth="2" />
          <line x1="143" y1="101" x2="124" y2="125" stroke={INK} strokeWidth="2" />
          <line x1="137" y1="83" x2="110" y2="73" stroke={INK} strokeWidth="2" />
          {/* Outer partial pentagons */}
          <polygon points="138,42 166,42 160,54 144,54" fill={INK} />
          <polygon points="194,62 202,84 188,83 184,68" fill={INK} />
          <polygon points="188,120 170,136 170,122 183,112" fill={INK} />
          <polygon points="116,120 134,136 134,122 121,112" fill={INK} />
          <polygon points="110,62 102,84 116,83 120,68" fill={INK} />
          {/* Center pentagon */}
          <polygon
            points="152,72 167,83 161,101 143,101 137,83"
            fill="#285bcc"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 122 64 A 34 34 0 0 1 166 54"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.75"
          />
        </g>
        <circle cx="152" cy="88" r="44" fill="none" stroke={INK} strokeWidth="2.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'baseball bat': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-ash`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f6d5a7" />
          <stop offset="55%" stopColor="#d99b56" />
          <stop offset="100%" stopColor="#a96b2e" />
        </linearGradient>
      </defs>
      <GroundShadow cx={148} cy={166} rx={88} ry={8} />

      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '78px 142px' }}>
        <g transform="rotate(-30 146 102)">
          {/* Knob */}
          <ellipse cx="52" cy="102" rx="6" ry="11" fill="#854d1e" stroke={INK} strokeWidth="2.3" />
          {/* Main tapered wooden bat */}
          <path
            d="M 56 96 L 122 95 C 154 94 188 89 228 89 C 236 89 240 94 240 102 C 240 110 236 115 228 115 C 188 115 154 110 122 109 L 56 108 Z"
            fill={`url(#${uid}-ash)`}
            stroke={INK}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Black taped grip */}
          <path
            d="M 58 96 L 106 95.5 L 106 108.5 L 58 108 Z"
            fill="#334155"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {[66, 74, 82, 90, 98].map((gx) => (
            <line key={gx} x1={gx} y1="96" x2={gx - 3} y2="108" stroke="#64748b" strokeWidth="1.5" />
          ))}
          {/* Barrel ring & specular highlight */}
          <line x1="168" y1="92" x2="168" y2="112" stroke="#9a3412" strokeWidth="2.2" />
          <line x1="173" y1="91.5" x2="173" y2="112.5" stroke="#ef4444" strokeWidth="2" />
          <line x1="132" y1="96" x2="224" y2="94" stroke="#fef3c7" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
        </g>
      </g>

      {/* Stitched baseball & impact burst */}
      <g className="vv-box vv-anim-float">
        <circle cx="228" cy="54" r="17" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <path d="M 216 43 Q 225 54 216 65" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="2.5 2.5" fill="none" strokeLinecap="round" />
        <path d="M 240 43 Q 231 54 240 65" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="2.5 2.5" fill="none" strokeLinecap="round" />
      </g>
      <StarFourPoint cx={198} cy={62} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  bat: () => (
    <VocabSvgCanvas bg="#f7f9fc">
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Flat-bladed willow cricket bat (left) + table-tennis bat (right) */}
      <g transform="rotate(-16 112 96)">
        {/* Cricket bat cane handle */}
        <rect x="106" y="22" width="12" height="44" rx="5" fill="#2563eb" stroke={INK} strokeWidth="2.2" />
        {[29, 36, 43, 50, 57].map((hy) => (
          <line key={hy} x1="107" y1={hy} x2="117" y2={hy} stroke="#93c5fd" strokeWidth="1.4" />
        ))}
        {/* Flat willow blade */}
        <path
          d="M 94 68 L 106 62 L 118 62 L 130 68 L 130 156 C 130 161 124 164 112 164 C 100 164 94 161 94 156 Z"
          fill="#eab676"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Central spine ridge */}
        <path d="M 112 64 L 112 158" stroke="#b47b4c" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 105 70 L 112 64 L 119 70" stroke="#ca8a04" strokeWidth="1.6" fill="none" />
        <line x1="100" y1="76" x2="100" y2="150" stroke="#fef3c7" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Table-tennis bat (right) */}
      <g transform="rotate(18 202 106)">
        {/* Flared wooden handle */}
        <path
          d="M 195 128 L 209 128 L 213 164 L 191 164 Z"
          fill="#b47b4c"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <line x1="202" y1="130" x2="202" y2="162" stroke="#78350f" strokeWidth="2" />
        {/* Round red rubber paddle head */}
        <path
          d="M 186 130 C 164 120 162 72 202 72 C 242 72 240 120 218 130 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 184 86 A 24 24 0 0 1 214 80" stroke="#fecaca" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <circle cx="158" cy="146" r="9" fill="#fbbf24" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'bowling pins': () => {
    const renderPin = (cx, baseY, scale = 1, tilt = 0) => (
      <g key={`${cx}-${baseY}`} transform={`translate(${cx} ${baseY}) scale(${scale}) rotate(${tilt})`}>
        <path
          d="M -11 0 L 11 0 C 18 -18 18 -40 8 -56 C 5 -62 5 -72 8 -80 C 10 -87 6 -94 0 -94 C -6 -94 -10 -87 -8 -80 C -5 -72 -5 -62 -8 -56 C -18 -40 -18 -18 -11 0 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Classic twin red neck stripes */}
        <path d="M -6.5 -70 Q 0 -68 6.5 -70 L 6 -65 Q 0 -63 -6 -65 Z" fill="#ef4444" />
        <path d="M -7 -60 Q 0 -58 7 -60 L 8.5 -55 Q 0 -53 -8.5 -55 Z" fill="#ef4444" />
        <path d="M -8 -44 C -11 -32 -11 -20 -8 -10" stroke="#dbeafe" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    )
    return (
      <VocabSvgCanvas bg="#f4f7fb">
        {/* Wooden lane floor */}
        <path d="M 20 144 L 284 144 L 304 192 L 0 192 Z" fill="#f3d9b1" />
        <line x1="20" y1="144" x2="284" y2="144" stroke="#d4a373" strokeWidth="2" />
        {[64, 124, 184, 244].map((lx) => (
          <line key={lx} x1={lx} y1="144" x2={lx + (lx - 152) * 0.25} y2="192" stroke="#e2b887" strokeWidth="1.5" />
        ))}
        <GroundShadow cx={188} cy={156} rx={72} ry={9} opacity={0.13} />

        {/* Back row pins */}
        {renderPin(150, 146, 0.84, -4)}
        {renderPin(228, 146, 0.84, 14)}
        {/* Middle row pins */}
        {renderPin(168, 152, 0.92, 0)}
        {renderPin(208, 152, 0.92, 6)}
        {/* Front hero pin */}
        {renderPin(188, 158, 1, 0)}

        {/* Rolling bowling ball */}
        <g className="vv-box vv-anim-slide-right">
          <circle cx="82" cy="134" r="24" fill="#1d4ed8" stroke={INK} strokeWidth="2.4" />
          <circle cx="89" cy="124" r="2.6" fill="#0f172a" />
          <circle cx="95" cy="130" r="2.6" fill="#0f172a" />
          <circle cx="87" cy="134" r="2.8" fill="#0f172a" />
          <path d="M 66 120 A 17 17 0 0 1 84 114" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </VocabSvgCanvas>
    )
  },

  'soccer cleats / football boots (often UK)': () => (
    <VocabSvgCanvas bg="#f2f8f5">
      {/* Green pitch strip */}
      <rect x="0" y="152" width="304" height="40" fill="#bbf7d0" />
      <line x1="0" y1="152" x2="304" y2="152" stroke="#16a34a" strokeWidth="2.5" />
      <GroundShadow cx={154} cy={152} rx={86} ry={6} opacity={0.14} />

      {/* Highlight band around cleats/studs */}
      <rect x="68" y="124" width="174" height="24" rx="10" fill="#fef08a" opacity="0.65" />

      {/* Athletic boot body */}
      <g>
        {/* Molded studs under soleplate */}
        {[82, 102, 122, 182, 204, 224].map((sx) => (
          <polygon
            key={sx}
            points={`${sx - 5},126 ${sx + 5},126 ${sx + 3},140 ${sx - 3},140`}
            fill="#f59e0b"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ))}
        {/* Rigid soleplate */}
        <path
          d="M 72 120 L 236 122 C 240 122 242 126 238 128 L 72 127 Z"
          fill="#1e293b"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Boot upper */}
        <path
          d="M 72 120 L 76 74 C 84 78 96 86 112 82 L 136 66 C 148 74 174 88 214 96 C 232 100 242 110 238 122 Z"
          fill="#2563eb"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Knit ankle collar */}
        <path d="M 76 74 Q 94 64 114 72 L 112 82 Q 94 84 76 74 Z" fill="#1e40af" stroke={INK} strokeWidth="2" />
        {/* Dynamic side speed stripes */}
        <polygon points="116,114 142,86 154,89 130,115" fill="#ffffff" />
        <polygon points="138,115 162,91 173,94 150,116" fill="#38bdf8" />
        {/* Laces */}
        {[
          [144, 71, 152, 65],
          [156, 77, 164, 71],
          [168, 83, 176, 77],
          [180, 88, 188, 82],
        ].map(([x1, y1, x2, y2], idx) => (
          <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        ))}
      </g>
      <DirectionArrow x1={52} y1={136} x2={72} y2={136} color="#ea580c" width={2.8} head={6} />
    </VocabSvgCanvas>
  ),

  'golf club': () => (
    <VocabSvgCanvas bg="#f2f9f5">
      <path d="M 0 148 Q 152 138 304 148 L 304 192 L 0 192 Z" fill="#bbf7d0" />
      <ellipse cx="182" cy="156" rx="76" ry="12" fill="#86efac" />
      <GroundShadow cx={162} cy={158} rx={62} ry={7} opacity={0.13} />

      {/* Golf ball on tee */}
      <polygon points="212,140 220,140 217,156 215,156" fill="#ef4444" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="216" cy="128" r="12" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <circle cx="212" cy="124" r="1.2" fill="#cbd5e1" />
      <circle cx="217" cy="123" r="1.2" fill="#cbd5e1" />
      <circle cx="214" cy="129" r="1.2" fill="#cbd5e1" />
      <circle cx="220" cy="128" r="1.2" fill="#cbd5e1" />

      {/* Golf iron / driver club */}
      <g>
        {/* Grip */}
        <line x1="78" y1="22" x2="104" y2="62" stroke="#1e293b" strokeWidth="9" strokeLinecap="round" />
        <line x1="78" y1="22" x2="104" y2="62" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        {/* Chrome shaft */}
        <line x1="104" y1="62" x2="154" y2="140" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
        <line x1="104" y1="62" x2="154" y2="140" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
        {/* Sculpted clubhead */}
        <path
          d="M 150 134 L 158 144 L 194 146 C 202 146 205 138 201 130 C 197 122 186 118 174 122 L 154 130 Z"
          fill="#94a3b8"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Face grooves */}
        <line x1="168" y1="130" x2="192" y2="130" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="166" y1="135" x2="194" y2="135" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="164" y1="140" x2="192" y2="140" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'hockey stick': () => (
    <VocabSvgCanvas bg="#eef8ff">
      {/* Ice surface */}
      <rect x="0" y="142" width="304" height="50" fill="#dbeafe" />
      <line x1="0" y1="142" x2="304" y2="142" stroke="#93c5fd" strokeWidth="2" />
      <line x1="42" y1="162" x2="128" y2="162" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <GroundShadow cx={166} cy={156} rx={76} ry={7} opacity={0.12} />

      {/* Hockey stick */}
      <g>
        <path
          d="M 74 20 L 84 16 L 146 138 C 149 144 154 146 162 146 L 210 143 C 216 142 220 146 220 152 C 220 157 215 160 208 160 L 150 160 C 140 160 134 155 130 146 Z"
          fill="#f59e0b"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Taped top knob */}
        <polygon points="73,19 85,15 92,30 80,34" fill="#1e293b" stroke={INK} strokeWidth="2" />
        {/* Shaft stripe */}
        <polygon points="101,76 111,71 124,96 114,101" fill="#2563eb" />
        {/* Taped blade */}
        <path
          d="M 168 145.5 L 200 143.5 L 200 160 L 168 160 Z"
          fill="#1e293b"
          stroke={INK}
          strokeWidth="1.8"
        />
        {[174, 182, 190].map((tx) => (
          <line key={tx} x1={tx} y1="145" x2={tx} y2="160" stroke="#64748b" strokeWidth="1.4" />
        ))}
      </g>

      {/* Sliding black puck */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 232 148 L 264 148 L 264 157 A 16 4.5 0 0 1 232 157 Z" fill="#0f172a" stroke={INK} strokeWidth="2" />
        <ellipse cx="248" cy="148" rx="16" ry="4.5" fill="#334155" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  hurdles: () => (
    <VocabSvgCanvas bg="#f7f8fc">
      {/* Terracotta track lanes */}
      <path d="M 0 132 L 304 132 L 304 192 L 0 192 Z" fill="#e06d53" />
      <line x1="0" y1="132" x2="304" y2="132" stroke="#ffffff" strokeWidth="3" />
      <line x1="0" y1="162" x2="304" y2="162" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="16 8" />

      {/* Back hurdle (plural context) */}
      <g opacity="0.88">
        <path d="M 192 140 L 214 140 M 252 140 L 274 140" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <line x1="210" y1="88" x2="210" y2="140" stroke="#64748b" strokeWidth="4" />
        <line x1="268" y1="88" x2="268" y2="140" stroke="#64748b" strokeWidth="4" />
        <rect x="204" y="80" width="70" height="12" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <rect x="218" y="80" width="14" height="12" fill="#ef4444" />
        <rect x="246" y="80" width="14" height="12" fill="#ef4444" />
      </g>

      {/* Foreground hero hurdle */}
      <GroundShadow cx={124} cy={166} rx={64} ry={7} opacity={0.18} />
      <g>
        {/* L-shaped weighted base feet */}
        <path d="M 54 162 L 88 162" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 142 162 L 176 162" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        {/* Upright telescoping legs */}
        <rect x="82" y="84" width="8" height="78" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
        <rect x="168" y="84" width="8" height="78" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
        {/* Striped hurdle crossbar */}
        <rect x="74" y="70" width="110" height="18" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
        {[92, 124, 156].map((sx) => (
          <polygon key={sx} points={`${sx},70 ${sx + 16},70 ${sx + 10},88 ${sx - 6},88`} fill="#ef4444" />
        ))}
        <rect x="74" y="70" width="110" height="18" rx="4" fill="none" stroke={INK} strokeWidth="2.5" />
      </g>

      {/* Leap trajectory arrow over hurdle */}
      <path
        d="M 42 118 Q 126 18 202 64"
        stroke="#2563eb"
        strokeWidth="3"
        strokeDasharray="6 5"
        strokeLinecap="round"
        fill="none"
      />
      <DirectionArrow x1={190} y1={56} x2={204} y2={66} color="#2563eb" width={3} head={8} className="vv-box vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  net: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={166} rx={114} ry={7} opacity={0.12} />
      {/* Left & right net posts */}
      <rect x="38" y="42" width="10" height="122" rx="4" fill="#334155" stroke={INK} strokeWidth="2.3" />
      <rect x="256" y="42" width="10" height="122" rx="4" fill="#334155" stroke={INK} strokeWidth="2.3" />
      <circle cx="43" cy="40" r="5" fill="#64748b" stroke={INK} strokeWidth="2" />
      <circle cx="261" cy="40" r="5" fill="#64748b" stroke={INK} strokeWidth="2" />

      {/* Mesh body */}
      <rect x="48" y="54" width="208" height="84" fill="#ffffff" opacity="0.55" />
      {/* Vertical mesh cords */}
      {Array.from({ length: 15 }, (_, i) => {
        const x = 60 + i * 13
        return <line key={`v-${i}`} x1={x} y1="56" x2={x} y2="138" stroke="#475569" strokeWidth="1.5" />
      })}
      {/* Horizontal mesh cords */}
      {Array.from({ length: 6 }, (_, j) => {
        const y = 68 + j * 13
        return <line key={`h-${j}`} x1="48" y1={y} x2="256" y2={y} stroke="#475569" strokeWidth="1.5" />
      })}
      {/* Bottom border tape */}
      <rect x="48" y="135" width="208" height="5" fill="#1e293b" />
      {/* Top white headband tape */}
      <rect x="46" y="48" width="212" height="10" rx="2" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      {/* Center strap */}
      <rect x="149" y="48" width="6" height="92" fill="#e2e8f0" stroke={INK} strokeWidth="1.6" />

      {/* Ball caught against the net */}
      <g className="vv-box vv-anim-float">
        <circle cx="196" cy="92" r="14" fill="#fde047" stroke={INK} strokeWidth="2.2" />
        <path d="M 186 84 Q 196 92 186 100" stroke="#ffffff" strokeWidth="2" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'pool cue': () => (
    <VocabSvgCanvas bg="#0f5132">
      {/* Rich green billiard baize felt & rail */}
      <rect x="0" y="0" width="304" height="24" fill="#78350f" />
      <line x1="0" y1="24" x2="304" y2="24" stroke="#451a03" strokeWidth="3" />
      <circle cx="76" cy="12" r="3" fill="#fef3c7" />
      <circle cx="152" cy="12" r="3" fill="#fef3c7" />
      <circle cx="228" cy="12" r="3" fill="#fef3c7" />

      {/* Object ball (striped #9) */}
      <ellipse cx="250" cy="78" rx="15" ry="5" fill="#052e16" opacity="0.35" />
      <circle cx="248" cy="66" r="16" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <path d="M 233 60 Q 248 56 263 60 L 263 72 Q 248 76 233 72 Z" fill="#f59e0b" />
      <circle cx="248" cy="66" r="5.5" fill="#ffffff" />
      <circle cx="248" cy="66" r="16" fill="none" stroke={INK} strokeWidth="2.2" />

      {/* White cue ball */}
      <ellipse cx="204" cy="104" rx="14" ry="4.5" fill="#052e16" opacity="0.35" />
      <circle cx="202" cy="92" r="15" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      <circle cx="197" cy="87" r="4" fill="#ffffff" />

      {/* Aiming dotted line */}
      <line x1="176" y1="106" x2="190" y2="99" stroke="#bbf7d0" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />

      {/* Tapered wooden pool cue */}
      <g className="vv-box vv-anim-slide-right">
        <g transform="rotate(-27 104 146)">
          {/* Rubber bumper + dark butt + maple shaft + ferrule + blue chalk tip */}
          <path
            d="M 14 140 L 82 141.5 L 174 144 L 174 148 L 82 150.5 L 14 152 Z"
            fill="#f5deb3"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M 14 140 L 78 141.5 L 78 150.5 L 14 152 Z" fill="#7c2d12" stroke={INK} strokeWidth="2" />
          {/* Decorative diamond inlay */}
          <polygon points="36,146 48,143 60,146 48,149" fill="#fbbf24" />
          {/* White ferrule + blue chalk tip */}
          <rect x="167" y="144" width="6" height="4" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
          <rect x="173" y="144" width="4" height="4" rx="1" fill="#2563eb" stroke={INK} strokeWidth="1.4" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  shuttlecock: () => (
    <VocabSvgCanvas bg="#f0f7ff">
      <GroundShadow cx={152} cy={166} rx={56} ry={7} opacity={0.11} />
      {/* Flight arc */}
      <path d="M 64 144 Q 104 118 128 110" stroke="#93c5fd" strokeWidth="2.4" strokeDasharray="5 5" strokeLinecap="round" fill="none" />

      <g className="vv-box vv-anim-float">
        <g transform="translate(156 97) rotate(-38)">
          {/* Feathered skirt */}
          {[
            [-30, -48],
            [-18, -50],
            [-6, -51],
            [6, -51],
            [18, -50],
            [30, -48],
          ].map(([topX, topY], i) => (
            <path
              key={i}
              d={`M ${topX * 0.42} -6 L ${topX - 6} ${topY} Q ${topX} ${topY - 7} ${topX + 6} ${topY} L ${topX * 0.42 + 3} -6 Z`}
              fill="#ffffff"
              stroke={INK}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          ))}
          {/* Horizontal binding ribs */}
          <line x1="-18" y1="-22" x2="18" y2="-22" stroke="#94a3b8" strokeWidth="1.8" />
          <line x1="-24" y1="-34" x2="24" y2="-34" stroke="#94a3b8" strokeWidth="1.8" />
          {/* Trim collar */}
          <rect x="-15" y="-8" width="30" height="6" rx="2" fill="#2563eb" stroke={INK} strokeWidth="2" />
          {/* Rounded cork nose */}
          <path
            d="M -15 -2 L 15 -2 L 15 6 A 15 15 0 0 1 -15 6 Z"
            fill="#f8fafc"
            stroke={INK}
            strokeWidth="2.3"
          />
          <path d="M -9 4 A 9 9 0 0 0 5 12" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'tennis racket': (uid) => (
    <VocabSvgCanvas bg="#f3f8f4">
      <defs>
        <clipPath id={`${uid}-tr-strings`}>
          <ellipse cx="146" cy="72" rx="34" ry="42" />
        </clipPath>
      </defs>
      <GroundShadow cx={154} cy={168} rx={72} ry={7} />

      <g transform="rotate(36 146 98)">
        {/* String bed */}
        <g clipPath={`url(#${uid}-tr-strings)`}>
          <ellipse cx="146" cy="72" rx="34" ry="42" fill="#ffffff" opacity="0.7" />
          {Array.from({ length: 9 }, (_, i) => {
            const x = 114 + i * 8
            return <line key={`sx-${i}`} x1={x} y1="28" x2={x} y2="116" stroke="#94a3b8" strokeWidth="1.3" />
          })}
          {Array.from({ length: 11 }, (_, j) => {
            const y = 32 + j * 8
            return <line key={`sy-${j}`} x1="110" y1={y} x2="182" y2={y} stroke="#94a3b8" strokeWidth="1.3" />
          })}
        </g>
        {/* Open Y-throat */}
        <path
          d="M 132 110 L 142 138 L 150 138 L 160 110"
          fill="none"
          stroke={INK}
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 132 110 L 142 138 L 150 138 L 160 110"
          fill="none"
          stroke="#2563eb"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Outer oval frame */}
        <ellipse cx="146" cy="72" rx="37" ry="45" fill="none" stroke={INK} strokeWidth="8.5" />
        <ellipse cx="146" cy="72" rx="37" ry="45" fill="none" stroke="#2563eb" strokeWidth="4.2" />
        {/* Grip handle */}
        <rect x="140" y="136" width="12" height="42" rx="3" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
        {[144, 152, 160, 168].map((gy) => (
          <line key={gy} x1="141" y1={gy} x2="151" y2={gy + 3} stroke="#64748b" strokeWidth="1.4" />
        ))}
        <rect x="138" y="175" width="16" height="5" rx="2" fill="#0f172a" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Bouncing neon-yellow tennis ball */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="218" cy="126" r="16" fill="#d9f99d" stroke={INK} strokeWidth="2.3" />
        <circle cx="218" cy="126" r="13.5" fill="#bef264" />
        <path d="M 206 116 Q 218 126 206 136" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M 230 116 Q 218 126 230 136" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  racket: (uid) => (
    <VocabSvgCanvas bg="#f5f7fc">
      <defs>
        <clipPath id={`${uid}-r1`}>
          <ellipse cx="110" cy="64" rx="26" ry="32" />
        </clipPath>
        <clipPath id={`${uid}-r2`}>
          <path d="M 196 32 C 224 32 230 74 210 104 L 196 122 L 182 104 C 162 74 168 32 196 32 Z" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={168} rx={84} ry={7} />

      {/* Left: Slender long-shaft badminton racket */}
      <g transform="rotate(-14 110 96)">
        <g clipPath={`url(#${uid}-r1)`}>
          <ellipse cx="110" cy="64" rx="26" ry="32" fill="#ffffff" />
          {[90, 98, 106, 114, 122, 130].map((x) => (
            <line key={x} x1={x} y1="30" x2={x} y2="98" stroke="#cbd5e1" strokeWidth="1.2" />
          ))}
          {[38, 46, 54, 62, 70, 78, 86].map((y) => (
            <line key={y} x1="82" y1={y} x2="138" y2={y} stroke="#cbd5e1" strokeWidth="1.2" />
          ))}
        </g>
        <ellipse cx="110" cy="64" rx="27" ry="33" fill="none" stroke={INK} strokeWidth="5.5" />
        <ellipse cx="110" cy="64" rx="27" ry="33" fill="none" stroke="#0d9488" strokeWidth="2.6" />
        {/* Thin shaft + grip */}
        <line x1="110" y1="97" x2="110" y2="136" stroke={INK} strokeWidth="3.4" />
        <rect x="105" y="136" width="10" height="30" rx="2.5" fill="#1e293b" stroke={INK} strokeWidth="2" />
      </g>

      {/* Right: Teardrop squash racket */}
      <g transform="rotate(14 196 96)">
        <g clipPath={`url(#${uid}-r2)`}>
          <rect x="164" y="30" width="66" height="94" fill="#ffffff" />
          {[176, 184, 192, 200, 208, 216].map((x) => (
            <line key={x} x1={x} y1="30" x2={x} y2="122" stroke="#cbd5e1" strokeWidth="1.2" />
          ))}
          {[42, 52, 62, 72, 82, 92, 102].map((y) => (
            <line key={y} x1="164" y1={y} x2="230" y2={y} stroke="#cbd5e1" strokeWidth="1.2" />
          ))}
        </g>
        <path
          d="M 196 32 C 224 32 230 74 210 104 L 196 122 L 182 104 C 162 74 168 32 196 32 Z"
          fill="none"
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M 196 32 C 224 32 230 74 210 104 L 196 122 L 182 104 C 162 74 168 32 196 32 Z"
          fill="none"
          stroke="#f97316"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <line x1="183" y1="100" x2="209" y2="100" stroke={INK} strokeWidth="3" />
        <line x1="196" y1="122" x2="196" y2="136" stroke={INK} strokeWidth="4" />
        <rect x="191" y="136" width="10" height="30" rx="2.5" fill="#334155" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Water and board sports equipment
     ======================================================================== */

  armband: () => (
    <VocabSvgCanvas bg="#e8f6ff">
      {/* Left: Cheerful young swimmer in pool wearing inflatable orange armbands on both upper arms */}
      <g>
        {/* Left & right arms */}
        <path d="M 76 96 L 44 134" stroke={INK} strokeWidth="17" strokeLinecap="round" />
        <path d="M 76 96 L 44 134" stroke="#fbd3b4" strokeWidth="12.5" strokeLinecap="round" />
        <path d="M 116 96 L 148 134" stroke={INK} strokeWidth="17" strokeLinecap="round" />
        <path d="M 116 96 L 148 134" stroke="#fbd3b4" strokeWidth="12.5" strokeLinecap="round" />

        {/* Swimsuit torso */}
        <path
          d="M 74 92 C 74 80 118 80 118 92 L 120 148 L 72 148 Z"
          fill="#2563eb"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 86 84 Q 96 92 106 84" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

        {/* Inflatable orange armbands wrapped around both upper arms */}
        <g transform="translate(60 114) rotate(-46)">
          <rect x="-18" y="-13" width="36" height="26" rx="10" fill="#f97316" stroke={INK} strokeWidth="2.4" />
          <line x1="-17" y1="0" x2="17" y2="0" stroke="#c2410c" strokeWidth="1.8" />
          <line x1="-10" y1="-6" x2="10" y2="-6" stroke="#fed7aa" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <g transform="translate(132 114) rotate(46)">
          <rect x="-18" y="-13" width="36" height="26" rx="10" fill="#f97316" stroke={INK} strokeWidth="2.4" />
          <line x1="-17" y1="0" x2="17" y2="0" stroke="#c2410c" strokeWidth="1.8" />
          <line x1="-10" y1="-6" x2="10" y2="-6" stroke="#fed7aa" strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Smiling head with blue swim cap */}
        <circle cx="96" cy="58" r="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path
          d="M 76 55 C 77 35 115 35 116 55 C 107 48 85 48 76 55 Z"
          fill="#0284c7"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="89" cy="59" r="2" fill={INK} />
        <circle cx="103" cy="59" r="2" fill={INK} />
        <path d="M 89 66 Q 96 72 103 66" stroke={INK} strokeWidth="2.1" strokeLinecap="round" fill="none" />
      </g>

      {/* Pool water surface in foreground so swimmer sits in the pool */}
      <path d="M 0 140 Q 76 132 152 140 T 304 140 L 304 192 L 0 192 Z" fill="#bae6fd" />
      <path d="M 0 140 Q 76 132 152 140 T 304 140" stroke="#38bdf8" strokeWidth="2.4" fill="none" />
      <path
        d="M 24 156 Q 88 148 152 156 T 280 156"
        stroke="#0284c7"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave"
      />

      {/* Right: Close-up floating inflatable armband showing inner arm opening & air valve */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 186 72 C 186 56 254 56 254 72 L 254 112 C 254 126 186 126 186 112 Z"
          fill="#fb923c"
          stroke={INK}
          strokeWidth="2.4"
        />
        <line x1="188" y1="94" x2="252" y2="94" stroke="#c2410c" strokeWidth="1.8" />
        <ellipse cx="220" cy="72" rx="34" ry="12" fill="#fdba74" stroke={INK} strokeWidth="2.2" />
        <ellipse cx="220" cy="72" rx="13" ry="5" fill="#7c2d12" stroke={INK} strokeWidth="1.8" />
        <rect x="254" y="86" width="7" height="5" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'diving board': () => (
    <VocabSvgCanvas bg="#eaf6ff">
      {/* Sparkling pool water below */}
      <rect x="0" y="138" width="304" height="54" fill="#38bdf8" />
      <path
        d="M 18 152 Q 86 144 154 152 T 290 152"
        stroke="#e0f2fe"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave"
      />
      <path
        d="M 40 170 Q 112 162 184 170 T 286 170"
        stroke="#7dd3fc"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave-delay"
      />

      {/* Concrete pool deck wall on left */}
      <rect x="0" y="102" width="88" height="38" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />
      {/* Base stand & fulcrum roller */}
      <rect x="24" y="84" width="46" height="18" rx="3" fill="#64748b" stroke={INK} strokeWidth="2.2" />
      <circle cx="72" cy="82" r="7" fill="#334155" stroke={INK} strokeWidth="2.2" />
      {/* Safety handrail */}
      <path
        d="M 30 84 L 30 52 C 30 44 36 40 46 40 L 82 40 L 82 76"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M 30 84 L 30 52 C 30 44 36 40 46 40 L 82 40 L 82 76"
        fill="none"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Flexible springboard */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '32px 76px' }}>
        <rect x="20" y="70" width="184" height="10" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <rect x="166" y="70" width="38" height="10" rx="3" fill="#2563eb" stroke={INK} strokeWidth="2" />
        {[140, 148, 156].map((rx) => (
          <line key={rx} x1={rx} y1="70" x2={rx} y2="80" stroke="#94a3b8" strokeWidth="1.6" />
        ))}
      </g>

      {/* Dive arc arrow into water */}
      <path
        d="M 210 66 Q 252 46 258 124"
        stroke="#2563eb"
        strokeWidth="2.6"
        strokeDasharray="5 5"
        strokeLinecap="round"
        fill="none"
      />
      <DirectionArrow x1={256} y1={112} x2={258} y2={128} color="#2563eb" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  flippers: () => {
    const drawFin = (tx, ty, rot) => (
      <g transform={`translate(${tx} ${ty}) rotate(${rot})`}>
        {/* Channeled fin blade */}
        <path
          d="M -18 -8 L -34 -88 C -35 -94 -28 -98 -20 -95 Q 0 -88 20 -95 C 28 -98 35 -94 34 -88 L 18 -8 Z"
          fill="#06b6d4"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Side rubber rails & central ribs */}
        <line x1="-15" y1="-12" x2="-28" y2="-88" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="15" y1="-12" x2="28" y2="-88" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="-5" y1="-16" x2="-8" y2="-84" stroke="#cffafe" strokeWidth="2" strokeLinecap="round" />
        <line x1="5" y1="-16" x2="8" y2="-84" stroke="#cffafe" strokeWidth="2" strokeLinecap="round" />
        {/* Molded rubber foot pocket */}
        <path
          d="M -18 -8 C -22 14 -18 42 0 42 C 18 42 22 14 18 -8 Z"
          fill="#1e293b"
          stroke={INK}
          strokeWidth="2.4"
        />
        <ellipse cx="0" cy="20" rx="10" ry="13" fill="#475569" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="0" cy="-4" rx="5" ry="3" fill="#06b6d4" />
      </g>
    )
    return (
      <VocabSvgCanvas bg="#ecf8fd">
        <GroundShadow cx={152} cy={170} rx={84} ry={7} opacity={0.11} />
        {drawFin(112, 122, -12)}
        {drawFin(194, 122, 12)}
        <g className="vv-box vv-anim-float">
          <circle cx="64" cy="64" r="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
          <circle cx="242" cy="52" r="6.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
          <circle cx="252" cy="72" r="3.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
        </g>
      </VocabSvgCanvas>
    )
  },

  float: () => (
    <VocabSvgCanvas bg="#e6f6fe">
      {/* Deep pool water */}
      <path d="M 0 112 Q 76 104 152 112 T 304 112 L 304 192 L 0 192 Z" fill="#38bdf8" />
      <path d="M 0 136 Q 76 128 152 136 T 304 136 L 304 192 L 0 192 Z" fill="#0284c7" opacity="0.35" />

      {/* Buoyant striped swim ring float bobbing on water */}
      <g className="vv-box vv-anim-float">
        {/* Outer torus */}
        <ellipse cx="152" cy="104" rx="64" ry="30" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
        {/* Colorful summer segments */}
        <path d="M 92 94 A 64 30 0 0 1 132 75.5 L 140 90 A 28 12 0 0 0 124 100 Z" fill="#ef4444" />
        <path d="M 172 75.5 A 64 30 0 0 1 212 94 L 180 100 A 28 12 0 0 0 164 90 Z" fill="#f59e0b" />
        <path d="M 210 116 A 64 30 0 0 1 168 133 L 162 115 A 28 12 0 0 0 180 108 Z" fill="#ef4444" />
        <path d="M 136 133 A 64 30 0 0 1 94 116 L 124 108 A 28 12 0 0 0 142 115 Z" fill="#2563eb" />
        <ellipse cx="152" cy="104" rx="64" ry="30" fill="none" stroke={INK} strokeWidth="2.6" />
        {/* Inner water hole */}
        <ellipse cx="152" cy="104" rx="26" ry="11" fill="#38bdf8" stroke={INK} strokeWidth="2.3" />
        {/* Gloss arc */}
        <path d="M 106 90 A 52 22 0 0 1 148 80" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" fill="none" />
      </g>

      {/* Water surface ripple in front */}
      <path
        d="M 56 128 Q 104 136 152 128 T 248 128"
        stroke="#e0f2fe"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave"
      />
    </VocabSvgCanvas>
  ),

  goggles: () => (
    <VocabSvgCanvas bg="#eef7ff">
      <GroundShadow cx={152} cy={156} rx={94} ry={8} opacity={0.11} />
      {/* Back split silicone head strap */}
      <path
        d="M 54 96 C 26 82 32 54 96 48 C 132 45 172 45 208 48 C 272 54 278 82 250 96"
        fill="none"
        stroke="#2563eb"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M 54 102 C 36 90 44 66 102 60 C 136 57 168 57 202 60 C 260 66 268 90 250 102"
        fill="none"
        stroke="#1d4ed8"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Side strap clips */}
      <rect x="46" y="90" width="14" height="18" rx="4" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <rect x="244" y="90" width="14" height="18" rx="4" fill="#334155" stroke={INK} strokeWidth="2.2" />

      {/* Arched nose bridge */}
      <path d="M 136 98 Q 152 86 168 98" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M 136 98 Q 152 86 168 98" fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />

      {/* Left & Right cushioned gaskets */}
      <path
        d="M 58 96 C 58 76 138 76 138 98 C 138 122 58 126 58 96 Z"
        fill="#1e40af"
        stroke={INK}
        strokeWidth="2.5"
      />
      <path
        d="M 166 98 C 166 76 246 76 246 96 C 246 126 166 122 166 98 Z"
        fill="#1e40af"
        stroke={INK}
        strokeWidth="2.5"
      />

      {/* Tinted hydro lenses */}
      <path
        d="M 66 97 C 66 82 130 82 130 98 C 130 116 66 119 66 97 Z"
        fill="#38bdf8"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 174 98 C 174 82 238 82 238 97 C 238 119 174 116 174 98 Z"
        fill="#38bdf8"
        stroke={INK}
        strokeWidth="2"
      />

      {/* Crisp lens specular reflections */}
      <line x1="80" y1="90" x2="94" y2="108" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />
      <line x1="92" y1="88" x2="102" y2="101" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="188" y1="90" x2="202" y2="108" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />
      <line x1="200" y1="88" x2="210" y2="101" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  lifejacket: () => (
    <VocabSvgCanvas bg="#f0f7ff">
      <GroundShadow cx={152} cy={170} rx={68} ry={8} opacity={0.12} />
      {/* Buoyant high collar */}
      <path
        d="M 116 36 C 116 20 188 20 188 36 L 184 52 L 120 52 Z"
        fill="#ea580c"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Vest body (left & right front foam panels) */}
      <path
        d="M 106 42 L 130 42 L 148 68 L 148 158 L 96 158 C 90 158 86 152 86 144 L 88 86 C 98 82 106 66 106 42 Z"
        fill="#f97316"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 198 42 L 174 42 L 156 68 L 156 158 L 208 158 C 214 158 218 152 218 144 L 216 86 C 206 82 198 66 198 42 Z"
        fill="#f97316"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Dark interior back lining in V-neck */}
      <polygon points="130,42 174,42 152,72" fill="#334155" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Retroreflective silver-yellow shoulder strips */}
      <rect x="104" y="54" width="22" height="10" rx="2" fill="#fde047" stroke={INK} strokeWidth="1.8" />
      <rect x="178" y="54" width="22" height="10" rx="2" fill="#fde047" stroke={INK} strokeWidth="1.8" />

      {/* Twin webbing straps + quick-release center buckles */}
      {[100, 128].map((sy) => (
        <g key={sy}>
          <rect x="88" y={sy} width="128" height="10" fill="#1e293b" stroke={INK} strokeWidth="1.8" />
          <rect x="142" y={sy - 2} width="20" height="14" rx="3" fill="#475569" stroke={INK} strokeWidth="2" />
          <line x1="152" y1={sy - 2} x2="152" y2={sy + 12} stroke="#fbbf24" strokeWidth="2" />
        </g>
      ))}

      {/* Attached safety whistle on cord */}
      <path d="M 176 66 Q 186 78 182 86" stroke={INK} strokeWidth="1.6" fill="none" />
      <rect x="178" y="84" width="8" height="12" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.7" />
    </VocabSvgCanvas>
  ),

  oars: () => {
    const renderOar = (rot) => (
      <g transform={`rotate(${rot} 152 96)`}>
        {/* Cylindrical handle grip */}
        <rect x="34" y="92.5" width="24" height="7" rx="3.5" fill="#78350f" stroke={INK} strokeWidth="2" />
        {/* Long wooden shaft */}
        <rect x="58" y="93.5" width="138" height="5" fill="#d99b56" stroke={INK} strokeWidth="2" />
        {/* Oarlock leather/rubber collar */}
        <rect x="92" y="91" width="14" height="10" rx="2" fill="#1e293b" stroke={INK} strokeWidth="2" />
        <rect x="92" y="91" width="4" height="10" fill="#ef4444" stroke={INK} strokeWidth="1.5" />
        {/* Long narrow sculling blade */}
        <path
          d="M 196 93.5 L 264 85 C 270 85 272 90 272 96 C 272 102 270 107 264 107 L 196 98.5 Z"
          fill="#eab676"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Painted blade tip */}
        <path
          d="M 244 87.5 L 264 85 C 270 85 272 90 272 96 C 272 102 270 107 264 107 L 244 104.5 Z"
          fill="#2563eb"
          stroke={INK}
          strokeWidth="2"
        />
      </g>
    )
    return (
      <VocabSvgCanvas bg="#eef7fd">
        <GroundShadow cx={152} cy={168} rx={96} ry={7} opacity={0.1} />
        {renderOar(-24)}
        {renderOar(24)}
      </VocabSvgCanvas>
    )
  },

  paddle: () => (
    <VocabSvgCanvas bg="#e8f7fb">
      {/* Water surface at bottom-right */}
      <path d="M 0 148 Q 152 140 304 148 L 304 192 L 0 192 Z" fill="#bae6fd" />
      <path
        d="M 140 162 Q 196 154 252 162"
        stroke="#0284c7"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave"
      />

      {/* Canoe / SUP single-bladed paddle with ergonomic T-grip */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '98px 34px' }}>
        <g transform="rotate(-34 152 96)">
          {/* Unmistakable T-grip handle */}
          <rect x="140" y="16" width="24" height="8" rx="4" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
          {/* Shaft */}
          <rect x="149" y="24" width="6" height="78" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
          {/* Short, wide canoe paddle blade */}
          <path
            d="M 149 102 C 132 110 130 128 132 158 C 133 166 140 170 152 170 C 164 170 171 166 172 158 C 174 128 172 110 155 102 Z"
            fill="#0d9488"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Central reinforcing spine + stripe */}
          <line x1="152" y1="104" x2="152" y2="160" stroke="#99f6e4" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 132.5 144 L 171.5 144 L 172 154 L 132 154 Z" fill="#f59e0b" opacity="0.9" />
          <path
            d="M 149 102 C 132 110 130 128 132 158 C 133 166 140 170 152 170 C 164 170 171 166 172 158 C 174 128 172 110 155 102 Z"
            fill="none"
            stroke={INK}
            strokeWidth="2.4"
          />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  skateboard: () => (
    <VocabSvgCanvas bg="#f4f6fa">
      {/* Pavement line & speed streaks */}
      <line x1="24" y1="148" x2="280" y2="148" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
      <GroundShadow cx={154} cy={148} rx={92} ry={6} opacity={0.16} />
      <g className="vv-box vv-anim-slide-left">
        <line x1="32" y1="112" x2="58" y2="112" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="42" y1="124" x2="64" y2="124" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Metal trucks */}
      <polygon points="96,114 116,114 112,130 100,130" fill="#94a3b8" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <polygon points="192,114 212,114 208,130 196,130" fill="#94a3b8" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />

      {/* Back side wheels (depth) */}
      <circle cx="96" cy="132" r="12" fill="#ea580c" stroke={INK} strokeWidth="2.2" />
      <circle cx="192" cy="132" r="12" fill="#ea580c" stroke={INK} strokeWidth="2.2" />

      {/* Curved maple deck + dark grip tape */}
      <path
        d="M 54 92 Q 72 108 92 108 L 216 108 Q 236 108 254 92 C 258 89 262 94 258 99 Q 238 116 216 116 L 92 116 Q 70 116 50 99 C 46 94 50 89 54 92 Z"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 56 91 Q 74 106 92 106 L 216 106 Q 234 106 252 91"
        fill="none"
        stroke="#1e293b"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Front urethane wheels with bearings */}
      <circle cx="112" cy="135" r="13" fill="#fb923c" stroke={INK} strokeWidth="2.3" />
      <circle cx="112" cy="135" r="5" fill="#f8fafc" stroke={INK} strokeWidth="1.8" />
      <circle cx="208" cy="135" r="13" fill="#fb923c" stroke={INK} strokeWidth="2.3" />
      <circle cx="208" cy="135" r="5" fill="#f8fafc" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  skis: () => {
    const renderSki = (x) => (
      <g key={x}>
        {/* Ski plank with curved shovel tip */}
        <path
          d={`M ${x - 9} 164 L ${x - 8} 44 C ${x - 8} 28 ${x - 3} 20 ${x} 20 C ${x + 3} 20 ${x + 8} 28 ${x + 8} 44 L ${x + 9} 164 Z`}
          fill="#2563eb"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Racing graphic chevron */}
        <polygon points={`${x - 7},54 ${x},42 ${x + 7},54 ${x + 7},68 ${x},56 ${x - 7},68`} fill="#38bdf8" />
        <rect x={x - 7} y="138" width="14" height="12" fill="#ef4444" />
        {/* Alpine boot binding (toe + heel piece) */}
        <rect x={x - 6} y="82" width="12" height="12" rx="3" fill="#1e293b" stroke={INK} strokeWidth="1.8" />
        <rect x={x - 6} y="106" width="12" height="14" rx="3" fill="#1e293b" stroke={INK} strokeWidth="1.8" />
        <rect x={x - 4} y="94" width="8" height="12" fill="#cbd5e1" stroke={INK} strokeWidth="1.5" />
      </g>
    )
    const renderPole = (px) => (
      <g key={px}>
        <line x1={px} y1="44" x2={px} y2="164" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        <rect x={px - 3.5} y="36" width="7" height="16" rx="3" fill="#1e293b" stroke={INK} strokeWidth="1.8" />
        <path d={`M ${px + 3} 40 Q ${px + 12} 48 ${px + 3} 52`} fill="none" stroke="#64748b" strokeWidth="1.6" />
        <ellipse cx={px} cy="150" rx="8" ry="3.5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      </g>
    )
    return (
      <VocabSvgCanvas bg="#eef6ff">
        <path d="M 0 156 Q 152 148 304 156 L 304 192 L 0 192 Z" fill="#ffffff" />
        <line x1="20" y1="156" x2="284" y2="156" stroke="#dbeafe" strokeWidth="2" />
        <GroundShadow cx={152} cy={166} rx={78} ry={6} opacity={0.11} />
        {renderPole(88)}
        {renderSki(134)}
        {renderSki(168)}
        {renderPole(214)}
      </VocabSvgCanvas>
    )
  },

  snowboard: (uid) => (
    <VocabSvgCanvas bg="#edf5ff">
      <defs>
        <clipPath id={`${uid}-sb-clip`}>
          <rect x="44" y="72" width="216" height="48" rx="24" />
        </clipPath>
      </defs>
      <path d="M 0 152 Q 152 142 304 152 L 304 192 L 0 192 Z" fill="#ffffff" />
      <GroundShadow cx={152} cy={160} rx={88} ry={8} opacity={0.12} />

      <g transform="rotate(-18 152 96)">
        {/* Wide rounded twin-tip board */}
        <g clipPath={`url(#${uid}-sb-clip)`}>
          <rect x="44" y="72" width="216" height="48" fill="#0d9488" />
          <polygon points="44,120 112,72 152,120" fill="#14b8a6" />
          <polygon points="124,120 184,72 238,120" fill="#fbbf24" />
          <polygon points="190,120 232,84 264,120" fill="#f97316" />
        </g>
        <rect x="44" y="72" width="216" height="48" rx="24" fill="none" stroke={INK} strokeWidth="2.6" />

        {/* Dual strap bindings */}
        {[110, 194].map((bx) => (
          <g key={bx}>
            <ellipse cx={bx} cy="96" rx="14" ry="18" fill="#1e293b" stroke={INK} strokeWidth="2" />
            <ellipse cx={bx} cy="96" rx="8" ry="11" fill="#475569" />
            {/* Ankle + toe straps */}
            <path d={`M ${bx - 13} 88 Q ${bx} 82 ${bx + 13} 88`} stroke="#f8fafc" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <path d={`M ${bx - 12} 104 Q ${bx} 99 ${bx + 12} 104`} stroke="#f8fafc" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  surfboard: (uid) => (
    <VocabSvgCanvas bg="#e6f7fb">
      <defs>
        <clipPath id={`${uid}-surf-clip`}>
          <path d="M 152 16 C 182 48 186 116 170 166 L 152 162 L 134 166 C 118 116 122 48 152 16 Z" />
        </clipPath>
      </defs>
      {/* Turquoise ocean waves at base */}
      <path d="M 0 144 Q 76 132 152 144 T 304 144 L 304 192 L 0 192 Z" fill="#06b6d4" opacity="0.35" />
      <path
        d="M 20 158 Q 88 146 156 158 T 288 158"
        stroke="#0284c7"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave"
      />

      <g transform="rotate(24 152 94)">
        {/* Skeg fin peeking on side */}
        <path d="M 172 136 Q 190 142 184 156 L 169 152 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
        <g clipPath={`url(#${uid}-surf-clip)`}>
          <rect x="112" y="14" width="80" height="160" fill="#fef3c7" />
          {/* Tropical racing chevrons */}
          <polygon points="112,86 152,58 192,86 192,104 152,76 112,104" fill="#f97316" />
          <polygon points="112,108 152,80 192,108 192,120 152,92 112,120" fill="#0d9488" />
          {/* Wooden center stringer */}
          <line x1="152" y1="16" x2="152" y2="166" stroke="#b45309" strokeWidth="2.2" />
          {/* Tail traction pad */}
          <rect x="140" y="138" width="24" height="20" rx="4" fill="#1e293b" />
        </g>
        <path
          d="M 152 16 C 182 48 186 116 170 166 L 152 162 L 134 166 C 118 116 122 48 152 16 Z"
          fill="none"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'swimming cap': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={58} ry={7} opacity={0.11} />
      {/* Subtle swimmer head mannequin silhouette for unmistakable headwear context */}
      <path
        d="M 114 106 C 114 142 132 154 152 154 C 172 154 190 142 190 106 Z"
        fill="#e2e8f0"
        stroke="#94a3b8"
        strokeWidth="2"
      />
      <path d="M 136 150 L 134 166 L 170 166 L 168 150" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />

      {/* Sleek molded silicone swimming cap */}
      <path
        d="M 98 104 C 96 52 122 30 152 30 C 182 30 208 52 206 104 Q 204 118 194 118 C 188 118 184 108 176 106 Q 152 98 128 106 C 120 108 116 118 110 118 Q 100 118 98 104 Z"
        fill="#2563eb"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Hydrodynamic panel seams */}
      <path d="M 130 34 Q 118 66 124 105" stroke="#60a5fa" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M 174 34 Q 186 66 180 105" stroke="#60a5fa" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Ribbed rim band */}
      <path
        d="M 100 98 Q 152 88 204 98"
        stroke="#1d4ed8"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      {/* Specular highlight */}
      <path d="M 136 42 Q 152 37 168 42" stroke="#bfdbfe" strokeWidth="3.2" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'swimming gear': () => (
    <VocabSvgCanvas bg="#f0f8ff">
      <GroundShadow cx={152} cy={166} rx={112} ry={8} opacity={0.11} />
      {/* Striped pool towel mat */}
      <rect x="40" y="34" width="224" height="124" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <rect x="52" y="34" width="24" height="124" fill="#bae6fd" />
      <rect x="228" y="34" width="24" height="124" fill="#bae6fd" />
      <rect x="40" y="34" width="224" height="124" rx="12" fill="none" stroke={INK} strokeWidth="2.3" />

      {/* 1. Swimsuit (top-left) */}
      <path
        d="M 92 50 L 98 50 L 100 60 Q 108 64 116 60 L 118 50 L 124 50 L 126 88 Q 116 94 114 104 L 102 104 Q 100 94 90 88 Z"
        fill="#ec4899"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* 2. Silicone swim cap (top-right) */}
      <path
        d="M 150 78 C 150 54 190 54 190 78 Q 170 73 150 78 Z"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* 3. Goggles (bottom-left) */}
      <path d="M 86 128 Q 118 116 150 128" fill="none" stroke="#2563eb" strokeWidth="2.2" />
      <ellipse cx="102" cy="132" rx="13" ry="8" fill="#38bdf8" stroke={INK} strokeWidth="2" />
      <ellipse cx="134" cy="132" rx="13" ry="8" fill="#38bdf8" stroke={INK} strokeWidth="2" />
      <line x1="115" y1="132" x2="121" y2="132" stroke={INK} strokeWidth="2.5" />

      {/* 4. Pair of mini flippers (right) */}
      <g transform="translate(204 118) rotate(-10)">
        <path d="M -8 0 L -14 -34 L 14 -34 L 8 0 Z" fill="#06b6d4" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="0" cy="10" rx="9" ry="12" fill="#1e293b" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'swimming trunks': () => (
    <VocabSvgCanvas bg="#eff7ff">
      <GroundShadow cx={152} cy={166} rx={68} ry={8} opacity={0.12} />
      {/* Men's boardshorts / swimming trunks */}
      <path
        d="M 96 46 L 208 46 L 218 142 L 160 144 L 152 104 L 144 144 L 86 142 Z"
        fill="#0284c7"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Sporty side stripes */}
      <polygon points="96,58 106,58 98,142 86,142" fill="#fde047" stroke={INK} strokeWidth="1.8" />
      <polygon points="208,58 198,58 206,142 218,142" fill="#fde047" stroke={INK} strokeWidth="1.8" />
      {/* Wave motif on right leg */}
      <path d="M 168 124 Q 180 116 192 124" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M 168 132 Q 180 124 192 132" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Elasticated waistband */}
      <rect x="96" y="44" width="112" height="16" rx="3" fill="#1e3a8a" stroke={INK} strokeWidth="2.4" />
      {[112, 128, 176, 192].map((wx) => (
        <line key={wx} x1={wx} y1="45" x2={wx} y2="59" stroke="#3b82f6" strokeWidth="1.6" />
      ))}
      {/* White drawstring loops & cords */}
      <circle cx="146" cy="52" r="2.2" fill="#ffffff" />
      <circle cx="158" cy="52" r="2.2" fill="#ffffff" />
      <path d="M 146 52 Q 136 70 142 78" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M 158 52 Q 168 70 162 78" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  swimsuit: () => (
    <VocabSvgCanvas bg="#fdf4f8">
      <GroundShadow cx={152} cy={170} rx={52} ry={7} opacity={0.11} />
      {/* One-piece athletic swimsuit */}
      <path
        d="M 118 26 L 128 26 L 132 52 Q 152 66 172 52 L 176 26 L 186 26 L 188 64 C 176 74 180 96 192 118 C 172 126 164 142 160 158 L 144 158 C 140 142 132 126 112 118 C 124 96 128 74 116 64 Z"
        fill="#e11d48"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Contoured athletic side panels */}
      <path
        d="M 116 64 C 128 74 124 96 112 118 L 126 124 C 136 102 138 80 126 64 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M 188 64 C 176 74 180 96 192 118 L 178 124 C 168 102 166 80 178 64 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* White neckline trim */}
      <path d="M 128 48 Q 152 68 176 48" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Archery, fishing, and safety equipment
     ======================================================================== */

  arrow: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={156} rx={98} ry={6} opacity={0.1} />
      {/* Wind flight streaks */}
      <g className="vv-box vv-anim-slide-left">
        <line x1="36" y1="68" x2="78" y2="68" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
        <line x1="56" y1="124" x2="98" y2="124" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
      </g>

      <g transform="rotate(-14 152 96)">
        {/* Top & bottom colorful fletching feathers (vanes) */}
        <path
          d="M 48 93 L 36 77 L 78 77 L 88 93 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M 48 99 L 36 115 L 78 115 L 88 99 Z"
          fill="#f59e0b"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Feather barb lines */}
        {[50, 60, 70].map((fx) => (
          <g key={fx}>
            <line x1={fx} y1="93" x2={fx - 6} y2="79" stroke="#fca5a5" strokeWidth="1.3" />
            <line x1={fx} y1="99" x2={fx - 6} y2="113" stroke="#fde68a" strokeWidth="1.3" />
          </g>
        ))}
        {/* Tail nock */}
        <path d="M 32 92 L 42 93 L 42 99 L 32 100 L 36 96 Z" fill="#2563eb" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
        {/* Wooden arrow shaft */}
        <rect x="42" y="93.5" width="194" height="5" fill="#d99b56" stroke={INK} strokeWidth="2.1" />
        {/* Cresting rings */}
        <rect x="96" y="93.5" width="6" height="5" fill="#2563eb" />
        <rect x="105" y="93.5" width="4" height="5" fill="#ef4444" />
        {/* Steel broadhead / target arrowhead */}
        <polygon
          points="236,92 232,84 272,96 232,108 236,100"
          fill="#94a3b8"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <polygon points="236,96 268,96 234,87" fill="#e2e8f0" />
      </g>
    </VocabSvgCanvas>
  ),

  bait: () => (
    <VocabSvgCanvas bg="#e0f4fe">
      {/* Underwater scene */}
      <path d="M 0 36 Q 76 28 152 36 T 304 36 L 304 192 L 0 192 Z" fill="#bae6fd" />
      <path
        d="M 0 36 Q 76 28 152 36 T 304 36"
        stroke="#0284c7"
        strokeWidth="2.5"
        fill="none"
        className="vv-anim-wave"
      />

      {/* Fishing line & small hook */}
      <line x1="136" y1="0" x2="136" y2="76" stroke="#475569" strokeWidth="1.8" />
      <circle cx="136" cy="79" r="3.5" fill="none" stroke={INK} strokeWidth="2.2" />
      <path d="M 136 82 L 136 118 A 14 14 0 0 0 164 118 L 164 106 L 158 112" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Focal glow behind the bait */}
      <circle cx="144" cy="112" r="32" fill="#fef08a" opacity="0.55" />

      {/* Wriggling earthworm bait threaded on hook */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 114 96 C 122 82 146 88 144 102 C 142 116 122 116 128 130 C 134 142 158 138 168 124"
          fill="none"
          stroke={INK}
          strokeWidth="12.5"
          strokeLinecap="round"
        />
        <path
          d="M 114 96 C 122 82 146 88 144 102 C 142 116 122 116 128 130 C 134 142 158 138 168 124"
          fill="none"
          stroke="#fb7185"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Clitellum band */}
        <circle cx="135" cy="91" r="4.8" fill="#f43f5e" />
      </g>

      {/* Curious fish silhouette approaching from right */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 204 114 C 218 98 244 98 256 114 L 270 102 L 270 126 L 256 114 C 244 130 218 130 204 114 Z"
          fill="#0284c7"
          opacity="0.55"
        />
        <circle cx="216" cy="111" r="2.2" fill="#ffffff" />
      </g>
      <DirectionArrow x1={82} y1={112} x2={104} y2={112} color="#ea580c" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  'bow (archery)': () => (
    <VocabSvgCanvas bg="#f5f8fc">
      <GroundShadow cx={152} cy={174} rx={52} ry={6} opacity={0.11} />
      {/* Taut bowstring */}
      <polyline
        points="126,22 110,96 126,170"
        fill="none"
        stroke="#475569"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Nocking point on string */}
      <circle cx="110" cy="96" r="3" fill="#ef4444" />

      {/* Graceful recurve bow limbs + sculpted center riser */}
      <path
        d="M 126 22 C 140 16 154 28 168 46 C 182 64 186 76 184 84 L 184 108 C 186 116 182 128 168 146 C 154 164 140 176 126 170"
        fill="none"
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 126 22 C 140 16 154 28 168 46 C 182 64 186 76 184 84 L 184 108 C 186 116 182 128 168 146 C 154 164 140 176 126 170"
        fill="none"
        stroke="#b47b4c"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Center ergonomic grip riser */}
      <path
        d="M 180 74 C 192 80 192 112 180 118 L 174 114 C 182 106 182 86 174 78 Z"
        fill="#2563eb"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* String vibration accents */}
      <line x1="102" y1="84" x2="102" y2="108" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="96" y1="90" x2="96" y2="102" stroke="#bfdbfe" strokeWidth="1.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'boxing gloves': () => {
    const drawBoxingGlove = (cx, flip = 1) => (
      <g transform={`translate(${cx} 98) scale(${flip} 1)`}>
        {/* Bulbous leather knuckle mitt */}
        <path
          d="M -32 -12 C -36 -46 -8 -58 18 -52 C 38 -48 44 -26 38 -2 C 34 14 26 20 20 24 L -18 24 C -26 18 -30 4 -32 -12 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Attached curved thumb bolster */}
        <path
          d="M 12 -14 C 28 -22 44 -10 38 8 C 34 18 20 22 10 14 C 4 8 4 -8 12 -14 Z"
          fill="#dc2626"
          stroke={INK}
          strokeWidth="2.3"
        />
        {/* Specular leather highlight */}
        <path d="M -20 -34 C -10 -44 8 -46 18 -40" stroke="#fecaca" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        {/* Wide wrist cuff */}
        <rect x="-20" y="22" width="40" height="26" rx="5" fill="#f8fafc" stroke={INK} strokeWidth="2.4" />
        <rect x="-10" y="28" width="20" height="14" rx="2" fill="#2563eb" stroke={INK} strokeWidth="1.8" />
      </g>
    )
    return (
      <VocabSvgCanvas bg="#f8f5f6">
        <GroundShadow cx={152} cy={164} rx={86} ry={8} opacity={0.12} />
        {drawBoxingGlove(108, 1)}
        {drawBoxingGlove(196, -1)}
      </VocabSvgCanvas>
    )
  },

  'fishing rod': () => (
    <VocabSvgCanvas bg="#eaf6ff">
      {/* Water surface at bottom-right */}
      <path d="M 136 150 Q 220 142 304 150 L 304 192 L 120 192 Z" fill="#bae6fd" />
      <path
        d="M 164 164 Q 218 156 272 164"
        stroke="#0284c7"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave"
      />

      {/* Cork rod handle (bottom-left) */}
      <line x1="40" y1="158" x2="88" y2="114" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <line x1="40" y1="158" x2="88" y2="114" stroke="#d99b56" strokeWidth="5.6" strokeLinecap="round" />

      {/* Spinning reel */}
      <line x1="76" y1="125" x2="86" y2="136" stroke={INK} strokeWidth="3" />
      <circle cx="90" cy="140" r="11" fill="#64748b" stroke={INK} strokeWidth="2.2" />
      <circle cx="90" cy="140" r="4.5" fill="#e2e8f0" />
      <polyline points="90,140 102,146 104,140" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Gracefully arching tapered fiberglass rod */}
      <path
        d="M 88 114 C 134 70 186 24 236 42"
        fill="none"
        stroke={INK}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Line guide eyelets */}
      {[
        [124, 84],
        [162, 54],
        [202, 38],
      ].map(([gx, gy], idx) => (
        <circle key={idx} cx={gx} cy={gy + 4} r="3" fill="none" stroke={INK} strokeWidth="1.8" />
      ))}

      {/* Fishing line + red/white bobber floating on water */}
      <line x1="236" y1="42" x2="236" y2="140" stroke="#64748b" strokeWidth="1.5" />
      <g className="vv-box vv-anim-float">
        <path d="M 226 146 A 10 10 0 0 1 246 146 Z" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <path d="M 226 146 A 10 10 0 0 0 246 146 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <line x1="236" y1="132" x2="236" y2="136" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  harness: () => (
    <VocabSvgCanvas bg="#f4f7fb">
      <GroundShadow cx={152} cy={172} rx={68} ry={7} opacity={0.11} />
      {/* Climbing rope from top + metal locking carabiner */}
      <line x1="152" y1="0" x2="152" y2="44" stroke="#f97316" strokeWidth="5.5" />
      <line x1="152" y1="0" x2="152" y2="44" stroke={INK} strokeWidth="1.5" strokeDasharray="4 4" />
      <rect x="143" y="42" width="18" height="28" rx="9" fill="none" stroke={INK} strokeWidth="8.2" />
      <rect x="143" y="42" width="18" height="28" rx="9" fill="none" stroke="#64748b" strokeWidth="4.2" />
      <rect x="158" y="50" width="5" height="10" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.5" />

      {/* Central belay loop */}
      <ellipse cx="152" cy="82" rx="10" ry="18" fill="none" stroke={INK} strokeWidth="8.5" />
      <ellipse cx="152" cy="82" rx="10" ry="18" fill="none" stroke="#ef4444" strokeWidth="4.4" />

      {/* Padded waistbelt */}
      <path
        d="M 94 74 C 94 62 210 62 210 74 L 208 90 C 208 98 96 98 96 90 Z"
        fill="#2563eb"
        stroke={INK}
        strokeWidth="2.5"
      />
      <rect x="102" y="76" width="100" height="10" rx="3" fill="#1e293b" />
      {/* Waist buckle */}
      <rect x="172" y="73" width="14" height="16" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2" />

      {/* Side gear loops */}
      <path d="M 96 84 Q 80 94 94 102" fill="none" stroke="#475569" strokeWidth="2.5" />
      <path d="M 208 84 Q 224 94 210 102" fill="none" stroke="#475569" strokeWidth="2.5" />

      {/* Riser straps connecting to twin padded leg loops */}
      <line x1="126" y1="92" x2="116" y2="124" stroke="#1e293b" strokeWidth="5" />
      <line x1="178" y1="92" x2="188" y2="124" stroke="#1e293b" strokeWidth="5" />
      <line x1="152" y1="98" x2="132" y2="124" stroke="#ef4444" strokeWidth="4" />
      <line x1="152" y1="98" x2="172" y2="124" stroke="#ef4444" strokeWidth="4" />

      {/* Left & Right padded leg loops */}
      <ellipse cx="116" cy="136" rx="30" ry="14" fill="none" stroke={INK} strokeWidth="11" />
      <ellipse cx="116" cy="136" rx="30" ry="14" fill="none" stroke="#2563eb" strokeWidth="6.5" />
      <ellipse cx="188" cy="136" rx="30" ry="14" fill="none" stroke={INK} strokeWidth="11" />
      <ellipse cx="188" cy="136" rx="30" ry="14" fill="none" stroke="#2563eb" strokeWidth="6.5" />
    </VocabSvgCanvas>
  ),

  helmet: () => (
    <VocabSvgCanvas bg="#f3f7fc">
      <GroundShadow cx={152} cy={166} rx={72} ry={8} opacity={0.13} />
      {/* Chinstrap + quick buckle */}
      <path
        d="M 112 114 L 134 152 L 166 152 L 184 118"
        fill="none"
        stroke="#334155"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <rect x="142" y="146" width="16" height="11" rx="3" fill="#ef4444" stroke={INK} strokeWidth="2" />

      {/* Protective dark foam inner liner */}
      <path d="M 80 106 Q 152 122 224 104 L 220 116 Q 152 132 84 116 Z" fill="#1e293b" stroke={INK} strokeWidth="2.2" />

      {/* Aerodynamic polycarbonate outer helmet shell */}
      <path
        d="M 76 106 C 74 54 112 32 158 34 C 198 36 228 62 228 104 Q 186 98 148 106 Q 112 114 76 106 Z"
        fill="#2563eb"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Front visor peak */}
      <path d="M 196 78 L 238 90 L 226 102 Z" fill="#1e40af" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Molded aerodynamic cooling vents */}
      <path d="M 110 66 Q 130 56 150 60 L 144 72 Q 124 70 110 66 Z" fill="#0f172a" stroke={INK} strokeWidth="1.8" />
      <path d="M 160 60 Q 182 60 198 70 L 190 80 Q 174 72 156 72 Z" fill="#0f172a" stroke={INK} strokeWidth="1.8" />
      <path d="M 128 44 Q 154 40 176 48 L 170 55 Q 150 49 130 52 Z" fill="#0f172a" stroke={INK} strokeWidth="1.6" />
      {/* Gloss arc */}
      <path d="M 98 58 Q 118 42 146 40" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  hook: () => (
    <VocabSvgCanvas bg="#eef6fc">
      <GroundShadow cx={154} cy={172} rx={52} ry={7} opacity={0.11} />
      {/* Tied fishing line at top */}
      <line x1="128" y1="0" x2="128" y2="30" stroke="#2563eb" strokeWidth="2.4" />

      {/* Gleaming J-shaped steel fishhook */}
      <path
        d="M 128 48 L 128 118 A 34 34 0 0 0 196 118 L 196 86"
        fill="none"
        stroke={INK}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 128 48 L 128 118 A 34 34 0 0 0 196 118 L 196 86"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      {/* Sharp point + inward barb */}
      <polygon
        points="196,68 202,90 194,88 184,98 191,82"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Top eye ring */}
      <circle cx="128" cy="39" r="9" fill="none" stroke={INK} strokeWidth="7.5" />
      <circle cx="128" cy="39" r="9" fill="none" stroke="#cbd5e1" strokeWidth="3.5" />

      {/* Metallic sparkle on needle point */}
      <StarFourPoint cx={206} cy={66} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  glove: () => (
    <VocabSvgCanvas bg="#f8f5f0">
      <GroundShadow cx={152} cy={168} rx={64} ry={8} opacity={0.12} />
      {/* Five-fingered leather baseball / sports glove */}
      <g>
        {/* Cross-laced webbing between thumb and index finger */}
        <path d="M 106 82 L 130 56 L 136 92 L 114 104 Z" fill="#92400e" stroke={INK} strokeWidth="2" />
        <line x1="110" y1="86" x2="132" y2="66" stroke="#fde68a" strokeWidth="2" />
        <line x1="114" y1="74" x2="134" y2="82" stroke="#fde68a" strokeWidth="2" />
        <line x1="116" y1="96" x2="134" y2="78" stroke="#fde68a" strokeWidth="2" />

        {/* Five distinct separated leather fingers + palm */}
        <path
          d="M 118 152 C 102 140 92 114 96 86 C 98 74 110 74 112 86 L 116 106 L 126 52 C 128 40 142 40 142 52 L 142 88 L 148 42 C 150 30 164 30 164 44 L 162 88 L 170 48 C 172 36 186 38 184 52 L 178 94 L 188 64 C 192 54 204 58 200 70 L 188 122 C 184 140 174 152 162 154 Z"
          fill="#d97706"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Cushioned palm pocket & wrist opening */}
        <ellipse cx="152" cy="116" rx="22" ry="18" fill="#b45309" stroke="#78350f" strokeWidth="1.8" strokeDasharray="3 3" />
        <rect x="118" y="144" width="48" height="14" rx="6" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  pads: () => {
    const renderPad = (cx, scale = 1) => (
      <g transform={`translate(${cx} 98) scale(${scale})`}>
        {/* Elastic velcro back straps */}
        <rect x="-36" y="-36" width="72" height="12" rx="4" fill="#0f172a" stroke={INK} strokeWidth="2" />
        <rect x="-36" y="24" width="72" height="12" rx="4" fill="#0f172a" stroke={INK} strokeWidth="2" />
        {/* Breathable cushioned neoprene sleeve */}
        <rect x="-30" y="-48" width="60" height="96" rx="22" fill="#334155" stroke={INK} strokeWidth="2.4" />
        {/* Contoured hard-shell protective cap */}
        <path
          d="M -22 -24 C -22 -36 22 -36 22 -24 L 24 20 C 24 34 -24 34 -24 20 Z"
          fill="#2563eb"
          stroke={INK}
          strokeWidth="2.4"
        />
        {/* Ridge & 4 corner rivets */}
        <path d="M -12 -18 L 12 -18 L 14 14 L -14 14 Z" fill="#3b82f6" opacity="0.6" />
        {[
          [-16, -22],
          [16, -22],
          [-16, 18],
          [16, 18],
        ].map(([rx, ry], idx) => (
          <circle key={idx} cx={rx} cy={ry} r="2.2" fill="#e2e8f0" stroke={INK} strokeWidth="1.2" />
        ))}
      </g>
    )
    return (
      <VocabSvgCanvas bg="#f3f7fb">
        <GroundShadow cx={152} cy={168} rx={86} ry={7} opacity={0.12} />
        {renderPad(104, 1)}
        {renderPad(202, 0.88)}
      </VocabSvgCanvas>
    )
  },

  equipment: () => (
    <VocabSvgCanvas bg="#f5f8fc">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} opacity={0.13} />
      {/* Equipment storage rack & gear collection */}
      {/* Tall bat & stick sticking out of rack */}
      <line x1="88" y1="110" x2="72" y2="36" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <line x1="88" y1="110" x2="72" y2="36" stroke="#d99b56" strokeWidth="4.2" strokeLinecap="round" />
      <ellipse cx="116" cy="54" rx="18" ry="22" fill="#ffffff" stroke="#2563eb" strokeWidth="4" />
      <ellipse cx="116" cy="54" rx="18" ry="22" fill="none" stroke={INK} strokeWidth="2" />
      <line x1="116" y1="76" x2="116" y2="110" stroke={INK} strokeWidth="3.5" />

      {/* Sports helmet on top shelf */}
      <path d="M 148 82 C 148 56 192 56 192 82 Z" fill="#ef4444" stroke={INK} strokeWidth="2.3" />
      <rect x="146" y="80" width="48" height="6" rx="3" fill="#1e293b" stroke={INK} strokeWidth="1.8" />

      {/* Orange training cones on side */}
      <polygon points="214,86 226,50 238,86" fill="#f97316" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="219" y1="70" x2="233" y2="70" stroke="#ffffff" strokeWidth="3" />
      <rect x="208" y="84" width="36" height="5" rx="2" fill="#ea580c" stroke={INK} strokeWidth="1.8" />

      {/* Wheeled metal equipment bin */}
      <rect x="58" y="88" width="188" height="64" rx="6" fill="#e2e8f0" stroke={INK} strokeWidth="2.5" />
      {/* Balls visible inside wire bin */}
      <circle cx="96" cy="122" r="18" fill="#f97316" stroke={INK} strokeWidth="2.1" />
      <path d="M 78 122 Q 96 114 114 122" stroke={INK} strokeWidth="1.6" fill="none" />
      <circle cx="144" cy="124" r="17" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <polygon points="144,116 151,121 148,129 140,129 137,121" fill="#2563eb" />
      <circle cx="192" cy="126" r="15" fill="#bef264" stroke={INK} strokeWidth="2.1" />

      {/* Front wire bars of bin + caster wheels */}
      {[84, 118, 152, 186, 220].map((bx) => (
        <line key={bx} x1={bx} y1="88" x2={bx} y2="152" stroke={INK} strokeWidth="2.2" />
      ))}
      <line x1="58" y1="118" x2="246" y2="118" stroke={INK} strokeWidth="2" />
      <circle cx="78" cy="160" r="7" fill="#334155" stroke={INK} strokeWidth="2" />
      <circle cx="226" cy="160" r="7" fill="#334155" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  uniform: () => (
    <VocabSvgCanvas bg="#f3f7fd">
      <GroundShadow cx={152} cy={174} rx={64} ry={7} opacity={0.11} />
      {/* Hanger hook */}
      <path d="M 152 14 A 6 6 0 1 1 158 20 L 152 24 L 152 30" fill="none" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />

      {/* Matching Team Jersey */}
      <path
        d="M 124 32 L 140 30 Q 152 42 164 30 L 180 32 L 208 50 L 196 68 L 180 58 L 180 102 L 124 102 L 124 58 L 108 68 L 96 50 Z"
        fill="#2563eb"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Jersey collar & sleeve trim */}
      <path d="M 138 30 Q 152 44 166 30" fill="none" stroke="#fbbf24" strokeWidth="3.2" />
      <line x1="101" y1="59" x2="113" y2="51" stroke="#fbbf24" strokeWidth="3.2" />
      <line x1="203" y1="59" x2="191" y2="51" stroke="#fbbf24" strokeWidth="3.2" />
      {/* Jersey number 10 (numeric only) */}
      <text x="152" y="78" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">
        10
      </text>

      {/* Matching Team Shorts */}
      <path
        d="M 124 108 L 180 108 L 186 142 L 156 142 L 152 124 L 148 142 L 118 142 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="124" y="108" width="56" height="6" fill="#2563eb" stroke={INK} strokeWidth="1.8" />
      <line x1="122" y1="114" x2="120" y2="142" stroke="#fbbf24" strokeWidth="3" />
      <line x1="182" y1="114" x2="184" y2="142" stroke="#fbbf24" strokeWidth="3" />

      {/* Matching Striped Team Socks */}
      {[134, 170].map((sx, idx) => (
        <g key={sx}>
          <path
            d={`M ${sx - 6} 148 L ${sx + 6} 148 L ${sx + 6} 166 L ${sx + (idx === 0 ? -12 : 12)} 168 L ${sx - 6} 166 Z`}
            fill="#2563eb"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1={sx - 5} y1="154" x2={sx + 5} y2="154" stroke="#fbbf24" strokeWidth="2.4" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Sports facilities and venues
     ======================================================================== */

  'boxing ring': () => (
    <VocabSvgCanvas bg="#172554">
      {/* Arena overhead spotlights */}
      <polygon points="88,0 132,0 184,116 44,116" fill="#60a5fa" opacity="0.14" />
      <polygon points="172,0 216,0 260,116 120,116" fill="#60a5fa" opacity="0.14" />

      {/* Raised ring apron skirt */}
      <polygon points="38,118 152,148 266,118 266,146 152,176 38,146" fill="#1e293b" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      {/* Blue canvas mat diamond */}
      <polygon points="152,88 266,118 152,148 38,118" fill="#3b82f6" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Back ropes (left-back & right-back) */}
      {[66, 78, 90].map((ry, i) => {
        const colors = ['#ef4444', '#ffffff', '#2563eb']
        return (
          <g key={`back-${ry}`}>
            <line x1="42" y1={ry + 24} x2="152" y2={ry - 4} stroke={colors[i]} strokeWidth="2.2" />
            <line x1="152" y1={ry - 4} x2="262" y2={ry + 24} stroke={colors[i]} strokeWidth="2.2" />
          </g>
        )
      })}

      {/* Back corner post + Left & Right corner posts */}
      <rect x="148" y="54" width="8" height="38" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <rect x="38" y="82" width="9" height="40" rx="2" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <rect x="257" y="82" width="9" height="40" rx="2" fill="#2563eb" stroke={INK} strokeWidth="2.2" />

      {/* Front ropes (left-front & right-front) */}
      {[90, 102, 114].map((ry, i) => {
        const colors = ['#ef4444', '#ffffff', '#2563eb']
        return (
          <g key={`front-${ry}`}>
            <line x1="45" y1={ry} x2="152" y2={ry + 28} stroke={colors[i]} strokeWidth="2.6" />
            <line x1="152" y1={ry + 28} x2="259" y2={ry} stroke={colors[i]} strokeWidth="2.6" />
          </g>
        )
      })}

      {/* Foreground center corner post */}
      <rect x="147" y="110" width="10" height="42" rx="2" fill="#f8fafc" stroke={INK} strokeWidth="2.3" />
    </VocabSvgCanvas>
  ),

  'field (sports)': () => (
    <VocabSvgCanvas bg="#dbeafe">
      <SunWithRays cx={256} cy={38} r={16} rayLen={6} />
      {/* Distant treeline */}
      <path d="M 0 88 Q 76 76 152 86 T 304 84 L 304 96 L 0 96 Z" fill="#15803d" />

      {/* Lush green American athletic / yard-line sports field */}
      <rect x="0" y="92" width="304" height="100" fill="#22c55e" />
      <polygon points="44,92 260,92 296,192 8,192" fill="#16a34a" stroke="#ffffff" strokeWidth="2.5" />

      {/* Perspective white yard lines */}
      {[110, 130, 154, 180].map((ly) => {
        const t = (ly - 92) / 100
        const lx = 44 - t * 36
        const rx = 260 + t * 36
        return <line key={ly} x1={lx} y1={ly} x2={rx} y2={ly} stroke="#ffffff" strokeWidth="2" opacity="0.9" />
      })}

      {/* Tall yellow Y-shaped sports field goalpost */}
      <line x1="152" y1="68" x2="152" y2="96" stroke="#eab308" strokeWidth="4.5" strokeLinecap="round" />
      <path
        d="M 128 30 L 128 68 L 176 68 L 176 30"
        fill="none"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 128 30 L 128 68 L 176 68 L 176 30"
        fill="none"
        stroke="#facc15"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'golf course': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SunWithRays cx={60} cy={42} r={17} rayLen={6} />
      {/* Rolling green fairways */}
      <path d="M 0 96 Q 92 70 190 92 T 304 84 L 304 192 L 0 192 Z" fill="#4ade80" />
      <path d="M 0 124 Q 108 98 216 122 T 304 116 L 304 192 L 0 192 Z" fill="#22c55e" />

      {/* Water hazard pond (left) & golden sand bunker (front-right) */}
      <ellipse cx="68" cy="152" rx="44" ry="15" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
      <path
        d="M 206 148 C 224 138 266 140 272 154 C 276 164 236 170 212 162 C 198 158 196 152 206 148 Z"
        fill="#fde68a"
        stroke="#d97706"
        strokeWidth="2"
      />

      {/* Smooth manicured putting green + cup + fluttering red pin flag */}
      <ellipse cx="182" cy="118" rx="58" ry="20" fill="#86efac" stroke="#16a34a" strokeWidth="2" />
      <ellipse cx="186" cy="118" rx="6" ry="2.6" fill="#1e293b" />
      <line x1="186" y1="118" x2="186" y2="54" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
      <line x1="186" y1="118" x2="186" y2="54" stroke="#f8fafc" strokeWidth="2.4" strokeLinecap="round" />
      <g className="vv-box vv-anim-wave">
        <polygon points="186,54 220,64 186,74" fill="#ef4444" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'ice rink': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={166} rx={118} ry={8} opacity={0.12} />
      {/* Dasher board exterior wall */}
      <rect x="28" y="40" width="248" height="118" rx="34" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      {/* Plexiglass top rim */}
      <rect x="34" y="28" width="236" height="114" rx="32" fill="#bae6fd" opacity="0.28" stroke="#93c5fd" strokeWidth="1.8" />

      {/* Glossy ice surface with hockey rink lines & circles */}
      <rect x="38" y="48" width="228" height="102" rx="28" fill="#e0f2fe" stroke="#eab308" strokeWidth="3" />
      {/* Blue lines & red center line */}
      <line x1="114" y1="49" x2="114" y2="149" stroke="#2563eb" strokeWidth="2.8" />
      <line x1="190" y1="49" x2="190" y2="149" stroke="#2563eb" strokeWidth="2.8" />
      <line x1="152" y1="49" x2="152" y2="149" stroke="#ef4444" strokeWidth="3" />
      {/* Center & end-zone face-off circles */}
      <circle cx="152" cy="99" r="16" fill="none" stroke="#2563eb" strokeWidth="2" />
      <circle cx="76" cy="76" r="11" fill="none" stroke="#ef4444" strokeWidth="1.8" />
      <circle cx="76" cy="122" r="11" fill="none" stroke="#ef4444" strokeWidth="1.8" />
      <circle cx="228" cy="76" r="11" fill="none" stroke="#ef4444" strokeWidth="1.8" />
      <circle cx="228" cy="122" r="11" fill="none" stroke="#ef4444" strokeWidth="1.8" />

      {/* Diagonal ice shine & frosty sparkles */}
      <line x1="88" y1="136" x2="134" y2="62" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      <StarFourPoint cx={182} cy={70} r={6} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'pitch (sports)': (uid) => (
    <VocabSvgCanvas bg="#eaf5ee">
      <defs>
        <clipPath id={`${uid}-pitch-clip`}>
          <polygon points="48,46 256,46 284,154 20,154" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={160} rx={124} ry={7} opacity={0.14} />

      {/* Two-tone mowed green soccer pitch */}
      <g clipPath={`url(#${uid}-pitch-clip)`}>
        <rect x="16" y="44" width="272" height="114" fill="#16a34a" />
        {[48, 100, 152, 204].map((sx) => (
          <polygon
            key={sx}
            points={`${sx},44 ${sx + 26},44 ${sx + 34},158 ${sx - 8},158`}
            fill="#22c55e"
          />
        ))}
      </g>
      {/* White pitch markings */}
      <polygon points="48,46 256,46 284,154 20,154" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinejoin="round" />
      <polygon points="48,46 256,46 284,154 20,154" fill="none" stroke={INK} strokeWidth="1.4" opacity="0.4" />
      {/* Halfway line & center circle */}
      <line x1="152" y1="46" x2="152" y2="154" stroke="#ffffff" strokeWidth="2.4" />
      <ellipse cx="152" cy="100" rx="26" ry="18" fill="none" stroke="#ffffff" strokeWidth="2.4" />
      <circle cx="152" cy="100" r="2.5" fill="#ffffff" />
      {/* Left & right penalty boxes */}
      <polygon points="40,70 76,70 68,128 27,128" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      <polygon points="264,70 228,70 236,128 277,128" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      {/* Left & right soccer goal frames */}
      <polyline points="35,84 26,84 21,110 31,110" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
      <polyline points="269,84 278,84 283,110 273,110" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'running track': () => (
    <VocabSvgCanvas bg="#eef6f1">
      <GroundShadow cx={152} cy={164} rx={124} ry={8} opacity={0.12} />
      {/* Outer oval terracotta athletics running track */}
      <rect x="22" y="36" width="260" height="122" rx="61" fill="#dc563e" stroke={INK} strokeWidth="2.6" />
      {/* Concentric white lane markings */}
      <rect x="34" y="48" width="236" height="98" rx="49" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      <rect x="46" y="60" width="212" height="74" rx="37" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      {/* Inner green turf infield */}
      <rect x="58" y="72" width="188" height="50" rx="25" fill="#22c55e" stroke="#ffffff" strokeWidth="2.4" />

      {/* Finish line & lane numbers (numeric only) */}
      <line x1="196" y1="122" x2="196" y2="158" stroke="#ffffff" strokeWidth="3.2" />
      <text x="184" y="132" fill="#ffffff" fontSize="8.5" fontWeight="800">1</text>
      <text x="184" y="144" fill="#ffffff" fontSize="8.5" fontWeight="800">2</text>
      <text x="184" y="155" fill="#ffffff" fontSize="8.5" fontWeight="800">3</text>
    </VocabSvgCanvas>
  ),

  'ski slope': () => (
    <VocabSvgCanvas bg="#cfe8ff">
      <SunWithRays cx={254} cy={38} r={16} rayLen={6} />
      {/* Distant snow-capped alpine mountains */}
      <polygon points="0,124 72,30 156,124" fill="#93c5fd" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="72,30 50,58 64,54 72,64 82,54 94,58" fill="#ffffff" />

      {/* Main sweeping white ski slope descending right */}
      <path d="M 64 40 L 118 40 Q 176 106 304 152 L 304 192 L 0 192 L 0 112 Z" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
      {/* Winding groomed ski run curves */}
      <path d="M 92 46 C 140 82 104 118 196 168" stroke="#dbeafe" strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M 92 46 C 140 82 104 118 196 168" stroke="#93c5fd" strokeWidth="2" strokeDasharray="6 6" fill="none" />

      {/* Slalom / slope marker flags */}
      <line x1="116" y1="88" x2="116" y2="108" stroke={INK} strokeWidth="2" />
      <polygon points="116,88 128,93 116,98" fill="#ef4444" />
      <line x1="158" y1="124" x2="158" y2="144" stroke={INK} strokeWidth="2" />
      <polygon points="158,124 170,129 158,134" fill="#2563eb" />

      {/* Evergreen pine trees flanking slope */}
      {[
        [38, 132, 1],
        [68, 152, 0.85],
        [258, 118, 0.9],
      ].map(([tx, ty, sc], idx) => (
        <g key={idx} transform={`translate(${tx} ${ty}) scale(${sc})`}>
          <rect x="-3" y="16" width="6" height="10" fill="#78350f" />
          <polygon points="0,-18 -16,16 16,16" fill="#15803d" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="0,-24 -12,2 12,2" fill="#16a34a" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      ))}

      {/* Chairlift cable & chair ascending */}
      <line x1="146" y1="22" x2="294" y2="96" stroke="#475569" strokeWidth="2" />
      <g className="vv-box vv-anim-float">
        <line x1="212" y1="55" x2="212" y2="70" stroke={INK} strokeWidth="2" />
        <path d="M 204 70 L 218 70 L 218 76" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  stadium: () => (
    <VocabSvgCanvas bg="#1e293b">
      {/* Four towering stadium floodlights with glowing beams */}
      {[52, 108, 196, 252].map((lx) => (
        <g key={lx}>
          <polygon points={`${lx},28 ${lx - 26},92 ${lx + 26},92`} fill="#fef08a" opacity="0.16" />
          <line x1={lx} y1="28" x2={lx} y2="68" stroke="#94a3b8" strokeWidth="3.2" />
          <rect x={lx - 10} y="18" width="20" height="11" rx="2" fill="#fef9c3" stroke={INK} strokeWidth="2" className="vv-box vv-anim-rays" />
        </g>
      ))}

      {/* Monumental elliptical stadium exterior facade */}
      <path
        d="M 24 94 L 24 140 C 24 166 280 166 280 140 L 280 94 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.5"
      />
      {/* Exterior colonnade arches */}
      {[46, 74, 102, 130, 158, 186, 214, 242].map((ax) => (
        <path key={ax} d={`M ${ax} 148 L ${ax} 124 A 8 8 0 0 1 ${ax + 16} 124 L ${ax + 16} 148 Z`} fill="#475569" />
      ))}

      {/* Tiered bowl spectator stands + glowing green turf inside */}
      <ellipse cx="152" cy="94" rx="128" ry="38" fill="#3b82f6" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="152" cy="96" rx="104" ry="29" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="1.6" />
      <ellipse cx="152" cy="100" rx="76" ry="19" fill="#22c55e" stroke="#ffffff" strokeWidth="2.2" />
      <line x1="152" y1="81" x2="152" y2="119" stroke="#ffffff" strokeWidth="1.8" />
      <ellipse cx="152" cy="100" rx="14" ry="6" fill="none" stroke="#ffffff" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'swimming pool': () => (
    <VocabSvgCanvas bg="#e8f4fc">
      {/* Tiled concrete deck */}
      <rect x="18" y="28" width="268" height="136" rx="12" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
      {/* Competition rectangular pool basin */}
      <rect x="38" y="46" width="228" height="100" rx="4" fill="#38bdf8" stroke={INK} strokeWidth="2.4" />

      {/* Submerged dark-blue T-lane lines */}
      {[68, 108, 148].map((ly, idx) => {
        const yPos = 66 + idx * 30
        return (
          <g key={ly}>
            <line x1="56" y1={yPos} x2="246" y2={yPos} stroke="#0369a1" strokeWidth="3.5" opacity="0.55" />
            <line x1="56" y1={yPos - 5} x2="56" y2={yPos + 5} stroke="#0369a1" strokeWidth="3.5" opacity="0.55" />
            <line x1="246" y1={yPos - 5} x2="246" y2={yPos + 5} stroke="#0369a1" strokeWidth="3.5" opacity="0.55" />
          </g>
        )
      })}

      {/* Floating red-and-white lane ropes */}
      {[81, 111].map((ry) => (
        <g key={ry}>
          <line x1="38" y1={ry} x2="266" y2={ry} stroke="#ffffff" strokeWidth="3.2" />
          <line x1="38" y1={ry} x2="266" y2={ry} stroke="#ef4444" strokeWidth="3.2" strokeDasharray="7 7" />
        </g>
      ))}

      {/* Starting blocks along left edge */}
      {[58, 88, 118].map((by) => (
        <rect key={by} x="24" y={by} width="14" height="16" rx="2" fill="#f8fafc" stroke={INK} strokeWidth="2" />
      ))}

      {/* Chrome pool ladder on top right */}
      <path d="M 232 34 L 232 54 M 248 34 L 248 54" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <path d="M 232 34 A 6 6 0 0 1 240 28 M 248 34 A 6 6 0 0 1 256 28" stroke="#64748b" strokeWidth="2.5" fill="none" />
    </VocabSvgCanvas>
  ),

  'tennis court': () => (
    <VocabSvgCanvas bg="#e6f4ea">
      {/* Green court apron surround */}
      <polygon points="36,36 268,36 292,162 12,162" fill="#16a34a" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      {/* Royal-blue inner hardcourt playing area */}
      <polygon points="56,48 248,48 268,148 36,148" fill="#2563eb" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Singles sidelines, service lines, and center service line */}
      <line x1="72" y1="48" x2="56" y2="148" stroke="#ffffff" strokeWidth="1.8" />
      <line x1="232" y1="48" x2="248" y2="148" stroke="#ffffff" strokeWidth="1.8" />
      <line x1="66" y1="72" x2="238" y2="72" stroke="#ffffff" strokeWidth="1.8" />
      <line x1="60" y1="122" x2="244" y2="122" stroke="#ffffff" strokeWidth="1.8" />
      <line x1="152" y1="72" x2="152" y2="122" stroke="#ffffff" strokeWidth="1.8" />

      {/* Stretched center tennis net across middle */}
      <rect x="44" y="88" width="216" height="10" fill="#0f172a" opacity="0.32" />
      <line x1="42" y1="84" x2="42" y2="100" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="262" y1="84" x2="262" y2="100" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="42" y1="86" x2="262" y2="86" stroke="#ffffff" strokeWidth="3.2" />
      <circle cx="192" cy="112" r="4.5" fill="#bef264" stroke={INK} strokeWidth="1.4" />
    </VocabSvgCanvas>
  ),

  court: () => (
    <VocabSvgCanvas bg="#f8efe2">
      {/* Polished maple hardwood indoor basketball court */}
      <polygon points="36,78 268,78 298,176 6,176" fill="#eab676" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Parquet plank lines */}
      {[102, 128, 154].map((py) => (
        <line key={py} x1="24" y1={py} x2="280" y2={py} stroke="#d99b56" strokeWidth="1.4" />
      ))}
      {/* Painted key, free-throw circle, and 3-point arc */}
      <polygon points="118,78 186,78 202,126 102,126" fill="#2563eb" stroke="#ffffff" strokeWidth="2.2" />
      <path d="M 102 126 A 50 16 0 0 0 202 126" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      <path d="M 56 78 C 52 146 252 146 248 78" fill="none" stroke="#ffffff" strokeWidth="2.4" />

      {/* Basketball hoop, glass backboard, and white net */}
      <rect x="148" y="48" width="8" height="32" fill="#475569" stroke={INK} strokeWidth="2" />
      <rect x="118" y="20" width="68" height="42" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="138" y="36" width="28" height="18" fill="none" stroke="#ef4444" strokeWidth="2.2" />
      <ellipse cx="152" cy="56" rx="13" ry="4" fill="none" stroke="#ea580c" strokeWidth="3" />
      <polygon points="140,56 164,56 159,74 145,74" fill="#ffffff" opacity="0.85" stroke="#94a3b8" strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  gym: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Gym wall mirror + rubberized gym mat floor */}
      <rect x="28" y="20" width="248" height="84" rx="6" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="2.4" />
      <line x1="62" y1="92" x2="108" y2="32" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      <line x1="82" y1="92" x2="118" y2="44" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <rect x="0" y="122" width="304" height="70" fill="#334155" />
      <line x1="0" y1="122" x2="304" y2="122" stroke={INK} strokeWidth="2.5" />

      {/* Squat / barbell rack (left-center) */}
      <line x1="88" y1="42" x2="88" y2="146" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <line x1="160" y1="42" x2="160" y2="146" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      {/* Loaded barbell across rack */}
      <line x1="48" y1="74" x2="200" y2="74" stroke="#64748b" strokeWidth="4.2" strokeLinecap="round" />
      {[58, 66, 182, 190].map((px, i) => (
        <rect
          key={px}
          x={px - 3}
          y={i === 1 || i === 2 ? 54 : 58}
          width="6"
          height={i === 1 || i === 2 ? 40 : 32}
          rx="2"
          fill="#1e293b"
          stroke={INK}
          strokeWidth="1.8"
        />
      ))}

      {/* Workout bench */}
      <path d="M 104 114 L 184 114" stroke="#2563eb" strokeWidth="9" strokeLinecap="round" />
      <line x1="116" y1="118" x2="112" y2="148" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="172" y1="118" x2="176" y2="148" stroke={INK} strokeWidth="4" strokeLinecap="round" />

      {/* Foreground hex dumbbell + kettlebell */}
      <g>
        <line x1="210" y1="154" x2="244" y2="154" stroke="#94a3b8" strokeWidth="4" />
        <polygon points="200,144 212,144 215,154 212,164 200,164 197,154" fill="#0f172a" stroke={INK} strokeWidth="2" />
        <polygon points="242,144 254,144 257,154 254,164 242,164 239,154" fill="#0f172a" stroke={INK} strokeWidth="2" />
      </g>
      <path d="M 52 142 A 8 8 0 1 1 68 142" fill="none" stroke={INK} strokeWidth="3.5" />
      <circle cx="60" cy="152" r="12" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  pool: () => (
    <VocabSvgCanvas bg="#f5efe6">
      {/* Warm stone patio deck */}
      <rect x="0" y="0" width="304" height="192" fill="#f5ead6" />
      {/* Freeform kidney-shaped leisure pool with coping border */}
      <path
        d="M 44 96 C 36 52 94 34 148 48 C 194 60 258 42 266 90 C 274 138 222 162 162 152 C 102 142 52 140 44 96 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="3"
      />
      <path
        d="M 54 96 C 48 60 98 44 148 56 C 190 66 248 52 256 90 C 262 130 216 150 162 142 C 108 134 60 132 54 96 Z"
        fill="#38bdf8"
        stroke="#0284c7"
        strokeWidth="2.2"
      />
      {/* Submerged entry steps on left */}
      <path d="M 58 84 A 24 24 0 0 1 82 118" fill="none" stroke="#bae6fd" strokeWidth="2.2" />
      <path d="M 56 92 A 16 16 0 0 1 72 116" fill="none" stroke="#bae6fd" strokeWidth="2.2" />

      {/* Gentle water ripples */}
      <path
        d="M 112 88 Q 142 80 172 88 T 228 88"
        stroke="#e0f2fe"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave"
      />
      <path
        d="M 104 114 Q 138 106 172 114 T 222 114"
        stroke="#bae6fd"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-wave-delay"
      />

      {/* Poolside sun umbrella top-right */}
      <circle cx="258" cy="36" r="22" fill="#f97316" stroke={INK} strokeWidth="2.2" />
      <path d="M 258 14 L 246 56 M 258 14 L 270 56" stroke="#fed7aa" strokeWidth="2" />
      <circle cx="258" cy="36" r="3" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
    </VocabSvgCanvas>
  ),

  rink: () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Indoor roller-skating rink with polished wood floor & barrier wall */}
      <ellipse cx="152" cy="112" rx="132" ry="56" fill="#4338ca" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="152" cy="118" rx="122" ry="48" fill="#eab676" stroke="#fde68a" strokeWidth="3" />
      {/* Center island barrier */}
      <ellipse cx="152" cy="118" rx="46" ry="17" fill="#312e81" stroke="#ffffff" strokeWidth="2.4" />
      {/* Skating track oval dashed line */}
      <ellipse cx="152" cy="118" rx="84" ry="32" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="8 6" opacity="0.8" />

      {/* Festive rink overhead disco / spotlight pools */}
      <ellipse cx="86" cy="118" rx="14" ry="6" fill="#f472b6" opacity="0.45" />
      <ellipse cx="218" cy="118" rx="14" ry="6" fill="#38bdf8" opacity="0.45" />
      <circle cx="152" cy="26" r="14" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <line x1="152" y1="0" x2="152" y2="12" stroke="#94a3b8" strokeWidth="2.5" />
      <StarFourPoint cx={124} cy={36} r={6} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={182} cy={32} r={5} fill="#38bdf8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  track: () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Horizon grass */}
      <rect x="0" y="72" width="304" height="120" fill="#4ade80" />

      {/* Converging perspective straightaway racing/sprint track */}
      <polygon points="116,72 188,72 288,192 16,192" fill="#dc563e" stroke="#ffffff" strokeWidth="3" />
      {/* Converging white lane dividers */}
      <line x1="140" y1="72" x2="106" y2="192" stroke="#ffffff" strokeWidth="2.4" />
      <line x1="164" y1="72" x2="198" y2="192" stroke="#ffffff" strokeWidth="2.4" />

      {/* Checkered finish arch spanning across track */}
      <rect x="98" y="34" width="8" height="58" rx="2" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <rect x="198" y="34" width="8" height="58" rx="2" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <rect x="96" y="28" width="112" height="18" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <rect x={100 + i * 15} y={i % 2 === 0 ? 29 : 37} width="8" height="8" fill={INK} />
        </g>
      ))}
      <line x1="94" y1="98" x2="210" y2="98" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="6 4" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Other sports terms and equipment
     ======================================================================== */

  gymnastics: () => (
    <VocabSvgCanvas bg="#f7f5fc">
      {/* Blue safety landing mat */}
      <rect x="28" y="156" width="248" height="16" rx="5" fill="#2563eb" stroke={INK} strokeWidth="2.2" />
      {/* Suede gymnastics balance beam + steel legs */}
      <path d="M 78 130 L 68 156 M 226 130 L 236 156" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
      <rect x="48" y="120" width="208" height="11" rx="3" fill="#d99b56" stroke={INK} strokeWidth="2.3" />

      {/* Poised gymnast performing a one-arm balance / split handstand on the beam */}
      <g>
        {/* Supporting arms down to beam */}
        <line x1="146" y1="90" x2="144" y2="120" stroke={INK} strokeWidth="8.2" strokeLinecap="round" />
        <line x1="158" y1="90" x2="160" y2="120" stroke={INK} strokeWidth="8.2" strokeLinecap="round" />
        <line x1="146" y1="90" x2="144" y2="120" stroke="#fbd3b4" strokeWidth="4.6" strokeLinecap="round" />
        <line x1="158" y1="90" x2="160" y2="120" stroke="#fbd3b4" strokeWidth="4.6" strokeLinecap="round" />
        {/* Leotard torso */}
        <path
          d="M 142 92 L 162 92 L 159 62 L 145 62 Z"
          fill="#9333ea"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Head + bun */}
        <circle cx="152" cy="102" r="8.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        <circle cx="152" cy="112" r="3.5" fill={INK} />
        {/* Graceful horizontal split legs in the air */}
        <path
          d="M 148 64 L 96 48 M 156 64 L 208 42"
          stroke={INK}
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <path
          d="M 148 64 L 96 48 M 156 64 L 208 42"
          stroke="#fbd3b4"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </g>
      <StarFourPoint cx={86} cy={38} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={220} cy={32} r={8} fill="#ec4899" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'ice skates': () => {
    const drawIceSkate = (tx, ty, accent) => (
      <g transform={`translate(${tx} ${ty})`}>
        {/* Blade stanchions + gleaming steel blade with front toe picks */}
        <rect x="-18" y="28" width="8" height="12" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
        <rect x="18" y="28" width="8" height="12" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
        <path
          d="M -28 40 L 38 40 C 46 40 50 34 48 28 L 44 31 L 47 34 L 42 36"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="-28" y1="40" x2="40" y2="40" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

        {/* Wooden heel & sole */}
        <rect x="-24" y="22" width="18" height="7" rx="1.5" fill="#78350f" stroke={INK} strokeWidth="1.8" />
        <path d="M -24 22 L 42 22 L 42 26 L -6 26 Z" fill="#78350f" stroke={INK} strokeWidth="1.8" />

        {/* High-ankle white figure skate boot */}
        <path
          d="M -22 -36 L 6 -36 L 8 -4 C 14 4 24 6 36 8 C 44 10 46 18 42 22 L -24 22 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M -22 6 Q -6 6 2 22" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        {/* Laces */}
        {[-26, -18, -10, -2].map((ly) => (
          <line key={ly} x1="0" y1={ly} x2="8" y2={ly} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        ))}
      </g>
    )
    return (
      <VocabSvgCanvas bg="#eef7ff">
        <GroundShadow cx={154} cy={162} rx={96} ry={7} opacity={0.12} />
        {drawIceSkate(104, 108, '#38bdf8')}
        {drawIceSkate(196, 114, '#2563eb')}
      </VocabSvgCanvas>
    )
  },

  'roller skates': () => {
    const drawRollerSkate = (tx, ty, bodyColor, wheelColor) => (
      <g transform={`translate(${tx} ${ty})`}>
        {/* Baseplate + trucks + front rubber toe-stopper */}
        <rect x="-24" y="22" width="62" height="6" rx="3" fill="#334155" stroke={INK} strokeWidth="2" />
        <polygon points="36,24 46,28 42,36 32,30" fill="#f59e0b" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

        {/* High-top retro roller skate boot */}
        <path
          d="M -22 -36 L 6 -36 L 8 -4 C 14 4 24 6 36 8 C 44 10 46 18 42 22 L -24 22 Z"
          fill={bodyColor}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Retro twin side stripes */}
        <line x1="-18" y1="-26" x2="-4" y2="14" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="-10" y1="-26" x2="4" y2="14" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" />
        {/* Laces */}
        {[-26, -18, -10, -2].map((ly) => (
          <line key={ly} x1="0" y1={ly} x2="9" y2={ly} stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        ))}

        {/* Quad urethane wheels */}
        {[-12, 24].map((wx) => (
          <g key={wx}>
            <circle cx={wx} cy="36" r="11" fill={wheelColor} stroke={INK} strokeWidth="2.3" />
            <circle cx={wx} cy="36" r="4" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          </g>
        ))}
      </g>
    )
    return (
      <VocabSvgCanvas bg="#f6f4fb">
        <GroundShadow cx={154} cy={166} rx={98} ry={8} opacity={0.13} />
        {drawRollerSkate(100, 108, '#2563eb', '#f43f5e')}
        {drawRollerSkate(196, 114, '#0d9488', '#f59e0b')}
      </VocabSvgCanvas>
    )
  },

  sports: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} opacity={0.13} />

      {/* Crossed bat & racket behind */}
      <g transform="rotate(-32 152 96)">
        <rect x="76" y="92" width="152" height="8" rx="4" fill="#d99b56" stroke={INK} strokeWidth="2.2" />
      </g>
      <g transform="rotate(32 152 96)">
        <line x1="90" y1="96" x2="176" y2="96" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="200" cy="96" rx="22" ry="18" fill="#ffffff" stroke={INK} strokeWidth="7.4" />
        <ellipse cx="200" cy="96" rx="22" ry="18" fill="none" stroke="#2563eb" strokeWidth="3.6" />
      </g>

      {/* Golden championship trophy cup in center */}
      <path d="M 122 52 C 104 52 104 82 126 84" fill="none" stroke={INK} strokeWidth="8.4" />
      <path d="M 182 52 C 200 52 200 82 178 84" fill="none" stroke={INK} strokeWidth="8.4" />
      <path d="M 122 52 C 104 52 104 82 126 84" fill="none" stroke="#f59e0b" strokeWidth="4.4" />
      <path d="M 182 52 C 200 52 200 82 178 84" fill="none" stroke="#f59e0b" strokeWidth="4.4" />
      <path
        d="M 122 44 L 182 44 L 178 84 C 176 102 128 102 126 84 Z"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="146" y="98" width="12" height="24" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <rect x="130" y="122" width="44" height="14" rx="3" fill="#78350f" stroke={INK} strokeWidth="2.2" />

      {/* Orange basketball (left) & soccer ball (right) */}
      <circle cx="96" cy="134" r="22" fill="#f97316" stroke={INK} strokeWidth="2.4" />
      <path d="M 74 134 L 118 134 M 96 112 L 96 156" stroke={INK} strokeWidth="1.8" />
      <path d="M 82 118 Q 94 134 82 150 M 110 118 Q 98 134 110 150" stroke={INK} strokeWidth="1.8" fill="none" />

      <circle cx="208" cy="134" r="22" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <polygon points="208,124 217,131 214,141 202,141 199,131" fill="#2563eb" stroke={INK} strokeWidth="1.6" />

      <StarFourPoint cx={152} cy={24} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  stopwatch: () => (
    <VocabSvgCanvas bg="#f2f6fc">
      <GroundShadow cx={152} cy={172} rx={56} ry={7} opacity={0.12} />
      {/* Neck lanyard loop */}
      <path d="M 138 22 Q 152 -2 166 22" fill="none" stroke="#2563eb" strokeWidth="3.5" />
      <circle cx="152" cy="24" r="8" fill="none" stroke="#64748b" strokeWidth="3" />
      <circle cx="152" cy="24" r="8" fill="none" stroke={INK} strokeWidth="1.6" />

      {/* Top crown start/stop plunger + angled split-reset pusher */}
      <rect x="146" y="34" width="12" height="12" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
      <rect x="142" y="28" width="20" height="7" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
      <g transform="rotate(38 190 58)">
        <rect x="185" y="42" width="10" height="12" rx="2" fill="#ef4444" stroke={INK} strokeWidth="2" />
      </g>

      {/* Metallic stopwatch case & dial */}
      <circle cx="152" cy="104" r="56" fill="#cbd5e1" stroke={INK} strokeWidth="2.6" />
      <circle cx="152" cy="104" r="48" fill="#ffffff" stroke={INK} strokeWidth="2.2" />

      {/* Minute sub-dial at top */}
      <circle cx="152" cy="78" r="11" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="152" y1="78" x2="157" y2="72" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" />

      {/* 12 crisp timing tick marks */}
      {Array.from({ length: 12 }, (_, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180
        const major = i % 3 === 0
        const x1 = 152 + Math.cos(a) * (major ? 36 : 40)
        const y1 = 104 + Math.sin(a) * (major ? 36 : 40)
        const x2 = 152 + Math.cos(a) * 45
        const y2 = 104 + Math.sin(a) * 45
        return (
          <line
            key={i}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke={major ? INK : '#94a3b8'}
            strokeWidth={major ? 2.6 : 1.6}
            strokeLinecap="round"
          />
        )
      })}

      {/* Sweeping red stopwatch second hand */}
      <g className="vv-pivot vv-anim-clock-sec" style={{ transformOrigin: '152px 104px' }}>
        <line x1="152" y1="114" x2="152" y2="62" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <circle cx="152" cy="104" r="4.5" fill={INK} />
      <circle cx="152" cy="104" r="1.8" fill="#ffffff" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
