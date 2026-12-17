import React from 'react'
import Fruit29Context, {fruit29IllustratedTerms} from './Fruit29Context'
import {
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

const INK = '#1e2f47'

function BotanicalLeaf({ x, y, angle = -30, len = 28, wid = 13, fill = '#22c55e', vein = '#14532d' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path
        d={`M 0 0 C ${len * 0.3} ${-wid} ${len * 0.76} ${-wid * 0.85} ${len} 0 C ${len * 0.76} ${wid * 0.85} ${len * 0.3} ${wid} 0 0 Z`}
        fill={fill}
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d={`M 2 0 Q ${len * 0.5} -1 ${len - 4} 0`}
        stroke={vein}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </g>
  )
}

function CitrusWheel({
  cx,
  cy,
  r = 36,
  rindFill = '#f97316',
  pithFill = '#ffffff',
  segFill = '#fb923c',
  segAltFill = '#fdba74',
  vesicleStroke = '#fed7aa',
  segments = 8,
  rindThick = 3.6,
  pithThick = 3.8,
}) {
  const innerR = r - rindThick - pithThick
  const gapDeg = 7
  const stepDeg = 360 / segments

  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={rindFill} stroke={INK} strokeWidth="2.4" />
      <circle cx={cx} cy={cy} r={r - rindThick} fill={pithFill} />
      {Array.from({ length: segments }, (_, i) => {
        const a1 = ((i * stepDeg + gapDeg / 2) * Math.PI) / 180
        const a2 = (((i + 1) * stepDeg - gapDeg / 2) * Math.PI) / 180
        const am = (((i + 0.5) * stepDeg) * Math.PI) / 180
        const r0 = 4.2
        const x0 = cx + Math.cos(am) * r0
        const y0 = cy + Math.sin(am) * r0
        const x1 = cx + Math.cos(a1) * innerR
        const y1 = cy + Math.sin(a1) * innerR
        const x2 = cx + Math.cos(a2) * innerR
        const y2 = cy + Math.sin(a2) * innerR
        const vx1 = cx + Math.cos(am) * (innerR * 0.42)
        const vy1 = cy + Math.sin(am) * (innerR * 0.42)
        const vx2 = cx + Math.cos(am) * (innerR * 0.72)
        const vy2 = cy + Math.sin(am) * (innerR * 0.72)
        return (
          <g key={i}>
            <path
              d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${innerR.toFixed(1)} ${innerR.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
              fill={i % 2 === 0 ? segFill : segAltFill}
            />
            <line
              x1={vx1.toFixed(1)}
              y1={vy1.toFixed(1)}
              x2={vx2.toFixed(1)}
              y2={vy2.toFixed(1)}
              stroke={vesicleStroke}
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>
        )
      })}
      <circle cx={cx} cy={cy} r="3.4" fill={pithFill} />
      <path
        d={`M ${cx - r * 0.55} ${cy - r * 0.45} A ${r * 0.72} ${r * 0.72} 0 0 1 ${cx + r * 0.18} ${cy - r * 0.72}`}
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Citrus fruits
     ======================================================================== */
  'grapefruit': (uid) => (
    <VocabSvgCanvas bg="#fff7f5">
      <defs>
        <radialGradient id={`${uid}-gf`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="58%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#f43f5e" />
        </radialGradient>
      </defs>
      <GroundShadow cx={152} cy={162} rx={94} ry={10} />
      {/* Whole blushed yellow-coral grapefruit on left */}
      <BotanicalLeaf x={112} y={44} angle={-28} len={32} wid={14} fill="#16a34a" />
      <path d="M 112 52 Q 110 42 115 36" stroke="#5c4033" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="112" cy="96" rx="48" ry="43" fill={`url(#${uid}-gf)`} stroke={INK} strokeWidth="2.5" />
      <path d="M 80 74 A 34 30 0 0 1 112 62" stroke="#fef9c3" strokeWidth="3" strokeLinecap="round" opacity="0.78" />
      <circle cx="128" cy="108" r="1.4" fill="#be123c" opacity="0.45" />
      <circle cx="136" cy="98" r="1.4" fill="#be123c" opacity="0.45" />
      <circle cx="122" cy="118" r="1.4" fill="#be123c" opacity="0.45" />
      {/* Ruby-red halved grapefruit in front-right with thick white pith */}
      <CitrusWheel
        cx={192}
        cy={112}
        r={44}
        rindFill="#fb923c"
        pithFill="#fff5f5"
        segFill="#e11d48"
        segAltFill="#f43f5e"
        vesicleStroke="#fda4af"
        segments={10}
        rindThick={4}
        pithThick={5.6}
      />
    </VocabSvgCanvas>
  ),

  'lemon': () => (
    <VocabSvgCanvas bg="#fefdf2">
      <GroundShadow cx={152} cy={160} rx={90} ry={9} />
      {/* Whole canary-yellow lemon with iconic pointed mamilla ends on both sides */}
      <BotanicalLeaf x={80} y={66} angle={-135} len={28} wid={12} fill="#16a34a" />
      <BotanicalLeaf x={84} y={64} angle={-45} len={26} wid={11} fill="#22c55e" />
      <path
        d="M 56 96 C 62 90 66 64 114 64 C 160 64 166 89 174 96 C 166 103 160 128 114 128 C 66 128 62 102 56 96 Z"
        fill="#facc15"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 80 80 Q 112 70 144 78"
        stroke="#fef9c3"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.88"
      />
      <circle cx="128" cy="108" r="1.3" fill="#ca8a04" />
      <circle cx="138" cy="102" r="1.3" fill="#ca8a04" />
      <circle cx="118" cy="113" r="1.3" fill="#ca8a04" />
      {/* Fresh lemon wheel slice in front-right */}
      <CitrusWheel
        cx={198}
        cy={114}
        r={35}
        rindFill="#eab308"
        pithFill="#fefce8"
        segFill="#fde047"
        segAltFill="#facc15"
        vesicleStroke="#fef9c3"
        segments={8}
        rindThick={3.4}
        pithThick={3.6}
      />
      {/* Zesty lemon wedge accent in front */}
      <path
        d="M 122 146 A 32 32 0 0 0 176 146 Z"
        fill="#eab308"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 127 146 A 27 27 0 0 0 171 146 Z" fill="#fefce8" />
      <path d="M 131 146 A 23 23 0 0 0 167 146 Z" fill="#fde047" />
    </VocabSvgCanvas>
  ),

  'lime': () => (
    <VocabSvgCanvas bg="#f2fdf6">
      <GroundShadow cx={152} cy={159} rx={86} ry={9} />
      {/* Compact emerald-green whole lime */}
      <BotanicalLeaf x={92} y={56} angle={-32} len={27} wid={12} fill="#15803d" vein="#052e16" />
      <path d="M 92 62 L 88 52" stroke="#14532d" strokeWidth="2.8" strokeLinecap="round" />
      <path
        d="M 66 98 C 70 93 75 66 112 66 C 149 66 153 93 158 98 C 153 103 149 130 112 130 C 75 130 70 103 66 98 Z"
        fill="#16a34a"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 86 80 Q 110 73 132 80" stroke="#bbf7d0" strokeWidth="2.8" strokeLinecap="round" opacity="0.82" />
      <circle cx="124" cy="112" r="1.3" fill="#14532d" opacity="0.6" />
      <circle cx="133" cy="105" r="1.3" fill="#14532d" opacity="0.6" />
      {/* Chartreuse lime wheel slice */}
      <CitrusWheel
        cx={194}
        cy={106}
        r={31}
        rindFill="#15803d"
        pithFill="#ecfccb"
        segFill="#84cc16"
        segAltFill="#a3e635"
        vesicleStroke="#ecfccb"
        segments={8}
        rindThick={3.2}
        pithThick={2.8}
      />
      {/* Tilted cocktail lime wedge in front */}
      <g transform="translate(154 142) rotate(-14)">
        <path d="M -30 -4 A 30 28 0 0 0 30 -4 Z" fill="#15803d" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M -25 -4 A 25 23 0 0 0 25 -4 Z" fill="#ecfccb" />
        <path d="M -22 -4 A 22 20 0 0 0 22 -4 Z" fill="#a3e635" />
        <line x1="0" y1="-4" x2="-12" y2="12" stroke="#ecfccb" strokeWidth="1.6" />
        <line x1="0" y1="-4" x2="12" y2="12" stroke="#ecfccb" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'mandarin': () => (
    <VocabSvgCanvas bg="#fff8f0">
      <GroundShadow cx={152} cy={160} rx={96} ry={10} />
      {/* Flattened oblate whole mandarin sitting in loose curled orange peel */}
      <BotanicalLeaf x={118} y={50} angle={-22} len={26} wid={11} fill="#16a34a" />
      <path d="M 118 56 L 118 47" stroke="#5c4033" strokeWidth="3" strokeLinecap="round" />
      {/* Flattened oblate body */}
      <ellipse cx="118" cy="88" rx="43" ry="31" fill="#f97316" stroke={INK} strokeWidth="2.4" />
      <path d="M 108 58 Q 118 63 128 58" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 88 74 A 28 20 0 0 1 118 65" stroke="#fed7aa" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
      {/* Loose flower-like peeled mandarin skin petals at base */}
      <path
        d="M 72 110 Q 58 122 76 130 Q 96 132 108 118 Z"
        fill="#fb923c"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M 78 114 Q 70 122 82 126 Q 94 126 102 117 Z" fill="#fff7ed" />
      <path
        d="M 156 108 Q 174 118 160 128 Q 140 132 128 118 Z"
        fill="#fb923c"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M 151 112 Q 162 119 152 124 Q 140 125 133 117 Z" fill="#fff7ed" />
      {/* Three separated crescent mandarin segments in front-right */}
      {[
        { x: 184, y: 122, rot: -18, fill: '#fb923c' },
        { x: 212, y: 128, rot: 8, fill: '#f97316' },
        { x: 164, y: 138, rot: 28, fill: '#fdba74' },
      ].map((seg, idx) => (
        <g key={idx} transform={`translate(${seg.x} ${seg.y}) rotate(${seg.rot})`}>
          <path
            d="M -20 -6 C -16 -20 16 -20 20 -6 C 18 12 -18 12 -20 -6 Z"
            fill={seg.fill}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M -12 -8 Q 0 -13 12 -8" stroke="#fff7ed" strokeWidth="1.7" strokeLinecap="round" opacity="0.8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'orange (fruit)': () => (
    <VocabSvgCanvas bg="#fff9f2">
      <GroundShadow cx={152} cy={161} rx={92} ry={10} />
      {/* Classic spherical navel orange */}
      <BotanicalLeaf x={112} y={44} angle={-145} len={26} wid={12} fill="#15803d" />
      <BotanicalLeaf x={116} y={44} angle={-28} len={30} wid={13} fill="#22c55e" />
      <path d="M 114 50 L 114 40" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="114" cy="94" r="44" fill="#f97316" stroke={INK} strokeWidth="2.5" />
      {/* Subtle dimpled citrus pores and specular shine */}
      <path d="M 84 72 A 31 31 0 0 1 114 59" stroke="#ffedd5" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      <circle cx="132" cy="108" r="1.4" fill="#c2410c" opacity="0.6" />
      <circle cx="140" cy="98" r="1.4" fill="#c2410c" opacity="0.6" />
      <circle cx="125" cy="118" r="1.4" fill="#c2410c" opacity="0.6" />
      <circle cx="136" cy="116" r="1.4" fill="#c2410c" opacity="0.6" />
      {/* Navel dimple at bottom */}
      <path d="M 109 133 Q 114 129 119 133" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Bright halved orange cross-section on right */}
      <CitrusWheel
        cx={194}
        cy={114}
        r={38}
        rindFill="#ea580c"
        pithFill="#fff7ed"
        segFill="#f97316"
        segAltFill="#fb923c"
        vesicleStroke="#ffedd5"
        segments={8}
        rindThick={3.8}
        pithThick={3.8}
      />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Berries, grapes, and currants
     ======================================================================== */
  'blackberries': () => {
    const renderBlackberry = (cx, cy, rot) => {
      const rows = [
        [[-12, -16], [0, -18], [12, -16]],
        [[-16, -4], [-5, -6], [6, -6], [16, -4]],
        [[-13, 8], [-4, 8], [5, 8], [13, 8]],
        [[-7, 19], [0, 21], [7, 19]],
      ]
      return (
        <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
          {rows.flat().map(([dx, dy], idx) => (
            <g key={idx}>
              <circle cx={dx} cy={dy} r="8.6" fill="#1e1b4b" stroke="#0f172a" strokeWidth="1.9" />
              <circle cx={dx - 2.4} cy={dy - 2.6} r="2.2" fill="#818cf8" opacity="0.82" />
            </g>
          ))}
          {/* Spiky green bramble calyx cap */}
          <path
            d="M -16 -22 L -6 -17 L 0 -27 L 6 -17 L 16 -22 L 8 -13 L -8 -13 Z"
            fill="#16a34a"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M 0 -24 L 0 -34" stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )
    }

    return (
      <VocabSvgCanvas bg="#f6f5fb">
        <GroundShadow cx={152} cy={158} rx={80} ry={9} />
        {/* Thorny bramble stem and serrated leaves behind */}
        <path d="M 88 52 Q 152 36 214 58" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M 132 42 L 135 35 L 139 42 Z" fill="#15803d" />
        <path d="M 176 45 L 180 38 L 183 46 Z" fill="#15803d" />
        <BotanicalLeaf x={92} y={52} angle={155} len={32} wid={15} fill="#22c55e" />
        <BotanicalLeaf x={208} y={56} angle={22} len={32} wid={15} fill="#16a34a" />
        {renderBlackberry(124, 102, -12)}
        {renderBlackberry(182, 108, 14)}
      </VocabSvgCanvas>
    )
  },

  'blackcurrants': () => {
    const berries = [
      [126, 76],
      [172, 80],
      [116, 102],
      [164, 106],
      [130, 128],
      [160, 132],
      [146, 150],
    ]
    return (
      <VocabSvgCanvas bg="#f5f4fb">
        <GroundShadow cx={152} cy={168} rx={68} ry={8} />
        {/* Lobed currant leaf at top */}
        <BotanicalLeaf x={148} y={36} angle={-155} len={34} wid={16} fill="#16a34a" />
        <BotanicalLeaf x={148} y={36} angle={-25} len={34} wid={16} fill="#22c55e" />
        {/* Drooping raceme stem (strig) */}
        <path d="M 148 34 Q 146 92 146 144" stroke="#65a30d" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        {berries.map(([bx, by], i) => (
          <g key={i}>
            <line x1="147" y1={by - 12} x2={bx} y2={by} stroke="#65a30d" strokeWidth="2" />
            <circle cx={bx} cy={by} r="12.5" fill="#2e1065" stroke={INK} strokeWidth="2.2" />
            <circle cx={bx - 3.5} cy={by - 3.8} r="3.2" fill="#a78bfa" opacity="0.72" />
            {/* Signature dried blossom tail at bottom of each blackcurrant */}
            <path
              d={`M ${bx - 3} ${by + 12} L ${bx} ${by + 16} L ${bx + 3} ${by + 12}`}
              stroke="#78350f"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        ))}
        {/* Sliced blackcurrant on right showing deep cassis-magenta interior */}
        <circle cx="212" cy="134" r="15" fill="#2e1065" stroke={INK} strokeWidth="2.2" />
        <circle cx="212" cy="134" r="11.5" fill="#9d174d" />
        <circle cx="212" cy="134" r="4" fill="#fbcfe8" opacity="0.65" />
      </VocabSvgCanvas>
    )
  },

  'blueberry / blueberries': () => (
    <VocabSvgCanvas bg="#f2f6fd">
      <GroundShadow cx={152} cy={156} rx={84} ry={9} />
      {/* Smooth oval blueberry foliage behind */}
      <BotanicalLeaf x={118} y={64} angle={-140} len={36} wid={16} fill="#16a34a" />
      <BotanicalLeaf x={176} y={62} angle={-32} len={36} wid={16} fill="#22c55e" />
      {/* Back-center large indigo blueberry */}
      <g>
        <ellipse cx="150" cy="86" rx="28" ry="25" fill="#1d4ed8" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="144" cy="78" rx="14" ry="9" fill="#93c5fd" opacity="0.42" />
        {/* 5-pointed star blossom crown */}
        <path
          d="M 140 68 L 146 73 L 150 65 L 154 73 L 160 68 L 156 76 L 144 76 Z"
          fill="#1e1b4b"
          stroke="#93c5fd"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </g>
      {/* Front-left plump blueberry */}
      <g>
        <ellipse cx="112" cy="118" rx="30" ry="26" fill="#2563eb" stroke={INK} strokeWidth="2.4" />
        <path d="M 92 108 A 18 14 0 0 1 114 99" stroke="#bfdbfe" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <path
          d="M 101 102 L 107 107 L 112 98 L 117 107 L 123 102 L 119 111 L 105 111 Z"
          fill="#1e1b4b"
          stroke="#93c5fd"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </g>
      {/* Front-right plump blueberry */}
      <g>
        <ellipse cx="186" cy="120" rx="29" ry="25" fill="#1e40af" stroke={INK} strokeWidth="2.4" />
        <path d="M 168 110 A 18 14 0 0 1 188 102" stroke="#93c5fd" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
        <path
          d="M 176 105 L 182 110 L 187 102 L 192 110 L 198 105 L 194 114 L 180 114 Z"
          fill="#1e1b4b"
          stroke="#93c5fd"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'cranberries': () => (
    <VocabSvgCanvas bg="#fdf3f4">
      <GroundShadow cx={152} cy={158} rx={88} ry={9} />
      {/* Wiry trailing cranberry vine with small oval evergreen leaves */}
      <path d="M 62 72 Q 134 46 232 76" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      {[
        [82, 64, -145],
        [114, 56, -35],
        [156, 56, -150],
        [196, 64, -25],
      ].map(([lx, ly, ang], idx) => (
        <BotanicalLeaf key={idx} x={lx} y={ly} angle={ang} len={20} wid={9} fill="#15803d" />
      ))}
      {/* Hanging glossy scarlet-ruby oval cranberries */}
      {[
        [96, 98, -14],
        [136, 92, 8],
        [174, 102, -10],
      ].map(([cx, cy, rot], idx) => (
        <g key={idx}>
          <path d={`M ${cx} 60 Q ${cx - 4} 76 ${cx} ${cy - 18}`} stroke="#65a30d" strokeWidth="2" fill="none" />
          <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
            <ellipse cx="0" cy="0" rx="17" ry="20" fill="#dc2626" stroke={INK} strokeWidth="2.3" />
            <path d="M -8 -10 A 10 12 0 0 1 2 -14" stroke="#fecaca" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </g>
      ))}
      {/* Equatorial halved cranberry in foreground right showing iconic 4 air chambers */}
      <g transform="translate(204 126)">
        <circle cx="0" cy="0" r="24" fill="#b91c1c" stroke={INK} strokeWidth="2.4" />
        <circle cx="0" cy="0" r="19" fill="#fff1f2" />
        {[
          [-6, -6],
          [6, -6],
          [-6, 6],
          [6, 6],
        ].map(([ax, ay], i) => (
          <g key={i}>
            <ellipse cx={ax} cy={ay} rx="4.6" ry="4.6" fill="#fda4af" stroke="#be123c" strokeWidth="1.5" />
            <circle cx={ax * 0.65} cy={ay * 0.65} r="1.5" fill="#78350f" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'currant': () => (
    <VocabSvgCanvas bg="#faf6f2">
      <GroundShadow cx={152} cy={160} rx={92} ry={9} />
      {/* Small sprig of tiny seedless black Corinth grapes on top-left for botanical scale */}
      <BotanicalLeaf x={82} y={54} angle={-145} len={24} wid={12} fill="#16a34a" />
      <path d="M 82 54 Q 96 46 106 58" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {[
        [92, 66],
        [104, 68],
        [98, 77],
        [86, 76],
        [96, 87],
      ].map(([gx, gy], i) => (
        <circle key={i} cx={gx} cy={gy} r="6.5" fill="#312e81" stroke={INK} strokeWidth="1.8" />
      ))}
      {/* Wooden baking spoon + heap of tiny dark wrinkled Zante currants */}
      <path
        d="M 244 78 L 182 104"
        stroke="#b47b4c"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 244 78 L 182 104"
        stroke={INK}
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        opacity="0.18"
      />
      <ellipse cx="152" cy="118" rx="44" ry="24" fill="#d6a87c" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="152" cy="115" rx="38" ry="18" fill="#85532c" opacity="0.35" />
      {/* Tiny dried seedless currants piled in spoon and scattered beside it */}
      {[
        [132, 114], [145, 109], [158, 111], [170, 115],
        [138, 121], [151, 119], [164, 121], [146, 102],
        [159, 103], [126, 120], [176, 120],
        [102, 142], [116, 146], [130, 148], [192, 144], [206, 140],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <ellipse cx={cx} cy={cy} rx="6.2" ry="5" fill="#1e1b4b" stroke={INK} strokeWidth="1.6" />
          <path d={`M ${cx - 2.5} ${cy - 1} Q ${cx} ${cy + 1} ${cx + 2.5} ${cy - 1}`} stroke="#6366f1" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'gooseberries': () => (
    <VocabSvgCanvas bg="#f4fbf4">
      <GroundShadow cx={152} cy={162} rx={84} ry={9} />
      {/* Thorny gooseberry branch across top */}
      <path d="M 58 56 Q 152 40 246 58" stroke="#78350f" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      {/* Distinct sharp thorns on branch */}
      <polygon points="96,49 100,38 104,48" fill="#78350f" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="150,45 154,34 158,45" fill="#78350f" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="204,50 208,39 212,51" fill="#78350f" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <BotanicalLeaf x={78} y={52} angle={145} len={28} wid={14} fill="#16a34a" />
      <BotanicalLeaf x={226} y={54} angle={32} len={28} wid={14} fill="#22c55e" />
      {/* Three translucent striped pale-green gooseberries hanging down */}
      {[
        { cx: 106, cy: 108, rx: 22, ry: 27, stemY: 50 },
        { cx: 156, cy: 116, rx: 24, ry: 29, stemY: 46 },
        { cx: 204, cy: 106, rx: 21, ry: 26, stemY: 51 },
      ].map((b, idx) => (
        <g key={idx}>
          <line x1={b.cx} y1={b.stemY} x2={b.cx} y2={b.cy - b.ry} stroke="#65a30d" strokeWidth="2.2" />
          <ellipse cx={b.cx} cy={b.cy} rx={b.rx} ry={b.ry} fill="#86efac" stroke={INK} strokeWidth="2.3" />
          {/* Characteristic translucent meridian veins */}
          <path d={`M ${b.cx} ${b.cy - b.ry + 2} L ${b.cx} ${b.cy + b.ry - 2}`} stroke="#ecfccb" strokeWidth="2" opacity="0.9" />
          <path
            d={`M ${b.cx} ${b.cy - b.ry + 2} Q ${b.cx - b.rx * 0.72} ${b.cy} ${b.cx} ${b.cy + b.ry - 2}`}
            stroke="#ecfccb"
            strokeWidth="1.8"
            fill="none"
            opacity="0.88"
          />
          <path
            d={`M ${b.cx} ${b.cy - b.ry + 2} Q ${b.cx + b.rx * 0.72} ${b.cy} ${b.cx} ${b.cy + b.ry - 2}`}
            stroke="#ecfccb"
            strokeWidth="1.8"
            fill="none"
            opacity="0.88"
          />
          {/* Dried brown blossom tuft at bottom */}
          <path
            d={`M ${b.cx - 3.5} ${b.cy + b.ry} L ${b.cx} ${b.cy + b.ry + 6} L ${b.cx + 3.5} ${b.cy + b.ry}`}
            stroke="#78350f"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'grape / grapes': () => {
    const bunch = [
      [126, 72, '#7e22ce'], [148, 70, '#9333ea'], [170, 72, '#7e22ce'], [190, 78, '#6b21a8'],
      [118, 92, '#9333ea'], [140, 90, '#a855f7'], [162, 90, '#9333ea'], [182, 94, '#7e22ce'],
      [130, 110, '#7e22ce'], [152, 110, '#a855f7'], [172, 112, '#9333ea'],
      [142, 129, '#9333ea'], [162, 130, '#7e22ce'],
      [152, 147, '#6b21a8'],
    ]
    return (
      <VocabSvgCanvas bg="#f7f5fc">
        <GroundShadow cx={152} cy={169} rx={66} ry={8} />
        {/* Woody vine stem + curling green tendril + grape leaf */}
        <path d="M 118 36 Q 152 46 188 38" stroke="#78350f" strokeWidth="3.8" strokeLinecap="round" fill="none" />
        <line x1="154" y1="42" x2="154" y2="62" stroke="#78350f" strokeWidth="3.4" strokeLinecap="round" />
        {/* Spiraling green vine tendril */}
        <path
          d="M 176 41 C 194 40 202 54 192 60 C 184 64 180 54 188 50 C 196 46 210 56 204 68"
          stroke="#16a34a"
          strokeWidth="2.3"
          strokeLinecap="round"
          fill="none"
        />
        <BotanicalLeaf x={136} y={42} angle={152} len={36} wid={18} fill="#22c55e" />
        {/* Conical bunch of plump glossy purple grapes */}
        {bunch.map(([gx, gy, fill], idx) => (
          <g key={idx}>
            <circle cx={gx} cy={gy} r="13.8" fill={fill} stroke={INK} strokeWidth="2.2" />
            <circle cx={gx - 4.2} cy={gy - 4.2} r="3.4" fill="#f3e8ff" opacity="0.78" />
          </g>
        ))}
      </VocabSvgCanvas>
    )
  },

  'raspberries': () => (
    <VocabSvgCanvas bg="#fff4f6">
      <GroundShadow cx={152} cy={158} rx={80} ry={9} />
      <BotanicalLeaf x={118} y={54} angle={-145} len={30} wid={14} fill="#16a34a" />
      <BotanicalLeaf x={122} y={54} angle={-32} len={28} wid={13} fill="#22c55e" />
      {/* Left upright raspberry with leafy calyx cap */}
      <g transform="translate(116 104)">
        {[
          [-13, -15], [0, -17], [13, -15],
          [-17, -3], [-6, -5], [6, -5], [17, -3],
          [-14, 9], [-4, 9], [5, 9], [14, 9],
          [-7, 20], [0, 22], [7, 20],
        ].map(([dx, dy], i) => (
          <g key={i}>
            <circle cx={dx} cy={dy} r="8.5" fill="#e11d48" stroke={INK} strokeWidth="1.9" />
            <circle cx={dx - 2.2} cy={dy - 2.4} r="2.1" fill="#fda4af" />
          </g>
        ))}
        <path
          d="M -16 -22 L -6 -16 L 0 -28 L 6 -16 L 16 -22 L 8 -12 L -8 -12 Z"
          fill="#16a34a"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="0" y1="-26" x2="0" y2="-40" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Right tilted raspberry revealing the signature hollow thimble cavity! */}
      <g transform="translate(188 112) rotate(18)">
        {[
          [-15, -4], [15, -4],
          [-17, 7], [-6, 8], [6, 8], [17, 7],
          [-13, 18], [-4, 19], [5, 19], [13, 18],
          [-6, 28], [6, 28],
        ].map(([dx, dy], i) => (
          <g key={i}>
            <circle cx={dx} cy={dy} r="8.2" fill="#f43f5e" stroke={INK} strokeWidth="1.9" />
            <circle cx={dx - 2} cy={dy - 2} r="2" fill="#fecdd3" />
          </g>
        ))}
        {/* Rim of drupelets around hollow thimble opening */}
        {[-12, -4, 4, 12].map((rx, idx) => (
          <circle key={idx} cx={rx} cy="-11" r="6.8" fill="#e11d48" stroke={INK} strokeWidth="1.8" />
        ))}
        <ellipse cx="0" cy="-6" rx="11.5" ry="6.8" fill="#881337" stroke={INK} strokeWidth="1.9" />
      </g>
    </VocabSvgCanvas>
  ),

  'redcurrants': () => {
    const berries = [
      [130, 74],
      [174, 78],
      [120, 98],
      [168, 102],
      [132, 122],
      [166, 126],
      [146, 144],
      [158, 154],
    ]
    return (
      <VocabSvgCanvas bg="#fff5f5">
        <GroundShadow cx={152} cy={170} rx={64} ry={7} />
        {/* Three-lobed serrated green leaf at top */}
        <BotanicalLeaf x={150} y={36} angle={-152} len={32} wid={15} fill="#16a34a" />
        <BotanicalLeaf x={150} y={36} angle={-28} len={32} wid={15} fill="#22c55e" />
        <BotanicalLeaf x={150} y={34} angle={-90} len={24} wid={12} fill="#15803d" />
        {/* Delicate pendulous lime-green strig stem */}
        <path d="M 150 36 C 146 74 148 114 152 150" stroke="#84cc16" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        {berries.map(([bx, by], idx) => (
          <g key={idx}>
            <line x1="149" y1={by - 12} x2={bx} y2={by} stroke="#84cc16" strokeWidth="1.8" />
            {/* Jewel-like translucent ruby berry with subtle glowing interior */}
            <circle cx={bx} cy={by} r="11.5" fill="#ef4444" stroke={INK} strokeWidth="2.1" />
            <circle cx={bx + 2} cy={by + 2} r="5.5" fill="#fca5a5" opacity="0.45" />
            <ellipse cx={bx + 1} cy={by + 1} rx="1.6" ry="2.6" fill="#991b1b" opacity="0.45" />
            <circle cx={bx - 3.6} cy={by - 3.8} r="3" fill="#ffffff" opacity="0.88" />
          </g>
        ))}
      </VocabSvgCanvas>
    )
  },

  'strawberry / strawberries': () => (
    <VocabSvgCanvas bg="#fff5f6">
      <GroundShadow cx={152} cy={160} rx={88} ry={9} />
      {/* Whole iconic conical heart-shaped strawberry on left */}
      <g transform="translate(114 100)">
        <path d="M 0 -40 L -2 -52" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
        <path
          d="M 0 -34 C 28 -36 38 -14 32 10 C 26 30 10 46 0 48 C -10 46 -26 30 -32 10 C -38 -14 -28 -36 0 -34 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.5"
        />
        {/* Leafy green calyx crown */}
        <path
          d="M 0 -38 L -14 -44 L -8 -30 L -26 -30 L -10 -20 L 0 -28 L 10 -20 L 26 -30 L 8 -30 L 14 -44 Z"
          fill="#16a34a"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Crisp yellow achenes (seeds) */}
        {[
          [-16, -8], [0, -10], [16, -8],
          [-20, 6], [-7, 5], [7, 5], [20, 6],
          [-13, 20], [0, 19], [13, 20],
          [-5, 33], [5, 33],
        ].map(([sx, sy], idx) => (
          <ellipse key={idx} cx={sx} cy={sy} rx="1.7" ry="2.5" fill="#fde047" />
        ))}
        <path d="M -22 -14 Q -26 0 -20 14" stroke="#fecaca" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.75" />
      </g>
      {/* Halved strawberry on right showing white-pink pith core */}
      <g transform="translate(194 108) rotate(10)">
        <path
          d="M 0 -30 C 25 -32 34 -12 28 10 C 22 28 8 42 0 44 C -8 42 -22 28 -28 10 C -34 -12 -25 -32 0 -30 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path
          d="M 0 -23 C 18 -24 25 -9 20 8 C 16 22 6 33 0 35 C -6 33 -16 22 -20 8 C -25 -9 -18 -24 0 -23 Z"
          fill="#fda4af"
        />
        <path
          d="M 0 -16 C 10 -16 13 -4 10 8 C 7 18 2 24 0 26 C -2 24 -7 18 -10 8 C -13 -4 -10 -16 0 -16 Z"
          fill="#fff1f2"
        />
        <path
          d="M -18 -30 L -6 -24 L 0 -35 L 6 -24 L 18 -30 L 8 -20 L -8 -20 Z"
          fill="#22c55e"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Orchard fruits and stone fruits
     ======================================================================== */
  'apple': () => (
    <VocabSvgCanvas bg="#fef6f5">
      <GroundShadow cx={152} cy={160} rx={92} ry={10} />
      {/* Whole crimson orchard apple */}
      <g transform="translate(114 98)">
        <path d="M 0 -36 Q 4 -50 12 -54" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <BotanicalLeaf x={4} y={-44} angle={-18} len={28} wid={13} fill="#22c55e" />
        <path
          d="M 0 -34 C -16 -46 -44 -36 -44 -4 C -44 26 -24 46 -6 46 C -2 46 0 43 0 43 C 0 43 2 46 6 46 C 24 46 44 26 44 -4 C 44 -36 16 -46 0 -34 Z"
          fill="#dc2626"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M -9 -33 Q 0 -28 9 -33" stroke="#991b1b" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M -30 -18 A 24 28 0 0 0 -28 12" stroke="#fca5a5" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.82" />
      </g>
      {/* Halved apple on right showing crisp cream flesh and two teardrop seeds */}
      <g transform="translate(196 108)">
        <path
          d="M 0 -28 C -14 -38 -36 -30 -36 -4 C -36 20 -20 36 -5 36 C -1 36 0 34 0 34 C 0 34 1 36 5 36 C 20 36 36 20 36 -4 C 36 -30 14 -38 0 -28 Z"
          fill="#dc2626"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path
          d="M 0 -24 C -12 -33 -31 -26 -31 -4 C -31 17 -17 31 -4 31 L 4 31 C 17 31 31 17 31 -4 C 31 -26 12 -33 0 -24 Z"
          fill="#fefce8"
        />
        <line x1="0" y1="-28" x2="0" y2="34" stroke="#fde68a" strokeWidth="1.6" />
        <ellipse cx="-6.5" cy="2" rx="3" ry="5.5" transform="rotate(-14 -6.5 2)" fill="#451a03" />
        <ellipse cx="6.5" cy="2" rx="3" ry="5.5" transform="rotate(14 6.5 2)" fill="#451a03" />
      </g>
    </VocabSvgCanvas>
  ),

  'apricot': (uid) => (
    <VocabSvgCanvas bg="#fff9f0">
      <defs>
        <radialGradient id={`${uid}-ap`} cx="65%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#ea580c" />
        </radialGradient>
      </defs>
      <GroundShadow cx={152} cy={159} rx={88} ry={9} />
      {/* Whole golden-amber apricot with coral blush & prominent suture crease */}
      <BotanicalLeaf x={110} y={52} angle={-148} len={28} wid={14} fill="#16a34a" />
      <path d="M 112 58 L 112 46" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="112" cy="98" rx="37" ry="40" fill={`url(#${uid}-ap)`} stroke={INK} strokeWidth="2.4" />
      {/* Characteristic apricot vertical cleft line */}
      <path d="M 112 58 C 100 78 100 116 112 138" stroke="#c2410c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M 86 78 A 24 26 0 0 1 104 66" stroke="#fef3c7" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.8" />
      {/* Halved apricot on right showing smooth dark almond-shaped stone */}
      <g transform="translate(192 106)">
        <ellipse cx="0" cy="0" rx="34" ry="37" fill="#ea580c" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="0" cy="0" rx="30" ry="33" fill="#fdba74" />
        <ellipse cx="0" cy="2" rx="12" ry="17" fill="#78350f" stroke={INK} strokeWidth="2" />
        <path d="M -4 -7 A 7 11 0 0 1 2 -11" stroke="#b45309" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'cherries': () => (
    <VocabSvgCanvas bg="#fff5f6">
      <GroundShadow cx={152} cy={162} rx={78} ry={9} />
      {/* Twin arching green stems joined at top node + serrated cherry leaf */}
      <BotanicalLeaf x={156} y={38} angle={18} len={36} wid={15} fill="#22c55e" />
      <path
        d="M 112 112 C 110 74 134 46 156 36 C 172 52 192 78 194 116"
        stroke="#16a34a"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="156" cy="36" r="3.8" fill="#78350f" stroke={INK} strokeWidth="1.8" />
      {/* Left glossy crimson heart-dimpled cherry */}
      <g transform="translate(112 126) rotate(-10)">
        <path
          d="M 0 -20 C -14 -30 -32 -18 -30 4 C -28 24 -12 32 0 32 C 12 32 28 24 30 4 C 32 -18 14 -30 0 -20 Z"
          fill="#be123c"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path d="M -18 -8 A 16 18 0 0 0 -16 12" stroke="#fda4af" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <circle cx="-14" cy="-12" r="2.6" fill="#ffffff" opacity="0.9" />
      </g>
      {/* Right glossy crimson cherry */}
      <g transform="translate(194 130) rotate(8)">
        <path
          d="M 0 -20 C -14 -30 -32 -18 -30 4 C -28 24 -12 32 0 32 C 12 32 28 24 30 4 C 32 -18 14 -30 0 -20 Z"
          fill="#e11d48"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path d="M -18 -8 A 16 18 0 0 0 -16 12" stroke="#fecdd3" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <circle cx="-14" cy="-12" r="2.6" fill="#ffffff" opacity="0.9" />
      </g>
    </VocabSvgCanvas>
  ),

  'nectarine': (uid) => (
    <VocabSvgCanvas bg="#fff6f2">
      <defs>
        <radialGradient id={`${uid}-nec`} cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="38%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#be123c" />
        </radialGradient>
      </defs>
      <GroundShadow cx={152} cy={160} rx={90} ry={9} />
      {/* Mirror-smooth glossy crimson-and-gold nectarine */}
      <BotanicalLeaf x={112} y={50} angle={-152} len={30} wid={11} fill="#15803d" />
      <circle cx="112" cy="98" r="41" fill={`url(#${uid}-nec)`} stroke={INK} strokeWidth="2.5" />
      <path d="M 112 57 C 124 76 124 118 112 139" stroke="#881337" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Sharp glass-like highlight + twinkle showing smooth fuzz-free skin */}
      <path d="M 82 82 A 28 28 0 0 1 104 65" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" fill="none" opacity="0.9" />
      <StarFourPoint cx={86} cy={72} r={6.5} fill="#ffffff" className="vv-anim-twinkle" />
      {/* Halved yellow-fleshed nectarine with red rays around deeply pitted stone */}
      <g transform="translate(194 108)">
        <circle cx="0" cy="0" r="36" fill="#be123c" stroke={INK} strokeWidth="2.4" />
        <circle cx="0" cy="0" r="32" fill="#fde047" />
        {/* Red sunburst rays around pit */}
        {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => {
          const a = (deg * Math.PI) / 180
          return (
            <line
              key={deg}
              x1={(Math.cos(a) * 11).toFixed(1)}
              y1={(Math.sin(a) * 14).toFixed(1)}
              x2={(Math.cos(a) * 21).toFixed(1)}
              y2={(Math.sin(a) * 24).toFixed(1)}
              stroke="#e11d48"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          )
        })}
        <ellipse cx="0" cy="0" rx="12" ry="16" fill="#78350f" stroke={INK} strokeWidth="2" />
        <circle cx="-3" cy="-4" r="1.5" fill="#451a03" />
        <circle cx="3" cy="2" r="1.5" fill="#451a03" />
        <circle cx="-2" cy="6" r="1.5" fill="#451a03" />
      </g>
    </VocabSvgCanvas>
  ),

  'peach': (uid) => (
    <VocabSvgCanvas bg="#fff7f6">
      <defs>
        <linearGradient id={`${uid}-pch`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="48%" stopColor="#fda4af" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={161} rx={90} ry={9} />
      {/* Lance-shaped twin peach leaves */}
      <BotanicalLeaf x={134} y={50} angle={-152} len={36} wid={11} fill="#22c55e" />
      <BotanicalLeaf x={138} y={50} angle={-24} len={36} wid={11} fill="#16a34a" />
      {/* Soft pastel pink-and-cream heart-shaped velvety peach with pointed tip */}
      <path
        d="M 136 56 C 114 40 78 56 80 94 C 82 124 114 142 136 148 C 158 142 190 124 192 94 C 194 56 158 40 136 56 Z"
        fill={`url(#${uid}-pch)`}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Signature soft peach cleft curve */}
      <path
        d="M 136 56 C 120 76 118 112 136 146"
        stroke="#e11d48"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.65"
      />
      <path d="M 96 78 A 28 30 0 0 1 118 62" stroke="#fffbeb" strokeWidth="3.4" strokeLinecap="round" fill="none" opacity="0.78" />
      {/* Tender golden-pink peach crescent wedge in front-right */}
      <g transform="translate(204 128) rotate(-18)">
        <path d="M -32 -8 A 32 28 0 0 0 32 -8 Z" fill="#fb7185" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M -27 -8 A 27 23 0 0 0 27 -8 Z" fill="#fed7aa" />
        <path d="M -12 -8 A 12 9 0 0 0 12 -8 Z" fill="#f43f5e" opacity="0.65" />
      </g>
    </VocabSvgCanvas>
  ),

  'pear': () => (
    <VocabSvgCanvas bg="#f7fcef">
      <GroundShadow cx={152} cy={162} rx={88} ry={9} />
      {/* Classic bell-necked golden-green pear on left */}
      <g transform="translate(114 98)">
        <path d="M 0 -50 Q 4 -62 12 -64" stroke="#78350f" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <BotanicalLeaf x={3} y={-55} angle={-18} len={26} wid={12} fill="#16a34a" />
        <path
          d="M 0 -50 C -14 -50 -18 -32 -22 -18 C -28 2 -40 14 -38 32 C -36 50 -18 58 0 58 C 18 58 36 50 38 32 C 40 14 28 2 22 -18 C 18 -32 14 -50 0 -50 Z"
          fill="#a3e635"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Warm golden-russet blush & lenticel dots */}
        <ellipse cx="14" cy="24" rx="14" ry="18" fill="#facc15" opacity="0.45" />
        <path d="M -16 -22 Q -28 8 -24 30" stroke="#ecfccb" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.85" />
        <circle cx="10" cy="18" r="1.2" fill="#65a30d" />
        <circle cx="18" cy="28" r="1.2" fill="#65a30d" />
        <circle cx="6" cy="36" r="1.2" fill="#65a30d" />
      </g>
      {/* Lengthwise halved pear on right showing white flesh and seeds */}
      <g transform="translate(194 104)">
        <path d="M 0 -46 Q 3 -56 9 -58" stroke="#78350f" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path
          d="M 0 -46 C -12 -46 -16 -28 -20 -16 C -25 2 -34 12 -32 28 C -30 44 -15 52 0 52 C 15 52 30 44 32 28 C 34 12 25 2 20 -16 C 16 -28 12 -46 0 -46 Z"
          fill="#84cc16"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path
          d="M 0 -41 C -9 -41 -13 -25 -16 -14 C -21 2 -28 11 -27 26 C -25 40 -12 47 0 47 C 12 47 25 40 27 26 C 28 11 21 2 16 -14 C 13 -25 9 -41 0 -41 Z"
          fill="#fefce8"
        />
        <line x1="0" y1="-41" x2="0" y2="45" stroke="#fde68a" strokeWidth="1.6" />
        <ellipse cx="-5.5" cy="20" rx="2.8" ry="5" transform="rotate(-12 -5.5 20)" fill="#451a03" />
        <ellipse cx="5.5" cy="20" rx="2.8" ry="5" transform="rotate(12 5.5 20)" fill="#451a03" />
      </g>
    </VocabSvgCanvas>
  ),

  'plum': () => (
    <VocabSvgCanvas bg="#f7f4fc">
      <GroundShadow cx={152} cy={160} rx={88} ry={9} />
      {/* Plump royal-purple plum with dusty silvery-lavender bloom */}
      <BotanicalLeaf x={112} y={48} angle={-142} len={28} wid={13} fill="#16a34a" />
      <path d="M 114 56 L 114 42" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="114" cy="98" rx="38" ry="42" fill="#581c87" stroke={INK} strokeWidth="2.5" />
      {/* Silvery-lavender waxy bloom patch */}
      <ellipse cx="100" cy="90" rx="22" ry="28" fill="#ddd6fe" opacity="0.28" />
      <path d="M 114 56 C 126 78 126 118 114 140" stroke="#3b0764" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M 88 76 A 24 28 0 0 1 106 64" stroke="#f3e8ff" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.82" />
      {/* Halved plum on right revealing rich amber-gold juicy flesh and pointed pit */}
      <g transform="translate(192 108)">
        <ellipse cx="0" cy="0" rx="34" ry="38" fill="#581c87" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="0" cy="0" rx="30" ry="34" fill="#fbbf24" />
        <ellipse cx="0" cy="0" rx="22" ry="26" fill="#f59e0b" opacity="0.45" />
        <path
          d="M 0 -16 C 9 -10 10 10 0 16 C -10 10 -9 -10 0 -16 Z"
          fill="#78350f"
          stroke={INK}
          strokeWidth="2"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'pomegranate': () => (
    <VocabSvgCanvas bg="#fdf4f6">
      <GroundShadow cx={152} cy={162} rx={94} ry={10} />
      {/* Whole ruby-crimson pomegranate with signature flared 5-pointed calyx crown */}
      <g transform="translate(110 104)">
        <path
          d="M -14 -40 L -18 -56 L -7 -48 L 0 -58 L 7 -48 L 18 -56 L 14 -40 Z"
          fill="#be123c"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="0" r="42" fill="#be123c" stroke={INK} strokeWidth="2.5" />
        <path d="M -28 -16 A 28 28 0 0 1 -6 -32" stroke="#fda4af" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
      </g>
      {/* Split-open pomegranate half in front-right packed with faceted ruby arils */}
      <g transform="translate(192 108)">
        <circle cx="0" cy="0" r="40" fill="#9f1239" stroke={INK} strokeWidth="2.5" />
        <circle cx="0" cy="0" r="35" fill="#fef3c7" />
        {/* Two chambers packed with glistening ruby arils separated by cream membrane */}
        {[
          [-18, -14], [-9, -18], [-19, -4], [-9, -6], [-16, 8], [-8, 6], [-13, 18],
          [9, -18], [18, -14], [9, -6], [19, -4], [8, 6], [17, 8], [13, 18],
        ].map(([ax, ay], idx) => (
          <g key={idx}>
            <circle cx={ax} cy={ay} r="5.2" fill="#e11d48" stroke="#881337" strokeWidth="1.2" />
            <circle cx={ax - 1.5} cy={ay - 1.5} r="1.4" fill="#ffe4e6" />
          </g>
        ))}
        <path d="M 0 -34 Q 3 0 0 34" stroke="#fef3c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
      {/* Loose ruby jewel arils scattered at base */}
      {[
        [136, 152],
        [149, 156],
        [162, 151],
      ].map(([sx, sy], i) => (
        <g key={i}>
          <circle cx={sx} cy={sy} r="5" fill="#e11d48" stroke={INK} strokeWidth="1.6" />
          <circle cx={sx - 1.4} cy={sy - 1.4} r="1.3" fill="#ffffff" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'quince': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={162} rx={88} ry={9} />
      {/* Knobby, lumpy bright golden-yellow quince on left */}
      <g transform="translate(114 98)">
        <path d="M 0 -46 L 2 -56" stroke="#78350f" strokeWidth="3.4" strokeLinecap="round" />
        <BotanicalLeaf x={2} y={-50} angle={-22} len={30} wid={15} fill="#15803d" />
        {/* Characteristic irregular knobby pear-apple silhouette */}
        <path
          d="M 0 -45 C -16 -44 -20 -30 -26 -18 C -38 -6 -44 12 -40 30 C -36 46 -18 54 0 52 C 18 54 38 46 40 28 C 43 10 34 -8 24 -18 C 18 -32 14 -44 0 -45 Z"
          fill="#eab308"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Knobby rib contour lines & fuzzy calyx crown at bottom */}
        <path d="M -22 -6 Q -28 16 -18 38" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.65" />
        <path d="M 20 -4 Q 26 16 18 36" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.65" />
        <path d="M -14 -24 Q -24 -4 -20 14" stroke="#fef9c3" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.82" />
        <path d="M -6 51 L 0 46 L 6 51" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </g>
      {/* Halved quince on right showing dense cream flesh & multi-seed core */}
      <g transform="translate(196 106)">
        <path
          d="M 0 -38 C -13 -37 -18 -24 -22 -14 C -32 -4 -36 10 -33 25 C -30 39 -15 45 0 44 C 15 45 31 39 33 24 C 35 9 28 -5 20 -14 C 15 -26 12 -37 0 -38 Z"
          fill="#eab308"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path
          d="M 0 -33 C -10 -32 -15 -20 -18 -12 C -27 -3 -30 9 -28 22 C -25 34 -12 39 0 38 C 12 39 26 34 28 21 C 29 8 24 -4 16 -12 C 12 -22 9 -32 0 -33 Z"
          fill="#fef9c3"
        />
        <circle cx="0" cy="14" r="11" fill="none" stroke="#fde047" strokeWidth="1.8" />
        {[0, 72, 144, 216, 288].map((deg) => {
          const a = ((deg - 90) * Math.PI) / 180
          return (
            <circle
              key={deg}
              cx={(Math.cos(a) * 5.2).toFixed(1)}
              cy={(14 + Math.sin(a) * 5.2).toFixed(1)}
              r="2.2"
              fill="#78350f"
            />
          )
        })}
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Tropical fruits and melons
     ======================================================================== */
  'avocado': () => (
    <VocabSvgCanvas bg="#f4fbf4">
      <GroundShadow cx={152} cy={162} rx={90} ry={9} />
      {/* Whole dark pebbled Hass avocado tilted on left */}
      <g transform="translate(108 98) rotate(-10)">
        <rect x="-4" y="-54" width="8" height="7" rx="2" fill="#78350f" stroke={INK} strokeWidth="1.8" />
        <path
          d="M 0 -48 C -15 -48 -20 -28 -25 -12 C -32 8 -36 26 -28 42 C -20 54 -10 56 0 56 C 10 56 20 54 28 42 C 36 26 32 8 25 -12 C 20 -28 15 -48 0 -48 Z"
          fill="#14532d"
          stroke={INK}
          strokeWidth="2.5"
        />
        {/* Pebbled alligator-pear texture dots */}
        {[
          [-10, -24], [8, -20], [-14, -4], [4, 0], [16, 8],
          [-18, 18], [-2, 22], [12, 28], [-8, 38], [8, 42],
        ].map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r="1.8" fill="#052e16" opacity="0.65" />
        ))}
        <path d="M -14 -26 Q -22 2 -18 28" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.45" />
      </g>
      {/* Clean halved avocado on right with buttery lime-cream flesh & round brown pit */}
      <g transform="translate(190 100) rotate(6)">
        <path
          d="M 0 -48 C -15 -48 -20 -28 -25 -12 C -32 8 -36 26 -28 42 C -20 54 -10 56 0 56 C 10 56 20 54 28 42 C 36 26 32 8 25 -12 C 20 -28 15 -48 0 -48 Z"
          fill="#14532d"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path
          d="M 0 -43 C -12 -43 -17 -25 -21 -10 C -27 8 -31 24 -24 38 C -17 49 -8 51 0 51 C 8 51 17 49 24 38 C 31 24 27 8 21 -10 C 17 -25 12 -43 0 -43 Z"
          fill="#84cc16"
        />
        <path
          d="M 0 -37 C -9 -37 -13 -21 -17 -8 C -22 8 -25 22 -19 34 C -13 44 -6 45 0 45 C 6 45 13 44 19 34 C 25 22 22 8 17 -8 C 13 -21 9 -37 0 -37 Z"
          fill="#ecfccb"
        />
        {/* Glossy round mahogany pit */}
        <circle cx="0" cy="18" r="17" fill="#78350f" stroke={INK} strokeWidth="2.3" />
        <circle cx="-5" cy="12" r="4.5" fill="#d97706" opacity="0.72" />
      </g>
    </VocabSvgCanvas>
  ),

  'banana': () => (
    <VocabSvgCanvas bg="#fefdf0">
      <GroundShadow cx={152} cy={160} rx={98} ry={10} />
      {/* Curved bunch of sunny-yellow bananas on left */}
      <g>
        {/* Back banana */}
        <path
          d="M 86 48 C 82 96 116 132 168 124 C 148 106 114 82 98 46 Z"
          fill="#eab308"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Middle hero banana */}
        <path
          d="M 76 50 C 64 108 104 150 168 140 C 172 138 174 132 168 128 C 118 130 88 96 90 50 Z"
          fill="#facc15"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M 82 68 C 82 104 110 132 152 134" stroke="#fef9c3" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <circle cx="170" cy="134" r="2.6" fill="#451a03" />
        {/* Woody brown crown stem */}
        <rect x="73" y="38" width="22" height="13" rx="4" transform="rotate(-12 84 44)" fill="#78350f" stroke={INK} strokeWidth="2.2" />
      </g>
      {/* Partially peeled upright banana on right revealing sweet ivory fruit */}
      <g transform="translate(212 106)">
        {/* Ivory banana core */}
        <path
          d="M -11 6 L -9 -44 C -9 -54 9 -54 9 -44 L 11 6 Z"
          fill="#fefce8"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <line x1="-5" y1="-32" x2="5" y2="-32" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="-6" y1="-20" x2="6" y2="-20" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round" />
        {/* Yellow lower unpeeled base */}
        <path d="M -13 2 L 13 2 L 10 38 C 6 46 -6 46 -10 38 Z" fill="#facc15" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        {/* Two curling peeled yellow skin petals */}
        <path
          d="M -12 2 C -34 -2 -40 20 -26 26 C -18 28 -14 14 -10 8 Z"
          fill="#fde047"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M 12 2 C 34 -2 40 20 26 26 C 18 28 14 14 10 8 Z"
          fill="#fde047"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'coconut': () => (
    <VocabSvgCanvas bg="#f4f9fc">
      <GroundShadow cx={152} cy={160} rx={100} ry={10} />
      {/* Refreshing pool of coconut water at base + falling droplet */}
      <ellipse cx="152" cy="148" rx="34" ry="7" fill="#bae6fd" opacity="0.85" />
      <g className="vv-box vv-anim-drip">
        <path d="M 152 94 C 148 102 147 107 152 107 C 157 107 156 102 152 94 Z" fill="#38bdf8" stroke={INK} strokeWidth="1.6" />
      </g>
      {/* Left cracked half coconut showing shaggy brown husk + snow-white meat */}
      <g transform="translate(102 104) rotate(-16)">
        <path d="M -42 -10 A 42 40 0 1 0 42 -10 L 26 -4 L 10 -12 L -8 -3 L -26 -13 Z" fill="#78350f" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        {/* Fibrous husk lines */}
        <path d="M -30 14 Q -14 26 4 28" stroke="#451a03" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M -18 26 Q 4 34 22 24" stroke="#451a03" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Thick snow-white coconut flesh */}
        <ellipse cx="0" cy="-10" rx="39" ry="16" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <ellipse cx="0" cy="-10" rx="27" ry="9.5" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="1.6" />
      </g>
      {/* Right cracked half coconut */}
      <g transform="translate(202 106) rotate(16)">
        <path d="M -40 -10 A 40 38 0 1 0 40 -10 L 22 -3 L 6 -12 L -12 -4 L -28 -12 Z" fill="#78350f" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M -22 22 Q 0 32 24 20" stroke="#451a03" strokeWidth="2" strokeLinecap="round" fill="none" />
        <ellipse cx="0" cy="-10" rx="37" ry="15" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <ellipse cx="0" cy="-10" rx="25" ry="8.5" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'guava': () => (
    <VocabSvgCanvas bg="#f4fcf6">
      <GroundShadow cx={152} cy={160} rx={90} ry={9} />
      {/* Whole apple-green tropical guava on left with ribbed leaf */}
      <g transform="translate(110 98)">
        <BotanicalLeaf x={-2} y={-44} angle={-148} len={34} wid={15} fill="#15803d" />
        <path d="M 0 -42 L 0 -52" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" />
        <path
          d="M 0 -42 C -26 -42 -42 -20 -40 8 C -38 34 -20 46 0 46 C 20 46 38 34 40 8 C 42 -20 26 -42 0 -42 Z"
          fill="#84cc16"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path d="M -26 -16 A 26 28 0 0 1 -6 -32" stroke="#ecfccb" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.82" />
        <path d="M -6 45 L 0 40 L 6 45" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </g>
      {/* Halved pink tropical guava on right showing coral-pink flesh & seed ring */}
      <g transform="translate(194 108)">
        <circle cx="0" cy="0" r="38" fill="#65a30d" stroke={INK} strokeWidth="2.5" />
        <circle cx="0" cy="0" r="34" fill="#ecfccb" />
        <circle cx="0" cy="0" r="29" fill="#fb7185" />
        <circle cx="0" cy="0" r="16" fill="#fda4af" />
        {/* Characteristic ring of small cream guava seeds */}
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i * Math.PI * 2) / 10
          return (
            <circle
              key={i}
              cx={(Math.cos(a) * 14).toFixed(1)}
              cy={(Math.sin(a) * 14).toFixed(1)}
              r="2.1"
              fill="#fef3c7"
              stroke="#be123c"
              strokeWidth="0.8"
            />
          )
        })}
      </g>
    </VocabSvgCanvas>
  ),

  'kiwi fruit': () => (
    <VocabSvgCanvas bg="#f5fcf2">
      <GroundShadow cx={152} cy={160} rx={90} ry={9} />
      {/* Fuzzy russet-brown whole oval kiwi on left */}
      <g transform="translate(110 98) rotate(-14)">
        <ellipse cx="0" cy="0" rx="36" ry="44" fill="#92400e" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="-8" cy="-10" rx="18" ry="24" fill="#b45309" opacity="0.55" />
        <ellipse cx="0" cy="-42" rx="7" ry="3.2" fill="#451a03" stroke={INK} strokeWidth="1.6" />
        {/* Short fuzzy hair ticks around rim */}
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i * Math.PI * 2) / 16
          const x1 = Math.cos(a) * 35
          const y1 = Math.sin(a) * 43
          const x2 = Math.cos(a) * 39
          const y2 = Math.sin(a) * 47
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke="#78350f"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          )
        })}
      </g>
      {/* Emerald-green kiwi cross-section slice on right with starburst core & black seeds */}
      <g transform="translate(192 108)">
        <circle cx="0" cy="0" r="39" fill="#92400e" stroke={INK} strokeWidth="2.5" />
        <circle cx="0" cy="0" r="35" fill="#22c55e" />
        {/* Radiant pale-green spokes */}
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i * Math.PI * 2) / 14
          return (
            <line
              key={i}
              x1={(Math.cos(a) * 9).toFixed(1)}
              y1={(Math.sin(a) * 9).toFixed(1)}
              x2={(Math.cos(a) * 29).toFixed(1)}
              y2={(Math.sin(a) * 29).toFixed(1)}
              stroke="#bbf7d0"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          )
        })}
        <ellipse cx="0" cy="0" rx="10" ry="12" fill="#f7fee7" />
        {/* Ring of tiny black kiwi seeds */}
        {Array.from({ length: 14 }, (_, i) => {
          const a = ((i + 0.5) * Math.PI * 2) / 14
          return (
            <circle
              key={i}
              cx={(Math.cos(a) * 16).toFixed(1)}
              cy={(Math.sin(a) * 18).toFixed(1)}
              r="1.9"
              fill="#0f172a"
            />
          )
        })}
      </g>
    </VocabSvgCanvas>
  ),

  'lychees': () => (
    <VocabSvgCanvas bg="#fff5f7">
      <GroundShadow cx={152} cy={160} rx={92} ry={9} />
      {/* Woody twig and dark glossy leaves */}
      <path d="M 64 52 Q 134 38 198 56" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <BotanicalLeaf x={82} y={48} angle={150} len={34} wid={13} fill="#15803d" />
      <BotanicalLeaf x={176} y={50} angle={24} len={34} wid={13} fill="#16a34a" />
      {/* Two whole bumpy rose-red lychees hanging on twig */}
      {[
        [108, 92],
        [152, 86],
      ].map(([lx, ly], idx) => (
        <g key={idx}>
          <line x1={lx} y1="46" x2={lx} y2={ly - 24} stroke="#78350f" strokeWidth="2.2" />
          <ellipse cx={lx} cy={ly} rx="23" ry="25" fill="#e11d48" stroke={INK} strokeWidth="2.3" />
          {/* Bumpy alligator-tubercle texture chevrons */}
          {[
            [-10, -10], [0, -12], [10, -10],
            [-13, 0], [-3, 0], [7, 0],
            [-9, 10], [2, 11], [11, 9],
          ].map(([bx, by], j) => (
            <path
              key={j}
              d={`M ${lx + bx - 3} ${ly + by + 1} L ${lx + bx} ${ly + by - 2} L ${lx + bx + 3} ${ly + by + 1}`}
              stroke="#fda4af"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
          ))}
        </g>
      ))}
      {/* Front-right halved/peeled lychee revealing translucent pearl-white flesh & shiny brown seed */}
      <g transform="translate(198 122)">
        <ellipse cx="0" cy="0" rx="27" ry="26" fill="#be123c" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="0" cy="-1" rx="22" ry="21" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <path d="M -14 -8 A 14 14 0 0 1 -2 -16" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" />
        <ellipse cx="0" cy="2" rx="10" ry="12" fill="#451a03" stroke={INK} strokeWidth="1.8" />
        <circle cx="-3" cy="-2" r="2.5" fill="#b45309" opacity="0.8" />
      </g>
      {/* Second peeled translucent white lychee in front-left */}
      <g transform="translate(132 132)">
        <path d="M -22 4 A 22 20 0 1 1 22 4 Z" fill="#f1f5f9" stroke={INK} strokeWidth="2.2" />
        <path d="M -24 2 Q 0 18 24 2 Q 16 20 0 20 Q -16 20 -24 2 Z" fill="#e11d48" stroke={INK} strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  'mango': (uid) => (
    <VocabSvgCanvas bg="#fff8ed">
      <defs>
        <linearGradient id={`${uid}-mng`} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="52%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#eab308" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={161} rx={94} ry={10} />
      {/* S-curved kidney-ovoid sunset mango on left */}
      <g transform="translate(114 98) rotate(-16)">
        <BotanicalLeaf x={-4} y={-48} angle={-140} len={34} wid={12} fill="#15803d" />
        <path d="M 0 -46 L -2 -56" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" />
        <path
          d="M -2 -46 C -32 -44 -42 -12 -34 18 C -26 44 -4 54 14 48 C 28 43 32 28 28 14 C 24 0 32 -38 -2 -46 Z"
          fill={`url(#${uid}-mng)`}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M -22 -20 Q -28 4 -18 24" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
      </g>
      {/* Iconic crisscross-scored golden "hedgehog" mango cheek on right */}
      <g transform="translate(196 116) rotate(10)">
        <path d="M -42 8 Q 0 -36 42 8 Q 0 28 -42 8 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M -42 8 Q 0 28 42 8 Q 0 34 -42 8 Z" fill="#ea580c" stroke={INK} strokeWidth="2.2" />
        {/* Crisscross cube score lines */}
        <path d="M -24 2 L -14 -14" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
        <path d="M -4 8 L 4 -18" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
        <path d="M 16 6 L 22 -12" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
        <path d="M -28 -4 Q 0 6 28 -4" stroke="#b45309" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M -18 -12 Q 2 -6 20 -11" stroke="#fef3c7" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'melon': (uid) => (
    <VocabSvgCanvas bg="#f4fcf5">
      <defs>
        <clipPath id={`${uid}-mc`}>
          <circle cx="116" cy="96" r="44" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={162} rx={96} ry={10} />
      {/* Crown muskmelon / netted cantaloupe with T-shaped green stem */}
      <path d="M 94 38 L 138 38" stroke="#15803d" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="116" y1="38" x2="116" y2="52" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
      <circle cx="116" cy="96" r="44" fill="#86efac" stroke={INK} strokeWidth="2.5" />
      {/* Raised cream lattice netting clipped cleanly inside sphere */}
      <g clipPath={`url(#${uid}-mc)`} stroke="#ecfccb" strokeWidth="2.1" opacity="0.9">
        {[-36, -18, 0, 18, 36].map((d) => (
          <g key={d}>
            <line x1={70 + d} y1="50" x2={140 + d} y2="142" />
            <line x1={162 + d} y1="50" x2={92 + d} y2="142" />
          </g>
        ))}
      </g>
      <circle cx="116" cy="96" r="44" fill="none" stroke={INK} strokeWidth="2.5" />
      {/* Sweet cantaloupe-orange crescent melon wedge in front-right */}
      <g transform="translate(194 126) rotate(-10)">
        <path d="M -46 -12 A 46 42 0 0 0 46 -12 Z" fill="#16a34a" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M -41 -12 A 41 37 0 0 0 41 -12 Z" fill="#bbf7d0" />
        <path d="M -37 -12 A 37 33 0 0 0 37 -12 Z" fill="#fb923c" />
        <path d="M -18 -12 A 18 12 0 0 0 18 -12 Z" fill="#fed7aa" />
      </g>
    </VocabSvgCanvas>
  ),

  'papaya': () => (
    <VocabSvgCanvas bg="#fff8f0">
      <GroundShadow cx={152} cy={162} rx={94} ry={10} />
      {/* Whole golden-amber & green-blushed club-shaped papaya tilted behind */}
      <g transform="translate(116 92) rotate(-22)">
        <rect x="-4" y="-54" width="8" height="8" rx="2" fill="#15803d" stroke={INK} strokeWidth="1.8" />
        <path
          d="M 0 -48 C -16 -46 -22 -20 -28 4 C -32 28 -22 48 0 50 C 22 48 32 28 28 4 C 22 -20 16 -46 0 -48 Z"
          fill="#f59e0b"
          stroke={INK}
          strokeWidth="2.4"
        />
        <ellipse cx="10" cy="-12" rx="12" ry="26" fill="#84cc16" opacity="0.45" />
      </g>
      {/* Lengthwise halved papaya in front revealing deep salmon-orange flesh & black seeds */}
      <g transform="translate(178 106) rotate(14)">
        <path
          d="M 0 -50 C -17 -48 -24 -20 -30 6 C -34 30 -23 50 0 52 C 23 50 34 30 30 6 C 24 -20 17 -48 0 -50 Z"
          fill="#eab308"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path
          d="M 0 -45 C -13 -43 -20 -18 -25 6 C -29 27 -19 45 0 47 C 19 45 29 27 25 6 C 20 -18 13 -43 0 -45 Z"
          fill="#f97316"
        />
        {/* Central cavity filled with glossy black peppercorn-like seeds */}
        <ellipse cx="0" cy="8" rx="11" ry="24" fill="#9a3412" />
        {[
          [-4, -8], [3, -6], [-5, 0], [4, 2],
          [-4, 9], [4, 10], [-3, 18], [3, 19], [0, 26],
        ].map(([sx, sy], idx) => (
          <g key={idx}>
            <circle cx={sx} cy={sy} r="3.4" fill="#0f172a" />
            <circle cx={sx - 1} cy={sy - 1} r="1" fill="#ffffff" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'passion fruit': () => (
    <VocabSvgCanvas bg="#faf5fc">
      <GroundShadow cx={152} cy={160} rx={88} ry={9} />
      {/* Whole deep burgundy-purple passion fruit with ripe dimples + vine leaf */}
      <BotanicalLeaf x={108} y={50} angle={-145} len={28} wid={13} fill="#16a34a" />
      <path d="M 110 56 L 110 44" stroke="#65a30d" strokeWidth="3" strokeLinecap="round" />
      <circle cx="110" cy="98" r="40" fill="#581c87" stroke={INK} strokeWidth="2.5" />
      <path d="M 84 78 Q 92 84 86 94" stroke="#3b0764" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 126 108 Q 134 114 124 122" stroke="#3b0764" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 82 74 A 28 28 0 0 1 106 62" stroke="#e9d5ff" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* Halved passion fruit showing magenta-white rind & golden seedy jelly pulp */}
      <g transform="translate(192 108)">
        <circle cx="0" cy="0" r="38" fill="#701a75" stroke={INK} strokeWidth="2.5" />
        <circle cx="0" cy="0" r="33" fill="#fdf2f8" />
        <circle cx="0" cy="0" r="26" fill="#f59e0b" />
        <circle cx="0" cy="0" r="20" fill="#fbbf24" />
        {[
          [-10, -10], [0, -13], [10, -9],
          [-13, 1], [-2, 0], [11, 2],
          [-8, 11], [4, 12],
        ].map(([sx, sy], idx) => (
          <g key={idx}>
            <ellipse cx={sx} cy={sy} rx="3.8" ry="2.6" fill="#d97706" />
            <ellipse cx={sx} cy={sy} rx="2.3" ry="1.5" fill="#1e1b4b" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'pineapple': (uid) => (
    <VocabSvgCanvas bg="#fefcf0">
      <defs>
        <clipPath id={`${uid}-pa`}>
          <ellipse cx="132" cy="112" rx="38" ry="44" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={164} rx={86} ry={9} />
      {/* Dramatic spiky crown of layered sword leaves */}
      <path
        d="M 132 72 L 96 42 L 120 64 L 106 24 L 128 56 L 132 16 L 136 56 L 158 24 L 144 64 L 168 42 Z"
        fill="#16a34a"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Golden-amber oval pineapple body with diamond crosshatch scales */}
      <ellipse cx="132" cy="112" rx="38" ry="44" fill="#f59e0b" stroke={INK} strokeWidth="2.5" />
      <g clipPath={`url(#${uid}-pa)`} stroke="#b45309" strokeWidth="1.8">
        {[-36, -18, 0, 18, 36].map((d) => (
          <g key={d}>
            <line x1={88 + d} y1="64" x2={156 + d} y2="160" />
            <line x1={176 + d} y1="64" x2={108 + d} y2="160" />
          </g>
        ))}
      </g>
      {/* Brown tuft eyes inside diamond centers */}
      {[
        [118, 94], [132, 94], [146, 94],
        [112, 112], [126, 112], [140, 112], [152, 112],
        [120, 130], [134, 130], [148, 130],
      ].map(([ex, ey], i) => (
        <circle key={i} cx={ex} cy={ey} r="1.8" fill="#78350f" />
      ))}
      <ellipse cx="132" cy="112" rx="38" ry="44" fill="none" stroke={INK} strokeWidth="2.5" />
      {/* Sunny yellow cored pineapple ring slice on right */}
      <g transform="translate(200 128)">
        <circle cx="0" cy="0" r="28" fill="#eab308" stroke={INK} strokeWidth="2.4" />
        <circle cx="0" cy="0" r="24" fill="#fde047" />
        <circle cx="0" cy="0" r="8.5" fill="#fefcf0" stroke={INK} strokeWidth="2.1" />
      </g>
    </VocabSvgCanvas>
  ),

  'starfruit': () => {
    const starPath = (rOuter, rInner) => {
      const pts = []
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? rOuter : rInner
        const a = ((i * 36 - 90) * Math.PI) / 180
        pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`)
      }
      return `M ${pts.join(' L ')} Z`
    }

    return (
      <VocabSvgCanvas bg="#fefdf0">
        <GroundShadow cx={152} cy={160} rx={92} ry={9} />
        {/* Whole 5-ribbed waxy golden-yellow carambola behind on left */}
        <g transform="translate(114 94) rotate(-26)">
          <ellipse cx="0" cy="0" rx="28" ry="48" fill="#eab308" stroke={INK} strokeWidth="2.4" />
          <path d="M 0 -48 Q -12 0 0 48" stroke="#a3e635" strokeWidth="3" fill="none" />
          <path d="M 0 -48 Q 14 0 0 48" stroke="#fef08a" strokeWidth="2.6" fill="none" />
          <path d="M -24 -18 Q -18 0 -22 22" stroke="#ca8a04" strokeWidth="2" fill="none" />
        </g>
        {/* Two crisp 5-pointed star cross-section slices in foreground right */}
        {[
          { x: 174, y: 112, rot: -12, rO: 34, rI: 15 },
          { x: 214, y: 128, rot: 18, rO: 27, rI: 12 },
        ].map((st, idx) => (
          <g key={idx} transform={`translate(${st.x} ${st.y}) rotate(${st.rot})`}>
            <path d={starPath(st.rO, st.rI)} fill="#fde047" stroke="#65a30d" strokeWidth="4" strokeLinejoin="round" />
            <path d={starPath(st.rO, st.rI)} fill="#fde047" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="0" cy="-5" r="2.1" fill="#78350f" />
            <circle cx="-4.5" cy="3" r="2.1" fill="#78350f" />
            <circle cx="4.5" cy="3" r="2.1" fill="#78350f" />
          </g>
        ))}
      </VocabSvgCanvas>
    )
  },

  'watermelon': (uid) => (
    <VocabSvgCanvas bg="#f3fbf6">
      <defs>
        <clipPath id={`${uid}-wm`}>
          <ellipse cx="122" cy="94" rx="52" ry="44" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={162} rx={98} ry={10} />
      {/* Big tiger-striped green whole watermelon on back-left */}
      <ellipse cx="122" cy="94" rx="52" ry="44" fill="#22c55e" stroke={INK} strokeWidth="2.5" />
      <g clipPath={`url(#${uid}-wm)`} stroke="#14532d" strokeWidth="5.5" strokeLinecap="round" fill="none">
        <path d="M 84 48 Q 76 94 86 140" />
        <path d="M 104 46 Q 96 94 106 142" />
        <path d="M 124 46 Q 118 94 126 142" />
        <path d="M 144 48 Q 140 94 146 140" />
        <path d="M 162 54 Q 158 94 164 136" />
      </g>
      <ellipse cx="122" cy="94" rx="52" ry="44" fill="none" stroke={INK} strokeWidth="2.5" />
      <path d="M 88 68 A 36 28 0 0 1 120 58" stroke="#bbf7d0" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* Bold triangular crimson watermelon wedge in front-right */}
      <g transform="translate(192 114)">
        <path d="M 0 -44 L 46 26 A 54 26 0 0 1 -46 26 Z" fill="#15803d" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M 0 -40 L 41 22 A 48 22 0 0 1 -41 22 Z" fill="#dcfce7" />
        <path d="M 0 -36 L 37 18 A 44 18 0 0 1 -37 18 Z" fill="#ef4444" />
        {/* Black teardrop watermelon seeds */}
        {[
          [0, -12],
          [-12, 2], [0, 4], [12, 2],
          [-20, 14], [-7, 15], [7, 15], [20, 14],
        ].map(([sx, sy], idx) => (
          <ellipse key={idx} cx={sx} cy={sy} rx="2" ry="3.4" fill="#0f172a" />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Figs, dates, and dried fruit
     ======================================================================== */
  'date': () => (
    <VocabSvgCanvas bg="#fdf8f2">
      <GroundShadow cx={152} cy={160} rx={94} ry={9} />
      {/* Pinnate green date-palm frond sprig behind */}
      <path d="M 62 72 Q 134 42 224 58" stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
        <line
          key={k}
          x1={142 + k * 18}
          y1={51 + Math.abs(k) * 2}
          x2={136 + k * 20}
          y2={34 + Math.abs(k) * 2}
          stroke="#16a34a"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      ))}
      {/* Two glossy mahogany oblong whole Medjool dates */}
      {[
        { x: 106, y: 104, rot: -16 },
        { x: 152, y: 98, rot: -6 },
      ].map((d, idx) => (
        <g key={idx} transform={`translate(${d.x} ${d.y}) rotate(${d.rot})`}>
          <rect x="-20" y="-34" width="40" height="68" rx="19" fill="#78350f" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="0" cy="-33" rx="7" ry="3" fill="#d97706" stroke={INK} strokeWidth="1.5" />
          {/* Glossy amber sheen & lengthwise dried-date crinkles */}
          <path d="M -9 -22 L -9 20" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 6 -18 Q 2 0 7 20" stroke="#451a03" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M -2 -14 Q 3 4 -2 22" stroke="#451a03" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </g>
      ))}
      {/* Lengthwise halved date on right revealing caramel flesh & slender grooved pit */}
      <g transform="translate(204 114) rotate(12)">
        <rect x="-21" y="-34" width="42" height="68" rx="20" fill="#78350f" stroke={INK} strokeWidth="2.4" />
        <rect x="-16" y="-29" width="32" height="58" rx="15" fill="#d97706" />
        <ellipse cx="0" cy="0" rx="5.5" ry="20" fill="#451a03" stroke={INK} strokeWidth="1.6" />
        <line x1="0" y1="-16" x2="0" y2="16" stroke="#92400e" strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'fig': () => (
    <VocabSvgCanvas bg="#f9f5fb">
      <GroundShadow cx={152} cy={161} rx={90} ry={9} />
      {/* Whole deep purple teardrop fig with green neck stem */}
      <g transform="translate(112 98)">
        <BotanicalLeaf x={-6} y={-44} angle={-145} len={30} wid={15} fill="#16a34a" />
        <path d="M 0 -48 Q -4 -58 -10 -60" stroke="#65a30d" strokeWidth="3.8" strokeLinecap="round" fill="none" />
        <path
          d="M 0 -48 C -10 -46 -14 -28 -22 -14 C -34 4 -38 24 -28 40 C -18 52 18 52 28 40 C 38 24 34 4 22 -14 C 14 -28 10 -46 0 -48 Z"
          fill="#4c1d95"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path d="M -8 -44 Q 0 -30 8 -44" fill="#65a30d" opacity="0.6" />
        <path d="M -16 -10 Q -24 12 -18 30" stroke="#a78bfa" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.65" />
      </g>
      {/* Lengthwise halved fig on right showing white pith & rosy-crimson seed interior */}
      <g transform="translate(194 104)">
        <path d="M 0 -46 Q 4 -55 9 -57" stroke="#65a30d" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <path
          d="M 0 -46 C -10 -44 -14 -26 -22 -12 C -34 6 -36 24 -27 39 C -17 50 17 50 27 39 C 36 24 34 6 22 -12 C 14 -26 10 -44 0 -46 Z"
          fill="#4c1d95"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path
          d="M 0 -40 C -7 -38 -11 -22 -18 -10 C -28 6 -30 22 -22 34 C -14 44 14 44 22 34 C 30 22 28 6 18 -10 C 11 -22 7 -38 0 -40 Z"
          fill="#fefce8"
        />
        <path
          d="M 0 -28 C -5 -26 -8 -16 -14 -6 C -21 6 -22 18 -16 28 C -10 36 10 36 16 28 C 22 18 21 6 14 -6 C 8 -16 5 -26 0 -28 Z"
          fill="#e11d48"
        />
        {/* Radial jammy filaments + golden seed specks */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI * 2) / 12
          return (
            <g key={i}>
              <line
                x1={(Math.cos(a) * 4).toFixed(1)}
                y1={(10 + Math.sin(a) * 5).toFixed(1)}
                x2={(Math.cos(a) * 14).toFixed(1)}
                y2={(10 + Math.sin(a) * 16).toFixed(1)}
                stroke="#fda4af"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle
                cx={(Math.cos(a) * 11).toFixed(1)}
                cy={(10 + Math.sin(a) * 12).toFixed(1)}
                r="1.3"
                fill="#fde047"
              />
            </g>
          )
        })}
      </g>
    </VocabSvgCanvas>
  ),

  'golden raisin': () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={160} rx={94} ry={9} />
      {/* Warm golden twinkles highlighting "golden" raisins */}
      <StarFourPoint cx={86} cy={54} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={218} cy={50} r={6.5} fill="#f59e0b" className="vv-anim-twinkle-2" />
      {/* Rustic wooden scoop cradling plump amber-yellow golden raisins */}
      <path d="M 244 74 L 186 100" stroke="#b47b4c" strokeWidth="13" strokeLinecap="round" />
      <path d="M 244 74 L 186 100" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M 88 106 C 88 82 194 82 194 106 C 194 134 88 134 88 106 Z"
        fill="#d6a87c"
        stroke={INK}
        strokeWidth="2.4"
      />
      {[
        [110, 102, -14, '#fbbf24'],
        [134, 96, 8, '#f59e0b'],
        [158, 98, -10, '#fde047'],
        [176, 106, 16, '#fbbf24'],
        [122, 114, 12, '#fde047'],
        [148, 112, -8, '#f59e0b'],
        [102, 140, -18, '#fbbf24'],
        [128, 144, 10, '#fde047'],
        [156, 142, -6, '#f59e0b'],
      ].map(([rx, ry, rot, fill], idx) => (
        <g key={idx} transform={`translate(${rx} ${ry}) rotate(${rot})`}>
          <ellipse cx="0" cy="0" rx="12.5" ry="8.5" fill={fill} stroke={INK} strokeWidth="2" />
          <path d="M -6 -2 Q 0 2 6 -2" stroke="#b45309" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          <path d="M -5 3 Q 1 5 5 2" stroke="#fef9c3" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'raisin': () => (
    <VocabSvgCanvas bg="#faf6f2">
      <GroundShadow cx={146} cy={160} rx={90} ry={9} />
      {/* Sun-drying cue in upper right */}
      <SunWithRays cx={232} cy={48} r={14} rayLen={6} />
      {/* Shallow ceramic dish of dark purple-brown deeply wrinkled raisins */}
      <ellipse cx="144" cy="126" rx="82" ry="26" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="144" cy="124" rx="70" ry="18" fill="#f1f5f9" />
      {[
        [104, 116, -18, '#4a1d34'],
        [130, 108, 10, '#3b152a'],
        [158, 108, -12, '#581c3c'],
        [182, 116, 16, '#3b152a'],
        [116, 126, 8, '#581c3c'],
        [144, 122, -6, '#3b152a'],
        [170, 126, 14, '#4a1d34'],
        [132, 96, -8, '#4a1d34'],
        [156, 96, 12, '#3b152a'],
      ].map(([rx, ry, rot, fill], idx) => (
        <g key={idx} transform={`translate(${rx} ${ry}) rotate(${rot})`}>
          <ellipse cx="0" cy="0" rx="14" ry="9.2" fill={fill} stroke={INK} strokeWidth="2" />
          {/* Pronounced sun-dried raisin wrinkles */}
          <path d="M -8 -2 Q -2 2 4 -2 T 9 1" stroke="#9d4edd" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.55" />
          <path d="M -7 3 Q 0 6 7 2" stroke="#1e1b4b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'sultana': () => (
    <VocabSvgCanvas bg="#fdf9f0">
      <GroundShadow cx={152} cy={162} rx={94} ry={9} />
      {/* Small cluster of pale green seedless Sultana/Thompson grapes on left showing origin */}
      <BotanicalLeaf x={82} y={56} angle={-145} len={26} wid={13} fill="#22c55e" />
      <path d="M 82 56 Q 96 48 106 60" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {[
        [86, 72], [102, 72],
        [78, 86], [94, 86], [108, 86],
        [86, 100], [100, 100],
        [93, 113],
      ].map(([gx, gy], i) => (
        <ellipse key={i} cx={gx} cy={gy} rx="8" ry="9.5" fill="#bef264" stroke={INK} strokeWidth="1.8" />
      ))}
      {/* Blue-banded ceramic bowl holding plump, rounder honey-bronze seedless sultanas */}
      <path
        d="M 126 112 L 242 112 C 238 148 214 156 184 156 C 154 156 130 148 126 112 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line x1="130" y1="124" x2="238" y2="124" stroke="#285bcc" strokeWidth="3" />
      {[
        [148, 106, '#d97706'],
        [168, 100, '#b45309'],
        [188, 100, '#d97706'],
        [208, 106, '#b45309'],
        [160, 110, '#f59e0b'],
        [180, 109, '#d97706'],
        [200, 110, '#f59e0b'],
      ].map(([sx, sy, fill], idx) => (
        <g key={idx}>
          <ellipse cx={sx} cy={sy} rx="11" ry="9" fill={fill} stroke={INK} strokeWidth="2" />
          <path d={`M ${sx - 4} ${sy - 2} Q ${sx} ${sy + 1} ${sx + 4} ${sy - 2}`} stroke="#fef3c7" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.75" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 5: Nuts
     ======================================================================== */
  'cashew nut': () => {
    const cashewPath =
      'M -28 -8 C -30 -28 -6 -36 16 -26 C 34 -18 38 6 24 20 C 12 32 -4 26 -6 14 C -8 4 4 2 6 -6 C 8 -14 -4 -16 -10 -8 C -16 0 -26 6 -28 -8 Z'

    return (
      <VocabSvgCanvas bg="#fdfaf3">
        <GroundShadow cx={152} cy={158} rx={92} ry={9} />
        <BotanicalLeaf x={148} y={54} angle={-150} len={34} wid={16} fill="#16a34a" />
        <BotanicalLeaf x={154} y={54} angle={-28} len={32} wid={15} fill="#22c55e" />
        {/* Left C-curved creamy cashew nut */}
        <g transform="translate(112 108) rotate(-18)">
          <path d={cashewPath} fill="#fde68a" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M -16 -20 Q 6 -26 22 -12" stroke="#fffbeb" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="-4" cy="-6" r="2" fill="#d97706" opacity="0.7" />
        </g>
        {/* Right C-curved toasted ivory cashew nut */}
        <g transform="translate(192 106) rotate(24) scale(-1 1)">
          <path d={cashewPath} fill="#fef3c7" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M -16 -20 Q 6 -26 22 -12" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="-4" cy="-6" r="2" fill="#d97706" opacity="0.7" />
        </g>
        {/* Smaller foreground cashew */}
        <g transform="translate(152 134) rotate(72) scale(0.78)">
          <path d={cashewPath} fill="#fcd34d" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        </g>
      </VocabSvgCanvas>
    )
  },

  'hazelnut': () => (
    <VocabSvgCanvas bg="#faf7f2">
      <GroundShadow cx={152} cy={160} rx={90} ry={9} />
      {/* Left hazelnut nestled in its frilled green leafy husk (involucre) */}
      <g transform="translate(106 102)">
        <ellipse cx="0" cy="6" rx="26" ry="28" fill="#92400e" stroke={INK} strokeWidth="2.4" />
        <path d="M 0 -22 L 0 32" stroke="#78350f" strokeWidth="1.6" />
        <path d="M -12 -18 Q -16 6 -10 28" stroke="#78350f" strokeWidth="1.6" fill="none" />
        <path d="M 12 -18 Q 16 6 10 28" stroke="#78350f" strokeWidth="1.6" fill="none" />
        {/* Frilled toothed green husk wrapping top */}
        <path
          d="M -30 4 C -32 -22 -14 -34 0 -34 C 14 -34 32 -22 30 4 L 20 -6 L 12 8 L 4 -6 L -4 8 L -12 -6 L -20 8 Z"
          fill="#16a34a"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M 0 -34 L -4 -46" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Center-right bare hazelnut showing pale tan basal shield */}
      <g transform="translate(174 96) rotate(12)">
        <path
          d="M 0 -30 C -22 -24 -28 -2 -24 16 C -20 28 -10 32 0 32 C 10 32 20 28 24 16 C 28 -2 22 -24 0 -30 Z"
          fill="#b45309"
          stroke={INK}
          strokeWidth="2.4"
        />
        {/* Pale tan circular hilum scar at bottom */}
        <ellipse cx="0" cy="24" rx="16" ry="7" fill="#fde68a" stroke={INK} strokeWidth="1.8" />
        <path d="M -12 -12 Q -16 2 -12 14" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />
      </g>
      {/* Halved hazelnut in foreground right showing crisp cream kernel */}
      <g transform="translate(206 132)">
        <circle cx="0" cy="0" r="20" fill="#78350f" stroke={INK} strokeWidth="2.3" />
        <circle cx="0" cy="0" r="15" fill="#fef3c7" />
        <ellipse cx="0" cy="2" rx="4" ry="5" fill="#fde68a" />
      </g>
    </VocabSvgCanvas>
  ),

  'peanut': () => (
    <VocabSvgCanvas bg="#fdf9f1">
      <GroundShadow cx={152} cy={160} rx={96} ry={9} />
      {/* Iconic constricted figure-8 netted tan peanut shell on left */}
      <g transform="translate(114 96) rotate(-28)">
        <path
          d="M 0 -52 C -20 -50 -24 -28 -16 -8 C -12 0 -12 4 -17 14 C -25 32 -20 50 0 52 C 20 50 25 32 17 14 C 12 4 12 0 16 -8 C 24 -28 20 -50 0 -52 Z"
          fill="#e6c79c"
          stroke={INK}
          strokeWidth="2.5"
        />
        {/* Waffle netting ridges */}
        <path d="M 0 -50 L 0 50" stroke="#b0895a" strokeWidth="1.8" />
        <path d="M -10 -44 C -14 -26 -8 -8 -10 12 C -14 28 -10 42 -6 46" stroke="#b0895a" strokeWidth="1.6" fill="none" />
        <path d="M 10 -44 C 14 -26 8 -8 10 12 C 14 28 10 42 6 46" stroke="#b0895a" strokeWidth="1.6" fill="none" />
        {[-32, -18, 0, 18, 32].map((ry) => (
          <line key={ry} x1="-15" y1={ry} x2="15" y2={ry} stroke="#b0895a" strokeWidth="1.4" opacity="0.75" />
        ))}
      </g>
      {/* Cracked open half-shell peanut on right cradling two reddish-skinned kernels */}
      <g transform="translate(192 110) rotate(18)">
        <path
          d="M 0 -46 C -19 -44 -22 -24 -15 -6 C -11 2 -11 6 -16 15 C -23 30 -18 44 0 46 C 18 44 23 30 16 15 C 11 6 11 2 15 -6 C 22 -24 19 -44 0 -46 Z"
          fill="#d4a373"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path
          d="M 0 -40 C -14 -38 -17 -22 -11 -6 C -8 2 -8 6 -12 14 C -17 26 -14 38 0 40 C 14 38 17 26 12 14 C 8 6 8 2 11 -6 C 17 -22 14 -38 0 -40 Z"
          fill="#fef3c7"
        />
        {/* Two oval terracotta-red skinned peanut kernels inside */}
        <ellipse cx="0" cy="-19" rx="11" ry="15" fill="#b45309" stroke={INK} strokeWidth="2" />
        <circle cx="-3" cy="-24" r="2.5" fill="#fbbf24" opacity="0.65" />
        <ellipse cx="0" cy="19" rx="11" ry="15" fill="#c2410c" stroke={INK} strokeWidth="2" />
        <circle cx="-3" cy="14" r="2.5" fill="#fbbf24" opacity="0.65" />
      </g>
    </VocabSvgCanvas>
  ),

  'pistachio': () => {
    const renderPistachio = (x, y, rot) => (
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        {/* Vibrant green & rose-violet kernel inside */}
        <ellipse cx="0" cy="-2" rx="16" ry="24" fill="#65a30d" stroke={INK} strokeWidth="2" />
        <path d="M -10 -16 Q 0 -24 10 -16 Q 6 -6 -8 -8 Z" fill="#9d174d" opacity="0.55" />
        {/* Left bone-cream split shell half */}
        <path
          d="M 0 28 C -22 24 -26 -6 -10 -28 C -5 -12 -6 8 0 28 Z"
          fill="#f5ead6"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Right bone-cream split shell half */}
        <path
          d="M 0 28 C 22 24 26 -6 10 -28 C 5 -12 6 8 0 28 Z"
          fill="#ede0c8"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </g>
    )

    return (
      <VocabSvgCanvas bg="#f6fbf4">
        <GroundShadow cx={152} cy={158} rx={90} ry={9} />
        {renderPistachio(108, 102, -20)}
        {renderPistachio(174, 96, 16)}
        {/* Loose shelled vivid-green pistachio kernel in foreground */}
        <g transform="translate(150 138) rotate(-14)">
          <ellipse cx="0" cy="0" rx="18" ry="11" fill="#84cc16" stroke={INK} strokeWidth="2.3" />
          <ellipse cx="4" cy="-2" rx="8" ry="5" fill="#a21caf" opacity="0.38" />
          <path d="M -10 -3 Q -2 -7 6 -4" stroke="#ecfccb" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      </VocabSvgCanvas>
    )
  },

  'walnut': () => (
    <VocabSvgCanvas bg="#faf6f0">
      <GroundShadow cx={152} cy={160} rx={92} ry={9} />
      {/* Round wrinkled tan walnut shell on left with raised suture seam */}
      <g transform="translate(108 100)">
        <ellipse cx="0" cy="0" rx="38" ry="40" fill="#c28e5c" stroke={INK} strokeWidth="2.5" />
        {/* Raised vertical suture rim */}
        <path d="M 0 -40 L 0 40" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        <path d="M 0 -40 L 0 40" stroke="#e6c79c" strokeWidth="1.6" strokeLinecap="round" />
        {/* Woody shell convolutions */}
        <path d="M -24 -20 Q -14 -10 -22 4 T -18 26" stroke="#78350f" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M -12 -28 Q -6 -14 -12 0 T -8 28" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M 24 -20 Q 14 -10 22 4 T 18 26" stroke="#78350f" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 12 -28 Q 6 -14 12 0 T 8 28" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </g>
      {/* Brain-shaped golden-amber walnut kernel half on right */}
      <g transform="translate(194 106)">
        {/* Left brain lobe */}
        <path
          d="M -3 -30 C -26 -34 -36 -14 -30 4 C -36 18 -24 36 -3 32 Z"
          fill="#d97706"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Right brain lobe */}
        <path
          d="M 3 -30 C 26 -34 36 -14 30 4 C 36 18 24 36 3 32 Z"
          fill="#d97706"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Central bridge & cerebral folds */}
        <rect x="-6" y="-8" width="12" height="16" rx="4" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
        <path d="M -20 -18 Q -12 -10 -20 -2 Q -10 8 -18 20" stroke="#92400e" strokeWidth="2.1" strokeLinecap="round" fill="none" />
        <path d="M 20 -18 Q 12 -10 20 -2 Q 10 8 18 20" stroke="#92400e" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 6: General terms
     ======================================================================== */
  'fruit': () => (
    <VocabSvgCanvas bg="#f7fafd">
      <GroundShadow cx={152} cy={164} rx={96} ry={10} />
      {/* Green pear & sunny orange behind */}
      <path
        d="M 134 42 C 124 42 120 56 116 68 C 110 84 158 84 152 68 C 148 56 144 42 134 42 Z"
        fill="#84cc16"
        stroke={INK}
        strokeWidth="2.3"
      />
      <path d="M 134 42 L 136 33" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="168" cy="76" r="24" fill="#f97316" stroke={INK} strokeWidth="2.3" />
      {/* Crisp red apple on left */}
      <circle cx="108" cy="82" r="24" fill="#ef4444" stroke={INK} strokeWidth="2.4" />
      <BotanicalLeaf x={108} y={58} angle={-135} len={20} wid={9} fill="#22c55e" />
      {/* Sweeping yellow banana on right */}
      <path
        d="M 218 50 C 228 84 202 112 162 106 C 184 94 204 76 206 48 Z"
        fill="#facc15"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Woven harvest fruit bowl */}
      <path
        d="M 66 100 L 238 100 C 230 144 198 158 152 158 C 106 158 74 144 66 100 Z"
        fill="#d6a87c"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <rect x="62" y="94" width="180" height="10" rx="5" fill="#b47b4c" stroke={INK} strokeWidth="2.3" />
      <line x1="76" y1="120" x2="228" y2="120" stroke="#85532c" strokeWidth="2" />
      <line x1="88" y1="138" x2="216" y2="138" stroke="#85532c" strokeWidth="2" />
      {/* Cascading purple grape cluster draping over front-left rim */}
      {[
        [116, 98], [132, 98], [146, 100],
        [122, 112], [138, 112],
        [130, 125],
      ].map(([gx, gy], idx) => (
        <g key={idx}>
          <circle cx={gx} cy={gy} r="9.5" fill="#9333ea" stroke={INK} strokeWidth="2" />
          <circle cx={gx - 2.6} cy={gy - 2.6} r="2.2" fill="#f3e8ff" opacity="0.8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'nuts': () => (
    <VocabSvgCanvas bg="#faf7f2">
      <GroundShadow cx={152} cy={162} rx={102} ry={10} />
      {/* Round wooden bowl filled with an unmistakable assortment of mixed nuts */}
      <ellipse cx="132" cy="108" rx="74" ry="44" fill="#b47b4c" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="132" cy="104" rx="64" ry="35" fill="#f5ead6" stroke={INK} strokeWidth="2" />
      {/* 1. Brain-lobed walnut half */}
      <g transform="translate(104 94)">
        <ellipse cx="-8" cy="0" rx="10" ry="15" fill="#d97706" stroke={INK} strokeWidth="2" />
        <ellipse cx="8" cy="0" rx="10" ry="15" fill="#d97706" stroke={INK} strokeWidth="2" />
        <line x1="-8" y1="-8" x2="-8" y2="8" stroke="#78350f" strokeWidth="1.6" />
        <line x1="8" y1="-8" x2="8" y2="8" stroke="#78350f" strokeWidth="1.6" />
      </g>
      {/* 2. Figure-8 peanut in shell */}
      <g transform="translate(150 90) rotate(28)">
        <path
          d="M 0 -22 C -10 -20 -11 -8 -7 0 C -11 8 -10 20 0 22 C 10 20 11 8 7 0 C 11 -8 10 -20 0 -22 Z"
          fill="#e6c79c"
          stroke={INK}
          strokeWidth="2"
        />
        <line x1="0" y1="-20" x2="0" y2="20" stroke="#b0895a" strokeWidth="1.4" />
      </g>
      {/* 3. C-curved ivory cashew */}
      <path
        d="M 110 120 C 110 108 130 108 134 120 C 136 130 122 132 120 124 C 118 118 110 126 110 120 Z"
        fill="#fde68a"
        stroke={INK}
        strokeWidth="2"
      />
      {/* 4. Green split-shell pistachio */}
      <g transform="translate(168 116) rotate(-18)">
        <ellipse cx="0" cy="0" rx="9" ry="13" fill="#84cc16" stroke={INK} strokeWidth="1.8" />
        <path d="M 0 14 C -13 12 -14 -4 -5 -14 L 0 14 Z" fill="#f5ead6" stroke={INK} strokeWidth="1.8" />
        <path d="M 0 14 C 13 12 14 -4 5 -14 L 0 14 Z" fill="#ede0c8" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* 5. Round glossy hazelnut */}
      <g transform="translate(84 114)">
        <circle cx="0" cy="0" r="11" fill="#92400e" stroke={INK} strokeWidth="2" />
        <ellipse cx="0" cy="7" rx="7" ry="3" fill="#fde68a" />
      </g>
      {/* Classic hinged nutcracker beside the nut bowl on right */}
      <g transform="translate(234 98) rotate(18)">
        <circle cx="0" cy="-38" r="7" fill="#64748b" stroke={INK} strokeWidth="2.2" />
        <path d="M -4 -34 L -16 42" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
        <path d="M -4 -34 L -16 42" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 4 -34 L 16 42" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
        <path d="M 4 -34 L 16 42" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="0" cy="-14" r="9" fill="#b45309" stroke={INK} strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),
  ...Object.fromEntries(fruit29IllustratedTerms.map(kind => [kind, () => <Fruit29Context kind={kind} />])),
}

export default LESSON_VECTORS
