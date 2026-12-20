import React from 'react'
import {
  AnalogClockDial,
  CrescentMoon,
  DirectionArrow,
  GroundShadow,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 69: Medicine and treatment (59 terms)
   Geometric & Animated Vector Illustrations -- viewBox="0 0 304 192"
   ========================================================================== */

const INK = '#1e2f47'

function MedCross({ cx, cy, size = 10, arm = 4, fill = '#ef4444', stroke = 'none', strokeWidth = 0 }) {
  const h = size
  const a = arm / 2
  const d = [
    `M ${cx - a} ${cy - h}`,
    `L ${cx + a} ${cy - h}`,
    `L ${cx + a} ${cy - a}`,
    `L ${cx + h} ${cy - a}`,
    `L ${cx + h} ${cy + a}`,
    `L ${cx + a} ${cy + a}`,
    `L ${cx + a} ${cy + h}`,
    `L ${cx - a} ${cy + h}`,
    `L ${cx - a} ${cy + a}`,
    `L ${cx - h} ${cy + a}`,
    `L ${cx - h} ${cy - a}`,
    `L ${cx - a} ${cy - a}`,
    'Z',
  ].join(' ')
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
}

function HeartShape({ cx, cy, r = 12, fill = '#ef4444', stroke = INK, strokeWidth = 2 }) {
  const d = `M ${cx} ${cy + r * 0.88} C ${cx - r * 1.45} ${cy + r * 0.05} ${cx - r * 1.25} ${cy - r * 0.95} ${cx - r * 0.52} ${cy - r * 0.95} C ${cx - r * 0.14} ${cy - r * 0.95} ${cx} ${cy - r * 0.58} ${cx} ${cy - r * 0.42} C ${cx} ${cy - r * 0.58} ${cx + r * 0.14} ${cy - r * 0.95} ${cx + r * 0.52} ${cy - r * 0.95} C ${cx + r * 1.25} ${cy - r * 0.95} ${cx + r * 1.45} ${cy + r * 0.05} ${cx} ${cy + r * 0.88} Z`
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
}

function CheckBadge({ cx, cy, r = 13, fill = '#16a34a' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="2.2" />
      <path
        d={`M ${cx - r * 0.42} ${cy + r * 0.02} L ${cx - r * 0.1} ${cy + r * 0.34} L ${cx + r * 0.46} ${cy - r * 0.3}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

export const LESSON_VECTORS = {
  /* ========================================================================
     GROUP 0: People and places (11 terms)
     ======================================================================== */

  'ambulance': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <line x1="20" y1="158" x2="284" y2="158" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <GroundShadow cx={158} cy={159} rx={94} ry={7} opacity={0.12} />

      {/* Speed motion lines */}
      <g className="vv-box vv-anim-slide-left">
        <line x1="24" y1="84" x2="52" y2="84" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="18" y1="104" x2="46" y2="104" stroke="#93c5fd" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="28" y1="124" x2="54" y2="124" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Emergency roof beacon + light pulse */}
      <circle cx="182" cy="48" r="16" fill="none" stroke="#ef4444" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '182px 48px' }}>
        <line x1="182" y1="24" x2="182" y2="31" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="163" y1="32" x2="169" y2="37" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="201" y1="32" x2="195" y2="37" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <rect x="171" y="47" width="22" height="10" rx="5" fill="#ef4444" stroke={INK} strokeWidth="2.2" />
      <path d="M 171 52 A 6 5 0 0 1 182 47 L 182 57 L 171 57 Z" fill="#3b82f6" />
      <rect x="171" y="47" width="22" height="10" rx="5" fill="none" stroke={INK} strokeWidth="2.2" />

      {/* Ambulance van body */}
      <path
        d="M 66 64 Q 66 56 74 56 L 194 56 L 214 90 L 242 96 Q 250 98 250 106 L 250 140 L 66 140 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Red emergency stripe */}
      <rect x="67" y="110" width="182" height="12" fill="#ef4444" />
      <line x1="66" y1="110" x2="250" y2="110" stroke={INK} strokeWidth="1.8" />
      <line x1="66" y1="122" x2="250" y2="122" stroke={INK} strokeWidth="1.8" />

      {/* Cab windshield & side medical window */}
      <path d="M 176 66 L 191 66 L 207 92 L 176 92 Z" fill="#bae6fd" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="181" y1="71" x2="189" y2="85" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="82" y="68" width="34" height="24" rx="5" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
      <line x1="168" y1="56" x2="168" y2="140" stroke={INK} strokeWidth="2" />

      {/* Medical cross emblem */}
      <circle cx="142" cy="82" r="15" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
      <MedCross cx={142} cy={82} size={9} arm={5} fill="#ef4444" />

      {/* Headlight cone, bumpers, taillight */}
      <path d="M 250 104 L 282 95 L 282 122 L 250 114 Z" fill="#fde68a" opacity="0.55" />
      <rect x="245" y="103" width="6" height="11" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
      <rect x="62" y="102" width="5" height="12" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
      <rect x="60" y="134" width="14" height="8" rx="4" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      <rect x="240" y="134" width="15" height="8" rx="4" fill="#94a3b8" stroke={INK} strokeWidth="2" />

      {/* Spinning wheels */}
      {[104, 210].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy="142" r="16" fill="#334155" stroke={INK} strokeWidth="2.5" />
          <circle cx={wx} cy="142" r="8.5" fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />
          <g className="vv-pivot vv-anim-spin-fast" style={{ transformOrigin: `${wx}px 142px` }}>
            <line x1={wx - 5} y1="142" x2={wx + 5} y2="142" stroke={INK} strokeWidth="2" />
            <line x1={wx} y1="137" x2={wx} y2="147" stroke={INK} strokeWidth="2" />
          </g>
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'clinic': () => (
    <VocabSvgCanvas bg="#f1faf7">
      <GroundShadow cx={152} cy={164} rx={106} ry={8} opacity={0.1} />
      {/* Neighborhood one-story clinic facade */}
      <rect x="68" y="76" width="168" height="84" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="68" y="148" width="168" height="12" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />

      {/* Pitched teal roof */}
      <polygon
        points="54,80 152,36 250,80"
        fill="#0d9488"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon
        points="66,80 152,43 238,80"
        fill="#14b8a6"
        opacity="0.55"
      />
      {/* Clinic gable cross sign */}
      <circle cx="152" cy="62" r="14" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <MedCross cx={152} cy={62} size={8} arm={4.8} fill="#0d9488" />

      {/* Welcoming front door & step */}
      <rect x="132" y="102" width="40" height="58" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="2.3" />
      <line x1="152" y1="102" x2="152" y2="160" stroke={INK} strokeWidth="2" />
      <line x1="138" y1="112" x2="146" y2="126" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="147" cy="132" r="2" fill={INK} />
      <circle cx="157" cy="132" r="2" fill={INK} />
      <rect x="124" y="156" width="56" height="7" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2" />

      {/* Two cozy windows */}
      {[82, 186].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="96" width="36" height="32" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />
          <line x1={wx + 18} y1="96" x2={wx + 18} y2="128" stroke={INK} strokeWidth="1.8" />
          <line x1={wx} y1="112" x2={wx + 36} y2="112" stroke={INK} strokeWidth="1.8" />
          <rect x={wx - 3} y="128" width="42" height="6" rx="2" fill="#0d9488" stroke={INK} strokeWidth="1.8" />
        </g>
      ))}

      {/* Potted clinic plants */}
      {[52, 252].map((px) => (
        <g key={px}>
          <circle cx={px} cy="134" r="12" fill="#22c55e" stroke={INK} strokeWidth="2.1" />
          <circle cx={px - 5} cy="138" r="8" fill="#16a34a" />
          <polygon points={`${px - 9},144 ${px + 9},144 ${px + 7},160 ${px - 7},160`} fill="#d97706" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'doctor': (uid) => (
    <VocabSvgCanvas bg="#eef5ff">
      <defs>
        <clipPath id={`${uid}-doc`}>
          <circle cx="148" cy="96" r="72" />
        </clipPath>
      </defs>
      <circle cx="148" cy="96" r="72" fill="#dbeafe" stroke="#bfdbfe" strokeWidth="2.5" />

      <g clipPath={`url(#${uid}-doc)`}>
        {/* White lab coat & shirt/tie */}
        <path
          d="M 82 174 C 86 132 110 116 148 116 C 186 116 210 132 214 174 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.5"
        />
        <polygon points="132,118 148,158 164,118" fill="#bfdbfe" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="145,124 151,124 153,154 148,160 143,154" fill="#285bcc" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        {/* Coat lapels */}
        <path d="M 132 118 L 118 142 L 130 146 L 146 162" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d="M 164 118 L 178 142 L 166 146 L 150 162" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

        {/* Neck & head */}
        <rect x="138" y="98" width="20" height="22" rx="8" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <circle cx="121" cy="74" r="6" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        <circle cx="175" cy="74" r="6" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
        <ellipse cx="148" cy="72" rx="26" ry="29" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />

        {/* Hair */}
        <path
          d="M 122 68 C 120 44 138 36 154 38 C 170 40 178 52 174 68 C 168 56 156 52 142 54 C 132 55 126 60 122 68 Z"
          fill="#334155"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Glasses & warm smile */}
        <rect x="131" y="66" width="14" height="10" rx="4" fill="#ffffff" fillOpacity="0.45" stroke={INK} strokeWidth="2" />
        <rect x="151" y="66" width="14" height="10" rx="4" fill="#ffffff" fillOpacity="0.45" stroke={INK} strokeWidth="2" />
        <line x1="145" y1="70" x2="151" y2="70" stroke={INK} strokeWidth="2" />
        <circle cx="138" cy="71" r="2" fill={INK} />
        <circle cx="158" cy="71" r="2" fill={INK} />
        <path d="M 141 86 Q 148 92 155 86" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

        {/* Stethoscope draped on shoulders */}
        <path d="M 128 116 C 114 126 112 142 116 152" fill="none" stroke="#1e3a8a" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="116" cy="155" r="7.5" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
        <circle cx="116" cy="155" r="3" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
        <path d="M 168 116 C 180 126 182 140 176 148" fill="none" stroke="#1e3a8a" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M 170 146 L 176 154 L 183 147" fill="none" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Medical clipboard held on right */}
      <g transform="rotate(-8 214 130)">
        <rect x="192" y="102" width="44" height="56" rx="6" fill="#285bcc" stroke={INK} strokeWidth="2.3" />
        <rect x="197" y="110" width="34" height="43" rx="3" fill="#ffffff" />
        <rect x="205" y="98" width="18" height="8" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
        <MedCross cx={214} cy={121} size={5.5} arm={3.4} fill="#ef4444" />
        <line x1="203" y1="133" x2="225" y2="133" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="203" y1="141" x2="221" y2="141" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </VocabSvgCanvas>
  ),

  "doctor's office": () => (
    <VocabSvgCanvas bg="#f5f8fc">
      {/* Consultation room wall & floor */}
      <rect x="0" y="138" width="304" height="54" fill="#e8eef7" />
      <line x1="0" y1="138" x2="304" y2="138" stroke="#94a3b8" strokeWidth="2.2" />

      {/* Wall medical anatomy chart */}
      <rect x="36" y="26" width="44" height="54" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <rect x="36" y="26" width="44" height="9" rx="2" fill="#285bcc" />
      <HeartShape cx={58} cy={50} r={9} fill="#fb7185" stroke={INK} strokeWidth={1.8} />
      <line x1="44" y1="66" x2="72" y2="66" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="44" y1="72" x2="66" y2="72" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />

      {/* Wall degree / cross frame */}
      <rect x="94" y="32" width="32" height="32" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <MedCross cx={110} cy={48} size={8} arm={4.4} fill="#0d9488" />

      {/* Consultation desk & computer on left */}
      <rect x="54" y="76" width="38" height="26" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
      <rect x="58" y="80" width="30" height="18" rx="2" fill="#dbeafe" />
      <rect x="69" y="102" width="8" height="8" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />
      <rect x="30" y="110" width="88" height="10" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2.2" />
      <rect x="36" y="120" width="76" height="34" fill="#d69e6e" stroke={INK} strokeWidth="2.2" />
      <line x1="74" y1="120" x2="74" y2="154" stroke={INK} strokeWidth="1.8" />

      {/* Doctor's rolling stool */}
      <line x1="136" y1="128" x2="136" y2="154" stroke="#64748b" strokeWidth="3.2" />
      <line x1="124" y1="154" x2="148" y2="154" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <rect x="122" y="120" width="28" height="9" rx="4.5" fill="#285bcc" stroke={INK} strokeWidth="2.1" />

      {/* Examination table on right with white paper roll */}
      <line x1="176" y1="112" x2="176" y2="156" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="250" y1="112" x2="250" y2="156" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="176" y1="138" x2="250" y2="138" stroke="#94a3b8" strokeWidth="2.5" />
      {/*Inclined padded backrest*/}
      <path d="M 236 102 L 266 64 L 275 71 L 246 110 Z" fill="#285bcc" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <circle cx="272" cy="76" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      {/* Horizontal padded exam bed */}
      <rect x="164" y="100" width="82" height="14" rx="6" fill="#285bcc" stroke={INK} strokeWidth="2.3" />
      {/* Crisp white sanitary paper strip */}
      <path d="M 170 100 L 238 100 L 263 68 L 267 71 L 241 104 L 170 104 Z" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      {/* Step stool under exam table */}
      <rect x="188" y="144" width="32" height="12" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'hospital': () => (
    <VocabSvgCanvas bg="#edf4fc">
      <GroundShadow cx={152} cy={166} rx={124} ry={8} opacity={0.1} />

      {/* Left & right hospital wings */}
      {[34, 208].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="76" width="62" height="86" rx="4" fill="#dbeafe" stroke={INK} strokeWidth="2.4" />
          <rect x={wx - 3} y="72" width="68" height="8" rx="3" fill="#93c5fd" stroke={INK} strokeWidth="2" />
          {[88, 110, 132].map((wy) => (
            <g key={wy}>
              <rect x={wx + 10} y={wy} width="16" height="14" rx="2.5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
              <rect x={wx + 36} y={wy} width="16" height="14" rx="2.5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
            </g>
          ))}
        </g>
      ))}

      {/* Central multi-story hospital tower */}
      <rect x="114" y="18" width="76" height="16" rx="4" fill="#e2ecf9" stroke={INK} strokeWidth="2.2" />
      <rect x="92" y="30" width="120" height="132" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <rect x="88" y="26" width="128" height="8" rx="3" fill="#285bcc" stroke={INK} strokeWidth="2.2" />

      {/* Prominent Red Cross crest */}
      <circle cx="152" cy="50" r="14" fill="#fef2f2" stroke="#ef4444" strokeWidth="2.2" />
      <MedCross cx={152} cy={50} size={8.5} arm={5} fill="#ef4444" />

      {/* 3x4 window grid */}
      {[72, 90, 108].map((wy) =>
        [104, 128, 152, 176].map((wx) => (
          <rect key={`${wx}-${wy}`} x={wx + 4} y={wy} width="16" height="12" rx="2" fill="#bae6fd" stroke={INK} strokeWidth="1.7" />
        )),
      )}

      {/* Ground emergency entrance canopy & sliding glass doors */}
      <rect x="114" y="128" width="76" height="9" rx="3" fill="#ef4444" stroke={INK} strokeWidth="2.1" />
      <rect x="124" y="137" width="56" height="25" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
      <line x1="152" y1="137" x2="152" y2="162" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'nurse': (uid) => (
    <VocabSvgCanvas bg="#f0fdfa">
      <defs>
        <clipPath id={`${uid}-nurse`}>
          <circle cx="146" cy="98" r="70" />
        </clipPath>
      </defs>
      <circle cx="146" cy="98" r="70" fill="#ccfbf1" stroke="#99f6e4" strokeWidth="2.4" />

      <g clipPath={`url(#${uid}-nurse)`}>
        {/* Teal V-neck medical scrubs */}
        <path
          d="M 82 174 C 86 132 108 118 146 118 C 184 118 206 132 210 174 Z"
          fill="#0d9488"
          stroke={INK}
          strokeWidth="2.5"
        />
        <polygon points="131,118 146,144 161,118" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <path d="M 127 119 L 146 150 L 165 119" fill="none" stroke="#115e59" strokeWidth="2.6" strokeLinejoin="round" />

        {/* Scrub pocket + Nurse ID badge */}
        <rect x="160" y="138" width="22" height="26" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
        <rect x="166" y="134" width="10" height="6" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="1.6" />
        <MedCross cx={171} cy={149} size={5} arm={3} fill="#ef4444" />

        {/* Neck, head & neat hair bun */}
        <circle cx="146" cy="40" r="13" fill="#4a2c18" stroke={INK} strokeWidth="2.2" />
        <rect x="136" y="98" width="20" height="22" rx="8" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
        <ellipse cx="146" cy="74" rx="25" ry="27" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
        <path
          d="M 121 72 C 121 48 135 42 146 42 C 157 42 171 48 171 72 C 164 58 154 55 146 55 C 138 55 128 58 121 72 Z"
          fill="#4a2c18"
          stroke={INK}
          strokeWidth="2.2"
        />

        {/* Classic crisp nurse cap crest */}
        <polygon points="126,51 132,35 160,35 166,51" fill="#ffffff" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <MedCross cx={146} cy={43} size={4.6} arm={2.8} fill="#ef4444" />

        {/* Caring face */}
        <circle cx="136" cy="74" r="2.3" fill={INK} />
        <circle cx="156" cy="74" r="2.3" fill={INK} />
        <circle cx="130" cy="81" r="4" fill="#fda4af" opacity="0.55" />
        <circle cx="162" cy="81" r="4" fill="#fda4af" opacity="0.55" />
        <path d="M 139 86 Q 146 92 153 86" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Caring heartbeat emblem + digital thermometer held in hand */}
      <g className="vv-box vv-anim-heartbeat">
        <HeartShape cx={224} cy={56} r={14} fill="#fb7185" stroke={INK} strokeWidth={2.2} />
        <MedCross cx={224} cy={55} size={5} arm={3} fill="#ffffff" />
      </g>
      <g transform="rotate(24 212 128)">
        <rect x="206" y="96" width="12" height="58" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
        <rect x="209" y="114" width="6" height="22" rx="2" fill="#bae6fd" />
        <rect x="209" y="148" width="6" height="8" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="1.6" />
      </g>
    </VocabSvgCanvas>
  ),

  'paramedic': () => (
    <VocabSvgCanvas bg="#f6f8fc">
      <GroundShadow cx={154} cy={166} rx={104} ry={8} opacity={0.1} />

      {/* Paramedic figure in high-visibility rescue jacket */}
      <path
        d="M 56 164 C 60 124 82 110 118 110 C 154 110 174 124 178 164 Z"
        fill="#eab308"
        stroke={INK}
        strokeWidth="2.5"
      />
      <path d="M 62 142 L 172 142 L 178 164 L 56 164 Z" fill="#1e3a8a" stroke={INK} strokeWidth="2.2" />
      {/* Silver reflective rescue stripes */}
      <rect x="64" y="134" width="108" height="7" fill="#e2e8f0" stroke={INK} strokeWidth="1.7" />
      <rect x="60" y="150" width="116" height="6" fill="#e2e8f0" stroke={INK} strokeWidth="1.7" />

      {/* Star of life badge on chest */}
      <circle cx="96" cy="123" r="8" fill="#2563eb" stroke="#ffffff" strokeWidth="1.6" />
      <MedCross cx={96} cy={123} size={4.5} arm={2.4} fill="#ffffff" />

      {/* Shoulder walkie-talkie + pulsing radio ring */}
      <circle cx="144" cy="116" r="12" fill="none" stroke="#0284c7" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      <rect x="138" y="110" width="11" height="16" rx="2.5" fill="#334155" stroke={INK} strokeWidth="1.8" />
      <line x1="146" y1="103" x2="146" y2="110" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Paramedic head & rescue cap */}
      <rect x="108" y="92" width="20" height="20" rx="7" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="118" cy="70" rx="24" ry="26" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 94 64 C 94 42 142 42 142 64 Z" fill="#1e3a8a" stroke={INK} strokeWidth="2.3" />
      <path d="M 94 62 Q 118 57 150 64 Q 134 68 94 64 Z" fill="#2563eb" stroke={INK} strokeWidth="2" />
      <MedCross cx={118} cy={52} size={4.8} arm={2.8} fill="#ffffff" />
      <circle cx="110" cy="73" r="2.2" fill={INK} />
      <circle cx="127" cy="73" r="2.2" fill={INK} />
      <path d="M 112 84 Q 119 89 126 84" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Rugged orange trauma jump-bag */}
      <path d="M 200 108 L 200 98 Q 200 92 206 92 L 234 92 Q 240 92 240 98 L 240 108" fill="none" stroke={INK} strokeWidth="3.2" />
      <rect x="178" y="106" width="84" height="56" rx="10" fill="#f97316" stroke={INK} strokeWidth="2.5" />
      <rect x="192" y="106" width="8" height="56" fill="#1e3a8a" stroke={INK} strokeWidth="1.6" />
      <rect x="240" y="106" width="8" height="56" fill="#1e3a8a" stroke={INK} strokeWidth="1.6" />
      <circle cx="220" cy="134" r="14" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <MedCross cx={220} cy={134} size={7.5} arm={4.4} fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'patient (hospital)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={166} cy={165} rx={108} ry={7} opacity={0.1} />

      {/* IV drip pole on left */}
      <line x1="54" y1="30" x2="54" y2="160" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="38" y1="160" x2="70" y2="160" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 40 34 Q 54 26 68 34" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="34" y="38" width="22" height="32" rx="5" fill="#dbeafe" stroke={INK} strokeWidth="2" />
      <rect x="36" y="48" width="18" height="20" rx="3" fill="#60a5fa" />
      {/* Dripping saline drop */}
      <circle cx="45" cy="76" r="2.6" fill="#2563eb" className="vv-anim-drip" />
      <path d="M 45 70 C 45 104 96 112 132 110" fill="none" stroke="#60a5fa" strokeWidth="2" />

      {/* Hospital bed frame & inclined mattress */}
      <line x1="86" y1="84" x2="86" y2="158" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <line x1="256" y1="104" x2="256" y2="158" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <circle cx="86" cy="160" r="4.5" fill={INK} />
      <circle cx="256" cy="160" r="4.5" fill={INK} />
      <path d="M 88 86 L 122 118 L 254 118" fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Pillow & reclining hospital patient */}
      <ellipse cx="106" cy="96" rx="18" ry="10" transform="rotate(28 106 96)" fill="#ffffff" stroke={INK} strokeWidth="2" />
      {/* Patient in light-blue hospital gown */}
      <path d="M 114 98 Q 134 96 154 116 L 116 118 Z" fill="#93c5fd" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="116" cy="82" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <path d="M 103 78 C 104 64 126 64 129 76 C 122 72 112 72 103 78 Z" fill="#64748b" stroke={INK} strokeWidth="1.9" />
      <circle cx="120" cy="81" r="1.8" fill={INK} />
      <path d="M 117 88 Q 121 90 124 88" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />

      {/* Blanket, patient arm & hospital ID wristband */}
      <path d="M 140 108 Q 198 102 252 114 L 252 132 L 88 132 L 88 118 L 140 118 Z" fill="#ffffff" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="88" y="130" width="166" height="10" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      {/* Arm & blue ID band */}
      <path d="M 124 106 L 148 114" stroke="#fbd3b4" strokeWidth="7" strokeLinecap="round" />
      <line x1="138" y1="108" x2="140" y2="115" stroke="#2563eb" strokeWidth="3.2" strokeLinecap="round" />

      {/* Bed safety rail */}
      <rect x="148" y="112" width="76" height="16" rx="5" fill="none" stroke="#64748b" strokeWidth="2.4" />
      <line x1="173" y1="112" x2="173" y2="128" stroke="#64748b" strokeWidth="2" />
      <line x1="198" y1="112" x2="198" y2="128" stroke="#64748b" strokeWidth="2" />

      {/* Focal indicator arrow pointing to the patient */}
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={116} y1={32} x2={116} y2={58} color="#285bcc" width={3.4} head={8} />
      </g>
    </VocabSvgCanvas>
  ),

  'pharmacist': () => (
    <VocabSvgCanvas bg="#f2faf6">
      {/* Pharmacy medicine shelves behind counter */}
      <rect x="38" y="24" width="228" height="108" rx="8" fill="#e2ecf9" stroke="#cbd5e1" strokeWidth="2.2" />
      <line x1="38" y1="60" x2="266" y2="60" stroke="#94a3b8" strokeWidth="2.4" />
      <line x1="38" y1="96" x2="266" y2="96" stroke="#94a3b8" strokeWidth="2.4" />

      {/* Medicine boxes & bottles on shelves */}
      {[
        [50, 36, 18, 24, '#3b82f6'],
        [74, 40, 16, 20, '#10b981'],
        [96, 34, 20, 26, '#f59e0b'],
        [192, 36, 18, 24, '#ec4899'],
        [216, 40, 16, 20, '#6366f1'],
        [238, 34, 18, 26, '#14b8a6'],
        [52, 72, 22, 24, '#f97316'],
        [80, 74, 18, 22, '#0ea5e9'],
        [206, 72, 20, 24, '#22c55e'],
        [232, 74, 20, 22, '#eab308'],
      ].map(([x, y, w, h, c], idx) => (
        <g key={idx}>
          <rect x={x} y={y} width={w} height={h} rx="3" fill={c} stroke={INK} strokeWidth="1.7" />
          <rect x={x + 3} y={y + 6} width={w - 6} height="6" rx="1" fill="#ffffff" opacity="0.85" />
        </g>
      ))}

      {/* Pharmacist in crisp white coat & green shirt */}
      <path d="M 102 136 C 106 102 124 92 150 92 C 176 92 194 102 198 136 Z" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <polygon points="136,93 150,124 164,93" fill="#16a34a" stroke={INK} strokeWidth="2" />
      <MedCross cx={130} cy={114} size={4.8} arm={2.8} fill="#16a34a" />
      <rect x="141" y="76" width="18" height="18" rx="7" fill="#fbd3b4" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="150" cy="58" rx="21" ry="23" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <path d="M 129 55 C 129 36 171 36 171 55 C 163 45 137 45 129 55 Z" fill="#1e293b" stroke={INK} strokeWidth="2.1" />
      <circle cx="142" cy="59" r="2.1" fill={INK} />
      <circle cx="158" cy="59" r="2.1" fill={INK} />
      <path d="M 144 68 Q 150 73 156 68" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Pharmacist holding orange prescription vial */}
      <rect x="184" y="92" width="18" height="28" rx="3" fill="#f97316" stroke={INK} strokeWidth="2" />
      <rect x="182" y="86" width="22" height="7" rx="2" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
      <rect x="187" y="100" width="12" height="12" rx="1.5" fill="#ffffff" />
      <circle cx="192" cy="116" r="6" fill="#fbd3b4" stroke={INK} strokeWidth="1.9" />

      {/* Dispensing counter + mortar & pestle */}
      <rect x="26" y="134" width="252" height="10" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <rect x="32" y="144" width="240" height="26" fill="#0d9488" stroke={INK} strokeWidth="2.3" />
      {/* Mortar and pestle on counter */}
      <line x1="88" y1="102" x2="78" y2="118" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
      <path d="M 60 116 L 94 116 C 92 130 86 134 77 134 C 68 134 62 130 60 116 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'pharmacy': () => (
    <VocabSvgCanvas bg="#f1faf5">
      <GroundShadow cx={152} cy={166} rx={108} ry={8} opacity={0.1} />

      {/* Storefront building */}
      <rect x="56" y="52" width="192" height="110" rx="5" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="56" y="52" width="192" height="20" rx="4" fill="#0d9488" stroke={INK} strokeWidth="2.3" />

      {/* Illuminated green pharmacy cross sign at top */}
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 36px' }}>
        <circle cx="152" cy="36" r="22" fill="#86efac" opacity="0.4" />
      </g>
      <rect x="134" y="18" width="36" height="36" rx="8" fill="#16a34a" stroke={INK} strokeWidth="2.4" />
      <MedCross cx={152} cy={36} size={11} arm={6.5} fill="#ffffff" />

      {/* Green & white scalloped shop awning */}
      {Array.from({ length: 8 }, (_, i) => {
        const ax = 52 + i * 25
        const green = i % 2 === 0
        return (
          <path
            key={i}
            d={`M ${ax} 72 L ${ax + 25} 72 L ${ax + 25} 84 A 12.5 8 0 0 1 ${ax} 84 Z`}
            fill={green ? '#16a34a' : '#ffffff'}
            stroke={INK}
            strokeWidth="2"
          />
        )
      })}

      {/* Left glass entrance door */}
      <rect x="72" y="98" width="54" height="64" rx="3" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
      <line x1="99" y1="98" x2="99" y2="162" stroke={INK} strokeWidth="1.9" />
      <line x1="79" y1="108" x2="89" y2="126" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />

      {/* Right pharmacy display window with mortar & bottles */}
      <rect x="140" y="98" width="92" height="48" rx="4" fill="#e0f2fe" stroke={INK} strokeWidth="2.2" />
      <line x1="176" y1="112" x2="169" y2="125" stroke="#64748b" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M 156 124 L 182 124 C 180 136 175 139 169 139 C 163 139 158 136 156 124 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect x="194" y="116" width="12" height="22" rx="2.5" fill="#f97316" stroke={INK} strokeWidth="1.8" />
      <rect x="211" y="120" width="12" height="18" rx="2.5" fill="#10b981" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'waiting room': () => (
    <VocabSvgCanvas bg="#f5f8fc">
      {/* Interior floor */}
      <rect x="0" y="144" width="304" height="48" fill="#e5edf7" />
      <line x1="0" y1="144" x2="304" y2="144" stroke="#94a3b8" strokeWidth="2.2" />

      {/* Ticking wall clock + queue number monitor */}
      <AnalogClockDial cx={66} cy={46} r={21} hourAngle={-30} minuteAngle={60} animateMinute />
      <rect x="198" y="28" width="66" height="32" rx="6" fill="#0f1d3a" stroke={INK} strokeWidth="2.2" />
      <MedCross cx={214} cy={44} size={6} arm={3.4} fill="#22c55e" />
      <text x="242" y="50" textAnchor="middle" fill="#38bdf8" fontSize="16" fontWeight="800">12</text>

      {/* Potted plant on left */}
      <path d="M 38 130 Q 28 110 34 96 Q 42 110 42 130" fill="#16a34a" stroke={INK} strokeWidth="1.9" />
      <path d="M 42 130 Q 52 108 46 94 Q 38 108 42 130" fill="#22c55e" stroke={INK} strokeWidth="1.9" />
      <polygon points="31,130 51,130 48,150 34,150" fill="#d97706" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Row of 3 connected blue waiting room chairs */}
      <line x1="76" y1="132" x2="246" y2="132" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1="94" y1="132" x2="94" y2="154" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="228" y1="132" x2="228" y2="154" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      {[80, 136, 192].map((cx) => (
        <g key={cx}>
          <rect x={cx} y="96" width="46" height="28" rx="7" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
          <rect x={cx - 2} y="122" width="50" height="10" rx="4" fill="#2563eb" stroke={INK} strokeWidth="2.2" />
        </g>
      ))}

      {/* Seated waiting person 1 (reading magazine) */}
      <circle cx="103" cy="76" r="12" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 91 74 C 92 61 114 61 115 74 Z" fill="#475569" stroke={INK} strokeWidth="1.8" />
      <path d="M 88 122 C 88 96 118 96 118 122 Z" fill="#f59e0b" stroke={INK} strokeWidth="2.2" />
      <polygon points="91,100 103,104 115,100 115,116 103,120 91,116" fill="#ffffff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="103" y1="104" x2="103" y2="120" stroke="#94a3b8" strokeWidth="1.6" />
      <path d="M 96 128 L 96 152 M 110 128 L 110 152" stroke="#1e2f47" strokeWidth="5.5" strokeLinecap="round" />

      {/* Seated waiting person 2 (patient with bandaged arm) */}
      <circle cx="215" cy="76" r="12" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 203 73 C 204 60 226 60 227 73 Z" fill="#7c2d12" stroke={INK} strokeWidth="1.8" />
      <path d="M 200 122 C 200 96 230 96 230 122 Z" fill="#0d9488" stroke={INK} strokeWidth="2.2" />
      <path d="M 204 108 L 218 114 L 226 108" fill="none" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 208 128 L 208 152 M 222 128 L 222 152" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 1: Appointments, tests, and treatment (11 terms)
     ======================================================================== */

  'appointment': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={168} rx={104} ry={7} opacity={0.09} />

      {/* Medical calendar card */}
      <rect x="42" y="28" width="146" height="132" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <path d="M 42 42 Q 42 28 56 28 L 174 28 Q 188 28 188 42 L 188 56 L 42 56 Z" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      <rect x="76" y="18" width="10" height="18" rx="5" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <rect x="144" y="18" width="10" height="18" rx="5" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <MedCross cx={64} cy={42} size={6} arm={3.6} fill="#ffffff" />

      {/* Calendar day grid + highlighted medical date */}
      {Array.from({ length: 12 }, (_, idx) => {
        const col = idx % 4
        const row = Math.floor(idx / 4)
        const x = 56 + col * 31
        const y = 68 + row * 28
        const target = idx === 6
        return (
          <g key={idx}>
            <rect
              x={x}
              y={y}
              width="24"
              height="20"
              rx="5"
              fill={target ? '#fee2e2' : '#eef4fc'}
              stroke={target ? '#ef4444' : '#cbd5e1'}
              strokeWidth={target ? '2.2' : '1.5'}
            />
            {target && <MedCross cx={x + 12} cy={y + 10} size={5.2} arm={3} fill="#ef4444" />}
          </g>
        )
      })}
      <circle cx="130" cy="106" r="17" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="84 12" />
      <g className="vv-box vv-anim-bounce">
        <polygon points="130,85 124,75 136,75" fill="#ef4444" />
      </g>

      {/* Scheduled clock dial + green confirmation checkmark */}
      <AnalogClockDial
        cx={222}
        cy={114}
        r={39}
        hourAngle={-45}
        minuteAngle={90}
        sectorStart={0}
        sectorEnd={90}
      />
      <CheckBadge cx={252} cy={74} r={14} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'blood test': (uid) => (
    <VocabSvgCanvas bg="#fdf4f5">
      <defs>
        <clipPath id={`${uid}-loupe`}>
          <circle cx="222" cy="96" r="42" />
        </clipPath>
      </defs>
      <GroundShadow cx={104} cy={163} rx={62} ry={6} opacity={0.1} />

      {/* Test tube rack & 3 vacutainer blood sample tubes */}
      {[
        [66, '#ef4444', 82],
        [98, '#7c3aed', 92],
        [130, '#0284c7', 88],
      ].map(([tx, cap, level], idx) => (
        <g key={tx}>
          <rect x={tx} y="44" width="20" height="104" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
          {idx === 1 && <rect x={tx + 2} y="74" width="16" height="18" fill="#fde047" />}
          <path
            d={`M ${tx + 2} ${level} L ${tx + 18} ${level} L ${tx + 18} 138 A 8 8 0 0 1 ${tx + 2} 138 Z`}
            fill="#dc2626"
          />
          <line x1={tx + 5} y1="58" x2={tx + 5} y2="132" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <rect x={tx - 2} y="36" width="24" height="12" rx="4" fill={cap} stroke={INK} strokeWidth="2.1" />
          <rect x={tx + 3} y="100" width="14" height="18" rx="2" fill="#ffffff" opacity="0.9" />
        </g>
      ))}
      {/* Lab rack frame */}
      <rect x="50" y="114" width="116" height="8" rx="3" fill="#93c5fd" stroke={INK} strokeWidth="2" />
      <rect x="50" y="148" width="116" height="10" rx="4" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
      <line x1="56" y1="122" x2="56" y2="148" stroke={INK} strokeWidth="2.4" />
      <line x1="160" y1="122" x2="160" y2="148" stroke={INK} strokeWidth="2.4" />

      {/* Magnified blood cell analysis view */}
      <circle cx="222" cy="96" r="44" fill="#fff1f2" stroke="#285bcc" strokeWidth="4" />
      <g clipPath={`url(#${uid}-loupe)`}>
        <g className="vv-box vv-anim-float">
          {[
            [204, 78, 12],
            [238, 76, 10],
            [220, 102, 13],
            [198, 114, 9.5],
            [242, 114, 11],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} fill="#ef4444" stroke="#991b1b" strokeWidth="1.8" />
              <circle cx={cx} cy={cy} r={r * 0.45} fill="#fca5a5" opacity="0.7" />
            </g>
          ))}
        </g>
        <line x1="176" y1="96" x2="268" y2="96" stroke="#38bdf8" strokeWidth="2.4" className="vv-anim-scan" />
      </g>
    </VocabSvgCanvas>
  ),

  'injection': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Forearm skin contour */}
      <path
        d="M 28 154 Q 98 106 206 136 L 206 176 L 28 176 Z"
        fill="#fbd3b4"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path d="M 32 162 Q 98 118 202 146" fill="none" stroke="#dfa378" strokeWidth="2.5" opacity="0.45" />

      {/* Target pulse ring at injection site */}
      <circle cx="128" cy="125" r="18" fill="none" stroke="#38bdf8" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="128" cy="125" r="4.5" fill="#0284c7" opacity="0.4" />

      {/* Syringe angled cleanly into injection site */}
      <g transform="rotate(-38 128 125)">
        {/* Fine bevel needle */}
        <line x1="128" y1="125" x2="156" y2="125" stroke="#64748b" strokeWidth="2.3" strokeLinecap="round" />
        {/* Hub & clear graduated barrel */}
        <rect x="155" y="119" width="10" height="12" rx="2" fill="#0d9488" stroke={INK} strokeWidth="2" />
        <rect x="165" y="111" width="76" height="28" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <rect x="167" y="113" width="44" height="24" fill="#7dd3fc" />
        <rect x="211" y="113" width="7" height="24" fill={INK} />
        {[178, 190, 202, 214, 226].map((gx) => (
          <line key={gx} x1={gx} y1="111" x2={gx} y2="118" stroke={INK} strokeWidth="1.7" />
        ))}
        <rect x="239" y="105" width="6" height="40" rx="3" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
        {/* Plunger rod & active push arrow */}
        <rect x="218" y="121" width="44" height="8" fill="#cbd5e1" stroke={INK} strokeWidth="1.9" />
        <rect x="260" y="111" width="7" height="28" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2" />
      </g>

      {/* Directional plunge arrow showing injection action */}
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={238} y1={28} x2={214} y2={48} color="#285bcc" width={3.2} head={8} />
      </g>

      {/* Sterile cotton swab & round spot bandage ready on right */}
      <circle cx="244" cy="148" r="14" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="268" cy="154" r="10" fill="#f3c69f" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'medical treatment': () => (
    <VocabSvgCanvas bg="#f2f8ff">
      {/* Connecting care orbit */}
      <circle cx="152" cy="96" r="64" fill="none" stroke="#93c5fd" strokeWidth="2.2" strokeDasharray="5 5" />

      {/* Central heart + medical cross + caring hands */}
      <circle cx="152" cy="96" r="36" fill="#ffffff" stroke="#285bcc" strokeWidth="2.8" />
      <g className="vv-box vv-anim-heartbeat">
        <HeartShape cx={152} cy={95} r={20} fill="#ef4444" stroke={INK} strokeWidth={2.2} />
        <MedCross cx={152} cy={94} size={7.5} arm={4.4} fill="#ffffff" />
      </g>
      <path d="M 106 116 Q 118 144 146 142" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
      <path d="M 198 116 Q 186 144 158 142" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />

      {/* 4 surrounding healthcare modality badges */}
      {/* Top-left: Stethoscope */}
      <circle cx="70" cy="54" r="21" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <path d="M 63 44 Q 63 58 70 58 Q 77 58 77 44" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 70 58 Q 70 67 77 64" fill="none" stroke="#285bcc" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="79" cy="63" r="3.5" fill="#94a3b8" stroke={INK} strokeWidth="1.6" />

      {/* Top-right: IV drip */}
      <circle cx="234" cy="54" r="21" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <rect x="226" y="41" width="16" height="22" rx="4" fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
      <MedCross cx={234} cy={52} size={4.2} arm={2.5} fill="#0284c7" />
      <line x1="234" y1="63" x2="234" y2="70" stroke={INK} strokeWidth="1.8" />

      {/* Bottom-left: Pill capsule */}
      <circle cx="70" cy="138" r="21" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <g transform="rotate(-30 70 138)">
        <rect x="58" y="132" width="24" height="12" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
        <path d="M 64 132 L 70 132 L 70 144 L 64 144 A 6 6 0 0 1 64 132 Z" fill="#f97316" />
        <rect x="58" y="132" width="24" height="12" rx="6" fill="none" stroke={INK} strokeWidth="1.9" />
      </g>

      {/* Bottom-right: Bandage cross */}
      <circle cx="234" cy="138" r="21" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <g transform="rotate(-25 234 138)">
        <rect x="220" y="132" width="28" height="12" rx="6" fill="#f3c69f" stroke={INK} strokeWidth="1.8" />
        <rect x="229" y="133" width="10" height="10" rx="2" fill="#fde8d3" stroke={INK} strokeWidth="1.4" />
      </g>
    </VocabSvgCanvas>
  ),

  'operation': () => (
    <VocabSvgCanvas bg="#ecf6f6">
      {/* Overhead surgical dome lights + golden light cones */}
      <line x1="152" y1="0" x2="152" y2="18" stroke="#64748b" strokeWidth="4" />
      <path d="M 114 26 L 152 16 L 190 26" fill="none" stroke="#64748b" strokeWidth="3.2" />
      <g className="vv-pivot vv-anim-rays" style={{ transformOrigin: '152px 32px' }}>
        <polygon points="98,38 130,38 164,132 62,132" fill="#fef08a" opacity="0.45" />
        <polygon points="174,38 206,38 242,132 140,132" fill="#fef08a" opacity="0.45" />
      </g>
      {[114, 190].map((lx) => (
        <g key={lx}>
          <path d={`M ${lx - 20} 38 A 20 14 0 0 1 ${lx + 20} 38 Z`} fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
          <rect x={lx - 18} y="36" width="36" height="5" rx="2.5" fill="#fef9c3" stroke={INK} strokeWidth="1.8" />
        </g>
      ))}

      {/* Two masked surgeons in sterile teal scrubs */}
      {[118, 186].map((sx) => (
        <g key={sx}>
          <path d={`M ${sx - 24} 130 C ${sx - 22} 102 ${sx + 22} 102 ${sx + 24} 130 Z`} fill="#0d9488" stroke={INK} strokeWidth="2.2" />
          <circle cx={sx} cy="84" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
          {/* Surgical cap & mask */}
          <path d={`M ${sx - 15} 80 C ${sx - 15} 64 ${sx + 15} 64 ${sx + 15} 80 Z`} fill="#14b8a6" stroke={INK} strokeWidth="2" />
          <path d={`M ${sx - 13} 85 Q ${sx} 99 ${sx + 13} 85 L ${sx + 11} 96 Q ${sx} 101 ${sx - 11} 96 Z`} fill="#bae6fd" stroke={INK} strokeWidth="1.8" />
          <circle cx={sx - 5} cy="81" r="1.8" fill={INK} />
          <circle cx={sx + 5} cy="81" r="1.8" fill={INK} />
        </g>
      ))}

      {/* Operating table with green surgical drape */}
      <rect x="136" y="146" width="32" height="24" fill="#64748b" stroke={INK} strokeWidth="2.2" />
      <rect x="114" y="166" width="76" height="8" rx="4" fill="#475569" stroke={INK} strokeWidth="2" />
      <path d="M 66 128 L 238 128 L 232 148 L 72 148 Z" fill="#0f766e" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="78" y="122" width="148" height="8" rx="4" fill="#ccfbf1" stroke={INK} strokeWidth="2" />

      {/* Vitals ECG monitor on right */}
      <line x1="262" y1="104" x2="262" y2="168" stroke="#64748b" strokeWidth="3" />
      <rect x="238" y="68" width="48" height="36" rx="5" fill="#0f1d3a" stroke={INK} strokeWidth="2.2" />
      <g className="vv-anim-wave">
        <polyline
          points="243,88 252,88 256,76 261,96 265,82 269,88 281,88"
          fill="none"
          stroke="#4ade80"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Sterile instrument stand on left */}
      <line x1="42" y1="116" x2="42" y2="168" stroke="#64748b" strokeWidth="2.8" />
      <rect x="22" y="112" width="40" height="6" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="1.9" />
      <line x1="28" y1="109" x2="42" y2="109" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'physical therapy / physiotherapy': () => (
    <VocabSvgCanvas bg="#f2faf7">
      <GroundShadow cx={152} cy={166} rx={112} ry={7} opacity={0.1} />

      {/* Parallel rehab bar & therapy plinth */}
      <line x1="52" y1="102" x2="196" y2="102" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <line x1="64" y1="102" x2="64" y2="160" stroke="#64748b" strokeWidth="3.2" />
      <line x1="184" y1="102" x2="184" y2="160" stroke="#64748b" strokeWidth="3.2" />
      <rect x="46" y="158" width="212" height="8" rx="4" fill="#93c5fd" stroke={INK} strokeWidth="2" />

      {/* Patient seated on rehab bench doing guided leg extension */}
      <rect x="74" y="124" width="44" height="10" rx="4" fill="#285bcc" stroke={INK} strokeWidth="2.1" />
      <line x1="84" y1="134" x2="84" y2="158" stroke={INK} strokeWidth="3" />
      <line x1="108" y1="134" x2="108" y2="158" stroke={INK} strokeWidth="3" />

      {/* Patient torso & head */}
      <circle cx="96" cy="70" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 83 66 C 84 54 108 54 109 66 Z" fill="#334155" stroke={INK} strokeWidth="1.9" />
      <path d="M 82 124 L 86 86 L 108 86 L 112 124 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 96 122 L 134 122" stroke="#1e293b" strokeWidth="9" strokeLinecap="round" />

      {/* Animated swinging rehab lower leg + resistance band */}
      <g className="vv-pivot vv-anim-pendulum" style={{ transformOrigin: '134px 122px' }}>
        <line x1="134" y1="122" x2="158" y2="146" stroke={INK} strokeWidth="11.8" strokeLinecap="round" />
        <line x1="134" y1="122" x2="158" y2="146" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
        <ellipse cx="162" cy="148" rx="8" ry="5" fill="#2563eb" stroke={INK} strokeWidth="1.9" />
        <line x1="64" y1="146" x2="156" y2="146" stroke="#16a34a" strokeWidth="3.2" strokeDasharray="6 3" />
      </g>
      <circle cx="134" cy="122" r="5" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
      {/* Range of motion arc */}
      <path d="M 152 108 A 24 24 0 0 1 160 138" fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="4 3" />

      {/* Physiotherapist guiding & encouraging on right */}
      <circle cx="222" cy="68" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 209 65 C 210 52 234 52 235 65 Z" fill="#78350f" stroke={INK} strokeWidth="1.9" />
      <path d="M 204 124 L 208 84 L 236 84 L 240 124 Z" fill="#0d9488" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <MedCross cx={228} cy={96} size={4.2} arm={2.5} fill="#ffffff" />
      <path d="M 212 124 L 210 158 M 232 124 L 234 158" stroke="#1e2f47" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 208 94 L 182 106" stroke={INK} strokeWidth="10.2" strokeLinecap="round" />
      <path d="M 208 94 L 182 106" stroke="#fbd3b4" strokeWidth="6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'prescription': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={172} rx={92} ry={7} opacity={0.1} />

      {/* Official prescription pad */}
      <rect x="66" y="18" width="148" height="152" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <path d="M 66 28 Q 66 18 76 18 L 204 18 Q 214 18 214 28 L 214 46 L 66 46 Z" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      <MedCross cx={86} cy={32} size={6.5} arm={3.8} fill="#ffffff" />
      <line x1="104" y1="29" x2="168" y2="29" stroke="#bfdbfe" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="104" y1="36" x2="148" y2="36" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />

      {/* Geometric Rx symbol drawn purely with vector paths */}
      <path
        d="M 84 60 L 84 86 M 84 60 L 95 60 A 6.5 6.5 0 0 1 95 73 L 84 73 M 92 73 L 106 90 M 95 88 L 107 76"
        fill="none"
        stroke="#285bcc"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Medication lines on pad */}
      {[104, 118, 132].map((ly, i) => (
        <g key={ly}>
          <circle cx="86" cy={ly} r="2.6" fill="#0d9488" />
          <line x1="96" y1={ly} x2={192 - i * 14} y2={ly} stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}

      {/* Stamp & signature squiggle */}
      <circle cx="94" cy="152" r="9.5" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
      <MedCross cx={94} cy={152} size={4.2} arm={2.4} fill="#ef4444" />
      <line x1="126" y1="158" x2="198" y2="158" stroke="#cbd5e1" strokeWidth="1.8" />
      <path d="M 130 154 Q 142 142 148 153 T 168 150 T 190 152" fill="none" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" />

      {/* Doctor's pen resting diagonally */}
      <g transform="rotate(26 226 102)">
        <rect x="220" y="48" width="12" height="96" rx="5" fill="#1e3a8a" stroke={INK} strokeWidth="2.2" />
        <rect x="220" y="76" width="12" height="6" fill="#fbbf24" />
        <line x1="234" y1="56" x2="234" y2="84" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
        <polygon points="221,144 231,144 226,158" fill="#e2e8f0" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </g>
    </VocabSvgCanvas>
  ),

  'stitches': () => (
    <VocabSvgCanvas bg="#fdf6f0">
      <GroundShadow cx={152} cy={162} rx={104} ry={8} opacity={0.09} />

      {/* Close-up skin pad with sutured incision */}
      <rect x="44" y="44" width="216" height="106" rx="34" fill="#fbd3b4" stroke={INK} strokeWidth="2.5" />
      <path d="M 68 138 Q 152 146 236 138" fill="none" stroke="#dfa378" strokeWidth="3" strokeLinecap="round" opacity="0.5" />

      {/* Healing linear incision */}
      <path d="M 80 98 Q 148 95 216 98" fill="none" stroke="#e11d48" strokeWidth="3" strokeLinecap="round" />
      <path d="M 80 98 Q 148 95 216 98" fill="none" stroke="#fda4af" strokeWidth="8" strokeLinecap="round" opacity="0.35" />

      {/* 5 surgical suture loops & tied knots */}
      {[96, 120, 144, 168, 192].map((sx) => (
        <g key={sx}>
          <circle cx={sx} cy="82" r="2.2" fill="#be123c" />
          <circle cx={sx} cy="114" r="2.2" fill="#be123c" />
          <path d={`M ${sx} 82 Q ${sx + 3} 98 ${sx} 114`} fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
          {/* Knot ears */}
          <path d={`M ${sx - 5} 75 L ${sx} 82 L ${sx + 5} 75`} fill="none" stroke="#1e293b" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}

      {/* Curved surgical suture needle & thread at right */}
      <path d="M 210 98 C 210 78 232 82 224 62" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="3 2" />
      <path d="M 224 62 A 16 16 0 1 1 244 82" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      {/* Forceps tip holding needle */}
      <line x1="236" y1="68" x2="270" y2="34" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="240" y1="72" x2="276" y2="42" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'test results': () => (
    <VocabSvgCanvas bg="#f3f8fe">
      <GroundShadow cx={146} cy={170} rx={98} ry={7} opacity={0.09} />

      {/* Lab report clipboard */}
      <rect x="48" y="22" width="144" height="148" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="94" y="14" width="52" height="16" rx="5" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />

      {/* Row 1: Blood marker normal range bar */}
      <path d="M 68 50 C 68 50 62 58 62 62 A 6 6 0 0 0 74 62 C 74 58 68 50 68 50 Z" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
      <rect x="84" y="54" width="76" height="10" rx="5" fill="#e2e8f0" />
      <rect x="106" y="54" width="36" height="10" rx="4" fill="#86efac" />
      <circle cx="124" cy="59" r="5.5" fill="#16a34a" stroke="#ffffff" strokeWidth="1.8" />
      <CheckBadge cx={174} cy={59} r={8} fill="#16a34a" />

      {/* Row 2: Heart/vitals normal range bar */}
      <HeartShape cx={68} cy={95} r={7} fill="#fb7185" stroke={INK} strokeWidth={1.6} />
      <rect x="84" y="90" width="76" height="10" rx="5" fill="#e2e8f0" />
      <rect x="100" y="90" width="40" height="10" rx="4" fill="#93c5fd" />
      <circle cx="118" cy="95" r="5.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.8" />
      <CheckBadge cx={174} cy={95} r={8} fill="#16a34a" />

      {/* Row 3: Mini diagnostic bar chart */}
      <rect x="64" y="136" width="10" height="18" rx="2" fill="#60a5fa" stroke={INK} strokeWidth="1.6" />
      <rect x="80" y="126" width="10" height="28" rx="2" fill="#3b82f6" stroke={INK} strokeWidth="1.6" />
      <rect x="96" y="120" width="10" height="34" rx="2" fill="#16a34a" stroke={INK} strokeWidth="1.6" />
      <line x1="118" y1="132" x2="158" y2="132" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="118" y1="142" x2="148" y2="142" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />

      {/* Diagnostic scan highlight */}
      <line x1="54" y1="96" x2="186" y2="96" stroke="#38bdf8" strokeWidth="2.2" opacity="0.7" className="vv-anim-scan" />

      {/* Large approved results summary badge */}
      <circle cx="226" cy="114" r="34" fill="#dcfce7" stroke={INK} strokeWidth="2.4" />
      <CheckBadge cx={226} cy={114} r={22} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'treatment': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* 3-step progression highlighting the central Treatment intervention */}
      {/* Left: Unwell state */}
      <circle cx="58" cy="102" r="30" fill="#fee2e2" stroke={INK} strokeWidth="2.2" />
      <circle cx="58" cy="96" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <circle cx="53" cy="94" r="1.8" fill={INK} />
      <circle cx="63" cy="94" r="1.8" fill={INK} />
      <path d="M 53 103 Q 58 99 63 103" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <polyline points="46,72 52,78 58,70 64,78 70,72" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      <DirectionArrow x1={93} y1={102} x2={108} y2={102} color="#285bcc" width={3} head={7} />

      {/* Center focal target: Active Treatment */}
      <circle cx="152" cy="102" r="40" fill="none" stroke="#60a5fa" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <circle cx="152" cy="102" r="37" fill="#dbeafe" stroke="#285bcc" strokeWidth="3" />
      {/* Medicine vial + bandage + cross inside central treatment node */}
      <rect x="134" y="88" width="16" height="26" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect x="132" y="83" width="20" height="6" rx="2" fill="#0d9488" stroke={INK} strokeWidth="1.8" />
      <MedCross cx={142} cy={101} size={4.2} arm={2.5} fill="#0d9488" />
      <g transform="rotate(-24 164 106)">
        <rect x="150" y="100" width="28" height="12" rx="6" fill="#f3c69f" stroke={INK} strokeWidth="1.9" />
        <rect x="159" y="101" width="10" height="10" rx="2" fill="#fde8d3" stroke={INK} strokeWidth="1.4" />
      </g>
      <MedCross cx={162} cy={83} size={6} arm={3.6} fill="#285bcc" />
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={152} y1={32} x2={152} y2={56} color="#285bcc" width={3.4} head={8} />
      </g>

      <DirectionArrow x1={196} y1={102} x2={211} y2={102} color="#16a34a" width={3} head={7} />

      {/* Right: Healthy state */}
      <circle cx="246" cy="102" r="30" fill="#dcfce7" stroke={INK} strokeWidth="2.2" />
      <circle cx="246" cy="98" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <circle cx="241" cy="96" r="1.8" fill={INK} />
      <circle cx="251" cy="96" r="1.8" fill={INK} />
      <path d="M 241 102 Q 246 107 251 102" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <CheckBadge cx={264} cy={78} r={9} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'vaccine': () => (
    <VocabSvgCanvas bg="#f2f9ff">
      <GroundShadow cx={128} cy={166} rx={78} ry={7} opacity={0.09} />

      {/* Floating virus particles deflected on left */}
      <g className="vv-box vv-anim-float">
        <circle cx="50" cy="64" r="11" fill="#fca5a5" stroke="#dc2626" strokeWidth="2" />
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180
          return (
            <line
              key={deg}
              x1={50 + Math.cos(rad) * 11}
              y1={64 + Math.sin(rad) * 11}
              x2={50 + Math.cos(rad) * 16}
              y2={64 + Math.sin(rad) * 16}
              stroke="#dc2626"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          )
        })}
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="44" cy="118" r="8" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.8" />
      </g>

      {/* Glass vaccine vial */}
      <rect x="96" y="54" width="26" height="12" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <rect x="94" y="48" width="30" height="8" rx="3" fill="#7c3aed" stroke={INK} strokeWidth="2" />
      <rect x="86" y="66" width="46" height="90" rx="10" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <path d="M 88 104 L 130 104 L 130 146 A 8 8 0 0 1 88 146 Z" fill="#99f6e4" />
      <rect x="92" y="84" width="34" height="36" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
      <MedCross cx={109} cy={102} size={6.5} arm={3.8} fill="#0d9488" />

      {/* Upright vaccine dose syringe */}
      <line x1="156" y1="30" x2="156" y2="56" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="151" y="56" width="10" height="8" rx="2" fill="#0d9488" stroke={INK} strokeWidth="1.9" />
      <rect x="145" y="64" width="22" height="62" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <rect x="147" y="84" width="18" height="38" fill="#5eead4" />
      <rect x="140" y="124" width="32" height="5" rx="2.5" fill="#e2e8f0" stroke={INK} strokeWidth="1.9" />
      <rect x="153" y="129" width="6" height="24" fill="#cbd5e1" stroke={INK} strokeWidth="1.8" />
      <rect x="146" y="152" width="20" height="6" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="1.9" />

      {/* Glowing protective immunity shield on right */}
      <circle cx="224" cy="98" r="44" fill="none" stroke="#38bdf8" strokeWidth="2.2" className="vv-box vv-anim-pulse-ring" />
      <path
        d="M 224 44 L 264 58 L 264 98 C 264 128 245 146 224 156 C 203 146 184 128 184 98 L 184 58 Z"
        fill="#dbeafe"
        stroke="#2563eb"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <CheckBadge cx={224} cy={98} r={17} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 2: Medicine and medication (14 terms)
     ======================================================================== */

  'antiseptic': () => (
    <VocabSvgCanvas bg="#f4faf8">
      <GroundShadow cx={92} cy={164} rx={44} ry={6} opacity={0.1} />

      {/* Amber antiseptic bottle on left */}
      <rect x="76" y="28" width="28" height="16" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <polygon points="84,18 96,18 99,28 81,28" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <rect x="58" y="44" width="64" height="114" rx="14" fill="#b45309" stroke={INK} strokeWidth="2.5" />
      <path d="M 66 56 L 66 144" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
      <rect x="66" y="74" width="48" height="54" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
      <MedCross cx={90} cy={94} size={7.5} arm={4.4} fill="#0d9488" />
      <path d="M 90 108 C 90 108 85 115 85 118 A 5 5 0 0 0 95 118 C 95 115 90 108 90 108 Z" fill="#f59e0b" />

      {/* Dropper applying antiseptic drops onto skin patch */}
      <path d="M 188 30 L 204 30 L 201 56 L 191 56 Z" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="196" cy="26" rx="11" ry="8" fill="#0d9488" stroke={INK} strokeWidth="2.1" />
      <path
        d="M 196 62 C 196 62 190 71 190 75 A 6 6 0 0 0 202 75 C 202 71 196 62 196 62 Z"
        fill="#f59e0b"
        stroke={INK}
        strokeWidth="1.6"
        className="vv-anim-drip"
      />

      {/* Skin patch sanitized with clean sparkles */}
      <rect x="146" y="116" width="112" height="40" rx="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="202" cy="134" rx="22" ry="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.8" />
      <StarFourPoint cx={166} cy={98} r={8} fill="#2dd4bf" className="vv-anim-twinkle" />
      <StarFourPoint cx={234} cy={92} r={9} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <StarFourPoint cx={246} cy={112} r={6.5} fill="#2dd4bf" className="vv-anim-twinkle-3" />
    </VocabSvgCanvas>
  ),

  'antiseptic wipes': () => (
    <VocabSvgCanvas bg="#f2f9fc">
      <GroundShadow cx={152} cy={165} rx={104} ry={7} opacity={0.09} />

      {/* Foil tear-open sachet packet */}
      <rect x="46" y="46" width="102" height="108" rx="8" fill="#dbeafe" stroke={INK} strokeWidth="2.4" />
      <rect x="52" y="52" width="90" height="96" rx="4" fill="none" stroke="#93c5fd" strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x="64" y="84" width="66" height="46" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <MedCross cx={97} cy={104} size={8} arm={4.6} fill="#0d9488" />
      <line x1="78" y1="120" x2="116" y2="120" stroke="#0d9488" strokeWidth="2.4" strokeLinecap="round" />

      {/* Moist textured white antiseptic wipe pulled halfway out */}
      <g transform="rotate(10 186 86)">
        <rect x="132" y="36" width="104" height="92" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        {/* Waffle emboss texture dots */}
        {[52, 68, 84, 100, 114].map((wy) =>
          [148, 168, 188, 208, 222].map((wx) => (
            <circle key={`${wx}-${wy}`} cx={wx} cy={wy} r="1.5" fill="#bae6fd" />
          )),
        )}
        <path d="M 212 36 L 236 60 L 212 60 Z" fill="#e0f2fe" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      </g>

      {/* Torn foil packet flap overlapping */}
      <polygon points="118,46 148,46 148,74" fill="#93c5fd" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />

      {/* Sanitizing droplets & sparkles */}
      <path d="M 254 114 C 254 114 249 122 249 125 A 5 5 0 0 0 259 125 C 259 122 254 114 254 114 Z" fill="#38bdf8" stroke={INK} strokeWidth="1.6" />
      <StarFourPoint cx={256} cy={58} r={8.5} fill="#2dd4bf" className="vv-anim-twinkle" />
      <StarFourPoint cx={268} cy={84} r={6.5} fill="#60a5fa" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'inhaler': () => (
    <VocabSvgCanvas bg="#eef7ff">
      <GroundShadow cx={128} cy={164} rx={68} ry={7} opacity={0.1} />

      {/* Pressurized metal canister at top */}
      <g className="vv-box vv-anim-bounce">
        <rect x="92" y="26" width="38" height="32" rx="6" fill="#cbd5e1" stroke={INK} strokeWidth="2.3" />
        <line x1="100" y1="32" x2="100" y2="52" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Classic blue L-shaped metered-dose inhaler body */}
      <path
        d="M 84 52 L 138 52 Q 142 52 142 58 L 140 104 L 180 108 Q 186 109 186 116 L 186 144 Q 186 150 180 150 L 96 150 Q 84 150 84 136 Z"
        fill="#2563eb"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 94 64 L 94 134" stroke="#60a5fa" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
      {/* Mouthpiece opening */}
      <ellipse cx="186" cy="129" rx="5" ry="19" fill="#1e3a8a" stroke={INK} strokeWidth="2.2" />

      {/* Detached protective mouthpiece cap on left */}
      <rect x="44" y="128" width="26" height="24" rx="5" fill="#1d4ed8" stroke={INK} strokeWidth="2.2" />

      {/* Fine aerosol mist spray cloud */}
      <g className="vv-box vv-anim-slide-right">
        <path d="M 194 124 L 246 102" stroke="#7dd3fc" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 5" />
        <path d="M 196 129 L 256 129" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="5 5" />
        <path d="M 194 134 L 246 154" stroke="#7dd3fc" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 5" />
        <circle cx="244" cy="114" r="9" fill="#bae6fd" opacity="0.7" />
        <circle cx="258" cy="128" r="12" fill="#e0f2fe" opacity="0.85" />
        <circle cx="242" cy="142" r="8" fill="#bae6fd" opacity="0.7" />
      </g>
    </VocabSvgCanvas>
  ),

  'medication / medicine (healthcare)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={166} rx={118} ry={8} opacity={0.1} />
      <rect x="34" y="146" width="236" height="14" rx="7" fill="#dbeafe" stroke={INK} strokeWidth="2.2" />

      {/* 1. Amber liquid syrup bottle */}
      <rect x="58" y="42" width="22" height="12" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect x="46" y="54" width="46" height="92" rx="10" fill="#b45309" stroke={INK} strokeWidth="2.3" />
      <rect x="52" y="78" width="34" height="44" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
      <MedCross cx={69} cy={100} size={6} arm={3.6} fill="#ef4444" />

      {/* 2. Orange prescription pill vial */}
      <rect x="104" y="58" width="48" height="12" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <rect x="108" y="70" width="40" height="76" rx="6" fill="#f97316" stroke={INK} strokeWidth="2.3" />
      <rect x="113" y="88" width="30" height="38" rx="3" fill="#ffffff" />
      <line x1="118" y1="98" x2="138" y2="98" stroke="#285bcc" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="118" y1="108" x2="134" y2="108" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

      {/* 3. Foil blister pack of capsules */}
      <g transform="rotate(8 190 98)">
        <rect x="164" y="52" width="52" height="92" rx="8" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
        {[68, 96, 124].map((by) =>
          [178, 202].map((bx) => (
            <ellipse key={`${bx}-${by}`} cx={bx} cy={by} rx="7" ry="10" fill="#3b82f6" stroke={INK} strokeWidth="1.6" />
          )),
        )}
      </g>

      {/* 4. Topical cream tube + loose capsule */}
      <polygon points="230,74 256,74 251,136 235,136" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="229" y="70" width="28" height="7" rx="2" fill="#0d9488" stroke={INK} strokeWidth="1.9" />
      <rect x="237" y="136" width="12" height="10" rx="2" fill="#0d9488" stroke={INK} strokeWidth="1.9" />
      <MedCross cx={243} cy={98} size={5} arm={3} fill="#0d9488" />
    </VocabSvgCanvas>
  ),

  'medication': () => (
    <VocabSvgCanvas bg="#f5f7fc">
      <GroundShadow cx={152} cy={165} rx={114} ry={7} opacity={0.1} />

      {/* Glass of water on back-left */}
      <polygon points="48,46 86,46 82,94 52,94" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="50,62 84,62 81,92 53,92" fill="#93c5fd" />

      {/* Prescription bottle on back-right */}
      <rect x="210" y="34" width="48" height="12" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <rect x="214" y="46" width="40" height="96" rx="6" fill="#f97316" stroke={INK} strokeWidth="2.3" />
      <rect x="220" y="64" width="28" height="44" rx="3" fill="#ffffff" />
      <MedCross cx={234} cy={80} size={5.5} arm={3.2} fill="#285bcc" />
      <line x1="224" y1="96" x2="244" y2="96" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

      {/* 7-compartment daily medication pill organizer box */}
      <rect x="34" y="102" width="210" height="52" rx="10" fill="#dbeafe" stroke={INK} strokeWidth="2.5" />
      {Array.from({ length: 7 }, (_, i) => {
        const sx = 34 + i * 30
        const isOpen = i === 2
        return (
          <g key={i}>
            {i > 0 && <line x1={sx} y1="102" x2={sx} y2="154" stroke={INK} strokeWidth="2" />}
            {isOpen ? (
              <g>
                {/* Open flip lid */}
                <rect x={sx + 1} y="68" width="28" height="34" rx="6" fill="#eff6ff" stroke={INK} strokeWidth="2.1" />
                <rect x={sx + 2} y="104" width="26" height="48" fill="#bfdbfe" />
                {/* Visible scheduled pills inside open day slot */}
                <ellipse cx={sx + 11} cy="124" rx="5" ry="9" transform={`rotate(-20 ${sx + 11} 124)`} fill="#ef4444" stroke={INK} strokeWidth="1.6" />
                <circle cx={sx + 20} cy="138" r="5.5" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
              </g>
            ) : (
              <g>
                <circle cx={sx + 15} cy="116" r="3.5" fill="#285bcc" opacity="0.65" />
                <ellipse cx={sx + 15} cy="136" rx="7" ry="4" fill="#60a5fa" opacity="0.45" />
              </g>
            )}
          </g>
        )
      })}
    </VocabSvgCanvas>
  ),

  'medicine': () => (
    <VocabSvgCanvas bg="#f6f8fc">
      <GroundShadow cx={96} cy={164} rx={48} ry={7} opacity={0.1} />

      {/* Classic apothecary liquid medicine bottle */}
      <rect x="78" y="22" width="32" height="16" rx="4" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      {[84, 90, 96, 102].map((rx) => (
        <line key={rx} x1={rx} y1="24" x2={rx} y2="36" stroke="#cbd5e1" strokeWidth="1.6" />
      ))}
      <rect x="58" y="38" width="72" height="120" rx="16" fill="#92400e" stroke={INK} strokeWidth="2.5" />
      <path d="M 68 52 L 68 144" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" opacity="0.5" />
      <rect x="68" y="70" width="52" height="60" rx="6" fill="#fefce8" stroke={INK} strokeWidth="2" />
      <MedCross cx={94} cy={93} size={9} arm={5.2} fill="#ef4444" />
      <line x1="78" y1="114" x2="110" y2="114" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Falling ruby syrup drop into medicine spoon */}
      <path
        d="M 192 68 C 192 68 186 78 186 82 A 6 6 0 0 0 198 82 C 198 78 192 68 192 68 Z"
        fill="#e11d48"
        stroke={INK}
        strokeWidth="1.8"
        className="vv-anim-drip"
      />

      {/* Medicine spoon filled with ruby syrup */}
      <path d="M 218 118 L 274 108 L 276 115 L 218 124 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 160 118 Q 190 144 222 118 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <ellipse cx="191" cy="118" rx="31" ry="8" fill="#fda4af" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="191" cy="118" rx="25" ry="5.5" fill="#e11d48" />
    </VocabSvgCanvas>
  ),

  'ointment': () => (
    <VocabSvgCanvas bg="#f3f9fb">
      <GroundShadow cx={158} cy={164} rx={98} ry={7} opacity={0.09} />

      {/* Squeezable topical ointment tube */}
      <g transform="rotate(-20 124 88)">
        <rect x="48" y="64" width="10" height="48" rx="2" fill="#94a3b8" stroke={INK} strokeWidth="2.1" />
        <polygon points="58,64 166,70 166,106 58,112" fill="#ffffff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="86" y="67" width="44" height="42" fill="#0d9488" />
        <MedCross cx={108} cy={88} size={7.5} arm={4.4} fill="#ffffff" />
        <polygon points="166,72 182,82 182,94 166,104" fill="#cbd5e1" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <rect x="182" y="84" width="12" height="8" rx="2" fill="#ffffff" stroke={INK} strokeWidth="2" />
      </g>

      {/* Detached teal screw cap */}
      <rect x="68" y="140" width="22" height="16" rx="4" fill="#0d9488" stroke={INK} strokeWidth="2.1" />

      {/* Skin patch with smooth pearlescent cream ribbon (INK outline FIRST) */}
      <ellipse cx="218" cy="134" rx="44" ry="22" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <path
        d="M 192 66 C 216 68 222 96 204 112 C 192 122 232 132 238 118 C 242 108 216 106 218 128"
        fill="none"
        stroke={INK}
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M 192 66 C 216 68 222 96 204 112 C 192 122 232 132 238 118 C 242 108 216 106 218 128"
        fill="none"
        stroke="#ffffff"
        strokeWidth="11.4"
        strokeLinecap="round"
      />
      <StarFourPoint cx={246} cy={82} r={8.5} fill="#2dd4bf" className="vv-anim-twinkle" />
    </VocabSvgCanvas>
  ),

  'painkillers': () => (
    <VocabSvgCanvas bg="#f6f6fc">
      {/* Two bold two-tone painkiller capsules on left */}
      <g transform="rotate(-28 76 78)">
        <rect x="46" y="64" width="60" height="26" rx="13" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <path d="M 59 64 L 76 64 L 76 90 L 59 90 A 13 13 0 0 1 59 64 Z" fill="#ef4444" />
        <rect x="46" y="64" width="60" height="26" rx="13" fill="none" stroke={INK} strokeWidth="2.4" />
        <line x1="56" y1="70" x2="94" y2="70" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      </g>
      <g transform="rotate(16 86 126)">
        <rect x="58" y="114" width="56" height="24" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <path d="M 70 114 L 86 114 L 86 138 L 70 138 A 12 12 0 0 1 70 114 Z" fill="#2563eb" />
        <rect x="58" y="114" width="56" height="24" rx="12" fill="none" stroke={INK} strokeWidth="2.4" />
      </g>

      {/* Cooling relief wave blocking sharp pain lightning */}
      <DirectionArrow x1={124} y1={98} x2={164} y2={98} color="#0284c7" width={3.4} head={8} />
      <path d="M 176 52 A 48 48 0 0 1 176 144" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="176" cy="98" r="32" fill="none" stroke="#7dd3fc" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />

      {/* Shoulder/head silhouette with extinguished pain bolts */}
      <path d="M 192 162 C 194 128 210 116 232 116 C 254 116 268 128 270 162 Z" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <circle cx="232" cy="84" r="22" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <circle cx="218" cy="76" r="10" fill="#fca5a5" opacity="0.6" />
      {/* Blocked red pain lightning */}
      <polyline points="196,52 208,64 201,67 213,76" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="195" y1="72" x2="213" y2="54" stroke="#0284c7" strokeWidth="2.8" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'pain reliever': () => (
    <VocabSvgCanvas bg="#f2faf8">
      <GroundShadow cx={112} cy={164} rx={52} ry={7} opacity={0.09} />

      {/* OTC Pain Reliever caplet bottle */}
      <rect x="84" y="24" width="52" height="16" rx="5" fill="#0284c7" stroke={INK} strokeWidth="2.2" />
      <rect x="74" y="40" width="72" height="118" rx="14" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <rect x="80" y="66" width="60" height="64" rx="6" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.8" />
      <path d="M 86 106 Q 100 94 110 104 T 134 102" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
      <MedCross cx={110} cy={84} size={7} arm={4.2} fill="#0d9488" />

      {/* Smooth oval coated caplets in foreground */}
      <g transform="rotate(-14 188 140)">
        <rect x="168" y="131" width="40" height="18" rx="9" fill="#38bdf8" stroke={INK} strokeWidth="2.2" />
        <line x1="188" y1="132" x2="188" y2="148" stroke={INK} strokeWidth="1.6" />
      </g>
      <g transform="rotate(18 232 146)">
        <rect x="212" y="137" width="40" height="18" rx="9" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
        <line x1="232" y1="138" x2="232" y2="154" stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Ache -> Soothing relief visual transition */}
      <circle cx="178" cy="74" r="15" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
      <polyline points="170,74 175,68 180,80 186,72" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <DirectionArrow x1={198} y1={74} x2={214} y2={74} color="#0d9488" width={2.8} head={6.5} />
      <g className="vv-box vv-anim-float">
        <circle cx="240" cy="74" r="20" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2.3" />
        <path d="M 232 76 Q 240 84 248 76" fill="none" stroke="#0f766e" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="234" cy="69" r="2" fill="#0f766e" />
        <circle cx="246" cy="69" r="2" fill="#0f766e" />
      </g>
    </VocabSvgCanvas>
  ),

  'pill / pills (tablets)': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={156} cy={164} rx={104} ry={8} opacity={0.09} />

      {/* Push-through metallic foil blister pack */}
      <g transform="rotate(-10 118 90)">
        <rect x="52" y="32" width="132" height="114" rx="14" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
        <line x1="118" y1="38" x2="118" y2="140" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 4" />
        {[54, 89, 124].map((by, rIdx) =>
          [85, 151].map((bx, cIdx) => {
            const popped = rIdx === 2 && cIdx === 1
            return popped ? (
              <g key={`${bx}-${by}`}>
                <ellipse cx={bx} cy={by} rx="18" ry="10" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" strokeDasharray="4 2" />
                <path d={`M ${bx - 10} ${by - 3} L ${bx + 8} ${by + 4}`} stroke="#64748b" strokeWidth="1.8" />
              </g>
            ) : (
              <g key={`${bx}-${by}`}>
                <ellipse cx={bx} cy={by} rx="19" ry="11" fill="#ffffff" stroke={INK} strokeWidth="2" />
                <path d={`M ${bx} ${by - 11} L ${bx + 8} ${by - 11} A 11 11 0 0 1 ${bx + 8} ${by + 11} L ${bx} ${by + 11} Z`} fill={rIdx % 2 === 0 ? '#ef4444' : '#3b82f6'} />
                <ellipse cx={bx} cy={by} rx="19" ry="11" fill="none" stroke={INK} strokeWidth="2" />
              </g>
            )
          }),
        )}
      </g>

      {/* Loose pills & tablets in foreground right */}
      <g transform="rotate(24 218 104)">
        <rect x="194" y="92" width="48" height="22" rx="11" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
        <path d="M 205 92 L 218 92 L 218 114 L 205 114 A 11 11 0 0 1 205 92 Z" fill="#f59e0b" />
        <rect x="194" y="92" width="48" height="22" rx="11" fill="none" stroke={INK} strokeWidth="2.3" />
      </g>
      <circle cx="204" cy="144" r="15" fill="#fbcfe8" stroke={INK} strokeWidth="2.2" />
      <line x1="193" y1="144" x2="215" y2="144" stroke="#ec4899" strokeWidth="2" />
      <circle cx="244" cy="142" r="14" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
      <line x1="234" y1="142" x2="254" y2="142" stroke="#0284c7" strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'tablet': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <GroundShadow cx={136} cy={156} rx={88} ry={9} opacity={0.1} />

      {/* Magnified 3D scored round medicinal tablet */}
      <path
        d="M 70 90 L 70 108 A 56 38 0 0 0 182 108 L 182 90 Z"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="126" cy="90" rx="56" ry="38" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="126" cy="90" rx="46" ry="30" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.8" />
      {/* Central bisecting score groove */}
      <line x1="74" y1="90" x2="178" y2="90" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="72" y1="90" x2="180" y2="90" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Cleanly snapped half-tablet beside it */}
      <path
        d="M 198 118 L 258 104 A 32 22 0 0 1 198 118 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <polygon points="198,118 258,104 258,116 198,130" fill="#dbeafe" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    </VocabSvgCanvas>
  ),

  'dose': () => (
    <VocabSvgCanvas bg="#f3f8fe">
      <GroundShadow cx={142} cy={164} rx={84} ry={7} opacity={0.09} />

      {/* Exact focal arrow pointing to the measured meniscus line */}
      <DirectionArrow x1={40} y1={96} x2={84} y2={96} color="#ef4444" width={3.4} head={8} />

      {/* Graduated clear medicine dosing cup */}
      <polygon
        points="88,40 176,40 164,152 100,152"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Exact liquid level at middle mark */}
      <polygon points="95,96 169,96 162,150 102,150" fill="#60a5fa" />
      <ellipse cx="132" cy="96" rx="37" ry="6" fill="#93c5fd" stroke="#2563eb" strokeWidth="1.8" />
      <ellipse cx="132" cy="40" rx="44" ry="7" fill="#eff6ff" stroke={INK} strokeWidth="2.3" />

      {/* Graduation tick marks + numeric mL cues */}
      <line x1="112" y1="68" x2="132" y2="68" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <text x="142" y="72" fill={INK} fontSize="10" fontWeight="700">15</text>
      <line x1="108" y1="96" x2="134" y2="96" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <text x="144" y="100" fill="#1e2f47" fontSize="11" fontWeight="800">10</text>
      <line x1="114" y1="124" x2="132" y2="124" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <text x="142" y="128" fill={INK} fontSize="10" fontWeight="700">5</text>

      {/* Single-dose 2-pill tray on right */}
      <ellipse cx="230" cy="134" rx="36" ry="18" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <circle cx="218" cy="132" r="9" fill="#fde68a" stroke={INK} strokeWidth="2" />
      <circle cx="242" cy="132" r="9" fill="#fde68a" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'side effect': () => (
    <VocabSvgCanvas bg="#f7f7fc">
      {/* Pill on left splitting into Main Effect (top) vs Side Effect (bottom focal) */}
      <g transform="rotate(-24 58 96)">
        <rect x="30" y="83" width="56" height="26" rx="13" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
        <path d="M 43 83 L 58 83 L 58 109 L 43 109 A 13 13 0 0 1 43 83 Z" fill="#2563eb" />
        <rect x="30" y="83" width="56" height="26" rx="13" fill="none" stroke={INK} strokeWidth="2.4" />
      </g>

      {/* Top branch: Intended therapeutic outcome */}
      <path d="M 92 88 Q 126 52 162 52" fill="none" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" />
      <polygon points="168,52 158,47 158,57" fill="#16a34a" />
      <circle cx="198" cy="52" r="20" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <HeartShape cx={198} cy={52} r={10} fill="#16a34a" stroke={INK} strokeWidth={1.8} />

      {/* Bottom focal branch: Unintended Side Effect */}
      <path d="M 92 104 Q 126 134 162 134" fill="none" stroke="#f59e0b" strokeWidth="3.4" strokeLinecap="round" />
      <polygon points="170,134 158,128 158,140" fill="#f59e0b" />

      {/* Warning triangle (!) */}
      <polygon points="134,104 148,128 120,128" fill="#fef08a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <text x="134" y="125" textAnchor="middle" fill={INK} fontSize="13" fontWeight="800">!</text>

      {/* Highlighted dizzy/nauseous reaction */}
      <circle cx="226" cy="130" r="38" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.8" />
      <circle cx="226" cy="136" r="20" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <circle cx="218" cy="133" r="3.5" fill="none" stroke={INK} strokeWidth="1.8" />
      <circle cx="234" cy="133" r="3.5" fill="none" stroke={INK} strokeWidth="1.8" />
      <path d="M 217 145 Q 222 141 226 145 T 235 145" fill="none" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
      {/* Orbiting dizziness stars */}
      <ellipse cx="226" cy="108" rx="22" ry="6" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
      <g className="vv-pivot vv-anim-spin" style={{ transformOrigin: '226px 108px' }}>
        <StarFourPoint cx={204} cy={108} r={6} fill="#f59e0b" />
        <StarFourPoint cx={248} cy={108} r={6} fill="#ef4444" />
      </g>
    </VocabSvgCanvas>
  ),

  'allergy': () => (
    <VocabSvgCanvas bg="#fef9f3">
      {/* Floating golden pollen & dust allergens */}
      <g className="vv-box vv-anim-float">
        <circle cx="52" cy="56" r="10" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
        {[0, 72, 144, 216, 288].map((deg) => {
          const r = (deg * Math.PI) / 180
          return <circle key={deg} cx={52 + Math.cos(r) * 12} cy={56 + Math.sin(r) * 12} r="2.2" fill="#f59e0b" />
        })}
      </g>
      <g className="vv-box vv-anim-float-delay">
        <circle cx="76" cy="96" r="7.5" fill="#fde047" stroke="#ca8a04" strokeWidth="1.8" />
        <circle cx="44" cy="126" r="6.5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.8" />
      </g>

      {/* Sneezing person with red nose & tissue */}
      <path d="M 118 164 C 122 132 140 120 166 120 C 192 120 208 132 212 164 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.3" />
      <circle cx="164" cy="84" r="26" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 140 74 C 142 52 186 52 190 76 C 180 64 152 64 140 74 Z" fill="#475569" stroke={INK} strokeWidth="2.1" />
      {/* Squeezed eye & reddened allergic nose */}
      <path d="M 150 80 L 158 84 L 150 88" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="137" cy="88" r="6.5" fill="#f87171" stroke={INK} strokeWidth="2" />
      {/* Sneeze spray + white tissue */}
      <g className="vv-anim-steam">
        <line x1="124" y1="92" x2="108" y2="88" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="124" y1="98" x2="106" y2="102" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Connected sleeve, hand & white tissue */}
      <path d="M 128 148 L 122 119" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
      <path d="M 128 148 L 122 119" fill="none" stroke="#3b82f6" strokeWidth="9.5" strokeLinecap="round" />
      <polygon points="116,102 136,96 132,122 110,116" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="122" cy="117" r="6" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

      {/* Forearm hives/rash inset on right */}
      <rect x="210" y="96" width="68" height="54" rx="22" fill="#fbd3b4" stroke="#ef4444" strokeWidth="2.3" />
      <circle cx="244" cy="123" r="18" fill="none" stroke="#fca5a5" strokeWidth="2" className="vv-box vv-anim-pulse-ring" />
      {[
        [232, 116],
        [248, 114],
        [240, 128],
        [256, 128],
        [228, 132],
      ].map(([hx, hy], idx) => (
        <circle key={idx} cx={hx} cy={hy} r="3.4" fill="#ef4444" />
      ))}
      <polygon points="246,36 262,64 230,64" fill="#fef08a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <text x="246" y="59" textAnchor="middle" fill={INK} fontSize="15" fontWeight="800">!</text>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 3: First aid and medical equipment (13 terms)
     ======================================================================== */

  'adhesive bandage': () => (
    <VocabSvgCanvas bg="#f7f8fc">
      <GroundShadow cx={154} cy={156} rx={88} ry={8} opacity={0.09} />

      {/* Secondary crossed strip underneath */}
      <g transform="rotate(28 152 96)">
        <rect x="74" y="72" width="156" height="48" rx="24" fill="#e9b58a" stroke={INK} strokeWidth="2.3" />
      </g>

      {/* Primary detailed tan adhesive bandage strip */}
      <g transform="rotate(-24 152 96)">
        <rect x="60" y="68" width="184" height="56" rx="28" fill="#f3c69f" stroke={INK} strokeWidth="2.5" />
        {/* Raised central sterile gauze cushion */}
        <rect x="124" y="75" width="56" height="42" rx="9" fill="#fde8d3" stroke={INK} strokeWidth="2" />
        <rect x="130" y="81" width="44" height="30" rx="5" fill="none" stroke="#c28e62" strokeWidth="1.5" strokeDasharray="3 3" />
        {/* Breathable perforation dots on both wings */}
        {[78, 92, 106, 198, 212, 226].map((dx) =>
          [82, 96, 110].map((dy) => (
            <circle key={`${dx}-${dy}`} cx={dx} cy={dy} r="1.8" fill="#b47b4c" />
          )),
        )}
      </g>
    </VocabSvgCanvas>
  ),

  'adhesive tape': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={158} rx={98} ry={8} opacity={0.1} />

      {/* Unrolling white surgical tape strip with zigzag torn edge */}
      <path
        d="M 108 144 L 254 128 L 249 120 L 255 112 L 248 104 L 254 96 L 132 108 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Micropore tape texture lines */}
      {[156, 180, 204, 228].map((tx) => (
        <line key={tx} x1={tx} y1="106" x2={tx - 4} y2="138" stroke="#dbeafe" strokeWidth="1.6" />
      ))}

      {/* 3D Cylinder perspective of surgical adhesive tape spool */}
      <ellipse cx="122" cy="96" rx="46" ry="48" fill="#dbeafe" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="104" cy="96" rx="46" ry="48" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="104" cy="96" rx="36" ry="38" fill="none" stroke="#cbd5e1" strokeWidth="1.6" />
      {/* Inner blue plastic spool core */}
      <ellipse cx="104" cy="96" rx="22" ry="24" fill="#285bcc" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="104" cy="96" rx="14" ry="16" fill="#f4f8fd" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'bandage': () => (
    <VocabSvgCanvas bg="#f5f8fc">
      <GroundShadow cx={156} cy={160} rx={104} ry={7} opacity={0.09} />

      {/* Forearm being wrapped */}
      <path d="M 32 82 L 194 86 Q 208 88 208 102 Q 208 116 194 118 L 32 122 Z" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />

      {/* Overlapping elastic woven gauze wraps around forearm */}
      <polygon points="78,76 108,76 100,126 70,126" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="98,76 130,76 122,126 90,126" fill="#f8fafc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="118,76 150,76 142,126 110,126" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="138,76 168,76 160,126 130,126" fill="#f1f5f9" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Metal bandage clasp */}
      <rect x="116" y="94" width="16" height="10" rx="3" fill="#e9b58a" stroke={INK} strokeWidth="1.8" />

      {/* Taut unrolling gauze band + cylindrical gauze roll on right */}
      <polygon points="154,124 226,138 226,104 162,92" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="214" y="96" width="44" height="48" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="236" cy="96" rx="22" ry="9" fill="#e2ecf9" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="236" cy="96" rx="10" ry="4" fill="#94a3b8" stroke={INK} strokeWidth="1.6" />
    </VocabSvgCanvas>
  ),

  'cotton pads': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={154} cy={158} rx={104} ry={8} opacity={0.09} />

      {/* Neat vertical stack of 5 flat embossed circular cotton pads */}
      {[128, 114, 100, 86, 72].map((cy, idx) => (
        <g key={cy}>
          <path d={`M 62 ${cy} L 62 ${cy + 10} A 48 16 0 0 0 158 ${cy + 10} L 158 ${cy} Z`} fill="#e2ecf9" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="110" cy={cy} rx="48" ry="16" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
          {idx === 4 && (
            <ellipse cx="110" cy={cy} rx="38" ry="11" fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="3 3" />
          )}
        </g>
      ))}

      {/* Two individual flat round quilted pads fanned in front */}
      <ellipse cx="198" cy="116" rx="38" ry="22" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="198" cy="116" rx="30" ry="16" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="3 3" />

      <ellipse cx="226" cy="138" rx="38" ry="22" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="226" cy="138" rx="30" ry="16" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="3 3" />
    </VocabSvgCanvas>
  ),

  'cotton wool': () => (
    <VocabSvgCanvas bg="#eef5fc">
      <GroundShadow cx={156} cy={162} rx={106} ry={8} opacity={0.1} />

      {/* Open blue apothecary cotton wool bag on left */}
      <path
        d="M 46 68 C 52 54 68 48 84 54 C 98 46 116 52 122 68 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
      />
      <rect x="44" y="68" width="80" height="86" rx="10" fill="#285bcc" stroke={INK} strokeWidth="2.4" />
      <rect x="54" y="88" width="60" height="44" rx="6" fill="#ffffff" />
      <MedCross cx={84} cy={110} size={7.5} arm={4.4} fill="#285bcc" />

      {/* Fluffy cloud-like loose cotton wool puffs on right */}
      {[
        [192, 92, 1.05],
        [162, 130, 0.92],
        [224, 128, 0.98],
      ].map(([cx, cy, sc], idx) => (
        <g key={idx} transform={`translate(${cx} ${cy}) scale(${sc})`}>
          <path
            d="M -28 8 C -36 -4 -26 -20 -12 -18 C -6 -28 12 -28 18 -16 C 32 -16 38 0 28 10 C 32 22 18 28 6 24 C -6 30 -24 24 -28 8 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M -14 -4 Q -4 -12 8 -6" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          <path d="M -8 12 Q 6 18 16 10" fill="none" stroke="#dbeafe" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
    </VocabSvgCanvas>
  ),

  'first aid kit': () => (
    <VocabSvgCanvas bg="#f5f8fc">
      <GroundShadow cx={152} cy={166} rx={96} ry={8} opacity={0.12} />

      {/* Molded carry handle & latches */}
      <path
        d="M 118 52 L 118 34 Q 118 24 128 24 L 176 24 Q 186 24 186 34 L 186 52"
        fill="none"
        stroke={INK}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 118 52 L 118 34 Q 118 24 128 24 L 176 24 Q 186 24 186 34 L 186 52"
        fill="none"
        stroke="#475569"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Iconic red hard-shell first aid box */}
      <rect x="66" y="48" width="172" height="112" rx="18" fill="#ef4444" stroke={INK} strokeWidth="2.6" />
      <path d="M 66 138 Q 66 160 84 160 L 220 160 Q 238 160 238 138 Z" fill="#dc2626" opacity="0.55" />
      <line x1="66" y1="68" x2="238" y2="68" stroke={INK} strokeWidth="2" />
      <path d="M 80 58 L 122 58" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" />

      {/* Metallic snap latches */}
      <rect x="94" y="60" width="16" height="16" rx="3" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
      <rect x="194" y="60" width="16" height="16" rx="3" fill="#e2e8f0" stroke={INK} strokeWidth="2" />

      {/* Crisp white emblem + bold red cross */}
      <circle cx="152" cy="112" r="31" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <MedCross cx={152} cy={112} size={17} arm={10} fill="#ef4444" />
    </VocabSvgCanvas>
  ),

  'safety pin': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={160} rx={94} ry={7} opacity={0.09} />

      {/* Closed large metallic safety pin */}
      <g transform="rotate(-20 144 82)">
        {/* Spring coil loop on left */}
        <circle cx="66" cy="82" r="14" fill="none" stroke={INK} strokeWidth="6.5" />
        <circle cx="66" cy="82" r="14" fill="none" stroke="#cbd5e1" strokeWidth="3" />
        {/* Upper & lower stainless wire shafts */}
        <line x1="76" y1="70" x2="206" y2="73" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        <line x1="76" y1="70" x2="206" y2="73" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="76" y1="94" x2="206" y2="91" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        <line x1="76" y1="94" x2="206" y2="91" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        {/* Clasp head cap on right */}
        <path d="M 200 64 L 222 64 A 14 18 0 0 1 222 100 L 200 100 Q 208 82 200 64 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="208" y1="72" x2="222" y2="72" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Smaller unlatched safety pin showing sharp tip */}
      <g transform="rotate(-4 182 138)">
        <circle cx="128" cy="142" r="9" fill="none" stroke={INK} strokeWidth="5" />
        <circle cx="128" cy="142" r="9" fill="none" stroke="#cbd5e1" strokeWidth="2.2" />
        <line x1="135" y1="134" x2="226" y2="114" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <line x1="135" y1="150" x2="224" y2="148" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <rect x="220" y="136" width="18" height="20" rx="8" fill="#cbd5e1" stroke={INK} strokeWidth="2.1" />
      </g>
    </VocabSvgCanvas>
  ),

  'scales (measure)': () => (
    <VocabSvgCanvas bg="#f3f8fe">
      <GroundShadow cx={152} cy={168} rx={86} ry={8} opacity={0.11} />

      {/* Sleek floor weighing scale */}
      <rect x="76" y="34" width="152" height="132" rx="24" fill="#cbd5e1" stroke={INK} strokeWidth="2.5" />
      <rect x="76" y="28" width="152" height="130" rx="24" fill="#ffffff" stroke={INK} strokeWidth="2.5" />

      {/* Non-slip left & right footpads */}
      {[92, 166].map((fx) => (
        <g key={fx}>
          <rect x={fx} y="84" width="46" height="58" rx="14" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.8" />
          {[98, 110, 122, 132].map((fy) => (
            <line key={fy} x1={fx + 10} y1={fy} x2={fx + 36} y2={fy} stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" />
          ))}
        </g>
      ))}

      {/* Semicircular analog weight dial at top */}
      <path d="M 112 72 A 40 34 0 0 1 192 72 Z" fill="#0f1d3a" stroke={INK} strokeWidth="2.3" />
      <path d="M 118 70 A 34 28 0 0 1 186 70 Z" fill="#ffffff" />
      {[-55, -28, 0, 28, 55].map((deg) => {
        const a = ((deg - 90) * Math.PI) / 180
        return (
          <line
            key={deg}
            x1={152 + Math.cos(a) * 20}
            y1={69 + Math.sin(a) * 20}
            x2={152 + Math.cos(a) * 26}
            y2={69 + Math.sin(a) * 26}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )
      })}
      <line x1="152" y1="69" x2="152" y2="47" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="152" cy="69" r="3.5" fill={INK} />
    </VocabSvgCanvas>
  ),

  'scissors': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={162} rx={92} ry={7} opacity={0.09} />

      {/* Angled Lister medical bandage scissors */}
      {/* Upper blade */}
      <polygon
        points="146,94 236,46 240,54 156,104"
        fill="#cbd5e1"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Lower blade with blunt safety tip */}
      <polygon
        points="148,104 242,78 244,86 154,114"
        fill="#e2e8f0"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx="245" cy="81" r="5" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />

      {/* Shanks & blue ergonomic finger-ring handles */}
      <line x1="150" y1="98" x2="102" y2="112" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
      <line x1="152" y1="104" x2="118" y2="140" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
      <circle cx="152" cy="100" r="5.5" fill="#475569" stroke={INK} strokeWidth="2" />
      <circle cx="152" cy="100" r="2" fill="#ffffff" />

      {/* Finger loops */}
      <ellipse cx="82" cy="116" rx="24" ry="15" transform="rotate(-15 82 116)" fill="#2563eb" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="82" cy="116" rx="14" ry="8" transform="rotate(-15 82 116)" fill="#f4f8fd" stroke={INK} strokeWidth="2" />

      <ellipse cx="106" cy="148" rx="24" ry="15" transform="rotate(-32 106 148)" fill="#2563eb" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="106" cy="148" rx="14" ry="8" transform="rotate(-32 106 148)" fill="#f4f8fd" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'stethoscope': () => (
    <VocabSvgCanvas bg="#f2f7fd">
      <GroundShadow cx={162} cy={164} rx={94} ry={7} opacity={0.09} />

      {/* Chrome binaural ear tubes + black silicone eartips */}
      <path d="M 76 34 C 58 54 66 86 98 96" fill="none" stroke="#94a3b8" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 120 34 C 138 54 130 86 98 96" fill="none" stroke="#94a3b8" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 72 68 Q 98 80 124 68" fill="none" stroke="#cbd5e1" strokeWidth="3" />
      <ellipse cx="80" cy="33" rx="6" ry="4.5" fill={INK} />
      <ellipse cx="116" cy="33" rx="6" ry="4.5" fill={INK} />

      {/* Sweeping S-curve flexible navy tubing */}
      <path
        d="M 98 96 C 98 154 166 160 176 102 C 184 52 232 54 226 112"
        fill="none"
        stroke={INK}
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      <path
        d="M 98 96 C 98 154 166 160 176 102 C 184 52 232 54 226 112"
        fill="none"
        stroke="#285bcc"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Dual-ring silver acoustic chestpiece */}
      <circle cx="226" cy="128" r="23" fill="#cbd5e1" stroke={INK} strokeWidth="2.5" />
      <circle cx="226" cy="128" r="15" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <circle cx="226" cy="128" r="5" fill="#94a3b8" stroke={INK} strokeWidth="1.8" />
    </VocabSvgCanvas>
  ),

  'syringe': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={152} cy={160} rx={94} ry={7} opacity={0.09} />

      {/* Detailed medical syringe at rest */}
      <g transform="rotate(-32 152 96)">
        {/* Plunger thumb rest & cross-rod */}
        <rect x="46" y="78" width="8" height="36" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
        <rect x="54" y="91" width="52" height="10" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
        {/* Finger flange */}
        <rect x="92" y="70" width="7" height="52" rx="3.5" fill="#e2e8f0" stroke={INK} strokeWidth="2.2" />
        {/* Clear graduated barrel */}
        <rect x="99" y="78" width="104" height="36" rx="5" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
        {/* Cyan sterile fluid + black piston */}
        <rect x="142" y="81" width="59" height="30" fill="#bae6fd" />
        <rect x="132" y="80" width="10" height="32" rx="2" fill={INK} />
        <line x1="108" y1="84" x2="194" y2="84" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.75" />
        {[114, 128, 142, 156, 170, 184].map((gx) => (
          <line key={gx} x1={gx} y1="78" x2={gx} y2="87" stroke={INK} strokeWidth="1.9" />
        ))}
        {/* Teal Luer-lock hub & fine bevel needle */}
        <polygon points="203,88 218,91 218,101 203,104" fill="#0d9488" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <line x1="218" y1="96" x2="262" y2="96" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="264" cy="92" r="2.5" fill="#38bdf8" />
      </g>
    </VocabSvgCanvas>
  ),

  'thermometer': () => (
    <VocabSvgCanvas bg="#fef8f4">
      <GroundShadow cx={136} cy={160} rx={84} ry={7} opacity={0.09} />

      {/* Clinical thermometer angled across left/center */}
      <g transform="rotate(-34 130 98)">
        <rect x="44" y="82" width="174" height="30" rx="15" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
        {/* Silver sensor tip */}
        <path d="M 44 97 A 15 15 0 0 1 59 82 L 68 82 L 68 112 L 59 112 A 15 15 0 0 1 44 97 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2.2" />
        {/* Red capillary column & scale ticks */}
        <rect x="68" y="94" width="128" height="6" rx="3" fill="#fee2e2" />
        <rect x="68" y="94" width="96" height="6" rx="3" fill="#ef4444" />
        {[84, 98, 112, 126, 140, 154, 168, 182].map((tx) => (
          <line key={tx} x1={tx} y1="86" x2={tx} y2="91" stroke={INK} strokeWidth="1.7" />
        ))}
      </g>

      {/* Companion animated rising thermal column gauge on right */}
      <rect x="228" y="34" width="24" height="104" rx="12" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <rect x="235" y="46" width="10" height="80" rx="5" fill="#fee2e2" />
      <g className="vv-box vv-anim-grow">
        <rect x="235" y="58" width="10" height="68" rx="5" fill="#ef4444" />
      </g>
      <circle cx="240" cy="138" r="16" fill="#ef4444" stroke={INK} strokeWidth="2.3" />
      <circle cx="235" cy="133" r="4" fill="#fca5a5" />
      <text x="204" y="64" textAnchor="end" fill={INK} fontSize="13" fontWeight="800">37°</text>
    </VocabSvgCanvas>
  ),

  'tweezers': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      <GroundShadow cx={148} cy={162} rx={88} ry={7} opacity={0.09} />

      {/* Precision focus circle around tips holding tiny splinter */}
      <circle cx="228" cy="54" r="24" fill="#dbeafe" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 3" />
      <line x1="226" y1="50" x2="236" y2="58" stroke="#92400e" strokeWidth="3.2" strokeLinecap="round" />

      {/* Precision stainless-steel medical tweezers */}
      <g transform="rotate(-30 148 98)">
        {/* Upper spring-steel arm */}
        <path
          d="M 54 98 L 194 84 L 236 94 L 236 97 L 192 92 L 54 102 Z"
          fill="#e2e8f0"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Lower spring-steel arm */}
        <path
          d="M 54 102 L 192 108 L 236 101 L 236 104 L 194 116 L 54 106 Z"
          fill="#cbd5e1"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <rect x="48" y="97" width="12" height="10" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
        {/* Tactile grip ridges */}
        {[118, 126, 134, 142, 150, 158].map((gx) => (
          <g key={gx}>
            <line x1={gx} y1="89" x2={gx} y2="95" stroke={INK} strokeWidth="1.6" />
            <line x1={gx} y1="105" x2={gx} y2="111" stroke={INK} strokeWidth="1.6" />
          </g>
        ))}
      </g>
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     GROUP 4: Recovery and everyday care (10 terms)
     ======================================================================== */

  'drink water': () => (
    <VocabSvgCanvas bg="#eef8ff">
      <GroundShadow cx={152} cy={166} rx={104} ry={7} opacity={0.09} />

      {/* Person tilting glass of cool water to drink */}
      <path d="M 58 164 C 62 128 80 116 106 116 C 132 116 148 128 152 164 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.4" />
      <rect x="97" y="98" width="18" height="20" rx="7" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <circle cx="106" cy="76" r="24" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 82 74 C 82 50 122 48 128 66 C 116 58 94 60 82 74 Z" fill="#334155" stroke={INK} strokeWidth="2.1" />
      <path d="M 114 73 Q 118 76 122 73" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      {/* Raised outlined arm & tilted glass of water */}
      <path d="M 118 136 L 152 100" fill="none" stroke={INK} strokeWidth="13.8" strokeLinecap="round" />
      <path d="M 118 136 L 136 117" fill="none" stroke="#3b82f6" strokeWidth="9.4" strokeLinecap="round" />
      <path d="M 136 117 L 152 100" fill="none" stroke="#fbd3b4" strokeWidth="9" strokeLinecap="round" />
      <g transform="rotate(-38 148 84)">
        <polygon points="132,64 164,64 160,104 136,104" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="134,76 162,76 159,102 137,102" fill="#38bdf8" />
      </g>
      <circle cx="152" cy="96" r="6.5" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

      {/* Refreshing hydration droplets & sparkles */}
      <g className="vv-box vv-anim-float">
        <path d="M 174 42 C 174 42 168 52 168 56 A 6 6 0 0 0 180 56 C 180 52 174 42 174 42 Z" fill="#0ea5e9" stroke={INK} strokeWidth="1.7" />
        <StarFourPoint cx={194} cy={52} r={7.5} fill="#38bdf8" className="vv-anim-twinkle" />
      </g>

      {/* Clear water pitcher on side counter */}
      <path d="M 248 92 Q 268 92 268 112 Q 268 132 248 132" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M 206 78 L 250 74 L 248 156 L 210 156 Z" fill="#ffffff" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="208,104 248,104 246,154 212,154" fill="#60a5fa" />
      <line x1="194" y1="156" x2="272" y2="156" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </VocabSvgCanvas>
  ),

  'exercise': () => (
    <VocabSvgCanvas bg="#f2fbf6">
      <line x1="24" y1="162" x2="280" y2="162" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      <GroundShadow cx={148} cy={163} rx={52} ry={6} opacity={0.12} />

      {/* Motion lines behind runner */}
      <g className="vv-box vv-anim-slide-left">
        <line x1="42" y1="88" x2="72" y2="88" stroke="#34d399" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="34" y1="112" x2="66" y2="112" stroke="#6ee7b7" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Energetic jogging figure */}
      <g className="vv-box vv-anim-bounce">
        {/* Back arm & back leg */}
        <polyline points="142,86 116,100 128,114" fill="none" stroke="#dfa378" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="140,118 118,136 98,150" fill="none" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="94" cy="152" rx="9" ry="5" transform="rotate(-24 94 152)" fill="#2563eb" stroke={INK} strokeWidth="2" />

        {/* Torso & shorts */}
        <polygon points="134,76 158,76 154,114 130,114" fill="#0d9488" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <polygon points="128,112 156,112 162,128 124,126" fill="#1e3a8a" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

        {/* Front striding leg & sneaker */}
        <polyline points="150,122 174,132 172,156" fill="none" stroke="#fbd3b4" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="166" y="153" width="18" height="8" rx="4" fill="#2563eb" stroke={INK} strokeWidth="2" />

        {/* Front pumping arm */}
        <polyline points="152,84 174,98 186,82" fill="none" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Head & sport headband */}
        <circle cx="152" cy="54" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
        <path d="M 137 50 C 138 36 166 36 167 50 Z" fill="#334155" stroke={INK} strokeWidth="2" />
        <rect x="137" y="47" width="30" height="5" rx="2" fill="#ef4444" stroke={INK} strokeWidth="1.6" />
        <circle cx="158" cy="55" r="2" fill={INK} />
        <path d="M 154 62 Q 159 65 163 61" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
      </g>

      {/* Pulsing fitness cardio heart */}
      <g className="vv-box vv-anim-heartbeat">
        <HeartShape cx={228} cy={58} r={19} fill="#ef4444" stroke={INK} strokeWidth={2.2} />
        <polyline
          points="214,58 222,58 225,50 229,65 233,55 236,58 242,58"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </VocabSvgCanvas>
  ),

  'feel better': () => (
    <VocabSvgCanvas bg="#fffbeb">
      {/* Bright warm sunshine */}
      <SunWithRays cx={242} cy={46} r={18} rayLen={7} />

      {/* Discarded thermometer & tissue on small side table at left */}
      <rect x="34" y="136" width="48" height="8" rx="3" fill="#b47b4c" stroke={INK} strokeWidth="2" />
      <line x1="42" y1="144" x2="42" y2="166" stroke={INK} strokeWidth="2.5" />
      <line x1="74" y1="144" x2="74" y2="166" stroke={INK} strokeWidth="2.5" />
      <rect x="40" y="124" width="22" height="12" rx="2" fill="#93c5fd" stroke={INK} strokeWidth="1.8" />
      <polygon points="46,124 51,114 57,124" fill="#ffffff" stroke={INK} strokeWidth="1.6" />

      {/* Joyful recovered person stretching arms wide */}
      <path d="M 114 166 C 118 130 132 118 152 118 C 172 118 186 130 190 166 Z" fill="#22c55e" stroke={INK} strokeWidth="2.4" />
      {/* Raised happy arms (INK outline FIRST) */}
      <path d="M 122 126 Q 94 102 88 76" fill="none" stroke={INK} strokeWidth="16.4" strokeLinecap="round" />
      <path d="M 122 126 Q 94 102 88 76" fill="none" stroke="#22c55e" strokeWidth="11.8" strokeLinecap="round" />
      <circle cx="87" cy="73" r="7" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

      <path d="M 182 126 Q 210 102 216 76" fill="none" stroke={INK} strokeWidth="16.4" strokeLinecap="round" />
      <path d="M 182 126 Q 210 102 216 76" fill="none" stroke="#22c55e" strokeWidth="11.8" strokeLinecap="round" />
      <circle cx="217" cy="73" r="7" fill="#fbd3b4" stroke={INK} strokeWidth="2" />

      {/* Smiling rosy-cheeked face */}
      <circle cx="152" cy="88" r="24" fill="#fbd3b4" stroke={INK} strokeWidth="2.4" />
      <path d="M 128 82 C 130 58 174 58 176 82 C 166 70 138 70 128 82 Z" fill="#4a2c18" stroke={INK} strokeWidth="2.1" />
      <path d="M 139 86 Q 143 82 147 86" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 157 86 Q 161 82 165 86" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="136" cy="94" r="4.5" fill="#fda4af" opacity="0.7" />
      <circle cx="168" cy="94" r="4.5" fill="#fda4af" opacity="0.7" />
      <path d="M 142 96 Q 152 106 162 96 Z" fill="#ffffff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Floating vitality sparkles */}
      <StarFourPoint cx={108} cy={46} r={9} fill="#fbbf24" className="vv-anim-twinkle" />
      <StarFourPoint cx={190} cy={42} r={7.5} fill="#4ade80" className="vv-anim-twinkle-2" />
    </VocabSvgCanvas>
  ),

  'gain weight': () => (
    <VocabSvgCanvas bg="#fff7ed">
      <GroundShadow cx={92} cy={166} rx={48} ry={6} opacity={0.1} />

      {/* Person with fuller rounded torso standing on scale */}
      <rect x="54" y="148" width="76" height="14" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      {/* Dashed narrower prior outline inside */}
      <ellipse cx="92" cy="108" rx="31" ry="26" fill="#fb923c" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="92" cy="108" rx="19" ry="24" fill="none" stroke="#fed7aa" strokeWidth="1.8" strokeDasharray="4 3" />
      <path d="M 82 132 L 82 148 M 102 132 L 102 148" stroke="#1e2f47" strokeWidth="7" strokeLinecap="round" />
      <circle cx="92" cy="64" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <circle cx="87" cy="63" r="1.9" fill={INK} />
      <circle cx="97" cy="63" r="1.9" fill={INK} />
      <path d="M 88 70 Q 92 73 96 70" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />

      {/* Zoom callout lines to scale dial */}
      <line x1="114" y1="148" x2="164" y2="118" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 3" />

      {/* Zoomed scale dial swinging right/higher */}
      <circle cx="204" cy="106" r="44" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <path d="M 170 98 A 34 34 0 0 1 238 98" fill="none" stroke="#fed7aa" strokeWidth="8" strokeLinecap="round" />
      <path d="M 204 72 A 34 34 0 0 1 238 98" fill="none" stroke="#f97316" strokeWidth="8" strokeLinecap="round" />
      <line x1="204" y1="118" x2="229" y2="86" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="204" cy="118" r="5" fill={INK} />
      <DirectionArrow x1={188} y1={84} x2={218} y2={84} color="#ea580c" width={2.5} head={6} />

      {/* Bold upward gain indicator */}
      <g className="vv-box vv-anim-slide-up">
        <DirectionArrow x1={268} y1={142} x2={268} y2={62} color="#ea580c" width={4} head={9} />
      </g>
      <circle cx="268" cy="40" r="13" fill="#ffedd5" stroke="#ea580c" strokeWidth="2.2" />
      <text x="268" y="45" textAnchor="middle" fill="#c2410c" fontSize="17" fontWeight="800">+</text>
    </VocabSvgCanvas>
  ),

  'heal': () => (
    <VocabSvgCanvas bg="#f2fbf5">
      {/* 3-stage skin wound healing progression */}
      {/* Stage 1: Fresh cut */}
      <circle cx="58" cy="100" r="30" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <path d="M 42 100 Q 58 96 74 100" fill="none" stroke="#ef4444" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="62" cy="107" r="3" fill="#dc2626" />

      <DirectionArrow x1={94} y1={100} x2={112} y2={100} color="#64748b" width={2.8} head={6.5} />

      {/* Stage 2: Protected mending wound */}
      <circle cx="148" cy="100" r="30" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <g transform="rotate(-20 148 100)">
        <rect x="128" y="92" width="40" height="16" rx="8" fill="#f3c69f" stroke={INK} strokeWidth="2" />
        <rect x="141" y="94" width="14" height="12" rx="3" fill="#fde8d3" stroke={INK} strokeWidth="1.5" />
      </g>

      <DirectionArrow x1={184} y1={100} x2={202} y2={100} color="#16a34a" width={3} head={7} />

      {/* Stage 3 (Focal): Completely healed healthy skin */}
      <circle cx="242" cy="100" r="36" fill="none" stroke="#4ade80" strokeWidth="2.4" className="vv-box vv-anim-pulse-ring" />
      <circle cx="242" cy="100" r="33" fill="#fbd3b4" stroke="#16a34a" strokeWidth="3" />
      <path d="M 228 102 Q 242 98 256 102" fill="none" stroke="#f5cba7" strokeWidth="2" strokeLinecap="round" />
      <StarFourPoint cx={226} cy={56} r={8.5} fill="#22c55e" className="vv-anim-twinkle" />
      <StarFourPoint cx={264} cy={60} r={7.5} fill="#fbbf24" className="vv-anim-twinkle-2" />
      <CheckBadge cx={266} cy={126} r={10} fill="#16a34a" />
    </VocabSvgCanvas>
  ),

  'lie down': () => (
    <VocabSvgCanvas bg="#f3f7fd">
      <GroundShadow cx={154} cy={166} rx={112} ry={7} opacity={0.1} />

      {/* Faint dashed upright outline showing transition to horizontal */}
      <circle cx="146" cy="52" r="12" fill="none" stroke="#94a3b8" strokeWidth="1.9" strokeDasharray="4 3" />
      <path d="M 134 98 L 138 66 L 154 66 L 158 98" fill="none" stroke="#94a3b8" strokeWidth="1.9" strokeDasharray="4 3" />

      {/* Curved posture arrow lowering down onto pillow */}
      <g className="vv-box vv-anim-slide-down">
        <path d="M 126 48 Q 92 52 80 82" fill="none" stroke="#285bcc" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="78,88 75,77 86,80" fill="#285bcc" />
      </g>

      {/* Bed frame, mattress & soft white pillow */}
      <rect x="44" y="132" width="220" height="14" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.3" />
      <line x1="54" y1="104" x2="54" y2="162" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      <line x1="254" y1="132" x2="254" y2="162" stroke="#85532c" strokeWidth="6" strokeLinecap="round" />
      <rect x="56" y="118" width="198" height="16" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="78" cy="112" rx="20" ry="9" fill="#e0f2fe" stroke={INK} strokeWidth="2" />

      {/* Full-body person stretched horizontally flat on bed */}
      <circle cx="82" cy="102" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 70 100 C 70 88 90 88 93 98 Z" fill="#334155" stroke={INK} strokeWidth="1.8" />
      <rect x="96" y="100" width="66" height="18" rx="8" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
      <rect x="158" y="103" width="72" height="15" rx="7" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="234" cy="108" rx="6" ry="9" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
    </VocabSvgCanvas>
  ),

  'lose weight': () => (
    <VocabSvgCanvas bg="#f0fdf4">
      <GroundShadow cx={92} cy={166} rx={48} ry={6} opacity={0.1} />

      {/* Slimmer fit person on floor scale + dashed wider prior outline */}
      <rect x="54" y="148" width="76" height="14" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="92" cy="108" rx="33" ry="26" fill="none" stroke="#86efac" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="76" y="82" width="32" height="50" rx="14" fill="#16a34a" stroke={INK} strokeWidth="2.3" />
      {/* Yellow measuring tape around waist */}
      <rect x="74" y="106" width="36" height="6" rx="2" fill="#fbbf24" stroke={INK} strokeWidth="1.7" />
      <path d="M 108 109 L 118 122" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 83 132 L 83 148 M 101 132 L 101 148" stroke="#1e2f47" strokeWidth="6.5" strokeLinecap="round" />
      <circle cx="92" cy="64" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <circle cx="87" cy="63" r="1.9" fill={INK} />
      <circle cx="97" cy="63" r="1.9" fill={INK} />
      <path d="M 87 70 Q 92 75 97 70" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      <line x1="114" y1="148" x2="164" y2="118" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 3" />

      {/* Zoomed scale dial swinging left/lower */}
      <circle cx="204" cy="106" r="44" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <path d="M 170 98 A 34 34 0 0 1 238 98" fill="none" stroke="#dcfce7" strokeWidth="8" strokeLinecap="round" />
      <path d="M 170 98 A 34 34 0 0 1 204 72" fill="none" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" />
      <line x1="204" y1="118" x2="179" y2="86" stroke="#16a34a" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="204" cy="118" r="5" fill={INK} />
      <DirectionArrow x1={218} y1={84} x2={188} y2={84} color="#16a34a" width={2.5} head={6} />

      {/* Bold downward weight-loss indicator */}
      <g className="vv-box vv-anim-slide-down">
        <DirectionArrow x1={268} y1={62} x2={268} y2={142} color="#16a34a" width={4} head={9} />
      </g>
      <circle cx="268" cy="40" r="13" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.2" />
      <text x="268" y="45" textAnchor="middle" fill="#15803d" fontSize="18" fontWeight="800">-</text>
    </VocabSvgCanvas>
  ),

  'recover': () => (
    <VocabSvgCanvas bg="#f2faf6">
      <GroundShadow cx={216} cy={164} rx={48} ry={7} opacity={0.1} />

      {/* Ascending 4-bar health & strength chart on left */}
      <line x1="38" y1="152" x2="158" y2="152" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="46" y="126" width="18" height="26" rx="4" fill="#fca5a5" stroke={INK} strokeWidth="2" />
      <rect x="74" y="106" width="18" height="46" rx="4" fill="#fde68a" stroke={INK} strokeWidth="2" />
      <rect x="102" y="84" width="18" height="68" rx="4" fill="#86efac" stroke={INK} strokeWidth="2" />
      <g className="vv-box vv-anim-grow">
        <rect x="130" y="58" width="18" height="94" rx="4" fill="#16a34a" stroke={INK} strokeWidth="2" />
      </g>
      <path d="M 52 114 Q 94 92 138 44" fill="none" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="143,38 131,42 140,50" fill="#15803d" />

      {/* Set-aside crutch in muted background */}
      <g opacity="0.45">
        <line x1="176" y1="88" x2="164" y2="160" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 168 88 L 184 88" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Recovered person striding forward confidently */}
      <circle cx="220" cy="60" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.3" />
      <path d="M 206 56 C 208 42 232 42 234 56 Z" fill="#334155" stroke={INK} strokeWidth="2" />
      <path d="M 216 66 Q 222 71 227 66" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <polygon points="206,78 234,78 238,120 202,120" fill="#2563eb" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M 212 120 L 200 158 M 228 120 L 240 158" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M 234 86 L 252 104 M 206 86 L 192 106" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" />

      <g className="vv-box vv-anim-heartbeat">
        <HeartShape cx={260} cy={52} r={12} fill="#16a34a" stroke={INK} strokeWidth={2} />
        <MedCross cx={260} cy={51} size={4.2} arm={2.5} fill="#ffffff" />
      </g>
    </VocabSvgCanvas>
  ),

  'rest': () => (
    <VocabSvgCanvas bg="#eef2ff">
      {/* Calm night window with crescent moon & star */}
      <rect x="206" y="22" width="66" height="58" rx="8" fill="#1e293b" stroke={INK} strokeWidth="2.4" />
      <CrescentMoon cx={238} cy={50} r={14} />
      <StarFourPoint cx={258} cy={36} r={5.5} fill="#fef08a" className="vv-anim-twinkle" />

      {/* Cozy bed + person snuggled under warm quilted blanket */}
      <rect x="34" y="76" width="16" height="86" rx="6" fill="#85532c" stroke={INK} strokeWidth="2.3" />
      <rect x="44" y="138" width="150" height="22" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="76" cy="112" rx="22" ry="12" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <circle cx="82" cy="106" r="15" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 68 102 C 70 88 94 88 96 102 Z" fill="#4a2c18" stroke={INK} strokeWidth="1.9" />
      {/* Closed peaceful eyes */}
      <path d="M 78 106 Q 82 110 86 106" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 84 113 Q 88 116 92 113" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />

      {/* Quilted amber/teal blanket */}
      <path
        d="M 94 104 C 128 96 168 102 192 116 L 192 140 L 50 140 L 50 120 L 94 120 Z"
        fill="#0d9488"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 94 104 L 110 104 L 110 140 L 94 140 Z" fill="#99f6e4" stroke={INK} strokeWidth="2" />

      {/* Floating peaceful sleep bubbles */}
      <g className="vv-box vv-anim-float">
        <circle cx="114" cy="76" r="4" fill="#c7d2fe" stroke="#6366f1" strokeWidth="1.6" />
        <circle cx="128" cy="60" r="6" fill="#c7d2fe" stroke="#6366f1" strokeWidth="1.6" />
        <circle cx="146" cy="44" r="8.5" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1.8" />
      </g>

      {/* Nightstand with steaming herbal chamomile tea */}
      <rect x="212" y="128" width="56" height="34" rx="4" fill="#b47b4c" stroke={INK} strokeWidth="2.3" />
      <rect x="228" y="106" width="22" height="22" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="2.1" />
      <path d="M 250 111 Q 258 111 258 117 Q 258 123 250 123" fill="none" stroke={INK} strokeWidth="2.1" />
      <path d="M 235 100 Q 232 92 237 86" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam" />
      <path d="M 244 102 Q 241 94 246 88" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" className="vv-anim-steam-2" />
    </VocabSvgCanvas>
  ),

  'resuscitate': () => (
    <VocabSvgCanvas bg="#fff5f5">
      <GroundShadow cx={154} cy={164} rx={116} ry={7} opacity={0.1} />

      {/* AED defibrillator unit on left wired to patient chest */}
      <rect x="30" y="96" width="48" height="42" rx="8" fill="#16a34a" stroke={INK} strokeWidth="2.4" />
      <HeartShape cx={54} cy={117} r={11} fill="#ffffff" stroke="none" strokeWidth={0} />
      <polyline points="55,109 51,117 57,117 53,125" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 78 124 Q 108 132 146 132" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="4 3" />

      {/* Patient lying flat on back */}
      <rect x="82" y="152" width="184" height="8" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
      <rect x="92" y="136" width="54" height="16" rx="7" fill="#1e293b" stroke={INK} strokeWidth="2.2" />
      <rect x="142" y="132" width="66" height="20" rx="9" fill="#60a5fa" stroke={INK} strokeWidth="2.2" />
      <circle cx="222" cy="138" r="13" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />

      {/* Rescuer kneeling & performing straight-arm CPR chest compressions */}
      <path d="M 134 108 L 118 148 L 142 152" fill="none" stroke="#1e3a8a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="128,68 158,72 152,110 124,106" fill="#f97316" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <circle cx="152" cy="52" r="14" fill="#fbd3b4" stroke={INK} strokeWidth="2.2" />
      <path d="M 138 48 C 140 35 164 35 166 48 Z" fill="#334155" stroke={INK} strokeWidth="1.9" />
      {/* Locked straight CPR arms + compression bounce */}
      <line x1="150" y1="78" x2="168" y2="128" stroke={INK} strokeWidth="11.8" strokeLinecap="round" />
      <line x1="150" y1="78" x2="168" y2="128" stroke="#fbd3b4" strokeWidth="7.5" strokeLinecap="round" />
      <rect x="160" y="125" width="18" height="8" rx="4" fill="#fbd3b4" stroke={INK} strokeWidth="2" />
      <g className="vv-box vv-anim-bounce">
        <DirectionArrow x1={184} y1={90} x2={184} y2={120} color="#ef4444" width={3.4} head={8} />
      </g>

      {/* Revived ECG heartbeat monitor at top-right */}
      <rect x="194" y="24" width="84" height="44" rx="8" fill="#0f1d3a" stroke={INK} strokeWidth="2.3" />
      <g className="vv-anim-wave">
        <polyline
          points="200,48 220,48 226,32 232,58 238,40 243,48 270,48"
          fill="none"
          stroke="#4ade80"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="vv-box vv-anim-heartbeat">
        <HeartShape cx={264} cy={35} r={6.5} fill="#ef4444" stroke="none" strokeWidth={0} />
      </g>
    </VocabSvgCanvas>
  ),
}

export default LESSON_VECTORS
