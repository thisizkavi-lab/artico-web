import React from 'react'
import {
  AnalogClockDial,
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 23: Education (62 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   ========================================================================== */

function GearWheel({
  cx,
  cy,
  rOuter = 28,
  rInner = 21,
  holeR = 9,
  teeth = 8,
  fill = '#3b82f6',
  hubFill = '#dbeafe',
  stroke = '#1e2f47',
}) {
  const step = (Math.PI * 2) / teeth
  const pts = []
  for (let i = 0; i < teeth; i += 1) {
    const a0 = i * step
    const a1 = a0 + step * 0.16
    const a2 = a0 + step * 0.44
    const a3 = a0 + step * 0.6
    const p = (ang, rad) => `${(cx + Math.cos(ang) * rad).toFixed(1)} ${(cy + Math.sin(ang) * rad).toFixed(1)}`
    pts.push(i === 0 ? `M ${p(a0, rInner)}` : `L ${p(a0, rInner)}`)
    pts.push(`L ${p(a1, rOuter)}`)
    pts.push(`L ${p(a2, rOuter)}`)
    pts.push(`L ${p(a3, rInner)}`)
  }
  pts.push('Z')
  return (
    <g>
      <path d={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth="2.3" strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={holeR + 4} fill={hubFill} stroke={stroke} strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r={holeR} fill="#ffffff" stroke={stroke} strokeWidth="2" />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: School and college subjects (27 terms)
     ======================================================================== */

  architecture: (uid) => (
    <VocabSvgCanvas bg="#edf4ff">
      <defs>
        <linearGradient id={`${uid}-bp`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <GroundShadow cx={148} cy={172} rx={108} ry={8} />
      {/* Blueprint drafting sheet */}
      <rect x="34" y="22" width="206" height="140" rx="8" fill={`url(#${uid}-bp)`} {...ST} />
      <rect x="42" y="30" width="190" height="124" rx="4" fill="none" stroke="#60a5fa" strokeWidth="1.2" opacity="0.65" />
      {/* Blueprint grid lines */}
      {[74, 106, 138, 170, 202].map((gx) => (
        <line key={gx} x1={gx} y1="30" x2={gx} y2="154" stroke="#60a5fa" strokeWidth="0.8" opacity="0.28" />
      ))}
      {[54, 78, 102, 126].map((gy) => (
        <line key={gy} x1="42" y1={gy} x2="232" y2={gy} stroke="#60a5fa" strokeWidth="0.8" opacity="0.28" />
      ))}
      {/* Classical domed building architectural elevation in crisp white lines */}
      <g stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1="60" y1="138" x2="188" y2="138" />
        <rect x="68" y="132" width="112" height="6" />
        <rect x="76" y="88" width="96" height="44" />
        <polygon points="70,88 124,62 178,88" />
        <path d="M 100 62 A 24 22 0 0 1 148 62" />
        <line x1="124" y1="34" x2="124" y2="40" />
        {[90, 108, 140, 158].map((cx) => (
          <line key={cx} x1={cx} y1="88" x2={cx} y2="132" />
        ))}
        <path d="M 114 132 L 114 108 A 10 10 0 0 1 134 108 L 134 132" />
        {/* Dimension lines */}
        <line x1="68" y1="146" x2="180" y2="146" stroke="#93c5fd" strokeWidth="1.3" />
        <line x1="68" y1="143" x2="68" y2="149" stroke="#93c5fd" strokeWidth="1.3" />
        <line x1="180" y1="143" x2="180" y2="149" stroke="#93c5fd" strokeWidth="1.3" />
      </g>
      {/* Translucent amber 45-degree drafting triangle */}
      <path
        d="M 166 168 L 270 168 L 270 68 Z M 196 154 L 256 96 L 256 154 Z"
        fill="#fbbf24"
        fillRule="evenodd"
        opacity="0.92"
        {...ST}
      />
      {[184, 200, 216, 232, 248].map((tx) => (
        <line key={tx} x1={tx} y1="168" x2={tx} y2="162" stroke="#1e2f47" strokeWidth="1.5" />
      ))}
      {/* Drafting compass */}
      <g>
        <line x1="234" y1="32" x2="214" y2="88" stroke="#1e2f47" strokeWidth="6.8" strokeLinecap="round" />
        <line x1="234" y1="32" x2="214" y2="88" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="234" y1="32" x2="254" y2="88" stroke="#1e2f47" strokeWidth="6.8" strokeLinecap="round" />
        <line x1="234" y1="32" x2="254" y2="88" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="234" cy="32" r="6" fill="#f59e0b" {...ST} />
        <rect x="231" y="20" width="6" height="8" rx="2" fill="#475569" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  art: (uid) => (
    <VocabSvgCanvas bg="#fdf6ee">
      <defs>
        <clipPath id={`${uid}-canvas`}>
          <rect x="58" y="36" width="98" height="74" rx="4" />
        </clipPath>
      </defs>
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Wooden easel legs */}
      <line x1="107" y1="20" x2="122" y2="166" stroke="#1e2f47" strokeWidth="8.5" strokeLinecap="round" />
      <line x1="107" y1="20" x2="122" y2="166" stroke="#85532c" strokeWidth="4.8" strokeLinecap="round" />
      <line x1="102" y1="22" x2="62" y2="168" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <line x1="102" y1="22" x2="62" y2="168" stroke="#b47b4c" strokeWidth="5.4" strokeLinecap="round" />
      <line x1="112" y1="22" x2="152" y2="168" stroke="#1e2f47" strokeWidth="9.5" strokeLinecap="round" />
      <line x1="112" y1="22" x2="152" y2="168" stroke="#b47b4c" strokeWidth="5.4" strokeLinecap="round" />
      <rect x="98" y="18" width="18" height="10" rx="3" fill="#b47b4c" {...ST} />
      {/* Painted canvas */}
      <g clipPath={`url(#${uid}-canvas)`}>
        <rect x="58" y="36" width="98" height="74" fill="#fde68a" />
        <circle cx="128" cy="58" r="14" fill="#fb7185" />
        <path d="M 54 92 Q 86 68 118 88 T 162 80 L 162 114 L 54 114 Z" fill="#38bdf8" />
        <path d="M 54 102 Q 92 82 132 98 T 162 94 L 162 114 L 54 114 Z" fill="#10b981" />
      </g>
      <rect x="58" y="36" width="98" height="74" rx="4" fill="none" {...ST} />
      {/* Easel horizontal shelf */}
      <rect x="50" y="110" width="114" height="8" rx="3" fill="#b47b4c" {...ST} />
      {/* Wooden kidney painter palette */}
      <path
        d="M 184 94 C 174 74 206 58 234 68 C 262 78 274 108 258 134 C 244 156 204 158 188 138 C 178 126 196 118 194 108 C 192 98 188 102 184 94 Z"
        fill="#eab676"
        {...ST}
      />
      <circle cx="204" cy="128" r="7" fill="#fdf6ee" {...ST} />
      <circle cx="206" cy="80" r="6.5" fill="#ef4444" />
      <circle cx="228" cy="78" r="6.5" fill="#fbbf24" />
      <circle cx="246" cy="92" r="6.5" fill="#3b82f6" />
      <circle cx="248" cy="114" r="6.5" fill="#10b981" />
      <circle cx="230" cy="134" r="6.5" fill="#a855f7" />
      {/* Floating artist paintbrush */}
      <g className="vv-box vv-anim-float">
        <path d="M 218 86 L 266 34 L 272 40 L 224 92 Z" fill="#7c2d12" {...ST} />
        <polygon points="214,90 220,84 226,90 220,96" fill="#cbd5e1" {...ST_THIN} />
        <path d="M 214 90 C 206 94 204 102 212 102 C 218 102 222 96 220 96 Z" fill="#ec4899" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  biology: () => (
    <VocabSvgCanvas bg="#eefaf4">
      <GroundShadow cx={92} cy={166} rx={48} ry={7} />
      {/* Zoom callout connector */}
      <line x1="108" y1="112" x2="162" y2="66" stroke="#0d9488" strokeWidth="1.8" strokeDasharray="4 4" />
      <line x1="108" y1="120" x2="164" y2="128" stroke="#0d9488" strokeWidth="1.8" strokeDasharray="4 4" />
      {/* Optical microscope */}
      <rect x="52" y="152" width="80" height="12" rx="5" fill="#334155" {...ST} />
      <path d="M 74 152 C 54 132 54 78 82 68 L 94 68 C 72 80 72 126 90 152 Z" fill="#f8fafc" {...ST} />
      <rect x="78" y="114" width="46" height="6" rx="2" fill="#1e293b" {...ST} />
      <rect x="88" y="110" width="26" height="4" rx="1" fill="#34d399" />
      {/* Eyepiece & nosepiece */}
      <g transform="rotate(-18 96 62)">
        <rect x="88" y="34" width="16" height="36" rx="3" fill="#e2e8f0" {...ST} />
        <rect x="85" y="28" width="22" height="8" rx="2" fill="#334155" {...ST} />
      </g>
      <circle cx="96" cy="76" r="8" fill="#fbbf24" {...ST} />
      <rect x="93" y="84" width="9" height="18" rx="2" fill="#64748b" {...ST} />
      <circle cx="72" cy="116" r="6" fill="#94a3b8" {...ST} />
      {/* Magnified Biology Circle: DNA double helix + living cell */}
      <circle cx="212" cy="96" r="56" fill="#ffffff" stroke="#0d9488" strokeWidth="3.2" />
      <circle cx="212" cy="96" r="50" fill="#f0fdf4" />
      {/* Double-helix DNA */}
      <g>
        {[62, 76, 90, 104, 118].map((y, idx) => (
          <line
            key={y}
            x1={idx % 2 === 0 ? 176 : 180}
            y1={y}
            x2={idx % 2 === 0 ? 202 : 198}
            y2={y}
            stroke={idx % 2 === 0 ? '#f59e0b' : '#ec4899'}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        ))}
        <path d="M 174 54 C 208 68 170 86 204 100 C 212 106 178 122 202 136" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 204 54 C 170 68 208 86 174 100 C 168 106 200 122 176 136" stroke="#10b981" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      {/* Living green cell with nucleus */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="236" cy="98" rx="20" ry="26" fill="#86efac" stroke="#15803d" strokeWidth="2.2" />
        <circle cx="236" cy="94" r="8" fill="#16a34a" stroke="#14532d" strokeWidth="1.8" />
        <circle cx="234" cy="92" r="2.5" fill="#dcfce7" />
        <ellipse cx="242" cy="112" rx="5" ry="3" fill="#34d399" stroke="#15803d" strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'business studies': () => (
    <VocabSvgCanvas bg="#f2f6fc">
      <GroundShadow cx={216} cy={168} rx={56} ry={7} />
      {/* Presentation strategy chart board */}
      <rect x="34" y="22" width="174" height="114" rx="10" fill="#ffffff" {...ST} />
      <path d="M 34 32 A 10 10 0 0 1 44 22 L 198 22 A 10 10 0 0 1 208 32 L 208 42 L 34 42 Z" fill="#1e3a8a" {...ST} />
      <circle cx="48" cy="32" r="3" fill="#fbbf24" />
      <circle cx="58" cy="32" r="3" fill="#38bdf8" />
      {/* Rising revenue bar chart */}
      <line x1="50" y1="118" x2="136" y2="118" {...ST_THIN} />
      <rect x="56" y="96" width="14" height="22" rx="2" fill="#93c5fd" {...ST_THIN} />
      <rect x="76" y="84" width="14" height="34" rx="2" fill="#60a5fa" {...ST_THIN} />
      <rect x="96" y="72" width="14" height="46" rx="2" fill="#3b82f6" {...ST_THIN} />
      <rect x="116" y="56" width="14" height="62" rx="2" fill="#16a34a" {...ST_THIN} className="vv-box vv-anim-grow" />
      <DirectionArrow x1={56} y1={84} x2={124} y2={48} color="#f97316" width={2.8} head={7} />
      {/* Pie chart */}
      <circle cx="168" cy="76" r="22" fill="#dbeafe" {...ST_THIN} />
      <path d="M 168 76 L 168 54 A 22 22 0 0 1 189 83 Z" fill="#2563eb" {...ST_THIN} />
      <path d="M 168 76 L 189 83 A 22 22 0 0 1 154 93 Z" fill="#fbbf24" {...ST_THIN} />
      {/* Executive leather briefcase in foreground */}
      <path d="M 200 92 L 200 82 A 6 6 0 0 1 206 76 L 228 76 A 6 6 0 0 1 234 82 L 234 92" fill="none" stroke="#78350f" strokeWidth="4.5" />
      <rect x="168" y="90" width="98" height="72" rx="9" fill="#b45309" {...ST} />
      <path d="M 168 99 A 9 9 0 0 1 177 90 L 257 90 A 9 9 0 0 1 266 99 L 266 122 Q 217 132 168 122 Z" fill="#d97706" {...ST} />
      <rect x="190" y="118" width="10" height="14" rx="2" fill="#fbbf24" {...ST_THIN} />
      <rect x="234" y="118" width="10" height="14" rx="2" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  chemistry: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={148} cy={168} rx={98} ry={8} />
      {/* Connecting glass tube */}
      <path d="M 92 58 L 92 34 Q 92 24 102 24 L 182 24 Q 192 24 192 34 L 192 64" fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
      <path d="M 92 58 L 92 34 Q 92 24 102 24 L 182 24 Q 192 24 192 34 L 192 64" fill="none" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
      {/* Erlenmeyer conical flask */}
      <path d="M 62 148 L 82 88 L 102 88 L 122 148 Q 126 158 114 158 L 70 158 Q 58 158 62 148 Z" fill="#10b981" />
      <path d="M 80 56 L 80 86 L 56 148 Q 52 160 66 160 L 118 160 Q 132 160 128 148 L 104 86 L 104 56" fill="none" {...ST} />
      <rect x="76" y="50" width="32" height="7" rx="3" fill="#e2e8f0" {...ST} />
      <path d="M 70 144 L 82 108" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      {/* Fizz bubbles */}
      <circle cx="88" cy="118" r="3.5" fill="#a7f3d0" className="vv-anim-steam" />
      <circle cx="98" cy="106" r="2.8" fill="#a7f3d0" className="vv-anim-steam-2" />
      {/* Round-bottom boiling flask */}
      <circle cx="192" cy="122" r="36" fill="#f8fafc" {...ST} />
      <path d="M 158 114 A 34 34 0 1 0 226 114 Q 208 120 192 114 Q 176 108 158 114 Z" fill="#ec4899" />
      <rect x="182" y="60" width="20" height="28" fill="#f8fafc" {...ST} />
      <rect x="178" y="54" width="28" height="7" rx="3" fill="#e2e8f0" {...ST} />
      <path d="M 168 128 A 24 24 0 0 0 182 148" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
      <circle cx="188" cy="102" r="4" fill="#fbcfe8" className="vv-anim-steam" />
      <circle cx="198" cy="92" r="3" fill="#fbcfe8" className="vv-anim-steam-2" />
      {/* Molecular hexagonal ring */}
      <g transform="translate(248, 62)">
        <polygon points="0,-20 18,-10 18,10 0,20 -18,10 -18,-10" fill="none" stroke="#475569" strokeWidth="2" />
        <circle cx="0" cy="-20" r="4.5" fill="#3b82f6" {...ST_THIN} />
        <circle cx="18" cy="-10" r="4.5" fill="#ef4444" {...ST_THIN} />
        <circle cx="18" cy="10" r="4.5" fill="#3b82f6" {...ST_THIN} />
        <circle cx="0" cy="20" r="4.5" fill="#10b981" {...ST_THIN} />
        <circle cx="-18" cy="10" r="4.5" fill="#3b82f6" {...ST_THIN} />
        <circle cx="-18" cy="-10" r="4.5" fill="#f59e0b" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'design and technology': () => (
    <VocabSvgCanvas bg="#f3f7fc">
      <GroundShadow cx={224} cy={164} rx={52} ry={7} />
      {/* Left: CAD digital wireframe screen */}
      <rect x="26" y="34" width="108" height="122" rx="10" fill="#1e293b" {...ST} />
      <rect x="34" y="42" width="92" height="100" rx="5" fill="#0f172a" />
      {/* Isometric wireframe cube inside CAD */}
      <g stroke="#38bdf8" strokeWidth="1.7" strokeLinejoin="round" fill="none">
        <polygon points="80,54 108,70 108,102 80,118 52,102 52,70" />
        <line x1="80" y1="54" x2="80" y2="86" strokeDasharray="3 3" opacity="0.6" />
        <line x1="52" y1="70" x2="80" y2="86" />
        <line x1="108" y1="70" x2="80" y2="86" />
        <line x1="80" y1="86" x2="80" y2="118" />
        <circle cx="80" cy="70" r="7" stroke="#fbbf24" />
      </g>
      <circle cx="80" cy="149" r="3" fill="#64748b" />
      {/* Transformation arrow */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={142} y1={94} x2={168} y2={94} color="#f97316" width={3.4} head={8} />
      </g>
      {/* Right: Built physical engineered prototype + spinning gear + caliper */}
      <polygon points="224,62 264,84 264,128 224,150 184,128 184,84" fill="#fb923c" {...ST} />
      <polygon points="224,62 264,84 224,106 184,84" fill="#fdba74" {...ST} />
      <polygon points="224,106 264,84 264,128 224,150" fill="#ea580c" {...ST} />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '224px 82px' }}>
        <GearWheel cx={224} cy={82} rOuter={20} rInner={14} holeR={5} teeth={8} fill="#0d9488" hubFill="#ccfbf1" />
      </g>
      {/* Steel ruler / caliper bar below */}
      <rect x="176" y="154" width="96" height="10" rx="2" fill="#e2e8f0" {...ST_THIN} />
      {[188, 200, 212, 224, 236, 248, 260].map((rx) => (
        <line key={rx} x1={rx} y1="154" x2={rx} y2="159" stroke="#1e2f47" strokeWidth="1.4" />
      ))}
    </VocabSvgCanvas>
  ),

  drama: () => (
    <VocabSvgCanvas bg="#1e1b38">
      {/* Stage spotlight beams */}
      <polygon points="74,0 148,192 52,192" fill="#fef08a" opacity="0.1" />
      <polygon points="230,0 252,192 156,192" fill="#c4b5fd" opacity="0.1" />
      {/* Crimson theater curtains */}
      <path d="M 0 0 L 58 0 Q 52 84 36 144 Q 44 166 48 192 L 0 192 Z" fill="#b91c1c" {...ST} />
      <path d="M 304 0 L 246 0 Q 252 84 268 144 Q 260 166 256 192 L 304 192 Z" fill="#b91c1c" {...ST} />
      <path d="M 0 0 L 304 0 L 304 28 Q 266 44 228 26 Q 190 44 152 26 Q 114 44 76 26 Q 38 44 0 28 Z" fill="#dc2626" {...ST} />
      {/* Gold curtain tie-backs */}
      <path d="M 0 134 Q 24 142 38 136" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 304 134 Q 280 142 266 136" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Comedy mask (joyful golden ivory) */}
      <g className="vv-box vv-anim-float">
        <g transform="rotate(-10 118 100)">
          <path d="M 86 64 Q 118 54 150 64 L 146 112 Q 142 142 118 146 Q 94 142 90 112 Z" fill="#fef3c7" {...ST} />
          <path d="M 98 86 Q 105 78 112 86" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M 124 86 Q 131 78 138 86" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M 98 108 Q 118 134 138 108 Q 118 116 98 108 Z" fill="#ef4444" {...ST} />
          <circle cx="96" cy="98" r="4" fill="#fca5a5" opacity="0.7" />
          <circle cx="140" cy="98" r="4" fill="#fca5a5" opacity="0.7" />
        </g>
      </g>
      {/* Tragedy mask (cool lavender blue) */}
      <g className="vv-box vv-anim-float-delay">
        <g transform="rotate(10 188 108)">
          <path d="M 156 72 Q 188 62 220 72 L 216 120 Q 212 150 188 154 Q 164 150 160 120 Z" fill="#dbeafe" {...ST} />
          <path d="M 168 92 Q 175 98 182 90" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M 194 90 Q 201 98 208 92" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M 170 132 Q 188 112 206 132 Q 188 124 170 132 Z" fill="#334155" {...ST} />
          <path d="M 176 102 Q 172 110 176 113 Q 180 110 176 102 Z" fill="#38bdf8" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  economics: () => (
    <VocabSvgCanvas bg="#f5f8fc">
      <GroundShadow cx={238} cy={166} rx={42} ry={6} />
      {/* Supply & Demand Equilibrium Chart */}
      <rect x="30" y="24" width="166" height="142" rx="12" fill="#ffffff" {...ST} />
      <line x1="52" y1="42" x2="52" y2="144" {...ST} />
      <line x1="52" y1="144" x2="178" y2="144" {...ST} />
      {/* Demand curve (downward blue) & Supply curve (upward green) */}
      <path d="M 64 56 Q 108 104 168 132" stroke="#2563eb" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M 64 132 Q 112 104 168 54" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {/* Dashed equilibrium guides */}
      <line x1="52" y1="98" x2="115" y2="98" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="115" y1="98" x2="115" y2="144" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="115" cy="98" r="11" fill="#fbbf24" opacity="0.45" className="vv-box vv-anim-pulse-ring" />
      <circle cx="115" cy="98" r="5.5" fill="#f59e0b" {...ST} />
      {/* Stacked Gold Coins + Circulation Arrows */}
      {[152, 140, 128, 116].map((cy) => (
        <g key={cy}>
          <path d={`M 206 ${cy} L 206 ${cy + 8} A 18 6 0 0 0 242 ${cy + 8} L 242 ${cy}`} fill="#d97706" {...ST_THIN} />
          <ellipse cx="224" cy={cy} rx="18" ry="6" fill="#fbbf24" {...ST_THIN} />
        </g>
      ))}
      {[154, 142, 130].map((cy) => (
        <g key={cy}>
          <path d={`M 240 ${cy} L 240 ${cy + 8} A 16 5.5 0 0 0 272 ${cy + 8} L 272 ${cy}`} fill="#b45309" {...ST_THIN} />
          <ellipse cx="256" cy={cy} rx="16" ry="5.5" fill="#fcd34d" {...ST_THIN} />
        </g>
      ))}
      <path d="M 216 74 A 24 24 0 1 1 258 88" stroke="#0d9488" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <polygon points="262,92 252,89 260,82" fill="#0d9488" />
    </VocabSvgCanvas>
  ),

  education: () => (
    <VocabSvgCanvas bg="#f2f7ff">
      <GroundShadow cx={152} cy={168} rx={94} ry={8} />
      {/* Radiant light rays behind bulb */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 78px' }}>
        {[-60, -30, 0, 30, 60].map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180
          return (
            <line
              key={deg}
              x1={(152 + Math.cos(rad) * 38).toFixed(1)}
              y1={(78 + Math.sin(rad) * 38).toFixed(1)}
              x2={(152 + Math.cos(rad) * 50).toFixed(1)}
              y2={(78 + Math.sin(rad) * 50).toFixed(1)}
              stroke="#f59e0b"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )
        })}
      </g>
      {/* Open Book at base */}
      <path d="M 62 154 Q 106 142 152 158 Q 198 142 242 154 L 248 162 Q 198 150 152 164 Q 106 150 56 162 Z" fill="#1d4ed8" {...ST} />
      <path d="M 66 148 Q 108 132 152 152 L 152 118 Q 108 102 68 116 Z" fill="#ffffff" {...ST} />
      <path d="M 238 148 Q 196 132 152 152 L 152 118 Q 196 102 236 116 Z" fill="#f8fafc" {...ST} />
      {/* Glowing lightbulb of knowledge */}
      <path
        d="M 130 78 A 24 24 0 1 1 174 78 C 170 90 164 94 164 104 L 140 104 C 140 94 134 90 130 78 Z"
        fill="#fde047"
        {...ST}
      />
      <path d="M 146 92 L 146 78 L 152 84 L 158 78 L 158 92" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="141" y="104" width="22" height="7" rx="2" fill="#cbd5e1" {...ST_THIN} />
      <rect x="144" y="111" width="16" height="5" rx="2" fill="#94a3b8" {...ST_THIN} />
      {/* Mortarboard graduation cap crowning the bulb */}
      <polygon points="152,26 196,42 152,58 108,42" fill="#1e2f47" {...ST} />
      <path d="M 130 49 L 130 60 Q 152 68 174 60 L 174 49" fill="#334155" {...ST} />
      <path d="M 152 42 L 184 48 L 184 68" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="184" cy="70" r="3.5" fill="#fbbf24" />
      <StarFourPoint cx={86} cy={66} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={218} cy={68} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  engineering: () => (
    <VocabSvgCanvas bg="#f1f6fc">
      <GroundShadow cx={152} cy={170} rx={116} ry={7} />
      {/* Steel truss girder bridge span */}
      <rect x="28" y="132" width="248" height="7" rx="2" fill="#64748b" {...ST} />
      <rect x="28" y="156" width="248" height="7" rx="2" fill="#475569" {...ST} />
      {[40, 80, 120, 160, 200].map((tx) => (
        <g key={tx}>
          <line x1={tx} y1="156" x2={tx + 20} y2="139" {...ST} />
          <line x1={tx + 20} y1="139" x2={tx + 40} y2="156" {...ST} />
        </g>
      ))}
      {/* Interlocking animated gears */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '104px 76px' }}>
        <GearWheel cx={104} cy={76} rOuter={34} rInner={25} holeR={10} teeth={10} fill="#3b82f6" hubFill="#dbeafe" />
      </g>
      <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '162px 58px' }}>
        <GearWheel cx={162} cy={58} rOuter={24} rInner={17} holeR={7} teeth={8} fill="#f59e0b" hubFill="#fef3c7" />
      </g>
      {/* Yellow engineer hard hat & wrench */}
      <path d="M 192 118 A 34 30 0 0 1 260 118 Z" fill="#facc15" {...ST} />
      <path d="M 220 88 L 232 88 L 234 118 L 218 118 Z" fill="#fde047" {...ST_THIN} />
      <rect x="184" y="116" width="84" height="8" rx="4" fill="#eab308" {...ST} />
    </VocabSvgCanvas>
  ),

  English: () => (
    <VocabSvgCanvas bg="#f5f8fd">
      <GroundShadow cx={128} cy={166} rx={86} ry={8} />
      {/* Open classic crimson hardcover book */}
      <rect x="38" y="64" width="168" height="94" rx="6" fill="#be123c" {...ST} />
      <path d="M 46 60 Q 84 52 122 64 L 122 150 Q 84 138 46 148 Z" fill="#ffffff" {...ST} />
      <path d="M 198 60 Q 160 52 122 64 L 122 150 Q 160 138 198 148 Z" fill="#f8fafc" {...ST} />
      {/* Striped ribbon bookmark */}
      <polygon points="116,148 128,148 128,172 122,165 116,172" fill="#2563eb" {...ST_THIN} />
      {/* Illuminated drop-cap geometric 'A' path + prose lines */}
      <rect x="54" y="70" width="24" height="24" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
      <path d="M 60 89 L 66 75 L 72 89 M 62 85 L 70 85" stroke="#1d4ed8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {[76, 86, 98, 108, 118, 128].map((ly, idx) => (
        <line key={ly} x1={idx < 2 ? 84 : 56} y1={ly} x2="112" y2={ly} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      ))}
      {[76, 86, 98, 108, 118].map((ly) => (
        <line key={ly} x1="132" y1={ly} x2="186" y2={ly} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      ))}
      {/* Speech bubble with geometric Latin glyph paths (no <text>) */}
      <path
        d="M 176 22 L 260 22 A 12 12 0 0 1 272 34 L 272 68 A 12 12 0 0 1 260 80 L 208 80 L 192 94 L 194 80 L 176 80 A 12 12 0 0 1 164 68 L 164 34 A 12 12 0 0 1 176 22 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* Crisp vector 'A' and 'a' glyphs */}
      <path d="M 192 64 L 204 36 L 216 64 M 196 55 L 212 55" stroke="#2563eb" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 242 48 A 8 8 0 1 0 242 62 M 242 45 L 242 64" stroke="#be123c" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Fountain pen gliding */}
      <g className="vv-box vv-anim-float">
        <path d="M 218 134 L 264 92 L 272 100 L 226 142 Z" fill="#1e3a8a" {...ST} />
        <polygon points="210,142 218,134 226,142 214,146" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  geography: () => (
    <VocabSvgCanvas bg="#edf8f6">
      <GroundShadow cx={106} cy={168} rx={48} ry={7} />
      {/* Folded topographic map on right */}
      <polygon points="172,44 218,36 268,46 268,144 218,134 172,144" fill="#fef3c7" {...ST} />
      <line x1="218" y1="36" x2="218" y2="134" stroke="#d97706" strokeWidth="1.5" strokeDasharray="3 3" />
      <ellipse cx="204" cy="78" rx="22" ry="14" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.5" />
      <ellipse cx="206" cy="78" rx="11" ry="7" fill="#86efac" stroke="#16a34a" strokeWidth="1.4" />
      <path d="M 226 98 Q 246 84 260 104" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Terrestrial Globe in meridian stand */}
      <rect x="78" y="154" width="56" height="10" rx="4" fill="#92400e" {...ST} />
      <line x1="106" y1="138" x2="106" y2="154" stroke="#d97706" strokeWidth="5" />
      <path d="M 106 32 A 54 54 0 0 1 106 140" fill="none" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="106" cy="86" r="44" fill="#38bdf8" {...ST} />
      {/* Green continents */}
      <path d="M 76 68 Q 92 58 102 72 Q 108 86 92 98 Q 78 96 76 68 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
      <path d="M 116 62 Q 136 64 138 82 Q 132 106 118 114 Q 110 96 116 62 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
      <ellipse cx="106" cy="86" rx="44" ry="14" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.55" />
      {/* Magnetic compass at bottom-right */}
      <circle cx="238" cy="134" r="24" fill="#ffffff" {...ST} />
      <circle cx="238" cy="134" r="19" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '238px 134px' }}>
        <polygon points="238,116 243,134 233,134" fill="#ef4444" />
        <polygon points="238,152 243,134 233,134" fill="#64748b" />
        <circle cx="238" cy="134" r="3" fill="#fbbf24" />
      </g>
    </VocabSvgCanvas>
  ),

  geology: (uid) => (
    <VocabSvgCanvas bg="#faf6f0">
      <defs>
        <clipPath id={`${uid}-strata`}>
          <rect x="36" y="42" width="156" height="120" rx="10" />
        </clipPath>
      </defs>
      <GroundShadow cx={148} cy={168} rx={110} ry={7} />
      {/* Sedimentary strata block */}
      <g clipPath={`url(#${uid}-strata)`}>
        <rect x="36" y="42" width="156" height="22" fill="#4ade80" />
        <path d="M 36 58 Q 84 52 128 62 T 192 56 L 192 88 L 36 88 Z" fill="#fcd34d" />
        <path d="M 36 84 Q 90 92 142 82 T 192 88 L 192 122 L 36 122 Z" fill="#d97706" />
        <path d="M 36 118 Q 88 110 144 122 T 192 116 L 192 148 L 36 148 Z" fill="#475569" />
        <rect x="36" y="144" width="156" height="20" fill="#ef4444" />
      </g>
      <rect x="36" y="42" width="156" height="120" rx="10" fill="none" {...ST} />
      {/* Spiral ammonite fossil in limestone layer */}
      <path
        d="M 114 102 A 3 3 0 1 1 118 105 A 6 6 0 1 1 110 100 A 10 10 0 1 1 124 108"
        stroke="#fef3c7"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Swinging geologist rock hammer */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '246px 104px' }}>
        <line x1="246" y1="104" x2="212" y2="52" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
        <path d="M 192 60 L 228 40 L 232 48 L 204 64 L 188 66 Z" fill="#94a3b8" {...ST} />
      </g>
      {/* Sparkling amethyst crystal cluster */}
      <polygon points="212,162 218,122 228,116 232,162" fill="#8b5cf6" {...ST} />
      <polygon points="228,162 238,112 250,120 246,162" fill="#a78bfa" {...ST} />
      <polygon points="244,162 256,128 266,136 258,162" fill="#7c3aed" {...ST} />
      <StarFourPoint cx={256} cy={112} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  history: () => (
    <VocabSvgCanvas bg="#fbf7ee">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Classical fluted Ionic column */}
      <rect x="36" y="148" width="54" height="12" rx="2" fill="#e2e8f0" {...ST} />
      <rect x="46" y="54" width="34" height="94" fill="#f8fafc" {...ST} />
      {[54, 63, 72].map((fx) => (
        <line key={fx} x1={fx} y1="58" x2={fx} y2="144" stroke="#cbd5e1" strokeWidth="1.8" />
      ))}
      <rect x="38" y="42" width="50" height="12" rx="4" fill="#e2e8f0" {...ST} />
      <circle cx="42" cy="48" r="5" fill="#f8fafc" {...ST_THIN} />
      <circle cx="84" cy="48" r="5" fill="#f8fafc" {...ST_THIN} />
      {/* Unrolled antique parchment scroll */}
      <rect x="108" y="38" width="84" height="114" fill="#fef3c7" {...ST} />
      <rect x="100" y="30" width="100" height="10" rx="5" fill="#d97706" {...ST} />
      <rect x="100" y="150" width="100" height="10" rx="5" fill="#d97706" {...ST} />
      {[56, 70, 84, 98, 112].map((ly, i) => (
        <line key={ly} x1="120" y1={ly} x2={i === 4 ? 156 : 180} y2={ly} stroke="#b45309" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      ))}
      <circle cx="172" cy="132" r="9" fill="#dc2626" {...ST_THIN} />
      {/* Brass hourglass with trickling sand */}
      <rect x="212" y="48" width="54" height="8" rx="3" fill="#92400e" {...ST} />
      <rect x="212" y="152" width="54" height="8" rx="3" fill="#92400e" {...ST} />
      <line x1="218" y1="56" x2="218" y2="152" stroke="#d97706" strokeWidth="3" />
      <line x1="260" y1="56" x2="260" y2="152" stroke="#d97706" strokeWidth="3" />
      <path d="M 222 56 C 222 86 236 96 239 104 C 236 112 222 122 222 152 L 256 152 C 256 122 242 112 239 104 C 242 96 256 86 256 56 Z" fill="#e0f2fe" {...ST} />
      <polygon points="227,76 251,76 239,98" fill="#fbbf24" />
      <polygon points="225,150 253,150 239,132" fill="#fbbf24" />
      <circle cx="239" cy="108" r="2.2" fill="#f59e0b" className="vv-anim-drip" />
    </VocabSvgCanvas>
  ),

  'information technology': () => (
    <VocabSvgCanvas bg="#edf4fc">
      <GroundShadow cx={152} cy={168} rx={112} ry={7} />
      {/* Network circuit connectors */}
      <path d="M 156 86 L 198 86 M 180 42 L 180 86 M 180 42 L 210 42" stroke="#3b82f6" strokeWidth="2.4" strokeDasharray="4 4" />
      <circle cx="176" cy="86" r="4" fill="#38bdf8" className="vv-box vv-anim-slide-right" />
      {/* Cloud node */}
      <path d="M 196 48 A 12 12 0 0 1 206 26 A 16 16 0 0 1 236 24 A 13 13 0 0 1 248 48 Z" fill="#ffffff" {...ST} />
      {/* Widescreen monitor with code brackets */}
      <rect x="82" y="138" width="28" height="18" fill="#94a3b8" {...ST} />
      <rect x="64" y="154" width="64" height="7" rx="3" fill="#64748b" {...ST} />
      <rect x="30" y="42" width="132" height="96" rx="8" fill="#1e293b" {...ST} />
      <rect x="38" y="50" width="116" height="76" rx="4" fill="#0f172a" />
      {/* Crisp geometric </> code brackets */}
      <path d="M 74 76 L 60 88 L 74 100" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 118 76 L 132 88 L 118 100" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <line x1="102" y1="72" x2="90" y2="104" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      {/* 3-tier Server Rack */}
      {[64, 96, 128].map((sy, idx) => (
        <g key={sy}>
          <rect x="198" y={sy} width="74" height="26" rx="5" fill="#1e293b" {...ST} />
          <line x1="208" y1={sy + 13} x2="236" y2={sy + 13} stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="250" cy={sy + 13} r="3.5" fill="#22c55e" className={idx % 2 === 0 ? 'vv-anim-twinkle' : 'vv-anim-twinkle-2'} />
          <circle cx="261" cy={sy + 13} r="3.5" fill="#38bdf8" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  languages: () => (
    <VocabSvgCanvas bg="#f4f7fe">
      <GroundShadow cx={152} cy={168} rx={84} ry={7} />
      {/* Central world communication globe */}
      <circle cx="152" cy="112" r="36" fill="#60a5fa" {...ST} />
      <path d="M 128 98 Q 144 90 150 104 Q 154 118 138 128 Z" fill="#4ade80" />
      <path d="M 162 92 Q 178 96 176 116 Q 168 130 158 122 Z" fill="#4ade80" />
      <ellipse cx="152" cy="112" rx="36" ry="12" fill="none" stroke="#dbeafe" strokeWidth="1.4" />
      <ellipse cx="152" cy="112" rx="14" ry="36" fill="none" stroke="#dbeafe" strokeWidth="1.4" />
      {/* Bubble 1 (Left, Warm Coral): Latin 'Aa' vector paths */}
      <g className="vv-box vv-anim-float">
        <path d="M 40 32 L 106 32 A 10 10 0 0 1 116 42 L 116 74 A 10 10 0 0 1 106 84 L 96 84 L 106 96 L 82 84 L 40 84 A 10 10 0 0 1 30 74 L 30 42 A 10 10 0 0 1 40 32 Z" fill="#fee2e2" {...ST} />
        <path d="M 52 68 L 62 44 L 72 68 M 55 61 L 69 61" stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 92 54 A 6.5 6.5 0 1 0 92 66 M 92 52 L 92 68" stroke="#dc2626" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </g>
      {/* Bubble 2 (Right, Teal): Geometric East-Asian brush glyph */}
      <g className="vv-box vv-anim-float-delay">
        <path d="M 198 28 L 264 28 A 10 10 0 0 1 274 38 L 274 72 A 10 10 0 0 1 264 82 L 222 82 L 198 96 L 206 82 L 198 82 A 10 10 0 0 1 188 72 L 188 38 A 10 10 0 0 1 198 28 Z" fill="#ccfbf1" {...ST} />
        <path d="M 231 38 L 231 45 M 212 46 L 250 46 M 242 46 Q 232 64 214 70 M 220 50 Q 234 64 250 70" stroke="#0f766e" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </g>
      {/* Bubble 3 (Top-Center, Lavender): Omega / script motif */}
      <g className="vv-box vv-anim-float">
        <rect x="128" y="16" width="48" height="36" rx="10" fill="#ede9fe" {...ST} />
        <path d="M 140 44 L 146 44 A 9 9 0 1 1 158 44 L 164 44" stroke="#6d28d9" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  law: () => (
    <VocabSvgCanvas bg="#f7f5f0">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Balanced Brass Scales of Justice */}
      <rect x="82" y="150" width="64" height="10" rx="4" fill="#b45309" {...ST} />
      <rect x="110" y="34" width="8" height="116" rx="3" fill="#f59e0b" {...ST} />
      <circle cx="114" cy="30" r="6" fill="#fbbf24" {...ST} />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '114px 44px' }}>
        <line x1="58" y1="44" x2="170" y2="44" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        {/* Left pan */}
        <line x1="62" y1="44" x2="48" y2="88" stroke="#64748b" strokeWidth="1.5" />
        <line x1="62" y1="44" x2="76" y2="88" stroke="#64748b" strokeWidth="1.5" />
        <path d="M 44 88 A 18 10 0 0 0 80 88 Z" fill="#fbbf24" {...ST} />
        {/* Right pan */}
        <line x1="166" y1="44" x2="152" y2="88" stroke="#64748b" strokeWidth="1.5" />
        <line x1="166" y1="44" x2="180" y2="88" stroke="#64748b" strokeWidth="1.5" />
        <path d="M 148 88 A 18 10 0 0 0 184 88 Z" fill="#fbbf24" {...ST} />
      </g>
      {/* Thick burgundy law code tome + wooden judge gavel */}
      <rect x="174" y="124" width="98" height="34" rx="6" fill="#881337" {...ST} />
      <rect x="182" y="130" width="86" height="22" rx="3" fill="#f8fafc" {...ST_THIN} />
      <ellipse cx="222" cy="118" rx="24" ry="7" fill="#78350f" {...ST} />
      <g transform="rotate(-24 228 86)">
        <rect x="218" y="84" width="54" height="8" rx="3" fill="#92400e" {...ST} />
        <rect x="202" y="72" width="22" height="32" rx="5" fill="#b45309" {...ST} />
        <line x1="202" y1="88" x2="224" y2="88" stroke="#fbbf24" strokeWidth="3" />
      </g>
    </VocabSvgCanvas>
  ),

  math: () => (
    <VocabSvgCanvas bg="#f2f7ff">
      <GroundShadow cx={152} cy={168} rx={108} ry={7} />
      {/* 2x2 Arithmetic Operator Tiles */}
      <rect x="32" y="30" width="52" height="52" rx="12" fill="#2563eb" {...ST} />
      <line x1="58" y1="44" x2="58" y2="68" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="46" y1="56" x2="70" y2="56" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />

      <rect x="92" y="30" width="52" height="52" rx="12" fill="#0d9488" {...ST} />
      <line x1="106" y1="56" x2="130" y2="56" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />

      <rect x="32" y="90" width="52" height="52" rx="12" fill="#ef4444" {...ST} />
      <line x1="48" y1="106" x2="68" y2="126" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="68" y1="106" x2="48" y2="126" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />

      <rect x="92" y="90" width="52" height="52" rx="12" fill="#f59e0b" {...ST} />
      <line x1="106" y1="116" x2="130" y2="116" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="118" cy="105" r="3" fill="#ffffff" />
      <circle cx="118" cy="127" r="3" fill="#ffffff" />

      {/* Coordinate Sine Curve + Right Triangle Card */}
      <rect x="160" y="30" width="112" height="126" rx="12" fill="#ffffff" {...ST} />
      <line x1="172" y1="74" x2="260" y2="74" stroke="#cbd5e1" strokeWidth="1.6" />
      <line x1="216" y1="42" x2="216" y2="106" stroke="#cbd5e1" strokeWidth="1.6" />
      <path d="M 174 74 Q 195 42 216 74 T 258 74" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" fill="none" />
      <polygon points="178,142 252,142 252,110" fill="#fef3c7" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />
      <rect x="244" y="134" width="8" height="8" fill="none" stroke="#d97706" strokeWidth="1.6" />

      {/* Floating Pi Circle Emblem */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="144" r="20" fill="#7c3aed" {...ST} />
        <path d="M 141 138 L 163 138 M 147 138 L 145 152 M 156 138 L 156 150 A 3 3 0 0 0 161 150" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </g>
    </VocabSvgCanvas>
  ),

  'medicine (subject)': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      {/* Medical textbook */}
      <rect x="36" y="40" width="96" height="120" rx="8" fill="#ffffff" {...ST} />
      <rect x="36" y="40" width="18" height="120" rx="4" fill="#0d9488" {...ST} />
      <circle cx="92" cy="90" r="22" fill="#d9ebe1" stroke="#5f8a79" strokeWidth="2" />
      <path d="M77 90h7l4-9 5 18 5-12 4 3h6" fill="none" stroke="#406b62" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="68" y1="128" x2="116" y2="128" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="74" y1="138" x2="110" y2="138" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
      {/* Clinical ECG & pulsing heart monitor */}
      <rect x="150" y="34" width="120" height="82" rx="10" fill="#0f172a" {...ST} />
      <polyline points="160,82 184,82 192,58 200,98 208,70 214,82 260,82" fill="none" stroke="#22c55e" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <g className="vv-box vv-anim-heartbeat">
        <path d="M 248 62 C 240 54 238 44 244 44 C 247 44 248 48 248 49 C 248 48 249 44 252 44 C 258 44 256 54 248 62 Z" fill="#ef4444" />
      </g>
      {/* Draped physician stethoscope */}
      <path d="M 156 104 C 146 146 188 164 218 148 C 238 136 244 124 252 138" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="254" cy="144" r="12" fill="#cbd5e1" {...ST} />
      <circle cx="254" cy="144" r="6" fill="#64748b" />
    </VocabSvgCanvas>
  ),

  music: () => (
    <VocabSvgCanvas bg="#f8f4ff">
      <GroundShadow cx={152} cy={170} rx={86} ry={7} />
      {/* Flowing 5-line musical staff */}
      {[-16, -8, 0, 8, 16].map((dy) => (
        <path
          key={dy}
          d={`M 24 ${84 + dy} Q 96 ${56 + dy} 164 ${84 + dy} T 280 ${76 + dy}`}
          stroke="#94a3b8"
          strokeWidth="1.5"
          fill="none"
        />
      ))}
      {/* Sculptural indigo treble clef */}
      <path
        d="M 64 114 C 54 118 48 110 54 104 C 66 96 76 106 66 114 C 50 120 42 98 58 80 C 70 66 72 48 64 42 C 58 48 62 72 64 126 C 64 134 56 136 52 130"
        stroke="#4f46e5"
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Floating vibrant musical notes */}
      <g className="vv-box vv-anim-float">
        <ellipse cx="122" cy="78" rx="8" ry="6" transform="rotate(-18 122 78)" fill="#ef4444" {...ST_THIN} />
        <ellipse cx="148" cy="72" rx="8" ry="6" transform="rotate(-18 148 72)" fill="#ef4444" {...ST_THIN} />
        <polyline points="129,76 129,44 155,38 155,70" fill="none" stroke="#1e2f47" strokeWidth="2.8" strokeLinejoin="round" />
        <line x1="129" y1="50" x2="155" y2="44" stroke="#ef4444" strokeWidth="4" />
      </g>
      <g className="vv-box vv-anim-float-delay">
        <ellipse cx="212" cy="86" rx="8.5" ry="6" transform="rotate(-18 212 86)" fill="#0d9488" {...ST_THIN} />
        <line x1="219" y1="84" x2="219" y2="50" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 219 50 Q 234 56 230 68" stroke="#0d9488" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      {/* Piano keyboard segment at base */}
      <rect x="82" y="126" width="140" height="38" rx="5" fill="#ffffff" {...ST} />
      {[102, 122, 142, 162, 182, 202].map((kx) => (
        <line key={kx} x1={kx} y1="126" x2={kx} y2="164" stroke="#cbd5e1" strokeWidth="1.6" />
      ))}
      {[96, 116, 156, 176, 196].map((bx) => (
        <rect key={bx} x={bx} y="126" width="12" height="23" rx="2" fill="#1e2f47" />
      ))}
    </VocabSvgCanvas>
  ),

  philosophy: () => (
    <VocabSvgCanvas bg="#f5f4fb">
      <GroundShadow cx={104} cy={168} rx={52} ry={7} />
      {/* Classical sculpted marble thinker bust */}
      <rect x="74" y="150" width="60" height="12" rx="3" fill="#cbd5e1" {...ST} />
      <path d="M 86 150 L 90 132 L 118 132 L 122 150 Z" fill="#e2e8f0" {...ST} />
      <path d="M 64 134 Q 104 116 144 134 L 136 140 L 72 140 Z" fill="#f8fafc" {...ST} />
      {/* Classical profile head facing right */}
      <path
        d="M 88 118 L 88 102 C 74 96 72 72 80 56 C 88 40 114 38 126 52 L 128 66 L 136 76 L 129 80 L 131 90 C 132 104 120 112 112 112 L 112 124 Z"
        fill="#f8fafc"
        {...ST}
      />
      {/* Sculpted classical curls */}
      <circle cx="84" cy="60" r="9" fill="#e2e8f0" {...ST_THIN} />
      <circle cx="96" cy="48" r="9" fill="#e2e8f0" {...ST_THIN} />
      <circle cx="82" cy="76" r="8" fill="#e2e8f0" {...ST_THIN} />
      <path d="M 118 68 Q 121 65 124 68" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* Contemplative logic/ethics Venn rings & thought aura */}
      <circle cx="212" cy="84" r="42" fill="none" stroke="#a78bfa" strokeWidth="1.8" opacity="0.5" className="vv-box vv-anim-pulse-ring" />
      <circle cx="200" cy="76" r="24" fill="#dbeafe" fillOpacity="0.55" stroke="#2563eb" strokeWidth="2.2" />
      <circle cx="224" cy="76" r="24" fill="#fef3c7" fillOpacity="0.55" stroke="#d97706" strokeWidth="2.2" />
      <circle cx="212" cy="98" r="24" fill="#ede9fe" fillOpacity="0.55" stroke="#7c3aed" strokeWidth="2.2" />
      <StarFourPoint cx={212} cy={83} r={7} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'physical education': () => (
    <VocabSvgCanvas bg="#f3faf6">
      {/* Running track lane at base */}
      <rect x="0" y="142" width="304" height="50" fill="#ea580c" />
      <line x1="0" y1="142" x2="304" y2="142" {...ST} />
      <line x1="0" y1="160" x2="304" y2="160" stroke="#ffffff" strokeWidth="2" strokeDasharray="12 8" opacity="0.85" />
      <line x1="0" y1="178" x2="304" y2="178" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
      <GroundShadow cx={96} cy={148} rx={30} ry={6} opacity={0.22} />
      {/* Bouncing basketball */}
      <g className="vv-box vv-anim-bounce">
        <circle cx="96" cy="100" r="34" fill="#f97316" {...ST} />
        <line x1="62" y1="100" x2="130" y2="100" {...ST_THIN} />
        <line x1="96" y1="66" x2="96" y2="134" {...ST_THIN} />
        <path d="M 72 76 Q 94 100 72 124" fill="none" {...ST_THIN} />
        <path d="M 120 76 Q 98 100 120 124" fill="none" {...ST_THIN} />
      </g>
      {/* Coach silver whistle + sound waves */}
      <path d="M 164 46 Q 152 24 182 28" stroke="#ef4444" strokeWidth="3" fill="none" />
      <path d="M 168 48 L 214 48 A 18 18 0 1 1 196 66 L 196 60 L 168 58 Z" fill="#e2e8f0" {...ST} />
      <circle cx="214" cy="66" r="6" fill="#64748b" />
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '164px 52px' }}>
        <line x1="154" y1="42" x2="144" y2="34" stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="150" y1="53" x2="138" y2="53" stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="154" y1="64" x2="144" y2="72" stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {/* Agility traffic cone */}
      <polygon points="228,96 242,96 254,146 216,146" fill="#fb923c" {...ST} />
      <polygon points="223,116 247,116 250,128 220,128" fill="#ffffff" />
      <rect x="208" y="144" width="54" height="7" rx="3" fill="#c2410c" {...ST} />
    </VocabSvgCanvas>
  ),

  physics: () => (
    <VocabSvgCanvas bg="#edf4ff">
      <GroundShadow cx={224} cy={164} rx={50} ry={7} />
      {/* Bohr Atom with spinning electrons */}
      <g transform="translate(96, 96)">
        <ellipse cx="0" cy="0" rx="52" ry="18" fill="none" stroke="#2563eb" strokeWidth="2" />
        <ellipse cx="0" cy="0" rx="52" ry="18" transform="rotate(60)" fill="none" stroke="#2563eb" strokeWidth="2" />
        <ellipse cx="0" cy="0" rx="52" ry="18" transform="rotate(120)" fill="none" stroke="#2563eb" strokeWidth="2" />
        <circle cx="0" cy="0" r="10" fill="#ef4444" {...ST} />
        <circle cx="-3" cy="-3" r="3" fill="#fca5a5" />
      </g>
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '96px 96px' }}>
        <circle cx="148" cy="96" r="5" fill="#38bdf8" {...ST_THIN} />
        <circle cx="70" cy="51" r="5" fill="#fbbf24" {...ST_THIN} />
        <circle cx="70" cy="141" r="5" fill="#10b981" {...ST_THIN} />
      </g>
      {/* Newton's Cradle pendulum */}
      <rect x="174" y="150" width="100" height="10" rx="4" fill="#334155" {...ST} />
      <path d="M 184 150 L 184 48 L 264 48 L 264 150" fill="none" stroke="#64748b" strokeWidth="4" strokeLinejoin="round" />
      {[216, 232, 248].map((bx) => (
        <g key={bx}>
          <line x1={bx} y1="48" x2={bx} y2="114" stroke="#475569" strokeWidth="1.6" />
          <circle cx={bx} cy="122" r="8" fill="#cbd5e1" {...ST} />
        </g>
      ))}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '200px 48px' }}>
        <line x1="200" y1="48" x2="188" y2="112" stroke="#475569" strokeWidth="1.6" />
        <circle cx="186" cy="120" r="8" fill="#38bdf8" {...ST} />
      </g>
    </VocabSvgCanvas>
  ),

  psychology: () => (
    <VocabSvgCanvas bg="#f6f3ff">
      <GroundShadow cx={146} cy={170} rx={64} ry={7} />
      {/* Friendly human mind silhouette facing right */}
      <path
        d="M 102 162 L 102 134 C 82 122 76 92 84 64 C 94 32 142 26 168 48 C 178 58 180 72 180 78 L 194 94 L 182 100 L 184 114 C 184 128 172 136 156 136 L 152 162 Z"
        fill="#ffffff"
        {...ST}
      />
      {/* Seated teal puzzle piece inside mind */}
      <path
        d="M 104 62 L 132 62 L 132 72 A 6 6 0 1 1 132 84 L 132 94 L 104 94 Z"
        fill="#14b8a6"
        {...ST_THIN}
      />
      {/* Floating warm coral puzzle piece clicking in */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 138 58 L 166 58 L 166 90 L 138 90 L 138 80 A 6 6 0 1 0 138 68 Z"
          fill="#f97316"
          {...ST_THIN}
        />
      </g>
      {/* Neural connection nodes */}
      <circle cx="114" cy="112" r="4" fill="#8b5cf6" />
      <circle cx="136" cy="118" r="4" fill="#3b82f6" />
      <circle cx="154" cy="108" r="4" fill="#ec4899" />
      <polyline points="114,112 136,118 154,108" fill="none" stroke="#7c3aed" strokeWidth="1.8" />
      {/* Empathetic insight waves */}
      <path d="M 206 64 A 24 24 0 0 1 214 96" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M 218 56 A 36 36 0 0 1 228 104" stroke="#c4b5fd" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  science: () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      {/* Refracting Astronomical Telescope on Tripod */}
      <line x1="88" y1="104" x2="58" y2="162" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="88" y1="104" x2="88" y2="164" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="88" y1="104" x2="118" y2="162" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
      <g transform="rotate(-28 92 96)">
        <polygon points="48,90 136,84 136,108 48,102" fill="#f8fafc" {...ST} />
        <rect x="132" y="81" width="12" height="30" rx="3" fill="#2563eb" {...ST} />
        <rect x="38" y="92" width="12" height="8" rx="2" fill="#334155" {...ST_THIN} />
      </g>
      {/* Ringed Planet Saturn & Stars */}
      <ellipse cx="228" cy="48" rx="32" ry="8" transform="rotate(-18 228 48)" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
      <circle cx="228" cy="48" r="15" fill="#fbbf24" {...ST} />
      <path d="M 197 58 A 32 8 -18 0 0 259 38" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
      <StarFourPoint cx={176} cy={34} r={6} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={268} cy={74} r={5.5} fill="#38bdf8" className="vv-anim-twinkle-2" />
      {/* Horseshoe U-Magnet + Botanical Petri Dish */}
      <path
        d="M 156 112 L 156 140 A 22 22 0 0 0 200 140 L 200 112 L 188 112 L 188 140 A 10 10 0 0 1 168 140 L 168 112 Z"
        fill="#ef4444"
        {...ST}
      />
      <rect x="156" y="104" width="12" height="10" fill="#cbd5e1" {...ST} />
      <rect x="188" y="104" width="12" height="10" fill="#cbd5e1" {...ST} />
      <path d="M 162 98 Q 178 84 194 98" stroke="#3b82f6" strokeWidth="2" strokeDasharray="3 3" fill="none" />
      {/* Petri dish with green leaf */}
      <ellipse cx="246" cy="146" rx="28" ry="14" fill="#e0f2fe" {...ST} />
      <path d="M 232 148 Q 244 134 260 142 Q 248 156 232 148 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  technology: () => (
    <VocabSvgCanvas bg="#0f172a">
      {/* Radiating PCB circuit traces */}
      <g stroke="#0ea5e9" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.8">
        <polyline points="108,72 68,72 48,52" />
        <polyline points="108,96 42,96" />
        <polyline points="108,120 68,120 48,140" />
        <polyline points="196,72 236,72 256,52" />
        <polyline points="196,96 262,96" />
        <polyline points="196,120 236,120 256,140" />
        <polyline points="134,52 134,26" />
        <polyline points="170,52 170,26" />
        <polyline points="134,140 134,166" />
        <polyline points="170,140 170,166" />
      </g>
      {[
        [48, 52],
        [42, 96],
        [48, 140],
        [256, 52],
        [262, 96],
        [256, 140],
      ].map(([nx, ny], idx) => (
        <circle
          key={`${nx}-${ny}`}
          cx={nx}
          cy={ny}
          r="5"
          fill="#fbbf24"
          className={idx % 2 === 0 ? 'vv-anim-twinkle' : 'vv-anim-twinkle-2'}
        />
      ))}
      {/* Metallic CPU pins */}
      {[64, 80, 96, 112, 128].map((py) => (
        <g key={py}>
          <rect x="100" y={py - 3} width="10" height="6" rx="1" fill="#cbd5e1" />
          <rect x="194" y={py - 3} width="10" height="6" rx="1" fill="#cbd5e1" />
        </g>
      ))}
      {[120, 136, 152, 168, 184].map((px) => (
        <g key={px}>
          <rect x={px - 3} y="44" width="6" height="10" rx="1" fill="#cbd5e1" />
          <rect x={px - 3} y="138" width="6" height="10" rx="1" fill="#cbd5e1" />
        </g>
      ))}
      {/* Central Microprocessor Die */}
      <rect x="108" y="52" width="88" height="88" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.6" />
      <rect x="124" y="68" width="56" height="56" rx="8" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
      <circle cx="152" cy="96" r="22" fill="none" stroke="#7dd3fc" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="96" r="10" fill="#fde047" />
    </VocabSvgCanvas>
  ),

  'veterinary medicine': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={148} cy={164} rx={106} ry={7} />
      {/* Clinic exam table surface */}
      <rect x="38" y="148" width="184" height="10" rx="4" fill="#cbd5e1" {...ST} />
      {/* Friendly seated golden dog */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '72px 134px' }}>
        <path d="M 72 134 Q 50 120 56 104" stroke="#d97706" strokeWidth="7" strokeLinecap="round" fill="none" />
      </g>
      <path d="M 72 148 L 78 98 L 122 98 L 128 148 Z" fill="#fbbf24" {...ST} />
      <circle cx="104" cy="76" r="20" fill="#fbbf24" {...ST} />
      <path d="M 84 68 Q 74 84 84 90" fill="#b45309" {...ST} />
      <path d="M 124 68 Q 134 84 124 90" fill="#b45309" {...ST} />
      <circle cx="98" cy="74" r="2.5" fill="#1e2f47" />
      <circle cx="112" cy="74" r="2.5" fill="#1e2f47" />
      <ellipse cx="105" cy="82" rx="4.5" ry="3" fill="#1e2f47" />
      <rect x="86" y="94" width="34" height="6" rx="3" fill="#ef4444" />
      {/* Seated grey cat beside dog */}
      <path d="M 184 142 Q 204 136 200 116" stroke="#64748b" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M 146 148 L 152 108 L 182 108 L 186 148 Z" fill="#94a3b8" {...ST} />
      <polygon points="152,96 154,78 164,90" fill="#94a3b8" {...ST} />
      <polygon points="182,96 180,78 170,90" fill="#94a3b8" {...ST} />
      <circle cx="167" cy="98" r="14" fill="#cbd5e1" {...ST} />
      <circle cx="162" cy="96" r="2" fill="#1e2f47" />
      <circle cx="172" cy="96" r="2" fill="#1e2f47" />
      <polygon points="165,101 169,101 167,104" fill="#fb7185" />
      {/* Veterinary Cross & Paw Badge */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="236" cy="74" r="32" fill="#0d9488" {...ST} />
        <path d="M 228 52 L 244 52 L 244 66 L 258 66 L 258 82 L 244 82 L 244 96 L 228 96 L 228 82 L 214 82 L 214 66 L 228 66 Z" fill="#ffffff" />
        {/* Paw print */}
        <ellipse cx="236" cy="78" rx="6.5" ry="5" fill="#0d9488" />
        <circle cx="228" cy="69" r="2.6" fill="#0d9488" />
        <circle cx="233" cy="66" r="2.6" fill="#0d9488" />
        <circle cx="239" cy="66" r="2.6" fill="#0d9488" />
        <circle cx="244" cy="69" r="2.6" fill="#0d9488" />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Institutions, places, and people (13 terms)
     ======================================================================== */

  campus: () => (
    <VocabSvgCanvas bg="#dcfce7">
      {/* Campus quad paved walkways */}
      <path d="M 152 16 L 152 176 M 20 98 L 284 98 M 56 36 L 248 160 M 248 36 L 56 160" stroke="#fef3c7" strokeWidth="12" strokeLinecap="round" />
      <circle cx="152" cy="98" r="26" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
      {/* Central courtyard fountain */}
      <circle cx="152" cy="98" r="16" fill="#38bdf8" {...ST} />
      <circle cx="152" cy="98" r="12" fill="none" stroke="#ffffff" strokeWidth="1.8" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="98" r="4" fill="#e0f2fe" />
      {/* North domed library building */}
      <path d="M 134 26 A 18 14 0 0 1 170 26 Z" fill="#0d9488" {...ST_THIN} />
      <rect x="118" y="26" width="68" height="26" rx="3" fill="#f8fafc" {...ST} />
      {[128, 140, 152, 164, 176].map((cx) => (
        <line key={cx} x1={cx} y1="30" x2={cx} y2="50" stroke="#64748b" strokeWidth="2" />
      ))}
      {/* West brick hall */}
      <rect x="26" y="72" width="52" height="44" rx="4" fill="#ea580c" {...ST} />
      <polygon points="22,72 52,54 82,72" fill="#334155" {...ST} />
      {/* East modern science building */}
      <rect x="226" y="72" width="52" height="44" rx="4" fill="#3b82f6" {...ST} />
      <rect x="234" y="80" width="36" height="12" rx="2" fill="#bae6fd" />
      <rect x="234" y="98" width="36" height="10" rx="2" fill="#bae6fd" />
      {/* South arched campus gate */}
      <path d="M 122 174 L 122 146 L 182 146 L 182 174 L 166 174 L 166 158 A 14 12 0 0 0 138 158 L 138 174 Z" fill="#b45309" {...ST} />
      {/* Green campus trees */}
      {[
        [92, 46],
        [212, 46],
        [88, 148],
        [216, 148],
      ].map(([tx, ty]) => (
        <circle key={`${tx}-${ty}`} cx={tx} cy={ty} r="11" fill="#16a34a" {...ST_THIN} />
      ))}
    </VocabSvgCanvas>
  ),

  class: () => (
    <VocabSvgCanvas bg="#f2f7fe">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Cohesive cohort backdrop frame */}
      <rect x="28" y="24" width="248" height="142" rx="20" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />
      {/* Back row of 3 students */}
      {[84, 152, 220].map((sx, idx) => (
        <g key={sx}>
          <path d={`M ${sx - 22} 96 Q ${sx} 78 ${sx + 22} 96 L ${sx + 22} 106 L ${sx - 22} 106 Z`} fill={['#0d9488', '#7c3aed', '#f59e0b'][idx]} {...ST} />
          <circle cx={sx} cy="64" r="14" fill={['#fbd3b4', '#dfa378', '#fde68a'][idx]} {...ST} />
          <path d={`M ${sx - 14} 62 A 14 14 0 0 1 ${sx + 14} 62 Q ${sx} 54 ${sx - 14} 62 Z`} fill="#1e2f47" />
        </g>
      ))}
      {/* Raised hand in back row */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '168px 86px' }}>
        <path d="M 168 86 L 178 48" stroke="#1e2f47" strokeWidth="10" strokeLinecap="round" />
        <path d="M 168 86 L 178 48" stroke="#dfa378" strokeWidth="5.8" strokeLinecap="round" />
        <circle cx="179" cy="46" r="4.5" fill="#dfa378" stroke="#1e2f47" strokeWidth="1.8" />
      </g>
      {/* Front row of 2 students + shared study desk */}
      {[114, 190].map((sx, idx) => (
        <g key={sx}>
          <path d={`M ${sx - 26} 146 Q ${sx} 124 ${sx + 26} 146 Z`} fill={idx === 0 ? '#2563eb' : '#ef4444'} {...ST} />
          <circle cx={sx} cy="110" r="15" fill={idx === 0 ? '#fbd3b4' : '#dfa378'} {...ST} />
          <path d={`M ${sx - 15} 108 A 15 15 0 0 1 ${sx + 15} 108 Z`} fill={idx === 0 ? '#78350f' : '#1e2f47'} />
        </g>
      ))}
      <rect x="64" y="144" width="176" height="14" rx="4" fill="#eab676" {...ST} />
    </VocabSvgCanvas>
  ),

  classroom: () => (
    <VocabSvgCanvas bg="#fefce8">
      {/* Wooden classroom floor */}
      <rect x="0" y="128" width="304" height="64" fill="#e7c697" />
      <line x1="0" y1="128" x2="304" y2="128" {...ST} />
      {/* Sunlit window on left */}
      <rect x="20" y="28" width="38" height="74" rx="3" fill="#bae6fd" {...ST} />
      <line x1="39" y1="28" x2="39" y2="102" {...ST_THIN} />
      <line x1="20" y1="65" x2="58" y2="65" {...ST_THIN} />
      {/* Wide green chalkboard + ledge */}
      <rect x="74" y="26" width="166" height="76" rx="4" fill="#166534" stroke="#92400e" strokeWidth="4" />
      <rect x="68" y="100" width="178" height="6" rx="2" fill="#b47b4c" {...ST_THIN} />
      <rect x="198" y="95" width="18" height="5" rx="1" fill="#fde047" />
      <line x1="92" y1="48" x2="148" y2="48" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <line x1="92" y1="62" x2="132" y2="62" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      {/* Wall clock */}
      <circle cx="268" cy="44" r="14" fill="#ffffff" {...ST} />
      <polyline points="268,36 268,44 274,44" fill="none" {...ST_THIN} />
      {/* Teacher's desk on left */}
      <rect x="30" y="114" width="58" height="36" rx="3" fill="#b47b4c" {...ST} />
      <rect x="26" y="110" width="66" height="7" rx="2" fill="#d97706" {...ST} />
      {/* Empty student desks & chairs in neat rows */}
      {[116, 178, 240].map((dx) => (
        <g key={dx}>
          <rect x={dx + 8} y="122" width="26" height="24" rx="3" fill="#64748b" {...ST_THIN} />
          <rect x={dx} y="134" width="42" height="8" rx="2" fill="#d97706" {...ST} />
          <line x1={dx + 5} y1="142" x2={dx + 5} y2="168" {...ST} />
          <line x1={dx + 37} y1="142" x2={dx + 37} y2="168" {...ST} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  college: () => (
    <VocabSvgCanvas bg="#eaf4ff">
      <rect x="0" y="148" width="304" height="44" fill="#4ade80" />
      <line x1="0" y1="148" x2="304" y2="148" {...ST} />
      {/* Red-brick collegiate hall */}
      <rect x="56" y="64" width="164" height="84" fill="#c2410c" {...ST} />
      <polygon points="46,64 138,28 230,64" fill="#334155" {...ST} />
      {/* Central spire cupola */}
      <rect x="128" y="16" width="20" height="16" fill="#f8fafc" {...ST} />
      <polygon points="124,16 138,4 152,16" fill="#334155" {...ST_THIN} />
      {/* Windows + arched oak entrance */}
      {[74, 102, 162, 190].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="76" width="16" height="22" rx="2" fill="#bae6fd" stroke="#f8fafc" strokeWidth="2" />
          <rect x={wx} y="110" width="16" height="22" rx="2" fill="#bae6fd" stroke="#f8fafc" strokeWidth="2" />
        </g>
      ))}
      <path d="M 124 148 L 124 114 A 14 14 0 0 1 152 114 L 152 148 Z" fill="#78350f" stroke="#f8fafc" strokeWidth="2.4" />
      {/* Climbing green ivy on brick wall */}
      <path d="M 58 146 Q 68 120 62 96 Q 76 108 70 82" stroke="#15803d" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* Flagpole with waving collegiate pennant */}
      <line x1="246" y1="34" x2="246" y2="152" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
      <g className="vv-box vv-anim-wave">
        <polygon points="248,38 292,50 248,62" fill="#2563eb" {...ST} />
        <line x1="254" y1="50" x2="274" y2="50" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  laboratory: () => (
    <VocabSvgCanvas bg="#f1f5f9">
      {/* Lab tile backsplash */}
      {[56, 86, 116].map((ty) => (
        <line key={ty} x1="0" y1={ty} x2="304" y2={ty} stroke="#e2e8f0" strokeWidth="1.4" />
      ))}
      {[60, 120, 180, 240].map((tx) => (
        <line key={tx} x1={tx} y1="0" x2={tx} y2="132" stroke="#e2e8f0" strokeWidth="1.4" />
      ))}
      {/* Chemical-resistant dark slate bench */}
      <rect x="0" y="132" width="304" height="60" fill="#334155" />
      <line x1="0" y1="132" x2="304" y2="132" {...ST} />
      {/* Overhead reagent shelf */}
      <rect x="28" y="48" width="124" height="7" rx="2" fill="#94a3b8" {...ST} />
      <rect x="44" y="24" width="18" height="24" rx="3" fill="#f59e0b" {...ST_THIN} />
      <rect x="74" y="20" width="20" height="28" rx="3" fill="#38bdf8" {...ST_THIN} />
      <rect x="108" y="26" width="18" height="22" rx="3" fill="#a855f7" {...ST_THIN} />
      {/* Safety sign on wall */}
      <polygon points="248,26 272,66 224,66" fill="#fde047" {...ST} />
      <line x1="248" y1="40" x2="248" y2="53" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <circle cx="248" cy="60" r="2" fill="#1e2f47" />
      {/* Bunsen burner with live flame under beaker */}
      <rect x="64" y="126" width="32" height="6" rx="2" fill="#64748b" {...ST_THIN} />
      <rect x="76" y="104" width="8" height="22" fill="#94a3b8" {...ST_THIN} />
      <g className="vv-box vv-anim-flame">
        <path d="M 80 102 C 72 94 74 82 80 76 C 86 82 88 94 80 102 Z" fill="#f97316" />
        <path d="M 80 102 C 76 96 77 88 80 84 C 83 88 84 96 80 102 Z" fill="#38bdf8" />
      </g>
      <line x1="56" y1="74" x2="104" y2="74" {...ST} />
      <line x1="60" y1="74" x2="54" y2="132" {...ST_THIN} />
      <line x1="100" y1="74" x2="106" y2="132" {...ST_THIN} />
      {/* Test tube rack */}
      <rect x="138" y="102" width="76" height="30" rx="3" fill="none" stroke="#b47b4c" strokeWidth="4" />
      {[152, 168, 184, 200].map((rx, idx) => (
        <g key={rx}>
          <rect x={rx - 5} y="82" width="10" height="44" rx="5" fill="#ffffff" {...ST_THIN} />
          <rect x={rx - 4} y="102" width="8" height="22" rx="4" fill={['#ef4444', '#10b981', '#3b82f6', '#fbbf24'][idx]} />
        </g>
      ))}
      {/* Lab safety goggles */}
      <path d="M 228 112 L 278 112 A 8 8 0 0 1 284 122 L 276 130 L 260 130 L 254 122 L 248 130 L 232 130 L 222 122 A 8 8 0 0 1 228 112 Z" fill="#bae6fd" {...ST} />
    </VocabSvgCanvas>
  ),

  lecture: () => (
    <VocabSvgCanvas bg="#edf3fb">
      {/* Big illuminated lecture projection screen */}
      <rect x="78" y="18" width="164" height="82" rx="6" fill="#ffffff" {...ST} />
      <rect x="74" y="14" width="172" height="7" rx="3" fill="#334155" {...ST} />
      <rect x="92" y="32" width="58" height="44" rx="4" fill="#dbeafe" />
      <polyline points="98,66 112,50 124,58 142,38" fill="none" stroke="#2563eb" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="162" y1="38" x2="224" y2="38" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="162" y1="52" x2="216" y2="52" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="162" y1="66" x2="204" y2="66" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      {/* Speaker at podium + sound wave ring */}
      <circle cx="48" cy="64" r="9" fill="#fbd3b4" {...ST} />
      <path d="M 34 96 Q 48 76 62 96 Z" fill="#1e3a8a" {...ST} />
      <polygon points="36,92 64,92 60,122 40,122" fill="#b47b4c" {...ST} />
      <circle cx="64" cy="64" r="14" fill="none" stroke="#3b82f6" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      {/* Tiered amphitheater audience silhouettes */}
      <path d="M 16 146 Q 152 126 288 146 L 288 192 L 16 192 Z" fill="#1e3a8a" opacity="0.22" />
      {[48, 86, 124, 162, 200, 238, 268].map((ax, i) => (
        <g key={ax}>
          <path d={`M ${ax - 16} 184 Q ${ax} 158 ${ax + 16} 184 Z`} fill={i % 2 === 0 ? '#1e293b' : '#334155'} />
          <circle cx={ax} cy={i % 2 === 0 ? 150 : 146} r="10" fill={i % 2 === 0 ? '#1e293b' : '#334155'} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  lecturer: () => (
    <VocabSvgCanvas bg="#f2f7fe">
      {/* Focal portrait spotlight */}
      <circle cx="110" cy="96" r="64" fill="#dbeafe" />
      {/* Projected slide on right */}
      <rect x="184" y="28" width="96" height="86" rx="8" fill="#ffffff" {...ST} />
      <rect x="196" y="42" width="32" height="32" rx="6" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.8" />
      <line x1="238" y1="48" x2="268" y2="48" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="238" y1="60" x2="264" y2="60" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="196" y1="90" x2="266" y2="90" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      {/* Focal Lecturer standing behind lectern */}
      <circle cx="108" cy="56" r="18" fill="#fbd3b4" {...ST} />
      <path d="M 90 52 A 18 18 0 0 1 126 52 Q 108 42 90 52 Z" fill="#334155" />
      <path d="M 76 122 Q 78 82 108 82 Q 134 82 138 112 L 172 90 L 176 98 L 138 124 Z" fill="#2563eb" {...ST} />
      <polygon points="104,84 112,84 110,112 106,112" fill="#fbbf24" />
      {/* Laser pointer beam & glowing dot on slide */}
      <line x1="176" y1="92" x2="212" y2="58" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="3 3" />
      <circle cx="212" cy="58" r="8" fill="#ef4444" opacity="0.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="212" cy="58" r="3.5" fill="#ef4444" />
      {/* Slanted wooden lectern + microphone */}
      <path d="M 132 114 Q 140 96 130 92" stroke="#1e2f47" strokeWidth="2.4" fill="none" />
      <circle cx="129" cy="91" r="3" fill="#1e2f47" />
      <polygon points="64,116 152,116 144,174 72,174" fill="#92400e" {...ST} />
      <polygon points="58,112 158,112 152,120 64,120" fill="#b47b4c" {...ST} />
    </VocabSvgCanvas>
  ),

  library: () => (
    <VocabSvgCanvas bg="#faf5ed">
      {/* Tall oak bookcases */}
      <rect x="26" y="18" width="252" height="146" rx="6" fill="#78350f" {...ST} />
      {[26, 62, 98, 134].map((sy, row) => (
        <g key={sy}>
          <rect x="34" y={sy} width="236" height="30" fill="#451a03" />
          {Array.from({ length: 15 }, (_, i) => {
            const bx = 38 + i * 15
            const h = 22 + ((i + row) % 3) * 3
            const colors = ['#2563eb', '#dc2626', '#16a34a', '#d97706', '#7c3aed', '#0d9488', '#e11d48']
            return (
              <rect
                key={bx}
                x={bx}
                y={sy + 30 - h}
                width="12"
                height={h}
                rx="1.5"
                fill={colors[(i + row * 2) % colors.length]}
                stroke="#1e2f47"
                strokeWidth="1.2"
              />
            )
          })}
        </g>
      ))}
      {/* Rolling library ladder */}
      <line x1="26" y1="24" x2="278" y2="24" stroke="#fbbf24" strokeWidth="3.5" />
      <line x1="204" y1="24" x2="180" y2="168" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
      <line x1="228" y1="24" x2="204" y2="168" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
      {[50, 76, 102, 128, 152].map((ry, i) => (
        <line key={ry} x1={200 - i * 4} y1={ry} x2={224 - i * 4} y2={ry} stroke="#b45309" strokeWidth="3.5" />
      ))}
      {/* Quiet reading table + warm green banker's lamp */}
      <polygon points="88,118 62,152 114,152" fill="#fef08a" opacity="0.45" />
      <rect x="42" y="150" width="108" height="24" rx="3" fill="#b47b4c" {...ST} />
      <rect x="85" y="122" width="6" height="28" fill="#d97706" {...ST_THIN} />
      <path d="M 72 122 A 16 12 0 0 1 104 122 Z" fill="#16a34a" {...ST} />
      <rect x="108" y="142" width="32" height="8" rx="2" fill="#ffffff" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  professor: () => (
    <VocabSvgCanvas bg="#f4f6fa">
      {/* Framed doctoral diploma on left wall */}
      <rect x="28" y="28" width="42" height="52" rx="3" fill="#fffbeb" stroke="#92400e" strokeWidth="3" />
      <circle cx="49" cy="64" r="5" fill="#dc2626" />
      {/* Advanced equation blackboard on right */}
      <rect x="144" y="22" width="136" height="96" rx="5" fill="#1e3a2f" stroke="#78350f" strokeWidth="3.5" />
      {/* Chalk integral & summation vector glyphs */}
      <path d="M 168 42 C 162 42 164 78 158 78" stroke="#f8fafc" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M 184 52 Q 202 36 220 58 T 256 48" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <polyline points="182,84 168,84 176,94 168,104 182,104" fill="none" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="194" y1="94" x2="254" y2="94" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
      {/* Distinguished senior professor */}
      <path d="M 64 174 Q 68 112 110 112 Q 152 112 156 174 Z" fill="#78350f" {...ST} />
      <polygon points="96,112 110,144 124,112" fill="#f8fafc" {...ST_THIN} />
      {/* Crimson bow tie */}
      <polygon points="100,114 110,120 100,126" fill="#dc2626" {...ST_THIN} />
      <polygon points="120,114 110,120 120,126" fill="#dc2626" {...ST_THIN} />
      {/* Head, silver hair, beard & round glasses */}
      <circle cx="88" cy="72" r="9" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="132" cy="72" r="9" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="110" cy="76" r="22" fill="#fbd3b4" {...ST} />
      <path d="M 88 70 A 22 20 0 0 1 132 70 Q 110 56 88 70 Z" fill="#cbd5e1" {...ST_THIN} />
      <path d="M 96 90 Q 110 104 124 90" fill="#cbd5e1" {...ST_THIN} />
      <circle cx="102" cy="76" r="6" fill="#ffffff" fillOpacity="0.5" {...ST_THIN} />
      <circle cx="118" cy="76" r="6" fill="#ffffff" fillOpacity="0.5" {...ST_THIN} />
      <line x1="108" y1="76" x2="112" y2="76" {...ST_THIN} />
      {/* Open tome held in hand */}
      <path d="M 82 154 L 110 162 L 138 154 L 138 172 L 110 178 L 82 172 Z" fill="#fef3c7" {...ST} />
      <StarFourPoint cx={154} cy={88} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  school: () => (
    <VocabSvgCanvas bg="#eaf4ff">
      <rect x="0" y="152" width="304" height="40" fill="#86efac" />
      <polygon points="126,152 178,152 194,192 110,192" fill="#cbd5e1" />
      <line x1="0" y1="152" x2="304" y2="152" {...ST} />
      {/* Schoolhouse building */}
      <rect x="64" y="76" width="176" height="76" fill="#f97316" {...ST} />
      <polygon points="52,76 152,38 252,76" fill="#dc2626" {...ST} />
      {/* Rooftop bell tower with swinging bell */}
      <rect x="134" y="14" width="36" height="28" fill="#ffffff" {...ST} />
      <polygon points="128,14 152,2 176,14" fill="#dc2626" {...ST} />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 18px' }}>
        <path d="M 144 34 L 146 22 A 6 6 0 0 1 158 22 L 160 34 Z" fill="#fbbf24" {...ST_THIN} />
        <circle cx="152" cy="36" r="2.5" fill="#d97706" />
      </g>
      {/* Clock & double doors */}
      <circle cx="152" cy="62" r="11" fill="#ffffff" {...ST} />
      <polyline points="152,55 152,62 157,62" fill="none" {...ST_THIN} />
      <rect x="134" y="110" width="36" height="42" rx="3" fill="#0d9488" {...ST} />
      <line x1="152" y1="110" x2="152" y2="152" {...ST_THIN} />
      {[82, 106, 182, 206].map((wx) => (
        <rect key={wx} x={wx} y="92" width="16" height="24" rx="2" fill="#bae6fd" {...ST_THIN} />
      ))}
      {/* Yellow school bus on right */}
      <rect x="242" y="118" width="54" height="34" rx="6" fill="#facc15" {...ST} />
      <rect x="248" y="124" width="20" height="12" rx="2" fill="#bae6fd" {...ST_THIN} />
      <circle cx="258" cy="152" r="7" fill="#334155" {...ST} />
      <circle cx="284" cy="152" r="7" fill="#334155" {...ST} />
    </VocabSvgCanvas>
  ),

  student: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <circle cx="152" cy="96" r="68" fill="#dbeafe" />
      {/* Backpack dome behind shoulders */}
      <rect x="108" y="88" width="88" height="68" rx="22" fill="#f59e0b" {...ST} />
      {/* Student torso + backpack straps */}
      <path d="M 98 172 Q 102 108 152 108 Q 202 108 206 172 Z" fill="#2563eb" {...ST} />
      <path d="M 122 110 L 118 164" stroke="#b45309" strokeWidth="8" strokeLinecap="round" />
      <path d="M 182 110 L 186 164" stroke="#b45309" strokeWidth="8" strokeLinecap="round" />
      {/* Head & friendly smile */}
      <circle cx="152" cy="70" r="24" fill="#fbd3b4" {...ST} />
      <path d="M 128 66 A 24 22 0 0 1 176 66 Q 158 52 128 66 Z" fill="#1e2f47" />
      <circle cx="144" cy="70" r="2.5" fill="#1e2f47" />
      <circle cx="160" cy="70" r="2.5" fill="#1e2f47" />
      <path d="M 145 80 Q 152 86 159 80" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Hugged notebooks & ID badge */}
      <rect x="124" y="128" width="38" height="44" rx="4" transform="rotate(-8 143 150)" fill="#10b981" {...ST} />
      <rect x="142" y="132" width="38" height="42" rx="4" transform="rotate(6 161 153)" fill="#fef08a" {...ST} />
    </VocabSvgCanvas>
  ),

  teacher: () => (
    <VocabSvgCanvas bg="#f4faf6">
      {/* Green chalkboard on right */}
      <rect x="134" y="24" width="144" height="100" rx="5" fill="#15803d" stroke="#92400e" strokeWidth="4" />
      <polygon points="164,74 184,42 204,74" fill="none" stroke="#fef08a" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="236" cy="58" r="15" fill="none" stroke="#bae6fd" strokeWidth="2.4" />
      <text x="208" y="106" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">
        1 + 2 = 3
      </text>
      {/* Teacher figure on left pointing stick */}
      <circle cx="84" cy="62" r="20" fill="#fbd3b4" {...ST} />
      <path d="M 64 58 A 20 20 0 0 1 104 58 Q 84 44 64 58 Z" fill="#78350f" />
      <circle cx="78" cy="62" r="2.3" fill="#1e2f47" />
      <circle cx="92" cy="62" r="2.3" fill="#1e2f47" />
      <path d="M 79 71 Q 85 76 91 71" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M 52 172 Q 56 96 84 96 Q 112 96 116 172 Z" fill="#0d9488" {...ST} />
      {/* Open lesson book in left hand */}
      <path d="M 44 128 L 68 134 L 92 128 L 92 146 L 68 152 L 44 146 Z" fill="#ffffff" {...ST} />
      {/* Swinging wooden pointer stick held by teacher's hand */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '108px 110px' }}>
        <line x1="108" y1="110" x2="178" y2="66" stroke="#1e2f47" strokeWidth="6.4" strokeLinecap="round" />
        <line x1="108" y1="110" x2="178" y2="66" stroke="#eab676" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="110" cy="109" r="6" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" />
      </g>
      {/* Desk corner + shiny red apple */}
      <rect x="210" y="154" width="76" height="22" rx="3" fill="#b47b4c" {...ST} />
      <circle cx="248" cy="144" r="10" fill="#ef4444" {...ST} />
      <path d="M 248 134 Q 254 128 258 132" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  university: () => (
    <VocabSvgCanvas bg="#edf4fc">
      <GroundShadow cx={152} cy={172} rx={126} ry={7} />
      {/* Flanking stone towers */}
      <rect x="30" y="68" width="54" height="94" fill="#cbd5e1" {...ST} />
      <polygon points="26,68 57,42 88,68" fill="#334155" {...ST} />
      <rect x="220" y="68" width="54" height="94" fill="#cbd5e1" {...ST} />
      <polygon points="216,68 247,42 278,68" fill="#334155" {...ST} />
      {/* Central copper rotunda dome & neoclassical portico */}
      <line x1="152" y1="14" x2="152" y2="26" {...ST} />
      <path d="M 112 58 A 40 34 0 0 1 192 58 Z" fill="#0d9488" {...ST} />
      <rect x="84" y="68" width="136" height="94" fill="#f1f5f9" {...ST} />
      <polygon points="78,68 152,40 226,68" fill="#e2e8f0" {...ST} />
      <circle cx="152" cy="57" r="7" fill="#fbbf24" {...ST_THIN} />
      {/* Classical Ionic colonnade */}
      {[96, 118, 140, 164, 186, 208].map((cx) => (
        <rect key={cx} x={cx - 4} y="68" width="8" height="86" fill="#ffffff" {...ST_THIN} />
      ))}
      <path d="M 140 154 L 140 120 A 12 12 0 0 1 164 120 L 164 154 Z" fill="#1e293b" />
      <rect x="72" y="154" width="160" height="8" rx="2" fill="#94a3b8" {...ST} />
      <rect x="62" y="162" width="180" height="8" rx="2" fill="#cbd5e1" {...ST} />
      {/* Ceremonial university crest shield */}
      <path d="M 42 18 L 70 18 L 70 34 Q 70 48 56 54 Q 42 48 42 34 Z" fill="#1d4ed8" {...ST} />
      <line x1="56" y1="18" x2="56" y2="52" stroke="#fbbf24" strokeWidth="2.5" />
      <line x1="42" y1="33" x2="70" y2="33" stroke="#fbbf24" strokeWidth="2.5" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Courses and qualifications (6 terms)
     ======================================================================== */

  course: () => (
    <VocabSvgCanvas bg="#f2f7fd">
      {/* Winding S-curve curriculum path */}
      <path
        d="M 52 152 C 118 152 92 98 152 98 C 212 98 186 46 250 46"
        stroke="#cbd5e1"
        strokeWidth="22"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 52 152 C 118 152 92 98 152 98 C 212 98 186 46 250 46"
        stroke="#2563eb"
        strokeWidth="3"
        strokeDasharray="6 6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Milestone nodes 1 -> 2 -> 3 -> 4 */}
      {[
        [52, 152, '1', '#3b82f6'],
        [114, 118, '2', '#3b82f6'],
        [188, 78, '3', '#0d9488'],
        [250, 46, '4', '#16a34a'],
      ].map(([nx, ny, num, col]) => (
        <g key={num}>
          <circle cx={nx} cy={ny} r="15" fill={col} {...ST} />
          <text x={nx} y={ny + 4.5} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
            {num}
          </text>
        </g>
      ))}
      {/* Mortarboard goal at Station 4 + active progress marker */}
      <polygon points="250,14 272,22 250,30 228,22" fill="#1e2f47" {...ST_THIN} />
      <StarFourPoint cx={276} cy={46} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <g className="vv-box vv-anim-bounce">
        <path d="M 152 88 L 142 68 A 10 10 0 1 1 162 68 Z" fill="#f97316" {...ST} />
        <circle cx="152" cy="68" r="4" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'degree / degree (qualification) (same sense)': () => (
    <VocabSvgCanvas bg="#f4f7fc">
      <GroundShadow cx={162} cy={168} rx={104} ry={8} />
      {/* Framed university degree parchment */}
      <rect x="122" y="58" width="152" height="106" rx="6" fill="#92400e" {...ST} />
      <rect x="130" y="66" width="136" height="90" rx="3" fill="#fffbeb" {...ST_THIN} />
      <line x1="154" y1="84" x2="242" y2="84" stroke="#1e3a8a" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="146" y1="100" x2="250" y2="100" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="146" y1="112" x2="250" y2="112" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="146" y1="124" x2="212" y2="124" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      {/* Gold embossed seal + ribbons */}
      <polygon points="234,136 228,162 236,156 242,162" fill="#2563eb" />
      <circle cx="235" cy="134" r="11" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
      {/* Hero Mortarboard Graduation Cap */}
      <path d="M 62 72 L 62 96 Q 98 112 134 96 L 134 72 Z" fill="#1e293b" {...ST} />
      <polygon points="98,32 164,58 98,84 32,58" fill="#1e3a8a" {...ST} />
      <circle cx="98" cy="58" r="5" fill="#fbbf24" {...ST_THIN} />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '142px 67px' }}>
        <line x1="98" y1="58" x2="142" y2="67" stroke="#fbbf24" strokeWidth="2.8" />
        <line x1="142" y1="67" x2="142" y2="102" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        <polygon points="137,100 147,100 150,114 134,114" fill="#f59e0b" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  diploma: () => (
    <VocabSvgCanvas bg="#fdf8f0">
      <GroundShadow cx={152} cy={156} rx={96} ry={9} />
      {/* Hero cylindrical rolled parchment diploma scroll */}
      <g transform="rotate(-16 152 96)">
        <rect x="54" y="76" width="196" height="40" rx="18" fill="#fef3c7" {...ST} />
        <line x1="72" y1="86" x2="232" y2="86" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" />
        {/* Rolled spiral end on right */}
        <ellipse cx="244" cy="96" rx="9" ry="20" fill="#fde68a" {...ST} />
        <path d="M 244 86 A 5 10 0 1 1 241 104" stroke="#b45309" strokeWidth="1.8" fill="none" />
        {/* Crimson satin ribbon band, bow loops & wax seal */}
        <rect x="140" y="74" width="24" height="44" rx="3" fill="#dc2626" {...ST} />
        <path d="M 152 76 C 128 52 122 76 146 80 Z" fill="#ef4444" {...ST} />
        <path d="M 152 76 C 176 52 182 76 158 80 Z" fill="#ef4444" {...ST} />
        <polygon points="144,116 134,148 144,142 150,150 152,116" fill="#dc2626" {...ST} />
        <polygon points="160,116 170,148 160,142 154,150 152,116" fill="#dc2626" {...ST} />
        <circle cx="152" cy="96" r="11" fill="#fbbf24" {...ST} />
        <circle cx="152" cy="96" r="6" fill="#f59e0b" />
      </g>
      <StarFourPoint cx={86} cy={54} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={224} cy={130} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  graduate: () => (
    <VocabSvgCanvas bg="#eff6ff">
      {/* Tossed mortarboard cap high in the air */}
      <g className="vv-box vv-anim-bounce">
        <polygon points="152,16 192,30 152,44 112,30" fill="#1e2f47" {...ST} />
        <path d="M 134 36 L 134 46 Q 152 52 170 46 L 170 36" fill="#334155" {...ST_THIN} />
        <line x1="152" y1="30" x2="182" y2="42" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* Celebratory confetti & stars */}
      <rect x="78" y="38" width="8" height="5" rx="1" transform="rotate(25 78 38)" fill="#ef4444" />
      <rect x="220" y="34" width="8" height="5" rx="1" transform="rotate(-20 220 34)" fill="#10b981" />
      <rect x="96" y="72" width="7" height="5" rx="1" transform="rotate(-35 96 72)" fill="#3b82f6" />
      <StarFourPoint cx={216} cy={68} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={84} cy={56} r={6} fill="#fbbf24" className="vv-anim-twinkle-2" />
      {/* Joyful graduate in academic gown & golden stole */}
      <path d="M 102 180 L 114 112 L 190 112 L 202 180 Z" fill="#1e293b" {...ST} />
      {/* Raised cheering arms & hands holding scroll */}
      <path d="M 116 122 L 84 82 L 96 74 L 126 112 Z" fill="#1e293b" {...ST} />
      <path d="M 188 122 L 220 82 L 208 74 L 178 112 Z" fill="#1e293b" {...ST} />
      <circle cx="88" cy="76" r="6.5" fill="#fbd3b4" {...ST_THIN} />
      {/* Rolled scroll held cleanly in right hand */}
      <rect x="208" y="60" width="28" height="9" rx="4" transform="rotate(-28 222 64)" fill="#fef3c7" {...ST_THIN} />
      <circle cx="216" cy="75" r="6.5" fill="#fbd3b4" {...ST_THIN} />
      {/* Golden V-stole */}
      <polygon points="132,112 152,148 172,112 162,112 152,132 142,112" fill="#fbbf24" {...ST_THIN} />
      <circle cx="152" cy="86" r="20" fill="#fbd3b4" {...ST} />
      <path d="M 132 82 A 20 18 0 0 1 172 82 Q 152 68 132 82 Z" fill="#1e2f47" />
      <circle cx="145" cy="86" r="2.3" fill="#1e2f47" />
      <circle cx="159" cy="86" r="2.3" fill="#1e2f47" />
      <path d="M 144 93 Q 152 100 160 93" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </VocabSvgCanvas>
  ),

  major: () => (
    <VocabSvgCanvas bg="#f3f7fd">
      <GroundShadow cx={152} cy={170} rx={112} ry={7} />
      {/* Left & Right muted minor tracks */}
      <rect x="30" y="76" width="64" height="82" rx="10" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <rect x="44" y="96" width="36" height="28" rx="4" fill="#cbd5e1" />
      <line x1="42" y1="138" x2="82" y2="138" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

      <rect x="210" y="76" width="64" height="82" rx="10" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <rect x="224" y="96" width="36" height="28" rx="4" fill="#cbd5e1" />
      <line x1="222" y1="138" x2="262" y2="138" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Center elevated primary MAJOR specialization card */}
      <rect x="104" y="42" width="96" height="120" rx="12" fill="#ffffff" stroke="#2563eb" strokeWidth="3.2" />
      <path d="M 104 54 A 12 12 0 0 1 116 42 L 188 42 A 12 12 0 0 1 200 54 L 200 66 L 104 66 Z" fill="#2563eb" />
      <StarFourPoint cx={152} cy={54} r={7} fill="#fde047" className="vv-anim-twinkle" />
      {/* Stacked specialized volumes inside major card */}
      <rect x="122" y="84" width="60" height="14" rx="3" fill="#10b981" {...ST_THIN} />
      <rect x="118" y="100" width="68" height="14" rx="3" fill="#f59e0b" {...ST_THIN} />
      <rect x="120" y="116" width="64" height="16" rx="3" fill="#3b82f6" {...ST_THIN} />
      <line x1="124" y1="146" x2="180" y2="146" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
      {/* Bouncing focus arrow above the major card */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={12} x2={152} y2={34} color="#ef4444" width={3.4} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  qualification: () => (
    <VocabSvgCanvas bg="#f2f9f6">
      <GroundShadow cx={152} cy={168} rx={106} ry={8} />
      {/* Official license / credential card */}
      <rect x="34" y="38" width="166" height="112" rx="12" fill="#ffffff" {...ST} />
      <path d="M 34 50 A 12 12 0 0 1 46 38 L 188 38 A 12 12 0 0 1 200 50 L 200 62 L 34 62 Z" fill="#0d9488" {...ST} />
      <rect x="48" y="76" width="42" height="50" rx="6" fill="#dbeafe" {...ST_THIN} />
      <circle cx="69" cy="94" r="9" fill="#3b82f6" />
      <path d="M 55 122 Q 69 108 83 122 Z" fill="#2563eb" />
      <line x1="104" y1="82" x2="178" y2="82" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      <line x1="104" y1="96" x2="168" y2="96" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="104" y1="110" x2="156" y2="110" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      {/* Gold & Emerald Verification Rosette Medal */}
      <polygon points="212,116 196,164 212,154 222,166 228,116" fill="#2563eb" {...ST} />
      <polygon points="236,116 252,164 236,154 226,166 220,116" fill="#1d4ed8" {...ST} />
      <circle cx="224" cy="92" r="34" fill="#fbbf24" {...ST} />
      <circle cx="224" cy="92" r="24" fill="#16a34a" {...ST} />
      <polyline points="212,92 221,101 237,83" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <StarFourPoint cx={264} cy={52} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Study, assignments, and assessment (16 terms)
     ======================================================================== */

  essay: () => (
    <VocabSvgCanvas bg="#f5f8fc">
      <GroundShadow cx={142} cy={174} rx={84} ry={7} />
      {/* Structured 3-part essay composition paper */}
      <rect x="56" y="18" width="166" height="154" rx="6" fill="#ffffff" {...ST} />
      <line x1="78" y1="18" x2="78" y2="172" stroke="#fca5a5" strokeWidth="1.5" />
      {/* Title bar */}
      <rect x="98" y="30" width="88" height="7" rx="3.5" fill="#1e3a8a" />
      {/* Paragraph 1: Indented Introduction */}
      <rect x="96" y="48" width="110" height="4.5" rx="2" fill="#60a5fa" />
      <rect x="86" y="57" width="120" height="4.5" rx="2" fill="#93c5fd" />
      <rect x="86" y="66" width="96" height="4.5" rx="2" fill="#93c5fd" />
      <path d="M 68 48 L 64 48 L 64 70 L 68 70" stroke="#2563eb" strokeWidth="2" fill="none" />
      {/* Paragraph 2: Body argument */}
      <rect x="96" y="82" width="110" height="4.5" rx="2" fill="#14b8a6" />
      <rect x="86" y="91" width="120" height="4.5" rx="2" fill="#5eead4" />
      <rect x="86" y="100" width="116" height="4.5" rx="2" fill="#5eead4" />
      <rect x="86" y="109" width="88" height="4.5" rx="2" fill="#5eead4" />
      <path d="M 68 82 L 64 82 L 64 113 L 68 113" stroke="#0d9488" strokeWidth="2" fill="none" />
      {/* Paragraph 3: Conclusion */}
      <rect x="96" y="126" width="110" height="4.5" rx="2" fill="#8b5cf6" />
      <rect x="86" y="135" width="120" height="4.5" rx="2" fill="#c4b5fd" />
      <rect x="86" y="144" width="76" height="4.5" rx="2" fill="#c4b5fd" />
      <path d="M 68 126 L 64 126 L 64 148 L 68 148" stroke="#7c3aed" strokeWidth="2" fill="none" />
      {/* Gliding fountain pen */}
      <g className="vv-box vv-anim-float">
        <path d="M 176 138 L 244 76 L 254 86 L 186 148 Z" fill="#1e293b" {...ST} />
        <polygon points="164,148 176,138 186,148 170,152" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  exam: () => (
    <VocabSvgCanvas bg="#f4f7fb">
      <GroundShadow cx={112} cy={172} rx={72} ry={7} />
      {/* Formal multiple-choice bubble sheet booklet */}
      <rect x="36" y="22" width="142" height="146" rx="8" fill="#ffffff" {...ST} />
      <path d="M 36 30 A 8 8 0 0 1 44 22 L 170 22 A 8 8 0 0 1 178 30 L 178 44 L 36 44 Z" fill="#1e293b" {...ST} />
      {[60, 82, 104, 126, 148].map((ry, rIdx) => (
        <g key={ry}>
          <text x="52" y={ry + 4} textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
            {rIdx + 1}
          </text>
          {[0, 1, 2, 3].map((cIdx) => {
            const filled = (rIdx * 2 + 1) % 4 === cIdx
            return (
              <circle
                key={cIdx}
                cx={76 + cIdx * 26}
                cy={ry}
                r="7.5"
                fill={filled ? '#1e2f47' : '#f8fafc'}
                stroke="#475569"
                strokeWidth="1.8"
              />
            )
          })}
        </g>
      ))}
      {/* #2 Yellow Pencil */}
      <g transform="rotate(14 192 122)">
        <rect x="187" y="76" width="10" height="72" fill="#facc15" {...ST_THIN} />
        <rect x="187" y="66" width="10" height="10" rx="2" fill="#fb7185" {...ST_THIN} />
        <polygon points="187,148 197,148 192,162" fill="#fde68a" {...ST_THIN} />
        <polygon points="190,156 194,156 192,162" fill="#1e2f47" />
      </g>
      {/* Urgent ticking exam clock */}
      <AnalogClockDial
        cx={244}
        cy={72}
        r={38}
        hourAngle={60}
        minuteAngle={90}
        secondAngle={15}
        animateSecond={true}
        rimColor="#ef4444"
        sectorStart={0}
        sectorEnd={90}
        sectorFill="rgba(239, 68, 68, 0.22)"
      />
    </VocabSvgCanvas>
  ),

  'exercise book': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={86} ry={8} />
      {/* Fanned inner pages edge */}
      <rect x="78" y="26" width="144" height="142" rx="8" fill="#ffffff" {...ST} />
      {/* Softcover blue school exercise book */}
      <rect x="70" y="22" width="144" height="142" rx="8" fill="#3b82f6" {...ST} />
      {/* Stitched dark spine strip + wire staples */}
      <path d="M 70 30 A 8 8 0 0 1 78 22 L 86 22 L 86 164 L 78 164 A 8 8 0 0 1 70 156 Z" fill="#1e3a8a" {...ST} />
      {[48, 93, 138].map((sy) => (
        <line key={sy} x1="78" y1={sy - 6} x2="78" y2={sy + 6} stroke="#e2e8f0" strokeWidth="2.6" strokeLinecap="round" />
      ))}
      {/* Ruled white front name label */}
      <rect x="104" y="48" width="90" height="48" rx="6" fill="#ffffff" {...ST} />
      <line x1="114" y1="64" x2="184" y2="64" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
      <line x1="114" y1="78" x2="168" y2="78" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
      {/* Wooden ruler beside it */}
      <rect x="236" y="30" width="20" height="134" rx="3" fill="#fde68a" {...ST} />
      {[42, 56, 70, 84, 98, 112, 126, 140, 152].map((ty, i) => (
        <line key={ty} x1="236" y1={ty} x2={i % 2 === 0 ? 246 : 242} y2={ty} stroke="#92400e" strokeWidth="1.6" />
      ))}
    </VocabSvgCanvas>
  ),

  fail: () => (
    <VocabSvgCanvas bg="#fef2f2">
      <GroundShadow cx={126} cy={172} rx={76} ry={7} />
      {/* Graded paper falling below pass threshold */}
      <rect x="48" y="22" width="144" height="146" rx="8" fill="#ffffff" {...ST} />
      {[52, 72, 92, 112].map((ly, idx) => (
        <g key={ly}>
          <line x1="64" y1={ly} x2={idx % 2 === 0 ? 120 : 134} y2={ly} stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          <line x1="64" y1={ly + 6} x2="96" y2={ly + 6} stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      {/* Low score gauge vs threshold */}
      <rect x="64" y="138" width="112" height="12" rx="6" fill="#f1f5f9" {...ST_THIN} />
      <rect x="64" y="138" width="36" height="12" rx="6" fill="#ef4444" />
      <line x1="134" y1="132" x2="134" y2="156" stroke="#1e2f47" strokeWidth="2" strokeDasharray="3 2" />
      {/* Big crimson X stamp */}
      <circle cx="158" cy="66" r="26" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
      <line x1="146" y1="54" x2="170" y2="78" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="170" y1="54" x2="146" y2="78" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
      {/* Downward red arrow */}
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={238} y1={52} x2={238} y2={136} color="#dc2626" width={4.5} head={11} />
      </g>
    </VocabSvgCanvas>
  ),

  grade: () => (
    <VocabSvgCanvas bg="#f4f8ff">
      <GroundShadow cx={152} cy={170} rx={110} ry={7} />
      {/* Report card with geometric A+ emblem */}
      <rect x="34" y="26" width="116" height="138" rx="8" fill="#ffffff" {...ST} />
      <rect x="34" y="26" width="116" height="20" rx="8" fill="#1e3a8a" />
      <circle cx="92" cy="78" r="24" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.8" />
      {/* Geometric A+ path */}
      <path d="M 76 88 L 84 66 L 92 88 M 79 81 L 89 81 M 102 71 L 102 83 M 96 77 L 108 77" stroke="#15803d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {[118, 132, 146].map((ly) => (
        <line key={ly} x1="50" y1={ly} x2="134" y2={ly} stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      ))}
      {/* Ascending 5-step school level / achievement ladder */}
      {[0, 1, 2, 3, 4].map((step) => {
        const bx = 168 + step * 21
        const h = 28 + step * 22
        const fills = ['#cbd5e1', '#93c5fd', '#60a5fa', '#3b82f6', '#2563eb']
        return (
          <rect key={step} x={bx} y={164 - h} width="17" height={h} rx="4" fill={fills[step]} {...ST_THIN} />
        )
      })}
      <StarFourPoint cx={260} cy={30} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  homework: () => (
    <VocabSvgCanvas bg="#eef2ff">
      <GroundShadow cx={152} cy={174} rx={112} ry={7} />
      {/* Cozy house gable frame */}
      <polygon points="48,76 152,18 256,76 256,170 48,170" fill="#fffbeb" {...ST} />
      <polyline points="30,84 152,16 274,84" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Evening window with crescent moon */}
      <rect x="186" y="66" width="46" height="44" rx="4" fill="#0f1d3a" {...ST} />
      <CrescentMoon cx={210} cy={88} r={11} />
      {/* Warm home desk lamp + open assignment workbook */}
      <polygon points="94,94 72,146 154,146" fill="#fef08a" opacity="0.45" />
      <rect x="60" y="146" width="184" height="24" rx="3" fill="#b47b4c" {...ST} />
      <path d="M 78 146 L 78 104 Q 78 88 94 94" stroke="#475569" strokeWidth="3.5" fill="none" />
      <path d="M 84 98 L 106 88 L 112 102 L 90 108 Z" fill="#f59e0b" {...ST} />
      <path d="M 114 144 L 152 148 L 190 144 L 194 134 L 152 138 L 110 134 Z" fill="#ffffff" {...ST} />
    </VocabSvgCanvas>
  ),

  'pass (succeed)': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={126} cy={172} rx={76} ry={7} />
      {/* Graded paper clearing threshold */}
      <rect x="48" y="22" width="144" height="146" rx="8" fill="#ffffff" {...ST} />
      {[52, 74, 96, 116].map((ly) => (
        <g key={ly}>
          <polyline points={`62,${ly} 67,${ly + 5} 75,${ly - 4}`} fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="84" y1={ly} x2="124" y2={ly} stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ))}
      {/* High green score bar clearing threshold */}
      <rect x="64" y="138" width="112" height="12" rx="6" fill="#f1f5f9" {...ST_THIN} />
      <rect x="64" y="138" width="100" height="12" rx="6" fill="#16a34a" />
      <line x1="134" y1="132" x2="134" y2="156" stroke="#1e2f47" strokeWidth="2" strokeDasharray="3 2" />
      {/* Vibrant emerald checkmark stamp */}
      <circle cx="158" cy="66" r="26" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
      <polyline points="145,66 155,76 172,56" fill="none" stroke="#16a34a" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Upward emerald arrow + sparkle */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={238} y1={138} x2={238} y2={52} color="#16a34a" width={4.5} head={11} />
      </g>
      <StarFourPoint cx={264} cy={42} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  resit: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={114} ry={7} />
      {/* Attempt 1: Faded tilted paper with red X */}
      <g transform="rotate(-6 74 102)">
        <rect x="28" y="44" width="90" height="114" rx="7" fill="#f1f5f9" stroke="#64748b" strokeWidth="2" />
        <text x="44" y="64" fill="#64748b" fontSize="13" fontWeight="800">
          1
        </text>
        <circle cx="96" cy="64" r="12" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
        <line x1="91" y1="59" x2="101" y2="69" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="101" y1="59" x2="91" y2="69" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
        {[88, 104, 120, 136].map((ly) => (
          <line key={ly} x1="42" y1={ly} x2="102" y2={ly} stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        ))}
      </g>
      {/* Circular Retry / Retake Arrow */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '151px 98px' }}>
        <path d="M 164 106 A 15 15 0 1 1 153 83" stroke="#2563eb" strokeWidth="3.6" strokeLinecap="round" fill="none" />
        <polygon points="161,83 151,77 151,89" fill="#2563eb" />
      </g>
      {/* Attempt 2: Fresh bright second exam sheet + active pencil */}
      <rect x="184" y="34" width="94" height="124" rx="8" fill="#ffffff" stroke="#2563eb" strokeWidth="2.8" />
      <text x="200" y="56" fill="#2563eb" fontSize="14" fontWeight="800">
        2
      </text>
      <StarFourPoint cx={260} cy={52} r={6.5} fill="#fbbf24" className="vv-anim-twinkle" />
      {[78, 96, 114, 132].map((ly) => (
        <line key={ly} x1="198" y1={ly} x2="262" y2={ly} stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" />
      ))}
      <path d="M 244 128 L 274 96 L 280 102 L 250 134 Z" fill="#facc15" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  review: () => (
    <VocabSvgCanvas bg="#f6f9fe">
      <GroundShadow cx={148} cy={170} rx={98} ry={8} />
      {/* Look-back curved review arrow above notebook */}
      <path d="M 194 30 Q 148 8 104 30" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" fill="none" />
      <polygon points="98,33 110,34 106,23" fill="#2563eb" />
      {/* Open study notebook with sticky tabs & yellow highlighted notes */}
      <rect x="234" y="56" width="14" height="16" rx="2" fill="#fb7185" {...ST_THIN} />
      <rect x="234" y="84" width="14" height="16" rx="2" fill="#facc15" {...ST_THIN} />
      <rect x="234" y="112" width="14" height="16" rx="2" fill="#4ade80" {...ST_THIN} />
      <rect x="52" y="42" width="186" height="120" rx="8" fill="#ffffff" {...ST} />
      <line x1="145" y1="42" x2="145" y2="162" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="64" y="64" width="66" height="10" rx="3" fill="#fef08a" />
      <rect x="158" y="84" width="64" height="10" rx="3" fill="#fef08a" />
      {[69, 86, 104, 122, 140].map((ly) => (
        <g key={ly}>
          <line x1="66" y1={ly} x2="130" y2={ly} stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="160" y1={ly} x2="222" y2={ly} stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
      {/* Floating Magnifying Glass inspecting notes */}
      <g className="vv-box vv-anim-float">
        <line x1="196" y1="116" x2="228" y2="148" stroke="#92400e" strokeWidth="8" strokeLinecap="round" />
        <circle cx="176" cy="96" r="28" fill="#e0f2fe" fillOpacity="0.6" stroke="#0d9488" strokeWidth="4" />
        <line x1="160" y1="92" x2="192" y2="92" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  revise: () => (
    <VocabSvgCanvas bg="#f7f9fc">
      <GroundShadow cx={142} cy={174} rx={84} ry={7} />
      {/* Manuscript draft undergoing revision & editing */}
      <rect x="54" y="20" width="168" height="150" rx="8" fill="#ffffff" {...ST} />
      <line x1="74" y1="42" x2="196" y2="42" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      {/* Inserted blue replacement block + red caret ^ + crossed-out line */}
      <rect x="96" y="54" width="76" height="14" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
      <line x1="104" y1="61" x2="164" y2="61" stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="74" y1="80" x2="196" y2="80" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="92" y1="80" x2="168" y2="80" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <polyline points="128,88 134,73 140,88" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Transpose / reorder editing S-curve */}
      <line x1="74" y1="110" x2="188" y2="110" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="74" y1="132" x2="176" y2="132" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 124 102 C 142 102 142 140 160 140" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Dual red/blue editing pencil */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '202px 98px' }}>
        <polygon points="202,98 232,68 240,76 210,106" fill="#ef4444" {...ST_THIN} />
        <polygon points="232,68 260,40 268,48 240,76" fill="#2563eb" {...ST_THIN} />
        <polygon points="194,106 202,98 210,106" fill="#fde68a" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  'sit an exam': () => (
    <VocabSvgCanvas bg="#f2f6fb">
      <GroundShadow cx={148} cy={174} rx={104} ry={7} />
      {/* Quiet exam hall wall clock */}
      <AnalogClockDial cx={246} cy={44} r={22} hourAngle={-30} minuteAngle={120} animateMinute={true} />
      {/* Chair */}
      <path d="M 58 94 L 58 170 M 98 136 L 98 170 M 58 136 L 104 136" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      {/* Student seated upright writing intently */}
      <circle cx="96" cy="58" r="17" fill="#fbd3b4" {...ST} />
      <path d="M 80 54 A 17 16 0 0 1 112 54 Z" fill="#1e2f47" />
      <path d="M 74 134 L 78 82 Q 96 78 106 90 L 146 108 L 140 116 L 104 104 L 102 134 Z" fill="#2563eb" {...ST} />
      <path d="M 78 134 L 114 134 L 118 170 L 104 170 L 100 144 L 78 144 Z" fill="#1e293b" {...ST} />
      {/* Individual wooden exam desk + exam sheet + candidate card '07' */}
      <rect x="122" y="114" width="120" height="8" rx="3" fill="#b47b4c" {...ST} />
      <line x1="132" y1="122" x2="132" y2="170" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="232" y1="122" x2="232" y2="170" stroke="#85532c" strokeWidth="4.5" strokeLinecap="round" />
      <polygon points="138,114 182,108 190,114" fill="#ffffff" {...ST_THIN} />
      <line x1="146" y1="110" x2="156" y2="94" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="202" y="94" width="28" height="20" rx="3" fill="#ffffff" {...ST_THIN} />
      <text x="216" y="108" textAnchor="middle" fill="#1e2f47" fontSize="11" fontWeight="800">
        07
      </text>
    </VocabSvgCanvas>
  ),

  'study a subject': () => (
    <VocabSvgCanvas bg="#f2f8ff">
      <GroundShadow cx={152} cy={168} rx={94} ry={8} />
      {/* Focused topic mind-map connectors */}
      <line x1="152" y1="112" x2="152" y2="54" stroke="#3b82f6" strokeWidth="2.4" strokeDasharray="4 4" />
      <line x1="122" y1="116" x2="78" y2="66" stroke="#3b82f6" strokeWidth="2.4" strokeDasharray="4 4" />
      <line x1="182" y1="116" x2="226" y2="66" stroke="#3b82f6" strokeWidth="2.4" strokeDasharray="4 4" />
      {/* Single coherent astronomy topic bubbles */}
      <g className="vv-box vv-anim-float">
        <circle cx="152" cy="46" r="24" fill="#ffffff" stroke="#2563eb" strokeWidth="2.6" />
        <ellipse cx="152" cy="46" rx="18" ry="5" transform="rotate(-18 152 46)" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
        <circle cx="152" cy="46" r="9" fill="#fbbf24" {...ST_THIN} />
      </g>
      <circle cx="76" cy="62" r="18" fill="#ffffff" {...ST} />
      <CrescentMoon cx={76} cy={62} r={9} />
      <circle cx="228" cy="62" r="18" fill="#ffffff" {...ST} />
      <StarFourPoint cx={228} cy={62} r={8} fill="#f59e0b" className="vv-anim-twinkle" />
      {/* Open themed subject textbook */}
      <path d="M 74 152 Q 112 140 152 156 Q 192 140 230 152 L 236 160 Q 192 148 152 162 Q 112 148 68 160 Z" fill="#1d4ed8" {...ST} />
      <path d="M 78 146 Q 114 132 152 150 L 152 110 Q 114 96 80 110 Z" fill="#ffffff" {...ST} />
      <path d="M 226 146 Q 190 132 152 150 L 152 110 Q 190 96 224 110 Z" fill="#f8fafc" {...ST} />
      <circle cx="116" cy="126" r="10" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
      {[118, 128, 138].map((ly) => (
        <line key={ly} x1="164" y1={ly} x2="212" y2={ly} stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      ))}
    </VocabSvgCanvas>
  ),

  studying: () => (
    <VocabSvgCanvas bg="#eef3fb">
      {/* Study desk */}
      <rect x="16" y="138" width="272" height="36" rx="4" fill="#b47b4c" {...ST} />
      {/* Focused student with study headphones */}
      <path d="M 106 138 Q 110 88 152 88 Q 194 88 198 138 Z" fill="#0d9488" {...ST} />
      <path d="M 124 62 A 28 28 0 0 1 180 62" fill="none" stroke="#2563eb" strokeWidth="5" />
      <rect x="120" y="56" width="8" height="18" rx="4" fill="#1d4ed8" {...ST_THIN} />
      <rect x="176" y="56" width="8" height="18" rx="4" fill="#1d4ed8" {...ST_THIN} />
      <circle cx="152" cy="64" r="22" fill="#fbd3b4" {...ST} />
      <path d="M 130 58 A 22 20 0 0 1 174 58 Z" fill="#1e2f47" />
      <path d="M 142 68 Q 145 71 148 68 M 156 68 Q 159 71 162 68" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Open book + gliding yellow highlighter */}
      <path d="M 104 136 L 152 142 L 200 136 L 204 122 L 152 128 L 100 122 Z" fill="#ffffff" {...ST} />
      <g className="vv-box vv-anim-wave">
        <rect x="158" y="106" width="26" height="8" rx="3" transform="rotate(-28 171 110)" fill="#facc15" {...ST_THIN} />
      </g>
      {/* Stack of books on left */}
      <rect x="30" y="124" width="54" height="14" rx="3" fill="#2563eb" {...ST} />
      <rect x="34" y="110" width="50" height="14" rx="3" fill="#ef4444" {...ST} />
      <rect x="32" y="96" width="52" height="14" rx="3" fill="#f59e0b" {...ST} />
      {/* Steaming tea mug on right */}
      <path d="M 258 116 A 7 7 0 0 1 258 130" stroke="#ffffff" strokeWidth="3.5" fill="none" />
      <path d="M 258 116 A 7 7 0 0 1 258 130" {...ST_THIN} fill="none" />
      <rect x="230" y="110" width="28" height="28" rx="4" fill="#ffffff" {...ST} />
      <path d="M 238 104 Q 235 94 240 86" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" fill="none" className="vv-anim-steam" />
      <path d="M 248 104 Q 245 94 250 86" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" fill="none" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  test: () => (
    <VocabSvgCanvas bg="#f4f8fc">
      <GroundShadow cx={148} cy={174} rx={78} ry={7} />
      {/* Wooden clipboard + single-page quiz check sheet */}
      <rect x="74" y="22" width="142" height="150" rx="10" fill="#b47b4c" {...ST} />
      <rect x="84" y="32" width="122" height="130" rx="4" fill="#ffffff" {...ST_THIN} />
      <rect x="120" y="14" width="50" height="16" rx="5" fill="#cbd5e1" {...ST} />
      <circle cx="145" cy="14" r="5" fill="#94a3b8" {...ST_THIN} />
      {/* Score tally badge 9/10 */}
      <rect x="158" y="40" width="38" height="18" rx="9" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
      <text x="177" y="52.5" textAnchor="middle" fill="#1d4ed8" fontSize="9.5" fontWeight="800">
        9/10
      </text>
      {/* 5 Check-items */}
      {[68, 88, 108, 128, 148].map((iy, idx) => (
        <g key={iy}>
          <rect x="96" y={iy - 7} width="14" height="14" rx="3" fill={idx < 4 ? '#dcfce7' : '#eff6ff'} stroke={idx < 4 ? '#16a34a' : '#2563eb'} strokeWidth="1.8" />
          {idx < 4 && (
            <polyline points={`99,${iy} 102,${iy + 3} 108,${iy - 4}`} fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          )}
          <line x1="120" y1={iy} x2={idx === 4 ? 172 : 190} y2={iy} stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
      {/* Blue ballpoint pen beside clipboard */}
      <rect x="232" y="48" width="10" height="102" rx="4" fill="#2563eb" {...ST} />
      <polygon points="232,148 242,148 237,162" fill="#e2e8f0" {...ST_THIN} />
      <line x1="242" y1="58" x2="246" y2="88" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  textbook: () => (
    <VocabSvgCanvas bg="#f3f7fc">
      <GroundShadow cx={152} cy={172} rx={88} ry={8} />
      {/* Thick 3D Hardcover Academic Textbook */}
      {/* Bottom white page block */}
      <polygon points="84,150 218,136 232,152 98,166" fill="#f8fafc" {...ST} />
      <line x1="94" y1="156" x2="222" y2="143" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="96" y1="160" x2="226" y2="147" stroke="#cbd5e1" strokeWidth="1.5" />
      {/* Right page edge thickness */}
      <polygon points="218,22 232,38 232,152 218,136" fill="#f1f5f9" {...ST} />
      {/* Crimson silk bookmark tail */}
      <polygon points="154,158 166,157 166,178 160,171 154,178" fill="#dc2626" {...ST_THIN} />
      {/* Rounded sturdy cloth spine */}
      <path d="M 84 36 C 72 42 72 156 84 150 L 98 166 C 84 168 80 156 80 148 Z" fill="#1e3a8a" {...ST} />
      {/* Royal-blue hardcover front board */}
      <polygon points="84,36 218,22 218,136 84,150" fill="#2563eb" {...ST} />
      <polygon points="98,35 218,22 218,136 98,148" fill="#1d4ed8" {...ST} />
      {/* Gold spine bands & front geometric subject emblem */}
      <line x1="84" y1="56" x2="98" y2="55" stroke="#fbbf24" strokeWidth="3" />
      <line x1="84" y1="128" x2="98" y2="127" stroke="#fbbf24" strokeWidth="3" />
      <rect x="116" y="46" width="84" height="12" rx="3" fill="#fde047" />
      <circle cx="158" cy="92" r="22" fill="#dbeafe" stroke="#ffffff" strokeWidth="2.4" />
      <polygon points="158,76 172,102 144,102" fill="#2563eb" />
    </VocabSvgCanvas>
  ),

  thesis: () => (
    <VocabSvgCanvas bg="#f6f5fa">
      <GroundShadow cx={152} cy={170} rx={114} ry={8} />
      {/* Monumental gold-foiled bound doctoral dissertation tome */}
      <rect x="34" y="34" width="114" height="130" rx="8" fill="#4c1d95" {...ST} />
      <rect x="34" y="34" width="20" height="130" rx="4" fill="#2e1065" {...ST} />
      {[56, 82, 108, 134].map((ry) => (
        <line key={ry} x1="36" y1={ry} x2="52" y2={ry} stroke="#fbbf24" strokeWidth="2.5" />
      ))}
      <rect x="64" y="46" width="72" height="106" rx="4" fill="none" stroke="#fbbf24" strokeWidth="2" />
      <circle cx="100" cy="86" r="16" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.6" />
      <polygon points="100,74 109,92 91,92" fill="#4c1d95" />
      <line x1="76" y1="120" x2="124" y2="120" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
      <line x1="82" y1="132" x2="118" y2="132" stroke="#ddd6fe" strokeWidth="2.2" strokeLinecap="round" />
      {/* Logical Proof / Central Claim Diagram Card */}
      <rect x="166" y="34" width="108" height="130" rx="10" fill="#ffffff" {...ST} />
      <rect x="178" y="48" width="36" height="24" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
      <rect x="226" y="48" width="36" height="24" rx="5" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.8" />
      <path d="M 196 72 L 214 96 M 244 72 L 226 96" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
      {/* Proved Thesis Diamond Conclusion */}
      <polygon points="220,94 252,122 220,150 188,122" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" strokeLinejoin="round" />
      <StarFourPoint cx={220} cy={122} r={8.5} fill="#f59e0b" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
