import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 05: Describing things: facts (55 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   Zero alphabetic English recall leaks; 100% distinct geometric vectors.
   ========================================================================== */

/* Shared helper: Pantone-style angled swatch card (used with distinct scenes) */
function SwatchCard({
  x = 34,
  y = 32,
  w = 88,
  h = 118,
  rot = -5,
  color = '#ef4444',
  shine = 'rgba(255,255,255,0.28)',
  border = '#1e2f47',
  badge = null,
}) {
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      <rect x={x + 3} y={y + 5} width={w} height={h} rx="12" fill="#0f172a" opacity="0.1" />
      <rect x={x} y={y} width={w} height={h} rx="12" fill="#ffffff" stroke={border} strokeWidth="2.4" />
      <rect x={x + 7} y={y + 7} width={w - 14} height={h - 36} rx="7" fill={color} stroke={border} strokeWidth="1.8" />
      <path
        d={`M ${x + 13} ${y + 24} Q ${x + 28} ${y + 13} ${x + 48} ${y + 15}`}
        stroke={shine}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <line x1={x + 12} y1={y + h - 18} x2={x + 46} y2={y + h - 18} stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <circle cx={x + w - 16} cy={y + h - 16} r="5" fill={color} stroke={border} strokeWidth="1.5" />
      {badge}
    </g>
  )
}

