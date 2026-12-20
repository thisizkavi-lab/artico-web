import React from 'react'
import {
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 07: Sharing information (49 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   Zero leaked English words in <text>, zero em-dashes, uid-scoped defs.
   ========================================================================== */

function AtGlyph({ cx, cy, scale = 1, color = '#285bcc', strokeWidth = 2.8 }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle cx="0" cy="0" r="6.2" fill="none" stroke={color} strokeWidth={strokeWidth} />
      <path
        d="M 6.2 -6 L 6.2 3.2 C 6.2 8.2 15 8.2 15 0 A 15 15 0 1 0 9 12"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function AvatarBust({ cx, cy, r = 18, bg = '#dbeafe', shirt = '#285bcc', hair = '#1e2f47', skin = '#fbd3b4', border = '#1e2f47' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={bg} stroke={border} strokeWidth="2.2" />
      <path
        d={`M ${cx - r * 0.68} ${cy + r * 0.72} C ${cx - r * 0.58} ${cy + r * 0.22} ${cx + r * 0.58} ${cy + r * 0.22} ${cx + r * 0.68} ${cy + r * 0.72}`}
        fill={shirt}
        stroke={border}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy - r * 0.16} r={r * 0.34} fill={skin} stroke={border} strokeWidth="1.9" />
      <path
        d={`M ${cx - r * 0.34} ${cy - r * 0.22} A ${r * 0.35} ${r * 0.35} 0 0 1 ${cx + r * 0.34} ${cy - r * 0.22} Q ${cx} ${cy - r * 0.38} ${cx - r * 0.34} ${cy - r * 0.22} Z`}
        fill={hair}
      />
    </g>
  )
}

function MiniEnvelope({ x, y, w = 68, h = 46, fill = '#ffffff', flapFill = '#eaf3ff', stroke = '#1e2f47', sw = 2.2 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke={stroke} strokeWidth={sw} />
      <path
        d={`M ${x + 2} ${y + h - 2} L ${x + w * 0.36} ${y + h * 0.52} M ${x + w - 2} ${y + h - 2} L ${x + w * 0.64} ${y + h * 0.52}`}
        stroke="#cbd5e1"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d={`M ${x + 1.5} ${y + 2} L ${x + w / 2} ${y + h * 0.58} L ${x + w - 1.5} ${y + 2} Z`}
        fill={flapFill}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
    </g>
  )
}

function FocusPointerDown({ cx, yTip, color = '#ef4444' }) {
  return (
    <g className="vv-box vv-anim-bounce">
      <line x1={cx} y1={yTip - 20} x2={cx} y2={yTip - 5} stroke={color} strokeWidth="3.4" strokeLinecap="round" />
      <path
        d={`M ${cx - 7} ${yTip - 11} L ${cx} ${yTip - 2} L ${cx + 7} ${yTip - 11}`}
        fill="none"
        stroke={color}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Names, roles, and contact information
     ======================================================================== */

  'name': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-hdr`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={166} rx={88} ry={8} />
      {/* Lanyard clip */}
      <rect x="136" y="18" width="32" height="22" rx="6" fill="#64748b" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="152" cy="27" r="4" fill="#f4f8fd" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Name tag card */}
      <rect x="56" y="34" width="192" height="122" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <path d="M 56 50 A 16 16 0 0 1 72 34 L 232 34 A 16 16 0 0 1 248 50 L 248 68 L 56 68 Z" fill={`url(#${uid}-hdr)`} stroke="#1e2f47" strokeWidth="2.4" />
      {/* Decorative header dots instead of text */}
      <rect x="116" y="47" width="72" height="8" rx="4" fill="#fecaca" opacity="0.85" />
      {/* Avatar & highlighted name strip */}
      <AvatarBust cx={94} cy={112} r={22} bg="#dbeafe" shirt="#285bcc" />
      <rect x="128" y="92" width="104" height="30" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.6" />
      <rect x="138" y="103" width="66" height="8" rx="4" fill="#1e2f47" />
      <circle cx="216" cy="107" r="4" fill="#f59e0b" />
      <rect x="128" y="130" width="74" height="6" rx="3" fill="#cbd5e1" />
      {/* Bottom red accent stripe */}
      <path d="M 58 144 L 246 144 A 12 12 0 0 1 234 155 L 70 155 A 12 12 0 0 1 58 144 Z" fill="#fee2e2" />
      <StarFourPoint cx={238} cy={82} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'first name': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      <rect x="24" y="34" width="256" height="124" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {/* Top-right profile summary */}
      <AvatarBust cx={178} cy={58} r={15} bg="#dbeafe" shirt="#285bcc" />
      <rect x="202" y="51" width="56" height="6" rx="3" fill="#94a3b8" />
      <rect x="202" y="62" width="42" height="5" rx="2.5" fill="#e2e8f0" />
      {/* Number badge 1 + focal arrow */}
      <circle cx="71" cy="54" r="11" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <text x="71" y="58" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">1</text>
      <FocusPointerDown cx={71} yTip={91} color="#285bcc" />
      {/* Slot 1: First Name (Highlighted) */}
      <rect x="36" y="94" width="70" height="40" rx="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="3" />
      <rect x="47" y="110" width="48" height="8" rx="4" fill="#1e3a8a" />
      {/* Slot 2: Middle Name (Muted) */}
      <rect x="116" y="98" width="54" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="128" y="111" width="30" height="6" rx="3" fill="#cbd5e1" />
      {/* Slot 3: Last Name (Muted) */}
      <rect x="180" y="98" width="88" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="194" y="111" width="60" height="6" rx="3" fill="#cbd5e1" />
      {/* Order progress dots */}
      <circle cx="71" cy="146" r="4.5" fill="#285bcc" />
      <circle cx="143" cy="146" r="3.5" fill="#cbd5e1" />
      <circle cx="224" cy="146" r="3.5" fill="#cbd5e1" />
    </VocabSvgCanvas>
  ),

  'middle name': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      <rect x="24" y="34" width="256" height="124" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {/* Top header bar */}
      <AvatarBust cx={52} cy={58} r={15} bg="#ede9fe" shirt="#7c3aed" />
      <rect x="76" y="54" width="46" height="7" rx="3.5" fill="#cbd5e1" />
      {/* Center focal arrow */}
      <FocusPointerDown cx={152} yTip={90} color="#7c3aed" />
      {/* Slot 1: First Name (Muted) */}
      <rect x="34" y="98" width="72" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="48" y="111" width="44" height="6" rx="3" fill="#cbd5e1" />
      {/* Connecting inward brackets */}
      <path d="M 109 114 L 116 114 M 188 114 L 195 114" stroke="#7c3aed" strokeWidth="2.6" strokeLinecap="round" />
      {/* Slot 2: Middle Name (Highlighted in center) */}
      <rect x="118" y="92" width="68" height="44" rx="10" fill="#ede9fe" stroke="#7c3aed" strokeWidth="3" />
      <rect x="132" y="110" width="40" height="8" rx="4" fill="#4c1d95" />
      <circle cx="152" cy="56" r="11" fill="#7c3aed" stroke="#1e2f47" strokeWidth="2" />
      <text x="152" y="60" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">2</text>
      {/* Slot 3: Last Name (Muted) */}
      <rect x="198" y="98" width="72" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="212" y="111" width="44" height="6" rx="3" fill="#cbd5e1" />
      {/* Order progress dots */}
      <circle cx="70" cy="146" r="3.5" fill="#cbd5e1" />
      <circle cx="152" cy="146" r="4.5" fill="#7c3aed" />
      <circle cx="234" cy="146" r="3.5" fill="#cbd5e1" />
    </VocabSvgCanvas>
  ),

  'last name': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={108} ry={8} />
      <rect x="24" y="34" width="256" height="124" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {/* Mini family-tree icon linking to family/last name */}
      <circle cx="62" cy="54" r="8" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
      <circle cx="88" cy="54" r="8" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
      <path d="M 62 62 L 62 68 L 88 68 L 88 62 M 75 68 L 75 76" stroke="#15803d" strokeWidth="2" strokeLinecap="round" />
      <circle cx="75" cy="81" r="6" fill="#16a34a" />
      <path d="M 98 62 Q 160 52 204 62" stroke="#86efac" strokeWidth="2" strokeDasharray="4 4" fill="none" />
      {/* Rightmost focal arrow + badge 3 */}
      <circle cx="225" cy="54" r="11" fill="#16a34a" stroke="#1e2f47" strokeWidth="2" />
      <text x="225" y="58" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">3</text>
      <FocusPointerDown cx={225} yTip={90} color="#16a34a" />
      {/* Slot 1 (Muted) */}
      <rect x="36" y="98" width="66" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="49" y="111" width="40" height="6" rx="3" fill="#cbd5e1" />
      {/* Slot 2 (Muted) */}
      <rect x="112" y="98" width="56" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="125" y="111" width="30" height="6" rx="3" fill="#cbd5e1" />
      {/* Slot 3: Last Name (Highlighted) */}
      <rect x="178" y="92" width="92" height="44" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
      <rect x="192" y="110" width="64" height="8" rx="4" fill="#14532d" />
      {/* Order progress dots */}
      <circle cx="69" cy="146" r="3.5" fill="#cbd5e1" />
      <circle cx="140" cy="146" r="3.5" fill="#cbd5e1" />
      <circle cx="224" cy="146" r="4.5" fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'title': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Document / publication page */}
      <rect x="78" y="20" width="148" height="150" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Highlighted top Title banner */}
      <rect x="90" y="34" width="124" height="30" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.8" />
      <rect x="102" y="45" width="100" height="9" rx="4.5" fill="#1e2f47" />
      {/* Focal pointer from left pointing at the title block */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={34} y1={49} x2={82} y2={49} color="#ef4444" width={3.6} head={9} />
      </g>
      {/* Muted body content below */}
      <rect x="94" y="78" width="54" height="40" rx="6" fill="#e2e8f0" />
      <rect x="156" y="80" width="52" height="6" rx="3" fill="#cbd5e1" />
      <rect x="156" y="93" width="46" height="6" rx="3" fill="#cbd5e1" />
      <rect x="156" y="106" width="50" height="6" rx="3" fill="#cbd5e1" />
      <rect x="94" y="130" width="114" height="6" rx="3" fill="#cbd5e1" />
      <rect x="94" y="143" width="88" height="6" rx="3" fill="#e2e8f0" />
      <StarFourPoint cx={238} cy={36} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'job title': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={165} rx={104} ry={9} />
      {/* Executive wooden desk wedge nameplate */}
      <polygon points="48,154 256,154 242,78 62,78" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="42" y="150" width="220" height="10" rx="4" fill="#85532c" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Brass/ivory front plate */}
      <polygon points="62,142 242,142 232,88 72,88" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      {/* Person name line (muted) */}
      <rect x="108" y="96" width="88" height="7" rx="3.5" fill="#94a3b8" />
      {/* Highlighted Job Title pill with briefcase emblem */}
      <rect x="82" y="110" width="140" height="25" rx="7" fill="#dbeafe" stroke="#285bcc" strokeWidth="2.6" />
      {/* Mini briefcase icon */}
      <rect x="93" y="117" width="16" height="12" rx="2.5" fill="#285bcc" />
      <path d="M 98 117 L 98 114 L 104 114 L 104 117" stroke="#285bcc" strokeWidth="1.8" fill="none" />
      <rect x="117" y="119" width="92" height="7" rx="3.5" fill="#1e3a8a" />
      {/* Professional avatar with tie above */}
      <AvatarBust cx={152} cy={46} r={22} bg="#eaf3ff" shirt="#1e2f47" />
      <polygon points="152,55 149,64 152,67 155,64" fill="#ef4444" />
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={282} y1={122} x2={230} y2={122} color="#ef4444" width={3.4} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  'company name': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <GroundShadow cx={152} cy={168} rx={112} ry={8} />
      {/* Secondary office wing */}
      <rect x="176" y="72" width="66" height="92" rx="6" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.3" />
      {[88, 108, 128].map((wy) => (
        <g key={wy}>
          <rect x="190" y={wy} width="16" height="12" rx="2" fill="#f8fafc" />
          <rect x="214" y={wy} width="16" height="12" rx="2" fill="#f8fafc" />
        </g>
      ))}
      {/* Main headquarters tower */}
      <rect x="64" y="48" width="118" height="116" rx="8" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Highlighted rooftop / facade Company Name signplaque */}
      <rect x="56" y="28" width="134" height="32" rx="9" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
      {/* Geometric diamond brand logo */}
      <polygon points="76,44 85,35 94,44 85,53" fill="#285bcc" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="102" y="40" width="76" height="9" rx="4.5" fill="#1e2f47" />
      {/* Focal arrow pointing to the company sign */}
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={236} y1={44} x2={198} y2={44} color="#ef4444" width={3.5} head={9} />
      </g>
      {/* Glass office windows */}
      {[72, 96, 120].map((wy) => (
        <g key={wy}>
          <rect x="78" y={wy} width="22" height="14" rx="2.5" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5" />
          <rect x="112" y={wy} width="22" height="14" rx="2.5" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5" />
          <rect x="146" y={wy} width="22" height="14" rx="2.5" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5" />
        </g>
      ))}
      {/* Entrance double doors */}
      <rect x="107" y="142" width="32" height="22" rx="3" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <line x1="123" y1="142" x2="123" y2="164" stroke="#ffffff" strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'business card': (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-stripe`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#285bcc" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>
      <GroundShadow cx={154} cy={162} rx={96} ry={9} />
      {/* Back stacked card for depth */}
      <g transform="rotate(-5 152 96)">
        <rect x="58" y="42" width="188" height="108" rx="10" fill="#dbeafe" stroke="#94a3b8" strokeWidth="2" />
      </g>
      {/* Crisp front business card */}
      <rect x="56" y="42" width="192" height="110" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Left accent geometric band */}
      <path d="M 56 52 A 10 10 0 0 1 66 42 L 82 42 L 82 152 L 66 152 A 10 10 0 0 1 56 142 Z" fill={`url(#${uid}-stripe)`} />
      {/* Brand emblem top-left of content */}
      <circle cx="108" cy="68" r="12" fill="#eaf3ff" stroke="#285bcc" strokeWidth="2.2" />
      <polygon points="108,60 115,68 108,76 101,68" fill="#285bcc" />
      {/* Name & role bars */}
      <rect x="128" y="60" width="96" height="8" rx="4" fill="#1e2f47" />
      <rect x="128" y="74" width="62" height="5" rx="2.5" fill="#285bcc" />
      <line x1="96" y1="92" x2="232" y2="92" stroke="#e2e8f0" strokeWidth="1.8" />
      {/* Contact rows (phone, mail, location) */}
      <circle cx="102" cy="106" r="4" fill="#0d9488" />
      <rect x="114" y="103" width="76" height="5" rx="2.5" fill="#64748b" />
      <circle cx="102" cy="120" r="4" fill="#285bcc" />
      <rect x="114" y="117" width="92" height="5" rx="2.5" fill="#64748b" />
      <circle cx="102" cy="134" r="4" fill="#f59e0b" />
      <rect x="114" y="131" width="68" height="5" rx="2.5" fill="#94a3b8" />
      {/* Mini QR square in bottom-right */}
      <rect x="212" y="114" width="22" height="22" rx="3" fill="#f8fafc" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="216" y="118" width="6" height="6" fill="#1e2f47" />
      <rect x="225" y="118" width="5" height="5" fill="#1e2f47" />
      <rect x="216" y="127" width="5" height="5" fill="#1e2f47" />
      <rect x="224" y="126" width="6" height="6" fill="#285bcc" />
    </VocabSvgCanvas>
  ),

  'exchange business cards': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={110} ry={7} />
      {/* Top exchange arrow (left -> right) */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={108} y1={34} x2={192} y2={34} color="#285bcc" width={3.2} head={8} />
      </g>
      {/* Left suit cuff + hand offering blue card */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="16" y="54" width="44" height="28" rx="5" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="56" y="57" width="8" height="22" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 64 59 L 88 59 A 7 7 0 0 1 88 73 L 64 75 Z" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.1" />
        <rect x="82" y="48" width="72" height="44" rx="6" fill="#ffffff" stroke="#285bcc" strokeWidth="2.4" />
        <rect x="90" y="56" width="12" height="12" rx="3" fill="#285bcc" />
        <rect x="108" y="58" width="36" height="5" rx="2.5" fill="#1e2f47" />
        <rect x="90" y="76" width="52" height="4" rx="2" fill="#94a3b8" />
      </g>
      {/* Right teal blazer cuff + hand offering coral/amber card */}
      <g className="vv-box vv-anim-slide-left">
        <rect x="244" y="110" width="44" height="28" rx="5" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="240" y="113" width="8" height="22" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.8" />
        <path d="M 240 115 L 216 115 A 7 7 0 0 0 216 129 L 240 131 Z" fill="#dfa378" stroke="#1e2f47" strokeWidth="2.1" />
        <rect x="150" y="100" width="72" height="44" rx="6" fill="#ffffff" stroke="#0d9488" strokeWidth="2.4" />
        <circle cx="164" cy="114" r="6" fill="#f59e0b" />
        <rect x="176" y="111" width="36" height="5" rx="2.5" fill="#1e2f47" />
        <rect x="158" y="128" width="52" height="4" rx="2" fill="#94a3b8" />
      </g>
      {/* Bottom exchange arrow (right -> left) */}
      <g className="vv-box vv-anim-slide-left">
        <DirectionArrow x1={196} y1={158} x2={112} y2={158} color="#0d9488" width={3.2} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  'introduce yourself': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Listener silhouette on right */}
      <circle cx="236" cy="84" r="18" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.2" />
      <path d="M 208 156 C 210 118 262 118 264 156 Z" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2.2" />
      {/* Speaker introducing themselves on left-center */}
      <path d="M 62 162 C 66 112 138 112 142 162 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Name badge on speaker's chest */}
      <rect x="108" y="128" width="22" height="14" rx="3" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
      <line x1="112" y1="135" x2="126" y2="135" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />
      {/* Speaker head with warm smile */}
      <circle cx="102" cy="74" r="24" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 78 68 A 25 24 0 0 1 126 68 Q 104 54 78 68 Z" fill="#1e2f47" />
      <circle cx="94" cy="74" r="2.4" fill="#1e2f47" />
      <circle cx="110" cy="74" r="2.4" fill="#1e2f47" />
      <path d="M 94 83 Q 102 90 110 83" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
      {/* Waving raised hand */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '66px 118px' }}>
        <path d="M 68 118 L 44 84" stroke="#1e2f47" strokeWidth="17.5" strokeLinecap="round" />
        <path d="M 68 118 L 44 84" stroke="#285bcc" strokeWidth="12.5" strokeLinecap="round" />
        <circle cx="41" cy="79" r="9" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
      </g>
      {/* Floating greeting speech bubble */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 138 28 L 204 28 A 12 12 0 0 1 216 40 L 216 64 A 12 12 0 0 1 204 76 L 156 76 L 140 88 L 144 76 L 138 76 A 12 12 0 0 1 126 64 L 126 40 A 12 12 0 0 1 138 28 Z"
          fill="#ffffff"
          stroke="#285bcc"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="148" cy="52" r="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.8" />
        <circle cx="148" cy="50" r="3.2" fill="#285bcc" />
        <path d="M 142 58 Q 148 54 154 58" stroke="#285bcc" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <rect x="164" y="45" width="38" height="5" rx="2.5" fill="#1e2f47" />
        <rect x="164" y="55" width="26" height="5" rx="2.5" fill="#f59e0b" />
      </g>
    </VocabSvgCanvas>
  ),

  'contact': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={82} ry={8} />
      {/* Address / Contacts directory book */}
      <rect x="86" y="24" width="128" height="142" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Colored index tabs on right edge */}
      <rect x="214" y="42" width="12" height="24" rx="4" fill="#ef4444" stroke="#1e2f47" strokeWidth="2" />
      <rect x="214" y="74" width="12" height="24" rx="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      <rect x="214" y="106" width="12" height="24" rx="4" fill="#0d9488" stroke="#1e2f47" strokeWidth="2" />
      {/* Left binding spine */}
      <rect x="86" y="24" width="18" height="142" rx="6" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Central contact avatar + pulse ring */}
      <circle cx="156" cy="76" r="28" fill="none" stroke="#60a5fa" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <AvatarBust cx={156} cy={76} r={24} bg="#eaf3ff" shirt="#285bcc" />
      <rect x="126" y="112" width="60" height="7" rx="3.5" fill="#1e2f47" />
      {/* 3 quick-contact action buttons (call, mail, chat) */}
      <circle cx="126" cy="140" r="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <path d="M 122 136 Q 124 144 130 144" stroke="#15803d" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="156" cy="140" r="12" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <rect x="150" y="136" width="12" height="8" rx="1.5" fill="none" stroke="#285bcc" strokeWidth="1.8" />
      <circle cx="186" cy="140" r="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <circle cx="183" cy="140" r="1.6" fill="#b45309" />
      <circle cx="186" cy="140" r="1.6" fill="#b45309" />
      <circle cx="189" cy="140" r="1.6" fill="#b45309" />
    </VocabSvgCanvas>
  ),

  'cell phone number': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={96} cy={172} rx={48} ry={7} />
      {/* Smartphone showing dial pad */}
      <rect x="54" y="20" width="84" height="148" rx="14" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="60" y="32" width="72" height="122" rx="8" fill="#ffffff" />
      <rect x="84" y="25" width="24" height="3.5" rx="1.8" fill="#64748b" />
      {/* Cellular signal bars on top of phone */}
      <rect x="66" y="42" width="3" height="4" rx="1" fill="#285bcc" />
      <rect x="71" y="40" width="3" height="6" rx="1" fill="#285bcc" />
      <rect x="76" y="38" width="3" height="8" rx="1" fill="#285bcc" />
      <rect x="81" y="36" width="3" height="10" rx="1" fill="#285bcc" />
      {/* Screen number preview */}
      <rect x="66" y="52" width="60" height="16" rx="4" fill="#dbeafe" stroke="#285bcc" strokeWidth="1.6" />
      <text x="96" y="64" textAnchor="middle" fill="#1e3a8a" fontSize="10" fontWeight="800">555-0192</text>
      {/* 3x3 numeric keypad */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <circle
            key={`${r}-${c}`}
            cx={76 + c * 20}
            cy={82 + r * 18}
            r="6"
            fill="#f1f5f9"
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
        )),
      )}
      <circle cx="96" cy="138" r="8" fill="#16a34a" />
      {/* Magnified callout bubble highlighting the phone number */}
      <path d="M 126 60 L 154 72 L 154 114 L 268 114 A 12 12 0 0 0 280 102 L 280 58 A 12 12 0 0 0 268 46 L 166 46 A 12 12 0 0 0 154 58 Z" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.6" strokeLinejoin="round" />
      <text x="217" y="87" textAnchor="middle" fill="#1e2f47" fontSize="18" fontWeight="800">555-0192</text>
      <FocusPointerDown cx={217} yTip={43} color="#ef4444" />
    </VocabSvgCanvas>
  ),

  'mobile number': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Wireless signal waves */}
      <path d="M 60 54 A 24 24 0 0 1 84 30" fill="none" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" className="vv-box vv-anim-pulse-ring" />
      <path d="M 50 54 A 34 34 0 0 1 84 20" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
      {/* Sleek tilted mobile handset + SIM chip badge */}
      <g transform="rotate(-8 104 98)">
        <rect x="68" y="34" width="72" height="128" rx="14" fill="#0f172a" stroke="#1e2f47" strokeWidth="2.4" />
        <rect x="74" y="46" width="60" height="104" rx="8" fill="#f8fafc" />
        <AvatarBust cx={104} cy={76} r={16} bg="#ccfbf1" shirt="#0d9488" />
        {/* Golden SIM icon */}
        <polygon points="92,104 112,104 116,108 116,124 92,124" fill="#fde68a" stroke="#d97706" strokeWidth="1.8" />
      </g>
      {/* Highlighted international mobile number pill on the right */}
      <rect x="132" y="72" width="148" height="48" rx="14" fill="#ffffff" stroke="#0d9488" strokeWidth="3" />
      <circle cx="154" cy="96" r="13" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2" />
      <text x="154" y="101" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="800">+</text>
      <text x="218" y="102" textAnchor="middle" fill="#1e2f47" fontSize="16" fontWeight="800">090-4821</text>
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={212} y1={152} x2={212} y2={126} color="#0d9488" width={3.4} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  'email address': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={114} ry={8} />
      {/* Top browser/mail card */}
      <rect x="24" y="48" width="256" height="96" rx="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Glowing address input bar */}
      <rect x="38" y="68" width="228" height="56" rx="14" fill="#eaf3ff" stroke="#285bcc" strokeWidth="2.8" />
      {/* User local-part pill */}
      <circle cx="60" cy="96" r="11" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <circle cx="60" cy="93" r="3.5" fill="#285bcc" />
      <path d="M 54 102 Q 60 98 66 102" stroke="#285bcc" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="78" y="91" width="44" height="10" rx="5" fill="#1e2f47" />
      {/* Central @ symbol in bright amber/blue circle */}
      <circle cx="148" cy="96" r="20" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" />
      <AtGlyph cx={148} cy={96} scale={0.86} color="#1e2f47" strokeWidth={3} />
      {/* Domain pill + dot + TLD pill */}
      <rect x="176" y="91" width="42" height="10" rx="5" fill="#285bcc" />
      <circle cx="225" cy="98" r="3" fill="#1e2f47" />
      <rect x="233" y="91" width="22" height="10" rx="5" fill="#0d9488" />
      {/* Floating mini envelope badge */}
      <g className="vv-box vv-anim-float">
        <MiniEnvelope x={126} y={18} w={52} h={34} fill="#ffffff" flapFill="#dbeafe" />
      </g>
    </VocabSvgCanvas>
  ),

  'username': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />
      {/* Login modal card */}
      <rect x="56" y="22" width="192" height="146" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <AvatarBust cx={152} cy={52} r={20} bg="#dbeafe" shirt="#285bcc" />
      {/* Row 1: Highlighted Username field */}
      <rect x="74" y="82" width="156" height="34" rx="9" fill="#dbeafe" stroke="#285bcc" strokeWidth="3" />
      <circle cx="92" cy="99" r="8" fill="#285bcc" />
      <circle cx="92" cy="97" r="2.8" fill="#ffffff" />
      <path d="M 87 104 Q 92 100 97 104" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <rect x="108" y="95" width="76" height="8" rx="4" fill="#1e2f47" />
      {/* Blinking text cursor */}
      <line x1="192" y1="90" x2="192" y2="108" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" className="vv-box vv-anim-twinkle" />
      {/* Focal arrow pointing directly at Username row */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={22} y1={99} x2={68} y2={99} color="#ef4444" width={3.5} head={9} />
      </g>
      {/* Row 2: Muted Password field for clear contrast */}
      <rect x="74" y="124" width="156" height="28" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
      {[106, 120, 134, 148, 162].map((dx) => (
        <circle key={dx} cx={dx} cy="138" r="3" fill="#cbd5e1" />
      ))}
    </VocabSvgCanvas>
  ),

  'password': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />
      {/* Security login card */}
      <rect x="52" y="24" width="200" height="142" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Row 1: Muted Username field */}
      <rect x="72" y="42" width="160" height="28" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
      <circle cx="88" cy="56" r="6" fill="#cbd5e1" />
      <rect x="102" y="53" width="68" height="6" rx="3" fill="#cbd5e1" />
      {/* Row 2: Highlighted Password secret field */}
      <rect x="72" y="82" width="160" height="40" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
      {/* 5 crisp geometric asterisks */}
      {[96, 118, 140, 162, 184].map((ax) => (
        <g key={ax} transform={`translate(${ax} 102)`}>
          <line x1="0" y1="-6" x2="0" y2="6" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="-5.2" y1="-3" x2="5.2" y2="3" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="-5.2" y1="3" x2="5.2" y2="-3" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}
      {/* Golden padlock protecting the password */}
      <g transform="translate(216 116)">
        <path d="M -11 -4 L -11 -13 A 11 11 0 0 1 11 -13 L 11 -4" fill="none" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
        <rect x="-17" y="-4" width="34" height="28" rx="7" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.4" />
        <circle cx="0" cy="8" r="3.5" fill="#1e2f47" />
        <line x1="0" y1="11" x2="0" y2="17" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {/* Focal arrow */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={18} y1={102} x2={64} y2={102} color="#ef4444" width={3.5} head={9} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 1: Addresses
     ======================================================================== */

  'house number': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={106} ry={8} />
      {/* Front facade of house */}
      <rect x="64" y="68" width="176" height="98" rx="6" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Pitched roof */}
      <polygon points="48,72 152,22 256,72" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Front wooden door */}
      <rect x="86" y="96" width="46" height="70" rx="4" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="123" cy="132" r="3.2" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.5" />
      {/* Highlighted House Number plaque beside the door */}
      <circle cx="182" cy="112" r="34" fill="#fde68a" opacity="0.45" className="vv-box vv-anim-pulse-ring" />
      <rect x="150" y="92" width="64" height="40" rx="8" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.8" />
      <rect x="154" y="96" width="56" height="32" rx="5" fill="none" stroke="#93c5fd" strokeWidth="1.4" />
      <text x="182" y="120" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">42</text>
      <FocusPointerDown cx={182} yTip={88} color="#ef4444" />
    </VocabSvgCanvas>
  ),

  'street address': () => (
    <VocabSvgCanvas bg="#eef7f2">
      {/* Curved neighborhood street */}
      <path d="M 0 142 Q 140 128 304 150 L 304 192 L 0 192 Z" fill="#64748b" />
      <path d="M 12 164 Q 146 150 292 170" stroke="#fde047" strokeWidth="2.8" strokeDasharray="12 10" fill="none" strokeLinecap="round" />
      {/* Cozy house along the street */}
      <rect x="148" y="76" width="96" height="66" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" />
      <polygon points="138,78 196,42 254,78" fill="#f97316" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="186" y="106" width="22" height="36" rx="2" fill="#285bcc" stroke="#1e2f47" strokeWidth="2" />
      <rect x="158" y="92" width="20" height="18" rx="2" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.8" />
      <rect x="216" y="92" width="20" height="18" rx="2" fill="#dbeafe" stroke="#1e2f47" strokeWidth="1.8" />
      {/* Green street-corner signpost on the left */}
      <line x1="74" y1="54" x2="74" y2="150" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <rect x="34" y="60" width="84" height="24" rx="5" fill="#16a34a" stroke="#1e2f47" strokeWidth="2.3" />
      <rect x="44" y="69" width="64" height="6" rx="3" fill="#ffffff" />
      {/* Bouncing location map pin over the house */}
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 196 42 C 184 26 182 14 196 14 C 210 14 208 26 196 42 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="196" cy="23" r="4" fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'city': (uid) => (
    <VocabSvgCanvas bg="#e0f2fe">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#f0f9ff" />
        </linearGradient>
      </defs>
      <rect width="304" height="192" fill={`url(#${uid}-sky)`} />
      {/* Drifting soft clouds */}
      <g className="vv-anim-wave">
        <rect x="34" y="26" width="46" height="14" rx="7" fill="#ffffff" opacity="0.9" />
        <circle cx="50" cy="25" r="9" fill="#ffffff" opacity="0.9" />
      </g>
      {/* Background silhouette towers */}
      <rect x="34" y="74" width="38" height="90" rx="3" fill="#94a3b8" />
      <rect x="228" y="64" width="42" height="100" rx="3" fill="#94a3b8" />
      {/* Foreground skyscrapers */}
      <rect x="58" y="52" width="48" height="112" rx="4" fill="#3b82f6" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Tall spire centerpiece skyscraper */}
      <line x1="146" y1="16" x2="146" y2="32" stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
      <polygon points="126,32 146,22 166,32" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="116" y="32" width="60" height="132" rx="4" fill="#1e3a8a" stroke="#1e2f47" strokeWidth="2.5" />
      {/* Right glass skyscraper */}
      <rect x="184" y="70" width="54" height="94" rx="4" fill="#0d9488" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Crisp architectural window grids */}
      {[66, 84, 102, 120, 138].map((wy) => (
        <g key={wy}>
          <rect x="68" y={wy} width="10" height="10" rx="1.5" fill="#dbeafe" />
          <rect x="86" y={wy} width="10" height="10" rx="1.5" fill="#dbeafe" />
        </g>
      ))}
      {[46, 66, 86, 106, 126].map((wy) => (
        <g key={wy}>
          <rect x="126" y={wy} width="10" height="11" rx="1.5" fill="#fde68a" />
          <rect x="141" y={wy} width="10" height="11" rx="1.5" fill="#93c5fd" />
          <rect x="156" y={wy} width="10" height="11" rx="1.5" fill="#fde68a" />
        </g>
      ))}
      {[84, 104, 124].map((wy) => (
        <g key={wy}>
          <rect x="196" y={wy} width="12" height="10" rx="1.5" fill="#ccfbf1" />
          <rect x="214" y={wy} width="12" height="10" rx="1.5" fill="#ccfbf1" />
        </g>
      ))}
      {/* Boulevard base */}
      <rect x="0" y="164" width="304" height="28" fill="#334155" />
      <line x1="16" y1="178" x2="288" y2="178" stroke="#fbbf24" strokeWidth="2.4" strokeDasharray="14 12" />
    </VocabSvgCanvas>
  ),

  'state': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <GroundShadow cx={152} cy={170} rx={104} ry={8} />
      {/* Neighboring interlocking regional states */}
      <polygon points="44,44 118,38 114,94 40,98" fill="#f8fafc" stroke="#64748b" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="118,38 196,42 192,86 114,94" fill="#f1f5f9" stroke="#64748b" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="196,42 262,52 254,108 192,86" fill="#f8fafc" stroke="#64748b" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="40,98 114,94 110,152 52,146" fill="#f1f5f9" stroke="#64748b" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="192,86 254,108 244,154 184,148" fill="#f1f5f9" stroke="#64748b" strokeWidth="2.2" strokeLinejoin="round" />
      {/* ONE central highlighted State popped upward with shadow & bold border */}
      <polygon points="114,98 194,90 186,154 110,156" fill="#0f172a" opacity="0.12" />
      <polygon
        points="112,90 192,82 184,146 108,148"
        fill="#fef3c7"
        stroke="#ef4444"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* State capital star inside highlighted state */}
      <StarFourPoint cx={150} cy={118} r={9} fill="#ef4444" />
      <FocusPointerDown cx={150} yTip={80} color="#ef4444" />
    </VocabSvgCanvas>
  ),

  'ZIP code': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={104} ry={8} />
      {/* Postal envelope */}
      <rect x="38" y="28" width="228" height="134" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Stamp in top-right */}
      <rect x="224" y="40" width="26" height="30" rx="3" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="237" cy="55" r="6" fill="#285bcc" />
      {/* Muted recipient lines */}
      <rect x="56" y="48" width="76" height="6" rx="3" fill="#cbd5e1" />
      <rect x="56" y="60" width="104" height="6" rx="3" fill="#cbd5e1" />
      {/* Highlighted 5-digit U.S. ZIP code boxes */}
      <rect x="50" y="92" width="204" height="54" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.8" />
      {['9', '0', '2', '1', '0'].map((digit, i) => {
        const bx = 62 + i * 37
        return (
          <g key={i}>
            <rect x={bx} y="101" width="30" height="36" rx="6" fill="#ffffff" stroke="#ef4444" strokeWidth="2.3" />
            <text x={bx + 15} y="125" textAnchor="middle" fill="#1e2f47" fontSize="18" fontWeight="800">
              {digit}
            </text>
          </g>
        )
      })}
      <FocusPointerDown cx={152} yTip={88} color="#ef4444" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Email, online messages, and calls
     ======================================================================== */

  'attachment': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={96} ry={8} />
      {/* Email message card */}
      <rect x="48" y="44" width="176" height="114" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 50 48 L 136 106 L 222 48" fill="none" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="66" y="118" width="84" height="6" rx="3" fill="#cbd5e1" />
      <rect x="66" y="132" width="60" height="6" rx="3" fill="#e2e8f0" />
      {/* Attached file card + gleaming oversized paperclip */}
      <g className="vv-box vv-anim-float">
        <rect x="176" y="24" width="76" height="92" rx="9" fill="#eaf3ff" stroke="#285bcc" strokeWidth="2.6" />
        <rect x="190" y="50" width="48" height="6" rx="3" fill="#3b82f6" />
        <rect x="190" y="62" width="36" height="6" rx="3" fill="#93c5fd" />
        <rect x="190" y="76" width="48" height="24" rx="4" fill="#dbeafe" />
        {/* Tangent-continuous geometric paperclip */}
        <circle cx="186" cy="40" r="24" fill="#fde68a" opacity="0.55" />
        <g transform="translate(186 42) rotate(-24)">
          <path
            d="M -3.5 -10 L -3.5 14 A 3.5 3.5 0 0 0 3.5 14 L 3.5 -16 A 7 7 0 0 0 -10.5 -16 L -10.5 15 A 10.5 10.5 0 0 0 10.5 15 L 10.5 -12"
            fill="none"
            stroke="#1e2f47"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'draft': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={146} cy={170} rx={86} ry={8} />
      {/* Unfinished dashed-border draft document */}
      <rect
        x="62"
        y="24"
        width="156"
        height="140"
        rx="12"
        fill="#fffbeb"
        stroke="#d97706"
        strokeWidth="2.5"
        strokeDasharray="8 5"
      />
      {/* Header lines + crossed-out revision line */}
      <rect x="80" y="44" width="72" height="7" rx="3.5" fill="#94a3b8" />
      <rect x="80" y="64" width="112" height="6" rx="3" fill="#cbd5e1" />
      <line x1="78" y1="67" x2="164" y2="67" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="80" y="82" width="116" height="6" rx="3" fill="#64748b" />
      {/* Half-written active line */}
      <path d="M 80 104 Q 96 100 112 104 T 144 104" fill="none" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="152" cy="104" r="2.5" fill="#285bcc" />
      <circle cx="160" cy="104" r="2.5" fill="#93c5fd" />
      {/* Animated yellow pencil actively drafting */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '146px 104px' }}>
        <g transform="translate(146 104) rotate(-38)">
          <polygon points="0,0 12,-5 12,5" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="0,0 5,-2 5,2" fill="#1e2f47" />
          <rect x="12" y="-5" width="58" height="10" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
          <rect x="70" y="-5" width="10" height="10" rx="2" fill="#fb7185" stroke="#1e2f47" strokeWidth="2" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'email': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <GroundShadow cx={152} cy={170} rx={108} ry={8} />
      {/* Sleek laptop screen */}
      <rect x="64" y="26" width="176" height="114" rx="10" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="72" y="34" width="160" height="98" rx="6" fill="#dbeafe" />
      {/* Laptop base */}
      <polygon points="44,140 260,140 272,154 32,154" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="132" y="140" width="40" height="5" rx="2.5" fill="#64748b" />
      {/* Floating digital envelope with @ emblem */}
      <g className="vv-box vv-anim-float">
        <MiniEnvelope x={102} y={54} w={100} h={64} fill="#ffffff" flapFill="#eff6ff" sw={2.5} />
        <circle cx="152" cy="84" r="15" fill="#285bcc" stroke="#ffffff" strokeWidth="2.2" />
        <AtGlyph cx={152} cy={84} scale={0.62} color="#ffffff" strokeWidth={3.2} />
      </g>
    </VocabSvgCanvas>
  ),

  'inbox': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Incoming envelope sliding DOWN into the inbox tray */}
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={152} y1={18} x2={152} y2={48} color="#16a34a" width={3.8} head={9} />
        <MiniEnvelope x={112} y={54} w={80} h={50} fill="#ffffff" flapFill="#dcfce7" stroke="#16a34a" sw={2.4} />
      </g>
      {/* Back rim of inbox tray */}
      <polygon points="74,108 230,108 248,156 56,156" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Stacked received letters resting inside */}
      <rect x="96" y="114" width="112" height="18" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" />
      {/* Front notched tray wall */}
      <path
        d="M 56 126 L 114 126 A 14 14 0 0 0 190 126 L 248 126 L 248 158 A 8 8 0 0 1 240 166 L 64 166 A 8 8 0 0 1 56 158 Z"
        fill="#285bcc"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'outbox': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={96} ry={8} />
      {/* Back rim of outbox tray */}
      <polygon points="74,114 230,114 248,158 56,158" fill="#ccfbf1" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Outgoing envelope lifting UP out of the tray */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={152} y1={52} x2={152} y2={20} color="#f97316" width={3.8} head={9} />
        <MiniEnvelope x={112} y={58} w={80} h={50} fill="#ffffff" flapFill="#ffedd5" stroke="#ea580c" sw={2.4} />
      </g>
      {/* Front notched tray wall */}
      <path
        d="M 56 130 L 114 130 A 14 14 0 0 0 190 130 L 248 130 L 248 158 A 8 8 0 0 1 240 166 L 64 166 A 8 8 0 0 1 56 158 Z"
        fill="#0d9488"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </VocabSvgCanvas>
  ),

  'junk mail': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={172} cy={170} rx={76} ry={8} />
      {/* Flashy unwanted ad flyers (% and $) */}
      <g transform="rotate(-18 96 64)">
        <rect x="52" y="34" width="76" height="52" rx="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.2" />
        <text x="90" y="68" textAnchor="middle" fill="#dc2626" fontSize="22" fontWeight="800">%</text>
      </g>
      <g transform="rotate(14 146 58)" className="vv-box vv-anim-slide-down">
        <rect x="112" y="28" width="72" height="48" rx="6" fill="#fecdd3" stroke="#e11d48" strokeWidth="2.2" />
        <text x="148" y="60" textAnchor="middle" fill="#be123c" fontSize="20" fontWeight="800">$</text>
      </g>
      {/* Curved arrow arcing flyers straight into waste bin */}
      <path d="M 88 94 Q 112 114 136 112" fill="none" stroke="#ef4444" strokeWidth="2.8" strokeDasharray="5 4" strokeLinecap="round" />
      {/* Slotted waste bin */}
      <polygon points="130,96 226,96 214,166 142,166" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="124" y="88" width="108" height="10" rx="5" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.3" />
      <line x1="156" y1="110" x2="160" y2="154" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="178" y1="110" x2="178" y2="154" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="200" y1="110" x2="196" y2="154" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'spam': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />
      {/* Flood of unwanted red/orange envelopes */}
      <g transform="rotate(-12 82 78)">
        <MiniEnvelope x={44} y={54} w={74} h={48} fill="#fee2e2" flapFill="#fecaca" stroke="#dc2626" />
      </g>
      <g transform="rotate(11 220 74)">
        <MiniEnvelope x={184} y={50} w={74} h={48} fill="#ffedd5" flapFill="#fed7aa" stroke="#ea580c" />
      </g>
      <MiniEnvelope x={98} y={64} w={108} h={70} fill="#ffffff" flapFill="#fee2e2" stroke="#1e2f47" sw={2.6} />
      {/* Warning triangle with ! on envelope */}
      <g className="vv-box vv-anim-shiver">
        <polygon points="152,30 124,78 180,78" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
        <text x="152" y="71" textAnchor="middle" fill="#1e2f47" fontSize="24" fontWeight="900">!</text>
      </g>
      {/* Red block / prohibition badge bottom-right */}
      <circle cx="204" cy="130" r="22" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="204" cy="130" r="13" fill="none" stroke="#ffffff" strokeWidth="3.2" />
      <line x1="195" y1="121" x2="213" y2="139" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'subject': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={158} cy={170} rx={98} ry={8} />
      {/* Email compose window */}
      <rect x="58" y="22" width="208" height="146" rx="14" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <circle cx="76" cy="36" r="4" fill="#ef4444" />
      <circle cx="90" cy="36" r="4" fill="#fbbf24" />
      <circle cx="104" cy="36" r="4" fill="#22c55e" />
      {/* Muted recipient row */}
      <circle cx="80" cy="58" r="8" fill="#e2e8f0" />
      <rect x="96" y="54" width="76" height="8" rx="4" fill="#cbd5e1" />
      {/* Highlighted Subject Line row */}
      <rect x="68" y="74" width="188" height="32" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
      <polygon points="80,90 88,83 98,83 98,97 88,97" fill="#f59e0b" />
      <rect x="106" y="86" width="132" height="8" rx="4" fill="#1e2f47" />
      {/* Focal arrow pointing directly at the Subject line */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={16} y1={90} x2={60} y2={90} color="#ef4444" width={3.6} head={9} />
      </g>
      {/* Muted email body lines below */}
      <rect x="76" y="120" width="164" height="6" rx="3" fill="#cbd5e1" />
      <rect x="76" y="133" width="142" height="6" rx="3" fill="#e2e8f0" />
      <rect x="76" y="146" width="110" height="6" rx="3" fill="#e2e8f0" />
    </VocabSvgCanvas>
  ),

  'forward (email action)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={112} ry={8} />
      {/* Origin sender on far left (muted) */}
      <AvatarBust cx={44} cy={96} r={18} bg="#f1f5f9" shirt="#94a3b8" border="#64748b" />
      <path d="M 66 96 L 96 96" stroke="#94a3b8" strokeWidth="2.6" strokeDasharray="4 4" strokeLinecap="round" />
      {/* Central email card being relayed */}
      <MiniEnvelope x={102} y={70} w={76} h={52} fill="#ffffff" flapFill="#dbeafe" stroke="#285bcc" sw={2.5} />
      {/* Animated bold double-forward arrow shooting right to new recipient */}
      <g className="vv-box vv-anim-slide-right">
        <DirectionArrow x1={184} y1={96} x2={226} y2={96} color="#285bcc" width={3.8} head={9} />
        <path d="M 202 88 L 210 96 L 202 104" fill="none" stroke="#285bcc" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Target recipient on far right (highlighted) */}
      <AvatarBust cx={258} cy={96} r={22} bg="#dbeafe" shirt="#285bcc" />
      <circle cx="274" cy="78" r="7" fill="#22c55e" stroke="#ffffff" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'reply': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={104} ry={8} />
      {/* Original sender on the left */}
      <AvatarBust cx={64} cy={98} r={24} bg="#dbeafe" shirt="#285bcc" />
      {/* Received message card on the right */}
      <rect x="164" y="54" width="104" height="84" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <MiniEnvelope x={182} y={66} w={68} h={42} fill="#f8fafc" flapFill="#e2e8f0" />
      <rect x="182" y="118" width="68" height="6" rx="3" fill="#cbd5e1" />
      {/* Iconic curved single left Reply arrow */}
      <g className="vv-box vv-anim-slide-left">
        <path
          d="M 156 112 C 156 76 132 68 102 68"
          fill="none"
          stroke="#285bcc"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M 114 58 L 98 68 L 114 78"
          fill="none"
          stroke="#285bcc"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'reply all': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />
      {/* Group of THREE recipients on the left */}
      <AvatarBust cx={54} cy={46} r={17} bg="#dbeafe" shirt="#285bcc" />
      <AvatarBust cx={46} cy={96} r={17} bg="#ccfbf1" shirt="#0d9488" />
      <AvatarBust cx={54} cy={146} r={17} bg="#ede9fe" shirt="#7c3aed" />
      {/* Received message card on the right */}
      <rect x="182" y="58" width="94" height="76" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <MiniEnvelope x={198} y={70} w={62} h={38} fill="#f8fafc" flapFill="#dbeafe" />
      <rect x="198" y="116" width="62" height="6" rx="3" fill="#cbd5e1" />
      {/* Branching double-chevron Reply-All arrows to all 3 people */}
      <g className="vv-box vv-anim-slide-left">
        <path d="M 174 96 L 116 96 M 136 96 Q 116 52 82 48 M 136 96 Q 116 140 82 144" fill="none" stroke="#0d9488" strokeWidth="3.4" strokeLinecap="round" />
        {/* Double left chevrons << */}
        <path d="M 96 88 L 84 96 L 96 104 M 108 88 L 96 96 L 108 104" fill="none" stroke="#0d9488" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 90 41 L 79 47 L 88 55" fill="none" stroke="#0d9488" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 88 137 L 79 145 L 90 151" fill="none" stroke="#0d9488" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'send': () => (
    <VocabSvgCanvas bg="#eef6ff">
      {/* Dashed flight trajectory */}
      <path d="M 42 146 Q 104 128 156 96" fill="none" stroke="#60a5fa" strokeWidth="2.8" strokeDasharray="6 6" strokeLinecap="round" />
      {/* Dynamic paper-airplane Send icon flying up-right */}
      <g className="vv-box vv-anim-slide-right">
        <polygon
          points="244,42 108,88 156,108"
          fill="#3b82f6"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <polygon
          points="244,42 156,108 168,142"
          fill="#1d4ed8"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <polygon
          points="244,42 178,116 212,130"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Crisp speed lines */}
        <line x1="78" y1="104" x2="102" y2="94" stroke="#3b82f6" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="94" y1="126" x2="122" y2="114" stroke="#93c5fd" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'delete': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={182} cy={170} rx={68} ry={8} />
      {/* Digital message card dissolving with red X */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="44" y="56" width="88" height="62" rx="10" fill="#ffffff" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="7 4" />
        <rect x="58" y="74" width="58" height="6" rx="3" fill="#fca5a5" />
        <rect x="58" y="88" width="42" height="6" rx="3" fill="#fecaca" />
        <circle cx="126" cy="60" r="14" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
        <path d="M 120 54 L 132 66 M 132 54 L 120 66" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
      </g>
      {/* Red digital delete bin with hinged lid */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '220px 68px' }}>
        <rect x="144" y="58" width="80" height="10" rx="5" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.3" />
        <path d="M 172 58 L 172 50 L 196 50 L 196 58" fill="none" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <polygon points="150,72 218,72 210,162 158,162" fill="#fee2e2" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <line x1="170" y1="88" x2="173" y2="146" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="184" y1="88" x2="184" y2="146" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="198" y1="88" x2="195" y2="146" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'signature': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={98} ry={8} />
      {/* Formal document bottom section */}
      <rect x="46" y="28" width="212" height="136" rx="12" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <rect x="68" y="48" width="144" height="6" rx="3" fill="#cbd5e1" />
      <rect x="68" y="62" width="118" height="6" rx="3" fill="#e2e8f0" />
      {/* Highlighted Sign-Here baseline */}
      <rect x="62" y="84" width="180" height="64" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeWidth="2" />
      <path d="M 74 126 L 82 134 M 82 126 L 74 134" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="90" y1="134" x2="226" y2="134" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
      {/* Looping royal-blue cursive flourish */}
      <path
        d="M 94 126 C 102 96 118 96 112 124 C 108 136 126 106 136 122 C 144 132 154 108 164 122 Q 180 130 198 118"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Fountain pen signing at end of stroke */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '198px 118px' }}>
        <g transform="translate(198 118) rotate(-42)">
          <polygon points="0,0 14,-5 14,5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.9" strokeLinejoin="round" />
          <line x1="0" y1="0" x2="8" y2="0" stroke="#1e2f47" strokeWidth="1.6" />
          <rect x="14" y="-6" width="56" height="12" rx="3" fill="#1e2f47" />
          <rect x="26" y="-6" width="5" height="12" fill="#fbbf24" />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'online chat': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <GroundShadow cx={152} cy={170} rx={106} ry={8} />
      {/* Chat app window */}
      <rect x="44" y="22" width="216" height="146" rx="16" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" />
      <path d="M 44 38 A 16 16 0 0 1 60 22 L 244 22 A 16 16 0 0 1 260 38 L 260 50 L 44 50 Z" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.4" />
      <circle cx="64" cy="36" r="5" fill="#4ade80" stroke="#ffffff" strokeWidth="1.6" />
      <rect x="76" y="33" width="56" height="6" rx="3" fill="#ffffff" opacity="0.85" />
      {/* Left user + incoming chat bubble */}
      <AvatarBust cx={68} cy={78} r={13} bg="#dbeafe" shirt="#285bcc" />
      <circle cx="78" cy="88" r="4" fill="#22c55e" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="88" y="64" width="108" height="28" rx="10" fill="#eaf3ff" stroke="#93c5fd" strokeWidth="1.8" />
      <rect x="100" y="75" width="76" height="6" rx="3" fill="#285bcc" />
      {/* Right user + outgoing chat bubble */}
      <AvatarBust cx={236} cy={118} r={13} bg="#ccfbf1" shirt="#0d9488" />
      <circle cx="246" cy="128" r="4" fill="#22c55e" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="108" y="102" width="108" height="28" rx="10" fill="#0d9488" />
      <rect x="122" y="113" width="78" height="6" rx="3" fill="#ffffff" />
      {/* Animated typing bubble (• • •) */}
      <g className="vv-box vv-anim-float">
        <rect x="88" y="138" width="54" height="20" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.8" />
        <circle cx="104" cy="148" r="3" fill="#64748b" className="vv-box vv-anim-twinkle" />
        <circle cx="115" cy="148" r="3" fill="#64748b" className="vv-box vv-anim-twinkle-2" />
        <circle cx="126" cy="148" r="3" fill="#64748b" className="vv-box vv-anim-twinkle-3" />
      </g>
    </VocabSvgCanvas>
  ),

  'social networking': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Network connection web lines */}
      {[
        [72, 46],
        [232, 46],
        [56, 134],
        [248, 134],
        [152, 160],
      ].map(([nx, ny], idx) => (
        <line
          key={idx}
          x1="152"
          y1="92"
          x2={nx}
          y2={ny}
          stroke="#93c5fd"
          strokeWidth="2.8"
          strokeDasharray="5 4"
        />
      ))}
      <line x1="72" y1="46" x2="56" y2="134" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="232" y1="46" x2="248" y2="134" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="72" y1="46" x2="232" y2="46" stroke="#cbd5e1" strokeWidth="2" />
      {/* Outer connected friend nodes */}
      <AvatarBust cx={72} cy={46} r={18} bg="#dbeafe" shirt="#285bcc" />
      <AvatarBust cx={232} cy={46} r={18} bg="#ccfbf1" shirt="#0d9488" />
      <AvatarBust cx={56} cy={134} r={18} bg="#fef3c7" shirt="#d97706" />
      <AvatarBust cx={248} cy={134} r={18} bg="#ede9fe" shirt="#7c3aed" />
      <AvatarBust cx={152} cy={156} r={16} bg="#fce7f3" shirt="#db2777" />
      {/* Central hub user */}
      <circle cx="152" cy="92" r="32" fill="none" stroke="#60a5fa" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <AvatarBust cx={152} cy={92} r={25} bg="#ffffff" shirt="#285bcc" />
      {/* Social heart & star reactions */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="192" cy="68" r="11" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.8" />
        <path d="M 192 73 C 185 68 186 62 189 62 C 191 62 192 64 192 65 C 192 64 193 62 195 62 C 198 62 199 68 192 73 Z" fill="#e11d48" />
      </g>
      <StarFourPoint cx={112} cy={66} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'text message': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={126} cy={172} rx={68} ry={8} />
      {/* Smartphone body */}
      <rect x="76" y="24" width="92" height="144" rx="16" fill="#1e2f47" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="83" y="36" width="78" height="120" rx="9" fill="#f8fafc" />
      <rect x="108" y="29" width="28" height="3.5" rx="1.8" fill="#64748b" />
      {/* Previous gray message inside phone */}
      <rect x="90" y="52" width="52" height="20" rx="8" fill="#e2e8f0" />
      <rect x="97" y="60" width="36" height="4" rx="2" fill="#64748b" />
      {/* Popping blue SMS text bubble emerging from phone */}
      <g className="vv-box vv-anim-bounce">
        <path
          d="M 124 80 L 244 80 A 14 14 0 0 1 258 94 L 258 126 A 14 14 0 0 1 244 140 L 138 140 L 116 150 L 122 138 A 14 14 0 0 1 110 126 L 110 94 A 14 14 0 0 1 124 80 Z"
          fill="#3b82f6"
          stroke="#1e2f47"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="128" y="98" width="110" height="7" rx="3.5" fill="#ffffff" />
        <rect x="128" y="113" width="76" height="7" rx="3.5" fill="#dbeafe" />
      </g>
    </VocabSvgCanvas>
  ),

  'phone call': () => (
    <VocabSvgCanvas bg="#eefbf3">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Expanding green acoustic call rings */}
      <circle cx="152" cy="94" r="56" fill="none" stroke="#4ade80" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="94" r="44" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.5" />
      {/* Vibrating classic telephone handset */}
      <g className="vv-box vv-anim-shiver">
        <path
          d="M 130 72 C 135 67 142 72 145 79 L 141 85 C 144 92 152 100 159 103 L 165 99 C 172 102 177 109 172 114 C 164 122 147 118 135 106 C 123 94 119 77 130 72 Z"
          fill="#16a34a"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </g>
      {/* Sound wave arcs top-right */}
      <path d="M 160 66 A 18 18 0 0 1 178 84" fill="none" stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 164 56 A 28 28 0 0 1 188 80" fill="none" stroke="#22c55e" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'voicemail': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={102} ry={8} />
      {/* Voicemail player card */}
      <rect x="46" y="32" width="212" height="128" rx="18" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      {/* Universal dual-reel Voicemail icon (two circles + bottom tangent line) */}
      <circle cx="114" cy="80" r="20" fill="#dbeafe" stroke="#285bcc" strokeWidth="3.4" />
      <circle cx="114" cy="80" r="6" fill="#285bcc" />
      <circle cx="190" cy="80" r="20" fill="#dbeafe" stroke="#285bcc" strokeWidth="3.4" />
      <circle cx="190" cy="80" r="6" fill="#285bcc" />
      <line x1="114" y1="100" x2="190" y2="100" stroke="#285bcc" strokeWidth="3.6" strokeLinecap="round" />
      {/* Play button + animated audio waveform bars */}
      <circle cx="82" cy="132" r="13" fill="#285bcc" />
      <polygon points="79,126 89,132 79,138" fill="#ffffff" />
      {[110, 122, 134, 146, 158, 170, 182, 194, 206, 218].map((wx, idx) => {
        const h = [12, 22, 16, 26, 18, 24, 14, 20, 12, 16][idx]
        return (
          <rect
            key={wx}
            x={wx}
            y={132 - h / 2}
            width="5"
            height={h}
            rx="2.5"
            fill={idx < 6 ? '#285bcc' : '#cbd5e1'}
            className={idx < 6 ? 'vv-box vv-anim-grow' : undefined}
          />
        )
      })}
    </VocabSvgCanvas>
  ),

  'link': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={170} rx={94} ry={8} />
      {/* Browser address pill in background */}
      <rect x="44" y="68" width="216" height="56" rx="28" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
      {/* Click pulse ripple */}
      <circle cx="152" cy="96" r="36" fill="none" stroke="#60a5fa" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      {/* Interlocking angled chain links */}
      <g transform="translate(152 96) rotate(-35)">
        {/* Left link */}
        <rect x="-46" y="-16" width="56" height="32" rx="16" fill="none" stroke="#1e2f47" strokeWidth="11.5" />
        <rect x="-46" y="-16" width="56" height="32" rx="16" fill="none" stroke="#285bcc" strokeWidth="6.8" />
        {/* Right link */}
        <rect x="-10" y="-16" width="56" height="32" rx="16" fill="none" stroke="#1e2f47" strokeWidth="11.5" />
        <rect x="-10" y="-16" width="56" height="32" rx="16" fill="none" stroke="#0d9488" strokeWidth="6.8" />
        {/* Interlock bridge so left link threads cleanly over top of right link */}
        <path d="M -8 -16 L 10 -16" stroke="#1e2f47" strokeWidth="11.5" strokeLinecap="round" />
        <path d="M -8 -16 L 10 -16" stroke="#285bcc" strokeWidth="6.8" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'notification': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={78} ry={8} />
      {/* Acoustic chime arcs */}
      <path d="M 88 64 A 32 32 0 0 0 88 108" fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
      <path d="M 216 64 A 32 32 0 0 1 216 108" fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
      {/* Swinging golden notification bell */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '152px 38px' }}>
        <circle cx="152" cy="36" r="7" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.3" />
        <path
          d="M 118 122 L 186 122 C 182 108 178 96 178 76 A 26 26 0 0 0 126 76 C 126 96 122 108 118 122 Z"
          fill="#fbbf24"
          stroke="#1e2f47"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <rect x="110" y="120" width="84" height="12" rx="6" fill="#f59e0b" stroke="#1e2f47" strokeWidth="2.5" />
        <circle cx="152" cy="138" r="10" fill="#d97706" stroke="#1e2f47" strokeWidth="2.4" />
      </g>
      {/* Pulsing red unread count badge (1) */}
      <g className="vv-box vv-anim-heartbeat">
        <circle cx="184" cy="54" r="16" fill="#ef4444" stroke="#ffffff" strokeWidth="2.8" />
        <text x="184" y="60" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">1</text>
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 3: Written and printed messages
     ======================================================================== */

  'letter': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={92} ry={8} />
      {/* Open envelope back */}
      <polygon points="74,88 152,40 230,88 230,160 74,160" fill="#e2ecf9" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Warm cream handwritten stationery rising out of envelope */}
      <rect x="92" y="24" width="120" height="112" rx="6" fill="#fffdf7" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Greeting & ink handwriting lines */}
      <path d="M 106 44 Q 118 39 130 44" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="106" y="58" width="90" height="5" rx="2.5" fill="#64748b" />
      <rect x="106" y="70" width="82" height="5" rx="2.5" fill="#64748b" />
      <rect x="106" y="82" width="88" height="5" rx="2.5" fill="#94a3b8" />
      {/* Envelope front pocket */}
      <polygon points="74,88 152,132 230,88 230,160 74,160" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M 76 158 L 128 118 M 228 158 L 176 118" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      {/* Classic red wax seal */}
      <circle cx="152" cy="130" r="12" fill="#ef4444" stroke="#991b1b" strokeWidth="2.2" />
      <circle cx="152" cy="130" r="7" fill="none" stroke="#fecaca" strokeWidth="1.4" />
    </VocabSvgCanvas>
  ),

  'mail': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={152} cy={172} rx={86} ry={8} />
      {/* Wooden mailbox post */}
      <rect x="136" y="114" width="20" height="58" rx="3" fill="#b47b4c" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Classic rounded blue curbside mailbox */}
      <path
        d="M 76 116 L 76 78 A 28 28 0 0 1 104 50 L 204 50 A 28 28 0 0 1 232 78 L 232 116 Z"
        fill="#285bcc"
        stroke="#1e2f47"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Open mailbox front cavity stuffed with envelopes & postcard */}
      <path d="M 76 116 L 76 78 A 24 28 0 0 1 124 78 L 124 116 Z" fill="#0f1d3a" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Stamped letters & tied parcel sticking out */}
      <g transform="rotate(-8 82 94)">
        <rect x="44" y="76" width="64" height="38" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="94" y="81" width="10" height="12" fill="#ef4444" />
        <rect x="52" y="96" width="34" height="4" rx="2" fill="#64748b" />
      </g>
      <g transform="rotate(6 92 104)">
        <rect x="58" y="90" width="58" height="34" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <line x1="87" y1="90" x2="87" y2="124" stroke="#ef4444" strokeWidth="2" />
      </g>
      {/* Raised red signal flag */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '164px 86px' }}>
        <line x1="164" y1="86" x2="164" y2="30" stroke="#1e2f47" strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="164,30 194,30 188,46 164,46" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="164" cy="86" r="5" fill="#fbbf24" stroke="#1e2f47" strokeWidth="2" />
      </g>
    </VocabSvgCanvas>
  ),

  'memo': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={170} rx={82} ry={8} />
      {/* Spiral top-bound office memo notepad */}
      <rect x="78" y="28" width="136" height="138" rx="10" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="78" y="28" width="136" height="24" rx="8" fill="#dbeafe" stroke="#1e2f47" strokeWidth="2.4" />
      {/* Wire spiral rings along top */}
      {[96, 118, 140, 162, 184, 198].map((rx) => (
        <rect key={rx} x={rx - 3} y="19" width="6" height="18" rx="3" fill="#475569" stroke="#1e2f47" strokeWidth="1.6" />
      ))}
      {/* Red margin line + ruled blue lines with bullet checklist */}
      <line x1="100" y1="52" x2="100" y2="164" stroke="#fca5a5" strokeWidth="1.8" />
      {[72, 96, 120, 144].map((ly, idx) => (
        <g key={ly}>
          <line x1="82" y1={ly + 8} x2="210" y2={ly + 8} stroke="#e2e8f0" strokeWidth="1.6" />
          <circle cx="90" cy={ly} r="3.5" fill={idx < 2 ? '#285bcc' : '#cbd5e1'} />
          <rect x="108" y={ly - 3} width={idx === 1 ? 66 : 86} height="6" rx="3" fill="#475569" />
        </g>
      ))}
      {/* Clipped ballpoint pen on the right */}
      <rect x="224" y="46" width="11" height="102" rx="5.5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.2" />
      <polygon points="224,146 235,146 229.5,160" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 224 58 L 218 58 L 218 88" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'note': () => (
    <VocabSvgCanvas bg="#f5ead6">
      {/* Subtle corkboard frame */}
      <rect x="28" y="18" width="248" height="156" rx="14" fill="#e6cfa8" stroke="#b47b4c" strokeWidth="3" />
      {/* Drop shadow under curled corner */}
      <polygon points="94,48 214,44 222,154 96,152" fill="#0f172a" opacity="0.14" />
      {/* Iconic yellow sticky note with curled bottom-right corner */}
      <polygon
        points="88,42 214,42 214,126 188,152 88,152"
        fill="#fef08a"
        stroke="#1e2f47"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Curled corner flap */}
      <polygon
        points="214,126 188,126 188,152"
        fill="#eab308"
        stroke="#1e2f47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Red pushpin at top center */}
      <line x1="151" y1="38" x2="151" y2="50" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="151" cy="34" r="9" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.2" />
      <circle cx="148" cy="31" r="2.5" fill="#fecaca" />
      {/* Quick jotted star & squiggle lines */}
      <StarFourPoint cx={110} cy={74} r={8} fill="#f97316" />
      <path d="M 126 74 Q 146 68 166 74 T 196 72" fill="none" stroke="#1e2f47" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 106 98 Q 134 93 162 98 T 192 96" fill="none" stroke="#1e2f47" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 106 120 Q 128 116 154 120" fill="none" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'post': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={166} cy={172} rx={72} ry={8} />
      {/* Classic red pillar postbox */}
      <path d="M 120 56 A 46 22 0 0 1 212 56 Z" fill="#dc2626" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="114" y="54" width="104" height="10" rx="5" fill="#b91c1c" stroke="#1e2f47" strokeWidth="2.4" />
      <rect x="122" y="64" width="88" height="102" rx="6" fill="#ef4444" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="114" y="158" width="104" height="10" rx="4" fill="#334155" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Dark horizontal mail slot */}
      <rect x="138" y="78" width="56" height="12" rx="4" fill="#0f172a" stroke="#1e2f47" strokeWidth="2" />
      {/* Collection time card plate on front */}
      <rect x="146" y="110" width="40" height="28" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
      <rect x="153" y="118" width="26" height="4" rx="2" fill="#64748b" />
      <rect x="153" y="126" width="18" height="4" rx="2" fill="#94a3b8" />
      {/* Hand with crisp jacket cuff sliding a stamped letter into the postbox slot */}
      <g className="vv-box vv-anim-slide-right">
        <rect x="68" y="68" width="76" height="42" rx="5" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
        <rect x="126" y="74" width="11" height="13" fill="#285bcc" />
        <rect x="80" y="88" width="38" height="5" rx="2.5" fill="#64748b" />
        <path d="M 38 80 L 68 80 A 9 9 0 0 1 68 98 L 38 98 Z" fill="#fbd3b4" stroke="#1e2f47" strokeWidth="2.2" />
        <rect x="32" y="78" width="8" height="22" rx="2" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" />
        <rect x="-16" y="75" width="50" height="28" rx="5" fill="#285bcc" stroke="#1e2f47" strokeWidth="2.3" />
      </g>
    </VocabSvgCanvas>
  ),

  'print': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={172} rx={96} ry={8} />
      {/* Blank paper sheet in top feeder tray */}
      <rect x="104" y="20" width="96" height="42" rx="4" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.3" />
      {/* Desktop printer body */}
      <rect x="64" y="54" width="176" height="66" rx="14" fill="#e2e8f0" stroke="#1e2f47" strokeWidth="2.6" />
      <rect x="82" y="54" width="140" height="16" rx="4" fill="#475569" stroke="#1e2f47" strokeWidth="2.2" />
      {/* Glowing green status LED + button */}
      <circle cx="216" cy="80" r="5" fill="#22c55e" stroke="#15803d" strokeWidth="1.6" className="vv-box vv-anim-twinkle" />
      <circle cx="198" cy="80" r="4" fill="#94a3b8" />
      {/* Output slot */}
      <rect x="88" y="102" width="128" height="12" rx="4" fill="#1e2f47" />
      {/* Freshly printed color page emerging downward */}
      <g className="vv-box vv-anim-slide-down">
        <polygon points="100,108 204,108 214,162 90,162" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="112" y="118" width="34" height="20" rx="3" fill="#3b82f6" />
        <rect x="154" y="120" width="38" height="5" rx="2.5" fill="#1e2f47" />
        <rect x="154" y="130" width="32" height="5" rx="2.5" fill="#64748b" />
        <rect x="108" y="146" width="88" height="5" rx="2.5" fill="#94a3b8" />
      </g>
    </VocabSvgCanvas>
  ),

  'trash': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={172} rx={76} ry={8} />
      {/* Tossed crumpled paper ball bouncing into wastebasket */}
      <g className="vv-box vv-anim-bounce">
        <polygon
          points="108,34 124,26 138,36 134,52 116,56 104,46"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M 112 38 L 126 44 L 120 52" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <path d="M 74 48 Q 92 26 106 34" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="4 4" strokeLinecap="round" />
      {/* Crumpled paper pile peeking above bin rim */}
      <polygon points="122,82 140,68 158,76 152,92 126,92" fill="#fef3c7" stroke="#1e2f47" strokeWidth="2.1" strokeLinejoin="round" />
      <polygon points="154,78 176,66 194,80 186,94 156,94" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.1" strokeLinejoin="round" />
      {/* Fluted office wastebasket */}
      <polygon points="108,86 208,86 194,168 122,168" fill="#94a3b8" stroke="#1e2f47" strokeWidth="2.6" strokeLinejoin="round" />
      <ellipse cx="158" cy="86" rx="50" ry="8" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="2.4" />
      <line x1="130" y1="102" x2="136" y2="156" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="158" y1="104" x2="158" y2="158" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="186" y1="102" x2="180" y2="156" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
