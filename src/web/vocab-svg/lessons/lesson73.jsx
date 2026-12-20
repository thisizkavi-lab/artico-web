import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  ST,
  ST_THIN,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 73: Shopping (53 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   Recall-safe: zero alphabetic English words inside <text>.
   ========================================================================== */

function ScallopAwning({ x, y, width, height, count = 6, c1 = '#ef4444', c2 = '#ffffff' }) {
  const sw = width / count
  const r = sw / 2
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const sx = x + i * sw
        const fill = i % 2 === 0 ? c1 : c2
        return (
          <path
            key={i}
            d={`M ${sx.toFixed(1)} ${y} L ${(sx + sw).toFixed(1)} ${y} L ${(sx + sw).toFixed(1)} ${y + height} A ${r.toFixed(1)} ${(r * 0.72).toFixed(1)} 0 0 1 ${sx.toFixed(1)} ${y + height} Z`}
            fill={fill}
            stroke="#1e2f47"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )
      })}
    </g>
  )
}

function TShirtShape({ cx, yBottom, w, h, fill = '#3b82f6', trim = '#1d4ed8', dots = 0 }) {
  const yTop = yBottom - h
  const neckW = w * 0.34
  const sleeveW = w * 0.28
  const sleeveH = h * 0.34
  const bodyW = w * 0.62
  const bx = cx - bodyW / 2
  const d = [
    `M ${(cx - neckW / 2).toFixed(1)} ${yTop.toFixed(1)}`,
    `Q ${cx.toFixed(1)} ${(yTop + h * 0.13).toFixed(1)} ${(cx + neckW / 2).toFixed(1)} ${yTop.toFixed(1)}`,
    `L ${(bx + bodyW).toFixed(1)} ${(yTop + h * 0.05).toFixed(1)}`,
    `L ${(bx + bodyW + sleeveW).toFixed(1)} ${(yTop + sleeveH * 0.78).toFixed(1)}`,
    `L ${(bx + bodyW + sleeveW * 0.62).toFixed(1)} ${(yTop + sleeveH * 1.22).toFixed(1)}`,
    `L ${(bx + bodyW).toFixed(1)} ${(yTop + sleeveH * 0.88).toFixed(1)}`,
    `L ${(bx + bodyW).toFixed(1)} ${yBottom.toFixed(1)}`,
    `L ${bx.toFixed(1)} ${yBottom.toFixed(1)}`,
    `L ${bx.toFixed(1)} ${(yTop + sleeveH * 0.88).toFixed(1)}`,
    `L ${(bx - sleeveW * 0.62).toFixed(1)} ${(yTop + sleeveH * 1.22).toFixed(1)}`,
    `L ${(bx - sleeveW).toFixed(1)} ${(yTop + sleeveH * 0.78).toFixed(1)}`,
    `L ${bx.toFixed(1)} ${(yTop + h * 0.05).toFixed(1)}`,
    'Z',
  ].join(' ')
  return (
    <g>
      <path d={d} fill={fill} {...ST} />
      <path
        d={`M ${(cx - neckW / 2).toFixed(1)} ${yTop.toFixed(1)} Q ${cx.toFixed(1)} ${(yTop + h * 0.16).toFixed(1)} ${(cx + neckW / 2).toFixed(1)} ${yTop.toFixed(1)}`}
        fill="none"
        stroke={trim}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {dots > 0 && (
        <g>
          <rect x={cx - 7} y={yTop + h * 0.13} width="14" height="8" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.3" />
          {Array.from({ length: dots }, (_, i) => {
            const dx = cx - ((dots - 1) * 3.4) / 2 + i * 3.4
            return <circle key={i} cx={dx} cy={yTop + h * 0.13 + 4} r="1.2" fill="#1e2f47" />
          })}
        </g>
      )}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Types of shops and sellers (18 terms)
     ======================================================================== */

  'baker': (uid) => (
    <VocabSvgCanvas bg="#fdf8f2">
      <defs>
        <radialGradient id={`${uid}-oven`} cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="65%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#9a3412" />
        </radialGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={118} ry={8} />

      {/* Warm brick oven in background left */}
      <rect x="30" y="36" width="80" height="100" rx="10" fill="#d6a17c" {...ST} />
      <line x1="30" y1="58" x2="110" y2="58" stroke="#9a5b37" strokeWidth="1.6" />
      <line x1="30" y1="80" x2="110" y2="80" stroke="#9a5b37" strokeWidth="1.6" />
      <path d="M 46 116 L 46 84 A 24 24 0 0 1 94 84 L 94 116 Z" fill={`url(#${uid}-oven)`} {...ST} />
      <path d="M 60 114 Q 65 98 70 106 Q 75 94 80 114 Z" fill="#fef08a" opacity="0.9" />

      {/* Cheerful baker in tall white toque & apron */}
      <path d="M 144 92 C 144 82 204 82 204 92 L 210 132 L 138 132 Z" fill="#ffffff" {...ST} />
      <path d="M 156 90 L 156 132 M 192 90 L 192 132" stroke="#cbd5e1" strokeWidth="1.8" />
      <circle cx="174" cy="70" r="16" fill="#fbd3b4" {...ST} />
      <circle cx="168" cy="68" r="1.9" fill="#1e2f47" />
      <circle cx="180" cy="68" r="1.9" fill="#1e2f47" />
      <circle cx="163" cy="73" r="3" fill="#fca5a5" opacity="0.65" />
      <circle cx="185" cy="73" r="3" fill="#fca5a5" opacity="0.65" />
      <path d="M 169 76 Q 174 81 179 76" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Chef toque hat */}
      <path
        d="M 154 54 C 140 46 146 26 160 30 C 166 18 184 18 189 30 C 203 26 208 46 194 54 Z"
        fill="#ffffff"
        {...ST}
      />
      <rect x="154" y="48" width="40" height="9" rx="3" fill="#f1f5f9" {...ST} />
      {/* Neckerchief */}
      <path d="M 165 86 L 174 96 L 183 86 Z" fill="#ef4444" {...ST_THIN} />

      {/* Wooden bakery counter */}
      <rect x="28" y="130" width="248" height="36" rx="6" fill="#b47b4c" {...ST} />
      <rect x="24" y="124" width="256" height="10" rx="4" fill="#e2b487" {...ST} />

      {/* Wooden peel held out with fresh golden baguette & croissant */}
      <rect x="78" y="114" width="110" height="7" rx="3.5" fill="#d97706" {...ST_THIN} />
      <ellipse cx="118" cy="106" rx="32" ry="11" fill="#f59e0b" {...ST} />
      <path d="M 102 100 L 108 110 M 116 99 L 122 109 M 130 100 L 136 110" stroke="#fef3c7" strokeWidth="2.4" strokeLinecap="round" />
      {/* Croissant */}
      <path
        d="M 158 112 Q 172 94 188 112 Q 178 116 173 108 Q 168 116 158 112 Z"
        fill="#fbbf24"
        {...ST_THIN}
      />

      {/* Wicker basket of round loaves on right */}
      <path d="M 214 108 Q 228 88 242 108" fill="#d97706" {...ST} />
      <path d="M 232 108 Q 246 90 260 108" fill="#f59e0b" {...ST} />
      <path d="M 208 106 L 266 106 L 258 124 L 216 124 Z" fill="#eab308" {...ST} />
      <line x1="212" y1="115" x2="262" y2="115" stroke="#92400e" strokeWidth="1.6" />

      {/* Warm aroma steam rising from fresh loaf */}
      <path d="M 108 88 Q 104 80 110 73 Q 115 66 109 58" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 128 86 Q 124 78 130 71 Q 135 64 129 56" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'bookstore / bookshop': () => (
    <VocabSvgCanvas bg="#f3f7f6">
      <GroundShadow cx={156} cy={170} rx={118} ry={8} />

      {/* Classic dark-teal timber bookstore facade */}
      <rect x="48" y="24" width="218" height="142" rx="6" fill="#115e59" {...ST} />
      <rect x="42" y="20" width="230" height="10" rx="4" fill="#0f3f3c" {...ST} />
      <ScallopAwning x={46} y={32} width={222} height={18} count={7} c1="#b91c1c" c2="#fef3c7" />

      {/* Warm lit arched display window */}
      <rect x="62" y="64" width="132" height="84" rx="6" fill="#fffbeb" {...ST} />
      {/* Hanging brass lamp inside */}
      <line x1="128" y1="64" x2="128" y2="75" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 116 83 L 140 83 L 134 74 L 122 74 Z" fill="#fbbf24" {...ST_THIN} />

      {/* Upper book shelf inside window */}
      <line x1="68" y1="112" x2="188" y2="112" stroke="#85532c" strokeWidth="3.2" />
      {[
        [74, 88, 9, 23, '#ef4444'],
        [84, 91, 8, 20, '#3b82f6'],
        [93, 86, 10, 25, '#16a34a'],
        [104, 90, 8, 21, '#f59e0b'],
        [152, 89, 9, 22, '#7c3aed'],
        [162, 86, 10, 25, '#ec4899'],
        [173, 92, 9, 19, '#0284c7'],
      ].map(([bx, by, bw, bh, col], i) => (
        <rect key={i} x={bx} y={by} width={bw} height={bh} rx="1.5" fill={col} {...ST_THIN} />
      ))}

      {/* Featured open hardcover book on lower display stand */}
      <path
        d="M 100 140 Q 114 133 128 140 Q 142 133 156 140 L 156 120 Q 142 113 128 120 Q 114 113 100 120 Z"
        fill="#ffffff"
        {...ST}
      />
      <line x1="128" y1="120" x2="128" y2="140" stroke="#1e2f47" strokeWidth="2" />
      <line x1="106" y1="126" x2="122" y2="125" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="134" y1="125" x2="150" y2="126" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />

      {/* Paneled wooden shop door on right */}
      <rect x="206" y="66" width="46" height="100" rx="4" fill="#78350f" {...ST} />
      <rect x="213" y="74" width="32" height="40" rx="3" fill="#fde68a" {...ST_THIN} />
      <rect x="213" y="122" width="32" height="34" rx="3" fill="#92400e" {...ST_THIN} />
      <circle cx="244" cy="118" r="2.8" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.4" />

      {/* Hanging wrought-iron bracket + swinging book sign on left */}
      <line x1="18" y1="68" x2="48" y2="68" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '31px 68px' }}>
        <line x1="25" y1="68" x2="25" y2="78" stroke="#1e2f47" strokeWidth="1.8" />
        <line x1="37" y1="68" x2="37" y2="78" stroke="#1e2f47" strokeWidth="1.8" />
        <rect x="16" y="78" width="30" height="24" rx="4" fill="#fef3c7" {...ST} />
        <path d="M 21 96 Q 26 93 31 96 Q 36 93 41 96 L 41 84 Q 36 81 31 84 Q 26 81 21 84 Z" fill="#3b82f6" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'boutique': () => (
    <VocabSvgCanvas bg="#fdf6f9">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />

      {/* Chic dark-plum & gold boutique storefront */}
      <rect x="46" y="22" width="212" height="144" rx="10" fill="#312e4a" {...ST} />
      <ScallopAwning x={42} y={24} width={220} height={20} count={6} c1="#ec4899" c2="#fdf2f8" />

      {/* Gold-trimmed arched showcase window */}
      <path d="M 64 156 L 64 78 A 88 32 0 0 1 240 78 L 240 156 Z" fill="#fffafb" stroke="#eab308" strokeWidth="3.2" />
      <path d="M 64 156 L 64 78 A 88 32 0 0 1 240 78 L 240 156 Z" fill="none" {...ST} />

      {/* Dressmaker mannequin in coral-rose flared cocktail dress */}
      <line x1="142" y1="64" x2="142" y2="152" stroke="#b45309" strokeWidth="2.8" />
      <path d="M 128 152 Q 142 144 156 152" fill="none" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
      <rect x="137" y="64" width="10" height="8" rx="3" fill="#fde68a" {...ST_THIN} />
      <path
        d="M 128 73 L 156 73 L 151 98 L 176 138 Q 142 146 108 138 L 133 98 Z"
        fill="#f43f5e"
        {...ST}
      />
      {/* Gold belt & pleated dress highlights */}
      <rect x="132" y="95" width="20" height="5" rx="2" fill="#fbbf24" {...ST_THIN} />
      <path d="M 136 102 L 124 136 M 148 102 L 160 136" stroke="#fda4af" strokeWidth="1.8" strokeLinecap="round" />

      {/* Pedestal with designer quilted handbag */}
      <rect x="190" y="128" width="34" height="28" rx="3" fill="#f3e8ff" {...ST_THIN} />
      <path d="M 199 112 A 8 8 0 0 1 215 112" fill="none" stroke="#eab308" strokeWidth="2.6" />
      <rect x="194" y="111" width="26" height="18" rx="4" fill="#a855f7" {...ST_THIN} />
      <circle cx="207" cy="119" r="2.4" fill="#fbbf24" />

      {/* Left display hat box & floral accent */}
      <ellipse cx="92" cy="146" rx="16" ry="10" fill="#fbcfe8" {...ST_THIN} />
      <rect x="76" y="136" width="32" height="12" rx="3" fill="#fbcfe8" {...ST_THIN} />
      <line x1="92" y1="136" x2="92" y2="148" stroke="#ec4899" strokeWidth="2.2" />

      <StarFourPoint cx={104} cy={78} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={182} cy={84} r={5.5} fill="#f472b6" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'butcher': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Overhead stainless meat rail with hanging sausages & cured ham */}
      <line x1="34" y1="30" x2="156" y2="30" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      {[56, 98, 136].map((hx, idx) => (
        <path key={idx} d={`M ${hx} 30 L ${hx} 38 A 4 4 0 1 0 ${hx + 5} 42`} fill="none" stroke="#475569" strokeWidth="2" />
      ))}
      {/* Linked sausages */}
      <ellipse cx="56" cy="52" rx="6" ry="11" fill="#dc2626" {...ST_THIN} />
      <ellipse cx="56" cy="74" rx="6" ry="11" fill="#dc2626" {...ST_THIN} />
      <ellipse cx="98" cy="54" rx="7" ry="12" fill="#b91c1c" {...ST_THIN} />
      <ellipse cx="98" cy="78" rx="7" ry="12" fill="#b91c1c" {...ST_THIN} />
      {/* Cured ham leg */}
      <path d="M 136 42 C 122 52 120 82 136 88 C 152 82 150 52 136 42 Z" fill="#991b1b" {...ST} />
      <circle cx="136" cy="43" r="4" fill="#fef3c7" {...ST_THIN} />

      {/* Butcher in red-and-white striped apron on right */}
      <circle cx="212" cy="56" r="15" fill="#fbd3b4" {...ST} />
      <path d="M 197 50 Q 212 38 227 50" fill="#475569" {...ST_THIN} />
      <circle cx="207" cy="56" r="1.8" fill="#1e2f47" />
      <circle cx="217" cy="56" r="1.8" fill="#1e2f47" />
      <path d="M 207 63 Q 212 67 217 63" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 186 74 L 238 74 L 242 114 L 182 114 Z" fill="#ffffff" {...ST} />
      {/* Striped butcher apron */}
      <rect x="192" y="78" width="40" height="36" rx="3" fill="#ffffff" {...ST_THIN} />
      {[198, 206, 214, 222].map((sx) => (
        <rect key={sx} x={sx} y="78" width="4" height="36" fill="#ef4444" />
      ))}

      {/* Wooden chopping block & stainless butcher cleaver */}
      <rect x="176" y="102" width="58" height="12" rx="3" fill="#d97706" {...ST} />
      <rect x="184" y="84" width="28" height="16" rx="2" fill="#cbd5e1" {...ST} />
      <circle cx="207" cy="89" r="2" fill="#1e2f47" />
      <rect x="212" y="88" width="14" height="6" rx="3" fill="#78350f" {...ST_THIN} />

      {/* Chilled glass meat showcase counter */}
      <rect x="34" y="112" width="236" height="54" rx="6" fill="#e0f2fe" {...ST} />
      <rect x="34" y="148" width="236" height="18" rx="4" fill="#cbd5e1" {...ST} />

      {/* Marbled red steaks displayed on white butcher trays */}
      <rect x="48" y="122" width="68" height="22" rx="4" fill="#ffffff" {...ST_THIN} />
      <ellipse cx="82" cy="132" rx="24" ry="9" fill="#ef4444" {...ST_THIN} />
      <path d="M 70 132 L 94 132 M 82 125 L 82 139" stroke="#fee2e2" strokeWidth="2.4" strokeLinecap="round" />

      <rect x="128" y="122" width="68" height="22" rx="4" fill="#ffffff" {...ST_THIN} />
      <ellipse cx="152" cy="132" rx="16" ry="8" fill="#dc2626" {...ST_THIN} />
      <ellipse cx="174" cy="133" rx="14" ry="7" fill="#ef4444" {...ST_THIN} />
      <circle cx="148" cy="132" r="3" fill="#ffffff" />

      {/* Glass reflection streaks */}
      <line x1="52" y1="116" x2="42" y2="138" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
      <line x1="224" y1="116" x2="214" y2="138" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
    </VocabSvgCanvas>
  ),

  'delicatessen': () => (
    <VocabSvgCanvas bg="#fcf8f0">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Warm Mediterranean deli canopy */}
      <ScallopAwning x={32} y={18} width={240} height={18} count={8} c1="#15803d" c2="#fef3c7" />

      {/* Hanging provolone globes & cured salamis */}
      <line x1="68" y1="38" x2="68" y2="52" stroke="#78350f" strokeWidth="1.8" />
      <circle cx="68" cy="62" r="11" fill="#fde68a" {...ST_THIN} />
      <line x1="98" y1="38" x2="98" y2="50" stroke="#78350f" strokeWidth="1.8" />
      <rect x="92" y="50" width="12" height="28" rx="6" fill="#9f1239" {...ST_THIN} />
      <line x1="226" y1="38" x2="226" y2="50" stroke="#78350f" strokeWidth="1.8" />
      <circle cx="226" cy="60" r="10" fill="#fbbf24" {...ST_THIN} />

      {/* Overstuffed crusty artisan deli sub sandwich on wooden board */}
      <rect x="116" y="94" width="84" height="6" rx="3" fill="#b47b4c" {...ST_THIN} />
      <path d="M 124 94 L 192 94 A 12 9 0 0 0 192 84 L 124 84 A 12 9 0 0 0 124 94 Z" fill="#d97706" {...ST_THIN} />
      <path d="M 122 84 Q 132 78 142 84 T 162 84 T 182 84 T 196 84" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
      <path d="M 126 80 L 190 80" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
      <path d="M 126 76 C 126 64 190 64 190 76 Z" fill="#f59e0b" {...ST} />

      {/* Curved-glass gourmet deli showcase */}
      <path d="M 36 164 L 36 106 Q 36 98 46 98 L 258 98 Q 268 98 268 106 L 268 164 Z" fill="#fffbeb" {...ST} />
      <rect x="36" y="148" width="232" height="16" rx="3" fill="#7c2d12" {...ST} />

      {/* Swiss cheese wheel wedge with holes */}
      <polygon points="52,140 104,140 104,114" fill="#fbbf24" {...ST} />
      <polygon points="52,140 104,114 86,106 48,128" fill="#fde68a" {...ST_THIN} />
      <circle cx="88" cy="132" r="3.5" fill="#d97706" />
      <circle cx="74" cy="135" r="2.5" fill="#d97706" />
      <circle cx="96" cy="124" r="2.5" fill="#d97706" />

      {/* Fanned gourmet charcuterie slices */}
      {[128, 142, 156, 170].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy="130" r="11" fill={i % 2 === 0 ? '#e11d48' : '#fb7185'} {...ST_THIN} />
          <circle cx={cx - 2} cy="128" r="2" fill="#ffe4e6" />
          <circle cx={cx + 3} cy="133" r="1.6" fill="#ffe4e6" />
        </g>
      ))}

      {/* Bowl of green & kalamata olives */}
      <ellipse cx="224" cy="128" rx="22" ry="8" fill="#84cc16" />
      <circle cx="214" cy="126" r="4.5" fill="#65a30d" {...ST_THIN} />
      <circle cx="224" cy="124" r="4.5" fill="#312e81" {...ST_THIN} />
      <circle cx="234" cy="126" r="4.5" fill="#65a30d" {...ST_THIN} />
      <path d="M 200 128 L 248 128 L 240 142 L 208 142 Z" fill="#ffffff" {...ST} />
    </VocabSvgCanvas>
  ),

  'dry cleaners': () => (
    <VocabSvgCanvas bg="#f0f7fe">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {/* Overhead motorized garment conveyor track */}
      <rect x="34" y="24" width="236" height="12" rx="6" fill="#cbd5e1" {...ST} />

      {/* Pressed garments in translucent protective poly covers sliding gently */}
      <g className="vv-box vv-anim-wave">
        {[
          { cx: 88, shirt: '#ffffff', tie: '#2563eb' },
          { cx: 158, shirt: '#3b82f6', tie: null },
          { cx: 226, shirt: '#fb7185', tie: null },
        ].map((g, idx) => (
          <g key={idx}>
            {/* Wire hanger */}
            <path d={`M ${g.cx} 36 L ${g.cx} 46 M ${g.cx - 22} 58 L ${g.cx} 46 L ${g.cx + 22} 58`} fill="none" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
            {/* Garment */}
            <path
              d={`M ${g.cx - 22} 58 L ${g.cx + 22} 58 L ${g.cx + 26} 122 L ${g.cx - 26} 122 Z`}
              fill={g.shirt}
              {...ST}
            />
            <polygon points={`${g.cx - 8},58 ${g.cx},70 ${g.cx + 8},58`} fill="#e2e8f0" {...ST_THIN} />
            {g.tie && <polygon points={`${g.cx},68 ${g.cx - 4},96 ${g.cx},104 ${g.cx + 4},96`} fill={g.tie} />}
            {/* Clear protective plastic garment cover */}
            <path
              d={`M ${g.cx - 6} 48 L ${g.cx + 6} 48 L ${g.cx + 31} 60 L ${g.cx + 31} 130 L ${g.cx - 31} 130 L ${g.cx - 31} 60 Z`}
              fill="#dbeafe"
              fillOpacity="0.38"
              stroke="#60a5fa"
              strokeWidth="1.8"
            />
            <line x1={g.cx - 18} y1="68" x2={g.cx - 8} y2="114" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          </g>
        ))}
      </g>

      {/* Foreground steam iron counter & crisp sparkles */}
      <rect x="28" y="144" width="108" height="22" rx="5" fill="#e2e8f0" {...ST} />
      <path d="M 48 144 L 92 144 L 84 128 L 58 128 Q 48 134 48 144 Z" fill="#0d9488" {...ST} />
      <path d="M 60 128 L 60 121 L 82 121" fill="none" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 42 126 Q 36 118 42 110" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 52 122 Q 46 114 52 106" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />

      <StarFourPoint cx={124} cy={72} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={196} cy={92} r={6} fill="#38bdf8" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'fish dealer': () => (
    <VocabSvgCanvas bg="#eef6fc">
      <GroundShadow cx={152} cy={170} rx={120} ry={8} />

      {/* Wholesale dockside stacked blue crates packed with crushed ice & multiple fish */}
      {[
        { x: 32, y: 122, w: 112, h: 44, fill: '#1d4ed8' },
        { x: 42, y: 78, w: 102, h: 44, fill: '#2563eb' },
      ].map((c, idx) => (
        <g key={idx}>
          {/* Ice mounds & fish tails sticking out of crate */}
          <path d={`M ${c.x + 6} ${c.y} Q ${c.x + 28} ${c.y - 14} ${c.x + 52} ${c.y} Q ${c.x + 78} ${c.y - 14} ${c.x + c.w - 6} ${c.y} Z`} fill="#e0f2fe" {...ST_THIN} />
          {/* Fish tails emerging from ice */}
          <path d={`M ${c.x + 26} ${c.y - 4} C ${c.x + 20} ${c.y - 24} ${c.x + 38} ${c.y - 26} ${c.x + 42} ${c.y - 4}`} fill="#60a5fa" {...ST_THIN} />
          <polygon points={`${c.x + 31},${c.y - 22} ${c.x + 22},${c.y - 32} ${c.x + 40},${c.y - 31}`} fill="#3b82f6" {...ST_THIN} />
          <path d={`M ${c.x + 68} ${c.y - 4} C ${c.x + 64} ${c.y - 22} ${c.x + 82} ${c.y - 24} ${c.x + 86} ${c.y - 4}`} fill="#93c5fd" {...ST_THIN} />
          <polygon points={`${c.x + 75},${c.y - 20} ${c.x + 67},${c.y - 30} ${c.x + 85},${c.y - 29}`} fill="#2563eb" {...ST_THIN} />

          <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="4" fill={c.fill} {...ST} />
          <rect x={c.x + 12} y={c.y + 8} width="26" height="7" rx="3.5" fill="#eff6ff" {...ST_THIN} />
          <line x1={c.x + 8} y1={c.y + 24} x2={c.x + c.w - 8} y2={c.y + 24} stroke="#93c5fd" strokeWidth="2" />
          <line x1={c.x + 8} y1={c.y + 33} x2={c.x + c.w - 8} y2={c.y + 33} stroke="#93c5fd" strokeWidth="2" />
        </g>
      ))}

      {/* Heavy wholesale hanging dial scale weighing seafood pan */}
      <line x1="176" y1="22" x2="270" y2="22" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '222px 22px' }}>
        <line x1="222" y1="22" x2="222" y2="38" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="222" cy="56" r="18" fill="#ffffff" {...ST} />
        <circle cx="222" cy="56" r="13" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="222" y1="56" x2="231" y2="49" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="222" cy="56" r="2.5" fill="#1e2f47" />
        {/* Chains to silver weigh pan */}
        <line x1="216" y1="74" x2="192" y2="118" stroke="#64748b" strokeWidth="1.8" />
        <line x1="228" y1="74" x2="252" y2="118" stroke="#64748b" strokeWidth="1.8" />
        {/* Big silver tuna on scale pan */}
        <path d="M 190 114 C 206 98 234 98 248 112 L 260 104 L 256 120 L 260 126 L 246 118 C 232 126 206 124 190 114 Z" fill="#38bdf8" {...ST} />
        <circle cx="201" cy="112" r="2" fill="#1e2f47" />
        <path d="M 184 118 L 260 118 L 250 130 L 194 130 Z" fill="#cbd5e1" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'fishmonger': () => (
    <VocabSvgCanvas bg="#f1f9fb">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Traditional fishmonger in waterproof teal apron holding whole fresh salmon */}
      <circle cx="152" cy="52" r="16" fill="#fbd3b4" {...ST} />
      {/* Navy fisherman cap */}
      <path d="M 134 46 Q 152 28 170 46 Z" fill="#1e3a8a" {...ST} />
      <path d="M 132 46 L 174 46" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="146" cy="53" r="1.9" fill="#1e2f47" />
      <circle cx="158" cy="53" r="1.9" fill="#1e2f47" />
      <path d="M 147 60 Q 152 64 157 60" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* White shirt + teal rubber bib apron */}
      <path d="M 118 72 L 186 72 L 194 120 L 110 120 Z" fill="#ffffff" {...ST} />
      <path d="M 130 72 L 174 72 L 178 120 L 126 120 Z" fill="#0d9488" {...ST} />

      {/* Large gleaming whole silver-blue fish held proudly in gloved hands */}
      <path
        d="M 102 96 C 120 76 164 76 186 92 L 204 80 L 198 96 L 204 112 L 186 100 C 164 116 120 116 102 96 Z"
        fill="#60a5fa"
        {...ST}
      />
      <path d="M 108 98 C 126 108 162 108 182 98" fill="#dbeafe" />
      <path d="M 122 86 A 12 12 0 0 1 122 106" fill="none" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="113" cy="93" r="2.4" fill="#1e2f47" />
      <polygon points="142,81 154,71 160,82" fill="#2563eb" {...ST_THIN} />
      {/* Yellow rubber gloves */}
      <circle cx="128" cy="105" r="6.5" fill="#fbbf24" {...ST_THIN} />
      <circle cx="174" cy="105" r="6.5" fill="#fbbf24" {...ST_THIN} />

      {/* Sloped retail crushed-ice counter */}
      <polygon points="34,120 270,120 278,166 26,166" fill="#ffffff" {...ST} />
      <path d="M 36 132 Q 64 122 92 132 T 152 132 T 212 132 T 268 132 L 268 148 L 36 148 Z" fill="#e0f2fe" {...ST_THIN} />

      {/* Red snapper & lemon wedges on ice bed */}
      <path d="M 52 138 C 64 128 86 128 96 136 L 106 130 L 103 139 L 106 146 L 96 140 C 86 148 64 148 52 138 Z" fill="#fb7185" {...ST_THIN} />
      <circle cx="60" cy="137" r="1.6" fill="#1e2f47" />
      <path d="M 206 142 A 10 10 0 0 1 226 142 Z" fill="#fde047" {...ST_THIN} />
      <path d="M 232 144 A 9 9 0 0 1 250 144 Z" fill="#fde047" {...ST_THIN} />

      <StarFourPoint cx={148} cy={88} r={6} fill="#ffffff" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'flea market': () => (
    <VocabSvgCanvas bg="#faf7f0">
      <GroundShadow cx={152} cy={170} rx={124} ry={8} />

      {/* Strung outdoor bunting flags swaying gently */}
      <g className="vv-box vv-anim-wave">
        <path d="M 20 22 Q 152 38 284 22" fill="none" stroke="#475569" strokeWidth="1.8" />
        {[
          [48, 26, '#ef4444'],
          [88, 30, '#fbbf24'],
          [128, 32, '#3b82f6'],
          [168, 32, '#10b981'],
          [208, 30, '#a855f7'],
          [248, 26, '#f97316'],
        ].map(([fx, fy, col], i) => (
          <polygon key={i} points={`${fx - 9},${fy} ${fx + 9},${fy} ${fx},${fy + 15}`} fill={col} {...ST_THIN} />
        ))}
      </g>

      {/* Folding trestle table with vintage secondhand items */}
      <line x1="52" y1="114" x2="38" y2="164" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="172" y1="114" x2="186" y2="164" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 32 108 L 192 108 L 196 126 L 28 126 Z" fill="#fb7185" {...ST} />

      {/* Vinyl LP record peeking from retro sleeve */}
      <rect x="42" y="72" width="34" height="36" rx="2" fill="#38bdf8" {...ST} />
      <circle cx="76" cy="90" r="16" fill="#1e293b" {...ST} />
      <circle cx="76" cy="90" r="5.5" fill="#ef4444" />
      <circle cx="76" cy="90" r="1.5" fill="#ffffff" />

      {/* Brass retro dome table lamp */}
      <rect x="108" y="102" width="22" height="6" rx="2" fill="#d97706" {...ST_THIN} />
      <line x1="119" y1="74" x2="119" y2="102" stroke="#b45309" strokeWidth="3" />
      <path d="M 103 78 A 16 14 0 0 1 135 78 Z" fill="#fbbf24" {...ST} />

      {/* Vintage rangefinder camera */}
      <rect x="144" y="84" width="36" height="24" rx="4" fill="#334155" {...ST} />
      <rect x="144" y="84" width="36" height="7" rx="2" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="162" cy="97" r="7.5" fill="#94a3b8" {...ST_THIN} />
      <circle cx="162" cy="97" r="3.5" fill="#1e2f47" />

      {/* Ground blanket on right with ceramic teapot & framed landscape */}
      <polygon points="196,144 278,144 286,166 188,166" fill="#fde68a" {...ST} />
      <rect x="234" y="102" width="38" height="44" rx="3" fill="#b47b4c" {...ST} />
      <rect x="239" y="107" width="28" height="34" fill="#bae6fd" {...ST_THIN} />
      <polygon points="240,141 251,123 266,141" fill="#22c55e" />
      <circle cx="259" cy="115" r="3.5" fill="#fbbf24" />

      {/* Blue ceramic teapot */}
      <ellipse cx="212" cy="144" rx="13" ry="11" fill="#3b82f6" {...ST} />
      <path d="M 199 142 Q 192 136 196 132" fill="none" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 224 139 A 5 5 0 0 1 224 149" fill="none" stroke="#1e2f47" strokeWidth="2.2" />

      {/* Little secondhand yellow tags */}
      <rect x="52" y="116" width="22" height="13" rx="2" fill="#fef08a" {...ST_THIN} />
      <text x="63" y="126" textAnchor="middle" fill="#1e2f47" fontSize="9" fontWeight="800">$2</text>
      <rect x="148" y="116" width="22" height="13" rx="2" fill="#fef08a" {...ST_THIN} />
      <text x="159" y="126" textAnchor="middle" fill="#1e2f47" fontSize="9" fontWeight="800">$5</text>
    </VocabSvgCanvas>
  ),

  'florist': () => (
    <VocabSvgCanvas bg="#f4fbf6">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Tiered flower shop stand with galvanized buckets of blooms */}
      <rect x="32" y="138" width="114" height="26" rx="4" fill="#b47b4c" {...ST} />
      <rect x="40" y="106" width="98" height="32" rx="4" fill="#c98e5b" {...ST} />

      {/* Top row: Red tulips & yellow sunflowers */}
      {[56, 68, 80].map((tx, i) => (
        <g key={i}>
          <line x1={tx} y1="62" x2={tx} y2="82" stroke="#15803d" strokeWidth="2.4" />
          <path d={`M ${tx - 6} 54 C ${tx - 7} 66 ${tx + 7} 66 ${tx + 6} 54 L ${tx + 2} 59 L ${tx} 52 L ${tx - 2} 59 Z`} fill="#ef4444" {...ST_THIN} />
        </g>
      ))}
      <polygon points="50,76 86,76 82,106 54,106" fill="#cbd5e1" {...ST} />

      {[104, 120].map((sx, i) => (
        <g key={i}>
          <line x1={sx} y1="58" x2={sx} y2="80" stroke="#15803d" strokeWidth="2.6" />
          <circle cx={sx} cy="54" r="9.5" fill="#fbbf24" {...ST_THIN} />
          <circle cx={sx} cy="54" r="4" fill="#78350f" />
        </g>
      ))}
      <polygon points="94,76 130,76 126,106 98,106" fill="#cbd5e1" {...ST} />

      {/* Bottom row: Lavender & pink roses */}
      {[54, 64, 74].map((lx, i) => (
        <g key={i}>
          <line x1={lx} y1="98" x2={lx} y2="116" stroke="#15803d" strokeWidth="2.2" />
          <ellipse cx={lx} cy="94" rx="3.5" ry="8" fill="#8b5cf6" {...ST_THIN} />
        </g>
      ))}
      <polygon points="46,112 82,112 78,138 50,138" fill="#94a3b8" {...ST} />

      {[102, 114, 126].map((rx, i) => (
        <g key={i}>
          <line x1={rx} y1="100" x2={rx} y2="116" stroke="#15803d" strokeWidth="2.2" />
          <circle cx={rx} cy="96" r="6" fill="#ec4899" {...ST_THIN} />
        </g>
      ))}
      <polygon points="94,112 134,112 130,138 98,138" fill="#94a3b8" {...ST} />

      {/* Florist wrapping ribboned pastel bouquet on right */}
      <circle cx="212" cy="54" r="15" fill="#fbd3b4" {...ST} />
      <path d="M 197 50 C 197 34 227 34 227 50" fill="#78350f" {...ST} />
      <circle cx="207" cy="55" r="1.8" fill="#1e2f47" />
      <circle cx="217" cy="55" r="1.8" fill="#1e2f47" />
      <path d="M 207 61 Q 212 65 217 61" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 188 72 L 236 72 L 242 132 L 182 132 Z" fill="#bbf7d0" {...ST} />
      <path d="M 196 72 L 228 72 L 232 132 L 192 132 Z" fill="#16a34a" {...ST} />

      {/* Wrapped cone bouquet held out */}
      <g className="vv-box vv-anim-float">
        <circle cx="196" cy="88" r="7" fill="#f43f5e" {...ST_THIN} />
        <circle cx="208" cy="84" r="7.5" fill="#fbbf24" {...ST_THIN} />
        <circle cx="218" cy="90" r="6.5" fill="#a855f7" {...ST_THIN} />
        <polygon points="186,92 228,92 210,128 202,128" fill="#fce7f3" {...ST} />
        <path d="M 200 112 L 212 112 M 206 112 L 201 120 M 206 112 L 211 120" stroke="#e11d48" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Work table & green watering can */}
      <rect x="164" y="132" width="110" height="32" rx="5" fill="#d97706" {...ST} />
      <rect x="242" y="114" width="22" height="18" rx="3" fill="#0d9488" {...ST_THIN} />
      <line x1="242" y1="122" x2="230" y2="112" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'greengrocer': () => (
    <VocabSvgCanvas bg="#f6fbf4">
      <GroundShadow cx={152} cy={170} rx={122} ry={8} />

      <ScallopAwning x={28} y={18} width={248} height={20} count={8} c1="#16a34a" c2="#ffffff" />

      {/* Two-tier tilted wooden slatted produce crates */}
      <rect x="34" y="114" width="236" height="52" rx="5" fill="#92400e" {...ST} />

      {/* Top row: 3 crates (Red apples, Carrots, Bananas) */}
      {/* Apples */}
      <rect x="38" y="68" width="72" height="44" rx="4" fill="#d97706" {...ST} />
      {[54, 74, 94, 64, 84].map((ax, i) => (
        <circle key={i} cx={ax} cy={i < 3 ? 88 : 76} r="9" fill="#ef4444" {...ST_THIN} />
      ))}
      <line x1="38" y1="96" x2="110" y2="96" stroke="#78350f" strokeWidth="2.4" />

      {/* Carrots with leafy tops */}
      <rect x="116" y="68" width="72" height="44" rx="4" fill="#d97706" {...ST} />
      {[132, 150, 168].map((cx, i) => (
        <g key={i}>
          <path d={`M ${cx} 68 L ${cx - 4} 58 M ${cx} 68 L ${cx + 4} 58`} stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points={`${cx - 6},70 ${cx + 6},70 ${cx},96`} fill="#f97316" {...ST_THIN} />
        </g>
      ))}
      <line x1="116" y1="96" x2="188" y2="96" stroke="#78350f" strokeWidth="2.4" />

      {/* Bananas */}
      <rect x="194" y="68" width="72" height="44" rx="4" fill="#d97706" {...ST} />
      {[208, 224, 240].map((bx, i) => (
        <g key={i}>
          <path d={`M ${bx} 72 Q ${bx + 12} 84 ${bx + 2} 96`} fill="none" stroke="#1e2f47" strokeWidth="10.2" strokeLinecap="round" />
          <path d={`M ${bx} 72 Q ${bx + 12} 84 ${bx + 2} 96`} fill="none" stroke="#facc15" strokeWidth="7" strokeLinecap="round" />
        </g>
      ))}
      <line x1="194" y1="96" x2="266" y2="96" stroke="#78350f" strokeWidth="2.4" />

      {/* Bottom row: 3 crates (Green cabbages, Purple eggplants, Oranges) */}
      <rect x="38" y="118" width="72" height="44" rx="4" fill="#b47b4c" {...ST} />
      {[56, 76, 94].map((gx, i) => (
        <g key={i}>
          <circle cx={gx} cy="134" r="11" fill="#22c55e" {...ST_THIN} />
          <path d={`M ${gx - 5} 128 Q ${gx} 135 ${gx + 5} 128`} fill="none" stroke="#bbf7d0" strokeWidth="1.8" />
        </g>
      ))}

      <rect x="116" y="118" width="72" height="44" rx="4" fill="#b47b4c" {...ST} />
      {[134, 154, 172].map((ex, i) => (
        <g key={i}>
          <ellipse cx={ex} cy="136" rx="7.5" ry="12" fill="#7c3aed" {...ST_THIN} />
          <path d={`M ${ex - 4} 125 L ${ex} 122 L ${ex + 4} 125`} stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}

      <rect x="194" y="118" width="72" height="44" rx="4" fill="#b47b4c" {...ST} />
      {[212, 230, 248, 221, 239].map((ox, i) => (
        <circle key={i} cx={ox} cy={i < 3 ? 138 : 127} r="8.5" fill="#fb923c" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  'hardware store': () => (
    <VocabSvgCanvas bg="#f2f6fa">
      <GroundShadow cx={152} cy={170} rx={122} ry={8} />

      {/* Perforated pegboard tool display wall */}
      <rect x="32" y="20" width="240" height="108" rx="6" fill="#e2e8f0" {...ST} />
      {Array.from({ length: 8 }, (_, col) =>
        Array.from({ length: 4 }, (__, row) => (
          <circle key={`${col}-${row}`} cx={50 + col * 29} cy={34 + row * 24} r="1.4" fill="#94a3b8" />
        )),
      )}

      {/* 1. Claw hammer */}
      <rect x="58" y="48" width="7" height="54" rx="3" fill="#d97706" {...ST_THIN} />
      <path d="M 46 38 L 76 38 L 76 49 L 54 49 Q 46 49 44 43 Z" fill="#475569" {...ST} />

      {/* 2. Chrome spanner wrench */}
      <rect x="98" y="46" width="8" height="48" rx="3" fill="#94a3b8" {...ST_THIN} />
      <path d="M 94 42 A 8 8 0 1 0 110 42 L 106 46 L 98 46 Z" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="102" cy="96" r="7" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="102" cy="96" r="3" fill="#e2e8f0" />

      {/* 3. Handsaw */}
      <polygon points="130,52 146,52 142,108 130,108" fill="#cbd5e1" {...ST} />
      <rect x="126" y="36" width="24" height="16" rx="4" fill="#f97316" {...ST} />
      <rect x="131" y="40" width="12" height="7" rx="2" fill="#e2e8f0" />

      {/* 4. Yellow cordless power drill */}
      <rect x="170" y="42" width="38" height="18" rx="5" fill="#fbbf24" {...ST} />
      <polygon points="208,47 220,51 208,55" fill="#475569" {...ST_THIN} />
      <line x1="220" y1="51" x2="230" y2="51" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="178" y="60" width="12" height="24" rx="3" fill="#fbbf24" {...ST} />
      <rect x="174" y="84" width="22" height="10" rx="3" fill="#1e293b" {...ST_THIN} />

      {/* 5. Paint roller */}
      <rect x="236" y="36" width="24" height="12" rx="4" fill="#ef4444" {...ST} />
      <path d="M 260 42 L 265 42 L 265 56 L 248 56 L 248 68" fill="none" stroke="#475569" strokeWidth="2.2" />
      <rect x="244" y="68" width="8" height="24" rx="3" fill="#2563eb" {...ST_THIN} />

      {/* Foreground hardware counter with red toolbox, paint can & screw bins */}
      <rect x="26" y="128" width="252" height="38" rx="5" fill="#b47b4c" {...ST} />
      {/* Red toolbox */}
      <path d="M 56 106 L 78 106" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <rect x="42" y="110" width="52" height="24" rx="4" fill="#ef4444" {...ST} />
      <line x1="42" y1="120" x2="94" y2="120" stroke="#1e2f47" strokeWidth="2" />
      <rect x="64" y="117" width="8" height="6" rx="1" fill="#fbbf24" {...ST_THIN} />

      {/* Blue paint can */}
      <rect x="126" y="102" width="34" height="32" rx="3" fill="#3b82f6" {...ST} />
      <ellipse cx="143" cy="102" rx="17" ry="4" fill="#cbd5e1" {...ST_THIN} />
      <path d="M 134 104 L 134 114 A 3 3 0 0 0 140 114 L 140 104" fill="#60a5fa" />

      {/* Parts organizer bin of bolts */}
      <rect x="188" y="108" width="68" height="26" rx="3" fill="#334155" {...ST} />
      {[194, 214, 234].map((bx, i) => (
        <rect key={i} x={bx} y="113" width="16" height="16" rx="2" fill="#94a3b8" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  'jewelers': () => (
    <VocabSvgCanvas bg="#f3f4fb">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />

      {/* Luxury glass vitrine display case on brushed-gold base */}
      <rect x="40" y="34" width="224" height="118" rx="8" fill="#eef2ff" {...ST} />
      <rect x="34" y="148" width="236" height="18" rx="5" fill="#eab308" {...ST} />
      <line x1="56" y1="42" x2="46" y2="96" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />

      {/* Left navy velvet bust with gold & pearl necklace */}
      <path d="M 68 138 L 80 96 Q 92 88 104 96 L 116 138 Z" fill="#1e1b4b" {...ST} />
      <path d="M 80 100 Q 92 122 104 100" fill="none" stroke="#fbbf24" strokeWidth="2.4" />
      {[83, 88, 92, 96, 101].map((px, i) => (
        <circle key={i} cx={px} cy={104 + (i === 2 ? 7 : i === 1 || i === 3 ? 5 : 1)} r="2.6" fill="#ffffff" stroke="#eab308" strokeWidth="1" />
      ))}

      {/* Center velvet cushion + solitaire diamond gold ring */}
      <rect x="124" y="116" width="56" height="24" rx="8" fill="#312e81" {...ST} />
      <circle cx="152" cy="106" r="16" fill="none" stroke="#fbbf24" strokeWidth="5.5" />
      <circle cx="152" cy="106" r="16" fill="none" stroke="#1e2f47" strokeWidth="1.6" />
      {/* Faceted blue-white solitaire diamond */}
      <polygon points="140,74 164,74 172,84 152,102 132,84" fill="#bae6fd" {...ST} />
      <polygon points="144,74 160,74 152,102" fill="#e0f2fe" />
      <line x1="132" y1="84" x2="172" y2="84" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Right velvet pad with emerald & ruby stud/drop earrings */}
      <rect x="196" y="104" width="44" height="36" rx="6" fill="#1e1b4b" {...ST} />
      <polygon points="210,114 216,122 210,130 204,122" fill="#10b981" stroke="#fbbf24" strokeWidth="1.8" />
      <polygon points="226,114 232,122 226,130 220,122" fill="#10b981" stroke="#fbbf24" strokeWidth="1.8" />

      {/* Facet sparkles */}
      <StarFourPoint cx={152} cy={58} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={180} cy={72} r={6.5} fill="#38bdf8" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={116} cy={78} r={6} fill="#f472b6" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'mall': () => (
    <VocabSvgCanvas bg="#f2f7fd">
      <GroundShadow cx={152} cy={172} rx={126} ry={7} />

      {/* Multi-level indoor shopping mall atrium + arched glass skylight */}
      <rect x="26" y="40" width="252" height="128" rx="8" fill="#ffffff" {...ST} />
      <path d="M 26 42 Q 152 6 278 42 Z" fill="#bae6fd" {...ST} />
      {[88, 130, 174, 216].map((rx) => (
        <line key={rx} x1={rx} y1="24" x2={rx} y2="42" stroke="#1e2f47" strokeWidth="1.6" />
      ))}

      {/* Second-floor lit boutique storefronts */}
      <rect x="38" y="52" width="62" height="40" rx="4" fill="#ffe4e6" {...ST_THIN} />
      <rect x="38" y="52" width="62" height="10" rx="2" fill="#f43f5e" />
      <rect x="114" y="52" width="76" height="40" rx="4" fill="#fef3c7" {...ST_THIN} />
      <rect x="114" y="52" width="76" height="10" rx="2" fill="#f59e0b" />
      <rect x="204" y="52" width="62" height="40" rx="4" fill="#ccfbf1" {...ST_THIN} />
      <rect x="204" y="52" width="62" height="10" rx="2" fill="#0d9488" />

      {/* Glass second-floor gallery railing */}
      <rect x="28" y="92" width="248" height="10" fill="#dbeafe" fillOpacity="0.65" {...ST_THIN} />
      <line x1="28" y1="102" x2="276" y2="102" stroke="#1e2f47" strokeWidth="3" />

      {/* Ground-floor storefronts */}
      <rect x="38" y="114" width="62" height="52" rx="4" fill="#dbeafe" {...ST_THIN} />
      <rect x="38" y="114" width="62" height="10" rx="2" fill="#2563eb" />
      <rect x="204" y="114" width="62" height="52" rx="4" fill="#ede9fe" {...ST_THIN} />
      <rect x="204" y="114" width="62" height="10" rx="2" fill="#7c3aed" />

      {/* Diagonal escalator carrying shoppers between levels */}
      <polygon points="112,164 132,164 196,102 176,102" fill="#cbd5e1" {...ST} />
      <line x1="108" y1="158" x2="174" y2="94" stroke="#1e2f47" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="132" y1="162" x2="198" y2="98" stroke="#1e2f47" strokeWidth="3.8" strokeLinecap="round" />
      <g className="vv-box vv-anim-slide-up">
        <circle cx="148" cy="124" r="5" fill="#ef4444" {...ST_THIN} />
        <path d="M 142 138 Q 148 130 154 138" fill="#ef4444" {...ST_THIN} />
      </g>

      {/* Indoor palm planters */}
      <rect x="82" y="148" width="16" height="18" rx="3" fill="#d97706" {...ST_THIN} />
      <circle cx="90" cy="140" r="10" fill="#22c55e" {...ST_THIN} />
      <rect x="206" y="148" width="16" height="18" rx="3" fill="#d97706" {...ST_THIN} />
      <circle cx="214" cy="140" r="10" fill="#22c55e" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'shoe store / shoe shop': () => (
    <VocabSvgCanvas bg="#f7f8fc">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Backlit display wall with floating shoe shelves */}
      <rect x="32" y="22" width="192" height="108" rx="8" fill="#ffffff" {...ST} />
      <line x1="44" y1="62" x2="212" y2="62" stroke="#b47b4c" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="44" y1="102" x2="212" y2="102" stroke="#b47b4c" strokeWidth="3.6" strokeLinecap="round" />

      {/* Shelf 1: Red high-top sneaker & Blue running shoe */}
      <path d="M 56 60 L 94 60 Q 96 52 84 50 L 72 40 L 58 40 Z" fill="#ef4444" {...ST_THIN} />
      <rect x="56" y="56" width="38" height="4" fill="#ffffff" />
      <path d="M 146 60 L 188 60 Q 190 51 176 49 L 164 43 L 148 45 Z" fill="#2563eb" {...ST_THIN} />
      <line x1="158" y1="53" x2="174" y2="56" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />

      {/* Shelf 2: Tan leather boot & Coral heeled shoe */}
      <path d="M 58 100 L 96 100 Q 96 90 82 88 L 76 74 L 58 74 Z" fill="#b45309" {...ST_THIN} />
      <path d="M 148 100 L 160 100 L 160 90 L 176 100 L 190 100 Q 188 92 174 88 L 154 78 Z" fill="#ec4899" {...ST_THIN} />

      {/* Cushioned try-on bench on left */}
      <rect x="38" y="136" width="96" height="14" rx="6" fill="#0d9488" {...ST} />
      <line x1="50" y1="150" x2="50" y2="166" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="122" y1="150" x2="122" y2="166" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />

      {/* Open shoebox with white tissue paper & fresh sneaker */}
      <polygon points="154,136 206,128 214,138 162,146" fill="#ffffff" {...ST_THIN} />
      <rect x="150" y="138" width="64" height="28" rx="3" fill="#f97316" {...ST} />
      <rect x="146" y="134" width="44" height="8" rx="2" fill="#ea580c" {...ST_THIN} />

      {/* Angled shoe-fitting footstool on right */}
      <polygon points="228,164 274,164 268,154 234,142" fill="#64748b" {...ST} />
      <line x1="236" y1="145" x2="266" y2="156" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'store': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={120} ry={8} />

      {/* Classic friendly neighborhood retail shopfront */}
      <rect x="54" y="26" width="196" height="140" rx="6" fill="#fef3c7" {...ST} />
      <rect x="48" y="20" width="208" height="10" rx="4" fill="#b45309" {...ST} />
      <ScallopAwning x={48} y={32} width={208} height={22} count={7} c1="#ef4444" c2="#ffffff" />

      {/* Wide front display window */}
      <rect x="68" y="68" width="102" height="72" rx="5" fill="#e0f2fe" {...ST} />
      <line x1="74" y1="112" x2="164" y2="112" stroke="#94a3b8" strokeWidth="2.4" />
      <rect x="82" y="92" width="18" height="20" rx="2" fill="#f97316" {...ST_THIN} />
      <rect x="108" y="86" width="20" height="26" rx="2" fill="#3b82f6" {...ST_THIN} />
      <rect x="136" y="94" width="18" height="18" rx="2" fill="#10b981" {...ST_THIN} />
      <line x1="80" y1="74" x2="72" y2="96" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />

      {/* Glass entrance door with shopping-basket welcome plaque */}
      <rect x="184" y="68" width="52" height="98" rx="4" fill="#bae6fd" {...ST} />
      <line x1="210" y1="74" x2="200" y2="86" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="210" y1="74" x2="220" y2="86" stroke="#1e2f47" strokeWidth="1.6" />
      <rect x="196" y="86" width="28" height="18" rx="3" fill="#22c55e" {...ST_THIN} />
      <circle cx="210" cy="95" r="4" fill="#ffffff" />
      <rect x="188" y="116" width="4" height="14" rx="2" fill="#fbbf24" {...ST_THIN} />

      {/* Flanking potted topiary shrubs */}
      {[36, 268].map((px) => (
        <g key={px}>
          <polygon points={`${px - 10},144 ${px + 10},144 ${px + 7},166 ${px - 7},166`} fill="#ea580c" {...ST_THIN} />
          <circle cx={px} cy="134" r="12" fill="#16a34a" {...ST} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'street market': () => (
    <VocabSvgCanvas bg="#f6f9fc">
      {/* Perspective cobblestone street */}
      <polygon points="122,102 182,102 288,184 16,184" fill="#e2e8f0" />
      <line x1="122" y1="102" x2="16" y2="184" stroke="#94a3b8" strokeWidth="2" />
      <line x1="182" y1="102" x2="288" y2="184" stroke="#94a3b8" strokeWidth="2" />

      {/* Overhead string lights & flags */}
      <g className="vv-box vv-anim-wave">
        <path d="M 18 20 Q 152 40 286 20" fill="none" stroke="#334155" strokeWidth="1.8" />
        {[64, 110, 152, 194, 240].map((lx, i) => (
          <circle key={i} cx={lx} cy={i === 2 ? 32 : i === 1 || i === 3 ? 29 : 25} r="4" fill="#fde047" {...ST_THIN} />
        ))}
      </g>

      {/* Mid-ground canopy stalls */}
      <polygon points="88,68 136,68 130,84 82,84" fill="#f59e0b" {...ST_THIN} />
      <rect x="86" y="84" width="44" height="32" fill="#fef3c7" {...ST_THIN} />
      <polygon points="168,68 216,68 222,84 174,84" fill="#0d9488" {...ST_THIN} />
      <rect x="174" y="84" width="44" height="32" fill="#ccfbf1" {...ST_THIN} />

      {/* Foreground Left Stall (Red/White canopy + produce baskets) */}
      <line x1="26" y1="78" x2="26" y2="162" stroke="#78350f" strokeWidth="3" />
      <line x1="104" y1="78" x2="104" y2="152" stroke="#78350f" strokeWidth="3" />
      <ScallopAwning x={20} y={56} width={92} height={18} count={4} c1="#ef4444" c2="#ffffff" />
      <polygon points="22,122 108,116 108,154 22,164" fill="#d97706" {...ST} />
      <circle cx="48" cy="114" r="9" fill="#ef4444" {...ST_THIN} />
      <circle cx="66" cy="113" r="9" fill="#22c55e" {...ST_THIN} />
      <circle cx="84" cy="112" r="9" fill="#fbbf24" {...ST_THIN} />

      {/* Foreground Right Stall (Blue/White canopy + pottery & textiles) */}
      <line x1="200" y1="78" x2="200" y2="152" stroke="#78350f" strokeWidth="3" />
      <line x1="278" y1="78" x2="278" y2="162" stroke="#78350f" strokeWidth="3" />
      <ScallopAwning x={192} y={56} width={92} height={18} count={4} c1="#2563eb" c2="#ffffff" />
      <polygon points="196,116 282,122 282,164 196,154" fill="#b47b4c" {...ST} />
      <ellipse cx="222" cy="108" rx="9" ry="12" fill="#f97316" {...ST_THIN} />
      <ellipse cx="246" cy="110" rx="9" ry="12" fill="#a855f7" {...ST_THIN} />

      {/* Strolling shoppers in center lane */}
      <circle cx="144" cy="106" r="6" fill="#fbd3b4" {...ST_THIN} />
      <path d="M 136 132 L 140 113 L 148 113 L 152 132 Z" fill="#ec4899" {...ST_THIN} />
      <rect x="150" y="122" width="9" height="11" rx="1.5" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'toy store / toy shop': () => (
    <VocabSvgCanvas bg="#fffaf2">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Playful rainbow-awning toy shop window */}
      <rect x="34" y="24" width="236" height="142" rx="12" fill="#ffffff" {...ST} />
      {[
        [34, '#ef4444'],
        [81, '#f59e0b'],
        [128, '#22c55e'],
        [175, '#3b82f6'],
        [222, '#a855f7'],
      ].map(([ax, col], idx) => (
        <path
          key={idx}
          d={`M ${ax} 24 L ${ax + 47} 24 L ${ax + 47} 42 A 23.5 12 0 0 1 ${ax} 42 Z`}
          fill={col}
          {...ST_THIN}
        />
      ))}

      {/* Cuddly brown teddy bear in center */}
      <circle cx="133" cy="74" r="9" fill="#92400e" {...ST} />
      <circle cx="171" cy="74" r="9" fill="#92400e" {...ST} />
      <circle cx="152" cy="88" r="20" fill="#b45309" {...ST} />
      <ellipse cx="152" cy="93" rx="9" ry="7" fill="#fde68a" />
      <circle cx="145" cy="84" r="2.2" fill="#1e2f47" />
      <circle cx="159" cy="84" r="2.2" fill="#1e2f47" />
      <circle cx="152" cy="91" r="2.8" fill="#1e2f47" />
      <ellipse cx="152" cy="128" rx="24" ry="25" fill="#b45309" {...ST} />
      <ellipse cx="152" cy="130" rx="14" ry="15" fill="#fde68a" />
      <polygon points="152,108 142,103 142,113" fill="#ef4444" {...ST_THIN} />
      <polygon points="152,108 162,103 162,113" fill="#ef4444" {...ST_THIN} />
      <circle cx="128" cy="148" r="9" fill="#92400e" {...ST} />
      <circle cx="176" cy="148" r="9" fill="#92400e" {...ST} />

      {/* Left: Toy rocket & numbered wooden blocks (1, 2, 3) */}
      <path d="M 68 62 Q 78 76 78 96 L 58 96 Q 58 76 68 62 Z" fill="#f8fafc" {...ST_THIN} />
      <path d="M 68 62 Q 74 70 75 76 L 61 76 Q 62 70 68 62 Z" fill="#ef4444" {...ST_THIN} />
      <rect x="64" y="106" width="24" height="24" rx="3" fill="#fbbf24" {...ST} />
      <text x="76" y="122" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="800">1</text>
      <rect x="50" y="130" width="24" height="24" rx="3" fill="#3b82f6" {...ST} />
      <text x="62" y="146" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">2</text>
      <rect x="76" y="130" width="24" height="24" rx="3" fill="#ef4444" {...ST} />
      <text x="88" y="146" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">3</text>

      {/* Right: Spinning colorful pinwheel + wooden toy train */}
      <line x1="226" y1="74" x2="226" y2="116" stroke="#78350f" strokeWidth="3" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '226px 74px' }}>
        <polygon points="226,74 226,54 242,64" fill="#ef4444" {...ST_THIN} />
        <polygon points="226,74 246,74 236,90" fill="#fbbf24" {...ST_THIN} />
        <polygon points="226,74 226,94 210,84" fill="#22c55e" {...ST_THIN} />
        <polygon points="226,74 206,74 216,58" fill="#3b82f6" {...ST_THIN} />
        <circle cx="226" cy="74" r="3.5" fill="#ffffff" {...ST_THIN} />
      </g>

      {/* Toy locomotive */}
      <rect x="198" y="128" width="52" height="20" rx="3" fill="#ef4444" {...ST} />
      <rect x="228" y="112" width="22" height="18" rx="2" fill="#2563eb" {...ST} />
      <rect x="204" y="116" width="8" height="12" rx="1" fill="#334155" {...ST_THIN} />
      <circle cx="210" cy="150" r="7" fill="#fbbf24" {...ST} />
      <circle cx="238" cy="150" r="7" fill="#fbbf24" {...ST} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Shopping actions and services (15 terms)
     ======================================================================== */

  'bargain-hunting': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />

      {/* Garment/item rack bar */}
      <line x1="30" y1="36" x2="274" y2="36" stroke="#475569" strokeWidth="4.2" strokeLinecap="round" />

      {/* Four hanging tags: 3 expensive ($$$), 1 glowing bargain ($!) */}
      {[
        { x: 58, label: '$$$', bargain: false },
        { x: 118, label: '$$$', bargain: false },
        { x: 184, label: '$!', bargain: true },
        { x: 244, label: '$$$', bargain: false },
      ].map((t, i) => (
        <g key={i}>
          <line x1={t.x} y1="36" x2={t.x} y2="62" stroke="#64748b" strokeWidth="2" />
          {t.bargain && (
            <circle cx={t.x} cy="96" r="34" fill="none" stroke="#f59e0b" strokeWidth="3" className="vv-box vv-anim-pulse-ring" />
          )}
          <path
            d={`M ${t.x - 20} 72 L ${t.x} 58 L ${t.x + 20} 72 L ${t.x + 20} 126 Q ${t.x + 20} 132 ${t.x + 14} 132 L ${t.x - 14} 132 Q ${t.x - 20} 132 ${t.x - 20} 126 Z`}
            fill={t.bargain ? '#fbbf24' : '#e2e8f0'}
            stroke={t.bargain ? '#b45309' : '#64748b'}
            strokeWidth="2.4"
          />
          <circle cx={t.x} cy="69" r="3" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.5" />
          <text
            x={t.x}
            y="107"
            textAnchor="middle"
            fill={t.bargain ? '#b91c1c' : '#64748b'}
            fontSize={t.bargain ? '21' : '15'}
            fontWeight="800"
          >
            {t.label}
          </text>
        </g>
      ))}

      {/* Animated magnifying glass sweeping across rack to spot the bargain */}
      <g className="vv-box vv-anim-wave">
        <line x1="206" y1="120" x2="238" y2="154" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
        <line x1="206" y1="120" x2="238" y2="154" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <circle cx="184" cy="96" r="32" fill="#bae6fd" fillOpacity="0.32" stroke="#1e2f47" strokeWidth="4.5" />
        <path d="M 164 82 A 22 22 0 0 1 188 72" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      </g>

      <StarFourPoint cx={150} cy={56} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={216} cy={58} r={6} fill="#ef4444" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'buy': () => (
    <VocabSvgCanvas bg="#f2f8fd">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Bright focal aura highlighting the BUYER on the left */}
      <circle cx="86" cy="96" r="54" fill="#dbeafe" />
      <circle cx="86" cy="96" r="54" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 4" />

      {/* Highlighted buyer acquiring the item */}
      <circle cx="76" cy="64" r="16" fill="#fbd3b4" {...ST} />
      <path d="M 60 60 C 60 42 92 42 92 60 Z" fill="#1e293b" {...ST} />
      <circle cx="82" cy="64" r="2" fill="#1e2f47" />
      <path d="M 76 71 Q 82 75 86 71" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 52 84 L 100 84 L 106 138 L 46 138 Z" fill="#2563eb" {...ST} />

      {/* Muted clerk on far right (context only) */}
      <g opacity="0.45">
        <circle cx="238" cy="68" r="14" fill="#fbd3b4" {...ST_THIN} />
        <path d="M 218 86 L 258 86 L 262 138 L 214 138 Z" fill="#94a3b8" {...ST_THIN} />
      </g>

      {/* Counter */}
      <rect x="34" y="138" width="236" height="28" rx="5" fill="#cbd5e1" {...ST} />

      {/* Buyer's cash handed across (subtle lower line) */}
      <rect x="116" y="118" width="28" height="14" rx="2" fill="#86efac" {...ST_THIN} />
      <text x="130" y="128" textAnchor="middle" fill="#14532d" fontSize="10" fontWeight="800">$</text>

      {/* Bold focal action: Shopping bag moving INTO the buyer's hands */}
      <DirectionArrow x1={206} y1={54} x2={122} y2={54} color="#16a34a" width={4} head={10} />
      <g className="vv-box vv-anim-slide-left">
        <path d="M 152 82 A 9 9 0 0 1 170 82" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="142,82 180,82 184,126 138,126" fill="#f43f5e" {...ST} />
        <StarFourPoint cx={161} cy={104} r={7} fill="#fde047" />
      </g>
    </VocabSvgCanvas>
  ),

  'choose': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />

      {/* Spotlight cone on the chosen middle option */}
      <polygon points="152,12 104,154 200,154" fill="#fef08a" opacity="0.45" />

      {/* Left option (unselected) */}
      <rect x="40" y="70" width="58" height="66" rx="10" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
      <TShirtShape cx={69} yBottom={124} w={38} h={38} fill="#a855f7" trim="#6b21a8" />
      <circle cx="69" cy="48" r="9" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />

      {/* Right option (unselected) */}
      <rect x="206" y="70" width="58" height="66" rx="10" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
      <TShirtShape cx={235} yBottom={124} w={38} h={38} fill="#0d9488" trim="#115e59" />
      <circle cx="235" cy="48" r="9" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />

      {/* Center CHOSEN option (glowing frame + green checkmark + pointing hand) */}
      <rect x="114" y="56" width="76" height="82" rx="12" fill="#ffffff" stroke="#16a34a" strokeWidth="3.4" />
      <TShirtShape cx={152} yBottom={124} w={48} h={48} fill="#3b82f6" trim="#1d4ed8" />

      <circle cx="152" cy="34" r="13" fill="#22c55e" {...ST} />
      <path d="M 146 34 L 150 39 L 159 29" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Pointing hand selecting the center item */}
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 148 140 L 148 126 A 4 4 0 0 1 156 126 L 156 138 L 168 140 Q 172 146 168 158 L 142 158 Q 138 148 148 140 Z"
          fill="#fbd3b4"
          {...ST}
        />
        <rect x="141" y="156" width="28" height="12" rx="3" fill="#2563eb" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'delivery': () => (
    <VocabSvgCanvas bg="#f3f8fd">
      {/* Road */}
      <line x1="18" y1="154" x2="286" y2="154" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <line x1="34" y1="162" x2="270" y2="162" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="12 10" />

      {/* Motion speed lines on left */}
      <g className="vv-anim-slide-left">
        <line x1="20" y1="88" x2="48" y2="88" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="14" y1="106" x2="44" y2="106" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="24" y1="124" x2="50" y2="124" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Delivery van carrying parcel */}
      <g className="vv-box vv-anim-float">
        <rect x="56" y="68" width="96" height="70" rx="8" fill="#2563eb" {...ST} />
        <path d="M 152 84 L 184 84 L 198 108 L 198 138 L 152 138 Z" fill="#3b82f6" {...ST} />
        <polygon points="158,90 180,90 190,108 158,108" fill="#bae6fd" {...ST_THIN} />
        <rect x="193" y="118" width="6" height="9" rx="2" fill="#fde047" {...ST_THIN} />
        {/* Cardboard parcel icon on side of van */}
        <rect x="84" y="84" width="38" height="34" rx="4" fill="#fbbf24" {...ST} />
        <line x1="103" y1="84" x2="103" y2="98" stroke="#b45309" strokeWidth="3" />
      </g>

      {/* Spinning van wheels */}
      {[88, 172].map((wx) => (
        <g key={wx} className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: `${wx}px 140px` }}>
          <circle cx={wx} cy="140" r="14" fill="#1e293b" {...ST} />
          <circle cx={wx} cy="140" r="6" fill="#cbd5e1" />
          <line x1={wx - 6} y1="140" x2={wx + 6} y2="140" stroke="#1e2f47" strokeWidth="2" />
          <line x1={wx} y1="134" x2={wx} y2="146" stroke="#1e2f47" strokeWidth="2" />
        </g>
      ))}

      {/* Destination house doorway & map pin on right */}
      <polygon points="224,84 256,58 288,84" fill="#ef4444" {...ST} />
      <rect x="230" y="84" width="52" height="70" fill="#fffbeb" {...ST} />
      <rect x="244" y="106" width="24" height="48" rx="3" fill="#b47b4c" {...ST_THIN} />
      <g className="vv-box vv-anim-bounce">
        <path d="M 256 48 C 244 36 246 20 256 20 C 266 20 268 36 256 48 Z" fill="#ef4444" {...ST_THIN} />
        <circle cx="256" cy="30" r="4" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'exchange': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={110} ry={8} />

      {/* Top item moving left -> right */}
      <path d="M 96 58 Q 152 20 208 58" fill="none" stroke="#2563eb" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="6 5" />
      <polygon points="212,61 200,59 207,50" fill="#2563eb" />
      <g className="vv-box vv-anim-slide-right">
        <rect x="44" y="68" width="54" height="54" rx="10" fill="#ffe4e6" {...ST} />
        <TShirtShape cx={71} yBottom={112} w={36} h={34} fill="#f43f5e" trim="#be123c" />
      </g>

      {/* Bottom item moving right -> left */}
      <path d="M 208 134 Q 152 172 96 134" fill="none" stroke="#16a34a" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="6 5" />
      <polygon points="92,131 104,133 97,142" fill="#16a34a" />
      <g className="vv-box vv-anim-slide-left">
        <rect x="206" y="68" width="54" height="54" rx="10" fill="#dcfce7" {...ST} />
        <TShirtShape cx={233} yBottom={112} w={36} h={34} fill="#10b981" trim="#047857" />
      </g>

      {/* Central rotating exchange medallion */}
      <circle cx="152" cy="96" r="24" fill="#ffffff" {...ST} />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <path d="M 140 90 A 13 13 0 0 1 164 90" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
        <polygon points="166,93 160,86 168,85" fill="#2563eb" />
        <path d="M 164 102 A 13 13 0 0 1 140 102" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
        <polygon points="138,99 144,106 136,107" fill="#16a34a" />
      </g>
    </VocabSvgCanvas>
  ),

  'fit': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={118} ry={7} />

      {/* Left card: Way too baggy (X) */}
      <rect x="20" y="42" width="66" height="114" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="53" cy="68" r="9" fill="#fbd3b4" {...ST_THIN} />
      <path d="M 28 80 L 78 80 L 82 140 L 24 140 Z" fill="#94a3b8" {...ST_THIN} />
      <circle cx="53" cy="42" r="9" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.8" />
      <path d="M 49 38 L 57 46 M 57 38 L 49 46" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />

      {/* Right card: Way too tight (X) */}
      <rect x="218" y="42" width="66" height="114" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="251" cy="68" r="11" fill="#fbd3b4" {...ST_THIN} />
      <rect x="239" y="82" width="24" height="28" rx="4" fill="#94a3b8" {...ST_THIN} />
      <path d="M 239 110 Q 251 124 263 110 L 263 138 L 239 138 Z" fill="#fbd3b4" {...ST_THIN} />
      <line x1="246" y1="92" x2="256" y2="92" stroke="#ef4444" strokeWidth="1.8" />
      <circle cx="251" cy="42" r="9" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.8" />
      <path d="M 247 38 L 255 46 M 255 38 L 247 46" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />

      {/* Center HERO card: Tailored exact fit (Green Checkmark + Sparkles) */}
      <rect x="98" y="22" width="108" height="146" rx="14" fill="#ffffff" stroke="#16a34a" strokeWidth="3.2" />
      <circle cx="152" cy="58" r="14" fill="#fbd3b4" {...ST} />
      <path d="M 138 54 C 138 40 166 40 166 54" fill="#1e293b" {...ST_THIN} />
      <path d="M 147 62 Q 152 66 157 62" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      {/* Tailored blazer fitting shoulders & cuffs cleanly */}
      <path d="M 124 76 L 180 76 L 184 118 L 174 118 L 171 92 L 169 132 L 135 132 L 133 92 L 130 118 L 120 118 Z" fill="#2563eb" {...ST} />
      <polygon points="145,76 152,96 159,76" fill="#ffffff" {...ST_THIN} />
      {/* Tailor alignment dashed guides */}
      <line x1="112" y1="76" x2="192" y2="76" stroke="#16a34a" strokeWidth="1.6" strokeDasharray="3 3" />
      <line x1="114" y1="132" x2="190" y2="132" stroke="#16a34a" strokeWidth="1.6" strokeDasharray="3 3" />

      <circle cx="152" cy="22" r="12" fill="#22c55e" {...ST} />
      <path d="M 147 22 L 151 26 L 158 18" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <StarFourPoint cx={114} cy={52} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={190} cy={52} r={6.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'haggle': () => (
    <VocabSvgCanvas bg="#fcf8f2">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Vendor on left */}
      <circle cx="68" cy="102" r="15" fill="#dfa378" {...ST} />
      <path d="M 52 96 Q 68 82 84 96" fill="#b91c1c" {...ST_THIN} />
      <path d="M 44 120 L 92 120 L 98 158 L 38 158 Z" fill="#d97706" {...ST} />
      <path d="M 88 128 L 114 118" stroke="#1e2f47" strokeWidth="11.4" strokeLinecap="round" />
      <path d="M 88 128 L 114 118" stroke="#d97706" strokeWidth="7" strokeLinecap="round" />
      <circle cx="116" cy="117" r="5.5" fill="#dfa378" {...ST_THIN} />

      {/* Shopper on right */}
      <circle cx="236" cy="102" r="15" fill="#fbd3b4" {...ST} />
      <path d="M 221 98 C 221 82 251 82 251 98" fill="#1e293b" {...ST_THIN} />
      <path d="M 212 120 L 260 120 L 266 158 L 206 158 Z" fill="#2563eb" {...ST} />
      <path d="M 216 128 L 190 118" stroke="#1e2f47" strokeWidth="11.4" strokeLinecap="round" />
      <path d="M 216 128 L 190 118" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" />
      <circle cx="188" cy="117" r="5.5" fill="#fbd3b4" {...ST_THIN} />

      {/* Market counter & brass pot between them */}
      <rect x="86" y="138" width="132" height="28" rx="4" fill="#92400e" {...ST} />
      <ellipse cx="152" cy="126" rx="14" ry="12" fill="#fbbf24" {...ST} />
      <path d="M 146 114 L 158 114 L 155 106 L 149 106 Z" fill="#eab308" {...ST_THIN} />

      {/* Back-and-forth price speech bubbles ($50 up vs $30 down) */}
      <g className="vv-box vv-anim-wave">
        <path
          d="M 46 24 H 120 A 12 12 0 0 1 132 36 V 56 A 12 12 0 0 1 120 68 H 78 L 64 80 L 68 68 H 46 A 12 12 0 0 1 34 56 V 36 A 12 12 0 0 1 46 24 Z"
          fill="#fee2e2"
          stroke="#dc2626"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <text x="74" y="53" textAnchor="middle" fill="#b91c1c" fontSize="20" fontWeight="800">$50</text>
        <DirectionArrow x1={114} y1={56} x2={114} y2={34} color="#dc2626" width={2.8} head={6} />
      </g>

      <g className="vv-box vv-anim-wave-delay">
        <path
          d="M 184 34 H 258 A 12 12 0 0 1 270 46 V 66 A 12 12 0 0 1 258 78 H 236 L 240 90 L 226 78 H 184 A 12 12 0 0 1 172 66 V 46 A 12 12 0 0 1 184 34 Z"
          fill="#dcfce7"
          stroke="#16a34a"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <text x="212" y="63" textAnchor="middle" fill="#15803d" fontSize="20" fontWeight="800">$30</text>
        <DirectionArrow x1={252} y1={44} x2={252} y2={66} color="#16a34a" width={2.8} head={6} />
      </g>

      {/* Negotiation spark in middle */}
      <polyline points="148,38 156,52 146,56 155,70" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'online shopping': () => (
    <VocabSvgCanvas bg="#f2f7fd">
      <GroundShadow cx={148} cy={170} rx={118} ry={8} />

      {/* Open laptop displaying e-commerce store */}
      <rect x="52" y="28" width="184" height="120" rx="10" fill="#1e293b" {...ST} />
      <rect x="60" y="36" width="168" height="104" rx="5" fill="#ffffff" />
      <rect x="60" y="36" width="168" height="16" rx="4" fill="#e2e8f0" />
      <circle cx="69" cy="44" r="2.5" fill="#ef4444" />
      <circle cx="77" cy="44" r="2.5" fill="#fbbf24" />
      <circle cx="85" cy="44" r="2.5" fill="#22c55e" />

      {/* Mini cart icon in browser header */}
      <circle cx="214" cy="44" r="6" fill="#f97316" />
      <text x="214" y="47.5" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="800">1</text>

      {/* Product grid cards on screen */}
      <rect x="70" y="60" width="46" height="50" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.6" />
      <TShirtShape cx={93} yBottom={100} w={28} h={28} fill="#3b82f6" trim="#1d4ed8" />

      <rect x="122" y="60" width="46" height="50" rx="5" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.6" />
      <path d="M 132 96 L 158 96 Q 158 88 148 86 L 140 80 L 132 82 Z" fill="#ef4444" {...ST_THIN} />

      {/* Checkout button + click ripple + cursor */}
      <rect x="122" y="118" width="58" height="15" rx="7" fill="#16a34a" />
      <circle cx="164" cy="126" r="12" fill="none" stroke="#22c55e" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <polygon points="164,124 164,139 169,135 174,142 177,140 172,133 177,132" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />

      {/* Laptop keyboard base */}
      <polygon points="36,148 252,148 264,160 24,160" fill="#cbd5e1" {...ST} />

      {/* Floating 3D parcel popping out from the online store */}
      <g className="vv-box vv-anim-float">
        <polygon points="236,54 274,68 236,82 198,68" fill="#fbbf24" {...ST} />
        <polygon points="198,68 236,82 236,114 198,100" fill="#d97706" {...ST} />
        <polygon points="274,68 236,82 236,114 274,100" fill="#b45309" {...ST} />
        <line x1="217" y1="61" x2="255" y2="75" stroke="#fef3c7" strokeWidth="4" />
      </g>
    </VocabSvgCanvas>
  ),

  'pickup': () => (
    <VocabSvgCanvas bg="#f3f8fc">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Order pickup counter & smart parcel lockers on left */}
      <rect x="30" y="54" width="68" height="110" rx="6" fill="#dbeafe" {...ST} />
      {[64, 92, 120].map((ly) => (
        <g key={ly}>
          <rect x="38" y={ly} width="24" height="22" rx="3" fill="#93c5fd" {...ST_THIN} />
          <rect x="66" y={ly} width="24" height="22" rx="3" fill={ly === 92 ? '#fde047' : '#93c5fd'} {...ST_THIN} />
        </g>
      ))}

      {/* Overhead pickup sign (box + upward lift arrow icon, zero text) */}
      <rect x="108" y="20" width="76" height="34" rx="8" fill="#285bcc" {...ST} />
      <rect x="126" y="30" width="18" height="15" rx="2" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
      <DirectionArrow x1={158} y1={46} x2={158} y2={28} color="#ffffff" width={2.8} head={6} />

      {/* Counter & sealed parcel being lifted for customer */}
      <rect x="98" y="132" width="106" height="32" rx="4" fill="#cbd5e1" {...ST} />
      <g className="vv-box vv-anim-slide-up">
        <rect x="124" y="88" width="46" height="38" rx="4" fill="#d97706" {...ST} />
        <rect x="142" y="88" width="10" height="16" fill="#fef3c7" />
        <rect x="132" y="110" width="18" height="9" rx="1" fill="#ffffff" />
      </g>

      {/* Customer on right showing order-ready green checkmark on smartphone */}
      <circle cx="240" cy="68" r="15" fill="#fbd3b4" {...ST} />
      <path d="M 225 63 C 225 48 255 48 255 63" fill="#78350f" {...ST_THIN} />
      <path d="M 216 88 L 264 88 L 268 164 L 212 164 Z" fill="#0d9488" {...ST} />
      {/* Connected arm & hand holding smartphone */}
      <path d="M 222 104 L 208 112" stroke="#1e2f47" strokeWidth="12.4" strokeLinecap="round" />
      <path d="M 222 104 L 208 112" stroke="#0d9488" strokeWidth="8" strokeLinecap="round" />
      <rect x="192" y="84" width="22" height="36" rx="4" fill="#1e293b" {...ST} />
      <rect x="195" y="89" width="16" height="26" rx="2" fill="#dcfce7" />
      <path d="M 199 102 L 202 106 L 208 98" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="211" cy="112" r="5.5" fill="#fbd3b4" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'sell': () => (
    <VocabSvgCanvas bg="#fdf9f2">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Bright warm focal aura highlighting the SELLER & cash register on the left */}
      <circle cx="92" cy="96" r="58" fill="#fef3c7" />
      <circle cx="92" cy="96" r="58" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4" />

      {/* Stocked shelf behind seller */}
      <rect x="22" y="42" width="36" height="84" rx="4" fill="#e2e8f0" {...ST_THIN} />
      <rect x="28" y="52" width="24" height="16" rx="2" fill="#3b82f6" {...ST_THIN} />
      <rect x="28" y="78" width="24" height="16" rx="2" fill="#f97316" {...ST_THIN} />

      {/* Highlighted seller in green apron */}
      <circle cx="84" cy="58" r="15" fill="#fbd3b4" {...ST} />
      <path d="M 69 53 C 69 38 99 38 99 53" fill="#78350f" {...ST_THIN} />
      <path d="M 79 64 Q 84 68 89 64" fill="none" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      <path d="M 62 76 L 106 76 L 110 134 L 58 134 Z" fill="#ffffff" {...ST} />
      <rect x="68" y="80" width="32" height="54" rx="3" fill="#16a34a" {...ST_THIN} />

      {/* Cash register receiving revenue */}
      <rect x="112" y="102" width="44" height="32" rx="4" fill="#334155" {...ST} />
      <rect x="118" y="90" width="24" height="12" rx="2" fill="#dcfce7" {...ST_THIN} />
      <text x="130" y="99" textAnchor="middle" fill="#15803d" fontSize="9.5" fontWeight="800">+$</text>

      {/* Counter & muted customer on far right */}
      <rect x="30" y="134" width="244" height="30" rx="5" fill="#b47b4c" {...ST} />
      <g opacity="0.42">
        <circle cx="244" cy="68" r="14" fill="#fbd3b4" {...ST_THIN} />
        <path d="M 224 86 L 264 86 L 268 134 L 220 134 Z" fill="#94a3b8" {...ST_THIN} />
      </g>

      {/* Product handed out + green banknotes flowing INTO seller's register */}
      <rect x="180" y="106" width="30" height="28" rx="3" fill="#60a5fa" {...ST_THIN} />
      <DirectionArrow x1={214} y1={66} x2={144} y2={66} color="#16a34a" width={4} head={10} />
      <g className="vv-box vv-anim-slide-left">
        <rect x="164" y="74" width="36" height="18" rx="3" fill="#22c55e" {...ST} />
        <text x="182" y="87" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">$</text>
      </g>
    </VocabSvgCanvas>
  ),

  'shop around': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Winding comparison trail connecting 3 different shops */}
      <path
        d="M 68 96 Q 152 44 236 96 Q 214 148 152 148"
        fill="none"
        stroke="#64748b"
        strokeWidth="2.8"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />

      {/* Shop 1 (top-left: expensive $35) */}
      <rect x="26" y="34" width="76" height="58" rx="6" fill="#ffffff" {...ST} />
      <ScallopAwning x={24} y={30} width={80} height={14} count={4} c1="#ef4444" c2="#ffffff" />
      <rect x="44" y="54" width="40" height="24" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.8" />
      <text x="64" y="71" textAnchor="middle" fill="#b91c1c" fontSize="14" fontWeight="800">$35</text>

      {/* Shop 2 (top-right: medium $28) */}
      <rect x="202" y="34" width="76" height="58" rx="6" fill="#ffffff" {...ST} />
      <ScallopAwning x={200} y={30} width={80} height={14} count={4} c1="#8b5cf6" c2="#ffffff" />
      <rect x="220" y="54" width="40" height="24" rx="4" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.8" />
      <text x="240" y="71" textAnchor="middle" fill="#5b21b6" fontSize="14" fontWeight="800">$28</text>

      {/* Shop 3 (bottom-center: best price $15 + gold star!) */}
      <rect x="110" y="102" width="84" height="66" rx="8" fill="#ffffff" stroke="#16a34a" strokeWidth="3" />
      <ScallopAwning x={106} y={98} width={92} height={15} count={4} c1="#16a34a" c2="#ffffff" />
      <rect x="128" y="124" width="48" height="28" rx="5" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <text x="152" y="143" textAnchor="middle" fill="#15803d" fontSize="16" fontWeight="800">$15</text>
      <StarFourPoint cx={194} cy={92} r={8} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Comparing shopper marker moving between shops */}
      <g className="vv-box vv-anim-wave">
        <circle cx="152" cy="64" r="14" fill="#2563eb" {...ST} />
        <text x="152" y="69" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">?</text>
      </g>
    </VocabSvgCanvas>
  ),

  'shopping': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Gleaming wire shopping cart brimming with goods */}
      <path d="M 34 62 L 52 62 L 68 134 L 154 134" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="28" y="58" width="14" height="8" rx="4" fill="#ef4444" {...ST_THIN} />

      {/* Groceries inside cart */}
      <ellipse cx="86" cy="76" rx="10" ry="20" transform="rotate(-18 86 76)" fill="#f59e0b" {...ST_THIN} />
      <rect x="98" y="62" width="26" height="34" rx="3" fill="#3b82f6" {...ST_THIN} />
      <circle cx="138" cy="78" r="13" fill="#22c55e" {...ST_THIN} />

      {/* Wire basket trapezoid */}
      <polygon points="56,82 164,82 152,126 66,126" fill="#ffffff" fillOpacity="0.55" {...ST} />
      <line x1="60" y1="96" x2="160" y2="96" stroke="#64748b" strokeWidth="1.8" />
      <line x1="63" y1="110" x2="156" y2="110" stroke="#64748b" strokeWidth="1.8" />
      {[82, 106, 130].map((vx) => (
        <line key={vx} x1={vx} y1="82" x2={vx} y2="126" stroke="#64748b" strokeWidth="1.8" />
      ))}
      <circle cx="76" cy="148" r="9" fill="#1e293b" {...ST} />
      <circle cx="144" cy="148" r="9" fill="#1e293b" {...ST} />

      {/* Joyful cluster of colorful paper shopping bags on right */}
      <g className="vv-box vv-anim-float">
        {/* Tall royal-blue bag */}
        <path d="M 192 64 A 11 11 0 0 1 214 64" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="178,64 228,64 232,148 174,148" fill="#2563eb" {...ST} />
        {/* Coral-pink bag */}
        <path d="M 232 82 A 10 10 0 0 1 252 82" fill="none" stroke="#1e2f47" strokeWidth="2.4" />
        <polygon points="218,82 266,82 270,156 214,156" fill="#f43f5e" {...ST} />
        {/* Sunny amber front mini bag */}
        <path d="M 196 102 A 8 8 0 0 1 212 102" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
        <polygon points="184,102 224,102 228,158 180,158" fill="#fbbf24" {...ST} />
      </g>

      <StarFourPoint cx={172} cy={42} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'try on': () => (
    <VocabSvgCanvas bg="#f5f8fc">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {/* Full-length standing cheval mirror on left */}
      <line x1="50" y1="158" x2="130" y2="158" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="88" x2="54" y2="158" stroke="#78350f" strokeWidth="3.5" />
      <line x1="120" y1="88" x2="126" y2="158" stroke="#78350f" strokeWidth="3.5" />
      <rect x="60" y="24" width="60" height="122" rx="28" fill="#e0f2fe" stroke="#92400e" strokeWidth="4.5" />
      {/* Reflection silhouette inside mirror */}
      <circle cx="90" cy="64" r="10" fill="#fbd3b4" opacity="0.65" />
      <path d="M 74 78 L 106 78 L 109 116 L 71 116 Z" fill="#f43f5e" opacity="0.65" />
      <line x1="72" y1="42" x2="104" y2="96" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.75" />

      {/* Shopper trying on new coral-and-gold jacket in front of mirror */}
      <g className="vv-box vv-anim-float">
        <circle cx="186" cy="54" r="15" fill="#fbd3b4" {...ST} />
        <path d="M 171 50 C 171 34 201 34 201 50" fill="#1e293b" {...ST_THIN} />
        <circle cx="179" cy="54" r="1.9" fill="#1e2f47" />
        <path d="M 178 61 Q 183 65 188 61" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
        {/* White tee underneath + bright coral jacket being slipped on */}
        <rect x="172" y="72" width="28" height="46" rx="3" fill="#ffffff" {...ST_THIN} />
        <path d="M 158 72 L 178 72 L 176 122 L 154 122 L 148 98 Z" fill="#f43f5e" {...ST} />
        <path d="M 194 72 L 214 72 L 224 98 L 218 122 L 196 122 Z" fill="#f43f5e" {...ST} />
        <rect x="172" y="118" width="28" height="40" rx="3" fill="#334155" {...ST} />
        {/* Price tag still dangling on sleeve */}
        <line x1="220" y1="104" x2="228" y2="114" stroke="#1e2f47" strokeWidth="1.6" />
        <rect x="224" y="114" width="14" height="18" rx="2" fill="#fde047" {...ST_THIN} />
      </g>

      {/* Empty wooden hanger swinging on wall hook behind */}
      <circle cx="256" cy="42" r="3.5" fill="#475569" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '256px 42px' }}>
        <path d="M 256 42 L 256 52 M 236 66 L 256 52 L 276 66 Z" fill="none" stroke="#b45309" strokeWidth="2.8" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'want': () => (
    <VocabSvgCanvas bg="#fdf6f9">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Bright boutique showcase window on right */}
      <rect x="168" y="34" width="110" height="132" rx="10" fill="#fffbeb" {...ST} />
      <rect x="196" y="122" width="54" height="44" rx="3" fill="#e2e8f0" {...ST_THIN} />
      {/* Desirable gleaming red & gold wireless headphones on velvet stand */}
      <path d="M 204 106 A 19 20 0 0 1 242 106" fill="none" stroke="#1e2f47" strokeWidth="9.8" strokeLinecap="round" />
      <path d="M 204 106 A 19 20 0 0 1 242 106" fill="none" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
      <rect x="198" y="100" width="10" height="18" rx="5" fill="#fbbf24" {...ST} />
      <rect x="238" y="100" width="10" height="18" rx="5" fill="#fbbf24" {...ST} />
      <StarFourPoint cx={223} cy={66} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />

      {/* Person gazing eagerly through the glass */}
      <circle cx="80" cy="100" r="16" fill="#fbd3b4" {...ST} />
      <path d="M 64 96 C 64 78 96 78 96 96" fill="#1e293b" {...ST_THIN} />
      <circle cx="88" cy="99" r="2.2" fill="#1e2f47" />
      <circle cx="85" cy="105" r="3" fill="#fca5a5" opacity="0.7" />
      <path d="M 84 108 Q 90 112 93 107" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 58 118 L 102 118 L 108 166 L 52 166 Z" fill="#3b82f6" {...ST} />
      {/* Connected sleeve + clasped wishing hands */}
      <path d="M 94 134 L 108 124" stroke="#1e2f47" strokeWidth="12.4" strokeLinecap="round" />
      <path d="M 94 134 L 108 124" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" />
      <circle cx="110" cy="122" r="6.5" fill="#fbd3b4" {...ST_THIN} />

      {/* Dreamy cloud thought-bubble with pulsing pink heart */}
      <circle cx="96" cy="76" r="3.5" fill="#ffffff" {...ST_THIN} />
      <circle cx="104" cy="66" r="5" fill="#ffffff" {...ST_THIN} />
      <path
        d="M 88 54 C 74 54 72 34 86 32 C 90 18 112 18 118 28 C 132 24 142 42 128 52 C 130 60 112 62 104 56 Z"
        fill="#ffffff"
        {...ST}
      />
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 106 49 C 93 40 95 27 102 27 C 105 27 106 30 106 32 C 106 30 107 27 110 27 C 117 27 119 40 106 49 Z"
          fill="#ec4899"
          stroke="#be123c"
          strokeWidth="1.8"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'return': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Store shelf & service counter on left */}
      <rect x="28" y="38" width="58" height="94" rx="6" fill="#dbeafe" {...ST} />
      <line x1="34" y1="70" x2="80" y2="70" stroke="#60a5fa" strokeWidth="2.4" />
      <line x1="34" y1="102" x2="80" y2="102" stroke="#60a5fa" strokeWidth="2.4" />
      <rect x="40" y="48" width="34" height="20" rx="3" fill="#93c5fd" {...ST_THIN} />

      <rect x="28" y="132" width="248" height="32" rx="5" fill="#cbd5e1" {...ST} />

      {/* Customer on right pushing opened product box + receipt BACK to store */}
      <circle cx="242" cy="72" r="15" fill="#fbd3b4" {...ST} />
      <path d="M 227 67 C 227 52 257 52 257 67" fill="#78350f" {...ST_THIN} />
      <path d="M 218 92 L 266 92 L 270 132 L 214 132 Z" fill="#64748b" {...ST} />

      {/* Bold curved U-turn return arrow */}
      <path
        d="M 176 38 L 206 38 A 20 20 0 0 1 206 78 L 106 78"
        fill="none"
        stroke="#ef4444"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <polyline points="116,70 104,78 116,86" fill="none" stroke="#ef4444" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Returned open box + receipt sliding back left */}
      <g className="vv-box vv-anim-slide-left">
        <polygon points="134,104 122,94 146,94 152,104" fill="#e2b487" {...ST_THIN} />
        <polygon points="180,104 192,94 168,94 162,104" fill="#e2b487" {...ST_THIN} />
        <rect x="134" y="104" width="46" height="28" rx="3" fill="#d97706" {...ST} />
        <rect x="142" y="98" width="30" height="8" rx="2" fill="#3b82f6" {...ST_THIN} />
        {/* Receipt tucked on box */}
        <rect x="168" y="96" width="14" height="20" fill="#ffffff" {...ST_THIN} />
        <line x1="171" y1="102" x2="179" y2="102" stroke="#94a3b8" strokeWidth="1.4" />
        <line x1="171" y1="107" x2="179" y2="107" stroke="#94a3b8" strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Prices, deals, and budgets (10 terms)
     ======================================================================== */

  'fifty percent off': () => (
    <VocabSvgCanvas bg="#fdf6f6">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />

      {/* Visual half-split circle: exact 50% kept (green) & 50% removed (dashed) */}
      <path d="M 96 48 A 48 48 0 0 0 96 144 Z" fill="#22c55e" {...ST} />
      <path d="M 104 48 A 48 48 0 0 1 104 144 Z" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="5 4" />
      <line x1="100" y1="36" x2="100" y2="156" stroke="#1e2f47" strokeWidth="2.4" strokeDasharray="4 4" />

      {/* Swinging bright red -50% hang tag on right */}
      <circle cx="218" cy="24" r="4" fill="#475569" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '218px 24px' }}>
        <line x1="218" y1="24" x2="218" y2="44" stroke="#1e2f47" strokeWidth="2.2" />
        <path
          d="M 174 60 L 218 40 L 262 60 L 262 146 Q 262 154 254 154 L 182 154 Q 174 154 174 146 Z"
          fill="#ef4444"
          {...ST}
        />
        <circle cx="218" cy="54" r="4.5" fill="#ffffff" {...ST_THIN} />
        <text x="218" y="96" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900">-50%</text>
        <rect x="186" y="108" width="64" height="34" rx="6" fill="#ffffff" />
        <text x="203" y="130" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="700">$40</text>
        <line x1="191" y1="126" x2="215" y2="122" stroke="#ef4444" strokeWidth="2.2" />
        <text x="235" y="130" textAnchor="middle" fill="#16a34a" fontSize="15" fontWeight="900">$20</text>
      </g>
    </VocabSvgCanvas>
  ),

  'good deal': () => (
    <VocabSvgCanvas bg="#f4fbf6">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />

      {/* Brass balance scale: huge bundle of goods outweighs 1 tiny coin! */}
      <rect x="122" y="156" width="60" height="10" rx="4" fill="#b45309" {...ST} />
      <line x1="152" y1="54" x2="152" y2="156" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
      <line x1="78" y1="82" x2="226" y2="56" stroke="#1e2f47" strokeWidth="3.6" strokeLinecap="round" />

      {/* Left pan (heavy with great value!) */}
      <line x1="78" y1="82" x2="58" y2="126" stroke="#64748b" strokeWidth="1.8" />
      <line x1="78" y1="82" x2="98" y2="126" stroke="#64748b" strokeWidth="1.8" />
      <rect x="52" y="96" width="26" height="30" rx="3" fill="#3b82f6" {...ST_THIN} />
      <rect x="74" y="102" width="28" height="24" rx="3" fill="#f43f5e" {...ST_THIN} />
      <line x1="88" y1="102" x2="88" y2="126" stroke="#fde047" strokeWidth="3" />
      <path d="M 46 126 L 110 126 A 32 12 0 0 1 46 126 Z" fill="#fbbf24" {...ST} />

      {/* Right pan (super light cost: 1 tiny $ coin) */}
      <line x1="226" y1="56" x2="208" y2="96" stroke="#64748b" strokeWidth="1.8" />
      <line x1="226" y1="56" x2="244" y2="96" stroke="#64748b" strokeWidth="1.8" />
      <circle cx="226" cy="88" r="9" fill="#fde047" {...ST_THIN} />
      <text x="226" y="92" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="800">$</text>
      <path d="M 200 96 L 252 96 A 26 10 0 0 1 200 96 Z" fill="#fbbf24" {...ST} />

      {/* Bouncing green seal of approval */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="152" cy="34" r="16" fill="#22c55e" {...ST} />
        <path d="M 145 34 L 150 39 L 160 28" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <StarFourPoint cx={48} cy={78} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={112} cy={88} r={6} fill="#22c55e" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'on a tight budget': () => (
    <VocabSvgCanvas bg="#fcf8f3">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />

      {/* Two modest coins peeking out top of squeezed wallet */}
      <circle cx="104" cy="44" r="11" fill="#f59e0b" {...ST} />
      <text x="104" y="48" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="800">$1</text>
      <circle cx="128" cy="48" r="10" fill="#fbbf24" {...ST} />
      <text x="128" y="52" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800">$1</text>

      {/* Leather wallet pinched tightly into hourglass by a buckled belt! */}
      <g className="vv-box vv-anim-shiver">
        <path
          d="M 64 56 Q 116 50 168 56 Q 150 104 148 106 Q 152 110 168 156 Q 116 162 64 156 Q 82 110 84 106 Q 82 104 64 56 Z"
          fill="#b45309"
          {...ST}
        />
        {/* Tight cinched dark leather belt & gold buckle */}
        <rect x="74" y="96" width="84" height="18" rx="4" fill="#1e293b" {...ST} />
        <rect x="104" y="93" width="22" height="24" rx="4" fill="none" stroke="#fbbf24" strokeWidth="4" />
        <line x1="115" y1="105" x2="126" y2="105" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Careful coin-counting notepad on right */}
      <rect x="196" y="42" width="76" height="114" rx="6" fill="#ffffff" {...ST} />
      <rect x="196" y="42" width="76" height="18" rx="6" fill="#3b82f6" />
      {[74, 98, 122].map((ry, idx) => (
        <g key={ry}>
          <line x1="208" y1={ry} x2="244" y2={ry} stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
          <text x="258" y={ry + 4} textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">${idx + 1}</text>
        </g>
      ))}
      <line x1="206" y1="136" x2="264" y2="136" stroke="#1e2f47" strokeWidth="1.8" />
      <text x="254" y="150" textAnchor="middle" fill="#dc2626" fontSize="12" fontWeight="800">$6</text>
    </VocabSvgCanvas>
  ),

  'overpriced': () => (
    <VocabSvgCanvas bg="#fdf5f5">
      <GroundShadow cx={152} cy={170} rx={116} ry={8} />

      {/* Tiny, ordinary single apple on a small saucer */}
      <ellipse cx="76" cy="150" rx="28" ry="6" fill="#e2e8f0" {...ST} />
      <circle cx="76" cy="136" r="13" fill="#ef4444" {...ST} />
      <path d="M 76 123 Q 82 117 86 121" fill="none" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />

      {/* String tying tiny apple to a GIANT sky-high $999! price tag */}
      <path d="M 88 132 Q 116 128 138 78" fill="none" stroke="#78350f" strokeWidth="2" strokeDasharray="4 3" />

      <path
        d="M 134 52 L 194 24 L 254 52 L 254 154 Q 254 162 246 162 L 142 162 Q 134 162 134 154 Z"
        fill="#dc2626"
        {...ST}
      />
      <circle cx="194" cy="44" r="5" fill="#ffffff" {...ST_THIN} />
      <rect x="148" y="66" width="92" height="52" rx="6" fill="#ffffff" />
      <text x="194" y="102" textAnchor="middle" fill="#b91c1c" fontSize="27" fontWeight="900">$999!</text>

      {/* Sky-high upward inflation arrows */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={52} y1={96} x2={52} y2={38} color="#ef4444" width={3.6} head={9} />
        <DirectionArrow x1={96} y1={84} x2={96} y2={28} color="#f97316" width={3.6} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  'percentages': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={118} ry={7} />

      {/* Bold % emblem circle on left */}
      <circle cx="72" cy="96" r="40" fill="#285bcc" {...ST} />
      <circle cx="59" cy="83" r="7" fill="none" stroke="#ffffff" strokeWidth="4" />
      <circle cx="85" cy="109" r="7" fill="none" stroke="#ffffff" strokeWidth="4" />
      <line x1="87" y1="79" x2="57" y2="113" stroke="#fde047" strokeWidth="4.5" strokeLinecap="round" />

      {/* Three segmented percentage bars: 25%, 50%, 75% */}
      {[
        { x: 132, pct: 0.25, label: '25%', col: '#38bdf8', anim: false },
        { x: 184, pct: 0.5, label: '50%', col: '#10b981', anim: false },
        { x: 236, pct: 0.75, label: '75%', col: '#f59e0b', anim: true },
      ].map((b, i) => {
        const barH = 92
        const fillH = barH * b.pct
        return (
          <g key={i}>
            <rect x={b.x} y="34" width="38" height={barH} rx="8" fill="#e2e8f0" {...ST} />
            <rect
              x={b.x + 3}
              y={34 + barH - fillH}
              width="32"
              height={fillH - 3}
              rx="6"
              fill={b.col}
              className={b.anim ? 'vv-box vv-anim-grow' : undefined}
            />
            <text x={b.x + 19} y="148" textAnchor="middle" fill="#1e2f47" fontSize="14" fontWeight="800">
              {b.label}
            </text>
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  'rip-off': () => (
    <VocabSvgCanvas bg="#fef6f4">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Left: Shoddy broken "fake gold" item falling apart with sprung coil */}
      <rect x="34" y="96" width="66" height="58" rx="6" fill="#94a3b8" {...ST} />
      {/* Peeling fake gold foil corner */}
      <polygon points="34,96 86,96 64,124 34,132" fill="#fbbf24" {...ST_THIN} />
      <polyline points="54,114 64,126 58,138 70,148" fill="none" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Loose broken spring popping out top */}
      <path d="M 66 96 C 56 86 78 82 66 74 C 56 66 78 62 68 52" fill="none" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      {/* Warning triangle (!) */}
      <polygon points="68,22 84,48 52,48" fill="#fde047" {...ST} />
      <text x="68" y="44" textAnchor="middle" fill="#1e2f47" fontSize="15" fontWeight="900">!</text>

      {/* Center: Emptied upside-down customer wallet */}
      <rect x="122" y="68" width="52" height="38" rx="6" transform="rotate(14 148 87)" fill="#b45309" {...ST} />

      {/* Right: Giant horseshoe magnet vacuuming all the customer's cash away */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="172" y="80" width="28" height="15" rx="2" fill="#22c55e" {...ST_THIN} />
        <text x="186" y="91" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">$</text>
        <circle cx="192" cy="112" r="8" fill="#fbbf24" {...ST_THIN} />
        <text x="192" y="116" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="800">$</text>
      </g>

      <path
        d="M 228 68 L 254 68 A 26 26 0 0 1 254 120 L 228 120 L 228 106 L 252 106 A 12 12 0 0 0 252 82 L 228 82 Z"
        fill="#ef4444"
        {...ST}
      />
      <rect x="220" y="68" width="12" height="14" fill="#cbd5e1" {...ST_THIN} />
      <rect x="220" y="106" width="12" height="14" fill="#cbd5e1" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'slash prices': () => (
    <VocabSvgCanvas bg="#f3f8fe">
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />

      {/* High price tag ($80) sliced diagonally into 2 separating halves! */}
      {/* Top-left half */}
      <g transform="translate(-5, -5)">
        <polygon points="88,42 178,42 178,66 88,128" fill="#fecaca" {...ST} />
        <circle cx="104" cy="56" r="4" fill="#ffffff" {...ST_THIN} />
        <text x="128" y="86" textAnchor="middle" fill="#b91c1c" fontSize="24" fontWeight="900">$80</text>
      </g>

      {/* Bottom-right half */}
      <g transform="translate(6, 6)">
        <polygon points="182,70 182,136 92,136" fill="#fca5a5" {...ST} />
      </g>

      {/* Bright green new low price badge revealed */}
      <rect x="190" y="104" width="76" height="46" rx="10" fill="#22c55e" {...ST} />
      <text x="228" y="135" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900">$25</text>

      {/* Dynamic diagonal slash streak + chopping shears */}
      <line x1="68" y1="146" x2="224" y2="34" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-chop" style={{ transformOrigin: '214px 48px' }}>
        <polygon points="214,48 164,74 170,82" fill="#cbd5e1" {...ST_THIN} />
        <polygon points="214,48 172,90 180,95" fill="#94a3b8" {...ST_THIN} />
        <circle cx="226" cy="40" r="9" fill="none" stroke="#ef4444" strokeWidth="4" />
        <circle cx="232" cy="54" r="9" fill="none" stroke="#ef4444" strokeWidth="4" />
      </g>
      <StarFourPoint cx={146} cy={90} r={8} fill="#fde047" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'discount': () => (
    <VocabSvgCanvas bg="#fffbf2">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Perforated golden coupon voucher with -20% */}
      <path
        d="M 34 52 L 198 52 L 198 84 A 12 12 0 0 0 198 108 L 198 140 L 34 140 L 34 108 A 12 12 0 0 0 34 84 Z"
        fill="#fbbf24"
        {...ST}
      />
      <rect x="46" y="62" width="104" height="68" rx="6" fill="#fffbeb" stroke="#d97706" strokeWidth="1.8" />
      <line x1="164" y1="56" x2="164" y2="136" stroke="#92400e" strokeWidth="2.2" strokeDasharray="5 4" />
      <text x="98" y="106" textAnchor="middle" fill="#b91c1c" fontSize="28" fontWeight="900">-20%</text>

      {/* Right side: $50 crossed out -> bouncing arrow -> $40 */}
      <rect x="218" y="38" width="58" height="32" rx="7" fill="#e2e8f0" {...ST_THIN} />
      <text x="247" y="59" textAnchor="middle" fill="#64748b" fontSize="16" fontWeight="800">$50</text>
      <line x1="226" y1="62" x2="268" y2="46" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />

      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={247} y1={78} x2={247} y2={106} color="#16a34a" width={4} head={9} />
      </g>

      <rect x="214" y="114" width="66" height="38" rx="9" fill="#22c55e" {...ST} />
      <text x="247" y="139" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="900">$40</text>
    </VocabSvgCanvas>
  ),

  'price': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />

      {/* Boxed item in background right */}
      <rect x="164" y="54" width="96" height="96" rx="10" fill="#dbeafe" {...ST} />
      <line x1="212" y1="54" x2="212" y2="150" stroke="#3b82f6" strokeWidth="6" />
      <line x1="164" y1="102" x2="260" y2="102" stroke="#3b82f6" strokeWidth="6" />

      {/* Looped string connecting tag to box */}
      <path d="M 102 58 C 92 26 154 28 176 58" fill="none" stroke="#92400e" strokeWidth="2.6" strokeLinecap="round" />

      {/* Crisp archetypal angled hang tag displaying $24 + barcode */}
      <g transform="rotate(-12 126 102)">
        <path
          d="M 78 66 L 126 42 L 174 66 L 174 154 Q 174 162 166 162 L 86 162 Q 78 162 78 154 Z"
          fill="#ffffff"
          {...ST}
        />
        <path d="M 78 66 L 126 42 L 174 66 L 174 82 L 78 82 Z" fill="#285bcc" {...ST} />
        <circle cx="126" cy="58" r="5.5" fill="#f4f8fd" stroke="#fbbf24" strokeWidth="2.6" />
        <text x="126" y="118" textAnchor="middle" fill="#1e2f47" fontSize="30" fontWeight="900">$24</text>
        {/* Barcode bars */}
        {[94, 100, 104, 111, 116, 123, 128, 135, 141, 146, 153, 158].map((bx, i) => (
          <line
            key={bx}
            x1={bx}
            y1="132"
            x2={bx}
            y2="150"
            stroke="#1e2f47"
            strokeWidth={i % 3 === 0 ? 2.6 : 1.4}
          />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'sale': () => (
    <VocabSvgCanvas bg="#fff6f5">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Festive red & gold pennant flags (zero English letters!) */}
      <line x1="20" y1="22" x2="284" y2="22" stroke="#1e2f47" strokeWidth="2.2" />
      {[36, 76, 116, 156, 196, 236].map((px, i) => (
        <polygon key={px} points={`${px},22 ${px + 30},22 ${px + 15},44`} fill={i % 2 === 0 ? '#ef4444' : '#fbbf24'} {...ST_THIN} />
      ))}

      {/* Megaphone announcing promotions with pulsing sound rings */}
      <g transform="rotate(-16 74 108)">
        <polygon points="38,104 98,78 98,130 38,116" fill="#ef4444" {...ST} />
        <rect x="28" y="102" width="12" height="16" rx="3" fill="#fbbf24" {...ST_THIN} />
        <rect x="48" y="118" width="12" height="24" rx="4" fill="#1e293b" {...ST_THIN} />
      </g>
      <circle cx="118" cy="88" r="18" fill="none" stroke="#f97316" strokeWidth="2.8" className="vv-box vv-anim-pulse-ring" />

      {/* Promotional garment rack loaded with bright % discount tags */}
      <line x1="142" y1="58" x2="270" y2="58" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1="150" y1="58" x2="150" y2="162" stroke="#475569" strokeWidth="3.5" />
      <line x1="262" y1="58" x2="262" y2="162" stroke="#475569" strokeWidth="3.5" />

      <TShirtShape cx={182} yBottom={136} w={46} h={52} fill="#3b82f6" trim="#1d4ed8" />
      <TShirtShape cx={232} yBottom={136} w={46} h={52} fill="#f43f5e" trim="#be123c" />

      {/* Swinging yellow & red % badges */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '182px 72px' }}>
        <rect x="164" y="88" width="36" height="24" rx="4" fill="#fde047" {...ST_THIN} />
        <text x="182" y="105" textAnchor="middle" fill="#b91c1c" fontSize="13" fontWeight="900">-30%</text>
      </g>
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '232px 72px' }}>
        <rect x="214" y="88" width="36" height="24" rx="4" fill="#fde047" {...ST_THIN} />
        <text x="232" y="105" textAnchor="middle" fill="#b91c1c" fontSize="13" fontWeight="900">-50%</text>
      </g>
      <StarFourPoint cx={128} cy={58} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Paying and checkout (7 terms)
     ======================================================================== */

  'bank': () => (
    <VocabSvgCanvas bg="#f2f6fb">
      <GroundShadow cx={152} cy={172} rx={124} ry={7} />

      {/* Classical stone bank building with columns, pediment & vault/ATM */}
      <rect x="58" y="68" width="164" height="80" fill="#e2e8f0" {...ST} />

      {/* Circular steel vault / bronze doors in center */}
      <circle cx="140" cy="110" r="24" fill="#94a3b8" {...ST} />
      <circle cx="140" cy="110" r="16" fill="#cbd5e1" {...ST_THIN} />
      <line x1="130" y1="110" x2="150" y2="110" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="140" y1="100" x2="140" y2="120" stroke="#1e2f47" strokeWidth="2.4" />

      {/* Four fluted stone columns */}
      {[70, 102, 166, 198].map((cx) => (
        <g key={cx}>
          <rect x={cx - 7} y="70" width="14" height="78" fill="#f8fafc" {...ST} />
          <rect x={cx - 10} y="66" width="20" height="6" rx="2" fill="#ffffff" {...ST_THIN} />
          <rect x={cx - 10} y="142" width="20" height="6" rx="2" fill="#ffffff" {...ST_THIN} />
        </g>
      ))}

      {/* Triangular pediment with gold $ medallion */}
      <rect x="48" y="60" width="184" height="8" rx="2" fill="#cbd5e1" {...ST} />
      <polygon points="44,60 140,18 236,60" fill="#f1f5f9" {...ST} />
      <circle cx="140" cy="43" r="12" fill="#fbbf24" {...ST_THIN} />
      <text x="140" y="48" textAnchor="middle" fill="#1e2f47" fontSize="15" fontWeight="900">$</text>

      {/* Stepped granite foundation */}
      <rect x="48" y="148" width="184" height="8" rx="2" fill="#cbd5e1" {...ST} />
      <rect x="38" y="156" width="204" height="10" rx="2" fill="#94a3b8" {...ST} />

      {/* ATM kiosk built into right wing */}
      <rect x="230" y="92" width="42" height="74" rx="5" fill="#2563eb" {...ST} />
      <rect x="237" y="102" width="28" height="20" rx="3" fill="#bae6fd" {...ST_THIN} />
      <line x1="239" y1="132" x2="263" y2="132" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'card': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-card`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />

      {/* Secondary angled card behind */}
      <g transform="rotate(-9 152 96)">
        <rect x="64" y="42" width="180" height="110" rx="14" fill="#0f766e" {...ST} />
        <rect x="64" y="62" width="180" height="20" fill="#1e293b" />
      </g>

      {/* Front payment card with EMV gold chip, NFC waves & network circles */}
      <rect x="58" y="48" width="188" height="114" rx="14" fill={`url(#${uid}-card)`} {...ST} />
      <polygon points="154,48 246,48 246,120" fill="#ffffff" opacity="0.12" />

      {/* Gold EMV smart chip */}
      <rect x="78" y="80" width="34" height="26" rx="5" fill="#fbbf24" {...ST_THIN} />
      <line x1="78" y1="93" x2="112" y2="93" stroke="#92400e" strokeWidth="1.4" />
      <line x1="95" y1="80" x2="95" y2="106" stroke="#92400e" strokeWidth="1.4" />

      {/* Contactless NFC arcs */}
      <path d="M 124 89 A 7 7 0 0 1 124 99" fill="none" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 129 85 A 12 12 0 0 1 129 103" fill="none" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />

      {/* Embossed number blocks */}
      {[78, 114, 150, 186].map((nx) => (
        <rect key={nx} x={nx} y="120" width="26" height="6" rx="3" fill="#dbeafe" opacity="0.85" />
      ))}
      <rect x="78" y="138" width="44" height="6" rx="3" fill="#93c5fd" opacity="0.7" />

      {/* Overlapping coral & gold payment network rings */}
      <circle cx="204" cy="140" r="11" fill="#ef4444" opacity="0.92" />
      <circle cx="218" cy="140" r="11" fill="#f59e0b" opacity="0.88" />
    </VocabSvgCanvas>
  ),

  'cash': () => (
    <VocabSvgCanvas bg="#f2faf5">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />

      {/* Fanned stack of crisp green banknotes with currency strap */}
      {[
        { rot: -14, fill: '#15803d' },
        { rot: -6, fill: '#16a34a' },
        { rot: 2, fill: '#22c55e' },
      ].map((b, idx) => (
        <g key={idx} transform={`rotate(${b.rot} 122 104)`}>
          <rect x="44" y="64" width="152" height="78" rx="7" fill={b.fill} {...ST} />
          <rect x="52" y="72" width="136" height="62" rx="4" fill="#dcfce7" fillOpacity="0.24" stroke="#bbf7d0" strokeWidth="1.5" />
          <ellipse cx="120" cy="103" rx="20" ry="24" fill="#bbf7d0" {...ST_THIN} />
          <text x="120" y="111" textAnchor="middle" fill="#14532d" fontSize="24" fontWeight="900">$</text>
          <text x="64" y="86" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">20</text>
          <text x="176" y="128" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">20</text>
        </g>
      ))}
      {/* Paper currency band */}
      <rect x="138" y="62" width="22" height="82" rx="2" transform="rotate(2 122 104)" fill="#fef3c7" {...ST} />

      {/* Stacks of milled gold & silver coins */}
      {[150, 142, 134, 126, 118].map((cy, i) => (
        <g key={cy}>
          <ellipse cx="216" cy={cy} rx="18" ry="6.5" fill={i === 4 ? '#fde047' : '#f59e0b'} {...ST_THIN} />
        </g>
      ))}
      {[152, 144, 136].map((cy, i) => (
        <ellipse key={cy} cx="252" cy={cy} rx="15" ry="5.5" fill={i === 2 ? '#f8fafc' : '#cbd5e1'} {...ST_THIN} />
      ))}
      <circle cx="192" cy="146" r="14" fill="#fbbf24" {...ST} />
      <text x="192" y="151" textAnchor="middle" fill="#78350f" fontSize="16" fontWeight="900">$</text>
    </VocabSvgCanvas>
  ),

  'checkout': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={122} ry={8} />

      {/* Cashier behind touchscreen POS register on right */}
      <circle cx="242" cy="54" r="14" fill="#fbd3b4" {...ST} />
      <path d="M 228 49 C 228 36 256 36 256 49" fill="#1e293b" {...ST_THIN} />
      <path d="M 220 72 L 264 72 L 268 122 L 216 122 Z" fill="#0d9488" {...ST} />

      {/* POS touchscreen terminal */}
      <rect x="194" y="68" width="44" height="36" rx="5" fill="#1e293b" {...ST} />
      <rect x="199" y="73" width="34" height="26" rx="3" fill="#dcfce7" />
      <text x="216" y="91" textAnchor="middle" fill="#15803d" fontSize="13" fontWeight="900">$18</text>
      <line x1="216" y1="104" x2="216" y2="122" stroke="#334155" strokeWidth="6" />

      {/* Motorized black checkout conveyor belt + groceries moving right */}
      <rect x="24" y="122" width="256" height="44" rx="6" fill="#cbd5e1" {...ST} />
      <rect x="28" y="118" width="166" height="14" rx="7" fill="#334155" {...ST} />

      <g className="vv-box vv-anim-slide-right">
        {/* Milk carton */}
        <polygon points="56,88 68,78 80,88" fill="#60a5fa" {...ST_THIN} />
        <rect x="56" y="88" width="24" height="30" rx="2" fill="#eff6ff" {...ST} />
        {/* Red apple */}
        <circle cx="100" cy="108" r="10" fill="#ef4444" {...ST} />
        {/* Cereal box */}
        <rect x="122" y="82" width="26" height="36" rx="3" fill="#f59e0b" {...ST} />
      </g>

      {/* Barcode laser scanner beam */}
      <rect x="158" y="114" width="28" height="6" rx="2" fill="#94a3b8" {...ST_THIN} />
      <polygon points="172,114 152,80 192,80" fill="#ef4444" opacity="0.18" />
      <line x1="154" y1="96" x2="190" y2="96" stroke="#ef4444" strokeWidth="2.4" className="vv-anim-scan" />
    </VocabSvgCanvas>
  ),

  'pay': () => (
    <VocabSvgCanvas bg="#f2f9f8">
      <GroundShadow cx={148} cy={170} rx={110} ry={8} />

      {/* Wireless POS payment terminal on left */}
      <rect x="46" y="34" width="88" height="130" rx="12" fill="#334155" {...ST} />
      <rect x="56" y="46" width="68" height="50" rx="6" fill="#dcfce7" {...ST_THIN} />
      <circle cx="90" cy="64" r="10" fill="#22c55e" />
      <path d="M 85 64 L 89 68 L 96 60" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="90" y="90" textAnchor="middle" fill="#15803d" fontSize="13" fontWeight="900">$12</text>

      {/* Terminal keypad buttons */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={60 + c * 22}
            y={106 + r * 15}
            width="16"
            height="10"
            rx="2"
            fill={r === 2 && c === 2 ? '#22c55e' : '#94a3b8'}
          />
        )),
      )}

      {/* Expanding contactless payment wave ring */}
      <circle cx="146" cy="76" r="22" fill="none" stroke="#10b981" strokeWidth="3" className="vv-box vv-anim-pulse-ring" />

      {/* Hand with crisp cuffed sleeve tapping payment card onto reader */}
      <g className="vv-box vv-anim-wave">
        <rect x="148" y="54" width="76" height="48" rx="8" transform="rotate(-10 186 78)" fill="#2563eb" {...ST} />
        <rect x="158" y="70" width="14" height="11" rx="2" transform="rotate(-10 186 78)" fill="#fbbf24" />
        <path
          d="M 206 78 Q 228 72 246 84 L 264 92 L 254 122 L 218 110 Q 204 102 206 78 Z"
          fill="#fbd3b4"
          {...ST}
        />
        <polygon points="256,88 265,91 255,123 246,120" fill="#ffffff" {...ST_THIN} />
        <polygon points="264,88 314,104 304,140 254,124" fill="#1e3a8a" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  'receipt': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={176} rx={84} ry={6} />

      {/* Thermal POS printer slot at top */}
      <rect x="74" y="16" width="156" height="28" rx="8" fill="#1e293b" {...ST} />
      <rect x="88" y="34" width="128" height="6" rx="3" fill="#0f172a" />
      <circle cx="214" cy="27" r="3.5" fill="#22c55e" />

      {/* Serrated white paper receipt emerging downward */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 96 36 L 208 36 L 208 166 L 200 160 L 192 166 L 184 160 L 176 166 L 168 160 L 160 166 L 152 160 L 144 166 L 136 160 L 128 166 L 120 160 L 112 166 L 104 160 L 96 166 Z"
          fill="#ffffff"
          {...ST}
        />

        {/* Itemized lines & prices */}
        {[54, 68, 82, 96].map((ry, i) => (
          <g key={ry}>
            <line x1="108" y1={ry} x2={156 - (i % 2) * 12} y2={ry} stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="180" y1={ry} x2="196" y2={ry} stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        ))}

        <line x1="106" y1="110" x2="198" y2="110" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="4 3" />

        {/* Highlighted total bar */}
        <rect x="106" y="116" width="92" height="18" rx="4" fill="#fef3c7" />
        <text x="116" y="129" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="900">$</text>
        <text x="184" y="129" textAnchor="middle" fill="#1e2f47" fontSize="13" fontWeight="900">24</text>

        {/* Bottom barcode */}
        {[114, 120, 124, 131, 136, 143, 149, 154, 161, 167, 173, 180, 186, 190].map((bx, i) => (
          <line key={bx} x1={bx} y1="140" x2={bx} y2="154" stroke="#1e2f47" strokeWidth={i % 3 === 0 ? 2.4 : 1.3} />
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  'refund': () => (
    <VocabSvgCanvas bg="#f2faf5">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Store register & stamped receipt on left */}
      <rect x="28" y="88" width="68" height="62" rx="6" fill="#334155" {...ST} />
      <rect x="38" y="64" width="38" height="28" rx="3" fill="#ffffff" {...ST_THIN} />
      <path d="M 48 78 L 54 83 L 66 72" fill="none" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="34" y="128" width="56" height="14" rx="3" fill="#94a3b8" {...ST_THIN} />

      {/* Circular reverse-arrow $ refund badge at top */}
      <circle cx="152" cy="42" r="20" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
      <path d="M 163 36 A 12 12 0 1 0 164 48" fill="none" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="164,30 166,39 157,37" fill="#16a34a" />
      <text x="152" y="47" textAnchor="middle" fill="#15803d" fontSize="15" fontWeight="900">$</text>

      {/* Money flying BACK from store register into customer's open wallet on right */}
      <DirectionArrow x1={106} y1="88" x2={192} y2="88" color="#16a34a" width={4} head={10} />
      <g className="vv-box vv-anim-slide-right">
        <rect x="120" y="102" width="42" height="22" rx="3" fill="#22c55e" {...ST} />
        <text x="141" y="118" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">$</text>
        <circle cx="174" cy="124" r="9.5" fill="#fbbf24" {...ST_THIN} />
        <text x="174" y="128" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="900">$</text>
      </g>

      {/* Customer's open brown leather wallet receiving the refund */}
      <rect x="202" y="84" width="70" height="66" rx="10" fill="#92400e" {...ST} />
      <rect x="208" y="96" width="64" height="54" rx="8" fill="#b45309" {...ST} />
      <rect x="248" y="114" width="26" height="16" rx="5" fill="#d97706" {...ST_THIN} />
      <circle cx="256" cy="122" r="3" fill="#fde047" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 4: Clothing and fitting (3 terms)
     ======================================================================== */

  'color': () => (
    <VocabSvgCanvas bg="#f7f9fc">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Garment rail displaying identical shirts in a 5-color rainbow spectrum */}
      <line x1="26" y1="34" x2="222" y2="34" stroke="#475569" strokeWidth="4" strokeLinecap="round" />

      {[
        { cx: 58, fill: '#ef4444', trim: '#b91c1c' },
        { cx: 92, fill: '#f59e0b', trim: '#b45309' },
        { cx: 126, fill: '#10b981', trim: '#047857' },
        { cx: 160, fill: '#3b82f6', trim: '#1d4ed8' },
        { cx: 194, fill: '#8b5cf6', trim: '#5b21b6' },
      ].map((s, i) => (
        <g key={i}>
          <path d={`M ${s.cx} 34 L ${s.cx} 48`} stroke="#475569" strokeWidth="2.2" />
          <TShirtShape cx={s.cx} yBottom={128} w={50} h={64} fill={s.fill} trim={s.trim} />
        </g>
      ))}

      {/* Circular 6-segment color wheel / swatch ring at bottom-right */}
      <g transform="translate(242, 126)">
        <path d="M 0 0 L 0 -32 A 32 32 0 0 1 27.7 -16 Z" fill="#ef4444" {...ST_THIN} />
        <path d="M 0 0 L 27.7 -16 A 32 32 0 0 1 27.7 16 Z" fill="#fbbf24" {...ST_THIN} />
        <path d="M 0 0 L 27.7 16 A 32 32 0 0 1 0 32 Z" fill="#22c55e" {...ST_THIN} />
        <path d="M 0 0 L 0 32 A 32 32 0 0 1 -27.7 16 Z" fill="#06b6d4" {...ST_THIN} />
        <path d="M 0 0 L -27.7 16 A 32 32 0 0 1 -27.7 -16 Z" fill="#3b82f6" {...ST_THIN} />
        <path d="M 0 0 L -27.7 -16 A 32 32 0 0 1 0 -32 Z" fill="#a855f7" {...ST_THIN} />
        <circle cx="0" cy="0" r="8" fill="#ffffff" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'fitting room': () => (
    <VocabSvgCanvas bg="#f5f8fc">
      <GroundShadow cx={152} cy={172} rx={104} ry={7} />

      {/* Dressing room stall frame */}
      <rect x="66" y="18" width="172" height="150" rx="6" fill="#fef3c7" {...ST} />

      {/* Interior mirror & wall hanger hook inside open half */}
      <rect x="80" y="38" width="62" height="104" rx="6" fill="#bae6fd" {...ST} />
      <line x1="92" y1="50" x2="128" y2="96" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <line x1="92" y1="64" x2="112" y2="90" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

      {/* Small dressing bench inside */}
      <rect x="80" y="148" width="54" height="10" rx="3" fill="#b47b4c" {...ST_THIN} />

      {/* Overhead chrome curtain rod + rings */}
      <line x1="62" y1="28" x2="242" y2="28" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      {[146, 166, 186, 206, 226].map((rx) => (
        <circle key={rx} cx={rx} cy="28" r="3.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      ))}

      {/* Pleated teal privacy curtain drawn halfway across, shoes peeking underneath */}
      <path d="M 176 156 L 194 156 Q 194 149 184 149 L 176 149 Z" fill="#ef4444" {...ST_THIN} />
      <path d="M 198 156 L 216 156 Q 216 149 206 149 L 198 149 Z" fill="#ef4444" {...ST_THIN} />

      <path
        d="M 140 31 L 232 31 L 232 146 Q 220 151 212 145 Q 202 151 192 145 Q 182 151 172 145 Q 162 151 152 145 Q 145 149 140 146 Z"
        fill="#0d9488"
        {...ST}
      />
      {[158, 178, 198, 216].map((px) => (
        <line key={px} x1={px} y1="34" x2={px} y2="144" stroke="#115e59" strokeWidth="2" strokeLinecap="round" />
      ))}
    </VocabSvgCanvas>
  ),

  'size': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={122} ry={7} />

      {/* Three graduated t-shirts (Small -> Medium -> Large) on shared baseline */}
      <TShirtShape cx={58} yBottom={134} w={42} h={42} fill="#60a5fa" trim="#2563eb" dots={1} />
      <TShirtShape cx={136} yBottom={134} w={58} h={60} fill="#3b82f6" trim="#1d4ed8" dots={2} />
      <TShirtShape cx={226} yBottom={134} w={76} h={82} fill="#2563eb" trim="#1e3a8a" dots={3} />

      {/* Vertical dimension arrows next to Large shirt */}
      <line x1="276" y1="52" x2="276" y2="134" stroke="#ef4444" strokeWidth="2.2" />
      <polyline points="272,58 276,52 280,58" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
      <polyline points="272,128 276,134 280,128" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />

      {/* Yellow tailor's measuring tape across bottom */}
      <rect x="28" y="146" width="248" height="18" rx="3" fill="#facc15" {...ST} />
      <rect x="28" y="146" width="8" height="18" rx="1" fill="#cbd5e1" {...ST_THIN} />
      <rect x="268" y="146" width="8" height="18" rx="1" fill="#cbd5e1" {...ST_THIN} />
      {Array.from({ length: 19 }, (_, i) => {
        const tx = 44 + i * 12
        const tall = i % 2 === 0
        return (
          <line
            key={tx}
            x1={tx}
            y1="146"
            x2={tx}
            y2={tall ? 156 : 152}
            stroke="#1e2f47"
            strokeWidth={tall ? 1.8 : 1.3}
          />
        )
      })}
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