/* Shared helper: Vertical 3-shade comparison strip with focal arrow */
function ShadeScale({ x = 24, y = 36, colors = ['#bbf7d0', '#16a34a', '#14532d'], activeIndex = 1, arrowColor = '#f59e0b' }) {
  return (
    <g>
      <rect x={x} y={y} width="34" height="120" rx="9" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      {colors.map((c, idx) => {
        const cy = y + 8 + idx * 36
        const active = idx === activeIndex
        return (
          <g key={idx}>
            <rect
              x={active ? x + 3 : x + 6}
              y={active ? cy - 2 : cy}
              width={active ? 28 : 22}
              height={active ? 34 : 30}
              rx="6"
              fill={c}
              stroke={active ? '#1e2f47' : '#94a3b8'}
              strokeWidth={active ? 2.6 : 1.4}
            />
            {active && (
              <DirectionArrow
                x1={x - 16}
                y1={cy + 15}
                x2={x + 1}
                y2={cy + 15}
                color={arrowColor}
                width={3}
                head={6.5}
              />
            )}
          </g>
        )
      })}
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Colors (14 terms)
     ======================================================================== */

  black: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      <GroundShadow cx={162} cy={166} rx={98} ry={8} />
      <ShadeScale x={28} y={36} colors={['#ffffff', '#94a3b8', '#0f172a']} activeIndex={2} arrowColor="#ef4444" />
      <SwatchCard x={78} y={30} w={86} h={118} rot={-4} color="#0f172a" shine="rgba(255,255,255,0.34)" />
      {/* Squeezable paint tube extruding glossy jet-black pigment */}
      <g transform="rotate(-24 226 78)">
        <rect x="198" y="48" width="66" height="34" rx="6" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="208" y="48" width="24" height="34" fill="#0f172a" />
        <rect x="258" y="46" width="8" height="38" rx="2" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 198 58 L 186 62 L 186 68 L 198 72 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      </g>
      {/* Glossy jet-black paint pool & brushstroke */}
      <path
        d="M 178 96 Q 170 118 186 130 Q 168 140 176 154 Q 206 164 248 150 Q 272 140 260 124 Q 238 116 206 122 Q 190 112 178 96 Z"
        fill="#0f172a"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M 190 140 Q 214 148 242 138" stroke="#64748b" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <circle cx="182" cy="108" r="3" fill="#ffffff" opacity="0.85" />
    </VocabSvgCanvas>
  ),

  blue: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={164} cy={168} rx={96} ry={8} />
      <ShadeScale x={28} y={36} colors={['#bae6fd', '#2563eb', '#172554']} activeIndex={1} arrowColor="#f59e0b" />
      {/* Canvas board with bold royal-blue roller stripe */}
      <rect x="80" y="26" width="138" height="132" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="98" y="26" width="66" height="114" fill="#2563eb" />
      <path d="M 98 140 Q 112 150 122 138 Q 134 152 146 139 Q 156 148 164 136 L 164 26 L 98 26 Z" fill="#2563eb" />
      <line x1="108" y1="38" x2="108" y2="122" stroke="#93c5fd" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
      {/* Dripping blue droplet */}
      <path
        d="M 134 144 Q 139 152 134 156 Q 129 152 134 144 Z"
        fill="#2563eb"
        className="vv-box vv-anim-drip"
      />
      {/* Paint roller */}
      <rect x="92" y="88" width="78" height="24" rx="10" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="102" y1="95" x2="156" y2="95" stroke="#dbeafe" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M 170 100 L 186 100 L 186 122 L 222 122 L 236 136"
        fill="none"
        stroke="#475569"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="rotate(42 248 148)">
        <rect x="234" y="138" width="38" height="15" rx="7" fill="#f97316" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
    </VocabSvgCanvas>
  ),

  brown: () => (
    <VocabSvgCanvas bg="#faf5ef">
      <GroundShadow cx={154} cy={166} rx={104} ry={8} />
      <SwatchCard
        x={32}
        y={30}
        w={88}
        h={118}
        rot={-5}
        color="#854d0e"
        shine="rgba(254,243,199,0.32)"
        badge={
          <path
            d="M 52 72 Q 76 58 100 72 M 54 86 Q 76 74 98 86"
            stroke="#a16207"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        }
      />
      {/* Open pot of rich chestnut-brown pigment */}
      <ellipse cx="186" cy="146" rx="40" ry="10" fill="#78350f" opacity="0.22" />
      <rect x="150" y="92" width="72" height="54" rx="10" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="150" y="108" width="72" height="24" fill="#854d0e" />
      <ellipse cx="186" cy="92" rx="36" ry="11" fill="#451a03" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="186" cy="93" rx="29" ry="7" fill="#92400e" />
      {/* Sweeping brown brushstroke & angled bristle brush */}
      <path
        d="M 192 88 C 216 66 252 70 268 104 C 276 122 256 138 238 128 C 228 122 232 104 214 96"
        fill="#854d0e"
        stroke="#1e2f47"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <g transform="rotate(-32 214 58)">
        <rect x="206" y="18" width="13" height="54" rx="6" fill="#d97706" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="205" y="68" width="15" height="12" rx="2" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 205 80 L 220 80 L 223 98 Q 212.5 104 202 98 Z" fill="#78350f" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'cream (color)': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={167} rx={106} ry={8} />
      {/* Triple swatch comparison: pure white vs CREAM (focal) vs bright yellow */}
      {/* Left: Pure stark white swatch */}
      <g transform="rotate(-14 74 104)">
        <rect x="40" y="48" width="66" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        <rect x="47" y="55" width="52" height="72" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
      </g>
      {/* Right: Vivid lemon yellow swatch */}
      <g transform="rotate(14 176 104)">
        <rect x="142" y="48" width="66" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        <rect x="149" y="55" width="52" height="72" rx="6" fill="#facc15" stroke="#ca8a04" strokeWidth="1.6" />
      </g>
      {/* Center elevated focal swatch: Warm buttery CREAM (#fdf2d0) */}
      <g>
        <rect x="92" y="34" width="72" height="114" rx="11" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
        <rect x="99" y="41" width="58" height="80" rx="6" fill="#fdf2d0" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 107 55 Q 124 47 144 53" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="147" cy="134" r="5" fill="#fdf2d0" stroke="#1e2f47" strokeWidth="1.6" />
        <line x1="104" y1="134" x2="132" y2="134" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
      </g>
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={128} y1={16} x2={128} y2={31} color="#ea580c" width={3.2} head={7} />
      </g>
      {/* Cream pigment brush & smooth creamy ribbon swirl on right */}
      <path
        d="M 214 128 Q 238 112 264 126 Q 282 136 266 150 Q 242 160 218 146 Z"
        fill="#fdf2d0"
        stroke="#1e2f47"
        strokeWidth="2.2"
      />
      <g transform="rotate(24 252 78)">
        <rect x="246" y="34" width="11" height="52" rx="5" fill="#7c3aed" stroke="#1e2f47" strokeWidth="2.1" />
        <rect x="245" y="82" width="13" height="10" rx="2" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.9" />
        <path d="M 245 92 L 258 92 L 261 112 Q 251.5 118 242 112 Z" fill="#fdf2d0" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'dark green': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={166} cy={166} rx={96} ry={8} />
      <ShadeScale x={28} y={36} colors={['#bbf7d0', '#22c55e', '#14532d']} activeIndex={2} arrowColor="#ea580c" />
      <SwatchCard
        x={80}
        y={32}
        w={84}
        h={116}
        rot={-3}
        color="#14532d"
        shine="rgba(187,247,208,0.3)"
        badge={<polygon points="122,62 108,88 136,88" fill="#166534" stroke="#bbf7d0" strokeWidth="1.5" strokeLinejoin="round" />}
      />
      {/* Deep forest-green paint tin + dripping wide brush */}
      <rect x="184" y="88" width="78" height="68" rx="9" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 184 102 L 262 102 L 262 132 L 184 132 Z" fill="#14532d" />
      <ellipse cx="223" cy="88" rx="39" ry="10" fill="#14532d" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Glossy dark-green rim drip */}
      <path d="M 202 96 L 202 114 A 4 4 0 0 0 210 114 L 210 97 Z" fill="#14532d" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Brush lifting dark green paint */}
      <g className="vv-box vv-anim-float">
        <rect x="216" y="20" width="14" height="32" rx="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="208" y="50" width="30" height="10" rx="2" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 208 60 L 238 60 L 238 78 L 208 78 Z" fill="#14532d" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 223 80 Q 228 87 223 91 Q 218 87 223 80 Z" fill="#14532d" className="vv-box vv-anim-drip" />
      </g>
    </VocabSvgCanvas>
  ),

  gray: () => (
    <VocabSvgCanvas bg="#f4f7fb">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} />
      {/* Left: White blob + Right: Black blob mixing into central GRAY swatch & pool */}
      <circle cx="54" cy="54" r="22" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="250" cy="54" r="22" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 46 44 A 12 12 0 0 1 60 40" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 242 44 A 12 12 0 0 1 256 40" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      <DirectionArrow x1={80} y1={62} x2={112} y2={78} color="#475569" width={2.8} head={7} />
      <DirectionArrow x1={224} y1={62} x2={192} y2={78} color="#475569" width={2.8} head={7} />
      {/* Central neutral slate-gray swatch card */}
      <rect x="108" y="34" width="88" height="106" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="116" y="42" width="72" height="72" rx="7" fill="#64748b" stroke="#1e2f47" strokeWidth="2" />
      <path d="M 124 54 Q 144 46 168 52" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="174" cy="127" r="5" fill="#64748b" stroke="#1e2f47" strokeWidth="1.6" />
      <line x1="120" y1="127" x2="154" y2="127" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
      {/* Palette knife spreading smooth gray paint ribbon below */}
      <path
        d="M 74 152 Q 116 138 156 152 T 230 148"
        stroke="#64748b"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 74 152 Q 116 138 156 152 T 230 148"
        stroke="#94a3b8"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  green: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={164} cy={167} rx={98} ry={8} />
      <ShadeScale x={28} y={36} colors={['#bbf7d0', '#16a34a', '#14532d']} activeIndex={1} arrowColor="#f59e0b" />
      {/* Wooden artist palette with vibrant emerald-green pigment pool */}
      <path
        d="M 86 98 C 82 54 128 32 178 40 C 224 48 258 80 250 120 C 244 150 206 160 176 146 C 162 140 164 122 148 122 C 132 122 128 144 108 140 C 90 136 88 116 86 98 Z"
        fill="#f3d5a5"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      <circle cx="114" cy="114" r="10" fill="#f0fdf4" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Big vibrant green paint pool in center */}
      <path
        d="M 136 78 C 136 58 176 54 192 70 C 208 86 198 112 172 112 C 146 112 136 96 136 78 Z"
        fill="#16a34a"
        stroke="#1e2f47"
        strokeWidth="2.2"
      />
      <path d="M 148 72 Q 164 64 180 72" stroke="#86efac" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="218" cy="96" r="11" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="206" cy="128" r="9" fill="#4ade80" stroke="#1e2f47" strokeWidth="2" />
      {/* Artist brush painting green stroke */}
      <g transform="rotate(34 226 52)">
        <rect x="220" y="10" width="11" height="54" rx="5" fill="#b45309" stroke="#1e2f47" strokeWidth="2.1" />
        <rect x="219" y="60" width="13" height="10" rx="2" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.9" />
        <path d="M 219 70 L 232 70 L 228 88 Q 225.5 92 223 88 Z" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'navy blue': () => (
    <VocabSvgCanvas bg="#eef2ff">
      <GroundShadow cx={166} cy={166} rx={96} ry={8} />
      <ShadeScale x={28} y={36} colors={['#7dd3fc', '#2563eb', '#172554']} activeIndex={2} arrowColor="#f59e0b" />
      {/* Deep midnight navy swatch card */}
      <SwatchCard
        x={80}
        y={32}
        w={86}
        h={116}
        rot={-3}
        color="#172554"
        shine="rgba(147,197,253,0.28)"
        badge={
          <g>
            {/* Subtle golden nautical anchor motif indicating "navy" */}
            <circle cx="123" cy="64" r="4" fill="none" stroke="#fbbf24" strokeWidth="2" />
            <line x1="123" y1="68" x2="123" y2="88" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="115" y1="74" x2="131" y2="74" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
            <path d="M 113 82 A 10 10 0 0 0 133 82" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        }
      />
      {/* Deep navy dye bottle & wide swatch stroke */}
      <rect x="190" y="72" width="66" height="80" rx="12" fill="#172554" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="208" y="54" width="30" height="20" rx="4" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="200" y="96" width="46" height="32" rx="5" fill="#fef3c7" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="208" y="104" width="30" height="16" rx="3" fill="#172554" />
      <line x1="198" y1="82" x2="198" y2="140" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
    </VocabSvgCanvas>
  ),

  'orange (color)': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={158} cy={166} rx={102} ry={8} />
      {/* Color mixing: Red + Yellow -> vibrant Tangerine ORANGE swatch */}
      <circle cx="52" cy="60" r="20" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
      <circle cx="52" cy="124" r="20" fill="#facc15" stroke="#1e2f47" strokeWidth="2.3" />
      <DirectionArrow x1={76} y1={68} x2={106} y2={84} color="#ea580c" width={2.8} head={7} />
      <DirectionArrow x1={76} y1={116} x2={106} y2={100} color="#ea580c" width={2.8} head={7} />
      {/* Bold Pantone swatch card in vivid orange (#f97316) */}
      <SwatchCard x={116} y={30} w={92} h={122} rot={2} color="#f97316" shine="rgba(255,255,255,0.38)" />
      {/* Wet orange paint splash & brush on right */}
      <path
        d="M 222 112 Q 246 96 268 114 Q 282 128 264 144 Q 240 156 222 136 Z"
        fill="#f97316"
        stroke="#1e2f47"
        strokeWidth="2.2"
      />
      <g transform="rotate(28 254 68)">
        <rect x="248" y="24" width="11" height="52" rx="5" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.1" />
        <rect x="247" y="72" width="13" height="10" rx="2" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="1.9" />
        <path d="M 247 82 L 260 82 L 263 102 Q 253.5 108 244 102 Z" fill="#f97316" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'pale green': () => (
    <VocabSvgCanvas bg="#f7fee7">
      <GroundShadow cx={166} cy={166} rx={96} ry={8} />
      {/* Top chip (#bbf7d0 pale celadon/mint) is active! */}
      <ShadeScale x={28} y={36} colors={['#bbf7d0', '#22c55e', '#14532d']} activeIndex={0} arrowColor="#ea580c" />
      {/* White + green droplets blending into soft airy pale-green watercolor wash */}
      <SwatchCard x={82} y={32} w={86} h={116} rot={-2} color="#bbf7d0" shine="rgba(255,255,255,0.68)" />
      {/* Porcelain watercolor well mixing white + green into pale green */}
      <ellipse cx="228" cy="124" rx="44" ry="26" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="228" cy="124" rx="33" ry="17" fill="#bbf7d0" stroke="#86efac" strokeWidth="1.8" />
      <circle cx="204" cy="82" r="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <circle cx="232" cy="76" r="8" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
      <DirectionArrow x1={208} y1={94} x2={216} y2={110} color="#64748b" width={2.2} head={5.5} />
      <DirectionArrow x1={230} y1={87} x2={228} y2={108} color="#16a34a" width={2.2} head={5.5} />
      <g transform="rotate(32 258 66)">
        <rect x="253" y="22" width="9" height="54" rx="4" fill="#d97706" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 252 76 L 263 76 L 259 94 Q 257.5 98 256 94 Z" fill="#bbf7d0" stroke="#1e2f47" strokeWidth="1.9" />
      </g>
    </VocabSvgCanvas>
  ),

  pink: () => (
    <VocabSvgCanvas bg="#fdf2f8">
      <GroundShadow cx={158} cy={166} rx={102} ry={8} />
      {/* Red + White -> cheerful rose PINK */}
      <circle cx="52" cy="62" r="19" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="52" cy="122" r="19" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <DirectionArrow x1={75} y1={70} x2={104} y2={84} color="#ec4899" width={2.8} head={7} />
      <DirectionArrow x1={75} y1={114} x2={104} y2={100} color="#ec4899" width={2.8} head={7} />
      <SwatchCard x={114} y={30} w={90} h={120} rot={-3} color="#f472b6" shine="rgba(255,255,255,0.48)" />
      {/* Glossy pink ribbon stroke + sparkle */}
      <path
        d="M 218 82 C 254 68 274 96 246 114 C 220 130 244 154 274 140"
        fill="none"
        stroke="#ec4899"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M 218 82 C 254 68 274 96 246 114 C 220 130 244 154 274 140"
        fill="none"
        stroke="#fbcfe8"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <StarFourPoint cx={264} cy={52} r={8} fill="#f472b6" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  purple: () => (
    <VocabSvgCanvas bg="#f5f3ff">
      <GroundShadow cx={162} cy={166} rx={100} ry={8} />
      {/* Overlapping Red + Blue circles producing PURPLE lens intersection */}
      <circle cx="64" cy="74" r="30" fill="#ef4444" opacity="0.88" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="64" cy="114" r="30" fill="#2563eb" opacity="0.88" stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d="M 39.2 94 A 30 30 0 0 1 88.8 94 A 30 30 0 0 1 39.2 94 Z"
        fill="#7c3aed"
        stroke="#1e2f47"
        strokeWidth="2.4"
      />
      <DirectionArrow x1={96} y1={94} x2={126} y2={94} color="#7c3aed" width={3.2} head={7.5} />
      <SwatchCard x={136} y={30} w={90} h={120} rot={3} color="#7c3aed" shine="rgba(237,233,254,0.42)" />
      {/* Dripping purple brush */}
      <g transform="rotate(14 258 68)">
        <rect x="251" y="22" width="13" height="48" rx="6" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="249" y="66" width="17" height="11" rx="2" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
        <path d="M 249 77 L 266 77 L 268 98 Q 257.5 105 247 98 Z" fill="#7c3aed" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <path d="M 253 112 Q 259 122 253 128 Q 247 122 253 112 Z" fill="#7c3aed" className="vv-box vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  red: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={154} cy={167} rx={104} ry={8} />
      {/* Open crimson paint pot on left */}
      <rect x="34" y="78" width="76" height="74" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="34" y="98" width="76" height="34" fill="#dc2626" />
      <ellipse cx="72" cy="78" rx="38" ry="11" fill="#991b1b" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="72" cy="79" rx="31" ry="7" fill="#ef4444" />
      <path d="M 54 88 L 54 110 A 4.5 4.5 0 0 0 63 110 L 63 89 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
      {/* White artist board with bold sweeping scarlet stroke */}
      <rect x="128" y="28" width="144" height="126" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <path
        d="M 146 116 C 166 64 214 54 252 84"
        fill="none"
        stroke="#ef4444"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M 150 110 C 168 68 210 60 244 82"
        fill="none"
        stroke="#fca5a5"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path d="M 252 98 Q 257 108 252 113 Q 247 108 252 98 Z" fill="#ef4444" className="vv-box vv-anim-drip" />
      <circle cx="250" cy="138" r="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  yellow: () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={154} cy={166} rx={104} ry={8} />
      <SwatchCard x={36} y={30} w={90} h={120} rot={-4} color="#facc15" shine="rgba(255,255,255,0.65)" />
      {/* Glass ink/gouache jar of radiant canary yellow */}
      <rect x="148" y="76" width="64" height="74" rx="14" fill="#fde047" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="154" y="92" width="52" height="50" rx="8" fill="#facc15" />
      <rect x="164" y="58" width="32" height="18" rx="4" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.2" />
      <line x1="158" y1="86" x2="158" y2="136" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.75" />
      {/* Chisel marker / wide brush painting sunny yellow band */}
      <path d="M 224 134 L 274 96" stroke="#facc15" strokeWidth="20" strokeLinecap="round" />
      <g transform="rotate(-38 252 62)">
        <rect x="242" y="24" width="20" height="56" rx="5" fill="#fef08a" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="242" y="42" width="20" height="22" fill="#eab308" />
        <polygon points="244,80 260,80 258,94 246,94" fill="#facc15" stroke="#1e2f47" strokeWidth="2" />
      </g>
      <StarFourPoint cx={228} cy={46} r={8} fill="#eab308" className="vv-anim-twinkle" />
      <StarFourPoint cx={142} cy={42} r={6} fill="#facc15" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Size, dimensions, weight, and distance (20 terms)
     ======================================================================== */

  big: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="22" y1="162" x2="282" y2="162" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <GroundShadow cx={200} cy={164} rx={64} ry={8} />
      {/* Small muted reference cube on left */}
      <rect x="44" y="132" width="30" height="30" rx="5" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      {/* Giant vibrant 3D block towering on right */}
      <g>
        <polygon
          points="142,56 172,38 258,38 228,56"
          fill="#60a5fa"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          points="228,56 258,38 258,144 228,162"
          fill="#1d4ed8"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x="142" y="56" width="86" height="106" rx="4" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.5" />
        <line x1="154" y1="68" x2="154" y2="146" stroke="#93c5fd" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
      </g>
      {/* Outward radial expansion arrows emphasizing BIG */}
      <DirectionArrow x1={134} y1={50} x2={114} y2={32} color="#ef4444" width={2.8} head={7} />
      <DirectionArrow x1={264} y1={34} x2={282} y2={18} color="#ef4444" width={2.8} head={7} />
      <DirectionArrow x1={134} y1={110} x2={110} y2={110} color="#ef4444" width={2.8} head={7} />
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={198} y1={16} x2={198} y2={33} color="#f59e0b" width={3.4} head={7.5} />
      </g>
    </VocabSvgCanvas>
  ),

  little: () => (
    <VocabSvgCanvas bg="#f7fee7">
      <path d="M 0 154 Q 152 144 304 154 L 304 192 L 0 192 Z" fill="#dcfce7" />
      <line x1="22" y1="154" x2="282" y2="154" stroke="#86efac" strokeWidth="2.4" strokeLinecap="round" />
      <GroundShadow cx={102} cy={156} rx={42} ry={6} />
      <GroundShadow cx={210} cy={156} rx={20} ry={4} />
      {/* Muted gentle mother bird on left */}
      <g opacity="0.72">
        <line x1="94" y1="140" x2="94" y2="154" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="110" y1="140" x2="110" y2="154" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="98" cy="112" rx="36" ry="28" fill="#cbd5e1" stroke="#475569" strokeWidth="2.2" />
        <circle cx="126" cy="78" r="20" fill="#cbd5e1" stroke="#475569" strokeWidth="2.2" />
        <polygon points="145,78 158,83 145,87" fill="#94a3b8" stroke="#475569" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="132" cy="75" r="2.5" fill="#334155" />
      </g>
      {/* Tiny, adorable golden-yellow LITTLE chick on right */}
      <g className="vv-box vv-anim-bounce">
        <line x1="205" y1="145" x2="205" y2="154" stroke="#ea580c" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="215" y1="145" x2="215" y2="154" stroke="#ea580c" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="212" cy="135" rx="14" ry="12" fill="#facc15" stroke="#1e2f47" strokeWidth="2.3" />
        <circle cx="204" cy="120" r="10.5" fill="#fde047" stroke="#1e2f47" strokeWidth="2.3" />
        <polygon points="194,120 186,123 194,126" fill="#f97316" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="201" cy="118" r="2" fill="#1e2f47" />
        <path d="M 209 134 Q 217 131 218 138" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Cute small heart & focal pointer */}
      <path
        d="M 176 98 C 170 92 171 84 176 86 C 181 84 182 92 176 98 Z"
        fill="#fb7185"
      />
      <DirectionArrow x1="210" y1="74" x2="208" y2="102" color="#ef4444" width={3.2} head={7.5} />
    </VocabSvgCanvas>
  ),

  small: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="22" y1="162" x2="282" y2="162" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      {/* Large dashed reference cube on left */}
      <rect
        x="42"
        y="64"
        width="98"
        height="98"
        rx="10"
        fill="#e2e8f0"
        opacity="0.55"
        stroke="#94a3b8"
        strokeWidth="2.2"
        strokeDasharray="6 5"
      />
      <GroundShadow cx={216} cy={163} rx={22} ry={4} />
      {/* Compact, crisp SMALL coral-red cube on right */}
      <rect x="203" y="136" width="26" height="26" rx="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.5" />
      <line x1="208" y1="142" x2="218" y2="142" stroke="#fecaca" strokeWidth="2.4" strokeLinecap="round" />
      {/* 4 inward-pointing pinch/compression arrows converging on SMALL */}
      <DirectionArrow x1={174} y1={114} x2={197} y2={132} color="#285bcc" width={2.8} head={6.5} />
      <DirectionArrow x1={258} y1={114} x2={235} y2={132} color="#285bcc" width={2.8} head={6.5} />
      <DirectionArrow x1={168} y1={149} x2={196} y2={149} color="#285bcc" width={2.8} head={6.5} />
      <DirectionArrow x1={264} y1={149} x2={236} y2={149} color="#285bcc" width={2.8} head={6.5} />
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={216} y1={86} x2={216} y2={126} color="#f59e0b" width={3.2} head={7.5} />
      </g>
    </VocabSvgCanvas>
  ),

  deep: (uid = 'deep') => {
    const id = uid || 'deep'
    return (
      <VocabSvgCanvas bg="#eaf4ff">
        <defs>
          <linearGradient id={`${id}-abyss`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="45%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
        {/* Deep water column plunging down to y=176 */}
        <path d="M 78 50 L 226 50 L 212 176 L 92 176 Z" fill={`url(#${id}-abyss)`} />
        <path
          d="M 76 50 Q 114 44 152 50 T 228 50"
          fill="none"
          stroke="#0284c7"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Surrounding earth/rock canyon cross-section */}
        <path
          d="M 0 38 L 78 38 L 94 176 L 210 176 L 226 38 L 304 38 L 304 192 L 0 192 Z"
          fill="#c29b6c"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x="0" y="34" width="80" height="10" rx="3" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
        <rect x="224" y="34" width="80" height="10" rx="3" fill="#22c55e" stroke="#1e2f47" strokeWidth="2" />
        {/* Vertical depth measurement guide + sinking arrow */}
        <line x1="138" y1="54" x2="166" y2="54" stroke="#fde047" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="152" y1="54" x2="152" y2="168" stroke="#fde047" strokeWidth="2.4" strokeDasharray="5 4" />
        <line x1="138" y1="170" x2="166" y2="170" stroke="#fde047" strokeWidth="2.6" strokeLinecap="round" />
        <g className="vv-box vv-anim-slide-down">
          <DirectionArrow x1={152} y1={76} x2={152} y2={156} color="#facc15" width={3.6} head={9} />
        </g>
      </VocabSvgCanvas>
    )
  },

  shallow: () => (
    <VocabSvgCanvas bg="#eaf4ff">
      {/* Shallow clear aqua water layer only from y=68 to y=94 */}
      <path d="M 48 68 L 256 68 L 244 96 L 60 96 Z" fill="#67e8f9" opacity="0.85" />
      <path
        d="M 48 68 Q 100 63 152 68 T 256 68"
        fill="none"
        stroke="#0891b2"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* High sandy bed right beneath the water surface */}
      <path
        d="M 0 56 L 48 56 L 62 94 L 242 94 L 256 56 L 304 56 L 304 192 L 0 192 Z"
        fill="#e7c697"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Visible pebbles right on the shallow bed */}
      <ellipse cx="106" cy="91" rx="9" ry="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="1.6" />
      <ellipse cx="188" cy="91" rx="11" ry="4.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.6" />
      <ellipse cx="206" cy="92" rx="6" ry="3" fill="#64748b" />
      {/* Crisp pinch brackets highlighting the tiny water depth */}
      <line x1="138" y1="68" x2="166" y2="68" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="138" y1="94" x2="166" y2="94" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <DirectionArrow x1={152} y1={38} x2={152} y2={63} color="#ef4444" width={3} head={7} />
      <DirectionArrow x1={152} y1={124} x2={152} y2={99} color="#ef4444" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  high: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <line x1="18" y1="166" x2="286" y2="166" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      {/* Steep alpine peak reaching near top of frame */}
      <polygon
        points="62,166 168,36 266,166"
        fill="#64748b"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon
        points="168,36 138,73 154,68 168,78 182,67 196,72"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Glowing summit highlight + bright red flag at the HIGH peak */}
      <circle cx="168" cy="28" r="18" fill="#fde047" opacity="0.45" />
      <line x1="168" y1="36" x2="168" y2="12" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M 168 13 L 194 20 L 168 27 Z"
        fill="#ef4444"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
        className="vv-box vv-anim-wave"
      />
      {/* Tall upward elevation arrow */}
      <line x1="38" y1="166" x2="54" y2="166" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <DirectionArrow x1={46} y1={162} x2={46} y2={28} color="#285bcc" width={3.4} head={8.5} />
    </VocabSvgCanvas>
  ),

  low: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="18" y1="164" x2="286" y2="164" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      {/* Tall muted post showing empty upper space */}
      <rect x="86" y="24" width="12" height="140" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      <line x1="98" y1="42" x2="146" y2="42" stroke="#cbd5e1" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
      {/* Bright focal shelf/platform positioned VERY LOW right near the floor */}
      <GroundShadow cx={166} cy={166} rx={58} ry={5} />
      <rect x="98" y="138" width="126" height="14" rx="5" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="162" cy="126" r="12" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Downward elevation arrow pointing to the LOW position */}
      <DirectionArrow x1={250} y1={36} x2={250} y2={138} color="#ef4444" width={3.4} head={8.5} />
      <line x1="238" y1="145" x2="262" y2="145" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  long: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left alignment datum */}
      <line x1="24" y1="34" x2="24" y2="158" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
      {/* Short muted comparison bar above */}
      <rect x="24" y="48" width="64" height="14" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" />
      {/* Extra-LONG golden pencil spanning almost the entire 304px width */}
      <GroundShadow cx={154} cy={128} rx={124} ry={6} />
      <g>
        <rect x="24" y="92" width="18" height="22" rx="4" fill="#fb7185" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="40" y="92" width="12" height="22" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="52" y="92" width="204" height="22" fill="#facc15" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="52" y1="99" x2="256" y2="99" stroke="#eab308" strokeWidth="1.8" />
        <line x1="52" y1="107" x2="256" y2="107" stroke="#ca8a04" strokeWidth="1.8" />
        <polygon points="256,92 284,103 256,114" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <polygon points="274,99 284,103 274,107" fill="#1e2f47" />
      </g>
      {/* Full-span horizontal dimension arrow */}
      <DirectionArrow x1={154} y1={146} x2={26} y2={146} color="#285bcc" width={3} head={7.5} />
      <DirectionArrow x1={154} y1={146} x2={282} y2={146} color="#285bcc" width={3} head={7.5} />
    </VocabSvgCanvas>
  ),

  short: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Faint dashed ghost of a long pencil for instant contrast */}
      <path
        d="M 34 92 L 254 92 L 278 103 L 254 114 L 34 114 Z"
        fill="#e2e8f0"
        opacity="0.45"
        stroke="#94a3b8"
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      <GroundShadow cx={74} cy={126} rx={42} ry={5} />
      {/* Stubby, super-SHORT coral pencil */}
      <g>
        <rect x="34" y="92" width="16" height="22" rx="4" fill="#fb7185" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="48" y="92" width="10" height="22" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="58" y="92" width="34" height="22" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="58" y1="100" x2="92" y2="100" stroke="#fca5a5" strokeWidth="2" />
        <polygon points="92,92 114,103 92,114" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <polygon points="106,100 114,103 106,106" fill="#1e2f47" />
      </g>
      {/* Crisp stop-bars & inward pinch arrows highlighting SHORT span */}
      <line x1="34" y1="62" x2="34" y2="144" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="114" y1="62" x2="114" y2="144" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <DirectionArrow x1={12} y1={136} x2={31} y2={136} color="#285bcc" width={3} head={7} />
      <DirectionArrow x1={138} y1={136} x2={117} y2={136} color="#285bcc" width={3} head={7} />
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={74} y1={46} x2={74} y2={82} color="#f59e0b" width={3.2} head={7.5} />
      </g>
    </VocabSvgCanvas>
  ),

  narrow: () => (
    <VocabSvgCanvas bg="#f8fafc">
      {/* Narrow golden path squeezing vertically between two massive canyon/alley walls */}
      <rect x="134" y="16" width="36" height="160" fill="#fef3c7" />
      <line x1="152" y1="22" x2="152" y2="170" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="7 6" strokeLinecap="round" />
      {/* Left heavy stone block wall */}
      <path
        d="M 18 16 L 134 16 L 134 176 L 18 176 Z"
        fill="#64748b"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <line x1="18" y1="68" x2="134" y2="68" stroke="#475569" strokeWidth="2" />
      <line x1="18" y1="122" x2="134" y2="122" stroke="#475569" strokeWidth="2" />
      {/* Right heavy stone block wall */}
      <path
        d="M 170 16 L 286 16 L 286 176 L 170 176 Z"
        fill="#64748b"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <line x1="170" y1="68" x2="286" y2="68" stroke="#475569" strokeWidth="2" />
      <line x1="170" y1="122" x2="286" y2="122" stroke="#475569" strokeWidth="2" />
      {/* Bold inward horizontal arrows pressing toward the NARROW gap */}
      <DirectionArrow x1={74} y1={96} x2={128} y2={96} color="#fbbf24" width={3.6} head={8.5} />
      <DirectionArrow x1={230} y1={96} x2={176} y2={96} color="#fbbf24" width={3.6} head={8.5} />
    </VocabSvgCanvas>
  ),

  thick: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={166} cy={162} rx={86} ry={9} />
      {/* Muted thin booklet on left for contrast */}
      <path d="M 32 138 L 72 126 L 88 134 L 48 146 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" />
      {/* Chunky, ultra-THICK hardcover tome in 3D isometric view */}
      {/* Bottom cover */}
      <path d="M 102 146 L 194 162 L 254 128 L 162 112 Z" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Thick stack of pages (56px tall!) */}
      <path
        d="M 104 90 L 194 106 L 194 158 L 104 142 Z"
        fill="#2563eb"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 194 106 L 252 72 L 252 124 L 194 158 Z"
        fill="#fef3c7"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {[84, 94, 104, 114].map((ry, idx) => (
        <line
          key={idx}
          x1="197"
          y1={ry + 30}
          x2="249"
          y2={ry}
          stroke="#d97706"
          strokeWidth="1.5"
          opacity="0.65"
        />
      ))}
      {/* Top cover */}
      <path
        d="M 102 88 L 194 104 L 254 70 L 162 54 Z"
        fill="#3b82f6"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Caliper dimension bracket highlighting massive spine thickness */}
      <line x1="258" y1="72" x2="278" y2="72" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="258" y1="126" x2="278" y2="126" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <DirectionArrow x1={270} y1={99} x2={270} y2={74} color="#ef4444" width={3} head={6.5} />
      <DirectionArrow x1={270} y1={99} x2={270} y2={124} color="#ef4444" width={3} head={6.5} />
    </VocabSvgCanvas>
  ),

  thin: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Ghosted thick block on left for reference */}
      <rect
        x="34"
        y="68"
        width="58"
        height="64"
        rx="6"
        fill="#e2e8f0"
        opacity="0.5"
        stroke="#94a3b8"
        strokeWidth="1.8"
        strokeDasharray="5 4"
      />
      <GroundShadow cx={188} cy={154} rx={72} ry={7} />
      {/* Razor-THIN single sheet/wafer seen in crisp isometric edge profile */}
      <path
        d="M 112 99 L 204 113 L 264 85 L 172 71 Z"
        fill="#60a5fa"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M 112 99 L 204 113 L 264 85 L 264 89 L 204 117 L 112 103 Z"
        fill="#eff6ff"
        stroke="#1e2f47"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Precision pinch arrows pointing above and below the paper-thin edge */}
      <DirectionArrow x1={204} y1={68} x2={204} y2={106} color="#ef4444" width={3.2} head={7.5} />
      <DirectionArrow x1={204} y1={156} x2={204} y2={123} color="#ef4444" width={3.2} head={7.5} />
    </VocabSvgCanvas>
  ),

  heavy: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="20" y1="164" x2="284" y2="164" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <GroundShadow cx={224} cy={165} rx={48} ry={6} opacity={0.18} />
      {/* Central fulcrum triangle */}
      <polygon points="142,164 126,126 158,126" fill="#64748b" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Balance beam tilted sharply DOWN under the heavy right weight */}
      <line x1="52" y1="92" x2="232" y2="156" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
      <line x1="52" y1="92" x2="232" y2="156" stroke="#b47b4c" strokeWidth="6.5" strokeLinecap="round" />
      {/* Small block tossed high on left */}
      <rect x="44" y="68" width="22" height="22" rx="4" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2" transform="rotate(19 55 79)" />
      {/* Massive dark cast-iron kettlebell weight slamming down on right */}
      <g>
        <path
          d="M 206 96 A 18 16 0 1 1 242 96"
          fill="none"
          stroke="#1e2f47"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 196 102 L 252 102 L 262 156 L 186 156 Z"
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <line x1="202" y1="112" x2="196" y2="146" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* Impact shock lines + downward gravity arrow */}
      <path d="M 174 156 L 164 150 M 272 156 L 282 150" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={224} y1={34} x2={224} y2={70} color="#ef4444" width={3.6} head={8.5} />
      </g>
    </VocabSvgCanvas>
  ),

  light: (uid = 'light') => {
    const id = uid || 'light'
    return (
      <VocabSvgCanvas bg="#f4f9ff">
        <defs>
          <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line x1="20" y1="164" x2="284" y2="164" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        {/* Soft golden light halo behind the lifted feather */}
        <circle cx="218" cy="68" r="54" fill={`url(#${id}-glow)`} />
        {/* Central fulcrum */}
        <polygon points="142,164 126,126 158,126" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Balance beam lifted effortlessly HIGH on right */}
        <line x1="56" y1="146" x2="234" y2="96" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
        <line x1="56" y1="146" x2="234" y2="96" stroke="#b47b4c" strokeWidth="6.5" strokeLinecap="round" />
        <rect x="52" y="120" width="24" height="24" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" transform="rotate(-15 64 132)" />
        {/* Delicate floating white-and-sky feather drifting gently upward */}
        <g className="vv-box vv-anim-float">
          <path
            d="M 192 84 C 198 54 226 36 252 38 C 244 64 222 82 192 84 Z"
            fill="#ffffff"
            stroke="#1e2f47"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M 184 90 Q 214 68 248 40" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="214" y1="68" x2="208" y2="54" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="226" y1="58" x2="222" y2="46" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />
        </g>
        <DirectionArrow x1={218} y1={134} x2={218} y2={106} color="#0284c7" width={2.8} head={7} />
      </VocabSvgCanvas>
    )
  },

  far: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Distant horizon hills */}
      <path d="M 0 84 Q 88 64 176 80 T 304 72 L 304 192 L 0 192 Z" fill="#bbf7d0" />
      <path d="M 0 98 Q 112 86 210 96 T 304 90 L 304 192 L 0 192 Z" fill="#86efac" />
      {/* Perspective road tapering into the FAR distance */}
      <polygon points="56,192 142,192 232,76 222,76" fill="#94a3b8" stroke="#475569" strokeWidth="1.8" />
      <line x1="99" y1="188" x2="227" y2="78" stroke="#f8fafc" strokeWidth="2.2" strokeDasharray="8 7" />
      {/* Muted foreground viewer peg */}
      <circle cx="52" cy="162" r="9" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
      {/* Tiny bright red house WAY OUT on the far horizon + pulsing target ring */}
      <circle cx="228" cy="58" r="18" fill="none" stroke="#ef4444" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <rect x="220" y="54" width="16" height="13" rx="1.5" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
      <polygon points="218,55 228,45 238,55" fill="#ef4444" stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Long sweeping distance arc arrow from foreground to horizon */}
      <path
        d="M 62 148 Q 118 68 206 58"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <DirectionArrow x1={194} y1={60} x2={210} y2={58} color="#285bcc" width={3.2} head={7.5} />
    </VocabSvgCanvas>
  ),

  near: () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <path d="M 0 88 Q 108 72 214 86 T 304 80 L 304 192 L 0 192 Z" fill="#dcfce7" />
      <polygon points="184,192 238,192 268,84 260,84" fill="#cbd5e1" opacity="0.65" />
      <GroundShadow cx={142} cy={166} rx={68} ry={8} />
      {/* Viewer marker right beside the large foreground house */}
      <circle cx="62" cy="144" r="12" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 46 168 A 16 14 0 0 1 78 168 Z" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Large, crisp house right up CLOSE in the foreground */}
      <rect x="118" y="96" width="84" height="68" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <polygon points="108,98 160,54 212,98" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="148" y="128" width="24" height="36" rx="3" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="128" y="110" width="16" height="16" rx="2" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      <rect x="176" y="110" width="16" height="16" rx="2" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2" />
      {/* Short proximity double arrow right between viewer and house */}
      <DirectionArrow x1={96} y1={144} x2={79} y2={144} color="#ef4444" width={3} head={6.5} />
      <DirectionArrow x1={96} y1={144} x2={113} y2={144} color="#ef4444" width={3} head={6.5} />
    </VocabSvgCanvas>
  ),

  height: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={168} rx={84} ry={7} />
      <line x1="48" y1="166" x2="256" y2="166" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      {/* Stadiometer vertical ruler column */}
      <rect x="204" y="24" width="22" height="142" rx="4" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.4" />
      {Array.from({ length: 11 }, (_, i) => {
        const y = 36 + i * 12
        const major = i % 2 === 0
        return (
          <line
            key={i}
            x1="204"
            y1={y}
            x2={major ? 217 : 212}
            y2={y}
            stroke="#1e2f47"
            strokeWidth={major ? 2.2 : 1.5}
            strokeLinecap="round"
          />
        )
      })}
      {/* Sliding horizontal headboard bar resting at top of head (y=52) */}
      <rect x="122" y="45" width="90" height="8" rx="3" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Clean geometric human silhouette being measured */}
      <circle cx="148" cy="69" r="15" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="131" y="88" width="34" height="44" rx="12" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="135" y="128" width="11" height="38" rx="5" fill="#1d4ed8" stroke="#1e2f47" strokeWidth="2.2" />
      <rect x="150" y="128" width="11" height="38" rx="5" fill="#1d4ed8" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Vertical full-body double-headed dimension arrow on left */}
      <line x1="76" y1="52" x2="96" y2="52" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <DirectionArrow x1={86} y1={109} x2={86} y2={55} color="#285bcc" width={3.2} head={7.5} />
      <DirectionArrow x1={86} y1={109} x2={86} y2={163} color="#285bcc" width={3.2} head={7.5} />
    </VocabSvgCanvas>
  ),

  size: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <line x1="22" y1="150" x2="282" y2="150" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
      {/* Three graduated T-shirts (small -> medium -> large) illustrating SIZE */}
      {[
        { cx: 58, s: 0.62, fill: '#93c5fd' },
        { cx: 140, s: 0.86, fill: '#3b82f6' },
        { cx: 236, s: 1.14, fill: '#1d4ed8' },
      ].map(({ cx, s, fill }, idx) => (
        <g key={idx} transform={`translate(${cx} 146) scale(${s}) translate(0 -92)`}>
          <path
            d="M -22 0 L -42 16 L -32 32 L -20 24 L -20 88 L 20 88 L 20 24 L 32 32 L 42 16 L 22 0 Q 0 14 -22 0 Z"
            fill={fill}
            stroke="#1e2f47"
            strokeWidth={2.3 / s}
            strokeLinejoin="round"
          />
        </g>
      ))}
      {/* Graduated scale comparison arrow beneath */}
      <DirectionArrow x1={148} y1={168} x2={36} y2={168} color="#ea580c" width={3} head={7} />
      <DirectionArrow x1={148} y1={168} x2={268} y2={168} color="#ea580c" width={3} head={7} />
    </VocabSvgCanvas>
  ),

  weight: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Red apple / brass weight sitting on top weighing platform */}
      <rect x="132" y="28" width="40" height="30" rx="6" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 142 28 A 10 8 0 0 1 162 28" fill="none" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      {/* Stainless weighing pan & neck */}
      <path d="M 98 58 L 206 58 L 194 68 L 110 68 Z" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="144" y="68" width="16" height="14" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Analog dial weighing scale housing */}
      <path
        d="M 102 80 L 202 80 L 216 164 L 88 164 Z"
        fill="#0d9488"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="152" cy="124" r="32" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = ((-140 + i * 40) * Math.PI) / 180 - Math.PI / 2
        const x1 = 152 + Math.cos(a) * 23
        const y1 = 124 + Math.sin(a) * 23
        const x2 = 152 + Math.cos(a) * 28
        const y2 = 124 + Math.sin(a) * 28
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      })}
      {/* Animated dial needle */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '152px 124px' }}>
        <line x1="152" y1="124" x2="168" y2="104" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle cx="152" cy="124" r="4" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  shape: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Subtle blueprint drafting grid lines */}
      <rect x="34" y="24" width="236" height="144" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <line x1="152" y1="24" x2="152" y2="168" stroke="#e2e8f0" strokeWidth="1.6" strokeDasharray="4 4" />
      <line x1="34" y1="96" x2="270" y2="96" stroke="#e2e8f0" strokeWidth="1.6" strokeDasharray="4 4" />
      {/* 1. Coral Circle */}
      <circle cx="94" cy="62" r="24" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
      <path d="M 80 50 A 16 16 0 0 1 98 44" stroke="#fecaca" strokeWidth="2.8" strokeLinecap="round" />
      {/* 2. Golden Equilateral Triangle */}
      <polygon points="210,36 184,84 236,84" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      {/* 3. Royal Blue Square */}
      <rect x="70" y="108" width="46" height="46" rx="5" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.4" />
      {/* 4. Emerald 5-point Star */}
      <polygon
        points="210,104 217,121 236,122 221,134 226,152 210,142 194,152 199,134 184,122 203,121"
        fill="#10b981"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Materials and fabrics (9 terms)
     ======================================================================== */

  'material / materials (plural)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={168} rx={104} ry={8} />
      {/* Designer material swatch fan displaying Wood, Metal, Fabric, and Glass */}
      {/* Tile 1: Wood plank */}
      <g transform="rotate(-24 114 148)">
        <rect x="72" y="36" width="54" height="118" rx="9" fill="#c28552" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 86 48 Q 96 86 86 132 M 106 48 Q 98 92 108 132" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Tile 2: Brushed steel metal */}
      <g transform="rotate(-8 134 148)">
        <rect x="104" y="30" width="54" height="120" rx="9" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="114" y1="48" x2="148" y2="82" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="114" y1="64" x2="148" y2="98" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="114" cy="40" r="2.5" fill="#475569" />
        <circle cx="148" cy="40" r="2.5" fill="#475569" />
      </g>
      {/* Tile 3: Woven coral fabric */}
      <g transform="rotate(9 162 148)">
        <rect x="138" y="30" width="54" height="120" rx="9" fill="#f43f5e" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="145" y="38" width="40" height="96" rx="5" fill="none" stroke="#fecdd3" strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="152" y1="48" x2="178" y2="48" stroke="#fda4af" strokeWidth="2" />
        <line x1="152" y1="60" x2="178" y2="60" stroke="#fda4af" strokeWidth="2" />
        <line x1="165" y1="44" x2="165" y2="76" stroke="#fda4af" strokeWidth="2" />
      </g>
      {/* Tile 4: Translucent aqua glass */}
      <g transform="rotate(25 186 148)">
        <rect x="170" y="36" width="54" height="118" rx="9" fill="#bae6fd" stroke="#1e2f47" strokeWidth="2.3" />
        <line x1="180" y1="52" x2="212" y2="84" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <line x1="182" y1="70" x2="202" y2="90" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Brass binder grommet pin holding the material samples together */}
      <circle cx="152" cy="144" r="9" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="152" cy="144" r="3.2" fill="#1e2f47" />
    </VocabSvgCanvas>
  ),

  denim: () => (
    <VocabSvgCanvas bg="#eef4fc">
      <GroundShadow cx={152} cy={170} rx={92} ry={8} />
      {/* Indigo denim jeans swatch panel + iconic stitched back pocket & copper rivets */}
      <rect x="52" y="20" width="200" height="146" rx="14" fill="#1e40af" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Diagonal twill weave lines */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line
          key={i}
          x1={62 + i * 28}
          y1="24"
          x2={56}
          y2={30 + i * 22}
          stroke="#2563eb"
          strokeWidth="2"
          opacity="0.55"
        />
      ))}
      <line x1="54" y1="42" x2="250" y2="42" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="5 4" />
      {/* Classic 5-sided jeans back pocket */}
      <polygon
        points="98,58 206,58 202,126 152,150 102,126"
        fill="#1d4ed8"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon
        points="104,64 200,64 196,122 152,143 108,122"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="2"
        strokeDasharray="4 3"
        strokeLinejoin="round"
      />
      {/* Signature double arcuate pocket stitch */}
      <path d="M 105 96 Q 128 108 152 92 Q 176 108 199 96" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="4 3" />
      {/* Copper corner rivets */}
      <circle cx="104" cy="64" r="4.5" fill="#f97316" stroke="#1e2f47" strokeWidth="1.6" />
      <circle cx="200" cy="64" r="4.5" fill="#f97316" stroke="#1e2f47" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  fabric: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={146} cy={166} rx={102} ry={8} />
      {/* Cylindrical bolt of woven teal/coral cloth unrolling into wavy drape */}
      <path
        d="M 68 92 C 118 82 146 136 196 126 C 228 120 248 134 268 148 L 222 162 C 188 152 156 158 112 144 L 54 128 Z"
        fill="#0d9488"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 86 112 C 128 106 156 144 210 140" fill="none" stroke="#5eead4" strokeWidth="2.5" strokeDasharray="5 4" />
      {/* Rolled fabric cylinder */}
      <path d="M 46 68 L 128 48 A 14 26 0 0 1 136 98 L 54 122 Z" fill="#14b8a6" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <ellipse cx="50" cy="95" rx="13" ry="27" fill="#ccfbf1" stroke="#1e2f47" strokeWidth="2.4" />
      <ellipse cx="50" cy="95" rx="5" ry="11" fill="#b47b4c" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Magnifying loupe zooming in on over-under woven threads */}
      <line x1="234" y1="90" x2="262" y2="116" stroke="#1e2f47" strokeWidth="6" strokeLinecap="round" />
      <circle cx="210" cy="66" r="34" fill="#ffffff" stroke="#1e2f47" strokeWidth="3" />
      {[-14, 0, 14].map((offset) => (
        <g key={offset}>
          <line x1={186} y1={66 + offset} x2={234} y2={66 + offset} stroke="#0d9488" strokeWidth="5.5" strokeLinecap="round" />
          <line x1={210 + offset} y1={42} x2={210 + offset} y2={90} stroke="#f43f5e" strokeWidth="5.5" strokeLinecap="round" opacity="0.82" />
        </g>
      ))}
      <circle cx="210" cy="66" r="34" fill="none" stroke="#3b82f6" strokeWidth="3.2" />
    </VocabSvgCanvas>
  ),

  glass: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={156} cy={166} rx={92} ry={8} />
      {/* Angled translucent sheet of architectural glass in back */}
      <polygon
        points="68,36 176,22 186,138 78,152"
        fill="#bae6fd"
        opacity="0.58"
        stroke="#0284c7"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <line x1="88" y1="54" x2="146" y2="112" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      <line x1="112" y1="52" x2="152" y2="92" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      {/* Crystal-clear drinking glass tumbler in foreground */}
      <path
        d="M 158 64 L 228 64 L 218 156 Q 193 162 168 156 Z"
        fill="#e0f2fe"
        opacity="0.86"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="193" cy="64" rx="35" ry="7.5" fill="#f8fafc" stroke="#1e2f47" strokeWidth="2.3" />
      <path d="M 168 146 Q 193 152 218 146" fill="none" stroke="#7dd3fc" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="170" y1="78" x2="176" y2="142" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      <StarFourPoint cx={162} cy={38} r={8} fill="#38bdf8" className="vv-anim-twinkle" />
      <StarFourPoint cx={238} cy={82} r={7} fill="#0284c7" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  leather: () => (
    <VocabSvgCanvas bg="#fdf8f3">
      <GroundShadow cx={154} cy={168} rx={98} ry={8} />
      {/* Classic artisan tanned saddle-leather hide silhouette */}
      <path
        d="M 86 28 Q 116 40 144 28 Q 168 40 198 28 L 214 52 Q 192 78 212 118 L 194 148 Q 164 136 142 152 Q 120 136 90 148 L 72 118 Q 92 78 70 52 Z"
        fill="#9a3412"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 98 42 Q 142 50 186 42 Q 176 86 186 132 Q 142 124 98 132 Q 108 86 98 42 Z"
        fill="#b45309"
        opacity="0.55"
      />
      {/* Stitched leather belt strap with brass buckle in foreground */}
      <rect x="64" y="122" width="182" height="28" rx="8" fill="#78350f" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="72" y1="127" x2="238" y2="127" stroke="#fcd34d" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="72" y1="145" x2="238" y2="145" stroke="#fcd34d" strokeWidth="1.6" strokeDasharray="4 3" />
      {[188, 204, 220].map((hx) => (
        <circle key={hx} cx={hx} cy="136" r="3" fill="#1e2f47" />
      ))}
      <rect x="96" y="116" width="34" height="40" rx="7" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="104" y="124" width="18" height="24" rx="3" fill="#78350f" stroke="#1e2f47" strokeWidth="2" />
      <line x1="96" y1="136" x2="114" y2="136" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  metal: (uid = 'metal') => {
    const id = uid || 'metal'
    return (
      <VocabSvgCanvas bg="#f1f5f9">
        <defs>
          <linearGradient id={`${id}-steel`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="48%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
        <GroundShadow cx={154} cy={166} rx={102} ry={8} />
        {/* Brushed steel plate with corner rivets & metallic sheen */}
        <rect x="44" y="34" width="142" height="106" rx="10" fill={`url(#${id}-steel)`} stroke="#1e2f47" strokeWidth="2.5" />
        <line x1="68" y1="46" x2="142" y2="120" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        <line x1="96" y1="46" x2="156" y2="106" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        {[
          [56, 46],
          [174, 46],
          [56, 128],
          [174, 128],
        ].map(([rx, ry], idx) => (
          <circle key={idx} cx={rx} cy={ry} r="4.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
        ))}
        {/* Machined steel hex nut + threaded bolt in foreground */}
        <polygon
          points="226,86 254,102 254,134 226,150 198,134 198,102"
          fill="#cbd5e1"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="226" cy="118" r="13" fill="#64748b" stroke="#1e2f47" strokeWidth="2.3" />
        <StarFourPoint cx={184} cy={36} r={9} fill="#ffffff" className="vv-anim-twinkle" />
      </VocabSvgCanvas>
    )
  },

  paper: () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={148} cy={164} rx={94} ry={8} />
      {/* Neat ream stack of white paper sheets */}
      <polygon points="62,138 196,152 242,106 112,94" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="62,130 196,144 242,98 112,86" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Top sheet with graceful curled corner */}
      <path
        d="M 62 122 L 176 134 Q 198 118 202 98 L 242 90 L 112 78 Z"
        fill="#ffffff"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 176 134 Q 186 108 242 90 Q 214 124 196 136 Z"
        fill="#dbeafe"
        stroke="#1e2f47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Floating ruled sheet drifting gently above */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 102 58 Q 158 44 220 56 L 196 86 Q 142 76 82 86 Z"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="108" y1="66" x2="192" y2="62" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
        <line x1="100" y1="75" x2="184" y2="71" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  plastic: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={168} rx={96} ry={8} />
      {/* Clear ridged molded PET plastic bottle on left */}
      <rect x="82" y="24" width="24" height="14" rx="3" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.2" />
      <path
        d="M 84 38 L 104 38 L 120 62 L 120 156 A 8 8 0 0 1 112 164 L 76 164 A 8 8 0 0 1 68 156 L 68 62 Z"
        fill="#dbeafe"
        opacity="0.88"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {[82, 102, 122, 142].map((ry) => (
        <line key={ry} x1="70" y1={ry} x2="118" y2={ry} stroke="#93c5fd" strokeWidth="2.2" />
      ))}
      <line x1="77" y1="66" x2="77" y2="152" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
      {/* Glossy molded interlocking plastic toy bricks on right */}
      <g>
        {/* Bottom yellow brick */}
        <rect x="148" y="118" width="96" height="42" rx="5" fill="#facc15" stroke="#1e2f47" strokeWidth="2.4" />
        {[164, 188, 212, 232].map((sx) => (
          <rect key={sx} x={sx - 7} y="109" width="14" height="9" rx="2" fill="#fde047" stroke="#1e2f47" strokeWidth="2" />
        ))}
        {/* Angled glossy red plastic brick above */}
        <g transform="rotate(-14 196 76)">
          <rect x="154" y="62" width="84" height="36" rx="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.4" />
          {[168, 196, 224].map((sx) => (
            <rect key={sx} x={sx - 7} y="53" width="14" height="9" rx="2" fill="#f87171" stroke="#1e2f47" strokeWidth="2" />
          ))}
          <line x1="162" y1="71" x2="218" y2="71" stroke="#fecaca" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  silk: (uid = 'silk') => {
    const id = uid || 'silk'
    return (
      <VocabSvgCanvas bg="#fdf4ff">
        <defs>
          <linearGradient id={`${id}-satin`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="48%" stopColor="#fdf2f8" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>
        <GroundShadow cx={158} cy={166} rx={102} ry={8} />
        {/* White silkworm cocoon unwinding fine silk filament on left */}
        <ellipse cx="58" cy="126" rx="22" ry="30" transform="rotate(-18 58 126)" fill="#fefce8" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 44 114 Q 58 108 72 116 M 42 128 Q 58 122 74 130" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
        <path d="M 74 102 Q 96 76 116 86" fill="none" stroke="#eab308" strokeWidth="1.8" strokeDasharray="3 2" />
        {/* Lustrous liquid-draped SILK ribbon billowing in S-waves */}
        <g className="vv-box vv-anim-wave">
          <path
            d="M 98 62 C 142 22 184 96 232 54 C 254 36 276 58 268 88 C 258 124 214 96 178 134 C 148 164 106 142 96 112 C 88 88 82 76 98 62 Z"
            fill={`url(#${id}-satin)`}
            stroke="#1e2f47"
            strokeWidth="2.3"
          />
          <path
            d="M 114 78 C 148 48 186 108 238 72"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>
        <StarFourPoint cx={242} cy={40} r={8} fill="#f472b6" className="vv-anim-twinkle" />
      </VocabSvgCanvas>
    )
  },

  /* ========================================================================
     GROUP 3: Other physical properties (9 terms)
     ======================================================================== */

  clean: () => (
    <VocabSvgCanvas bg="#eff8ff">
      <GroundShadow cx={152} cy={166} rx={72} ry={8} />
      {/* Spotless gleaming white porcelain plate */}
      <circle cx="152" cy="98" r="60" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="152" cy="98" r="42" fill="#f8fafc" stroke="#bae6fd" strokeWidth="2" />
      <line x1="118" y1="68" x2="162" y2="112" stroke="#e0f2fe" strokeWidth="6" strokeLinecap="round" />
      <line x1="138" y1="64" x2="172" y2="98" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
      {/* Floating clean soap bubbles */}
      <g className="vv-box vv-anim-float">
        <circle cx="72" cy="64" r="13" fill="#dbeafe" opacity="0.75" stroke="#3b82f6" strokeWidth="1.8" />
        <circle cx="68" cy="59" r="3" fill="#ffffff" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="236" cy="126" r="10" fill="#dbeafe" opacity="0.75" stroke="#3b82f6" strokeWidth="1.8" />
        <circle cx="233" cy="122" r="2.4" fill="#ffffff" />
      </g>
      {/* Radiant cleanliness sparkles */}
      <StarFourPoint cx={196} cy={46} r={11} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={102} cy={138} r={9} fill="#38bdf8" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={228} cy={72} r={8} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  dirty: () => (
    <VocabSvgCanvas bg="#f5f3ef">
      <GroundShadow cx={152} cy={166} rx={72} ry={8} />
      {/* Same plate covered in messy brown mud splatters & grime */}
      <circle cx="152" cy="98" r="60" fill="#f1ece1" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="152" cy="98" r="42" fill="#e7dfd0" stroke="#a8a29e" strokeWidth="2" />
      {/* Mud blotches */}
      <path
        d="M 118 78 Q 134 62 152 76 Q 174 68 176 90 Q 190 106 168 118 Q 152 134 134 116 Q 112 114 118 94 Z"
        fill="#78350f"
      />
      <circle cx="184" cy="70" r="9" fill="#92400e" />
      <circle cx="112" cy="124" r="11" fill="#854d0e" />
      <circle cx="192" cy="122" r="6" fill="#78350f" />
      <circle cx="102" cy="84" r="5" fill="#92400e" />
      {/* Dripping mud drop + rising grime fumes */}
      <path d="M 152 154 Q 158 164 152 170 Q 146 164 152 154 Z" fill="#78350f" className="vv-box vv-anim-drip" />
      <path d="M 134 34 Q 128 24 136 16" stroke="#65a30d" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 170 34 Q 176 24 168 16" stroke="#65a30d" strokeWidth="2.6" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'cold (temperature)': () => (
    <VocabSvgCanvas bg="#ecfeff">
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />
      {/* Thermometer with icy-blue low reading */}
      <rect x="68" y="28" width="26" height="106" rx="13" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="81" cy="140" r="22" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="76" y="102" width="10" height="34" rx="5" fill="#0284c7" />
      <circle cx="81" cy="140" r="15" fill="#0284c7" />
      {[44, 58, 72, 86, 100].map((ty) => (
        <line key={ty} x1="98" y1={ty} x2="106" y2={ty} stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      ))}
      {/* Shivering translucent ice cube + 6-axis crystal snowflake */}
      <g className="vv-box vv-anim-shiver">
        <rect x="136" y="102" width="52" height="52" rx="10" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.4" />
        <line x1="146" y1="114" x2="168" y2="114" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '222px 66px' }}>
        {[0, 60, 120].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 222 66)`}>
            <line x1="222" y1="36" x2="222" y2="96" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
            <path d="M 215 46 L 222 53 L 229 46" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 215 86 L 222 79 L 229 86" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <circle cx="154" cy="52" r="4" fill="#38bdf8" className="vv-anim-snow" />
      <circle cx="258" cy="116" r="4" fill="#38bdf8" className="vv-anim-snow-2" />
    </VocabSvgCanvas>
  ),

  hot: () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={92} ry={8} />
      {/* Thermometer surging all the way to the top in blazing red */}
      <circle cx="81" cy="40" r="20" fill="none" stroke="#ef4444" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <rect x="68" y="28" width="26" height="106" rx="13" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="81" cy="140" r="22" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="75" y="38" width="12" height="98" rx="6" fill="#ef4444" />
      <circle cx="81" cy="140" r="15" fill="#ef4444" />
      {[44, 58, 72, 86, 100].map((ty) => (
        <line key={ty} x1="98" y1={ty} x2="106" y2={ty} stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" />
      ))}
      {/* Blazing layered flame + rising heat waves */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 198 158 C 156 158 148 112 176 82 C 174 100 186 102 194 84 C 202 64 196 48 196 48 C 228 68 244 108 228 138 C 222 150 212 158 198 158 Z"
          fill="#f97316"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M 198 156 C 176 156 172 128 188 108 C 194 118 202 114 204 100 C 218 114 222 138 210 150 C 206 154 202 156 198 156 Z"
          fill="#facc15"
        />
      </g>
      <path d="M 154 64 Q 148 48 156 34" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 244 74 Q 250 58 242 44" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  loose: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={96} ry={7} />
      {/* Cylindrical post with a WIDE, SLACK, UNTIED rope loop hanging loosely around it */}
      <rect x="132" y="34" width="40" height="124" rx="10" fill="#93c5fd" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Slack open rope loop drooping far away from the post */}
      <path
        d="M 24 88 Q 76 118 112 108 C 82 146 222 146 192 108 Q 228 118 280 88"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 24 88 Q 76 118 112 108 C 82 146 222 146 192 108 Q 228 118 280 88"
        fill="none"
        stroke="#eab308"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      {/* Outward slack arrows showing roomy loose gap */}
      <DirectionArrow x1={126} y1={92} x2={92} y2={92} color="#285bcc" width={2.8} head={6.5} />
      <DirectionArrow x1={178} y1={92} x2={212} y2={92} color="#285bcc" width={2.8} head={6.5} />
    </VocabSvgCanvas>
  ),

  tight: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={96} ry={7} />
      {/* Soft blue bolster pinched sharply INWARD at the waist by a taut knotted rope */}
      <path
        d="M 122 36 Q 152 30 182 36 Q 186 72 166 96 Q 186 120 182 156 Q 152 162 122 156 Q 118 120 138 96 Q 118 72 122 36 Z"
        fill="#60a5fa"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Dead-straight taut rope pulled hard from both sides */}
      <line x1="22" y1="96" x2="282" y2="96" stroke="#1e2f47" strokeWidth="11" strokeLinecap="round" />
      <line x1="22" y1="96" x2="282" y2="96" stroke="#eab308" strokeWidth="6.8" strokeLinecap="round" />
      {/* Clinched central knot */}
      <rect x="140" y="86" width="24" height="20" rx="6" fill="#ca8a04" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Tension pull arrows + strain ticks */}
      <DirectionArrow x1={68} y1={74} x2={28} y2={74} color="#ef4444" width={3} head={7} />
      <DirectionArrow x1={236} y1={74} x2={276} y2={74} color="#ef4444" width={3} head={7} />
      <path d="M 142 74 L 136 66 M 162 74 L 168 66" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  loud: () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={112} cy={166} rx={68} ry={7} />
      {/* Vibrating megaphone blasting huge sound waves + maxed-out 5-bar decibel meter */}
      <g className="vv-box vv-anim-shiver">
        <rect x="34" y="86" width="22" height="26" rx="5" fill="#1e293b" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 46 112 L 54 142 L 68 140 L 60 112 Z" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
        <polygon points="56,84 128,50 128,148 56,114" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="114,57 128,50 128,148 114,141" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      </g>
      {/* Expanding acoustic shockwaves */}
      <path d="M 144 76 A 28 28 0 0 1 144 122" fill="none" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
      <path d="M 162 60 A 48 48 0 0 1 162 138" fill="none" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 180 44 A 68 68 0 0 1 180 154" fill="none" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />
      {/* Maxed 5/5 decibel level bars on right */}
      {[0, 1, 2, 3, 4].map((i) => {
        const bh = 28 + i * 22
        const bx = 216 + i * 13
        const fill = i >= 3 ? '#ef4444' : i === 2 ? '#f97316' : '#facc15'
        return <rect key={i} x={bx} y={154 - bh} width="9" height={bh} rx="3" fill={fill} stroke="#1e2f47" strokeWidth="1.8" />
      })}
    </VocabSvgCanvas>
  ),

  quiet: () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={108} cy={166} rx={62} ry={7} />
      {/* Calm cushioned hush circle around speaker emitting only a tiny whisper dot */}
      <circle cx="96" cy="98" r="52" fill="#ccfbf1" stroke="#5eead4" strokeWidth="2.2" strokeDasharray="6 5" />
      <rect x="64" y="84" width="20" height="28" rx="4" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.3" />
      <polygon points="84,84 114,64 114,132 84,112" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" strokeLinejoin="round" />
      {/* Tiny single soft whisper arc */}
      <path d="M 126 91 A 10 10 0 0 1 126 105" fill="none" stroke="#0d9488" strokeWidth="2.8" strokeLinecap="round" />
      {/* 5-bar decibel meter dropped all the way down to bar 1 (quietest level) */}
      {[0, 1, 2, 3, 4].map((i) => {
        const bh = 28 + i * 22
        const bx = 196 + i * 14
        const active = i === 0
        return (
          <rect
            key={i}
            x={bx}
            y={154 - bh}
            width="10"
            height={bh}
            rx="3"
            fill={active ? '#14b8a6' : '#e2e8f0'}
            stroke={active ? '#1e2f47' : '#cbd5e1'}
            strokeWidth={active ? 2.2 : 1.6}
          />
        )
      })}
      <DirectionArrow x1={201} y1={86} x2={201} y2={118} color="#0d9488" width={3.2} head={7.5} />
    </VocabSvgCanvas>
  ),

  sharp: (uid = 'sharp') => {
    const id = uid || 'sharp'
    return (
      <VocabSvgCanvas bg="#f4f8fd">
        <defs>
          <linearGradient id={`${id}-blade`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
        </defs>
        <GroundShadow cx={154} cy={166} rx={98} ry={8} />
        {/* Sheet cleanly sliced in half by the razor-sharp edge */}
        <path d="M 156 34 L 222 28 L 214 78 L 162 82 Z" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 176 106 L 238 118 L 226 158 L 166 146 Z" fill="#fde68a" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Gleaming chef's knife with needle-fine tip & bright white bevel */}
        <g transform="rotate(-18 148 98)">
          <rect x="34" y="82" width="66" height="20" rx="7" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
          <circle cx="52" cy="92" r="2.8" fill="#cbd5e1" />
          <circle cx="78" cy="92" r="2.8" fill="#cbd5e1" />
          <path
            d="M 98 80 L 248 84 C 228 116 168 124 98 118 Z"
            fill={`url(#${id}-blade)`}
            stroke="#1e2f47"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M 102 113 Q 174 118 242 86" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
        </g>
        {/* Dazzling star glint right on the needle-sharp tip */}
        <StarFourPoint cx={244} cy={62} r={12} fill="#fbbf24" className="vv-anim-twinkle" />
      </VocabSvgCanvas>
    )
  },

  /* ========================================================================
     GROUP 4: Identifying details (3 terms)
     ======================================================================== */

  age: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={154} cy={168} rx={108} ry={8} />
      {/* Life-stage growth progression on left (child -> youth -> adult) */}
      <DirectionArrow x1={26} y1={154} x2={158} y2={154} color="#7c3aed" width={2.8} head={7} />
      {[
        { cx: 46, r: 7, h: 20, fill: '#c4b5fd' },
        { cx: 88, r: 9, h: 34, fill: '#8b5cf6' },
        { cx: 132, r: 11, h: 50, fill: '#6d28d9' },
      ].map(({ cx, r, h, fill }, idx) => (
        <g key={idx}>
          <circle cx={cx} cy={146 - h - r - 3} r={r} fill={fill} stroke="#1e2f47" strokeWidth="2" />
          <rect x={cx - r - 1} y={146 - h} width={r * 2 + 2} height={h} rx="6" fill={fill} stroke="#1e2f47" strokeWidth="2" />
        </g>
      ))}
      {/* Festive birthday cake with 3 flickering candles counting years of AGE */}
      <ellipse cx="226" cy="154" rx="46" ry="8" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" />
      <rect x="188" y="110" width="76" height="42" rx="8" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.4" />
      <path
        d="M 188 118 Q 198 128 208 118 T 228 118 T 248 118 T 264 118 L 264 110 L 188 110 Z"
        fill="#f472b6"
        stroke="#1e2f47"
        strokeWidth="2"
      />
      {[204, 226, 248].map((cx) => (
        <g key={cx}>
          <rect x={cx - 3.5} y="84" width="7" height="26" rx="2" fill="#60a5fa" stroke="#1e2f47" strokeWidth="1.8" />
          <path
            d={`M ${cx} 68 Q ${cx + 6} 76 ${cx} 82 Q ${cx - 6} 76 ${cx} 68 Z`}
            fill="#fbbf24"
            stroke="#ea580c"
            strokeWidth="1.5"
            className="vv-box vv-anim-flame"
          />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  brand: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={166} rx={104} ry={8} />
      {/* Matching shoe/product box in back bearing signature shield-crown trademark */}
      <rect x="40" y="42" width="128" height="86" rx="8" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="34" y="34" width="140" height="18" rx="5" fill="#2563eb" stroke="#1e2f47" strokeWidth="2.3" />
      <polygon points="104,64 120,70 116,92 104,100 92,92 88,70" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Hangtag + focal trademark shield-star BRAND emblem */}
      <path d="M 168 62 L 194 46" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <g>
        <rect x="184" y="38" width="84" height="114" rx="12" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
        <circle cx="226" cy="52" r="4.5" fill="#f4f8fd" />
        {/* Signature golden trademark shield & crown crest */}
        <polygon
          points="226,66 252,76 246,112 226,126 206,112 200,76"
          fill="#fbbf24"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon
          points="212,98 214,84 221,91 226,80 231,91 238,84 240,98"
          fill="#1e293b"
          strokeLinejoin="round"
        />
      </g>
      {/* Sleek sneaker silhouette in foreground bearing the same mini gold crest */}
      <path
        d="M 52 146 L 166 146 Q 172 132 152 128 L 118 118 L 104 102 L 76 106 L 68 126 L 52 132 Z"
        fill="#2563eb"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="50" y="146" width="118" height="10" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="96,118 106,122 103,134 96,138 89,134 86,122" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      <DirectionArrow x1={164} y1={96} x2={192} y2={96} color="#ef4444" width={3.2} head={7.5} />
    </VocabSvgCanvas>
  ),

  price: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={168} rx={98} ry={8} />
      {/* Hanging retail price tag with numeric "$25" + gleaming coin stack */}
      <path d="M 92 22 Q 72 34 86 52" fill="none" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '88px 48px' }}>
        <g transform="rotate(-12 134 96)">
          <path
            d="M 68 62 L 98 40 L 204 68 L 186 136 L 80 108 Z"
            fill="#fef3c7"
            stroke="#1e2f47"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="88" cy="68" r="6" fill="#f4f8fd" stroke="#1e2f47" strokeWidth="2.2" />
          <text
            x="144"
            y="99"
            textAnchor="middle"
            fill="#15803d"
            fontSize="28"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            $25
          </text>
          {[172, 177, 181, 186].map((bx, i) => (
            <line key={i} x1={bx} y1="76" x2={bx - 8} y2="112" stroke="#334155" strokeWidth={i % 2 === 0 ? 2.2 : 1.3} />
          ))}
        </g>
      </g>
      {/* Stack of gleaming golden coins on right */}
      {[148, 134, 120, 106].map((cy, idx) => (
        <g key={idx}>
          <path
            d={`M 214 ${cy} L 214 ${cy + 10} A 26 8 0 0 0 266 ${cy + 10} L 266 ${cy} Z`}
            fill="#f59e0b"
            stroke="#1e2f47"
            strokeWidth="2.2"
          />
          <ellipse cx="240" cy={cy} rx="26" ry="8" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.2" />
        </g>
      ))}
      <StarFourPoint cx={256} cy={82} r={8} fill="#eab308" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
