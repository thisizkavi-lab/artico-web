import React from 'react'
import {
  AnalogClockDial,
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
   Lesson 32: Drinking and eating (66 terms)
   viewBox="0 0 304 192" (center = 152, 96)
   ========================================================================== */

function SteamPlumes({ cx = 152, topY = 44, color = '#94a3b8' }) {
  return (
    <g>
      <path
        d={`M ${cx - 16} ${topY + 14} Q ${cx - 22} ${topY + 6} ${cx - 15} ${topY - 2} T ${cx - 16} ${topY - 16}`}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-steam"
      />
      <path
        d={`M ${cx} ${topY + 11} Q ${cx + 6} ${topY + 2} ${cx - 1} ${topY - 6} T ${cx + 1} ${topY - 20}`}
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-steam-2"
      />
      <path
        d={`M ${cx + 16} ${topY + 14} Q ${cx + 10} ${topY + 6} ${cx + 17} ${topY - 2} T ${cx + 15} ${topY - 16}`}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-steam"
      />
    </g>
  )
}

function CitrusWheel({ cx, cy, r = 16, rind = '#eab308', pith = '#fef9c3', flesh = '#fde047' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={rind} {...ST_THIN} />
      <circle cx={cx} cy={cy} r={r - 2.6} fill={pith} />
      <circle cx={cx} cy={cy} r={r - 4.5} fill={flesh} />
      {[0, 60, 120].map((deg) => (
        <line
          key={deg}
          x1={cx}
          y1={cy - (r - 4.5)}
          x2={cx}
          y2={cy + (r - 4.5)}
          stroke={pith}
          strokeWidth="1.5"
          transform={`rotate(${deg} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r="2.2" fill={pith} />
    </g>
  )
}

function IceCube({ x, y, size = 18, rotate = 0 }) {
  return (
    <g transform={`rotate(${rotate} ${x + size / 2} ${y + size / 2})`}>
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        rx="4"
        fill="#e0f2fe"
        fillOpacity="0.88"
        stroke="#38bdf8"
        strokeWidth="1.7"
      />
      <path
        d={`M ${x + 4} ${y + 8} L ${x + 4} ${y + 4} L ${x + 10} ${y + 4}`}
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Drinks (17 terms)
     ======================================================================== */

  'beer': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <linearGradient id={`${uid}-beer`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <GroundShadow cx={146} cy={166} rx={58} ry={9} />
      {/* Sturdy glass handle */}
      <path
        d="M 184 74 H 204 C 216 74 222 82 222 94 V 122 C 222 134 216 142 204 142 H 184"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 184 74 H 204 C 216 74 222 82 222 94 V 122 C 222 134 216 142 204 142 H 184"
        fill="none"
        {...ST}
      />
      {/* Glass mug body */}
      <rect x="102" y="54" width="84" height="106" rx="10" fill="#f8fafc" {...ST} />
      <rect x="108" y="62" width="72" height="88" rx="6" fill={`url(#${uid}-beer)`} />
      {/* Vertical stein flutes */}
      {[124, 144, 164].map((fx) => (
        <rect key={fx} x={fx - 5} y="74" width="10" height="68" rx="5" fill="#fef3c7" opacity="0.28" />
      ))}
      {/* Rising carbonation bubbles */}
      <g className="vv-box vv-anim-slide-up">
        <circle cx="126" cy="132" r="2.6" fill="#fef9c3" opacity="0.85" />
        <circle cx="148" cy="118" r="3.2" fill="#fef9c3" opacity="0.85" />
        <circle cx="162" cy="138" r="2.3" fill="#fef9c3" opacity="0.85" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="136" cy="96" r="2.8" fill="#ffffff" opacity="0.8" />
        <circle cx="158" cy="104" r="2.2" fill="#ffffff" opacity="0.8" />
      </g>
      {/* Heavy glass base */}
      <line x1="104" y1="150" x2="184" y2="150" {...ST_THIN} />
      {/* Pillowy white foam head */}
      <path
        d="M 98 62 C 94 48 106 38 118 42 C 124 30 144 28 152 38 C 162 28 180 32 182 44 C 192 44 194 58 186 64 Z"
        fill="#ffffff"
        {...ST}
      />
      <path
        d="M 116 62 V 76 A 5 5 0 0 0 126 76 V 62"
        fill="#ffffff"
        {...ST_THIN}
      />
      <circle cx="121" cy="84" r="3.2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" className="vv-anim-drip" />
      <path d="M 114 48 Q 124 42 134 47" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'coffee': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={154} cy={162} rx={76} ry={10} />
      <SteamPlumes cx={154} topY={42} color="#a8a29e" />
      {/* Ceramic saucer */}
      <ellipse cx="154" cy="148" rx="68" ry="15" fill="#f1f5f9" {...ST} />
      <ellipse cx="154" cy="146" rx="44" ry="8" fill="#cbd5e1" />
      {/* Cup handle */}
      <path
        d="M 198 92 C 222 92 224 126 196 128"
        fill="none"
        stroke="#ffffff"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M 198 88 C 226 88 228 130 194 132" fill="none" {...ST} />
      <path d="M 198 96 C 214 96 215 120 196 122" fill="none" {...ST_THIN} />
      {/* Warm ceramic coffee cup */}
      <path
        d="M 104 80 H 204 C 204 124 186 146 154 146 C 122 146 104 124 104 80 Z"
        fill="#ffffff"
        {...ST}
      />
      <ellipse cx="154" cy="80" rx="50" ry="14" fill="#e2e8f0" {...ST} />
      <ellipse cx="154" cy="81" rx="44" ry="10.5" fill="#451a03" />
      {/* Latte crema heart */}
      <path
        d="M 154 87 C 142 82 142 75 149 75 C 152 75 154 77 154 79 C 154 77 156 75 159 75 C 166 75 166 82 154 87 Z"
        fill="#fde68a"
      />
      {/* Two roasted coffee beans at left */}
      <g transform="translate(68 144) rotate(-24)">
        <ellipse cx="0" cy="0" rx="11" ry="7.5" fill="#78350f" {...ST_THIN} />
        <path d="M -9 0 Q 0 -3 9 0" stroke="#1e2f47" strokeWidth="1.6" fill="none" />
      </g>
      <g transform="translate(88 154) rotate(18)">
        <ellipse cx="0" cy="0" rx="10" ry="7" fill="#5c2d16" {...ST_THIN} />
        <path d="M -8 0 Q 0 3 8 0" stroke="#1e2f47" strokeWidth="1.6" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'cola': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={152} cy={166} rx={76} ry={9} />
      {/* Contoured glass cola bottle on left */}
      <g>
        <rect x="97" y="28" width="18" height="7" rx="3" fill="#dc2626" {...ST_THIN} />
        <path
          d="M 99 35 L 97 62 C 88 76 86 90 91 108 C 94 120 88 136 90 158 H 122 C 124 136 118 120 121 108 C 126 90 124 76 115 62 L 113 35 Z"
          fill="#e0f2fe"
          {...ST}
        />
        <path
          d="M 93 68 H 119 C 123 82 122 94 118 108 C 115 120 121 136 119 155 H 93 C 91 136 97 120 94 108 C 90 94 89 82 93 68 Z"
          fill="#3b1806"
        />
        {/* Iconic crimson & white wave band (no text) */}
        <path d="M 89 88 H 123 L 121 106 H 91 Z" fill="#dc2626" {...ST_THIN} />
        <path d="M 91 98 Q 106 91 121 98" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M 95 72 V 84" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      </g>
      {/* Fizzy cola glass with ice & striped straw on right */}
      <g>
        <path d="M 192 66 L 204 28 L 218 32" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 192 66 L 204 28 L 218 32" fill="none" stroke="#ffffff" strokeWidth="5" strokeDasharray="5 6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 152 60 L 160 158 H 208 L 216 60 Z" fill="#f8fafc" {...ST} />
        <path d="M 155 72 L 162 154 H 206 L 213 72 Z" fill="#451a03" />
        <IceCube x={163} y={76} size={16} rotate={-10} />
        <IceCube x={185} y={80} size={16} rotate={14} />
        <g className="vv-box vv-anim-slide-up">
          <circle cx="172" cy="134" r="2.4" fill="#fde68a" opacity="0.85" />
          <circle cx="188" cy="120" r="3" fill="#fde68a" opacity="0.85" />
          <circle cx="196" cy="140" r="2.2" fill="#fde68a" opacity="0.85" />
        </g>
        <path d="M 160 76 L 165 144" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'energy drink': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={166} rx={54} ry={8} />
      {/* Pulsing electric energy aura */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 98px' }}>
        <circle cx="152" cy="98" r="64" fill="none" stroke="#84cc16" strokeWidth="2" strokeDasharray="8 8" opacity="0.65" />
        <path d="M 78 68 L 92 76 M 226 68 L 212 76 M 74 122 L 90 116 M 230 122 L 214 116" stroke="#eab308" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Slim tall aluminum energy can */}
      <path
        d="M 122 36 L 128 28 H 176 L 182 36 V 154 L 176 160 H 128 L 122 154 Z"
        fill="#0f172a"
        {...ST}
      />
      {/* Diagonal neon lime racing stripes */}
      <path d="M 123 54 L 181 42 V 56 L 123 68 Z" fill="#22c55e" />
      <path d="M 123 138 L 181 126 V 136 L 123 148 Z" fill="#22c55e" />
      {/* Metallic top rim & lime pull tab */}
      <ellipse cx="152" cy="29" rx="24" ry="5" fill="#cbd5e1" {...ST_THIN} />
      <ellipse cx="156" cy="29" rx="6" ry="2.5" fill="#22c55e" stroke="#1e2f47" strokeWidth="1.3" />
      <path d="M 128 160 H 176" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      {/* High-voltage lightning bolt emblem */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 158 64 L 136 100 H 152 L 144 132 L 168 94 H 152 Z"
          fill="#facc15"
          stroke="#fef08a"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      <line x1="129" y1="40" x2="129" y2="150" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.22" />
      <StarFourPoint cx={96} cy={52} r={7} fill="#facc15" className="vv-anim-twinkle" />
      <StarFourPoint cx={210} cy={96} r={8} fill="#22c55e" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'herbal tea': () => (
    <VocabSvgCanvas bg="#f7fee7">
      <GroundShadow cx={154} cy={164} rx={84} ry={9} />
      <SteamPlumes cx={132} topY={42} color="#86efac" />
      {/* Glass teapot spout & handle */}
      <path
        d="M 88 106 C 70 100 66 84 58 80 L 66 74 C 76 78 82 92 94 96"
        fill="#ecfccb"
        {...ST}
      />
      <path
        d="M 174 88 C 196 88 198 130 172 134"
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M 174 88 C 196 88 198 130 172 134" fill="none" {...ST} />
      {/* Clear rounded glass teapot body */}
      <ellipse cx="132" cy="116" rx="46" ry="40" fill="#f8fafc" {...ST} />
      {/* Golden-green herbal infusion */}
      <path
        d="M 89 108 C 88 136 108 153 132 153 C 156 153 176 136 175 108 Q 154 113 132 108 Q 110 104 89 108 Z"
        fill="#d9f99d"
      />
      {/* Floating botanical herbs & chamomile flower inside */}
      <g className="vv-box vv-anim-float">
        <path d="M 118 128 C 108 120 112 108 124 114 C 128 122 122 130 118 128 Z" fill="#16a34a" {...ST_THIN} />
        <path d="M 124 128 C 134 118 144 120 138 132 C 132 136 126 132 124 128 Z" fill="#22c55e" {...ST_THIN} />
        {/* Chamomile blossom */}
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle
            key={a}
            cx={148 + Math.cos((a * Math.PI) / 180) * 6.5}
            cy={122 + Math.sin((a * Math.PI) / 180) * 6.5}
            r="3.6"
            fill="#ffffff"
          />
        ))}
        <circle cx="148" cy="122" r="4.2" fill="#facc15" stroke="#ca8a04" strokeWidth="1.2" />
      </g>
      {/* Glass lid */}
      <ellipse cx="132" cy="76" rx="24" ry="6" fill="#e2e8f0" {...ST} />
      <circle cx="132" cy="68" r="5.5" fill="#84cc16" {...ST_THIN} />
      {/* Matching herbal glass cup on right */}
      <path d="M 206 120 H 246 C 246 144 238 156 226 156 C 214 156 206 144 206 120 Z" fill="#f8fafc" {...ST} />
      <path d="M 209 128 H 243 C 242 144 235 153 226 153 C 217 153 210 144 209 128 Z" fill="#bef264" />
      <path d="M 246 126 C 256 126 256 144 244 146" fill="none" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'hot chocolate': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={148} cy={166} rx={62} ry={9} />
      <SteamPlumes cx={146} topY={38} color="#d6d3d1" />
      {/* Cozy mug handle */}
      <path d="M 192 84 C 218 84 218 132 192 134" fill="none" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
      <path d="M 192 84 C 218 84 218 132 192 134" fill="none" {...ST} />
      {/* Red winter ceramic mug */}
      <rect x="98" y="64" width="96" height="96" rx="16" fill="#ef4444" {...ST} />
      {/* White winter geometric zig-zag band */}
      <rect x="99" y="108" width="94" height="22" fill="#fee2e2" />
      <path
        d="M 102 119 L 114 111 L 126 127 L 138 111 L 150 127 L 162 111 L 174 127 L 186 111 L 191 118"
        fill="none"
        stroke="#dc2626"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Rich velvety cocoa surface */}
      <ellipse cx="146" cy="66" rx="48" ry="13" fill="#ffffff" {...ST} />
      <ellipse cx="146" cy="67" rx="42" ry="9.5" fill="#5c2d16" />
      {/* Cinnamon stick & chocolate square */}
      <path d="M 164 68 L 182 42 L 190 46 L 172 72 Z" fill="#9a3412" {...ST_THIN} />
      {/* Floating white mini marshmallows */}
      <g className="vv-box vv-anim-float">
        <rect x="118" y="55" width="16" height="13" rx="4" transform="rotate(-10 126 61)" fill="#ffffff" {...ST_THIN} />
        <rect x="138" y="58" width="17" height="13" rx="4" transform="rotate(8 146 64)" fill="#ffffff" {...ST_THIN} />
        <rect x="128" y="49" width="15" height="12" rx="4" transform="rotate(3 135 55)" fill="#fffbeb" {...ST_THIN} />
      </g>
      {/* Chocolate bar squares beside mug */}
      <g transform="translate(64 138) rotate(-14)">
        <rect x="0" y="0" width="28" height="22" rx="3" fill="#451a03" {...ST_THIN} />
        <line x1="14" y1="2" x2="14" y2="20" stroke="#78350f" strokeWidth="1.6" />
        <line x1="2" y1="11" x2="26" y2="11" stroke="#78350f" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'iced tea / ice tea': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={166} rx={52} ry={8} />
      {/* Bent drinking straw */}
      <path d="M 162 84 L 176 24 L 196 20" fill="none" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Lemon wedge perched on left rim */}
      <CitrusWheel cx={112} cy={52} r={18} />
      {/* Tall highball glass */}
      <path d="M 112 48 L 120 160 H 184 L 192 48 Z" fill="#f8fafc" {...ST} />
      {/* Translucent amber tea */}
      <path d="M 115 62 L 122 155 H 182 L 189 62 Z" fill="#d97706" fillOpacity="0.82" />
      <path d="M 115 62 Q 152 67 189 62" stroke="#fef3c7" strokeWidth="2" fill="none" />
      {/* Floating ice cubes inside */}
      <g className="vv-box vv-anim-float">
        <IceCube x={125} y={66} size={20} rotate={-12} />
        <IceCube x={154} y={70} size={20} rotate={15} />
        <IceCube x={138} y={94} size={19} rotate={6} />
      </g>
      {/* Fresh mint sprig on top */}
      <path d="M 148 56 C 140 44 148 34 158 42 C 160 50 154 56 148 56 Z" fill="#22c55e" {...ST_THIN} />
      <path d="M 154 58 C 164 46 174 48 168 58 C 162 62 156 60 154 58 Z" fill="#16a34a" {...ST_THIN} />
      {/* Cool condensation droplets on outside */}
      <circle cx="128" cy="128" r="2.3" fill="#bae6fd" stroke="#0284c7" strokeWidth="1" />
      <circle cx="172" cy="118" r="2.6" fill="#bae6fd" stroke="#0284c7" strokeWidth="1" />
      <circle cx="166" cy="142" r="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="1" />
      <line x1="124" y1="68" x2="128" y2="146" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.45" />
    </VocabSvgCanvas>
  ),

  'juice': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={166} rx={86} ry={9} />
      {/* Glass juice carafe on left */}
      <path d="M 82 96 C 66 96 66 132 84 134" fill="none" {...ST} />
      <path
        d="M 92 44 H 134 L 128 72 C 144 88 146 124 140 158 H 86 C 80 124 82 88 98 72 Z"
        fill="#f8fafc"
        {...ST}
      />
      <path
        d="M 94 78 H 132 C 141 96 141 128 136 154 H 90 C 85 128 85 96 94 78 Z"
        fill="#fb923c"
      />
      <ellipse cx="113" cy="44" rx="21" ry="5" fill="#e2e8f0" {...ST_THIN} />
      <path d="M 96 86 C 92 108 92 128 95 146" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.5" />
      {/* Filled juice tumbler in middle-right */}
      <path d="M 158 84 L 164 158 H 204 L 210 84 Z" fill="#f8fafc" {...ST} />
      <path d="M 161 96 L 166 154 H 202 L 207 96 Z" fill="#f97316" />
      {/* Fresh fruit group (red apple + halved orange) showing real fruit juice */}
      <circle cx="232" cy="138" r="20" fill="#ef4444" {...ST} />
      <path d="M 232 118 Q 234 110 240 108" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 234 114 Q 244 108 246 118 Q 238 120 234 114 Z" fill="#22c55e" {...ST_THIN} />
      <CitrusWheel cx={148} cy={148} r={16} rind="#ea580c" pith="#ffedd5" flesh="#fb923c" />
    </VocabSvgCanvas>
  ),

  'lemonade': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={166} rx={84} ry={9} />
      {/* Classic lemonade pitcher */}
      <path d="M 78 78 C 60 78 60 124 80 128" fill="none" {...ST} />
      <path
        d="M 82 48 L 76 42 H 148 L 154 158 H 84 Z"
        fill="#f8fafc"
        {...ST}
      />
      <path d="M 84 74 H 150 L 151 154 H 87 Z" fill="#fde047" />
      <CitrusWheel cx={116} cy={104} r={15} />
      <IceCube x={92} y={78} size={15} rotate={-8} />
      <IceCube x={126} y={80} size={15} rotate={12} />
      {/* Matching glass with yellow striped straw + whole lemon */}
      <line x1="206" y1="92" x2="218" y2="48" stroke="#eab308" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 176 86 L 182 158 H 220 L 226 86 Z" fill="#f8fafc" {...ST} />
      <path d="M 179 98 L 184 154 H 218 L 223 98 Z" fill="#fef08a" />
      {/* Whole fresh yellow lemon with leaf */}
      <g transform="translate(242 146) rotate(-12)">
        <path d="M -20 0 C -16 -14 16 -14 20 0 C 16 14 -16 14 -20 0 Z" fill="#facc15" {...ST} />
        <path d="M 8 -10 Q 18 -20 24 -10 Q 14 -4 8 -10 Z" fill="#22c55e" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'milkshake': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={168} rx={48} ry={8} />
      {/* Twin striped parlor straws */}
      <line x1="166" y1="62" x2="184" y2="20" stroke="#ec4899" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="166" y1="62" x2="184" y2="20" stroke="#ffffff" strokeWidth="5.5" strokeDasharray="4 5" strokeLinecap="round" />
      <line x1="174" y1="64" x2="196" y2="28" stroke="#3b82f6" strokeWidth="4.5" strokeLinecap="round" />
      {/* Pedestal fountain glass */}
      <ellipse cx="152" cy="162" rx="30" ry="6" fill="#e2e8f0" {...ST} />
      <path d="M 144 138 H 160 L 164 160 H 140 Z" fill="#e2e8f0" {...ST} />
      <path
        d="M 112 66 H 192 L 176 138 C 172 146 132 146 128 138 Z"
        fill="#fbcfe8"
        {...ST}
      />
      {/* Strawberry swirl stripes inside */}
      <path d="M 122 86 Q 152 96 182 84" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 128 112 Q 152 120 176 110" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Whipped cream dome swirl */}
      <path
        d="M 108 68 C 106 54 120 48 128 52 C 132 38 146 34 152 36 C 162 34 174 40 176 52 C 186 48 198 54 196 68 Z"
        fill="#ffffff"
        {...ST}
      />
      <path d="M 126 56 Q 152 62 178 56" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Colorful sprinkles */}
      <line x1="132" y1="50" x2="136" y2="48" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="164" y1="48" x2="168" y2="51" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="148" y1="54" x2="152" y2="52" stroke="#eab308" strokeWidth="2.4" strokeLinecap="round" />
      {/* Glossy red cherry on top */}
      <path d="M 152 30 Q 158 14 170 12" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <circle cx="150" cy="34" r="9" fill="#dc2626" {...ST_THIN} />
      <circle cx="147" cy="31" r="2.3" fill="#ffffff" opacity="0.8" />
    </VocabSvgCanvas>
  ),

  'orangeade': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={166} rx={54} ry={8} />
      {/* Curly straw */}
      <path
        d="M 164 68 L 172 34 A 8 8 0 1 1 184 42 L 194 22"
        fill="none"
        stroke="#ea580c"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Bright orange wheel on rim */}
      <CitrusWheel cx={114} cy={54} r={18} rind="#ea580c" pith="#ffedd5" flesh="#fb923c" />
      {/* Tall sparkling orangeade glass */}
      <path d="M 114 50 L 122 160 H 182 L 190 50 Z" fill="#f8fafc" {...ST} />
      <path d="M 117 64 L 124 155 H 180 L 187 64 Z" fill="#fb923c" />
      {/* Sweetened fizzy orangeade bubbles + sugar cube beside glass */}
      <g className="vv-box vv-anim-slide-up">
        <circle cx="136" cy="138" r="3" fill="#ffedd5" />
        <circle cx="152" cy="118" r="3.6" fill="#ffedd5" />
        <circle cx="168" cy="134" r="2.8" fill="#ffedd5" />
        <circle cx="144" cy="96" r="2.5" fill="#ffffff" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="162" cy="84" r="3.2" fill="#ffffff" />
        <circle cx="138" cy="74" r="2.2" fill="#ffffff" />
      </g>
      {/* Popping fizz sparkles above rim */}
      <StarFourPoint cx={148} cy={38} r={6} fill="#fb923c" className="vv-anim-twinkle" />
      <StarFourPoint cx={162} cy={46} r={4.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
      {/* Two white sugar cubes at base right showing sweetened orangeade */}
      <rect x="200" y="144" width="15" height="15" rx="3" fill="#ffffff" {...ST_THIN} />
      <rect x="213" y="147" width="14" height="14" rx="3" fill="#f1f5f9" {...ST_THIN} />
      <line x1="126" y1="70" x2="130" y2="148" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.5" />
    </VocabSvgCanvas>
  ),

  'smoothie': () => (
    <VocabSvgCanvas bg="#faf5ff">
      <GroundShadow cx={154} cy={166} rx={78} ry={9} />
      {/* Wide berry smoothie straw */}
      <line x1="152" y1="68" x2="160" y2="18" stroke="#ec4899" strokeWidth="7" strokeLinecap="round" />
      {/* Clear domed smoothie cup */}
      <path d="M 114 74 L 124 160 H 180 L 190 74 Z" fill="#d946ef" {...ST} />
      {/* Creamy blended berry-banana swirl layers */}
      <path d="M 117 98 Q 152 110 187 96 L 184 122 Q 152 132 120 122 Z" fill="#a855f7" />
      <path d="M 122 136 Q 152 146 182 136" stroke="#f5d0fe" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Clear dome lid */}
      <path d="M 110 74 A 42 36 0 0 1 194 74 Z" fill="#e0f2fe" fillOpacity="0.55" {...ST} />
      <rect x="108" y="71" width="88" height="6" rx="3" fill="#f8fafc" {...ST_THIN} />
      {/* Fresh banana slices, strawberry & blueberries beside cup */}
      <circle cx="88" cy="148" r="14" fill="#ef4444" {...ST_THIN} />
      <path d="M 82 136 L 88 140 L 94 136" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="106" cy="156" r="6.5" fill="#312e81" {...ST_THIN} />
      <circle cx="116" cy="158" r="5.5" fill="#4338ca" {...ST_THIN} />
      <circle cx="204" cy="152" r="11" fill="#fef08a" stroke="#eab308" strokeWidth="2" />
      <circle cx="218" cy="155" r="10" fill="#fef9c3" stroke="#eab308" strokeWidth="2" />
      <line x1="126" y1="84" x2="132" y2="150" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.45" />
    </VocabSvgCanvas>
  ),

  'soda': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={166} rx={76} ry={9} />
      {/* Classic pressurized soda siphon bottle on left */}
      <path d="M 106 32 H 122 V 48 H 106 Z" fill="#94a3b8" {...ST_THIN} />
      <path d="M 122 38 L 146 50" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
      <path d="M 98 36 L 84 48" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M 102 48 H 126 C 142 64 144 118 138 158 H 90 C 84 118 86 64 102 48 Z"
        fill="#38bdf8"
        {...ST}
      />
      {/* Wire mesh diamond pattern on soda siphon */}
      <path d="M 92 84 L 136 124 M 90 112 L 134 150 M 136 84 L 92 124 M 138 112 L 94 150" stroke="#bae6fd" strokeWidth="1.5" opacity="0.75" />
      {/* Jet of fizzy soda into clear tumbler on right */}
      <path d="M 146 50 Q 178 62 186 92" stroke="#7dd3fc" strokeWidth="3.5" strokeDasharray="5 4" strokeLinecap="round" fill="none" className="vv-anim-drip" />
      <path d="M 162 82 L 168 158 H 212 L 218 82 Z" fill="#f8fafc" {...ST} />
      <path d="M 165 94 L 170 154 H 210 L 215 94 Z" fill="#bae6fd" />
      <g className="vv-box vv-anim-slide-up">
        <circle cx="178" cy="140" r="3" fill="#ffffff" />
        <circle cx="192" cy="124" r="3.5" fill="#ffffff" />
        <circle cx="202" cy="142" r="2.5" fill="#ffffff" />
        <circle cx="184" cy="108" r="2.8" fill="#ffffff" />
      </g>
      <StarFourPoint cx={188} cy={72} r={6} fill="#38bdf8" className="vv-anim-twinkle" />
      <StarFourPoint cx={204} cy={76} r={5} fill="#0ea5e9" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'sports drink': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={166} rx={50} ry={8} />
      {/* Dynamic hydration speed lines */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="68" y1="78" x2="98" y2="78" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        <line x1="60" y1="98" x2="94" y2="98" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
        <line x1="72" y1="118" x2="100" y2="118" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Athletic push-pull sport squeeze cap */}
      <rect x="144" y="20" width="16" height="10" rx="3" fill="#f97316" {...ST_THIN} />
      <rect x="134" y="30" width="36" height="14" rx="4" fill="#1e2f47" {...ST_THIN} />
      {/* Ergonomic contoured grip bottle */}
      <path
        d="M 134 44 L 120 62 V 82 C 128 88 128 106 120 112 V 154 A 8 8 0 0 0 128 162 H 176 A 8 8 0 0 0 184 154 V 112 C 176 106 176 88 184 82 V 62 L 170 44 Z"
        fill="#e0f2fe"
        {...ST}
      />
      {/* Electric blue isotonic liquid */}
      <path
        d="M 124 66 H 180 V 81 C 173 88 173 106 180 113 V 154 H 124 V 113 C 131 106 131 88 124 81 Z"
        fill="#0284c7"
      />
      {/* Sport band with electrolyte droplet + plus symbol */}
      <rect x="126" y="84" width="52" height="28" rx="4" fill="#0f172a" />
      <path d="M 145 90 C 145 90 138 98 138 102 A 7 7 0 0 0 152 102 C 152 98 145 90 145 90 Z" fill="#38bdf8" />
      <path d="M 162 93 V 103 M 157 98 H 167" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
      <line x1="130" y1="68" x2="130" y2="148" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
    </VocabSvgCanvas>
  ),

  'tea': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={154} cy={164} rx={88} ry={9} />
      <SteamPlumes cx={210} topY={82} color="#94a3b8" />
      {/* Porcelain teapot on left */}
      <path d="M 78 108 C 60 100 58 82 50 78 L 58 72 C 68 78 72 92 84 96" fill="#ffffff" {...ST} />
      <path d="M 156 90 C 176 90 176 132 154 134" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
      <path d="M 156 90 C 176 90 176 132 154 134" fill="none" {...ST} />
      <ellipse cx="118" cy="116" rx="42" ry="38" fill="#ffffff" {...ST} />
      <path d="M 78 112 Q 118 120 158 112" stroke="#285bcc" strokeWidth="3" fill="none" />
      <ellipse cx="118" cy="78" rx="22" ry="6" fill="#dbeafe" {...ST} />
      <circle cx="118" cy="70" r="5" fill="#285bcc" {...ST_THIN} />
      {/* Porcelain teacup on saucer with tea-bag tag on right */}
      <ellipse cx="210" cy="154" rx="40" ry="8" fill="#e2e8f0" {...ST} />
      <path d="M 238 122 C 250 122 250 142 236 144" fill="none" {...ST} />
      <path d="M 182 114 H 238 C 238 140 226 152 210 152 C 194 152 182 140 182 114 Z" fill="#ffffff" {...ST} />
      <ellipse cx="210" cy="114" rx="28" ry="7" fill="#b45309" {...ST_THIN} />
      {/* Hanging tea-bag string & green paper tag */}
      <path d="M 200 115 Q 192 112 192 130" stroke="#1e2f47" strokeWidth="1.5" fill="none" />
      <path d="M 186 130 H 198 V 143 H 186 Z" fill="#16a34a" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'water': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={166} rx={52} ry={8} />
      {/* Falling pure water droplet */}
      <g className="vv-anim-drip">
        <path
          d="M 152 22 C 152 22 142 36 142 42 A 10 10 0 0 0 162 42 C 162 36 152 22 152 22 Z"
          fill="#38bdf8"
          {...ST_THIN}
        />
        <circle cx="149" cy="41" r="2.2" fill="#ffffff" opacity="0.85" />
      </g>
      {/* Crystal clear glass tumbler */}
      <path d="M 112 56 L 120 158 H 184 L 192 56 Z" fill="#ffffff" {...ST} />
      {/* Clean sky-blue water with gently waving meniscus */}
      <path d="M 115 80 Q 134 75 152 80 T 189 80 L 182 153 H 122 Z" fill="#7dd3fc" />
      <g className="vv-box vv-anim-wave">
        <path d="M 117 80 Q 135 74 152 80 T 187 80" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      {/* Surface ripple ellipse */}
      <ellipse cx="152" cy="80" rx="18" ry="4" fill="none" stroke="#ffffff" strokeWidth="1.6" opacity="0.85" />
      <line x1="124" y1="66" x2="129" y2="146" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      <line x1="120" y1="152" x2="184" y2="152" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'wine': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={166} rx={82} ry={9} />
      {/* Dark Bordeaux wine bottle on left */}
      <rect x="98" y="24" width="16" height="24" rx="2" fill="#9f1239" {...ST_THIN} />
      <path
        d="M 98 48 V 58 C 86 68 84 78 84 92 V 158 H 128 V 92 C 128 78 126 68 114 58 V 48 Z"
        fill="#14532d"
        {...ST}
      />
      <rect x="88" y="96" width="36" height="38" rx="3" fill="#fef3c7" {...ST_THIN} />
      <path d="M 95 110 H 117 M 98 118 H 114" stroke="#9f1239" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="91" y1="74" x2="91" y2="150" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" opacity="0.35" />
      {/* Stemmed crystal wine glass on right */}
      <ellipse cx="188" cy="158" rx="24" ry="5" fill="#f8fafc" {...ST} />
      <line x1="188" y1="122" x2="188" y2="158" stroke="#1e2f47" strokeWidth="3" />
      <path
        d="M 160 66 H 216 C 218 98 206 122 188 122 C 170 122 158 98 160 66 Z"
        fill="#f8fafc"
        {...ST}
      />
      {/* Deep ruby red wine */}
      <path
        d="M 162 88 Q 188 92 214 88 C 212 110 202 120 188 120 C 174 120 164 110 162 88 Z"
        fill="#9f1239"
      />
      <path d="M 167 74 C 166 90 170 104 176 112" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" fill="none" />
      {/* Small purple grape cluster at base */}
      {[
        [136, 150],
        [146, 148],
        [156, 151],
        [141, 157],
        [151, 157],
      ].map(([gx, gy], idx) => (
        <circle key={idx} cx={gx} cy={gy} r="6.5" fill="#7e22ce" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Containers (12 terms)
     ======================================================================== */

  'bag': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={166} rx={60} ry={9} />
      {/* Back twisted kraft handle */}
      <path d="M 132 54 C 132 28 164 28 164 54" fill="none" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
      {/* 3D brown kraft paper grocery bag */}
      <polygon points="102,52 178,52 184,158 96,158" fill="#d97706" {...ST} />
      {/* Side gusset panel */}
      <polygon points="178,52 204,44 208,148 184,158" fill="#b45309" {...ST} />
      <line x1="192" y1="48" x2="196" y2="153" stroke="#78350f" strokeWidth="1.8" />
      {/* Serrated kraft top edge */}
      <path
        d="M 102 52 L 110 48 L 118 52 L 126 48 L 134 52 L 142 48 L 150 52 L 158 48 L 166 52 L 174 48 L 178 52"
        fill="#fef3c7"
        {...ST_THIN}
      />
      {/* Front twisted kraft handle */}
      <path d="M 122 60 C 122 32 158 32 158 60" fill="none" stroke="#fef3c7" strokeWidth="5" strokeLinecap="round" />
      <path d="M 122 60 C 122 32 158 32 158 60" fill="none" {...ST_THIN} />
      <rect x="116" y="58" width="12" height="10" rx="2" fill="#f59e0b" {...ST_THIN} />
      <rect x="152" y="58" width="12" height="10" rx="2" fill="#f59e0b" {...ST_THIN} />
      {/* Bottom fold crease lines */}
      <path d="M 98 142 H 182" stroke="#92400e" strokeWidth="1.6" strokeDasharray="4 4" />
    </VocabSvgCanvas>
  ),

  'bottle': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={166} rx={42} ry={8} />
      {/* Screw cap & collar ring */}
      <rect x="140" y="20" width="24" height="12" rx="3" fill="#285bcc" {...ST} />
      <rect x="138" y="32" width="28" height="5" rx="2" fill="#93c5fd" {...ST_THIN} />
      {/* Narrow-neck clear glass bottle */}
      <path
        d="M 142 37 V 62 C 142 74 122 82 122 100 V 154 A 8 8 0 0 0 130 162 H 174 A 8 8 0 0 0 182 154 V 100 C 182 82 162 74 162 62 V 37 Z"
        fill="#e0f2fe"
        {...ST}
      />
      {/* Subtle glass thickness & punt at bottom */}
      <path d="M 128 160 Q 152 148 176 160" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.6" />
      {/* Crisp vertical specular highlights */}
      <path d="M 146 42 V 62 C 146 74 130 82 130 100 V 148" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.8" fill="none" />
      <line x1="173" y1="98" x2="173" y2="146" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
    </VocabSvgCanvas>
  ),

  'bowl (container)': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={160} rx={72} ry={10} />
      {/* Foot ring */}
      <rect x="118" y="146" width="68" height="10" rx="5" fill="#1d4ed8" {...ST} />
      {/* Hemispherical glazed ceramic bowl */}
      <path
        d="M 76 76 C 76 126 108 150 152 150 C 196 150 228 126 228 76 Z"
        fill="#3b82f6"
        {...ST}
      />
      {/* Decorative cream band around exterior */}
      <path d="M 81 94 Q 152 108 223 94 L 220 104 Q 152 118 84 104 Z" fill="#dbeafe" />
      {/* Wide open elliptical interior rim */}
      <ellipse cx="152" cy="76" rx="76" ry="20" fill="#f8fafc" {...ST} />
      <ellipse cx="152" cy="78" rx="68" ry="15" fill="#e2e8f0" />
      <path d="M 96 116 Q 112 134 134 140" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
    </VocabSvgCanvas>
  ),

  'box': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={164} rx={78} ry={10} />
      {/* Back open flaps */}
      <polygon points="94,74 152,52 138,34 80,56" fill="#fde68a" {...ST} />
      <polygon points="152,52 210,74 224,56 166,34" fill="#fcd34d" {...ST} />
      {/* Dark interior cavity */}
      <polygon points="94,74 152,52 210,74 152,96" fill="#78350f" {...ST} />
      {/* Left & right isometric cardboard faces */}
      <polygon points="94,74 152,96 152,156 94,134" fill="#d97706" {...ST} />
      <polygon points="152,96 210,74 210,134 152,156" fill="#b45309" {...ST} />
      {/* Front angled open flaps */}
      <polygon points="94,74 152,96 136,116 78,94" fill="#fbbf24" {...ST} />
      <polygon points="152,96 210,74 226,94 168,116" fill="#f59e0b" {...ST} />
    </VocabSvgCanvas>
  ),

  'can / tin (UK, for a can)': (uid) => (
    <VocabSvgCanvas bg="#f8fafc">
      <defs>
        <linearGradient id={`${uid}-tin`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="32%" stopColor="#f1f5f9" />
          <stop offset="68%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={164} rx={58} ry={9} />
      {/* Cylindrical ribbed metal tin */}
      <path
        d="M 104 48 V 148 A 48 12 0 0 0 200 148 V 48 Z"
        fill={`url(#${uid}-tin)`}
        {...ST}
      />
      {/* Structural horizontal tin ribs */}
      {[74, 94, 114, 134].map((ry) => (
        <path
          key={ry}
          d={`M 104 ${ry} A 48 10 0 0 0 200 ${ry}`}
          fill="none"
          stroke="#475569"
          strokeWidth="1.8"
        />
      ))}
      {/* Bottom seam rim */}
      <path d="M 102 148 A 50 13 0 0 0 202 148" fill="none" stroke="#1e2f47" strokeWidth="3.2" />
      {/* Recessed top lid with ring-pull tab */}
      <ellipse cx="152" cy="48" rx="48" ry="13" fill="#e2e8f0" {...ST} />
      <ellipse cx="152" cy="48" rx="41" ry="9.5" fill="#cbd5e1" {...ST_THIN} />
      <ellipse cx="160" cy="48" rx="14" ry="4.5" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 2" />
      {/* Ring-pull tab */}
      <rect x="136" y="44" width="18" height="8" rx="4" fill="#f8fafc" {...ST_THIN} />
      <circle cx="142" cy="48" r="2.2" fill="#64748b" />
      <circle cx="152" cy="48" r="2" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'carton': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={166} rx={56} ry={9} />
      {/* Top sealing ridge of gable-top carton */}
      <polygon points="116,26 172,26 172,38 116,38" fill="#dbeafe" {...ST} />
      {/* Slanted front roof gable */}
      <polygon points="104,64 160,64 172,38 116,38" fill="#ffffff" {...ST} />
      {/* Side triangular gable fold */}
      <polygon points="160,64 198,54 172,38" fill="#bfdbfe" {...ST} />
      <line x1="172" y1="38" x2="179" y2="59" {...ST_THIN} />
      {/* Screw spout cap on slanted roof */}
      <ellipse cx="136" cy="51" rx="10" ry="6" fill="#285bcc" {...ST_THIN} />
      <ellipse cx="136" cy="48" rx="10" ry="5" fill="#3b82f6" {...ST_THIN} />
      {/* Front & side carton panels */}
      <polygon points="104,64 160,64 160,160 104,160" fill="#ffffff" {...ST} />
      <polygon points="160,64 198,54 198,148 160,160" fill="#dbeafe" {...ST} />
      {/* Clean blue wave band around carton */}
      <polygon points="105,104 159,104 159,134 105,134" fill="#285bcc" />
      <polygon points="161,104 197,94 197,124 161,134" fill="#1d4ed8" />
    </VocabSvgCanvas>
  ),

  'containers': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={162} rx={114} ry={9} />
      {/* Shelf line */}
      <line x1="34" y1="154" x2="270" y2="154" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      {/* 1. Tall blue bottle */}
      <rect x="60" y="48" width="12" height="8" rx="2" fill="#285bcc" {...ST_THIN} />
      <path d="M 62 56 V 74 L 50 90 V 152 H 82 V 90 L 70 74 V 56 Z" fill="#bae6fd" {...ST} />
      {/* 2. Wide lidded food tub */}
      <rect x="94" y="106" width="58" height="46" rx="6" fill="#e0f2fe" {...ST} />
      <rect x="90" y="98" width="66" height="10" rx="4" fill="#ef4444" {...ST} />
      {/* 3. Clear glass jar with gold lid */}
      <rect x="168" y="76" width="38" height="10" rx="3" fill="#f59e0b" {...ST_THIN} />
      <rect x="164" y="86" width="46" height="66" rx="8" fill="#fef3c7" {...ST} />
      {/* 4. Ribbed metal tin */}
      <rect x="222" y="92" width="36" height="60" rx="4" fill="#cbd5e1" {...ST} />
      <line x1="222" y1="112" x2="258" y2="112" {...ST_THIN} />
      <line x1="222" y1="132" x2="258" y2="132" {...ST_THIN} />
      {/* Plural grouping bracket underneath */}
      <path d="M 48 164 V 170 H 256 V 164" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'flask': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={154} cy={166} rx={76} ry={9} />
      {/* Insulated stainless-steel vacuum thermos flask */}
      <rect x="118" y="34" width="32" height="14" rx="4" fill="#334155" {...ST} />
      <path
        d="M 118 48 L 106 66 V 154 A 8 8 0 0 0 114 162 H 154 A 8 8 0 0 0 162 154 V 66 L 150 48 Z"
        fill="#0d9488"
        {...ST}
      />
      {/* Brushed steel shoulder & bottom bands */}
      <path d="M 106 66 H 162 V 78 H 106 Z" fill="#cbd5e1" {...ST_THIN} />
      <path d="M 106 146 H 162 V 154 A 8 8 0 0 1 154 162 H 114 A 8 8 0 0 1 106 154 Z" fill="#cbd5e1" {...ST_THIN} />
      <line x1="115" y1="84" x2="115" y2="140" stroke="#99f6e4" strokeWidth="2.8" strokeLinecap="round" opacity="0.6" />
      {/* Detachable flask lid-cup sitting beside it */}
      <SteamPlumes cx={202} topY={100} color="#94a3b8" />
      <path d="M 224 128 C 236 128 236 148 224 150" fill="none" {...ST} />
      <path d="M 180 120 H 224 L 220 158 A 6 6 0 0 1 214 162 H 190 A 6 6 0 0 1 184 158 Z" fill="#cbd5e1" {...ST} />
      <rect x="181" y="120" width="42" height="8" fill="#0d9488" />
    </VocabSvgCanvas>
  ),

  'glass': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={166} rx={50} ry={8} />
      {/* Empty crystal-clear drinking glass focusing on transparent glass material */}
      <path
        d="M 110 44 L 120 158 H 184 L 194 44 Z"
        fill="#e0f2fe"
        fillOpacity="0.55"
        {...ST}
      />
      {/* Heavy solid glass bottom base */}
      <polygon points="119,144 185,144 184,158 120,158" fill="#bae6fd" {...ST_THIN} />
      {/* Elliptical rim showing rear curve */}
      <ellipse cx="152" cy="44" rx="42" ry="9" fill="#f8fafc" fillOpacity="0.7" {...ST} />
      {/* Diagonal glass specular reflection streaks */}
      <line x1="124" y1="62" x2="130" y2="136" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <line x1="134" y1="74" x2="138" y2="122" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      <line x1="178" y1="66" x2="174" y2="132" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      <StarFourPoint cx={192} cy={44} r={8} fill="#38bdf8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'hot drink container': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={166} rx={50} ry={8} />
      <SteamPlumes cx={166} topY={28} color="#94a3b8" />
      {/* Takeaway insulated paper cup body */}
      <polygon points="112,56 192,56 180,160 124,160" fill="#ffffff" {...ST} />
      {/* Corrugated kraft cardboard heat sleeve */}
      <polygon points="115,84 189,84 184,130 120,130" fill="#d97706" {...ST} />
      {[126, 138, 150, 162, 174].map((lx) => (
        <line key={lx} x1={lx} y1="86" x2={lx} y2="128" stroke="#92400e" strokeWidth="1.6" opacity="0.55" />
      ))}
      {/* Heat-wave emblem on sleeve */}
      <circle cx="152" cy="107" r="11" fill="#fef3c7" {...ST_THIN} />
      <path d="M 149 112 Q 147 107 151 104 T 149 99 M 155 112 Q 153 107 157 104 T 155 99" stroke="#dc2626" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* Snap-on white traveler sip lid */}
      <path d="M 108 48 H 196 L 192 40 H 112 Z" fill="#e2e8f0" {...ST} />
      <rect x="106" y="48" width="92" height="9" rx="4" fill="#f8fafc" {...ST} />
      <ellipse cx="168" cy="40" rx="6" ry="2.2" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'jar': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={166} rx={56} ry={9} />
      {/* Ridged brass screw-band lid */}
      <rect x="116" y="34" width="72" height="16" rx="4" fill="#f59e0b" {...ST} />
      {[126, 136, 146, 156, 166, 176].map((rx) => (
        <line key={rx} x1={rx} y1="36" x2={rx} y2="48" stroke="#b45309" strokeWidth="1.8" />
      ))}
      {/* Threaded wide-mouth glass Mason jar */}
      <rect x="120" y="50" width="64" height="8" fill="#bae6fd" {...ST_THIN} />
      <rect x="106" y="58" width="92" height="102" rx="16" fill="#e0f2fe" fillOpacity="0.7" {...ST} />
      {/* Embossed decorative glass frame on front */}
      <rect x="124" y="82" width="56" height="52" rx="8" fill="none" stroke="#7dd3fc" strokeWidth="2.2" />
      {/* Specular shine */}
      <path d="M 116 70 V 144" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <path d="M 116 152 H 188" stroke="#7dd3fc" strokeWidth="2.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'packet': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={166} rx={54} ry={8} />
      {/* Crimped foil/snack packet with sawtooth top & bottom heat seals */}
      <path
        d="M 106 36 L 114 42 L 122 36 L 130 42 L 138 36 L 146 42 L 154 36 L 162 42 L 170 36 L 178 42 L 186 36 L 194 42 L 198 36
           Q 206 96 198 156
           L 194 150 L 186 156 L 178 150 L 170 156 L 162 150 L 154 156 L 146 150 L 138 156 L 130 150 L 122 156 L 114 150 L 106 156
           Q 98 96 106 36 Z"
        fill="#fb7185"
        {...ST}
      />
      {/* Crimped top & bottom seal bands */}
      <rect x="105" y="42" width="94" height="8" fill="#e11d48" />
      <rect x="105" y="142" width="94" height="8" fill="#e11d48" />
      {/* Center graphic circle on packet (zero text) */}
      <circle cx="152" cy="96" r="24" fill="#fef3c7" {...ST_THIN} />
      <circle cx="146" cy="94" r="9" fill="#fbbf24" stroke="#d97706" strokeWidth="1.6" />
      <circle cx="160" cy="100" r="8" fill="#f59e0b" stroke="#d97706" strokeWidth="1.6" />
      {/* Tear notch indicator at top right */}
      <polygon points="200,56 192,60 200,64" fill="#1e2f47" />
      <path d="M 114 56 Q 110 96 114 136" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.5" fill="none" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Eating and drinking actions (10 terms)
     ======================================================================== */

  'bite': () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={172} cy={164} rx={58} ry={9} />
      {/* Stem & leaf of crisp red apple */}
      <path d="M 176 52 Q 180 34 190 30" stroke="#78350f" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 180 42 Q 198 32 204 46 Q 190 54 180 42 Z" fill="#22c55e" {...ST_THIN} />
      {/* Red apple with big scalloped bite cutout on left side */}
      <path
        d="M 138 68 C 148 50 166 48 176 56 C 186 48 214 50 222 78 C 230 108 214 154 186 156 C 178 156 176 150 172 150 C 168 150 164 156 154 156 C 142 156 132 146 128 132
           A 12 12 0 0 1 138 112 A 13 13 0 0 1 138 88 A 12 12 0 0 1 138 68 Z"
        fill="#ef4444"
        {...ST}
      />
      {/* Exposed cream apple flesh inside bite mark */}
      <path
        d="M 138 68 A 12 12 0 0 0 138 88 A 13 13 0 0 0 138 112 A 12 12 0 0 0 128 132 C 144 128 150 112 150 98 C 150 84 146 72 138 68 Z"
        fill="#fef9c3"
        {...ST_THIN}
      />
      {/* Chomping upper & lower teeth snapping left of the bite */}
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '78px 100px' }}>
        <path d="M 64 78 Q 92 70 116 84 L 110 94 L 98 92 L 86 92 L 74 90 Z" fill="#ffffff" {...ST} />
        <path d="M 64 78 Q 90 64 118 82" stroke="#f43f5e" strokeWidth="7" strokeLinecap="round" fill="none" />
      </g>
      <path d="M 66 122 Q 92 130 116 116 L 110 106 L 98 108 L 86 108 L 74 110 Z" fill="#ffffff" {...ST} />
      <path d="M 66 122 Q 90 136 118 118" stroke="#f43f5e" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* Tiny crisp juice bursts */}
      <line x1="120" y1="68" x2="112" y2="60" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="118" y1="134" x2="108" y2="142" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'chew': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={148} cy={166} rx={68} ry={9} />
      {/* Friendly character head munching */}
      <path d="M 110 156 C 110 134 186 134 186 156 Z" fill="#3b82f6" {...ST} />
      <circle cx="148" cy="92" r="44" fill="#fbd3b4" {...ST} />
      {/* Hair */}
      <path d="M 104 86 C 104 52 132 42 158 46 C 180 50 192 66 192 86 C 180 72 162 66 140 68 C 122 70 112 78 104 86 Z" fill="#78350f" {...ST} />
      {/* Happy closed munching eyes */}
      <path d="M 126 88 Q 133 82 140 88" fill="none" {...ST} />
      <path d="M 156 88 Q 163 82 170 88" fill="none" {...ST} />
      {/* Puffed full cheek pulsing while chewing */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="176" cy="108" r="16" fill="#f8be96" {...ST} />
        <path d="M 138 112 Q 154 118 166 108" fill="none" {...ST} />
      </g>
      {/* Rhythmic jaw motion arcs around cheek */}
      <g className="vv-box vv-anim-bounce">
        <path d="M 200 94 A 22 22 0 0 1 200 124" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <path d="M 208 98 A 26 26 0 0 1 208 120" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Half-eaten cracker beside */}
      <circle cx="80" cy="134" r="16" fill="#fcd34d" {...ST_THIN} />
      <circle cx="75" cy="130" r="1.8" fill="#b45309" />
      <circle cx="84" cy="138" r="1.8" fill="#b45309" />
    </VocabSvgCanvas>
  ),

  'dine': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      {/* Warm restaurant tablecloth */}
      <rect x="28" y="136" width="248" height="38" rx="8" fill="#ffffff" {...ST} />
      <path d="M 28 148 Q 58 158 90 148 T 152 148 T 214 148 T 276 148" fill="none" stroke="#cbd5e1" strokeWidth="2" />
      {/* Glowing candlestick on left */}
      <rect x="64" y="128" width="24" height="8" rx="3" fill="#f59e0b" {...ST_THIN} />
      <rect x="72" y="88" width="8" height="40" fill="#fef9c3" {...ST_THIN} />
      <circle cx="76" cy="76" r="18" fill="#fde047" opacity="0.32" />
      <g className="vv-box vv-anim-flame">
        <path d="M 76 64 C 70 72 70 82 76 85 C 82 82 82 72 76 64 Z" fill="#f97316" stroke="#ea580c" strokeWidth="1.4" />
      </g>
      {/* Fine-dining silver cloche & porcelain plate */}
      <ellipse cx="154" cy="134" rx="52" ry="8" fill="#f1f5f9" {...ST} />
      <path d="M 110 130 A 44 40 0 0 1 198 130 Z" fill="#cbd5e1" {...ST} />
      <path d="M 122 122 A 34 30 0 0 1 150 96" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
      <circle cx="154" cy="86" r="5" fill="#94a3b8" {...ST_THIN} />
      {/* Stemmed red wine glass on right */}
      <ellipse cx="230" cy="134" rx="14" ry="3.5" fill="#f8fafc" {...ST_THIN} />
      <line x1="230" y1="110" x2="230" y2="134" {...ST_THIN} />
      <path d="M 216 78 H 244 C 244 98 238 110 230 110 C 222 110 216 98 216 78 Z" fill="#f8fafc" {...ST_THIN} />
      <path d="M 218 92 H 242 C 241 104 236 109 230 109 C 224 109 219 104 218 92 Z" fill="#be123c" />
      <StarFourPoint cx={188} cy={68} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'drink': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={136} cy={166} rx={72} ry={9} />
      {/* Clean side-profile person */}
      <path d="M 72 162 C 74 134 134 134 138 162 Z" fill="#285bcc" {...ST} />
      <path
        d="M 80 78 C 80 50 118 46 134 64 L 144 82 L 136 88 L 138 98 L 128 104 L 134 114 C 130 126 112 130 96 126 C 84 122 80 102 80 78 Z"
        fill="#fbd3b4"
        {...ST}
      />
      <path d="M 78 84 C 76 52 108 42 132 58 C 118 58 98 66 88 86 Z" fill="#1e2f47" />
      <circle cx="120" cy="76" r="2.6" fill="#1e2f47" />
      {/* Tilted glass tipping smoothly toward lips */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '142px 98px' }}>
        <g transform="rotate(-52 170 96)">
          <path d="M 152 68 L 158 124 H 188 L 194 68 Z" fill="#f8fafc" {...ST} />
          <path d="M 155 82 L 160 120 H 186 L 191 82 Z" fill="#38bdf8" />
        </g>
      </g>
      <DirectionArrow x1={218} y1={72} x2={188} y2={84} color="#0284c7" width={2.8} head={7} />
    </VocabSvgCanvas>
  ),

  'eat': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={166} rx={86} ry={9} />
      {/* Open-mouth side profile on left */}
      <path d="M 62 160 C 64 134 122 134 126 160 Z" fill="#16a34a" {...ST} />
      <path
        d="M 68 74 C 68 46 108 44 124 62 L 134 78 L 124 84 L 132 90 C 118 92 114 108 130 110 L 122 122 C 106 128 72 118 68 74 Z"
        fill="#fbd3b4"
        {...ST}
      />
      <path d="M 132 90 C 118 92 114 108 130 110 Z" fill="#9f1239" {...ST_THIN} />
      <path d="M 66 80 C 64 48 98 38 122 56 C 106 56 86 64 76 82 Z" fill="#78350f" {...ST_THIN} />
      <circle cx="110" cy="72" r="2.6" fill="#1e2f47" />
      {/* Plate of food at bottom right */}
      <ellipse cx="204" cy="150" rx="48" ry="11" fill="#ffffff" {...ST} />
      <circle cx="192" cy="144" r="10" fill="#f97316" {...ST_THIN} />
      <circle cx="212" cy="146" r="9" fill="#22c55e" {...ST_THIN} />
      <circle cx="204" cy="138" r="8" fill="#eab308" {...ST_THIN} />
      {/* Fork lifting a bite smoothly toward mouth */}
      <g className="vv-box vv-anim-slide-left">
        <line x1="226" y1="104" x2="164" y2="98" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        <path d="M 164 92 L 150 91 M 164 98 L 148 97 M 164 104 L 150 103" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="152" cy="96" r="8" fill="#ef4444" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'gulp': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <GroundShadow cx={142} cy={166} rx={76} ry={9} />
      {/* Neck connecting head to shoulders + bulging throat gulp moving down neck */}
      <path d="M 102 114 L 100 144 H 130 L 130 112 Z" fill="#fbd3b4" {...ST} />
      <path d="M 80 162 C 84 136 146 136 150 162 Z" fill="#0284c7" {...ST} />
      <g transform="rotate(-28 116 98)">
        <circle cx="112" cy="88" r="34" fill="#fbd3b4" {...ST} />
        <path d="M 78 82 C 80 54 114 48 134 64 C 118 66 96 72 86 88 Z" fill="#1e2f47" />
        <path d="M 124 76 Q 130 72 134 78" fill="none" {...ST_THIN} />
      </g>
      {/* Bulging throat gulp sliding down the front of the neck */}
      <g className="vv-box vv-anim-slide-down">
        <path d="M 129 119 C 138 121 138 133 129 135 Z" fill="#f8be96" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      </g>
      {/* Large bottle inverted steeply pouring rapid gulps */}
      <g transform="rotate(-118 176 62)">
        <rect x="166" y="18" width="18" height="12" rx="2" fill="#38bdf8" {...ST_THIN} />
        <path d="M 168 30 V 44 L 154 58 V 108 H 196 V 58 L 182 44 V 30 Z" fill="#bae6fd" {...ST} />
        <rect x="156" y="64" width="38" height="40" fill="#0ea5e9" />
      </g>
      {/* Rapid motion speed lines & splash drops */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="144" cy="60" r="3.5" fill="#38bdf8" />
        <circle cx="158" cy="96" r="3" fill="#0284c7" />
      </g>
      <line x1="214" y1="36" x2="238" y2="28" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
      <line x1="220" y1="52" x2="246" y2="48" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
      <line x1="216" y1="68" x2="240" y2="68" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'nibble': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={154} cy={164} rx={86} ry={9} />
      {/* Wedge of Swiss cheese with tiny micro-nibble marks on left corner */}
      <polygon points="140,118 242,84 242,148 140,148" fill="#facc15" {...ST} />
      <polygon points="140,118 206,64 242,84" fill="#fde047" {...ST} />
      <circle cx="188" cy="124" r="9" fill="#eab308" stroke="#ca8a04" strokeWidth="1.6" />
      <circle cx="218" cy="112" r="7" fill="#eab308" stroke="#ca8a04" strokeWidth="1.6" />
      <circle cx="212" cy="136" r="5.5" fill="#eab308" stroke="#ca8a04" strokeWidth="1.6" />
      {/* Tiny scalloped nibble marks at tip */}
      <circle cx="140" cy="124" r="4" fill="#fefce8" />
      <circle cx="140" cy="133" r="4" fill="#fefce8" />
      {/* Little mouse taking tiny fast nibbles */}
      <g className="vv-box vv-anim-shiver">
        <path d="M 62 146 Q 42 144 46 128" stroke="#f472b6" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <ellipse cx="94" cy="134" rx="30" ry="20" fill="#94a3b8" {...ST} />
        <circle cx="116" cy="126" r="16" fill="#94a3b8" {...ST} />
        <circle cx="106" cy="108" r="11" fill="#94a3b8" {...ST} />
        <circle cx="106" cy="108" r="6" fill="#fbcfe8" />
        <circle cx="122" cy="123" r="2.4" fill="#1e2f47" />
        <circle cx="133" cy="128" r="3.5" fill="#f472b6" />
      </g>
      {/* Minuscule cheese crumbs */}
      <circle cx="132" cy="152" r="2.2" fill="#eab308" />
      <circle cx="142" cy="155" r="1.8" fill="#eab308" />
      <circle cx="126" cy="156" r="1.6" fill="#eab308" />
    </VocabSvgCanvas>
  ),

  'sip': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={146} cy={164} rx={72} ry={9} />
      {/* Calm relaxed person taking a tiny delicate sip */}
      <path d="M 74 160 C 78 134 140 134 144 160 Z" fill="#7c3aed" {...ST} />
      <circle cx="110" cy="90" r="34" fill="#fbd3b4" {...ST} />
      <path d="M 76 86 C 76 54 112 46 134 62 C 116 62 94 70 84 88 Z" fill="#451a03" {...ST_THIN} />
      {/* Calm closed eye & tiny pursed lips */}
      <path d="M 118 84 Q 125 89 132 84" fill="none" {...ST_THIN} />
      <circle cx="144" cy="98" r="3.5" fill="#fb7185" />
      {/* Dainty porcelain teacup held steadily near lips */}
      <SteamPlumes cx={180} topY={70} color="#cbd5e1" />
      <g className="vv-box vv-anim-float">
        <ellipse cx="180" cy="124" rx="28" ry="6" fill="#e2e8f0" {...ST_THIN} />
        <path d="M 200 100 C 210 100 210 116 198 118" fill="none" {...ST_THIN} />
        <path d="M 158 94 H 202 C 202 114 192 122 180 122 C 168 122 158 114 158 94 Z" fill="#ffffff" {...ST} />
        {/* Tiny single sip droplet arrow */}
        <DirectionArrow x1={160} y1={96} x2={148} y2={98} color="#d97706" width={2.2} head={5} />
      </g>
    </VocabSvgCanvas>
  ),

  'swallow': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={68} ry={8} />
      {/* Clean anatomical side silhouette of head, neck & throat pathway */}
      <path
        d="M 102 166 V 130 C 90 120 86 98 88 74 C 90 42 126 28 158 38 C 182 46 190 66 186 82 L 198 94 L 188 100 L 192 108 L 184 114 C 186 124 176 130 166 130 V 166 Z"
        fill="#fbd3b4"
        {...ST}
      />
      <circle cx="168" cy="76" r="2.8" fill="#1e2f47" />
      {/* Translucent throat / esophagus tube */}
      <path
        d="M 184 106 C 162 106 146 114 146 130 V 164"
        fill="none"
        stroke="#ffffff"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M 184 106 C 162 106 146 114 146 130 V 164"
        fill="none"
        stroke="#93c5fd"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Glowing bolus/droplet sliding smoothly down the throat */}
      <g className="vv-box vv-anim-slide-down">
        <circle cx="146" cy="134" r="6.5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
      </g>
      {/* Clear downward directional arrow beside neck */}
      <DirectionArrow x1={214} y1={116} x2={214} y2={156} color="#285bcc" width={3.2} head={8} />
    </VocabSvgCanvas>
  ),

  'taste': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={166} rx={72} ry={9} />
      {/* Lower face close-up with tongue tasting a spoon */}
      <path
        d="M 62 56 C 62 118 86 154 134 154 C 158 154 174 140 180 118 V 56 Z"
        fill="#fbd3b4"
        {...ST}
      />
      {/* Open smiling mouth & pink tongue with taste buds */}
      <path d="M 112 96 H 174 C 174 122 156 132 136 132 C 120 132 112 116 112 96 Z" fill="#881337" {...ST} />
      <path
        d="M 126 112 C 138 104 174 104 186 118 C 186 130 162 136 142 132 C 130 130 124 122 126 112 Z"
        fill="#fb7185"
        {...ST}
      />
      <path d="M 142 118 Q 160 118 176 121" stroke="#be123c" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <circle cx="166" cy="115" r="1.6" fill="#fef08a" />
      <circle cx="174" cy="118" r="1.6" fill="#fef08a" />
      <circle cx="162" cy="123" r="1.6" fill="#fef08a" />
      {/* Tasting spoon bringing golden sauce to tongue tip */}
      <g className="vv-box vv-anim-slide-left">
        <line x1="258" y1="98" x2="198" y2="112" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="192" cy="114" rx="16" ry="8" fill="#cbd5e1" {...ST} />
        <ellipse cx="192" cy="113" rx="12" ry="5.5" fill="#f59e0b" />
      </g>
      {/* Sensory flavor sparkles */}
      <StarFourPoint cx={196} cy={80} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={218} cy={90} r={6} fill="#f43f5e" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={180} cy={68} r={5.5} fill="#a855f7" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Taste, quality, and temperature (20 terms)
     ======================================================================== */

  'bitter': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={164} rx={84} ry={9} />
      {/* 100% dark unsweetened cacao squares & bitter green gourd slice on left */}
      <g transform="translate(52 78) rotate(-8)">
        <rect x="0" y="0" width="46" height="58" rx="5" fill="#291205" {...ST} />
        <rect x="6" y="6" width="15" height="20" rx="2" fill="#451a03" />
        <rect x="25" y="6" width="15" height="20" rx="2" fill="#451a03" />
        <rect x="6" y="31" width="15" height="20" rx="2" fill="#451a03" />
        <rect x="25" y="31" width="15" height="20" rx="2" fill="#451a03" />
      </g>
      {/* Grimacing bitter-face reaction on right */}
      <g className="vv-box vv-anim-shiver">
        <circle cx="186" cy="98" r="46" fill="#fde68a" {...ST} />
        {/* Furrowed bitter eyebrows & squeezed eyes */}
        <path d="M 158 78 L 176 86 L 160 92" fill="none" {...ST} />
        <path d="M 214 78 L 196 86 L 212 92" fill="none" {...ST} />
        {/* Wavy grimace mouth & bitter green tongue drop */}
        <path d="M 160 116 Q 170 108 178 116 T 196 116 T 212 116" fill="none" {...ST} />
        <path d="M 180 116 V 128 A 6 6 0 0 0 192 128 V 116" fill="#84cc16" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'carbonated': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={166} rx={58} ry={8} />
      {/* Popping bottle cap with pressurized gas burst lines */}
      <g className="vv-box vv-anim-bounce">
        <rect x="138" y="18" width="28" height="10" rx="3" fill="#0284c7" {...ST_THIN} />
        <path d="M 132 36 L 120 26 M 152 34 V 20 M 172 36 L 184 26" stroke="#0ea5e9" strokeWidth="2.8" strokeLinecap="round" />
      </g>
      {/* Clear pressurized cylinder packed with dense rising gas bubbles */}
      <rect x="112" y="44" width="80" height="116" rx="14" fill="#ffffff" {...ST} />
      <rect x="117" y="56" width="70" height="99" rx="10" fill="#7dd3fc" />
      <g className="vv-box vv-anim-slide-up">
        {[
          [130, 142, 4.5],
          [152, 136, 5.5],
          [172, 144, 4],
          [140, 114, 5],
          [164, 118, 4.5],
          [128, 92, 3.8],
          [154, 88, 5.2],
          [174, 94, 3.5],
        ].map(([bx, by, br], i) => (
          <circle key={i} cx={bx} cy={by} r={br} fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" />
        ))}
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="136" cy="70" r="4.2" fill="#ffffff" />
        <circle cx="162" cy="68" r="4.8" fill="#ffffff" />
        <circle cx="148" cy="104" r="3.4" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'chilled': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={136} cy={166} rx={68} ry={9} />
      {/* Bottle chilling in a silver ice bucket */}
      <g transform="rotate(12 138 78)">
        <rect x="130" y="30" width="14" height="16" rx="2" fill="#0284c7" {...ST_THIN} />
        <path d="M 130 46 L 120 66 V 116 H 154 V 66 L 144 46 Z" fill="#38bdf8" {...ST} />
      </g>
      {/* Ice cubes mounded at bucket rim */}
      <IceCube x={100} y={84} size={18} rotate={-14} />
      <IceCube x={122} y={86} size={18} rotate={8} />
      <IceCube x={148} y={84} size={18} rotate={18} />
      {/* Brushed silver ice bucket */}
      <polygon points="90,96 182,96 168,160 104,160" fill="#cbd5e1" {...ST} />
      <circle cx="94" cy="114" r="6" fill="none" {...ST_THIN} />
      <circle cx="178" cy="114" r="6" fill="none" {...ST_THIN} />
      {/* Cold blue thermometer + spinning frost crystal on right */}
      <rect x="218" y="48" width="14" height="68" rx="7" fill="#ffffff" {...ST_THIN} />
      <circle cx="225" cy="120" r="12" fill="#0284c7" {...ST_THIN} />
      <rect x="222" y="92" width="6" height="24" rx="3" fill="#0284c7" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '254px 72px' }}>
        {[0, 60, 120].map((deg) => (
          <line
            key={deg}
            x1="254"
            y1="58"
            x2="254"
            y2="86"
            stroke="#38bdf8"
            strokeWidth="2.6"
            strokeLinecap="round"
            transform={`rotate(${deg} 254 72)`}
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'delicious': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={166} rx={76} ry={9} />
      {/* Blissful face savoring food */}
      <circle cx="142" cy="96" r="46" fill="#fde68a" {...ST} />
      {/* Happy arched eyes */}
      <path d="M 116 86 Q 125 76 134 86" fill="none" {...ST} />
      <path d="M 150 86 Q 159 76 168 86" fill="none" {...ST} />
      {/* Warm rosy cheeks */}
      <circle cx="114" cy="102" r="8" fill="#fda4af" opacity="0.75" />
      <circle cx="170" cy="102" r="8" fill="#fda4af" opacity="0.75" />
      {/* Big happy smile with tongue licking lip */}
      <path d="M 122 108 Q 142 128 162 108" fill="none" {...ST} />
      <path d="M 150 115 C 156 112 166 116 162 124 C 156 128 148 122 150 115 Z" fill="#fb7185" {...ST_THIN} />
      {/* Floating heart & sparkles */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 218 68 C 204 56 206 40 216 40 C 221 40 224 44 224 47 C 224 44 227 40 232 40 C 242 40 244 56 230 68 L 224 73 Z"
          fill="#f43f5e"
          {...ST_THIN}
        />
      </g>
      <StarFourPoint cx={82} cy={56} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={216} cy={112} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'disgusting': () => (
    <VocabSvgCanvas bg="#f7fee7">
      <GroundShadow cx={152} cy={166} rx={86} ry={9} />
      {/* Plate of slimy gray-green sludge with stink fumes */}
      <SteamPlumes cx={92} topY={106} color="#65a30d" />
      <ellipse cx="92" cy="148" rx="42" ry="10" fill="#e2e8f0" {...ST} />
      <path d="M 62 146 C 64 130 78 128 88 134 C 98 124 118 130 120 146 Z" fill="#65a30d" {...ST_THIN} />
      {/* Queasy green-tinged face recoiling on right */}
      <g className="vv-box vv-anim-shiver">
        <circle cx="196" cy="96" r="44" fill="#d9f99d" {...ST} />
        {/* Scrunched X eyes */}
        <path d="M 172 80 L 184 86 L 172 92 M 220 80 L 208 86 L 220 92" fill="none" {...ST} />
        {/* Queasy mouth & sticking-out tongue */}
        <path d="M 176 112 Q 196 104 216 112" fill="none" {...ST} />
        <path d="M 188 110 V 128 A 8 8 0 0 0 204 128 V 110" fill="#fb7185" {...ST_THIN} />
        <line x1="196" y1="112" x2="196" y2="126" stroke="#be123c" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'fresh': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={164} rx={84} ry={9} />
      {/* Crisp leafy green lettuce behind */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 92 138 C 78 112 92 80 116 86 C 124 66 156 66 164 86 C 188 80 202 112 186 138 Z"
          fill="#4ade80"
          {...ST}
        />
        <path d="M 138 136 V 92 M 138 114 L 118 98 M 138 110 L 158 96" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Glossy vine-ripe red tomato in front */}
      <circle cx="166" cy="130" r="28" fill="#ef4444" {...ST} />
      <path d="M 154 104 L 166 110 L 178 104 M 166 98 V 112" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <path d="M 150 122 A 16 16 0 0 1 162 112" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.75" />
      {/* Crisp orange carrot on left */}
      <path d="M 78 104 L 68 92 M 82 104 L 80 88 M 86 104 L 92 92" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 72 104 L 92 104 L 122 154 C 118 158 112 158 108 154 Z" fill="#f97316" {...ST} />
      {/* Dewdrops & bright freshness sparkles */}
      <circle cx="116" cy="102" r="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="1" />
      <circle cx="180" cy="134" r="2.8" fill="#bae6fd" stroke="#0284c7" strokeWidth="1" />
      <StarFourPoint cx={86} cy={62} r={9} fill="#22c55e" className="vv-anim-twinkle" />
      <StarFourPoint cx={208} cy={76} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'gone off': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={148} cy={164} rx={84} ry={9} />
      {/* Tilted open milk carton pouring curdled lumpy sour milk */}
      <g transform="rotate(38 118 88)">
        <polygon points="94,40 138,40 146,58 86,58" fill="#e2e8f0" {...ST} />
        <rect x="86" y="58" width="60" height="78" fill="#ffffff" {...ST} />
        <rect x="87" y="88" width="58" height="22" fill="#64748b" />
      </g>
      {/* Curdled yellowish-green lumps spilled below */}
      <ellipse cx="176" cy="148" rx="44" ry="12" fill="#d9f99d" {...ST_THIN} />
      <circle cx="158" cy="120" r="6" fill="#bef264" {...ST_THIN} />
      <circle cx="168" cy="134" r="5" fill="#d9f99d" {...ST_THIN} />
      <circle cx="186" cy="146" r="5.5" fill="#a3e635" />
      {/* Sour green stink fumes */}
      <SteamPlumes cx={178} topY={96} color="#65a30d" />
      {/* Buzzing fly + red warning triangle */}
      <g className="vv-box vv-anim-wave">
        <ellipse cx="206" cy="70" rx="5" ry="3.5" fill="#1e2f47" />
        <ellipse cx="203" cy="65" rx="4" ry="2.5" fill="#bae6fd" />
        <ellipse cx="209" cy="65" rx="4" ry="2.5" fill="#bae6fd" />
      </g>
      <polygon points="242,40 264,76 220,76" fill="#fef08a" stroke="#dc2626" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="242" y1="52" x2="242" y2="63" stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="242" cy="70" r="1.8" fill="#dc2626" />
    </VocabSvgCanvas>
  ),

  'hot': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={134} cy={164} rx={68} ry={9} />
      <SteamPlumes cx={134} topY={56} color="#ef4444" />
      {/* Piping-hot red soup bowl */}
      <path d="M 74 96 C 74 138 100 158 134 158 C 168 158 194 138 194 96 Z" fill="#ef4444" {...ST} />
      <ellipse cx="134" cy="96" rx="60" ry="14" fill="#ffffff" {...ST} />
      <ellipse cx="134" cy="97" rx="53" ry="10" fill="#f97316" />
      {/* High-mercury red thermometer pulsing on right */}
      <g className="vv-box vv-anim-heartbeat">
        <rect x="220" y="38" width="16" height="86" rx="8" fill="#ffffff" {...ST} />
        <circle cx="228" cy="130" r="15" fill="#dc2626" {...ST} />
        <rect x="224" y="48" width="8" height="76" rx="4" fill="#dc2626" />
        {[54, 68, 82, 96].map((ty) => (
          <line key={ty} x1="240" y1={ty} x2="247" y2={ty} stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'iced': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={166} rx={54} ry={8} />
      {/* Clear tumbler packed with faceted ice cubes + focal pointer on ice */}
      <path d="M 108 46 L 118 160 H 186 L 196 46 Z" fill="#f8fafc" {...ST} />
      <path d="M 111 64 L 120 155 H 184 L 193 64 Z" fill="#bae6fd" />
      <g className="vv-box vv-anim-float">
        <IceCube x={118} y={56} size={24} rotate={-10} />
        <IceCube x={154} y={58} size={24} rotate={12} />
        <IceCube x={134} y={86} size={24} rotate={5} />
        <IceCube x={122} y={116} size={22} rotate={-8} />
        <IceCube x={154} y={118} size={22} rotate={14} />
      </g>
      {/* Focal arrow highlighting the ice cubes */}
      <DirectionArrow x1={62} y1={72} x2={106} y2={72} color="#0284c7" width={3.2} head={8} />
      <StarFourPoint cx={216} cy={62} r={8} fill="#38bdf8" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'non-carbonated': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={132} cy={166} rx={56} ry={8} />
      {/* Calm flat juice/drink bottle & glass with zero bubbles */}
      <rect x="94" y="30" width="20" height="10" rx="3" fill="#16a34a" {...ST_THIN} />
      <path d="M 96 40 V 58 L 80 76 V 158 H 128 V 76 L 112 58 V 40 Z" fill="#f8fafc" {...ST} />
      <rect x="83" y="84" width="42" height="71" fill="#fbbf24" />
      <path d="M 142 88 L 148 158 H 186 L 192 88 Z" fill="#f8fafc" {...ST} />
      <path d="M 145 104 L 150 154 H 184 L 189 104 Z" fill="#fbbf24" />
      {/* Crisp "NO BUBBLES" crossed-out fizz badge on right */}
      <circle cx="232" cy="76" r="28" fill="#ffffff" stroke="#ef4444" strokeWidth="3.5" />
      <circle cx="222" cy="84" r="4.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
      <circle cx="236" cy="74" r="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
      <circle cx="228" cy="62" r="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
      <circle cx="242" cy="88" r="3.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
      <line x1="212" y1="56" x2="252" y2="96" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'off (food)': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={164} rx={86} ry={9} />
      {/* Plate with spoiled slice of bread & food covered in fuzzy blue-green mold */}
      <ellipse cx="148" cy="144" rx="78" ry="18" fill="#ffffff" {...ST} />
      <path
        d="M 102 108 C 94 94 110 80 132 84 C 152 80 174 88 168 106 L 176 138 H 104 Z"
        fill="#d6c5a3"
        {...ST}
      />
      {/* Fuzzy green-teal mold patches */}
      <circle cx="122" cy="104" r="10" fill="#0d9488" opacity="0.85" />
      <circle cx="128" cy="108" r="6" fill="#bef264" />
      <circle cx="152" cy="122" r="12" fill="#4d7c0f" opacity="0.85" />
      <circle cx="148" cy="120" r="6" fill="#99f6e4" />
      <circle cx="186" cy="128" r="14" fill="#78716c" {...ST_THIN} />
      <circle cx="184" cy="124" r="5" fill="#65a30d" />
      {/* Wavy bad-odor fumes + red X badge */}
      <SteamPlumes cx={146} topY={58} color="#65a30d" />
      <circle cx="228" cy="60" r="18" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.6" />
      <path d="M 221 53 L 235 67 M 235 53 L 221 67" stroke="#dc2626" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'salty': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={162} cy={164} rx={68} ry={9} />
      {/* Tilted salt shaker shaking white salt crystals */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '112px 58px' }}>
        <g transform="rotate(124 112 58)">
          <path d="M 96 34 A 16 12 0 0 1 128 34 Z" fill="#94a3b8" {...ST} />
          <polygon points="96,34 128,34 134,88 90,88" fill="#f8fafc" {...ST} />
          <polygon points="93,56 131,56 133,85 91,85" fill="#e2e8f0" />
        </g>
      </g>
      {/* Falling white crystalline salt grains */}
      <g className="vv-anim-rain">
        <rect x="144" y="88" width="4.5" height="4.5" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
        <rect x="158" y="96" width="4.5" height="4.5" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
        <rect x="150" y="110" width="4.5" height="4.5" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
      </g>
      <g className="vv-anim-rain-2">
        <rect x="166" y="86" width="4.5" height="4.5" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
        <rect x="172" y="104" width="4.5" height="4.5" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
      </g>
      {/* Mound of white salt crystals on dark slate dish below */}
      <ellipse cx="168" cy="152" rx="54" ry="12" fill="#334155" {...ST} />
      <path d="M 132 150 Q 168 122 204 150 Z" fill="#ffffff" {...ST_THIN} />
      <rect x="156" y="138" width="5" height="5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
      <rect x="174" y="141" width="5" height="5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
    </VocabSvgCanvas>
  ),

  'savory / savoury': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={146} cy={164} rx={86} ry={10} />
      <SteamPlumes cx={142} topY={56} color="#d97706" />
      {/* Rich savory platter: roasted drumstick, seared mushroom & herb sprig */}
      <ellipse cx="144" cy="144" rx="80" ry="18" fill="#ffffff" {...ST} />
      {/* Golden roasted drumstick */}
      <g transform="rotate(-14 134 128)">
        <rect x="82" y="122" width="24" height="8" rx="4" fill="#fef3c7" {...ST_THIN} />
        <circle cx="80" cy="122" r="5" fill="#fef3c7" {...ST_THIN} />
        <circle cx="80" cy="130" r="5" fill="#fef3c7" {...ST_THIN} />
        <ellipse cx="134" cy="126" rx="34" ry="20" fill="#b45309" {...ST} />
        <path d="M 114 116 Q 134 110 152 118" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
      </g>
      {/* Seared brown umami mushroom & rosemary herb */}
      <path d="M 176 136 H 192 V 148 H 176 Z" fill="#fde68a" {...ST_THIN} />
      <path d="M 164 136 A 20 16 0 0 1 204 136 Z" fill="#78350f" {...ST} />
      <path d="M 114 146 Q 138 140 158 148" stroke="#15803d" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Crossed-out pink candy icon in top-right badge (= savory, not sweet) */}
      <circle cx="244" cy="54" r="20" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.2" />
      <polygon points="229,54 235,49 235,59" fill="#ec4899" />
      <polygon points="259,54 253,49 253,59" fill="#ec4899" />
      <circle cx="244" cy="54" r="7" fill="#f472b6" />
      <line x1="230" y1="40" x2="258" y2="68" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'sour': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={164} rx={84} ry={9} />
      {/* Squirting yellow lemon half on left */}
      <CitrusWheel cx={84} cy={112} r={28} />
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '116px 104px' }}>
        <line x1="114" y1="98" x2="132" y2="88" stroke="#eab308" strokeWidth="3" strokeLinecap="round" />
        <line x1="116" y1="108" x2="136" y2="106" stroke="#eab308" strokeWidth="3" strokeLinecap="round" />
        <line x1="114" y1="118" x2="132" y2="126" stroke="#eab308" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Tightly puckered sour face on right */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="196" cy="98" r="44" fill="#fde047" {...ST} />
        {/* Eyes & cheeks pinched inward toward center pucker */}
        <path d="M 170 82 L 186 92 L 170 96" fill="none" {...ST} />
        <path d="M 222 82 L 206 92 L 222 96" fill="none" {...ST} />
        {/* Star-shaped sour pucker lips */}
        <path d="M 186 104 L 206 116 M 206 104 L 186 116 M 196 100 V 120 M 184 110 H 208" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'sparkling': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={168} rx={44} ry={7} />
      {/* Tall crystal sparkling-drink flute */}
      <ellipse cx="152" cy="162" rx="24" ry="5" fill="#f8fafc" {...ST} />
      <line x1="152" y1="126" x2="152" y2="162" stroke="#1e2f47" strokeWidth="3" />
      <path d="M 132 34 H 172 L 166 116 C 164 124 140 124 138 116 Z" fill="#ffffff" {...ST} />
      <path d="M 135 54 H 169 L 164 114 C 162 120 142 120 140 114 Z" fill="#fef08a" />
      {/* Fine chains of pearl bubbles streaming upward */}
      <g className="vv-box vv-anim-slide-up">
        {[108, 94, 80, 66].map((by, i) => (
          <circle key={i} cx={148 + (i % 2) * 8} cy={by} r="2.2" fill="#ffffff" />
        ))}
        {[102, 86, 72].map((by, i) => (
          <circle key={i} cx={158 - (i % 2) * 6} cy={by} r="1.9" fill="#ffffff" />
        ))}
      </g>
      {/* Dazzling four-point sparkles around the flute */}
      <StarFourPoint cx={108} cy={56} r={10} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={48} r={9} fill="#38bdf8" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={192} cy={98} r={7} fill="#fbbf24" className="vv-anim-twinkle-3" />
      <StarFourPoint cx={114} cy={104} r={6.5} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'spicy': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={152} cy={166} rx={72} ry={9} />
      {/* Flickering fiery flame aura behind chili peppers */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 152 24 C 134 48 110 66 114 102 C 118 130 136 142 152 142 C 168 142 186 130 190 102 C 194 66 174 56 168 38 C 164 52 156 54 152 24 Z"
          fill="#fb923c"
          stroke="#ea580c"
          strokeWidth="2"
        />
        <path
          d="M 152 54 C 140 72 130 84 134 108 C 136 124 144 132 152 132 C 160 132 168 124 170 108 C 174 84 162 72 152 54 Z"
          fill="#fde047"
        />
      </g>
      {/* Curved glossy red hot chili pepper */}
      <path d="M 102 96 Q 90 84 96 74" stroke="#15803d" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path
        d="M 102 94 C 118 88 126 106 146 120 C 168 134 198 130 212 118 C 206 144 172 158 138 148 C 110 140 94 114 102 94 Z"
        fill="#dc2626"
        {...ST}
      />
      <path d="M 118 120 Q 146 140 180 136" stroke="#fca5a5" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.75" />
    </VocabSvgCanvas>
  ),

  'still (drink)': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={142} cy={166} rx={68} ry={9} />
      {/* Clear still water glass with perfectly mirror-flat surface */}
      <path d="M 96 52 L 106 158 H 174 L 184 52 Z" fill="#ffffff" {...ST} />
      <polygon points="101,94 179,94 172,153 108,153" fill="#bae6fd" />
      {/* Highlighted mirror-flat still water surface line */}
      <line x1="101" y1="94" x2="179" y2="94" stroke="#0284c7" strokeWidth="3.2" />
      <line x1="118" y1="106" x2="162" y2="106" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
      <line x1="128" y1="114" x2="152" y2="114" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
      {/* Calm balance indicator + crossed-out sparkle on right */}
      <circle cx="226" cy="76" r="24" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.2" />
      <StarFourPoint cx={226} cy={76} r={11} fill="#bae6fd" />
      <line x1="210" y1="60" x2="242" y2="92" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'strong': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={164} rx={76} ry={9} />
      <SteamPlumes cx={136} topY={56} color="#78350f" />
      {/* Concentrated pitch-dark espresso cup */}
      <ellipse cx="136" cy="148" rx="48" ry="10" fill="#e2e8f0" {...ST} />
      <path d="M 170 102 C 188 102 188 130 168 132" fill="none" {...ST} />
      <path d="M 98 92 H 174 C 174 128 158 144 136 144 C 114 144 98 128 98 92 Z" fill="#ffffff" {...ST} />
      <ellipse cx="136" cy="92" rx="38" ry="9" fill="#1c0f07" {...ST} />
      {/* Bold intensity gauge + pulsing power bar showing high-strength brew */}
      <g className="vv-box vv-anim-heartbeat">
        <rect x="208" y="116" width="12" height="28" rx="3" fill="#d97706" {...ST_THIN} />
        <rect x="224" y="94" width="12" height="50" rx="3" fill="#b45309" {...ST_THIN} />
        <rect x="240" y="68" width="12" height="76" rx="3" fill="#78350f" {...ST_THIN} />
      </g>
      {/* Three roasted beans concentrating into the cup */}
      {[56, 72, 88].map((by, idx) => (
        <ellipse key={idx} cx="64" cy={by + 36} rx="8" ry="5.5" fill="#451a03" {...ST_THIN} />
      ))}
      <DirectionArrow x1={78} y1={108} x2={94} y2={108} color="#78350f" width={2.8} head={6} />
    </VocabSvgCanvas>
  ),

  'sweet': () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={152} cy={164} rx={84} ry={9} />
      {/* Swirl lollipop */}
      <line x1="102" y1="98" x2="102" y2="156" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      <line x1="102" y1="98" x2="102" y2="156" {...ST} />
      <circle cx="102" cy="76" r="30" fill="#f472b6" {...ST} />
      <path
        d="M 102 76 m 0 -6 a 6 6 0 1 1 -6 6 a 12 12 0 1 1 12 12 a 18 18 0 1 1 18 -18"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Dripping golden honey dipper */}
      <line x1="236" y1="38" x2="176" y2="78" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
      <g transform="rotate(-32 174 80)">
        <ellipse cx="174" cy="80" rx="16" ry="11" fill="#f59e0b" {...ST} />
        <line x1="168" y1="70" x2="168" y2="90" {...ST_THIN} />
        <line x1="174" y1="69" x2="174" y2="91" {...ST_THIN} />
        <line x1="180" y1="70" x2="180" y2="90" {...ST_THIN} />
      </g>
      <path
        d="M 170 92 C 170 92 164 102 164 106 A 6 6 0 0 0 176 106 C 176 102 170 92 170 92 Z"
        fill="#f59e0b"
        {...ST_THIN}
        className="vv-anim-drip"
      />
      {/* Stacked white sugar cubes */}
      <rect x="150" y="138" width="20" height="20" rx="3" fill="#ffffff" {...ST} />
      <rect x="172" y="138" width="20" height="20" rx="3" fill="#f8fafc" {...ST} />
      <rect x="161" y="118" width="20" height="20" rx="3" fill="#ffffff" {...ST} />
      <StarFourPoint cx={62} cy={52} r={8} fill="#f472b6" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={112} r={7} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'tasty': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={164} rx={84} ry={9} />
      {/* Appetizing steaming meal plate on left */}
      <SteamPlumes cx={108} topY={78} color="#f59e0b" />
      <ellipse cx="108" cy="140" rx="56" ry="16" fill="#ffffff" {...ST} />
      <ellipse cx="98" cy="136" rx="24" ry="12" fill="#ea580c" {...ST_THIN} />
      <circle cx="128" cy="134" r="9" fill="#22c55e" {...ST_THIN} />
      <circle cx="122" cy="142" r="8" fill="#fbbf24" {...ST_THIN} />
      {/* Crisp thumbs-up approval hand bouncing on right */}
      <g className="vv-box vv-anim-bounce">
        <rect x="184" y="96" width="18" height="40" rx="4" fill="#285bcc" {...ST} />
        <path
          d="M 202 100 L 214 72 C 216 64 226 64 226 74 V 92 H 246 A 7 7 0 0 1 246 104 H 248 A 7 7 0 0 1 246 116 H 244 A 7 7 0 0 1 242 128 H 202 Z"
          fill="#fbd3b4"
          {...ST}
        />
      </g>
      <StarFourPoint cx={246} cy={58} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Meals, appetite, and ordering (7 terms)
     ======================================================================== */

  'breakfast': () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Morning sunrise on horizon */}
      <SunWithRays cx={76} cy={46} r={18} rayLen={7} />
      <line x1="28" y1="68" x2="128" y2="68" stroke="#fcd34d" strokeWidth="2.5" strokeLinecap="round" />
      <GroundShadow cx={158} cy={166} rx={92} ry={9} />
      {/* Breakfast plate: sunny-side-up egg, bacon strips & toast */}
      <ellipse cx="138" cy="134" rx="68" ry="26" fill="#ffffff" {...ST} />
      {/* Sunny-side-up egg */}
      <path d="M 94 128 C 88 118 102 110 116 114 C 130 110 142 122 134 134 C 128 144 100 142 94 128 Z" fill="#f8fafc" {...ST_THIN} />
      <circle cx="114" cy="126" r="10" fill="#f59e0b" stroke="#d97706" strokeWidth="1.6" />
      {/* Two wavy crispy bacon strips */}
      <path d="M 142 118 Q 154 114 166 120 T 186 118" stroke="#991b1b" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M 144 130 Q 156 126 168 132 T 188 130" stroke="#b91c1c" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* Golden toast slice */}
      <path d="M 136 138 H 174 V 152 H 136 Z" fill="#fcd34d" stroke="#b45309" strokeWidth="2" />
      {/* Morning glass of orange juice */}
      <path d="M 222 92 L 226 154 H 256 L 260 92 Z" fill="#ffffff" {...ST} />
      <path d="M 224 104 L 228 150 H 254 L 258 104 Z" fill="#fb923c" />
    </VocabSvgCanvas>
  ),

  'dinner': () => (
    <VocabSvgCanvas bg="#eef2ff">
      {/* Evening twilight window with crescent moon & stars */}
      <rect x="34" y="20" width="84" height="54" rx="8" fill="#1e1b4b" {...ST} />
      <CrescentMoon cx={64} cy={46} r={13} />
      <StarFourPoint cx={96} cy={36} r={5} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={102} cy={56} r={4} fill="#fde08a" className="vv-anim-twinkle-2" />
      <GroundShadow cx={166} cy={166} rx={94} ry={10} />
      {/* Hearty evening dinner place setting */}
      <line x1="74" y1="112" x2="74" y2="158" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 69 112 V 124 M 74 112 V 124 M 79 112 V 124" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      <line x1="258" y1="112" x2="258" y2="158" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 258 112 C 264 116 264 132 258 134 Z" fill="#94a3b8" {...ST_THIN} />
      <ellipse cx="166" cy="136" rx="74" ry="26" fill="#ffffff" {...ST} />
      {/* Seared steak with grill marks, mashed potatoes & broccoli */}
      <ellipse cx="146" cy="136" rx="32" ry="15" fill="#7c2d12" {...ST} />
      <path d="M 132 128 L 142 144 M 144 126 L 154 144 M 156 128 L 164 142" stroke="#451a03" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="196" cy="128" r="11" fill="#16a34a" {...ST_THIN} />
      <circle cx="208" cy="134" r="10" fill="#15803d" {...ST_THIN} />
      <ellipse cx="192" cy="144" rx="16" ry="9" fill="#fef9c3" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'hungry': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={118} cy={168} rx={58} ry={8} />
      {/* Person clutching rumbling empty stomach */}
      <circle cx="116" cy="58" r="24" fill="#fbd3b4" {...ST} />
      <path d="M 92 54 C 94 32 128 30 140 48 C 126 48 106 52 96 60 Z" fill="#1e2f47" />
      <path d="M 106 56 L 112 59 M 126 56 L 120 59" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 108 68 Q 116 63 124 68" fill="none" {...ST_THIN} />
      <path d="M 84 86 H 148 L 154 162 H 78 Z" fill="#3b82f6" {...ST} />
      {/* Crisp outlined sleeves & hands pressed over rumbling belly */}
      <path d="M 82 102 Q 94 128 112 128 M 150 102 Q 138 128 120 128" stroke="#1e2f47" strokeWidth="13.5" strokeLinecap="round" fill="none" />
      <path d="M 82 102 Q 94 128 112 128 M 150 102 Q 138 128 120 128" stroke="#2563eb" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="111" cy="128" r="6" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="121" cy="128" r="6" fill="#fbd3b4" {...ST_THIN} />
      <g className="vv-box vv-anim-shiver">
        <path d="M 62 116 L 72 122 L 64 128 L 74 134" fill="none" stroke="#ea580c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 170 116 L 160 122 L 168 128 L 158 134" fill="none" stroke="#ea580c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Thought bubble dreaming of a juicy burger */}
      <circle cx="154" cy="56" r="4" fill="#ffffff" {...ST_THIN} />
      <circle cx="168" cy="48" r="6" fill="#ffffff" {...ST_THIN} />
      <g className="vv-box vv-anim-float">
        <ellipse cx="224" cy="58" rx="46" ry="34" fill="#ffffff" {...ST} />
        <path d="M 198 54 A 26 16 0 0 1 250 54 Z" fill="#f59e0b" {...ST_THIN} />
        <line x1="196" y1="58" x2="252" y2="58" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
        <line x1="198" y1="63" x2="250" y2="63" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        <rect x="198" y="67" width="52" height="8" rx="4" fill="#f59e0b" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'lunch': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      {/* Midday 12:00 clock & high noon sun */}
      <AnalogClockDial cx={60} cy={48} r={26} hourAngle={0} minuteAngle={0} />
      <SunWithRays cx={250} cy={42} r={16} rayLen={6} />
      <GroundShadow cx={158} cy={166} rx={92} ry={9} />
      {/* Compartmentalized midday lunchbox tray */}
      <rect x="82" y="86" width="152" height="76" rx="14" fill="#285bcc" {...ST} />
      <rect x="90" y="94" width="82" height="60" rx="8" fill="#dbeafe" {...ST_THIN} />
      <rect x="178" y="94" width="48" height="60" rx="8" fill="#dbeafe" {...ST_THIN} />
      {/* Layered triangle sandwich */}
      <polygon points="98,144 130,102 162,144" fill="#fef3c7" {...ST} />
      <line x1="104" y1="138" x2="156" y2="138" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
      <line x1="102" y1="142" x2="158" y2="142" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      {/* Crisp red apple in side compartment */}
      <circle cx="202" cy="128" r="16" fill="#ef4444" {...ST_THIN} />
      <path d="M 202 112 Q 208 106 212 112" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  'menu': () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={152} cy={168} rx={92} ry={9} />
      {/* Open bi-fold restaurant menu booklet */}
      <polygon points="68,32 152,40 152,160 68,152" fill="#9f1239" {...ST} />
      <polygon points="236,32 152,40 152,160 236,152" fill="#881337" {...ST} />
      {/* Cream interior menu pages */}
      <polygon points="74,38 150,45 150,154 74,147" fill="#fffbeb" {...ST_THIN} />
      <polygon points="230,38 154,45 154,154 230,147" fill="#fef9c3" {...ST_THIN} />
      {/* Dish icons + item lines + $ price column (zero English words) */}
      {[
        [62, '#ef4444'],
        [92, '#16a34a'],
        [122, '#f59e0b'],
      ].map(([ry, col], idx) => (
        <g key={idx}>
          <circle cx="88" cy={ry} r="7" fill={col} />
          <line x1="101" y1={ry - 2} x2="130" y2={ry} stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="101" y1={ry + 4} x2="122" y2={ry + 5} stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="138" cy={ry + 1} r="1.5" fill="#9f1239" />
          <line x1="168" y1={ry + 2} x2="202" y2={ry} stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          <text x="216" y={ry + 4} textAnchor="middle" fill="#9f1239" fontSize="11" fontWeight="800">$</text>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'order': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={168} rx={104} ry={9} />
      {/* Seated customer on left raising finger with order speech bubble */}
      <circle cx="78" cy="84" r="20" fill="#fbd3b4" {...ST} />
      <path d="M 58 80 C 60 60 88 58 98 74 C 86 74 68 78 60 84 Z" fill="#78350f" />
      <path d="M 52 108 H 104 L 108 160 H 48 Z" fill="#285bcc" {...ST} />
      {/* Raised ordering sleeve & hand */}
      <path d="M 102 120 L 122 100 V 89" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 102 120 L 122 100 V 89" stroke="#285bcc" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="122" cy="87" r="5.5" fill="#fbd3b4" {...ST_THIN} />
      {/* Speech bubble showing chosen dish & drink */}
      <g className="vv-box vv-anim-float">
        <rect x="108" y="24" width="68" height="42" rx="10" fill="#ffffff" {...ST} />
        <polygon points="120,66 112,78 132,66" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <ellipse cx="132" cy="48" rx="13" ry="7" fill="#fb923c" {...ST_THIN} />
        <path d="M 154 34 L 156 56 H 166 L 168 34 Z" fill="#38bdf8" {...ST_THIN} />
      </g>
      {/* Server on right writing the order on a notepad */}
      <circle cx="226" cy="74" r="20" fill="#dfa378" {...ST} />
      <path d="M 202 98 H 250 L 254 160 H 198 Z" fill="#1e2f47" {...ST} />
      <polygon points="218,98 234,98 226,120" fill="#ffffff" />
      {/* Server's left arm & hand holding notepad */}
      <path d="M 204 124 Q 190 132 184 124" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" fill="none" />
      <path d="M 204 124 Q 190 132 184 124" stroke="#334155" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* Notepad & pen gripped by server's right hand */}
      <rect x="178" y="102" width="24" height="32" rx="3" fill="#fef9c3" {...ST_THIN} />
      <circle cx="182" cy="126" r="4.8" fill="#dfa378" {...ST_THIN} />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '212px 112px' }}>
        <path d="M 218 114 L 204 106" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 218 114 L 204 106" stroke="#334155" strokeWidth="6.5" strokeLinecap="round" fill="none" />
        <line x1="208" y1="98" x2="186" y2="116" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="202" cy="105" r="4.8" fill="#dfa378" {...ST_THIN} />
      </g>
      <DirectionArrow x1={134} y1={96} x2={170} y2={96} color="#285bcc" width={2.6} head={7} />
    </VocabSvgCanvas>
  ),

  'thirsty': () => (
    <VocabSvgCanvas bg="#fefce8">
      <SunWithRays cx={56} cy={42} r={18} rayLen={7} />
      <GroundShadow cx={124} cy={168} rx={56} ry={8} />
      {/* Hot parched person touching dry throat */}
      <circle cx="122" cy="66" r="24" fill="#fbd3b4" {...ST} />
      <path d="M 98 62 C 100 40 134 38 146 56 C 132 56 112 60 102 68 Z" fill="#451a03" />
      {/* Sweat drop on temple & dry panting tongue */}
      <path d="M 104 58 C 104 58 100 64 100 67 A 4 4 0 0 0 108 67 C 108 64 104 58 104 58 Z" fill="#38bdf8" />
      <path d="M 114 76 H 132" {...ST_THIN} />
      <path d="M 120 76 V 86 A 4 4 0 0 0 128 86 V 76" fill="#fb7185" {...ST_THIN} className="vv-box vv-anim-shiver" />
      <path d="M 92 98 H 152 L 158 162 H 86 Z" fill="#f97316" {...ST} />
      {/* Crisp outlined sleeve & hand reaching up to parched throat */}
      <path d="M 92 118 Q 98 116 118 96" stroke="#1e2f47" strokeWidth="12.5" strokeLinecap="round" fill="none" />
      <path d="M 92 118 Q 98 116 118 96" stroke="#ea580c" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="120" cy="94" r="6" fill="#fbd3b4" {...ST_THIN} />
      {/* Thought bubble dreaming of cool ice water */}
      <circle cx="160" cy="60" r="4" fill="#ffffff" {...ST_THIN} />
      <circle cx="174" cy="52" r="6" fill="#ffffff" {...ST_THIN} />
      <g className="vv-box vv-anim-float">
        <ellipse cx="228" cy="62" rx="44" ry="36" fill="#ffffff" {...ST} />
        <path d="M 212 40 L 216 84 H 240 L 244 40 Z" fill="#f8fafc" {...ST_THIN} />
        <path d="M 214 50 L 217 81 H 239 L 242 50 Z" fill="#38bdf8" />
        <IceCube x={220} y={52} size={12} rotate={-10} />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
