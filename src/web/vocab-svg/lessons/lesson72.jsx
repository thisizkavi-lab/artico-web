import React from 'react'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 72: Around town (56 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   ========================================================================== */

function SoftCloud({ x, y, scale = 1, fill = '#ffffff', opacity = 0.9, className = '' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d="M -22 6 H 24 A 9 9 0 0 0 24 -12 A 13 13 0 0 0 0 -18 A 11 11 0 0 0 -20 -10 A 8 8 0 0 0 -22 6 Z"
        fill={fill}
        className={className || undefined}
      />
    </g>
  )
}

function RoundTree({ x, y, r = 16, trunkH = 18, crown = '#22c55e', shade = '#16a34a' }) {
  return (
    <g>
      <rect x={x - 3} y={y} width="6" height={trunkH} rx="2" fill="#78350f" {...ST_THIN} />
      <circle cx={x} cy={y - r * 0.55} r={r} fill={crown} {...ST} />
      <path
        d={`M ${x + r * 0.45} ${y - r * 1.35} A ${r} ${r} 0 0 1 ${x - r * 0.5} ${y + r * 0.25} A ${r * 0.85} ${r * 0.85} 0 0 0 ${x + r * 0.45} ${y - r * 1.35} Z`}
        fill={shade}
        opacity="0.45"
      />
    </g>
  )
}

function StreetGround({ y = 152, sidewalk = '#e2e8f0', curb = '#cbd5e1', road = '#64748b' }) {
  return (
    <g>
      <rect x="0" y={y} width="304" height="14" fill={sidewalk} />
      <line x1="0" y1={y} x2="304" y2={y} stroke="#94a3b8" strokeWidth="1.8" />
      <rect x="0" y={y + 14} width="304" height="5" fill={curb} />
      <rect x="0" y={y + 19} width="304" height={192 - y - 19} fill={road} />
      <line x1="18" y1={y + 30} x2="286" y2={y + 30} stroke="#f8fafc" strokeWidth="2" strokeDasharray="12 10" opacity="0.65" />
    </g>
  )
}

function WindowGrid({ x, y, cols, rows, w = 10, h = 13, gapX = 6, gapY = 6, fill = '#bae6fd', litSet = [] }) {
  const cells = []
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const idx = r * cols + c
      const wx = x + c * (w + gapX)
      const wy = y + r * (h + gapY)
      const isLit = litSet.includes(idx)
      cells.push(
        <g key={idx}>
          <rect
            x={wx}
            y={wy}
            width={w}
            height={h}
            rx="2"
            fill={isLit ? '#fef08a' : fill}
            {...ST_THIN}
          />
          <line
            x1={wx + 2.2}
            y1={wy + h - 2.5}
            x2={wx + w - 2.2}
            y2={wy + 2.5}
            stroke="#ffffff"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>,
      )
    }
  }
  return <g>{cells}</g>
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Town and neighborhood terms (10 terms)
     ======================================================================== */
  'city': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#eff6ff" />
        </linearGradient>
        <linearGradient id={`${uid}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <SoftCloud x={64} y={34} scale={0.85} className="vv-anim-wave" />
      <SoftCloud x={236} y={28} scale={0.75} className="vv-anim-wave-delay" />

      {/* Back silhouette towers for vast metropolitan breadth */}
      <rect x="18" y="72" width="26" height="72" fill="#94a3b8" />
      <rect x="52" y="54" width="30" height="90" fill="#94a3b8" />
      <rect x="128" y="42" width="34" height="102" fill="#94a3b8" />
      <rect x="206" y="58" width="28" height="86" fill="#94a3b8" />
      <rect x="256" y="68" width="32" height="76" fill="#94a3b8" />

      {/* Foreground hero skyline across the metropolis */}
      <rect x="30" y="82" width="34" height="62" rx="2" fill="#cbd5e1" {...ST} />
      <WindowGrid x={36} y={90} cols={2} rows={3} w={8} h={10} gapX={6} gapY={5} litSet={[1, 4]} />

      <polygon points="74,56 92,38 110,56 110,144 74,144" fill="#60a5fa" {...ST} />
      <line x1="92" y1="24" x2="92" y2="38" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <WindowGrid x={81} y={62} cols={2} rows={4} w={8} h={11} gapX={6} gapY={5} fill="#dbeafe" litSet={[0, 5]} />

      <rect x="118" y="32" width="44" height="112" rx="3" fill="#e2e8f0" {...ST} />
      <rect x="126" y="24" width="28" height="8" rx="2" fill="#94a3b8" {...ST} />
      <WindowGrid x={125} y={40} cols={3} rows={5} w={7} h={11} gapX={4.5} gapY={5} fill="#93c5fd" litSet={[2, 7, 11]} />

      <rect x="170" y="64" width="38" height="80" rx="2" fill="#f8fafc" {...ST} />
      <WindowGrid x={177} y={72} cols={2} rows={4} w={9} h={10} gapX={6} gapY={5} litSet={[3]} />

      <polygon points="216,52 252,42 252,144 216,144" fill="#3b82f6" {...ST} />
      <WindowGrid x={223} y={58} cols={2} rows={4} w={8} h={11} gapX={6} gapY={5} fill="#dbeafe" litSet={[1, 6]} />

      <rect x="258" y="88" width="28" height="56" rx="2" fill="#fde68a" {...ST} />
      <WindowGrid x={264} y={96} cols={2} rows={2} w={6} h={10} gapX={4} gapY={6} fill="#ffffff" />

      {/* Waterfront seawall + wide metropolitan harbor */}
      <rect x="0" y="142" width="304" height="8" fill="#cbd5e1" {...ST} />
      <rect x="0" y="150" width="304" height="42" fill={`url(#${uid}-water)`} />
      <line x1="36" y1="162" x2="96" y2="162" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      <line x1="142" y1="172" x2="218" y2="172" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave-delay" />
      <line x1="216" y1="160" x2="268" y2="160" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" className="vv-anim-wave" />
    </VocabSvgCanvas>
  ),

  'commercial district': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <StreetGround y={150} />
      <GroundShadow cx={152} cy={156} rx={124} ry={6} />

      {/* Three bustling adjacent commercial storefronts with varied heights & retail emblems */}
      {/* Left shopfront: orange & cream retail building */}
      <rect x="24" y="48" width="80" height="102" rx="3" fill="#fef3c7" {...ST} />
      <WindowGrid x={34} y={58} cols={3} rows={2} w={15} h={14} gapX={7} gapY={6} fill="#bae6fd" litSet={[1, 4]} />
      <path d="M 20 104 H 108 L 102 118 H 14 Z" fill="#f97316" {...ST} />
      <rect x="32" y="122" width="40" height="28" rx="2" fill="#e0f2fe" {...ST} />
      <rect x="78" y="122" width="18" height="28" rx="2" fill="#fdba74" {...ST} />
      {/* Hanging shopping bag sign */}
      <line x1="24" y1="78" x2="10" y2="78" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="8" y="82" width="14" height="15" rx="2" fill="#fb7185" {...ST_THIN} />
      <path d="M 12 82 A 3 3 0 0 1 18 82" stroke="#1e2f47" strokeWidth="1.6" fill="none" />

      {/* Center taller flagship commercial building with illuminated billboard crown */}
      <rect x="104" y="34" width="96" height="116" rx="3" fill="#ffffff" {...ST} />
      <rect x="118" y="16" width="68" height="18" rx="4" fill="#285bcc" {...ST} className="vv-box vv-anim-rays" />
      <StarFourPoint cx={132} cy={25} r={5} fill="#fde047" />
      <line x1="143" y1="23" x2="174" y2="23" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="143" y1="28" x2="166" y2="28" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />

      <WindowGrid x={116} y={44} cols={4} rows={2} w={14} h={15} gapX={5.5} gapY={6} fill="#dbeafe" litSet={[0, 3, 6]} />
      <path d="M 100 96 H 204 L 198 112 H 106 Z" fill="#2563eb" {...ST} />
      {[118, 138, 158, 178].map((sx) => (
        <line key={sx} x1={sx} y1="96" x2={sx} y2="112" stroke="#ffffff" strokeWidth="3" />
      ))}
      <rect x="114" y="116" width="28" height="34" rx="2" fill="#bae6fd" {...ST} />
      <rect x="148" y="120" width="20" height="30" rx="2" fill="#93c5fd" {...ST} />
      <rect x="172" y="116" width="20" height="34" rx="2" fill="#bae6fd" {...ST} />

      {/* Right boutique commercial building with price tag sign */}
      <rect x="200" y="54" width="80" height="96" rx="3" fill="#ede9fe" {...ST} />
      <WindowGrid x={212} y={64} cols={3} rows={2} w={14} h={13} gapX={7} gapY={6} fill="#e0f2fe" litSet={[2]} />
      <path d="M 196 106 H 284 L 290 118 H 202 Z" fill="#10b981" {...ST} />
      <rect x="210" y="122" width="42" height="28" rx="2" fill="#ccfbf1" {...ST} />
      <rect x="256" y="122" width="16" height="28" rx="2" fill="#6ee7b7" {...ST} />
      {/* Hanging price tag emblem on right */}
      <line x1="280" y1="74" x2="294" y2="74" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="284,78 296,78 296,94 290,99 284,94" fill="#fbbf24" {...ST_THIN} />
      <circle cx="290" cy="83" r="2" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'downtown': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />

      {/* Outer low-rise blocks on periphery contrasting with the dense central downtown core */}
      <rect x="14" y="118" width="28" height="30" rx="2" fill="#cbd5e1" {...ST_THIN} />
      <rect x="46" y="110" width="26" height="38" rx="2" fill="#cbd5e1" {...ST_THIN} />
      <rect x="232" y="112" width="26" height="36" rx="2" fill="#cbd5e1" {...ST_THIN} />
      <rect x="262" y="120" width="28" height="28" rx="2" fill="#cbd5e1" {...ST_THIN} />

      {/* Focal highlight halo behind the central business core */}
      <circle cx="152" cy="86" r="56" fill="#3b82f6" opacity="0.14" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="86" r="52" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="5 4" />

      {/* Dense high-rise downtown cluster in the exact center */}
      <rect x="86" y="64" width="32" height="84" rx="2" fill="#60a5fa" {...ST} />
      <WindowGrid x={92} y={72} cols={2} rows={4} w={7} h={11} gapX={6} gapY={5} fill="#eff6ff" />

      <rect x="168" y="54" width="36" height="94" rx="2" fill="#38bdf8" {...ST} />
      <WindowGrid x={175} y={62} cols={2} rows={5} w={8} h={10} gapX={6} gapY={5} fill="#eff6ff" litSet={[3, 6]} />

      <polygon points="116,42 136,24 156,42 156,148 116,148" fill="#1d4ed8" {...ST} />
      <line x1="136" y1="12" x2="136" y2="24" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <WindowGrid x={123} y={48} cols={2} rows={5} w={9} h={11} gapX={8} gapY={5} fill="#bfdbfe" litSet={[1, 4, 8]} />

      <rect x="146" y="68" width="30" height="80" rx="2" fill="#f8fafc" {...ST} />
      <WindowGrid x={152} y={76} cols={2} rows={4} w={7} h={10} gapX={4} gapY={5} fill="#93c5fd" />

      {/* Converging avenues pointing straight into downtown */}
      <polygon points="0,192 304,192 304,148 0,148" fill="#94a3b8" />
      <polygon points="92,192 136,148 168,148 212,192" fill="#475569" {...ST} />
      <line x1="152" y1="152" x2="152" y2="190" stroke="#fbbf24" strokeWidth="2.6" strokeDasharray="7 5" />

      {/* Bouncing location pointer above the downtown center */}
      <g className="vv-box vv-anim-bounce">
        <path d="M 182 22 C 182 14 194 14 194 22 C 194 28 188 35 188 35 C 188 35 182 28 182 22 Z" fill="#ef4444" {...ST_THIN} />
        <circle cx="188" cy="21" r="2.3" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'historic quarter': () => (
    <VocabSvgCanvas bg="#fef7ed">
      {/* Cobblestone street in foreground */}
      <rect x="0" y="146" width="304" height="46" fill="#d6c7b2" {...ST} />
      {[
        [24, 158], [58, 156], [96, 160], [136, 156], [178, 159], [220, 156], [262, 160],
        [40, 174], [82, 176], [122, 172], [162, 176], [204, 173], [246, 176], [282, 174],
      ].map(([cx, cy], idx) => (
        <rect key={idx} x={cx - 12} y={cy - 5} width="24" height="9" rx="4.5" fill="#bfa98e" stroke="#8c7355" strokeWidth="1.4" />
      ))}

      {/* Left stone arch gateway + turret */}
      <rect x="20" y="54" width="68" height="92" fill="#e7dac7" {...ST} />
      <polygon points="16,54 54,24 92,54" fill="#c2410c" {...ST} />
      <path d="M 38 146 V 110 A 16 16 0 0 1 70 110 V 146 Z" fill="#475569" {...ST} />
      <rect x="44" y="66" width="20" height="22" rx="10" fill="#fef08a" {...ST} />

      {/* Center half-timbered Tudor/medieval gable house */}
      <rect x="92" y="62" width="88" height="84" fill="#fffbeb" {...ST} />
      <polygon points="86,62 136,20 186,62" fill="#ea580c" {...ST} />
      <polygon points="96,62 136,28 176,62" fill="#fef3c7" {...ST} />
      {/* Half-timber beams */}
      <line x1="136" y1="28" x2="136" y2="146" stroke="#78350f" strokeWidth="3.2" />
      <line x1="92" y1="98" x2="180" y2="98" stroke="#78350f" strokeWidth="3.2" />
      <line x1="92" y1="62" x2="120" y2="98" stroke="#78350f" strokeWidth="2.6" />
      <line x1="180" y1="62" x2="152" y2="98" stroke="#78350f" strokeWidth="2.6" />
      {/* Diamond mullion windows + flower box */}
      <rect x="104" y="70" width="20" height="20" rx="2" fill="#bae6fd" {...ST} />
      <rect x="148" y="70" width="20" height="20" rx="2" fill="#bae6fd" {...ST} />
      <rect x="102" y="90" width="24" height="6" rx="2" fill="#16a34a" {...ST_THIN} />
      <rect x="146" y="90" width="24" height="6" rx="2" fill="#16a34a" {...ST_THIN} />
      <path d="M 124 146 V 116 A 12 12 0 0 1 148 116 V 146 Z" fill="#92400e" {...ST} />

      {/* Right stepped-gable heritage townhouse */}
      <polygon
        points="184,146 184,68 196,68 196,54 210,54 210,40 234,40 234,54 248,54 248,68 260,68 260,146"
        fill="#fed7aa"
        {...ST}
      />
      <WindowGrid x={198} y={76} cols={2} rows={2} w={18} h={20} gapX={12} gapY={10} fill="#fef08a" litSet={[0, 1]} />

      {/* Ornate wrought-iron vintage streetlamp with warm glow */}
      <circle cx="278" cy="84" r="16" fill="#fde047" opacity="0.38" className="vv-box vv-anim-rays" />
      <line x1="278" y1="96" x2="278" y2="156" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 278 104 Q 268 96 278 92" stroke="#1e2f47" strokeWidth="2" fill="none" />
      <polygon points="271,80 285,80 282,94 274,94" fill="#fef08a" {...ST_THIN} />
      <polygon points="269,80 278,72 287,80" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'neighborhood': () => (
    <VocabSvgCanvas bg="#e8f4fe">
      <SoftCloud x={72} y={30} scale={0.85} />
      <SunWithRays cx={254} cy={38} r={16} rayLen={6} />

      {/* Green neighborhood lawns + sidewalk */}
      <rect x="0" y="136" width="304" height="24" fill="#86efac" {...ST_THIN} />
      <rect x="0" y="160" width="304" height="12" fill="#f1f5f9" {...ST_THIN} />
      <rect x="0" y="172" width="304" height="20" fill="#94a3b8" />

      {/* Left cozy house (warm coral/cream) */}
      <rect x="28" y="88" width="66" height="50" rx="2" fill="#fffbeb" {...ST} />
      <polygon points="22,88 61,58 100,88" fill="#ef4444" {...ST} />
      <rect x="53" y="112" width="16" height="26" rx="2" fill="#285bcc" {...ST} />
      <rect x="36" y="98" width="13" height="13" rx="2" fill="#bae6fd" {...ST_THIN} />
      <rect x="73" y="98" width="13" height="13" rx="2" fill="#bae6fd" {...ST_THIN} />
      <polygon points="52,138 70,138 76,160 46,160" fill="#e2e8f0" {...ST_THIN} />

      {/* Center two-story family home (sky blue) */}
      <rect x="118" y="74" width="74" height="64" rx="2" fill="#dbeafe" {...ST} />
      <polygon points="110,74 155,44 200,74" fill="#1e40af" {...ST} />
      <rect x="172" y="48" width="10" height="18" fill="#b45309" {...ST_THIN} />
      <rect x="146" y="110" width="18" height="28" rx="2" fill="#f59e0b" {...ST} />
      <circle cx="160" cy="124" r="1.6" fill="#1e2f47" />
      <rect x="128" y="84" width="16" height="14" rx="2" fill="#ffffff" {...ST_THIN} />
      <rect x="166" y="84" width="16" height="14" rx="2" fill="#ffffff" {...ST_THIN} />
      <polygon points="145,138 165,138 171,160 139,160" fill="#e2e8f0" {...ST_THIN} />

      {/* Right neighbor cottage (sunny yellow) */}
      <rect x="214" y="90" width="62" height="48" rx="2" fill="#fef3c7" {...ST} />
      <polygon points="208,90 245,62 282,90" fill="#0d9488" {...ST} />
      <rect x="238" y="112" width="15" height="26" rx="2" fill="#b45309" {...ST} />
      <rect x="221" y="99" width="12" height="12" rx="2" fill="#bae6fd" {...ST_THIN} />
      <rect x="257" y="99" width="12" height="12" rx="2" fill="#bae6fd" {...ST_THIN} />

      {/* Neighborhood shade trees + white picket fence + mailbox */}
      <RoundTree x={106} y={120} r={14} trunkH={18} />
      <RoundTree x={203} y={120} r={13} trunkH={18} />
      {[18, 28, 38, 196, 206].map((fx) => (
        <rect key={fx} x={fx} y="128" width="6" height="14" rx="2" fill="#ffffff" {...ST_THIN} />
      ))}
      <rect x="126" y="138" width="4" height="16" fill="#78350f" />
      <path d="M 122 138 H 134 A 4 4 0 0 0 134 130 H 122 Z" fill="#ef4444" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'street': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      {/* Perspective city street flanked by sidewalks, trees, streetlights, crosswalk & car */}
      <rect x="0" y="88" width="304" height="104" fill="#cbd5e1" />

      {/* Left & right building facades framing the street */}
      <polygon points="0,24 76,56 76,118 0,148" fill="#fde68a" {...ST} />
      <polygon points="304,24 228,56 228,118 304,148" fill="#bfdbfe" {...ST} />
      <polygon points="76,56 116,74 116,104 76,118" fill="#fca5a5" {...ST} />
      <polygon points="228,56 188,74 188,104 228,118" fill="#ddd6fe" {...ST} />

      {/* Perspective asphalt roadway */}
      <polygon points="122,98 182,98 266,192 38,192" fill="#475569" {...ST} />
      {/* Sidewalk curbs */}
      <polygon points="110,98 122,98 38,192 14,192" fill="#f8fafc" {...ST} />
      <polygon points="182,98 194,98 290,192 266,192" fill="#f8fafc" {...ST} />

      {/* Center dashed lane line */}
      <line x1="152" y1="102" x2="152" y2="152" stroke="#fbbf24" strokeWidth="3" strokeDasharray="8 6" strokeLinecap="round" />

      {/* Crisp zebra crosswalk across foreground street */}
      {[68, 96, 124, 152, 180, 208, 236].map((zx, idx) => (
        <polygon
          key={idx}
          points={`${zx - 7},166 ${zx + 7},166 ${zx + 9 + (zx - 152) * 0.08},182 ${zx - 9 + (zx - 152) * 0.08},182`}
          fill="#ffffff"
        />
      ))}

      {/* Street trees & streetlamps on sidewalks */}
      <RoundTree x={84} y={118} r={14} trunkH={18} />
      <RoundTree x={220} y={118} r={14} trunkH={18} />
      <line x1="54" y1="88" x2="54" y2="152" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="59" cy="88" r="5" fill="#fde047" {...ST_THIN} />
      <line x1="250" y1="88" x2="250" y2="152" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="245" cy="88" r="5" fill="#fde047" {...ST_THIN} />

      {/* Compact blue car driving down the street */}
      <g>
        <rect x="132" y="128" width="40" height="16" rx="5" fill="#3b82f6" {...ST} />
        <path d="M 138 128 L 143 118 H 161 L 166 128 Z" fill="#bae6fd" {...ST} />
        <circle cx="140" cy="136" r="3" fill="#fef08a" />
        <circle cx="164" cy="136" r="3" fill="#fef08a" />
        <rect x="135" y="142" width="7" height="5" rx="2" fill="#1e2f47" />
        <rect x="162" y="142" width="7" height="5" rx="2" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'street map': (uid) => (
    <VocabSvgCanvas bg="#e8f1fb">
      <defs>
        <clipPath id={`${uid}-map`}>
          <polygon points="34,34 112,24 192,36 270,24 270,158 192,170 112,158 34,170" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={174} rx={114} ry={8} />

      {/* 3-panel accordion folded paper street map */}
      <g clipPath={`url(#${uid}-map)`}>
        <polygon points="34,34 112,24 112,158 34,170" fill="#fef9ee" />
        <polygon points="112,24 192,36 192,170 112,158" fill="#f5eedc" />
        <polygon points="192,36 270,24 270,158 192,170" fill="#fef9ee" />

        {/* Green park blocks & blue river curve on map */}
        <rect x="46" y="48" width="48" height="36" rx="4" fill="#bbf7d0" />
        <rect x="206" y="96" width="52" height="42" rx="4" fill="#bbf7d0" />
        <path d="M 28 134 Q 112 112 174 140 T 282 122" stroke="#60a5fa" strokeWidth="14" fill="none" />
        <path d="M 28 134 Q 112 112 174 140 T 282 122" stroke="#93c5fd" strokeWidth="8" fill="none" />

        {/* Intersecting white & yellow map streets */}
        <line x1="24" y1="88" x2="280" y2="74" stroke="#ffffff" strokeWidth="9" />
        <line x1="88" y1="16" x2="104" y2="176" stroke="#ffffff" strokeWidth="9" />
        <line x1="168" y1="18" x2="152" y2="176" stroke="#ffffff" strokeWidth="8" />
        <line x1="224" y1="18" x2="238" y2="176" stroke="#fde047" strokeWidth="8" />
        <line x1="24" y1="54" x2="280" y2="46" stroke="#fde047" strokeWidth="7" />

        {/* Dashed red walking route from start dot to destination pin */}
        <circle cx="93" cy="85" r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
        <path
          d="M 93 85 L 160 81 L 156 118 L 214 114"
          stroke="#ef4444"
          strokeWidth="3.2"
          strokeDasharray="5 4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Fold creases & outer map border */}
      <line x1="112" y1="24" x2="112" y2="158" stroke="#cbd5e1" strokeWidth="1.8" />
      <line x1="192" y1="36" x2="192" y2="170" stroke="#cbd5e1" strokeWidth="1.8" />
      <polygon
        points="34,34 112,24 192,36 270,24 270,158 192,170 112,158 34,170"
        fill="none"
        {...ST}
      />

      {/* Pulse ring + bouncing map pin at destination */}
      <ellipse cx="214" cy="114" rx="12" ry="6" fill="#ef4444" opacity="0.35" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 214 112 C 214 112 200 94 200 83 A 14 14 0 1 1 228 83 C 228 94 214 112 214 112 Z"
          fill="#ef4444"
          {...ST}
        />
        <circle cx="214" cy="83" r="5" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'town': () => (
    <VocabSvgCanvas bg="#e0f2fe">
      <SoftCloud x={64} y={28} scale={0.8} />
      <SoftCloud x={238} y={32} scale={0.75} />

      {/* Gentle green hills behind a mid-sized market town */}
      <path d="M 0 132 Q 76 92 162 122 T 304 114 L 304 192 L 0 192 Z" fill="#86efac" />
      <StreetGround y={148} />

      {/* Mid-sized 2-to-3 story town buildings + central clock spire */}
      <rect x="26" y="92" width="48" height="56" rx="2" fill="#fed7aa" {...ST} />
      <polygon points="22,92 50,70 78,92" fill="#c2410c" {...ST} />
      <WindowGrid x={35} y={100} cols={2} rows={2} w={11} h={12} gapX={8} gapY={7} fill="#ffffff" />

      <rect x="78" y="80" width="52" height="68" rx="2" fill="#fde68a" {...ST} />
      <rect x="74" y="74" width="60" height="6" rx="2" fill="#b45309" {...ST} />
      <WindowGrid x={87} y={88} cols={2} rows={2} w={12} h={13} gapX={10} gapY={6} fill="#bae6fd" />
      <rect x="94" y="126" width="20" height="22" rx="2" fill="#92400e" {...ST_THIN} />

      {/* Central town clock tower rising modestly above rooftops */}
      <rect x="134" y="54" width="38" height="94" fill="#f8fafc" {...ST} />
      <polygon points="130,54 153,26 176,54" fill="#285bcc" {...ST} />
      <circle cx="153" cy="72" r="10" fill="#ffffff" {...ST_THIN} />
      <line x1="153" y1="72" x2="153" y2="66" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="153" y1="72" x2="158" y2="74" stroke="#285bcc" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="145" y="122" width="16" height="26" rx="8" fill="#78350f" {...ST_THIN} />

      <rect x="176" y="84" width="54" height="64" rx="2" fill="#fecaca" {...ST} />
      <polygon points="172,84 203,64 234,84" fill="#991b1b" {...ST} />
      <WindowGrid x={186} y={92} cols={2} rows={2} w={12} h={12} gapX={10} gapY={6} fill="#ffffff" />
      <path d="M 180 124 H 226 L 222 132 H 184 Z" fill="#16a34a" {...ST_THIN} />

      <RoundTree x={256} y={130} r={16} trunkH={18} />
      <RoundTree x={18} y={132} r={12} trunkH={16} />
    </VocabSvgCanvas>
  ),

  'town square': () => (
    <VocabSvgCanvas bg="#e6f2ff">
      {/* Three-sided civic buildings framing an open paved town plaza */}
      {/* Back civic facade */}
      <rect x="68" y="34" width="168" height="72" rx="2" fill="#fef3c7" {...ST} />
      <polygon points="124,34 152,14 180,34" fill="#ea580c" {...ST} />
      <WindowGrid x={82} y={44} cols={6} rows={1} w={14} h={18} gapX={11} gapY={6} fill="#bae6fd" />
      {[84, 114, 144, 174, 204].map((ax) => (
        <path key={ax} d={`M ${ax} 106 V 84 A 10 10 0 0 1 ${ax + 20} 84 V 106 Z`} fill="#78350f" {...ST_THIN} />
      ))}

      {/* Left & right angled flanking buildings */}
      <polygon points="16,28 68,42 68,114 16,138" fill="#fed7aa" {...ST} />
      <polygon points="288,28 236,42 236,114 288,138" fill="#dbeafe" {...ST} />

      {/* Wide open geometric tiled town square plaza */}
      <polygon points="16,138 68,106 236,106 288,138 304,192 0,192" fill="#f5ead6" {...ST} />
      <ellipse cx="152" cy="148" rx="76" ry="26" fill="#ebe0cc" stroke="#cbd5e1" strokeWidth="2" />
      <ellipse cx="152" cy="148" rx="44" ry="15" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="6 4" />

      {/* Central ornamental plaza monument / fountain basin */}
      <ellipse cx="152" cy="146" rx="26" ry="10" fill="#bae6fd" {...ST} />
      <rect x="147" y="122" width="10" height="22" rx="2" fill="#e2e8f0" {...ST} />
      <polygon points="145,122 152,108 159,122" fill="#fbbf24" {...ST_THIN} />

      {/* Plaza benches, lamp posts, and outdoor umbrella */}
      <rect x="74" y="142" width="24" height="6" rx="2" fill="#b45309" {...ST_THIN} />
      <rect x="206" y="142" width="24" height="6" rx="2" fill="#b45309" {...ST_THIN} />
      <path d="M 46 130 A 18 12 0 0 1 82 130 Z" fill="#ef4444" {...ST_THIN} />
      <line x1="64" y1="130" x2="64" y2="148" stroke="#1e2f47" strokeWidth="2" />
      <RoundTree x={252} y={136} r={13} trunkH={16} />
    </VocabSvgCanvas>
  ),

  'village': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#ecfccb" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <SunWithRays cx={56} cy={38} r={16} rayLen={6} />

      {/* Rolling green rural hills */}
      <path d="M 0 124 Q 88 78 184 114 T 304 98 L 304 192 L 0 192 Z" fill="#86efac" {...ST_THIN} />
      <path d="M 0 144 Q 110 116 212 138 T 304 132 L 304 192 L 0 192 Z" fill="#4ade80" {...ST_THIN} />

      {/* Winding dirt country lane */}
      <path
        d="M 154 132 Q 126 152 166 168 T 134 192 L 182 192 Q 208 168 178 152 T 170 132 Z"
        fill="#eab308"
        opacity="0.45"
      />
      <path d="M 156 132 Q 128 152 164 170 T 142 192" stroke="#ca8a04" strokeWidth="2" fill="none" />

      {/* Three tiny rustic thatched cottages + chimney smoke */}
      {/* Cottage 1 */}
      <rect x="64" y="102" width="44" height="32" rx="2" fill="#fffbeb" {...ST} />
      <rect x="96" y="82" width="8" height="16" fill="#9ca3af" {...ST_THIN} />
      <path d="M 100 76 Q 97 68 103 62" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 56 104 Q 86 74 116 104 Z" fill="#d97706" {...ST} />
      <rect x="81" y="116" width="10" height="18" rx="4" fill="#78350f" {...ST_THIN} />
      <rect x="69" y="110" width="8" height="8" rx="1" fill="#bae6fd" {...ST_THIN} />

      {/* Cottage 2 */}
      <rect x="184" y="106" width="48" height="32" rx="2" fill="#fef3c7" {...ST} />
      <path d="M 176 108 Q 208 78 240 108 Z" fill="#b45309" {...ST} />
      <rect x="203" y="120" width="10" height="18" rx="4" fill="#78350f" {...ST_THIN} />
      <rect x="190" y="114" width="8" height="8" rx="1" fill="#bae6fd" {...ST_THIN} />
      <rect x="218" y="114" width="8" height="8" rx="1" fill="#bae6fd" {...ST_THIN} />

      {/* Distant tiny cottage on back ridge */}
      <rect x="136" y="92" width="26" height="20" rx="1" fill="#ffffff" {...ST_THIN} />
      <polygon points="132,92 149,78 166,92" fill="#dc2626" {...ST_THIN} />

      {/* Rustic wooden rail fence & country trees */}
      <RoundTree x={38} y={122} r={14} trunkH={16} />
      <RoundTree x={262} y={118} r={15} trunkH={18} />
      <line x1="48" y1="152" x2="112" y2="152" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="48" y1="159" x2="112" y2="159" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
      {[54, 78, 102].map((px) => (
        <line key={px} x1={px} y1="146" x2={px} y2="165" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
      ))}
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Travel, transport, and accommodation (6 terms)
     ======================================================================== */
  'airport': (uid) => (
    <VocabSvgCanvas bg="#dbeafe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#f0f9ff" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      <SoftCloud x={78} y={32} scale={0.8} />

      {/* Runway apron & markings */}
      <rect x="0" y="148" width="304" height="44" fill="#475569" {...ST} />
      <line x1="18" y1="170" x2="286" y2="170" stroke="#ffffff" strokeWidth="3" strokeDasharray="16 12" strokeLinecap="round" />

      {/* Air Traffic Control Tower */}
      <polygon points="48,148 54,78 68,78 74,148" fill="#e2e8f0" {...ST} />
      <polygon points="40,78 46,56 76,56 82,78" fill="#38bdf8" {...ST} />
      <rect x="44" y="50" width="34" height="6" rx="2" fill="#f8fafc" {...ST} />
      <line x1="61" y1="36" x2="61" y2="50" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="61" cy="34" r="3.5" fill="#ef4444" className="vv-box vv-anim-rays" />

      {/* Sleek curved glass terminal building */}
      <path d="M 82 112 Q 148 92 216 112 L 222 148 H 82 Z" fill="#bae6fd" {...ST} />
      <path d="M 74 112 Q 148 86 226 112" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" fill="none" />
      {[104, 128, 152, 176, 200].map((gx) => (
        <line key={gx} x1={gx} y1="102" x2={gx} y2="148" stroke="#1e2f47" strokeWidth="1.8" />
      ))}

      {/* Jetliner climbing smoothly into the sky */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(208, 56) rotate(-16)">
          {/* Far wing */}
          <polygon points="-8,-2 8,-18 16,-18 6,0" fill="#93c5fd" {...ST_THIN} />
          {/* Fuselage */}
          <path d="M -44 0 C -44 -7 24 -8 42 -2 C 50 0 50 5 40 6 L -42 6 Z" fill="#ffffff" {...ST} />
          {/* Tail fin */}
          <polygon points="-42,0 -52,-18 -38,-18 -28,0" fill="#2563eb" {...ST} />
          {/* Near swept wing */}
          <polygon points="-6,3 -22,20 -10,20 12,4" fill="#dbeafe" {...ST} />
          {/* Cockpit + cabin windows */}
          <path d="M 32 -3 L 42 -1 L 34 1 Z" fill="#1e2f47" />
          {[-20, -10, 0, 10, 20].map((wx) => (
            <circle key={wx} cx={wx} cy="0" r="1.5" fill="#2563eb" />
          ))}
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'bridge': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-river`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      <SoftCloud x={152} y={28} scale={0.85} />

      {/* Flowing river below */}
      <rect x="0" y="132" width="304" height="60" fill={`url(#${uid}-river)`} />
      <line x1="56" y1="150" x2="120" y2="150" stroke="#bae6fd" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-wave" />
      <line x1="168" y1="166" x2="236" y2="166" stroke="#bae6fd" strokeWidth="2.5" strokeLinecap="round" className="vv-anim-wave-delay" />
      <line x1="96" y1="178" x2="158" y2="178" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" className="vv-anim-wave" />

      {/* Left & right green embankments */}
      <polygon points="0,116 42,116 58,192 0,192" fill="#4ade80" {...ST} />
      <polygon points="304,116 262,116 246,192 304,192" fill="#4ade80" {...ST} />

      {/* Suspension bridge concrete piers */}
      <rect x="80" y="128" width="20" height="24" rx="2" fill="#cbd5e1" {...ST} />
      <rect x="204" y="128" width="20" height="24" rx="2" fill="#cbd5e1" {...ST} />

      {/* Vertical suspender cables connected precisely to the quadratic Bezier catenary */}
      {[56, 70, 114, 132, 152, 172, 190, 234, 248].map((cx) => {
        let topY = 92
        if (cx > 90 && cx < 214) {
          const u = (cx - 90) / 124
          topY = 42 + 124 * u * (1 - u)
        } else {
          const lx = cx < 90 ? cx : 304 - cx
          const u = (96 - Math.sqrt(9216 - 56 * (lx - 8))) / 28
          topY = (1 - u) * (1 - u) * 108 + 2 * u * (1 - u) * 96 + u * u * 42
        }
        return <line key={cx} x1={cx} y1={topY.toFixed(1)} x2={cx} y2="108" stroke="#64748b" strokeWidth="1.6" />
      })}

      {/* Main catenary suspension cables */}
      <path d="M 8 108 Q 56 96 90 42 Q 152 104 214 42 Q 248 96 296 108" stroke="#dc2626" strokeWidth="3.2" fill="none" />

      {/* Two iconic red-orange steel towers */}
      <rect x="84" y="38" width="12" height="92" rx="2" fill="#ef4444" {...ST} />
      <rect x="208" y="38" width="12" height="92" rx="2" fill="#ef4444" {...ST} />
      <line x1="84" y1="62" x2="96" y2="62" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="84" y1="86" x2="96" y2="86" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="208" y1="62" x2="220" y2="62" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="208" y1="86" x2="220" y2="86" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Horizontal bridge roadway deck */}
      <rect x="0" y="108" width="304" height="10" fill="#e2e8f0" {...ST} />
      <line x1="0" y1="113" x2="304" y2="113" stroke="#ef4444" strokeWidth="2.2" />
    </VocabSvgCanvas>
  ),

  'bus station': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <StreetGround y={148} />
      <GroundShadow cx={182} cy={164} rx={76} ry={7} />

      {/* Modern covered bus station shelter & cantilevered roof */}
      <rect x="34" y="64" width="10" height="84" fill="#64748b" {...ST} />
      <rect x="116" y="64" width="10" height="84" fill="#64748b" {...ST} />
      <rect x="44" y="76" width="72" height="62" fill="#dbeafe" opacity="0.7" {...ST_THIN} />
      <polygon points="20,54 146,54 138,66 26,66" fill="#285bcc" {...ST} />
      {/* Waiting bench & timetable display */}
      <rect x="54" y="126" width="44" height="6" rx="2" fill="#f59e0b" {...ST_THIN} />
      <line x1="60" y1="132" x2="60" y2="148" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="92" y1="132" x2="92" y2="148" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="98" y="84" width="14" height="24" rx="2" fill="#ffffff" {...ST_THIN} />

      {/* Bus stop sign totem with mini bus icon */}
      <line x1="26" y1="84" x2="26" y2="148" stroke="#1e2f47" strokeWidth="2.6" />
      <circle cx="26" cy="76" r="10" fill="#fbbf24" {...ST_THIN} />
      <rect x="21" y="72" width="10" height="7" rx="1.5" fill="#1e2f47" />

      {/* Bright city transit bus pulled into the bay */}
      <g>
        <rect x="128" y="86" width="148" height="66" rx="10" fill="#3b82f6" {...ST} />
        <rect x="128" y="124" width="148" height="12" fill="#fbbf24" />
        {/* Bus passenger windows + front windshield + folding doors */}
        <rect x="138" y="96" width="20" height="48" rx="3" fill="#e0f2fe" {...ST} />
        <line x1="148" y1="96" x2="148" y2="144" stroke="#1e2f47" strokeWidth="1.8" />
        {[166, 194, 222].map((wx) => (
          <rect key={wx} x={wx} y="96" width="22" height="22" rx="3" fill="#e0f2fe" {...ST} />
        ))}
        <path d="M 250 96 H 272 A 4 4 0 0 1 276 100 V 118 H 250 Z" fill="#bae6fd" {...ST} />
        {/* Route number display strip (numeric only) */}
        <rect x="166" y="89" width="32" height="5" rx="2" fill="#0f172a" />
        <line x1="172" y1="91.5" x2="192" y2="91.5" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
        {/* Wheels */}
        <circle cx="172" cy="152" r="12" fill="#1e293b" {...ST} />
        <circle cx="172" cy="152" r="5" fill="#cbd5e1" />
        <circle cx="244" cy="152" r="12" fill="#1e293b" {...ST} />
        <circle cx="244" cy="152" r="5" fill="#cbd5e1" />
      </g>
    </VocabSvgCanvas>
  ),

  'gas station': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <StreetGround y={150} />
      <GroundShadow cx={154} cy={162} rx={108} ry={7} />

      {/* Fuel price totem with fuel droplet symbol */}
      <rect x="26" y="54" width="28" height="96" rx="4" fill="#1e293b" {...ST} />
      <circle cx="40" cy="72" r="9" fill="#fbbf24" />
      <path d="M 40 66 C 40 66 45 72 45 75 A 5 5 0 1 1 35 75 C 35 72 40 66 40 66 Z" fill="#ef4444" />
      {[92, 108, 124].map((ry) => (
        <rect key={ry} x="31" y={ry} width="18" height="9" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
      ))}
      <line x1="34" y1="96.5" x2="46" y2="96.5" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" />
      <line x1="34" y1="112.5" x2="46" y2="112.5" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />

      {/* Service station canopy + columns */}
      <rect x="92" y="58" width="12" height="88" fill="#e2e8f0" {...ST} />
      <rect x="224" y="58" width="12" height="88" fill="#e2e8f0" {...ST} />
      <rect x="68" y="38" width="192" height="22" rx="5" fill="#ffffff" {...ST} />
      <rect x="68" y="44" width="192" height="9" fill="#ef4444" />
      <rect x="82" y="144" width="164" height="6" rx="2" fill="#cbd5e1" {...ST} />

      {/* Two fuel pumps on island */}
      {[118, 174].map((px, i) => (
        <g key={px}>
          <rect x={px} y="96" width="28" height="48" rx="4" fill={i === 0 ? '#ef4444' : '#22c55e'} {...ST} />
          <rect x={px + 4} y="102" width="20" height="13" rx="2" fill="#e0f2fe" {...ST_THIN} />
          <rect x={px + 6} y="120" width="16" height="8" rx="1.5" fill="#ffffff" />
          {/* Curved black fuel hose */}
          <path
            d={`M ${px + 28} 112 C ${px + 38} 114 ${px + 38} 138 ${px + 30} 134`}
            stroke="#1e2f47"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Car parked at right pump */}
      <rect x="210" y="124" width="66" height="20" rx="6" fill="#3b82f6" {...ST} />
      <path d="M 222 124 L 230 112 H 258 L 266 124 Z" fill="#bae6fd" {...ST} />
      <circle cx="224" cy="146" r="8" fill="#1e293b" {...ST} />
      <circle cx="262" cy="146" r="8" fill="#1e293b" {...ST} />
    </VocabSvgCanvas>
  ),

  'hotel': () => (
    <VocabSvgCanvas bg="#eef5ff">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={158} rx={92} ry={6} />

      {/* Tall elegant grand hotel facade */}
      <rect x="84" y="30" width="136" height="122" rx="3" fill="#fffbeb" {...ST} />
      <rect x="78" y="22" width="148" height="10" rx="3" fill="#b45309" {...ST} />

      {/* 5 golden stars crowning the hotel cornice */}
      {[116, 134, 152, 170, 188].map((sx, idx) => (
        <StarFourPoint
          key={sx}
          cx={sx}
          cy={13}
          r={6}
          fill="#fbbf24"
          className={idx === 2 ? 'vv-anim-twinkle' : ''}
        />
      ))}

      {/* Symmetrical lit guestroom windows */}
      <WindowGrid x={98} y={42} cols={4} rows={3} w={18} h={16} gapX={12} gapY={8} fill="#bae6fd" litSet={[1, 4, 6, 11]} />

      {/* Red velvet entrance marquee + red carpet + revolving glass doors */}
      <path d="M 116 116 H 188 L 196 128 H 108 Z" fill="#dc2626" {...ST} />
      <rect x="132" y="128" width="40" height="24" fill="#e0f2fe" {...ST} />
      <line x1="152" y1="128" x2="152" y2="152" stroke="#b45309" strokeWidth="2.4" />
      <polygon points="136,152 168,152 174,166 130,166" fill="#dc2626" {...ST_THIN} />

      {/* Brass bellhop luggage cart with stacked suitcases */}
      <g>
        <path d="M 232 148 H 262 V 120 A 15 12 0 0 0 232 120 Z" stroke="#eab308" strokeWidth="2.6" fill="none" />
        <rect x="236" y="134" width="22" height="13" rx="2" fill="#2563eb" {...ST_THIN} />
        <rect x="240" y="124" width="15" height="10" rx="2" fill="#ef4444" {...ST_THIN} />
        <circle cx="237" cy="151" r="3.5" fill="#1e2f47" />
        <circle cx="257" cy="151" r="3.5" fill="#1e2f47" />
      </g>

      {/* Topiary planters flanking entrance */}
      <RoundTree x={64} y={136} r={11} trunkH={16} />
    </VocabSvgCanvas>
  ),

  'train station': () => (
    <VocabSvgCanvas bg="#e8f1fb">
      {/* Overhead railway catenary wire */}
      <line x1="0" y1="54" x2="304" y2="54" stroke="#64748b" strokeWidth="1.8" />

      {/* Arched iron-and-glass railway station canopy + columns + platform clock */}
      <path d="M 14 50 Q 110 18 206 50 L 206 60 H 14 Z" fill="#93c5fd" {...ST} />
      <rect x="34" y="60" width="8" height="68" fill="#334155" {...ST} />
      <rect x="174" y="60" width="8" height="68" fill="#334155" {...ST} />
      {/* Classic hanging station clock */}
      <line x1="110" y1="60" x2="110" y2="68" stroke="#1e2f47" strokeWidth="2.4" />
      <AnalogClockDial cx={110} cy={82} r={14} hourAngle={-60} minuteAngle={60} rimColor="#1e2f47" />

      {/* Concrete station platform + yellow safety stripe */}
      <rect x="0" y="126" width="218" height="16" fill="#e2e8f0" {...ST} />
      <line x1="0" y1="131" x2="216" y2="131" stroke="#eab308" strokeWidth="3" />

      {/* Steel railway tracks & wooden sleepers */}
      <rect x="0" y="142" width="304" height="50" fill="#94a3b8" />
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={10 + i * 23} y="156" width="10" height="22" rx="1.5" fill="#78350f" {...ST_THIN} />
      ))}
      <line x1="0" y1="160" x2="304" y2="160" stroke="#e2e8f0" strokeWidth="3.2" />
      <line x1="0" y1="174" x2="304" y2="174" stroke="#e2e8f0" strokeWidth="3.2" />

      {/* Sleek aerodynamic express passenger train on the tracks */}
      <g>
        {/* Pantograph */}
        <polygon points="154,96 146,74 160,54 166,74" stroke="#334155" strokeWidth="2.2" fill="none" />
        {/* Train body */}
        <path
          d="M 52 96 H 238 C 258 96 278 114 286 134 C 289 142 284 148 274 148 H 52 Z"
          fill="#ffffff"
          {...ST}
        />
        <path d="M 52 126 H 282 L 285 135 H 52 Z" fill="#2563eb" />
        {/* Nose windshield + passenger windows */}
        <path d="M 240 103 H 258 L 274 120 H 240 Z" fill="#1e293b" {...ST_THIN} />
        {[68, 102, 136, 170, 204].map((wx) => (
          <rect key={wx} x={wx} y="104" width="24" height="15" rx="3" fill="#bae6fd" {...ST_THIN} />
        ))}
        {/* Train bogies/wheels */}
        {[82, 112, 214, 244].map((cx) => (
          <circle key={cx} cx={cx} cy="152" r="7" fill="#1e293b" {...ST_THIN} />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Public services, education, and banking (13 terms)
     ======================================================================== */
  'bank': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <StreetGround y={154} />
      <GroundShadow cx={152} cy={159} rx={96} ry={6} />

      {/* Classical limestone bank facade with 4 fluted columns & wide steps */}
      <rect x="64" y="144" width="176" height="10" rx="2" fill="#cbd5e1" {...ST} />
      <rect x="74" y="136" width="156" height="8" rx="2" fill="#e2e8f0" {...ST} />
      <rect x="82" y="64" width="140" height="72" fill="#f8fafc" {...ST} />

      {/* Heavy brass double vault/entry doors */}
      <rect x="134" y="92" width="36" height="44" rx="2" fill="#b45309" {...ST} />
      <line x1="152" y1="92" x2="152" y2="136" stroke="#1e2f47" strokeWidth="2" />

      {/* Four classical columns */}
      {[90, 118, 174, 202].map((cx) => (
        <g key={cx}>
          <rect x={cx} y="66" width="12" height="70" fill="#ffffff" {...ST} />
          <rect x={cx - 3} y="64" width="18" height="5" rx="1.5" fill="#e2e8f0" {...ST_THIN} />
          <rect x={cx - 3} y="131" width="18" height="5" rx="1.5" fill="#e2e8f0" {...ST_THIN} />
        </g>
      ))}

      {/* Entablature + triangular pediment with golden '$' coin emblem */}
      <rect x="74" y="54" width="156" height="10" rx="2" fill="#e2e8f0" {...ST} />
      <polygon points="68,54 152,16 236,54" fill="#f1f5f9" {...ST} />
      <polygon points="86,50 152,22 218,50" fill="#dbeafe" {...ST_THIN} />
      <circle cx="152" cy="39" r="11" fill="#fbbf24" {...ST_THIN} />
      {/* Geometric '$' drawn as vector path (no text node) */}
      <path
        d="M 155 34.5 C 155 32.5 149 32.5 149 35 C 149 37.5 155 37.5 155 40.5 C 155 43 149 43 149 41"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <line x1="152" y1="31" x2="152" y2="45" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Stacked gold coins emblem accent on right */}
      {[140, 134, 128].map((cy, idx) => (
        <ellipse key={idx} cx="256" cy={cy} rx="11" ry="4.5" fill="#fbbf24" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  'fire station': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <StreetGround y={150} />
      <GroundShadow cx={152} cy={158} rx={98} ry={7} />

      {/* Red-brick firehouse */}
      <rect x="64" y="42" width="156" height="108" rx="3" fill="#dc2626" {...ST} />
      <rect x="58" y="34" width="168" height="10" rx="3" fill="#f8fafc" {...ST} />

      {/* Upper dormitory windows + ringing fire alarm bell */}
      <rect x="82" y="54" width="26" height="22" rx="3" fill="#bae6fd" {...ST} />
      <rect x="176" y="54" width="26" height="22" rx="3" fill="#bae6fd" {...ST} />
      {/* Flame badge */}
      <circle cx="142" cy="64" r="15" fill="#fef3c7" {...ST} />
      <path
        d="M 142 53 C 148 60 150 66 146 71 A 6 6 0 0 1 138 71 C 134 66 137 59 142 53 Z"
        fill="#f97316"
        stroke="#b45309"
        strokeWidth="1.6"
        className="vv-box vv-anim-flame"
      />
      {/* Alarm bell on side wall */}
      <circle cx="52" cy="68" r="7" fill="#fbbf24" {...ST_THIN} className="vv-box vv-anim-shiver" />

      {/* Wide open apparatus bay with roller shutter slats */}
      <rect x="88" y="88" width="108" height="62" fill="#1e293b" {...ST} />
      <rect x="88" y="88" width="108" height="10" fill="#cbd5e1" {...ST_THIN} />

      {/* Front of bright red fire engine emerging with ladder & flashing beacon */}
      <g>
        <rect x="108" y="106" width="68" height="44" rx="5" fill="#ef4444" {...ST} />
        {/* White roof ladder */}
        <rect x="118" y="100" width="48" height="6" rx="1.5" fill="#f8fafc" {...ST_THIN} />
        {/* Flashing emergency lightbar */}
        <rect x="132" y="95" width="20" height="5" rx="2" fill="#3b82f6" className="vv-box vv-anim-rays" />
        {/* Windshield, silver grille & headlights */}
        <rect x="114" y="112" width="56" height="16" rx="2" fill="#bae6fd" {...ST_THIN} />
        <line x1="142" y1="112" x2="142" y2="128" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="128" y="134" width="28" height="10" rx="2" fill="#e2e8f0" {...ST_THIN} />
        <circle cx="118" cy="138" r="4" fill="#fef08a" {...ST_THIN} />
        <circle cx="166" cy="138" r="4" fill="#fef08a" {...ST_THIN} />
        <rect x="112" y="148" width="12" height="7" rx="2" fill="#1e2f47" />
        <rect x="160" y="148" width="12" height="7" rx="2" fill="#1e2f47" />
      </g>
    </VocabSvgCanvas>
  ),

  'government building': () => (
    <VocabSvgCanvas bg="#e8f2fc">
      <StreetGround y={154} />
      <GroundShadow cx={152} cy={159} rx={118} ry={6} />

      {/* Grand symmetrical capitol / parliament dome building */}
      {/* Waving flag atop lantern cupola */}
      <line x1="152" y1="10" x2="152" y2="28" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 152 11 Q 162 8 172 12 V 21 Q 162 18 152 21 Z" fill="#2563eb" {...ST_THIN} className="vv-box vv-anim-wave" />

      {/* Ribbed grand capitol dome & drum */}
      <rect x="144" y="26" width="16" height="10" rx="2" fill="#f8fafc" {...ST_THIN} />
      <path d="M 114 68 A 38 36 0 0 1 190 68 Z" fill="#ffffff" {...ST} />
      <path d="M 132 68 A 20 35 0 0 1 152 33 A 20 35 0 0 1 172 68" stroke="#cbd5e1" strokeWidth="1.8" fill="none" />
      <rect x="108" y="68" width="88" height="16" fill="#f1f5f9" {...ST} />
      {[118, 134, 150, 166, 182].map((dx) => (
        <line key={dx} x1={dx} y1="70" x2={dx} y2="82" stroke="#64748b" strokeWidth="2" />
      ))}

      {/* Symmetrical left, center, and right legislative wings */}
      <rect x="34" y="96" width="236" height="48" rx="2" fill="#f8fafc" {...ST} />
      <rect x="98" y="84" width="108" height="60" fill="#ffffff" {...ST} />
      <polygon points="94,84 152,62 210,84" fill="#e2e8f0" {...ST} />

      {/* Wing arched windows */}
      {[46, 68, 222, 244].map((wx) => (
        <rect key={wx} x={wx} y="108" width="14" height="22" rx="7" fill="#bae6fd" {...ST_THIN} />
      ))}

      {/* Portico columns & ceremonial steps */}
      {[108, 128, 170, 190].map((cx) => (
        <rect key={cx} x={cx} y="86" width="7" height="54" fill="#e2e8f0" {...ST_THIN} />
      ))}
      <rect x="143" y="114" width="18" height="30" rx="2" fill="#78350f" {...ST_THIN} />
      <rect x="86" y="144" width="132" height="10" rx="2" fill="#cbd5e1" {...ST} />
      <RoundTree x={24} y={138} r={11} trunkH={16} />
      <RoundTree x={280} y={138} r={11} trunkH={16} />
    </VocabSvgCanvas>
  ),

  'hospital': () => (
    <VocabSvgCanvas bg="#eaf5ff">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={158} rx={110} ry={6} />

      {/* Clean white-and-cyan medical center */}
      <rect x="44" y="68" width="54" height="84" rx="2" fill="#e0f2fe" {...ST} />
      <rect x="186" y="68" width="54" height="84" rx="2" fill="#e0f2fe" {...ST} />
      <rect x="92" y="34" width="98" height="118" rx="3" fill="#ffffff" {...ST} />

      {/* Bold Red Cross medical emblem at top of central tower */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="141" cy="56" r="16" fill="#fef2f2" stroke="#ef4444" strokeWidth="2.2" />
        <path d="M 137 46 H 145 V 52 H 151 V 60 H 145 V 66 H 137 V 60 H 131 V 52 H 137 Z" fill="#ef4444" />
      </g>

      {/* Hospital wing & central windows */}
      <WindowGrid x={54} y={80} cols={2} rows={3} w={13} h={14} gapX={8} gapY={7} fill="#ffffff" />
      <WindowGrid x={196} y={80} cols={2} rows={3} w={13} h={14} gapX={8} gapY={7} fill="#ffffff" />
      <WindowGrid x={106} y={80} cols={4} rows={2} w={13} h={13} gapX={6} gapY={6} fill="#bae6fd" />

      {/* Emergency canopy & glass doors */}
      <rect x="108" y="118" width="66" height="8" rx="2" fill="#ef4444" {...ST} />
      <rect x="122" y="126" width="38" height="26" fill="#bae6fd" {...ST} />
      <line x1="141" y1="126" x2="141" y2="152" stroke="#1e2f47" strokeWidth="2" />

      {/* White-and-red ambulance parked on right */}
      <g>
        <rect x="206" y="122" width="72" height="30" rx="5" fill="#ffffff" {...ST} />
        <rect x="206" y="138" width="72" height="6" fill="#ef4444" />
        <path d="M 256 122 L 274 122 L 278 135 H 256 Z" fill="#bae6fd" {...ST_THIN} />
        <path d="M 224 127 H 228 V 131 H 232 V 135 H 228 V 139 H 224 V 135 H 220 V 131 H 224 Z" fill="#ef4444" />
        <rect x="234" y="117" width="12" height="5" rx="2" fill="#ef4444" className="vv-box vv-anim-rays" />
        <circle cx="222" cy="153" r="7" fill="#1e293b" {...ST_THIN} />
        <circle cx="262" cy="153" r="7" fill="#1e293b" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'law court': () => (
    <VocabSvgCanvas bg="#eef3fa">
      <StreetGround y={154} />
      <GroundShadow cx={136} cy={159} rx={96} ry={6} />

      {/* Solemn courthouse building */}
      <rect x="44" y="144" width="172" height="10" rx="2" fill="#cbd5e1" {...ST} />
      <rect x="56" y="64" width="148" height="80" fill="#f8fafc" {...ST} />
      <polygon points="48,64 130,22 212,64" fill="#e2e8f0" {...ST} />

      {/* Tall courthouse columns + bronze doors */}
      {[68, 96, 154, 182].map((cx) => (
        <rect key={cx} x={cx} y="66" width="10" height="78" fill="#ffffff" {...ST} />
      ))}
      <rect x="116" y="96" width="28" height="48" rx="2" fill="#78350f" {...ST} />

      {/* Balanced Scales of Justice prominently displayed in pediment */}
      <line x1="130" y1="30" x2="130" y2="56" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="122" y1="56" x2="138" y2="56" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '130px 36px' }}>
        <line x1="112" y1="36" x2="148" y2="36" stroke="#b45309" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 108 46 H 116 A 4 4 0 0 1 108 46 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
        <line x1="112" y1="36" x2="109" y2="46" stroke="#b45309" strokeWidth="1.2" />
        <line x1="112" y1="36" x2="115" y2="46" stroke="#b45309" strokeWidth="1.2" />
        <path d="M 144 46 H 152 A 4 4 0 0 1 144 46 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
        <line x1="148" y1="36" x2="145" y2="46" stroke="#b45309" strokeWidth="1.2" />
        <line x1="148" y1="36" x2="151" y2="46" stroke="#b45309" strokeWidth="1.2" />
      </g>

      {/* Judge's wooden gavel & sound block badge on right for instant recall */}
      <circle cx="252" cy="108" r="34" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      <ellipse cx="246" cy="128" rx="16" ry="5" fill="#78350f" {...ST_THIN} />
      <g transform="rotate(-32 252 102)">
        <rect x="248" y="96" width="6" height="32" rx="2" fill="#b45309" {...ST_THIN} />
        <rect x="236" y="86" width="30" height="12" rx="3" fill="#92400e" {...ST} />
        <rect x="249" y="86" width="4" height="12" fill="#fbbf24" />
      </g>
    </VocabSvgCanvas>
  ),

  'library': () => (
    <VocabSvgCanvas bg="#f3f7fc">
      <StreetGround y={154} />
      <GroundShadow cx={128} cy={159} rx={92} ry={6} />

      {/* Warm sandstone civic library exterior on left/center */}
      <rect x="34" y="48" width="152" height="106" rx="3" fill="#fef3c7" {...ST} />
      <rect x="28" y="40" width="164" height="10" rx="3" fill="#b45309" {...ST} />

      {/* Open-book stone relief emblem above library entrance */}
      <path
        d="M 90 62 Q 100 57 110 63 Q 120 57 130 62 V 78 Q 120 73 110 79 Q 100 73 90 78 Z"
        fill="#ffffff"
        {...ST}
      />
      <line x1="110" y1="63" x2="110" y2="79" stroke="#1e2f47" strokeWidth="2" />

      {/* Tall arched reading-room windows + double oak doors */}
      <rect x="48" y="84" width="26" height="44" rx="13" fill="#bae6fd" {...ST} />
      <rect x="146" y="84" width="26" height="44" rx="13" fill="#bae6fd" {...ST} />
      <rect x="94" y="106" width="32" height="48" rx="2" fill="#78350f" {...ST} />
      <line x1="110" y1="106" x2="110" y2="154" stroke="#1e2f47" strokeWidth="2" />

      {/* Cutaway bookcase card on right packed with colorful book spines + reading lamp */}
      <rect x="200" y="38" width="80" height="116" rx="6" fill="#92400e" {...ST} />
      {[68, 102, 136].map((sy, rIdx) => (
        <g key={sy}>
          <rect x="206" y={sy - 24} width="68" height="24" fill="#451a03" />
          {[
            ['#ef4444', 9], ['#3b82f6', 10], ['#22c55e', 8], ['#fbbf24', 11], ['#a855f7', 9], ['#38bdf8', 10],
          ].map(([col, bw], bIdx) => (
            <rect
              key={bIdx}
              x={209 + bIdx * 10.5}
              y={sy - 20 + ((bIdx + rIdx) % 3) * 2}
              width={bw}
              height={20 - ((bIdx + rIdx) % 3) * 2}
              rx="1.5"
              fill={col}
              {...ST_THIN}
            />
          ))}
          <rect x="204" y={sy} width="72" height="5" fill="#b45309" {...ST_THIN} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'pharmacy': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={158} rx={96} ry={6} />

      {/* Crisp white-and-emerald pharmacy storefront */}
      <rect x="64" y="42" width="176" height="110" rx="4" fill="#ffffff" {...ST} />
      <rect x="58" y="36" width="188" height="18" rx="4" fill="#10b981" {...ST} />

      {/* Illuminated green pharmacy cross projecting sign */}
      <line x1="64" y1="74" x2="46" y2="74" stroke="#1e2f47" strokeWidth="2.6" />
      <g className="vv-box vv-anim-rays">
        <rect x="18" y="56" width="32" height="32" rx="6" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.4" />
        <path d="M 30 62 H 38 V 68 H 44 V 76 H 38 V 82 H 30 V 76 H 24 V 68 H 30 Z" fill="#16a34a" />
      </g>

      {/* Clean glass dispensary window with medicine shelves + capsule & mortar emblem */}
      <rect x="80" y="72" width="84" height="56" rx="3" fill="#e0f2fe" {...ST} />
      <line x1="86" y1="92" x2="158" y2="92" stroke="#94a3b8" strokeWidth="2" />
      <line x1="86" y1="112" x2="158" y2="112" stroke="#94a3b8" strokeWidth="2" />
      {[92, 108, 124, 140].map((bx, i) => (
        <rect key={bx} x={bx} y="80" width="9" height="12" rx="2" fill={i % 2 === 0 ? '#38bdf8' : '#fb7185'} {...ST_THIN} />
      ))}

      {/* Two-tone pill capsule emblem inside right display */}
      <g transform="rotate(-28 136 104)">
        <rect x="122" y="98" width="14" height="11" rx="5.5" fill="#ef4444" {...ST_THIN} />
        <rect x="132" y="98" width="14" height="11" rx="5.5" fill="#ffffff" {...ST_THIN} />
      </g>

      {/* Glass entrance door */}
      <rect x="178" y="82" width="44" height="70" rx="2" fill="#ccfbf1" {...ST} />
      <line x1="200" y1="82" x2="200" y2="152" stroke="#1e2f47" strokeWidth="2" />
      {/* Mortar and pestle badge on facade */}
      <path d="M 190 64 H 214 A 12 10 0 0 1 190 64 Z" fill="#10b981" {...ST_THIN} />
      <line x1="206" y1="64" x2="212" y2="55" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'police station': () => (
    <VocabSvgCanvas bg="#eaf2fc">
      <StreetGround y={150} />
      <GroundShadow cx={152} cy={158} rx={108} ry={6} />

      {/* Deep navy-and-stone police precinct */}
      <rect x="50" y="44" width="156" height="106" rx="3" fill="#dbeafe" {...ST} />
      <rect x="44" y="34" width="168" height="14" rx="3" fill="#1e3a8a" {...ST} />

      {/* Gold police shield badge emblem centered above entrance */}
      <path
        d="M 128 52 L 144 58 V 72 C 144 82 128 88 128 88 C 128 88 112 82 112 72 V 58 Z"
        fill="#fbbf24"
        {...ST}
      />
      <StarFourPoint cx={128} cy={69} r={7} fill="#1e3a8a" />

      {/* Precinct windows + blue police lamp + double doors */}
      <WindowGrid x={64} y={62} cols={1} rows={2} w={26} h={18} gapX={8} gapY={8} fill="#ffffff" />
      <WindowGrid x={166} y={62} cols={1} rows={2} w={26} h={18} gapX={8} gapY={8} fill="#ffffff" />
      <rect x="110" y="106" width="36" height="44" rx="2" fill="#1e3a8a" {...ST} />
      <line x1="128" y1="106" x2="128" y2="150" stroke="#ffffff" strokeWidth="1.8" />
      <circle cx="98" cy="108" r="5.5" fill="#38bdf8" {...ST_THIN} className="vv-box vv-anim-rays" />

      {/* Blue-and-white police cruiser out front */}
      <g>
        <rect x="186" y="124" width="90" height="24" rx="6" fill="#1e3a8a" {...ST} />
        <rect x="212" y="124" width="36" height="24" fill="#ffffff" {...ST_THIN} />
        <path d="M 202 124 L 212 110 H 252 L 264 124 Z" fill="#bae6fd" {...ST} />
        {/* Flashing red/blue police lightbar */}
        <rect x="224" y="104" width="8" height="6" rx="2" fill="#ef4444" className="vv-box vv-anim-rays" />
        <rect x="232" y="104" width="8" height="6" rx="2" fill="#3b82f6" className="vv-box vv-anim-rays" />
        <circle cx="206" cy="150" r="8" fill="#0f172a" {...ST_THIN} />
        <circle cx="256" cy="150" r="8" fill="#0f172a" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'post office': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <StreetGround y={152} />
      <GroundShadow cx={142} cy={158} rx={98} ry={6} />

      {/* Civic post office building with red-and-navy mail trim */}
      <rect x="52" y="48" width="164" height="104" rx="3" fill="#fffbeb" {...ST} />
      <rect x="46" y="38" width="176" height="14" rx="3" fill="#dc2626" {...ST} />
      <line x1="46" y1="55" x2="222" y2="55" stroke="#1d4ed8" strokeWidth="3.2" />

      {/* Envelope emblem plaque centered on facade */}
      <rect x="114" y="64" width="40" height="26" rx="3" fill="#ffffff" {...ST} />
      <polyline points="115,66 134,79 153,66" stroke="#dc2626" strokeWidth="2.2" fill="none" />

      {/* Windows + entrance doors */}
      <rect x="68" y="72" width="30" height="32" rx="3" fill="#bae6fd" {...ST} />
      <rect x="170" y="72" width="30" height="32" rx="3" fill="#bae6fd" {...ST} />
      <rect x="116" y="106" width="36" height="46" rx="2" fill="#1d4ed8" {...ST} />
      <line x1="134" y1="106" x2="134" y2="152" stroke="#ffffff" strokeWidth="1.8" />

      {/* Iconic freestanding red pillar mailbox on sidewalk */}
      <path d="M 240 152 V 112 A 14 14 0 0 1 268 112 V 152 Z" fill="#ef4444" {...ST} />
      <rect x="246" y="116" width="16" height="5" rx="2" fill="#1e2f47" />
      <rect x="247" y="126" width="14" height="10" rx="1.5" fill="#ffffff" {...ST_THIN} />

      {/* Floating stamped letter heading toward mailbox */}
      <g className="vv-box vv-anim-float">
        <g transform="translate(242, 68) rotate(-12)">
          <rect x="-20" y="-13" width="40" height="26" rx="3" fill="#ffffff" {...ST} />
          <polyline points="-19,-11 0,3 19,-11" stroke="#2563eb" strokeWidth="2" fill="none" />
          <rect x="9" y="-9" width="6" height="7" fill="#ef4444" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'school': () => (
    <VocabSvgCanvas bg="#e8f4fe">
      {/* Green schoolyard lawn + central walkway */}
      <rect x="0" y="144" width="304" height="48" fill="#86efac" {...ST_THIN} />
      <polygon points="134,144 170,144 186,192 118,192" fill="#e2e8f0" {...ST_THIN} />

      {/* Classic red-brick schoolhouse with pitched roof & bell cupola */}
      <rect x="52" y="74" width="200" height="70" rx="2" fill="#ef4444" {...ST} />
      <polygon points="44,74 152,44 260,74" fill="#334155" {...ST} />
      <polygon points="108,74 152,46 196,74" fill="#dc2626" {...ST} />

      {/* Bell tower cupola with swinging golden school bell */}
      <rect x="138" y="22" width="28" height="24" fill="#f8fafc" {...ST} />
      <polygon points="134,22 152,8 170,22" fill="#334155" {...ST} />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 26px' }}>
        <path d="M 146 38 H 158 L 155 28 H 149 Z" fill="#fbbf24" {...ST_THIN} />
        <circle cx="152" cy="40" r="2" fill="#b45309" />
      </g>

      {/* Clock in central gable + classroom windows + double doors */}
      <circle cx="152" cy="62" r="8" fill="#ffffff" {...ST_THIN} />
      <line x1="152" y1="62" x2="152" y2="57" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="152" y1="62" x2="156" y2="62" stroke="#1e2f47" strokeWidth="1.6" />

      <WindowGrid x={66} y={86} cols={2} rows={2} w={18} h={16} gapX={10} gapY={8} fill="#bae6fd" />
      <WindowGrid x={192} y={86} cols={2} rows={2} w={18} h={16} gapX={10} gapY={8} fill="#bae6fd" />
      <rect x="136" y="104" width="32" height="40" rx="2" fill="#fde68a" {...ST} />
      <line x1="152" y1="104" x2="152" y2="144" stroke="#1e2f47" strokeWidth="2" />

      {/* Schoolyard flagpole + tree */}
      <line x1="30" y1="54" x2="30" y2="152" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="30,56 50,62 30,68" fill="#fbbf24" {...ST_THIN} />
      <RoundTree x={276} y={130} r={14} trunkH={18} />
    </VocabSvgCanvas>
  ),

  'town hall': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={158} rx={98} ry={6} />

      {/* Historic brick & stone municipal Town Hall with steep gable + clock tower + civic balcony */}
      <rect x="58" y="68" width="188" height="84" rx="2" fill="#fed7aa" {...ST} />
      <polygon points="50,68 152,38 254,68" fill="#9a3412" {...ST} />

      {/* Central municipal clock tower */}
      <rect x="128" y="24" width="48" height="128" fill="#fffbeb" {...ST} />
      <polygon points="122,24 152,6 182,24" fill="#1e3a8a" {...ST} />
      <AnalogClockDial cx={152} cy={46} r={15} hourAngle={-90} minuteAngle={0} rimColor="#b45309" />

      {/* Flanking arched windows */}
      {[74, 98, 186, 210].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="80" width="16" height="22" rx="8" fill="#bae6fd" {...ST_THIN} />
          <rect x={wx} y="112" width="16" height="22" rx="2" fill="#bae6fd" {...ST_THIN} />
        </g>
      ))}

      {/* Ceremonial balcony & civic banners above arched wooden doors */}
      <rect x="122" y="96" width="60" height="7" rx="2" fill="#cbd5e1" {...ST} />
      <polygon points="128,103 136,103 136,118 132,114 128,118" fill="#2563eb" {...ST_THIN} />
      <polygon points="168,103 176,103 176,118 172,114 168,118" fill="#ef4444" {...ST_THIN} />
      <rect x="142" y="72" width="20" height="24" rx="2" fill="#bae6fd" {...ST_THIN} />
      <path d="M 138 152 V 122 A 14 14 0 0 1 166 122 V 152 Z" fill="#78350f" {...ST} />
    </VocabSvgCanvas>
  ),

  'tourist information': () => (
    <VocabSvgCanvas bg="#eaf4fe">
      <StreetGround y={154} />
      <GroundShadow cx={148} cy={160} rx={86} ry={7} />

      {/* Outdoor city wayfinding & Tourist Information totem + directional fingerposts */}
      {/* Directional signpost pole on right */}
      <line x1="230" y1="42" x2="230" y2="154" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      <polygon points="222,52 272,52 280,60 272,68 222,68" fill="#22c55e" {...ST} />
      <line x1="230" y1="60" x2="264" y2="60" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="238,76 188,76 180,84 188,92 238,92" fill="#f59e0b" {...ST} />
      <line x1="196" y1="84" x2="228" y2="84" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />

      {/* Freestanding blue-and-white Tourist Information kiosk board */}
      <rect x="66" y="28" width="96" height="126" rx="14" fill="#ffffff" {...ST} />
      <rect x="66" y="28" width="96" height="48" rx="14" fill="#2563eb" {...ST} />
      <rect x="66" y="60" width="96" height="16" fill="#2563eb" />

      {/* Crisp geometric lowercase 'i' emblem (dot + stem, zero <text>) */}
      <circle cx="114" cy="52" r="18" fill="#ffffff" className="vv-box vv-anim-rays" />
      <circle cx="114" cy="43" r="3.2" fill="#2563eb" />
      <rect x="111" y="49" width="6" height="13" rx="3" fill="#2563eb" />

      {/* Embedded mini map & brochure slots on information totem */}
      <rect x="78" y="86" width="72" height="44" rx="4" fill="#fef3c7" {...ST_THIN} />
      <path d="M 80 112 Q 114 96 148 116" stroke="#38bdf8" strokeWidth="5" fill="none" />
      <line x1="98" y1="86" x2="98" y2="130" stroke="#ffffff" strokeWidth="4" />
      <line x1="78" y1="104" x2="150" y2="104" stroke="#ffffff" strokeWidth="4" />
      <circle cx="124" cy="104" r="4" fill="#ef4444" />

      {/* Brochure pocket rack at base */}
      {[84, 106, 128].map((bx, i) => (
        <rect key={bx} x={bx} y="136" width="16" height="12" rx="2" fill={i === 1 ? '#fb7185' : '#38bdf8'} {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  'tourist office': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={158} rx={104} ry={6} />

      {/* Walk-in Tourist Office storefront with interior reception desk, advisor & globe */}
      <rect x="48" y="42" width="208" height="110" rx="4" fill="#f8fafc" {...ST} />
      <rect x="42" y="32" width="220" height="18" rx="4" fill="#0284c7" {...ST} />

      {/* Blue 'i' badge + globe sign mounted on office header */}
      <circle cx="152" cy="41" r="14" fill="#2563eb" stroke="#ffffff" strokeWidth="2.4" />
      <circle cx="152" cy="34.5" r="2.5" fill="#ffffff" />
      <rect x="149.5" y="39.5" width="5" height="10" rx="2.5" fill="#ffffff" />

      {/* Wide glass office window revealing interior reception counter & staff */}
      <rect x="64" y="64" width="112" height="68" rx="4" fill="#e0f2fe" {...ST} />
      {/* Staff person behind counter welcoming visitor */}
      <circle cx="106" cy="90" r="8" fill="#fbd3b4" {...ST_THIN} />
      <path d="M 92 114 A 14 14 0 0 1 120 114 Z" fill="#2563eb" {...ST_THIN} />
      {/* Desk globe on counter */}
      <circle cx="148" cy="102" r="9" fill="#38bdf8" {...ST_THIN} />
      <path d="M 142 98 Q 148 104 154 100" stroke="#22c55e" strokeWidth="3" fill="none" />
      <line x1="148" y1="111" x2="148" y2="114" stroke="#1e2f47" strokeWidth="2" />
      {/* Reception counter */}
      <rect x="74" y="114" width="92" height="18" fill="#fbbf24" {...ST_THIN} />

      {/* Walk-in glass office door + freestanding pamphlet rack + rolling suitcase */}
      <rect x="190" y="72" width="48" height="80" rx="2" fill="#bae6fd" {...ST} />
      <rect x="230" y="108" width="3" height="12" rx="1.5" fill="#1e2f47" />
      {/* Rolling traveler suitcase outside office */}
      <rect x="26" y="122" width="18" height="26" rx="3" fill="#f97316" {...ST} />
      <path d="M 31 122 V 112 H 39 V 122" stroke="#1e2f47" strokeWidth="2" fill="none" />
      <circle cx="30" cy="150" r="2.5" fill="#1e2f47" />
      <circle cx="40" cy="150" r="2.5" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Shops, food, and nightlife (9 terms)
     ======================================================================== */
  'bar (pub)': () => (
    <VocabSvgCanvas bg="#f5efe6">
      <StreetGround y={152} />
      <GroundShadow cx={162} cy={158} rx={96} ry={6} />

      {/* Classic dark-green & mahogany British/Irish pub facade */}
      <rect x="68" y="42" width="176" height="110" rx="3" fill="#fef3c7" {...ST} />
      <rect x="64" y="34" width="184" height="14" rx="3" fill="#14532d" {...ST} />
      <rect x="68" y="84" width="176" height="68" fill="#166534" {...ST} />
      <rect x="68" y="84" width="176" height="8" fill="#b45309" {...ST_THIN} />

      {/* Swinging wooden tavern sign showing frothy golden beer stein */}
      <line x1="68" y1="62" x2="22" y2="62" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <path d="M 68 74 Q 54 62 46 62" stroke="#1e2f47" strokeWidth="2" fill="none" />
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '40px 62px' }}>
        <line x1="30" y1="62" x2="30" y2="70" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="50" y1="62" x2="50" y2="70" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="20" y="70" width="40" height="42" rx="6" fill="#78350f" {...ST} />
        {/* Beer mug icon on sign */}
        <path d="M 46 86 H 52 A 4 5 0 0 1 52 98 H 46" stroke="#fbbf24" strokeWidth="2.2" fill="none" />
        <rect x="30" y="84" width="16" height="20" rx="2" fill="#fbbf24" {...ST_THIN} />
        <path d="M 28 84 A 5 5 0 0 1 36 80 A 5 5 0 0 1 44 80 A 4 4 0 0 1 48 84 Z" fill="#ffffff" {...ST_THIN} />
      </g>

      {/* Warm amber pub windows + paneled wooden door + oak barrel */}
      <rect x="84" y="98" width="54" height="32" rx="3" fill="#fde047" {...ST} />
      <line x1="111" y1="98" x2="111" y2="130" stroke="#14532d" strokeWidth="2" />
      <rect x="192" y="98" width="36" height="32" rx="3" fill="#fde047" {...ST} />
      <rect x="150" y="98" width="30" height="54" rx="2" fill="#78350f" {...ST} />
      <circle cx="174" cy="126" r="2" fill="#fbbf24" />
      {/* Upper sash windows */}
      <WindowGrid x={92} y={54} cols={3} rows={1} w={24} h={20} gapX={28} gapY={6} fill="#fef9c3" litSet={[0, 1, 2]} />

      {/* Oak beer barrel on sidewalk */}
      <ellipse cx="256" cy="140" rx="13" ry="15" fill="#b45309" {...ST} />
      <line x1="244" y1="134" x2="268" y2="134" stroke="#1e2f47" strokeWidth="2" />
      <line x1="244" y1="146" x2="268" y2="146" stroke="#1e2f47" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'café': () => (
    <VocabSvgCanvas bg="#fef8f0">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={159} rx={108} ry={6} />

      {/* European sidewalk café facade with red-and-white striped awning */}
      <rect x="40" y="38" width="156" height="114" rx="3" fill="#fffbeb" {...ST} />
      <rect x="56" y="88" width="76" height="44" rx="3" fill="#bae6fd" {...ST} />
      <rect x="144" y="92" width="36" height="60" rx="2" fill="#92400e" {...ST} />

      {/* Red-and-white scalloped awning */}
      <polygon points="32,62 204,62 196,82 40,82" fill="#ef4444" {...ST} />
      {[56, 88, 120, 152, 184].map((sx) => (
        <polygon key={sx} points={`${sx - 8},62 ${sx + 8},62 ${sx + 6},82 ${sx - 6},82`} fill="#ffffff" />
      ))}
      <polygon points="32,62 204,62 196,82 40,82" fill="none" {...ST} />

      {/* Outdoor bistro umbrella, round table, chairs & steaming espresso cup */}
      <line x1="238" y1="74" x2="238" y2="152" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 196 76 Q 238 48 280 76 Z" fill="#0d9488" {...ST} />

      {/* Bistro chairs */}
      <path d="M 204 120 V 152 M 204 136 H 218 V 152" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M 272 120 V 152 M 272 136 H 258 V 152" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" fill="none" />

      {/* Round bistro table + steaming coffee cup */}
      <ellipse cx="238" cy="126" rx="22" ry="6" fill="#ffffff" {...ST} />
      <line x1="238" y1="132" x2="238" y2="152" stroke="#1e2f47" strokeWidth="2.6" />
      <ellipse cx="238" cy="152" rx="10" ry="3" fill="#1e2f47" />
      {/* Espresso cup on table */}
      <path d="M 232 114 H 244 V 121 A 6 5 0 0 1 232 121 Z" fill="#ef4444" {...ST_THIN} />
      <path d="M 244 116 H 247 A 2.5 2.5 0 0 1 247 121 H 244" stroke="#1e2f47" strokeWidth="1.5" fill="none" />
      <path d="M 235 109 Q 233 102 237 97" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 241 110 Q 239 104 243 99" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'coffee shop': () => (
    <VocabSvgCanvas bg="#f7f2eb">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={158} rx={102} ry={6} />

      {/* Warm timber & brick neighborhood coffee shop + takeaway cup roof emblem */}
      <rect x="52" y="54" width="200" height="98" rx="4" fill="#78350f" {...ST} />
      <rect x="46" y="46" width="212" height="12" rx="4" fill="#451a03" {...ST} />

      {/* Iconic takeaway coffee cup emblem with sleeve & rising steam on roof */}
      <g>
        <polygon points="140,26 164,26 161,46 143,46" fill="#fef3c7" {...ST} />
        <polygon points="141,32 163,32 162,40 142,40" fill="#d97706" {...ST_THIN} />
        <rect x="137" y="22" width="30" height="5" rx="2" fill="#ffffff" {...ST_THIN} />
        <path d="M 148 19 Q 146 14 150 9" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam" />
        <path d="M 156 20 Q 154 15 158 10" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" className="vv-anim-steam-2" />
      </g>

      {/* Large warm interior window showing espresso machine, hanging lamps & pastry case */}
      <rect x="68" y="68" width="116" height="62" rx="4" fill="#fef3c7" {...ST} />
      {/* Pendant lights */}
      <line x1="96" y1="68" x2="96" y2="82" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 88 86 A 8 6 0 0 1 104 86 Z" fill="#f59e0b" {...ST_THIN} />
      <line x1="152" y1="68" x2="152" y2="82" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 144 86 A 8 6 0 0 1 160 86 Z" fill="#f59e0b" {...ST_THIN} />
      {/* Espresso counter + pastry dome */}
      <rect x="74" y="108" width="104" height="22" fill="#b45309" {...ST_THIN} />
      <rect x="84" y="94" width="22" height="14" rx="2" fill="#cbd5e1" {...ST_THIN} />
      <path d="M 136 108 A 12 10 0 0 1 160 108 Z" fill="#ffffff" opacity="0.85" {...ST_THIN} />
      <path d="M 142 108 Q 148 100 154 108 Z" fill="#f97316" />

      {/* Coffee shop wooden glass door + A-frame sidewalk chalkboard */}
      <rect x="198" y="72" width="40" height="80" rx="2" fill="#fde68a" {...ST} />
      <rect x="204" y="80" width="28" height="36" rx="2" fill="#bae6fd" {...ST_THIN} />
      <polygon points="24,152 34,122 44,152" stroke="#1e2f47" strokeWidth="2.4" fill="none" />
      <rect x="27" y="126" width="14" height="18" rx="2" fill="#1e293b" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'grocery store': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={159} rx={108} ry={6} />

      {/* Friendly neighborhood grocery store with fresh fruit & vegetable bins */}
      <rect x="44" y="42" width="204" height="110" rx="4" fill="#fffbeb" {...ST} />
      <polygon points="36,58 256,58 248,78 44,78" fill="#16a34a" {...ST} />
      {[64, 96, 128, 160, 192, 224].map((sx) => (
        <polygon key={sx} points={`${sx - 8},58 ${sx + 8},58 ${sx + 6},78 ${sx - 6},78`} fill="#dcfce7" />
      ))}
      <polygon points="36,58 256,58 248,78 44,78" fill="none" {...ST} />

      {/* Apple emblem centered on top parapet */}
      <circle cx="146" cy="36" r="14" fill="#ffffff" {...ST} />
      <circle cx="146" cy="38" r="7.5" fill="#ef4444" {...ST_THIN} />
      <path d="M 146 30 Q 150 26 153 29" stroke="#16a34a" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* Slanted wooden outdoor produce crates overflowing with apples, oranges & greens */}
      <rect x="56" y="118" width="52" height="34" rx="2" fill="#d97706" {...ST} />
      {[66, 78, 90, 100].map((ax) => (
        <circle key={ax} cx={ax} cy="114" r="6" fill="#ef4444" {...ST_THIN} />
      ))}
      <rect x="114" y="118" width="52" height="34" rx="2" fill="#d97706" {...ST} />
      {[124, 136, 148, 158].map((ox, i) => (
        <circle key={ox} cx={ox} cy="114" r="6" fill={i < 2 ? '#f97316' : '#22c55e'} {...ST_THIN} />
      ))}

      {/* Storefront window behind crates + sliding entrance door */}
      <rect x="58" y="84" width="106" height="24" rx="2" fill="#bae6fd" {...ST_THIN} />
      <rect x="180" y="86" width="52" height="66" rx="2" fill="#e0f2fe" {...ST} />
      <line x1="206" y1="86" x2="206" y2="152" stroke="#1e2f47" strokeWidth="2" />

      {/* Wire shopping cart on right */}
      <polyline points="248,120 254,120 258,142 282,142" stroke="#1e2f47" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <polygon points="255,125 285,125 281,138 258,138" fill="#bae6fd" opacity="0.6" {...ST_THIN} />
      <circle cx="261" cy="148" r="3.5" fill="#1e2f47" />
      <circle cx="279" cy="148" r="3.5" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  'nightclub': (uid) => (
    <VocabSvgCanvas bg="#0b1126">
      <defs>
        <linearGradient id={`${uid}-beam1`} x1="0" y1="1" x2="0.4" y2="0">
          <stop offset="0%" stopColor="#ec4899" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-beam2`} x1="1" y1="1" x2="0.6" y2="0">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sweeping neon laser/searchlight beams in night sky */}
      <polygon points="104,60 44,0 112,0" fill={`url(#${uid}-beam1)`} className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '104px 60px' }} />
      <polygon points="200,60 192,0 260,0" fill={`url(#${uid}-beam2)`} className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '200px 60px' }} />

      <StarFourPoint cx={42} cy={36} r={5} fill="#f472b6" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={30} r={5.5} fill="#38bdf8" className="vv-anim-twinkle-2" />

      {/* Dark sleek nightclub facade with glowing neon equalizer & double doors */}
      <rect x="0" y="154" width="304" height="38" fill="#1e293b" />
      <rect x="64" y="48" width="176" height="106" rx="6" fill="#172038" stroke="#6366f1" strokeWidth="2.4" />

      {/* Glowing neon equalizer sign on facade */}
      <rect x="92" y="60" width="120" height="34" rx="8" fill="#0f172a" stroke="#ec4899" strokeWidth="2.4" className="vv-box vv-anim-rays" />
      {[
        [108, 14, '#22d3ee'], [122, 22, '#ec4899'], [136, 18, '#a855f7'], [150, 24, '#fde047'],
        [164, 16, '#ec4899'], [178, 22, '#22d3ee'], [192, 12, '#a855f7'],
      ].map(([bx, bh, col], idx) => (
        <rect key={idx} x={bx} y={88 - bh} width="7" height={bh} rx="2" fill={col} className="vv-box vv-anim-grow" />
      ))}

      {/* Glowing magenta entrance arch + velvet rope stanchions */}
      <rect x="130" y="106" width="44" height="48" rx="3" fill="#312e81" stroke="#22d3ee" strokeWidth="2.2" />
      <line x1="152" y1="106" x2="152" y2="154" stroke="#ec4899" strokeWidth="2" />

      {/* Red velvet VIP rope outside */}
      {[82, 114, 190, 222].map((sx) => (
        <g key={sx}>
          <line x1={sx} y1="132" x2={sx} y2="158" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx={sx} cy="131" r="3" fill="#fbbf24" />
        </g>
      ))}
      <path d="M 82 136 Q 98 146 114 136" stroke="#ef4444" strokeWidth="3" fill="none" />
      <path d="M 190 136 Q 206 146 222 136" stroke="#ef4444" strokeWidth="3" fill="none" />

      {/* Floating musical eighth note */}
      <g className="vv-box vv-anim-float">
        <circle cx="256" cy="84" r="4.5" fill="#fde047" />
        <line x1="260" y1="84" x2="260" y2="66" stroke="#fde047" strokeWidth="2.4" />
        <path d="M 260 66 Q 268 68 268 74" stroke="#fde047" strokeWidth="2.4" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'restaurant': () => (
    <VocabSvgCanvas bg="#fdf6f0">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={159} rx={104} ry={6} />

      {/* Elegant fine-dining restaurant facade */}
      <rect x="48" y="38" width="208" height="114" rx="4" fill="#fffbeb" {...ST} />
      <path d="M 40 56 H 264 L 256 76 H 48 Z" fill="#9f1239" {...ST} />

      {/* Silver serving cloche dome emblem on top sign */}
      <circle cx="152" cy="36" r="16" fill="#ffffff" {...ST} />
      <path d="M 140 42 A 12 11 0 0 1 164 42 Z" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="152" cy="29" r="2" fill="#1e2f47" />
      <line x1="137" y1="43" x2="167" y2="43" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* Panoramic dining-room window revealing white-tablecloth dining table, wine glasses & candle */}
      <rect x="66" y="86" width="114" height="50" rx="3" fill="#fef3c7" {...ST} />
      {/* Curtains */}
      <path d="M 66 86 Q 82 104 72 136 H 66 Z" fill="#be123c" />
      <path d="M 180 86 Q 164 104 174 136 H 180 Z" fill="#be123c" />
      {/* White tablecloth dining table inside window */}
      <polygon points="96,120 150,120 156,136 90,136" fill="#ffffff" {...ST_THIN} />
      {/* Candlelight flicker in center + two wine goblets */}
      <rect x="121" y="112" width="4" height="8" fill="#ffffff" {...ST_THIN} />
      <path d="M 123 105 C 126 108 126 111 123 112 C 120 111 120 108 123 105 Z" fill="#f59e0b" className="vv-box vv-anim-flame" />
      <path d="M 104 111 H 110 L 108 116 H 106 Z" fill="#e11d48" />
      <line x1="107" y1="116" x2="107" y2="120" stroke="#1e2f47" strokeWidth="1.4" />
      <path d="M 136 111 H 142 L 140 116 H 138 Z" fill="#e11d48" />
      <line x1="139" y1="116" x2="139" y2="120" stroke="#1e2f47" strokeWidth="1.4" />

      {/* Arched burgundy door + outdoor menu stand */}
      <rect x="196" y="88" width="42" height="64" rx="2" fill="#881337" {...ST} />
      <rect x="204" y="96" width="26" height="28" rx="13" fill="#fef3c7" {...ST_THIN} />
      {/* Menu lectern */}
      <line x1="32" y1="126" x2="32" y2="152" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="22" y="114" width="20" height="14" rx="2" fill="#ffffff" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'shop': () => (
    <VocabSvgCanvas bg="#f5f7ff">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={158} rx={84} ry={6} />

      {/* Quaint single-front boutique shop */}
      <rect x="82" y="42" width="140" height="110" rx="4" fill="#fce7f3" {...ST} />
      <rect x="76" y="34" width="152" height="12" rx="3" fill="#db2777" {...ST} />

      {/* Scalloped boutique awning */}
      <path d="M 76 62 H 228 L 222 80 H 82 Z" fill="#ec4899" {...ST} />
      {[96, 124, 152, 180, 208].map((sx) => (
        <circle key={sx} cx={sx} cy="80" r="9" fill="#fdf2f8" {...ST_THIN} />
      ))}

      {/* Boutique showcase window with dress/gift box display + door with bell */}
      <rect x="94" y="94" width="68" height="42" rx="3" fill="#ffffff" {...ST} />
      {/* Gift boxes & hat on display */}
      <rect x="104" y="118" width="18" height="16" rx="2" fill="#38bdf8" {...ST_THIN} />
      <line x1="113" y1="118" x2="113" y2="134" stroke="#fbbf24" strokeWidth="2.4" />
      <rect x="128" y="112" width="22" height="22" rx="2" fill="#fbbf24" {...ST_THIN} />
      <line x1="139" y1="112" x2="139" y2="134" stroke="#ef4444" strokeWidth="2.4" />
      <path d="M 134 112 C 134 106 144 106 144 112" stroke="#ef4444" strokeWidth="2" fill="none" />

      {/* Boutique door */}
      <rect x="174" y="94" width="36" height="58" rx="2" fill="#9d174d" {...ST} />
      <rect x="180" y="100" width="24" height="26" rx="2" fill="#e0f2fe" {...ST_THIN} />

      {/* Potted topiary beside boutique */}
      <polygon points="56,138 72,138 69,152 59,152" fill="#c2410c" {...ST_THIN} />
      <circle cx="64" cy="126" r="11" fill="#22c55e" {...ST} />
    </VocabSvgCanvas>
  ),

  'shopping mall': () => (
    <VocabSvgCanvas bg="#eaf3fe">
      <StreetGround y={154} />
      <GroundShadow cx={152} cy={160} rx={126} ry={6} />

      {/* Expansive multi-level glass-atrium shopping mall */}
      <rect x="24" y="54" width="256" height="100" rx="4" fill="#f8fafc" {...ST} />
      {/* Curved vaulted glass skylight roof over central atrium */}
      <path d="M 78 54 Q 152 14 226 54 Z" fill="#bae6fd" {...ST} />
      {[104, 128, 152, 176, 200].map((rx) => (
        <line key={rx} x1={rx} y1="34" x2={rx} y2="54" stroke="#1e2f47" strokeWidth="1.6" />
      ))}

      {/* Grand glass central atrium revealing 2 interior gallery floors & diagonal escalator */}
      <rect x="86" y="62" width="132" height="92" fill="#e0f2fe" {...ST} />
      {/* Second-floor mezzanine balcony */}
      <line x1="86" y1="104" x2="218" y2="104" stroke="#2563eb" strokeWidth="4" />
      {/* Diagonal escalator connecting Floor 1 to Floor 2 */}
      <polygon points="118,148 166,104 178,104 130,148" fill="#cbd5e1" {...ST_THIN} />
      <line x1="118" y1="144" x2="166" y2="100" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />

      {/* Left & right anchor wings + colorful shopping bag emblems */}
      <rect x="36" y="70" width="38" height="32" rx="3" fill="#fde68a" {...ST_THIN} />
      <rect x="230" y="70" width="38" height="32" rx="3" fill="#fbcfe8" {...ST_THIN} />
      {/* Pair of colorful shopping bags motif on left wing */}
      <rect x="44" y="116" width="16" height="20" rx="2" fill="#ef4444" {...ST_THIN} />
      <path d="M 48 116 A 4 4 0 0 1 56 116" stroke="#1e2f47" strokeWidth="1.6" fill="none" />
      <rect x="54" y="120" width="15" height="16" rx="2" fill="#fbbf24" {...ST_THIN} />

      {/* Double sliding mall entry doors */}
      <rect x="132" y="126" width="40" height="28" fill="#93c5fd" {...ST} />
      <line x1="152" y1="126" x2="152" y2="154" stroke="#1e2f47" strokeWidth="2" />
      <RoundTree x={252} y={138} r={11} trunkH={16} />
    </VocabSvgCanvas>
  ),

  'store': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={158} rx={108} ry={6} />

      {/* Clean wide modern general retail store with symmetrical glass bays & sliding doors */}
      <rect x="44" y="46" width="216" height="106" rx="4" fill="#ffffff" {...ST} />
      <rect x="38" y="36" width="228" height="18" rx="4" fill="#2563eb" {...ST} />

      {/* Bold geometric shopping basket / tag emblem centered on fascia */}
      <circle cx="152" cy="45" r="14" fill="#fbbf24" {...ST} />
      <polygon points="143,43 161,43 158,52 146,52" fill="#ffffff" {...ST_THIN} />
      <path d="M 147 43 L 150 38 M 157 43 L 154 38" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />

      {/* Wide symmetrical merchandise windows on left & right */}
      <rect x="58" y="74" width="60" height="52" rx="3" fill="#dbeafe" {...ST} />
      <rect x="68" y="98" width="16" height="28" rx="2" fill="#60a5fa" {...ST_THIN} />
      <rect x="90" y="90" width="18" height="36" rx="2" fill="#38bdf8" {...ST_THIN} />

      <rect x="186" y="74" width="60" height="52" rx="3" fill="#dbeafe" {...ST} />
      <rect x="196" y="92" width="18" height="34" rx="2" fill="#fb7185" {...ST_THIN} />
      <rect x="218" y="100" width="16" height="26" rx="2" fill="#fbbf24" {...ST_THIN} />

      {/* Automatic double glass sliding doors in center */}
      <rect x="128" y="78" width="48" height="74" rx="2" fill="#e0f2fe" {...ST} />
      <line x1="152" y1="78" x2="152" y2="152" stroke="#1e2f47" strokeWidth="2.2" />
      <DirectionArrow x1={145} y1={70} x2={135} y2={70} color="#2563eb" width={2} head={5} />
      <DirectionArrow x1={159} y1={70} x2={169} y2={70} color="#2563eb" width={2} head={5} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 4: Culture, religion, and recreation (15 terms)
     ======================================================================== */
  'castle': () => (
    <VocabSvgCanvas bg="#dbeafe">
      <SoftCloud x={64} y={30} scale={0.8} />
      {/* Green castle hill + blue moat at base */}
      <path d="M 0 148 Q 152 126 304 148 L 304 192 L 0 192 Z" fill="#4ade80" {...ST} />
      <ellipse cx="152" cy="172" rx="112" ry="12" fill="#38bdf8" {...ST_THIN} />

      {/* Central tall keep tower with conical blue roof & fluttering pennant */}
      <rect x="124" y="44" width="56" height="96" fill="#cbd5e1" {...ST} />
      <polygon points="118,44 152,14 186,44" fill="#2563eb" {...ST} />
      <line x1="152" y1="4" x2="152" y2="14" stroke="#1e2f47" strokeWidth="2" />
      <polygon points="152,5 168,9 152,13" fill="#ef4444" className="vv-box vv-anim-wave" />

      {/* Left & right crenellated flanking towers */}
      <rect x="64" y="68" width="38" height="76" fill="#e2e8f0" {...ST} />
      <polygon points="58,68 83,42 108,68" fill="#2563eb" {...ST} />
      <rect x="202" y="68" width="38" height="76" fill="#e2e8f0" {...ST} />
      <polygon points="196,68 221,42 246,68" fill="#2563eb" {...ST} />

      {/* Main curtain wall with battlements */}
      <rect x="96" y="88" width="112" height="56" fill="#f1f5f9" {...ST} />
      {[98, 114, 130, 146, 162, 178, 194].map((bx) => (
        <rect key={bx} x={bx} y="80" width="10" height="8" fill="#f1f5f9" {...ST_THIN} />
      ))}

      {/* Arched wooden portcullis gatehouse + drawbridge */}
      <path d="M 134 144 V 112 A 18 18 0 0 1 170 112 V 144 Z" fill="#78350f" {...ST} />
      <line x1="143" y1="100" x2="143" y2="144" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="152" y1="96" x2="152" y2="144" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="161" y1="100" x2="161" y2="144" stroke="#1e2f47" strokeWidth="1.6" />
      <polygon points="136,144 168,144 178,176 126,176" fill="#b45309" {...ST} />

      {/* Arrow-slit windows */}
      <rect x="80" y="86" width="6" height="16" rx="3" fill="#1e293b" />
      <rect x="218" y="86" width="6" height="16" rx="3" fill="#1e293b" />
      <rect x="148" y="56" width="8" height="16" rx="4" fill="#1e293b" />
    </VocabSvgCanvas>
  ),

  'cemetery': () => (
    <VocabSvgCanvas bg="#e2ecf7">
      <SoftCloud x={82} y={32} scale={0.85} />
      <SoftCloud x={228} y={28} scale={0.75} />

      {/* Serene rolling green hillside lawn */}
      <path d="M 0 118 Q 102 96 204 114 T 304 108 L 304 192 L 0 192 Z" fill="#86efac" {...ST} />
      <path d="M 0 148 Q 140 134 304 148 L 304 192 L 0 192 Z" fill="#4ade80" {...ST_THIN} />

      {/* Tall slender cypress trees */}
      {[42, 264].map((tx) => (
        <g key={tx}>
          <rect x={tx - 3} y="102" width="6" height="16" fill="#78350f" {...ST_THIN} />
          <path d={`M ${tx} 44 C ${tx + 14} 68 ${tx + 14} 96 ${tx + 8} 106 H ${tx - 8} C ${tx - 14} 96 ${tx - 14} 68 ${tx} 44 Z`} fill="#15803d" {...ST} />
        </g>
      ))}

      {/* Back row of peaceful carved headstones */}
      <path d="M 82 122 V 98 A 11 11 0 0 1 104 98 V 122 Z" fill="#cbd5e1" {...ST_THIN} />
      <polygon points="146,120 148,84 154,76 160,84 162,120" fill="#cbd5e1" {...ST_THIN} />
      <path d="M 200 122 V 98 A 11 11 0 0 1 222 98 V 122 Z" fill="#cbd5e1" {...ST_THIN} />

      {/* Foreground row of distinct stone memorials + small flower tribute */}
      <path d="M 62 158 V 126 A 15 15 0 0 1 92 126 V 158 Z" fill="#e2e8f0" {...ST} />
      <line x1="70" y1="136" x2="84" y2="136" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

      {/* Center cross-topped stone monument + flower bouquet at base */}
      <rect x="134" y="124" width="36" height="36" rx="3" fill="#f1f5f9" {...ST} />
      <path d="M 149 102 H 155 V 109 H 162 V 115 H 155 V 124 H 149 V 115 H 142 V 109 H 149 Z" fill="#e2e8f0" {...ST} />
      <circle cx="148" cy="158" r="4" fill="#fb7185" />
      <circle cx="156" cy="159" r="4" fill="#fbbf24" />
      <circle cx="152" cy="154" r="4" fill="#a855f7" />

      <path d="M 212 158 V 128 A 14 14 0 0 1 240 128 V 158 Z" fill="#e2e8f0" {...ST} />
      <line x1="220" y1="138" x2="232" y2="138" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

      {/* Wrought-iron low fence along bottom edge */}
      <line x1="16" y1="172" x2="288" y2="172" stroke="#1e2f47" strokeWidth="2.2" />
      {[24, 48, 72, 96, 208, 232, 256, 280].map((fx) => (
        <line key={fx} x1={fx} y1="164" x2={fx} y2="184" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      ))}
    </VocabSvgCanvas>
  ),

  'church': () => (
    <VocabSvgCanvas bg="#eaf4ff">
      <rect x="0" y="150" width="304" height="42" fill="#86efac" {...ST_THIN} />
      <polygon points="136,150 168,150 182,192 122,192" fill="#e2e8f0" {...ST_THIN} />

      {/* Classic stone church nave + steep pitched roof + tall steeple & cross */}
      <rect x="74" y="86" width="156" height="64" fill="#f8fafc" {...ST} />
      <polygon points="66,86 152,50 238,86" fill="#475569" {...ST} />

      {/* Central bell tower steeple + Latin cross */}
      <rect x="130" y="48" width="44" height="102" fill="#ffffff" {...ST} />
      <polygon points="126,48 152,18 178,48" fill="#334155" {...ST} />
      <line x1="152" y1="4" x2="152" y2="18" stroke="#eab308" strokeWidth="3" strokeLinecap="round" />
      <line x1="146" y1="9" x2="158" y2="9" stroke="#eab308" strokeWidth="3" strokeLinecap="round" />

      {/* Stained-glass rose window + gothic lancet windows + arched double doors */}
      <circle cx="152" cy="74" r="12" fill="#fde047" {...ST} />
      <circle cx="152" cy="74" r="6" fill="#fb7185" />
      <line x1="140" y1="74" x2="164" y2="74" stroke="#1e2f47" strokeWidth="1.5" />
      <line x1="152" y1="62" x2="152" y2="86" stroke="#1e2f47" strokeWidth="1.5" />

      {[92, 196].map((wx) => (
        <path key={wx} d={`M ${wx} 130 V 104 Q ${wx + 8} 92 ${wx + 16} 104 V 130 Z`} fill="#60a5fa" {...ST} />
      ))}
      <path d="M 138 150 V 116 Q 152 102 166 116 V 150 Z" fill="#92400e" {...ST} />
      <line x1="152" y1="108" x2="152" y2="150" stroke="#1e2f47" strokeWidth="1.8" />

      <RoundTree x={42} y={134} r={14} trunkH={18} />
      <RoundTree x={262} y={134} r={14} trunkH={18} />
    </VocabSvgCanvas>
  ),

  'movie theater / cinema (also used in the U.S.)': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      <StreetGround y={154} sidewalk="#cbd5e1" curb="#94a3b8" road="#0f172a" />

      {/* Retro-modern movie theater facade with lit marquee, film reel & popcorn */}
      <rect x="48" y="48" width="208" height="106" rx="4" fill="#312e81" stroke="#cbd5e1" strokeWidth="2.4" />

      {/* Film reel + striped popcorn bucket crowning the marquee */}
      <circle cx="136" cy="34" r="16" fill="#e2e8f0" {...ST} />
      {[0, 72, 144, 216, 288].map((deg) => {
        const rad = (deg * Math.PI) / 180
        return <circle key={deg} cx={(136 + Math.cos(rad) * 8).toFixed(1)} cy={(34 + Math.sin(rad) * 8).toFixed(1)} r="3" fill="#1e293b" />
      })}
      {/* Popcorn bucket */}
      <circle cx="166" cy="24" r="5" fill="#fde047" />
      <circle cx="174" cy="22" r="5.5" fill="#fef08a" />
      <circle cx="181" cy="25" r="4.5" fill="#fde047" />
      <polygon points="161,27 185,27 181,48 165,48" fill="#ef4444" {...ST_THIN} />
      <line x1="169" y1="27" x2="170" y2="48" stroke="#ffffff" strokeWidth="3" />
      <line x1="177" y1="27" x2="176" y2="48" stroke="#ffffff" strokeWidth="3" />

      {/* Glowing golden-bulb cinema marquee */}
      <rect x="36" y="54" width="232" height="32" rx="6" fill="#fef9c3" stroke="#ef4444" strokeWidth="3" className="vv-box vv-anim-rays" />
      <line x1="58" y1="66" x2="246" y2="66" stroke="#b91c1c" strokeWidth="3" strokeLinecap="round" />
      <line x1="82" y1="75" x2="222" y2="75" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />

      {/* Left & right lit movie poster cases + central glass ticket booth */}
      <rect x="64" y="98" width="38" height="44" rx="3" fill="#38bdf8" stroke="#fbbf24" strokeWidth="2.2" />
      <StarFourPoint cx={83} cy={118} r={9} fill="#fde047" />
      <rect x="202" y="98" width="38" height="44" rx="3" fill="#fb7185" stroke="#fbbf24" strokeWidth="2.2" />
      <circle cx="221" cy="118" r="9" fill="#fef08a" />

      {/* Central ticket box office */}
      <rect x="132" y="100" width="40" height="54" rx="3" fill="#dc2626" {...ST} />
      <rect x="138" y="106" width="28" height="22" rx="2" fill="#bae6fd" {...ST_THIN} />
      <circle cx="152" cy="120" r="4" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'concert hall': () => (
    <VocabSvgCanvas bg="#eef4fc">
      <StreetGround y={154} />
      <GroundShadow cx={152} cy={160} rx={116} ry={6} />

      {/* Iconic sweeping acoustic-shell symphony concert hall (inspired by modern philharmonic shells) */}
      <path d="M 32 122 Q 72 44 134 74 Z" fill="#e2e8f0" {...ST} />
      <path d="M 78 122 Q 142 18 206 78 Z" fill="#ffffff" {...ST} />
      <path d="M 156 122 Q 218 38 272 118 Z" fill="#f1f5f9" {...ST} />

      {/* Warm golden glass grand foyer beneath the acoustic shells */}
      <rect x="44" y="106" width="216" height="48" rx="3" fill="#fef3c7" {...ST} />
      {[72, 104, 136, 168, 200, 232].map((gx) => (
        <line key={gx} x1={gx} y1="106" x2={gx} y2="154" stroke="#b45309" strokeWidth="2" />
      ))}

      {/* Golden pipe-organ / symphony lyre emblem visible in central foyer */}
      {[140, 146, 152, 158, 164].map((px, i) => {
        const h = 28 - Math.abs(i - 2) * 6
        return <rect key={px} x={px - 2} y={144 - h} width="4" height={h} rx="1" fill="#eab308" {...ST_THIN} />
      })}

      {/* Floating musical notes rising from the concert hall */}
      <g className="vv-box vv-anim-float">
        <circle cx="64" cy="48" r="4.5" fill="#2563eb" />
        <line x1="68" y1="48" x2="68" y2="30" stroke="#2563eb" strokeWidth="2.4" />
        <path d="M 68 30 Q 76 32 76 38" stroke="#2563eb" strokeWidth="2.4" fill="none" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="238" cy="42" r="4.5" fill="#d97706" />
        <circle cx="252" cy="38" r="4.5" fill="#d97706" />
        <polyline points="242,42 242,24 256,20 256,38" stroke="#d97706" strokeWidth="2.4" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'fountain': () => (
    <VocabSvgCanvas bg="#eaf5ff">
      <GroundShadow cx={152} cy={166} rx={104} ry={10} />

      {/* Ornate three-tiered carved stone fountain in a turquoise circular basin */}
      {/* Animated top water plume arcing left & right */}
      <path
        d="M 152 46 Q 134 18 114 48"
        stroke="#38bdf8"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-steam"
      />
      <path
        d="M 152 46 Q 170 18 190 48"
        stroke="#38bdf8"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
        className="vv-anim-steam-2"
      />
      <path d="M 152 46 V 22" stroke="#60a5fa" strokeWidth="3.6" strokeLinecap="round" className="vv-anim-steam" />

      {/* Cascading water curtains + falling droplets between tiers */}
      <path d="M 124 68 Q 112 86 108 104" stroke="#60a5fa" strokeWidth="2.8" fill="none" strokeDasharray="5 4" />
      <path d="M 180 68 Q 192 86 196 104" stroke="#60a5fa" strokeWidth="2.8" fill="none" strokeDasharray="5 4" />
      <circle cx="102" cy="112" r="3" fill="#38bdf8" className="vv-anim-drip" />
      <circle cx="202" cy="112" r="3" fill="#38bdf8" className="vv-anim-drip" />

      {/* Top tier bowl + finial */}
      <polygon points="146,56 152,44 158,56" fill="#cbd5e1" {...ST_THIN} />
      <path d="M 122 56 H 182 A 28 14 0 0 1 122 56 Z" fill="#f1f5f9" {...ST} />
      <rect x="144" y="68" width="16" height="32" fill="#e2e8f0" {...ST} />

      {/* Middle tier bowl */}
      <path d="M 98 98 H 206 A 52 18 0 0 1 98 98 Z" fill="#f8fafc" {...ST} />
      <rect x="140" y="114" width="24" height="30" fill="#cbd5e1" {...ST} />

      {/* Wide lower circular stone basin & shimmering turquoise water */}
      <ellipse cx="152" cy="148" rx="94" ry="20" fill="#e2e8f0" {...ST} />
      <ellipse cx="152" cy="146" rx="82" ry="14" fill="#38bdf8" {...ST_THIN} />
      <line x1="104" y1="146" x2="138" y2="146" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />
      <line x1="164" y1="150" x2="202" y2="150" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave-delay" />
    </VocabSvgCanvas>
  ),

  'leisure center': () => (
    <VocabSvgCanvas bg="#eef7ff">
      <StreetGround y={152} />
      <GroundShadow cx={152} cy={158} rx={116} ry={6} />

      {/* Playful modern community Leisure Center with curved wave roof + exterior water-flume tube + bowling/fun icons */}
      {/* Exterior spiral aqua water-flume tube on left side */}
      <path
        d="M 76 76 C 28 76 28 112 68 112 C 36 112 36 138 76 138"
        stroke="#1e2f47"
        strokeWidth="18.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 76 76 C 28 76 28 112 68 112 C 36 112 36 138 76 138"
        stroke="#06b6d4"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 74 73 C 33 73 33 109 64 109 C 40 109 40 135 74 135"
        stroke="#a5f3fc"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* Main glass & colorful leisure complex */}
      <rect x="68" y="64" width="184" height="88" rx="4" fill="#ffffff" {...ST} />
      <path d="M 58 66 Q 112 34 164 56 T 262 52 L 256 68 H 64 Z" fill="#f97316" {...ST} />

      {/* Panoramic glass atrium */}
      <rect x="84" y="80" width="96" height="52" rx="4" fill="#bae6fd" {...ST} />
      <line x1="116" y1="80" x2="116" y2="132" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="148" y1="80" x2="148" y2="132" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Bowling pin + beach ball recreation emblem on right facade */}
      <circle cx="216" cy="96" r="18" fill="#fef3c7" {...ST} />
      <path d="M 211 84 C 211 81 215 81 215 84 L 217 92 C 220 96 219 106 213 106 C 207 106 206 96 209 92 Z" fill="#ffffff" {...ST_THIN} />
      <line x1="210" y1="89" x2="216" y2="89" stroke="#ef4444" strokeWidth="2" />
      <circle cx="224" cy="102" r="5.5" fill="#ec4899" {...ST_THIN} />

      {/* Entrance doors */}
      <rect x="196" y="122" width="40" height="30" rx="2" fill="#38bdf8" {...ST} />
      <RoundTree x={274} y={136} r={12} trunkH={16} />
    </VocabSvgCanvas>
  ),

  'mosque': () => (
    <VocabSvgCanvas bg="#eaf5ff">
      <StreetGround y={154} sidewalk="#f5ead6" curb="#d6c7b2" road="#94a3b8" />
      <GroundShadow cx={152} cy={160} rx={110} ry={6} />

      {/* Two slender flanking minarets with balconies & pointed caps */}
      {[54, 236].map((mx) => (
        <g key={mx}>
          <rect x={mx} y="42" width="14" height="112" fill="#fffbeb" {...ST} />
          <rect x={mx - 4} y="64" width="22" height="6" rx="2" fill="#0d9488" {...ST_THIN} />
          <polygon points={`${mx - 2},42 ${mx + 7},18 ${mx + 16},42`} fill="#0d9488" {...ST} />
          <line x1={mx + 7} y1="10" x2={mx + 7} y2="18" stroke="#eab308" strokeWidth="2" />
        </g>
      ))}

      {/* Main prayer hall with central golden dome + crescent finial */}
      <rect x="78" y="82" width="148" height="72" fill="#fffbeb" {...ST} />
      <rect x="78" y="82" width="148" height="10" fill="#0d9488" {...ST_THIN} />

      {/* Central pointed golden dome + crescent moon finial */}
      <path d="M 108 82 C 108 42 152 30 152 30 C 152 30 196 42 196 82 Z" fill="#fbbf24" {...ST} />
      <line x1="152" y1="18" x2="152" y2="30" stroke="#b45309" strokeWidth="2.2" />
      <path d="M 155 10 A 6 6 0 1 0 157 20 A 4.8 4.8 0 1 1 155 10 Z" fill="#eab308" stroke="#b45309" strokeWidth="1.2" />

      {/* Smaller side domes */}
      <path d="M 84 82 A 14 14 0 0 1 112 82 Z" fill="#14b8a6" {...ST_THIN} />
      <path d="M 192 82 A 14 14 0 0 1 220 82 Z" fill="#14b8a6" {...ST_THIN} />

      {/* Pointed horseshoe/keyhole entrance arch + arched windows */}
      <path d="M 134 154 V 118 C 134 102 152 98 152 98 C 152 98 170 102 170 118 V 154 Z" fill="#0f766e" {...ST} />
      <path d="M 94 134 V 114 Q 102 104 110 114 V 134 Z" fill="#bae6fd" {...ST_THIN} />
      <path d="M 194 134 V 114 Q 202 104 210 114 V 134 Z" fill="#bae6fd" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'museum': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <StreetGround y={154} />
      <GroundShadow cx={152} cy={160} rx={114} ry={6} />

      {/* Grand classical museum with colorful exhibition banners & classical amphora sculpture */}
      <rect x="38" y="144" width="228" height="10" rx="2" fill="#cbd5e1" {...ST} />
      <rect x="48" y="136" width="208" height="8" rx="2" fill="#e2e8f0" {...ST} />
      <rect x="56" y="64" width="192" height="72" fill="#f8fafc" {...ST} />

      {/* Wide stepped roof entablature + glass skylight dome */}
      <path d="M 118 46 Q 152 22 186 46 Z" fill="#bae6fd" {...ST} />
      <rect x="48" y="52" width="208" height="12" rx="2" fill="#e2e8f0" {...ST} />
      <rect x="64" y="44" width="176" height="8" rx="2" fill="#cbd5e1" {...ST} />

      {/* Six classical museum columns + vertical exhibition art banners between columns */}
      {[64, 96, 128, 166, 198, 230].map((cx) => (
        <rect key={cx} x={cx} y="64" width="10" height="72" fill="#ffffff" {...ST} />
      ))}
      {/* Colorful vertical exhibition banners */}
      <rect x="80" y="72" width="12" height="44" rx="2" fill="#ef4444" {...ST_THIN} />
      <circle cx="86" cy="90" r="3.5" fill="#fde047" />
      <rect x="212" y="72" width="12" height="44" rx="2" fill="#7c3aed" {...ST_THIN} />
      <polygon points="218,84 222,94 214,94" fill="#38bdf8" />

      {/* Classical terracotta amphora / vase on pedestal centered in grand museum archway */}
      <path d="M 140 136 V 92 A 12 12 0 0 1 164 92 V 136 Z" fill="#1e293b" {...ST} />
      <rect x="147" y="122" width="10" height="14" fill="#cbd5e1" />
      <ellipse cx="152" cy="112" rx="6" ry="8" fill="#ea580c" stroke="#fed7aa" strokeWidth="1.2" />
      <rect x="149" y="101" width="6" height="4" fill="#ea580c" />
    </VocabSvgCanvas>
  ),

  'park (recreation area)': () => (
    <VocabSvgCanvas bg="#dff2fe">
      <SunWithRays cx={54} cy={36} r={16} rayLen={6} />
      {/* Faint city skyline silhouette on far horizon showing a park inside a town */}
      <rect x="176" y="74" width="18" height="36" fill="#bfdbfe" />
      <rect x="198" y="62" width="22" height="48" fill="#bfdbfe" />
      <rect x="224" y="78" width="16" height="32" fill="#bfdbfe" />

      {/* Lush green park lawns */}
      <path d="M 0 108 Q 92 88 188 106 T 304 98 L 304 192 L 0 192 Z" fill="#86efac" {...ST_THIN} />
      <path d="M 0 136 Q 124 122 304 142 L 304 192 L 0 192 Z" fill="#4ade80" />

      {/* Winding sandy park path */}
      <path d="M 122 104 Q 98 134 144 156 T 118 192 L 166 192 Q 192 158 152 138 T 142 104 Z" fill="#fde68a" {...ST_THIN} />

      {/* Blue park duck pond on right */}
      <ellipse cx="238" cy="156" rx="46" ry="16" fill="#38bdf8" {...ST} />
      <line x1="216" y1="156" x2="252" y2="156" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-wave" />

      {/* Wooden park bench + lamp post + lush trees */}
      <RoundTree x={52} y={118} r={20} trunkH={24} />
      <RoundTree x={92} y={106} r={14} trunkH={18} />
      <RoundTree x={268} y={108} r={16} trunkH={20} />

      {/* Park bench */}
      <rect x="64" y="148" width="38" height="6" rx="1.5" fill="#b45309" {...ST_THIN} />
      <rect x="62" y="154" width="42" height="5" rx="1.5" fill="#92400e" {...ST_THIN} />
      <line x1="68" y1="159" x2="68" y2="168" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="98" y1="159" x2="98" y2="168" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Colorful diamond kite floating gently above park */}
      <g className="vv-box vv-anim-float">
        <polygon points="154,32 164,44 154,58 144,44" fill="#ef4444" {...ST_THIN} />
        <path d="M 154 58 Q 148 70 156 78" stroke="#1e2f47" strokeWidth="1.5" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'sports center': () => (
    <VocabSvgCanvas bg="#eaf4ff">
      {/* Red outdoor running track / court apron in foreground */}
      <rect x="0" y="148" width="304" height="44" fill="#ea580c" {...ST} />
      <line x1="0" y1="162" x2="304" y2="162" stroke="#ffffff" strokeWidth="2" />
      <line x1="0" y1="176" x2="304" y2="176" stroke="#ffffff" strokeWidth="2" />

      {/* Wide arched steel-truss Sports Center arena */}
      <rect x="44" y="72" width="216" height="76" rx="3" fill="#f8fafc" {...ST} />
      <path d="M 34 74 Q 152 24 270 74 Z" fill="#2563eb" {...ST} />
      <path d="M 54 74 Q 152 38 250 74" stroke="#93c5fd" strokeWidth="2.4" fill="none" />

      {/* Stadium floodlight towers flanking roof */}
      {[36, 268].map((lx) => (
        <g key={lx}>
          <line x1={lx} y1="36" x2={lx} y2="74" stroke="#1e2f47" strokeWidth="2.4" />
          <rect x={lx - 8} y="28" width="16" height="9" rx="2" fill="#fde047" {...ST_THIN} />
        </g>
      ))}

      {/* Central athletic emblem: basketball + crossed racket motif */}
      <circle cx="152" cy="96" r="18" fill="#f97316" {...ST} />
      <path d="M 134 96 H 170 M 152 78 V 114" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 139 83 Q 152 96 139 109 M 165 83 Q 152 96 165 109" stroke="#1e2f47" strokeWidth="1.6" fill="none" />

      {/* Arena side windows + double doors */}
      <WindowGrid x={60} y={86} cols={2} rows={2} w={20} h={16} gapX={8} gapY={8} fill="#bae6fd" />
      <WindowGrid x={196} y={86} cols={2} rows={2} w={20} h={16} gapX={8} gapY={8} fill="#bae6fd" />
      <rect x="134" y="122" width="36" height="26" fill="#bae6fd" {...ST} />

      {/* Bouncing basketball on foreground court */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="248" cy="142" r="9" fill="#f97316" {...ST_THIN} />
        <line x1="239" y1="142" x2="257" y2="142" stroke="#1e2f47" strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'swimming pool': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-pool`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      {/* Tiled pool deck surround */}
      <rect x="16" y="24" width="272" height="148" rx="14" fill="#f1f5f9" {...ST} />

      {/* Sparkling rectangular turquoise swimming pool with inner wall depth */}
      <rect x="40" y="46" width="224" height="108" rx="6" fill="#0369a1" {...ST} />
      <rect x="40" y="56" width="224" height="98" rx="4" fill={`url(#${uid}-pool)`} />

      {/* Floating lane-divider ropes with red/white buoys */}
      {[88, 122].map((ly) => (
        <g key={ly}>
          <line x1="42" y1={ly} x2="262" y2={ly} stroke="#e0f2fe" strokeWidth="2" />
          {[62, 92, 122, 152, 182, 212, 242].map((bx, idx) => (
            <rect
              key={bx}
              x={bx - 5}
              y={ly - 3}
              width="10"
              height="6"
              rx="3"
              fill={idx % 2 === 0 ? '#ef4444' : '#ffffff'}
              stroke="#1e2f47"
              strokeWidth="1.2"
            />
          ))}
        </g>
      ))}

      {/* Shimmering animated water ripples */}
      <line x1="78" y1="72" x2="122" y2="72" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />
      <line x1="172" y1="106" x2="218" y2="106" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave-delay" />
      <line x1="96" y1="138" x2="148" y2="138" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" className="vv-anim-wave" />

      {/* Chrome pool entry ladder + diving springboard + red/white lifebuoy */}
      <path d="M 234 36 V 68 M 248 36 V 68 M 234 48 H 248 M 234 58 H 248" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      {/* Diving board on left */}
      <rect x="22" y="96" width="38" height="12" rx="3" fill="#ffffff" {...ST} />
      <rect x="26" y="108" width="10" height="8" fill="#94a3b8" {...ST_THIN} />
      {/* Red & white lifebuoy on deck */}
      <circle cx="72" cy="35" r="9" fill="#ef4444" {...ST_THIN} />
      <circle cx="72" cy="35" r="4" fill="#f1f5f9" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'synagogue': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <StreetGround y={154} />
      <GroundShadow cx={152} cy={160} rx={104} ry={6} />

      {/* Dignified warm-stone synagogue with twin domed towers & Star of David rose window */}
      {/* Twin flanking octagonal towers with copper domes */}
      {[62, 210].map((tx) => (
        <g key={tx}>
          <rect x={tx} y="54" width="32" height="100" fill="#fde68a" {...ST} />
          <path d={`M ${tx - 2} 54 A 18 18 0 0 1 ${tx + 34} 54 Z`} fill="#0284c7" {...ST} />
          <rect x={tx + 10} y="74" width="12" height="24" rx="6" fill="#bae6fd" {...ST_THIN} />
          <rect x={tx + 10} y="112" width="12" height="24" rx="6" fill="#bae6fd" {...ST_THIN} />
        </g>
      ))}

      {/* Central sanctuary gable + twin rounded Ten-Commandments tablets at apex */}
      <rect x="94" y="64" width="116" height="90" fill="#fffbeb" {...ST} />
      <polygon points="90,64 152,32 214,64" fill="#fde68a" {...ST} />
      <path d="M 142 32 V 18 A 5 5 0 0 1 152 18 V 32 Z" fill="#f8fafc" {...ST_THIN} />
      <path d="M 152 32 V 18 A 5 5 0 0 1 162 18 V 32 Z" fill="#f8fafc" {...ST_THIN} />

      {/* Geometric 6-pointed Star of David emblem in central round window */}
      <circle cx="152" cy="84" r="18" fill="#dbeafe" {...ST} />
      <polygon points="152,70 164,91 140,91" stroke="#1d4ed8" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
      <polygon points="152,98 164,77 140,77" stroke="#1d4ed8" strokeWidth="2.2" fill="none" strokeLinejoin="round" />

      {/* Triple arched sanctuary entrance */}
      <path d="M 136 154 V 120 A 16 16 0 0 1 168 120 V 154 Z" fill="#92400e" {...ST} />
      <line x1="152" y1="106" x2="152" y2="154" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'temple': () => (
    <VocabSvgCanvas bg="#fef6ee">
      {/* Serene stone courtyard + cherry-blossom tree + stone lantern */}
      <rect x="0" y="152" width="304" height="40" fill="#e7dac7" {...ST} />

      {/* Traditional East Asian tiered temple pavilion with sweeping curved eaves & vermilion pillars */}
      {/* Stone base steps */}
      <rect x="54" y="142" width="196" height="10" rx="2" fill="#cbd5e1" {...ST} />
      <rect x="126" y="142" width="52" height="10" fill="#e2e8f0" {...ST_THIN} />

      {/* Lower hall + vermilion pillars */}
      <rect x="74" y="98" width="156" height="44" fill="#fffbeb" {...ST} />
      {[78, 108, 138, 160, 190, 220].map((px) => (
        <rect key={px} x={px} y="98" width="6" height="44" fill="#dc2626" {...ST_THIN} />
      ))}
      <rect x="138" y="108" width="28" height="34" fill="#78350f" {...ST_THIN} />

      {/* Lower sweeping curved tile roof */}
      <path
        d="M 46 98 Q 92 94 110 80 H 194 Q 212 94 258 98 L 248 104 H 56 Z"
        fill="#334155"
        {...ST}
      />

      {/* Upper pavilion story + sweeping top roof + golden finial spire */}
      <rect x="102" y="60" width="100" height="22" fill="#dc2626" {...ST} />
      <rect x="122" y="65" width="60" height="12" fill="#fde68a" {...ST_THIN} />
      <path
        d="M 76 60 Q 116 56 134 38 H 170 Q 188 56 228 60 L 220 66 H 84 Z"
        fill="#1e293b"
        {...ST}
      />
      <line x1="152" y1="16" x2="152" y2="38" stroke="#eab308" strokeWidth="3" strokeLinecap="round" />
      <circle cx="152" cy="24" r="3.5" fill="#fbbf24" />

      {/* Traditional carved stone lantern on left + pink blossom tree on right */}
      <rect x="28" y="134" width="12" height="18" fill="#94a3b8" {...ST_THIN} />
      <rect x="26" y="122" width="16" height="12" fill="#fef08a" {...ST_THIN} />
      <polygon points="20,122 34,112 48,122" fill="#64748b" {...ST_THIN} />
      <RoundTree x={270} y={134} r={16} trunkH={18} crown="#f472b6" shade="#db2777" />
    </VocabSvgCanvas>
  ),

  'theater': () => (
    <VocabSvgCanvas bg="#fdf4f5">
      <StreetGround y={154} />
      <GroundShadow cx={152} cy={160} rx={106} ry={6} />

      {/* Grand performing-arts stage Theater with crimson velvet curtains & Comedy/Tragedy masks */}
      <rect x="50" y="38" width="204" height="116" rx="4" fill="#fffbeb" {...ST} />
      <rect x="44" y="28" width="216" height="14" rx="3" fill="#991b1b" {...ST} />

      {/* Golden proscenium showcase arch revealing parted crimson stage curtains & wooden stage */}
      <path d="M 88 154 V 88 A 64 52 0 0 1 216 88 V 154 Z" fill="#1e1b4b" stroke="#eab308" strokeWidth="3" />
      {/* Warm spotlight cone on stage */}
      <polygon points="152,54 118,144 186,144" fill="#fde047" opacity="0.28" className="vv-box vv-anim-rays" />
      {/* Parted red velvet drapes */}
      <path d="M 90 66 Q 130 88 112 146 H 90 Z" fill="#dc2626" {...ST_THIN} />
      <path d="M 214 66 Q 174 88 192 146 H 214 Z" fill="#dc2626" {...ST_THIN} />
      {/* Wooden stage apron */}
      <rect x="88" y="144" width="128" height="10" fill="#b45309" {...ST} />

      {/* Iconic Comedy (smile) & Tragedy (frown) theater masks badge at top center */}
      {/* Smile mask */}
      <g transform="translate(136, 52) rotate(-10)">
        <path d="M -11 -12 H 11 V 2 C 11 10 0 14 0 14 C 0 14 -11 10 -11 2 Z" fill="#fde047" {...ST_THIN} />
        <circle cx="-4" cy="-4" r="1.5" fill="#1e2f47" />
        <circle cx="4" cy="-4" r="1.5" fill="#1e2f47" />
        <path d="M -5 3 Q 0 8 5 3" stroke="#1e2f47" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>
      {/* Tragedy mask */}
      <g transform="translate(166, 54) rotate(10)">
        <path d="M -11 -12 H 11 V 2 C 11 10 0 14 0 14 C 0 14 -11 10 -11 2 Z" fill="#f8fafc" {...ST_THIN} />
        <circle cx="-4" cy="-4" r="1.5" fill="#1e2f47" />
        <circle cx="4" cy="-4" r="1.5" fill="#1e2f47" />
        <path d="M -5 6 Q 0 1 5 6" stroke="#1e2f47" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>

      {/* Ornate side wall sconces */}
      <circle cx="68" cy="96" r="6" fill="#fde047" {...ST_THIN} />
      <circle cx="236" cy="96" r="6" fill="#fde047" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 5: Commercial and industrial buildings (3 terms)
     ======================================================================== */
  'factory': () => (
    <VocabSvgCanvas bg="#e8eef6">
      <StreetGround y={154} />
      <GroundShadow cx={152} cy={160} rx={114} ry={6} />

      {/* Rising steam/smoke puffs from twin factory smokestacks */}
      <g className="vv-anim-steam">
        <circle cx="76" cy="24" r="8" fill="#cbd5e1" />
        <circle cx="86" cy="18" r="10" fill="#e2e8f0" />
      </g>
      <g className="vv-anim-steam-2">
        <circle cx="114" cy="28" r="7" fill="#cbd5e1" />
        <circle cx="124" cy="20" r="9" fill="#e2e8f0" />
      </g>

      {/* Twin tall striped brick smokestacks */}
      {[68, 106].map((sx) => (
        <g key={sx}>
          <polygon points={`${sx},92 ${sx + 4},36 ${sx + 18},36 ${sx + 22},92`} fill="#b45309" {...ST} />
          <rect x={sx + 3} y="44" width="16" height="6" fill="#fef3c7" {...ST_THIN} />
        </g>
      ))}

      {/* Red-brick industrial factory with iconic sawtooth skylight roof */}
      <polygon
        points="42,96 42,72 96,92 96,72 150,92 150,72 204,92 204,72 262,92 262,154 42,154"
        fill="#c2410c"
        {...ST}
      />
      {/* Skylight glass panes on vertical teeth */}
      {[42, 96, 150, 204].map((tx) => (
        <polygon key={tx} points={`${tx},74 ${tx + 14},79 ${tx + 14},92 ${tx},92`} fill="#bae6fd" {...ST_THIN} />
      ))}

      {/* Factory industrial windows + cargo roller door */}
      <WindowGrid x={58} y={108} cols={3} rows={1} w={20} h={20} gapX={10} gapY={6} fill="#fde68a" />
      <rect x="196" y="112" width="48" height="42" fill="#475569" {...ST} />
      {[120, 128, 136, 144].map((ly) => (
        <line key={ly} x1="196" y1={ly} x2="244" y2={ly} stroke="#94a3b8" strokeWidth="1.6" />
      ))}

      {/* Rotating steel industrial gear emblem */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '166px 120px' }}>
        {[0, 45, 90, 135].map((deg) => (
          <rect
            key={deg}
            x="162"
            y="102"
            width="8"
            height="36"
            rx="2"
            fill="#cbd5e1"
            stroke="#1e2f47"
            strokeWidth="1.6"
            transform={`rotate(${deg} 166 120)`}
          />
        ))}
        <circle cx="166" cy="120" r="12" fill="#e2e8f0" {...ST_THIN} />
        <circle cx="166" cy="120" r="5" fill="#c2410c" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'office building': () => (
    <VocabSvgCanvas bg="#eaf3fe">
      <StreetGround y={154} />
      <GroundShadow cx={152} cy={160} rx={88} ry={6} />

      {/* Structured contemporary corporate office block (balanced mid-rise proportions + side annex) */}
      {/* Side low-rise conference wing */}
      <rect x="192" y="88" width="58" height="66" rx="2" fill="#dbeafe" {...ST} />
      <WindowGrid x={202} y={98} cols={2} rows={2} w={16} h={14} gapX={8} gapY={8} fill="#93c5fd" />

      {/* Main corporate curtain-wall office building + rooftop mechanical unit */}
      <rect x="98" y="24" width="36" height="10" rx="2" fill="#94a3b8" {...ST_THIN} />
      <rect x="78" y="34" width="114" height="120" rx="3" fill="#eff6ff" {...ST} />
      <rect x="74" y="28" width="122" height="8" rx="2" fill="#2563eb" {...ST} />

      {/* Crisp corporate curtain-wall window grid */}
      <WindowGrid
        x={90}
        y={44}
        cols={4}
        rows={4}
        w={18}
        h={14}
        gapX={6}
        gapY={6}
        fill="#93c5fd"
        litSet={[2, 5, 11, 12]}
      />

      {/* Ground-level corporate lobby entrance + plaza trees + briefcase badge */}
      <rect x="114" y="126" width="42" height="28" fill="#bae6fd" {...ST} />
      <line x1="135" y1="126" x2="135" y2="154" stroke="#1e2f47" strokeWidth="2" />
      <rect x="106" y="120" width="58" height="6" rx="2" fill="#1e40af" {...ST_THIN} />

      <RoundTree x={54} y={138} r={13} trunkH={16} />
      <RoundTree x={268} y={138} r={13} trunkH={16} />
    </VocabSvgCanvas>
  ),

  'skyscraper': (uid) => (
    <VocabSvgCanvas bg="#bae6fd">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#e0f2fe" />
        </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />

      {/* Cloud behind the spire */}
      <SoftCloud x={88} y={76} scale={0.95} className="vv-anim-wave" />

      {/* Neighbouring ordinary buildings dwarfed far below at the base */}
      <rect x="44" y="142" width="42" height="50" fill="#94a3b8" {...ST} />
      <rect x="218" y="134" width="46" height="58" fill="#94a3b8" {...ST} />
      <rect x="86" y="152" width="28" height="40" fill="#cbd5e1" {...ST} />
      <rect x="190" y="148" width="28" height="44" fill="#cbd5e1" {...ST} />

      {/* Supertall tiered glass skyscraper piercing above the clouds to top of frame */}
      {/* Aviation beacon + needle spire */}
      <line x1="152" y1="10" x2="152" y2="28" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="152" cy="9" r="3.5" fill="#ef4444" className="vv-box vv-anim-twinkle" />

      {/* Crown tiers */}
      <polygon points="138,44 146,28 158,28 166,44" fill="#93c5fd" {...ST} />
      <rect x="130" y="44" width="44" height="24" fill="#60a5fa" {...ST} />
      <rect x="120" y="68" width="64" height="36" fill={`url(#${uid}-glass)`} {...ST} />
      <rect x="110" y="104" width="84" height="88" fill={`url(#${uid}-glass)`} {...ST} />

      {/* Vertical glass curtain mullions & horizontal floor bands */}
      {[124, 138, 152, 166, 180].map((mx) => (
        <line key={mx} x1={mx} y1="106" x2={mx} y2="190" stroke="#bae6fd" strokeWidth="1.4" opacity="0.7" />
      ))}
      {[118, 132, 146, 160, 174].map((fy) => (
        <line key={fy} x1="112" y1={fy} x2="192" y2={fy} stroke="#1e2f47" strokeWidth="1.4" opacity="0.55" />
      ))}
      <line x1="136" y1="70" x2="136" y2="102" stroke="#bae6fd" strokeWidth="1.4" opacity="0.7" />
      <line x1="152" y1="46" x2="152" y2="102" stroke="#bae6fd" strokeWidth="1.4" opacity="0.7" />
      <line x1="168" y1="70" x2="168" y2="102" stroke="#bae6fd" strokeWidth="1.4" opacity="0.7" />

      {/* Foreground cloud drifting right across the upper tower shaft to emphasize extreme altitude */}
      <SoftCloud x={208} y={64} scale={0.9} opacity={0.94} className="vv-anim-wave-delay" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
