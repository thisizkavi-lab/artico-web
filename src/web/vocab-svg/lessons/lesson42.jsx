import React from 'react'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 42: Applying for a job (38 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   Zero alphabetic text leaks; 100% distinct geometric & animated vectors.
   ========================================================================== */

function GearWheel({
  cx,
  cy,
  r = 18,
  teeth = 8,
  fill = '#3b82f6',
  holeFill = '#ffffff',
  stroke = '#1e2f47',
  strokeWidth = 2.2,
}) {
  const outer = r
  const inner = r * 0.76
  const pts = []
  for (let i = 0; i < teeth; i += 1) {
    const step = (Math.PI * 2) / teeth
    const a0 = i * step
    const a1 = a0 + step * 0.18
    const a2 = a0 + step * 0.34
    const a3 = a0 + step * 0.66
    const a4 = a0 + step * 0.82
    pts.push(
      `${(cx + inner * Math.cos(a0)).toFixed(1)},${(cy + inner * Math.sin(a0)).toFixed(1)}`,
      `${(cx + inner * Math.cos(a1)).toFixed(1)},${(cy + inner * Math.sin(a1)).toFixed(1)}`,
      `${(cx + outer * Math.cos(a2)).toFixed(1)},${(cy + outer * Math.sin(a2)).toFixed(1)}`,
      `${(cx + outer * Math.cos(a3)).toFixed(1)},${(cy + outer * Math.sin(a3)).toFixed(1)}`,
      `${(cx + inner * Math.cos(a4)).toFixed(1)},${(cy + inner * Math.sin(a4)).toFixed(1)}`,
    )
  }
  return (
    <g>
      <polygon
        points={pts.join(' ')}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <circle
        cx={cx}
        cy={cy}
        r={(r * 0.36).toFixed(1)}
        fill={holeFill}
        stroke={stroke}
        strokeWidth={strokeWidth * 0.9}
      />
    </g>
  )
}

function CheckBadge({ cx, cy, r = 11, fill = '#16a34a', stroke = '#1e2f47' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="2" />
      <path
        d={`M ${cx - r * 0.42} ${cy + r * 0.02} L ${cx - r * 0.1} ${cy + r * 0.34} L ${cx + r * 0.45} ${cy - r * 0.32}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={Math.max(2, r * 0.24)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function BriefcaseGlyph({
  x: rawX,
  y: rawY,
  w: rawW = 46,
  h: rawH = 34,
  fill = '#b47b4c',
  flapFill = '#9a6338',
  clasp = '#fbbf24',
}) {
  const x = Number(rawX)
  const y = Number(rawY)
  const w = Number(rawW)
  const h = Number(rawH)
  const hw = w * 0.34
  const hx = x + (w - hw) / 2
  return (
    <g>
      <path
        d={`M ${hx} ${y} V ${y - h * 0.22} Q ${hx} ${y - h * 0.32} ${hx + 4} ${y - h * 0.32} H ${hx + hw - 4} Q ${hx + hw} ${y - h * 0.32} ${hx + hw} ${y - h * 0.22} V ${y}`}
        fill="none"
        stroke="#1e2f47"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} {...ST} />
      <path
        d={`M ${x} ${y + 6} Q ${x} ${y} ${x + 6} ${y} H ${x + w - 6} Q ${x + w} ${y} ${x + w} ${y + 6} V ${y + h * 0.44} Q ${x + w * 0.5} ${y + h * 0.56} ${x} ${y + h * 0.44} Z`}
        fill={flapFill}
        {...ST_THIN}
      />
      <rect
        x={x + w * 0.43}
        y={y + h * 0.38}
        width={w * 0.14}
        height={h * 0.22}
        rx="2"
        fill={clasp}
        stroke="#1e2f47"
        strokeWidth="1.6"
      />
    </g>
  )
}

function PersonBust({
  cx,
  cy,
  scale = 1,
  skin = '#fbd3b4',
  hair = '#1e2f47',
  hairStyle = 'parted',
  suit = '#285bcc',
  shirt = '#ffffff',
  tie = '#ef4444',
  glasses = false,
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Shoulders & Blazer */}
      <path
        d="M -30 34 C -30 14 -16 8 0 8 C 16 8 30 14 30 34 Z"
        fill={suit}
        {...ST}
      />
      {/* Shirt V-neck */}
      <polygon points="-9,9 0,27 9,9" fill={shirt} stroke="#1e2f47" strokeWidth="1.8" strokeLinejoin="round" />
      {tie && (
        <polygon points="-3,11 3,11 4,24 0,29 -4,24" fill={tie} stroke="#1e2f47" strokeWidth="1.3" strokeLinejoin="round" />
      )}
      {/* Neck */}
      <rect x="-6" y="0" width="12" height="11" rx="4" fill={skin} {...ST_THIN} />
      {/* Ears */}
      <circle cx="-16" cy="-12" r="4" fill={skin} {...ST_THIN} />
      <circle cx="16" cy="-12" r="4" fill={skin} {...ST_THIN} />
      {/* Head */}
      <circle cx="0" cy="-13" r="16" fill={skin} {...ST} />
      {/* Hair styles */}
      {hairStyle === 'parted' && (
        <path
          d="M -16 -14 C -17 -28 -6 -32 5 -31 C 14 -30 18 -23 16 -13 C 12 -20 4 -22 -4 -21 C -10 -20 -13 -17 -16 -14 Z"
          fill={hair}
          {...ST_THIN}
        />
      )}
      {hairStyle === 'bob' && (
        <path
          d="M -18 -8 C -19 -26 -10 -32 0 -32 C 10 -32 19 -26 18 -8 C 16 -18 10 -22 0 -22 C -10 -22 -16 -18 -18 -8 Z"
          fill={hair}
          {...ST_THIN}
        />
      )}
      {hairStyle === 'bun' && (
        <g>
          <circle cx="0" cy="-33" r="6.5" fill={hair} {...ST_THIN} />
          <path
            d="M -16 -13 C -16 -26 -8 -30 0 -30 C 8 -30 16 -26 16 -13 C 11 -20 -11 -20 -16 -13 Z"
            fill={hair}
            {...ST_THIN}
          />
        </g>
      )}
      {hairStyle === 'crop' && (
        <path
          d="M -15 -16 C -15 -28 15 -28 15 -16 C 9 -21 -9 -21 -15 -16 Z"
          fill={hair}
          {...ST_THIN}
        />
      )}
      {/* Eyes & Smile */}
      <circle cx="-5.5" cy="-13" r="1.7" fill="#1e2f47" />
      <circle cx="5.5" cy="-13" r="1.7" fill="#1e2f47" />
      {glasses && (
        <g stroke="#1e2f47" strokeWidth="1.5" fill="none">
          <rect x="-11" y="-17" width="9" height="7" rx="2" />
          <rect x="2" y="-17" width="9" height="7" rx="2" />
          <line x1="-2" y1="-13.5" x2="2" y2="-13.5" />
        </g>
      )}
      <path d="M -4.5 -6 Q 0 -2.5 4.5 -6" fill="none" stroke="#1e2f47" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: Finding and applying for a job (9 terms)
     ======================================================================== */

  application: (uid) => (
    <VocabSvgCanvas bg="#f4f8fd">
      <defs>
        <linearGradient id={`${uid}-folder`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={168} rx={96} ry={8} />
      {/* Inbox tray base */}
      <path d="M 54 140 L 68 164 H 236 L 250 140 H 226 L 218 152 H 86 L 78 140 Z" fill="#cbd5e1" {...ST} />

      {/* Tabbed dossier folder back */}
      <path
        d="M 74 34 H 130 L 140 46 H 228 Q 236 46 236 54 V 148 H 66 V 42 Q 66 34 74 34 Z"
        fill="#d97706"
        {...ST}
      />

      {/* Tilted supporting document inside packet */}
      <g transform="rotate(5 162 92)">
        <rect x="108" y="30" width="106" height="118" rx="7" fill="#e2ecf9" {...ST_THIN} />
        <line x1="122" y1="50" x2="196" y2="50" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        <line x1="122" y1="62" x2="184" y2="62" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Main primary application sheet */}
      <rect x="84" y="24" width="118" height="126" rx="8" fill="#ffffff" {...ST} />
      {/* Candidate mini portrait card */}
      <rect x="96" y="36" width="32" height="36" rx="5" fill="#dbeafe" {...ST_THIN} />
      <circle cx="112" cy="49" r="6.5" fill="#fbd3b4" {...ST_THIN} />
      <path d="M 101 68 C 101 59 123 59 123 68" fill="#285bcc" {...ST_THIN} />

      {/* Structured packet lines */}
      <line x1="138" y1="42" x2="188" y2="42" stroke="#285bcc" strokeWidth="4" strokeLinecap="round" />
      <line x1="138" y1="54" x2="180" y2="54" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="138" y1="65" x2="170" y2="65" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      <line x1="96" y1="86" x2="188" y2="86" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <line x1="96" y1="98" x2="182" y2="98" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <line x1="96" y1="110" x2="164" y2="110" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

      {/* Silver paperclip at top-left */}
      <path
        d="M 98 30 V 18 A 5 5 0 0 1 108 18 V 34 A 3 3 0 0 1 102 34 V 23"
        fill="none"
        stroke="#475569"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Half-open front folder pocket */}
      <path d="M 66 116 H 236 V 148 H 66 Z" fill={`url(#${uid}-folder)`} {...ST} />
      <BriefcaseGlyph x={80} y={122} w={28} h={20} fill="#285bcc" flapFill="#1d4ed8" clasp="#fde047" />

      {/* Verified submission badge */}
      <CheckBadge cx={216} cy={120} r={16} fill="#16a34a" />
      <StarFourPoint cx={244} cy={96} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'application form': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={174} rx={80} ry={7} />
      {/* Upright structured form document */}
      <rect x="74" y="16" width="156" height="156" rx="10" fill="#ffffff" {...ST} />
      {/* Top form header band */}
      <path d="M 74 26 Q 74 16 84 16 H 220 Q 230 16 230 26 V 42 H 74 Z" fill="#285bcc" {...ST} />
      <rect x="86" y="24" width="14" height="11" rx="2" fill="#93c5fd" />
      <line x1="108" y1="29.5" x2="178" y2="29.5" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />

      {/* Dashed photo box + text field boxes */}
      <rect
        x="86"
        y="52"
        width="34"
        height="38"
        rx="5"
        fill="#f1f5f9"
        stroke="#64748b"
        strokeWidth="1.8"
        strokeDasharray="3 3"
      />
      <circle cx="103" cy="66" r="6" fill="#cbd5e1" />
      <path d="M 93 84 C 93 76 113 76 113 84" fill="#cbd5e1" />

      {/* Blank rectangular input fields */}
      <rect x="128" y="52" width="90" height="14" rx="3.5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.8" />
      <rect x="128" y="74" width="90" height="14" rx="3.5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.8" />

      {/* Radio option row */}
      <circle cx="93" cy="106" r="5.5" fill="#dbeafe" stroke="#285bcc" strokeWidth="2" />
      <circle cx="93" cy="106" r="2.5" fill="#285bcc" />
      <line x1="104" y1="106" x2="136" y2="106" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />

      <circle cx="154" cy="106" r="5.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.8" />
      <line x1="165" y1="106" x2="198" y2="106" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />

      {/* Checkbox grid */}
      {[0, 1].map((row) => {
        const y = 120 + row * 16
        return (
          <g key={row}>
            <rect x="87" y={y - 5} width="11" height="11" rx="2.5" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" />
            <rect x="105" y={y - 4} width="112" height="9" rx="2.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          </g>
        )
      })}

      {/* Signature box at bottom */}
      <rect x="86" y="148" width="132" height="16" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.8" />
      <path d="M 93 153 L 99 159 M 99 153 L 93 159" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="106" y1="159" x2="210" y2="159" stroke="#d97706" strokeWidth="1.4" strokeDasharray="3 3" />
    </VocabSvgCanvas>
  ),

  'apply for a job': () => (
    <VocabSvgCanvas bg="#eef6ff">
      <GroundShadow cx={78} cy={164} rx={44} ry={7} />
      <GroundShadow cx={232} cy={164} rx={52} ry={8} />

      {/* Applicant hand & sleeve entering cleanly from left edge */}
      <g>
        <rect x="0" y="92" width="54" height="36" rx="4" fill="#285bcc" {...ST} />
        <rect x="50" y="95" width="8" height="30" rx="2" fill="#ffffff" {...ST_THIN} />
        {/* Envelope + CV card */}
        <g transform="rotate(-6 88 96)">
          <rect x="64" y="48" width="56" height="68" rx="6" fill="#ffffff" {...ST} />
          <circle cx="80" cy="64" r="6" fill="#93c5fd" {...ST_THIN} />
          <line x1="92" y1="62" x2="112" y2="62" stroke="#285bcc" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="72" y1="78" x2="110" y2="78" stroke="#cbd5e1" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="54" y="84" width="68" height="46" rx="6" fill="#fef3c7" {...ST} />
          <path d="M 54 87 L 88 110 L 122 87" fill="none" stroke="#d97706" strokeWidth="2.2" strokeLinejoin="round" />
        </g>
        {/* Thumb gripping envelope */}
        <path d="M 56 102 Q 74 98 76 108 Q 74 116 56 116 Z" fill="#fbd3b4" {...ST} />
      </g>

      {/* Animated submission arrow & motion lines */}
      <g className="vv-box vv-anim-slide-right">
        <line x1="128" y1="84" x2="144" y2="84" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="124" y1="108" x2="142" y2="108" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />
        <DirectionArrow x1={132} y1={96} x2={176} y2={96} color="#285bcc" width={4} head={10} />
      </g>

      {/* Target company building + briefcase job portal on right */}
      <rect x="190" y="34" width="84" height="126" rx="10" fill="#ffffff" {...ST} />
      <rect x="190" y="34" width="84" height="24" rx="10" fill="#dbeafe" />
      <line x1="190" y1="58" x2="274" y2="58" stroke="#1e2f47" strokeWidth="2" />
      {/* Office windows */}
      {[70, 92].map((wy) =>
        [204, 226, 248].map((wx) => (
          <rect key={`${wx}-${wy}`} x={wx} y={wy} width="12" height="12" rx="2.5" fill="#e0f2fe" stroke="#60a5fa" strokeWidth="1.5" />
        )),
      )}
      {/* Glowing job briefcase target at company entrance */}
      <circle cx="232" cy="130" r="24" fill="#22c55e" opacity="0.2" className="vv-box vv-anim-pulse-ring" />
      <BriefcaseGlyph x={210} y={116} w={44} h={32} fill="#b47b4c" flapFill="#925e34" clasp="#fde047" />
      <CheckBadge cx={268} cy={42} r={12} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'fill out a form': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={142} cy={173} rx={86} ry={7} />

      {/* Wooden clipboard */}
      <rect x="56" y="22" width="144" height="148" rx="12" fill="#c28552" {...ST} />
      <rect x="65" y="32" width="126" height="130" rx="6" fill="#ffffff" {...ST_THIN} />
      {/* Metal clip */}
      <rect x="102" y="14" width="52" height="16" rx="5" fill="#64748b" {...ST} />
      <circle cx="128" cy="20" r="3" fill="#fefce8" />

      {/* Row 1: Completed checkbox + blue ink entry */}
      <rect x="76" y="46" width="15" height="15" rx="3.5" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <path d="M 79.5 53.5 L 83 57 L 88.5 49.5" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="98" y="45" width="82" height="17" rx="4" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1.6" />
      <path d="M 105 54 Q 116 49 126 54 T 148 53 T 168 54" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />

      {/* Row 2: Completed checkbox + blue ink entry */}
      <rect x="76" y="74" width="15" height="15" rx="3.5" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <path d="M 79.5 81.5 L 83 85 L 88.5 77.5" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="98" y="73" width="82" height="17" rx="4" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1.6" />
      <path d="M 105 82 Q 118 78 130 82 T 158 81" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />

      {/* Row 3: Active field currently being written into */}
      <rect x="76" y="102" width="15" height="15" rx="3.5" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
      <rect x="98" y="101" width="82" height="17" rx="4" fill="#fef9c3" stroke="#f59e0b" strokeWidth="2" />
      <path d="M 105 110 Q 116 106 128 110 T 146 110" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" />

      {/* Row 4: Blank waiting row */}
      <rect x="76" y="130" width="15" height="15" rx="3.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
      <rect x="98" y="129" width="82" height="17" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Pivoting pen + hand actively writing on Row 3 */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '148px 110px' }}>
        <g transform="rotate(-34 148 110)">
          {/* Nib */}
          <polygon points="148,110 158,105 158,115" fill="#fbbf24" {...ST_THIN} />
          <circle cx="148" cy="110" r="1.8" fill="#285bcc" />
          {/* Pen barrel */}
          <rect x="158" y="104" width="76" height="12" rx="4" fill="#285bcc" {...ST} />
          <rect x="166" y="104" width="6" height="12" fill="#fbbf24" />
          {/* Clip */}
          <path d="M 210 104 V 100 H 228" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
          {/* Hand gripping pen */}
          <ellipse cx="196" cy="118" rx="18" ry="11" fill="#fbd3b4" {...ST} />
          <rect x="212" y="108" width="32" height="22" rx="6" fill="#0d9488" {...ST} />
        </g>
      </g>
    </VocabSvgCanvas>
  ),

  'job ad': () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={106} ry={8} />

      {/* Folded newspaper classifieds spread */}
      <rect x="44" y="30" width="218" height="134" rx="8" fill="#e2e8f0" {...ST} />
      <rect x="38" y="24" width="218" height="134" rx="8" fill="#ffffff" {...ST} />

      {/* Newspaper masthead bar */}
      <line x1="52" y1="38" x2="242" y2="38" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <line x1="52" y1="45" x2="242" y2="45" stroke="#cbd5e1" strokeWidth="1.8" />

      {/* Muted neighbor classified columns on left */}
      {[56, 66, 76].map((y) => (
        <line key={y} x1="52" y1={y} x2="108" y2={y} stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      ))}
      <rect x="52" y="88" width="56" height="26" rx="4" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
      {[124, 134, 144].map((y) => (
        <line key={y} x1="52" y1={y} x2="108" y2={y} stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      ))}

      {/* Featured highlighted Job Ad box */}
      <rect x="122" y="54" width="120" height="92" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.4" />
      <BriefcaseGlyph x={134} y={68} w={34} h={25} fill="#b47b4c" flapFill="#925e34" clasp="#fde047" />

      {/* Megaphone broadcasting inside the ad */}
      <g transform="translate(182, 62)">
        <polygon points="4,14 26,4 26,30 4,20" fill="#ef4444" {...ST_THIN} />
        <rect x="0" y="13" width="6" height="8" rx="2" fill="#1e2f47" />
        <path d="M 8 20 L 11 30 H 6 L 4 20" fill="#fbbf24" {...ST_THIN} />
        <g className="vv-box vv-anim-rays">
          <path d="M 32 10 Q 37 17 32 24" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 38 6 Q 45 17 38 28" fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Ad bullet details */}
      <circle cx="136" cy="108" r="2.5" fill="#d97706" />
      <line x1="144" y1="108" x2="226" y2="108" stroke="#92400e" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="136" cy="120" r="2.5" fill="#d97706" />
      <line x1="144" y1="120" x2="212" y2="120" stroke="#92400e" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="134" y="130" width="54" height="9" rx="4.5" fill="#16a34a" />

      {/* Hand-drawn red marker circle around the job ad */}
      <path
        d="M 116 64 C 114 44 248 42 248 98 C 248 154 114 156 116 96 C 117 72 132 50 158 48"
        fill="none"
        stroke="#ef4444"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </VocabSvgCanvas>
  ),

  'job posting': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />

      {/* Digital job board browser frame */}
      <rect x="36" y="22" width="232" height="146" rx="12" fill="#f8fafc" {...ST} />
      <path d="M 36 34 Q 36 22 48 22 H 256 Q 268 22 268 34 V 44 H 36 Z" fill="#dbeafe" {...ST} />
      <circle cx="50" cy="33" r="3.5" fill="#ef4444" />
      <circle cx="62" cy="33" r="3.5" fill="#fbbf24" />
      <circle cx="74" cy="33" r="3.5" fill="#22c55e" />
      <rect x="92" y="28" width="128" height="10" rx="5" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.4" />

      {/* Pinned featured Job Posting card */}
      <rect x="58" y="56" width="188" height="98" rx="10" fill="#ffffff" {...ST} />

      {/* Red pushpin at top center of posting */}
      <line x1="152" y1="50" x2="152" y2="62" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="152" cy="46" r="7" fill="#ef4444" {...ST_THIN} />
      <circle cx="150" cy="44" r="2" fill="#fecaca" />

      {/* Posting avatar briefcase + salary badge */}
      <rect x="70" y="68" width="40" height="38" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.8" />
      <BriefcaseGlyph x={76} y={80} w={28} h={20} fill="#285bcc" flapFill="#1d4ed8" clasp="#fde047" />

      <line x1="120" y1="74" x2="188" y2="74" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      <rect x="198" y="66" width="36" height="16" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.6" />
      <text x="216" y="78" textAnchor="middle" fill="#15803d" fontSize="11" fontWeight="800">
        $$
      </text>

      {/* Requirement lines */}
      <line x1="120" y1="88" x2="218" y2="88" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="120" y1="100" x2="196" y2="100" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />

      {/* Tags + interactive CTA button */}
      <rect x="70" y="122" width="38" height="16" rx="8" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1.5" />
      <rect x="114" y="122" width="38" height="16" rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />

      <rect x="174" y="118" width="60" height="24" rx="8" fill="#285bcc" {...ST_THIN} />
      <line x1="188" y1="130" x2="220" y2="130" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

      {/* Animated cursor clicking the posting button */}
      <g className="vv-box vv-anim-bounce">
        <polygon
          points="224,132 224,154 231,148 236,158 241,155 236,145 244,145"
          fill="#ffffff"
          stroke="#1e2f47"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  jobs: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={170} rx={122} ry={8} />

      {/* Card 1: Healthcare / Medicine */}
      <rect x="22" y="34" width="78" height="126" rx="12" fill="#ccfbf1" {...ST} />
      <circle cx="61" cy="68" r="21" fill="#ffffff" {...ST_THIN} />
      <rect x="57" y="56" width="8" height="24" rx="2" fill="#ef4444" />
      <rect x="49" y="64" width="24" height="8" rx="2" fill="#ef4444" />
      {/* Stethoscope */}
      <path
        d="M 46 102 V 116 A 15 15 0 0 0 76 116 V 102"
        fill="none"
        stroke="#0f766e"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M 61 131 V 142 Q 61 148 70 146" fill="none" stroke="#0f766e" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="73" cy="144" r="5.5" fill="#fbbf24" {...ST_THIN} />

      {/* Card 2: Office / Corporate (elevated center) */}
      <rect x="113" y="24" width="78" height="136" rx="12" fill="#dbeafe" {...ST} />
      {/* Suit & tie collar */}
      <path d="M 129 78 L 152 54 L 175 78 V 92 H 129 Z" fill="#285bcc" {...ST_THIN} />
      <polygon points="144,54 152,78 160,54" fill="#ffffff" stroke="#1e2f47" strokeWidth="1.6" />
      <polygon points="150,58 154,58 155,74 152,79 149,74" fill="#ef4444" />
      <BriefcaseGlyph x={129} y={108} w={46} h={34} fill="#b47b4c" flapFill="#925e34" clasp="#fde047" />

      {/* Card 3: Engineering / Construction */}
      <rect x="204" y="34" width="78" height="126" rx="12" fill="#fef3c7" {...ST} />
      {/* Yellow safety hard hat */}
      <path d="M 220 76 A 23 22 0 0 1 266 76 Z" fill="#fbbf24" {...ST} />
      <rect x="239" y="51" width="8" height="24" rx="3" fill="#f59e0b" {...ST_THIN} />
      <rect x="215" y="75" width="56" height="6" rx="3" fill="#f59e0b" {...ST} />
      {/* Gear & wrench */}
      <GearWheel cx={234} cy={122} r={15} teeth={7} fill="#64748b" holeFill="#fef3c7" />
      <g transform="rotate(-35 256 122)">
        <rect x="252" y="104" width="8" height="32" rx="3" fill="#94a3b8" {...ST_THIN} />
        <circle cx="256" cy="103" r="7" fill="#94a3b8" {...ST_THIN} />
        <rect x="253" y="96" width="6" height="7" fill="#fef3c7" />
      </g>
    </VocabSvgCanvas>
  ),

  'recruitment agency': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={152} cy={168} rx={124} ry={8} />

      {/* Left: Candidate card */}
      <rect x="18" y="54" width="68" height="92" rx="10" fill="#ffffff" {...ST} />
      <PersonBust cx={52} cy={98} scale={0.78} suit="#3b82f6" tie="#f59e0b" hairStyle="parted" />
      <line x1="30" y1="132" x2="74" y2="132" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

      {/* Animated arrow: Candidate -> Agency */}
      <DirectionArrow x1={88} y1={100} x2={112} y2={100} color="#0d9488" width={3.2} head={7} className="vv-anim-slide-right" />

      {/* Center: Recruitment Agency Hub */}
      <rect x="116" y="34" width="72" height="124" rx="10" fill="#ffffff" {...ST} />
      <path d="M 116 44 Q 116 34 126 34 H 178 Q 188 34 188 44 V 58 H 116 Z" fill="#0d9488" {...ST} />
      <StarFourPoint cx={152} cy={46} r={7} fill="#fde047" />
      {/* Magnifier over person icon */}
      <circle cx="149" cy="92" r="20" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2.4" />
      <circle cx="149" cy="87" r="6" fill="#0f766e" />
      <path d="M 139 103 C 139 95 159 95 159 103" fill="#0f766e" />
      <line x1="163" y1="106" x2="174" y2="117" stroke="#1e2f47" strokeWidth="4" strokeLinecap="round" />
      {/* Agency doorway */}
      <rect x="140" y="132" width="24" height="26" rx="3" fill="#dbeafe" {...ST_THIN} />

      {/* Animated arrow: Agency -> Employer */}
      <DirectionArrow x1={192} y1={100} x2={216} y2={100} color="#285bcc" width={3.2} head={7} className="vv-anim-slide-right" />

      {/* Top matchmaking arc */}
      <path
        d="M 52 50 Q 152 6 252 38"
        fill="none"
        stroke="#0d9488"
        strokeWidth="2"
        strokeDasharray="4 4"
      />

      {/* Right: Corporate Employer Tower */}
      <rect x="220" y="42" width="66" height="116" rx="8" fill="#dbeafe" {...ST} />
      {[56, 76, 96].map((wy) =>
        [232, 250, 266].map((wx) => (
          <rect key={`${wx}-${wy}`} x={wx} y={wy} width="10" height="11" rx="2" fill="#ffffff" stroke="#60a5fa" strokeWidth="1.4" />
        )),
      )}
      <BriefcaseGlyph x={233} y={120} w={40} h={28} fill="#285bcc" flapFill="#1d4ed8" clasp="#fde047" />
    </VocabSvgCanvas>
  ),

  volunteer: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={114} cy={168} rx={52} ry={8} />
      <GroundShadow cx={224} cy={168} rx={46} ry={7} />

      {/* Raised volunteer arm waving willingly */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '142px 112px' }}>
        <path
          d="M 138 114 L 166 64"
          stroke="#14b8a6"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 138 114 L 166 64"
          stroke="#1e2f47"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Open raised hand */}
        <circle cx="170" cy="54" r="10" fill="#fbd3b4" {...ST} />
        <line x1="165" y1="45" x2="164" y2="37" stroke="#fbd3b4" strokeWidth="4" strokeLinecap="round" />
        <line x1="170" y1="44" x2="171" y2="35" stroke="#fbd3b4" strokeWidth="4" strokeLinecap="round" />
        <line x1="175" y1="46" x2="178" y2="38" stroke="#fbd3b4" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Cheerful volunteer torso & vest */}
      <path d="M 72 162 C 72 118 90 106 114 106 C 138 106 156 118 156 162 Z" fill="#14b8a6" {...ST} />
      <polygon points="102,107 114,130 126,107" fill="#ffffff" {...ST_THIN} />

      {/* Head */}
      <rect x="107" y="94" width="14" height="14" rx="4" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="94" cy="76" r="5" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="134" cy="76" r="5" fill="#fbd3b4" {...ST_THIN} />
      <circle cx="114" cy="75" r="21" fill="#fbd3b4" {...ST} />
      <path
        d="M 93 72 C 92 52 106 46 120 48 C 132 50 137 60 135 73 C 128 63 102 63 93 72 Z"
        fill="#78350f"
        {...ST_THIN}
      />
      <circle cx="106" cy="75" r="2.2" fill="#1e2f47" />
      <circle cx="122" cy="75" r="2.2" fill="#1e2f47" />
      <path d="M 106 84 Q 114 91 122 84" fill="none" stroke="#1e2f47" strokeWidth="2.2" strokeLinecap="round" />

      {/* Pulsing heart emblem on volunteer vest */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 114 152 C 98 141 99 128 107 128 C 111 128 114 132 114 134 C 114 132 117 128 121 128 C 129 128 130 141 114 152 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2"
        />
      </g>

      {/* Community care crate with green sprout & heart on right */}
      <g>
        {/* Sprouting plant inside box */}
        <line x1="224" y1="112" x2="224" y2="88" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 224 98 Q 206 90 212 76 Q 224 80 224 98 Z" fill="#4ade80" {...ST_THIN} />
        <path d="M 224 94 Q 242 86 236 72 Q 224 76 224 94 Z" fill="#22c55e" {...ST_THIN} />

        <rect x="188" y="112" width="72" height="50" rx="7" fill="#f5ead6" {...ST} />
        <line x1="188" y1="124" x2="260" y2="124" stroke="#d97706" strokeWidth="2" />
        <path
          d="M 224 151 C 214 143 215 134 220 134 C 222 134 224 137 224 138 C 224 137 226 134 228 134 C 233 134 234 143 224 151 Z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="1.6"
        />
      </g>
      <StarFourPoint cx={200} cy={52} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Application documents and experience (17 terms)
     ======================================================================== */

  'background check': (uid) => (
    <VocabSvgCanvas bg="#f1f5f9">
      <defs>
        <clipPath id={`${uid}-lens`}>
          <circle cx="196" cy="102" r="36" />
        </clipPath>
      </defs>
      <GroundShadow cx={148} cy={172} rx={98} ry={8} />

      {/* Candidate history dossier */}
      <rect x="46" y="24" width="154" height="142" rx="10" fill="#ffffff" {...ST} />
      <rect x="58" y="36" width="38" height="40" rx="6" fill="#dbeafe" {...ST_THIN} />
      <circle cx="77" cy="50" r="7" fill="#fbd3b4" {...ST_THIN} />
      <path d="M 65 72 C 65 62 89 62 89 72" fill="#285bcc" {...ST_THIN} />
      <line x1="106" y1="46" x2="180" y2="46" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="106" y1="60" x2="162" y2="60" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />

      {/* Record 1: Academic cap */}
      <polygon points="62,94 74,88 86,94 74,100" fill="#1e2f47" />
      <line x1="96" y1="94" x2="152" y2="94" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <CheckBadge cx={174} cy={94} r={8.5} fill="#16a34a" />

      {/* Record 2: Work briefcase */}
      <rect x="65" y="114" width="18" height="13" rx="2.5" fill="#b47b4c" {...ST_THIN} />
      <line x1="96" y1="120" x2="152" y2="120" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <CheckBadge cx={174} cy={120} r={8.5} fill="#16a34a" />

      {/* Record 3: Security shield/lock */}
      <path d="M 74 138 L 82 141 V 148 C 82 153 74 156 74 156 C 74 156 66 153 66 148 V 141 Z" fill="#0d9488" {...ST_THIN} />
      <line x1="96" y1="147" x2="152" y2="147" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <CheckBadge cx={174} cy={147} r={8.5} fill="#16a34a" />

      {/* Large Magnifying Glass inspecting & scanning records */}
      <circle cx="196" cy="102" r="38" fill="#e0f2fe" fillOpacity="0.68" stroke="#285bcc" strokeWidth="5" />
      <g clipPath={`url(#${uid}-lens)`}>
        <line
          x1="156"
          y1="102"
          x2="236"
          y2="102"
          stroke="#10b981"
          strokeWidth="3.5"
          className="vv-anim-scan"
        />
        {/* Verified shield inside lens */}
        <path
          d="M 206 84 L 222 90 V 103 C 222 114 206 121 206 121 C 206 121 190 114 190 103 V 90 Z"
          fill="#dcfce7"
          stroke="#16a34a"
          strokeWidth="2.2"
        />
        <path d="M 199 102 L 204 107 L 214 96" fill="none" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M 172 82 A 28 28 0 0 1 192 72" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      {/* Magnifier handle */}
      <line x1="224" y1="130" x2="254" y2="160" stroke="#1e2f47" strokeWidth="9" strokeLinecap="round" />
      <line x1="224" y1="130" x2="254" y2="160" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'career summary': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={196} cy={172} rx={68} ry={7} />

      {/* Left: 3 chronological career stages */}
      <line x1="56" y1="142" x2="56" y2="50" stroke="#93c5fd" strokeWidth="3" strokeDasharray="4 4" />
      {/* Stage 1 (bottom): Entry sprout */}
      <circle cx="56" cy="142" r="16" fill="#ffffff" {...ST} />
      <path d="M 56 149 V 137 M 56 143 Q 48 139 51 133 Q 56 135 56 143 Z M 56 141 Q 64 137 61 131 Q 56 133 56 141 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.4" strokeLinecap="round" />
      {/* Stage 2 (mid): Briefcase */}
      <circle cx="56" cy="96" r="16" fill="#ffffff" {...ST} />
      <rect x="47" y="90" width="18" height="13" rx="2.5" fill="#b47b4c" {...ST_THIN} />
      <path d="M 52 90 V 87 H 60 V 90" fill="none" stroke="#1e2f47" strokeWidth="1.5" />
      {/* Stage 3 (top): Senior star */}
      <circle cx="56" cy="50" r="16" fill="#fef3c7" {...ST} />
      <StarFourPoint cx={56} cy={50} r={9} fill="#f59e0b" />

      {/* Funnel bracket + focal arrow distilling career into top summary */}
      <path
        d="M 80 42 H 90 V 150 H 80 M 90 72 H 102"
        fill="none"
        stroke="#285bcc"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <DirectionArrow x1={98} y1={66} x2={128} y2={66} color="#f59e0b" width={3.6} head={8} className="vv-anim-slide-right" />

      {/* Right: Document with glowing top Career Summary callout box */}
      <rect x="134" y="22" width="134" height="146" rx="10" fill="#ffffff" {...ST} />
      <rect x="144" y="34" width="114" height="54" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.6" />
      <StarFourPoint cx={158} cy={50} r={6.5} fill="#d97706" />
      <line x1="170" y1="50" x2="246" y2="50" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="154" y1="64" x2="246" y2="64" stroke="#b45309" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="154" y1="76" x2="222" y2="76" stroke="#b45309" strokeWidth="2.8" strokeLinecap="round" />

      {/* Muted lower body sections for contrast */}
      {[104, 118, 132, 148].map((ly, i) => (
        <line
          key={ly}
          x1="146"
          y1={ly}
          x2={i % 2 === 0 ? 250 : 228}
          y2={ly}
          stroke="#e2e8f0"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ))}
    </VocabSvgCanvas>
  ),

  'cover letter': () => (
    <VocabSvgCanvas bg="#fefce8">
      <GroundShadow cx={152} cy={172} rx={104} ry={8} />

      {/* Open mailing envelope on left */}
      <g transform="rotate(-7 82 110)">
        <rect x="30" y="68" width="102" height="76" rx="6" fill="#dbeafe" {...ST} />
        <polygon points="30,68 81,34 132,68" fill="#93c5fd" {...ST} />
        <path d="M 30 144 L 81 104 L 132 144" fill="none" stroke="#60a5fa" strokeWidth="2" />
      </g>

      {/* Back sheet: Resume peeking behind to show the letter covers it */}
      <g transform="rotate(6 206 94)">
        <rect x="150" y="26" width="112" height="136" rx="8" fill="#e2ecf9" {...ST} />
        <circle cx="172" cy="48" r="9" fill="#93c5fd" {...ST_THIN} />
        <line x1="188" y1="45" x2="246" y2="45" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <line x1="188" y1="55" x2="232" y2="55" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="164" y="74" width="84" height="8" rx="4" fill="#cbd5e1" />
        <rect x="164" y="90" width="72" height="8" rx="4" fill="#cbd5e1" />
      </g>

      {/* Front focal sheet: Formal Cover Letter */}
      <rect x="86" y="22" width="122" height="146" rx="8" fill="#ffffff" {...ST} />
      {/* Sender/date header */}
      <line x1="158" y1="36" x2="194" y2="36" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      {/* Salutation line */}
      <line x1="100" y1="52" x2="142" y2="52" stroke="#285bcc" strokeWidth="3.4" strokeLinecap="round" />

      {/* Three structured letter paragraphs */}
      <line x1="108" y1="68" x2="194" y2="68" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="100" y1="78" x2="194" y2="78" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="100" y1="88" x2="176" y2="88" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />

      <line x1="108" y1="104" x2="194" y2="104" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="100" y1="114" x2="188" y2="114" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />

      {/* Warm handwritten signature & red wax seal */}
      <path
        d="M 102 144 Q 112 132 120 144 T 138 140 T 154 143"
        fill="none"
        stroke="#285bcc"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <polygon points="176,146 171,162 179,157 187,162 182,146" fill="#dc2626" {...ST_THIN} />
      <circle cx="179" cy="142" r="10" fill="#ef4444" {...ST} />
      <circle cx="179" cy="142" r="5" fill="none" stroke="#fecaca" strokeWidth="1.4" />
    </VocabSvgCanvas>
  ),

  education: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={168} rx={110} ry={8} />

      {/* Bottom book (teal hardcover) */}
      <rect x="46" y="132" width="150" height="26" rx="6" fill="#0d9488" {...ST} />
      <rect x="54" y="136" width="138" height="18" rx="3" fill="#fefce8" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="62" y1="142" x2="184" y2="142" stroke="#e2e8f0" strokeWidth="1.5" />
      <line x1="62" y1="148" x2="184" y2="148" stroke="#e2e8f0" strokeWidth="1.5" />

      {/* Upper book (crimson hardcover) */}
      <rect x="58" y="106" width="136" height="26" rx="6" fill="#dc2626" {...ST} />
      <rect x="66" y="110" width="124" height="18" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="92" y="106" width="12" height="20" fill="#fbbf24" {...ST_THIN} />

      {/* Mortarboard Graduation Cap crowning the stack */}
      <path d="M 92 72 V 96 C 92 106 160 106 160 96 V 72 Z" fill="#1e2f47" {...ST} />
      <polygon
        points="126,40 194,66 126,90 58,66"
        fill="#283c5f"
        {...ST}
      />
      <circle cx="126" cy="65" r="5" fill="#fbbf24" {...ST_THIN} />

      {/* Swinging gold graduation tassel */}
      <path d="M 126 65 L 176 72" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '176px 72px' }}>
        <line x1="176" y1="72" x2="176" y2="96" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="171,94 181,94 184,108 168,108" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" strokeLinejoin="round" />
      </g>

      {/* Rolled Diploma Scroll tied with ribbon on right */}
      <g transform="rotate(-14 218 136)">
        <rect x="164" y="124" width="104" height="24" rx="10" fill="#fef3c7" {...ST} />
        <ellipse cx="266" cy="136" rx="6" ry="12" fill="#fde68a" {...ST} />
        <rect x="208" y="123" width="12" height="26" rx="2" fill="#ef4444" {...ST_THIN} />
        <polygon points="210,148 203,164 212,159 216,166 220,148" fill="#ef4444" {...ST_THIN} />
        <circle cx="214" cy="136" r="6" fill="#fbbf24" {...ST_THIN} />
      </g>
    </VocabSvgCanvas>
  ),

  experience: () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={152} cy={168} rx={114} ry={8} />

      {/* Interlocking practical gear behind briefcase */}
      <GearWheel cx={128} cy={72} r={24} teeth={8} fill="#60a5fa" holeFill="#fff7ed" />

      {/* Seasoned cognac-leather briefcase with milestone patches */}
      <BriefcaseGlyph x={34} y={78} w={102} h={78} fill="#b47b4c" flapFill="#925e34" clasp="#fbbf24" />
      {/* Leather straps */}
      <rect x="52" y="78" width="9" height="78" fill="#78350f" opacity="0.45" />
      <rect x="109" y="78" width="9" height="78" fill="#78350f" opacity="0.45" />
      {/* Veteran patches on briefcase */}
      <circle cx="72" cy="132" r="9" fill="#fef3c7" {...ST_THIN} />
      <StarFourPoint cx={72} cy={132} r={5.5} fill="#f59e0b" />
      <rect x="88" y="126" width="16" height="12" rx="3" fill="#bbf7d0" {...ST_THIN} />

      {/* Ascending 4-step tenure bars on right */}
      {[
        { x: 158, h: 32, fill: '#bfdbfe' },
        { x: 188, h: 54, fill: '#93c5fd' },
        { x: 218, h: 78, fill: '#3b82f6' },
        { x: 248, h: 104, fill: '#285bcc' },
      ].map((bar, idx) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={156 - bar.h}
          width="22"
          height={bar.h}
          rx="5"
          fill={bar.fill}
          stroke="#1e2f47"
          strokeWidth={idx === 3 ? 2.4 : 2}
        />
      ))}

      {/* Upward experience trajectory + twinkling gold stars */}
      <DirectionArrow x1={164} y1={108} x2={256} y2={36} color="#f59e0b" width={3.4} head={8} />
      <StarFourPoint cx={259} cy={28} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={228} cy={52} r={6.5} fill="#fde047" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={196} cy={76} r={5.5} fill="#fde047" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'in-depth knowledge': (uid) => (
    <VocabSvgCanvas bg="#0f172a">
      <defs>
        <radialGradient id={`${uid}-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Top surface sky band + open book at surface */}
      <rect x="0" y="0" width="304" height="46" fill="#dbeafe" />
      <path d="M 0 46 Q 76 40 152 46 T 304 46 V 82 H 0 Z" fill="#3b82f6" />
      <path d="M 0 80 Q 76 74 152 80 T 304 80 V 120 H 0 Z" fill="#1d4ed8" />
      <path d="M 0 116 Q 76 110 152 116 T 304 116 V 192 H 0 Z" fill="#0f172a" />

      {/* Open book on top surface */}
      <path d="M 118 22 Q 135 18 152 26 Q 169 18 186 22 V 42 Q 169 38 152 46 Q 135 38 118 42 Z" fill="#ffffff" {...ST} />
      <line x1="152" y1="26" x2="152" y2="46" stroke="#1e2f47" strokeWidth="2" />

      {/* Deep vertical exploration beam */}
      <polygon points="142,46 162,46 186,148 118,148" fill="#38bdf8" opacity="0.18" />
      <DirectionArrow x1={52} y1={58} x2={52} y2={156} color="#fde047" width={3.2} head={8} className="vv-anim-slide-down" />
      {/* Depth ruler ticks on left */}
      {[64, 88, 112, 136, 156].map((ty) => (
        <line key={ty} x1="36" y1={ty} x2="44" y2={ty} stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
      ))}

      {/* Deepest-stratum neural network + glowing lightbulb core */}
      <circle cx="152" cy="146" r="50" fill={`url(#${uid}-core)`} className="vv-box vv-anim-rays" />
      <g stroke="#38bdf8" strokeWidth="1.8" opacity="0.85">
        <line x1="152" y1="142" x2="96" y2="132" />
        <line x1="152" y1="142" x2="88" y2="164" />
        <line x1="152" y1="142" x2="210" y2="130" />
        <line x1="152" y1="142" x2="220" y2="164" />
        <line x1="96" y1="132" x2="88" y2="164" />
        <line x1="210" y1="130" x2="220" y2="164" />
      </g>
      {[
        [96, 132],
        [88, 164],
        [210, 130],
        [220, 164],
      ].map(([nx, ny]) => (
        <circle key={`${nx}-${ny}`} cx={nx} cy={ny} r="5" fill="#7dd3fc" stroke="#0f172a" strokeWidth="1.6" />
      ))}

      {/* Radiant core lightbulb */}
      <path
        d="M 138 138 A 15 15 0 1 1 166 138 C 166 146 160 150 160 156 H 144 C 144 150 138 146 138 138 Z"
        fill="#fde047"
        stroke="#f59e0b"
        strokeWidth="2.4"
      />
      <rect x="145" y="156" width="14" height="7" rx="2.5" fill="#cbd5e1" stroke="#1e2f47" strokeWidth="1.8" />
      <path d="M 148 140 Q 152 132 156 140" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  interests: () => (
    <VocabSvgCanvas bg="#fdf4ff">
      <GroundShadow cx={152} cy={172} rx={58} ry={7} />

      {/* Thought connector dots */}
      {[
        [118, 118],
        [132, 96],
        [172, 96],
        [186, 118],
      ].map(([dx, dy]) => (
        <circle key={`${dx}-${dy}`} cx={dx} cy={dy} r="3" fill="#c084fc" />
      ))}

      {/*Bubble 1: Camera (left) */}
      <g className="vv-box vv-anim-float">
        <circle cx="62" cy="96" r="26" fill="#dbeafe" {...ST} />
        <rect x="46" y="88" width="32" height="21" rx="4" fill="#285bcc" {...ST_THIN} />
        <polygon points="54,88 57,83 67,83 70,88" fill="#60a5fa" {...ST_THIN} />
        <circle cx="62" cy="98.5" r="6.5" fill="#e0f2fe" {...ST_THIN} />
        <circle cx="72" cy="92" r="1.8" fill="#fde047" />
      </g>

      {/* Bubble 2: Music Note (top-left) */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="116" cy="46" r="25" fill="#ede9fe" {...ST} />
        <path d="M 113 54 V 35 L 127 32 V 50" fill="none" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="109" cy="55" rx="5" ry="3.8" fill="#7c3aed" />
        <ellipse cx="123" cy="51" rx="5" ry="3.8" fill="#7c3aed" />
      </g>

      {/* Bubble 3: Art Palette (top-right) */}
      <g className="vv-box vv-anim-float">
        <circle cx="188" cy="46" r="25" fill="#fef3c7" {...ST} />
        <path
          d="M 173 46 C 173 35 182 30 191 31 C 201 32 205 40 202 48 C 200 53 194 51 193 55 C 192 59 187 61 182 59 C 176 57 173 52 173 46 Z"
          fill="#f5ead6"
          {...ST_THIN}
        />
        <circle cx="181" cy="40" r="2.6" fill="#ef4444" />
        <circle cx="190" cy="37" r="2.6" fill="#3b82f6" />
        <circle cx="196" cy="43" r="2.6" fill="#16a34a" />
        <circle cx="181" cy="50" r="2.6" fill="#f59e0b" />
      </g>

      {/* Bubble 4: Nature / Gardening Sprout (right) */}
      <g className="vv-box vv-anim-float-delay">
        <circle cx="242" cy="96" r="26" fill="#dcfce7" {...ST} />
        <polygon points="232,102 252,102 249,114 235,114" fill="#c28552" {...ST_THIN} />
        <line x1="242" y1="102" x2="242" y2="85" stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 242 94 Q 229 88 234 78 Q 242 81 242 94 Z" fill="#22c55e" {...ST_THIN} />
        <path d="M 242 91 Q 255 85 250 75 Q 242 78 242 91 Z" fill="#4ade80" {...ST_THIN} />
      </g>

      {/* Smiling person at center bottom with heart badge */}
      <PersonBust cx={152} cy={136} scale={0.96} suit="#ec4899" tie={null} hair="#312e81" hairStyle="bun" />
      <path
        d="M 152 162 C 145 156 146 150 149 150 C 151 150 152 152 152 153 C 152 152 153 150 155 150 C 158 150 159 156 152 162 Z"
        fill="#fde047"
        stroke="#1e2f47"
        strokeWidth="1.5"
      />
    </VocabSvgCanvas>
  ),

  'key skills': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <GroundShadow cx={152} cy={170} rx={112} ry={8} />

      {/* Right: Unlocked Core Capability Vault Panel */}
      <rect x="172" y="26" width="106" height="140" rx="12" fill="#1e2f47" {...ST} />
      <rect x="182" y="36" width="86" height="120" rx="8" fill="#ffffff" />

      {/* 3 Starred Core Capability Rows */}
      {[
        { y: 56, iconBg: '#dbeafe', bar: '#285bcc' },
        { y: 96, iconBg: '#ccfbf1', bar: '#0d9488' },
        { y: 136, iconBg: '#ede9fe', bar: '#7c3aed' },
      ].map((row, idx) => (
        <g key={row.y}>
          <rect x="190" y={row.y - 12} width="24" height="24" rx="6" fill={row.iconBg} {...ST_THIN} />
          {idx === 0 && (
            <path d="M 198 52 L 194 56 L 198 60 M 206 52 L 210 56 L 206 60" fill="none" stroke="#285bcc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          )}
          {idx === 1 && (
            <g stroke="#0d9488" strokeWidth="2.4" strokeLinecap="round">
              <line x1="196" y1="101" x2="196" y2="96" />
              <line x1="202" y1="101" x2="202" y2="92" />
              <line x1="208" y1="101" x2="208" y2="89" />
            </g>
          )}
          {idx === 2 && (
            <circle cx="202" cy="136" r="5.5" fill="#c4b5fd" stroke="#7c3aed" strokeWidth="2" />
          )}
          <line x1="222" y1={row.y - 3} x2="258" y2={row.y - 3} stroke={row.bar} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="222" y1={row.y + 6} x2="246" y2={row.y + 6} stroke="#cbd5e1" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}

      {/* Left-to-Center: Giant Golden Gear-Bowed Key unlocking the panel */}
      <g>
        {/* Key shaft & notches */}
        <rect x="96" y="89" width="80" height="14" rx="4" fill={`url(#${uid}-gold)`} {...ST} />
        <rect x="142" y="103" width="10" height="15" rx="2" fill="#f59e0b" {...ST} />
        <rect x="158" y="103" width="12" height="21" rx="2" fill="#f59e0b" {...ST} />
        {/* Specular shine */}
        <line x1="106" y1="94" x2="166" y2="94" stroke="#fef9c3" strokeWidth="2.5" strokeLinecap="round" />
        {/* Gear-shaped Key Bow */}
        <GearWheel cx={68} cy={96} r={36} teeth={8} fill={`url(#${uid}-gold)`} holeFill="#fffbeb" stroke="#1e2f47" strokeWidth={2.4} />
      </g>

      <StarFourPoint cx={166} cy={66} r={8.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={114} cy={62} r={6.5} fill="#fde047" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'personal statement': () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={74} cy={166} rx={40} ry={7} />
      <GroundShadow cx={202} cy={168} rx={68} ry={8} />

      {/* Left: Authentic candidate portrait */}
      <circle cx="74" cy="106" r="44" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2.2" />
      <PersonBust cx={74} cy={112} scale={1.04} suit="#0d9488" tie="#fbbf24" hair="#1e2f47" hairStyle="bob" />

      {/* Speech pointer linking candidate to personal statement card */}
      <polygon points="134,88 116,98 134,108" fill="#ffffff" stroke="#1e2f47" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Right: Statement card with sculpted quote marks & personal compass star */}
      <rect x="132" y="24" width="144" height="142" rx="12" fill="#ffffff" {...ST} />
      <line x1="132" y1="89" x2="132" y2="107" stroke="#ffffff" strokeWidth="4" />

      {/* Geometric opening quote marks (zero text) */}
      <g fill="#285bcc">
        <circle cx="150" cy="46" r="5" />
        <path d="M 155 46 Q 155 56 146 58" fill="none" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="164" cy="46" r="5" />
        <path d="M 169 46 Q 169 56 160 58" fill="none" stroke="#285bcc" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Personal mission star badge */}
      <circle cx="248" cy="48" r="13" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
      <StarFourPoint cx={248} cy={48} r={8} fill="#f59e0b" className="vv-anim-twinkle" />

      {/* Expressive narrative lines */}
      <line x1="148" y1="74" x2="258" y2="74" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="148" y1="88" x2="252" y2="88" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="148" y1="102" x2="258" y2="102" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="148" y1="116" x2="224" y2="116" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />

      {/* Geometric closing quote marks & heart signature */}
      <g fill="#93c5fd">
        <circle cx="244" cy="142" r="4.5" />
        <path d="M 248 142 Q 248 151 240 153" fill="none" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" />
        <circle cx="257" cy="142" r="4.5" />
        <path d="M 261 142 Q 261 151 253 153" fill="none" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path
        d="M 156 149 C 150 144 150 138 154 138 C 155 138 156 140 156 141 C 156 140 157 138 158 138 C 162 138 162 144 156 149 Z"
        fill="#fb7185"
      />
      <path d="M 168 145 Q 178 137 188 145 T 208 143" fill="none" stroke="#0d9488" strokeWidth="2.4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  portfolio: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={172} rx={108} ry={8} />

      {/* Back rim & arched handle of open artist/designer portfolio case */}
      <path
        d="M 122 58 V 42 Q 122 32 132 32 H 172 Q 182 32 182 42 V 58"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <rect x="52" y="58" width="200" height="106" rx="10" fill="#1e293b" {...ST} />

      {/* Sample Plate 1 (left tilted): Scenic illustration artwork */}
      <g transform="rotate(-12 100 84)">
        <rect x="64" y="38" width="72" height="84" rx="6" fill="#ffffff" {...ST} />
        <rect x="71" y="45" width="58" height="54" rx="3" fill="#bae6fd" stroke="#60a5fa" strokeWidth="1.4" />
        <circle cx="114" cy="58" r="7" fill="#fbbf24" />
        <polygon points="71,99 92,70 112,99" fill="#22c55e" />
        <polygon points="94,99 112,76 129,99" fill="#15803d" />
      </g>

      {/* Sample Plate 3 (right tilted): Color swatch & branding grid */}
      <g transform="rotate(12 204 84)">
        <rect x="168" y="38" width="72" height="84" rx="6" fill="#ffffff" {...ST} />
        <rect x="176" y="46" width="25" height="24" rx="4" fill="#ef4444" />
        <rect x="206" y="46" width="25" height="24" rx="4" fill="#f59e0b" />
        <rect x="176" y="75" width="25" height="24" rx="4" fill="#8b5cf6" />
        <rect x="206" y="75" width="25" height="24" rx="4" fill="#0d9488" />
      </g>

      {/* Sample Plate 2 (center upright): UI / Web Design Wireframe */}
      <rect x="114" y="28" width="76" height="90" rx="6" fill="#ffffff" {...ST} />
      <rect x="122" y="36" width="60" height="10" rx="3" fill="#285bcc" />
      <rect x="122" y="51" width="60" height="28" rx="4" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1.4" />
      <rect x="122" y="84" width="27" height="22" rx="3" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.4" />
      <rect x="155" y="84" width="27" height="22" rx="3" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Front leather pocket of portfolio case */}
      <path d="M 46 102 L 258 102 L 250 164 L 54 164 Z" fill="#334155" {...ST} />
      <path d="M 46 102 Q 152 118 258 102" fill="none" stroke="#64748b" strokeWidth="2" />
      <rect x="138" y="122" width="28" height="14" rx="4" fill="#fbbf24" {...ST_THIN} />
    </VocabSvgCanvas>
  ),

  'professional achievements': (uid) => (
    <VocabSvgCanvas bg="#fffbeb">
      <defs>
        <linearGradient id={`${uid}-cup`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <GroundShadow cx={96} cy={168} rx={58} ry={7} />
      <GroundShadow cx={220} cy={168} rx={48} ry={7} />

      {/* Framed Certificate of Excellence on left */}
      <rect x="28" y="34" width="124" height="102" rx="8" fill="#b47b4c" {...ST} />
      <rect x="36" y="42" width="108" height="86" rx="4" fill="#ffffff" {...ST_THIN} />
      <rect x="42" y="48" width="96" height="74" rx="2" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
      <StarFourPoint cx={90} cy={62} r={7} fill="#f59e0b" />
      <line x1="56" y1="78" x2="124" y2="78" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="64" y1="90" x2="116" y2="90" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="54" y1="108" x2="88" y2="108" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />

      {/* Blue Award Rosette Ribbon on frame corner */}
      <polygon points="118,120 112,154 122,146 130,156 130,120" fill="#285bcc" {...ST_THIN} />
      <polygon points="126,120 128,154 136,146 144,152 138,120" fill="#3b82f6" {...ST_THIN} />
      <circle cx="127" cy="116" r="14" fill="#285bcc" {...ST} />
      <circle cx="127" cy="116" r="8" fill="#fde047" {...ST_THIN} />

      {/* Gleaming Golden Trophy Cup on pedestal on right */}
      {/* Handles */}
      <path
        d="M 190 62 H 176 C 170 62 170 92 184 94 L 194 94"
        fill="none"
        stroke="#d97706"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M 250 62 H 264 C 270 62 270 92 256 94 L 246 94"
        fill="none"
        stroke="#d97706"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Cup bowl */}
      <path
        d="M 188 50 H 252 V 82 C 252 106 236 116 220 116 C 204 116 188 106 188 82 Z"
        fill={`url(#${uid}-cup)`}
        {...ST}
      />
      <path d="M 197 58 V 82 C 197 95 204 103 212 106" fill="none" stroke="#fef9c3" strokeWidth="3" strokeLinecap="round" />
      <StarFourPoint cx={220} cy={78} r={10} fill="#ffffff" />
      {/* Stem & Plinth */}
      <rect x="214" y="116" width="12" height="22" fill="#f59e0b" {...ST} />
      <rect x="198" y="136" width="44" height="8" rx="3" fill="#fbbf24" {...ST} />
      <rect x="188" y="144" width="64" height="20" rx="4" fill="#78350f" {...ST} />
      <rect x="204" y="150" width="32" height="8" rx="2" fill="#fde047" />

      {/* Sparkles */}
      <StarFourPoint cx={178} cy={34} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={266} cy={38} r={6.5} fill="#f59e0b" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={220} cy={26} r={6} fill="#fde047" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'proficient in': () => (
    <VocabSvgCanvas bg="#ecfdf5">
      <GroundShadow cx={104} cy={166} rx={68} ry={7} />
      <GroundShadow cx={226} cy={166} rx={48} ry={7} />

      {/* Open Laptop showing fluent technical command */}
      <rect x="36" y="48" width="128" height="88" rx="8" fill="#1e2f47" {...ST} />
      <rect x="44" y="56" width="112" height="72" rx="4" fill="#eff6ff" />
      {/* Code & chart blocks executed cleanly */}
      <path d="M 60 72 L 53 79 L 60 86 M 74 72 L 81 79 L 74 86 M 69 70 L 65 88" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="92" y1="74" x2="142" y2="74" stroke="#3b82f6" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="92" y1="85" x2="128" y2="85" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" />
      {/* Mini mastery bars inside screen */}
      <rect x="54" y="102" width="90" height="8" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.4" />
      <rect x="54" y="102" width="82" height="8" rx="4" fill="#16a34a" />
      <rect x="54" y="114" width="90" height="6" rx="3" fill="#bbf7d0" />
      {/* Laptop base */}
      <path d="M 24 136 H 176 L 166 148 H 34 Z" fill="#cbd5e1" {...ST} />

      {/* High-Proficiency Gauge Card on right */}
      <rect x="182" y="34" width="94" height="122" rx="14" fill="#ffffff" {...ST} />
      {/* Speedometer arc segments */}
      <path d="M 196 102 A 33 33 0 0 1 213 73" fill="none" stroke="#cbd5e1" strokeWidth="9" strokeLinecap="round" />
      <path d="M 218 70 A 33 33 0 0 1 244 71" fill="none" stroke="#60a5fa" strokeWidth="9" strokeLinecap="round" />
      <path d="M 249 75 A 33 33 0 0 1 262 102" fill="none" stroke="#16a34a" strokeWidth="9" strokeLinecap="round" />

      {/* Gauge needle pointing firmly into high emerald mastery zone */}
      <line x1="229" y1="102" x2="254" y2="82" stroke="#1e2f47" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="229" cy="102" r="5" fill="#1e2f47" />

      {/* 5/5 lit proficiency dots */}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={199 + i * 15} cy={126} r="5" fill="#16a34a" stroke="#14532d" strokeWidth="1.5" />
      ))}

      <circle cx="264" cy="42" r="16" fill="#22c55e" opacity="0.22" className="vv-box vv-anim-pulse-ring" />
      <CheckBadge cx={264} cy={42} r={12} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'proven track record': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={152} cy={172} rx={118} ry={8} />

      {/* Winding terracotta running track rising from bottom-left to top-right */}
      <path
        d="M 28 156 C 84 156 96 116 148 112 C 200 108 206 66 268 62"
        fill="none"
        stroke="#1e2f47"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M 28 156 C 84 156 96 116 148 112 C 200 108 206 66 268 62"
        fill="none"
        stroke="#ea580c"
        strokeWidth="25"
        strokeLinecap="round"
      />
      <path
        d="M 28 156 C 84 156 96 116 148 112 C 200 108 206 66 268 62"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />

      {/* Verified Milestone Checkpoints along every stage of the track */}
      {[
        { cx: 56, cy: 132 },
        { cx: 122, cy: 98 },
        { cx: 188, cy: 76 },
      ].map((pt) => (
        <g key={pt.cx}>
          <line x1={pt.cx} y1={pt.cy} x2={pt.cx} y2={pt.cy + 20} stroke="#1e2f47" strokeWidth="3" strokeLinecap="round" />
          <CheckBadge cx={pt.cx} cy={pt.cy - 4} r={11.5} fill="#16a34a" />
        </g>
      ))}

      {/* Finish flag & golden winner star at top-right */}
      <line x1="258" y1="24" x2="258" y2="62" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="258" y="24" width="28" height="18" rx="3" fill="#fbbf24" {...ST_THIN} />
      <StarFourPoint cx={272} cy={33} r={6} fill="#ffffff" />
      <StarFourPoint cx={238} cy={34} r={8} fill="#f59e0b" className="vv-anim-twinkle" />

      {/* Animated trajectory arrow */}
      <DirectionArrow x1={68} y1={68} x2={156} y2={38} color="#16a34a" width={3.4} head={8} className="vv-anim-slide-right" />
    </VocabSvgCanvas>
  ),

  'reference / references (employer)': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={76} cy={168} rx={44} ry={7} />
      <GroundShadow cx={210} cy={168} rx={62} ry={8} />

      {/* Left: Former Employer / Senior Manager vouching with connected thumbs-up arm */}
      <PersonBust cx={70} cy={118} scale={1.02} suit="#1e2f47" tie="#285bcc" hair="#64748b" hairStyle="parted" glasses />
      {/* Connected blazer sleeve + crisp cuff leading cleanly into thumbs-up hand */}
      <path d="M 88 148 Q 98 146 108 136" fill="none" stroke="#1e2f47" strokeWidth="14" strokeLinecap="round" />
      <rect x="100" y="128" width="10" height="16" rx="3" transform="rotate(-12 105 136)" fill="#ffffff" {...ST_THIN} />
      <g transform="translate(107, 118)">
        <path d="M 0 12 V 0 Q 0 -6 5 -6 Q 9 -6 9 2 V 6 H 18 Q 22 6 22 11 V 22 Q 22 26 17 26 H 2 Z" fill="#fbd3b4" {...ST} />
      </g>

      {/* Speech bubble with 3 gold endorsement stars */}
      <path
        d="M 38 30 H 126 Q 134 30 134 38 V 62 Q 134 70 126 70 H 84 L 74 82 L 72 70 H 38 Q 30 70 30 62 V 38 Q 30 30 38 30 Z"
        fill="#ffffff"
        {...ST}
      />
      <StarFourPoint cx={56} cy={50} r={8} fill="#fbbf24" />
      <StarFourPoint cx={82} cy={50} r={9.5} fill="#f59e0b" className="vv-anim-twinkle" />
      <StarFourPoint cx={108} cy={50} r={8} fill="#fbbf24" />

      {/* Right: Official Employer Recommendation / Contact Sheet */}
      <rect x="152" y="26" width="122" height="138" rx="10" fill="#ffffff" {...ST} />
      {/* Company letterhead icon + phone badge */}
      <rect x="164" y="38" width="22" height="22" rx="4" fill="#dbeafe" {...ST_THIN} />
      <rect x="170" y="43" width="10" height="17" fill="#285bcc" />
      <line x1="194" y1="45" x2="232" y2="45" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="194" y1="55" x2="222" y2="55" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Phone contact circle at top right */}
      <circle cx="254" cy="49" r="11" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.8" />
      <path d="M 250 44 C 248 48 254 55 259 53" fill="none" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" />

      {/* Endorsement body lines */}
      {[78, 92, 106, 120].map((ly, i) => (
        <line key={ly} x1="164" y1={ly} x2={i === 3 ? 220 : 258} y2={ly} stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
      ))}

      {/* Signature + green check seal */}
      <path d="M 166 144 Q 178 136 188 144 T 212 142" fill="none" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
      <CheckBadge cx={250} cy={142} r={11} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  resume: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={176} rx={84} ry={7} />

      {/* Iconic two-column CV / Resume page */}
      <rect x="70" y="14" width="164" height="162" rx="10" fill="#ffffff" {...ST} />
      {/* Left sidebar column */}
      <path d="M 70 24 Q 70 14 80 14 H 126 V 176 H 80 Q 70 176 70 166 Z" fill="#dbeafe" {...ST} />

      {/* Candidate circular headshot */}
      <circle cx="98" cy="44" r="18" fill="#ffffff" {...ST_THIN} />
      <circle cx="98" cy="39" r="6.5" fill="#fbd3b4" {...ST_THIN} />
      <path d="M 86 56 C 86 47 110 47 110 56" fill="#285bcc" {...ST_THIN} />

      {/* Sidebar contact rows */}
      {[76, 90, 104].map((cy) => (
        <g key={cy}>
          <circle cx="82" cy={cy} r="3" fill="#285bcc" />
          <line x1="90" y1={cy} x2="116" y2={cy} stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}

      {/* Sidebar skill bars */}
      {[
        { y: 126, w: 36 },
        { y: 140, w: 30 },
        { y: 154, w: 40 },
      ].map((b) => (
        <g key={b.y}>
          <rect x="80" y={b.y} width="38" height="6" rx="3" fill="#ffffff" />
          <rect x="80" y={b.y} width={b.w} height="6" rx="3" fill="#285bcc" />
        </g>
      ))}

      {/* Right main CV column: Header */}
      <line x1="138" y1="32" x2="214" y2="32" stroke="#1e2f47" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="138" y1="44" x2="188" y2="44" stroke="#3b82f6" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="138" y1="56" x2="220" y2="56" stroke="#e2e8f0" strokeWidth="1.8" />

      {/* Work timeline section */}
      <line x1="144" y1="72" x2="144" y2="116" stroke="#93c5fd" strokeWidth="2" />
      {[72, 94, 116].map((ty) => (
        <g key={ty}>
          <circle cx="144" cy={ty} r="4" fill="#285bcc" />
          <line x1="154" y1={ty - 3} x2="218" y2={ty - 3} stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="154" y1={ty + 5} x2="198" y2={ty + 5} stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}

      {/* Education row at bottom */}
      <polygon points="138,144 146,140 154,144 146,148" fill="#1e2f47" />
      <line x1="160" y1="144" x2="216" y2="144" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="160" y1="154" x2="196" y2="154" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  skills: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={88} ry={7} />

      {/* Radial spoke lines from center gear to 5 diverse capability nodes */}
      {[
        [152, 34],
        [232, 68],
        [212, 146],
        [92, 146],
        [72, 68],
      ].map(([nx, ny]) => (
        <line key={`${nx}-${ny}`} x1="152" y1="96" x2={nx} y2={ny} stroke="#93c5fd" strokeWidth="3.2" />
      ))}

      {/* Central rotating gear hub */}
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '152px 96px' }}>
        <GearWheel cx={152} cy={96} r={27} teeth={8} fill="#285bcc" holeFill="#ffffff" />
      </g>

      {/* Node 1 (Top): Creative lightbulb */}
      <circle cx="152" cy="34" r="20" fill="#fef3c7" {...ST} />
      <path d="M 145 31 A 7 7 0 1 1 159 31 C 159 35 156 37 156 40 H 148 C 148 37 145 35 145 31 Z" fill="#fbbf24" {...ST_THIN} />
      <line x1="149" y1="43" x2="155" y2="43" stroke="#1e2f47" strokeWidth="2" strokeLinecap="round" />

      {/* Node 2 (Top-right): Technical code */}
      <circle cx="232" cy="68" r="20" fill="#dbeafe" {...ST} />
      <path d="M 226 62 L 220 68 L 226 74 M 238 62 L 244 68 L 238 74" fill="none" stroke="#285bcc" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Node 3 (Bottom-right): Analytical bar chart */}
      <circle cx="212" cy="146" r="20" fill="#dcfce7" {...ST} />
      <rect x="202" y="146" width="5" height="9" rx="1" fill="#16a34a" />
      <rect x="210" y="141" width="5" height="14" rx="1" fill="#16a34a" />
      <rect x="218" y="135" width="5" height="20" rx="1" fill="#15803d" />

      {/* Node 4 (Bottom-left): Practical wrench */}
      <circle cx="92" cy="146" r="20" fill="#ffedd5" {...ST} />
      <g transform="rotate(35 92 146)">
        <rect x="89" y="136" width="6" height="20" rx="2" fill="#ea580c" {...ST_THIN} />
        <circle cx="92" cy="136" r="5.5" fill="#ea580c" {...ST_THIN} />
        <rect x="90" y="130" width="4" height="5" fill="#ffedd5" />
      </g>

      {/* Node 5 (Top-left): Communication chat */}
      <circle cx="72" cy="68" r="20" fill="#ede9fe" {...ST} />
      <rect x="61" y="59" width="22" height="15" rx="5" fill="#7c3aed" />
      <polygon points="67,74 64,80 73,74" fill="#7c3aed" />
      <circle cx="67" cy="66.5" r="1.6" fill="#ffffff" />
      <circle cx="72" cy="66.5" r="1.6" fill="#ffffff" />
      <circle cx="77" cy="66.5" r="1.6" fill="#ffffff" />
    </VocabSvgCanvas>
  ),

  'trained in': () => (
    <VocabSvgCanvas bg="#f0fdfa">
      <GroundShadow cx={102} cy={168} rx={64} ry={7} />
      <GroundShadow cx={228} cy={168} rx={44} ry={7} />

      {/* Left: Structured 1-2-3 Training Board */}
      <rect x="24" y="24" width="150" height="106" rx="8" fill="#1e2f47" {...ST} />
      <rect x="31" y="31" width="136" height="92" rx="4" fill="#ffffff" />
      {/* Board stand legs */}
      <line x1="68" y1="130" x2="56" y2="164" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <line x1="130" y1="130" x2="142" y2="164" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />

      {/* Numbered training workflow inside board */}
      {[
        { cx: 54, n: '1', bg: '#dbeafe' },
        { cx: 99, n: '2', bg: '#fef3c7' },
        { cx: 144, n: '3', bg: '#dcfce7' },
      ].map((step) => (
        <g key={step.cx}>
          <circle cx={step.cx} cy="56" r="13" fill={step.bg} {...ST_THIN} />
          <text x={step.cx} y="60" textAnchor="middle" fill="#1e2f47" fontSize="11.5" fontWeight="800">
            {step.n}
          </text>
        </g>
      ))}
      <line x1="68" y1="56" x2="84" y2="56" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="113" y1="56" x2="129" y2="56" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />

      <GearWheel cx={76} cy={96} r={14} teeth={7} fill="#60a5fa" holeFill="#ffffff" />
      <CheckBadge cx={132} cy={96} r={12} fill="#16a34a" />
      <DirectionArrow x1={96} y1={96} x2={116} y2={96} color="#0d9488" width={2.8} head={6} />

      {/* Swinging instructor pointer wand */}
      <g className="vv-pivot vv-anim-swing" style={{ transformOrigin: '164px 144px' }}>
        <line x1="164" y1="144" x2="112" y2="74" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <circle cx="112" cy="74" r="3.5" fill="#ef4444" />
      </g>

      {/* Right: Equipped Trainee with certification badge */}
      <PersonBust cx={228} cy={122} scale={1.02} suit="#0d9488" tie="#fde047" hair="#1e2f47" hairStyle="crop" />
      {/* Certified lapel shield */}
      <CheckBadge cx={246} cy={144} r={10} fill="#16a34a" />
      <StarFourPoint cx={264} cy={82} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Interviews and employment conditions (5 terms)
     ======================================================================== */

  availability: () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={126} cy={170} rx={86} ry={8} />
      <GroundShadow cx={236} cy={170} rx={38} ry={6} />

      {/* Schedule Calendar with open green vs busy gray slots */}
      <rect x="28" y="26" width="180" height="138" rx="12" fill="#ffffff" {...ST} />
      <path d="M 28 38 Q 28 26 40 26 H 196 Q 208 26 208 38 V 52 H 28 Z" fill="#0d9488" {...ST} />
      {[64, 118, 172].map((rx) => (
        <rect key={rx} x={rx - 4} y="18" width="8" height="15" rx="4" fill="#1e2f47" />
      ))}

      {/* 4x3 slot grid */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const x = 42 + col * 39
          const y = 62 + row * 31
          const isOpen = (row === 0 && (col === 1 || col === 2)) || (row === 1 && (col === 0 || col === 2)) || (row === 2 && col === 1)
          const isSpotlight = row === 1 && col === 2
          return (
            <g key={`${row}-${col}`}>
              {isSpotlight && (
                <rect x={x - 3} y={y - 3} width="37" height="29" rx="7" fill="#22c55e" opacity="0.28" className="vv-box vv-anim-pulse-ring" />
              )}
              <rect
                x={x}
                y={y}
                width="31"
                height="23"
                rx="5"
                fill={isOpen ? '#dcfce7' : '#f1f5f9'}
                stroke={isOpen ? '#16a34a' : '#cbd5e1'}
                strokeWidth={isOpen ? 2 : 1.5}
              />
              {isOpen ? (
                <path
                  d={`M ${x + 10} ${y + 12} L ${x + 14} ${y + 16} L ${x + 22} ${y + 7}`}
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <line x1={x + 8} y1={y + 11.5} x2={x + 23} y2={y + 11.5} stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
              )}
            </g>
          )
        }),
      )}

      {/* Clock with highlighted green available window */}
      <AnalogClockDial
        cx={236}
        cy={122}
        r={38}
        hourAngle={60}
        minuteAngle={0}
        rimColor="#16a34a"
        sectorStart={30}
        sectorEnd={150}
        sectorFill="rgba(22, 163, 74, 0.25)"
      />
    </VocabSvgCanvas>
  ),

  'have an interview': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={152} cy={172} rx={118} ry={8} />

      {/* Applicant on left engaged in active interview */}
      <PersonBust cx={64} cy={120} scale={1.04} suit="#285bcc" tie="#f59e0b" hair="#1e2f47" hairStyle="parted" />

      {/* Interviewer on right with glasses */}
      <PersonBust cx={240} cy={120} scale={1.04} suit="#334155" tie="#0d9488" hair="#78350f" hairStyle="bun" glasses />

      {/* Shared wooden interview desk in foreground */}
      <rect x="86" y="134" width="132" height="10" rx="4" fill="#b47b4c" {...ST} />
      <rect x="98" y="144" width="10" height="26" fill="#85532c" {...ST_THIN} />
      <rect x="196" y="144" width="10" height="26" fill="#85532c" {...ST_THIN} />

      {/* Open interviewer laptop + candidate resume on desk */}
      <polygon points="168,134 198,134 206,112 178,112" fill="#64748b" {...ST_THIN} />
      <rect x="104" y="128" width="32" height="6" rx="2" fill="#ffffff" {...ST_THIN} />

      {/* Interviewer question bubble (animated float) */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 168 30 H 228 Q 236 30 236 38 V 62 Q 236 70 228 70 H 214 L 222 82 L 200 70 H 168 Q 160 70 160 62 V 38 Q 160 30 168 30 Z"
          fill="#dbeafe"
          {...ST}
        />
        <text x="198" y="57" textAnchor="middle" fill="#1e40af" fontSize="22" fontWeight="800">
          ?
        </text>
      </g>

      {/* Candidate confident answer bubble (animated float-delay) */}
      <g className="vv-box vv-anim-float-delay">
        <path
          d="M 76 36 H 138 Q 146 36 146 44 V 68 Q 146 76 138 76 H 104 L 84 88 L 90 76 H 76 Q 68 76 68 68 V 44 Q 68 36 76 36 Z"
          fill="#fef3c7"
          {...ST}
        />
        <StarFourPoint cx={90} cy={56} r={7.5} fill="#f59e0b" />
        <line x1="104" y1="52" x2="134" y2="52" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
        <line x1="104" y1="61" x2="126" y2="61" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  interview: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={152} cy={170} rx={120} ry={8} />

      {/* Panoramic office window with subtle city skyline */}
      <rect x="88" y="18" width="128" height="78" rx="8" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="2.2" />
      <rect x="102" y="54" width="18" height="42" fill="#bae6fd" />
      <rect x="126" y="40" width="22" height="56" fill="#93c5fd" />
      <rect x="156" y="48" width="20" height="48" fill="#bae6fd" />
      <rect x="182" y="60" width="18" height="36" fill="#93c5fd" />
      <line x1="152" y1="18" x2="152" y2="96" stroke="#94a3b8" strokeWidth="2.2" />

      {/* Left modern armchair facing right */}
      <path d="M 34 86 Q 34 78 44 78 H 56 V 134 H 86 Q 94 134 94 144 V 150 H 34 Z" fill="#0d9488" {...ST} />
      <line x1="44" y1="150" x2="40" y2="168" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="82" y1="150" x2="86" y2="168" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />

      {/* Right modern armchair facing left */}
      <path d="M 270 86 Q 270 78 260 78 H 248 V 134 H 218 Q 210 134 210 144 V 150 H 270 Z" fill="#285bcc" {...ST} />
      <line x1="260" y1="150" x2="264" y2="168" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="222" y1="150" x2="218" y2="168" stroke="#1e2f47" strokeWidth="3.2" strokeLinecap="round" />

      {/* Central interview table + folder + water glass */}
      <ellipse cx="152" cy="132" rx="44" ry="10" fill="#dbeafe" {...ST} />
      <line x1="152" y1="142" x2="152" y2="168" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="152" cy="168" rx="22" ry="5" fill="#94a3b8" {...ST_THIN} />
      <rect x="128" y="124" width="24" height="10" rx="2" fill="#fbbf24" {...ST_THIN} />
      <rect x="166" y="116" width="9" height="14" rx="2" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.6" />

      {/* Interlocking dialogue bubbles centered over table */}
      <rect x="108" y="54" width="48" height="32" rx="9" fill="#ffffff" {...ST} />
      <polygon points="118,86 112,96 128,86" fill="#ffffff" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <text x="132" y="76" textAnchor="middle" fill="#285bcc" fontSize="18" fontWeight="800">
        ?
      </text>

      <rect x="148" y="66" width="48" height="32" rx="9" fill="#dcfce7" {...ST} />
      <polygon points="186,98 192,108 176,98" fill="#dcfce7" stroke="#1e2f47" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 164 82 L 170 88 L 181 76" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  manager: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={174} rx={116} ry={7} />

      {/* Orthogonal hierarchy lines from Manager down to 3 team stations */}
      <path
        d="M 152 96 V 114 M 66 114 H 238 M 66 114 V 126 M 152 114 V 126 M 238 114 V 126"
        fill="none"
        stroke="#285bcc"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Top Executive / Manager Frame */}
      <rect x="104" y="16" width="96" height="82" rx="14" fill="#ffffff" {...ST} />
      <rect x="104" y="16" width="96" height="18" rx="14" fill="#1e2f47" />
      <StarFourPoint cx={152} cy={25} r={5.5} fill="#fbbf24" />
      <PersonBust cx={152} cy={62} scale={0.94} suit="#1e2f47" tie="#ef4444" hair="#475569" hairStyle="parted" />
      {/* Gold lapel badge */}
      <circle cx={166} cy={82} r="4" fill="#fbbf24" stroke="#1e2f47" strokeWidth="1.2" />

      {/* Bottom 3 Team Member Nodes */}
      {[
        { cx: 66, bg: '#dbeafe', suit: '#3b82f6', hair: 'bob' },
        { cx: 152, bg: '#ccfbf1', suit: '#0d9488', hair: 'crop' },
        { cx: 238, bg: '#fef3c7', suit: '#d97706', hair: 'bun' },
      ].map((m) => (
        <g key={m.cx}>
          <rect x={m.cx - 32} y="126" width="64" height="46" rx="10" fill={m.bg} {...ST} />
          <PersonBust cx={m.cx} cy={150} scale={0.62} suit={m.suit} tie={null} hairStyle={m.hair} />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'salary expectations': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={68} cy={170} rx={42} ry={7} />

      {/* Thoughtful candidate looking upward */}
      <PersonBust cx={68} cy={132} scale={1.06} suit="#285bcc" tie="#fbbf24" hair="#1e2f47" hairStyle="bob" />

      {/* Thought connector bubbles */}
      <circle cx="102" cy="104" r="4.5" fill="#ffffff" {...ST_THIN} />
      <circle cx="116" cy="92" r="7" fill="#ffffff" {...ST_THIN} />

      {/* Floating Scalloped Salary Thought Cloud */}
      <g className="vv-box vv-anim-float">
        <path
          d="M 136 82 C 122 76 124 52 142 48 C 146 28 176 22 194 34 C 214 20 248 26 254 48 C 276 52 278 82 260 94 C 266 114 242 128 220 120 C 202 132 168 128 158 114 C 136 116 124 96 136 82 Z"
          fill="#ffffff"
          {...ST}
        />

        {/* Crisp emerald banknotes */}
        <g transform="rotate(-8 178 68)">
          <rect x="148" y="54" width="60" height="30" rx="5" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
          <rect x="153" y="49" width="60" height="30" rx="5" fill="#4ade80" stroke="#15803d" strokeWidth="2.2" />
          <circle cx="183" cy="64" r="9" fill="#dcfce7" stroke="#15803d" strokeWidth="1.6" />
          <text x="183" y="68" textAnchor="middle" fill="#14532d" fontSize="12" fontWeight="800">
            $
          </text>
        </g>

        {/* Stacked gold coins */}
        {[78, 70, 62].map((cy) => (
          <ellipse key={cy} cx="232" cy={cy} rx="14" ry="6" fill="#fbbf24" stroke="#b45309" strokeWidth="1.8" />
        ))}

        {/* Pay-range expectation slider + upward arrow */}
        <rect x="152" y="96" width="96" height="8" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.6" />
        <rect x="152" y="96" width="72" height="8" rx="4" fill="#16a34a" />
        <circle cx="224" cy="100" r="7" fill="#fbbf24" {...ST_THIN} />

        <DirectionArrow x1={252} y1={88} x2={252} y2={52} color="#16a34a" width={3.2} head={7} />
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: Skills and responsibilities (7 terms)
     ======================================================================== */

  collaborate: () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={52} cy={168} rx={36} ry={7} />
      <GroundShadow cx={252} cy={168} rx={36} ry={7} />
      <GroundShadow cx={152} cy={168} rx={54} ry={7} />

      {/* Left collaborator */}
      <PersonBust cx={48} cy={130} scale={0.96} suit="#f97316" tie={null} hair="#1e2f47" hairStyle="parted" />
      {/* Right collaborator */}
      <PersonBust cx={256} cy={130} scale={0.96} suit="#0d9488" tie={null} hair="#78350f" hairStyle="bun" />

      {/* Shared Lightbulb glowing above joined puzzle */}
      <StarFourPoint cx={152} cy={22} r={8} fill="#fbbf24" className="vv-anim-twinkle" />
      <path d="M 144 38 A 9 9 0 1 1 160 38 C 160 42 157 44 157 47 H 147 C 147 44 144 42 144 38 Z" fill="#fde047" {...ST_THIN} />

      {/* 4 Interlocking Jigsaw Puzzle Pieces at center */}
      {/* Top-left blue piece */}
      <path
        d="M 104 60 H 152 V 76 A 7 7 0 0 1 152 90 V 104 H 135 A 7 7 0 0 0 121 104 H 104 Z"
        fill="#3b82f6"
        {...ST}
      />
      {/* Bottom-left green piece */}
      <path
        d="M 104 104 H 121 A 7 7 0 0 1 135 104 H 152 V 120 A 7 7 0 0 1 152 134 V 148 H 104 Z"
        fill="#22c55e"
        {...ST}
      />
      {/* Bottom-right purple piece */}
      <path
        d="M 152 104 H 200 V 148 H 152 V 134 A 7 7 0 0 0 152 120 Z"
        fill="#8b5cf6"
        {...ST}
      />

      {/* Top-right amber piece actively sliding in to complete the puzzle */}
      <g className="vv-box vv-anim-slide-left">
        <path
          d="M 156 60 H 204 V 104 H 156 V 90 A 7 7 0 0 0 156 76 Z"
          fill="#fbbf24"
          {...ST}
        />
      </g>
    </VocabSvgCanvas>
  ),

  coordinate: () => (
    <VocabSvgCanvas bg="#f0f9ff">
      <GroundShadow cx={152} cy={172} rx={114} ry={7} />

      {/* Three independent inputs on left converging smoothly through central hub */}
      <path d="M 64 46 C 98 46 102 82 122 88" fill="none" stroke="#3b82f6" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="64" y1="96" x2="120" y2="96" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 64 146 C 98 146 102 110 122 104" fill="none" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" />

      {/* Input 1: Clock */}
      <circle cx="46" cy="46" r="18" fill="#dbeafe" {...ST} />
      <polyline points="46,36 46,46 53,50" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Input 2: Calendar */}
      <circle cx="46" cy="96" r="18" fill="#fef3c7" {...ST} />
      <rect x="37" y="88" width="18" height="16" rx="3" fill="#ffffff" stroke="#d97706" strokeWidth="1.8" />
      <line x1="37" y1="93" x2="55" y2="93" stroke="#d97706" strokeWidth="2" />
      {/* Input 3: Team */}
      <circle cx="46" cy="146" r="18" fill="#dcfce7" {...ST} />
      <circle cx="46" cy="142" r="5" fill="#16a34a" />
      <path d="M 37 155 C 37 148 55 148 55 155" fill="#16a34a" />

      {/* Central Synchronizing Gear Hub */}
      <circle cx="152" cy="96" r="34" fill="#ffffff" {...ST} />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '141px 88px' }}>
        <GearWheel cx={141} cy={88} r={14} teeth={7} fill="#0d9488" holeFill="#ffffff" strokeWidth={1.8} />
      </g>
      <g className="vv-pivot vv-anim-spin-ccw" style={{ transformOrigin: '165px 105px' }}>
        <GearWheel cx={165} cy={105} r={12} teeth={7} fill="#285bcc" holeFill="#ffffff" strokeWidth={1.8} />
      </g>

      {/* Perfectly synchronized parallel arrows emerging on right */}
      <DirectionArrow x1={188} y1={72} x2={262} y2={72} color="#3b82f6" width={3.4} head={7} />
      <DirectionArrow x1={188} y1={96} x2={262} y2={96} color="#f59e0b" width={3.4} head={7} />
      <DirectionArrow x1={188} y1={120} x2={262} y2={120} color="#16a34a" width={3.4} head={7} />

      {/* Vertical alignment target bar */}
      <line x1="270" y1="54" x2="270" y2="138" stroke="#0d9488" strokeWidth="4.5" strokeLinecap="round" />
      <CheckBadge cx={270} cy={42} r={10} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  negotiate: () => (
    <VocabSvgCanvas bg="#fffbeb">
      <GroundShadow cx={152} cy={170} rx={118} ry={8} />

      {/* Left party & initial high offer bubble */}
      <PersonBust cx={52} cy={130} scale={0.96} suit="#285bcc" tie="#ef4444" hair="#1e2f47" hairStyle="parted" />
      <rect x="26" y="34" width="54" height="34" rx="8" fill="#dbeafe" {...ST} />
      <rect x="36" y="44" width="34" height="6" rx="3" fill="#285bcc" />
      <rect x="36" y="54" width="24" height="6" rx="3" fill="#60a5fa" />

      {/* Right party & counter-offer bubble */}
      <PersonBust cx={252} cy={130} scale={0.96} suit="#7c3aed" tie="#fbbf24" hair="#78350f" hairStyle="bob" />
      <rect x="224" y="34" width="54" height="34" rx="8" fill="#ede9fe" {...ST} />
      <rect x="234" y="44" width="22" height="6" rx="3" fill="#7c3aed" />
      <rect x="234" y="54" width="34" height="6" rx="3" fill="#a78bfa" />

      {/* Converging compromise arrows */}
      <DirectionArrow x1={86} y1={50} x2={118} y2={62} color="#285bcc" width={2.8} head={6.5} />
      <DirectionArrow x1={218} y1={50} x2={186} y2={62} color="#7c3aed" width={2.8} head={6.5} />

      {/* Center: Balanced Equilibrium Scale + Handshake Agreement Badge */}
      <line x1="152" y1="30" x2="152" y2="56" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
      <line x1="126" y1="38" x2="178" y2="38" stroke="#d97706" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="126,38 120,50 132,50" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
      <polygon points="178,38 172,50 184,50" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />

      {/* Central handshake emblem */}
      <circle cx="152" cy="100" r="34" fill="#ffffff" stroke="#f59e0b" strokeWidth="3" />
      {/* Left sleeve & hand */}
      <rect x="118" y="92" width="16" height="16" rx="3" fill="#285bcc" {...ST_THIN} />
      {/* Right sleeve & hand */}
      <rect x="170" y="92" width="16" height="16" rx="3" fill="#7c3aed" {...ST_THIN} />
      {/* Clasped hands */}
      <path
        d="M 134 94 H 154 L 164 102 Q 160 112 148 112 H 134 Z"
        fill="#fbd3b4"
        {...ST}
      />
      <path
        d="M 170 94 H 150 L 142 101 Q 146 108 156 106 H 170 Z"
        fill="#dfa378"
        {...ST_THIN}
      />
      <StarFourPoint cx={152} cy={20} r={7.5} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  organize: () => (
    <VocabSvgCanvas bg="#f8fafc">
      <GroundShadow cx={64} cy={166} rx={44} ry={7} />
      <GroundShadow cx={218} cy={170} rx={68} ry={8} />

      {/* Left: Scattered chaotic documents & sticky notes */}
      <g transform="rotate(-24 54 68)">
        <rect x="34" y="50" width="40" height="48" rx="4" fill="#dbeafe" {...ST_THIN} />
        <line x1="42" y1="62" x2="66" y2="62" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g transform="rotate(19 78 96)">
        <rect x="58" y="74" width="40" height="48" rx="4" fill="#fef3c7" {...ST_THIN} />
        <line x1="66" y1="88" x2="90" y2="88" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g transform="rotate(-12 52 132)">
        <rect x="32" y="110" width="40" height="46" rx="4" fill="#dcfce7" {...ST_THIN} />
        <line x1="40" y1="124" x2="64" y2="124" stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Animated organizing arrow */}
      <DirectionArrow x1={108} y1={96} x2={144} y2={96} color="#285bcc" width={3.8} head={9} className="vv-anim-slide-right" />

      {/* Right: Neatly sorted 3-tier color-coded organizer rack */}
      <rect x="156" y="24" width="124" height="144" rx="10" fill="#ffffff" {...ST} />
      {[
        { y: 36, folder: '#3b82f6', tab: '#93c5fd' },
        { y: 80, folder: '#f59e0b', tab: '#fde68a' },
        { y: 124, folder: '#16a34a', tab: '#bbf7d0' },
      ].map((tier) => (
        <g key={tier.y}>
          <rect x="168" y={tier.y} width="100" height="34" rx="5" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.6" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={174 + i * 30} y={tier.y + 4} width="12" height="5" rx="2" fill={tier.tab} />
              <rect x={174 + i * 30} y={tier.y + 7} width="24" height="22" rx="3" fill={tier.folder} {...ST_THIN} />
            </g>
          ))}
        </g>
      ))}
      <StarFourPoint cx={274} cy={22} r={7} fill="#fbbf24" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'responsible for': () => (
    <VocabSvgCanvas bg="#eff6ff">
      <GroundShadow cx={196} cy={170} rx={52} ry={8} />
      <GroundShadow cx={106} cy={168} rx={48} ry={7} />

      {/* Focal ownership arrow pointing directly to the accountable person */}
      <DirectionArrow x1={198} y1={18} x2={198} y2={48} color="#f59e0b" width={3.8} head={8} className="vv-anim-bounce" />

      {/* Accountable person standing attentively */}
      <PersonBust cx={198} cy={116} scale={1.18} suit="#1e2f47" tie="#285bcc" hair="#78350f" hairStyle="parted" />
      {/* Gold star badge of ownership on lapel */}
      <StarFourPoint cx={216} cy={140} r={6.5} fill="#fbbf24" />

      {/* Arm extending left to guard/hold the entrusted project shield */}
      <path d="M 164 134 Q 144 136 130 124" fill="none" stroke="#1e2f47" strokeWidth="12" strokeLinecap="round" />
      <circle cx="128" cy="122" r="7" fill="#fbd3b4" {...ST} />

      {/* Glowing Entrusted Responsibility Shield enclosing gear + checkmark */}
      <circle cx="104" cy="102" r="52" fill="#3b82f6" opacity="0.14" className="vv-box vv-anim-rays" />
      <path
        d="M 104 48 L 146 64 V 100 C 146 130 104 150 104 150 C 104 150 62 130 62 100 V 64 Z"
        fill="#dbeafe"
        {...ST}
      />
      <path
        d="M 104 58 L 136 70 V 99 C 136 122 104 138 104 138 C 104 138 72 122 72 99 V 70 Z"
        fill="#285bcc"
      />
      <GearWheel cx={104} cy={96} r={19} teeth={8} fill="#fbbf24" holeFill="#285bcc" stroke="#1e2f47" strokeWidth={1.8} />
      <CheckBadge cx={128} cy={66} r={11} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'service-oriented': () => (
    <VocabSvgCanvas bg="#fff1f2">
      <GroundShadow cx={82} cy={170} rx={48} ry={8} />
      <GroundShadow cx={206} cy={168} rx={56} ry={7} />

      {/* Warm, attentive service professional with headset */}
      <PersonBust cx={82} cy={120} scale={1.1} suit="#0d9488" tie="#fbbf24" hair="#1e2f47" hairStyle="bob" />
      {/* Service headset arc & mic */}
      <path d="M 62 102 A 20 20 0 0 1 102 102" fill="none" stroke="#1e2f47" strokeWidth="2.8" />
      <circle cx="62" cy="106" r="4" fill="#334155" />
      <path d="M 62 108 Q 68 118 78 116" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />

      {/* Extending arm holding silver service platter */}
      <path d="M 114 142 L 166 134" stroke="#0d9488" strokeWidth="13" strokeLinecap="round" />
      <path d="M 114 142 L 166 134" stroke="#1e2f47" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="174" cy="132" rx="10" ry="6" fill="#fbd3b4" {...ST} />

      {/* Silver Service Platter & Open Cloche */}
      <rect x="150" y="122" width="112" height="7" rx="3.5" fill="#cbd5e1" {...ST} />
      <path d="M 162 122 A 44 40 0 0 1 250 122 Z" fill="#f8fafc" {...ST} />
      <circle cx="206" cy="78" r="5.5" fill="#94a3b8" {...ST} />
      <path d="M 176 108 A 30 26 0 0 1 200 90" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

      {/* Pulsing Heart of care + 5-star customer delight arc */}
      <g className="vv-box vv-anim-heartbeat">
        <path
          d="M 206 114 C 190 102 191 88 200 88 C 204 88 206 92 206 94 C 206 92 208 88 212 88 C 221 88 222 102 206 114 Z"
          fill="#ef4444"
          stroke="#1e2f47"
          strokeWidth="2"
        />
      </g>

      {[
        [168, 56],
        [186, 42],
        [206, 36],
        [226, 42],
        [244, 56],
      ].map(([sx, sy], i) => (
        <StarFourPoint
          key={sx}
          cx={sx}
          cy={sy}
          r={i === 2 ? 8 : 6}
          fill="#fbbf24"
          className={i === 2 ? 'vv-anim-twinkle' : ''}
        />
      ))}
    </VocabSvgCanvas>
  ),

  supervise: () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={70} cy={170} rx={48} ry={7} />
      <GroundShadow cx={212} cy={170} rx={72} ry={8} />

      {/* Elevated Supervisor Platform on left */}
      <rect x="24" y="136" width="90" height="30" rx="5" fill="#cbd5e1" {...ST} />
      <PersonBust cx={68} cy={98} scale={1.04} suit="#285bcc" tie="#f59e0b" hair="#1e2f47" hairStyle="parted" />
      {/* Supervisor clipboard held in front */}
      <rect x="78" y="98" width="28" height="36" rx="4" fill="#c28552" {...ST} />
      <rect x="82" y="103" width="20" height="27" rx="2" fill="#ffffff" />
      <path d="M 85 111 L 88 114 L 94 108" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
      <path d="M 85 121 L 88 124 L 94 118" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />

      {/* Watchful oversight & guidance sightlines */}
      <line x1="96" y1="82" x2="164" y2="104" stroke="#285bcc" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="96" y1="82" x2="238" y2="104" stroke="#285bcc" strokeWidth="2" strokeDasharray="4 4" />

      {/* Right: Supervised Work Floor with 2 active workstations & smooth operations */}
      <rect x="138" y="146" width="144" height="18" rx="4" fill="#94a3b8" {...ST} />

      {/* Worker 1 + workstation */}
      <PersonBust cx={174} cy={122} scale={0.72} suit="#0d9488" tie={null} hairStyle="crop" />
      <rect x="156" y="132" width="36" height="14" rx="3" fill="#dbeafe" {...ST_THIN} />
      <CheckBadge cx={174} cy={82} r={9} fill="#16a34a" />

      {/* Worker 2 + active gear station */}
      <PersonBust cx={242} cy={122} scale={0.72} suit="#f59e0b" tie={null} hairStyle="bob" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '242px 140px' }}>
        <GearWheel cx={242} cy={140} r={11} teeth={7} fill="#3b82f6" holeFill="#ffffff" strokeWidth={1.6} />
      </g>
      <CheckBadge cx={242} cy={82} r={9} fill="#16a34a" />
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
