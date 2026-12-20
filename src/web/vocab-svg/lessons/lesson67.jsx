import React from 'react'
import {
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

const INK = '#1e2f47'

function StarFivePoint({
  cx,
  cy,
  r = 16,
  innerRatio = 0.42,
  fill = '#fbbf24',
  stroke = INK,
  strokeWidth = 2.2,
  className = '',
}) {
  const x = Number(cx)
  const y = Number(cy)
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rad = i % 2 === 0 ? r : r * innerRatio
    return `${(x + Math.cos(a) * rad).toFixed(1)},${(y + Math.sin(a) * rad).toFixed(1)}`
  }).join(' ')
  return (
    <polygon
      points={pts}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      className={className || undefined}
    />
  )
}

function Sunglasses({ cx, cy, scale = 1 }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <rect x="-11" y="-4" width="9.5" height="6.5" rx="2" fill="#0f172a" stroke={INK} strokeWidth="1.4" />
      <rect x="1.5" y="-4" width="9.5" height="6.5" rx="2" fill="#0f172a" stroke={INK} strokeWidth="1.4" />
      <line x1="-1.5" y1="-2" x2="1.5" y2="-2" stroke={INK} strokeWidth="1.6" />
      <line x1="-8.5" y1="-2.2" x2="-5.5" y2="0.5" stroke="#93c5fd" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="4" y1="-2.2" x2="7" y2="0.5" stroke="#93c5fd" strokeWidth="1.3" strokeLinecap="round" />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Celebrity and fame (9 terms)
     ======================================================================== */
  'become a celebrity': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-spot`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      {/* Spotlight cone on the right stage */}
      <polygon points="204,10 250,10 278,166 176,166" fill={`url(#${uid}-spot)`} />
      <GroundShadow cx={74} cy={166} rx={34} ry={7} />
      <GroundShadow cx={226} cy={168} rx={46} ry={8} />

      {/* Left: everyday ordinary person */}
      <g>
        <path
          d="M 50 164 C 50 132 98 132 98 164 Z"
          fill="#94a3b8"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M 66 138 L 74 148 L 82 138" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
        <circle cx="74" cy="112" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
        <path d="M 59 109 C 60 94 88 94 89 109 C 82 103 66 103 59 109 Z" fill="#64748b" stroke={INK} strokeWidth="2" />
        <circle cx="69" cy="113" r="1.7" fill={INK} />
        <circle cx="79" cy="113" r="1.7" fill={INK} />
        <path d="M 70 119 Q 74 122 78 119" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Center transformation arc + animated arrow */}
      <path
        d="M 106 126 Q 144 74 176 92"
        stroke="#f59e0b"
        strokeWidth="3"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={116} y1={108} x2={168} y2={88} color="#ea580c" width={3.6} head={9} />
      </g>

      {/* Right: red-carpet pedestal + glamorous celebrity */}
      <rect x="184" y="150" width="84" height="16" rx="5" fill="#dc2626" stroke={INK} strokeWidth="2.3" />
      <rect x="190" y="144" width="72" height="8" rx="3" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <g>
        {/* Glamorous blazer + star lapel */}
        <path
          d="M 198 144 C 198 108 254 108 254 144 Z"
          fill="#285bcc"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon points="226,116 216,144 236,144" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
        {/* Raised waving arm (INK outline FIRST, blazer fill SECOND) */}
        <path
          d="M 244 126 Q 264 108 264 88"
          fill="none"
          stroke={INK}
          strokeWidth="12.5"
          strokeLinecap="round"
        />
        <path
          d="M 244 126 Q 264 108 264 88"
          fill="none"
          stroke="#285bcc"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="264" cy="85" r="5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        {/* Head + chic hair + sunglasses */}
        <circle cx="226" cy="90" r="17" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path
          d="M 209 87 C 209 68 245 66 243 87 C 236 78 217 79 209 87 Z"
          fill="#1e293b"
          stroke={INK}
          strokeWidth="2.1"
        />
        <Sunglasses cx={226} cy={90} scale={1.08} />
        <path d="M 220 98 Q 226 103 232 98" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>

      <StarFivePoint cx={226} cy={46} r={14} fill="#fbbf24" className="vv-box vv-anim-heartbeat" />
      <StarFourPoint cx={188} cy={66} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={268} cy={58} r={7} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'celebrity': (uid) => (
    <VocabSvgCanvas bg="#172554">
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="152" cy="92" r="82" fill={`url(#${uid}-glow)`} />

      {/* Giant Walk-of-Fame five-point star backdrop */}
      <StarFivePoint cx={152} cy={90} r={68} fill="#fbbf24" stroke="#fef08a" strokeWidth={3} />
      <StarFivePoint cx={152} cy={90} r={54} fill="#f59e0b" stroke="#b45309" strokeWidth={1.8} />

      {/* Charismatic star figure in crimson tuxedo/gown */}
      <path
        d="M 114 166 C 116 122 188 122 190 166 Z"
        fill="#e11d48"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <polygon points="152,126 138,166 166,166" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <polygon points="145,132 159,132 152,139" fill="#0f172a" />

      {/* Golden star statuette held in hand */}
      <g className="vv-box vv-anim-float">
        <rect x="194" y="122" width="12" height="18" rx="2.5" fill="#fde047" stroke={INK} strokeWidth="2" />
        <StarFivePoint cx={200} cy={110} r={11} fill="#fde047" stroke={INK} strokeWidth={2} />
      </g>

      <circle cx="152" cy="92" r="22" fill="#fbd3b4" stroke={INK} strokeWidth="2.5" />
      <path
        d="M 130 89 C 130 63 175 61 174 89 C 166 76 140 77 130 89 Z"
        fill="#0f172a"
        stroke={INK}
        strokeWidth="2.2"
      />
      <Sunglasses cx={152} cy={92} scale={1.35} />
      <path d="M 144 103 Q 152 109 160 103" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Velvet rope stanchions framing the star */}
      {[46, 258].map((sx) => (
        <g key={sx}>
          <rect x={sx - 8} y="164" width="16" height="6" rx="3" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
          <rect x={sx - 3} y="122" width="6" height="44" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
          <circle cx={sx} cy="119" r="5.5" fill="#fde047" stroke={INK} strokeWidth="1.8" />
        </g>
      ))}
      <path d="M 50 128 Q 82 148 112 134" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
      <path d="M 192 134 Q 222 148 254 128" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />

      {/* Camera flash sparkles */}
      <StarFourPoint cx={66} cy={52} r={10} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={240} cy={46} r={9} fill="#fef08a" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={82} cy={94} r={7} fill="#fde047" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'celebrity culture': () => (
    <VocabSvgCanvas bg="#f5f3ff">
      {/* Central celebrity billboard halo */}
      <circle cx="152" cy="72" r="44" fill="#ede9fe" stroke="#c4b5fd" strokeWidth="2.2" />
      <circle cx="152" cy="72" r="34" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      {/* Crown above billboard */}
      <polygon
        points="134,34 140,20 152,30 164,20 170,34"
        fill="#fde047"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Star portrait inside */}
      <path d="M 130 100 C 132 82 172 82 174 100" fill="#ec4899" stroke={INK} strokeWidth="2.2" />
      <circle cx="152" cy="68" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <Sunglasses cx={152} cy={68} scale={1} />
      <path d="M 147 75 Q 152 79 157 75" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />

      {/* Glossy gossip magazine on left */}
      <g transform="rotate(-12 62 72)" className="vv-box vv-anim-float">
        <rect x="34" y="42" width="52" height="66" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <rect x="34" y="42" width="52" height="15" rx="6" fill="#ec4899" stroke={INK} strokeWidth="2" />
        <StarFivePoint cx={60} cy={74} r={12} fill="#fbbf24" stroke={INK} strokeWidth={1.8} />
        <line x1="42" y1="94" x2="78" y2="94" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        <line x1="42" y1="101" x2="68" y2="101" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Entertainment screen on right */}
      <g transform="rotate(10 242 72)" className="vv-box vv-anim-float-delay">
        <rect x="214" y="44" width="56" height="44" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <rect x="220" y="50" width="44" height="28" rx="3" fill="#dbeafe" />
        <StarFivePoint cx={242} cy={64} r={9} fill="#f59e0b" stroke={INK} strokeWidth={1.6} />
        <line x1="226" y1="82" x2="258" y2="82" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Obsessed crowd of smartphones + hearts + eyes along bottom */}
      {[58, 108, 152, 196, 246].map((x, idx) => (
        <g key={x}>
          <circle cx={x} cy={164} r="13" fill={idx % 2 === 0 ? '#6366f1' : '#3b82f6'} stroke={INK} strokeWidth="2" />
          <rect
            x={x - 9}
            y={128 + (idx % 2) * 5}
            width="18"
            height="28"
            rx="4"
            fill="#1e293b"
            stroke={INK}
            strokeWidth="2"
          />
          <rect x={x - 6} y={132 + (idx % 2) * 5} width="12" height="19" rx="2" fill="#bae6fd" />
        </g>
      ))}

      {/* Floating hearts rising toward the celebrity */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 110 116 C 102 108 103 98 110 98 C 113 98 115 101 115 103 C 115 101 117 98 120 98 C 127 98 128 108 120 116 L 115 120 Z"
          fill="#f43f5e"
          stroke={INK}
          strokeWidth="1.7"
        />
      </g>
      <g className="vv-box vv-anim-slide-up">
        <path
          d="M 186 118 C 178 110 179 100 186 100 C 189 100 191 103 191 105 C 191 103 193 100 196 100 C 203 100 204 110 196 118 L 191 122 Z"
          fill="#ec4899"
          stroke={INK}
          strokeWidth="1.7"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'influencer': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={96} cy={170} rx={36} ry={6} />
      <GroundShadow cx={204} cy={170} rx={52} ry={8} />

      {/* Studio ring light + tripod + mounted smartphone */}
      <line x1="96" y1="112" x2="96" y2="166" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <line x1="96" y1="146" x2="72" y2="170" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="96" y1="146" x2="120" y2="170" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />

      {/* Glowing ring light halo */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '96px 76px' }}>
        <circle cx="96" cy="76" r="42" fill="none" stroke="#bae6fd" strokeWidth="8" opacity="0.55" />
      </g>
      <circle cx="96" cy="76" r="35" fill="none" stroke={INK} strokeWidth="9" />
      <circle cx="96" cy="76" r="35" fill="none" stroke="#ffffff" strokeWidth="5" />

      {/* Smartphone clipped inside ring light */}
      <rect x="85" y="56" width="22" height="40" rx="4" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <rect x="88" y="60" width="16" height="31" rx="2" fill="#dbeafe" />
      <circle cx="99" cy="64" r="2.5" fill="#ef4444" className="vv-box vv-anim-pulse-ring" />
      <circle cx="99" cy="64" r="2" fill="#ef4444" />

      {/* Influencer creator on right holding featured product */}
      <path
        d="M 168 168 C 170 122 242 122 244 168 Z"
        fill="#7c3aed"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 194 128 L 206 146 L 218 128" fill="#ede9fe" stroke={INK} strokeWidth="2" />
      {/* Creator head + trendy headphones */}
      <path d="M 184 92 A 22 22 0 0 1 228 92" fill="none" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="179" y="86" width="7" height="14" rx="3.5" fill="#ec4899" stroke={INK} strokeWidth="1.8" />
      <rect x="226" y="86" width="7" height="14" rx="3.5" fill="#ec4899" stroke={INK} strokeWidth="1.8" />
      <circle cx="206" cy="94" r="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 187 90 C 188 68 225 68 225 90 C 216 80 197 80 187 90 Z" fill="#854d0e" stroke={INK} strokeWidth="2" />
      <circle cx="199" cy="94" r="2.1" fill={INK} />
      <circle cx="212" cy="94" r="2.1" fill={INK} />
      <path d="M 199 102 Q 206 108 213 102" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />

      {/* Product bottle held up with sparkle */}
      <g className="vv-box vv-anim-float">
        <rect x="148" y="96" width="22" height="32" rx="5" fill="#fb7185" stroke={INK} strokeWidth="2.2" />
        <rect x="154" y="89" width="10" height="7" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        <StarFourPoint cx={159} cy={112} r={5.5} fill="#ffffff" />
      </g>

      {/* Floating engagement pills */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="128" y="34" width="38" height="22" rx="11" fill="#ec4899" stroke={INK} strokeWidth="2" />
        <text x="147" y="49" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">+1</text>
      </g>
      <StarFourPoint cx={256} cy={58} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'paparazzi': () => (
    <VocabSvgCanvas bg="#162038">
      {/* Startled celebrity in center shielding face */}
      <path
        d="M 122 172 C 124 128 180 128 182 172 Z"
        fill="#be123c"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="152" cy="102" r="19" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 133 98 C 134 76 171 76 171 98 C 162 88 142 88 133 98 Z" fill="#f59e0b" stroke={INK} strokeWidth="2" />
      <Sunglasses cx={152} cy={101} scale={1.18} />
      <circle cx="152" cy="112" r="3" fill={INK} />
      {/* Hand raised shielding flash */}
      <path d="M 126 142 Q 118 114 134 104" stroke="#be123c" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="136" cy="102" rx="7" ry="9" transform="rotate(-20 136 102)" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

      {/* Left paparazzi telephoto cameras */}
      {[
        { y: 54, rot: 14 },
        { y: 118, rot: -8 },
      ].map((c, idx) => (
        <g key={`L-${idx}`} transform={`translate(18, ${c.y}) rotate(${c.rot})`}>
          <rect x="0" y="6" width="34" height="26" rx="5" fill="#334155" stroke="#0f172a" strokeWidth="2.2" />
          <rect x="8" y="-4" width="16" height="10" rx="2" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.8" />
          <rect x="32" y="10" width="42" height="18" rx="3" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2.2" />
          <rect x="64" y="8" width="10" height="22" rx="2" fill="#0f172a" />
        </g>
      ))}

      {/* Right paparazzi telephoto cameras */}
      {[
        { y: 58, rot: -14 },
        { y: 122, rot: 8 },
      ].map((c, idx) => (
        <g key={`R-${idx}`} transform={`translate(286, ${c.y}) scale(-1, 1) rotate(${c.rot})`}>
          <rect x="0" y="6" width="34" height="26" rx="5" fill="#334155" stroke="#0f172a" strokeWidth="2.2" />
          <rect x="8" y="-4" width="16" height="10" rx="2" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.8" />
          <rect x="32" y="10" width="42" height="18" rx="3" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2.2" />
          <rect x="64" y="8" width="10" height="22" rx="2" fill="#0f172a" />
        </g>
      ))}

      {/* Blinding strobe flash bursts */}
      <StarFourPoint cx={104} cy={66} r={18} fill="#fef08a" className="vv-anim-twinkle" />
      <StarFourPoint cx={200} cy={68} r={17} fill="#ffffff" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={102} cy={126} r={15} fill="#ffffff" className="vv-anim-twinkle-3" />
      <StarFourPoint cx={204} cy={128} r={16} fill="#fde047" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'red carpet': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Grand marble stairs at venue entrance */}
      <rect x="92" y="24" width="120" height="14" rx="3" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <rect x="82" y="38" width="140" height="12" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <rect x="72" y="50" width="160" height="12" rx="3" fill="#e2e8f0" stroke={INK} strokeWidth="2" />

      {/* Perspective plush crimson carpet */}
      <polygon
        points="116,50 188,50 242,178 62,178"
        fill="#dc2626"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Gold woven border trim */}
      <line x1="122" y1="52" x2="76" y2="176" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      <line x1="182" y1="52" x2="228" y2="176" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />

      {/* Brass stanchions + velvet ropes in perspective */}
      {[
        [98, 72, 0.72],
        [78, 114, 0.86],
        [52, 160, 1],
      ].map(([lx, ly, sc], i) => {
        const rx = 304 - lx
        return (
          <g key={i}>
            <g transform={`translate(${lx}, ${ly}) scale(${sc})`}>
              <ellipse cx="0" cy="4" rx="9" ry="3.5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
              <rect x="-2.5" y="-30" width="5" height="34" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
              <circle cx="0" cy="-32" r="4.8" fill="#fde047" stroke={INK} strokeWidth="1.8" />
            </g>
            <g transform={`translate(${rx}, ${ly}) scale(${sc})`}>
              <ellipse cx="0" cy="4" rx="9" ry="3.5" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
              <rect x="-2.5" y="-30" width="5" height="34" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
              <circle cx="0" cy="-32" r="4.8" fill="#fde047" stroke={INK} strokeWidth="1.8" />
            </g>
          </g>
        )
      })}
      <path d="M 98 50 Q 84 74 78 88" stroke="#991b1b" strokeWidth="4" strokeLinecap="round" />
      <path d="M 78 88 Q 62 118 52 130" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 206 50 Q 220 74 226 88" stroke="#991b1b" strokeWidth="4" strokeLinecap="round" />
      <path d="M 226 88 Q 242 118 252 130" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" />

      {/* Focal indicator + flashes */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={84} x2={152} y2={118} color="#fde047" width={3.6} head={9} />
      </g>
      <StarFourPoint cx={42} cy={74} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={262} cy={78} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'reality show': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={174} rx={88} ry={7} />
      {/* Widescreen TV monitor */}
      <rect x="30" y="20" width="244" height="142" rx="12" fill="#1e293b" stroke={INK} strokeWidth="2.6" />
      <rect x="40" y="30" width="224" height="122" rx="7" fill="#fef3c7" stroke={INK} strokeWidth="1.8" />
      <rect x="132" y="162" width="40" height="8" rx="3" fill="#475569" stroke={INK} strokeWidth="2" />
      <rect x="110" y="168" width="84" height="6" rx="3" fill="#334155" stroke={INK} strokeWidth="2" />

      {/* Cutaway house interior inside TV */}
      <rect x="41" y="124" width="222" height="27" rx="3" fill="#fed7aa" />
      {/* Living room sofa */}
      <rect x="86" y="106" width="128" height="28" rx="7" fill="#fb7185" stroke={INK} strokeWidth="2" />
      <rect x="78" y="114" width="16" height="24" rx="5" fill="#f43f5e" stroke={INK} strokeWidth="2" />
      <rect x="206" y="114" width="16" height="24" rx="5" fill="#f43f5e" stroke={INK} strokeWidth="2" />

      {/* Two dramatic housemates reacting */}
      <circle cx="118" cy="88" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <path d="M 102 126 C 104 104 132 104 134 126 Z" fill="#3b82f6" stroke={INK} strokeWidth="2" />
      <circle cx="182" cy="88" r="13" fill="#dfa378" stroke={INK} strokeWidth="2" />
      <path d="M 166 126 C 168 104 196 104 198 126 Z" fill="#10b981" stroke={INK} strokeWidth="2" />

      {/* Dramatic exclamation bubble between housemates */}
      <g className="vv-box vv-anim-bounce">
        <rect x="139" y="54" width="26" height="24" rx="7" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <polygon points="148,78 156,78 150,85" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <text x="152" y="71" textAnchor="middle" fill="#ef4444" fontSize="14" fontWeight="900">!</text>
      </g>

      {/* Ceiling PTZ cameras filming them 24/7 inside the house */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '54px 36px' }}>
        <line x1="54" y1="30" x2="54" y2="42" stroke={INK} strokeWidth="3" />
        <rect x="46" y="40" width="22" height="13" rx="3" fill="#334155" stroke={INK} strokeWidth="1.8" />
      </g>
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '248px 36px' }}>
        <line x1="248" y1="30" x2="248" y2="42" stroke={INK} strokeWidth="3" />
        <rect x="234" y="40" width="22" height="13" rx="3" fill="#334155" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Red recording beacon in corner */}
      <circle cx="56" cy="140" r="5" fill="#ef4444" className="vv-box vv-anim-pulse-ring" />
      <circle cx="56" cy="140" r="4" fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'talent show': (uid) => (
    <VocabSvgCanvas bg="#172554">
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {/* Stage spotlight */}
      <polygon points="128,8 176,8 214,122 90,122" fill={`url(#${uid}-beam)`} />

      {/* Stage platform */}
      <ellipse cx="152" cy="116" rx="88" ry="16" fill="#b45309" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="152" cy="112" rx="84" ry="13" fill="#f59e0b" stroke={INK} strokeWidth="2" />

      {/* Performer singing into mic on stage */}
      <circle cx="152" cy="56" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 136 108 C 138 74 166 74 168 108 Z" fill="#ec4899" stroke={INK} strokeWidth="2.2" />
      <line x1="172" y1="66" x2="172" y2="110" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="172" cy="64" r="4.2" fill="#e2e8f0" stroke={INK} strokeWidth="1.6" />

      {/* Floating musical notes */}
      <g className="vv-box vv-anim-float">
        <circle cx="116" cy="58" r="4" fill="#fde047" />
        <path d="M 120 58 L 120 42 L 128 45" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="192" cy="50" r="4" fill="#38bdf8" />
        <path d="M 196 50 L 196 34 L 204 37" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Foreground 3-judge panel desk + buzzers + score paddle 10 */}
      <rect x="42" y="142" width="220" height="38" rx="8" fill="#1e293b" stroke="#60a5fa" strokeWidth="2.4" />
      {[88, 152, 216].map((jx, idx) => (
        <g key={jx}>
          <circle cx={jx} cy={128} r="11" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.8" />
          <path d={`M ${jx - 16} 144 C ${jx - 14} 134 ${jx + 14} 134 ${jx + 16} 144 Z`} fill="#334155" />
          <rect
            x={jx - 14}
            y="152"
            width="28"
            height="18"
            rx="4"
            fill={idx === 1 ? '#fbbf24' : '#ef4444'}
            stroke={INK}
            strokeWidth="1.8"
          />
        </g>
      ))}
      {/* Raised score 10 paddle */}
      <g className="vv-box vv-anim-bounce">
        <line x1="172" y1="136" x2="178" y2="116" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        <rect x="166" y="96" width="28" height="22" rx="5" fill="#fde047" stroke={INK} strokeWidth="2" />
        <text x="180" y="111" textAnchor="middle" fill={INK} fontSize="12" fontWeight="900">10</text>
      </g>
    </VocabSvgCanvas>
  ),

  'opening night': (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      <defs>
        <linearGradient id={`${uid}-search`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Night sky moon & stars */}
      <CrescentMoon cx={46} cy={38} r={14} />
      <StarFourPoint cx={258} cy={32} r={7} fill="#fde047" className="vv-anim-twinkle" />
      <StarFourPoint cx={232} cy={52} r={5} fill="#ffffff" className="vv-anim-twinkle-2" />

      {/* Sweeping premiere searchlights */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '48px 176px' }}>
        <polygon points="48,176 92,8 134,8" fill={`url(#${uid}-search)`} />
      </g>
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '256px 176px' }}>
        <polygon points="256,176 170,8 212,8" fill={`url(#${uid}-search)`} />
      </g>

      {/* Grand theater proscenium */}
      <rect x="64" y="42" width="176" height="128" rx="10" fill="#fef3c7" stroke="#fbbf24" strokeWidth="3" />
      <rect x="76" y="54" width="152" height="114" rx="6" fill="#fffbeb" />

      {/* Parting crimson velvet curtains */}
      <path
        d="M 76 54 L 132 54 Q 114 110 92 168 L 76 168 Z"
        fill="#dc2626"
        stroke={INK}
        strokeWidth="2.2"
        className="vv-anim-wave"
      />
      <path
        d="M 228 54 L 172 54 Q 190 110 212 168 L 228 168 Z"
        fill="#dc2626"
        stroke={INK}
        strokeWidth="2.2"
        className="vv-anim-wave-delay"
      />
      {/* Top valance */}
      <path
        d="M 64 42 L 240 42 L 240 62 Q 218 72 196 62 Q 174 72 152 62 Q 130 72 108 62 Q 86 72 64 62 Z"
        fill="#b91c1c"
        stroke={INK}
        strokeWidth="2.2"
      />

      {/* Premiere #1 star emblem in glowing stage center */}
      <StarFivePoint cx={152} cy={108} r={24} fill="#fbbf24" stroke={INK} strokeWidth={2.3} />
      <text x="152" y="114" textAnchor="middle" fill={INK} fontSize="14" fontWeight="900">#1</text>

      {/* Entrance red carpet strip */}
      <polygon points="128,168 176,168 192,188 112,188" fill="#ef4444" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: News and media content (14 terms)
     ======================================================================== */
  'attention-grabbing': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Dazzling starburst poster/megaphone on left */}
      <g className="vv-box vv-anim-heartbeat">
        <polygon
          points="96,24 114,48 144,36 134,66 162,82 136,102 152,130 120,126 112,158 90,134 62,150 68,118 38,108 62,86 44,58 76,60"
          fill="#fde047"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="100" cy="92" r="28" fill="#ef4444" stroke={INK} strokeWidth="2.4" />
        <text x="100" y="103" textAnchor="middle" fill="#ffffff" fontSize="30" fontWeight="900">!</text>
      </g>

      {/* Three pairs of wide eyes magnetically pulled toward the burst */}
      {[50, 96, 142].map((ey, idx) => (
        <g key={ey}>
          <g className="vv-box vv-anim-slide-left">
            <DirectionArrow x1={212} y1={ey} x2={170} y2={ey + (idx - 1) * -6} color="#285bcc" width={2.8} head={7} />
          </g>
          {/* Wide open cartoon eyes */}
          <ellipse cx="236" cy={ey} rx="11" ry="13" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="258" cy={ey} rx="11" ry="13" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
          <circle cx="232" cy={ey} r="5" fill={INK} />
          <circle cx="254" cy={ey} r="5" fill={INK} />
          <circle cx="230.5" cy={ey - 2} r="1.6" fill="#ffffff" />
          <circle cx="252.5" cy={ey - 2} r="1.6" fill="#ffffff" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'exclusive interview': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: excluded outside press behind locked velvet barrier */}
      <g opacity="0.58">
        {[58, 96, 134].map((my, idx) => (
          <g key={my} transform={`translate(22, ${my})`}>
            <rect x="0" y="-8" width="32" height="16" rx="4" fill="#64748b" stroke={INK} strokeWidth="1.8" />
            <circle cx="38" cy="0" r="8" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />
            {idx === 1 && <circle cx="14" cy="0" r="5" fill="#cbd5e1" />}
          </g>
        ))}
      </g>

      {/* VIP velvet partition line + padlock badge */}
      <line x1="94" y1="22" x2="94" y2="170" stroke="#dc2626" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
      <rect x="78" y="80" width="32" height="26" rx="6" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
      <path d="M 87 80 L 87 73 A 7 7 0 0 1 101 73 L 101 80" fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx="94" cy="93" r="3" fill={INK} />

      {/* Right private VIP lounge card (1:1 interview) */}
      <rect x="116" y="24" width="166" height="144" rx="16" fill="#ffffff" stroke="#fbbf24" strokeWidth="3" />
      <rect x="172" y="14" width="54" height="22" rx="11" fill="#285bcc" stroke={INK} strokeWidth="2" />
      <text x="199" y="29" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">1 : 1</text>

      {/* Journalist with single mic + celebrity guest */}
      <circle cx="154" cy="88" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 134 148 C 136 112 172 112 174 148 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      {/* Connected arm & hand extending single microphone */}
      <path d="M 164 130 L 178 117" stroke={INK} strokeWidth="11.5" strokeLinecap="round" />
      <path d="M 164 130 L 178 117" stroke="#285bcc" strokeWidth="7.2" strokeLinecap="round" />
      <line x1="179" y1="116" x2="198" y2="103" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="200" cy="101" r="6" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <circle cx="179" cy="116" r="4.8" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />

      {/* Star guest */}
      <circle cx="240" cy="86" r="15" fill="#dfa378" stroke={INK} strokeWidth="2.2" />
      <Sunglasses cx={240} cy={86} scale={0.95} />
      <path d="M 218 148 C 220 110 260 110 262 148 Z" fill="#7c3aed" stroke={INK} strokeWidth="2.2" />
      <StarFivePoint cx={256} cy={52} r={9} fill="#fbbf24" className="vv-box vv-anim-twinkle" />

      {/* Speech bubble exchange */}
      <g className="vv-box vv-anim-float">
        <rect x="176" y="50" width="44" height="22" rx="8" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
        <line x1="185" y1="58" x2="211" y2="58" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="185" y1="65" x2="203" y2="65" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'headline news': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={174} rx={96} ry={7} />
      {/* Broadcast TV monitor */}
      <rect x="26" y="18" width="252" height="148" rx="12" fill="#0f172a" stroke={INK} strokeWidth="2.6" />
      <rect x="36" y="28" width="232" height="128" rx="6" fill="#1e3a8a" />

      {/* Top urgent crimson banner */}
      <rect x="36" y="28" width="232" height="26" rx="6" fill="#dc2626" />
      <circle cx="52" cy="41" r="6" fill="#ffffff" className="vv-box vv-anim-pulse-ring" />
      <circle cx="52" cy="41" r="4.5" fill="#fde047" />
      <rect x="66" y="36" width="128" height="10" rx="5" fill="#ffffff" />

      {/* Spinning studio globe in upper-right */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '216px 88px' }}>
        <circle cx="216" cy="88" r="24" fill="#2563eb" stroke="#93c5fd" strokeWidth="2" />
        <ellipse cx="216" cy="88" rx="11" ry="24" fill="none" stroke="#93c5fd" strokeWidth="1.6" />
        <line x1="192" y1="88" x2="240" y2="88" stroke="#93c5fd" strokeWidth="1.6" />
      </g>

      {/* News anchor at studio desk */}
      <circle cx="114" cy="80" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 99 77 C 100 61 128 61 129 77 Z" fill="#1e293b" />
      <path d="M 88 124 C 90 96 138 96 140 124 Z" fill="#334155" stroke={INK} strokeWidth="2.2" />
      <polygon points="114,98 109,122 119,122" fill="#ef4444" />
      <rect x="62" y="118" width="108" height="18" rx="4" fill="#f8fafc" stroke={INK} strokeWidth="2" />

      {/* Prominent lower-third headline bar */}
      <rect x="44" y="132" width="216" height="18" rx="4" fill="#fbbf24" stroke={INK} strokeWidth="2" />
      <rect x="52" y="138" width="24" height="6" rx="3" fill="#dc2626" />
      <g className="vv-box vv-anim-slide-left">
        <rect x="86" y="138" width="114" height="6" rx="3" fill={INK} />
      </g>
    </VocabSvgCanvas>
  ),

  'media': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Radial connector lines */}
      <line x1="152" y1="96" x2="74" y2="50" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="4 4" />
      <line x1="152" y1="96" x2="230" y2="50" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="4 4" />
      <line x1="152" y1="96" x2="74" y2="142" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="4 4" />
      <line x1="152" y1="96" x2="230" y2="142" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="4 4" />

      {/* Central broadcast hub */}
      <circle cx="152" cy="96" r="28" fill="#285bcc" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="96" r="24" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="152" cy="96" rx="10" ry="22" fill="none" stroke="#bae6fd" strokeWidth="1.8" />
      <line x1="128" y1="96" x2="176" y2="96" stroke="#bae6fd" strokeWidth="1.8" />

      {/* 1. Top-left: Television */}
      <g>
        <rect x="36" y="22" width="76" height="54" rx="9" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
        <rect x="46" y="30" width="56" height="34" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="1.8" />
        <polygon points="69,41 69,53 81,47" fill="#ffffff" />
        <line x1="62" y1="76" x2="86" y2="76" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* 2. Top-right: Print Newspaper */}
      <g>
        <rect x="192" y="22" width="76" height="54" rx="9" fill="#fef3c7" stroke={INK} strokeWidth="2.2" />
        <rect x="204" y="30" width="52" height="38" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <line x1="210" y1="38" x2="250" y2="38" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <rect x="210" y="45" width="18" height="16" rx="2" fill="#93c5fd" />
        <line x1="233" y1="47" x2="250" y2="47" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <line x1="233" y1="53" x2="250" y2="53" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <line x1="233" y1="59" x2="246" y2="59" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* 3. Bottom-left: Radio / Audio Mic */}
      <g>
        <rect x="36" y="116" width="76" height="54" rx="9" fill="#ede9fe" stroke={INK} strokeWidth="2.2" />
        <rect x="68" y="125" width="12" height="20" rx="6" fill="#7c3aed" stroke={INK} strokeWidth="1.8" />
        <path d="M 62 136 A 12 12 0 0 0 86 136" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="74" y1="148" x2="74" y2="160" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="65" y1="160" x2="83" y2="160" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* 4. Bottom-right: Mobile / Web */}
      <g>
        <rect x="192" y="116" width="76" height="54" rx="9" fill="#ccfbf1" stroke={INK} strokeWidth="2.2" />
        <rect x="218" y="123" width="24" height="40" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
        <rect x="222" y="128" width="16" height="12" rx="2" fill="#14b8a6" />
        <line x1="222" y1="145" x2="238" y2="145" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
        <line x1="222" y1="151" x2="234" y2="151" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'newspaper headline': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={176} rx={88} ry={7} />
      {/* Newspaper front page */}
      <rect x="50" y="18" width="192" height="154" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <line x1="64" y1="30" x2="228" y2="30" stroke="#94a3b8" strokeWidth="2" />
      <line x1="64" y1="35" x2="228" y2="35" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Highlighted banner headline zone */}
      <rect
        x="58"
        y="42"
        width="176"
        height="38"
        rx="7"
        fill="#fef08a"
        stroke="#ea580c"
        strokeWidth="2.8"
      />
      <rect x="68" y="50" width="156" height="9" rx="4.5" fill={INK} />
      <rect x="68" y="64" width="118" height="9" rx="4.5" fill={INK} />

      {/* Muted body columns & photo below to contrast with headline */}
      <rect x="66" y="90" width="72" height="48" rx="4" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.6" />
      {[92, 102, 112, 122, 132, 146, 156].map((ly) => (
        <line
          key={ly}
          x1={ly < 142 ? 148 : 66}
          y1={ly}
          x2="226"
          y2={ly}
          stroke="#cbd5e1"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ))}

      {/* Bold animated focal arrow pointing directly at the headline */}
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={284} y1={61} x2={242} y2={61} color="#ef4444" width={4} head={10} />
      </g>
    </VocabSvgCanvas>
  ),

  'sensationalize': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Left: tiny ordinary everyday incident (small spilled cup) */}
      <ellipse cx="52" cy="142" rx="30" ry="7" fill="#cbd5e1" />
      <rect x="38" y="122" width="18" height="14" rx="3" transform="rotate(75 47 129)" fill="#93c5fd" stroke={INK} strokeWidth="2" />
      <ellipse cx="64" cy="138" rx="9" ry="3.5" fill="#60a5fa" />

      {/* Center: exaggerating megaphone-prism shooting lightning bolts */}
      <polygon
        points="92,118 144,82 144,142 92,130"
        fill="#fbbf24"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="82" y="116" width="10" height="16" rx="3" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <DirectionArrow x1={148} y1={112} x2={174} y2={104} color="#ea580c" width={3.4} head={8} />

      {/* Right: giant over-the-top dramatic tabloid screen with volcano/fireball & !!! */}
      <rect x="178" y="22" width="106" height="148" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="178" y="22" width="106" height="26" rx="10" fill="#dc2626" stroke={INK} strokeWidth="2.2" />
      <text x="231" y="41" textAnchor="middle" fill="#fde047" fontSize="17" fontWeight="900">!!!</text>

      {/* Giant exaggerated fireball inside tabloid */}
      <g className="vv-box vv-anim-flame">
        <path
          d="M 231 56 C 258 76 268 108 252 134 C 242 150 220 150 210 134 C 194 108 204 76 231 56 Z"
          fill="#f97316"
          stroke={INK}
          strokeWidth="2.2"
        />
        <path
          d="M 231 80 C 246 94 250 114 240 130 C 234 138 228 138 222 130 C 212 114 216 94 231 80 Z"
          fill="#fde047"
        />
      </g>
      <StarFourPoint cx={196} cy={68} r={8} fill="#ef4444" className="vv-anim-twinkle" />
      <StarFourPoint cx={268} cy={72} r={8} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'article': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Subtle two-page magazine spread in background */}
      <rect x="38" y="34" width="228" height="132" rx="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.8" />
      <line x1="152" y1="34" x2="152" y2="166" stroke="#94a3b8" strokeWidth="1.8" />

      {/* Lifted focal article card */}
      <GroundShadow cx={152} cy={176} rx={70} ry={7} />
      <rect x="86" y="16" width="132" height="156" rx="10" fill="#ffffff" stroke="#285bcc" strokeWidth="2.6" />

      {/* Title bar + author avatar byline */}
      <rect x="100" y="28" width="104" height="9" rx="4.5" fill={INK} />
      <rect x="100" y="42" width="74" height="7" rx="3.5" fill="#475569" />
      <circle cx="106" cy="60" r="6" fill="#3b82f6" />
      <line x1="117" y1="60" x2="160" y2="60" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

      {/* Inline figure + wrapped article paragraphs */}
      <rect x="100" y="74" width="44" height="38" rx="5" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.8" />
      <circle cx="114" cy="86" r="5" fill="#fbbf24" />
      <polygon points="104,108 120,92 132,108" fill="#0d9488" />
      <polygon points="120,108 132,96 140,108" fill="#14b8a6" />

      {[78, 88, 98, 108].map((y) => (
        <line key={y} x1="152" y1={y} x2="204" y2={y} stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
      ))}
      {[122, 132, 142, 152].map((y, idx) => (
        <line
          key={y}
          x1="100"
          y1={y}
          x2={idx === 3 ? 174 : 204}
          y2={y}
          stroke="#64748b"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ))}
    </VocabSvgCanvas>
  ),

  'interview': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Studio side table between seats */}
      <rect x="136" y="138" width="32" height="28" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2" />

      {/* Left interviewer holding notepad & microphone */}
      <path d="M 52 168 C 54 122 106 122 108 168 Z" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      <circle cx="80" cy="96" r="17" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 63 93 C 64 74 96 74 97 93 C 88 84 72 84 63 93 Z" fill="#1e293b" stroke={INK} strokeWidth="2" />
      <circle cx="85" cy="96" r="2" fill={INK} />
      <path d="M 80 104 Q 86 108 90 104" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
      {/* Arm & hand extending microphone */}
      <path d="M 96 138 L 136 117" stroke={INK} strokeWidth="12.4" strokeLinecap="round" />
      <path d="M 96 138 L 136 117" stroke="#285bcc" strokeWidth="8" strokeLinecap="round" />
      <line x1="136" y1="117" x2="148" y2="106" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="151" cy="103" r="6.5" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <circle cx="137" cy="116" r="5.2" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />

      {/* Right interviewee answering */}
      <path d="M 196 168 C 198 122 250 122 252 168 Z" fill="#0d9488" stroke={INK} strokeWidth="2.4" />
      <circle cx="224" cy="96" r="17" fill="#dfa378" stroke={INK} strokeWidth="2.4" />
      <path d="M 207 93 C 208 73 240 73 241 93 C 232 84 216 84 207 93 Z" fill="#78350f" stroke={INK} strokeWidth="2" />
      <circle cx="219" cy="96" r="2" fill={INK} />
      <path d="M 214 104 Q 219 109 225 104" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />

      {/* Question bubble (?) & Answer bubble */}
      <g className="vv-box vv-anim-float">
        <rect x="96" y="38" width="44" height="32" rx="10" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
        <polygon points="106,70 116,70 104,79" fill="#dbeafe" stroke={INK} strokeWidth="2" />
        <text x="118" y="60" textAnchor="middle" fill="#285bcc" fontSize="18" fontWeight="900">?</text>
      </g>
      <g className="vv-box vv-anim-float-delay">
        <rect x="162" y="42" width="54" height="32" rx="10" fill="#ccfbf1" stroke={INK} strokeWidth="2.2" />
        <polygon points="196,74 206,74 208,83" fill="#ccfbf1" stroke={INK} strokeWidth="2" />
        <line x1="174" y1="54" x2="204" y2="54" stroke="#0f766e" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="174" y1="62" x2="196" y2="62" stroke="#0f766e" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'news': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={172} rx={96} ry={7} />
      {/* Global world news sphere + live signal arcs */}
      <circle cx="106" cy="100" r="48" fill="#3b82f6" stroke={INK} strokeWidth="2.5" />
      <path
        d="M 80 74 Q 98 68 106 84 Q 114 98 96 112 Q 82 118 76 100 Z"
        fill="#4ade80"
        stroke={INK}
        strokeWidth="1.6"
      />
      <path
        d="M 118 72 Q 138 78 136 102 Q 130 124 116 122 Q 112 104 118 72 Z"
        fill="#4ade80"
        stroke={INK}
        strokeWidth="1.6"
      />
      <ellipse cx="106" cy="100" rx="22" ry="48" fill="none" stroke="#dbeafe" strokeWidth="1.5" opacity="0.7" />
      <line x1="58" y1="100" x2="154" y2="100" stroke="#dbeafe" strokeWidth="1.5" opacity="0.7" />

      {/* Broadcast tower & live pulse rings */}
      <circle cx="106" cy="40" r="10" fill="#ef4444" className="vv-box vv-anim-pulse-ring" />
      <circle cx="106" cy="40" r="5" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <line x1="106" y1="45" x2="106" y2="52" stroke={INK} strokeWidth="2.5" />

      {/* Fresh news dispatch bulletin card */}
      <g className="vv-box vv-anim-float">
        <rect x="144" y="42" width="126" height="114" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <rect x="144" y="42" width="126" height="24" rx="12" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
        <circle cx="160" cy="54" r="4" fill="#fde047" />
        <rect x="172" y="50" width="76" height="8" rx="4" fill="#ffffff" />
        <rect x="158" y="78" width="44" height="34" rx="5" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1.6" />
        <line x1="210" y1="84" x2="256" y2="84" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        <line x1="210" y1="96" x2="252" y2="96" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="210" y1="108" x2="244" y2="108" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="158" y1="126" x2="256" y2="126" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="158" y1="138" x2="236" y2="138" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'newspaper': () => (
    <VocabSvgCanvas bg="#f5ead6">
      <GroundShadow cx={154} cy={170} rx={98} ry={8} />
      {/* Back folded page stack */}
      <rect x="64" y="34" width="194" height="132" rx="8" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
      <rect x="58" y="28" width="194" height="132" rx="8" fill="#f1f5f9" stroke={INK} strokeWidth="2.2" />

      {/* Main folded broadsheet front page */}
      <rect x="46" y="22" width="196" height="134" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      {/* Curved left fold spine */}
      <path d="M 46 30 A 8 8 0 0 1 54 22 L 58 22 L 58 156 L 54 156 A 8 8 0 0 1 46 148 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2" />

      {/* Masthead rules */}
      <rect x="70" y="32" width="156" height="10" rx="5" fill={INK} />
      <line x1="70" y1="48" x2="226" y2="48" stroke={INK} strokeWidth="2" />
      <line x1="70" y1="52" x2="226" y2="52" stroke="#94a3b8" strokeWidth="1.2" />

      {/* 3-column print layout + halftone photo */}
      <rect x="70" y="60" width="96" height="54" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
      <circle cx="88" cy="76" r="7" fill="#64748b" />
      <polygon points="74,112 104,84 128,112" fill="#475569" />
      <polygon points="112,112 136,90 162,112" fill="#64748b" />

      {/* Column rules & print lines */}
      {[64, 74, 84, 94, 104, 114, 126, 136, 144].map((y) => (
        <line key={`c3-${y}`} x1="176" y1={y} x2="226" y2={y} stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      ))}
      {[124, 134, 144].map((y) => (
        <g key={`bot-${y}`}>
          <line x1="70" y1={y} x2="114" y2={y} stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="122" y1={y} x2="166" y2={y} stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'photo': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={172} rx={84} ry={7} />
      {/* Secondary landscape snapshot behind */}
      <g transform="rotate(-11 98 98)">
        <rect x="44" y="44" width="110" height="106" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <rect x="54" y="54" width="90" height="72" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="1.6" />
        <circle cx="76" cy="72" r="8" fill="#fbbf24" />
        <polygon points="54,126 84,92 114,126" fill="#16a34a" />
        <polygon points="94,126 122,98 144,126" fill="#15803d" />
      </g>

      {/* Foreground glossy portrait photograph */}
      <g transform="rotate(4 184 96)">
        <rect x="116" y="22" width="136" height="146" rx="7" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
        <rect x="128" y="34" width="112" height="104" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
        {/* Sunny hills + cheerful portrait inside photo */}
        <path d="M 128 116 Q 168 100 240 118 L 240 138 L 128 138 Z" fill="#86efac" />
        <circle cx="218" cy="54" r="10" fill="#fde047" />
        <path d="M 156 138 C 158 106 206 106 208 138 Z" fill="#f43f5e" stroke={INK} strokeWidth="2" />
        <circle cx="182" cy="86" r="16" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        <path d="M 166 83 C 167 66 197 66 198 83 C 190 75 174 75 166 83 Z" fill="#1e293b" />
        <circle cx="177" cy="86" r="1.8" fill={INK} />
        <circle cx="187" cy="86" r="1.8" fill={INK} />
        <path d="M 177 93 Q 182 98 187 93" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        {/* Glossy corner sheen */}
        <line x1="136" y1="44" x2="154" y2="38" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      </g>
    </VocabSvgCanvas>
  ),

  'podcast': () => (
    <VocabSvgCanvas bg="#1e1b4b">
      {/* Boom arm */}
      <polyline
        points="24,158 56,88 96,68"
        fill="none"
        stroke="#64748b"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="56" cy="88" r="6" fill="#fbbf24" stroke={INK} strokeWidth="2" />

      {/* Over-ear studio headphones framing condenser mic */}
      <path d="M 68 86 A 34 34 0 0 1 136 86" fill="none" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
      <rect x="60" y="82" width="12" height="26" rx="6" fill="#ec4899" stroke={INK} strokeWidth="2" />
      <rect x="132" y="82" width="12" height="26" rx="6" fill="#ec4899" stroke={INK} strokeWidth="2" />

      {/* Studio condenser microphone */}
      <rect x="86" y="64" width="32" height="54" rx="16" fill="#fbbf24" stroke={INK} strokeWidth="2.4" />
      <line x1="88" y1="88" x2="116" y2="88" stroke={INK} strokeWidth="2" />
      <line x1="94" y1="74" x2="110" y2="74" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
      <line x1="94" y1="81" x2="110" y2="81" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
      <path d="M 78 96 A 24 24 0 0 0 126 96" fill="none" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
      <line x1="102" y1="120" x2="102" y2="154" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
      <rect x="82" y="152" width="40" height="8" rx="4" fill="#94a3b8" stroke={INK} strokeWidth="2" />

      {/* Podcast audio player + equalizer waveform */}
      <rect x="158" y="48" width="122" height="96" rx="14" fill="#312e81" stroke="#818cf8" strokeWidth="2.2" />
      <circle cx="184" cy="96" r="15" fill="#ec4899" stroke="#ffffff" strokeWidth="2" />
      <polygon points="180,89 180,103 192,96" fill="#ffffff" />

      {[210, 220, 230, 240, 250, 260].map((bx, i) => {
        const h = [34, 52, 26, 46, 38, 24][i]
        return (
          <rect
            key={bx}
            x={bx}
            y={96 - h / 2}
            width="5.5"
            height={h}
            rx="2.7"
            fill={i % 2 === 0 ? '#38bdf8' : '#fbbf24'}
            className="vv-box vv-anim-grow"
          />
        )
      })}
    </VocabSvgCanvas>
  ),

  'video': () => (
    <VocabSvgCanvas bg="#eef4fb">
      <GroundShadow cx={152} cy={174} rx={104} ry={7} />
      {/* Widescreen video player frame */}
      <rect x="30" y="20" width="244" height="146" rx="14" fill="#0f172a" stroke={INK} strokeWidth="2.6" />
      <rect x="40" y="30" width="224" height="104" rx="8" fill="#bae6fd" />

      {/* Moving scenery inside video frame */}
      <path d="M 40 108 Q 118 88 264 112 L 264 134 L 40 134 Z" fill="#4ade80" />
      <g className="vv-box vv-anim-slide-right">
        <circle cx="88" cy="56" r="10" fill="#ffffff" opacity="0.9" />
        <circle cx="98" cy="54" r="12" fill="#ffffff" opacity="0.9" />
        <circle cx="109" cy="57" r="9" fill="#ffffff" opacity="0.9" />
      </g>

      {/* Center Play Button */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 82px' }}>
        <circle cx="152" cy="82" r="26" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />
        <polygon points="145,70 145,94 166,82" fill="#ffffff" />
      </g>

      {/* Video scrubber bar */}
      <polygon points="46,146 46,156 55,151" fill="#ffffff" />
      <line x1="66" y1="151" x2="246" y2="151" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1="66" y1="151" x2="164" y2="151" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
      <circle cx="164" cy="151" r="6" fill="#ffffff" stroke="#ef4444" strokeWidth="2.5" />
    </VocabSvgCanvas>
  ),

  'website': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={176} rx={106} ry={7} />
      {/* Browser window */}
      <rect x="28" y="18" width="248" height="150" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <path d="M 28 30 A 12 12 0 0 1 40 18 L 264 18 A 12 12 0 0 1 276 30 L 276 48 L 28 48 Z" fill="#e2ecf9" stroke={INK} strokeWidth="2.2" />

      {/* Window dots + URL bar with globe */}
      <circle cx="44" cy="33" r="4" fill="#ef4444" />
      <circle cx="57" cy="33" r="4" fill="#fbbf24" />
      <circle cx="70" cy="33" r="4" fill="#22c55e" />
      <rect x="86" y="25" width="176" height="16" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.6" />
      <circle cx="97" cy="33" r="5" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.4" />
      <line x1="92" y1="33" x2="102" y2="33" stroke="#285bcc" strokeWidth="1.1" />
      <line x1="108" y1="33" x2="196" y2="33" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />

      {/* Hero banner + CTA */}
      <rect x="42" y="58" width="220" height="52" rx="8" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.8" />
      <rect x="54" y="68" width="96" height="8" rx="4" fill="#1e3a8a" />
      <rect x="54" y="81" width="70" height="6" rx="3" fill="#64748b" />
      <rect x="54" y="93" width="46" height="11" rx="5.5" fill="#285bcc" />
      <circle cx="224" cy="84" r="16" fill="#60a5fa" />

      {/* Three responsive content cards */}
      {[42, 118, 194].map((cx, i) => (
        <g key={cx}>
          <rect x={cx} y="120" width="68" height="36" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
          <rect x={cx + 8} y="128" width="24" height="6" rx="3" fill={['#f59e0b', '#10b981', '#8b5cf6'][i]} />
          <line x1={cx + 8} y1="142" x2={cx + 56} y2="142" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}

      {/* Clicking arrow cursor */}
      <g className="vv-box vv-anim-bounce">
        <polygon
          points="98,98 104,118 110,112 116,120 120,117 114,109 121,107"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Social media actions and accounts (7 terms)
     ======================================================================== */
  'account': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={176} rx={88} ry={7} />
      {/* User profile / account card */}
      <rect x="52" y="18" width="200" height="152" rx="16" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <path d="M 52 34 A 16 16 0 0 1 68 18 L 236 18 A 16 16 0 0 1 252 34 L 252 68 L 52 68 Z" fill="#285bcc" stroke={INK} strokeWidth="2.2" />

      {/* Settings/key badge in top right */}
      <circle cx="232" cy="36" r="9" fill="#dbeafe" stroke={INK} strokeWidth="1.8" />
      <circle cx="232" cy="36" r="3.5" fill="#285bcc" />

      {/* Circular user avatar + verified check */}
      <circle cx="152" cy="68" r="28" fill="#fef3c7" stroke="#ffffff" strokeWidth="4" />
      <circle cx="152" cy="68" r="28" fill="none" stroke={INK} strokeWidth="2.3" />
      <circle cx="152" cy="61" r="10" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <path d="M 135 88 C 137 74 167 74 169 88" fill="#f97316" stroke={INK} strokeWidth="2" />

      <circle cx="173" cy="85" r="8" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
      <polyline points="169,85 172,88 177,82" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Handle @ bar */}
      <text x="116" y="114" textAnchor="middle" fill="#285bcc" fontSize="14" fontWeight="900">@</text>
      <rect x="126" y="105" width="66" height="9" rx="4.5" fill="#334155" />

      {/* Three account metric blocks */}
      {[72, 130, 188].map((bx, idx) => (
        <g key={bx}>
          <rect x={bx} y="126" width="44" height="30" rx="7" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.8" />
          <rect x={bx + 10} y="134" width="24" height="6" rx="3" fill={idx === 1 ? '#285bcc' : '#64748b'} />
          <rect x={bx + 14} y="145" width="16" height="4" rx="2" fill="#94a3b8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'comment': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Background social post card */}
      <rect x="34" y="20" width="144" height="128" rx="12" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="54" cy="38" r="8" fill="#fbbf24" />
      <rect x="68" y="34" width="64" height="7" rx="3.5" fill="#cbd5e1" />
      <rect x="46" y="52" width="120" height="68" rx="6" fill="#dbeafe" />
      <polygon points="54,120 86,88 116,120" fill="#60a5fa" />
      <polygon points="98,120 128,94 158,120" fill="#3b82f6" />

      {/* Prominent foreground comment bubble */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 118 76 L 256 76 A 14 14 0 0 1 270 90 L 270 140 A 14 14 0 0 1 256 154 L 146 154 L 122 172 L 126 154 L 118 154 A 14 14 0 0 1 104 140 L 104 90 A 14 14 0 0 1 118 76 Z"
          fill="#285bcc"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="128" cy="104" r="11" fill="#fde047" stroke={INK} strokeWidth="2" />
        <line x1="148" y1="98" x2="246" y2="98" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <line x1="148" y1="112" x2="232" y2="112" stroke="#bfdbfe" strokeWidth="4" strokeLinecap="round" />
        <line x1="148" y1="126" x2="204" y2="126" stroke="#bfdbfe" strokeWidth="4" strokeLinecap="round" />
        {/* Typing dots */}
        <circle cx="224" cy="138" r="3.2" fill="#fde047" />
        <circle cx="236" cy="138" r="3.2" fill="#fde047" />
        <circle cx="248" cy="138" r="3.2" fill="#fde047" />
      </g>
    </VocabSvgCanvas>
  ),

  'follow': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Follower avatars on left connecting toward creator */}
      {[
        { cx: 56, cy: 62, fill: '#60a5fa' },
        { cx: 56, cy: 130, fill: '#34d399' },
      ].map((f, idx) => (
        <g key={idx}>
          <circle cx={f.cx} cy={f.cy} r="22" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
          <circle cx={f.cx} cy={f.cy - 5} r="7.5" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />
          <path d={`M ${f.cx - 12} ${f.cy + 14} C ${f.cx - 10} ${f.cy + 3} ${f.cx + 10} ${f.cy + 3} ${f.cx + 12} ${f.cy + 14}`} fill={f.fill} stroke={INK} strokeWidth="1.8" />
        </g>
      ))}

      {/* Animated arrows connecting followers to creator */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={88} y1={68} x2={146} y2={84} color="#285bcc" width={3.2} head={8} />
        <DirectionArrow x1={88} y1={124} x2={146} y2={108} color="#285bcc" width={3.2} head={8} />
      </g>

      {/* Right: Creator card + pulsing Person-Plus button */}
      <rect x="162" y="28" width="112" height="136" rx="16" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <circle cx="218" cy="72" r="24" fill="#ede9fe" stroke={INK} strokeWidth="2.2" />
      <circle cx="218" cy="66" r="9" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <path d="M 203 88 C 205 76 231 76 233 88" fill="#7c3aed" stroke={INK} strokeWidth="2" />
      <StarFivePoint cx={240} cy={50} r={8} fill="#fbbf24" stroke={INK} strokeWidth={1.6} />

      {/* Prominent blue [+ person] button */}
      <g className="vv-box vv-anim-heartbeat">
        <rect x="180" y="114" width="76" height="32" rx="16" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
        <circle cx="206" cy="126" r="4.5" fill="#ffffff" />
        <path d="M 197 139 C 198 132 214 132 215 139" fill="#ffffff" />
        <line x1="230" y1="124" x2="230" y2="136" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
        <line x1="224" y1="130" x2="236" y2="130" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'like': () => (
    <VocabSvgCanvas bg="#fff5f7">
      {/* Subtle photo post card behind */}
      <rect x="54" y="22" width="196" height="148" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" />
      <rect x="70" y="38" width="164" height="86" rx="10" fill="#fce7f3" />

      {/* Royal-blue thumbs-up emblem on left */}
      <circle cx="118" cy="108" r="34" fill="#285bcc" stroke={INK} strokeWidth="2.5" />
      <rect x="98" y="104" width="10" height="20" rx="2.5" fill="#93c5fd" stroke={INK} strokeWidth="1.8" />
      <path
        d="M 108 104 L 116 88 C 118 84 124 85 123 91 L 121 99 L 134 99 C 138 99 139 104 137 107 L 134 121 C 133 124 130 124 126 124 L 108 124 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Giant pulsing coral heart on right */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 188 128 C 154 104 158 70 175 70 C 183 70 187 78 188 82 C 189 78 193 70 201 70 C 218 70 222 104 188 128 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M 169 84 A 8 8 0 0 1 177 77" stroke="#fecaca" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Celebration sparkles + +1 */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="172" y="34" width="34" height="22" rx="11" fill="#ef4444" stroke={INK} strokeWidth="2" />
        <text x="189" y="49" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="900">+1</text>
      </g>
      <StarFourPoint cx={82} cy={62} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={234} cy={66} r={9} fill="#f43f5e" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'post': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Timeline feed frame at top */}
      <rect x="68" y="14" width="168" height="114" rx="14" fill="#e2ecf9" stroke="#cbd5e1" strokeWidth="2" />

      {/* Rising newly published post card */}
      <g className="vv-box vv-anim-slide-up">
        <rect x="86" y="28" width="132" height="94" rx="10" fill="#ffffff" stroke="#285bcc" strokeWidth="2.5" />
        <circle cx="102" cy="42" r="6" fill="#f97316" />
        <line x1="114" y1="42" x2="164" y2="42" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        <rect x="98" y="54" width="108" height="46" rx="6" fill="#bae6fd" stroke={INK} strokeWidth="1.6" />
        <circle cx="116" cy="68" r="6" fill="#fde047" />
        <polygon points="102,100 132,76 160,100" fill="#22c55e" />
        <polygon points="144,100 172,80 202,100" fill="#16a34a" />
        <line x1="98" y1="110" x2="178" y2="110" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Upward publish arrows on left & right */}
      <DirectionArrow x1={48} y1={132} x2={48} y2={78} color="#285bcc" width={3.2} head={8} />
      <DirectionArrow x1={256} y1={132} x2={256} y2={78} color="#285bcc" width={3.2} head={8} />

      {/* Smartphone bottom edge with glowing publish (+) button */}
      <path d="M 92 184 L 92 146 A 14 14 0 0 1 106 132 L 198 132 A 14 14 0 0 1 212 146 L 212 184 Z" fill="#1e293b" stroke={INK} strokeWidth="2.5" />
      <rect x="102" y="142" width="100" height="42" rx="6" fill="#f8fafc" />
      <circle cx="152" cy="160" r="14" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <line x1="152" y1="153" x2="152" y2="167" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <line x1="145" y1="160" x2="159" y2="160" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'share': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      {/* Original post card on left */}
      <rect x="30" y="40" width="96" height="112" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <rect x="42" y="52" width="72" height="54" rx="6" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.8" />
      <StarFivePoint cx={78} cy={79} r={14} fill="#fbbf24" stroke={INK} strokeWidth={1.8} />
      <line x1="42" y1="118" x2="108" y2="118" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="42" y1="130" x2="90" y2="130" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

      {/* Share icon hub */}
      <circle cx="134" cy="96" r="18" fill="#0d9488" stroke={INK} strokeWidth="2.3" />
      <path d="M 126 102 Q 128 90 139 90" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
      <polyline points="135,85 142,90 135,95" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Three branching share arrows */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={156} y1={84} x2={212} y2={48} color="#0d9488" width={3} head={8} />
        <DirectionArrow x1={158} y1={96} x2={218} y2={96} color="#0d9488" width={3} head={8} />
        <DirectionArrow x1={156} y1={108} x2={212} y2={144} color="#0d9488" width={3} head={8} />
      </g>

      {/* Three recipient friend avatars receiving the shared card */}
      {[
        { cx: 248, cy: 42, c: '#3b82f6' },
        { cx: 256, cy: 96, c: '#ec4899' },
        { cx: 248, cy: 150, c: '#f59e0b' },
      ].map((r, i) => (
        <g key={i}>
          <circle cx={r.cx} cy={r.cy} r="20" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
          <circle cx={r.cx} cy={r.cy - 4} r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="1.7" />
          <path d={`M ${r.cx - 11} ${r.cy + 12} C ${r.cx - 9} ${r.cy + 3} ${r.cx + 9} ${r.cy + 3} ${r.cx + 11} ${r.cy + 12}`} fill={r.c} stroke={INK} strokeWidth="1.7" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'social media': () => (
    <VocabSvgCanvas bg="#eef2ff">
      {/* Network web connecting 6 user nodes around central phone */}
      {[
        [72, 46],
        [232, 46],
        [52, 106],
        [252, 106],
        [86, 156],
        [218, 156],
      ].map(([nx, ny], i) => (
        <line key={`ln-${i}`} x1="152" y1="96" x2={nx} y2={ny} stroke="#a5b4fc" strokeWidth="2.4" />
      ))}
      <polygon
        points="72,46 232,46 252,106 218,156 86,156 52,106"
        fill="none"
        stroke="#c7d2fe"
        strokeWidth="1.8"
        strokeDasharray="4 4"
      />

      {/* Central smartphone hub */}
      <rect x="130" y="58" width="44" height="76" rx="9" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <rect x="135" y="66" width="34" height="58" rx="4" fill="#ffffff" />
      <rect x="139" y="72" width="26" height="20" rx="3" fill="#dbeafe" />
      <line x1="139" y1="100" x2="165" y2="100" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
      <line x1="139" y1="108" x2="159" y2="108" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

      {/* 6 diverse user avatar nodes */}
      {[
        [72, 46, '#ef4444'],
        [232, 46, '#3b82f6'],
        [52, 106, '#10b981'],
        [252, 106, '#f59e0b'],
        [86, 156, '#8b5cf6'],
        [218, 156, '#ec4899'],
      ].map(([nx, ny, c], i) => (
        <g key={`nd-${i}`}>
          <circle cx={nx} cy={ny} r="17" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
          <circle cx={nx} cy={ny - 4} r="5.5" fill="#fbd3b4" stroke={INK} strokeWidth="1.6" />
          <path d={`M ${nx - 9} ${ny + 10} C ${nx - 8} ${ny + 2} ${nx + 8} ${ny + 2} ${nx + 9} ${ny + 10}`} fill={c} stroke={INK} strokeWidth="1.6" />
        </g>
      ))}

      {/* Floating reaction badges */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="112" cy="58" r="10" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.6" />
        <path d="M 112 63 C 106 59 107 53 110 53 C 111.5 53 112 54.5 112 55.5 C 112 54.5 112.5 53 114 53 C 117 53 118 59 112 63 Z" fill="#ef4444" />
      </g>
      <g className="vv-box vv-anim-float">
        <circle cx="194" cy="60" r="10" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.6" />
        <polygon points="191,56 191,64 199,60" fill="#285bcc" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Publicity and expressions about fame (8 terms)
     ======================================================================== */
  'claim to fame': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-claim`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      {/* Spotlight highlighting the ONE proud achievement */}
      <polygon points="190,10 236,10 264,168 162,168" fill={`url(#${uid}-claim)`} />
      <GroundShadow cx={88} cy={168} rx={36} ry={7} />
      <GroundShadow cx={214} cy={168} rx={40} ry={7} />

      {/* Proud ordinary person pointing to their single famous feat */}
      <path d="M 60 166 C 62 124 114 124 116 166 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
      <circle cx="88" cy="98" r="17" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 71 95 C 72 76 104 76 105 95 C 96 86 80 86 71 95 Z" fill="#78350f" stroke={INK} strokeWidth="2" />
      <circle cx="83" cy="98" r="2" fill={INK} />
      <circle cx="93" cy="98" r="2" fill={INK} />
      <path d="M 82 105 Q 88 111 94 105" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Connected pointing arm + hand + proud arrow */}
      <path d="M 98 140 L 146 119" stroke={INK} strokeWidth="12.4" strokeLinecap="round" />
      <path d="M 98 140 L 146 119" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" />
      <circle cx="148" cy="118" r="5.2" fill="#fbd3b4" stroke={INK} strokeWidth="1.8" />
      <DirectionArrow x1={126} y1={100} x2={170} y2={88} color="#ea580c" width={3.2} head={8} />

      {/* Marble display column + gleaming #1 trophy cup */}
      <rect x="188" y="122" width="52" height="44" rx="5" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" />
      <rect x="182" y="116" width="64" height="10" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />

      <g className="vv-box vv-anim-float">
        <path
          d="M 194 60 L 234 60 L 228 92 C 226 102 202 102 200 92 Z"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 194 66 C 182 66 182 84 198 86" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        <path d="M 234 66 C 246 66 246 84 230 86" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        <rect x="208" y="100" width="12" height="10" fill="#f59e0b" stroke={INK} strokeWidth="2" />
        <rect x="198" y="108" width="32" height="8" rx="3" fill="#fbbf24" stroke={INK} strokeWidth="2" />
        <text x="214" y="83" textAnchor="middle" fill={INK} fontSize="13" fontWeight="900">#1</text>
      </g>
      <StarFourPoint cx={180} cy={48} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={250} cy={52} r={7} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'exploit': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={82} cy={170} rx={42} ry={7} />
      <GroundShadow cx={224} cy={170} rx={40} ry={7} />

      {/* Left: greedy mogul controlling puppet bar & collecting $ coins */}
      <rect x="70" y="24" width="52" height="8" rx="4" fill="#854d0e" stroke={INK} strokeWidth="2" />
      <line x1="80" y1="32" x2="206" y2="86" stroke="#64748b" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="112" y1="32" x2="232" y2="112" stroke="#64748b" strokeWidth="1.8" strokeDasharray="4 3" />

      <path d="M 48 168 C 50 122 110 122 112 168 Z" fill="#1e293b" stroke={INK} strokeWidth="2.5" />
      <polygon points="80,126 73,154 87,154" fill="#ef4444" />
      <circle cx="80" cy="96" r="18" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 62 92 C 64 72 96 72 98 92 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      <line x1="71" y1="92" x2="78" y2="95" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="89" y1="92" x2="82" y2="95" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 73 104 Q 80 110 88 103" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Money bag + coins flowing from exhausted star to mogul */}
      <g className="vv-box vv-anim-slide-left">
        {[144, 168].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy={126 - i * 12} r="11" fill="#fbbf24" stroke={INK} strokeWidth="2" />
            <text x={cx} y={130 - i * 12} textAnchor="middle" fill={INK} fontSize="12" fontWeight="900">$</text>
          </g>
        ))}
      </g>

      {/* Right: exhausted star performer drained under harsh stage light */}
      <path d="M 196 168 C 198 128 248 128 250 168 Z" fill="#ec4899" stroke={INK} strokeWidth="2.4" />
      <circle cx="222" cy="104" r="16" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      {/* Sweat drop + tired eyes */}
      <path d="M 244 94 Q 248 102 244 106 Q 240 102 244 94 Z" fill="#38bdf8" className="vv-anim-drip" />
      <line x1="214" y1="103" x2="220" y2="103" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <line x1="225" y1="103" x2="231" y2="103" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 217 112 Q 222 108 227 112" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
      <StarFivePoint cx={222} cy={68} r={10} fill="#fde047" stroke={INK} strokeWidth={1.8} />
    </VocabSvgCanvas>
  ),

  'expose': (uid) => (
    <VocabSvgCanvas bg="#162238">
      <defs>
        <linearGradient id={`${uid}-flash`} x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Bright flashlight beam cutting across darkness */}
      <polygon points="58,96 248,30 248,162" fill={`url(#${uid}-flash)`} />

      {/* Investigative flashlight on left */}
      <rect x="18" y="86" width="32" height="20" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
      <polygon points="50,86 62,80 62,112 50,106" fill="#fbbf24" stroke={INK} strokeWidth="2" />

      {/* Revealed secret scandal inside bright circle */}
      <circle cx="176" cy="96" r="46" fill="#fef9c3" opacity="0.22" />
      {/* Open secret safe/briefcase + spilled cash */}
      <rect x="144" y="106" width="58" height="38" rx="6" fill="#475569" stroke={INK} strokeWidth="2.3" />
      <rect x="148" y="84" width="50" height="24" rx="4" transform="rotate(-18 148 108)" fill="#64748b" stroke={INK} strokeWidth="2.2" />
      <rect x="160" y="98" width="26" height="14" rx="3" fill="#4ade80" stroke={INK} strokeWidth="1.8" />
      <text x="173" y="109" textAnchor="middle" fill={INK} fontSize="11" fontWeight="900">$</text>
      <text x="176" y="64" textAnchor="middle" fill="#ef4444" fontSize="22" fontWeight="900">!</text>

      {/* Heavy crimson curtain pulled sharply aside to expose the secret */}
      <g className="vv-box vv-anim-slide-right">
        <path
          d="M 222 16 L 288 16 L 288 176 L 236 176 Q 214 96 222 16 Z"
          fill="#dc2626"
          stroke={INK}
          strokeWidth="2.4"
        />
        <DirectionArrow x1={212} y1={42} x2={248} y2={42} color="#fde047" width={3.2} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  'go to somebody’s head': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={44} ry={7} />
      {/* Normal small torso at bottom */}
      <path d="M 122 172 C 124 140 180 140 182 172 Z" fill="#7c3aed" stroke={INK} strokeWidth="2.4" />

      {/* Rising golden fame bubbles streaming upward into the head */}
      <circle cx="104" cy="134" r="5" fill="#fbbf24" className="vv-anim-steam" />
      <circle cx="200" cy="130" r="6" fill="#fde047" className="vv-anim-steam-2" />
      <DirectionArrow x1={92} y1={146} x2={108} y2={104} color="#f59e0b" width={2.8} head={7} />
      <DirectionArrow x1={212} y1={146} x2={196} y2={104} color="#f59e0b" width={2.8} head={7} />

      {/* Comically inflated, floating balloon-sized ego head + tilted crown */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="84" r="46" fill="#fbd3b4" stroke={INK} strokeWidth="2.6" />
        {/* Specular balloon shine on giant head */}
        <path d="M 120 62 A 34 34 0 0 1 142 46" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        {/* Tilted gold crown */}
        <polygon
          points="124,42 132,18 148,32 164,14 176,34 182,44"
          fill="#fbbf24"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Smug closed-eyes conceited expression */}
        <path d="M 128 80 Q 136 74 144 80" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 160 80 Q 168 74 176 80" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 150 84 L 156 92 L 149 94" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 136 104 Q 154 116 170 100" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      </g>

      <StarFourPoint cx={82} cy={62} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={222} cy={58} r={9} fill="#f59e0b" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'have your name in lights': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <radialGradient id={`${uid}-marquee`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="164" cy="78" rx="126" ry="72" fill={`url(#${uid}-marquee)`} />

      {/* Illuminated Broadway marquee sign */}
      <rect x="52" y="24" width="226" height="98" rx="12" fill="#dc2626" stroke="#fbbf24" strokeWidth="3" />
      <rect x="66" y="38" width="198" height="70" rx="6" fill="#fef9c3" stroke={INK} strokeWidth="2.2" />

      {/* Chasing marquee lightbulbs around perimeter */}
      {Array.from({ length: 11 }, (_, i) => 62 + i * 20.6).map((bx, i) => (
        <g key={`tb-${i}`}>
          <circle
            cx={bx}
            cy="31"
            r="3.8"
            fill="#fde047"
            className={i % 2 === 0 ? 'vv-box vv-anim-twinkle' : 'vv-box vv-anim-twinkle-2'}
          />
          <circle
            cx={bx}
            cy="115"
            r="3.8"
            fill="#fde047"
            className={i % 2 === 1 ? 'vv-box vv-anim-twinkle' : 'vv-box vv-anim-twinkle-2'}
          />
        </g>
      ))}

      {/* Glowing star + geometric bulb-lit display blocks inside marquee (no English text) */}
      <StarFivePoint cx={96} cy={73} r={18} fill="#f59e0b" stroke={INK} strokeWidth={2} />
      {[126, 152, 178, 204, 230].map((lx, idx) => (
        <g key={lx}>
          <rect
            x={lx}
            y="54"
            width="18"
            height="38"
            rx="4"
            fill={idx % 2 === 0 ? '#f59e0b' : '#ea580c'}
            stroke={INK}
            strokeWidth="1.8"
          />
          <circle cx={lx + 9} cy="64" r="2.4" fill="#fef08a" />
          <circle cx={lx + 9} cy="82" r="2.4" fill="#fef08a" />
        </g>
      ))}

      {/* Thrilled performer at bottom-left looking up at the marquee */}
      <circle cx="44" cy="142" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 24 182 C 26 156 62 156 64 182 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
      <DirectionArrow x1={68} y1={148} x2={98} y2={126} color="#fde047" width={3} head={8} />
    </VocabSvgCanvas>
  ),

  'household name': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      {/* Neighborhood green lawn */}
      <rect x="0" y="154" width="304" height="38" fill="#86efac" />
      <line x1="0" y1="154" x2="304" y2="154" stroke={INK} strokeWidth="2.2" />

      {/* Three distinct homes across the street */}
      {[
        { x: 24, wall: '#fee2e2', roof: '#ef4444' },
        { x: 116, wall: '#fef3c7', roof: '#d97706' },
        { x: 208, wall: '#dbeafe', roof: '#2563eb' },
      ].map((h, idx) => (
        <g key={h.x}>
          <rect x={h.x + 8} y="108" width="56" height="46" rx="3" fill={h.wall} stroke={INK} strokeWidth="2.2" />
          <polygon
            points={`${h.x},110 ${h.x + 36},80 ${h.x + 72},110`}
            fill={h.roof}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x={h.x + 30} y="130" width="12" height="24" rx="2" fill="#78350f" stroke={INK} strokeWidth="1.8" />
          <rect x={h.x + 14} y="118" width="12" height="12" rx="2" fill="#fde047" stroke={INK} strokeWidth="1.6" />
          <rect x={h.x + 46} y="118" width="12" height="12" rx="2" fill="#fde047" stroke={INK} strokeWidth="1.6" />

          {/* Matching star speech bubble rising from EVERY household */}
          <g className={idx % 2 === 0 ? 'vv-box vv-anim-float' : 'vv-box vv-anim-float-delay'}>
            <rect x={h.x + 12} y="22" width="48" height="42" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
            <polygon points={`${h.x + 32},64 ${h.x + 42},64 ${h.x + 36},74`} fill="#ffffff" stroke={INK} strokeWidth="2" />
            <StarFivePoint cx={h.x + 36} cy={43} r={13} fill="#fbbf24" stroke={INK} strokeWidth={1.8} />
          </g>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'in the public eye': () => (
    <VocabSvgCanvas bg="#eef4fb">
      {/* Giant watchful public eye */}
      <path
        d="M 24 96 Q 152 10 280 96 Q 152 182 24 96 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="152" cy="96" r="50" fill="#60a5fa" stroke={INK} strokeWidth="2.5" />
      <circle cx="152" cy="96" r="34" fill="#1e3a8a" />

      {/* Specular eye highlight */}
      <circle cx="122" cy="70" r="8" fill="#ffffff" opacity="0.85" />

      {/* Celebrity figure standing right inside the iris spotlight */}
      <g className="vv-box vv-anim-float">
        <path d="M 134 128 C 136 104 168 104 170 128 Z" fill="#f43f5e" stroke="#ffffff" strokeWidth="2" />
        <circle cx="152" cy="86" r="12" fill="#fbd3b4" stroke="#ffffff" strokeWidth="2" />
        <Sunglasses cx={152} cy={86} scale={0.82} />
        <StarFourPoint cx={174} cy={74} r={6} fill="#fde047" className="vv-anim-twinkle" />
      </g>

      {/* Outer watching sightlines pointing inward */}
      <DirectionArrow x1={38} y1={34} x2={68} y2={54} color="#285bcc" width={2.6} head={7} />
      <DirectionArrow x1={266} y1={34} x2={236} y2={54} color="#285bcc" width={2.6} head={7} />
      <DirectionArrow x1={38} y1={158} x2={68} y2={138} color="#285bcc" width={2.6} head={7} />
      <DirectionArrow x1={266} y1={158} x2={236} y2={138} color="#285bcc" width={2.6} head={7} />
    </VocabSvgCanvas>
  ),

  'meteoric rise': (uid) => (
    <VocabSvgCanvas bg="#0f1d3a">
      <defs>
        <linearGradient id={`${uid}-trail`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.1" />
          <stop offset="55%" stopColor="#f97316" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Subtle upward grid bars showing rapid climb */}
      {[54, 102, 150, 198, 246].map((gx, i) => (
        <rect
          key={gx}
          x={gx - 8}
          y={168 - (i + 1) * 24}
          width="16"
          height={(i + 1) * 24}
          rx="4"
          fill="#1e3a8a"
          opacity="0.45"
        />
      ))}

      {/* Blazing curved meteor tail streaking steeply from bottom-left to top-right */}
      <path
        d="M 30 166 Q 124 144 226 48 L 242 64 Q 134 162 30 166 Z"
        fill={`url(#${uid}-trail)`}
      />
      <path
        d="M 34 164 Q 128 148 232 52"
        fill="none"
        stroke="#fef08a"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Blazing shooting star head at upper-right apex */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="238" cy="48" r="28" fill="#fbbf24" opacity="0.28" />
        <StarFivePoint cx={238} cy={48} r={24} fill="#fde047" stroke="#ffffff" strokeWidth={2.4} />
        <StarFivePoint cx={238} cy={48} r={12} fill="#f97316" stroke="none" strokeWidth={0} />
      </g>

      {/* Sparkling night sky stars */}
      <StarFourPoint cx={66} cy={46} r={7} fill="#ffffff" className="vv-anim-twinkle" />
      <StarFourPoint cx={136} cy={34} r={6} fill="#fde047" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={182} cy={112} r={8} fill="#fbbf24" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
